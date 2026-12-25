// A sentence typed in words and set in icons: each word the set knows, by name or by meaning, gives way to its drawing.
import { esc, meanings, opens, plain } from "../views.js";

// (in every language the same things in the same order, so one row of icons stands for all: the others' are in words/)
const ready = [
  "Pack the camera, catch the train, send a photo home",
  "Coffee at sunrise, a window and a book, a sofa and a cat",
  "A bone for the dog, water for the plant, a key for the door",
  "Rain again: take the umbrella and boots, come home to soup",
  "One bug, one wrench, one long night, and the rocket is ready",
  "A tent, a guitar, a campfire, and all the stars",
];

/* What a word means */
// Words that hold a sentence together, and those whose nearest icon is far from what they say.
const quiet = new Set(
  "a an the and or but so if as at by for from in into of off on onto out over to up down with without about after again all also am any are be been before being both can come comes could did do does doing done each else even ever every few get gets give gives go goes going gone got had has have having he her here hers him his how i is it its just let like long lot made make makes many me mine more most much must my near never no nor not now off one ones only other our ours own put puts rather said same say says see she should some such take takes than that their them then there these they thing things this those through too two under until us very want wants was way we were what when where which while who whom why will would yes yet you your yours pack catch new old big small good bad great last next set three four five six seven eight nine ten part bring brings leave leaves keep keeps still well back tell told use used uses try show set turn around between during because hard falls fell drop ready against another anything everything nothing something someone anyone everyone hello please really always often once maybe today tomorrow yesterday".split(" "),
);
// Where the order of the search words alone would not name first what most people would draw.
const first = Object.fromEntries(
  `photo:image photograph:image picture:image rain:cloud-rain raining:cloud-rain snow:cloud-snow snowing:cloud-snow plant:potted-plant beach:beach-umbrella sea:waves ocean:waves river:waves lake:waves city:buildings
  town:buildings night:moon evening:sunset window:house-window windows:house-window year:calendar quick:zap fast:zap learn:graduation-cap learning:graduation-cap freeze:snowflake story:book-open morning:sunrise day:sun summer:sun winter:snowflake spring:flower autumn:leaf write:pen writing:pen read:book-open reading:book-open eat:utensils eating:utensils food:utensils dinner:utensils lunch:utensils
  breakfast:fried-egg drink:drink sleep:bed sleeping:bed run:footprints running:footprints walk:footprints walking:footprints cold:snowflake hot:flame warm:flame fire:flame money:banknote work:briefcase office:briefcase job:briefcase
  time:clock love:heart idea:light-bulb ideas:light-bulb friend:users friends:users people:users person:user king:crown queen:crown listen:headphones listening:headphones watch:watch talk:chat talking:chat speak:chat message:message-circle
  word:doc-type water:droplet fly:plane flies:plane flying:plane flight:plane ride:bike cook:chef-hat cooking:chef-hat bread:bread song:music songs:music sing:stage-mic singing:stage-mic dance:party win:trophy fix:wrench call:phone search:search
  find:search shop:store buy:shopping-cart weekend:calendar date:calendar meeting:calendar grow:sprout grandma:walking-cane think:brain dream:moon-stars dreams:moon-stars travel:luggage trip:luggage holiday:luggage world:globe earth:planet kids:baby child:baby
  children:baby tired:sleepy happy:smile sad:frown build:hammer paint:paintbrush draw:pencil light:light-bulb wait:hourglass stop:stop start:play open:door-open shopping:shopping-bag lights:light-bulb sweet:candy wine:wine burn:flame glass:water-glass juice:drink`
    .trim().split(/\s+/).map((pair) => pair.split(":")),
);
const latin = /\p{Script=Latin}{2,}(?:['’]\p{Script=Latin}+)?/uy;
const pair = /[A-Za-z]{2,}(?:[ -][A-Za-z]{2,}){1,2}/y;
const close = /^[,.;:!?…)\]"”’'，。、；：！？）】》」]+/;
// (an icon with one of these on it is a second thought: the plain one comes first)
const marks = new Set("off x plus minus check alert lock unlock search settings sparkle clock star heart user up down return question dot badge".split(" "));

// The small words that go with what follows them.
const small = /(?<!\S)(?:(?:an?|the|my|your|our|and|or|to|of|el|la|los|las|un|una|y|le|les|une|et|de|der|die|das|den|dem|ein|eine|einen|und) |(?:de )?(?:l|d)['’])$/i;

/** What the set knows: `names(word)`, the best first, and `cut(text)`, the sentence as words that stay and words that turn.
 *  `learn(dict, lang)` gives it the words of another language. */
function reader({ icons }) {
  let own = new Map();
  let longest = 0;
  let phrases = [];
  // Whether its words stand apart as English ones do: then what is no word of it is none ("die" is no dice), unless the
  // whole sentence is none. Korean words begin where the one before ends, and Chinese and Japanese ones anywhere.
  let apart = false;
  let begins = false;
  let foreign = false;
  const all = new Set(icons.map(([name]) => name));
  const index = new Map();
  const note = (word, name, score) => {
    const at = index.get(word) ?? index.set(word, new Map()).get(word);
    at.set(name, Math.max(score, at.get(name) ?? 0));
  };
  for (const [name, , words] of icons) {
    const parts = name.split("-");
    const less = 9 * (parts.length - 1) + (parts.length > 1 && marks.has(parts.at(-1)) ? 20 : 0);
    note(name, name, 100);
    if (parts.length > 1) parts.forEach((part, i) => note(part, name, 66 - less + (i === parts.length - 1 ? 4 : 0)));
    words.split(" ").forEach((word, i) => note(word, name, 72 - less - 5 * i));
  }

  /** A word and what it may be a form of: "boots", "berries", "dropped", "making". */
  const forms = (word) => {
    const out = [word];
    const add = (s) => s.length > 2 && out.push(s);
    if (word.length < 4) return out;
    if (word.endsWith("ies")) add(word.slice(0, -3) + "y");
    if (/(s|x|z|ch|sh|o)es$/.test(word)) add(word.slice(0, -2));
    if (/[^s]s$/.test(word)) add(word.slice(0, -1));
    const stem = word.match(/^(.*[aeiouy].*)(ing|ed)$/)?.[1];
    if (stem) add(stem), add(stem + "e"), /(.)\1$/.test(stem) && add(stem.slice(0, -1));
    return out;
  };
  const ranked = (word) => [...(index.get(word) ?? [])].sort((a, b) => b[1] - a[1]);
  const memo = new Map();
  function names(text) {
    let found = memo.get(text);
    if (found) return found;
    found = [];
    const low = text.toLowerCase();
    const word = low.replace(/['’]s$/, "").replaceAll(" ", "-");
    let best = own.get(low) ?? (apart && low.length > 4 ? [/s$/, /n$/, /e$/, /es$/, /en$/].map((end) => own.get(low.replace(end, ""))).find(Boolean) : undefined);
    if (apart && !foreign && !best) best = "-";
    let hits = [];
    if (best && best !== "-") {
      hits = [...ranked(best), ...ranked(best.split("-").at(-1))];
    } else if (!best && !quiet.has(word)) {
      // Of the forms of a word the one that says most: "keys" is a key before it is a keyboard.
      const of = forms(word).filter((form) => index.has(form) && !quiet.has(form));
      const top = (form) => ranked(form)[0][1] - 4 * (form !== word);
      const form = of.sort((a, b) => top(b) - top(a))[0];
      best = first[word] ?? first[form];
      // (what only a far search word says is not what the word means)
      if (form && (best || top(form) >= 44)) hits = ranked(form);
    }
    if (hits.length) found = [...new Set([best, ...hits.filter(([, score]) => score > 30).map(([name]) => name)])].filter((name) => all.has(name)).slice(0, 12);
    memo.set(text, found);
    return found;
  }

  /** The words of `text`; the one that begins at `held` is still being typed, and stays letters. */
  function cut(text, held = -1) {
    const out = turned(text, held);
    if (!apart || out.some((one) => one.names)) return out;
    foreign = true;
    memo.clear();
    const again = turned(text, held);
    foreign = false;
    memo.clear();
    return again;
  }
  function turned(text, held) {
    const out = [];
    let i = 0;
    const word = (s) => {
      const last = out.at(-1);
      if (last && !last.names) last.text += s;
      else out.push({ text: s, at: i });
      i += s.length;
    };
    const turn = (s) => {
      const found = i === held ? [] : names(s);
      if (!found.length) return word(s);
      const after = text.slice(i + s.length).match(close)?.[0] ?? "";
      // (no line ends on "the": it goes with what it is said of)
      const last = out.at(-1);
      const before = (last && !last.names && last.text.match(small)?.[0]) || "";
      if (before && !(last.text = last.text.slice(0, -before.length))) out.pop();
      out.push({ text: s, at: i, names: found, before, after });
      i += s.length + after.length;
    };
    while (i < text.length) {
      const low = text.slice(i, i + 40).toLowerCase();
      const phrase = i !== held && phrases.find((p) => low.startsWith(p) && !/^\p{L}/u.test(low.slice(p.length)));
      if (phrase) {
        turn(text.slice(i, i + phrase.length));
        continue;
      }
      latin.lastIndex = pair.lastIndex = i;
      const one = latin.exec(text)?.[0];
      if (one) {
        // Names of two and three words before those of one: "ice cream" is no ice.
        const more = i === held || (apart && !foreign) ? undefined : pair.exec(text)?.[0].split(/(?=[ -])/);
        let whole;
        for (let n = more?.length ?? 0; n > 1 && !whole; n--) {
          const s = more.slice(0, n).join("");
          whole = forms(s.toLowerCase().replaceAll(" ", "-")).some((form) => all.has(form)) && s;
        }
        turn(whole || one);
        continue;
      }
      let known;
      if (!begins || !/[가-힣]/.test(text[i - 1] ?? "")) for (let n = Math.min(longest, text.length - i); n && !known; n--) if (own.has(text.slice(i, i + n))) known = text.slice(i, i + n);
      if (known) turn(known);
      else word(text[i]);
    }
    return out;
  }
  const learn = (dict, lang) => {
    own = meanings(dict);
    apart = /^(es|fr|de)/.test(lang) && own.size > 0;
    begins = lang === "ko";
    longest = Math.max(0, ...[...own.keys()].map((word) => word.length));
    phrases = apart ? [...own.keys()].filter((word) => /[ -]/.test(word)).sort((a, b) => b.length - a.length) : [];
    memo.clear();
  };
  return { cut, names, learn };
}

/* How it is set */
const mark = (name, svg = "") => `<b data-i="${name}" data-s="24">${svg}</b>`;
/** The clear room left and right of the ink of `svg`, as CSS: an icon is set by its ink, as a letter is, not by its square. */
function sides(svg) {
  const at = [];
  let [x, y] = [0, 0];
  for (const [, kind, rest] of svg.matchAll(/([MLHVA])([^A-Z"]*)/g)) {
    const n = rest.trim().split(/[ ,]+/).map(Number);
    const [x0, y0] = [x, y];
    if (kind !== "V") x = n.at(kind === "H" ? 0 : -2);
    if (kind !== "H") y = n.at(-1);
    at.push(x);
    if (kind !== "A") continue;
    // An arc may go out beyond its ends: it does if it passes the side of its circle.
    const [r, , , large, sweep] = n;
    const [dx, dy] = [(x - x0) / 2, (y - y0) / 2];
    const half = dx * dx + dy * dy;
    const off = Math.sqrt(Math.max(0, r * r - half) / (half || 1)) * (large === sweep ? -1 : 1);
    const [cx, cy] = [x0 + dx - off * dy, y0 + dy + off * dx];
    for (const side of [cx - r, cx + r]) {
      const left = (x - x0) * (cy - y0) - (y - y0) * (side - x0); // which side of the chord it lies on
      if (sweep ? left < 0 : left > 0) at.push(side);
    }
  }
  const em = (n) => `${(Math.max(0, n) * 1.1 / 24).toFixed(3)}em`;
  return `--l:${em(Math.min(...at) - 0.9)};--r:${em(23.1 - Math.max(...at))}`;
}
const piece = (one, name, svg, shown) =>
  one.names
    ? `<span class="turned">${esc(one.before)}<button type="button" tabindex="${shown ? 0 : -1}" style="${sides(svg)}">${mark(name, svg)}<small>${esc(one.text)}</small></button>${esc(one.after)}</span>`
    : `<span>${esc(one.text)}</span>`;
export const html = (see) => {
  const now = reader(see.set).cut(ready[0]);
  const at = now.find((one) => one.names);
  return `
  ${opens("Say it in icons", "Type a sentence and its words turn into icons. Press an icon to try a related one.")}
  <p class="sentence">${now.map((one) => piece(one, one.names?.[0], one.names && see.draw(one.names[0], 24), one === at)).join("")}</p>
  <div class="ask">
    <label class="ui-field large"><b data-i="pencil"></b><input type="text" maxlength="140" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" value="${ready[0]}" placeholder="Type a sentence" data-t-hold aria-label="Your sentence" data-t-label><button type="button" class="ui-clear" aria-label="Clear" data-t-label>${see.draw("close", 12, { ...plain, stroke: 2 })}</button></label>
    <button type="button" class="ui-btn large square" id="another" aria-label="Another sentence" data-t-label><b data-i="shuffle"></b></button>
  </div>`;
};

export function start(page, el) {
  const { see, calm } = page;
  const read = reader(see.set);
  const $ = (at) => el.querySelector(at);
  const [field, line] = [$("input"), $(".sentence")];
  const taken = new Map(); // the icon somebody chose for a word, for as long as the page is open
  let now = read.cut(ready[0]); // what stands in `line`, a child for each
  let at = now.find((one) => one.names);
  let sample = 0; // which ready sentence stands, -1 for one of the visitor's own
  let turn = 0;
  let wait;

  const nameOf = (one) => taken.get(one.text.toLowerCase()) ?? one.names[0];
  const draw = (name) => see.draw(name, 24);
  const buttonOf = (one) => line.children[now.indexOf(one)]?.querySelector("button");
  const keyOf = (one) => (one.names ? `${one.before}${one.text} ${nameOf(one)} ${one.after}` : `${one.text}\n`);

  const fit = (button, name) => {
    button.style = sides(draw(name));
    button.firstChild.outerHTML = mark(name, draw(name));
  };

  /** The word last chosen: the arrows go on from it. */
  function look(one) {
    at = one;
    if (one) page.stop(line, buttonOf(one));
  }

  /** Sets the sentence. What stands already is left as it is, so that it can go on moving; the icons that are new are given back. */
  function set(text, held) {
    const next = read.cut(text, held);
    const [old, want] = [now.map(keyOf), next.map(keyOf)];
    let head = 0;
    while (head < old.length && head < want.length && old[head] === want[head]) head++;
    let tail = 0;
    while (tail < old.length - head && tail < want.length - head && old.at(-1 - tail) === want.at(-1 - tail)) tail++;
    const kids = [...line.children];
    for (const kid of kids.slice(head, old.length - tail)) kid.remove();
    const fresh = next.slice(head, next.length - tail);
    const html = fresh.map((one) => piece(one, one.names && nameOf(one), one.names && draw(nameOf(one)))).join("");
    if (kids[old.length - tail]) kids[old.length - tail].insertAdjacentHTML("beforebegin", html);
    else line.insertAdjacentHTML("beforeend", html);
    now = next;
    line.classList.toggle("long", text.length > (/[\u3040-\u9fff가-힣]/.test(text) ? 36 : 72));
    line.dataset.hint = text.trim() ? "" : field.placeholder;
    const turned = fresh.filter((one) => one.names);
    look(turned.at(-1) ?? now.find((one) => one.names && one.text === at?.text) ?? now.find((one) => one.names));
    return turned;
  }

  /** The icons act one after the other, once, as a line is read out. */
  async function aloud(list = now.filter((one) => one.names)) {
    const mine = ++turn;
    if (calm.matches) return;
    await page.motion();
    for (const one of list) {
      const button = buttonOf(one);
      if (mine !== turn || document.hidden || !button) return;
      button.classList.add("read");
      page.play(button.firstChild, nameOf(one), 24);
      setTimeout(() => button.classList.remove("read"), 640);
      await new Promise((go) => setTimeout(go, 420));
    }
  }

  function take(i) {
    sample = i;
  }
  const say = (i) => {
    take(i);
    clearTimeout(wait);
    at = undefined;
    field.value = lines[i];
    set(field.value);
    look(now.find((one) => one.names));
  };

  field.addEventListener("input", (e) => {
    // (the letters that spell out a Chinese word are no words)
    if (e.isComposing && (/^(zh|ja|ko)/.test(page.lang()) || /[\u3040-\u9fff가-힣]/.test(field.value))) return;
    take(-1);
    turn++;
    clearTimeout(wait);
    const text = field.value;
    learn().then((more) => more && set(field.value));
    // A word at the caret may go on: it turns at the next space or a moment later, not "car" on the way to "carrot".
    const start = field.selectionStart === text.length ? text.search(/[\p{Script=Latin}'’]+$/u) : -1;
    const show = (held) => {
      const fresh = set(text, held);
      if (fresh.length) aloud(fresh);
    };
    show(start);
    if (start >= 0) wait = setTimeout(show, 450);
  });
  field.addEventListener("compositionend", () => field.dispatchEvent(new InputEvent("input")));
  field.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.isComposing) return;
    clearTimeout(wait);
    set(field.value);
    aloud();
    if (matchMedia("(pointer: coarse)").matches) field.blur();
  });
  $(".ui-clear").addEventListener("click", () => {
    field.value = "";
    field.dispatchEvent(new InputEvent("input"));
    field.focus();
  });
  let last = 0;
  $("#another").addEventListener("click", () => {
    say((last = (last + 1) % lines.length));
    aloud();
  });

  page.rove(line);
  line.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    const one = now[[...line.children].indexOf(e.target.closest(".sentence > span"))];
    if (button) {
      // The next icon that says this word
      const word = one.text.toLowerCase();
      const name = one.names[(one.names.indexOf(nameOf(one)) + 1) % one.names.length];
      taken.set(word, name);
      now.forEach((other, i) => other.names && other.text.toLowerCase() === word && fit(line.children[i].querySelector("button"), name));
      button.ariaLabel = `${one.text}: ${name}`;
      look(one);
      if (!calm.matches) page.play(button.firstChild, name, 24);
    } else if (getSelection().isCollapsed) {
      // A press on the words themselves goes on writing there.
      const end = one ? one.at + one.text.length + (one.after?.length ?? 0) : field.value.length;
      field.focus();
      field.setSelectionRange(end, end);
    }
  });
  /** Reads the language of the page; and Chinese wherever it is typed. */
  let lines = ready;
  let known = "en";
  async function learn() {
    const lang = page.lang();
    const to = /[\u4e00-\u9fff]/.test(field.value) && !/^(zh|ja)/.test(lang) ? "zh-CN" : lang;
    lines = (await page.bring(lang))?.ready ?? ready;
    if (known === to) return false;
    known = to;
    read.learn((await page.bring(to))?.dict, to);
    return known === to;
  }
  page.onLang(async () => {
    await learn();
    if (!field.value.trim()) return void (line.dataset.hint = field.placeholder);
    if (sample < 0) set(field.value);
    else say(sample);
    // (what the ready sentences are drawn with, drawn while there is time: a press has only to set them)
    for (const text of lines) page.later(() => read.cut(text).forEach((one) => one.names && draw(nameOf(one))));
  });
  // (somebody may have written there before the set was here)
  if (field.value !== ready[0]) sample = -1;
  learn().then(() => (sample < 0 ? set(field.value) : page.lang() !== "en" && say(0)));

  // Read out once by itself, as it is first seen whole.
  const seen = new IntersectionObserver(([{ isIntersecting }]) => {
    if (!isIntersecting) return;
    seen.disconnect();
    if (!turn) aloud();
  }, { threshold: 0.9 });
  seen.observe(line);
}
