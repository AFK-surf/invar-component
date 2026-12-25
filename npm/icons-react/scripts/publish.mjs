import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { publish as npmPublish } from "libnpmpublish";
import { SCOPE, VARIANTS } from "../src/variants.ts";
import { buildPackagesStreaming } from "./build.mjs";
import { createDeterministicTgz, readTgzEntries } from "./tar.mjs";

const execFileAsync = promisify(execFile);
const HERE = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = resolve(HERE, "..");
const REPO_ROOT = resolve(PKG_ROOT, "../..");

const ALL_TARGETS = [
  { slug: "all", name: `${SCOPE}/all` },
  ...VARIANTS.map((v) => ({ slug: v.slug, name: v.packageName })),
];

const FORBIDDEN_LEAK_RE =
  /\/(?:Users|home)\/[A-Za-z0-9_.-]+\/|file:\/\/|\.agents?\/skills\/|-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}|\b(?:sk|rk)_live_[A-Za-z0-9]{16,}/i;

// Retry ONLY real transient npm CLI error codes or HTTP 429/5xx status lines (never match file sizes or E401/E403/E404/EOTP).
const TRANSIENT_NPM_ERROR_RE =
  /\bnpm (?:ERR!|error) code (?:E429|E5\d\d|ETIMEDOUT|ECONNRESET|EAI_AGAIN)\b|\bstatus (?:429|502|503|504)\b/i;

const TRANSIENT_NET_CODES = new Set(["ETIMEDOUT", "ECONNRESET", "EAI_AGAIN", "FETCH_ERROR", "EPIPE", "UND_ERR_CONNECT_TIMEOUT"]);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function getRegistryUrl() {
  const raw = process.env.npm_config_registry || process.env.NPM_CONFIG_REGISTRY || "https://registry.npmjs.org/";
  return raw.replace(/\/+$/, "") + "/";
}

export function escapePkgName(pkgName) {
  return encodeURIComponent(pkgName).replace(/^%40/, "@").replace(/%2F/g, "%2f");
}

function getAuthTokenKey(regUrl) {
  return `//${regUrl.host}${regUrl.pathname}:_authToken`;
}

function expandEnvVars(val) {
  return val.replace(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g, (_, k) => process.env[k] ?? "");
}

function resolveStaticAuthToken(regUrl) {
  if (process.env.NODE_AUTH_TOKEN) return process.env.NODE_AUTH_TOKEN;
  if (process.env.NPM_TOKEN) return process.env.NPM_TOKEN;
  const rcCandidates = [];
  if (process.env.npm_config_userconfig) rcCandidates.push(process.env.npm_config_userconfig);
  rcCandidates.push(join(homedir(), ".npmrc"));
  const exactKey = getAuthTokenKey(regUrl);
  const rootKey = `//${regUrl.host}/:_authToken`;
  for (const rcPath of rcCandidates) {
    if (!rcPath || !existsSync(rcPath)) continue;
    const lines = readFileSync(rcPath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#") || line.startsWith(";")) continue;
      const eq = line.indexOf("=");
      if (eq === -1) continue;
      const key = line.slice(0, eq).trim();
      if (key === exactKey || key === rootKey) {
        const val = expandEnvVars(line.slice(eq + 1).trim().replace(/^["']|["']$/g, ""));
        if (val) return val;
      }
    }
  }
  return null;
}

function isOidcMode() {
  return (
    process.env.GITHUB_ACTIONS === "true" &&
    Boolean(process.env.ACTIONS_ID_TOKEN_REQUEST_URL) &&
    Boolean(process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN) &&
    !process.env.NODE_AUTH_TOKEN &&
    !process.env.NPM_TOKEN
  );
}

let cachedOidcJwt = null;
let inFlightOidcPromise = null;
async function getGitHubOidcJwt(regUrl, forceRefresh = false, { maxRetries = 5, retryBaseMs = 1000, deadlineMs = null } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedOidcJwt && now - cachedOidcJwt.fetchedAt < 120_000) {
    return cachedOidcJwt.value;
  }
  if (!forceRefresh && inFlightOidcPromise) {
    return inFlightOidcPromise;
  }
  const reqUrl = new URL(process.env.ACTIONS_ID_TOKEN_REQUEST_URL);
  reqUrl.searchParams.set("audience", `npm:${regUrl.hostname}`);
  const p = (async () => {
    let attempt = 0;
    while (true) {
      let res;
      try {
        res = await fetch(reqUrl, {
          headers: {
            accept: "application/json",
            authorization: `Bearer ${process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}`,
          },
        });
      } catch (err) {
        if (++attempt > maxRetries) throw err;
        const capMs = deadlineMs !== null ? 15000 : 30000;
        const delayMs = Math.min(capMs, retryBaseMs * 2 ** attempt);
        if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) throw err;
        await sleep(delayMs);
        continue;
      }
      if (!res.ok) {
        const isTransient = res.status === 429 || res.status >= 500;
        const body = await res.text().catch(() => "");
        if (!isTransient || ++attempt > maxRetries) {
          throw new Error(`GitHub OIDC token request failed (HTTP ${res.status}): ${body}`);
        }
        const capMs = deadlineMs !== null ? 15000 : 30000;
        const delayMs = Math.min(capMs, retryBaseMs * 2 ** attempt);
        if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) {
          throw new Error(`GitHub OIDC token request hit deadline (HTTP ${res.status})`);
        }
        await sleep(delayMs);
        continue;
      }
      const data = await res.json();
      if (!data?.value) throw new Error("GitHub OIDC token response missing value");
      cachedOidcJwt = { value: data.value, fetchedAt: Date.now() };
      return data.value;
    }
  })();
  inFlightOidcPromise = p;
  try {
    return await p;
  } finally {
    if (inFlightOidcPromise === p) inFlightOidcPromise = null;
  }
}

