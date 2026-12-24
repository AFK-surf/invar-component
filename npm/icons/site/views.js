// What the page draws, as HTML: by the build once, so it is there before any script runs, and by app.js as it changes.
// Words stand in English with the Chinese beside them in `data-zh`; to change language is to change texts, not drawings.
import { renderIconData, renderIconSvg, resolveVariant } from "../dist/svg.js";

export const manners = [["plain", "Default", "默认"], ["playful", "Playful", "活泼"], ["athletic", "Athletic", "运动"], ["technical", "Technical", "科技"], ["soft", "Soft", "柔和"], ["editorial", "Editorial", "杂志"]];
export const words = {
  stroke: { 1: ["1", "1"], 1.5: ["1.5", "1.5"], 2: ["2", "2"] },
  corner: {
    "r0-sharp": ["Square", "直角"], "r0-round": ["Round ends", "直角圆头"], r1: ["Round 1", "圆角 1"], r2: ["Round 2", "圆角 2"],
    r3: ["Round 3", "圆角 3"], c1: ["Cut 1", "切角 1"], c2: ["Cut 2", "切角 2"], c3: ["Cut 3", "切角 3"],
  },
  fill: { outlined: ["Outline", "线性"], toned: ["Duotone", "双色"], filled: ["Filled", "填充"] },
  stance: { upright: ["Upright", "正立"], leaning: ["Slanted", "前倾"] },
};
export const axes = { stroke: ["Stroke", "线宽"], corner: ["Corner", "转角"], fill: ["Fill", "填充"], stance: ["Stance", "姿态"] };
export const groupsZh = {
  Navigation: "导航", Editing: "编辑", State: "状态", Communication: "通讯", Media: "媒体", Files: "文件", Interface: "界面",
  Devices: "设备", Development: "开发", Typography: "排版", Agent: "智能体", Workspace: "工作区", Commerce: "商务", Weather: "天气",
  Nature: "自然", Food: "食物", Travel: "出行", Health: "健康", Faces: "表情", Play: "娱乐", Objects: "物品", Shapes: "形状",
  Tools: "工具", Home: "家居", Clothes: "服饰",
};
export const strokes = [1, 1.5, 2];
export const corners = Object.keys(words.corner);
// (figures would come out of the list of words in an order of their own)
export const valuesOf = (axis) => (axis === "stroke" ? strokes : Object.keys(words[axis]));
export const code = (l) => [l.corner, l.stroke, l.fill, l.stance].join();
export const presets = new Map(manners.map(([id]) => [id, resolveVariant({ manner: id })]));
export const plain = presets.get("plain");
export const mannerOf = (look) => manners.find(([id]) => code(presets.get(id)) === code(look))?.[0];
export const lookSaid = (l, zh) => [words.corner[l.corner][zh], `${axes.stroke[zh]} ${l.stroke}`, words.fill[l.fill][zh], words.stance[l.stance][zh]].join(" · ");
export const kits = ["React", "Vue", "HTML", "SVG", "Pion"];
export const onGrids = ["bell", "package", "circle", "palette", "camera", "umbrella"];

