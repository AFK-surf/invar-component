// node r17_verify.mjs <base url> <out dir>
// Round 17 evidence in real Google Chrome WebGPU over CDP: a reload's first paint (index.html's instant shell, with the
// wasm request held back so nothing else can paint) against the GPU's first frame once it is let go, for #/desktop and
// #/components in light and in dark (dark saved by the page itself in localStorage, then a real reload). Per scene the colour at
// the sidebar's ground (80, 300) and the panel's (700, 300) in both frames, their largest channel difference (gate:
// <= 1 of 255), the chosen row's ground, where the Desktop page's Coming soon stands, and a side-by-side picture.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [base, outDir] = process.argv.slice(2);
if (!base || !outDir) throw new Error("usage: node r17_verify.mjs <base url> <out dir>");
fs.mkdirSync(outDir, { recursive: true });
const W = 1280, H = 800, DSF = 2;
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const t00 = Date.now();
const step = s => console.log(`[${((Date.now() - t00) / 1000).toFixed(1)}s] ${s}`);
// (a step that never answers fails the run with where it stood, never hangs it)
const within = (pr, ms, what) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout: " + what)), ms))]);
setTimeout(() => { console.log("r17 verify: FAIL (global timeout 240s)"); process.exit(2); }, 240000).unref();
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-r17-"));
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
if (!port) throw new Error("Chrome did not open DevTools port");

async function newPage() {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const waiting = new Map(), errors = [], listeners = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    for (const l of listeners) l(m);
    if (m.id && waiting.has(m.id)) {
      const w = waiting.get(m.id);
      waiting.delete(m.id);
      m.error ? w.rej(new Error(JSON.stringify(m.error))) : w.res(m.result);
      return;
    }
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map(a => a.value ?? a.description).join(" "));
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    waiting.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const sendT = (method, params = {}) => within(send(method, params), 20000, method);
  await send("Page.enable");
  await send("Runtime.enable");
  const evalJs = async e => (await sendT("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result.value;
  return { send: sendT, evalJs, errors, listeners, close: () => { try { ws.close(); } catch {} } };
}
const shoot = async p => (step("screenshot"), 0) || (await p.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false })).data;
const raf2 = "new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))";

// The page under test, with the wasm held: every request for invar_playground.<h>.wasm paused until let go.
const page = await newPage();
await page.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: DSF, mobile: false });
await page.send("Network.enable");
await page.send("Network.setCacheDisabled", { cacheDisabled: true });
let held = [], holding = false;
page.listeners.push(m => {
  if (m.method !== "Fetch.requestPaused") return;
  const { requestId, request } = m.params;
  if (holding && /invar_playground\.[0-9a-f]{12}\.wasm/.test(request.url)) held.push(requestId);
  else page.send("Fetch.continueRequest", { requestId }).catch(() => {});
});
await page.send("Fetch.enable", { patterns: [{ urlPattern: "*", requestStage: "Request" }] });
const loaded = () => new Promise(res => { const l = m => { if (m.method === "Page.domContentEventFired") { page.listeners.splice(page.listeners.indexOf(l), 1); res(); } }; page.listeners.push(l); });
async function waitReady(ms = 30000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await page.evalJs("!!(window.__invarReady && window.__perf && window.__perf.firstFrameMs > 0)")) return true;
    await sleep(30);
  }
  return false;
}

