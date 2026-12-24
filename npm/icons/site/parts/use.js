// How to have it: one line to run.
import { install, said } from "../views.js";

const out = (href, both) => said(both, "a", ` href="${href}" target="_blank" rel="noopener"`);

export const html = () => `
  ${said(["Install", "安装"], "h2")}
  <button type="button" class="get" aria-label="Copy ${install}" data-zh-label="复制 ${install}"><code>${install}</code><b data-i="copy" data-s="20"></b></button>
  <p class="note">${said(["React, Vue, HTML. Free, MIT licensed. For icons that move, export them from the ", "React、Vue、HTML 都能用，MIT 许可，免费。会动的图标请从 "])}${out("https://afk-surf.github.io/invar-ui/#/icons", ["Playground", "Playground"])}${said([".", " 导出。"])}</p>`;

export function start(page, el) {
  el.querySelector(".get").addEventListener("click", (e) => page.copy(install, e.currentTarget));
}
