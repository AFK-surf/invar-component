// Invar UI's desktop controls on the web: their words as HTML (in node or a browser), and what they do. Their look is ui.css.
import { said } from "./views.js";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));

/** A select called `label` of `[value, words, icon?, language?]`; the option of value "" is shown when it is the one, and never listed.
 * `size` "small" is 28 tall, not 32; `shown` puts the label over it. */
export function selectHtml({ id, label, options, value, size = "", shown = false }) {
  const inner = ([, words, icon, lang]) => (icon ? `<b>${icon}</b>` : "") + (lang ? `<span lang="${lang}">${words}</span>` : said(words));
  const at = options.find(([v]) => v === value) ?? options[0];
  return `<div class="ui-select ${size}" id="${id}" data-v="${at[0]}">${said(label, "em", ` class="ui-label" id="${id}-l"${shown ? "" : " hidden"}`)}<button type="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}-l ${id}-v"><span id="${id}-v">${inner(at)}</span><b data-i="chevron-down" data-s="12"></b></button><div class="ui-menu" role="listbox" popover="manual" tabindex="-1" aria-labelledby="${id}-l"><div role="none">${options
    .map((o, i) => `<div role="option" id="${id}-${i}" data-v="${o[0]}" aria-selected="${o === at}"${o[0] === "" ? " hidden" : ""}><i></i>${inner(o)}</div>`)
    .join("")}</div></div></div>`;
}

