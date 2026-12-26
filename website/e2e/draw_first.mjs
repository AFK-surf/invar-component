#!/usr/bin/env node
// Draws again the pictures of the wall the page shows until the app has drawn it (`website/web/assets/first`): the built
// site opened at each width of `first_wall_widths()` in both languages, at twice the scale, and its wall kept as WebP.
// To run whenever the wall changes; the site is then built once more, with them in it.
//   node website/e2e/draw_first.mjs <dist dir> [<out dir>]
import fs from 'node:fs';
import path from 'node:path';
import { openBrowser, sleep } from './cdp.mjs';

const web = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.resolve(process.argv[2] || 'target/website');
const out = path.resolve(process.argv[3] || path.join(web, 'web', 'assets', 'first'));
const bundler = fs.readFileSync(path.join(web, 'src', 'main.pion'), 'utf8');
const widths = bundler.match(/pub fn first_wall_widths\(\)[^{]*\{\s*\[([\d, ]+)\]/)[1].split(',').map(Number);
const { origin, send, evaluate, pass, waitAppSettled } = await openBrowser({
  dist, name: 'first', timeoutMs: 600000,
  chromeArgs: ['--use-gl=angle', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
    '--enable-webgl', '--ignore-gpu-blocklist', '--hide-scrollbars'],
});
await send('Page.enable');
await send('Runtime.enable');
// (where the page keeps the picture's place, as it lets go of it)
await send('Page.addScriptToEvaluateOnNewDocument', { source: `const go = Element.prototype.remove;
Element.prototype.remove = function () { if (this.id === 'first') window.__firstWall = document.getElementById('wall').getBoundingClientRect().toJSON(); go.call(this); };` });
fs.mkdirSync(out, { recursive: true });
let bytes = 0;
for (const width of widths) {
  for (const lang of ['', '-zh']) {
    const wide = width >= 1000;
    await send('Emulation.setDeviceMetricsOverride', { width, height: wide ? 1000 : 1500, deviceScaleFactor: 2, mobile: !wide });
    // (a finger's controls stand taller)
    await send('Emulation.setTouchEmulationEnabled', { enabled: !wide });
    await waitAppSettled(`${origin}/index.html${lang && '?lang=zh'}`, 60000);
    await sleep(400);
    const at = await evaluate('window.__firstWall');
    const clip = { x: at.x, y: at.y, width: at.width, height: at.height, scale: 1 };
    const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 72, clip });
    const file = path.join(out, `wall-${width}${lang}.webp`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    bytes += fs.statSync(file).size;
  }
}
pass(`${widths.length * 2} pictures of the wall, ${Math.round(bytes / 1024)} KB, in ${out}`);
