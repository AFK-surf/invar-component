// Builds the page of the set: `npm run site` writes site/dist/index.html, one file that asks for nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { build } from "esbuild";
import { views } from "./views.js";

const here = new URL("./", import.meta.url);
const packages = new URL("../../../packages/", here);
const read = (name, from = here) => readFileSync(new URL(name, from));
const base64 = (bytes) => Buffer.from(bytes).toString("base64");

const catalog = await import(new URL("../dist/generated/catalog.js", here));
const icons = await Promise.all(
  catalog.iconNames.map(async (name) => (await import(new URL(`../dist/generated/data/${name}.js`, here))).icon),
);
const set = { groups: catalog.iconGroups, icons: catalog.iconNames.map((name, i) => [name, catalog.iconGroupOf[i], catalog.iconWords[i]]) };
// (by columns, which pack smaller than icon after icon)
const packed = {
  groups: set.groups,
  names: catalog.iconNames,
  group: catalog.iconGroupOf,
  words: catalog.iconWords,
  solid: icons.map((icon) => +icon.solid),
  filled: icons.map((icon) => icon.filled ?? 0),
  rails: icons.map((icon) => icon.rail),
};
const acts = read("motion.json.gz");
const { total, moves } = JSON.parse(gunzipSync(acts));
if (total !== icons.length) throw new Error(`motion.json.gz knows ${total} icons and the set has ${icons.length}: run site/motion.py`);
const picks = JSON.parse(read("picks.json"));
for (const name of [...picks.band.map(([n]) => n), ...picks.matrix, ...picks.motion])
  if (!catalog.iconNames.includes(name)) throw new Error(`picks.json: no icon is called ${name}`);
const facts = { total, moves, still: total - moves };

const face = (family, file, weight, from = packages) =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(data:font/${file.endsWith("ttf") ? "ttf" : "woff2"};base64,${base64(read(file, from))})}`;
const faces = "playground/assets/faces/";
const style = [
  face("Inter Variable", "InterVariable.woff2", "100 900", here),
  face("Geist Mono", faces + "geistmono.woff2", "100 900"),
  read("style.css").toString(),
].join("\n");

// (each face goes out with its licence, as the OFL asks)
const licences = ["desktop_tokens/fonts/OFL-Inter.txt", `${faces}OFL-geistmono.txt`]
  .map((file) => read(file, packages).toString())
  .map((text, i) => (i ? text.split("\n", 1)[0] : text))
  .reverse()
  .join("\n");

const script = await build({
  entryPoints: [new URL("app.js", here).pathname],
  bundle: true,
  format: "esm",
  target: "es2022",
  charset: "utf8",
  minify: true,
  write: false,
});

const parts = {
  style,
  lang: read("lang.js").toString(),
  set: base64(gzipSync(JSON.stringify(packed), { level: 9 })),
  acts: base64(acts),
  script: script.outputFiles[0].text.replaceAll("</script", "<\\/script"),
};
let page = read("index.html")
  .toString()
  .replace(/\{(total|moves|still)\}/g, (_, fact) => facts[fact].toLocaleString("en-US"))
  .replace("<!--licences-->", () => `<script type="text/plain" id="licences">\nInvar Icons: ${read("../LICENSE")}\nThe typefaces of this page:\n${licences}</script>`);
for (const [name, text] of Object.entries(parts)) page = page.replace(`/*${name}*/`, () => text);
const byName = new Map(icons.map((icon, i) => [icon.name, { ...icon, group: catalog.iconGroupOf[i], words: catalog.iconWords[i] }]));
const see = views((name) => byName.get(name), picks, set);
for (const [id, html] of Object.entries(see.start())) {
  if (!page.includes(`<!--${id}-->`)) throw new Error(`index.html has no place for ${id}`);
  page = page.replace(`<!--${id}-->`, () => html);
}
page = page.replace(/<([bi])([^>]*) data-i="([^"]+)"(?: data-s="(\d+)")?([^>]*)><\/\1>/g, (_, tag, before, name, size, after) => `<${tag}${before}${after}>${see.draw(name, +(size ?? (before.includes("chip") ? 20 : 16)))}</${tag}>`);
mkdirSync(new URL("dist/", here), { recursive: true });
writeFileSync(new URL("dist/index.html", here), page);
console.log(`site/dist/index.html: ${icons.length} icons, ${(page.length / 1024).toFixed(0)} KB`);
