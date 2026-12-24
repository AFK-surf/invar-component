// The page of the set, brought to life. It stands drawn already (views.js, at build); here it is only changed.
import { renderIconSvg } from "../dist/svg.js";
import picks from "./picks.json";
import { code, filesOf, install, jsx, lookSaid, mannerOf, plain, presets, views } from "./views.js";

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const inflate = async (id) => {
  const text = atob($(id).textContent);
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < bytes.length; i++) bytes[i] = text.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
};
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

/** Gives way to whatever the person does, then goes on: at once where somebody waits for it, else when idle. */
let awaited = 0;
const port = new MessageChannel();
const turns = [];
port.port1.onmessage = () => turns.shift()();
const breathe = () => new Promise((go) => (awaited ? (turns.push(go), port.port2.postMessage(0)) : idle(go)));

const packed = await inflate("data-set").catch((e) => {
  $("broken").hidden = false;
  throw e;
});
const icons = new Map(packed.names.map((name, i) => [name, { name, rail: packed.rails[i], solid: !!packed.solid[i], filled: packed.filled[i], group: packed.group[i], words: packed.words[i] }]));
const set = { groups: packed.groups, icons: packed.names.map((name, i) => [name, packed.group[i], packed.words[i]]) };
const see = views((name) => icons.get(name), picks, set);
const { draw } = see;

let zh = +(document.documentElement.lang === "zh-CN");
const t = (en, cn) => (zh ? cn : en);
const count = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ",");
let of = { name: "bell", look: plain };

/* Motion: the engine's own, read the first time somebody is near one */
let acts;
const readActs = () => (acts ??= inflate("data-acts").catch(() => ({ svg: {} })));
/** Plays `name` once in `at`; whoever asked for less motion sees it only on a press. */
async function play(at, name, size, manner, asked) {
  if ((calm.matches && !asked) || performance.now() < (at.until ?? 0)) return;
  at.until = Infinity;
  const svg = (await readActs()).svg[`${name} ${manner} ${size}`];
  at.until = 0;
  if (!svg) return;
  at.innerHTML = svg;
  at.until = performance.now() + (parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800);
}
function playing(el, name, size, manner) {
  const at = el.querySelector("b");
  el.addEventListener("pointerenter", () => play(at, name, size, manner()));
  el.addEventListener("click", () => play(at, name, size, manner(), true));
  el.addEventListener("focus", () => el.matches(":focus-visible") && play(at, name, size, manner()));
}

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
/** A row of choices of which one is taken. */
function choice(id, take) {
  const box = $(id);
  rove(box, undefined, true);
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.ariaChecked === "true") return;
    pick(box, b.dataset.v);
    take(b.dataset.v);
  });
}

/* The band */
picks.band.forEach(([name, manner], i) => playing($("band").children[i], name, 120, () => manner));
rove($("band"));
// (as it is first seen, each moves in its turn)
new IntersectionObserver(([e], me) => {
  if (!e.isIntersecting) return;
  me.disconnect();
  if (!calm.matches) readActs().then(() => [...$("band").children].forEach((b, i) => setTimeout(() => play(b.firstChild, picks.band[i][0], 120, picks.band[i][1]), 300 + i * 180)));
}, { threshold: 0.7 }).observe($("band"));

