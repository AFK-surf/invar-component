// Imported by the staged Web bridge (web.sh appends it and calls attachPlaygroundStorage(rt)).
// The playground's settings kept in localStorage, read synchronously at load so the first frame already has them;
// a one-time idle migration of the old IndexedDB store; the clipboard; and the address bar's hash (#/components/<id>,
// #/styles, #/desktop, #/saved) followed both ways, with Back and Forward.
const storageKey = "invar-ui-playground-v1";
const legacySpillKey = "invar-ui-playground-pending";
const migratedKey = "invar-ui-playground-idb-migrated-v1";
const records = new Map();
const warn = error => { try { console.warn("Playground settings unavailable", error); } catch {} };

// The page's own look (the <html> class index.html's boot script and its instant shell read, its color-scheme and the
// browser's theme-color) kept with the playground's light or dark, so a reload's first paint already has the chosen
// one: the browser holds the last frame's <html> ground and theme-color until the new page paints. No document, no-op.
const themeColor = { dark: "#0F0F0F", light: "#F2F2F2" };
function syncPageTheme(dark) {
  try {
    if (typeof document === "undefined" || !document || !document.documentElement) return;
    const de = document.documentElement;
    de.className = dark ? "d" : "l";
    if (de.style) de.style.colorScheme = dark ? "dark" : "light";
    const meta = document.querySelector ? document.querySelector('meta[name="theme-color"]') : null;
    if (meta && meta.setAttribute) meta.setAttribute("content", dark ? themeColor.dark : themeColor.light);
  } catch {}
}

// A saved `pg dark 1|0` line (also the bare `dark 1|0`): true, false, or null when it says neither.
function darkOfLine(line) {
  if (typeof line !== "string") return null;
  const w = line.trim().split(/\s+/);
  const v = w[0] === "pg" ? (w[1] === "dark" ? w[2] : undefined) : (w[0] === "dark" ? w[1] : undefined);
  return v === undefined ? null : v === "1";
}

// Whether the link says the look itself (`?pg=dark` / `?pg=light` / `?dark=0|1`): then the boot script's word stands.
function urlSaysLook() {
  try {
    if (typeof location === "undefined" || !location.search) return false;
    const q = new URLSearchParams(location.search);
    const pg = (q.get("pg") || "").split(",");
    const dk = q.get("dark");
    return pg.includes("dark") || pg.includes("light") || dk === "0" || dk === "1";
  } catch { return false; }
}

function recordKeyOf(line) {
  return line.split(" ").slice(0, 2).join(" ");
}

function mergeEntries(parsed) {
  if (Array.isArray(parsed)) {
    for (const entry of parsed) {
      if (Array.isArray(entry) && typeof entry[0] === "string" && typeof entry[1] === "string") records.set(entry[0], entry[1]);
      else if (typeof entry === "string" && entry) records.set(recordKeyOf(entry), entry);
    }
  } else if (parsed && typeof parsed === "object") {
    for (const [key, line] of Object.entries(parsed)) {
      if (typeof line === "string") records.set(key, line);
    }
  }
}

// Writes every record to the main key. True only when the browser took the write.
function persistLocalStorage() {
  try {
    if (typeof localStorage === "undefined") return false;
    localStorage.setItem(storageKey, JSON.stringify([...records]));
    return true;
  } catch (error) {
    warn(error);
    return false;
  }
}

// Parse each source independently so a broken main value cannot hide a recoverable spill.
function mergeStored(raw) {
  if (raw === null) return false;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return false;
    mergeEntries(parsed);
    return true;
  } catch (error) { warn(error); return false; }
}

function readLocalStorage() {
  let writable = false;
  let migrated = false;
  try {
    if (typeof localStorage === "undefined") return { writable: false, migrated: false };
    migrated = localStorage.getItem(migratedKey) === "1";
    let raw = localStorage.getItem(storageKey);
    let spillRaw = localStorage.getItem(legacySpillKey);
    const fallback = raw === null && spillRaw === null;
    if (fallback) {
      raw = localStorage.getItem("invar-component-playground-v1");
      spillRaw = localStorage.getItem("invar-component-playground-pending");
    }
    const mainValid = mergeStored(raw);
    const spillValid = mergeStored(spillRaw);
    if (fallback && (mainValid || spillValid)) {
      if (persistLocalStorage() && localStorage.getItem("invar-component-playground-idb-migrated-v1") === "1") {
        markMigrated();
        migrated = true;
      }
    } else if (!fallback && spillValid && persistLocalStorage()) {
      localStorage.removeItem(legacySpillKey);
    }
    writable = true;
  } catch (error) { warn(error); }
  if (records.has("pg dark") && !urlSaysLook()) {
    const dark = darkOfLine(records.get("pg dark"));
    if (dark !== null) syncPageTheme(dark);
  }
  return { writable, migrated };
}

function markMigrated() {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(migratedKey, "1");
  } catch (error) { warn(error); }
}

// An empty database must not turn corrupt settings into an empty main key.
function finishMigration() {
  if (!records.size || persistLocalStorage()) markMigrated();
}

