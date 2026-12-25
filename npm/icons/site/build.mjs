// Builds the page of the set: `npm run site` writes site/dist. index.html is the first screen, whole in itself, and the words
// of the rest; it asks for rest.css and the faces, app.js, the drawings (set.js), and the engine (acts.js) once something is to move.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { build, transform } from "esbuild";
import { motionOf, railsOf } from "./motion.js";
import { parts as sections } from "./parts/index.js";
import { reel } from "./parts/film.js";
import { segmentedHtml, selectHtml } from "./ui.js";
import { axes, manners, plain, valuesOf, views, words } from "./views.js";

const here = new URL("./", import.meta.url);
const packages = new URL("../../../packages/", here);
const read = (name, from = here) => readFileSync(new URL(name, from));
const base64 = (bytes) => Buffer.from(bytes).toString("base64");

const catalog = await import(new URL("../dist/generated/catalog.js", here));
const icons = await Promise.all(
  catalog.iconNames.map(async (name) => (await import(new URL(`../dist/generated/data/${name}.js`, here))).icon),
);
const set = { groups: catalog.iconGroups, icons: catalog.iconNames.map((name, i) => [name, catalog.iconGroupOf[i], catalog.iconWords[i]]) };
// The drawings go once, as the engine has them: the still ones are cut out of them, and the motion is told them whole.
const source = read("invar_icons/src/data.pion", packages).toString();
// (numbered otherwise since the engine was built, an icon would turn into another as it moves)
if (createHash("sha256").update(source.split("fn invar_index()")[0]).digest("hex") !== read("motion.numbers").toString().trim())
  throw new Error("the icons are numbered anew: build the engine again with npm/icons/site/motion.py (see README.md)");
const written = (name) =>
  source.match(new RegExp(`fn ${name}\\(\\) -> String \\{ "((?:[^"\\\\]|\\\\.)*)" \\}`))[1].replace(/\\u\{([0-9a-f]+)\}|\\(.)/g, (_, code, c) => (code ? String.fromCharCode(parseInt(code, 16)) : c));
const [index, blob] = [written("invar_index"), written("invar_blob")];
const rail = railsOf(index, blob);
const idOf = new Map();
for (let id = 0; id < index.length / 4; id++) if (!idOf.has(rail(id))) idOf.set(rail(id), id);
const recordOf = (drawing) => {
  const id = idOf.get(drawing.rail);
  if (id === undefined) throw new Error("data.pion and dist/generated differ: run npm run build");
  return id;
};
// (by columns, which pack smaller than icon after icon)
const packed = {
  groups: set.groups,
  names: catalog.iconNames,
  group: catalog.iconGroupOf,
  words: catalog.iconWords,
  solid: icons.map((icon) => +icon.solid),
  at: icons.map(recordOf),
  filled: icons.map((icon) => (icon.filled ? [recordOf(icon.filled), +icon.filled.solid] : 0)),
  index,
  blob,
};
const acts = read("motion.wasm.gz");
const motion = await motionOf(gunzipSync(acts), index, blob);
const total = icons.length;
const acting = catalog.iconNames.filter((name) => motion(name, 16, plain));
// (those quick to work out, for the parts that play many at once: what turns in many small steps is not)
const quick = acting.filter((name) => !/^(status-|loader|radar|progress)/.test(name) && motion(name, 48, plain).length < 6000);
const facts = {
  total, moves: acting.length, moving: quick,
  covers: catalog.iconCovers, sizes: set.groups.map((_, g) => catalog.iconGroupOf.filter((own) => own === g).length),
};

const face = (family, src, weight) => `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(${src})}`;
const small = async (css) => (await transform(css, { loader: "css", minify: true, charset: "utf8" })).code.trim();
const css = (id) => read(`parts/${id}.css`).toString();
const faces = "playground/assets/faces/";
const style = await small([
  face("Inter First", `data:font/woff2;base64,${base64(read("InterFirst.woff2"))}`, "600"),
  read("style.css"), read("ui.css"), css("hero"),
].join("\n"));
const rest = await small([
  face("Inter Variable", "inter.woff2", "100 900"),
  face("Geist Mono", "mono.woff2", "100 900"),
  ...Object.keys(sections).filter((id) => id !== "hero").map(css),
].join("\n"));