async function exchangeOidcToken(pkgName, regUrl, { maxRetries = 5, retryBaseMs = 1000, deadlineMs = null } = {}) {
  const encoded = escapePkgName(pkgName);
  const url = `${regUrl.href}-/npm/v1/oidc/token/exchange/package/${encoded}`;
  let attempt = 0;
  let refreshedOn401 = false;
  while (true) {
    const idToken = await getGitHubOidcJwt(regUrl, refreshedOn401, { maxRetries, retryBaseMs, deadlineMs });
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: {
          accept: "application/json",
          authorization: `Bearer ${idToken}`,
        },
      });
    } catch (err) {
      if (++attempt > maxRetries) throw err;
      const capMs = deadlineMs !== null ? 15000 : 30000;
      const delayMs = Math.min(capMs, retryBaseMs * 2 ** attempt);
      if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) throw err;
      await sleep(delayMs);
      continue;
    }
    if (res.ok) {
      const data = await res.json();
      if (!data?.token) throw new Error(`OIDC token exchange for ${pkgName} missing token field`);
      return data.token;
    }
    if (res.status === 401 && !refreshedOn401) {
      refreshedOn401 = true;
      continue;
    }
    const isTransient = res.status === 429 || res.status >= 500;
    const body = await res.text().catch(() => "");
    if (!isTransient || ++attempt > maxRetries) {
      const err = new Error(`OIDC token exchange for ${pkgName} failed (HTTP ${res.status}): ${body}`);
      err.statusCode = res.status;
      throw err;
    }
    const retryAfter = Number(res.headers.get("retry-after"));
    const capMs = deadlineMs !== null ? 15000 : 30000;
    const delayMs =
      Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(capMs, retryAfter * 1000)
        : Math.min(capMs, retryBaseMs * 2 ** attempt);
    if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) {
      const err = new Error(`OIDC token exchange for ${pkgName} hit deadline (HTTP ${res.status})`);
      err.statusCode = res.status;
      throw err;
    }
    await sleep(delayMs);
  }
}

function getNpmVersionCached() {
  try {
    return execFileSync("npm", ["--version"], { encoding: "utf8" }).trim() || "11.5.1";
  } catch {
    return "11.5.1";
  }
}

