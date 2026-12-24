// The dark: an icon grows as one scrolls till its ink is the whole window, and in it stand icons that move. All in it is
// white, so on the white page nothing of it is seen but through the icon.
import { plain, presets, said } from "../views.js";

const door = "bell";
const lookAs = { ...plain, fill: "filled" };

/** Icons that move, from all over the set, so many that the largest window has no two alike side by side. */
const spread = (names, n = 260) => Array.from({ length: n }, (_, i) => names[Math.floor(((i * 0.61803398875) % 1) * names.length)]);

export const html = (see, facts) => `
  <div class="hold">
    <svg class="door" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${see.data(door, 480, lookAs).strokeWidth}">${see.inked(see.data(door, 480, lookAs))}</g></svg>
    <div class="field" data-names="${spread(facts.moving).join(" ")}" aria-hidden="true"></div>
    <div class="words">
      <h2>${said([`${facts.moves.toLocaleString("en-US")} of them move`, `${facts.moves.toLocaleString("en-US")} 个，会动`])}</h2>
    </div>
  </div>`;

export function start(page, el) {
  const { see, calm } = page;
  const [hold, field] = [".hold", ".field"].map((s) => el.querySelector(s));
  const icon = el.querySelector(".door g");
  const names = field.dataset.names.split(" ");
  let cells = [];
  let size = 40;
  let look = plain;
  let turn = 0;
  let seen = false;
  let motion;

  /* The icons stand on a grid about the words, and none under them. */
  function lay() {
    const [w, h] = [hold.clientWidth, hold.clientHeight];
    const pitch = w < 700 ? 62 : Math.min(120, Math.max(84, w / 16));
    size = w < 700 ? 30 : pitch > 100 ? 48 : 40;
    const box = hold.querySelector(".words").getBoundingClientRect();
    const top = hold.getBoundingClientRect().top;
    const [cols, rows] = [Math.ceil(w / pitch) + 1, Math.ceil(h / pitch) + 1];
    const [x0, y0] = [(w - (cols - 1) * pitch) / 2, (h - (rows - 1) * pitch) / 2];
    cells = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const [x, y] = [x0 + c * pitch, y0 + r * pitch];
        const gap = size * 0.9;
        if (x > box.left - gap && x < box.right + gap && y > box.top - top - gap && y < box.bottom - top + gap) continue;
        cells.push({ x, y, name: names[cells.length % names.length], until: 0 });
      }
    field.innerHTML = cells.map((c) => `<b style="translate:${(c.x - size / 2).toFixed(1)}px ${(c.y - size / 2).toFixed(1)}px">${see.draw(c.name, size, look)}</b>`).join("");
    cells.forEach((c, i) => (c.at = field.children[i]));
  }

  /* What waits to act. A frame starts as many as it has time for. */
  let queue = [];
  let waves = [];
  let busy = 0;
  function act(c, as, t) {
    if (c.until > t && c.look === as) return;
    c.look = as;
    const svg = motion(c.name, size, as);
    c.at.innerHTML = svg || see.draw(c.name, size, as);
    c.until = t + (parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 600);
    c.at.animate([{ opacity: 1, scale: 1.22 }, { opacity: 1, scale: 1, offset: 0.35 }, { opacity: 0.42, scale: 1 }], { duration: Math.max(1500, c.until - t), easing: "ease-out" });
  }
  function run() {
    const t = performance.now();
    waves = waves.filter((w) => {
      const far = (t - w.began) * w.speed;
      while (w.next < w.order.length && w.order[w.next][0] < far) queue.push([w.order[w.next++][1], w.look]);
      return w.next < w.order.length;
    });
    while (queue.length && performance.now() - t < 7) act(...queue.shift(), t);
    busy = queue.length || waves.length ? requestAnimationFrame(run) : 0;
  }
  const wake = () => (busy ||= requestAnimationFrame(run));
  /** A wave from a point: each icon acts as it comes by, and stands in `as` from then on. */
  function wave(x, y, as) {
    look = as;
    waves.push({ began: performance.now(), speed: hold.clientWidth < 700 ? 0.45 : 0.8, next: 0, look: as, order: cells.map((c) => [Math.hypot(c.x - x, c.y - y), c]).sort((a, b) => a[0] - b[0]) });
    wake();
  }
  const order = ["athletic", "technical", "playful", "editorial", "soft", "plain"];
  const next = () => (page.touched ? page.of.look : presets.get(order[turn++ % order.length]));

  /* By itself, a wave now and then while it is in sight; one from wherever it is pressed. */
  let clock;
  const beat = () => {
    if (seen && open && !document.hidden) wave(hold.clientWidth * (0.15 + ((turn * 0.38) % 0.7)), hold.clientHeight * (turn % 2 ? 0.95 : 0.05), next());
    clock = setTimeout(beat, 3600);
  };
  hold.addEventListener("click", (e) => motion && wave(e.clientX, e.clientY - hold.getBoundingClientRect().top, next()));
  hold.addEventListener("pointermove", (e) => {
    if (!motion || calm.matches || e.pointerType === "touch") return;
    const y = e.clientY - hold.getBoundingClientRect().top;
    for (const c of cells) if (Math.hypot(c.x - e.clientX, c.y - y) < size && c.until < performance.now()) queue.push([c, c.look ?? look]);
    if (queue.length) wake();
  });

  /* The icon as a door: so large as the scroll says, each step as much larger than the last. */
  let open = false;
  let drawn = -1;
  function grow() {
    const r = el.getBoundingClientRect();
    const [w, h] = [hold.clientWidth, hold.clientHeight];
    const k = calm.matches ? 1 : Math.min(1, Math.max(0, -r.top / ((r.height - h) * 0.62)));
    document.querySelector(".top").classList.toggle("dark", k > 0.8 && r.top < 1 && r.bottom > 61);
    if (k === drawn) return;
    drawn = k;
    const from = Math.min(w, h) * 0.42;
    const to = Math.hypot(w, h) * 2.6;
    const s = (from * (to / from) ** k) / 480;
    icon.setAttribute("transform", `translate(${w / 2} ${h / 2}) scale(${s}) translate(-240 -215)`);
    el.classList.toggle("open", k > 0.97);
    if (!open && k > 0.55 && motion) {
      open = true;
      clearTimeout(clock);
      if (!calm.matches) beat();
    } else if (k < 0.3) open = false;
  }
  let asked = 0;
  const onScroll = () => (asked ||= requestAnimationFrame(() => ((asked = 0), grow())));

  lay();
  grow();
  addEventListener("scroll", onScroll, { passive: true });
  let wide = hold.clientWidth;
  addEventListener("resize", () => {
    drawn = -1;
    onScroll();
    if (hold.clientWidth !== wide) (wide = hold.clientWidth), lay();
  });
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (!seen || !open || calm.matches) return;
    clearTimeout(clock);
    beat();
  }).observe(hold);
  page.woken.then(page.motion).then((f) => {
    motion = f;
    drawn = -1;
    onScroll();
  });
  page.wear(el, () => (motion && open && !calm.matches ? wave(hold.clientWidth / 2, hold.clientHeight, page.of.look) : ((look = page.of.look), lay())));
  page.onLang(() => page.later(() => lay()));
}
