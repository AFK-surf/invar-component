// Draws og.png, the picture a link to the page is shown with: `node build.mjs && node og.mjs`, with Playwright at hand. Run it
// again when the words or the camera change. It says no count of icons, which would soon be another.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");

const here = new URL("./", import.meta.url);
const pen = readFileSync(new URL("dist/index.html", here), "utf8").match(/<svg id="pen"[\s\S]*?<\/svg>/)[0].replace('class="new"', "");
const face = readFileSync(new URL("InterVariable.woff2", here)).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${face}); }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; width: 1200px; height: 630px; background: #fff; color: #0d0d0d; font-family: Inter; font-optical-sizing: auto; -webkit-font-smoothing: antialiased; }
  p { position: absolute; left: 80px; }
  .name { top: 72px; font-size: 32px; line-height: 40px; font-weight: 600; letter-spacing: -.02em; }
  h1 { position: absolute; left: 80px; bottom: 124px; font-size: 92px; line-height: 100px; font-weight: 600; letter-spacing: -.045em; }
  .lead { bottom: 72px; font-size: 28px; line-height: 36px; letter-spacing: -.012em; color: #686868; }
  svg { position: absolute; right: 72px; top: 50%; width: 460px; translate: 0 -50%; overflow: visible; }
  .line { stroke: #fff; stroke-width: 2.5; }
</style><p class="name">Invar Icons</p><h1>One set,<br>144 looks</h1><p class="lead">Still and animated, MIT licensed</p>${pen}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL("og.png", here).pathname });
await browser.close();
