// node shell_shots.mjs <base url> <out dir>
// Pictures of the home page's first screen, taken from the site as built (real Chrome over the DevTools protocol): what
// the boot page (deploy.py --shell) shows at once, while the program is still on its way. Two kinds, each light and
// dark and as large as its window: `wall-*`, the wall alone, at the widths of common windows (the same in every
// language); `words-*`, all but the wall, in each language, at the few widths where the words are laid differently.
// Writes them with `shots.json`.
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [base, outDir] = process.argv.slice(2);
if (!base || !outDir) throw new Error("usage: node shell_shots.mjs <base url> <out dir>");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
const LANGS = ["en", "zh", "ko", "ja", "de", "es"];
// (as high as the wall ever is, `home_wall_most` under the bar: a tall window has nothing left to wait for)
const HIGH = 1600, HIGH_TABLET = 1180, HIGH_PHONE = 956, BAR = 80;
const WALL = [1024, 1180, 1280, 1366, 1440, 1470, 1512, 1536, 1600, 1680, 1728, 1792, 1920, 2056, 2240, 2560];
const WORDS = [390, 430, 820, 1024, 1440, 1920, 2560], WORDS_FEW = [390, 820, 1440, 1920, 2560];
// (where the wall starts, `home_second`; under 960 it stands below the words and is in their picture)
const second = w => w < 960 ? w : w < 1180 ? 440 : Math.min(820, Math.max(524, w * 0.29));

const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));
// (a browser for each lane: of the pages of one, only the one at its front draws)
const open = [];
async function browser() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pg-shell-"));
  const proc = spawn(chrome, [
    "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
    "--use-angle=metal", "--disable-blink-features=AutomationControlled", "--enable-gpu", "--ignore-gpu-blocklist",
    "--enable-gpu-rasterization", "--hide-scrollbars", "about:blank",
  ], { stdio: "ignore" });
  open.push({ proc, profile });
  for (let i = 0; i < 100; i++) {
    await sleep(100);
    try { return Number(fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]); } catch {}
  }
  throw new Error("Chrome did not open its DevTools port");
}
const done = async code => {
  for (const b of open) b.proc.kill("SIGTERM");
  await sleep(500);
  for (const b of open) fs.rmSync(b.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  process.exit(code);
};
setTimeout(() => { console.log("shell shots: FAIL (300 s)"); done(2); }, 300000).unref();
process.on("unhandledRejection", e => { console.log("shell shots: FAIL", e.stack || e); done(1); });

async function newPage(port) {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const waiting = new Map();
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (!m.id || !waiting.has(m.id)) return;
    const w = waiting.get(m.id);
    waiting.delete(m.id);
    m.error ? w.rej(new Error(JSON.stringify(m.error))) : w.res(m.result);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; waiting.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  await send("Page.enable");
  await send("Runtime.enable");
  const evalJs = async e => {
    const r = await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  return { send, evalJs };
}

const files = [];
const keep = (kind, data, more) => {
  const raw = Buffer.from(data, "base64");
  const name = `${kind}.${crypto.createHash("sha256").update(raw).digest("hex").slice(0, 12)}.webp`;
  fs.writeFileSync(path.join(outDir, name), raw);
  files.push({ f: name, b: raw.length, ...more });
};

// One page a scene (a language, light or dark), its window set to each width in turn.
async function scene(port, lang, dark, walls) {
  const p = await newPage(port);
  // (no look goes by of itself: the wall stays in the one the page opens on)
  await p.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await p.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  let first = true;
  const words = walls ? WORDS : WORDS_FEW;
  for (const w of [...new Set([...words, ...(walls ? WALL : [])])].sort((a, b) => a - b)) {
    const narrow = w < 960, h = w < 500 ? HIGH_PHONE : narrow ? HIGH_TABLET : HIGH, dsf = w < 500 ? 3 : 2;
    await p.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: dsf, mobile: false });
    if (first) {
      first = false;
      await p.send("Page.navigate", { url: `${base}?pg=${dark ? "dark" : "light"},${lang}#/` });
    }
    await p.evalJs(`(async () => {
      const end = Date.now() + 20000, frame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      const until = async (what, ok) => { while (!ok()) { if (Date.now() > end) throw Error("never " + what + " at ${w}"); await frame(); } };
      await until("ready", () => window.__invarReady);
      // (drawn at the new size, not the last frame stretched to it)
      await until("laid", () => document.getElementById("c").width === ${w * dsf} && document.getElementById("c").height === ${h * dsf});
      // at rest: nothing waited for, and four of the screen's frames gone by with none drawn
      for (let n = -1, still = 0; still < 4;) {
        if (Date.now() > end) throw Error("never at rest at ${w}");
        await frame();
        const f = window.__perf.frameCount;
        still = f === n && !window.__shellWaits?.() ? still + 1 : 0;
        n = f;
      }
    })()`);
    const x = Math.round(second(w)), d = dark ? "dark" : "light", at = { d: dark ? 1 : 0, w, h, x };
    // (what a picture is not of lies under a plain sheet: each is the whole window, so where it goes needs no more said)
    const shoot = async (sheets, quality) => {
      await p.evalJs(`(async () => {
        document.querySelectorAll(".pg-sheet").forEach(e => e.remove());
        for (const css of ${JSON.stringify(sheets)}) { const e = document.createElement("div"); e.className = "pg-sheet"; e.style.cssText = "position:fixed;z-index:9;background:${dark ? "#000" : "#fff"};" + css; document.body.append(e); }
        await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
      })()`);
      return (await p.send("Page.captureScreenshot", { format: "webp", quality, optimizeForSpeed: true, captureBeyondViewport: false })).data;
    };
    if (walls && WALL.includes(w)) keep(`wall-${d}-${w}`, await shoot([`left:0;top:0;right:0;height:${BAR}px`, `left:0;top:0;bottom:0;width:${x}px`], 80), { k: "wall", ...at });
    if (words.includes(w)) keep(`words-${lang}-${d}-${w}`, await shoot(narrow ? [] : [`left:${x}px;top:${BAR}px;right:0;bottom:0`], 88), { k: "words", l: lang, ...at });
  }
  await p.send("Page.close").catch(() => 0);
}

const t0 = Date.now();
// (two at a time: the machine is not only ours)
const scenes = LANGS.flatMap(l => [[l, false, l === "en"], [l, true, l === "en"]]);
await Promise.all([0, 1].map(async i => { const port = await browser(); for (let n = i; n < scenes.length; n += 2) await scene(port, ...scenes[n]); })).catch(async e => { console.log("shell shots: FAIL", e.stack || e); await done(1); });
files.sort((a, b) => (a.f < b.f ? -1 : 1));
fs.writeFileSync(path.join(outDir, "shots.json"), JSON.stringify({ bar: BAR, high: HIGH, files }, null, 1) + "\n");
const kb = k => Math.round(files.filter(f => f.k === k).reduce((a, f) => a + f.b, 0) / 1024);
console.log(`shell shots: ${files.length} pictures, walls ${kb("wall")} KB, words ${kb("words")} KB, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
await done(0);
