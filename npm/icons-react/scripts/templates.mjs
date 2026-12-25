import { SCOPE, VARIANTS, MANNERS, defaultLabelFor, iconSymbol } from "../src/variants.ts";

const REPO_URL = "git+https://github.com/AFK-surf/invar-ui.git";
const HOMEPAGE = "https://afk-surf.github.io/invar-ui/#/icons";
const BUGS_URL = "https://github.com/AFK-surf/invar-ui/issues";

const SHARED_EXPORTS = {
  ".": {
    import: {
      types: "./index.d.mts",
      default: "./index.mjs",
    },
    require: {
      types: "./index.d.ts",
      default: "./index.js",
    },
  },
  "./package.json": "./package.json",
  "./icons-index.json": "./icons-index.json",
  "./_internal": null,
  "./_internal/*": null,
  "./data": null,
  "./data/*": null,
  "./engine": null,
  "./engine/*": null,
  "./skills": null,
  "./skills/*": null,
  "./*": {
    import: {
      types: "./*/index.d.mts",
      default: "./*/index.mjs",
    },
    require: {
      types: "./*/index.d.ts",
      default: "./*/index.js",
    },
  },
};

export function renderVariantPackageJson(variant, version) {
  return (
    JSON.stringify(
      {
        name: variant.packageName,
        version,
        description: `Invar React icons (${variant.join}, ${variant.fill}, radius ${variant.radius}, stroke ${variant.stroke}, ${variant.stance})`,
        license: "MIT",
        sideEffects: false,
        main: "./index.js",
        module: "./index.mjs",
        types: "./index.d.ts",
        exports: SHARED_EXPORTS,
        peerDependencies: {
          react: ">=16.6.0",
        },
        repository: {
          type: "git",
          url: REPO_URL,
          directory: "npm/icons-react",
        },
        homepage: HOMEPAGE,
        bugs: {
          url: BUGS_URL,
        },
        keywords: [
          "icons",
          "react",
          "svg",
          "invar",
          "invar-icons",
          variant.join,
          variant.fill,
          `radius-${variant.radius}`,
          `stroke-${variant.stroke}`,
          variant.stance,
        ],
      },
      null,
      2,
    ) + "\n"
  );
}

export function renderAllPackageJson(version) {
  return (
    JSON.stringify(
      {
        name: `${SCOPE}/all`,
        version,
        description: "All 144 Invar React icon styles in one tree-shakable parametric package",
        license: "MIT",
        sideEffects: false,
        main: "./index.js",
        module: "./index.mjs",
        types: "./index.d.ts",
        exports: SHARED_EXPORTS,
        peerDependencies: {
          react: ">=16.6.0",
        },
        repository: {
          type: "git",
          url: REPO_URL,
          directory: "npm/icons-react",
        },
        homepage: HOMEPAGE,
        bugs: {
          url: BUGS_URL,
        },
        keywords: [
          "icons",
          "react",
          "svg",
          "invar",
          "invar-icons",
          "parametric",
          "tree-shaking",
        ],
      },
      null,
      2,
    ) + "\n"
  );
}

export function renderBaseDts() {
  return `import type { ForwardRefExoticComponent, MemoExoticComponent, ReactElement, ReactNode, RefAttributes, SVGProps } from "react";

export type InvarIconMode = "masked" | "raw";

export type InvarIconBaseProps = {
  size?: string | number;
  color?: string;
  ariaHidden?: boolean;
  mode?: InvarIconMode;
  maskId?: string;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "children">;

export type InvarIconBaseInternalProps = InvarIconBaseProps & {
  defaultLabel?: string;
  viewBoxSize?: number;
  children?: ReactNode;
};

export type StaticPathTuple = readonly [d: string, flags: number, opacity?: string];

export type StaticIconComponent = MemoExoticComponent<
  ForwardRefExoticComponent<InvarIconBaseProps & RefAttributes<SVGSVGElement>>
> & {
  iconName: string;
};

export declare function normalizeSize(size: unknown): string;
export declare function sanitizeMaskId(raw: string): string;
export declare function buildPathElements(
  paths: readonly StaticPathTuple[],
  strokeWidth: number,
  ink?: "#fff" | "currentColor",
): ReactElement[];
export declare const InvarIconBase: ForwardRefExoticComponent<InvarIconBaseInternalProps & RefAttributes<SVGSVGElement>>;
export declare function createStaticIcon(
  displayName: string,
  iconName: string,
  defaultLabel: string,
  maskId: string,
  strokeWidth: number,
  paths: readonly StaticPathTuple[],
): StaticIconComponent;
`;
}

