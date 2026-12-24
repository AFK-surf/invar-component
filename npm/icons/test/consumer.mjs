import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";

const cwd = mkdtempSync(join(tmpdir(), "icons-consumer-"));
const run = (cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
// Copy the locked aliases so react-dom resolves the matching React peer.
function fixture(from, to = from) {
  const dest = join(cwd, "node_modules", to);
  rmSync(dest, { recursive: true, force: true });
  cpSync(resolve("node_modules", from), dest, { recursive: true });
}
function check(source) {
  writeFileSync(join(cwd, "check.tsx"), source);
  for (const mode of ["NodeNext", "Bundler"]) {
    console.log("strict", mode);
    run(
      resolve("node_modules/.bin/tsc"),
      "--strict",
      "--noEmit",
      "--target",
      "ES2022",
      "--moduleResolution",
      mode,
      "--module",
      mode === "Bundler" ? "ESNext" : mode,
      "--jsx",
      "react-jsx",
      "check.tsx",
    );
  }
}
try {
  const [pack] = JSON.parse(
    execFileSync("npm", ["pack", "--silent", "--json", "--pack-destination", cwd], { maxBuffer: 8000000 }),
  );
  console.log(pack.size, pack.unpackedSize, pack.entryCount);
  const { iconNames } = await import("../dist/generated/catalog.js");
  const files = new Set(pack.files.map((f) => f.path));
  for (const ext of ["js", "d.ts"]) {
    assert.equal(
      [...files].filter((f) => f.startsWith("dist/icons/") && f.endsWith("." + ext)).length,
      iconNames.length,
    );
  }
  writeFileSync(join(cwd, "package.json"), '{"private":true,"type":"module"}');
  run("npm", "install", "--offline", "--no-audit", "--no-fund", "--ignore-scripts", "./" + pack.filename);
  cpSync("test/inputs.mjs", join(cwd, "inputs.mjs"));
  run("node", "inputs.mjs");
  const pure = `
 import {renderIconSvg,renderIconData,type IconPath,type IconRenderResult} from '@invar-ui/icons/svg'
 import {icon} from '@invar-ui/icons/data/arrow-right'
 import {iconNames} from '@invar-ui/icons/catalog'
 const result:IconRenderResult=renderIconData(icon)
 const path:IconPath=result.paths[0]
 renderIconSvg(icon,{size:16})
 `;
  check(pure);
  run(
    "node",
    "--input-type=module",
    "-e",
    `
 import assert from 'node:assert/strict'
 import {renderIconSvg,invarPen,renderIconData,resolveVariant} from '@invar-ui/icons/svg'
 import {icon} from '@invar-ui/icons/data/arrow-right'
 import {iconNames,iconGroups,iconWords,iconCovers,iconGroupOf} from '@invar-ui/icons/catalog'
 assert.ok(iconNames.length>0)
 assert.equal(iconNames.length,iconWords.length)
 assert.equal(iconNames.length,iconGroupOf.length)
 assert.equal(iconCovers.length,iconGroups.length)
 assert.ok(iconCovers.every(n=>iconNames.includes(n)))
 assert.equal(renderIconData(icon),renderIconData(icon,{manner:'plain'}))
 assert.equal(resolveVariant({manner:'technical',corner:'c3'}).corner,'c3')
 assert.equal(invarPen(2.25,16),1.5)
 assert.match(renderIconSvg(icon),/stroke-width="1.84"/)
 assert.ok(renderIconSvg(icon,{color:'"<'}).includes('&quot;&lt;'))
 assert.throws(()=>import.meta.resolve('react'))
 `,
  );
  const ssr = String.raw`
 import assert from 'node:assert/strict'
 import {createElement as h,createRef} from 'react'
 import {renderToStaticMarkup as render} from 'react-dom/server'
 import * as icons from '@invar-ui/icons'
 import {ArrowRight as direct,icon} from '@invar-ui/icons/icons/arrow-right'
 import {ArrowRight} from '@invar-ui/icons/react'
 import {iconNames} from '@invar-ui/icons/catalog'
 assert.equal(direct,ArrowRight)
 for(const size of [null,true,NaN,-Infinity,Infinity,-1,0,.004,"24",{}]){
   assert.equal(render(h(direct,{size,color:{}})),render(h(direct)))
 }
 assert.ok(render(h(direct,{size:13.333})).includes('width="13.33" height="13.33" viewBox="0 0 13.33 13.33"'))

 assert.equal(icon.name,ArrowRight.iconName)
 assert.equal(Object.keys(icons).length,iconNames.length)
 for(const name of iconNames){
  const symbol=(/^\d/.test(name)?'Icon':'')+name.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join('')
  assert.match(symbol,/^[A-Z][A-Za-z0-9]*$/)
  assert.equal(icons[symbol].iconName,name)
 }
 assert.match(render(h(ArrowRight,{ref:createRef()})),/aria-hidden="true"/)
 assert.doesNotMatch(render(h(icons.Bell,{'aria-label':'Alarm'})),/aria-hidden/)
 for(const manner of ['plain','playful','athletic','technical','soft','editorial']){
  const svg=render(h(icons.Heart,{manner,corner:'c1',fill:'filled',stroke:'1.5',stance:'leaning',title:'A & B',className:'mark',style:{margin:2}}))
  for(const match of ['<svg','role="img"','<title>A &amp; B</title>','class="mark"','margin:2px','<path'])assert.ok(svg.includes(match),svg)
 }
 `;
  fixture("csstype");
  for (const major of [18, 19]) {
    const suffix = major === 18 ? "18" : "";
    fixture("react" + suffix, "react");
    fixture("react-dom" + suffix, "react-dom");
    fixture(major === 18 ? "types-react18" : "@types/react", "@types/react");
    if (major === 18) fixture("@types/prop-types");
    fixture("scheduler");
    run("node", "--input-type=module", "-e", ssr);
    check(
      pure +
        `
      import {ArrowRight, type IconProps} from '@invar-ui/icons'
      import {Bell} from '@invar-ui/icons/react'
      import {ArrowRight as Direct} from '@invar-ui/icons/icons/arrow-right'
      import {createRef} from 'react'
      const p:IconProps={corner:'r0-sharp',stroke:'1.5',fill:'toned',stance:'leaning'}
      const view=<ArrowRight {...p} title={Direct.iconName} ref={createRef<SVGSVGElement>()}/>
      const bell=<Bell/>
    `,
    );
  }
  run(
    "node",
    "--conditions=react-server",
    "--input-type=module",
    "-e",
    `
 import {ArrowRight} from '@invar-ui/icons'
 import assert from 'node:assert/strict'
 assert.equal(ArrowRight.render({},null).type,'svg')
 `,
  );
  const result = await build({
    stdin: { contents: 'export {ArrowRight,Bell,Search} from "@invar-ui/icons"', resolveDir: cwd },
    bundle: true,
    minify: true,
    format: "esm",
    external: ["react"],
    write: false,
    metafile: true,
  });
  const bytes = result.outputFiles[0].contents;
  console.log("minified", bytes.length, "gzip", gzipSync(bytes).length);
  const inputs = Object.values(result.metafile.outputs)[0].inputs;
  for (const dir of ["icons", "generated/data"]) {
    const kept = Object.entries(inputs)
      .filter(([path, info]) => info.bytesInOutput && path.includes("/dist/" + dir + "/"))
      .map(([path]) => path.split("/").pop())
      .sort();
    assert.deepEqual(kept, ["arrow-right.js", "bell.js", "search.js"]);
  }
  assert.doesNotMatch(Buffer.from(bytes).toString(), /["'](anchor|rocket)["']|useContext|use client/);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