// (each face goes out with its licence, as the OFL asks)
const licences = ["desktop_tokens/fonts/OFL-Inter.txt", `${faces}OFL-geistmono.txt`]
  .map((file) => read(file, packages).toString())
  .map((text, i) => (i ? text.split("\n", 1)[0] : text))
  .reverse()
  .join("\n");

const parts = {
  style,
  lang: (await transform(read("lang.js").toString(), { minify: true, charset: "utf8" })).code,
};
let page = read("index.html")
  .toString()
  .replace(/\{(total|moves)\}/g, (_, fact) => facts[fact].toLocaleString("en-US"))
  .replace("<!--licences-->", () => `<script type="text/plain" id="licences">\nInvar Icons: ${read("../LICENSE")}\nThe typefaces of this page:\n${licences}</script>`);
for (const [name, text] of Object.entries(parts)) page = page.replace(`/*${name}*/`, () => text);
const byName = new Map(icons.map((icon, i) => [icon.name, { ...icon, group: catalog.iconGroupOf[i], words: catalog.iconWords[i] }]));
const see = views((name) => byName.get(name), set);
const select = (id, label, options, value) => `<div class="${id}">${selectHtml({ id: `d-${id}`, label, options, value })}</div>`;
const start = {
  ...Object.fromEntries(Object.entries(sections).map(([id, part]) => [id, part.html(see, facts)])),
  lang: segmentedHtml([["en", ["EN", "EN"]], ["zh", ["中文", "中文"]]], "en", { id: "lang", label: ["Language", "语言"] }),
  dock:
    select("manner", ["Style", "风格"], [...manners.map(([id, ...both]) => [id, both]), ["", ["Custom", "混搭"]]], "plain"),
  four: `<div class="d-four" id="d-four">${["corner", "stroke", "fill", "stance"].map((id) => select(id, axes[id], valuesOf(id).map((v) => [v, words[id][v]]), plain[id])).join("")}</div>`,
};
for (const [id, html] of Object.entries(start)) {
  if (!page.includes(`<!--${id}-->`)) throw new Error(`index.html has no place for ${id}`);
  page = page.replace(`<!--${id}-->`, () => html);
}
page = page.replace(/<b([^>]*) data-i="([^"]+)"(?: data-s="(\d+)")?([^>]*)><\/b>/g, (tag, before, name, size, after) => tag.replace("></b>", `>${see.draw(name, +(size ?? 16))}</b>`));
// (what the page is made of before the set is there: every icon in its words and controls, and the acts of the film)
const few = [...new Set([...page.matchAll(/data-i="([^"]+)"/g)].map(([, name]) => name).concat("camera", "check", "chevron-down", "chevron-up", reel))].map((name) => {
  const { rail, solid, filled, group, words } = byName.get(name);
  return [name, { name, rail, solid, filled, group, words }];
});
const script = await build({
  entryPoints: [new URL("app.js", here).pathname],
  bundle: true,
  format: "esm",
  target: "es2022",
  charset: "utf8",
  minify: true,
  write: false,
  define: { FEW: JSON.stringify(few) },
});

// (as scripts, which load from anywhere, a folder on disk included)
const sent = (name, bytes) => `(self.sent??={}).${name}="${base64(bytes)}"`;
const files = {
  "index.html": page,
  "rest.css": rest,
  "app.js": `(async()=>{${script.outputFiles[0].text}})()`,
  "set.js": sent("set", gzipSync(JSON.stringify(packed), { level: 9 })),
  "acts.js": sent("acts", acts),
  "inter.woff2": read("InterVariable.woff2"),
  "mono.woff2": read(faces + "geistmono.woff2", packages),
};
rmSync(new URL("dist/", here), { recursive: true, force: true });
mkdirSync(new URL("dist/", here));
for (const [name, text] of Object.entries(files)) writeFileSync(new URL(`dist/${name}`, here), text);
const kb = (text) => (gzipSync(text, { level: 9 }).length / 1024).toFixed(1);
console.log(`site/dist: ${icons.length} icons; first screen ${kb(page.slice(0, page.indexOf('<link rel="stylesheet"')))} KB gz; ${Object.entries(files).map(([name, text]) => `${name} ${kb(text)}`).join(", ")}`);