// Pixels read back by a plain page: the PNGs decoded on a 2D canvas.
const util = await newPage();
await page.send("Page.bringToFront");
async function analyse(shellB64, gpuB64, pts, panelBox) {
  // (a tab in the background draws no frames: only the one at the front is measured)
  await util.send("Page.bringToFront");
  try { return await analyseIn(shellB64, gpuB64, pts, panelBox); } finally { await page.send("Page.bringToFront"); }
}
async function analyseIn(shellB64, gpuB64, pts, panelBox) {
  return util.evalJs(`(async () => {
    const load = b => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = "data:image/png;base64," + b; });
    const [a, b] = await Promise.all([load(${JSON.stringify(shellB64)}), load(${JSON.stringify(gpuB64)})]);
    const data = im => { const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d"); g.drawImage(im, 0, 0); return g.getImageData(0, 0, c.width, c.height); };
    const A = data(a), B = data(b), S = ${DSF};
    const at = (d, x, y) => { const i = ((y * S) * d.width + x * S) * 4; return [d.data[i], d.data[i + 1], d.data[i + 2]]; };
    const pts = ${JSON.stringify(pts)};
    const out = {};
    for (const [k, [x, y]] of Object.entries(pts)) {
      const s = at(A, x, y), g = at(B, x, y);
      out[k] = { at: [x, y], shellRGB: s, gpuRGB: g, maxDeltaRGB: Math.max(...s.map((v, i) => Math.abs(v - g[i]))) };
    }
    // ink in the panel's page area (what differs from its ground), as a box in CSS px, for each frame
    const ink = (d, ground) => {
      const [x0, y0, x1, y1] = ${JSON.stringify(panelBox)};
      let l = 1e9, t = 1e9, r = -1, bt = -1;
      for (let y = y0 * S; y < y1 * S; y++) for (let x = x0 * S; x < x1 * S; x++) {
        const i = (y * d.width + x) * 4;
        if (Math.abs(d.data[i] - ground[0]) + Math.abs(d.data[i + 1] - ground[1]) + Math.abs(d.data[i + 2] - ground[2]) > 24) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); bt = Math.max(bt, y); }
      }
      return r < 0 ? null : { left: l / S, top: t / S, right: (r + 1) / S, bottom: (bt + 1) / S, cx: (l + r + 1) / 2 / S, cy: (t + bt + 1) / 2 / S };
    };
    out.panelInk = { shell: ink(A, at(A, 700, 300)), gpu: ink(B, at(B, 700, 300)) };
    // the whole frame: share of pixels whose largest channel differs by more than 1
    let diff = 0;
    for (let i = 0; i < A.data.length; i += 4) if (Math.max(Math.abs(A.data[i] - B.data[i]), Math.abs(A.data[i + 1] - B.data[i + 1]), Math.abs(A.data[i + 2] - B.data[i + 2])) > 1) diff++;
    out.framePixelsDiffering = +(diff / (A.data.length / 4) * 100).toFixed(2) + "%";
    // the picture: shell left, GPU right, labelled
    const c = document.createElement("canvas"); c.width = a.width * 2 + 24; c.height = a.height + 64;
    const g = c.getContext("2d"); g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(a, 0, 64); g.drawImage(b, a.width + 24, 64);
    g.fillStyle = "#fff"; g.font = "bold 32px -apple-system, sans-serif";
    g.fillText("t=0  #pg-shell (wasm held)", 16, 44); g.fillText("GPU ready (+2 rAF)", a.width + 40, 44);
    g.strokeStyle = "#ff2d55"; g.lineWidth = 3;
    for (const [x, y] of Object.values(pts)) for (const ox of [0, a.width + 24]) { g.beginPath(); g.arc(ox + x * S, 64 + y * S, 14, 0, 7); g.stroke(); }
    out.png = c.toDataURL("image/png").split(",")[1];
    return out;
  })()`);
}

// (sidebar (80, 300) and, on the Library, panel (700, 300) are asked for, but in the GPU's frame they fall on words: the
// Language row's, and the Activity Item demo's "Lin moved it". The gate reads grounds clear of words in both frames
// beside them: the sidebar's at (240, 300), the panel's at (1100, 130) right of the hero (and (700, 300) on Desktop,
// where it is clear), a card's stage at (650, 420), and the chosen row; the asked points are reported as they are.)
const pts = desktop => ({
  sidebar: [80, 300], sidebarGround: [240, 300], panel: [700, 300], panelGround: [1100, 130], panelTopbar: [700, 30],
  ...(desktop ? { desktopRow: [180, 428], stageGround: [650, 360] } : { libraryRow: [150, 100], stageGround: [650, 420] }),
});
const gateKeys = desktop => desktop ? ["sidebarGround", "panelGround", "stageGround", "desktopRow"] : ["sidebarGround", "panelGround", "stageGround", "libraryRow"];
const report = { base, viewport: [W, H, DSF], scenes: [], gate: "maxDeltaRGB <= 1 at every gate point (gateKeys); sidebar (80,300) and Library panel (700,300) reported, on the GPU's words" };

