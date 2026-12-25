// How to have it: still, moving, or in Invar.
import { install, opens, said } from "../views.js";

const link = (href, both) => `<a class="ui-btn large" href="${href}" target="_blank" rel="noopener">${said(both)}<b data-i="arrow-up-right"></b></a>`;
const way = (title, words, act) => `<li>${said(title, "h3")}${said(words, "p")}${act}</li>`;

export const html = () => `
  ${opens(["Three ways to use it", "三种用法"], ["All free, under the MIT licence.", "全部免费，MIT 许可。"])}
  <ul>
    ${way(["Still, from npm", "静态图标，用 npm"], ["React, Vue, web components or plain SVG. What you do not import is not shipped.", "支持 React、Vue、Web Components 和纯 SVG，没导入的不会打包。"], `<button type="button" class="ui-btn large get" aria-label="Copy ${install}" data-zh-label="复制 ${install}"><code>${install}</code><b data-i="copy"></b></button>`)}
    ${way(["Moving, as SVG", "动态图标，导出 SVG"], ["Choose an icon in the Playground and export it with its motion inside.", "在 Playground 里选好图标，导出自带动效的 SVG。"], link("https://afk-surf.github.io/invar-ui/#/icons", ["Open the Playground", "打开 Playground"]))}
    ${way(["In Invar", "在 Invar 里"], ["The components of Invar UI draw the same set, still and moving.", "Invar UI 的组件用的就是这套图标，静态、动态都有。"], link("https://github.com/AFK-surf/invar-ui", ["See Invar UI", "查看 Invar UI"]))}
  </ul>`;

export function start(page, el) {
  el.querySelector(".get").addEventListener("click", (e) => page.copy(install, e.currentTarget));
}
