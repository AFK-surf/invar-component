// node packages/playground/storage_test.cjs — the playground's web storage, clipboard, route and links out, each case in
// a fresh context with its own localStorage / IndexedDB / navigator fakes.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const source = fs.readFileSync(path.join(__dirname, "storage.mjs"), "utf8");
const K = { main: "invar-ui-playground-v1", spill: "invar-ui-playground-pending", migrated: "invar-ui-playground-idb-migrated-v1" };

function fakeLocalStorage(init = {}, opts = {}) {
  const m = new Map(Object.entries(init));
  return {
    m,
    quota: !!opts.quota,
    getItem(k) { return m.has(k) ? m.get(k) : null; },
    setItem(k, v) {
      if (this.quota) { const e = new Error("full"); e.name = "QuotaExceededError"; throw e; }
      m.set(k, String(v));
    },
    removeItem(k) { m.delete(k); },
  };
}

// An IndexedDB holding `lines` in its "settings" store (or no store when `lines` is null), answering synchronously.
function fakeIndexedDB(lines) {
  return {
    open(name) {
      const req = {};
      setImmediate(() => {
        if (name !== "invar-component-playground" || lines === null) {
          req.transaction = { abort() {} };
          req.onupgradeneeded && req.onupgradeneeded();
          return;
        }
        const db = {
          objectStoreNames: { contains: n => n === "settings" },
          transaction() {
            return { objectStore() { return { getAll() { const r = {}; setImmediate(() => { r.result = lines; r.onsuccess && r.onsuccess(); }); return r; } }; } };
          },
          close() {},
        };
        req.result = db;
        req.onsuccess && req.onsuccess();
      });
      return req;
    },
  };
}

function load(ctx) {
  const listeners = {};
  const sandbox = Object.assign({
    module: { exports: {} },
    console: { warn() {}, log: console.log },
    requestIdleCallback: fn => setImmediate(fn),
    setTimeout,
    navigator: { language: "zh-CN" },
    location: { hash: "", pathname: "/", search: "" },
    history: {
      pushed: [], replaced: [],
      pushState(_s, _t, u) { this.pushed.push(u); sandbox.location.hash = u.startsWith("#") ? u : ""; },
      replaceState(_s, _t, u) { this.replaced.push(u); sandbox.location.hash = u; },
    },
    addEventListener(t, f) { listeners[t] = f; },
  }, ctx);
  sandbox.listeners = listeners;
  vm.runInNewContext(source, sandbox);
  return sandbox;
}

// A runtime whose strings are plain JS strings: mkCStr returns the string, readUtf8 the string at "pointer" p.
function rtOf() {
  return { imports: { pion_rt: {} }, mkCStr: s => s, readUtf8: p => p };
}

const tick = () => new Promise(r => setImmediate(() => setImmediate(() => setImmediate(r))));
const cases = [];
const test = (name, fn) => cases.push([name, fn]);

const previous = {
  main: "invar-component-playground-v1",
  spill: "invar-component-playground-pending",
  migrated: "invar-component-playground-idb-migrated-v1",
};

test("an IndexedDB-only visitor gets the previous database's settings", async () => {
  const ls = fakeLocalStorage();
  load({ localStorage: ls, indexedDB: fakeIndexedDB(["pg dark 1"]) });
  await tick();
  assert.strictEqual(new Map(JSON.parse(ls.getItem(K.main))).get("pg dark"), "pg dark 1");
  assert.strictEqual(ls.getItem(K.migrated), "1");
});

test("copy plain lines and the migration marker without reopening IndexedDB", async () => {
  const ls = fakeLocalStorage({ [previous.main]: '["pg dark 1"]', [previous.spill]: '["lang -1 ja"]', [previous.migrated]: "1" });
  let opens = 0;
  load({ localStorage: ls, indexedDB: { open() { opens++; } } });
  await tick();
  assert.strictEqual(opens, 0);
  assert.strictEqual(ls.getItem(K.migrated), "1");
  assert.deepStrictEqual(JSON.parse(ls.getItem(K.main)), [["pg dark", "pg dark 1"], ["lang -1", "lang -1 ja"]]);
});

test("a corrupt main key does not block the spill or IndexedDB", async () => {
  const ls = fakeLocalStorage({ [previous.main]: "{corrupt", [previous.spill]: '{"lang -1":"lang -1 ja"}' });
  const s = load({ localStorage: ls, indexedDB: fakeIndexedDB(["pg dark 1"]) });
  assert.strictEqual(s.module.exports.readLocalStorage().writable, true);
  assert.strictEqual(new Map(JSON.parse(ls.getItem(K.main))).get("lang -1"), "lang -1 ja");
  await tick();
  assert.strictEqual(new Map(JSON.parse(ls.getItem(K.main))).get("pg dark"), "pg dark 1");
  const broken = fakeLocalStorage({ [previous.main]: "{corrupt" });
  load({ localStorage: broken, indexedDB: fakeIndexedDB(null) });
  await tick();
  assert.strictEqual(broken.getItem(K.main), null);
});

