// Six sheets of stickers, one to a style: to be looked at, and moving as they are.
import { manners, opens, presets, said } from "../views.js";

/** Drawn as at 24 px and shown enlarged: drawn large, the thin pen and the thick one come close to each other. */
const AT = 24;
/** The stickers of each style: `[icon, its size, x, y, width, height, turn]`. One white, one shadow, about one weight in all
 * six; only what is on them and how they are cut (app.css) is the style's own. */
const sheets = {
  // squares, set about one point
  plain: [["compass", 64, 4, 4, 124, 124], ["calendar", 48, 136, 36, 92, 92], ["folder", 32, 236, 68, 60, 60], ["message-circle", 40, 48, 136, 80, 80], ["image", 56, 136, 136, 108, 108]],
  // round, stuck on by hand
  playful: [["dog", 56, 13, 17, 116, 116, -8], ["ice-cream", 40, 137, 9, 80, 80, 10], ["rocket", 64, 131, 97, 132, 132, 6], ["guitar", 48, 27, 143, 96, 96, 12], ["balloon", 32, 225, 41, 62, 62, -6]],
  // on the run
  athletic: [["footprints", 64, 26, 8, 136, 116], ["timer", 48, 168, 32, 104, 92], ["trophy", 40, 6, 132, 88, 76], ["heart-pulse", 56, 99, 132, 124, 104], ["flame", 32, 236, 132, 62, 56]],
  // by the grid, corners off
  technical: [["cpu", 72, 34, 8, 152, 152], ["plug", 40, 194, 8, 72, 72], ["bluetooth", 40, 194, 88, 72, 72], ["thermometer", 40, 34, 168, 72, 72], ["ruler", 40, 114, 168, 152, 72]],
  // pebbles
  soft: [["moon", 64, 2, 22, 136, 116], ["cloud", 40, 143, 10, 92, 80], ["teapot", 72, 134, 97, 142, 124], ["lamp", 48, 30, 144, 98, 92], ["alarm-clock", 32, 241, 38, 62, 60]],
  // paper, upright
  editorial: [["book-open", 64, 13, 0, 116, 152], ["leaf", 48, 137, 40, 86, 112], ["pen", 32, 231, 72, 56, 80], ["camera", 40, 57, 160, 72, 88], ["wine", 40, 137, 160, 86, 88]],
};

export const html = (see) => `
  ${opens(["Six styles", "六种风格"], ["Six ready combinations of corner, stroke, fill and stance.", "转角、线宽、填充和姿态的六种现成搭配。"])}
  <ul class="sheets">${manners.map(([id, ...both]) => {
    const sticker = ([name, size, x, y, w, h, turn]) => `<span style="left:${x}px;top:${y}px;width:${w}px;height:${h}px${turn ? `;rotate:${turn}deg` : ""}"><b data-n="${name}" style="width:${size}px">${see.draw(name, AT, presets.get(id))}</b></span>`;
    return `<li data-v="${id}"><div class="ground" aria-hidden="true"><div class="sheet">${sheets[id].map(sticker).join("")}</div></div>${said(both, "h3")}</li>`;
  }).join("")}</ul>`;

export function start(page, el) {
  const stir = (e, touch) => {
    const one = e.target.closest(".ground");
    if (!one || page.calm.matches || (e.pointerType === "touch") !== touch || (!touch && one.contains(e.relatedTarget))) return;
    for (const b of one.querySelectorAll("[data-n]")) page.play(b, b.dataset.n, AT, presets.get(one.parentNode.dataset.v));
  };
  el.addEventListener("pointerover", (e) => stir(e, false));
  el.addEventListener("click", (e) => stir(e, true));
}