export function renderStaticIconFiles(variantSlug, symbol, name, label, strokeWidth, pathsTupleJson) {
  const maskId = `iv-${variantSlug}-${name}`;
  const callArgs = `${JSON.stringify(symbol)},${JSON.stringify(name)},${JSON.stringify(label)},${JSON.stringify(maskId)},${strokeWidth},${pathsTupleJson}`;
  const mjs =
    `import { createStaticIcon } from "../InvarIconBase/index.mjs";\n` +
    `export const ${symbol} = /* @__PURE__ */ createStaticIcon(${callArgs});\n` +
    `export default ${symbol};\n`;
  const cjs =
    `"use strict";\n` +
    `Object.defineProperty(exports, "__esModule", { value: true });\n` +
    `const base = require("../InvarIconBase/index.js");\n` +
    `const ${symbol} = /* @__PURE__ */ base.createStaticIcon(${callArgs});\n` +
    `exports.${symbol} = ${symbol};\n` +
    `exports.default = ${symbol};\n`;
  const dts =
    `import type { StaticIconComponent } from "../InvarIconBase/index.js";\n` +
    `export declare const ${symbol}: StaticIconComponent;\n` +
    `export default ${symbol};\n`;
  const dmts =
    `import type { StaticIconComponent } from "../InvarIconBase/index.mjs";\n` +
    `export declare const ${symbol}: StaticIconComponent;\n` +
    `export default ${symbol};\n`;
  return { mjs, cjs, dts, dmts };
}

export function renderVariantInternalTable(strokeWidth, categories, records) {
  // Single compact frozen tuple table under `_internal/table.{mjs,js}` shared by `icons/` and `InvarIcon/`.
  // Tuple: [label, groupIndex, kebabName, paths]
  const rows = records.map(
    (r) =>
      `${JSON.stringify(r.symbol)}:Object.freeze([${JSON.stringify(r.label)},${r.groupIndex},${JSON.stringify(r.name)},${r.pathsJson}])`,
  );
  const body = `const _SW = ${strokeWidth};
const _CATS = Object.freeze(${JSON.stringify(categories)});
const _TABLE = Object.freeze({
${rows.join(",\n")}
});
`;
  const mjs = `${body}export { _SW, _CATS, _TABLE };\n`;
  const cjs = `"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\n${body}exports._SW = _SW;\nexports._CATS = _CATS;\nexports._TABLE = _TABLE;\n`;
  return { mjs, cjs };
}

export function renderVariantIconsModule(records) {
  const buildBody = `function _buildSvg(paths) {
  let out = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">';
  for (let i = 0; i < paths.length; i++) {
    const p = paths[i];
    const d = p[0], flags = p[1], op = p[2];
    if (flags & 1) {
      out += '<path d="' + d + '" fill="currentColor"' + (flags & 2 ? ' fill-rule="evenodd"' : "") + (op ? ' opacity="' + op + '"' : "") + '/>';
    } else {
      out += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + _SW + '" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : "") + '/>';
    }
  }
  return out + "</svg>";
}
const invarIcons = {};
for (const key of Object.keys(_TABLE)) {
  const row = _TABLE[key];
  let cachedSvg;
  const entry = Object.freeze({
    title: row[0],
    category: _CATS[row[1]] || "General",
    get svg() {
      if (cachedSvg === undefined) cachedSvg = _buildSvg(row[3]);
      return cachedSvg;
    },
  });
  Object.defineProperty(invarIcons, key, { value: entry, enumerable: true });
}
Object.freeze(invarIcons);
`;

  const mjs = `import { _SW, _CATS, _TABLE } from "../_internal/table.mjs";\n${buildBody}export { invarIcons };\nexport default invarIcons;\n`;
  const cjs = `"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst { _SW, _CATS, _TABLE } = require("../_internal/table.js");\n${buildBody}exports.invarIcons = invarIcons;\nexports.default = invarIcons;\n`;
  const unionLines = records.map((r) => `  | ${JSON.stringify(r.symbol)}`).join("\n");
  const dts = `export type InvarIconName =\n${unionLines};\n\nexport interface InvarIconEntry {\n  readonly title: string;\n  readonly svg: string;\n  readonly category: string;\n}\n\nexport declare const invarIcons: Readonly<Record<InvarIconName, InvarIconEntry>>;\nexport default invarIcons;\n`;
  return { mjs, cjs, dts, dmts: dts };
}

