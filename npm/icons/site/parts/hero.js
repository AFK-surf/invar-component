// The first thing seen: one icon, larger than a hand, with the line it is drawn on left white in its ink.
import { plain, said } from "../views.js";

const SIZE = 480;
/** What is shown, one after another: all of them move, and fill their place. */
const turns = ["camera", "bell", "teapot", "rocket", "umbrella"];
const first = turns[0];
const REST = 1600; // before an act, and after it

const ink = (see, name) => {
  const drawn = see.data(name, SIZE);
  return `<g stroke-width="${drawn.strokeWidth.toFixed(2)}">${see.inked(drawn)}</g>`;
};

const n = (v) => v.toLocaleString("en-US");

export const html = (see, facts) => `
  ${said(["One set, 144 looks", "一套图标，144 种样式"], "h1")}
  ${said([`${n(facts.total)} icons, ${n(facts.moves)} of them animated. Free, under the MIT licence.`, `${n(facts.total)} 个图标，其中 ${n(facts.moves)} 个会动。MIT 许可，免费使用。`], "p", ' class="lead"')}
  <p class="go"><a class="ui-btn ink large" href="#sheet">${said(["Browse the icons", "浏览图标"])}</a><a class="ui-btn large" href="#use">${said(["Get the package", "获取图标包"])}</a></p>
  <div class="stage">
    <svg id="pen" class="new" viewBox="-20 -20 520 520" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${first}"><g>${ink(see, first)}</g><path class="line" pathLength="1" d="${see.line(first, SIZE)}"/></svg>
  </div>`;

export function start(page, el) {
  const { see, calm } = page;
  const pen = el.querySelector("#pen");
  const [body, line] = pen.children;
  let shown = first;
  let run = 0;

  const put = () => {
    pen.classList.remove("new");
    body.innerHTML = ink(see, shown);
  };

  /** Its own motion, at this size: the ink moves by the engine, and the line is back when it rests. */
  async function act() {
    if (pen.until > performance.now()) return pen.until - performance.now();
    const mine = ++run;
    const svg = (await page.motion())(shown, 48, plain);
    if (!svg || mine !== run) return 0;
    const ms = parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800;
    body.innerHTML = `<g transform="scale(${SIZE / 48})" stroke-width="${svg.match(/stroke-width="([^"]+)"/)[1]}">${svg.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
    pen.classList.remove("new");
    pen.setCurrentTime(0);
    pen.classList.add("acting");
    pen.until = performance.now() + ms;
    setTimeout(() => {
      if (mine !== run) return;
      pen.classList.remove("acting");
      put();
    }, ms);
    return ms;
  }
  pen.addEventListener("pointerenter", (e) => e.pointerType !== "touch" && !calm.matches && act());
  pen.addEventListener("click", act);

  /* By itself: an act, a rest, the next icon, while it is in sight. */
  let clock;
  let seen = false;
  let motion = false;
  const after = (ms, f) => (clearTimeout(clock), (clock = setTimeout(f, ms)));
  const awake = () => seen && motion && !calm.matches && !document.hidden;
  const play = async () => after((await act()) + REST, next);
  async function next() {
    if (!awake()) return;
    // (one played by hand meanwhile is seen to its end)
    if (pen.until > performance.now()) return after(pen.until - performance.now() + REST, next);
    await pen.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-in", fill: "forwards" }).finished;
    run++;
    pen.until = 0;
    pen.classList.remove("acting");
    shown = turns[(turns.indexOf(shown) + 1) % turns.length];
    pen.ariaLabel = shown;
    put();
    line.setAttribute("d", see.line(shown, SIZE));
    for (const one of pen.getAnimations()) one.cancel();
    pen.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    go();
  }
  function go(rest = REST) {
    clearTimeout(clock);
    if (awake()) after(rest, play);
  }
  new IntersectionObserver(([e]) => ((seen = e.isIntersecting), go()), { threshold: 0.5 }).observe(pen);
  document.addEventListener("visibilitychange", () => go());
  calm.addEventListener("change", () => go());
  page.woken.then(page.motion).then(() => ((motion = true), go(0)));
}
