// node r22_shots.mjs <base url> <out dir>
// Real Google Chrome WebGPU screenshots for Playground r22:
//   01_inline_camera_live_stream_1280.png   (cold-start deep link, upstream #1950 fix verified)
//   02_attach_flow_camera_live_1280.png     (composer-attach-flow + -> Camera live stream)
//   03_inline_camera_no_perm_1280.png       (permission-denied graceful fallback)
//   04_reorder_list_4rows_1280.png          (reorder-list detail initial 4 rows + Show archived on + Reset order)
//   05_reorder_list_3rows_1280.png          (reorder-list detail after toggling Show archived off -> 3 rows)
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [base, outDir] = process.argv.slice(2);
if (!base || !outDir) throw new Error("usage: node r22_shots.mjs <base url> <out dir>");
fs.mkdirSync(outDir, { recursive: true });
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const within = (pr, ms, what) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout: " + what)), ms))]);
setTimeout(() => { console.log("r22_shots: FAIL (timeout 240s)"); process.exit(2); }, 240000).unref();

async function launchChrome(extraArgs) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-r22-shots-"));
  const proc = spawn(chrome, [
    "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
    "--use-angle=metal", "--disable-blink-features=AutomationControlled", "--enable-gpu", "--ignore-gpu-blocklist",
    "--enable-gpu-rasterization", "--hide-scrollbars", ...extraArgs, "about:blank",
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
  return {
    newPage,
    shutdown: () => {
      try { proc.kill(); } catch {}
      try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
    },
  };
}

async function clickAt(p, x, y) {
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  await sleep(40);
  await p.send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
  await sleep(60);
  await p.send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
}

async function findByLabel(p, label, fallback, preferRole = "") {
  const rect = await p.evalJs(`(() => {
    const want = ${JSON.stringify(label)};
    const pref = ${JSON.stringify(preferRole)};
    const nodes = Array.from(document.querySelectorAll('[aria-label],button,[role="button"],[role="menuitem"],[role="switch"],input[type="checkbox"]'));
    let first = null;
    for (const el of nodes) {
      const al = (el.getAttribute('aria-label') || el.textContent || '').trim();
      if (al === want) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          const hit = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, role: el.getAttribute('role') || el.tagName.toLowerCase() };
          if (pref && hit.role === pref) return hit;
          if (!first) first = hit;
        }
      }
    }
    return first;
  })()`);
  if (!rect && !fallback) throw new Error(`element not found: ${label}`);
  return rect ? [rect.x, rect.y] : fallback;
}

async function openAndWait(p, s) {
  await p.send("Emulation.setDeviceMetricsOverride", { width: s.w, height: s.h, deviceScaleFactor: 2, mobile: s.w < 500 });
  if (s.denyCamera) {
    await p.send("Browser.setPermission", { permission: { name: "videoCapture" }, setting: "denied", origin: new URL(base).origin }).catch(() => {});
  }
  const url = base + (s.flags ? "?pg=" + s.flags : "") + s.hash;
  await p.send("Page.navigate", { url });
  let ready = false;
  for (let i = 0; i < 400; i++) {
    if (await p.evalJs("!!(window.__invarReady && window.__perf && window.__perf.firstFrameMs > 0)")) { ready = true; break; }
    await sleep(50);
  }
  await sleep(s.waitMs || 900);
  return ready;
}

let failed = 0;
const report = { shots: [] };

// Browser 1: fake video device + fake permission grant (real live video stream + reorder-list shots)
const bLive = await launchChrome(["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"]);
try {
  const liveShots = [
    { name: "01_inline_camera_live_stream_1280", w: 1280, h: 800, hash: "#/components/inline-camera-card", flags: "", waitMs: 1400 },
    { name: "02_attach_flow_camera_live_1280", w: 1280, h: 800, hash: "#/components/composer-attach-flow", flags: "", steps: [{ label: "Add", fallback: [626, 610], wait: 800 }, { label: "Camera", fallback: [660, 500], wait: 1400 }], dismissAt: [1100, 400] },
    { name: "04_reorder_list_4rows_1280", w: 1280, h: 800, hash: "#/components/reorder-list", flags: "", waitMs: 900 },
    { name: "05_reorder_list_3rows_1280", w: 1280, h: 800, hash: "#/components/reorder-list", flags: "", waitMs: 900, steps: [{ label: "Show archived", role: "switch", fallback: null, wait: 900 }] },
  ];
  for (const s of liveShots) {
    const p = await bLive.newPage();
    const ready = await openAndWait(p, s);
    if (s.steps) {
      for (const st of s.steps) {
        const pt = await findByLabel(p, st.label, st.fallback, st.role || "");
        await clickAt(p, pt[0], pt[1]);
        await sleep(st.wait);
      }
    }
    const png = Buffer.from((await p.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false })).data, "base64");
    fs.writeFileSync(path.join(outDir, s.name + ".png"), png);
    let dismissedOk = true;
    if (s.dismissAt) {
      await clickAt(p, s.dismissAt[0], s.dismissAt[1]);
      dismissedOk = false;
      for (let i = 0; i < 24; i++) {
        await sleep(60);
        const stillUp = await p.evalJs(`!!document.querySelector('[aria-label="Dismiss"]')`);
        if (!stillUp) { dismissedOk = true; break; }
      }
      await sleep(300);
    }
    const info = await p.evalJs("({ backend: window.__mbhost?.backendInfo?.().backend || '', hash: location.hash })");
    const bad = !ready || p.errors.length > 0 || info.backend !== "webgpu" || !dismissedOk;
    if (bad) failed++;
    report.shots.push({ name: s.name, ready, backend: info.backend, dismissed_ok: dismissedOk, errors: p.errors.length });
    console.log(s.name, "ready=" + ready, "backend=" + info.backend, "dismissed_ok=" + dismissedOk, "errors=" + p.errors.length, bad ? "FAIL " + p.errors.join("; ") : "OK");
    p.close();
  }
} finally {
  bLive.shutdown();
}

// Browser 2: denied camera permission (no fake-ui flag) -> graceful dark viewfinder fallback + 0 errors
const bNoPerm = await launchChrome([]);
try {
  const s = { name: "03_inline_camera_no_perm_1280", w: 1280, h: 800, hash: "#/components/inline-camera-card", flags: "", denyCamera: true, waitMs: 1100 };
  const p = await bNoPerm.newPage();
  const ready = await openAndWait(p, s);
  const png = Buffer.from((await p.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false })).data, "base64");
  fs.writeFileSync(path.join(outDir, s.name + ".png"), png);
  const info = await p.evalJs("({ backend: window.__mbhost?.backendInfo?.().backend || '', hash: location.hash })");
  const bad = !ready || p.errors.length > 0 || info.backend !== "webgpu";
  if (bad) failed++;
  report.shots.push({ name: s.name, ready, backend: info.backend, dismissed_ok: true, errors: p.errors.length });
  console.log(s.name, "ready=" + ready, "backend=" + info.backend, "dismissed_ok=true", "errors=" + p.errors.length, bad ? "FAIL " + p.errors.join("; ") : "OK");
  p.close();
} finally {
  bNoPerm.shutdown();
}

fs.writeFileSync(path.join(outDir, "r22_shots_report.json"), JSON.stringify(report, null, 2));
console.log(failed ? `r22_shots: ${failed} failed` : `r22_shots: all ${report.shots.length} OK`);
process.exit(failed ? 1 : 0);