export function parseArgs(argv) {
  const opts = {
    mode: null,
    dryRun: false,
    interactive: false,
    allowPartial: false,
    allowLocalPublish: false,
    concurrency: null,
    jobs: null,
    delayMs: 2000,
    retryBaseMs: 1000,
    deadlineSeconds: null,
    batch: null,
    filter: null,
    tarballsDir: resolve(PKG_ROOT, "dist/tarballs"),
    buildMissing: true,
    maxRetries: 5,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--list") opts.mode = "list";
    else if (a === "--bootstrap") opts.mode = "bootstrap";
    else if (a === "--trust") opts.mode = "trust";
    else if (a === "--publish") opts.mode = "publish";
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--interactive") opts.interactive = true;
    else if (a === "--allow-partial") opts.allowPartial = true;
    else if (a === "--allow-local-publish") opts.allowLocalPublish = true;
    else if (a === "--no-build") opts.buildMissing = false;
    else if (a === "--concurrency") {
      const n = Number(argv[++i]);
      if (!Number.isInteger(n) || n < 1) throw new Error(`Invalid --concurrency: ${argv[i]}`);
      opts.concurrency = n;
    } else if (a === "--jobs") {
      const n = Number(argv[++i]);
      if (!Number.isInteger(n) || n < 1) throw new Error(`Invalid --jobs: ${argv[i]}`);
      opts.jobs = n;
    } else if (a === "--delay-ms") {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid --delay-ms: ${argv[i]}`);
      opts.delayMs = n;
    } else if (a === "--retry-base-ms") {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid --retry-base-ms: ${argv[i]}`);
      opts.retryBaseMs = n;
    } else if (a === "--deadline-seconds") {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n <= 0) throw new Error(`Invalid --deadline-seconds: ${argv[i]}`);
      opts.deadlineSeconds = n;
    } else if (a === "--batch") opts.batch = argv[++i] ?? "";
    else if (a === "--filter") opts.filter = argv[++i] ?? "";
    else if (a === "--tarballs") opts.tarballsDir = resolve(argv[++i]);
    else if (a === "--max-retries") opts.maxRetries = Math.max(1, Number(argv[++i]) || 5);
    else throw new Error(`Unknown flag: ${a}`);
  }
  if (!opts.mode) {
    throw new Error("Specify one of: --list | --bootstrap | --trust | --publish");
  }
  if (opts.concurrency === null) {
    opts.concurrency = opts.mode === "publish" ? 12 : opts.mode === "trust" ? 1 : 4;
  }
  return opts;
}

export function selectTargets(opts) {
  let list = [...ALL_TARGETS];
  if (opts.filter !== null && opts.filter !== "") {
    let re;
    try {
      re = new RegExp(opts.filter);
    } catch (err) {
      throw new Error(`Invalid --filter regex ${JSON.stringify(opts.filter)}: ${err.message}`);
    }
    list = list.filter((t) => re.test(t.name) || re.test(t.slug));
  }
  if (opts.batch !== null && opts.batch !== "") {
    if (!/^\d+(?::\d+)?$/.test(opts.batch.trim())) {
      throw new Error(`Invalid --batch format ${JSON.stringify(opts.batch)} (expected <count> or <offset>:<count>)`);
    }
    const parts = opts.batch.trim().split(":").map(Number);
    if (parts.length === 2) {
      const [start, count] = parts;
      if (count <= 0) throw new Error(`Invalid --batch count: ${count}`);
      list = list.slice(start, start + count);
    } else {
      const count = parts[0];
      if (count <= 0) throw new Error(`Invalid --batch count: ${count}`);
      list = list.slice(0, count);
    }
  }
  if (list.length === 0) {
    throw new Error(`Selection matched 0 packages (filter=${JSON.stringify(opts.filter)}, batch=${JSON.stringify(opts.batch)})`);
  }
  return list;
}

async function fetchWithRetry(url, maxRetries = 5, deadlineMs = null, retryBaseMs = 1000) {
  let attempt = 0;
  while (true) {
    let res;
    try {
      res = await fetch(url, { headers: { accept: "application/vnd.npm.install-v1+json" } });
    } catch (err) {
      if (++attempt > maxRetries) throw err;
      const capMs = deadlineMs !== null ? 15000 : 30000;
      const delayMs = Math.min(capMs, retryBaseMs * 2 ** attempt);
      if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) throw err;
      await sleep(delayMs);
      continue;
    }
    if (res.status !== 429 && res.status < 500) return res;
    if (++attempt > maxRetries) return res;
    const retryAfter = Number(res.headers.get("retry-after"));
    const capMs = deadlineMs !== null ? 15000 : 30000;
    const delayMs =
      Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(capMs, retryAfter * 1000)
        : Math.min(capMs, retryBaseMs * 2 ** attempt);
    if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) return res;
    await sleep(delayMs);
  }
}

async function registryHasPackage(pkgName, version = null, deadlineMs = null, retryBaseMs = 1000) {
  const registry = getRegistryUrl();
  const encoded = escapePkgName(pkgName);
  const url = version
    ? `${registry}${encoded}/${encodeURIComponent(version)}`
    : `${registry}${encoded}`;
  const res = await fetchWithRetry(url, 5, deadlineMs, retryBaseMs);
  if (res.status === 200) return true;
  if (res.status === 404) return false;
  throw new Error(`Registry check ${url} returned HTTP ${res.status}`);
}

