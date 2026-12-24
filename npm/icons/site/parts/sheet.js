// The whole set on one sheet. Under a mouse it is a poster, read through a glass; under a thumb, a band that slides sideways,
// so that the page still scrolls by it. Both are the same cells, drawn on canvas from paths that are kept.
import { own as chineseOf } from "./say.js";
import { code, groupsZh, opens } from "../views.js";

const INK = "#0d0d0d";
const band = "(max-width: 719px), (hover: none)";

export const html = (see, facts) => `
  ${opens([`${facts.total.toLocaleString("en-US")} icons`, `${facts.total.toLocaleString("en-US")} 个图标`], [`${see.set.groups.length} groups on one sheet. Search by name or meaning, choose one, copy its SVG.`, `${see.set.groups.length} 个分类，一张总图。中英文都能搜，选中后可复制 SVG。`])}
  <div class="bar">
    <label class="ui-field large"><b data-i="search"></b><input id="find" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Name or meaning" data-zh-placeholder="名称或含义，如 日历" aria-label="Search the icons" data-zh-label="搜索图标"><button type="button" class="ui-clear" id="unfind" aria-label="Clear" data-zh-label="清除" hidden><b data-i="close" data-s="12"></b></button></label>
    <p class="count" role="status"></p>
  </div>
  <div class="field"><div class="wide"><div class="pane">
    <div class="paper" role="listbox" tabindex="0" aria-label="All icons" data-zh-label="全部图标"><canvas class="base"></canvas><canvas class="over"></canvas><div role="option" id="sheet-a" aria-selected="false"></div><div role="option" id="sheet-b" aria-selected="false"></div></div>
    <div class="names" role="toolbar" aria-label="Categories" data-zh-label="分类"></div>
    <canvas class="lens"></canvas><div class="hot" hidden></div><p class="tip" aria-hidden="true" hidden><strong></strong><span></span></p>
  </div></div></div>
  <div class="map" aria-hidden="true"><canvas></canvas><i></i></div>`;

