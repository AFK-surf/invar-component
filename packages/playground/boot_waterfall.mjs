// node boot_waterfall.mjs <url> <out.json> [--upgrade-cmd "<cmd>"]
// Measures cold load, warm reload (and optional delta upgrade) in real Google Chrome over CDP:
// FCP, loadingVisibleMs, jsLoadMs, wasmFetchMs, compileInstantiateMs, gpuInitMs,
// firstFrameMs, navToFirstFrameMs, wireBytes, wasmSource, backend, resource breakdown.
import { spawn, execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const args = process.argv.slice(2);
const url = args[0];
const out = args[1];
let upgradeCmd = "";
const ui = args.indexOf("--upgrade-cmd");
if (ui >= 0 && args[ui + 1]) upgradeCmd = args[ui + 1];
if (!url || !out) throw new Error("usage: node boot_waterfall.mjs <url> <out.json> [--upgrade-cmd <cmd>]");

const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-waterfall-"));
const proc = spawn(chrome, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--use-angle=metal", "--disable-blink-features=AutomationControlled", "--enable-gpu", "--ignore-gpu-blocklist",
  "--enable-gpu-rasterization", "about:blank",
], { stdio: "ignore" });

let port = 0;
for (let i = 0; i < 100 && !port; i++) {
  await sleep(100);
  try { port = Number(fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch {}
}
if (!port) throw new Error("Chrome did not open DevTools port");

const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let id = 0, wireBytes = 0;
const waiting = new Map(), errors = [], reqs = [];
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.id && waiting.has(m.id)) {
    const w = waiting.get(m.id);
    waiting.delete(m.id);
    m.error ? w.rej(new Error(JSON.stringify(m.error))) : w.res(m.result);
    return;
  }
  if (m.method === "Network.loadingFinished") wireBytes += m.params.encodedDataLength || 0;
  if (m.method === "Network.responseReceived") {
    const r = m.params.response;
    reqs.push({
      url: r.url.replace(/^.*\//, ""),
      status: r.status,
      fromDiskCache: !!r.fromDiskCache,
      encodedDataLength: r.encodedDataLength || 0,
      mimeType: r.mimeType,
    });
  }
  if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") {
    errors.push(m.params.args.map(a => a.value ?? a.description).join(" "));
  }
};
const send = (method, params = {}) => new Promise((res, rej) => {
  const i = ++id;
  waiting.set(i, { res, rej });
  ws.send(JSON.stringify({ id: i, method, params }));
});
const evalJs = async e => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result.value;

await send("Page.enable");
await send("Runtime.enable");
await send("Network.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 2, mobile: false });

// Track #boot visibility duration if present
const BOOT_OBSERVER = `(() => {
  window.__wf = { bootSeenAt: null, bootGoneAt: null, hasLoadingText: false };
  const check = () => {
    const b = document.getElementById("boot");
    const now = performance.now();
    if (b) {
      const txt = (b.textContent || "");
      if (/loading|starting/i.test(txt)) window.__wf.hasLoadingText = true;
      if (window.__wf.bootSeenAt === null) window.__wf.bootSeenAt = now;
      const st = getComputedStyle(b);
      if (parseFloat(st.opacity) <= 0.01 && window.__wf.bootGoneAt === null) window.__wf.bootGoneAt = now;
    } else if (window.__wf.bootSeenAt !== null && window.__wf.bootGoneAt === null) {
      window.__wf.bootGoneAt = now;
    }
  };
  const mo = new MutationObserver(check);
  const start = () => {
    check();
    if (document.documentElement) mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
  const iv = setInterval(() => {
    check();
    if (window.__invarReady && !document.getElementById("boot")) { clearInterval(iv); mo.disconnect(); }
  }, 16);
})();`;
await send("Page.addScriptToEvaluateOnNewDocument", { source: BOOT_OBSERVER });

async function waitReady(ms = 30000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await evalJs("!!(window.__perf && window.__perf.firstFrameMs > 0)")) return true;
    await sleep(50);
  }
  return false;
}