async function scene(name, hash, dark) {
  // (dark: the page itself writes what storage.mjs writes, then a real reload)
  const url = base + hash;
  holding = false;
  const cur = await page.evalJs("location.href");
  if (cur !== url && cur.split("#")[0] === url.split("#")[0]) {
    // (only the hash differs: no new document comes, the reload below opens it on the new hash)
    await page.evalJs(`history.replaceState(null, "", ${JSON.stringify(hash)}); 1`);
  } else if (cur !== url) {
    const l = loaded();
    step(name + ": navigate " + url);
    await page.send("Page.navigate", { url });
    await within(l, 20000, "DOMContentLoaded (navigate)");
    await waitReady();
  }
  await page.evalJs(`localStorage.setItem("invar-component-playground-v1", ${JSON.stringify(JSON.stringify(dark ? [["pg dark", "pg dark 1"]] : [["pg dark", "pg dark 0"]]))}); 1`);
  holding = true; held = [];
  const l = loaded();
  step(name + ": reload, wasm held");
  await page.send("Page.reload", { ignoreCache: false });
  await within(l, 20000, "DOMContentLoaded (reload)");
  for (let i = 0; i < 100 && !held.length; i++) await sleep(50);
  step(name + ": shell painted, held=" + held.length);
  await page.evalJs(raf2);
  await sleep(250);
  const shellState = await page.evalJs(`(() => { const de = document.documentElement, s = document.getElementById("pg-soon"), pn = document.querySelector(".pg-pn");
    const r = s && s.getBoundingClientRect(), p = pn && pn.getBoundingClientRect();
    return { shellPresent: !!document.getElementById("pg-shell"), ready: !!window.__invarReady, cls: de.className, colorScheme: de.style.colorScheme,
      themeColor: document.querySelector('meta[name="theme-color"]')?.content, route: de.dataset.route, side: de.dataset.side, lang: de.dataset.lang,
      htmlBg: getComputedStyle(document.body).backgroundColor,
      soon: r && r.width ? { cx: r.left + r.width / 2, cy: r.top + r.height / 2, text: s.textContent } : null,
      panel: p ? { cx: p.left + p.width / 2, cy: p.top + p.height / 2 } : null }; })()`);
  const heldCount = held.length;
  const shell = await shoot(page);
  const tHold = Date.now();
  holding = false;
  for (const id of held) await page.send("Fetch.continueRequest", { requestId: id }).catch(() => {});
  const ok = await waitReady();
  step(name + ": GPU ready=" + ok);
  await page.evalJs(raf2);
  const gpu = await shoot(page);
  const after = await page.evalJs(`({ shellGone: !document.getElementById("pg-shell"), backend: window.__mbhost?.backendInfo?.().backend || "", webdriver: navigator.webdriver, firstFrameMs: window.__perf?.firstFrameMs, wasmSource: window.__perf?.wasmSource, cls: document.documentElement.className })`);
  const a = await analyse(shell, gpu, pts(hash === "#/desktop"), [272, 70, 1256, 784]);
  fs.writeFileSync(path.join(outDir, `r17_${name}.png`), Buffer.from(a.png, "base64"));
  fs.writeFileSync(path.join(outDir, `r17_${name}_shell.png`), Buffer.from(shell, "base64"));
  fs.writeFileSync(path.join(outDir, `r17_${name}_gpu.png`), Buffer.from(gpu, "base64"));
  delete a.png;
  const keys = gateKeys(hash === "#/desktop");
  const gate = keys.every(k => a[k].maxDeltaRGB <= 1);
  a.gateKeys = keys;
  const r = { name, hash, dark, wasmHeld: heldCount, heldForMs: Date.now() - tHold, ready: ok, shellState, after, ...a, gatePass: gate && ok && heldCount > 0 && shellState.shellPresent && !shellState.ready && after.shellGone && after.backend === "webgpu" };
  report.scenes.push(r);
  console.log(name, JSON.stringify({ gatePass: r.gatePass, points: Object.fromEntries(Object.keys(pts(true)).concat(["libraryRow", "stageGround"]).filter(k => a[k]).map(k => [k, [a[k].shellRGB.join(","), a[k].gpuRGB.join(","), a[k].maxDeltaRGB]])), soon: [r?.shellState?.soon, a.panelInk], held: heldCount, backend: after.backend, wasm: after.wasmSource }));
}

