// The icons at work: an issue tracker on a desktop, the tabs of a phone, a menu and a toolbar. Windows are outlines that run
// out of their card, what is beside the point is a grey bar, and only what is to be looked at is white. What is chosen turns solid.
import { opens, plain, said, solid } from "../views.js";

const icon = (name, on = false, size = 16) => `<b data-i="${name}" data-s="${size}"${on ? " data-f" : ""}></b>`;
const places = [
  [["inbox", "Inbox", 3], ["issue", "My issues"]],
  ["Workspace", ["project", "Projects"], ["layers", "Views"], ["users", "Team"]],
  ["Icons", ["triage", "Triage", 2], ["circle-dot", "Issues"], ["cycle", "Cycles"]],
];
const taken = "Issues";
const stages = [["status-busy", "In progress"], ["circle", "To do"], ["status-done", "Done"]];
/** What a press on an issue's state makes of it. */
const next = [2, 0, 1];
const issues = [
  [["urgent", 142, "Redraw the bell for small sizes", "Drawing", "MK"], ["high", 138, "Fit the strokes at 20 px", "Drawing", "AL"]],
  [["high", 151, "Let the teapot pour", "Motion", "JO"], ["medium", 147, "Check the cut corners", "Drawing", "MK"], ["low", 145, "Slow the lighthouse down", "Motion", "AL"]],
  [["medium", 129, "Lean the camera forward", "Drawing", "JO"]],
];
// (each of these has a motion of its own, which a press plays)
const tabs = [["compass", "Explore"], ["search", "Search"], ["bell", "Alerts"], ["message-circle", "Messages"], ["user", "Profile"]];
const acts = [["link", "Copy link", "⌘ L"], ["pencil", "Rename", "R"], ["share", "Share", "⌘ S"], ["download", "Download", "⌘ D"], ["trash", "Delete", "⌫"]];
const tools = [[["doc-bold", "Bold", true], ["doc-italic", "Italic"], ["doc-underline", "Underline"]], [["list", "List"], ["link", "Link"], ["image", "Image"], ["code", "Code"]]];

/** One of several, taken or not. */
const one = ([name, label, count], on, size) =>
  `<button type="button" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}" data-v="${label}">${icon(name, on, size)}${said(label)}${count ? `<small>${count}</small>` : ""}</button>`;
/** On or off. */
const flip = ([name, label, on = false], size) => `<button type="button" aria-pressed="${on}" aria-label="${label}" data-t-label>${icon(name, on, size)}</button>`;
const issue = ([priority, id, title, tag, who], stage) =>
  `<li>${icon(`priority-${priority}`, false, 20)}<small>IC-${id}</small><button type="button" aria-label="Change the state" data-t-label>${icon(stages[stage][0], false, 20)}</button>${said(title)}${said(tag, "em")}<i>${who}</i></li>`;

export const html = () => `
  ${opens("In an interface", "The same icons in a sidebar, a phone, a menu and a toolbar. Press them.")}
  <div class="scenes">
    <div class="scene desk"><div class="window">
      <div class="aside">
        <p aria-hidden="true"><i></i><s></s></p>
        <div role="radiogroup" aria-label="Sidebar" data-t-label>${places.map((some) => some.map((p) => (typeof p === "string" ? said(p, "h4") : one(p, p[1] === taken, 20))).join("")).join("<hr>")}</div>
      </div>
      <div class="main">
        <div class="head">${said(taken, "h3")}<s aria-hidden="true"></s><i></i></div>
        ${stages.map(([name, label], i) => `<div class="stage-of">${icon(name, false, 20)}${said(label)}<small>${issues[i].length}</small></div><ul data-stage="${i}">${issues[i].map((it) => issue(it, i)).join("")}</ul>`).join("")}
      </div>
    </div></div>
    <div class="scene hand"><div class="phone">
      <div class="page" aria-hidden="true"><p><s></s><i></i></p><s></s><s></s><s></s></div>
      <div class="tabs" role="radiogroup" aria-label="Tab bar" data-t-label>${tabs.map((t, i) => one(t, i === 0, 32)).join("")}</div>
    </div></div>
    <div class="scene list"><div class="menu" role="group" aria-label="Menu" data-t-label>${acts.map(([name, label, keys]) => `<button type="button">${icon(name)}${said(label)}<kbd>${keys}</kbd></button>`).join("")}</div></div>
    <div class="scene bar"><div class="tools" role="toolbar" aria-label="Toolbar" data-t-label>${tools.map((some) => `<div>${some.map((t) => flip(t, 20)).join("")}</div>`).join("")}</div></div>
  </div>`;

export function start(page, el) {
  /** What is chosen is solid, and what is not is lines; it moves as it is pressed, and once more if it is pressed again. */
  const wear = (button, on, again = false) => {
    const b = button.querySelector("[data-i]");
    if (b.hasAttribute("data-f") === on && !again) return;
    b.toggleAttribute("data-f", on);
    const look = on ? solid : plain;
    b.innerHTML = page.see.draw(b.dataset.i, +b.dataset.s, look);
    // (one let go of is only drawn: the motion is that of the one pressed)
    if (!on || page.calm.matches) return;
    b.until = 0;
    page.play(b, b.dataset.i, +b.dataset.s, look, true);
  };
  const title = el.querySelector(".head h3");
  for (const group of el.querySelectorAll("[role=radiogroup]")) {
    const buttons = [...group.querySelectorAll("button")];
    page.choice(group, (v) => {
      for (const button of buttons) wear(button, button.dataset.v === v);
      if (!group.closest(".aside")) return;
      title.en = { textContent: v };
      title.textContent = page.t(v);
    });
    let was;
    group.addEventListener("pointerdown", () => (was = group.querySelector("[aria-checked=true]")));
    group.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (button && button === was) wear(button, true, true);
    });
  }
  for (const button of el.querySelectorAll("[aria-pressed]")) button.addEventListener("click", () => {
    const on = button.ariaPressed !== "true";
    button.ariaPressed = on;
    wear(button, on);
  });
  // An issue goes to its next state, and to the issues that are in it.
  const lists = [...el.querySelectorAll("[data-stage]")];
  for (const button of el.querySelectorAll("li button")) button.addEventListener("click", () => {
    const row = button.closest("li");
    const to = next[row.parentElement.dataset.stage];
    lists[to].prepend(row);
    for (const list of lists) list.previousElementSibling.querySelector("small").textContent = list.children.length;
    button.focus({ preventScroll: true });
    const b = button.firstChild;
    b.dataset.i = stages[to][0];
    b.innerHTML = page.see.draw(b.dataset.i, 20);
    b.until = 0;
    if (!page.calm.matches) page.play(b, b.dataset.i, 20);
  });
}