async function measureStage(name, navFn) {
  wireBytes = 0;
  reqs.length = 0;
  const errAt = errors.length;
  await navFn();
  const ok = await waitReady();
  await sleep(1200);
  const data = await evalJs(`(() => {
    const p = window.__perf || {};
    const wf = window.__wf || {};
    const paints = performance.getEntriesByType("paint").map(e => ({ name: e.name, t: +e.startTime.toFixed(2) }));
    const fcp = paints.find(e => e.name === "first-contentful-paint")?.t ?? null;
    const res = performance.getEntriesByType("resource").map(r => ({
      name: r.name.replace(/^.*\\//, ""),
      start: +r.startTime.toFixed(2),
      dur: +r.duration.toFixed(2),
      transfer: r.transferSize,
      encoded: r.encodedBodySize,
      decoded: r.decodedBodySize,
    }));
    const jsRes = res.filter(r => /\\.(m?js)(\\.gzb)?$/.test(r.name));
    const jsLoadMs = jsRes.length ? +(Math.max(...jsRes.map(r => r.start + r.dur)) - Math.min(...jsRes.map(r => r.start))).toFixed(2) : 0;
    const bi = window.__mbhost && window.__mbhost.backendInfo ? window.__mbhost.backendInfo() : null;
    let loadingVisibleMs = 0;
    if (wf.bootSeenAt !== null) {
      const end = wf.bootGoneAt !== null ? wf.bootGoneAt : (p.navToFirstFrameMs || 0);
      loadingVisibleMs = +Math.max(0, end - wf.bootSeenAt).toFixed(2);
    }
    return {
      fcpMs: fcp,
      loadingVisibleMs,
      hasLoadingText: !!wf.hasLoadingText,
      jsLoadMs,
      wasmFetchMs: p.wasmFetchMs || 0,
      compileInstantiateMs: p.compileInstantiateMs || 0,
      gpuInitMs: p.gpuInitMs || 0,
      firstFrameMs: p.firstFrameMs || 0,
      navToFirstFrameMs: p.navToFirstFrameMs || 0,
      wasmBytes: p.wasmBytes || 0,
      deltaBytes: p.deltaBytes || 0,
      perfWireBytes: p.wireBytes || 0,
      wasmSource: p.wasmSource || "",
      jsSource: p.jsSource || "",
      webgpuSource: p.webgpuSource || "",
      wasmUrl: p.wasmUrl || "",
      backend: bi?.backend || "",
      memoryMB: p.memoryMB || 0,
      resources: res,
    };
  })()`);
  return {
    name,
    ok: ok && errors.length === errAt,
    errors: errors.slice(errAt),
    cdpWireBytes: wireBytes,
    ...data,
    network: reqs.slice(),
  };
}

const stages = [];
stages.push(await measureStage("cold", () => send("Page.navigate", { url })));
stages.push(await measureStage("warm_1", () => send("Page.reload", { ignoreCache: false })));
stages.push(await measureStage("warm_2", () => send("Page.reload", { ignoreCache: false })));
if (upgradeCmd) {
  execSync(upgradeCmd, { stdio: "inherit" });
  stages.push(await measureStage("upgrade_delta", () => send("Page.reload", { ignoreCache: false })));
  stages.push(await measureStage("upgrade_warm", () => send("Page.reload", { ignoreCache: false })));
}

const report = { url, stages };
fs.writeFileSync(out, JSON.stringify(report, null, 2));
for (const s of stages) {
  console.log(`${s.name}: ok=${s.ok} FCP=${s.fcpMs}ms loading=${s.loadingVisibleMs}ms(txt=${s.hasLoadingText}) jsLoad=${s.jsLoadMs}ms wasmFetch=${s.wasmFetchMs}ms compileInst=${s.compileInstantiateMs}ms firstFrame=${s.firstFrameMs}ms navToFF=${s.navToFirstFrameMs}ms wire=${s.cdpWireBytes}B src=${s.wasmSource}/${s.jsSource}/${s.webgpuSource} backend=${s.backend} errs=${s.errors.length}`);
}

proc.kill("SIGTERM");
await sleep(300);
fs.rmSync(profile, { recursive: true, force: true });
process.exit(stages.every(s => s.ok) ? 0 : 1);
