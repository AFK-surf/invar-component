// The looks: the four choices a look is made of, each with all its values. What is not being chosen stands as it was last
// chosen, so to choose one is to see every other change with it.
import { axes, opens, plain, said, valuesOf, words } from "../views.js";

// Drawn as at 24 px, where icons are used, and shown enlarged: the pen is fitted to the size, and past 48 the three strokes are one.
const SIZE = 24;
const chapters = {
  // (a corner is seen close by: the icon runs out of its tile)
  corner: ["bookmark", "Eight corners", "Square, rounded or cut, in three sizes. The ends of the lines go with them."],
  stroke: ["umbrella", "Three strokes", "1, 1.5 and 2 pixels at size 16, and fitted to every other size."],
  fill: ["camera", "Line and solid", "A filled icon is built anew, not just coloured in, so that its details stay clear."],
  stance: ["rocket", "Two stances", "Upright, or leaning forward with its lines as wide as before."],
};
const drawn = (see, look, axis, value) => see.draw(chapters[axis][0], SIZE, { ...look, [axis]: value });

export const html = (see) => `
  ${opens("144 looks", "Eight corners, three strokes, three fills and two stances, in any combination. Choose one, and the others follow.")}
  <div class="axes">${Object.entries(chapters).map(([axis, [, title, text]]) => `
    <figure class="axis">
      <div role="radiogroup" aria-label="${axes[axis]}" data-t-label data-axis="${axis}">${valuesOf(axis)
        .map((v) => `<button type="button" role="radio" aria-checked="${v === plain[axis]}" tabindex="${v === plain[axis] ? 0 : -1}" data-v="${v}"><i>${drawn(see, plain, axis, v)}</i>${axis === "stroke" ? `<span>${v}</span>` : said(words[axis][v])}</button>`)
        .join("")}</div>
      <figcaption>${said(title, "h3")}${said(text, "p")}</figcaption>
    </figure>`).join("")}
  </div>`;

export function start(page, el) {
  const { see } = page;
  const groups = [...el.querySelectorAll("[data-axis]")];
  let look = plain; // of this comparison, and of nothing else
  for (const group of groups) {
    const { axis } = group.dataset;
    page.choice(group, (v) => {
      look = { ...look, [axis]: axis === "stroke" ? +v : v };
      // (its own row shows every value, and changes with the other three)
      for (const other of groups) if (other !== group) for (const button of other.children) {
        const { axis } = other.dataset;
        button.firstChild.innerHTML = drawn(see, look, axis, axis === "stroke" ? +button.dataset.v : button.dataset.v);
      }
    });
  }
}