/* The code of what is chosen, `of`: { name, look } */
const component = (name) => {
  const s = name.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("");
  return /^\d/.test(s) ? "Icon" + s : s;
};
// (Map, Image and the like are the language's own: the icon takes another name beside them)
const shadows = (of) => component(of.name) in globalThis;
const tag = (of) => component(of.name) + (shadows(of) ? "Icon" : "");
const imported = (of) => component(of.name) + (shadows(of) ? ` as ${tag(of)}` : "");
/** The look as the package is told it: a manner's word, or the axes that differ from the plain one. */
function told(of) {
  const id = mannerOf(of.look);
  if (id) return id === "plain" ? [] : [["manner", id]];
  return Object.entries(of.look).filter(([axis, value]) => value !== plain[axis]);
}
const attrs = (pairs, number) => pairs.map(([k, v]) => " " + (typeof v === "number" ? number(k, v) : `${k}="${v}"`)).join("");
export const jsx = (of) => `<${tag(of)} size={20}${attrs(told(of), (k, v) => `${k}={${v}}`)} />`;
export const install = "npm install @invar-ui/icons";
const samples = {
  React: (of) => [["Terminal", install], ["Button.tsx", `import { ${imported(of)} } from "@invar-ui/icons";\n\nexport function Action() {\n  return (\n    <button>\n      ${jsx(of)} Continue\n    </button>\n  );\n}`]],
  Vue: (of) => [["Terminal", install], ["Action.vue", `<script setup lang="ts">\nimport { ${imported(of)} } from "@invar-ui/icons/vue";\n</script>\n\n<template>\n  <button>\n    <${tag(of)} :size="20"${attrs(told(of), (k, v) => `:${k}="${v}"`)} /> Continue\n  </button>\n</template>`]],
  HTML: (of) => [["icons.js", `import { defineInvarIcon } from "@invar-ui/icons/web-component";\nimport { icon } from "@invar-ui/icons/data/${of.name}";\n\ndefineInvarIcon([icon]);`], ["index.html", `<invar-icon name="${of.name}" size="20"${attrs(told(of), (k, v) => `${k}="${v}"`)}></invar-icon>`]],
  SVG: (of) => [["icon.js", `import { icon } from "@invar-ui/icons/data/${of.name}";\nimport { renderIconSvg } from "@invar-ui/icons/svg";\n\nconst svg = renderIconSvg(icon, { ${[["size", 20], ...told(of)].map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ")} });`]],
  Pion: (of) => [["Terminal", "pionc add desktop_ui \\\n  --git https://github.com/AFK-surf/invar-ui.git \\\n  --subdir packages/desktop_ui"], ["main.pion", `${pionLook(of)}\ndesktop_ui::Glyph(root, name="${of.name}", size=20.0)`]],
};
function pionLook(of) {
  const id = mannerOf(of.look);
  if (id) return `desktop_tokens::provide_look(root, fn(p) {\n  p.with_icon_manner(desktop_tokens::IconManner::${component(id)})\n})`;
  const word = (s) => component(String(s).replace(".", "_"));
  return `desktop_tokens::provide_look(root, fn(p) {\n  { ..p, icon_variant: desktop_tokens::IconVariant::{\n    corner: desktop_tokens::IconCorner::${word(of.look.corner)},\n    stroke: desktop_tokens::IconStroke::S${String(of.look.stroke).replace(".", "_")},\n    fill: desktop_tokens::IconFill::${word(of.look.fill)},\n    stance: desktop_tokens::IconStance::${word(of.look.stance)},\n  } }\n})`;
}
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const lit = (s) =>
  s.replace(/("[^"]*")|\b(import|from|export|function|return|const|fn|setup)\b|([A-Za-z_]\w*)(?=\()|([\s\S])/g, (_, str, key, fn, rest) =>
    str ? `<span class="s">${esc(str)}</span>` : key ? `<span class="k">${key}</span>` : fn ? `<span class="f">${fn}</span>` : esc(rest));
export const filesOf = (of, kit) => samples[kit](of);

