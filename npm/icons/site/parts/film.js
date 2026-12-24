// What moves, as Marey and Muybridge took it down: one act laid out frame by frame, and the same moment of it seen large.
// One act after another is shown; a hand on the plate holds the moment, a press on the large one stops the film.
import { code, plain, said } from "../views.js";

export const reel = ["teapot", "scissors", "umbrella", "megaphone", "box-open", "rocket", "bell", "windmill", "hammer", "butterfly", "door-open", "trophy"];
const LARGE = 480; // the first, as it rests
const ACT = 48; // (the engine takes far longer over a large act, and the pen is no other from here up)
const FRAMES = 13; // (film.css leaves out some of them where there is less room)
const REST = 900; // between one showing and the next
const TWICE = 2; // how often each act is shown

/** The look in which the line of another runs: an outline of round ends (views.js, `line`). */
const lineOf = (look) => ({ ...look, fill: "outlined", stroke: 1.5, corner: { "r0-sharp": "r0-round", c1: "r1", c2: "r2", c3: "r3" }[look.corner] ?? look.corner });
const lasts = (svg) => parseFloat(svg.match(/dur="([\d.]+)ms"/)?.[1]) || 0;

export const html = (see) => `
  <header>${said(["Frame by frame", "逐帧查看"], "h3")}${said(["Drag along the frames, or press the icon to hold it.", "沿画格拖动查看，点图标可暂停。"], "p")}</header>
  <button type="button" class="large" aria-label="Pause" data-zh-label="暂停"><div>${see.draw(reel[0], LARGE)}</div><svg class="line" viewBox="0 0 ${LARGE} ${LARGE}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="${see.line(reel[0], LARGE, plain)}"/></svg></button>
  <div class="plate" role="slider" tabindex="0" aria-label="Moment of the act" data-zh-label="动作的时刻" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <div class="frames">${Array.from({ length: FRAMES }, (_, i) => `<i style="--at:${i}"></i>`).join("")}</div>
  </div>`;