const SAFE_WARN_SNIPPET = `const _MAX_WARN = 64;
const _warned = new Set();
function _safeStr(v) {
  try { return typeof v === "symbol" ? String(v) : String(v); } catch { return "[object]"; }
}
function _devWarn(pkg, key, msg) {
  if (typeof globalThis !== "undefined" && globalThis.process && globalThis.process.env && globalThis.process.env.NODE_ENV === "production") return;
  if (_warned.size >= _MAX_WARN) return;
  const k = _safeStr(key);
  if (_warned.has(k)) return;
  _warned.add(k);
  if (typeof console !== "undefined" && typeof console.warn === "function") {
    console.warn("[" + pkg + "] " + msg + k);
  }
}`;

export function renderVariantInvarIconComponent(packageName, variantSlug) {
  const mjs = `import * as ReactNS from "react";
import { InvarIconBase, buildPathElements } from "../InvarIconBase/index.mjs";
import { _TABLE, _SW } from "../_internal/table.mjs";

const React = ReactNS.default && ReactNS.default.createElement ? ReactNS.default : ReactNS;
const _maskedCache = new Map();
const _rawCache = new Map();
${SAFE_WARN_SNIPPET}

const _Inner = React.forwardRef(function InvarIcon(props, ref) {
  const { name, maskId: callerMaskId, defaultLabel: _dl, viewBoxSize: _vb, ...rest } = props;
  const row = typeof name === "string" && Object.prototype.hasOwnProperty.call(_TABLE, name) ? _TABLE[name] : undefined;
  if (!row) {
    _devWarn(${JSON.stringify(packageName)}, name, "Unknown icon name: ");
    return null;
  }
  const isRaw = rest.mode === "raw";
  const cache = isRaw ? _rawCache : _maskedCache;
  let elements = cache.get(name);
  if (elements === undefined) {
    elements = buildPathElements(row[3], _SW, isRaw ? "currentColor" : "#fff");
    cache.set(name, elements);
  }
  const defaultMaskId = ${JSON.stringify(`iv-${variantSlug}-`)} + row[2];
  const resolvedMaskId = typeof callerMaskId === "string" && callerMaskId.trim().length > 0 ? callerMaskId : defaultMaskId;
  return React.createElement(
    InvarIconBase,
    { ...rest, maskId: resolvedMaskId, defaultLabel: row[0], viewBoxSize: 24, ref },
    elements,
  );
});
_Inner.displayName = "InvarIcon";
export const InvarIcon = React.memo(_Inner);
InvarIcon.displayName = "InvarIcon";
export default InvarIcon;
`;

  const cjs = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ReactNS = require("react");
const React = ReactNS && ReactNS.default && ReactNS.default.createElement ? ReactNS.default : ReactNS;
const { InvarIconBase, buildPathElements } = require("../InvarIconBase/index.js");
const { _TABLE, _SW } = require("../_internal/table.js");

const _maskedCache = new Map();
const _rawCache = new Map();
${SAFE_WARN_SNIPPET}

const _Inner = React.forwardRef(function InvarIcon(props, ref) {
  const { name, maskId: callerMaskId, defaultLabel: _dl, viewBoxSize: _vb, ...rest } = props;
  const row = typeof name === "string" && Object.prototype.hasOwnProperty.call(_TABLE, name) ? _TABLE[name] : undefined;
  if (!row) {
    _devWarn(${JSON.stringify(packageName)}, name, "Unknown icon name: ");
    return null;
  }
  const isRaw = rest.mode === "raw";
  const cache = isRaw ? _rawCache : _maskedCache;
  let elements = cache.get(name);
  if (elements === undefined) {
    elements = buildPathElements(row[3], _SW, isRaw ? "currentColor" : "#fff");
    cache.set(name, elements);
  }
  const defaultMaskId = ${JSON.stringify(`iv-${variantSlug}-`)} + row[2];
  const resolvedMaskId = typeof callerMaskId === "string" && callerMaskId.trim().length > 0 ? callerMaskId : defaultMaskId;
  return React.createElement(
    InvarIconBase,
    { ...rest, maskId: resolvedMaskId, defaultLabel: row[0], viewBoxSize: 24, ref },
    elements,
  );
});
_Inner.displayName = "InvarIcon";
const InvarIcon = React.memo(_Inner);
InvarIcon.displayName = "InvarIcon";
exports.InvarIcon = InvarIcon;
exports.default = InvarIcon;
`;

  const mkDts = (ext) => `import type { ForwardRefExoticComponent, MemoExoticComponent, RefAttributes } from "react";
import type { InvarIconBaseProps } from "../InvarIconBase/index${ext}";
import type { InvarIconName } from "../icons/index${ext}";

export type InvarIconProps = InvarIconBaseProps & {
  name: InvarIconName;
};

export declare const InvarIcon: MemoExoticComponent<
  ForwardRefExoticComponent<InvarIconProps & RefAttributes<SVGSVGElement>>
>;
export default InvarIcon;
`;

  return { mjs, cjs, dts: mkDts(".js"), dmts: mkDts(".mjs") };
}

const CJS_LAZY_HELPER = `function _lazy(name, loader, prop) {
  Object.defineProperty(exports, name, {
    enumerable: true,
    configurable: true,
    get() {
      const value = loader()[prop];
      Object.defineProperty(exports, name, { value, enumerable: true, configurable: true });
      return value;
    },
  });
}`;

export function renderVariantRootIndex(symbols) {
  const mjsLines = [
    `export { InvarIconBase } from "./InvarIconBase/index.mjs";`,
    `export { InvarIcon } from "./InvarIcon/index.mjs";`,
    `export { invarIcons } from "./icons/index.mjs";`,
  ];
  const mkDtsLines = (ext) => [
    `export { InvarIconBase, type InvarIconBaseProps, type InvarIconMode, type StaticIconComponent } from "./InvarIconBase/index${ext}";`,
    `export { InvarIcon, type InvarIconProps } from "./InvarIcon/index${ext}";`,
    `export { invarIcons, type InvarIconName, type InvarIconEntry } from "./icons/index${ext}";`,
  ];
  const dtsLines = mkDtsLines(".js");
  const dmtsLines = mkDtsLines(".mjs");
  const cjsLines = [
    `"use strict";`,
    `Object.defineProperty(exports, "__esModule", { value: true });`,
    CJS_LAZY_HELPER,
    `_lazy("InvarIconBase", () => require("./InvarIconBase/index.js"), "InvarIconBase");`,
    `_lazy("InvarIcon", () => require("./InvarIcon/index.js"), "InvarIcon");`,
    `_lazy("invarIcons", () => require("./icons/index.js"), "invarIcons");`,
  ];

  for (const sym of symbols) {
    mjsLines.push(`export { ${sym}, default as ${sym}Default } from "./${sym}/index.mjs";`);
    dtsLines.push(`export { ${sym}, default as ${sym}Default } from "./${sym}/index.js";`);
    dmtsLines.push(`export { ${sym}, default as ${sym}Default } from "./${sym}/index.mjs";`);
    cjsLines.push(`_lazy("${sym}", () => require("./${sym}/index.js"), "${sym}");`);
    cjsLines.push(`_lazy("${sym}Default", () => require("./${sym}/index.js"), "default");`);
  }

  return {
    mjs: mjsLines.join("\n") + "\n",
    cjs: cjsLines.join("\n") + "\n",
    dts: dtsLines.join("\n") + "\n",
    dmts: dmtsLines.join("\n") + "\n",
  };
}

export function renderIconsIndexJson({ packageName, version, style, catalog }) {
  const categoriesCount = new Map();
  const icons = catalog.map((item) => {
    const cat = item.category;
    categoriesCount.set(cat, (categoriesCount.get(cat) ?? 0) + 1);
    return {
      name: item.symbol,
      slug: item.name,
      title: item.label,
      category: cat,
      keywords: item.keywords,
    };
  });
  const categories = [...categoriesCount.entries()].map(([name, count]) => ({ name, count }));

  return (
    JSON.stringify(
      {
        package: packageName,
        version,
        style,
        importExamples: {
          named: `import { IconHome } from "${packageName}"`,
          subpath: `import { IconHome } from "${packageName}/IconHome"`,
          dynamic: `import { InvarIcon } from "${packageName}"`,
        },
        usage: {
          named: `<IconHome size={24} />`,
          dynamic: `<InvarIcon name="IconHome" size={24} />`,
        },
        totalIcons: icons.length,
        categories,
        icons,
      },
      null,
      2,
    ) + "\n"
  );
}

export function renderSkillMd({ packageName, styleSummary, totalIcons, isAll }) {
  const exampleUsage = isAll
    ? `\`\`\`tsx
import { IconHome, InvarIcon } from "${packageName}";

<IconHome size={24} join="round" radius="3" fill="outlined" stroke="1.5" />
<InvarIcon name="IconArrowRight" manner="technical" size={20} />
\`\`\``
    : `\`\`\`tsx
import { IconHome } from "${packageName}";
// or direct subpath import:
import { IconHome } from "${packageName}/IconHome";

<IconHome size={24} />
\`\`\``;

  return `---
name: invar-icons-react
description: Find and import React icons from ${packageName} (${totalIcons} MIT-licensed icons, ${styleSummary}).
---

# Invar Icons for React (\`${packageName}\`)

## Discovering Icons

Read \`icons-index.json\` inside the installed package (\`node_modules/${packageName}/icons-index.json\`) to search all ${totalIcons} icons by \`name\`, \`slug\`, \`title\`, \`category\`, or \`keywords\`.

## Importing

${exampleUsage}

## Key Props

- \`size\`: number (pixels, e.g. \`20\`) or CSS length string (e.g. \`"1.5rem"\`). Default \`24\`.
- \`color\`: CSS color string. Uses native SVG \`color\` attribute (zero inline \`style\`) when \`style\` is omitted; omit \`color\` to inherit \`currentColor\` from CSS/Tailwind.
- \`mode\`: \`"masked"\` (default, prevents stroke/layer overlap darkening on translucent colors) or \`"raw"\`.
- \`ariaHidden\`: boolean. Icons without \`title\`, \`aria-label\`, or \`aria-labelledby\` default to \`aria-hidden="true"\`.
- \`title\`: accessible \`<title>\` element (automatically sets \`role="img"\`).
${
  isAll
    ? `- Style props: \`manner\` (\`plain | playful | athletic | technical | soft | editorial\`), \`join\` (\`round | square | cut\`), \`radius\` (\`0..3\`, constrained by \`join\` and \`manner\`), \`fill\` (\`outlined | filled | toned\`), \`stroke\` (\`1 | 1.5 | 2\`), \`stance\` (\`upright | leaning\`).\n`
    : ""
}`;
}

function renderMannerTable() {
  const rows = Object.entries(MANNERS).map(
    ([manner, v]) => `| \`${manner}\` | \`${v.packageName}\` | ${v.join}, ${v.fill}, r=${v.radius}, s=${v.stroke}, ${v.stance} |`,
  );
  return `| Manner | Equivalent Pre-Baked Package | Style |\n| --- | --- | --- |\n${rows.join("\n")}`;
}

