// What every part of the page draws with: by the build once, so it is there before any script runs, and by app.js after.
// Words stand in English with the Chinese beside them in `data-zh`; to change language is to change texts, not drawings.
import { invar_draw, invar_finish } from "../dist/draw.js";
import { outline } from "../dist/path.js";
import { invarPen, renderIconData, renderIconSvg, resolveVariant } from "../dist/svg.js";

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
export const install = "npm install @invar-ui/icons";
export const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** `[en, zh]` as an element that changes with the language. */
export const said = ([en, zh], tag = "span", more = "") => (en === zh ? `<${tag}${more}>${en}</${tag}>` : `<${tag}${more} data-zh="${zh}">${en}</${tag}>`);
/** Choices of which one is taken: `[value, [en, zh], icon?]` each. */
export const radios = (items, at) =>
  items.map(([value, both, icon]) => `<button type="button" role="radio" aria-checked="${value === at}" tabindex="${value === at ? 0 : -1}" data-v="${value}"${icon ? ` aria-label="${both[0]}"${both[0] === both[1] ? "" : ` data-zh-label="${both[1]}"`}>${icon}` : both[0] === both[1] ? `>${both[0]}` : ` data-zh="${both[1]}">${both[0]}`}</button>`).join("");
const levels = { "r0-sharp": [0, "hard"], "r0-round": [0, "round"], r1: [1, "round"], r2: [2, "round"], r3: [3, "round"], c1: [1, "bevel"], c2: [2, "bevel"], c3: [3, "bevel"] };

export function views(iconOf, set) {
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
  /** What is drawn, as numbers: { strokeWidth, paths: [{ d, solid, evenOdd, opacity }] }. */
  const data = (name, size, as = plain) => renderIconData(iconOf(name), { ...as, size });
  /** A look on the way to another: `stroke` anywhere from 1 to 2 and `lean` from 0 to 1. */
  function between(name, size, { corner, fill, stroke, lean }) {
    const icon = iconOf(name);
    const drawing = fill === "filled" && icon.filled ? icon.filled : icon;
    const width = invarPen(1.5 * stroke, size);
    const look = { level: levels[corner][0], edge: levels[corner][1], mass: fill, lean: lean * 0.14 };
    const lines = invar_draw(drawing.rail, drawing.solid, size / 24, 255, width, drawing === icon ? look : { ...look, mass: "outlined" });
    return { strokeWidth: width, paths: invar_finish(lines, size, look).map((s) => ({ d: s.outlines.map(outline).join(""), solid: !s.stroke, evenOdd: s.even_odd, opacity: +(((s.stroke || s.fill) & 255) / 255).toFixed(3) })) };
  }
  /** The line itself, down the middle of the ink: the icon as an outline of round ends, whose strokes run where the look's do. */
  const line = (name, size, { corner, lean = 0 }) =>
    between(name, size, { corner: { "r0-sharp": "r0-round", c1: "r1", c2: "r2", c3: "r3" }[corner] ?? corner, fill: "outlined", stroke: 1.5, lean }).paths.filter((p) => !p.solid).map((p) => p.d).join("");
  /** Paths as SVG, in the pen of the <g> or <svg> about them. */
  const inked = ({ paths }) => paths.map((p) => `<path d="${p.d}"${p.solid ? ` fill="currentColor" stroke="none"${p.evenOdd ? ' fill-rule="evenodd"' : ""}` : ""}${p.opacity && p.opacity < 0.998 ? ` opacity="${p.opacity}"` : ""}/>`).join("");
  // (worked out when asked for: the page has the set a while after it has this)
  let groups;
  const members = () => (groups ??= set.groups.map((_, g) => set.icons.filter(([, own]) => own === g).map(([name]) => name)));
  return { draw, known, data, between, line, inked, members, set, iconOf };
}
