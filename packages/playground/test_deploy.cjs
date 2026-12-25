// node packages/playground/test_deploy.cjs <invar checkout> — four releases published by deploy.py into a
// temporary root: hashed assets with their .gz / .gzb / .br twins, a boot index.html that parses, `current` swapped
// atomically, and each release keeping only the two before it's own hashed assets (never what those kept).
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const assert = require("assert");

const invar = process.argv[2] || process.env.INVAR_ROOT;
if (!invar) throw new Error("usage: node test_deploy.cjs <invar checkout>");
const here = __dirname;
// (the real path: on macOS the temp dir is a symlink, and the delta tool only runs as its own resolved path)
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "pg-deploy-")));
fs.mkdirSync(path.join(root, "tools", "scripts"), { recursive: true });
fs.mkdirSync(path.join(root, "tools", "web"), { recursive: true });
fs.copyFileSync(path.join(invar, "scripts", "wasm-delta.mjs"), path.join(root, "tools", "scripts", "wasm-delta.mjs"));
fs.copyFileSync(path.join(invar, "web", "wasm-delta.mjs"), path.join(root, "tools", "web", "wasm-delta.mjs"));

// A wasm module whose custom section holds `n` (so each release's wasm differs), and the four JS files.
function wasmOf(n) {
  const payload = Buffer.from("release-" + n + "-".repeat(4000) + n);
  const name = Buffer.from("pg");
  const body = Buffer.concat([Buffer.from([name.length]), name, payload]);
  const size = [];
  let v = body.length;
  do { let b = v & 0x7f; v >>= 7; if (v) b |= 0x80; size.push(b); } while (v);
  return Buffer.concat([Buffer.from([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0, 0]), Buffer.from(size), body]);
}
function release(n) {
  const src = fs.mkdtempSync(path.join(os.tmpdir(), "pg-src-"));
  fs.writeFileSync(path.join(src, "invar_playground.wasm"), wasmOf(n));
  fs.writeFileSync(path.join(src, "index.html"), "<!doctype html><title>x</title>");
  for (const f of ["host.js", "host_webgpu.js", "pion_host_bridge.mjs", "pion_wasm_rt_web.min.mjs"]) {
    fs.writeFileSync(path.join(src, f), `// ${f} of release ${n}\nexport const v = ${n};\n`.repeat(n === 1 ? 1 : 2));
  }
  const out = execFileSync("python3", [path.join(here, "deploy.py"), "--from-dir", src, "v" + n], { env: { ...process.env, PG_DEPLOY_ROOT: root }, encoding: "utf8" });
  // (later releases are newer by mtime, as a real deploy is)
  const t = new Date(Date.now() + n * 1000);
  fs.utimesSync(path.join(root, "releases", "v" + n), t, t);
  return out;
}
const own = n => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "releases", "v" + n, "manifest.json"), "utf8"));
  return [m.wasm.u, m.host.u, m.bridge.u, m.rt.u].map(u => u.slice(2));
};

let failed = 0;
const check = (name, fn) => { try { fn(); console.log("PASS", name); } catch (e) { failed++; console.log("FAIL", name, "\n ", e.stack || e); } };

for (const n of [1, 2, 3, 4]) release(n);

