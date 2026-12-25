// Draws og.png, the picture a link to the page is shown with: `node build.mjs && node og.mjs`, with Playwright at hand. Run it
// again when the camera changes. An icon, the name and the licence, no more: it is mostly seen as small as a stamp.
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
  body { display: grid; place-content: center; justify-items: center; gap: 8px; padding-bottom: 8px; }
  svg { width: 330px; height: auto; overflow: visible; }
  .line { display: none; }
  h1 { font-size: 72px; line-height: 80px; font-weight: 600; letter-spacing: -.04em; }
  p { margin-top: 4px; font-size: 32px; line-height: 40px; letter-spacing: -.015em; color: #686868; }
</style>${pen}<h1>Invar Icons</h1><p>MIT licensed</p>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL("og.png", here).pathname });
await browser.close();
