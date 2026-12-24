// How to have it: one line to run. At the end the icon leaves its look behind, and only the line is left.
import { install, plain, said } from "../views.js";

const SIZE = 480;
const first = "camera";
const whole = (look) => ({ ...look, lean: +(look.stance === "leaning") });
const ink = (see, name, look) => {
  const drawn = see.between(name, SIZE, whole(look));
  return `<g stroke-width="${drawn.strokeWidth.toFixed(2)}">${see.inked(drawn)}</g>`;
};
const out = (href, both) => said(both, "a", ` href="${href}" target="_blank" rel="noopener"`);

export const html = (see) => {
  const line = see.line(first, SIZE, whole(plain));
  return `
  ${said(["Yours to use", "拿去用"], "h2")}
  <button type="button" class="get" aria-label="Copy ${install}" data-zh-label="复制 ${install}"><code>${install}</code><b data-i="copy" data-s="24"></b></button>
  <p class="note">${said(["React, Vue, HTML. Free, MIT licensed. For icons that move, export them from the ", "React、Vue、HTML 都能用，MIT 许可，免费。会动的图标请从 "])}${out("https://afk-surf.github.io/invar-ui/#/icons", ["Playground", "Playground"])}${said([".", " 导出。"])}</p>
  <div class="end" aria-hidden="true"><svg viewBox="0 58 ${SIZE} 190" preserveAspectRatio="xMidYMin slice" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><clipPath id="heat"><circle cx="402" cy="124" r="78"/></clipPath><path class="line" d="${line}"/><g clip-path="url(#heat)"><g class="ink">${ink(see, first, plain)}</g><path class="line white" d="${line}"/></g></svg></div>`;
};

export function start(page, el) {
  const { see, calm } = page;
  el.querySelector(".get").addEventListener("click", (e) => page.copy(install, e.currentTarget));

  /* The bare line. Where the pointer warms it, it wears its look. */
  const end = el.querySelector(".end svg");
  const spot = end.querySelector("circle");
  let [x, y] = [402, 124];
  let home = [x, y];
  let aim = home;
  let running = false;
  const warm = () => {
    const k = calm.matches ? 1 : 0.16;
    (x += (aim[0] - x) * k), (y += (aim[1] - y) * k);
    spot.setAttribute("cx", x.toFixed(1));
    spot.setAttribute("cy", y.toFixed(1));
    running = Math.hypot(aim[0] - x, aim[1] - y) > 0.3;
    if (running) requestAnimationFrame(warm);
  };
  const go = (to) => {
    aim = to;
    if (!running) (running = true), requestAnimationFrame(warm);
  };
  /** It rests on the line, about where the shoulder of most icons is; nearer and smaller where less of the drawing is seen. */
  const settle = () => {
    const part = Math.min(1, (end.clientWidth / end.clientHeight) * (190 / SIZE));
    spot.setAttribute("r", (22 + 56 * part).toFixed(0));
    const path = end.querySelector(".line");
    const long = path.getTotalLength();
    const [hx, hy] = [240 + 170 * part, +end.getAttribute("viewBox").split(" ")[1] + 60];
    let least = Infinity;
    for (let i = 0; i < 120; i++) {
      const p = path.getPointAtLength((long * i) / 120);
      const far = Math.hypot(p.x - hx, p.y - hy);
      if (far < least) (least = far), (home = [p.x, p.y]);
    }
    go(home);
  };
  const follow = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(end.getScreenCTM().inverse());
    go([p.x, p.y]);
  };
  end.addEventListener("pointermove", follow);
  end.addEventListener("pointerdown", follow);
  end.addEventListener("pointerleave", (e) => e.pointerType !== "touch" && go(home));
  page.wear(end, () => {
    const { name, look } = page.of;
    end.querySelector(".ink").innerHTML = ink(see, name, look);
    for (const p of end.querySelectorAll(".line")) p.setAttribute("d", see.line(name, SIZE, whole(look)));
    end.setAttribute("viewBox", `0 ${(end.querySelector(".line").getBBox().y - 17).toFixed(0)} ${SIZE} 190`);
    settle();
  });
  new ResizeObserver(settle).observe(end);
}