async function execNpmWithRetry(args, { cwd = PKG_ROOT, maxRetries = 5, deadlineMs = null } = {}) {
  let attempt = 0;
  while (true) {
    try {
      return await execFileAsync("npm", args, { cwd, maxBuffer: 16 * 1024 * 1024 });
    } catch (err) {
      const msg = `${err.stdout ?? ""}\n${err.stderr ?? ""}\n${err.message ?? ""}`;
      const isTransient = TRANSIENT_NPM_ERROR_RE.test(msg);
      if (!isTransient || ++attempt > maxRetries) throw err;
      const retryMatch = msg.match(/retry-after[:\s]+(\d+)/i);
      const capMs = deadlineMs !== null ? 15000 : 60000;
      const delayMs = retryMatch ? Math.min(capMs, Number(retryMatch[1]) * 1000) : Math.min(capMs, 1500 * 2 ** attempt);
      if (deadlineMs !== null && Date.now() + delayMs >= deadlineMs) throw err;
      console.warn(`Retrying npm ${args[0]} (attempt ${attempt}/${maxRetries}) after ${delayMs}ms...`);
      await sleep(delayMs);
    }
  }
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) break;
      results[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return results;
}

/**
 * Full in-memory tarball verification: validates required files, entry count, zero dotfiles/.npmrc,
 * path safety, manifest invariants, and scans EVERY text file in the archive for private path/secret leaks.
 */
export function verifyTarball(tgzPath, expectedName, expectedVersion, isAll = expectedName === `${SCOPE}/all`) {
  const entries = readTgzEntries(tgzPath);
  const minEntries = isAll ? 14400 : 9600;
  assert.ok(
    entries.size >= minEntries,
    `Tarball ${tgzPath} has only ${entries.size} entries (expected >= ${minEntries})`,
  );

  const requiredFiles = [
    "package/package.json",
    "package/LICENSE",
    "package/README.md",
    "package/icons-index.json",
    "package/skills/invar-icons-react/SKILL.md",
    "package/index.mjs",
    "package/index.js",
    "package/index.d.ts",
    "package/index.d.mts",
    "package/InvarIconBase/index.mjs",
    "package/InvarIconBase/index.js",
    "package/InvarIconBase/index.d.ts",
    "package/InvarIconBase/index.d.mts",
    "package/InvarIcon/index.mjs",
    "package/InvarIcon/index.js",
    "package/InvarIcon/index.d.ts",
    "package/InvarIcon/index.d.mts",
  ];
  for (const req of requiredFiles) {
    assert.ok(entries.has(req), `Tarball ${tgzPath} missing required file: ${req}`);
  }

  for (const [entryPath, buf] of entries.entries()) {
    assert.ok(entryPath.startsWith("package/"), `Tarball ${tgzPath} entry must start with package/: ${entryPath}`);
    const rel = entryPath.slice("package/".length);
    const segments = rel.split("/");
    for (const seg of segments) {
      assert.ok(seg.length > 0 && seg !== "..", `Tarball ${tgzPath} contains unsafe path segment: ${entryPath}`);
      assert.ok(!seg.startsWith("."), `Tarball ${tgzPath} contains forbidden dotfile: ${entryPath}`);
    }
    const text = buf.toString("utf8");
    assert.ok(!FORBIDDEN_LEAK_RE.test(text), `Forbidden private marker found in ${tgzPath} -> ${entryPath}`);
  }

  const manifest = JSON.parse(entries.get("package/package.json").toString("utf8"));
  assert.equal(manifest.name, expectedName, `Tarball name mismatch in ${tgzPath}`);
  assert.equal(manifest.version, expectedVersion, `Tarball version mismatch in ${tgzPath}`);
  assert.equal(manifest.license, "MIT", `Tarball license must be MIT in ${tgzPath}`);
  assert.equal(manifest.sideEffects, false, `sideEffects must be false in ${tgzPath}`);
  assert.equal(manifest.scripts, undefined, `Published tarball must not contain lifecycle scripts: ${tgzPath}`);
  return { manifest, entries };
}

function isTransientPublishError(err) {
  const status = Number(err?.statusCode);
  if (status === 429 || (status >= 500 && status < 600)) return true;
  if (status >= 400 && status < 500) return false;
  const code = String(err?.code ?? "");
  if (TRANSIENT_NET_CODES.has(code)) return true;
  if (/^(?:E400|E401|E403|E404|EOTP)$/.test(code)) return false;
  return false;
}

