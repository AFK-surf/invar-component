// The page of the set. Every still icon on it is drawn by the package's own engine; the moving ones are motion.py's.
import { renderIconData, renderIconSvg, resolveVariant } from "../dist/svg.js";
import picks from "./picks.json";

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const inflate = async (id) => {
  const bytes = Uint8Array.from(atob($(id).textContent), (c) => c.charCodeAt(0));
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
};
const set = await inflate("data-set").catch((e) => {
  $("broken").hidden = false;
  throw e;
});
const acts = await inflate("data-acts").catch(() => ({ svg: {} }));
const icons = new Map(set.icons.map(([icon, group, words]) => [icon.name, { ...icon, group, words }]));

/* Words */
let zh = /^zh/i.test(navigator.language);
try {
  zh = (localStorage.getItem("invar-icons-lang") ?? (zh ? "zh" : "en")) === "zh";
} catch {}
const t = (en, cn) => (zh ? cn : en);
const count = (n) => n.toLocaleString("en-US");
const groupsZh = {
  Navigation: "导航", Editing: "编辑", State: "状态", Communication: "通讯", Media: "媒体", Files: "文件", Interface: "界面",
  Devices: "设备", Development: "开发", Typography: "排版", Agent: "智能体", Workspace: "工作区", Commerce: "商务", Weather: "天气",
  Nature: "自然", Food: "食物", Travel: "出行", Health: "健康", Faces: "表情", Play: "娱乐", Objects: "物品", Shapes: "形状",
  Tools: "工具", Home: "家居", Clothes: "服饰",
};
const groupName = (i) => t(set.groups[i], groupsZh[set.groups[i]] ?? set.groups[i]);

/* Looks, in the words the Playground says them */
const manners = [["plain", "Default", "默认"], ["playful", "Playful", "活泼"], ["athletic", "Athletic", "运动"], ["technical", "Technical", "科技"], ["soft", "Soft", "柔和"], ["editorial", "Editorial", "杂志"]];
const words = {
  stroke: { 1: ["1", "1"], 1.5: ["1.5", "1.5"], 2: ["2", "2"] },
  corner: {
    "r0-sharp": ["Square", "直角"], "r0-round": ["Square, round ends", "直角圆头"], r1: ["Round 1", "圆角 1"], r2: ["Round 2", "圆角 2"],
    r3: ["Round 3", "圆角 3"], c1: ["Cut 1", "切角 1"], c2: ["Cut 2", "切角 2"], c3: ["Cut 3", "切角 3"],
  },
  fill: { outlined: ["Outline", "线性"], toned: ["Duotone", "双色"], filled: ["Filled", "填充"] },
  stance: { upright: ["Upright", "正立"], leaning: ["Slanted", "前倾"] },
};
const axisName = { stroke: ["Stroke", "线宽"], corner: ["Corner", "转角"], fill: ["Fill", "填充"], stance: ["Stance", "姿态"] };
const strokes = [1, 1.5, 2];
// (figures would come out of the list of words in an order of their own)
const valuesOf = (axis) => (axis === "stroke" ? strokes : Object.keys(words[axis]));
const corners = Object.keys(words.corner);
const say = (axis, value) => t(...words[axis][value]);
const code = (look) => [look.corner, look.stroke, look.fill, look.stance].join();
const presets = new Map(manners.map(([id]) => [id, resolveVariant({ manner: id })]));
const plain = presets.get("plain");
const mannerOf = (look) => manners.find(([id]) => code(presets.get(id)) === code(look))?.[0];
const lookSaid = (l) => [say("corner", l.corner), `${t(...axisName.stroke)} ${l.stroke}`, say("fill", l.fill), say("stance", l.stance)].join(" · ");

let look = plain;
let chosen = "bell";
const draw = (name, size, as = look) => renderIconSvg(icons.get(name), { ...as, size }).trim();
const still = (name, size = 16) => draw(name, size, plain);

/** Plays `name` once in `at`; whoever asked for less motion sees it only on a press. */
function play(at, name, size, manner, asked) {
  const svg = acts.svg[`${name} ${manner} ${size}`];
  if (!svg || (calm.matches && !asked) || performance.now() < (at.until ?? 0)) return;
  at.innerHTML = svg;
  at.until = performance.now() + (parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800);
}
function playing(el, name, size, manner) {
  const at = el.querySelector("b");
  el.addEventListener("pointerenter", () => play(at, name, size, manner()));
  el.addEventListener("click", () => play(at, name, size, manner(), true));
  el.addEventListener("focus", () => el.matches(":focus-visible") && play(at, name, size, manner()));
}