export function renderVariantReadme(variant, version, totalIcons) {
  return `# ${variant.packageName}

${totalIcons.toLocaleString("en-US")} MIT-licensed React SVG icons from [Invar UI](${HOMEPAGE}), pre-baked in the **${variant.slug}** style (\`join=${variant.join}\`, \`fill=${variant.fill}\`, \`radius=${variant.radius}\`, \`stroke=${variant.stroke}\`, \`stance=${variant.stance}\`).

## Quick Start

\`\`\`bash
npm install ${variant.packageName}
\`\`\`

Or install under a stable alias so you can swap icon styles in \`package.json\` without touching imports:

\`\`\`bash
npm install invar-icons@npm:${variant.packageName}
\`\`\`

## Usage

### Named & Subpath Imports (Tree-Shakable)

\`\`\`tsx
import { IconHome, IconArrowRight } from "${variant.packageName}";
// Or direct subpath import:
import { IconSearch } from "${variant.packageName}/IconSearch";

export function Nav() {
  return (
    <nav className="text-black/60">
      <IconHome size={20} />
      <IconArrowRight size="1.25rem" />
      <IconSearch title="Search" />
    </nav>
  );
}
\`\`\`

### Dynamic Lookup & Raw SVG Strings

\`\`\`tsx
import { InvarIcon, invarIcons } from "${variant.packageName}";

// Masked React component (default mode="masked"):
<InvarIcon name="IconHome" size={24} />

// Complete standalone 24x24 <svg> markup (unmasked):
const rawSvg = invarIcons.IconHome.svg;
\`\`\`

## Translucent Colors (\`masked\` vs \`raw\`)

Icons default to \`mode="masked"\`, compositing all strokes and toned fills through an SVG \`<mask>\` so translucent colors (e.g. \`rgba(0, 0, 0, 0.5)\` or Tailwind \`text-black/50\`) never darken where paths overlap. Pass \`mode="raw"\` to render bare \`<path>\` elements without a mask.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| \`size\` | \`number \\| string\` | \`24\` | Positive finite number -> \`"Npx"\`; CSS string passed through |
| \`color\` | \`string\` | \`undefined\` | Native SVG \`color\` presentation attribute (Strict CSP safe; if host CSS like \`* { color: ... }\` or \`svg { color: ... }\` overrides it, use \`className\` or \`style={{ color }}\`) |
| \`mode\` | \`"masked" \\| "raw"\` | \`"masked"\` | Masked compositing or raw paths |
| \`title\` | \`string\` | \`undefined\` | Renders \`<title>\` and sets \`role="img"\` |
| \`ariaHidden\` | \`boolean\` | auto | Decorative (\`aria-hidden="true"\`) unless labelled |

## 6 Manner Presets & 144 Variant Packages

${renderMannerTable()}

Need runtime style switching across all ${VARIANTS.length} variants? Install \`${SCOPE}/all\`.

## AI Assistant Skill

\`\`\`bash
npx skills add ./node_modules/${variant.packageName}
\`\`\`

## License

MIT (v${version})
`;
}