await scene("desktop_light", "#/desktop", false);
await scene("desktop_dark", "#/desktop", true);
await scene("library_light", "#/components", false);
await scene("library_dark", "#/components", true);
// Home: the pictures the boot page shows (shell_shots.mjs) against the page they were taken of, once it rests.
async function home(name, w, dark, lang, most, h = 900) {
  holding = false;
  await page.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: DSF, mobile: false });
  await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  holding = true; held = [];
  const l = loaded();
  step(name + ": navigate, wasm held");
  await page.send("Page.navigate", { url: `${base}?home=${name}&pg=${dark ? "dark" : "light"},${lang}#/` });
  await within(l, 20000, "DOMContentLoaded (home)");
  const layers = w < 960 ? 1 : 2;
  const shown = `["--sw", "--sa"].filter(k => document.documentElement.style.getPropertyValue(k)).length`;
  for (let i = 0; i < 100 && (!held.length || await page.evalJs(shown) < layers); i++) await sleep(50);
  const up = await page.evalJs(shown);
  await page.evalJs(raf2);
  const shell = await shoot(page), heldCount = held.length;
  holding = false;
  for (const id of held) await page.send("Fetch.continueRequest", { requestId: id }).catch(() => {});
  const ok = await waitReady();
  for (let i = 0; i < 100 && await page.evalJs("!!document.getElementById('pg-shell') || window.__shellWaits()"); i++) await sleep(50);
  await page.evalJs(raf2);
  const gone = await page.evalJs("!document.getElementById('pg-shell')");
  const gpu = await shoot(page);
  const far = await util.evalJs(`(async () => {
    const px = async b => { const i = await createImageBitmap(await (await fetch("data:image/png;base64," + b)).blob()), c = new OffscreenCanvas(i.width, i.height), g = c.getContext("2d"); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; };
    const A = await px(${JSON.stringify(shell)}), B = await px(${JSON.stringify(gpu)});
    let n = 0;
    for (let i = 0; i < A.length; i += 4) if (Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])) > 32) n++;
    return +(n / (A.length / 4) * 100).toFixed(2);
  })()`);
  fs.writeFileSync(path.join(outDir, `r17_${name}_shell.png`), Buffer.from(shell, "base64"));
  fs.writeFileSync(path.join(outDir, `r17_${name}_gpu.png`), Buffer.from(gpu, "base64"));
  const gatePass = ok && gone && heldCount > 0 && up === layers && far <= most;
  report.scenes.push({ name, w, h, dark, lang, layers: up, farPixels: far + "%", most: most + "%", gatePass });
  console.log(name, JSON.stringify(report.scenes[report.scenes.length - 1]));
}
await home("home_light", 1440, false, "en", 1);
await home("home_dark", 1440, true, "zh", 1);
await home("home_phone", 390, false, "en", 2);
// (a tall wide window, no width pictured: what the words wrap in is one there, and nothing under the wall's picture is left)
await home("home_tall", 2239, false, "en", 2, 1560);
// (a width whose words are of a narrower picture: the top line's mark once)
await home("home_between", 1700, false, "de", 4, 1290);
report.errors = page.errors.slice();
report.allPass = report.scenes.every(s => s.gatePass) && !report.errors.length;
fs.writeFileSync(path.join(outDir, "r17_pixel_report.json"), JSON.stringify(report, null, 2));
page.close(); util.close();
proc.kill("SIGTERM");
await sleep(300);
fs.rmSync(profile, { recursive: true, force: true });
console.log(report.allPass ? "r17 verify: all 9 scenes pass" : "r17 verify: FAIL");
process.exit(report.allPass ? 0 : 1);