check("current points at the last release", () => {
  assert.strictEqual(fs.readlinkSync(path.join(root, "current")), path.join("releases", "v4"));
});
check("the demos' clip, its first frame and sound are served as they are, their index before their data", () => {
  const from = path.join(here, "assets", "media"), to = path.join(root, "releases", "v4", "media");
  assert.deepStrictEqual(fs.readdirSync(to).sort(), ["glacier-push.jpg", "glacier-push.mp4", "slow-chimes.m4a"]);
  for (const f of fs.readdirSync(to)) {
    const b = fs.readFileSync(path.join(to, f));
    assert.ok(b.equals(fs.readFileSync(path.join(from, f))), f);
    if (!f.endsWith(".jpg")) assert.ok(b.indexOf("moov") > 0 && b.indexOf("moov") < b.indexOf("mdat"), f);
  }
});
check("hashed assets carry .gz, .gzb and .br", () => {
  for (const f of own(4)) {
    for (const suffix of ["", ".gz", ".gzb", ".br"]) assert.ok(fs.existsSync(path.join(root, "releases", "v4", f + suffix)), f + suffix);
  }
});
check("the boot index.html has one inline script that parses", () => {
  const html = fs.readFileSync(path.join(root, "releases", "v4", "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim());
  assert.strictEqual(scripts.length, 1);
  new (require("vm").Script)(scripts[0]);
  assert.ok(!html.includes("inter.woff2"), "no font preload");
});
check("the two releases before keep their own assets, hard-linked", () => {
  for (const n of [2, 3]) {
    for (const f of own(n)) {
      const a = fs.statSync(path.join(root, "releases", "v4", f));
      const b = fs.statSync(path.join(root, "releases", "v" + n, f));
      assert.strictEqual(a.ino, b.ino, f + " hard-linked from v" + n);
    }
  }
});
check("--shell puts home's pictures in the release served and in its boot page, whose script still parses", () => {
  const shots = fs.mkdtempSync(path.join(os.tmpdir(), "pg-shots-"));
  const files = [];
  for (const [k, l, w] of [["wall", "", 1440], ["words", "en", 1440], ["words", "zh", 390]]) for (const d of [0, 1]) {
    const raw = Buffer.concat([Buffer.from("RIFF"), Buffer.from([k, l, w, d].join())]);
    const h = require("crypto").createHash("sha256").update(raw).digest("hex").slice(0, 12), look = d ? "dark" : "light";
    const f = `${k === "wall" ? "wall" : "words-" + l}-${look}-${w}.${h}.webp`;
    fs.writeFileSync(path.join(shots, f), raw);
    files.push({ f, k, d, w, ...(l ? { l } : {}) });
  }
  fs.writeFileSync(path.join(shots, "shots.json"), JSON.stringify({ bar: 80, high: 1600, files }));
  execFileSync("python3", [path.join(here, "deploy.py"), "--shell", shots], { env: { ...process.env, PG_DEPLOY_ROOT: root }, encoding: "utf8" });
  const d = path.join(root, "current"), m = JSON.parse(fs.readFileSync(path.join(d, "manifest.json"), "utf8"));
  for (const x of files) {
    assert.ok(fs.existsSync(path.join(d, "shell", x.f)), x.f);
    const t = x.k === "wall" ? m.shell.wall : m.shell.words[x.l];
    assert.strictEqual(t[x.d ? "dark" : "light"][x.w], x.f.split(".")[1]);
  }
  const html = fs.readFileSync(path.join(d, "index.html"), "utf8");
  new (require("vm").Script)([...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(x => x[1]).filter(x => x.trim())[0]);
  assert.ok(html.includes(m.shell.wall.light[1440]) && html.includes('class="pg-hb"'));
  assert.strictEqual(m.shell.high, 1600, "how high the wall's pictures are is told");
  assert.strictEqual(require("zlib").gunzipSync(fs.readFileSync(path.join(d, "index.html.gz"))).toString(), html, "its .gz is of the page as it is now");
});
check("never recursive: release 1's own wasm is not carried into release 4", () => {
  const w1 = own(1)[0];
  assert.ok(!own(2).includes(w1) && !own(3).includes(w1));
  assert.ok(fs.existsSync(path.join(root, "releases", "v3", w1)), "v3 still keeps v1's (two back)");
  assert.ok(!fs.existsSync(path.join(root, "releases", "v4", w1)), "v4 does not (three back)");
});
check("the manifest lists deltas (an object, patches where smaller)", () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "releases", "v4", "manifest.json"), "utf8"));
  assert.strictEqual(typeof m.deltas, "object");
  for (const d of Object.values(m.deltas)) assert.ok(fs.existsSync(path.join(root, "releases", "v4", d.gz.slice(2))));
});

