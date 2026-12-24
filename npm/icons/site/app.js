// The page of the set, brought to life. It stands drawn already (each part's `html`, at build); here it is only changed.
import { motionOf, railsOf } from "./motion.js";
import { parts } from "./parts/index.js";
import { segmented, select } from "./ui.js";
import { axes, code, mannerOf, plain, presets, views } from "./views.js";

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
/** What the script `name`.js brings; it is asked for the first time somebody wants it. */
const brought = (name) =>
  new Promise((done, fail) => {
    const there = () => done(self.sent[name]);
    if (self.sent?.[name]) return there();
    const file = document.querySelector(`script[src="${name}.js"]`) ?? document.head.appendChild(Object.assign(document.createElement("script"), { src: `${name}.js` }));
    if (file.failed) return fail();
    file.addEventListener("load", there);
    file.addEventListener("error", fail);
  });
async function bytesOf(name) {
  const text = atob(await brought(name));
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < bytes.length; i++) bytes[i] = text.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")));
}

/** `f` when there is nothing better to do; those that wait go one at a time. */
const waiting = [];
const idle = window.requestIdleCallback ?? ((f) => setTimeout(() => f({ timeRemaining: () => 8 }), 30));
function later(f) {
  if (waiting.push(f) === 1) idle(work);
}
function work(left) {
  do waiting[0](), waiting.shift();
  while (waiting.length && left.timeRemaining() > 6);
  if (waiting.length) idle(work);
}

/* The few icons the first screen and the controls are made of come with this script (`FEW`, by build.mjs); the page works with
   them, and what shows the whole set waits for `whole`. */
/* global FEW */
const icons = new Map(FEW);
const set = { groups: [], icons: [] };
const see = views((name) => icons.get(name), set);
const whole = bytesOf("set").then((r) => r.json()).then((packed) => {
  const rail = railsOf(packed.index, packed.blob);
  packed.names.forEach((name, i) => icons.set(name, { name, rail: rail(packed.at[i]), solid: !!packed.solid[i], filled: packed.filled[i] && { rail: rail(packed.filled[i][0]), solid: !!packed.filled[i][1] }, group: packed.group[i], words: packed.words[i] }));
  set.groups = packed.groups;
  set.icons = packed.names.map((name, i) => [name, packed.group[i], packed.words[i]]);
  return packed;
});
whole.catch(() => ($("broken").hidden = false));

/* One stop for the Tab key among many buttons; the arrows go between them, `across()` to a row */
function stop(box, at) {
  for (const b of box.querySelectorAll("[tabindex='0']")) if (b !== at) b.tabIndex = -1;
  if (at) at.tabIndex = 0;
}
const stepOf = (e, across) => (e.altKey || e.ctrlKey || e.metaKey ? undefined : { ArrowRight: 1, ArrowLeft: -1, ArrowDown: across, ArrowUp: -across, Home: -Infinity, End: Infinity }[e.key]);
function rove(box, across, press = false) {
  box.addEventListener("focusin", (e) => e.target.closest("button") && stop(box, e.target.closest("button")));
  box.addEventListener("keydown", (e) => {
    const step = stepOf(e, across?.() ?? 1);
    if (!step) return;
    const all = [...box.querySelectorAll("button")].filter((b) => b.offsetWidth);
    const to = all.indexOf(document.activeElement) + step;
    e.preventDefault();
    const next = all[Math.abs(to) === Infinity ? (to < 0 ? 0 : all.length - 1) : press ? (to + all.length) % all.length : to];
    next?.focus();
    if (press) next?.click();
  });
}
const pick = (box, value) => {
  for (const b of box.children) b.setAttribute("aria-checked", b.dataset.v === String(value));
  stop(box, box.querySelector("[aria-checked=true]"));
};
/** A row of `radios` of which one is taken. */
function choice(box, take) {
  rove(box, undefined, true);
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.ariaChecked === "true") return;
    pick(box, b.dataset.v);
    take(b.dataset.v);
  });
}