test("when the copy exceeds quota the previous settings still work in memory", () => {
  const old = { [previous.main]: '["pg dark 1"]', [previous.spill]: '["lang -1 ja"]', [previous.migrated]: "1" };
  const ls = fakeLocalStorage(old, { quota: true });
  const { records } = load({ localStorage: ls, indexedDB: undefined }).module.exports;
  assert.strictEqual(records.get("pg dark"), "pg dark 1");
  assert.strictEqual(records.get("lang -1"), "lang -1 ja");
  assert.deepStrictEqual(Object.fromEntries(ls.m), old);
});

test("copy previous settings once, without changing either old key", () => {
  const { main, spill } = previous;
  const old = { [main]: '{"pg dark":"pg dark 1"}', [spill]: '[["lang -1","lang -1 ja"]]' };
  const ls = fakeLocalStorage(old);
  const read = localStorage => load({ localStorage, indexedDB: undefined }).module.exports.records;
  assert.strictEqual(read(ls).get("lang -1"), "lang -1 ja");
  assert.strictEqual(new Map(JSON.parse(ls.getItem(K.main))).get("pg dark"), "pg dark 1");
  for (const k of [main, spill]) assert.strictEqual(ls.getItem(k), old[k]);
  for (const key of [K.main, K.spill]) {
    const records = read(fakeLocalStorage({ ...old, [key]: '[["pg dark","pg dark 0"]]' }));
    assert.strictEqual(records.get("pg dark"), "pg dark 0");
    assert.ok(!records.has("lang -1"));
  }
});

test("fresh load says the browser's language", async () => {
  const ls = fakeLocalStorage();
  const s = load({ localStorage: ls, indexedDB: fakeIndexedDB(null) });
  const rt = rtOf();
  s.module.exports.attachPlaygroundStorage(rt);
  assert.strictEqual(rt.imports.pion_rt.mb_web_playground_load(), "lang -1 zh-CN\nroute -1 #/");
  await tick();
  assert.strictEqual(ls.getItem(K.migrated), "1", "an empty IndexedDB is migrated");
});

test("a saved line comes back on the next load", async () => {
  const ls = fakeLocalStorage();
  const s1 = load({ localStorage: ls, indexedDB: fakeIndexedDB(null) });
  const rt1 = rtOf();
  s1.module.exports.attachPlaygroundStorage(rt1);
  rt1.imports.pion_rt.mb_web_playground_save("pg dark", 7, "pg dark 1", 9);
  const s2 = load({ localStorage: ls, indexedDB: fakeIndexedDB(null) });
  const rt2 = rtOf();
  s2.module.exports.attachPlaygroundStorage(rt2);
  assert.ok(rt2.imports.pion_rt.mb_web_playground_load().includes("pg dark 1"));
});

test("persistLocalStorage says whether the write was taken", async () => {
  const ls = fakeLocalStorage({}, { quota: true });
  const s = load({ localStorage: ls, indexedDB: undefined });
  assert.strictEqual(s.module.exports.persistLocalStorage(), false);
  ls.quota = false;
  assert.strictEqual(s.module.exports.persistLocalStorage(), true);
});

test("QuotaExceededError keeps the spill and never marks migrated; recovery merges it", async () => {
  const spill = JSON.stringify([["pg saved", "pg saved avatar,toggle"]]);
  const ls = fakeLocalStorage({ [K.main]: JSON.stringify([["pg dark", "pg dark 1"]]), [K.spill]: spill }, { quota: true });
  const s1 = load({ localStorage: ls, indexedDB: fakeIndexedDB(["pg zh pg zh 1"]) });
  await tick();
  assert.strictEqual(ls.getItem(K.spill), spill, "the spill stays while the main key cannot take it");
  assert.strictEqual(ls.getItem(K.migrated), null, "a failed write is not migrated");
  const rt1 = rtOf();
  s1.module.exports.attachPlaygroundStorage(rt1);
  assert.ok(rt1.imports.pion_rt.mb_web_playground_load().includes("pg saved avatar,toggle"), "this session still sees it");
  // (room again: the next load merges the spill, drops it and migrates)
  ls.quota = false;
  const s2 = load({ localStorage: ls, indexedDB: fakeIndexedDB(["pg zh 1"]) });
  await tick();
  assert.strictEqual(ls.getItem(K.spill), null);
  const kept = new Map(JSON.parse(ls.getItem(K.main)));
  assert.strictEqual(kept.get("pg saved"), "pg saved avatar,toggle");
  assert.strictEqual(kept.get("pg dark"), "pg dark 1");
  assert.strictEqual(kept.get("pg zh"), "pg zh 1", "IndexedDB's lines merged");
  assert.strictEqual(ls.getItem(K.migrated), "1");
  void s2;
});

