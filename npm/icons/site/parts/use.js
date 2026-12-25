// How to have it: still, moving, or in Invar.
import { install, opens, said } from "../views.js";

const link = (href, both) => `<a class="ui-btn large" href="${href}" target="_blank" rel="noopener">${said(both)}<b data-i="arrow-up-right"></b></a>`;
const way = (title, words, act) => `<li>${said(title, "h3")}${said(words, "p")}${act}</li>`;

export const html = () => `
  ${opens("Three ways to use it", "All free, under the MIT licence.")}
  <ul>
    ${way("Still, from npm", "React, Vue, web components or plain SVG. What you do not import is not shipped.", `<button type="button" class="ui-btn large get" aria-label="Copy {install}" data-t-label><code>${install}</code><b data-i="copy"></b></button>`)}
    ${way("Moving, as SVG", "Choose an icon in the Playground and export it with its motion inside.", link("https://afk-surf.github.io/invar-ui/#/icons", "Open the Playground"))}
    ${way("In Invar", "The components of Invar UI draw the same set, still and moving.", link("https://github.com/AFK-surf/invar-ui", "See Invar UI"))}
  </ul>`;

export function start(page, el) {
  el.querySelector(".get").addEventListener("click", (e) => page.copy(install, e.currentTarget));
}
