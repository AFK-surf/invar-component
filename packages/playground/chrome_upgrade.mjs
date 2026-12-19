// node chrome_upgrade.mjs <url of current/> <out.json> -- <deploy command...>
// A real upgrade in the system's Chrome: the release `current` points at now (the live one) is opened and cached,
// the deploy command swaps `current` to the new release, and the page is reloaded: what that reload fetched, whether
// it took a wasm patch, and when its first frame came, written to out.json.
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const sep = process.argv.indexOf("--");
const [url, out] = process.argv.slice(2, sep);
const deploy = process.argv.slice(sep + 1);
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-upgrade-"));
const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run",
  "--use-angle=metal", "--disable-blink-features=AutomationControlled", "--enable-gpu", "--ignore-gpu-blocklist", "about:blank"], { stdio: "ignore" });
let port = 0;
for (let i = 0; i < 100 && !port; i++) {
  await sleep(100);
  try { port = Number(fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch {}
}
const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0, wire = 0;
const waiting = new Map(), errors = [], fetched = [];
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.id && waiting.has(m.id)) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.rej(new Error(JSON.stringify(m.error))) : w.res(m.result); return; }
  if (m.method === "Network.loadingFinished") wire += m.params.encodedDataLength;
  if (m.method === "Network.responseReceived") fetched.push(m.params.response.url.replace(/^.*\//, "") + " " + m.params.response.status);
  if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map(a => a.value ?? a.description).join(" "));
};
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; waiting.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async e => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result.value;
const ready = async () => { for (let i = 0; i < 200; i++) { if (await evalJs("!!(window.__perf && window.__perf.firstFrameMs > 0)")) return true; await sleep(100); } return false; };
const perf = () => evalJs("JSON.parse(JSON.stringify({ firstFrameMs: __perf.firstFrameMs, navToFirstFrameMs: __perf.navToFirstFrameMs, wasmSource: __perf.wasmSource, wasmUrl: __perf.wasmUrl, deltaBytes: __perf.deltaBytes, wireBytes: __perf.wireBytes }))");
await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 2, mobile: false });

// One stage: ready, not flagged as automation, the errors it raised, the wasm it loaded (its hash), what it fetched.
const hashOf = u => ((u || "").match(/\.([0-9a-f]{12})\.wasm/) || [])[1] || "";
async function stage(name, go, expect) {
  wire = 0; fetched.length = 0;
  const errAt = errors.length;
  await go();
  const isReady = await ready();
  await sleep(1500);
  const p = await perf();
  const webdriver = await evalJs("navigator.webdriver");
  const hash = hashOf(p.wasmUrl);
  const errs = errors.slice(errAt);
  const ok = isReady && webdriver === false && errs.length === 0 && (!expect || hash === expect);
  return { name, ok, ready: isReady, webdriver, errors: errs, wasm_hash: hash, expected_hash: expect || null, wire_bytes: wire, ...p, fetched: fetched.slice() };
}
const expectOld = process.env.EXPECT_OLD || "", expectNew = process.env.EXPECT_NEW || "";
// 1. the live release, cold
const live = await stage("live_cold", () => send("Page.navigate", { url }), expectOld);
// 2. the deploy swaps `current`; reload: the new release over the live one's cache
const deployOut = execFileSync(deploy[0], deploy.slice(1), { encoding: "utf8" });
const upgrade = await stage("upgrade", () => send("Page.reload", { ignoreCache: false }), expectNew);
// 3. reload again: the new release warm
const warm = await stage("new_warm", () => send("Page.reload", { ignoreCache: false }), expectNew);
const stages = [live, upgrade, warm];
const pass = stages.every(x => x.ok);
const report = { pass, live_cold: live, upgrade, new_warm: warm, deploy: deployOut.trim() };
fs.writeFileSync(out, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ pass, stages: stages.map(x => ({ name: x.name, ok: x.ok, ready: x.ready, webdriver: x.webdriver, errors: x.errors.length, wasm: x.wasm_hash, expected: x.expected_hash, wire: x.wire_bytes, first_frame_ms: x.firstFrameMs, nav_to_first_frame_ms: x.navToFirstFrameMs, src: x.wasmSource })) }));
proc.kill("SIGTERM");
await sleep(300);
fs.rmSync(profile, { recursive: true, force: true });
// (a gate: every stage ready, unflagged, error-free and on the wasm it should be, else a failing exit)
process.exit(pass ? 0 : 1);
