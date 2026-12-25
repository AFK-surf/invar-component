import { readFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

const BLOCK = 512;
const ZERO_BLOCK = Buffer.alloc(BLOCK);
const END_OF_ARCHIVE = Buffer.alloc(BLOCK * 2);

function writeOctal(buf, offset, length, value) {
  const str = value.toString(8).padStart(length - 1, "0");
  buf.write(str, offset, length - 1, "ascii");
  buf[offset + length - 1] = 0;
}

function normalizeTarPath(rawPath) {
  if (typeof rawPath !== "string" || rawPath.length === 0) {
    throw new Error("Tar entry path must be a non-empty string");
  }
  if (rawPath.startsWith("/") || rawPath.includes("\\") || rawPath.includes("\0")) {
    throw new Error(`Invalid tar entry path: ${rawPath}`);
  }
  const tarPath = rawPath.startsWith("package/") ? rawPath : `package/${rawPath}`;
  const segments = tarPath.split("/");
  for (const seg of segments) {
    if (seg === "" || seg === "." || seg === "..") {
      throw new Error(`Unsafe tar entry path segment in: ${rawPath}`);
    }
    if (Buffer.byteLength(seg, "utf8") > 100) {
      throw new Error(`Tar entry segment exceeds 100-byte ustar limit: ${seg}`);
    }
  }
  return tarPath;
}

function splitUstarPath(fullPath) {
  const bytes = Buffer.byteLength(fullPath, "utf8");
  if (bytes <= 100) return { prefix: "", name: fullPath };
  let idx = fullPath.lastIndexOf("/");
  while (idx > 0) {
    const prefix = fullPath.slice(0, idx);
    const name = fullPath.slice(idx + 1);
    if (Buffer.byteLength(prefix, "utf8") <= 155 && Buffer.byteLength(name, "utf8") <= 100) {
      return { prefix, name };
    }
    idx = fullPath.lastIndexOf("/", idx - 1);
  }
  throw new Error(`Tar entry path exceeds POSIX ustar 255-byte limit: ${fullPath}`);
}

function createHeader(fullPath, size, mode = 0o644) {
  const { prefix, name } = splitUstarPath(fullPath);
  const header = Buffer.alloc(BLOCK);
  header.write(name, 0, 100, "utf8");
  writeOctal(header, 100, 8, mode);
  writeOctal(header, 108, 8, 0); // uid
  writeOctal(header, 116, 8, 0); // gid
  writeOctal(header, 124, 12, size);
  writeOctal(header, 136, 12, 0); // deterministic mtime = 0
  header.fill(0x20, 148, 156); // checksum placeholder (8 spaces)
  header[156] = 0x30; // typeflag '0' (regular file)
  header.write("ustar\0", 257, 6, "ascii");
  header.write("00", 263, 2, "ascii");
  if (prefix) header.write(prefix, 345, 155, "utf8");

  let checksum = 0;
  for (let i = 0; i < BLOCK; i++) checksum += header[i];
  const chkStr = checksum.toString(8).padStart(6, "0");
  header.write(chkStr, 148, 6, "ascii");
  header[154] = 0;
  header[155] = 0x20;
  return header;
}

/**
 * Create a cross-OS deterministic POSIX ustar `.tgz` archive in memory from `{ path, content }` entries.
 * Normalizes `package/` prefix, validates path safety & uniqueness, sorts lexicographically,
 * and forces gzip OS header byte `tgz[9] = 3` (UNIX) for bit-for-bit identical macOS/Linux SHA-256.
 */
export function createDeterministicTgz(entries, gzipLevel = 6) {
  const normalized = [];
  const seen = new Set();
  for (const entry of entries) {
    const tarPath = normalizeTarPath(entry.path);
    if (seen.has(tarPath)) {
      throw new Error(`Duplicate tar entry path: ${tarPath}`);
    }
    seen.add(tarPath);
    normalized.push({ tarPath, content: entry.content, mode: entry.mode ?? 0o644 });
  }
  normalized.sort((a, b) => (a.tarPath < b.tarPath ? -1 : a.tarPath > b.tarPath ? 1 : 0));

  const chunks = [];
  let unpackedBytes = 0;
  for (const entry of normalized) {
    const data = typeof entry.content === "string" ? Buffer.from(entry.content, "utf8") : entry.content;
    unpackedBytes += data.length;
    chunks.push(createHeader(entry.tarPath, data.length, entry.mode));
    if (data.length > 0) {
      chunks.push(data);
      const rem = data.length % BLOCK;
      if (rem !== 0) chunks.push(ZERO_BLOCK.subarray(0, BLOCK - rem));
    }
  }
  chunks.push(END_OF_ARCHIVE);
  const tarBuffer = Buffer.concat(chunks);
  const tgz = gzipSync(tarBuffer, { level: gzipLevel, mtime: 0 });
  // Normalize RFC 1952 gzip OS header byte to 3 (UNIX) so macOS and Linux emit identical bytes.
  if (tgz.length > 9) tgz[9] = 3;
  return { tgz, unpackedBytes, entryCount: normalized.length };
}

/** Parse all regular files from a `.tgz` Buffer or file path in memory (zero disk extraction). */
export function readTgzEntries(tgzInput) {
  const buf = typeof tgzInput === "string" ? readFileSync(tgzInput) : tgzInput;
  const raw = gunzipSync(buf);
  const map = new Map();
  let off = 0;
  let paxPath = null;
  while (off + BLOCK <= raw.length) {
    const hdr = raw.subarray(off, off + BLOCK);
    if (hdr.every((b) => b === 0)) break;
    const typeflag = String.fromCharCode(hdr[156]);
    const name = hdr.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
    const prefix = hdr.subarray(345, 500).toString("utf8").replace(/\0.*$/, "");
    const sizeOct = hdr.subarray(124, 136).toString("ascii").replace(/\0.*$/, "").trim();
    const size = sizeOct ? parseInt(sizeOct, 8) : 0;
    const dataStart = off + BLOCK;
    const data = raw.subarray(dataStart, dataStart + size);
    off = dataStart + Math.ceil(size / BLOCK) * BLOCK;
    if (typeflag === "x") {
      const m = data.toString("utf8").match(/^\d+ path=(.+)$/m);
      if (m) paxPath = m[1];
      continue;
    }
    const fullPath = paxPath ?? (prefix ? `${prefix}/${name}` : name);
    paxPath = null;
    if (typeflag === "0" || typeflag === "\0") {
      map.set(fullPath, Buffer.from(data));
    }
  }
  return new Map([...map.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)));
}