/** `el`, a select's HTML, at work: `onChange(value)` as a person chooses; `draw(name, size)` an icon. */
export function select(el, { onChange = () => {}, draw }) {
  const button = el.querySelector("button");
  const menu = el.querySelector(".ui-menu");
  const list = menu.firstElementChild;
  const all = [...list.children];
  const rows = all.filter((row) => !row.hidden);
  const of = (v) => rows.findIndex((row) => row.dataset.v === v);
  const words = (row) => row.querySelector("span");
  let at = -1;
  let keys = false; // whether a key was used in the card: its trigger is ringed after
  let typed = "";
  let when = 0;

  const put = (v) => {
    el.dataset.v = v;
    for (const row of all) row.setAttribute("aria-selected", row.dataset.v === v);
    const row = all.find((row) => row.dataset.v === v);
    // (with what lang.js keeps on an element, so that the copy too can change its language)
    if (row) button.firstElementChild.replaceChildren(...[...row.children].slice(1).map((part) => Object.assign(part.cloneNode(true), part.en && { en: { ...part.en } })));
  };
  const light = (i) => {
    rows[at]?.classList.remove("lit");
    at = i;
    rows[at]?.classList.add("lit");
    if (at >= 0) menu.setAttribute("aria-activedescendant", rows[at].id);
  };
  // (how far in from an end with an arrow the row of the keys is kept)
  const most = () => list.scrollHeight - list.clientHeight;
  const cap = () => {
    const h = rows[0].offsetHeight;
    const spare = (list.clientHeight - h) / 2;
    return most() < 1 || spare < 24 ? 0 : Math.min(h, spare);
  };
  const go = (i) => {
    light(i);
    const { offsetTop: top, offsetHeight: h } = rows[i];
    list.scrollTop = clamp(list.scrollTop, top + h + cap() - list.clientHeight, top - cap());
  };
  // The row laid over the trigger, words on words; kept 8 in from the window, its list scrolled as little as does that.
  const lay = () => {
    const [vw, vh] = [document.documentElement.clientWidth, innerHeight];
    const t = button.getBoundingClientRect();
    const row = rows[Math.max(of(el.dataset.v), 0)];
    const inset = words(row).getBoundingClientRect().left - menu.getBoundingClientRect().left;
    const tx = words(button.firstElementChild).getBoundingClientRect().left - t.left;
    menu.style.minWidth = `${Math.min(t.width + Math.max(0, inset - tx), vw - 16)}px`;
    const h = row.offsetHeight;
    list.style.maxHeight = `${h * clamp(Math.floor((vh - 24) / h), 1, 10)}px`;
    const y0 = t.top + (t.height - h) / 2 - 4 - row.offsetTop;
    const low = clamp(row.offsetTop + h - list.clientHeight + cap(), 0, most());
    const high = clamp(row.offsetTop - cap(), low, most());
    const y1 = Math.max(8, vh - 8 - menu.offsetHeight);
    const [lo, hi] = [Math.max(low, 8 - y0), Math.min(high, y1 - y0)];
    const s = lo <= hi ? lo : y1 - y0 < low ? low : high;
    menu.style.left = `${clamp(t.left + tx - inset, 8, Math.max(8, vw - 8 - menu.offsetWidth))}px`;
    menu.style.top = `${clamp(y0 + s, 8, y1)}px`;
    list.scrollTop = s;
    arrows();
  };
  // The arrows over the ends of a list too long for the window: the pointer resting on one scrolls it.
  let ends;
  const arrows = () => {
    if (!ends && most() < 1) return;
    ends ??= [-1, 1].map((way) => {
      const end = document.createElement("b");
      end.innerHTML = draw(way < 0 ? "chevron-up" : "chevron-down", 12);
      let frame = 0;
      const stop = () => (frame = cancelAnimationFrame(frame) ?? 0);
      const run = (last) => (now) => {
        list.scrollTop += way * 0.4 * (now - last);
        frame = requestAnimationFrame(run(now));
      };
      end.onpointermove = (e) => e.pointerType !== "touch" && (frame ||= requestAnimationFrame(run(performance.now())));
      end.onpointerleave = stop;
      end.stop = stop;
      end.onclick = () => (list.scrollTop += way * rows[0].offsetHeight);
      menu.append(end);
      return end;
    });
    ends.forEach((end, i) => {
      const left = cap() ? clamp((i ? most() - list.scrollTop : list.scrollTop) / 8, 0, 1) : 0;
      end.style.opacity = left;
      end.style.pointerEvents = left < 0.5 ? "none" : "";
      if (left < 0.5) end.stop();
    });
  };

  const open = (byKey) => {
    if (menu.matches(":popover-open")) return;
    keys = byKey;
    typed = "";
    const chosen = of(el.dataset.v);
    if (chosen >= 0) rows[chosen].firstElementChild.innerHTML = draw("check", el.classList.contains("small") ? 12 : 14);
    menu.showPopover();
    button.setAttribute("aria-expanded", true);
    light(Math.max(chosen, 0));
    lay();
    menu.focus({ preventScroll: true });
    addEventListener("resize", lay);
    addEventListener("scroll", lay);
  };
  const close = () => {
    removeEventListener("resize", lay);
    removeEventListener("scroll", lay);
    for (const end of ends ?? []) end.stop();
    menu.hidePopover();
    button.setAttribute("aria-expanded", false);
    button.focus({ preventScroll: true, focusVisible: keys });
  };
  const pick = (i) => {
    const { v } = rows[i].dataset;
    if (menu.matches(":popover-open")) close();
    if (v === el.dataset.v) return;
    put(v);
    onChange(v);
  };
  // The next row whose words, as shown or in English, begin with what is typed; one letter again and again walks on.
  const find = (key, now, from) => {
    typed = now - when < 500 ? typed + key.toLowerCase() : key.toLowerCase();
    when = now;
    const same = [...typed].every((c) => c === typed[0]);
    const start = Math.max(from, 0) + (same && from >= 0 ? 1 : 0);
    for (let n = 0; n < rows.length; n++) {
      const i = (start + n) % rows.length;
      const span = words(rows[i]);
      if ([span.textContent, span.en?.textContent].some((s) => s?.toLowerCase().startsWith(same ? typed[0] : typed))) return i;
    }
    return -1;
  };
  const isTyped = (e) => e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key !== " " || (typed && e.timeStamp - when < 500));

  button.addEventListener("click", (e) => open(e.detail === 0));
  button.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") open(true);
    else if (isTyped(e)) {
      const i = find(e.key, e.timeStamp, of(el.dataset.v));
      if (i >= 0) pick(i);
    } else return;
    e.preventDefault();
  });
  menu.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") keys = true;
    const page = () => Math.max(1, Math.floor((list.clientHeight - 2 * cap()) / rows[0].offsetHeight) - 1);
    const to = { ArrowDown: () => at + 1, ArrowUp: () => at - 1, Home: () => 0, End: () => rows.length - 1, PageDown: () => at + page(), PageUp: () => at - page() }[e.key];
    if (isTyped(e)) {
      const i = find(e.key, e.timeStamp, at);
      if (i >= 0) go(i);
    } else if (e.ctrlKey || e.metaKey || e.altKey) return;
    else {
      typed = "";
      if (to) go(clamp(to(), 0, rows.length - 1));
      else if (e.key === "Enter" || e.key === " ") pick(at);
      else if (e.key === "Escape") close();
      // (Tab is held while the card is open, as Invar holds it)
      else if (e.key !== "Tab") return;
    }
    e.preventDefault();
    e.stopPropagation();
  });
  // (only a pointer that itself moves lights a row, not a row that comes under a still one)
  let was = "";
  menu.addEventListener("pointermove", (e) => {
    const here = `${e.clientX} ${e.clientY}`;
    const i = rows.indexOf(e.target.closest("[role=option]"));
    if (was && here !== was && i >= 0 && i !== at) light(i);
    was = here;
  });
  menu.addEventListener("click", (e) => {
    const i = rows.indexOf(e.target.closest("[role=option]"));
    const r = menu.getBoundingClientRect();
    if (i >= 0) pick(i);
    else if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  menu.addEventListener("wheel", (e) => (most() < 1 || !list.contains(e.target)) && e.preventDefault(), { passive: false });
  list.addEventListener("scroll", () => arrows());

  return {
    get value() {
      return el.dataset.v;
    },
    set value(v) {
      put(String(v));
    },
  };
}
