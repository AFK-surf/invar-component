// A panel of icons that move, a wave of them at a time.
import { opens, plain, presets } from "../views.js";

/** Icons that move, from all over the set, so many that the largest window has no two alike side by side. */
const spread = (names, n = 260) => Array.from({ length: n }, (_, i) => names[Math.floor(((i * 0.61803398875) % 1) * names.length)]);

export const html = (see, facts) => `
  ${opens([`${facts.moves.toLocaleString("en-US")} animated icons`, `${facts.moves.toLocaleString("en-US")} 个动态图标`], ["The motion follows what the icon shows: a bell swings, a teapot pours.", "动作取自图标的含义：铃会摆，壶会倒。"])}
  <div class="hold"><div class="field" data-names="${spread(facts.moving).join(" ")}" aria-hidden="true"></div></div>`;

export function start(page, el) {
  const { see, calm } = page;
  const [hold, field] = [".hold", ".field"].map((s) => el.querySelector(s));
  const names = field.dataset.names.split(" ");
  let cells = [];
  let size = 40;
  let look = plain;
  let turn = 0;
  let seen = false;
  let motion;

  /* The icons stand on a grid, whole ones only. */
  function lay() {
    const [w, h] = [hold.clientWidth, hold.clientHeight];
    const near = w < 700 ? 56 : 76;
    size = w < 700 ? 24 : 28;
    const [cols, rows] = [Math.floor(w / near), Math.floor(h / near)];
    const [dx, dy] = [w / cols, h / rows];
    cells = Array.from({ length: cols * rows }, (_, i) => ({ x: ((i % cols) + 0.5) * dx, y: (Math.floor(i / cols) + 0.5) * dy, name: names[i % names.length], until: 0 }));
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
    c.at.animate([{ opacity: 0.5 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0.5 }], { duration: Math.max(1500, c.until - t), easing: "ease-out" });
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
    waves.push({ began: performance.now(), speed: hold.clientWidth < 700 ? 0.25 : 0.4, next: 0, look: as, order: cells.map((c) => [Math.hypot(c.x - x, c.y - y), c]).sort((a, b) => a[0] - b[0]) });
    wake();
  }
  const order = ["athletic", "technical", "playful", "editorial", "soft", "plain"];
  const next = () => (page.touched ? page.of.look : presets.get(order[turn++ % order.length]));

  /* By itself, a wave now and then while it is in sight; one from wherever it is pressed. */
  let clock;
  const beat = () => {
    if (seen && !document.hidden) wave(hold.clientWidth * (0.15 + ((turn * 0.38) % 0.7)), hold.clientHeight * (turn % 2 ? 0.95 : 0.05), next());
    clock = setTimeout(beat, 6000);
  };
  hold.addEventListener("click", (e) => motion && wave(e.clientX - hold.getBoundingClientRect().left, e.clientY - hold.getBoundingClientRect().top, next()));
  hold.addEventListener("pointermove", (e) => {
    if (!motion || calm.matches || e.pointerType === "touch") return;
    const r = hold.getBoundingClientRect();
    const [x, y] = [e.clientX - r.left, e.clientY - r.top];
    for (const c of cells) if (Math.hypot(c.x - x, c.y - y) < size && c.until < performance.now()) queue.push([c, c.look ?? look]);
    if (queue.length) wake();
  });

  lay();
  let wide = hold.clientWidth;
  addEventListener("resize", () => {
    if (hold.clientWidth !== wide) (wide = hold.clientWidth), lay();
  });
  const go = () => {
    clearTimeout(clock);
    if (seen && motion && !calm.matches) beat();
  };
  new IntersectionObserver(([e]) => ((seen = e.isIntersecting), go()), { threshold: 0.2 }).observe(hold);
  page.woken.then(page.motion).then((f) => ((motion = f), go()));
  page.wear(el, () => (motion && seen && !calm.matches ? wave(hold.clientWidth / 2, hold.clientHeight, page.of.look) : ((look = page.of.look), lay())));
}
