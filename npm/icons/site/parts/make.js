// How an icon is made: the line on its grid, and the pen that is cut for each size: each as large as it is, and over it all of them brought to one size, where the pens are seen to differ.
import { invarPen } from "../../dist/svg.js";
import { opens, plain, said } from "../views.js";

const SIZE = 480;
const UNIT = SIZE / 24;
const sizes = [16, 20, 24, 32, 48];
const lines = Array.from({ length: 25 }, (_, i) => `M${i * UNIT} 0V${SIZE}M0 ${i * UNIT}H${SIZE}`).join("");
const pen = (size) => +invarPen(1.5 * plain.stroke, size).toFixed(2);
const large = (see, name, look) => {
  const drawn = see.data(name, SIZE, look);
  return `<g class="ink" stroke-width="${drawn.strokeWidth}">${see.inked(drawn)}</g><path class="line" d="${see.line(name, SIZE, { ...look, lean: +(look.stance === "leaning") })}"/>`;
};

export const html = (see) => `
  ${opens(["How they are drawn", "画法"], ["Icons are kept as centre lines on one grid. Stroke, corners and fill are added as they are drawn.", "图标以中心线的形式放在同一张网格上，线宽、转角和填充在绘制时生成。"])}
  <div class="two">
    <figure>
      <svg class="grid" viewBox="-1 -1 ${SIZE + 2} ${SIZE + 2}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="cells" d="${lines}"/><g>${large(see, "camera", plain)}</g></svg>
      <figcaption>${said(["One grid", "一张网格"], "h3")}${said(["Every icon stands on the same 24 by 24 units.", "所有图标都画在同样的 24 × 24 单位里。"], "p")}</figcaption>
    </figure>
    <figure>
      <div class="sizes">${sizes.map((s) => `<div><i>${see.draw("camera", s)}</i><b>${see.draw("camera", s)}</b><span>${s} px</span><span class="pen">${pen(s)}</span></div>`).join("")}</div>
      <figcaption>${said(["A line for each size", "每个尺寸各有线宽"], "h3")}${said(["At the default stroke the line grows more slowly than the icon: small ones stay clear, large ones light.", "默认线宽下，线条比图标长得慢：小图标清晰，大图标不显重。"], "p")}</figcaption>
    </figure>
  </div>`;

export function start(page, el) {
  const { see } = page;
  const ink = el.querySelector(".grid g");
  page.wear(el, () => {
    const { name, look } = page.of;
    ink.innerHTML = large(see, name, look);
    el.querySelectorAll(".sizes > div").forEach((one, i) => {
      const [near, real] = one.children;
      near.innerHTML = real.innerHTML = see.draw(name, sizes[i], { ...look, stroke: plain.stroke });
    });
  });
}