export function renderAllReadme(version, totalIcons) {
  return `# ${SCOPE}/all

All **${VARIANTS.length} Invar icon styles** (${totalIcons.toLocaleString("en-US")} icons each) in one lightweight, tree-shakable parametric React package.

## Quick Start

\`\`\`bash
npm install ${SCOPE}/all
\`\`\`

## Usage

### Individual Tree-Shakable Icons

\`\`\`tsx
import { IconHome, IconArrowRight } from "${SCOPE}/all";
// Or direct subpath import:
import { IconBell } from "${SCOPE}/all/IconBell";

export function Header() {
  return (
    <header>
      <IconHome size={24} />
      <IconArrowRight manner="technical" size={20} />
      <IconBell join="cut" radius={2} fill="toned" stroke={1.5} stance="leaning" size={24} />
    </header>
  );
}
\`\`\`

### Dynamic Lookup (\`<InvarIcon />\`)

\`\`\`tsx
import { InvarIcon } from "${SCOPE}/all";

<InvarIcon name="IconHome" manner="playful" size={28} />
\`\`\`

## Style Axes & Type Safety

- \`join="round"\` (default): \`radius\` \`0 | 1 | 2 | 3\`
- \`join="square"\`: \`radius\` \`0\` only (TypeScript rejects \`1 | 2 | 3\`)
- \`join="cut"\`: \`radius\` \`1 | 2 | 3\` only (TypeScript rejects \`0\`)
- \`fill\`: \`"outlined" | "filled" | "toned"\`
- \`stroke\`: \`1 | 1.5 | 2\` (numeric or string)
- \`stance\`: \`"upright" | "leaning"\`
- \`manner\`: \`"plain" | "playful" | "athletic" | "technical" | "soft" | "editorial"\` (explicit axis props override the manner preset; \`technical\` and \`athletic\` use \`cut\` join so \`radius={0}\` is rejected at compile time)

Numeric \`size\` props in \`4..512\` recompute true optical stroke weight for that pixel size; CSS length strings (e.g. \`"1.5rem"\`) or out-of-range sizes scale the canonical \`24×24\` viewBox. The \`color\` prop uses the native SVG \`color\` presentation attribute (Strict CSP safe); if host CSS rules like \`* { color: ... }\` or \`svg { color: ... }\` override it, use \`className\` or \`style={{ color }}\`.

## 6 Manner Presets

${renderMannerTable()}

Want zero-runtime pre-baked static packages for a single fixed style? Install any of the ${VARIANTS.length} \`${SCOPE}/<slug>\` packages.

## AI Assistant Skill

\`\`\`bash
npx skills add ./node_modules/${SCOPE}/all
\`\`\`

## License

MIT (v${version})
`;
}

