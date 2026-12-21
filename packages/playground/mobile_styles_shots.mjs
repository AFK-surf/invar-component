// node mobile_styles_shots.mjs <base url> <out dir> [name-filter]
// Real Google Chrome WebGPU screenshots of #/mobile-styles (the 9-style gallery) and #/mobile-styles/<slug> (the
// two-phone stage), at 2x, every scene checked ready on the WebGPU backend with no page error.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [base, outDir, only] = process.argv.slice(2);
if (!base || !outDir) throw new Error("usage: node mobile_styles_shots.mjs <base url> <out dir> [name-filter]");
fs.mkdirSync(outDir, { recursive: true });
const systemChrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const testingChrome = path.join(os.homedir(), ".cache/invar-component-tools/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
const chrome = process.env.CHROME || (fs.existsSync(systemChrome) ? systemChrome : testingChrome);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const within = (pr, ms, what) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout: " + what)), ms))]);
setTimeout(() => { console.log("mobile_styles_shots: FAIL (timeout 300s)"); process.exit(2); }, 300000).unref();

const scenes = [
  ["01_overview_light_1280", 1280, 800, "#/mobile-styles", ""],
  ["02_overview_dark_1280", 1280, 800, "#/mobile-styles", "dark"],
  ["03_overview_all_light_1440", 1440, 1640, "#/mobile-styles", ""],
  ["04_overview_all_dark_1440", 1440, 1640, "#/mobile-styles", "dark"],
  ["05_duolingo_1280", 1280, 1180, "#/mobile-styles/duolingo", ""],
  ["06_grok_1280", 1280, 1180, "#/mobile-styles/grok", ""],
  ["07_airbnb_1280", 1280, 1180, "#/mobile-styles/airbnb", ""],
  ["08_family_1280", 1280, 1180, "#/mobile-styles/family", ""],
  ["09_cash_app_1280", 1280, 1180, "#/mobile-styles/cash-app", ""],
  ["10_luma_1280", 1280, 1180, "#/mobile-styles/luma", ""],
  ["11_cosmos_1280", 1280, 1180, "#/mobile-styles/cosmos", ""],
  ["12_aave_1280", 1280, 1180, "#/mobile-styles/aave", ""],
  ["13_shopify_1280", 1280, 1180, "#/mobile-styles/shopify", ""],
  ["14_duolingo_dark_shell_1280", 1280, 1180, "#/mobile-styles/duolingo", "dark"],
  ["15_overview_390", 390, 844, "#/mobile-styles", ""],
  ["16_detail_cash_app_390", 390, 844, "#/mobile-styles/cash-app", ""],
  ["17_detail_luma_390", 390, 844, "#/mobile-styles/luma", "dark"],
].filter(s => !only || s[0].includes(only));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-ms-shots-"));
const proc = spawn(chrome, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--use-angle=metal", "--disable-blink-features=AutomationControlled", "--enable-gpu", "--ignore-gpu-blocklist",
  "--enable-gpu-rasterization", "--hide-scrollbars", "about:blank",
], { stdio: "ignore" });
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
  const waiting = new Map(), errors = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && waiting.has(m.id)) {
      const w = waiting.get(m.id);
      waiting.delete(m.id);
      m.error ? w.rej(new Error(JSON.stringify(m.error))) : w.res(m.result);
      return;
    }
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map(a => a.value ?? a.description).join(" "));
  };
  const send = (method, params = {}) => within(new Promise((res, rej) => {
    const i = ++id;
    waiting.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  }), 20000, method);
  await send("Page.enable");
  await send("Runtime.enable");
  const evalJs = async e => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result.value;
  return { send, evalJs, errors, close: () => { try { ws.close(); } catch {} } };
}

let failed = 0;
const report = [];
try {
  for (const [name, w, h, hash, flags] of scenes) {
    const p = await newPage();
    await p.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: w < 500 });
    await p.send("Page.navigate", { url: base + (flags ? "?pg=" + flags : "") + hash });
    let ready = false;
    for (let i = 0; i < 400; i++) {
      if (await p.evalJs("!!(window.__invarReady && window.__perf && window.__perf.firstFrameMs > 0)")) { ready = true; break; }
      await sleep(50);
    }
    await sleep(1600);
    const png = Buffer.from((await p.send("Page.captureScreenshot", { format: "png" })).data, "base64");
    fs.writeFileSync(path.join(outDir, name + ".png"), png);
    const info = await p.evalJs("({ backend: window.__mbhost?.backendInfo?.().backend || '', hash: location.hash })");
    const bad = !ready || p.errors.length > 0 || info.backend !== "webgpu" || info.hash !== hash;
    if (bad) failed++;
    report.push({ name, w, h, hash, flags, ready, backend: info.backend, errors: p.errors });
    console.log(name, `${w}x${h}`, "ready=" + ready, "backend=" + info.backend, "hash=" + info.hash, "errors=" + p.errors.length, bad ? "FAIL " + p.errors.join("; ") : "OK");
    p.close();
  }
} finally {
  try { proc.kill(); } catch {}
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
fs.writeFileSync(path.join(outDir, "mobile_styles_shots.json"), JSON.stringify(report, null, 2));
console.log(failed ? `mobile_styles_shots: ${failed} failed` : `mobile_styles_shots: all ${report.length} OK`);
process.exit(failed ? 1 : 0);
