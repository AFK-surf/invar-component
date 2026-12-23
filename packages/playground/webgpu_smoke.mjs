// node webgpu_smoke.mjs <base url> <out dir> — the playground in the system's Google Chrome over the DevTools protocol
// only (no automation flag, no npm packages), on its default desktop backend: each page must come up on WebGPU
// (`__mbhost.backendInfo().backend === "webgpu"`, `__perf.webgpuSource` set), fetch host_webgpu at most once, raise no
// console or page error, and draw a picture that is not blank (read back from the PNG it wrote). Writes webgpu.json.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";

const [base, outDir] = process.argv.slice(2);
if (!base || !outDir) throw new Error("usage: node webgpu_smoke.mjs <base url> <out dir>");
fs.mkdirSync(outDir, { recursive: true });
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-wgpu-"));
const proc = spawn(chrome, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--use-angle=metal", "--disable-blink-features=AutomationControlled", "--enable-gpu", "--ignore-gpu-blocklist",
  "--enable-gpu-rasterization", "--hide-scrollbars", "--window-size=1280,800", "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });
let port = 0;
for (let i = 0; i < 100 && !port; i++) {
  await sleep(100);
  try { port = Number(fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch {}
}
if (!port) throw new Error("Chrome did not open its DevTools port");

async function newPage() {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const waiting = new Map();
  const errors = [];
  const requests = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && waiting.has(m.id)) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.rej(new Error(JSON.stringify(m.error))) : w.res(m.result); return; }
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push("console: " + m.params.args.map(a => a.value ?? a.description).join(" "));
    if (m.method === "Runtime.exceptionThrown") errors.push("page: " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errors.push("log: " + m.params.entry.text + " " + (m.params.entry.url || ""));
    if (m.method === "Network.requestWillBeSent") requests.push(m.params.request.url);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; waiting.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable"); await send("Network.enable");
  const evalJs = async expr => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
  return { send, evalJs, errors, requests, close: () => { try { ws.close(); } catch {} } };
}

async function waitReady(p, ms = 25000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await p.evalJs("!!(window.__perf && window.__perf.firstFrameMs > 0)")) return true;
    await sleep(100);
  }
  return false;
}

// A PNG read back (8-bit RGB/RGBA, non-interlaced, as Chrome writes them): its distinct colours and luma spread.
function pngStats(buf) {
  let off = 8, w = 0, h = 0, ct = 0, bd = 0;
  const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off), type = buf.toString("latin1", off + 4, off + 8), data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); bd = data[8]; ct = data[9]; if (data[12]) throw new Error("interlaced"); }
    if (type === "IDAT") idat.push(data);
    off += 12 + len;
  }
  if (bd !== 8 || (ct !== 2 && ct !== 6)) throw new Error(`unsupported png ct=${ct} bd=${bd}`);
  const bpp = ct === 6 ? 4 : 3, stride = w * bpp, raw = zlib.inflateSync(Buffer.concat(idat));
  const px = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const row = px.subarray(y * stride, (y + 1) * stride), up = y ? px.subarray((y - 1) * stride, y * stride) : null;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? row[x - bpp] : 0, b = up ? up[x] : 0, c = up && x >= bpp ? up[x - bpp] : 0;
      let v = src[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p0 = a + b - c, pa = Math.abs(p0 - a), pb = Math.abs(p0 - b), pc = Math.abs(p0 - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      row[x] = v & 255;
    }
  }
  const colours = new Set();
  let lo = 255, hi = 0, sum = 0;
  for (let i = 0; i < px.length; i += bpp) {
    colours.add((px[i] << 16) | (px[i + 1] << 8) | px[i + 2]);
    const l = (px[i] * 299 + px[i + 1] * 587 + px[i + 2] * 114) / 1000;
    lo = Math.min(lo, l); hi = Math.max(hi, l); sum += l;
  }
  return { width: w, height: h, colours: colours.size, lumaMin: Math.round(lo), lumaMax: Math.round(hi), lumaMean: Math.round(sum / (w * h)) };
}