/* The matrix. Its cells are buttons with nothing in them; the icons lie over them as one picture a look. */
const matrix = $("matrix");
const cells = [...matrix.querySelectorAll("button")];
const at = { fill: "outlined", stance: "upright", stroke: 1.5 };
const narrow = matchMedia("(max-width: 1060px)");
const pictures = new Map();
const pictureKey = (l) => [l.fill, l.stance, narrow.matches && l.stroke].join();
let shown = matrix.querySelector("picture");
pictures.set(pictureKey(at), Promise.resolve(shown));
function pictureOf(l) {
  const key = pictureKey(l);
  if (!pictures.has(key)) {
    pictures.set(key, paint({ ...l }, narrow.matches));
  }
  return pictures.get(key);
}
async function paint(l, slim) {
  let since = performance.now();
  for (const name of picks.matrix)
    for (const one of see.across(l, slim)) {
      draw(name, 22, one);
      if (performance.now() - since < (awaited ? 30 : 6)) continue;
      await breathe();
      since = performance.now();
    }
  const img = Object.assign(new Image(), { alt: "", src: see.matrixPicture(l, slim) });
  img.ariaHidden = "true";
  await img.decode();
  return img;
}
const lookAt = (i) => ({ name: picks.matrix[Math.floor(i / 24)], look: { ...looks[i % 24], fill: at.fill, stance: at.stance } });
const looks = see.across(at);
function drawMatrix() {
  matrix.dataset.stroke = at.stroke;
  const key = pictureKey(at);
  awaited++;
  pictureOf(at).then((img) => {
    awaited--;
    if (key !== pictureKey(at) || img === shown) return;
    if (!img.isConnected) matrix.append(img);
    shown.style.visibility = "hidden";
    img.style.visibility = "";
    shown = img;
  });
  markMatrix();
  later(nameCells);
}
const nameCells = () => cells.forEach((b, i) => (b.ariaLabel = `${lookAt(i).name}, ${lookSaid(lookAt(i).look, zh)}`));
let pressed;
function markMatrix() {
  const { corner, stroke, fill, stance } = of.look;
  const row = picks.matrix.indexOf(of.name);
  const i = row < 0 || fill !== at.fill || stance !== at.stance ? -1 : row * 24 + looks.findIndex((l) => l.corner === corner && l.stroke === stroke);
  if (pressed) {
    pressed.ariaPressed = null;
    pressed.innerHTML = "";
  }
  pressed = cells[i];
  if (pressed) {
    pressed.ariaPressed = "true";
    pressed.innerHTML = draw(of.name, 22, of.look);
  }
  if (!matrix.contains(document.activeElement)) stop(matrix, pressed?.offsetWidth ? pressed : cells.find((b) => b.offsetWidth));
  tell(of);
}
const tell = (what) => ($("matrix-look").innerHTML = see.cell(what, zh));
const cellOf = (e) => {
  const i = cells.indexOf(e.target.closest("button"));
  return i < 0 ? undefined : lookAt(i);
};
matrix.addEventListener("click", (e) => cellOf(e) && choose(cellOf(e)));
matrix.addEventListener("pointerover", (e) => cellOf(e) && tell(cellOf(e)));
matrix.addEventListener("focusin", (e) => cellOf(e) && tell(cellOf(e)));
matrix.addEventListener("pointerleave", () => tell(of));
rove(matrix, () => (narrow.matches ? 8 : 24));
for (const axis of ["fill", "stance", "stroke"])
  choice(`m-${axis}`, (v) => {
    at[axis] = axis === "stroke" ? +v : v;
    drawMatrix();
  });
narrow.addEventListener("change", drawMatrix);
// (the looks one press away are made ready as the matrix comes near)
new IntersectionObserver(([e], me) => {
  if (!e.isIntersecting) return;
  me.disconnect();
  const { fill, stance, stroke } = at;
  later(async () => {
    for (const next of [
      ...["toned", "filled"].map((fill) => ({ fill, stance, stroke })),
      ...["outlined", "toned", "filled"].map((fill) => ({ fill, stance: "leaning", stroke })),
      ...(narrow.matches ? [1, 2].map((stroke) => ({ fill, stance, stroke })) : []),
    ])
      await pictureOf(next);
  });
}, { rootMargin: "600px" }).observe(matrix);

/* What is chosen: an icon and the look it is worn in */
function choose(next) {
  const turned = code(next.look) !== code(of.look);
  of = next;
  markMatrix();
  if (turned) {
    for (const axis in of.look) $(`w-${axis}`).value = of.look[axis];
    const manner = mannerOf(of.look) ?? "";
    $("w-manner").value = manner;
    $("w-manner").options[$("w-manner").options.length - 1].hidden = !!manner;
    // (what stands stays until its new drawing takes its place)
    const idle = !undrawn.length;
    undrawn = [...tiles.querySelectorAll("button")];
    if (idle) drawSome();
  }
  for (const b of tiles.children) markTile(b);
  drawChosen();
  drawCode();
}

