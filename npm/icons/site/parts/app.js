// The set at work: a mail window and a phone, whose icons all wear one manner. The names in them are made up.
import { mannerOf, manners, opens, presets, said } from "../views.js";
import { segmented, segmentedHtml } from "../ui.js";

const icon = (name, size = 16) => `<b data-i="${name}" data-s="${size}"></b>`;
const boxes = [["inbox", ["Inbox", "收件箱"], 4], ["star", ["Starred", "已加星标"]], ["send", ["Sent", "已发送"]], ["archive", ["Archive", "归档"]], ["trash", ["Trash", "废纸篓"]]];
const folders = [["folder", ["Contracts", "合同"]], ["folder", ["Travel", "差旅"]]];
const mail = [
  ["Maya Lin", ["Drawings for the second floor", "二楼的图纸"], "10:42", "paperclip"],
  ["Noor Haddad", ["Moved to Thursday at four", "改到周四下午四点"], "10:05", "calendar"],
  ["Theo Marsh", ["Photos from the site visit", "现场照片"], "09:31", "image"],
  ["Ines Duarte", ["Signed, thank you", "已签，谢谢"], "08:57", "check-circle"],
  ["Sam Okafor", ["The keys are at the desk", "钥匙在前台"], "08:20", "home"],
];
const day = [["calendar", ["Site visit", "现场勘查"], "9:00"], ["phone", ["Call with Noor", "与 Noor 通话"], "11:30"], ["file", ["Sign the contract", "签合同"], "14:00"], ["users", ["Weekly review", "周会"], "16:00"]];
const row = ([name, both, n], at) => `<li${at ? ' class="at"' : ""} data-moves>${icon(name)}${said(both)}${n ? `<i>${n}</i>` : ""}</li>`;

export const html = () => `
  ${opens(["Six styles", "六种风格"], ["Set the style once and every icon follows.", "风格设置一次，所有图标随之改变。"])}
  <div class="pick">${segmentedHtml(manners.map(([id, ...both]) => [id, both]), "plain", { label: ["Style", "风格"] })}</div>
  <div class="desk" role="img" aria-label="A mail window and a phone, drawn with the set" data-zh-label="用这套图标画的邮件窗口和手机界面">
    <div class="window">
      <ul>${boxes.map((one, i) => row(one, !i)).join("")}<li class="gap"></li>${folders.map((one) => row(one)).join("")}<li class="end" data-moves>${icon("settings")}${said(["Settings", "设置"])}</li></ul>
      <div class="list">
        <div class="tools">${["reply", "archive", "tag", "trash"].map((name) => icon(name, 20)).join("")}<span></span>${icon("search", 20)}</div>
        ${mail.map(([who, both, at, name]) => `<p data-moves><strong>${who}</strong>${said(both)}${icon(name)}<i>${at}</i></p>`).join("")}
      </div>
    </div>
    <div class="phone">
      <p class="bar">${said(["Today", "今天"], "strong")}${icon("plus", 24)}</p>
      <ul>${day.map(([name, both, at]) => `<li data-moves>${icon(name, 20)}${said(both)}<i>${at}</i></li>`).join("")}</ul>
      <div class="tabs">${["home", "search", "bell", "user"].map((name) => icon(name, 24)).join("")}</div>
    </div>
  </div>`;

export function start(page, el) {
  const control = el.querySelector(".ui-seg");
  const manner = segmented(control, (v) => page.set({ look: presets.get(v) }));
  page.wear(el, () => {
    // (a look of one's own is none of the six)
    const id = mannerOf(page.of.look);
    control.classList.toggle("none", !id);
    manner.value = id ?? "";
    if (!id) control.querySelector("button").tabIndex = 0;
  });
}
