// The first thing seen: one icon, larger than a hand, with the line it is drawn on left white in its ink.
import { plain, said } from "../views.js";

const SIZE = 480;
/** What is shown, one after another: all of them move, so far that it is seen, and fill their place. */
export const turns = ["gem", "bell", "trophy", "camera", "rocket", "flame", "scissors", "globe", "folder-open", "compass", "extinguisher"];
const first = turns[0];
const BEFORE = 500; // an act, once the icon is there
const AGAIN = 260; // between its two acts
const AFTER = 900; // the last

const ink = (see, name) => {
  const drawn = see.data(name, SIZE);
  return `<g stroke-width="${drawn.strokeWidth.toFixed(2)}">${see.inked(drawn)}</g>`;
};

export const html = (see) => `
  ${said("One set, 144 looks", "h1")}
  ${said("{total} icons, {moves} of them animated. Free, under the MIT licence.", "p", ' class="lead"')}
  <p class="go"><a class="ui-btn ink large" href="#sheet">${said("Browse the icons")}</a><a class="ui-btn large" href="#use">${said("Get the package")}</a></p>
  <div class="stage">
    <svg id="pen" class="new" viewBox="-20 -20 520 520" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${first}"><g>${ink(see, first)}</g><path class="line" pathLength="1" d="${see.line(first, SIZE)}"/></svg>
  </div>`;

export function start(page, el) {
  const { see, calm } = page;
  const pen = el.querySelector("#pen");
  const [body, line] = pen.children;
  let shown = first;
  let run = 0;

  const ready = { ...page.ready };
  const others = () => page.brought("turns").then((more) => Object.assign(ready, more), () => {});

  const put = () => {
    pen.classList.remove("new");
    body.innerHTML = ink(see, shown);
  };

  /** Its own motion, at this size: the ink moves as the engine has it (worked out at build: that of the first with the page, the others with `turns`), and the line with it. */
  function act() {
    if (pen.until > performance.now()) return pen.until - performance.now();
    const mine = ++run;
    const svg = ready[shown];
    if (!svg || mine !== run) return 0;
    const ms = parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 800;
    const moves = svg.replace(/^<svg[^>]*>|<\/svg>$/g, "");
    body.innerHTML = `<g transform="scale(${SIZE / 48})"><g stroke-width="${svg.match(/stroke-width="([^"]+)"/)[1]}">${moves}</g><g class="within">${moves}</g></g>`;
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

  /* By itself, while it is in sight: an icon acts twice, and the next one is there at once. */
  let clock;
  let seen = false;
  let acts = 0;
  const after = (ms, f) => (clearTimeout(clock), (clock = setTimeout(f, ms)));
  function play() {
    // (one played by hand meanwhile is seen to its end)
    const ms = act();
    after(ms + (++acts < 2 ? AGAIN : AFTER), acts < 2 ? play : next);
  }
  function next() {
    run++;
    acts = pen.until = 0;
    pen.classList.remove("acting");
    // (one whose motion is not there yet does not come: the one that is there goes on)
    const to = turns[(turns.indexOf(shown) + 1) % turns.length];
    if (ready[to]) shown = to;
    pen.ariaLabel = shown;
    put();
    line.setAttribute("d", see.line(shown, SIZE));
    go();
  }
  function go(rest = BEFORE) {
    clearTimeout(clock);
    if (seen && !calm.matches && !document.hidden) after(rest, play);
  }
  // (the drawing of the first one is seen to its end)
  Promise.allSettled(pen.getAnimations({ subtree: true }).map((one) => one.finished)).then(() => new IntersectionObserver(([e]) => ((seen = e.isIntersecting), seen && others(), go()), { threshold: 0.5 }).observe(pen));
  document.addEventListener("visibilitychange", () => go());
  calm.addEventListener("change", () => go());
}
