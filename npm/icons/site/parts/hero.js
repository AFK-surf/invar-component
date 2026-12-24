// The first thing seen: one icon, larger than a hand, with the line it is drawn on left white in its ink.
import { plain, presets, said } from "../views.js";

const SIZE = 480;
const first = "camera";

const ink = (see, name, at) => {
  const drawn = see.between(name, SIZE, at);
  return `<g stroke-width="${drawn.strokeWidth.toFixed(2)}">${see.inked(drawn)}</g>`;
};
const whole = (look) => ({ ...look, lean: +(look.stance === "leaning") });

const n = (v) => v.toLocaleString("en-US");

export const html = (see, facts) => `
  ${said(["One set, 144 looks", "一套图标，144 种样式"], "h1")}
  ${said([`${n(facts.total)} icons, ${n(facts.moves)} of them animated. Free, under the MIT licence.`, `${n(facts.total)} 个图标，其中 ${n(facts.moves)} 个会动。MIT 许可，免费使用。`], "p", ' class="lead"')}
  <p class="go"><a class="ui-btn ink large" href="#sheet">${said(["Browse the icons", "浏览图标"])}</a><a class="ui-btn large" href="#use">${said(["Get the package", "获取图标包"])}</a></p>
  <div class="stage">
    <svg id="pen" class="new" viewBox="-20 -20 520 520" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${first}"><g>${ink(see, first, whole(plain))}</g><path class="line" pathLength="1" d="${see.line(first, SIZE, plain)}"/></svg>
  </div>`;

export function start(page, el) {
  const { see, calm } = page;
  const pen = el.querySelector("#pen");
  const [body, line] = pen.children;
  let shown = { name: first, look: plain };
  let now = whole(plain);
  let run = 0;

  const put = (name, at) => {
    pen.classList.remove("new");
    body.innerHTML = ink(see, name, at);
    line.setAttribute("d", see.line(name, SIZE, at));
    now = at;
  };
  /** From the look that stands to another. The pen and the slant go over; a corner and a fill have nothing between. */
  function turn(name, look) {
    const from = now;
    const to = whole(look);
    const other = name !== shown.name;
    shown = { name, look };
    pen.ariaLabel = name;
    const mine = ++run;
    if (calm.matches) return put(name, to);
    if (other && pen.animate) pen.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const ms = 360;
    const began = performance.now();
    const step = (t) => {
      if (mine !== run) return;
      const k = Math.min(1, Math.max(0, (t - began) / ms));
      const e = 1 - (1 - k) ** 3;
      put(name, { ...to, stroke: from.stroke + (to.stroke - from.stroke) * e, lean: from.lean + (to.lean - from.lean) * e });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /** Its own motion, at this size: the ink moves by the engine, and the line is back when it rests. */
  async function act() {
    if (pen.until > performance.now()) return;
    const mine = ++run;
    const svg = (await page.motion())(shown.name, 48, shown.look);
    if (!svg || mine !== run) return;
    const ms = parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800;
    body.innerHTML = `<g transform="scale(${SIZE / 48})" stroke-width="${svg.match(/stroke-width="([^"]+)"/)[1]}">${svg.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
    pen.classList.remove("new");
    pen.setCurrentTime(0);
    pen.classList.add("acting");
    pen.until = performance.now() + ms;
    setTimeout(() => {
      pen.classList.remove("acting");
      if (mine === run) put(shown.name, whole(shown.look));
    }, ms);
  }
  pen.addEventListener("pointerenter", (e) => e.pointerType !== "touch" && !calm.matches && act());
  pen.addEventListener("click", act);

  // It shows what it can do, once round, and leaves off as soon as somebody takes over.
  let round = calm.matches ? [] : ["athletic", "technical", "playful", "editorial", "soft", "plain"];
  const next = () => {
    if (!round.length || page.touched) return;
    if (!document.hidden && pen.getBoundingClientRect().bottom > 0) turn(shown.name, presets.get(round.shift()));
    setTimeout(next, 2200);
  };
  setTimeout(next, 3200);

  page.wear(el, () => {
    round = [];
    turn(page.of.name, page.of.look);
  });
}