function isConflictError(err) {
  const status = Number(err?.statusCode);
  if (status === 409 || err?.code === "E409" || err?.code === "EPUBLISHCONFLICT") return true;
  if (status === 403) {
    const msg = `${err?.body?.error ?? ""} ${err?.message ?? ""}`;
    if (/cannot publish over the previously published versions/i.test(msg)) return true;
  }
  return false;
}

async function publishOne(target, tgzPath, version, ctx) {
  const { manifest, entries } = verifyTarball(tgzPath, target.name, version, target.slug === "all");
  manifest.readme = entries.get("package/README.md").toString("utf8");
  manifest.readmeFilename = "README.md";
  const tgzBuf = readFileSync(tgzPath);

  let attempt = 0;
  while (true) {
    try {
      const token = ctx.oidc
        ? await exchangeOidcToken(target.name, ctx.regUrl, {
            maxRetries: ctx.maxRetries,
            retryBaseMs: ctx.retryBaseMs,
            deadlineMs: ctx.deadlineMs,
          })
        : ctx.staticToken;
      const pubOpts = {
        registry: ctx.registry,
        access: "public",
        provenance: ctx.oidc && ctx.regUrl.protocol === "https:",
        npmVersion: ctx.npmVersion,
      };
      if (token) pubOpts[ctx.authTokenKey] = token;
      await npmPublish(manifest, tgzBuf, pubOpts);
      return "published";
    } catch (err) {
      if (isConflictError(err)) {
        // Always re-query registry on 409 or 403 "cannot publish over": only skip if exact version is actually present!
        const exists = await registryHasPackage(target.name, version, ctx.deadlineMs, ctx.retryBaseMs);
        if (exists) return "skipped";
        if (++attempt > ctx.maxRetries) throw err;
        const capMs = ctx.deadlineMs !== null ? 15000 : 30000;
        const delayMs = Math.min(capMs, ctx.retryBaseMs * 2 ** attempt);
        if (ctx.deadlineMs !== null && Date.now() + delayMs >= ctx.deadlineMs) throw err;
        console.warn(`409 conflict on ${target.name}@${version} (not in registry); retrying (${attempt}/${ctx.maxRetries}) after ${delayMs}ms...`);
        await sleep(delayMs);
        continue;
      }

      if (!isTransientPublishError(err) || ++attempt > ctx.maxRetries) {
        throw err;
      }
      const retryAfter = Number(err?.headers?.["retry-after"] ?? err?.headers?.get?.("retry-after"));
      const capMs = ctx.deadlineMs !== null ? 15000 : 60000;
      const delayMs =
        Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.min(capMs, retryAfter * 1000)
          : Math.min(capMs, ctx.retryBaseMs * 2 ** attempt);
      if (ctx.deadlineMs !== null && Date.now() + delayMs >= ctx.deadlineMs) throw err;
      console.warn(`Retrying publish ${target.name}@${version} (attempt ${attempt}/${ctx.maxRetries}) after ${delayMs}ms...`);
      await sleep(delayMs);
    }
  }
}