/* The engine works on a grid as fine as the size: past 48 px, where the pen only grows in step, it is drawn at 48 and enlarged. */
const drawnAt = (motion, name, size, look) => {
  const svg = motion(name, Math.min(size, 48), look);
  return size > 48 ? svg.replace(/width="48" height="48"/, `width="${size}" height="${size}"`) : svg;
};

/* What is worn. A part is told at once if it is near what is seen, and else as it comes there. */
const worn = [];
const near = new IntersectionObserver((all) => {
  for (const { target, isIntersecting } of all)
    for (const one of worn) {
      if (one.el !== target) continue;
      one.near = isIntersecting;
      tell(one);
    }
}, { rootMargin: "300px" });
function tell(one) {
  const now = `${page.of.name} ${code(page.of.look)}`;
  if (!one.near || one.last === now) return;
  one.last = now;
  one.f();
}

/* An engine just started runs slowly: it is run in while nothing else is to do. */
const warm = (motion) => {
  for (const name of ["bell", "camera", "teapot", "scissors", "umbrella", "box-open", "bell", "camera", "teapot", "scissors", "umbrella", "box-open"]) later(() => motion(name, 24, plain));
  return motion;
};

let said;
const page = {
  see, calm, later, choice, pick, rove, stop, stepOf,
  /** What is chosen: an icon, and the look the whole page wears. */
  of: { name: "camera", look: plain },
  /** Somebody is here: a hand on the page, or a while gone by. What the first screen can do without waits for it. */
  woken: new Promise((up) => {
    for (const what of ["scroll", "pointermove", "touchstart", "keydown"]) addEventListener(what, up, { once: true, passive: true });
    setTimeout(up, 4000);
  }),
  /** Whether anybody has chosen yet. */
  touched: false,
  zh: () => +(document.documentElement.lang === "zh-CN"),
  t: (en, zh) => (page.zh() ? zh : en),
  count: (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ","),
  /** Chooses a name, a look, or both. */
  set(what) {
    page.touched = true;
    page.of = { ...page.of, ...what };
    dock();
    for (const one of worn) tell(one);
  },
  /** `f` whenever what is chosen is not what `el` last drew, and `el` is near what is seen. Not called for what it was built with. */
  wear(el, f) {
    worn.push({ el, f, last: `camera ${code(plain)}`, near: false });
    // (watched anew, for one already watched is not told of again)
    near.unobserve(el);
    near.observe(el);
  },
  /** `f` as the language changes. (`data-zh` texts change by themselves.) */
  onLang: (f) => langs.push(f),
  /** The engine's own motion, once it is there: `(name, size, look) -> svg` that moves by itself, "" for one that stands still. */
  motion: () => (page.engine ??= Promise.all([bytesOf("acts").then((r) => r.arrayBuffer()), whole]).then(async ([wasm, { index, blob }]) => warm(await motionOf(wasm, index, blob))).catch(() => () => "")),
  /** Plays the icon in `at` once, in the look it wears: what stands in `at` is drawn anew. */
  async play(at, name, size, look = page.of.look) {
    if (at.until > performance.now()) return;
    at.until = Infinity;
    const svg = drawnAt(await page.motion(), name, size, look);
    at.until = 0;
    if (!svg) return;
    at.innerHTML = svg;
    at.until = performance.now() + (parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800);
  },
  async copy(text, button) {
    let done = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = Object.assign(document.createElement("textarea"), { value: text });
      area.style.cssText = "position:fixed;opacity:0";
      document.body.append(area);
      area.select();
      done = document.execCommand("copy");
      area.remove();
    }
    $("said").textContent = done ? page.t("Copied", "已复制") : page.t("Could not copy", "复制失败");
    const mark = button?.querySelector("b");
    if (!mark || !done) return;
    mark.innerHTML = see.draw("check", 16, page.of.look);
    clearTimeout(said);
    said = setTimeout(() => (mark.innerHTML = see.draw("copy", 16, page.of.look)), 1400);
  },
};
const langs = [];