test("IndexedDB missing: not marked migrated", async () => {
  const ls = fakeLocalStorage();
  load({ localStorage: ls, indexedDB: undefined });
  await tick();
  assert.strictEqual(ls.getItem(K.migrated), null);
});

test("migration never overwrites a newer line", async () => {
  const ls = fakeLocalStorage({ [K.main]: JSON.stringify([["pg dark", "pg dark 0"]]) });
  load({ localStorage: ls, indexedDB: fakeIndexedDB(["pg dark 1", "pg glass 1"]) });
  await tick();
  const kept = new Map(JSON.parse(ls.getItem(K.main)));
  assert.strictEqual(kept.get("pg dark"), "pg dark 0");
  assert.strictEqual(kept.get("pg glass"), "pg glass 1");
});

test("clipboard: the Clipboard API, else execCommand", async () => {
  const written = [];
  const s1 = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, navigator: { language: "en", clipboard: { writeText: t => { written.push(t); return Promise.resolve(); } } } });
  const rt1 = rtOf();
  s1.module.exports.attachPlaygroundStorage(rt1);
  assert.strictEqual(rt1.imports.pion_rt.mb_web_clipboard_copy("let x = 1", 9), 1);
  assert.deepStrictEqual(written, ["let x = 1"]);
  const copied = [];
  const doc = {
    body: { appendChild() {} },
    createElement() { return { style: {}, setAttribute() {}, select() {}, remove() {}, set value(v) { this.v = v; copied.push(v); } }; },
    execCommand: c => c === "copy",
  };
  const s2 = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, navigator: { language: "en" }, document: doc });
  const rt2 = rtOf();
  s2.module.exports.attachPlaygroundStorage(rt2);
  assert.strictEqual(rt2.imports.pion_rt.mb_web_clipboard_copy("fallback", 8), 1);
  assert.deepStrictEqual(copied, ["fallback"]);
});

test("route: opened on a hash, pushed on a page change, told back on Back", async () => {
  let frames = 0;
  const s = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, location: { hash: "#/components/avatar", pathname: "/", search: "" } });
  s.__mbhost = { requestFrame() { frames++; } };
  const rt = rtOf();
  s.module.exports.attachPlaygroundStorage(rt);
  assert.ok(rt.imports.pion_rt.mb_web_playground_load().endsWith("route -1 #/components/avatar"));
  rt.imports.pion_rt.mb_web_playground_push("#/styles", 8);
  assert.deepStrictEqual(s.history.pushed, ["#/styles"]);
  assert.strictEqual(rt.imports.pion_rt.mb_web_playground_route(), "", "nothing pending before Back");
  s.location.hash = "#/components/avatar";
  s.listeners.popstate();
  assert.strictEqual(rt.imports.pion_rt.mb_web_playground_route(), "#/components/avatar");
  assert.strictEqual(rt.imports.pion_rt.mb_web_playground_route(), "", "taken once");
  void frames;
});

test("route: one icon after another is one step of Back", async () => {
  const s = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, location: { hash: "#/colors", pathname: "/", search: "" } });
  const rt = rtOf();
  s.module.exports.attachPlaygroundStorage(rt);
  const go = (h) => rt.imports.pion_rt.mb_web_playground_push(h, h.length);
  for (const h of ["#/icons", "#/icons/bell", "#/icons/heart", "#/colors"]) go(h);
  assert.deepStrictEqual(s.history.pushed, ["#/icons", "#/colors"]);
  assert.deepStrictEqual(s.history.replaced, ["#/icons/bell", "#/icons/heart"]);
});