/** One stop for the Tab key among many buttons; the arrows go between them, `across()` to a row. */
function rove(box, across, press = false) {
  box.addEventListener("focusin", (e) => stop(box, e.target.closest("button")));
  box.addEventListener("keydown", (e) => {
    const all = [...box.querySelectorAll("button")];
    const i = all.indexOf(document.activeElement);
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: across?.() ?? 1, ArrowUp: -(across?.() ?? 1) }[e.key];
    const to = e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : by && i + by;
    if (i < 0 || to === undefined) return;
    e.preventDefault();
    const next = all[press ? (to + all.length) % all.length : to];
    next?.focus();
    if (press) next?.click();
  });
}
function stop(box, at) {
  const now = at ?? box.querySelector("[aria-checked=true],[aria-pressed=true]") ?? box.querySelector("button");
  for (const b of box.querySelectorAll("button")) b.tabIndex = b === now ? 0 : -1;
}

/** A row of choices of which one is taken. `items`: [value, what is shown, what it is called]. */
function choice(box, items, at, take) {
  const held = box.contains(document.activeElement);
  box.innerHTML = items
    .map(([value, shown, said]) => `<button type="button" role="radio" aria-checked="${value === at}" data-v="${value}"${said ? ` aria-label="${said}" title="${said}"` : ""}>${shown}</button>`)
    .join("");
  box.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) take(items.find(([value]) => String(value) === b.dataset.v)[0]);
  };
  stop(box);
  if (held) box.querySelector("[aria-checked=true]")?.focus();
}

/* The band */
$("band").innerHTML = picks.band.map(([name, manner, ground]) => `<button type="button" class="${ground}" aria-label="${name}"><b>${draw(name, 120, presets.get(manner))}</b></button>`).join("");
picks.band.forEach(([name, manner], i) => playing($("band").children[i], name, 120, () => manner));
rove($("band"));
// (as many whole tiles as cover the width, the middle ones first; and once, as it is first seen, each moves in its turn)
function layBand() {
  const all = [...$("band").children];
  const tile = $("band").clientHeight;
  const n = Math.min(all.length, 2 * Math.ceil((innerWidth / tile - 1) / 2) + 1);
  all.forEach((b, i) => (b.hidden = i >= n));
  stop($("band"), all[0]);
}
addEventListener("resize", layBand);
new IntersectionObserver(([e], me) => {
  if (!e.isIntersecting) return;
  me.disconnect();
  [...$("band").children].filter((b) => !b.hidden).forEach((b, i) => setTimeout(() => play(b.firstChild, picks.band[i][0], 120, picks.band[i][1]), 300 + i * 220));
}, { threshold: 0.7 }).observe($("band"));

/* The matrix: icons down, corners and strokes across */
const at = { fill: "outlined", stance: "upright", stroke: 1.5 };
const narrow = matchMedia("(max-width: 1020px)");
function drawMatrix() {
  const looks = corners.flatMap((corner) => (narrow.matches ? [at.stroke] : strokes).map((stroke) => ({ corner, stroke, fill: at.fill, stance: at.stance })));
  $("matrix-head").innerHTML = corners.map((c) => `<span>${say("corner", c)}</span>`).join("");
  $("matrix").cells = picks.matrix.flatMap((name) => looks.map((l) => [name, l]));
  $("matrix").innerHTML = $("matrix").cells.map(([name, l]) => `<button type="button" aria-label="${name}, ${lookSaid(l)}">${draw(name, 22, l)}</button>`).join("");
  for (const axis of ["fill", "stance", "stroke"])
    choice($(`m-${axis}`), valuesOf(axis).map((v) => [v, say(axis, v)]), at[axis], (v) => ((at[axis] = v), drawMatrix()));
  markMatrix();
  stop($("matrix"));
}
const cellOf = (e) => $("matrix").cells[[...$("matrix").children].indexOf(e.target.closest("button"))];
const tellCell = ([name, l]) => ($("matrix-look").innerHTML = `<strong>${name}</strong> · ${lookSaid(l)}`);
function markMatrix() {
  $("matrix").cells.forEach(([name, l], i) => $("matrix").children[i].setAttribute("aria-pressed", name === chosen && code(l) === code(look)));
  tellCell([chosen, look]);
}
$("matrix").addEventListener("click", (e) => cellOf(e) && choose(...cellOf(e)));
$("matrix").addEventListener("pointerover", (e) => cellOf(e) && tellCell(cellOf(e)));
$("matrix").addEventListener("pointerleave", () => tellCell([chosen, look]));
rove($("matrix"), () => (narrow.matches ? 8 : 24));
narrow.addEventListener("change", drawMatrix);

