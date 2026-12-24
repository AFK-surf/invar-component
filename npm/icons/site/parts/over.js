// The looks side by side: the four choices a look is made of, each with all its values, on one icon. What is not being
// chosen stands as it was last chosen, so to choose one is to see every other change with it.
import { axes, opens, plain, said, valuesOf, words } from "../views.js";

// Drawn as at 24 px, where icons are used, and shown enlarged: the pen is fitted to the size, and past 48 the three strokes are one.
const SIZE = 24;
const order = ["corner", "stroke", "fill", "stance"];
const drawn = (see, name, look, axis, value) => see.draw(name, SIZE, { ...look, [axis]: value });

export const html = (see) => `
  ${opens(["144 looks", "144 种样式"], ["Eight corners, three strokes, three fills and two stances, in any combination.", "八种转角、三种线宽、三种填充、两种姿态，可任意组合。"])}
  <div class="axes">${order.map((axis) => `
    <div class="axis" style="--n:${valuesOf(axis).length}">
      <p id="over-${axis}">${said(axes[axis])}</p>
      <div role="radiogroup" aria-labelledby="over-${axis}" data-axis="${axis}">${valuesOf(axis)
        .map((v) => `<button type="button" role="radio" aria-checked="${v === plain[axis]}" tabindex="${v === plain[axis] ? 0 : -1}" data-v="${v}"><i>${drawn(see, "camera", plain, axis, v)}</i>${said(words[axis][v])}</button>`)
        .join("")}</div>
    </div>`).join("")}
  </div>`;

export function start(page, el) {
  const { see } = page;
  const groups = [...el.querySelectorAll("[data-axis]")];
  let look = plain; // of this comparison, and of nothing else
  for (const group of groups) page.choice(group, (v) => {
    look = { ...look, [group.dataset.axis]: group.dataset.axis === "stroke" ? +v : v };
    show();
  });
  page.wear(el, show);
  function show() {
    const { name } = page.of;
    for (const group of groups) {
      const { axis } = group.dataset;
      for (const button of group.children) {
        const on = button.dataset.v === String(look[axis]);
        button.ariaChecked = on;
        button.tabIndex = on ? 0 : -1;
        button.firstChild.innerHTML = drawn(see, name, look, axis, axis === "stroke" ? +button.dataset.v : button.dataset.v);
      }
    }
  }
}