async function runBootstrap(targets, opts) {
  const licenseText = readFileSync(resolve(REPO_ROOT, "LICENSE"), "utf8");
  const summary = { skipped: 0, published: 0, dryRun: 0 };
  const effectiveConcurrency = opts.interactive ? 1 : opts.concurrency;

  await runPool(targets, effectiveConcurrency, async (target) => {
    const exists = await registryHasPackage(target.name);
    if (exists) {
      summary.skipped++;
      return;
    }
    const dir = mkdtempSync(join(tmpdir(), "invar-icons-bootstrap-"));
    try {
      const pkg = {
        name: target.name,
        version: "0.0.0-bootstrap.0",
        description: `Bootstrap placeholder for ${target.name}`,
        license: "MIT",
        repository: {
          type: "git",
          url: "git+https://github.com/AFK-surf/invar-ui.git",
          directory: "npm/icons-react",
        },
      };
      writeFileSync(join(dir, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
      writeFileSync(join(dir, "LICENSE"), licenseText);
      writeFileSync(join(dir, "README.md"), `# ${target.name}\n\nBootstrap placeholder.\n`);
      const args = ["publish", dir, "--ignore-scripts", "--tag", "bootstrap", "--access", "public", "--loglevel=error"];
      if (opts.dryRun) args.push("--dry-run");
      if (opts.interactive) {
        execFileSync("npm", args, { cwd: PKG_ROOT, stdio: "inherit" });
        if (opts.delayMs > 0) await sleep(opts.delayMs);
      } else {
        await execNpmWithRetry(args, { maxRetries: opts.maxRetries });
      }
      if (opts.dryRun) summary.dryRun++;
      else summary.published++;
      console.log(`${opts.dryRun ? "[dry-run] " : ""}bootstrapped ${target.name}`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  console.log(`Bootstrap complete: published=${summary.published} dryRun=${summary.dryRun} skipped=${summary.skipped}`);
}

function isTrustBound(stdout) {
  return stdout.includes("npm-icons-react.yml") && stdout.includes("AFK-surf/invar-ui") && stdout.includes("npm-release");
}

async function runTrust(targets, opts) {
  const summary = { skipped: 0, bound: 0, dryRun: 0 };
  for (const target of targets) {
    const bindArgs = [
      "trust",
      "github",
      target.name,
      "--file",
      "npm-icons-react.yml",
      "--repo",
      "AFK-surf/invar-ui",
      "--env",
      "npm-release",
      "--allow-publish",
      "-y",
    ];
    if (opts.dryRun) {
      // Zero network or npm CLI calls in --dry-run
      summary.dryRun++;
      console.log(`[dry-run] npm ${bindArgs.join(" ")}`);
      continue;
    }

    let alreadyBound = false;
    try {
      const { stdout } = await execNpmWithRetry(["trust", "list", target.name], { maxRetries: opts.maxRetries });
      if (isTrustBound(stdout)) alreadyBound = true;
    } catch (err) {
      const msg = `${err.stdout ?? ""}\n${err.stderr ?? ""}\n${err.message ?? ""}`;
      if (/E404|404|No trust|not found/i.test(msg)) {
        alreadyBound = false;
      } else if (/\bEOTP\b|one-time pass/i.test(msg)) {
        if (!process.stdin.isTTY || !process.stdout.isTTY) {
          throw new Error(`EOTP: run --trust in an interactive terminal (TTY) to complete 2FA for ${target.name}`);
        }
        // Interactive TTY 2FA unlock (opens npm's 5-minute 2FA window on real npm)
        try {
          execFileSync("npm", ["trust", "list", target.name], { cwd: PKG_ROOT, stdio: "inherit" });
        } catch {
          // Ignore 404 from interactive list; next check handles bound/unbound cleanly
        }
        try {
          const { stdout } = await execNpmWithRetry(["trust", "list", target.name], { maxRetries: 1 });
          if (isTrustBound(stdout)) alreadyBound = true;
        } catch (retryErr) {
          const retryMsg = `${retryErr.stdout ?? ""}\n${retryErr.stderr ?? ""}\n${retryErr.message ?? ""}`;
          if (!/E404|404|No trust|not found|\bEOTP\b|one-time pass/i.test(retryMsg)) {
            throw retryErr;
          }
          // Per-request OTP registry or unbound: proceed straight to interactive `npm trust github`
          alreadyBound = false;
        }
      } else {
        throw err;
      }
    }

    if (alreadyBound) {
      summary.skipped++;
      continue;
    }
    execFileSync("npm", bindArgs, { cwd: PKG_ROOT, stdio: "inherit" });
    summary.bound++;
    console.log(`trusted ${target.name}`);
    if (opts.delayMs > 0) await sleep(opts.delayMs);
  }
  console.log(`Trust complete: bound=${summary.bound} dryRun=${summary.dryRun} skipped=${summary.skipped}`);
}

async function runDryRunPublish(targets, version, opts) {
  // Discard unpacked entries immediately for non-sample packages; retain only up to 3 samples for `npm publish --dry-run`.
  const sampleTargets = targets.length <= 3 ? targets : [targets[0], targets[1], targets[2]];
  const sampleSet = new Set(sampleTargets.map((t) => t.slug));
  const sampleVerified = new Map();
  const verifiedSlugs = new Set();
  const targetBySlug = new Map(targets.map((t) => [t.slug, t]));

  const verifyOne = (target) => {
    const tgzPath = join(opts.tarballsDir, `invar-icons-react-${target.slug}-${version}.tgz`);
    const result = verifyTarball(tgzPath, target.name, version, target.slug === "all");
    verifiedSlugs.add(target.slug);
    if (sampleSet.has(target.slug)) {
      sampleVerified.set(target.slug, result);
    }
  };

  const missing = targets.filter(
    (t) => !existsSync(join(opts.tarballsDir, `invar-icons-react-${t.slug}-${version}.tgz`)),
  );
  if (missing.length > 0) {
    if (!opts.buildMissing) {
      throw new Error(`Missing ${missing.length} tarball(s) in ${opts.tarballsDir}`);
    }
    await buildPackagesStreaming(
      missing,
      {
        outDir: resolve(opts.tarballsDir, ".."),
        emitDir: false,
        emitPack: true,
        jobs: opts.jobs,
      },
      (res) => {
        const target = targetBySlug.get(res.slug);
        if (target) verifyOne(target);
      },
    ).promise;
  }

  for (const target of targets) {
    if (!verifiedSlugs.has(target.slug)) {
      verifyOne(target);
    }
  }

  const stage = mkdtempSync(join(tmpdir(), "invar-icons-dryrun-"));
  try {
    await runPool(sampleTargets, Math.min(3, opts.concurrency), async (target) => {
      const { manifest, entries } = sampleVerified.get(target.slug);
      const patchedManifest = JSON.stringify({ ...manifest, version: "0.0.0-ci" }, null, 2) + "\n";
      const repackEntries = [];
      for (const [path, content] of entries.entries()) {
        repackEntries.push({
          path,
          content: path === "package/package.json" ? patchedManifest : content,
        });
      }
      const { tgz } = createDeterministicTgz(repackEntries, 1);
      const tmpTgz = join(stage, `ci-${target.slug}.tgz`);
      writeFileSync(tmpTgz, tgz);
      await execNpmWithRetry(
        ["publish", tmpTgz, "--ignore-scripts", "--tag", "ci", "--access", "public", "--dry-run", "--loglevel=error"],
        { cwd: stage, maxRetries: opts.maxRetries },
      );
      console.log(`[dry-run] npm publish verified ${target.name}@${version}`);
    });
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }

  console.log(
    `Publish complete: published=0 dryRun=${targets.length} (npmDryRunSamples=${sampleTargets.length}) skipped=0`,
  );
}

async function runPublish(targets, opts) {
  const tStart = Date.now();
  const version = JSON.parse(readFileSync(resolve(PKG_ROOT, "package.json"), "utf8")).version;

  if (opts.dryRun) {
    await runDryRunPublish(targets, version, opts);
    return;
  }

  const registry = getRegistryUrl();
  const regUrl = new URL(registry);
  if (process.env.GITHUB_ACTIONS !== "true" && regUrl.hostname === "registry.npmjs.org" && !opts.allowLocalPublish) {
    throw new Error(
      "Refusing direct publish to registry.npmjs.org outside GitHub Actions without --allow-local-publish",
    );
  }

  const deadlineMs = opts.deadlineSeconds ? tStart + opts.deadlineSeconds * 1000 : null;
  // Reserve 20s drain buffer so in-flight uploads finish cleanly before hard deadlineSeconds
  const cutoffMs = deadlineMs !== null ? Math.max(tStart + 5000, deadlineMs - 20_000) : null;

  // 16-way registry-first check so resumes skip already-published packages in ~1s
  const pending = [];
  let skipped = 0;
  await runPool(targets, 16, async (target) => {
    const already = await registryHasPackage(target.name, version, deadlineMs, opts.retryBaseMs);
    if (already) skipped++;
    else pending.push(target);
  });

  if (pending.length === 0) {
    console.log(`Publish complete: published=0 skipped=${skipped} remaining=0`);
    return;
  }

  const oidc = isOidcMode();
  const staticToken = oidc ? null : resolveStaticAuthToken(regUrl);
  if (!oidc && !staticToken) {
    throw new Error(
      `No npm publish auth configured for ${registry}: enable GitHub Actions OIDC (id-token: write) or set NODE_AUTH_TOKEN / NPM_TOKEN / .npmrc _authToken`,
    );
  }
  const ctx = {
    registry,
    regUrl,
    oidc,
    staticToken,
    authTokenKey: getAuthTokenKey(regUrl),
    npmVersion: getNpmVersionCached(),
    maxRetries: opts.maxRetries,
    retryBaseMs: opts.retryBaseMs,
    deadlineMs,
  };

  const targetBySlug = new Map(pending.map((t) => [t.slug, t]));
  const existingTargets = [];
  const missingTargets = [];
  for (const t of pending) {
    if (existsSync(join(opts.tarballsDir, `invar-icons-react-${t.slug}-${version}.tgz`))) {
      existingTargets.push(t);
    } else {
      missingTargets.push(t);
    }
  }

  if (missingTargets.length > 0 && !opts.buildMissing) {
    throw new Error(`Missing ${missingTargets.length} tarball(s) in ${opts.tarballsDir}`);
  }

  // Streaming async queue: existing tarballs + newly built tarballs flow directly into 12 upload consumers
  const queue = [...existingTargets];
  const waiters = [];
  let producerDone = missingTargets.length === 0;
  let cutoffReached = cutoffMs !== null && Date.now() >= cutoffMs;
  let fatalError = null;

  const wakeAll = () => {
    while (waiters.length > 0) waiters.shift()();
  };
  const pushTarget = (target) => {
    if (!target || cutoffReached || fatalError) return;
    queue.push(target);
    if (waiters.length > 0) waiters.shift()();
  };
  const popTarget = async () => {
    while (queue.length === 0) {
      if (producerDone || cutoffReached || fatalError) return null;
      await new Promise((r) => waiters.push(r));
    }
    if (cutoffReached || fatalError) return null;
    return queue.shift();
  };

  let builder = null;
  let cutoffTimer = null;
  if (cutoffMs !== null) {
    const remainingMs = Math.max(0, cutoffMs - Date.now());
    cutoffTimer = setTimeout(() => {
      cutoffReached = true;
      if (builder) builder.cancel();
      wakeAll();
    }, remainingMs);
    cutoffTimer.unref?.();
  }

  let buildPromise = Promise.resolve();
  if (missingTargets.length > 0 && !cutoffReached) {
    builder = buildPackagesStreaming(
      missingTargets,
      {
        outDir: resolve(opts.tarballsDir, ".."),
        emitDir: false,
        emitPack: true,
        jobs: opts.jobs,
      },
      (res) => {
        pushTarget(targetBySlug.get(res.slug));
      },
    );
    buildPromise = builder.promise
      .catch((err) => {
        if (!cutoffReached) fatalError = fatalError ?? err;
      })
      .finally(() => {
        producerDone = true;
        wakeAll();
      });
  } else {
    producerDone = true;
  }

  let published = 0;
  let conflictSkipped = 0;

  const consumers = Array.from({ length: Math.min(opts.concurrency, pending.length) }, async () => {
    while (true) {
      if (fatalError || (cutoffMs !== null && Date.now() >= cutoffMs)) {
        if (cutoffMs !== null && Date.now() >= cutoffMs) {
          cutoffReached = true;
          if (builder) builder.cancel();
          wakeAll();
        }
        break;
      }
      const target = await popTarget();
      if (!target) break;
      const tgzPath = join(opts.tarballsDir, `invar-icons-react-${target.slug}-${version}.tgz`);
      try {
        const status = await publishOne(target, tgzPath, version, ctx);
        if (status === "published") {
          published++;
          console.log(`published ${target.name}@${version}`);
        } else {
          conflictSkipped++;
          console.log(`already published ${target.name}@${version} (skipped)`);
        }
      } catch (err) {
        if (cutoffReached || (cutoffMs !== null && Date.now() >= cutoffMs)) {
          cutoffReached = true;
          if (builder) builder.cancel();
          wakeAll();
          break;
        }
        fatalError = fatalError ?? err;
        if (builder) builder.cancel();
        wakeAll();
        break;
      }
    }
  });

  try {
    await Promise.all([buildPromise, ...consumers]);
  } finally {
    if (cutoffTimer) clearTimeout(cutoffTimer);
  }

  if (fatalError) throw fatalError;

  const totalSkipped = skipped + conflictSkipped;
  const remaining = Math.max(0, pending.length - published - conflictSkipped);
  console.log(`Publish complete: published=${published} skipped=${totalSkipped} remaining=${remaining}`);
  if (remaining > 0) {
    console.error(
      `Deadline reached with ${remaining} package(s) remaining. Resume with: gh workflow run npm-icons-react.yml --ref icons-react-v${version} -f dry_run=false -f release_tag=icons-react-v${version}`,
    );
    if (!opts.allowPartial) process.exit(2);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const targets = selectTargets(opts);
  if (opts.mode === "list") {
    for (const t of targets) console.log(t.name);
    return;
  }
  if (opts.mode === "bootstrap") {
    await runBootstrap(targets, opts);
  } else if (opts.mode === "trust") {
    await runTrust(targets, opts);
  } else if (opts.mode === "publish") {
    await runPublish(targets, opts);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