export function renderAllIconFiles(symbol, name, label) {
  const mjs =
    `import { createDynamicIcon } from "../_internal/runtime.mjs";\n` +
    `import { renderIconData } from "../_internal/svg.mjs";\n` +
    `import { icon } from "../data/${name}.mjs";\n` +
    `export const ${symbol} = /* @__PURE__ */ createDynamicIcon(${JSON.stringify(symbol)},${JSON.stringify(label)},icon,renderIconData);\n` +
    `export default ${symbol};\n`;
  const cjs =
    `"use strict";\n` +
    `Object.defineProperty(exports, "__esModule", { value: true });\n` +
    `const { createDynamicIcon } = require("../_internal/runtime.js");\n` +
    `const { renderIconData } = require("../_internal/svg.js");\n` +
    `const { icon } = require("../data/${name}.js");\n` +
    `const ${symbol} = /* @__PURE__ */ createDynamicIcon(${JSON.stringify(symbol)},${JSON.stringify(label)},icon,renderIconData);\n` +
    `exports.${symbol} = ${symbol};\n` +
    `exports.default = ${symbol};\n`;
  const dts =
    `import type { AllIconComponent } from "../_internal/runtime.js";\n` +
    `export declare const ${symbol}: AllIconComponent;\n` +
    `export default ${symbol};\n`;
  const dmts =
    `import type { AllIconComponent } from "../_internal/runtime.mjs";\n` +
    `export declare const ${symbol}: AllIconComponent;\n` +
    `export default ${symbol};\n`;
  return { mjs, cjs, dts, dmts };
}

