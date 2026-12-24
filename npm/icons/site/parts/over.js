// One icon in all of its looks, printed over itself. The pile comes apart one choice at a time: by fill, by stance,
// by stroke and by corner, until each look stands alone and can be put on.
import { slider } from "../ui.js";
import { axes, code, corners, lookSaid, said, strokes, words } from "../views.js";

const fills = Object.keys(words.fill);
const stances = Object.keys(words.stance);
/* Every look, in the order the pile splits: the looks of one pile, at any step, stand beside each other here. */
const looks = fills.flatMap((fill) => stances.flatMap((stance) => strokes.flatMap((stroke) => corners.map((corner) => ({ corner, stroke, fill, stance })))));
const at = (i) => ({ f: Math.floor(i / 48), s: Math.floor(i / 24) % 2, k: Math.floor(i / 8) % 3, c: i % 8 });
const steps = [1, 3, 6, 18, 144];
const place = (o) => ` style="${Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(";")}"`;

/* A corner as a mark, where there is no room for its words */
const bend = (corner) => {
  const r = 2.7 * corner[1];
  const [end, turn] = corner[0] === "c" ? ["butt", `L${2 + r} 3`] : [corner === "r0-sharp" ? "butt" : "round", r ? `A${r} ${r} 0 0 1 ${2 + r} 3` : ""];
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="${end}" stroke-linejoin="${end === "butt" ? "miter" : "round"}"><path d="M2 14V${3 + r}${turn}H13"/></svg>`;
};

export const html = () => `
  <header>
    ${said(["Compare the looks", "对比样子"], "h2")}
    <input type="range" class="ui-slider" min="0" max="1000" value="0" aria-label="Spread" data-zh-label="摊开程度">
    <p class="count"></p>
  </header>
  <div class="stage">
    <canvas aria-hidden="true"></canvas>
    <div class="field">
      ${["fill", "stance", "stroke"].map((axis) => said(axes[axis], "i", ` class="axis ${axis}" aria-hidden="true"`)).join("")}
      ${fills.map((v, f) => said(words.fill[v], "i", ` class="fill"${place({ f })} aria-hidden="true"`)).join("")}
      ${fills.map((_, f) => stances.map((v, s) => said(words.stance[v], "i", ` class="stance"${place({ f, s })} aria-hidden="true"`)).join("")).join("")}
      ${fills.map((_, f) => stances.map((_, s) => strokes.map((v, k) => `<i class="stroke"${place({ f, s, k })} aria-hidden="true">${v}</i>`).join("")).join("")).join("")}
      ${corners.map((v, c) => `<i class="corner"${place({ c })} aria-hidden="true">${bend(v)}${said(words.corner[v])}</i>`).join("")}
    </div>
  </div>`;

/* How dark a line comes out that all the drawings of a pile share, and what each of `n` puts down for that. */
const DARK = 0.95;
const each = (n) => 1 - (1 - DARK) ** (1 / n);
/* What a pile drawn as one picture puts down while `m` of them lie together. */
const share = (m) => each(m) / DARK;
/* Ground covers what the lines say: while the fills lie on one another, the outlines are printed heavier and the rest thinner. */
const PRESS = [1.36, 0.45, 0.13];
const GREY = 0.36;
/* The canvas goes this far past the stage on every side, for what leans out of it. */
const BLEED = 20;

const clamp = (v) => Math.min(1, Math.max(0, v));
const mix = (a, b, e) => a + (b - a) * e;
const soft = (t, from, to) => {
  const k = clamp((t - from) / (to - from));
  return k * k * k * (k * (k * 6 - 15) + 10);
};

export function start(page, el) {
  const { see, calm } = page;
  const $ = (s) => el.querySelector(s);
  const stage = $(".stage");
  const field = $(".field");
  const canvas = $("canvas");
  const pen = canvas.getContext("2d");
  const range = $("input");
  const count = $(".count");
  const fill = slider(range);

  field.insertAdjacentHTML("beforeend", looks.map((_, i) => `<button type="button" tabindex="-1" data-n="${i}"${place(at(i))}></button>`).join(""));
  const cells = [...field.querySelectorAll("button")];
  const labels = [...field.querySelectorAll("i:not(.axis)")].map((i) => [i, ["f", "s", "k", "c"].map((k) => i.style.getPropertyValue(`--${k}`))]);

  let t = 0; // how far the pile is apart, and where it is going
  let to = 0;
  let worn = 0;
  let hot = -1; // the look pointed at: it stands in its button, and not on the canvas
  let set = null; // the pictures of the icon shown, and of the one before while it goes
  let old = null;
  let fade = 1;
  let room = null; // how things lie: by `measure`
  let lines = [];

  /* Where each look stands in the end, read off the buttons; and from it where each pile of a step stands. */
  function measure() {
    const upright = getComputedStyle(field).getPropertyValue("--by") === "rows";
    const w = stage.clientWidth;
    const all = cells.map((b) => [field.offsetLeft + b.offsetLeft + b.offsetWidth / 2, b.offsetTop + b.offsetHeight / 2]);
    const mean = (n) => {
      const out = [];
      for (let i = 0; i < 144; i += n) out.push([0, 1].map((d) => (all[i][d] + all[i + n - 1][d]) / 2));
      return out;
    };
    const small = parseFloat(getComputedStyle(field).getPropertyValue("--icon"));
    const high = field.offsetHeight;
    const piles = steps.map((n) => mean(144 / n));
    const d = upright ? 1 : 0;
    const apart = (n) => Math.abs(piles[n][1][d] - piles[n][0][d]);
    const big = upright ? Math.min(w * 0.9, 460) : 440;
    const low = upright ? big * 0.9 : high;
    room = { w, high, low, piles, small, big, mid: [w / 2, (upright ? low : high) / 2], sizes: [big, Math.min(big * 0.8, apart(1) * 1.08), apart(2) * 1.08, small], dpr: Math.min(2, devicePixelRatio || 1) };
    canvas.width = Math.round((w + 2 * BLEED) * room.dpr);
    canvas.style.width = `${w + 2 * BLEED}px`;
    canvas.height = Math.round((high + 2 * BLEED) * room.dpr);
    canvas.style.height = `${high + 2 * BLEED}px`;
    stage.style.setProperty("--low", `${low}px`);
  }

  /* The pictures. The drawings are inked once as six piles of 24, large, and the three and the one are put together out of
     those just as the canvas does it, so that a pile comes apart without a jump; then again smaller, for the steps after. */
  const sheet = (n, side, across = Math.min(n, Math.floor(4000 / side))) => {
    // (the large ones each on a canvas of its own, so that none is long to ink)
    const alone = n <= 6;
    const own = Array.from({ length: alone ? n : 1 }, () => Object.assign(document.createElement("canvas"), alone ? { width: side, height: side } : { width: across * side, height: Math.ceil(n / across) * side }).getContext("2d"));
    return { side, on: (j) => (alone ? own[j] : own[0]), spot: (j) => (alone ? [0, 0] : [(j % across) * side, Math.floor(j / across) * side]) };
  };
  const pixel = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d");
  function* make(name) {
    const { sizes, small, dpr } = room;
    const drawn = [];
    for (const look of looks) {
      const { strokeWidth, paths } = see.data(name, 24, look);
      drawn.push({ strokeWidth, paths: paths.map((p) => ({ ...p, d: new Path2D(p.d) })) });
      yield;
    }
    const ink = (s, j, i, alpha) => {
      const [x, y] = s.spot(j);
      const to = s.on(j);
      to.setTransform(s.side / 24, 0, 0, s.side / 24, x, y);
      to.fillStyle = to.strokeStyle = "#0d0d0d";
      to.lineCap = to.lineJoin = "round";
      to.lineWidth = drawn[i].strokeWidth;
      for (const p of drawn[i].paths) {
        to.globalAlpha = alpha * (p.opacity ?? 1);
        if (p.solid) to.fill(p.d, p.evenOdd ? "evenodd" : "nonzero");
        else to.stroke(p.d);
      }
    };
    const side = Math.round(Math.min(900, sizes[0] * dpr));
    const six = sheet(6, side);
    for (let i = 0; i < 144; i++) {
      ink(six, Math.floor(i / 24), i, each(24));
      yield;
      // (a pile looked at is a pile done: left alone, all six would be inked in the one frame that first asks for them)
      if (i % 24 === 23) pixel.drawImage(six.on(Math.floor(i / 24)).canvas, 0, 0), yield;
    }
    const lay = (into, j, from, n, alpha) => {
      const [x, y] = into.spot(j);
      into.on(j).globalAlpha = alpha;
      into.on(j).drawImage(from.on(n).canvas, ...from.spot(n), side, side, x, y, side, side);
    };
    const three = sheet(3, side);
    for (let n = 0; n < 6; n++) lay(three, n >> 1, six, n, share(2)), yield;
    const one = sheet(1, side);
    for (let n = 0; n < 3; n++) lay(one, 0, three, n, share(3) * PRESS[n]);
    yield;
    const rest = [];
    for (const [n, px] of [[18, sizes[2]], [144, small * 2.6], [144, small]]) {
      const s = sheet(n, Math.round(px * dpr));
      for (let i = 0; i < 144; i++) ink(s, Math.floor((i * n) / 144), i, each(144 / n)), yield;
      rest.push(s);
    }
    return { name, sheets: [one, three, six, ...rest] };
  }
  /* A few milliseconds of it a frame; the icon that stands stays until the next is whole. */
  let job = 0;
  function draw(name) {
    const mine = ++job;
    const work = make(name);
    const some = () => {
      if (mine !== job) return;
      const until = performance.now() + 6;
      let step;
      do step = work.next();
      while (!step.done && performance.now() < until);
      if (!step.done) return requestAnimationFrame(some);
      old = set;
      set = step.value;
      fade = calm.matches ? 1 : 0;
      mark();
      go();
    };
    requestAnimationFrame(some);
  }

  /* One frame: the piles of the first step at which every choice not yet made is still whole. */
  function paint() {
    const { w, high, low, piles, small, sizes, mid, dpr } = room;
    const by = [soft(t, 0, 0.38), soft(t, 0.2, 0.56), soft(t, 0.36, 0.78), soft(t, 0.5, 1)];
    const n = by.findLastIndex((e) => e > 0) + 1;
    const size = sizes.slice(1).reduce((s, next, i) => s * (next / sizes[i]) ** by[i], sizes[0]);
    const many = steps[n];
    const base = [mix(mid[0], piles[0][0][0], by[0]), mix(mid[1], piles[0][0][1], by[0])];
    const step = (i, m, d) => piles[m][Math.floor((i * steps[m]) / many)][d] - piles[m - 1][Math.floor((i * steps[m - 1]) / many)][d];
    const spot = (i) => [0, 1].map((d) => {
      let v = base[d];
      for (let m = 1; m <= n; m++) v += step(i, m, d) * by[m - 1];
      return v;
    });
    pen.setTransform(dpr, 0, 0, dpr, BLEED * dpr, BLEED * dpr);
    pen.clearRect(-BLEED, -BLEED, w + 2 * BLEED, high + 2 * BLEED);
    pen.imageSmoothingQuality = "high";
    // (how many lie together of what is one picture here)
    const together = [3, 2, 3, 8].reduce((all, m, i) => (i < n ? all * m ** (1 - by[i]) : all), 1);
    const alpha = share(together) * mix(1, GREY, by[3]);
    const show = (one, much) => {
      const s = one.sheets[t === 1 ? 5 : n];
      for (let i = 0; i < many; i++) {
        if (i === hot && t === 1) continue;
        const [x, y] = spot(i);
        const press = n ? mix(PRESS[Math.floor((i * 3) / many)], 1, by[0]) : 1;
        const put = (a) => {
          pen.globalAlpha = a * much;
          pen.drawImage(s.on(i).canvas, ...s.spot(i), s.side, s.side, x - size / 2, y - size / 2, size, size);
        };
        put(alpha * press);
        if (many === 144 && i === worn) put(by[3]);
      }
    };
    if (old && fade < 1) show(old, 1 - fade);
    show(set, fade);
    // The line itself, left white, as long as the piles are large enough to hold it
    const clear = clamp((size - small * 2.4) / (small * 1.6));
    if (clear > 0) {
      pen.strokeStyle = "#fff";
      pen.lineCap = pen.lineJoin = "round";
      const now = Math.min(n, 2);
      const own = looks[worn].stance === "leaning";
      for (let j = 0; j < steps[now]; j++) {
        const lean = now === 2 ? j % 2 : +own;
        const a = now === 2 && lean !== +own ? by[1] : 1;
        const a0 = spot((j * many) / steps[now]);
        const b0 = spot(((j + 1) * many) / steps[now] - 1);
        const off = [(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2];
        pen.setTransform((dpr * size) / 480, 0, 0, (dpr * size) / 480, dpr * (BLEED + off[0] - size / 2), dpr * (BLEED + off[1] - size / 2));
        pen.lineWidth = (Math.max(1, Math.min(2, size / 200)) * 480) / size;
        pen.globalAlpha = a * clear * fade * (1 - by[2]);
        if (pen.globalAlpha > 0.01) pen.stroke(lines[lean]);
      }
    }
    if (low !== high) stage.style.height = `${Math.round(mix(low, high, soft(t, 0, 0.5)))}px`;
  }

  /* What the pile is now, in words */
  let told = "";
  function tell() {
    const n = [0.14, 0.38, 0.58, 0.76].filter((v) => t > v).length;
    field.dataset.step = n;
    const zh = page.zh();
    const look = looks[hot < 0 ? worn : hot];
    const words = n === 4 ? lookSaid(look, zh) : n ? page.t(`${steps[n]} piles of ${144 / steps[n]}`, `${steps[n]} 叠，每叠 ${144 / steps[n]} 种`) : page.t("One pile of 144", "一叠，144 种");
    if (words !== told) count.textContent = told = words;
    const valued = n === 4 ? page.t("144 looks, each by itself", "144 种，各自分开") : words;
    if (range.ariaValueText !== valued) range.ariaValueText = valued;
    const { f, s, k, c } = at(hot < 0 ? worn : hot);
    for (const [i, [lf, ls, lk, lc]] of labels) i.classList.toggle("on", lc ? +lc === c : +lf === f && (!ls || +ls === s) && (!lk || +lk === k));
  }

  /* The loop runs only while something moves. */
  let running = 0;
  let last = 0;
  let glide = null;
  function go() {
    if (running || !set) return;
    last = performance.now();
    running = requestAnimationFrame(frame);
  }
  function frame(now) {
    const dt = Math.min(50, Math.max(0, now - last));
    last = now;
    if (glide) {
      const k = clamp((now - glide.began) / glide.ms);
      to = glide.way(k);
      if (k === 1) glide = null;
      range.value = to * 1000;
      fill();
    }
    t = calm.matches || Math.abs(to - t) < 0.0006 ? to : t + (to - t) * (1 - Math.exp(-dt / 60));
    fade = Math.min(1, fade + dt / 260);
    if (fade === 1) old = null;
    const open = t === 1;
    if (open !== field.classList.contains("open")) field.classList.toggle("open", open), open || point(-1);
    paint();
    tell();
    running = glide || t !== to || fade < 1 ? requestAnimationFrame(frame) : 0;
  }
  const inOut = (k) => (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2);
  function pull(end) {
    met = true;
    const from = to;
    if (calm.matches) {
      to = end;
      range.value = end * 1000;
      fill();
    } else glide = { began: performance.now(), ms: 500 + 1700 * Math.abs(end - from), way: (k) => mix(from, end, inOut(k)) };
    // (a field taller than the window is left from anywhere in it)
    if (!end && stage.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    go();
  }
  range.addEventListener("input", () => {
    met = true;
    glide = null;
    to = range.value / 1000;
    go();
  });
  range.addEventListener("change", () => (to > 0.93 && to < 1 ? pull(1) : to < 0.05 && to > 0 && pull(0)));

  /* The pile itself can be taken hold of, and pulled outward; pressed, it goes all the way. */
  let held = null;
  const out = (e) => {
    const r = stage.getBoundingClientRect();
    return Math.hypot(e.clientX - r.left - room.mid[0], e.pointerType === "touch" ? 0 : e.clientY - r.top - room.mid[1]);
  };
  stage.addEventListener("pointerdown", (e) => {
    if (e.button || !room || e.target.closest("button")) return;
    held = { x: e.clientX, y: e.clientY, from: out(e), to, moved: false };
    glide = null;
  });
  stage.addEventListener("pointermove", (e) => {
    if (!held) return;
    if (!held.moved && Math.hypot(e.clientX - held.x, e.clientY - held.y) < 5) return;
    if (!held.moved) stage.setPointerCapture(e.pointerId);
    held.moved = met = true;
    to = clamp(held.to + (out(e) - held.from) / (room.w * 0.42));
    range.value = to * 1000;
    fill();
    go();
  });
  stage.addEventListener("pointerup", () => {
    if (held && !held.moved && t < 0.5) pull(1);
    else if (held?.moved && to > 0.85) pull(1);
    else if (held?.moved && to < 0.08) pull(0);
    held = null;
  });
  stage.addEventListener("pointercancel", () => (held = null));

  /* The field: each look a button. The one pointed at is black, and moves. */
  function point(i) {
    if (i === hot) return;
    if (hot >= 0) cells[hot].textContent = "";
    hot = i;
    if (i >= 0) {
      cells[i].innerHTML = `<b>${see.draw(page.of.name, 24, looks[i])}</b>`;
      if (!calm.matches) page.play(cells[i].firstChild, page.of.name, 24, looks[i]);
    }
    go();
  }
  const cell = (e) => cells.indexOf(e.target.closest("button"));
  // (moves, not `pointerover`: that one also comes when a button changes under a pointer at rest, and would take the keys' place)
  field.addEventListener("pointermove", (e) => e.pointerType !== "touch" && point(cell(e)));
  field.addEventListener("pointerleave", (e) => e.pointerType !== "touch" && point(-1));
  field.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && point(cell(e)));
  field.addEventListener("focusout", () => point(-1));
  field.addEventListener("click", (e) => {
    const i = cell(e);
    if (i < 0) return;
    if (e.pointerType === "touch") point(-1), point(i);
    page.set({ look: looks[i] });
  });
  field.addEventListener("keydown", (e) => {
    const i = cells.indexOf(document.activeElement);
    const side = room.low !== room.high ? [1, 8] : [8, 1];
    const by = page.stepOf(e, 100);
    if (i < 0 || !by) return;
    e.preventDefault();
    const next = Math.abs(by) === Infinity ? (by < 0 ? 0 : 143) : i + Math.sign(by) * side[+(Math.abs(by) === 100)];
    cells[next]?.focus();
  });

  /* What is worn: the black one of the field, and the line in the pile */
  function mark() {
    const { name, look } = page.of;
    cells[worn].ariaPressed = "false";
    worn = looks.findIndex((l) => code(l) === code(look));
    cells[worn].ariaPressed = "true";
    page.stop(field, cells[worn]);
    lines = [0, 1].map((lean) => new Path2D(see.line(set?.name ?? name, 480, { corner: look.corner, lean })));
  }
  const speak = () => cells.forEach((b, i) => (b.ariaLabel = lookSaid(looks[i], page.zh())));
  page.onLang(() => (speak(), set && tell()));
  page.later(speak);

  let wide = "";
  const fit = () => {
    measure();
    const now = [room.sizes[0], room.sizes[2], room.dpr].map(Math.round).join();
    if (now !== wide) draw(page.of.name);
    else if (set) paint();
    wide = now;
  };
  let seenW = 0;
  new ResizeObserver(() => stage.clientWidth !== seenW && ((seenW = stage.clientWidth), fit())).observe(stage);
  let shown = page.of.name;
  mark();
  tell();
  // (the stage, not `el`: the page watches that one already, and would not be told again of what is in sight)
  page.wear(stage, () => {
    if (hot >= 0 && page.of.name !== shown) point(-1);
    if (page.of.name !== shown && room) draw((shown = page.of.name));
    mark();
    go();
  });

  /* Once, as it is first seen, it opens a little and closes: there is something in it. */
  let met = calm.matches;
  const hint = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || !set) return;
    hint.disconnect();
    if (met) return;
    glide = { began: performance.now() + 300, ms: 1900, way: (k) => 0.24 * Math.sin(Math.PI * clamp(k)) ** 2 };
    go();
  }, { threshold: [0.5, 0.6, 0.7, 0.8, 0.9, 1] });
  hint.observe(stage);
}
