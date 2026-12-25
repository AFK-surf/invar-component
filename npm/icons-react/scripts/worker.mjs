import { parentPort, workerData } from "node:worker_threads";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { createDeterministicTgz } from "./tar.mjs";
import {
  renderVariantPackageJson,
  renderBaseDts,
  renderStaticIconFiles,
  renderVariantInternalTable,
  renderVariantIconsModule,
  renderVariantInvarIconComponent,
  renderVariantRootIndex,
  renderIconsIndexJson,
  renderSkillMd,
  renderVariantReadme,
} from "./templates.mjs";

const {
  variants,
  catalog,
  categories,
  version,
  licenseText,
  baseMjs,
  baseCjs,
  engineModulePath,
  emitDir,
  emitPack,
  packagesDir,
  tarballsDir,
} = workerData;

const engine = await import(pathToFileURL(engineModulePath).href);
const { renderIconData } = engine;

const baseDts = renderBaseDts();
const symbols = catalog.map((c) => c.symbol);
const rootIndex = renderVariantRootIndex(symbols);

function writeEntriesToDir(destDir, entries) {
  const createdDirs = new Set();
  for (const entry of entries) {
    const fullPath = join(destDir, entry.path);
    const dir = dirname(fullPath);
    if (!createdDirs.has(dir)) {
      mkdirSync(dir, { recursive: true });
      createdDirs.add(dir);
    }
    writeFileSync(fullPath, entry.content);
  }
}

for (const variant of variants) {
  const t0 = performance.now();
  const entries = [];
  const records = new Array(catalog.length);
  let variantStrokeWidth = 0;

  for (let i = 0; i < catalog.length; i++) {
    const item = catalog[i];
    const rendered = renderIconData(item.icon, {
      size: 24,
      corner: variant.corner,
      stroke: variant.stroke,
      fill: variant.fill,
      stance: variant.stance,
    });
    if (variantStrokeWidth === 0 && rendered.strokeWidth > 0) {
      variantStrokeWidth = rendered.strokeWidth;
    }
    const tuples = rendered.paths.map((p) => {
      const flags = (p.solid ? 1 : 0) | (p.evenOdd ? 2 : 0);
      return p.opacity !== undefined ? [p.d, flags, p.opacity] : [p.d, flags];
    });
    const pathsJson = JSON.stringify(tuples);
    records[i] = {
      symbol: item.symbol,
      name: item.name,
      label: item.label,
      groupIndex: item.groupIndex,
      pathsJson,
    };
    const files = renderStaticIconFiles(
      variant.slug,
      item.symbol,
      item.name,
      item.label,
      rendered.strokeWidth,
      pathsJson,
    );
    entries.push(
      { path: `${item.symbol}/index.mjs`, content: files.mjs },
      { path: `${item.symbol}/index.js`, content: files.cjs },
      { path: `${item.symbol}/index.d.ts`, content: files.dts },
      { path: `${item.symbol}/index.d.mts`, content: files.dmts },
    );
  }

  const internalTable = renderVariantInternalTable(variantStrokeWidth, categories, records);
  const iconsMod = renderVariantIconsModule(records);
  const invarIconComp = renderVariantInvarIconComponent(variant.packageName, variant.slug);
  const iconsIndexJson = renderIconsIndexJson({
    packageName: variant.packageName,
    version,
    style: {
      slug: variant.slug,
      join: variant.join,
      radius: variant.radius,
      fill: variant.fill,
      stroke: variant.stroke,
      stance: variant.stance,
      corner: variant.corner,
    },
    catalog,
  });
  const skillMd = renderSkillMd({
    packageName: variant.packageName,
    styleSummary: `${variant.join}, ${variant.fill}, radius ${variant.radius}, stroke ${variant.stroke}, ${variant.stance}`,
    totalIcons: catalog.length,
    isAll: false,
  });
  const readmeMd = renderVariantReadme(variant, version, catalog.length);
  const pkgJson = renderVariantPackageJson(variant, version);

  entries.push(
    { path: "package.json", content: pkgJson },
    { path: "LICENSE", content: licenseText },
    { path: "README.md", content: readmeMd },
    { path: "icons-index.json", content: iconsIndexJson },
    { path: "skills/invar-icons-react/SKILL.md", content: skillMd },
    { path: "index.mjs", content: rootIndex.mjs },
    { path: "index.js", content: rootIndex.cjs },
    { path: "index.d.ts", content: rootIndex.dts },
    { path: "index.d.mts", content: rootIndex.dmts },
    { path: "InvarIconBase/index.mjs", content: baseMjs },
    { path: "InvarIconBase/index.js", content: baseCjs },
    { path: "InvarIconBase/index.d.ts", content: baseDts },
    { path: "InvarIconBase/index.d.mts", content: baseDts },
    { path: "InvarIcon/index.mjs", content: invarIconComp.mjs },
    { path: "InvarIcon/index.js", content: invarIconComp.cjs },
    { path: "InvarIcon/index.d.ts", content: invarIconComp.dts },
    { path: "InvarIcon/index.d.mts", content: invarIconComp.dmts },
    { path: "_internal/table.mjs", content: internalTable.mjs },
    { path: "_internal/table.js", content: internalTable.cjs },
    { path: "icons/index.mjs", content: iconsMod.mjs },
    { path: "icons/index.js", content: iconsMod.cjs },
    { path: "icons/index.d.ts", content: iconsMod.dts },
    { path: "icons/index.d.mts", content: iconsMod.dmts },
  );

  if (emitDir) {
    writeEntriesToDir(join(packagesDir, variant.slug), entries);
  }

  let tgzBytes = 0;
  let unpackedBytes = 0;
  let tarballFile = null;
  if (emitPack) {
    const packed = createDeterministicTgz(entries);
    tarballFile = `invar-icons-react-${variant.slug}-${version}.tgz`;
    writeFileSync(join(tarballsDir, tarballFile), packed.tgz);
    tgzBytes = packed.tgz.length;
    unpackedBytes = packed.unpackedBytes;
  }

  parentPort.postMessage({
    type: "package",
    result: {
      name: variant.packageName,
      slug: variant.slug,
      tarballFile,
      tgzBytes,
      unpackedBytes,
      entryCount: entries.length,
      ms: Math.round(performance.now() - t0),
    },
  });
}