export function renderAllInvarIconFiles(catalog) {
  const rows = catalog.map(
    (c) => `${JSON.stringify(c.symbol)}:[() => require("../data/${c.name}.js"),${JSON.stringify(c.label)}]`,
  );
  const railImportsMjs = catalog
    .map((c, i) => `import { icon as _i${i} } from "../data/${c.name}.mjs";`)
    .join("\n");
  const railMapMjs = catalog
    .map((c, i) => `${JSON.stringify(c.symbol)}:[_i${i},${JSON.stringify(c.label)}]`)
    .join(",\n");

  const mjs = `import * as ReactNS from "react";
import { renderDynamicIcon } from "../_internal/runtime.mjs";
import { renderIconData } from "../_internal/svg.mjs";
${railImportsMjs}

const React = ReactNS.default && ReactNS.default.createElement ? ReactNS.default : ReactNS;
const _MAP = Object.freeze({
${railMapMjs}
});
${SAFE_WARN_SNIPPET}

const _Inner = React.forwardRef(function InvarIcon(props, ref) {
  const { name, ...rest } = props;
  const entry = typeof name === "string" && Object.prototype.hasOwnProperty.call(_MAP, name) ? _MAP[name] : undefined;
  if (!entry) {
    _devWarn("${SCOPE}/all", name, "Unknown icon name: ");
    return null;
  }
  return renderDynamicIcon(entry[0], entry[1], renderIconData, rest, ref);
});
_Inner.displayName = "InvarIcon";
export const InvarIcon = React.memo(_Inner);
InvarIcon.displayName = "InvarIcon";
export default InvarIcon;
`;

  const cjs = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ReactNS = require("react");
const React = ReactNS && ReactNS.default && ReactNS.default.createElement ? ReactNS.default : ReactNS;
const { renderDynamicIcon } = require("../_internal/runtime.js");
const { renderIconData } = require("../_internal/svg.js");

const _META = Object.freeze({
${rows.join(",\n")}
});
${SAFE_WARN_SNIPPET}

const _Inner = React.forwardRef(function InvarIcon(props, ref) {
  const { name, ...rest } = props;
  const meta = typeof name === "string" && Object.prototype.hasOwnProperty.call(_META, name) ? _META[name] : undefined;
  if (!meta) {
    _devWarn("${SCOPE}/all", name, "Unknown icon name: ");
    return null;
  }
  const icon = meta[0]().icon;
  return renderDynamicIcon(icon, meta[1], renderIconData, rest, ref);
});
_Inner.displayName = "InvarIcon";
const InvarIcon = React.memo(_Inner);
InvarIcon.displayName = "InvarIcon";
exports.InvarIcon = InvarIcon;
exports.default = InvarIcon;
`;

  const unionLines = catalog.map((c) => `  | ${JSON.stringify(c.symbol)}`).join("\n");
  const mkDts = (ext) => `import type { ForwardRefExoticComponent, MemoExoticComponent, RefAttributes } from "react";
import type { AllIconProps } from "../_internal/runtime${ext}";

export type InvarIconName =
${unionLines};

export type InvarIconProps = AllIconProps & {
  name: InvarIconName;
};

export declare const InvarIcon: MemoExoticComponent<
  ForwardRefExoticComponent<InvarIconProps & RefAttributes<SVGSVGElement>>
>;
export default InvarIcon;
`;

  return { mjs, cjs, dts: mkDts(".js"), dmts: mkDts(".mjs") };
}

export function renderAllRootIndex(symbols) {
  const mjsLines = [
    `export { InvarIconBase } from "./InvarIconBase/index.mjs";`,
    `export { InvarIcon } from "./InvarIcon/index.mjs";`,
    `export { VARIANTS, MANNERS, resolveStyle } from "./_internal/variants.mjs";`,
  ];
  const mkDtsLines = (ext) => [
    `export { InvarIconBase, type InvarIconBaseProps, type InvarIconMode } from "./InvarIconBase/index${ext}";`,
    `export { InvarIcon, type InvarIconProps, type InvarIconName } from "./InvarIcon/index${ext}";`,
    `export { VARIANTS, MANNERS, resolveStyle, type VariantSpec, type ResolvedStyle, type StyleInput, type InvarIconJoin, type InvarIconRadius, type InvarIconRadiusInput, type InvarIconFill, type InvarIconStroke, type InvarIconStrokeInput, type InvarIconStance, type InvarIconManner, type InvarIconCorner } from "./_internal/variants${ext}";`,
    `export type { AllIconProps, AllIconComponent, DynamicStyleProps, DynamicJoinRadiusProps, SquareJoinStyleProps, CutJoinStyleProps, RoundJoinStyleProps, DynamicJoinOnlyStyleProps, DefaultRoundMannerStyleProps, DefaultCutSafeMannerStyleProps, RoundManner, CutManner } from "./_internal/runtime${ext}";`,
  ];
  const dtsLines = mkDtsLines(".js");
  const dmtsLines = mkDtsLines(".mjs");
  const cjsLines = [
    `"use strict";`,
    `Object.defineProperty(exports, "__esModule", { value: true });`,
    CJS_LAZY_HELPER,
    `_lazy("InvarIconBase", () => require("./InvarIconBase/index.js"), "InvarIconBase");`,
    `_lazy("InvarIcon", () => require("./InvarIcon/index.js"), "InvarIcon");`,
    `_lazy("VARIANTS", () => require("./_internal/variants.js"), "VARIANTS");`,
    `_lazy("MANNERS", () => require("./_internal/variants.js"), "MANNERS");`,
    `_lazy("resolveStyle", () => require("./_internal/variants.js"), "resolveStyle");`,
  ];

  for (const sym of symbols) {
    mjsLines.push(`export { ${sym}, default as ${sym}Default } from "./${sym}/index.mjs";`);
    dtsLines.push(`export { ${sym}, default as ${sym}Default } from "./${sym}/index.js";`);
    dmtsLines.push(`export { ${sym}, default as ${sym}Default } from "./${sym}/index.mjs";`);
    cjsLines.push(`_lazy("${sym}", () => require("./${sym}/index.js"), "${sym}");`);
    cjsLines.push(`_lazy("${sym}Default", () => require("./${sym}/index.js"), "default");`);
  }

  return {
    mjs: mjsLines.join("\n") + "\n",
    cjs: cjsLines.join("\n") + "\n",
    dts: dtsLines.join("\n") + "\n",
    dmts: dmtsLines.join("\n") + "\n",
  };
}

export { defaultLabelFor, iconSymbol };