/* The browser. Of all the icons found, those in sight are there and a row more. */
let group = -1;
let query = "";
let found = set.icons.map(([name]) => name);
const tiles = $("tiles");
const markTile = (b) => (b.title === of.name ? (b.ariaPressed = "true") : b.ariaPressed && (b.ariaPressed = null));
let room;
const foot = document.createElement("i");
let undrawn = [];
/** Draws what is not drawn yet, for as long as a frame allows, and the rest in the next ones. */
function drawSome() {
  const since = performance.now();
  while (undrawn.length && performance.now() - since < 6) {
    const b = undrawn.shift();
    if (b.isConnected) b.innerHTML = draw(b.title, 28, of.look);
  }
  if (undrawn.length) requestAnimationFrame(drawSome);
}
const tileOf = (n, k) => see.tile(n, k, see.known(n, 28, of.look) ? draw(n, 28, of.look) : "");
new ResizeObserver(() => {
  const css = getComputedStyle(tiles);
  room = { pad: parseFloat(css.paddingTop), cols: css.gridTemplateColumns.split(" ").length, row: parseFloat(css.gridAutoRows), high: tiles.clientHeight };
  drawTiles();
}).observe(tiles);
function drawTiles(again) {
  if (!room || !found.length) return;
  const { cols, row, pad, high } = room;
  const rows = Math.ceil(found.length / cols);
  const top = Math.min(Math.max(0, Math.floor((tiles.scrollTop - pad) / row) - 1), rows - 1);
  const end = Math.min(rows, Math.ceil((tiles.scrollTop + high) / row) + 1);
  const from = top * cols;
  const to = Math.min(found.length, end * cols);
  if (!again && drawTiles.last === `${from} ${to} ${cols}`) return;
  drawTiles.last = `${from} ${to} ${cols}`;
  // (the last row of all stands from the first, so that the list is never shorter than it is scrolled)
  if (tiles.lastElementChild !== foot) tiles.replaceChildren(...tiles.querySelectorAll("button"), foot);
  foot.style.gridArea = `${rows}/1`;
  const had = tiles.contains(document.activeElement) && document.activeElement.dataset.k;
  const kept = new Map([...tiles.querySelectorAll("button")].map((b) => [+b.dataset.k, b]));
  for (const [k, b] of kept)
    if (again || k < from || k >= to) {
      b.remove();
      kept.delete(k);
    }
  const some = (a, b) => found.slice(a, Math.max(a, b)).map((n, i) => tileOf(n, a + i)).join("");
  const [first, last] = kept.size ? [Math.min(...kept.keys()), Math.max(...kept.keys())] : [to, to];
  tiles.insertAdjacentHTML("afterbegin", some(from, first));
  foot.insertAdjacentHTML("beforebegin", some(last + 1, to));
  for (const b of tiles.querySelectorAll("button")) {
    b.style.gridArea = `${Math.floor(b.dataset.k / cols) + 1} / ${(b.dataset.k % cols) + 1}`;
    markTile(b);
  }
  const idle = !undrawn.length;
  undrawn = [...tiles.querySelectorAll("button:empty")];
  if (idle) drawSome();
  const back = had && [...tiles.children].find((b) => b.dataset.k === had);
  if (back) back.focus({ preventScroll: true });
  stop(tiles, back || tiles.children[top ? cols : 0]);
}
tiles.addEventListener("scroll", () => drawTiles(), { passive: true });
tiles.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) choose({ ...of, name: b.title });
});
tiles.addEventListener("focusin", (e) => e.target.dataset.k && stop(tiles, e.target));
tiles.addEventListener("keydown", (e) => {
  const step = stepOf(e, room.cols);
  if (!step || !e.target.dataset.k) return;
  e.preventDefault();
  const from = +e.target.dataset.k;
  const k = Math.abs(step) === 1 / 0 ? (step < 0 ? 0 : found.length - 1) : from + step;
  if (k < 0 || k >= found.length) return;
  const y = Math.floor(k / room.cols) * room.row;
  if (y < tiles.scrollTop) tiles.scrollTop = y;
  else if (y + room.row + 2 * room.pad > tiles.scrollTop + room.high) tiles.scrollTop = y + room.row + 2 * room.pad - room.high;
  drawTiles();
  [...tiles.children].find((b) => +b.dataset.k === k)?.focus({ preventScroll: true });
});
$("w-set").addEventListener("change", ({ target: { id, value } }) => {
  const axis = id.slice(2);
  if (axis === "group") {
    group = +value;
    search();
  } else choose({ ...of, look: axis === "manner" ? presets.get(value) : { ...of.look, [axis]: axis === "stroke" ? +value : value } });
});
$("q").addEventListener("input", (e) => {
  query = e.target.value;
  if (query.trim() && group !== -1) {
    group = -1;
    $("w-group").value = group;
  }
  search();
});
const rank = (name, asked) => (name === asked ? 0 : name.startsWith(asked) ? 1 : name.includes(asked) ? 2 : 3);
function search() {
  const asked = query.toLowerCase().trim().split(/[\s-]+/).filter(Boolean);
  found = set.icons.filter(([name, g, said]) => (group < 0 || g === group) && asked.every((w) => name.includes(w) || said.includes(w))).map(([name]) => name);
  if (asked.length) found = found.map((n) => [rank(n, asked.join("-")), n]).sort((a, b) => a[0] - b[0]).map(([, n]) => n);
  tiles.scrollTop = 0;
  drawTiles(true);
  drawCount();
}
function drawCount() {
  $("count").textContent = t(`${count(found.length)} ${found.length === 1 ? "icon" : "icons"}`, `${count(found.length)} 个图标`);
  if (found.length) return;
  tiles.innerHTML = `<p class="w-none">${t("Nothing by that name. Try what it is for, such as “send” or “save”.", "没有找到。试试它的英文用途，比如 “send” 或 “save”。")}</p>`;
}