/* What is chosen: an icon and the look it is worn in */
function choose(name, next = look) {
  const turned = code(next) !== code(look);
  chosen = name;
  look = next;
  markMatrix();
  if (turned) {
    drawSet();
    turnTiles();
  }
  for (const b of $("tiles").children) b.setAttribute("aria-pressed", b.dataset.n === chosen);
  drawChosen();
  drawCode();
}

/* The browser */
let group = -1;
let query = "";
let found = [];
let upTo = 0;
const PAGE = 90;
function drawSet() {
  const one = (id, name, options, value) => `<label>${name}<span><select id="w-${id}">${options.map(([v, s]) => `<option value="${v}"${v === value ? " selected" : ""}>${s}</option>`).join("")}</select><b>${still("chevron-down", 14)}</b></span></label>`;
  const manner = mannerOf(look) ?? "";
  const back = document.activeElement?.id;
  $("w-set").innerHTML =
    one("group", t("Category", "分类"), [[-1, t("All icons", "全部图标")], ...set.groups.map((_, i) => [i, groupName(i)])], group) +
    one("manner", t("Manner", "风格"), [...manners.map(([id, en, cn]) => [id, t(en, cn)]), ...(manner ? [] : [["", t("Custom", "混搭")]])], manner) +
    Object.keys(axisName).map((axis) => one(axis, t(...axisName[axis]), valuesOf(axis).map((v) => [v, say(axis, v)]), look[axis])).join("");
  if (back?.startsWith("w-")) $(back)?.focus({ preventScroll: true });
}
$("w-set").addEventListener("change", ({ target: { id, value } }) => {
  const axis = id.slice(2);
  if (axis === "group") {
    group = +value;
    search();
  } else if (axis === "manner") value && choose(chosen, presets.get(value));
  else choose(chosen, { ...look, [axis]: axis === "stroke" ? +value : value });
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
  found = set.icons.filter(([icon, g, said]) => (group < 0 || g === group) && asked.every((w) => icon.name.includes(w) || said.includes(w))).map(([icon]) => icon.name);
  if (asked.length) found = found.map((n) => [rank(n, asked.join("-")), n]).sort((a, b) => a[0] - b[0]).map(([, n]) => n);
  upTo = 0;
  $("tiles").innerHTML = "";
  $("tiles").scrollTop = 0;
  more();
  drawCount();
}
function more() {
  const next = found.slice(upTo, (upTo += PAGE));
  $("tiles").insertAdjacentHTML("beforeend", next.map((n) => `<button type="button" data-n="${n}" title="${n}" aria-label="${n}" aria-pressed="${n === chosen}">${draw(n, 28)}</button>`).join(""));
  stop($("tiles"), $("tiles").contains(document.activeElement) ? document.activeElement : undefined);
}
function drawCount() {
  $("count").textContent = t(`${count(found.length)} ${found.length === 1 ? "icon" : "icons"}`, `${count(found.length)} 个图标`);
  if (!found.length) $("tiles").innerHTML = `<p class="w-none">${t("Nothing by that name. Try what it is for, such as “send” or “save”.", "没有找到。试试它的英文用途，比如 “send” 或 “save”。")}</p>`;
}
$("tiles").addEventListener("scroll", () => {
  const box = $("tiles");
  if (upTo < found.length && box.scrollTop + box.clientHeight * 2 > box.scrollHeight) more();
});
$("tiles").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) choose(b.dataset.n);
});
rove($("tiles"), () => getComputedStyle($("tiles")).gridTemplateColumns.split(" ").length);
let tiling = 0;
function turnTiles() {
  // (a few at a time, those in sight first: there may be all of them)
  const mine = ++tiling;
  const all = [...$("tiles").querySelectorAll("button")];
  const first = Math.max(0, all.findIndex((b) => b.offsetTop + b.offsetHeight > $("tiles").offsetTop + $("tiles").scrollTop));
  const order = [...all.slice(first), ...all.slice(0, first)];
  const go = (i) => {
    if (mine !== tiling) return;
    for (const b of order.slice(i, i + 72)) b.innerHTML = draw(b.dataset.n, 28);
    if (i + 72 < order.length) requestAnimationFrame(() => go(i + 72));
  };
  go(0);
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
const component = (name) => {
  const s = name.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("");
  return /^\d/.test(s) ? "Icon" + s : s;
};
// (Map, Image and the like are the language's own: the icon takes another name beside them)
const shadows = () => component(chosen) in globalThis;
const tag = () => component(chosen) + (shadows() ? "Icon" : "");
const imported = () => component(chosen) + (shadows() ? ` as ${tag()}` : "");
/** The look as the package is told it: a manner's word, or the axes that differ from the plain one. */
function told() {
  const id = mannerOf(look);
  if (id) return id === "plain" ? [] : [["manner", id]];
  return Object.entries(look).filter(([axis, value]) => value !== plain[axis]);
}
const attrs = (pairs, number) => pairs.map(([k, v]) => " " + (typeof v === "number" ? number(k, v) : `${k}="${v}"`)).join("");
const jsx = () => `<${tag()} size={20}${attrs(told(), (k, v) => `${k}={${v}}`)} />`;
const copySvg = () => copy(renderIconSvg(icons.get(chosen), look));
$("matrix-copy").onclick = copySvg;
$("install").onclick = () => copy(install);
function drawChosen() {
  const icon = icons.get(chosen);
  $("chosen").innerHTML = `${draw(chosen, 40)}<div><h3>${chosen}</h3><p>${groupName(icon.group)} · ${icon.words.split(" ").join(", ")}</p></div><div class="acts"><button type="button" class="btn small ink" id="copy-svg">${still("copy")}SVG</button><button type="button" class="btn small" id="copy-jsx">${still("copy")}JSX</button></div>`;
  $("copy-svg").onclick = copySvg;
  $("copy-jsx").onclick = () => copy(jsx());
  $("copy-svg").ariaLabel = t(`Copy ${chosen} as SVG`, `复制 ${chosen} 的 SVG`);
  $("copy-jsx").ariaLabel = t(`Copy ${chosen} as JSX`, `复制 ${chosen} 的 JSX`);
}

/* The grid and the sizes. An icon on a sheet is the one of 16 pixels, made as large as the sheet. */
let onGrid = "bell";
const line = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" vector-effect="non-scaling-stroke"/>`;
const lines = `<svg class="lines" viewBox="0 0 16 16" aria-hidden="true">${Array.from({ length: 17 }, (_, i) => line(i, 0, i, 16) + line(0, i, 16, i)).join("")}<g class="key"><circle cx="8" cy="8" r="7" vector-effect="non-scaling-stroke"/><rect x="1" y="1" width="14" height="14" rx="3" vector-effect="non-scaling-stroke"/></g></svg>`;
const onSheet = (name, as) => lines + draw(name, 16, as);
function drawGrid() {
  $("grid").innerHTML = onSheet(onGrid, plain);
  choice($("grid-picks"), ["bell", "package", "circle", "palette", "camera", "umbrella"].map((n) => [n, still(n, 24), n]), onGrid, (n) => ((onGrid = n), drawGrid()));
  $("sizes").innerHTML = [12, 16, 20, 24, 32, 48, 64, 96, 128]
    .map((s) => `<div>${still(onGrid, s)}<p>${s} px<span>${t("line", "线宽")} ${renderIconData(icons.get(onGrid), { ...plain, size: s }).strokeWidth.toFixed(2)}</span></p></div>`)
    .join("");
}

/* The system, one choice at a time */
function drawSystem() {
  const boxes = (id, all) => ($(id).innerHTML = all.map(([name, as, said]) => `<div><div class="sheet">${onSheet(name, { ...plain, ...as })}</div><p>${said}</p></div>`).join(""));
  boxes("by-stroke", strokes.map((stroke) => ["sliders", { stroke }, stroke]));
  boxes("by-corner", corners.map((corner) => ["home", { corner, stroke: 2 }, say("corner", corner)]));
  boxes("by-fill", [...Object.keys(words.fill).map((fill) => ["camera", { fill }, say("fill", fill)]), ...Object.keys(words.stance).map((stance) => ["flag", { stance, fill: "filled" }, say("stance", stance)])]);
}

/* Motion */
let moving = "plain";
$("moving").innerHTML = picks.motion.map((n) => `<button type="button" aria-label="${n}"><b></b></button>`).join("");
picks.motion.forEach((n, i) => playing($("moving").children[i], n, 56, () => moving));
rove($("moving"), () => getComputedStyle($("moving")).gridTemplateColumns.split(" ").length);
function drawMoving() {
  picks.motion.forEach((n, i) => {
    const b = $("moving").children[i].firstChild;
    b.until = 0;
    b.innerHTML = draw(n, 56, presets.get(moving));
  });
  choice($("m-manner"), manners.map(([id, en, cn]) => [id, t(en, cn)]), moving, (id) => ((moving = id), drawMoving()));
}

/* Six products */
const cards = [
  ["plain", ["Work", "工作"], ["Inbox", "收件箱"], "inbox", [["calendar", "Today", "今天", "4"], ["send", "Sent", "已发送", "28"], ["folder", "Projects", "项目", "7"], ["settings", "Settings", "设置", ""]]],
  ["playful", ["Learning game", "学习游戏"], ["14 days", "14 天"], "flame", [["trophy", "Weekly league", "本周联赛", "3rd|第 3"], ["gem", "Gems", "宝石", "420"], ["gift", "Daily chest", "每日宝箱", "Open|打开"], ["star", "Lessons", "课程", "9 / 12"]]],
  ["athletic", ["Live score", "实时比分"], ["2 – 1", "2 – 1"], "soccer", [["alarm-clock", "Second half", "下半场", "67′"], ["shirt", "Substitutions", "换人", "3"], ["whistle", "Fouls", "犯规", "11"], ["flag", "Corners", "角球", "6"]]],
  ["technical", ["Test rig", "测试台"], ["62.4 °C", "62.4 °C"], "thermometer", [["fan", "Fan", "风扇", "1,840 rpm"], ["cpu", "Load", "负载", "38 %"], ["battery", "Backup", "备用电源", "97 %"], ["activity", "Vibration", "振动", "0.3 g"]]],
  ["soft", ["Health", "健康"], ["64 bpm", "64 次/分"], "heart-pulse", [["footprints", "Steps", "步数", "6,240"], ["moon", "Sleep", "睡眠", "7 h 20|7 小时 20"], ["droplet", "Water", "饮水", "1.4 L"], ["pill", "Vitamins", "维生素", "Taken|已服用"]]],
  ["editorial", ["Reading", "阅读"], ["Issue 12", "第 12 期"], "book-open", [["bookmark", "Saved", "已收藏", "18"], ["headphones", "Listen", "收听", "24 min|24 分钟"], ["quill", "Letters", "来信", "5"], ["globe", "Dispatches", "各地通讯", "9"]]],
];
function drawCards() {
  const either = (s) => t(...(s.includes("|") ? s.split("|") : [s, s]));
  $("cards").innerHTML = cards
    .map(([id, kind, title, lead, rows]) => {
      const as = presets.get(id);
      const [, en, cn] = manners.find(([m]) => m === id);
      return `<article class="card ${id}"><p><span>${t(...kind)}</span><span>${t(en, cn)}</span></p><div class="big">${t(...title)}<b>${draw(lead, 40, as)}</b></div><ul>${rows.map(([icon, a, b, value]) => `<li>${draw(icon, 20, as)}${t(a, b)}<span>${either(value)}</span></li>`).join("")}</ul></article>`;
    })
    .join("");
}

/* The categories, each filled as it comes near */
$("sheets").innerHTML = set.groups.map((_, i) => `<button type="button" data-g="${i}"><strong></strong><div></div></button>`).join("");
const near = new IntersectionObserver((all) => {
  for (const { isIntersecting, target } of all) {
    if (!isIntersecting) continue;
    near.unobserve(target);
    target.lastChild.innerHTML = set.icons.filter(([, g]) => g === +target.dataset.g).slice(0, 63).map(([icon]) => still(icon.name)).join("");
  }
}, { rootMargin: "400px 600px" });
for (const b of $("sheets").children) near.observe(b);
function drawSheets() {
  for (const b of $("sheets").children) {
    const g = +b.dataset.g;
    b.firstChild.innerHTML = `${groupName(g)}<span>${set.icons.filter(([, own]) => own === g).length}</span>`;
    b.ariaLabel = b.firstChild.firstChild.textContent;
  }
}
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

/* Code */
let kit = "React";
const install = "npm install @invar-ui/icons";
const kits = {
  React: () => [["Terminal", install], ["Button.tsx", `import { ${imported()} } from "@invar-ui/icons";\n\nexport function Action() {\n  return (\n    <button>\n      ${jsx()} Continue\n    </button>\n  );\n}`]],
  Vue: () => [["Terminal", install], ["Action.vue", `<script setup lang="ts">\nimport { ${imported()} } from "@invar-ui/icons/vue";\n</script>\n\n<template>\n  <button>\n    <${tag()} :size="20"${attrs(told(), (k, v) => `:${k}="${v}"`)} /> Continue\n  </button>\n</template>`]],
  HTML: () => [["icons.js", `import { defineInvarIcon } from "@invar-ui/icons/web-component";\nimport { icon } from "@invar-ui/icons/data/${chosen}";\n\ndefineInvarIcon([icon]);`], ["index.html", `<invar-icon name="${chosen}" size="20"${attrs(told(), (k, v) => `${k}="${v}"`)}></invar-icon>`]],
  SVG: () => [["icon.js", `import { icon } from "@invar-ui/icons/data/${chosen}";\nimport { renderIconSvg } from "@invar-ui/icons/svg";\n\nconst svg = renderIconSvg(icon, { ${[["size", 20], ...told()].map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ")} });`]],
  Pion: () => [["Terminal", "pionc add desktop_ui \\\n  --git https://github.com/AFK-surf/invar-ui.git \\\n  --subdir packages/desktop_ui"], ["main.pion", `${pionLook()}\ndesktop_ui::Glyph(root, name="${chosen}", size=20.0)`]],
};
function pionLook() {
  const id = mannerOf(look);
  if (id) return `desktop_tokens::provide_look(root, fn(p) {\n  p.with_icon_manner(desktop_tokens::IconManner::${component(id)})\n})`;
  const word = (s) => component(String(s).replace(".", "_"));
  return `desktop_tokens::provide_look(root, fn(p) {\n  { ..p, icon_variant: desktop_tokens::IconVariant::{\n    corner: desktop_tokens::IconCorner::${word(look.corner)},\n    stroke: desktop_tokens::IconStroke::S${String(look.stroke).replace(".", "_")},\n    fill: desktop_tokens::IconFill::${word(look.fill)},\n    stance: desktop_tokens::IconStance::${word(look.stance)},\n  } }\n})`;
}
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const lit = (s) =>
  s.replace(/("[^"]*")|\b(import|from|export|function|return|const|fn|setup)\b|([A-Za-z_]\w*)(?=\()|([\s\S])/g, (_, str, key, fn, rest) =>
    str ? `<span class="s">${esc(str)}</span>` : key ? `<span class="k">${key}</span>` : fn ? `<span class="f">${fn}</span>` : esc(rest));
function drawCode() {
  choice($("kit"), Object.keys(kits).map((k) => [k, k]), kit, (k) => ((kit = k), drawCode()));
  const files = kits[kit]();
  $("files").innerHTML = files.map(([name, text]) => `<figure><figcaption>${name}<button type="button" aria-label="${t("Copy", "复制")} ${name}">${still("copy", 16)}</button></figcaption><pre tabindex="0"><code>${lit(text)}</code></pre></figure>`).join("");
  $("files").querySelectorAll("button").forEach((b, i) => (b.onclick = () => copy(files[i][1])));
}

/* Language */
const all = (name, read) => [...document.querySelectorAll(`[${name}]`)].map((el) => [el, read(el), el.getAttribute(name)]);
const texts = all("data-zh", (el) => el.textContent);
const labels = all("data-zh-label", (el) => el.ariaLabel);
const asks = $("q").placeholder;
function speak() {
  document.documentElement.lang = zh ? "zh-CN" : "en";
  for (const [el, en, cn] of texts) el.textContent = t(en, cn);
  for (const [el, en, cn] of labels) el.ariaLabel = t(en, cn);
  $("q").placeholder = t(asks, $("q").dataset.zhPlaceholder);
  choice($("lang"), [["en", "EN"], ["zh", "中文"]], zh ? "zh" : "en", (to) => {
    zh = to === "zh";
    try {
      localStorage.setItem("invar-icons-lang", to);
    } catch {}
    speak();
  });
  for (const f of [drawMatrix, drawSet, drawCount, drawChosen, drawGrid, drawSystem, drawMoving, drawCards, drawSheets, drawCode]) f();
}

for (const id of ["m-fill", "m-stance", "m-stroke", "grid-picks", "m-manner", "kit", "lang"]) rove($(id), undefined, true);
for (const el of document.querySelectorAll("[data-i]")) el.innerHTML = still(el.dataset.i, el.classList.contains("chip") || el.closest(".ways") ? 20 : 16);
layBand();
search();
speak();
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
document.documentElement.dataset.ready = "";
