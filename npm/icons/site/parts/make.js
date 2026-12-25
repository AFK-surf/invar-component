// How an icon is made: the line on its grid, and the pen that is cut for each size: each as large as it is, and over it all of them brought to one size, where the pens are seen to differ.
import { invarPen } from "../../dist/svg.js";
import { opens, plain, said } from "../views.js";

const SIZE = 480;
const UNIT = SIZE / 24;
const sizes = [16, 20, 24, 32, 48];
const lines = Array.from({ length: 25 }, (_, i) => `M${i * UNIT} 0V${SIZE}M0 ${i * UNIT}H${SIZE}`).join("");
// The four shapes most icons are built on, as large as they are drawn, in units of the grid; and an icon on each.
const keys = [["globe", 21, 21, 10.5], ["square-user", 19.5, 19.5, 4], ["smartphone", 15, 21, 4], ["credit-card", 21, 15, 4]];
const key = ([, w, h, r]) => `<rect x="${12 - w / 2}" y="${12 - h / 2}" width="${w}" height="${h}" rx="${r}"/>`;
const pen = (size) => +invarPen(1.5 * plain.stroke, size).toFixed(2);
const large = (see, name) => {
  const drawn = see.data(name, SIZE);
  return `<g class="ink" stroke-width="${drawn.strokeWidth}">${see.inked(drawn)}</g><path class="line" d="${see.line(name, SIZE)}"/>`;
};

export const html = (see) => `
  ${opens("How they are drawn", "Icons are kept as centre lines on one grid. Stroke, corners and fill are added as they are drawn.")}
  <div class="two">
    <figure>
      <svg class="grid" viewBox="-1 -1 ${SIZE + 2} ${SIZE + 2}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="cells" d="${lines}"/><g>${large(see, "camera")}</g></svg>
      <figcaption>${said("One grid", "h3")}${said("Every icon stands on the same 24 by 24 units.", "p")}</figcaption>
    </figure>
    <figure>
      <div class="keys" aria-hidden="true">${keys.map((one) => `<div>${see.draw(one[0], 48)}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 0V24M0 12H24"/>${key(one)}</svg></div>`).join("")}</div>
      <figcaption>${said("Key shapes", "h3")}${said("Circles, squares, tall and wide shapes each have their own size, so that all look equally large.", "p")}</figcaption>
    </figure>
    <figure class="wide">
      <div class="sizes">${sizes.map((s) => `<div><i>${see.draw("camera", s)}</i><b>${see.draw("camera", s)}</b><span>${s} px</span><span class="pen">${pen(s)}</span></div>`).join("")}</div>
      <figcaption>${said("A line for each size", "h3")}${said("The line grows more slowly than the icon: small ones stay clear, large ones light.", "p")}</figcaption>
    </figure>
  </div>`;

export function start(page, el) {
  const { see } = page;
  const ink = el.querySelector(".grid g");
  page.wear(el, () => {
    const { name } = page.of;
    ink.innerHTML = large(see, name);
    el.querySelectorAll(".sizes > div").forEach((one, i) => {
      const [near, real] = one.children;
      near.innerHTML = real.innerHTML = see.draw(name, sizes[i]);
    });
  });
}