/* Copying */
async function copy(text) {
  let done = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const at = Object.assign(document.createElement("textarea"), { value: text });
    const back = document.activeElement;
    document.body.append(at);
    at.select();
    done = document.execCommand("copy");
    at.remove();
    back?.focus({ preventScroll: true });
  }
  $("said").textContent = done ? t("Copied", "已复制") : t("The browser did not allow copying", "浏览器不允许复制");
  $("said").classList.add("on");
  clearTimeout(copy.later);
  copy.later = setTimeout(() => $("said").classList.remove("on"), 1600);
}
const copySvg = () => copy(renderIconSvg(icons.get(of.name), of.look));
$("matrix-copy").onclick = copySvg;
$("install").onclick = () => copy(install);
$("chosen").onclick = (e) => {
  const id = e.target.closest("button")?.id;
  if (id) id === "copy-svg" ? copySvg() : copy(jsx(of));
};
const drawChosen = () => ($("chosen").innerHTML = see.chosen(of, zh));

/* Code */
let kit = "React";
choice("kit", (v) => {
  kit = v;
  drawCode();
});
const drawCode = () => ($("files").innerHTML = see.files(of, kit, zh));
$("files").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) copy(filesOf(of, kit)[[...$("files").querySelectorAll("button")].indexOf(b)][1]);
};

/* The grid, and motion */
choice("grid-picks", (name) => {
  $("grid").innerHTML = see.onSheet(name);
  $("sizes").innerHTML = see.sizes(name);
  if (zh) say($("sizes"), true);
});
let moving = "plain";
picks.motion.forEach((n, i) => playing($("moving").children[i], n, 56, () => moving));
rove($("moving"), () => getComputedStyle($("moving")).gridTemplateColumns.split(" ").length);
choice("m-manner", (id) => {
  moving = id;
  picks.motion.forEach((n, i) => {
    const b = $("moving").children[i].firstChild;
    b.until = 0;
    b.innerHTML = draw(n, 56, presets.get(id));
  });
});

/* The categories, each a picture made as it comes near */
const near = new IntersectionObserver((all) => {
  for (const { isIntersecting, target } of all) {
    if (!isIntersecting) continue;
    near.unobserve(target);
    const g = +target.dataset.g;
    for (let i = 0; i < 63; i += 21) later(() => see.members[g].slice(i, i + 21).forEach((name) => draw(name)));
    later(() => (target.lastChild.src = see.sheetPicture(g)));
  }
}, { rootMargin: "900px 600px" });
for (const b of $("sheets").children) near.observe(b);
$("sheets").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  query = $("q").value = "";
  group = +b.dataset.g;
  $("w-group").value = group;
  search();
  $("browse").scrollIntoView();
  $("w-group").focus({ preventScroll: true });
});

/* Language: lang.js changes the words that stand; those made here are made again */
rove($("lang"), undefined, true);
$("lang").addEventListener("click", (e) => {
  const to = e.target.closest("button")?.dataset.v;
  if (!to || (to === "zh") === !!zh) return;
  zh = +(to === "zh");
  try {
    localStorage.setItem("invar-icons-lang", to);
  } catch {}
  speak(to, later);
  redraw();
});
function redraw() {
  tell(of);
  drawCount();
  drawChosen();
  drawCode();
  later(nameCells);
}
if (zh) redraw();
markMatrix();
document.documentElement.dataset.ready = "";

// (and while nobody wants anything, the icons one may scroll to or look for)
later(async () => {
  let left = await new Promise(idle);
  for (const name of packed.names) {
    if (awaited || waiting.length || left.timeRemaining() < 3) left = await new Promise(idle);
    draw(name, 28, plain);
  }
});
