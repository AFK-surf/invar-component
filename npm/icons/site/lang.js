// Before the first paint: the language, and the one way to change it. Kept apart from app.js, which comes after the drawings.
{
  const doc = document.documentElement;
  const swap = (el, get, name, zh) => {
    el.invarEn ??= {};
    el.invarEn[name] ??= get(el);
    return zh ? el.getAttribute(name) : el.invarEn[name];
  };
  /** The words of one part of the page. */
  window.say = (part, zh) => {
    part.lang = zh ? "zh-CN" : "en";
    for (const el of part.querySelectorAll("[data-zh]")) el.textContent = swap(el, (e) => e.textContent, "data-zh", zh);
    for (const el of part.querySelectorAll("[data-zh-label]")) el.setAttribute("aria-label", swap(el, (e) => e.getAttribute("aria-label"), "data-zh-label", zh));
    for (const el of part.querySelectorAll("[data-zh-placeholder]")) el.placeholder = swap(el, (e) => e.placeholder, "data-zh-placeholder", zh);
  };
  let now = "en";
  /** The whole page: what is in sight at once, and each other part when `later` has time for it. */
  window.speak = (to, later = (f) => f()) => {
    now = to;
    const zh = to === "zh";
    // (each part says its own language, so that none is laid out for the change of another)
    const parts = document.querySelectorAll("body > :is(a, header, aside, footer, p), main > *");
    const high = parts.length && innerHeight;
    const seen = [...parts].map((part) => [part, part.getBoundingClientRect()]).map(([part, r]) => [part, r.bottom > 0 && r.top < high]);
    for (const [part, inSight] of seen) if (inSight) say(part, zh);
    for (const [part, inSight] of seen) if (!inSight) later(() => now === to && say(part, zh));
    doc.lang = zh ? "zh-CN" : "en";
    for (const b of document.querySelectorAll("#lang button")) {
      b.setAttribute("aria-checked", b.dataset.v === to);
      b.tabIndex = b.dataset.v === to ? 0 : -1;
    }
  };
  let to = /^zh/i.test(navigator.language) ? "zh" : "en";
  try {
    to = localStorage.getItem("invar-icons-lang") ?? to;
  } catch {}
  if (to === "zh") speak("zh");
  /** What came after: this runs as soon as the first screen is there. */
  window.speakRest = () => to === "zh" && speak("zh");
}
