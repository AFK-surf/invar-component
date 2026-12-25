// What is asked before the set is used.
import { opens, said } from "../views.js";

const asked = [
  ["Can I use them in commercial work?", "Yes. The set is under the MIT licence, for personal and commercial work, changed or as it is. Keep the licence text with copies of the package."],
  ["Do the icons in the npm package move?", "No, the package draws still icons. For one that moves, export it as an SVG from the Playground, or use Invar UI."],
  ["What does it work with?", "React 18 and later, Vue 3.3 and later, web components for Svelte, Solid, Angular and Astro, and plain SVG."],
  ["How much does it add to my app?", "About 19 KB gzipped for the code that draws, and then only the icons you import."],
  ["What if an icon is missing?", "Open an issue on GitHub and say what it should mean.", `<a class="ui-btn" href="https://github.com/AFK-surf/invar-ui/issues" target="_blank" rel="noopener">${said("Open an issue")}<b data-i="arrow-up-right"></b></a>`],
];

export const html = () => `
  ${opens("Questions", "What people ask before they use the set.")}
  <div class="all">${asked.map(([q, a, act = ""]) => `<details><summary>${said(q)}<b data-i="plus"></b></summary><div>${said(a, "p")}${act}</div></details>`).join("")}</div>`;

export function start() {}