export function start(page, el) {
  const { see, calm } = page;
  const { icons, groups } = see.set;
  const total = icons.length;
  const $ = (s) => el.querySelector(s);
  const [field, wide, pane, paper, names, hot, tip, map, find, unfind, count] = [".field", ".wide", ".pane", ".paper", ".names", ".hot", ".tip", ".map", "#find", "#unfind", ".count"].map($);
  const [base, over, lens, chart] = [".base", ".over", ".lens", ".map canvas"].map((s) => $(s).getContext("2d"));
  const sideways = matchMedia(band);
  const groupOf = (g) => page.t(groups[g], groupsZh[groups[g]]);
  const place = (ctx, w, h, dpr) => {
    Object.assign(ctx.canvas, { width: Math.round(w * dpr), height: Math.round(h * dpr) });
    Object.assign(ctx.canvas.style, { width: `${w}px`, height: `${h}px` });
  };

  /* What is drawn: each icon's paths in a look, kept for the last few looks */
  const looks = new Map();
  let inks; // of the look worn now
  const shown = new Array(total); // what stands on the sheet, which may still be of the look before
  function wearInks() {
    const key = `${size} ${code(page.of.look)}`;
    inks = looks.get(key) ?? new Array(total);
    looks.delete(key);
    looks.set(key, inks);
    if (looks.size > 4) looks.delete(looks.keys().next().value);
  }
  const inkOf = (i) => (inks[i] ??= (({ strokeWidth, paths }) => ({ w: strokeWidth, paths: paths.map((p) => ({ line: new Path2D(p.d), rule: p.solid && (p.evenOdd ? "evenodd" : "nonzero"), tone: +(p.opacity ?? 1) })) }))(see.data(icons[i][0], size, page.of.look)));
  /** An icon with its middle at `x, y`, `k` times its size. */
  function draw(ctx, dpr, ink, x, y, k = 1, tone = 1, color = INK) {
    const s = k * dpr;
    ctx.setTransform(s, 0, 0, s, x * dpr - (size * s) / 2, y * dpr - (size * s) / 2);
    ctx.lineWidth = ink.w;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = ctx.fillStyle = color;
    for (const p of ink.paths) {
      ctx.globalAlpha = tone * p.tone;
      if (p.rule) ctx.fill(p.line, p.rule);
      else ctx.stroke(p.line);
    }
  }
  /** The one chosen: white in a tile of ink. */
  function mark(ctx, dpr, ink, x, y, k = 1) {
    const side = Math.min(pitch, size + 12) * k * dpr;
    ctx.setTransform(1, 0, 0, 1, x * dpr, y * dpr);
    ctx.globalAlpha = 1;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(-side / 2, -side / 2, side, side, side / 4);
    ctx.fill();
    draw(ctx, dpr, ink, x, y, k, 1, "#fff");
  }

  /* Where each stands: the middles of the cells, and the names of the categories among them */
  const X = new Float32Array(total);
  const Y = new Float32Array(total);
  let heads = []; // { g, x, y, w, end }
  let slide, pitch, size, width, height, dpr, rows;
  let order = icons.map((_, i) => i); // in the band those found come first
  let lit = null; // those that stay black, in order; null for all
  let isLit = new Uint8Array(total);
  const font = () => `500 13px ${getComputedStyle(el).fontFamily}`;
  const widthOf = (text) => ((base.font = font()), base.measureText(text).width);

  /** The poster: every line full, the last too. What is over goes to the room before the names. */
  function poster() {
    slide = false;
    width = field.clientWidth;
    pitch = Math.min(32, Math.max(24, Math.floor(Math.sqrt((width * (Math.min(innerHeight, 1200) - 150)) / (total + 100)))));
    size = 2 * Math.round(pitch / 3);
    const cols = Math.floor((width + pitch - size) / pitch);
    const inset = Math.round((width - cols * pitch) / 2);
    const cells = groups.map((_, g) => Math.ceil((widthOf(groupOf(g)) + 4) / pitch));
    const run = (more, put) => {
      let at = 0;
      let i = 0;
      cells.forEach((n, g) => {
        if (at % cols) at += 1 + Math.floor(more / 24) + +(g <= more % 24);
        // (no name stands at the end of a line, away from what it names)
        if ((at % cols) + n + 4 > cols) at += cols - (at % cols);
        if (put) heads.push({ g, x: inset + (at % cols) * pitch + (pitch - size) / 2, y: (Math.floor(at / cols) + 0.5) * pitch, w: n * pitch });
        at += n;
        for (const _ of see.members()[g]) put?.(i++, at), at++;
      });
      return at;
    };
    let more = 0;
    while (more < 400 && run(more) % cols) more++;
    heads = [];
    const cellsUsed = run(more, (i, at) => {
      X[i] = inset + ((at % cols) + 0.5) * pitch;
      Y[i] = (Math.floor(at / cols) + 0.5) * pitch;
    });
    height = Math.ceil(cellsUsed / cols) * pitch;
    wide.style.width = "";
  }
  /** The band: as many lines as leave the page in sight, each category from a column of its own under its name. */
  function strip() {
    slide = true;
    width = field.clientWidth;
    [pitch, size] = [44, 24];
    rows ??= Math.min(14, Math.max(6, Math.floor((innerHeight - 384) / pitch)));
    const edge = el.offsetLeft - (pitch - size) / 2;
    let x = edge;
    heads = [];
    const run = (list, least) => {
      list.forEach((i, n) => {
        X[i] = x + (Math.floor(n / rows) + 0.5) * pitch;
        Y[i] = 36 + ((n % rows) + 0.5) * pitch;
      });
      x += Math.max(Math.ceil(list.length / rows) * pitch, least) + 12;
    };
    if (order.found) {
      run(order.slice(0, order.found), 0);
      run(order.slice(order.found), 0);
    } else
      groups.forEach((_, g) => {
        const w = widthOf(groupOf(g));
        const from = x + (pitch - size) / 2;
        run(order.filter((i) => icons[i][1] === g), w + 28);
        heads.push({ g, x: from, y: 18, w, end: x - 12 });
      });
    height = 36 + rows * pitch;
    wide.style.width = `${x + edge}px`;
  }
  function layout() {
    dpr = Math.min(devicePixelRatio || 1, sideways.matches ? 3 : 2);
    const before = size;
    sideways.matches ? strip() : poster();
    if (before !== size) shown.fill(undefined), wearInks();
    field.style.height = `${height}px`;
    pane.style.width = `${width}px`;
    place(base, width, height, dpr);
    place(over, slide ? 0 : width, slide ? 0 : height, dpr);
    place(lens, 2 * reach(), 2 * reach(), dpr);
    names.replaceChildren(
      ...heads.map(({ g, x, y }) => {
        const b = Object.assign(document.createElement(slide ? "span" : "button"), { textContent: groupOf(g) });
        b.dataset.g = g;
        if (!slide) Object.assign(b, { type: "button", tabIndex: g === (region ?? 0) ? 0 : -1, ariaPressed: g === region }).style.translate = `${x - 6}px ${y - 12}px`;
        return b;
      }),
    );
    if (slide) drawMap();
    else {
      // (before an icon is drawn a grain stands in its place)
      base.setTransform(dpr, 0, 0, dpr, 0, 0);
      base.fillStyle = "#d4d4d4";
      for (let i = 0; i < total; i++) if (!shown[i]) base.fillRect(X[i] - 1, Y[i] - 1, 2, 2);
      for (let i = 0; i < total; i++) if (shown[i]) draw(base, dpr, shown[i], X[i], Y[i]);
    }
    stale = true;
    again();
  }

  /* The work, a little to a frame: icons in the new look from where the hand is outwards, then what moves over them */
  let queue = [];
  let stale = true; // whether the band, or what lies over the poster, is to be drawn again
  let grown = 1; // how far those found have grown
  let picked = icons.findIndex(([name]) => name === page.of.name);
  let frame = 0;
  let last = 0;
  const ask = () => (frame ||= requestAnimationFrame(tick));
  const left = () => (slide ? field.scrollLeft : 0);
  const seen = (i, x = left()) => X[i] > x - pitch && X[i] < x + width + pitch;
  function again() {
    const box = pane.getBoundingClientRect();
    const [x, y] = glass.x === undefined ? [width / 2, Math.min(height, Math.max(0, innerHeight / 2 - box.top))] : [glass.x, glass.y];
    const at = left();
    const far = (i) => (X[i] - at - x) ** 2 + (Y[i] - y) ** 2;
    queue = icons.flatMap((_, i) => (shown[i] && shown[i] === inks[i] ? [] : [i]));
    if (slide) queue = queue.filter((i) => seen(i));
    const way = Float64Array.from(icons, (_, i) => far(i));
    queue.sort((a, b) => way[b] - way[a]);
    ask();
    if (slide) ahead();
  }
  // (the rest of the band is made ready while nothing else is asked for)
  let coming = false;
  function ahead() {
    if (coming || !slide) return;
    coming = true;
    page.later(() => {
      coming = false;
      const until = performance.now() + 5;
      const from = order.findIndex((i) => seen(i));
      for (let n = 0; n < total; n++) {
        const i = order[(from + n + total) % total];
        if (inks[i]) continue;
        inkOf(i);
        if (performance.now() > until) return ahead();
      }
    });
  }
  function tick(now) {
    frame = 0;
    const dt = Math.min(50, now - last);
    last = now;
    const until = performance.now() + 6;
    let most = slide ? 24 : 110; // (kept looks would else come all at once, and be no wave)
    while (queue.length && most-- && performance.now() < until) {
      const i = queue.pop();
      shown[i] = inkOf(i);
      if (slide || i === picked || isLit[i]) stale = true;
      if (slide) continue;
      base.setTransform(dpr, 0, 0, dpr, 0, 0);
      base.clearRect(X[i] - pitch / 2, Y[i] - pitch / 2, pitch, pitch);
      draw(base, dpr, shown[i], X[i], Y[i]);
    }
    if (grown < 1) {
      grown = calm.matches || (lit?.length ?? 0) > 600 ? 1 : Math.min(1, grown + dt / 180);
      stale = true;
    }
    if (stale) slide ? drawBand() : drawOver();
    stale = false;
    const more = drawGlass(dt);
    if (queue.length || grown < 1 || more) ask();
  }
  const swell = () => 1 + 0.32 * (1 - (1 - grown) ** 3);
  function drawOver() {
    over.setTransform(1, 0, 0, 1, 0, 0);
    over.clearRect(0, 0, over.canvas.width, over.canvas.height);
    const k = swell();
    for (const i of lit ?? []) if (shown[i] && i !== picked) draw(over, dpr, shown[i], X[i], Y[i], k);
    if (shown[picked]) mark(over, dpr, shown[picked], X[picked], Y[picked]);
  }
  function drawBand() {
    const x = left();
    base.setTransform(1, 0, 0, 1, 0, 0);
    base.clearRect(0, 0, base.canvas.width, base.canvas.height);
    for (let i = 0; i < total; i++) {
      if (!seen(i, x)) continue;
      const ink = (shown[i] = queue.length ? shown[i] ?? inks[i] : inks[i] ?? shown[i]);
      if (i === picked && ink) mark(base, dpr, ink, X[i] - x, Y[i]);
      else if (ink) draw(base, dpr, ink, X[i] - x, Y[i], 1, lit && !isLit[i] ? 0.12 : 1);
      else {
        base.setTransform(dpr, 0, 0, dpr, 0, 0);
        base.globalAlpha = 1;
        base.fillStyle = "#d4d4d4";
        base.fillRect(X[i] - x - 1, Y[i] - 1, 2, 2);
      }
    }
    heads.forEach(({ x: from, w, end }, n) => {
      const on = end > x && from < x + width;
      names.children[n].hidden = !on;
      // (the name of what is at the left edge waits there until its icons have gone by)
      if (on) names.children[n].style.translate = `${Math.min(Math.max(from - x, el.offsetLeft), end - w - 16 - x)}px 6px`;
    });
    knob.style.translate = `${(x / wide.offsetWidth) * map.clientWidth}px`;
  }

  /* The glass: about the hand each icon is drawn larger and pushed outwards, as a ball of glass would show it */
  const glass = { on: false, open: 0, x: undefined, y: 0, to: null };
  const reach = () => (slide ? 132 : Math.min(190, pitch * 7));
  let at = -1; // the icon in the middle of it
  function drawGlass(dt) {
    const goal = +glass.on;
    if (goal === glass.open && !goal) return false;
    glass.open = calm.matches ? goal : goal > glass.open ? Math.min(1, glass.open + dt / 160) : Math.max(0, glass.open - dt / 140);
    if (glass.to) {
      const k = calm.matches ? 1 : 1 - Math.exp(-dt / 45);
      glass.x += (glass.to[0] - glass.x) * k;
      glass.y += (glass.to[1] - glass.y) * k;
      if (Math.hypot(glass.to[0] - glass.x, glass.to[1] - glass.y) < 0.3) [glass.x, glass.y, glass.to] = [...glass.to, null];
    }
    const R = reach();
    const m = (slide ? 1.2 : 2.2) * (1 - (1 - glass.open) ** 2);
    const { x, y } = glass;
    const scroll = left();
    lens.setTransform(1, 0, 0, 1, 0, 0);
    lens.clearRect(0, 0, lens.canvas.width, lens.canvas.height);
    const near = [];
    for (let i = 0; i < total; i++) {
      const dx = X[i] - scroll - x;
      const dy = Y[i] - y;
      const d = Math.hypot(dx, dy) / R;
      if (d < 1) near.push([i, dx, dy, d]);
    }
    const names = slide || m <= 0.001 ? [] : heads.map((h) => [h, h.x + (h.w - pitch + size) / 2 - x, h.y - y]).filter(([, dx, dy]) => Math.hypot(dx, dy) < R);
    lens.setTransform(dpr, 0, 0, dpr, 0, 0);
    lens.globalAlpha = 1;
    lens.fillStyle = "#fff";
    const wipe = (dx, dy, w) => lens.fillRect(R + dx - w / 2, R + dy - pitch / 2 - 0.5, w, pitch + 1);
    if (m > 0.001) {
      for (const [, dx, dy] of near) wipe(dx, dy, pitch + 1);
      for (const [h, dx, dy] of names) wipe(dx - 2, dy, h.w);
    }
    const bend = (d) => [(m + 1) / (m * d + 1), Math.max(0.46, (m + 1) / (m * d + 1) ** 1.6)]; // how far out, how large
    near.sort((a, b) => b[3] - a[3]);
    let middle = 0;
    for (const [i, dx, dy, d] of near) {
      if (!shown[i] || m <= 0.001) continue;
      const [out, large] = bend(d);
      const k = i === at ? 1 + m : large;
      const tone = lit && !isLit[i] ? 0.12 : 1;
      if (i === at) {
        middle = k;
        hot.style.transform = `translate(${x + dx * out - size / 2}px, ${y + dy * out - size / 2}px) scale(${k})`;
        hot.style.opacity = tone < 1 ? 0.3 : 1;
        const half = ((i === picked ? size + 8 : size) * k) / 2;
        const low = y + dy * out + half + 10;
        const w = tip.offsetWidth;
        tip.style.translate = `${Math.max(8, Math.min(width - w - 8, x + dx * out - w / 2))}px ${low + 30 > height ? y + dy * out - half - 38 : low}px`;
      } else if (i === picked) mark(lens, dpr, shown[i], R + dx * out, R + dy * out, k);
      else draw(lens, dpr, shown[i], R + dx * out, R + dy * out, k, tone);
    }
    lens.textAlign = "center";
    lens.textBaseline = "middle";
    lens.font = font();
    lens.fillStyle = "#686868";
    for (const [h, dx, dy] of names) {
      const [out, k] = bend(Math.hypot(dx, dy) / R);
      const s = Math.min(1.4, k) * dpr;
      lens.setTransform(s, 0, 0, s, (R + dx * out) * dpr, (R + dy * out) * dpr);
      lens.globalAlpha = lit ? 0.3 : 1;
      lens.fillText(groupOf(h.g), 0, 0);
    }
    lens.canvas.style.translate = `${x - R}px ${y - R}px`;
    hot.hidden = tip.hidden = !middle;
    if (!glass.on && !glass.open) hold(-1);
    return glass.open !== goal || !!glass.to;
  }
  let playing;
  /** Takes `i` into the middle of the glass, where it is an icon of the page and moves. */
  function hold(i) {
    if (i === at) return;
    at = i;
    clearTimeout(playing);
    if (i < 0) return;
    const [name, g] = icons[i];
    const b = document.createElement("b");
    b.innerHTML = see.draw(name, size, page.of.look);
    hot.replaceChildren(b);
    hot.classList.toggle("is", i === picked);
    tip.firstChild.textContent = name;
    tip.lastChild.textContent = groupOf(g);
    if (!calm.matches) playing = setTimeout(() => page.play(b, name, size), 70);
  }
  /** The cell at a place of the pane, -1 for none. */
  function cellAt(x, y) {
    let best = -1;
    let near = pitch * 0.72;
    const scroll = left();
    for (let i = 0; i < total; i++) {
      const d = Math.max(Math.abs(X[i] - scroll - x), Math.abs(Y[i] - y));
      if (d < near) [best, near] = [i, d];
    }
    return best;
  }
  function look(x, y) {
    Object.assign(glass, { on: true, x, y, to: null });
    hold(cellAt(x, y));
    ask();
  }
  /** Over one icon, gliding from the one before. */
  function lookAt(i) {
    const to = [X[i] - left(), Y[i]];
    if (glass.open && !calm.matches) glass.to = to;
    else [glass.x, glass.y] = to;
    glass.on = true;
    hold(i);
    ask();
  }
  const away = () => ((glass.on = false), ask());

  const spot = (e) => {
    const box = pane.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  pane.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    if (e.target.closest(".names button")) return away();
    look(...spot(e));
  });
  pane.addEventListener("pointerleave", (e) => e.pointerType !== "touch" && away());
  let gone;
  pane.addEventListener("click", (e) => {
    if (e.target.closest(".names button")) return;
    const i = cellAt(...spot(e));
    if (i < 0) return;
    cursor = i;
    page.set({ name: icons[i][0] });
    // (a finger hides what it presses: the glass stays a while after it)
    if (e.pointerType === "mouse") return;
    lookAt(i);
    clearTimeout(gone);
    gone = setTimeout(away, 1800);
  });
  field.addEventListener("scroll", () => {
    if (!slide) return;
    if (glass.on && !paper.matches(":focus-visible")) away();
    const at = left();
    const waiting = new Set(queue);
    for (let i = 0; i < total; i++) if (seen(i, at) && !inks[i] && !waiting.has(i)) queue.unshift(i);
    stale = true;
    ask();
  }, { passive: true });

  /* By the keys the sheet is one thing, with a cursor in it */
  let cursor = Math.max(0, picked);
  let voice = 0;
  function go(i, smooth = !calm.matches) {
    cursor = i;
    const box = pane.getBoundingClientRect();
    if (slide) {
      const x = X[i] - field.scrollLeft;
      if (x < 100 || x > width - 100) field.scrollLeft = X[i] - width / 2;
    } else if (box.top + Y[i] < 250 || box.top + Y[i] > innerHeight - 180) scrollBy({ top: box.top + Y[i] - innerHeight / 2, behavior: smooth ? "smooth" : "instant" });
    lookAt(i);
    // (two take turns, as one whose words change is not said again)
    const say = $(["#sheet-a", "#sheet-b"][(voice ^= 1)]);
    say.textContent = `${icons[i][0]}, ${groupOf(icons[i][1])}`;
    say.setAttribute("aria-selected", i === picked);
    paper.setAttribute("aria-activedescendant", say.id);
  }
  paper.addEventListener("focus", () => paper.matches(":focus-visible") && go(lit?.length && !isLit[cursor] ? lit[0] : cursor));
  paper.addEventListener("blur", away);
  paper.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const { key } = e;
    if (key === "Enter" || key === " ") {
      page.set({ name: icons[cursor][0] });
      go(cursor);
    } else if (key === "Escape") {
      if (lit) find.focus();
      else away();
    } else if (page.stepOf(e, 1)) {
      const step = page.stepOf(e, 1);
      const own = lit?.length ? lit : order;
      const n = own.indexOf(cursor);
      if (Math.abs(step) === Infinity) go(step < 0 ? own[0] : own.at(-1));
      else if (slide === (key === "ArrowUp" || key === "ArrowDown") || (lit && !slide)) go(own[Math.min(own.length - 1, Math.max(0, n + step))]);
      else {
        // The nearest in the line above or below; in the band, in the column beside.
        const [A, B] = slide ? [X, Y] : [Y, X];
        let best = cursor;
        let near = Infinity;
        for (const i of own) {
          const d = (A[i] - A[cursor]) * step;
          const far = d * 8 + Math.abs(B[i] - B[cursor]);
          if (d > 2 && far < near) [best, near] = [i, far];
        }
        go(best);
      }
    } else return;
    e.preventDefault();
  });

  /* What stays black: what is found, or a category */
  let region = null;
  function light(list) {
    if (!list && !lit) return;
    lit = list;
    isLit = new Uint8Array(total);
    for (const i of lit ?? []) isLit[i] = 1;
    el.classList.toggle("dim", !!lit);
    grown = lit ? 0 : 1;
    order = icons.map((_, i) => i);
    if (slide) {
      if (lit) order = Object.assign([...lit, ...order.filter((i) => !isLit[i])], { found: lit.length });
      field.scrollLeft = 0;
      layout();
    }
    stale = true;
    if (glass.on) glass.open = Math.min(glass.open, 0.99);
    ask();
  }
  const members = groups.map((_, g) => icons.flatMap(([, own], i) => (own === g ? [i] : [])));
  const parts = icons.map(([name, g, words]) => [name, name.split("-"), words.split(" "), groups[g].toLowerCase(), groupsZh[groups[g]]]);
  function search() {
    const asked = find.value.trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
    unfind.hidden = !find.value;
    if (!asked.length) {
      count.textContent = "";
      return light(region === null ? null : members[region]);
    }
    // How well each word is met: by the name's first word, another of its words, the meaning, the category.
    // (a Chinese word stands for the icons it is said by in a sentence)
    const said = new Map(asked.filter((q) => /[\u4e00-\u9fff]/.test(q)).map((q) => [q, new Set([...chineseOf].filter(([word]) => word.startsWith(q)).map(([, name]) => name))]));
    const met = ([name, own, words, group, zh], q) => (said.get(q)?.has(name) ? 1 : own[0] === q ? 0 : own[0].startsWith(q) ? 1 : own.some((w) => w.startsWith(q)) ? 2 : words.some((w) => w.startsWith(q)) ? 3 : group.startsWith(q) || zh.includes(q) ? 4 : NaN);
    const whole = asked.join("-");
    const found = parts.flatMap((p, i) => {
      const rank = p[0] === whole ? -1 : asked.reduce((sum, q) => sum + met(p, q), 0);
      return Number.isNaN(rank) ? [] : [[i, rank]];
    });
    found.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    count.textContent = found.length ? page.t(`${page.count(found.length)} of ${page.count(total)}`, `${page.count(found.length)} / ${page.count(total)}`) : page.t("No icons found", "没有找到");
    light(found.map(([i]) => i));
  }
  find.addEventListener("input", search);
  find.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && find.value) (find.value = ""), search();
    else if ((e.key === "Enter" || e.key === "ArrowDown") && lit?.length && !e.isComposing) {
      // (under a thumb the first is in sight, and the keyboard only has to go)
      if (slide && matchMedia("(hover: none)").matches) find.blur();
      else paper.focus({ preventScroll: true, focusVisible: true }), go(lit[0]);
    } else return;
    e.preventDefault();
  });
  unfind.addEventListener("click", () => {
    find.value = "";
    search();
    find.focus();
  });
  page.rove(names);
  let resting;
  const show = (g) => !find.value && light(g === null ? null : members[g]);
  names.addEventListener("pointerover", (e) => {
    const g = e.target.dataset.g;
    clearTimeout(resting);
    if (e.pointerType !== "touch" && g && !slide) resting = setTimeout(() => show(+g), 60);
  });
  names.addEventListener("pointerout", () => {
    clearTimeout(resting);
    if (!slide) resting = setTimeout(() => show(region), 60);
  });
  names.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && show(+e.target.dataset.g));
  names.addEventListener("focusout", () => show(region));
  names.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    region = +b.dataset.g === region ? null : +b.dataset.g;
    for (const one of names.children) one.ariaPressed = +one.dataset.g === region;
    if (find.value) (find.value = ""), search();
    show(region);
  });

  /* Under the band, the whole of it small: where the window is, and a way to go far at once */
  const knob = map.lastElementChild;
  function drawMap() {
    const [w, h] = [map.clientWidth, 20];
    const k = w / parseFloat(wide.style.width);
    place(chart, w, h, dpr);
    chart.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bar = (from, to, color) => ((chart.fillStyle = color), chart.fillRect(from * k, 0, Math.max(1.5, (to - from) * k - 1), h));
    if (lit) {
      const to = lit.length ? X[lit.at(-1)] + pitch / 2 : 0;
      bar(to, w / k, "#ededed");
      if (to) bar(X[lit[0]] - pitch / 2, to, INK);
    } else for (const { x, end } of heads) bar(x, end, "#dcdcdc");
    knob.style.width = `${Math.max(14, width * k)}px`;
  }
  const drag = (e) => (field.scrollLeft = ((e.clientX - map.getBoundingClientRect().left) / map.clientWidth) * wide.offsetWidth - width / 2);
  map.addEventListener("pointerdown", (e) => {
    map.setPointerCapture(e.pointerId);
    drag(e);
  });
  map.addEventListener("pointermove", (e) => map.hasPointerCapture(e.pointerId) && drag(e));

  let worn;
  function dress() {
    picked = icons.findIndex(([name]) => name === page.of.name);
    hot.classList.toggle("is", at === picked);
    stale = true;
    if (worn !== code(page.of.look)) {
      worn = code(page.of.look);
      wearInks();
      again();
      if (at >= 0) hot.firstChild.innerHTML = see.draw(icons[at][0], size, page.of.look);
    }
    if (glass.open) glass.open = Math.min(glass.open, 0.99);
    ask();
  }
  let old = 0;
  new ResizeObserver(() => {
    if (field.clientWidth === old) return;
    old = field.clientWidth;
    rows = undefined;
    worn = code(page.of.look);
    const was = slide;
    layout();
    // (a window drawn narrow goes from one to the other, and what was lit is lit there its own way)
    if (was !== undefined && was !== slide) (region = null), away(), search();
    // (somebody may have written there before the set was here)
    if (was === undefined && find.value) search();
  }).observe(field);
  page.onLang(() => {
    layout();
    search();
  });
  page.wear(el, dress);
}