const shots = [
  ["01_webgpu_light_library_1280", 1280, 800, "#/components", ""],
  ["10_webgpu_light_home_1280", 1280, 800, "#/", ""],
  ["02_webgpu_dark_desktop_1280", 1280, 800, "#/desktop", "dark"],
  ["03_webgpu_light_desktop_button_1280", 1280, 800, "#/desktop/button", ""],
  ["04_webgpu_light_create_1280", 1280, 800, "#/create", ""],
  ["09_webgpu_liquid_glass_1280", 1280, 800, "#/components/tab-bar", "glass"],
  ["11_webgpu_light_colors_1280", 1280, 800, "#/colors", ""],
  ["12_webgpu_dark_colors_390", 390, 844, "#/colors", "dark"],
];
const report = { shots: [] };
let first = true;
for (const [name, w, h, hash, flags] of shots) {
  const p = await newPage();
  if (first) {
    // (the first page cold: nothing of the origin cached, so host_webgpu is really fetched over the wire)
    await p.send("Network.clearBrowserCache");
    await p.send("Storage.clearDataForOrigin", { origin: new URL(base).origin, storageTypes: "all" });
    first = false;
  }
  await p.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: false });
  const url = base + (flags ? "?pg=" + flags : "") + hash;
  await p.send("Page.navigate", { url });
  const ready = await waitReady(p);
  await sleep(1500);
  const facts = await p.evalJs(`(async () => {
    let adapter = "";
    try { const a = await navigator.gpu?.requestAdapter(); const i = a && (a.info || (a.requestAdapterInfo && await a.requestAdapterInfo())); adapter = i ? [i.vendor, i.architecture, i.description].filter(Boolean).join(" ") : (a ? "adapter" : ""); } catch (e) { adapter = "error: " + e; }
    const info = window.__mbhost && window.__mbhost.backendInfo ? window.__mbhost.backendInfo() : null;
    const pf = window.__perf || {};
    return { webdriver: navigator.webdriver, hasGpu: !!navigator.gpu, adapter, backendInfo: info,
      perf: { webgpuSource: pf.webgpuSource, jsSource: pf.jsSource, wasmSource: pf.wasmSource, firstFrameMs: pf.firstFrameMs, navToFirstFrameMs: pf.navToFirstFrameMs, wireBytes: pf.wireBytes },
      webgpuUrl: window.__invarWebgpuUrl || "" };
  })()`);
  const shot = await p.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const png = Buffer.from(shot.data, "base64");
  fs.writeFileSync(path.join(outDir, name + ".png"), png);
  const readback = pngStats(fs.readFileSync(path.join(outDir, name + ".png")));
  const wgpuFetches = p.requests.filter(u => /\/host_webgpu\.[0-9a-f]{12}\.js(\.gzb)?$/.test(u.split("?")[0]));
  const problems = [];
  if (!ready) problems.push("not ready");
  if (p.errors.length) problems.push(p.errors.length + " error(s)");
  if (facts.webdriver !== false) problems.push("webdriver=" + facts.webdriver);
  if (facts.backendInfo?.backend !== "webgpu") problems.push("backend=" + JSON.stringify(facts.backendInfo));
  if (!facts.perf.webgpuSource) problems.push("webgpuSource empty");
  if (wgpuFetches.length > 1) problems.push("host_webgpu fetched " + wgpuFetches.length + "x");
  if (readback.colours < 64 || readback.lumaMax - readback.lumaMin < 64) problems.push("picture looks blank " + JSON.stringify(readback));
  report.shots.push({ name, url, ready, errors: p.errors.slice(), ...facts, hostWebgpuFetches: wgpuFetches, readback, problems });
  console.log(name, ready ? "ready" : "NOT READY", "backend=" + facts.backendInfo?.backend, "webgpuSource=" + facts.perf.webgpuSource,
    "wgpuFetches=" + wgpuFetches.length, "errors=" + p.errors.length, "webdriver=" + facts.webdriver, "readback=" + JSON.stringify(readback),
    problems.length ? "PROBLEMS: " + problems.join("; ") : "OK");
  p.close();
}
fs.writeFileSync(path.join(outDir, "webgpu.json"), JSON.stringify(report, null, 2));
proc.kill("SIGTERM");
await sleep(300);
fs.rmSync(profile, { recursive: true, force: true });
const bad = report.shots.filter(s => s.problems.length);
console.log(bad.length ? `${bad.length} webgpu shot(s) with problems` : "webgpu smoke clean");
process.exit(bad.length ? 1 : 0);