// Merges the old IndexedDB store's lines into the records, once. Marked done only when IndexedDB was really read
// (or holds nothing) and the merged records were written to the main key: a failed write is tried again next load.
function migrateLegacyIndexedDB() {
  try {
    if (typeof indexedDB === "undefined" || !indexedDB || !indexedDB.open) return;
    const request = indexedDB.open("invar-component-playground", 1);
    request.onerror = () => {};
    request.onupgradeneeded = () => {
      // (a fresh database holds nothing to migrate: drop it unmade, and only then call it done)
      try { request.transaction && request.transaction.abort(); } catch {}
      finishMigration();
    };
    request.onsuccess = () => {
      const db = request.result;
      const done = () => { try { db.close(); } catch {} };
      try {
        if (!db.objectStoreNames || !db.objectStoreNames.contains || !db.objectStoreNames.contains("settings")) {
          finishMigration();
          done();
          return;
        }
        const read = db.transaction("settings").objectStore("settings").getAll();
        read.onerror = done;
        read.onsuccess = () => {
          try {
            for (const line of read.result || []) {
              if (typeof line !== "string" || !line) continue;
              const key = recordKeyOf(line);
              if (!records.has(key)) records.set(key, line);
            }
            finishMigration();
          } catch (error) { warn(error); }
          finally { done(); }
        };
      } catch { done(); }
    };
  } catch {}
}

const initState = readLocalStorage();
if (initState.writable && !initState.migrated) {
  const schedule = typeof requestIdleCallback === "function"
    ? fn => requestIdleCallback(fn, { timeout: 2000 })
    : fn => setTimeout(fn, 0);
  try { schedule(migrateLegacyIndexedDB); } catch {}
}

// Words on the clipboard: the async Clipboard API inside the press, else a hidden textarea and execCommand.
function copyText(text) {
  const fallback = () => {
    try {
      if (typeof document === "undefined") return false;
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand && document.execCommand("copy");
      ta.remove();
      return !!ok;
    } catch { return false; }
  };
  try {
    const nav = typeof navigator !== "undefined" ? navigator : null;
    if (nav && nav.clipboard && nav.clipboard.writeText) {
      nav.clipboard.writeText(text).catch(() => { fallback(); });
      return true;
    }
  } catch {}
  return fallback();
}

// The hash told by Back / Forward, waiting for the next frame to read it.
let pendingRoute = "";
function routeChanged() {
  try {
    pendingRoute = (typeof location !== "undefined" && location.hash) ? location.hash : "#/";
    const H = globalThis.__mbhost;
    if (H && H.requestFrame) H.requestFrame();
  } catch {}
}
try {
  if (typeof addEventListener === "function") {
    addEventListener("popstate", routeChanged);
    addEventListener("hashchange", routeChanged);
  }
} catch {}

function attachPlaygroundStorage(rt) {
  Object.assign(rt.imports.pion_rt, {
    mb_web_playground_load() {
      const text = [...records.values()].join("\n");
      // (no language said yet: the browser's own, until one is chosen)
      const said = /(^|\n)lang -1 /.test(text);
      const lang = typeof navigator !== "undefined" && navigator.language ? navigator.language : "en";
      // (no hash is home's: said too, so that a state told no route is never taken for a page opened)
      const route = typeof location !== "undefined" ? location.hash || "#/" : "";
      let out = said ? text : (text ? text + "\n" : "") + "lang -1 " + lang;
      if (route) out += "\nroute -1 " + route;
      // (a link's ?pg=dark,code,… : the look and pop-ups to open with)
      try {
        const flags = typeof location !== "undefined" && location.search ? new URLSearchParams(location.search).get("pg") : null;
        if (flags) out += "\nflags -1 " + flags.replace(/[^a-z0-9,-]/g, "");
      } catch {}
      return rt.mkCStr(out);
    },
    mb_web_playground_save(k, kn, v, vn) {
      const key = rt.readUtf8(k, kn);
      const line = rt.readUtf8(v, vn);
      records.set(key, line);
      persistLocalStorage();
      if (key === "pg dark") {
        const dark = darkOfLine(line);
        if (dark !== null) syncPageTheme(dark);
      }
    },
    mb_web_clipboard_copy(p, n) {
      return copyText(rt.readUtf8(p, n)) ? 1 : 0;
    },
    mb_web_playground_route() {
      const r = pendingRoute;
      pendingRoute = "";
      return rt.mkCStr(r);
    },
    // (a link out, `https:` only: a new tab with no opener and no referrer)
    mb_web_open_url(p, n) {
      try {
        const url = rt.readUtf8(p, n);
        if (!/^https:\/\//.test(url)) return 0;
        const w = typeof window !== "undefined" ? window : globalThis;
        if (w && typeof w.open === "function") {
          w.open(url, "_blank", "noopener,noreferrer");
          return 1;
        }
      } catch {}
      return 0;
    },
    mb_web_playground_push(p, n) {
      try {
        const hash = rt.readUtf8(p, n);
        if (typeof location !== "undefined" && location.hash !== hash && typeof history !== "undefined") {
          // (one icon after another is one page: Back leaves it, and does not go through every icon looked at)
          const onIcons = (h) => h === "#/icons" || h.startsWith("#/icons/");
          const how = onIcons(hash) && onIcons(location.hash) ? "replaceState" : "pushState";
          history[how](null, "", hash === "#/" ? location.pathname + location.search : hash);
        }
      } catch {}
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { attachPlaygroundStorage, persistLocalStorage, readLocalStorage, syncPageTheme, darkOfLine, migrateLegacyIndexedDB, records, copyText, keys: { storageKey, legacySpillKey, migratedKey } };
}
