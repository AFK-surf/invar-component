// Six things, each marked in the style that suits it. A press on one has the whole page wear it.
import { esc, mannerOf, manners, opens, presets, said } from "../views.js";

/** Each thing, by its style: `icon(name, size)` is drawn in that style, `t` says it in both languages. */
const t = (en, zh) => said([en, zh]);
const things = {
  plain: (icon) => `<span class="panel">${[["wifi", "Network", "网络"], ["bell", "Alerts", "通知"], ["globe", "Language", "语言"], ["lock", "Privacy", "隐私"]].map(([name, en, zh]) => `<span>${icon(name, 20)}${t(en, zh)}${icon("chevron-right", 16)}</span>`).join("")}</span>`,
  playful: (icon) => `<span class="stickers">${[["dog", 56], ["ice-cream", 40], ["rocket", 64], ["guitar", 48], ["balloon", 40]].map(([name, size]) => `<span>${icon(name, size)}</span>`).join("")}</span>`,
  athletic: (icon) => `<span class="watch"><span>${icon("timer", 20)}<em>24:06</em></span><strong>5:24</strong><span>${icon("heart-pulse", 24)}<em>148</em>${icon("flame", 24)}<em>312</em></span></span>`,
  technical: (icon) => `<span class="plate">${[["plug", "5 V"], ["bluetooth", "5.4"], ["thermometer", "0–40 °C"], ["droplet", "IP 67"], ["cpu", "64 bit"], ["recycle", "PCB"]].map(([name, text]) => `<span>${icon(name, 32)}<em>${text}</em></span>`).join("")}</span>`,
  soft: (icon) => `<span class="clock"><strong>22:40</strong><span>${["moon", "alarm-clock", "music", "lamp"].map((name) => `<span>${icon(name, 24)}</span>`).join("")}</span></span>`,
  editorial: (icon) => `<span class="contents"><strong>${t("Contents", "目录")}</strong>${[["leaf", "Garden", "园艺", 12], ["wine", "Table", "餐桌", 34], ["plane", "Away", "远行", 58], ["book-open", "Reading", "阅读", 76]].map(([name, en, zh, page]) => `<span>${icon(name, 24)}${t(en, zh)}<em>${page}</em></span>`).join("")}</span>`,
};

export const html = (see) => `
  ${opens(["Six styles", "六种风格"], ["Each suits a different thing. Choose one and every icon on the page follows.", "每种风格各有合适的去处。选一种，整页图标随之改变。"])}
  <div class="things" role="radiogroup" aria-label="Style" data-zh-label="风格">${manners.map(([id, ...both]) => {
    const icon = (name, size) => `<b data-n="${name}" data-at="${size}">${see.draw(name, size, presets.get(id))}</b>`;
    return `<button type="button" role="radio" data-v="${id}" aria-checked="${id === "plain"}" tabindex="${id === "plain" ? 0 : -1}" aria-label="${esc(both[0])}" data-zh-label="${esc(both[1])}"><span class="ground" aria-hidden="true">${things[id](icon)}</span><span class="name" aria-hidden="true">${said(both)}</span></button>`;
  }).join("")}</div>`;

export function start(page, el) {
  const box = el.querySelector(".things");
  const stir = (one) => {
    if (page.calm.matches) return;
    for (const b of one.querySelectorAll("[data-n]")) page.play(b, b.dataset.n, +b.dataset.at, presets.get(one.dataset.v));
  };
  page.choice(box, (v) => page.set({ look: presets.get(v) }));
  box.addEventListener("pointerover", (e) => {
    const one = e.target.closest("button");
    if (one && e.pointerType !== "touch" && !one.contains(e.relatedTarget)) stir(one);
  });
  box.addEventListener("click", (e) => (e.pointerType === "touch" || !e.detail) && e.target.closest("button") && stir(e.target.closest("button")));
  page.wear(el, () => {
    // (a look of one's own is none of the six)
    for (const b of box.children) b.ariaChecked = b.dataset.v === mannerOf(page.of.look);
    page.stop(box, box.querySelector("[aria-checked=true]") ?? box.firstChild);
  });
}