export function start(page, el) {
  const { calm } = page;
  const [large, plate] = [".large", ".plate"].map((q) => el.querySelector(q));
  const frames = [...plate.querySelectorAll("i")];

  let ms = 0; // the length of the act
  let now = 0; // the moment shown
  let shown = frames; // the frames there is room for
  let live = []; // the large drawings, which follow the moment
  let cur = -1;
  let box = { left: 0, w: 1 };

  const seek = (svg, t) => svg.setCurrentTime(Math.min(t, ms) / 1000);
  function at(t) {
    now = t;
    for (const svg of live) seek(svg, t);
    const to = Math.round((ms ? Math.min(1, t / ms) : 1) * (shown.length - 1));
    if (to !== cur) expose((cur = to));
  }
  // The frame of the moment is black, those before it fade as they are left behind, those to come are faint.
  function expose(to) {
    shown.forEach((f, i) => {
      const left = to - i;
      const g = left < 0 ? 232 : Math.round(13 + 205 * Math.min(1, left / 8) ** 0.6);
      f.style.color = `rgb(${g} ${g} ${g})`;
      f.style.zIndex = FRAMES - Math.abs(left);
    });
  }

  /* One clock. It runs only while the film is seen, at the speed the icons have everywhere. */
  let seen = false;
  let paused = calm.matches;
  let held = false;
  let frame = 0;
  let timer = 0;
  let reeled = 0; // the act on show, and how often it was
  let times = 0;
  const halt = () => (clearTimeout(timer), cancelAnimationFrame(frame), (frame = timer = 0));
  function run() {
    halt();
    if (!seen || paused || held || !live.length) return;
    let began;
    const step = (t) => {
      began ??= t;
      at(Math.min(t - began, ms));
      if (t - began < ms) return (frame = requestAnimationFrame(step));
      frame = 0;
      if (calm.matches) return pause(true);
      timer = setTimeout(++times < TWICE ? run : () => film(reel[(reeled = (reeled + 1) % reel.length)]), REST);
    };
    frame = requestAnimationFrame(step);
  }
  const word = () => (large.ariaLabel = paused ? page.t("Play", "播放") : page.t("Pause", "暂停"));
  function pause(to) {
    paused = to;
    word();
    run();
  }
  large.addEventListener("click", () => pause(!paused));
  new IntersectionObserver(([e]) => {
    if (seen === e.isIntersecting) return;
    seen = e.isIntersecting;
    if (seen) timer = setTimeout(run, 300);
    else halt();
  }, { threshold: 0.2 }).observe(large);

  /* The plate under a hand: the moment is where the pointer is, or goes a frame at a time with the arrows. */
  let wanted = null;
  const say = (t) => {
    plate.ariaValueMax = ms;
    plate.ariaValueNow = Math.round(t);
    plate.ariaValueText = page.t(`${Math.round(t)} of ${ms} ms`, `${Math.round(t)} 毫秒，共 ${ms} 毫秒`);
  };
  const hold = (t) => {
    if (!ms) return;
    if (!held) halt();
    held = true;
    if (wanted === null)
      requestAnimationFrame(() => {
        if (held) at(wanted), say(wanted);
        wanted = null;
      });
    wanted = t;
  };
  const release = () => {
    if (!held) return;
    held = false;
    halt();
    timer = setTimeout(run, 500);
  };
  const under = (e) => hold(Math.max(0, Math.min(1, (e.clientX - box.left) / box.w)) * ms);
  plate.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") plate.setPointerCapture(e.pointerId);
    under(e);
  });
  plate.addEventListener("pointermove", under);
  for (const type of ["pointerleave", "pointercancel"]) plate.addEventListener(type, release);
  plate.addEventListener("keydown", (e) => {
    const step = page.stepOf(e, -1);
    if (!step) return;
    e.preventDefault();
    const last = shown.length - 1;
    hold((Math.max(0, Math.min(last, Math.round(((wanted ?? now) / ms) * last) + step)) / last) * ms);
  });
  plate.addEventListener("focus", () => plate.matches(":focus-visible") && hold(Math.min(wanted ?? now, ms)));
  plate.addEventListener("blur", release);

  /* What is filmed */
  let mine = 0;
  let showing = "";
  const breath = () => new Promise(requestAnimationFrame);
  async function film(name) {
    const it = ++mine;
    const { look } = page.of;
    const motion = await page.motion();
    const drawn = [];
    // (an act is worked out in a few ms: a frame of the page to each)
    for (const as of [look, lineOf(look)]) {
      await breath();
      if (it !== mine) return;
      drawn.push(motion(name, ACT, as));
    }
    // (no engine, no film)
    el.classList.toggle("none", !drawn[0]);
    if (!drawn[0]) return;
    halt();
    const other = `${name} ${code(look)}` !== showing;
    if (!showing.startsWith(`${name} `)) times = 0;
    showing = `${name} ${code(look)}`;
    ms = lasts(drawn[0]);
    large.innerHTML = `<div>${drawn[0]}</div>${drawn[1].replace("<svg", '<svg class="line"')}`;
    live = [...large.querySelectorAll("svg")];
    for (const svg of live) svg.pauseAnimations(), seek(svg, 0);
    if (other && !calm.matches) large.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    await breath();
    if (it !== mine) return;
    const strip = new DOMParser().parseFromString(drawn[0].replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"'), "image/svg+xml").documentElement;
    for (const f of frames) f.replaceChildren(document.importNode(strip, true));
    lay();
    say(0);
    run();
  }
  /** Gives each frame its moment, by how many there is room for. */
  function lay() {
    shown = frames.filter((f) => f.offsetWidth);
    if (!shown.length) return;
    const r = shown[0].parentNode.getBoundingClientRect();
    const each = r.width / shown.length;
    box = { left: r.left + each / 2, w: each * (shown.length - 1) };
    if (ms)
      shown.forEach((f, i) => {
        f.firstChild.pauseAnimations();
        seek(f.firstChild, (ms * i) / (shown.length - 1));
      });
    cur = -1;
    at(paused ? ms : now);
  }
  new ResizeObserver(lay).observe(plate);
  page.wear(large, () => film(reel[reeled]));
  page.onLang(() => (word(), say(now)));
  word();
  film(reel[0]);
}