test("open url: https only, a new tab with no opener and no referrer; nothing where the page cannot open one", async () => {
  const opened = [];
  const s = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, open: (u, target, features) => { opened.push([u, target, features]); return null; } });
  const rt = rtOf();
  s.module.exports.attachPlaygroundStorage(rt);
  assert.strictEqual(rt.imports.pion_rt.mb_web_open_url("https://github.com/AFK-surf/invar", 33), 1);
  assert.deepStrictEqual(opened, [["https://github.com/AFK-surf/invar", "_blank", "noopener,noreferrer"]]);
  assert.strictEqual(rt.imports.pion_rt.mb_web_open_url("javascript:alert(1)", 19), 0, "only https");
  assert.strictEqual(rt.imports.pion_rt.mb_web_open_url("http://github.com/AFK-surf/invar", 32), 0, "only https");
  assert.strictEqual(opened.length, 1);
  const viaWindow = [];
  const s2 = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, window: { open: (u, target, features) => { viaWindow.push([u, target, features]); } } });
  const rt2 = rtOf();
  s2.module.exports.attachPlaygroundStorage(rt2);
  assert.strictEqual(rt2.imports.pion_rt.mb_web_open_url("https://github.com/AFK-surf/invar", 33), 1);
  assert.deepStrictEqual(viaWindow, [["https://github.com/AFK-surf/invar", "_blank", "noopener,noreferrer"]]);
  const s3 = load({ localStorage: fakeLocalStorage(), indexedDB: undefined });
  const rt3 = rtOf();
  s3.module.exports.attachPlaygroundStorage(rt3);
  assert.strictEqual(rt3.imports.pion_rt.mb_web_open_url("https://github.com/AFK-surf/invar", 33), 0, "no window.open: nothing");
});

// A document with an <html> and a <meta name="theme-color">, as index.html has them.
function fakeDocument(cls = "l", color = "#F2F2F2") {
  const meta = { attrs: { name: "theme-color", content: color }, setAttribute(k, v) { this.attrs[k] = String(v); }, getAttribute(k) { return this.attrs[k]; } };
  return {
    meta,
    documentElement: { className: cls, style: { colorScheme: cls === "d" ? "dark" : "light" } },
    querySelector(sel) { return sel === 'meta[name="theme-color"]' ? meta : null; },
  };
}
const look = doc => [doc.documentElement.className, doc.documentElement.style.colorScheme, doc.meta.getAttribute("content")];

test("saving pg dark 1 / 0 turns the page's own look at once (html class, color-scheme, theme-color)", async () => {
  const doc = fakeDocument();
  const s = load({ localStorage: fakeLocalStorage(), indexedDB: undefined, document: doc });
  const rt = rtOf();
  s.module.exports.attachPlaygroundStorage(rt);
  assert.deepStrictEqual(look(doc), ["l", "light", "#F2F2F2"], "nothing saved: untouched");
  rt.imports.pion_rt.mb_web_playground_save("pg dark", 7, "pg dark 1", 9);
  assert.deepStrictEqual(look(doc), ["d", "dark", "#0F0F0F"]);
  rt.imports.pion_rt.mb_web_playground_save("pg dark", 7, "pg dark 0", 9);
  assert.deepStrictEqual(look(doc), ["l", "light", "#F2F2F2"]);
  rt.imports.pion_rt.mb_web_playground_save("pg glass", 8, "pg glass 1", 10);
  assert.deepStrictEqual(look(doc), ["l", "light", "#F2F2F2"], "other keys leave the look");
});

test("load: a saved pg dark sets the page's look, unless the link says it", async () => {
  const saved = JSON.stringify([["pg dark", "pg dark 1"], ["pg side", "pg side 0"]]);
  const doc = fakeDocument();
  load({ localStorage: fakeLocalStorage({ [K.main]: saved }), indexedDB: undefined, document: doc });
  assert.deepStrictEqual(look(doc), ["d", "dark", "#0F0F0F"]);
  for (const search of ["?pg=light", "?dark=0"]) {
    const d2 = fakeDocument();
    load({ localStorage: fakeLocalStorage({ [K.main]: saved }), indexedDB: undefined, document: d2, URLSearchParams, location: { hash: "", pathname: "/", search } });
    assert.deepStrictEqual(look(d2), ["l", "light", "#F2F2F2"], search + " wins");
  }
});

test("no document (Node, a worker): syncPageTheme is a quiet no-op", async () => {
  const s = load({ localStorage: fakeLocalStorage(), indexedDB: undefined });
  s.module.exports.syncPageTheme(true);
  const rt = rtOf();
  s.module.exports.attachPlaygroundStorage(rt);
  rt.imports.pion_rt.mb_web_playground_save("pg dark", 7, "pg dark 1", 9);
  assert.strictEqual(s.module.exports.darkOfLine("pg dark 1"), true);
  assert.strictEqual(s.module.exports.darkOfLine("dark 0"), false);
  assert.strictEqual(s.module.exports.darkOfLine("pg glass 1"), null);
});

(async () => {
  let failed = 0;
  for (const [name, fn] of cases) {
    try { await fn(); console.log("PASS", name); } catch (e) { failed++; console.log("FAIL", name, "\n ", e && e.stack || e); }
  }
  console.log(`${cases.length - failed}/${cases.length} passed`);
  process.exit(failed ? 1 : 0);
})();