check("the boot page sets its words in the library's Inter Variable, hashed, preloaded, at the type ladder's tracking", () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "releases", "v4", "manifest.json"), "utf8"));
  const font = fs.readFileSync(path.join(here, "..", "desktop_tokens", "fonts", "InterVariable.woff2"));
  assert.ok(m.face && /^\.\/InterVariable\.[0-9a-f]{12}\.woff2$/.test(m.face.u), "manifest face " + JSON.stringify(m.face));
  assert.ok(fs.readFileSync(path.join(root, "releases", "v4", m.face.u.slice(2))).equals(font), "the face served is the library's");
  const html = fs.readFileSync(path.join(root, "releases", "v4", "index.html"), "utf8");
  assert.ok(html.includes(`<link rel="preload" href="${m.face.u}" as="font" type="font/woff2" crossorigin>`), "face preloaded");
  assert.ok(html.includes(`@font-face{font-family:"Inter Variable";font-style:normal;font-weight:100 900;font-display:swap;src:url(${m.face.u}) format("woff2")}`), "@font-face");
  assert.ok(html.includes('font-family:"Inter Variable","Inter",'), "Inter Variable first");
  // (type.pion's TextStyle::tracking, by the size each of the shell's words is set at)
  const tok = fs.readFileSync(path.join(here, "..", "desktop_tokens", "src", "type.pion"), "utf8");
  const fn = tok.slice(tok.indexOf("pub fn TextStyle::tracking"), tok.indexOf("\n}\n", tok.indexOf("pub fn TextStyle::tracking")));
  const em = { 12: "Footnote", 13: "Body", 14: "Callout", 16: "Headline", 24: "Title1" };
  for (const [size, style] of Object.entries(em)) {
    const v = Number(fn.match(new RegExp(`\\b${style} => (-?[0-9.]+)`))[1]);
    const css = (v < 0 ? "-" : "") + String(Math.abs(v)).replace(/^0/, "") + "em";
    const sized = [...html.matchAll(new RegExp(`font-size:${size}px[^}]*letter-spacing:([^;}]+)`, "g"))].map(x => x[1]);
    assert.ok(sized.length > 0, `words at ${size}px`);
    for (const ls of sized) assert.strictEqual(ls, css, `${size}px tracking (${style})`);
  }
  assert.ok(!html.includes("letter-spacing:-.6px") && !html.includes("letter-spacing:-.2px"), "no tracking in px left");
});