/* The dock: the four choices, and the six manners that are choices made together */
const selects = Object.fromEntries(
  ["manner", ...Object.keys(axes)].map((id) => [
    id,
    select($(`d-${id}`), { draw: (name, size) => see.draw(name, size, page.of.look), onChange: (v) => page.set({ look: id === "manner" ? presets.get(v) : { ...page.of.look, [id]: id === "stroke" ? +v : v } }) }),
  ]),
);
function dock() {
  const { look } = page.of;
  selects.manner.value = mannerOf(look) ?? "";
  for (const axis of Object.keys(axes)) selects[axis].value = look[axis];
  $("d-icon").innerHTML = see.draw(page.of.name, 24, look);
  $("d-icon").ariaLabel = page.of.name;
}
// (the four stand folded behind the style)
const unfold = (to) => $("d-more").setAttribute("aria-expanded", $("dock").classList.toggle("open", to));
$("d-more").addEventListener("click", () => unfold());
document.addEventListener("pointerdown", (e) => $("dock").contains(e.target) || unfold(false));
document.addEventListener("focusin", (e) => $("dock").contains(e.target) || unfold(false));
$("dock").addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented || !$("dock").classList.contains("open")) return;
  unfold(false);
  $("d-more").focus();
});
$("d-copy").addEventListener("click", (e) => page.copy(see.draw(page.of.name, 24, page.of.look).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'), e.currentTarget));

// (the bar is there only where there is something to choose)
const here = new Set();
const aside = new IntersectionObserver((all) => {
  for (const e of all) here[e.isIntersecting ? "add" : "delete"](e.target.id);
  $("dock").inert = !here.size;
}, { rootMargin: "-50% 0px -50%" });
for (const id of ["sheet"]) aside.observe($(id));

/* Every `<b data-i="name" data-s="size">` is an icon of the set. It wears the page's look... */
for (const box of document.querySelectorAll(".top, #dock, main > section, footer"))
  page.wear(box, () => {
    for (const b of box.querySelectorAll("[data-i]")) b.innerHTML = see.draw(b.dataset.i, +(b.dataset.s ?? 16), page.of.look);
  });
/* ...and moves as a pointer comes over it, or over the button, link or card (`data-moves`) it stands in; a finger taps. */
const host = (e) => e.target.closest?.("a, button, label, summary, [data-moves]") ?? e.target.closest?.("[data-i]");
const stir = (el) => {
  if (calm.matches) return;
  for (const b of el.matches("[data-i]") ? [el] : el.querySelectorAll("[data-i]")) page.play(b, b.dataset.i, +(b.dataset.s ?? 16));
};
document.addEventListener("pointerover", (e) => {
  const el = host(e);
  if (!el || e.pointerType === "touch" || el.contains(e.relatedTarget)) return;
  stir(el);
});
document.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && host(e) && stir(host(e)));
document.addEventListener("click", (e) => e.pointerType === "touch" && host(e) && stir(host(e)));

/* Each part, as it comes near; those that show the set at large, once it is here */
const shows = new Set(["stage", "sheet", "say"]);
const come = new IntersectionObserver((all) => {
  for (const { target, isIntersecting } of all) {
    if (!isIntersecting) continue;
    come.unobserve(target);
    const start = () => parts[target.id].start(page, target);
    if (shows.has(target.id)) whole.then(start, () => {});
    else start();
  }
}, { rootMargin: "900px" });
for (const id of Object.keys(parts)) come.observe($(id));

segmented($("lang"), (to) => {
  try {
    localStorage.setItem("invar-icons-lang", to);
  } catch {}
  speak(to, later);
  // (and again after the parts out of sight, whose words are changed when there is time)
  const told = () => langs.forEach((f) => f());
  told();
  later(told);
});
dock();
document.documentElement.dataset.ready = "";