export function views(iconOf, picks, set) {
  const memo = new Map();
  /** An icon as SVG text; one asked for again is not drawn again. */
  function draw(name, size = 16, as = plain) {
    const key = `${name} ${size} ${code(as)}`;
    let svg = memo.get(key);
    if (svg === undefined) {
      svg = renderIconSvg(iconOf(name), { ...as, size }).trim().replace(' xmlns="http://www.w3.org/2000/svg"', "").replace(/>\s+</g, "><");
      if (memo.size > 8000) memo.clear();
      memo.set(key, svg);
    }
    return svg;
  }
  const known = (name, size, as) => memo.has(`${name} ${size} ${code(as)}`);
  const said = ([en, zh], tag = "span", more = "") => (en === zh ? `<${tag}${more}>${en}</${tag}>` : `<${tag}${more} data-zh="${zh}">${en}</${tag}>`);
  const radios = (items, at) =>
    items.map(([value, both, icon]) => `<button type="button" role="radio" aria-checked="${value === at}" tabindex="${value === at ? 0 : -1}" data-v="${value}"${icon ? ` aria-label="${both}" title="${both}">${icon}` : both[0] === both[1] ? `>${both[0]}` : ` data-zh="${both[1]}">${both[0]}`}</button>`).join("");
  const axis = (id, at) => radios(valuesOf(id).map((v) => [v, words[id][v]]), at);
  const line = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;
  const lines = `<svg class="lines" viewBox="0 0 16 16" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${Array.from({ length: 15 }, (_, i) => line(i + 1, 0, i + 1, 16) + line(0, i + 1, 16, i + 1)).join("")}"/><g class="key"><circle cx="8" cy="8" r="7" vector-effect="non-scaling-stroke"/><rect x="1" y="1" width="14" height="14" rx="3" vector-effect="non-scaling-stroke"/></g></svg>`;
  // (an icon on a sheet is the one of 16 pixels, made as large as the sheet)
  const onSheet = (name) => lines + draw(name, 16);
  const boxes = (all) => all.map(([name, as, both, more = ""]) => `<div><div class="sheet">${draw(name, 16, { ...plain, ...as })}</div><p>${said(both)}${more}</p></div>`).join("");
  const sizes = (name) =>
    [12, 16, 20, 24, 32, 48, 64, 96].map((s) => `<div>${draw(name, s)}<p>${s}<span>${said(["line", "线宽"], "i")} ${renderIconData(iconOf(name), { ...plain, size: s }).strokeWidth.toFixed(2)}</span></p></div>`).join("");

  /** Many icons as one picture. `seats`: [name, look, x, y, by], a seat's middle in any unit SVG knows, and so many pixels to its right. */
  function picture(seats, size, box = "") {
    const all = seats.map(([name, as, x, y, by = 0]) => `<svg x='${x}' y='${y}' overflow='visible'><g transform='translate(${+(by - size / 2).toFixed(3)} ${-size / 2})' ${draw(name, size, as).replace(/^<svg width="[^"]*" height="[^"]*" viewBox="[^"]*" /, "").replace(/<\/svg>$/, "</g>").replaceAll('"', "'")}</svg>`);
    return `data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' ${box} color='#0d0d0d'>${all.join("")}</svg>`.replaceAll("%", "%25").replaceAll("#", "%23").replaceAll("<", "%3C").replaceAll(">", "%3E")}`;
  }
  /** The looks across the matrix: every corner in every stroke, or in one of them where there is no room. */
  const across = ({ fill, stance, stroke }, narrow) => corners.flatMap((corner) => (narrow ? [stroke] : strokes).map((s) => ({ corner, stroke: s, fill, stance })));
  // (eight threes of 36 with 4 between, spread over the width: the first at its left edge, the last at its right)
  const wideSeat = (c, r) => [`${+((Math.floor(c / 3) * 100) / 7).toFixed(4)}%`, `${r * 40 + 18}`, (c % 3) * 40 + 18 - (Math.floor(c / 3) * 116) / 7];
  const narrowSeat = (c, r) => [`${c * 12.5 + 6.25}%`, `${r * 10 + 5}%`, 0];
  const matrixPicture = (at, narrow) =>
    picture(picks.matrix.flatMap((name, r) => across(at, narrow).map((l, c) => [name, l, ...(narrow ? narrowSeat : wideSeat)(c, r)])), 22, "width='100%' height='100%'");
  const members = set.groups.map((_, g) => set.icons.filter(([, own]) => own === g).map(([name]) => name));
  const sheetPicture = (g) => picture(members[g].slice(0, 63).map((name, i) => [name, plain, (i % 7) * 33.6 + 8, Math.floor(i / 7) * 32 + 8]), 16, "width='218' height='272'");

  const select = (id, both, options, at) =>
    `<label>${said(both, "em")}<span><select id="w-${id}">${options.map(([v, both]) => said(both, "option", ` value="${v}"${v === at ? " selected" : ""}`)).join("")}</select><b>${draw("chevron-down", 14)}</b></span></label>`;
  // (a card: its manner, what it is of, its title, that one's icon, and its rows)
  const cards = [
    ["plain", ["Work", "工作"], ["Inbox", "收件箱"], "inbox", [["calendar", "Today", "今天", "4"], ["send", "Sent", "已发送", "28"], ["folder", "Projects", "项目", "7"], ["archive", "Archive", "归档", "156"]]],
    ["playful", ["Learning game", "学习游戏"], ["14 days", "14 天"], "flame", [["trophy", "Weekly league", "本周联赛", "3rd|第 3"], ["gem", "Gems", "宝石", "420"], ["gift", "Daily chest", "每日宝箱", "Open|打开"], ["star", "Lessons", "课程", "9 / 12"]]],
    ["athletic", ["Live score", "实时比分"], ["2 – 1", "2 – 1"], "soccer", [["alarm-clock", "Second half", "下半场", "67′"], ["shirt", "Substitutions", "换人", "3"], ["whistle", "Fouls", "犯规", "11"], ["flag", "Corners", "角球", "6"]]],
    ["technical", ["Test rig", "测试台"], ["62.4 °C", "62.4 °C"], "thermometer", [["fan", "Fan", "风扇", "1,840 rpm"], ["cpu", "Load", "负载", "38%"], ["battery", "Backup", "备用电源", "97%"], ["activity", "Vibration", "振动", "0.3 g"]]],
    ["soft", ["Health", "健康"], ["64 bpm", "64 次/分"], "heart-pulse", [["footprints", "Steps", "步数", "6,240"], ["moon", "Sleep", "睡眠", "7 h 20|7 小时 20"], ["droplet", "Water", "饮水", "1.4 L"], ["pill", "Vitamins", "维生素", "Taken|已服用"]]],
    ["editorial", ["Reading", "阅读"], ["Issue 12", "第 12 期"], "book-open", [["bookmark", "Saved", "已收藏", "18"], ["headphones", "Listen", "收听", "24 min|24 分钟"], ["quill", "Letters", "来信", "5"], ["globe", "Dispatches", "各地通讯", "9"]]],
  ];
  const either = (s) => (s.includes("|") ? s.split("|") : [s, s]);
  const card = ([id, kind, title, lead, rows]) =>
    `<article class="card"><p>${said(kind)}${said(manners.find(([m]) => m === id).slice(1))}</p><div class="big">${said(title)}<b>${draw(lead, 32, presets.get(id))}</b></div><ul>${rows.map(([icon, en, zh, value]) => `<li>${draw(icon, 18, presets.get(id))}${said([en, zh], "em")}${said(either(value))}</li>`).join("")}</ul></article>`;

  const first = { fill: "outlined", stance: "upright", stroke: 1.5 };
  const cell = (of, zh) => `<strong>${of.name}</strong> · ${lookSaid(of.look, zh)}`.replace(/ (?=\S)/g, "&nbsp;").replaceAll("·&nbsp;", "· ");
  const chosen = (of, zh) => {
    const { group, words } = iconOf(of.name);
    const [svg, jsx] = ["SVG", "JSX"].map((as) => `aria-label="${zh ? `复制 ${of.name} 的 ${as}` : `Copy ${of.name} as ${as}`}"`);
    return `${draw(of.name, 40, of.look)}<div><h3>${of.name}</h3><p>${zh ? groupsZh[set.groups[group]] : set.groups[group]} · ${words.split(" ").join(", ")}</p></div><div class="acts"><button type="button" class="btn small ink" id="copy-svg" ${svg}><b>${draw("copy")}</b>SVG</button><button type="button" class="btn small" id="copy-jsx" ${jsx}><b>${draw("copy")}</b>JSX</button></div>`;
  };
  const files = (of, kit, zh) => filesOf(of, kit).map(([name, text]) => `<figure><figcaption>${name}<button type="button" aria-label="${zh ? "复制" : "Copy"} ${name}">${draw("copy")}</button></figcaption><pre tabindex="0"><code>${lit(text)}</code></pre></figure>`).join("");
  /** The page as it first stands. */
  const start = () => ({
    lang: `<button type="button" role="radio" aria-checked="true" tabindex="0" data-v="en">EN</button><button type="button" role="radio" aria-checked="false" tabindex="-1" data-v="zh">中文</button>`,
    band: picks.band.map(([name, manner, ground], i) => `<button type="button" class="${ground}" aria-label="${name}" tabindex="${i ? -1 : 0}"><b>${draw(name, 120, presets.get(manner))}</b></button>`).join(""),
    "m-fill": axis("fill", first.fill),
    "m-stance": axis("stance", first.stance),
    "m-stroke": axis("stroke", first.stroke),
    "matrix-head": corners.map((c) => said(words.corner[c])).join(""),
    matrix:
      picks.matrix.flatMap((name) => across(first).map((l) => `<button type="button" tabindex="-1" data-s="${l.stroke}" aria-label="${name}, ${lookSaid(l, 0)}"></button>`)).join("") +
      `<picture aria-hidden="true"><source media="(max-width: 1060px)" srcset="${matrixPicture(first, true).replaceAll(" ", "%20")}"><img alt="" src="${matrixPicture(first)}"></picture>`,
    "w-set":
      select("group", ["Category", "分类"], [[-1, ["All icons", "全部图标"]], ...set.groups.map((g, i) => [i, [g, groupsZh[g] ?? g]])], -1) +
      select("manner", ["Manner", "风格"], [...manners.map(([id, ...both]) => [id, both]), ["", ["Custom", "混搭"]]], "plain").replace('<option value=""', '<option value="" hidden') +
      Object.keys(axes).map((id) => select(id, axes[id], valuesOf(id).map((v) => [v, words[id][v]]), plain[id])).join(""),
    tiles: set.icons.slice(0, 80).map(([name], k) => tile(name, k)).join(""),
    grid: onSheet("bell"),
    "grid-picks": radios(onGrids.map((n) => [n, n, draw(n, 24)]), "bell"),
    sizes: sizes("bell"),
    "by-stroke": boxes(strokes.map((stroke, i) => ["sliders", { stroke }, [["Fine", "细"], ["Regular", "中"], ["Heavy", "粗"]][i], ` <i>${stroke}</i>`])),
    "by-corner": boxes(corners.map((corner) => ["home", { corner, stroke: 2 }, words.corner[corner]])),
    "by-fill": boxes([...Object.keys(words.fill).map((fill) => ["camera", { fill }, words.fill[fill]]), ...Object.keys(words.stance).map((stance) => ["flag", { stance, fill: "filled" }, words.stance[stance]])]),
    "m-manner": radios(manners.map(([id, ...both]) => [id, both]), "plain"),
    moving: picks.motion.map((n, i) => `<button type="button" aria-label="${n}" tabindex="${i ? -1 : 0}"><b>${draw(n, 56)}</b></button>`).join(""),
    cards: cards.map(card).join(""),
    sheets: set.groups.map((g, i) => `<button type="button" data-g="${i}"><strong>${said([g, groupsZh[g] ?? g], "em")}<span>${members[i].length}</span></strong><img alt="" width="218" height="272"></button>`).join(""),
    kit: radios(kits.map((k) => [k, [k, k]]), "React"),
    "matrix-look": cell({ name: "bell", look: plain }, 0),
    count: `${set.icons.length.toLocaleString("en-US")} icons`,
    chosen: chosen({ name: "bell", look: plain }, 0),
    files: files({ name: "bell", look: plain }, "React", 0),
  });
  const tile = (name, k, svg = draw(name, 28)) => `<button type="button" data-k="${k}" title="${name}" aria-label="${name}" tabindex="${k ? -1 : 0}">${svg}</button>`;
  return { draw, known, across, matrixPicture, sheetPicture, onSheet, sizes, tile, members, cell, chosen, files, start };
}