// The instant shell's palette: affect_theme.pion's pal_of over mobile_tokens' theme.pion, byte for byte.
const bootHtml = () => fs.readFileSync(path.join(root, "releases", "v4", "index.html"), "utf8");
check("the page has its icon and its share picture, each served beside it", () => {
  const html = bootHtml();
  for (const f of ["favicon.svg", "favicon.png", "apple-touch-icon.png"]) assert.ok(html.includes(`href="./${f}"`), f);
  assert.ok(html.includes("<title>Invar UI</title>"));
  assert.ok(html.includes('<meta name="description" content="Invar UI: native-feeling GPU components for Pion and Invar, Mobile and Desktop.">'));
  assert.ok(html.includes('<meta property="og:title" content="Invar UI">'));
  assert.ok(html.includes('<meta property="og:url" content="https://afk-surf.github.io/invar-ui/">'));
  assert.ok(html.includes('<link rel="canonical" href="https://afk-surf.github.io/invar-ui/">'));
  assert.match(html, /delete.{0,5}["']invar-component-pg-v2["']/);
  assert.match(html, /removeItem.{0,5}["']invar-component-pg-wasm-h["']/);
  const publicHtml = html.replace(/(["'])invar-component-(?:playground-(?:v1|pending)|pg-(?:v2|wasm-h))\1/g, "");
  assert.doesNotMatch(publicHtml, /invar-component|Invar Components/i);
  assert.ok(html.includes('<meta property="og:image" content="https://afk-surf.github.io/invar-ui/og.png">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  for (const f of ["favicon.svg", "favicon.png", "apple-touch-icon.png", "og.png"]) assert.ok(fs.statSync(path.join(root, "releases", "v4", f)).size > 0, f);
  const og = fs.readFileSync(path.join(root, "releases", "v4", "og.png"));
  assert.deepStrictEqual([og.readUInt32BE(16), og.readUInt32BE(20)], [1200, 630], "og.png is as big as the page says");
});
check("the shell's palette is AffectUI's (affect_theme.pion + mobile_tokens theme.pion)", () => {
  const html = bootHtml();
  const light = html.match(/:root,:root\.l\{([^}]*)\}/)[1];
  const dark = html.match(/:root\.d\{([^}]*)\}/)[1];
  const media = html.match(/@media\(prefers-color-scheme:dark\)\{:root:not\(\.l\)\{([^}]*)\}\}/)[1];
  const vars = s => Object.fromEntries(s.split(";").filter(Boolean).map(kv => kv.split(":")));
  assert.deepStrictEqual(vars(light), {
    "--bg": "#F2F2F2", "--pn": "#FFFFFF", "--ed": "#E8E8E8", "--cd": "#FFFFFF", "--ce": "rgba(13,13,13,.055)", "--pv": "#FFFFFF", "--dc": "#FFFFFF", "--pe": "transparent",
    "--sf": "#FFFFFF", "--hv": "#E2E2E2", "--mt": "#F2F2F2", "--ik": "#0D0D0D", "--i2": "#6B6B6B", "--i3": "#A3A3A3", "--ac": "#0E87FF", "color-scheme": "light",
  });
  const want = {
    "--bg": "#0F0F0F", "--pn": "#1A1A1A", "--ed": "#262626", "--cd": "#212121", "--ce": "rgba(255,255,255,.07)", "--pv": "#0F0F0F", "--dc": "#121212", "--pe": "rgba(255,255,255,.07)",
    "--sf": "#181818", "--hv": "#252525", "--mt": "#262626", "--ik": "#F5F5F5", "--i2": "#BABABA", "--i3": "#808080", "--ac": "#4EA1FF", "color-scheme": "dark",
  };
  assert.deepStrictEqual(vars(dark), want);
  assert.deepStrictEqual(vars(media), want);
  for (const old of ["#F2F2F7", "#090A0E", "#111217", "#17181E", "#007AFF", "#0A84FF"]) assert.ok(!html.includes(old), "no old " + old);
  assert.ok(html.includes('<meta name="theme-color" content="#F2F2F2">'));
  assert.ok(!/pg-ni on/.test(html), "no Library highlight written in: the route says it");
  const src = f => fs.readFileSync(path.join(here, "src", f), "utf8");
  const kits = src("playground_test.pion").match(/expected (\d+) Desktop components/)[1];
  assert.ok(html.includes(`data-r="desktop">Desktop<em>${kits}</em>`), "Desktop's count is the registry's, " + kits);
  assert.ok(html.includes('<div class="pg-ns pg-style">Style</div>'), "Style row tagged for desktop/create hide");
  assert.ok(html.includes('<span class="pg-pl pg-style" style="width:94px"></span><span class="pg-pl" style="width:32px"></span></header>'), "topbar Style pill tagged for desktop/create hide and followed by GitHub button");
  assert.ok(html.includes(':root[data-route="styles"] .pg-style,:root[data-route="colors"] .pg-style,:root[data-route="icons"] .pg-style,:root[data-route="create"] .pg-style{display:none}'), "Product Styles, Colors, Icons and create routes hide Style controls");
  assert.ok(html.includes(':root[data-route="icons"] .pg-ni[data-r="mobile"],:root[data-route="icons"] .pg-dk{display:none}'), "Icons lists its parts in place of the kits");
  // (a row the sidebar gains or loses moves every row under it as the first frame comes: the two lists are one)
  const rows = [...html.match(/<nav class="pg-nv">(.*?)<\/nav>/)[1].matchAll(/data-r="(\w+)">([^<]+)(?:<em>(\d+)<\/em>)?</g)];
  const side = [...src("affect_sidebar.pion").matchAll(/side_row\(nav, st, "[^"]*", fn\(\) \{ st\.tr\("([^"]+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(rows.map(r => r[2]), side, "the boot page's places are the sidebar's");
  assert.strictEqual(+rows.find(r => r[1] === "icons")[3], fs.readFileSync(path.join(here, "../../scripts/invar_icons.txt"), "utf8").match(/^[a-z0-9].*/gm).length, "as many icons as the list has");
  for (const r of rows) assert.ok(html.includes(`:root[data-route="${r[1]}"] .pg-ni[data-r="${r[1]}"]`), r[2] + "'s row lit on its route");
  assert.ok(!html.includes('data-r="cases"') && !html.includes('>Cases<'), "no removed Cases in instant shell");
  assert.ok(!html.includes("Mobile Preview") && !html.includes("Desktop Preview"), "no removed Mobile Preview or Desktop Preview in instant shell");
});
check("the palette's values are the ones the Pion sources hold", () => {
  const src = fs.readFileSync(path.join(here, "src", "affect_theme.pion"), "utf8");
  for (const v of ["0x262626FFL", "0xFFFFFF12L", "0xE8E8E8FFL", "0x0D0D0D0EL"]) assert.ok(src.includes(v), v);
  // (mobile_tokens says its colours in OKLCH: boot_palette_test.pion holds each of these against the theme it works out)
  const held = fs.readFileSync(path.join(here, "src", "boot_palette_test.pion"), "utf8");
  const css = bootHtml();
  for (const look of [css.match(/:root,:root\.l\{([^}]*)\}/)[1], css.match(/:root\.d\{([^}]*)\}/)[1]]) {
    for (const name of ["bg", "pv", "dc", "sf", "hv", "ik", "i2", "i3", "ac"]) {
      const v = look.match(new RegExp("--" + name + ":#([0-9A-F]{6})"))[1];
      assert.ok(held.includes("0x" + v + "FFL"), "boot_palette_test.pion " + name + " " + v);
    }
  }
});

// The boot script run for real in a sandbox, up to its first paint: what it makes of localStorage, the link and the hash.
function boot({ entries = {}, saved, search = "", hash = "", language = "en-US" }) {
  const script = [...bootHtml().matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim())[0];
  const meta = { a: { content: "#F2F2F2" }, setAttribute(k, v) { this.a[k] = String(v); }, getAttribute(k) { return this.a[k]; } };
  const de = { className: "", style: {}, dataset: {} };
  const store = new Map(saved === undefined ? [] : [["invar-ui-playground-v1", typeof saved === "string" ? saved : JSON.stringify(saved)]]);
  for (const [key, value] of Object.entries(entries)) store.set(key, JSON.stringify(value));
  const sandbox = {
    document: {
      readyState: "loading", documentElement: de, head: { appendChild() {} },
      addEventListener() {}, createElement: () => ({ remove() {} }),
      querySelector: sel => sel === 'meta[name="theme-color"]' ? meta : null, getElementById: () => null,
    },
    location: { search, hash, href: "https://example.com/" + search + hash },
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, v) },
    navigator: { language },
    performance: { now: () => 0 }, WebAssembly: {}, URL, URLSearchParams, CustomEvent: class {},
    fetch: () => new Promise(() => {}), imported: () => new Promise(() => {}), setTimeout: () => 0, clearTimeout() {}, dispatchEvent() {}, addEventListener() {},
  };
  sandbox.window = sandbox;
  new (require("vm").Script)(script.replace(/\bimport\(/g, "imported(")).runInNewContext(sandbox);
  return { de, store, color: meta.getAttribute("content") };
}
check("boot: read previous settings only when both new keys are absent", () => {
  const entries = {
    "invar-component-playground-v1": ["pg dark 1"],
    "invar-component-playground-pending": ["lang -1 ja"],
  };
  const b = boot({ entries });
  assert.deepStrictEqual([b.de.className, b.de.dataset.lang], ["d", "ja"]);
  for (const [k, v] of Object.entries(entries)) assert.strictEqual(b.store.get(k), JSON.stringify(v));
  for (const key of ["invar-ui-playground-v1", "invar-ui-playground-pending"]) {
    const { de } = boot({ entries: { ...entries, [key]: ["pg dark 0"] } });
    assert.deepStrictEqual([de.className, de.dataset.lang], ["l", "en"]);
  }
});
check("boot: [key, line] pairs dark, sidebar folded, Chinese", () => {
  const b = boot({ saved: [["pg dark", "pg dark 1"], ["pg side", "pg side 0"], ["lang -1", "lang -1 zh"]] });
  assert.strictEqual(b.de.className, "d");
  assert.strictEqual(b.de.style.colorScheme, "dark");
  assert.strictEqual(b.color, "#0F0F0F");
  assert.strictEqual(b.de.dataset.side, "0");
  assert.strictEqual(b.de.dataset.lang, "zh");
  assert.strictEqual(b.de.dataset.route, "home");
  assert.strictEqual(b.de.dataset.page, "other");
});
check("boot: light, an old pg zh 1 over the browser's, #/desktop", () => {
  const b = boot({ saved: [["pg dark", "pg dark 0"], ["pg zh", "pg zh 1"]], hash: "#/desktop", language: "de-DE" });
  assert.strictEqual(b.de.className, "l");
  assert.strictEqual(b.de.style.colorScheme, "light");
  assert.strictEqual(b.color, "#F2F2F2");
  assert.strictEqual(b.de.dataset.route, "desktop");
  assert.strictEqual(b.de.dataset.page, "other");
  assert.strictEqual(b.de.dataset.lang, "zh");
});
check("boot: pg zh 1 beats lang -1, pg zh - leaves it; lang tags normalised", () => {
  assert.strictEqual(boot({ saved: [["lang -1", "lang -1 ja-JP"], ["pg zh", "pg zh 1"]] }).de.dataset.lang, "zh");
  assert.strictEqual(boot({ saved: [["lang -1", "lang -1 ja-JP"], ["pg zh", "pg zh -"]] }).de.dataset.lang, "ja");
  assert.strictEqual(boot({ saved: [["pg zh", "pg zh 0"]], language: "ko" }).de.dataset.lang, "en");
  assert.strictEqual(boot({ saved: [], language: "es-MX" }).de.dataset.lang, "es");
  assert.strictEqual(boot({ saved: [["lang -1", "lang -1 fr"]], language: "de" }).de.dataset.lang, "en");
});
check("boot: plain lines and {key: line} still read; glass", () => {
  const a = boot({ saved: ["dark 1", "side 0", "glass 1", "lang ko"] });
  assert.deepStrictEqual([a.de.className, a.de.dataset.side, a.de.dataset.glass, a.de.dataset.lang], ["d", "0", "1", "ko"]);
  const o = boot({ saved: { "pg dark": "pg dark 1", "pg glass": "pg glass 1" } });
  assert.deepStrictEqual([o.de.className, o.de.dataset.glass], ["d", "1"]);
  const junk = boot({ saved: "{not json" });
  assert.deepStrictEqual([junk.de.className, junk.color], ["l", "#F2F2F2"]);
});
check("boot: ?pg= and ?dark= over localStorage", () => {
  const dark = [["pg dark", "pg dark 1"], ["lang -1", "lang -1 zh"]];
  assert.strictEqual(boot({ saved: dark, search: "?pg=light" }).de.className, "l");
  assert.strictEqual(boot({ saved: dark, search: "?pg=light" }).color, "#F2F2F2");
  assert.strictEqual(boot({ saved: dark, search: "?dark=0" }).de.className, "l");
  assert.strictEqual(boot({ saved: dark, search: "?pg=dark&dark=0" }).de.className, "l", "?dark= last");
  assert.strictEqual(boot({ saved: [["pg dark", "pg dark 0"]], search: "?pg=dark" }).color, "#0F0F0F");
  assert.strictEqual(boot({ saved: dark, search: "?pg=es,collapsed" }).de.dataset.lang, "es");
  assert.strictEqual(boot({ saved: dark, search: "?pg=es,collapsed" }).de.dataset.side, "0");
});
check("boot: routes", () => {
  const r = h => boot({ hash: h }).de.dataset.route;
  assert.deepStrictEqual(["", "#", "#/", "#/desktop", "#/desktop/window", "#/create", "#/design-system", "#/saved", "#/device", "#/desktop-preview", "#/desktop-preview/", "#/styles", "#/styles/linear", "#/colors", "#/colors/", "#/icons", "#/icons/bell", "#/cases", "#/cases/roadmap", "#/cases/ios", "#/components/avatar", "#/components"].map(r),
    ["home", "home", "home", "desktop", "desktop", "create", "lib", "saved", "lib", "lib", "lib", "styles", "styles", "colors", "colors", "icons", "icons", "lib", "lib", "lib", "detail", "lib"]);
});

// What the boot script asks for, in order, on a window `innerWidth` wide: its pictures (`img`), and the program's scripts.
function asked({ hash = "", innerWidth = 1440 }) {
  const script = [...fs.readFileSync(path.join(root, "current", "index.html"), "utf8").matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.trim())[0];
  const seen = [], images = [], timers = [];
  const de = { className: "", style: { setProperty() {} }, dataset: {} };
  class Image {
    constructor() { this.on = {}; images.push(this); }
    set src(u) { seen.push("img"); }
    addEventListener(k, f) { this.on[k] = f; }
    decode() { return new Promise(() => {}); }
  }
  const sandbox = {
    document: {
      readyState: "loading", documentElement: de, head: { appendChild(l) { if (/preload$/.test(l.rel || "")) seen.push(l.rel); } },
      addEventListener() {}, createElement: () => ({ remove() {} }), querySelector: () => null, getElementById: () => null,
    },
    location: { search: "", hash, href: "https://example.com/" + hash }, localStorage: { getItem: () => null, setItem() {} },
    navigator: { language: "en-US" }, performance: { now: () => 0 }, WebAssembly: {}, URL, URLSearchParams, CustomEvent: class {},
    fetch: () => new Promise(() => {}), imported: () => new Promise(() => {}), setTimeout: (f, ms) => { timers.push([f, ms]); return 0; }, clearTimeout() {}, dispatchEvent() {}, addEventListener() {},
    innerWidth, innerHeight: 900, Image,
  };
  sandbox.window = sandbox;
  new (require("vm").Script)(script.replace(/\bimport\(/g, "imported(")).runInNewContext(sandbox);
  return { seen, images, timers };
}
const turned = () => new Promise(a => setImmediate(a));
const scriptsOf = b => b.seen.filter(x => x !== "img").length;
const later = async (name, fn) => { try { await fn(); console.log("PASS", name); } catch (e) { failed++; console.log("FAIL", name, "\n ", e.stack || e); } };
(async () => {
await later("boot: home's pictures are asked for first, the program's scripts once they are in, or have failed", async () => {
  const b = asked({});
  await turned();
  assert.ok(b.images.length > 0, "home has pictures");
  assert.strictEqual(scriptsOf(b), 0, "no script beside the pictures: " + b.seen);
  b.images.forEach((i, k) => i.on[k ? "load" : "error"]());
  await turned();
  assert.strictEqual(scriptsOf(b), 3, "all three behind them: " + b.seen);
});
await later("boot: pictures that never come hold the scripts back 900 ms, no longer", async () => {
  const b = asked({});
  await turned();
  const t = b.timers.filter(([, ms]) => ms === 900);
  assert.strictEqual(t.length, 1);
  t[0][0]();
  await turned();
  assert.strictEqual(scriptsOf(b), 3);
});
await later("boot: a page without home's pictures asks for the scripts at once", async () => {
  const b = asked({ hash: "#/components" });
  assert.strictEqual(b.images.length, 0);
  assert.strictEqual(scriptsOf(b), 3);
});

fs.rmSync(root, { recursive: true, force: true });
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
})();
