// A panel of icons that move. The scroll leads through it: the panel opens to the whole window, a front goes over the icons and
// each acts as it is passed, then the one in the middle comes close and its act is played by the scroll itself.
import { opens, plain } from "../views.js";

/** Icons that move, from all over the set, so many that the largest window has no two alike side by side. */
const spread = (names, n = 260) => Array.from({ length: n }, (_, i) => names[Math.floor(((i * 0.61803398875) % 1) * names.length)]);
const ONE = "bell";
const TOP = 60; // the bar over the page

export const html = (see, facts) => `
  <div class="in">${opens("{moves} animated icons", "The motion follows what the icon shows: a bell swings, a teapot pours.")}</div>
  <div class="track"><div class="hold" aria-hidden="true"><div class="field" data-names="${spread(facts.moving.filter((name) => name !== ONE)).join(" ")}"></div><div class="one"></div></div></div>`;

export function start(page, el) {
  const { see, calm } = page;
  const [track, hold, field, one] = [".track", ".hold", ".field", ".one"].map((s) => el.querySelector(s));
  const names = field.dataset.names.split(" ");
  let cells = [];
  let size = 28;
  let turn = 0;
  let seen = false;
  let close = false; // the one in the middle comes close, and the others only go by
  let motion;

  /* The icons stand on a grid, whole ones only, with one of them right in the middle: hence odd both ways. */
  function lay() {
    const [w, h] = [hold.clientWidth, hold.clientHeight];
    const near = Math.max(w < 700 ? 56 : 76, Math.sqrt((w * h) / 220));
    size = w < 700 ? 24 : Math.round(near * 0.37);
    const odd = (n) => Math.max(1, Math.floor(n) - ((Math.floor(n) + 1) % 2));
    const [cols, rows] = [odd(w / near), odd(h / near)];
    const [dx, dy] = [w / cols, h / rows];
    const middle = (cols * rows - 1) / 2;
    cells = Array.from({ length: cols * rows }, (_, i) => ({ x: ((i % cols) + 0.5) * dx, y: (Math.floor(i / cols) + 0.5) * dy, name: i === middle ? ONE : names[i % names.length], until: 0 }));
    field.innerHTML = cells.map((c) => `<b style="translate:${(c.x - size / 2).toFixed(1)}px ${(c.y - size / 2).toFixed(1)}px">${see.draw(c.name, size)}</b>`).join("");
    cells.forEach((c, i) => (c.at = field.children[i]));
    // (as the front passes them, from one corner to the other; a little out of step, so that it is no ruled line)
    passed = cells.map((c, i) => [(c.x / w + c.y / h) / 2 + ((i * 0.618) % 1) * 0.08 - 0.04, c]).sort((a, b) => a[0] - b[0]);
    front = 0;
  }

  /* What waits to act. A frame starts as many as it has time for. */
  let queue = [];
  let waves = [];
  let passed = [];
  let front = 0;
  let busy = 0;
  function act(c, t) {
    if (c.until > t) return;
    const svg = motion(c.name, size, plain);
    c.at.innerHTML = svg || see.draw(c.name, size);
    c.until = t + (parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 600);
    c.at.animate([{ opacity: 0.5 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0.5 }], { duration: Math.max(1500, c.until - t), easing: "ease-out" });
  }
  function run() {
    const t = performance.now();
    waves = waves.filter((w) => {
      const far = (t - w.began) * w.speed;
      while (w.next < w.order.length && w.order[w.next][0] < far) queue.push(w.order[w.next++][1]);
      return w.next < w.order.length;
    });
    if (close) queue = [];
    while (queue.length && performance.now() - t < 4) act(queue.shift(), t);
    busy = queue.length || waves.length ? requestAnimationFrame(run) : 0;
  }
  const wake = () => (busy ||= requestAnimationFrame(run));
  /** A wave from a point: each icon acts as it comes by. */
  function wave(x, y) {
    turn++;
    waves.push({ began: performance.now(), speed: hold.clientWidth < 700 ? 0.25 : 0.4, next: 0, order: cells.map((c) => [Math.hypot(c.x - x, c.y - y), c]).sort((a, b) => a[0] - b[0]) });
    wake();
  }
  /** The front the scroll drives, to a share of the way: those it goes over act, whichever way it goes. */
  function sweep(to) {
    const was = front;
    front = passed.findIndex(([at]) => at > to);
    if (front < 0) front = passed.length;
    if (!motion || close || front === was) return;
    for (const [, c] of passed.slice(Math.min(was, front), Math.max(was, front))) queue.push(c);
    wake();
  }

  /* By itself, a wave now and then while it is in sight; one from wherever it is pressed. */
  let clock;
  const beat = () => {
    if (calm.matches) return;
    if (seen && !close && !document.hidden) wave(hold.clientWidth * (0.15 + ((turn * 0.38) % 0.7)), hold.clientHeight * (turn % 2 ? 0.95 : 0.05));
    clock = setTimeout(beat, 6000);
  };
  hold.addEventListener("click", (e) => motion && !close && wave(e.clientX - hold.getBoundingClientRect().left, e.clientY - hold.getBoundingClientRect().top));
  hold.addEventListener("pointermove", (e) => {
    if (!motion || close || calm.matches || e.pointerType === "touch") return;
    const r = hold.getBoundingClientRect();
    const [x, y] = [e.clientX - r.left, e.clientY - r.top];
    for (const c of cells) if (Math.hypot(c.x - x, c.y - y) < size && c.until < performance.now()) queue.push(c);
    if (queue.length) wake();
  });

  /* The scroll. The layout is the style sheet's alone (the panel is sticky), so that nothing moves as this comes. */
  let big; // the one in the middle, held at a moment of its act
  let ms = 0;
  const moment = { at: 0 };
  const seek = () => big && big.setCurrentTime((moment.at * ms) / 1000);
  function follow({ gsap, ScrollTrigger }) {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const card = () => `inset(0px ${Math.max(parseFloat(getComputedStyle(hold).getPropertyValue("--edge")), hold.clientWidth / 2 - 600)}px 0px round 24px)`;
      const open = "inset(0px 0px 0px round 0px)";
      const small = () => size / one.clientWidth;
      const on = (of) => ({ trigger: track, scrub: true, invalidateOnRefresh: true, ...of });
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: on({ start: "top 80%", end: `top ${TOP}px`, onUpdate: (s) => s.isActive && sweep(s.progress * 0.6) }) })
        .fromTo(hold, { clipPath: card }, { clipPath: open, ease: "power1.inOut" }, 0)
        .fromTo(field, { scale: 1.3 }, { scale: 1, ease: "power1.out" }, 0);
      const inside = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: on({ start: `top ${TOP}px`, end: "bottom bottom", scrub: 0.25, onUpdate: (s) => s.isActive && sweep(0.6 + s.progress * 1.8) }) })
        .fromTo(field, { scale: 1 }, { scale: 7, duration: 0.36, ease: "power2.in", immediateRender: false }, 0.2)
        .fromTo(field, { opacity: 1 }, { opacity: 0, duration: 0.18 }, 0.34)
        .fromTo(one, { scale: small }, { scale: 1, duration: 0.36, ease: "power2.inOut" }, 0.2)
        .fromTo(one, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.2)
        .fromTo(moment, { at: 0 }, { at: 1, duration: 0.4, onUpdate: seek }, 0.54)
        .to({}, { duration: 0.06 }, 0.94);
      inside.eventCallback("onUpdate", () => {
        const now = inside.progress() > 0.21;
        if (now === close) return;
        close = now;
        hold.style.cursor = close ? "default" : "";
        cells[(cells.length - 1) / 2].at.style.visibility = close ? "hidden" : "";
      });
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: on({ start: "bottom bottom", end: "bottom 35%" }) }).fromTo(hold, { clipPath: open }, { clipPath: card, immediateRender: false });
      return () => ((close = false), (moment.at = 0));
    });
    // (what stands above it grows and shrinks: with the language, or an answer unfolded)
    let tall = document.body.offsetHeight;
    new ResizeObserver(() => document.body.offsetHeight !== tall && ((tall = document.body.offsetHeight), ScrollTrigger.refresh(true))).observe(document.body);
  }

  lay();
  let was = [hold.clientWidth, hold.clientHeight];
  new ResizeObserver(() => {
    const now = [hold.clientWidth, hold.clientHeight];
    if (now.some((n, i) => n !== was[i])) (was = now), lay();
  }).observe(hold);
  const go = () => {
    clearTimeout(clock);
    if (seen && motion) beat();
  };
  calm.addEventListener("change", go);
  new IntersectionObserver(([e]) => ((seen = e.isIntersecting), go()), { threshold: 0.2 }).observe(hold);
  page.motion().then((f) => {
    motion = f;
    const svg = f(ONE, 48, plain);
    one.innerHTML = svg || see.draw(ONE, 48);
    ms = parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 0;
    if (ms) (big = one.firstChild).pauseAnimations(), seek();
    go();
  });
  page.brought("gsap").then(follow, () => el.classList.add("still"));
}
