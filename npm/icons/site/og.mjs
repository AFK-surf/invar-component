// Draws og.png, the picture a link to the page is shown with: `node og.mjs`, with Playwright at hand. Invar's dot, the name and
// the licence, no more: it is mostly seen as small as a stamp.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");

const here = new URL("./", import.meta.url);
const face = readFileSync(new URL("InterVariable.woff2", here)).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${face}); }
  * { margin: 0; box-sizing: border-box; }
  body { position: relative; width: 1200px; height: 630px; background: #fff; color: #0d0d0d; font-family: Inter; font-optical-sizing: auto; -webkit-font-smoothing: antialiased; }
  body { display: grid; place-content: center; justify-items: center; }
  h1 { display: flex; align-items: center; gap: 28px; font-size: 112px; line-height: 120px; font-weight: 600; letter-spacing: -.045em; }
  /* (as tall as a capital, and level with it) */
  i { width: .727em; height: .727em; border-radius: 50%; background: #0d0d0d; }
  p { margin-top: 16px; font-size: 36px; line-height: 44px; letter-spacing: -.015em; color: #686868; }
</style><h1><i></i>Invar icons</h1><p>MIT licensed</p>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL("og.png", here).pathname });
await browser.close();
