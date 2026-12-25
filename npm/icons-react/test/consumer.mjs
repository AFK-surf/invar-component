import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gzipSync } from "node:zlib";
import { build as esbuild } from "esbuild";
import { createDeterministicTgz, readTgzEntries } from "../scripts/tar.mjs";
import { parseArgs, selectTargets, verifyTarball } from "../scripts/publish.mjs";

const execFileAsync = promisify(execFile);
const HERE = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = resolve(HERE, "..");
const DIST_DIR = resolve(PKG_ROOT, "dist");
const TARBALLS_DIR = resolve(DIST_DIR, "tarballs");
const PACKAGES_DIR = resolve(DIST_DIR, "packages");
const VERSION = JSON.parse(readFileSync(resolve(PKG_ROOT, "package.json"), "utf8")).version;

const cwd = mkdtempSync(join(tmpdir(), "invar-icons-react-consumer-"));
const run = (cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });

function fixture(from, to = from) {
  const dest = join(cwd, "node_modules", to);
  rmSync(dest, { recursive: true, force: true });
  cpSync(resolve(PKG_ROOT, "node_modules", from), dest, { recursive: true });
}

async function checkTs(label, source, filename = "check.tsx", modes = ["NodeNext", "Bundler"]) {
  writeFileSync(join(cwd, filename), source);
  await Promise.all(
    modes.map(async (mode) => {
      await execFileAsync(
        resolve(PKG_ROOT, "node_modules/.bin/tsc"),
        [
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
          filename,
        ],
        { cwd },
      ).catch((error) => {
        console.error(`TS check failed (${label}, ${mode}, ${filename}):\n${error.stdout}\n${error.stderr}`);
        throw error;
      });
    }),
  );
  console.log(`TS strict OK: ${label} (${modes.join(" + ")})`);
}

try {
  // 0. Unit tests for cross-OS deterministic tar.mjs & publish.mjs validation
  {
    const sample = createDeterministicTgz([
      { path: "b.txt", content: "hello" },
      { path: "a.txt", content: "world" },
    ]);
    assert.equal(sample.tgz[9], 3, "Gzip OS header byte must be normalized to 3 (UNIX)");
    assert.throws(() => createDeterministicTgz([{ path: "../escape.txt", content: "x" }]), /Unsafe tar entry/);
    assert.throws(() => createDeterministicTgz([{ path: "/abs.txt", content: "x" }]), /Invalid tar entry/);
    assert.throws(
      () =>
        createDeterministicTgz([
          { path: "dup.txt", content: "1" },
          { path: "package/dup.txt", content: "2" },
        ]),
      /Duplicate tar entry/,
    );
    assert.throws(() => selectTargets(parseArgs(["--list", "--filter", "[unclosed"])), /Invalid --filter regex/);
    assert.throws(() => selectTargets(parseArgs(["--list", "--batch", "abc"])), /Invalid --batch format/);
    assert.throws(() => selectTargets(parseArgs(["--list", "--batch", "0:0"])), /Invalid --batch count/);
    assert.throws(() => selectTargets(parseArgs(["--list", "--filter", "^no-such-pkg$"])), /matched 0 packages/);
    console.log("tar.mjs & publish.mjs unit guards OK");
  }

  const allTgz = resolve(TARBALLS_DIR, `invar-icons-react-all-${VERSION}.tgz`);
  const plainTgz = resolve(TARBALLS_DIR, `invar-icons-react-round-outlined-radius-3-stroke-1.5-${VERSION}.tgz`);
  const midTgz = resolve(TARBALLS_DIR, `invar-icons-react-round-outlined-radius-2-stroke-1.5-${VERSION}.tgz`);
  const tonedTgz = resolve(TARBALLS_DIR, `invar-icons-react-round-toned-radius-3-stroke-2-${VERSION}.tgz`);
  const athleticTgz = resolve(TARBALLS_DIR, `invar-icons-react-cut-filled-radius-3-stroke-2-leaning-${VERSION}.tgz`);

  for (const p of [allTgz, plainTgz, midTgz, tonedTgz, athleticTgz]) {
    assert.ok(existsSync(p), `Missing tarball: ${p}. Run \`npm run build\` first.`);
  }

  // 0b. Negative tests for verifyTarball (secret leak, missing LICENSE, forbidden dotfile)
  {
    const baseEntries = readTgzEntries(plainTgz);
    const makeTempTgz = (mutator) => {
      const entries = [];
      for (const [p, b] of baseEntries.entries()) entries.push({ path: p, content: b });
      mutator(entries);
      const { tgz } = createDeterministicTgz(entries, 1);
      const outPath = join(cwd, `poison-${Math.random().toString(36).slice(2)}.tgz`);
      writeFileSync(outPath, tgz);
      return outPath;
    };
    const leaked = makeTempTgz((entries) => {
      const idx = entries.findIndex((e) => e.path === "package/index.mjs");
      const syntheticLeak = ["ghp", "_123456789012345678901234567890123456"].join("");
      entries[idx].content = Buffer.from(`// ${syntheticLeak}\n` + entries[idx].content.toString("utf8"));
    });
    assert.throws(
      () => verifyTarball(leaked, "@invar-icons-react/round-outlined-radius-3-stroke-1.5", VERSION, false),
      /Forbidden private marker/,
    );
    const missingLicense = makeTempTgz((entries) => {
      const idx = entries.findIndex((e) => e.path === "package/LICENSE");
      entries.splice(idx, 1);
    });
    assert.throws(
      () => verifyTarball(missingLicense, "@invar-icons-react/round-outlined-radius-3-stroke-1.5", VERSION, false),
      /missing required file: package\/LICENSE/,
    );
    const withDotfile = makeTempTgz((entries) => {
      entries.push({ path: "package/.npmrc", content: "legacy-peer-deps=true\n" });
    });
    assert.throws(
      () => verifyTarball(withDotfile, "@invar-icons-react/round-outlined-radius-3-stroke-1.5", VERSION, false),
      /forbidden dotfile/,
    );
    console.log("verifyTarball negative security checks OK");
  }

  // 1. In-memory .tgz vs `npm pack` content parity check
  const npmPackDir = mkdtempSync(join(tmpdir(), "npm-pack-parity-"));
  try {
    const packedDir = resolve(PACKAGES_DIR, "round-outlined-radius-3-stroke-1.5");
    assert.ok(existsSync(packedDir), "Missing unpacked dir for npm pack parity check");
    const [packMeta] = JSON.parse(
      execFileSync("npm", ["pack", "--silent", "--json", "--pack-destination", npmPackDir], {
        cwd: packedDir,
        maxBuffer: 32 * 1024 * 1024,
      }),
    );
    const npmTgz = join(npmPackDir, packMeta.filename);
    const memMap = readTgzEntries(plainTgz);
    const npmMap = readTgzEntries(npmTgz);
    assert.deepEqual([...memMap.keys()], [...npmMap.keys()], "In-memory .tgz file list must match npm pack 1:1");
    for (const [k, buf] of memMap.entries()) {
      assert.ok(buf.equals(npmMap.get(k)), `Byte mismatch between in-memory .tgz and npm pack for ${k}`);
    }
    console.log(`Tarball parity OK: ${memMap.size} files byte-for-byte identical to npm pack`);
  } finally {
    rmSync(npmPackDir, { recursive: true, force: true });
  }

  // 2. Install real tarballs into temp consumer workspace (including npm alias `invar-icons`, standalone safe!)
  writeFileSync(
    join(cwd, "package.json"),
    JSON.stringify(
      {
        private: true,
        type: "module",
        dependencies: {
          "@invar-icons-react/all": `file:${allTgz}`,
          "@invar-icons-react/round-outlined-radius-3-stroke-1.5": `file:${plainTgz}`,
          "@invar-icons-react/round-toned-radius-3-stroke-2": `file:${tonedTgz}`,
          "@invar-icons-react/cut-filled-radius-3-stroke-2-leaning": `file:${athleticTgz}`,
          "invar-icons": `file:${midTgz}`,
        },
      },
      null,
      2,
    ),
  );
  run("npm", "install", "--offline", "--legacy-peer-deps", "--no-audit", "--no-fund", "--ignore-scripts");

  fixture("csstype");

  // 3. Test React 18 and React 19 (ESM + CJS + SSR + a11y + masked/raw + toned + CSP + ref + size + color + alias + adversarial)
  const runtimeEsmTest = `
    import assert from "node:assert/strict";
    import { createElement as h, createRef } from "react";
    import { renderToStaticMarkup as render } from "react-dom/server";
    import {
      IconHome,
      IconHomeDefault,
      IconScale3d,
      IconClock24,
      InvarIcon,
      InvarIconBase,
      invarIcons,
    } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5";
    import IconHomeSub, { IconHome as IconHomeSubNamed } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5/IconHome";
    import { InvarIcon as InvarIconSub } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5/InvarIcon";
    import { InvarIconBase as BaseSub } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5/InvarIconBase";
    import * as iconsSubMod from "@invar-icons-react/round-outlined-radius-3-stroke-1.5/icons";
    import iconsIndex from "@invar-icons-react/round-outlined-radius-3-stroke-1.5/icons-index.json" with { type: "json" };
    import { IconHome as TonedHome } from "@invar-icons-react/round-toned-radius-3-stroke-2";
    import { IconArrowRight as AthleticArrow } from "@invar-icons-react/cut-filled-radius-3-stroke-2-leaning";
    import { IconHome as AliasHome } from "invar-icons";
    import {
      IconHome as AllHome,
      IconHomeDefault as AllHomeDefault,
      InvarIcon as AllInvarIcon,
      VARIANTS,
      MANNERS,
      resolveStyle,
    } from "@invar-icons-react/all";
    import { IconBell as AllBellSub } from "@invar-icons-react/all/IconBell";

    assert.equal(IconHome, IconHomeDefault);
    assert.equal(IconHome, IconHomeSub);
    assert.equal(IconHome, IconHomeSubNamed);
    assert.equal(AllHome, AllHomeDefault);
    assert.equal(InvarIcon, InvarIconSub);
    assert.equal(InvarIconBase, BaseSub);
    assert.equal(invarIcons, iconsSubMod.invarIcons);
    assert.deepEqual(Object.keys(iconsSubMod).sort(), ["default", "invarIcons"], "icons subpath must NOT leak internal symbols");
    assert.ok(Object.isFrozen(invarIcons), "invarIcons must be frozen");
    assert.equal(IconHome.displayName, "IconHome");
    assert.equal(IconHome.iconName, "home");
    assert.equal(VARIANTS.length, 144);
    assert.equal(Object.keys(MANNERS).length, 6);
    assert.equal(resolveStyle({ manner: "technical" }).slug, "cut-toned-radius-2-stroke-1");
    assert.equal(iconsIndex.package, "@invar-icons-react/round-outlined-radius-3-stroke-1.5");
    assert.ok(iconsIndex.totalIcons >= 2400);

    // Blocked internal subpaths MUST reject
    for (const blocked of [
      "@invar-icons-react/all/_internal/svg",
      "@invar-icons-react/all/engine",
      "@invar-icons-react/all/data/home",
      "@invar-icons-react/round-outlined-radius-3-stroke-1.5/_internal/table",
    ]) {
      await assert.rejects(() => import(blocked), /ERR_PACKAGE_PATH_NOT_EXPORTED/);
    }

    // Default render: masked mode, Strict CSP (ZERO inline style=), explicit #fff ink inside mask (immune to svg * { color: #000 })
    const defSvg = render(h(IconHome, { ref: createRef() }));
    assert.match(defSvg, /width="24px"/);
    assert.match(defSvg, /height="24px"/);
    assert.match(defSvg, /viewBox="0 0 24 24"/);
    assert.match(defSvg, /aria-hidden="true"/);
    assert.doesNotMatch(defSvg, /role=/);
    assert.doesNotMatch(defSvg, /<title>/);
    assert.doesNotMatch(defSvg, /style=/, "Default SVG + mask must emit ZERO inline style for Strict CSP");
    assert.match(defSvg, /<mask id="iv-round-outlined-radius-3-stroke-1_x2e_5-home-[A-Za-z0-9_-]+" maskUnits="userSpaceOnUse"/);
    assert.match(defSvg, /<rect width="24" height="24" fill="#000" stroke="none"><\\/rect>/);
    assert.match(defSvg, /<rect width="24" height="24" fill="currentColor" stroke="none" mask="url\\(#/);
    assert.match(defSvg, /<g fill="none"><path[^>]*fill="none"[^>]*stroke="#fff"/);
    assert.doesNotMatch(defSvg.match(/<mask[\\s\\S]*?<\\/mask>/)[0], /currentColor/, "Mask internals must use #fff, not currentColor");

    // maskId={undefined} / "" / "   " must NOT drop <mask> (which would leave invisible #fff paths); undefined svg attrs must not wipe defaults
    for (const badMask of [undefined, "", "   "]) {
      for (const el of [
        h(IconHome, { maskId: badMask, width: undefined, height: undefined, viewBox: undefined, fill: undefined }),
        h(InvarIcon, { name: "IconHome", maskId: badMask, width: undefined, height: undefined, viewBox: undefined }),
        h(AllHome, { maskId: badMask, width: undefined, height: undefined, viewBox: undefined }),
      ]) {
        const out = render(el);
        assert.match(out, /<mask id="iv-[^"]+"/, "Empty/undefined maskId must preserve default mask");
        assert.match(out, /width="24px" height="24px" viewBox="0 0 24 24" fill="none"/, "undefined spread attrs must not wipe defaults");
      }
    }

    // Digit-containing icons: <InvarIcon> maskId base matches static component maskId base
    const scaleStatic = render(h(IconScale3d)).match(/<mask id="([^"]+)"/)[1];
    const scaleDyn = render(h(InvarIcon, { name: "IconScale3d" })).match(/<mask id="([^"]+)"/)[1];
    assert.ok(scaleStatic.startsWith("iv-round-outlined-radius-3-stroke-1_x2e_5-scale-3d-"), scaleStatic);
    assert.ok(scaleDyn.startsWith("iv-round-outlined-radius-3-stroke-1_x2e_5-scale-3d-"), scaleDyn);
    const clockStatic = render(h(IconClock24)).match(/<mask id="([^"]+)"/)[1];
    const clockDyn = render(h(InvarIcon, { name: "IconClock24" })).match(/<mask id="([^"]+)"/)[1];
    assert.ok(clockStatic.startsWith("iv-round-outlined-radius-3-stroke-1_x2e_5-clock-24-"), clockStatic);
    assert.ok(clockDyn.startsWith("iv-round-outlined-radius-3-stroke-1_x2e_5-clock-24-"), clockDyn);

    // Raw mode: no <mask>, stroked paths carry fill="none" and stroke="currentColor"
    const rawSvg = render(h(IconHome, { mode: "raw" }));
    assert.doesNotMatch(rawSvg, /<mask/);
    assert.match(rawSvg, /<path[^>]*fill="none"[^>]*stroke="currentColor"/);

    // Strict CSP for color prop without style: emits native SVG color="red" with ZERO style= attribute!
    const colorOnlySvg = render(h(IconHome, { color: "red" }));
    assert.match(colorOnlySvg, /<svg[^>]*color="red"/);
    assert.doesNotMatch(colorOnlySvg, /style=/, "color prop without style must NOT emit inline style=");
    // Color + style merge: style.color overrides color prop
    assert.match(render(h(IconHome, { color: "red", style: { color: "blue", margin: 2 } })), /color:blue/);

    // Toned icon: opacity preserved inside mask, zero inline style
    const tonedSvg = render(h(TonedHome));
    assert.match(tonedSvg, /<mask /);
    assert.match(tonedSvg, /opacity="/);
    assert.doesNotMatch(tonedSvg, /style=/);

    // Athletic icon & alias package
    assert.match(render(h(AthleticArrow)), /fill="#fff"/);
    assert.match(render(h(AliasHome)), /<mask /);

    // Size handling including extreme numeric sizes
    assert.match(render(h(IconHome, { size: 20 })), /width="20px" height="20px"/);
    assert.match(render(h(IconHome, { size: "1.5rem" })), /width="1.5rem" height="1.5rem"/);
    assert.match(render(h(IconHome, { size: "100%" })), /width="100%" height="100%"/);
    for (const bad of [0, -1, 0.00001, NaN, Infinity, 1e25, Number.MAX_VALUE, "", "   ", null, {}]) {
      assert.match(render(h(IconHome, { size: bad })), /width="24px" height="24px"/);
    }
    for (const extreme of [0.005, 2000, 1e25, Number.MAX_VALUE]) {
      const out = render(h(AllHome, { size: extreme }));
      assert.match(out, /viewBox="0 0 24 24"/, "Out-of-range numeric size must use canonical 24x24 viewBox");
      assert.doesNotMatch(out, /Infinity|NaN/, "Paths must never contain Infinity or NaN");
    }

    // Internal props defaultLabel & viewBoxSize cannot be overwritten by caller spread
    const injectedStatic = render(h(IconHome, { ariaHidden: false, defaultLabel: "HACKED", viewBoxSize: 999 }));
    assert.match(injectedStatic, /viewBox="0 0 24 24"/);
    assert.match(injectedStatic, /<title>Home<\\/title>/);
    const injectedAll = render(h(AllHome, { ariaHidden: false, defaultLabel: "HACKED", viewBoxSize: 999 }));
    assert.match(injectedAll, /viewBox="0 0 24 24"/);
    assert.match(injectedAll, /<title>Home<\\/title>/);

    // Accessibility rules (no Chromium AX double-announcement)
    const withTitle = render(h(IconHome, { title: "Go Home" }));
    assert.doesNotMatch(withTitle, /aria-hidden/);
    assert.match(withTitle, /role="img"/);
    assert.match(withTitle, /<title>Go Home<\\/title>/);

    const withAriaLabel = render(h(IconHome, { "aria-label": "Home" }));
    assert.doesNotMatch(withAriaLabel, /aria-hidden/);
    assert.match(withAriaLabel, /role="img"/);
    assert.doesNotMatch(withAriaLabel, /<title>/);

    const unhiddenDefault = render(h(IconHome, { ariaHidden: false }));
    assert.match(unhiddenDefault, /aria-hidden="false"/);
    assert.match(unhiddenDefault, /role="img"/);
    assert.match(unhiddenDefault, /<title>Home<\\/title>/);

    const unhiddenWithAriaLabel = render(h(IconHome, { ariaHidden: false, "aria-label": "Dashboard" }));
    assert.match(unhiddenWithAriaLabel, /aria-hidden="false"/);
    assert.match(unhiddenWithAriaLabel, /role="img"/);
    assert.doesNotMatch(unhiddenWithAriaLabel, /<title>/);

    const explicitHiddenOverridesTitle = render(h(IconHome, { "aria-hidden": true, title: "Ignored" }));
    assert.match(explicitHiddenOverridesTitle, /aria-hidden="true"/);
    assert.doesNotMatch(explicitHiddenOverridesTitle, /role=/);
    assert.doesNotMatch(explicitHiddenOverridesTitle, /<title>/);

    // invarIcons metadata & explicit stroke attrs
    assert.equal(invarIcons.IconHome.title, "Home");
    assert.ok(invarIcons.IconHome.category.length > 0);
    assert.match(invarIcons.IconHome.svg, /fill="none" stroke="currentColor" stroke-width="[0-9.]+" stroke-linecap="round" stroke-linejoin="round"/);

    // Adversarial inputs: Object.create(null), Symbol(), bounded _warned cap (64) in dev & prod
    const warnings = [];
    const origWarn = console.warn;
    console.warn = (m) => warnings.push(String(m));
    try {
      assert.equal(render(h(InvarIcon, { name: Object.create(null) })), "");
      assert.equal(render(h(InvarIcon, { name: Symbol("x") })), "");
      assert.equal(render(h(AllInvarIcon, { name: Object.create(null) })), "");
      assert.equal(render(h(AllHome, { join: Object.create(null) })), "");
      assert.equal(render(h(AllHome, { join: Symbol("s") })), "");
      // Flood 100 distinct unknown names -> cap at 64 warnings
      const beforeFlood = warnings.length;
      for (let i = 0; i < 100; i++) {
        render(h(InvarIcon, { name: "IconFake_" + i }));
      }
      assert.ok(warnings.length - beforeFlood <= 64, "Static InvarIcon warnings must cap at 64");

      // In production, zero warnings and zero throw on Object.create(null)
      process.env.NODE_ENV = "production";
      const beforeProd = warnings.length;
      assert.equal(render(h(InvarIcon, { name: Object.create(null) })), "");
      assert.equal(render(h(AllHome, { join: Object.create(null) })), "");
      assert.equal(warnings.length, beforeProd, "No warnings in NODE_ENV=production");
    } finally {
      delete process.env.NODE_ENV;
      console.warn = origWarn;
    }

    // @invar-icons-react/all optical size & CSS string size
    assert.match(render(h(AllHome, { size: 16 })), /width="16px" height="16px" viewBox="0 0 16 16"/);
    assert.match(render(h(AllHome, { size: "1.5rem" })), /width="1.5rem" height="1.5rem" viewBox="0 0 24 24"/);
    assert.match(render(h(AllBellSub, { manner: "athletic", size: 20 })), /viewBox="0 0 20 20"/);
    assert.match(render(h(AllInvarIcon, { name: "IconHome", manner: "playful" })), /opacity="/);
  `;

  const runtimeCjsTest = `
    const assert = require("node:assert/strict");
    const React = require("react");
    const { renderToStaticMarkup } = require("react-dom/server");
    const pkg = require("@invar-icons-react/round-outlined-radius-3-stroke-1.5");
    const sub = require("@invar-icons-react/round-outlined-radius-3-stroke-1.5/IconHome");
    const all = require("@invar-icons-react/all");
    const allSub = require("@invar-icons-react/all/IconHome");
    assert.equal(pkg.IconHome, sub.IconHome);
    assert.equal(pkg.IconHome, sub.default);
    // Verify self-caching CJS getter replaces getter with own value descriptor
    const desc = Object.getOwnPropertyDescriptor(pkg, "IconHome");
    assert.equal(typeof desc.get, "undefined", "CJS _lazy getter should self-cache after first access");
    assert.equal(all.IconHome, allSub.IconHome);
    assert.match(renderToStaticMarkup(React.createElement(pkg.IconHome)), /<mask /);
    assert.match(renderToStaticMarkup(React.createElement(pkg.InvarIcon, { name: "IconHome" })), /<mask /);
    assert.match(renderToStaticMarkup(React.createElement(all.IconHome, { manner: "technical" })), /<mask /);
    assert.match(renderToStaticMarkup(React.createElement(all.InvarIcon, { name: "IconHome", manner: "playful" })), /<mask /);
  `;

  const tsEsmTest = `
    import { createRef } from "react";
    import {
      IconHome,
      IconHomeDefault,
      InvarIcon,
      invarIcons,
      type InvarIconBaseProps,
      type InvarIconName,
    } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5";
    import IconHomeSub from "@invar-icons-react/round-outlined-radius-3-stroke-1.5/IconHome";
    import { IconHome as AliasHome } from "invar-icons";
    import {
      IconHome as AllHome,
      IconHomeDefault as AllHomeDefault,
      InvarIcon as AllInvarIcon,
      type AllIconProps,
      type InvarIconJoin,
      type InvarIconManner,
    } from "@invar-icons-react/all";

    const ref = createRef<SVGSVGElement>();
    const baseProps: InvarIconBaseProps = { size: "1.5rem", color: "#000", mode: "masked", ariaHidden: false };
    const name: InvarIconName = "IconHome";
    const entry = invarIcons[name];
    const _svg: string = entry.svg;

    const a = <IconHome {...baseProps} ref={ref} />;
    const aDef = <IconHomeDefault size={20} />;
    const b = <IconHomeSub size={20} title="Home" />;
    const c = <InvarIcon name="IconHome" mode="raw" />;
    const d = <AliasHome size={16} />;

    // Numeric AND string stroke values on @invar-icons-react/all
    const ok1 = <AllHome join="square" radius="0" stroke={1} fill="outlined" />;
    const ok2 = <AllHome join="cut" radius={2} stroke={1.5} fill="toned" stance="leaning" />;
    const ok3 = <AllHome join="round" radius={3} stroke={2} manner="playful" />;
    const ok4 = <AllHomeDefault stroke={1.5} manner="technical" radius={2} />;
    const ok5 = <AllInvarIcon name="IconArrowRight" manner="athletic" stroke={2} size={20} />;
    const _p: AllIconProps = { join: "cut", radius: "3", stroke: 1.5 };

    // Dynamic union props (InvarIconManner / InvarIconJoin) must compile when safe, and reject unsafe radius
    const dm: InvarIconManner = (Math.random() > 0.5 ? "plain" : "technical");
    const dj: InvarIconJoin = (Math.random() > 0.5 ? "round" : "square");
    const dyn1 = <AllHome manner={dm} />;
    const dyn2 = <AllHome manner={dm} radius={2} />;
    const dyn3 = <AllHome join={dj} />;
    const dyn4 = <AllHome join={dj} manner={dm} />;

    // @ts-expect-error square join only allows radius 0
    const bad1 = <AllHome join="square" radius="2" />;
    // @ts-expect-error square join rejects numeric radius 1
    const bad2 = <AllHome join="square" radius={1} />;
    // @ts-expect-error cut join forbids radius 0
    const bad3 = <AllHome join="cut" radius="0" />;
    // @ts-expect-error cut join forbids numeric radius 0
    const bad4 = <AllHome join="cut" radius={0} />;
    // @ts-expect-error technical manner uses cut join and forbids radius 0
    const bad5 = <AllHome manner="technical" radius={0} />;
    // @ts-expect-error athletic manner uses cut join and forbids radius "0"
    const bad6 = <AllHome manner="athletic" radius="0" />;
    // @ts-expect-error dynamic manner may be technical/athletic (cut) so radius 0 is forbidden
    const bad7 = <AllHome manner={dm} radius={0} />;
    // @ts-expect-error dynamic join may be square so radius 2 is forbidden
    const bad8 = <AllHome join={dj} radius={2} />;
    // @ts-expect-error invalid icon name on InvarIcon
    const bad9 = <InvarIcon name="IconNotReal" />;

    void [_svg, a, aDef, b, c, d, ok1, ok2, ok3, ok4, ok5, _p, dyn1, dyn2, dyn3, dyn4, bad1, bad2, bad3, bad4, bad5, bad6, bad7, bad8, bad9];
  `;

  const tsCjsTest = `
    import pkg = require("@invar-icons-react/round-outlined-radius-3-stroke-1.5");
    import allPkg = require("@invar-icons-react/all");
    const _e1 = pkg.IconHome;
    const _e2 = pkg.IconHomeDefault;
    const _e3 = allPkg.IconHome;
    const _e4: allPkg.AllIconProps = { stroke: 1.5, join: "round", radius: 2 };
    void [_e1, _e2, _e3, _e4];
  `;

  for (const major of [18, 19]) {
    const suffix = major === 18 ? "18" : "";
    fixture("react" + suffix, "react");
    fixture("react-dom" + suffix, "react-dom");
    fixture(major === 18 ? "types-react18" : "@types/react", "@types/react");
    if (major === 18) fixture("@types/prop-types");
    fixture("scheduler");
    run("node", "--input-type=module", "-e", runtimeEsmTest);
    run("node", "-e", runtimeCjsTest);
    await checkTs(`React ${major} ESM`, tsEsmTest, "check.tsx", ["NodeNext", "Bundler"]);
    await checkTs(`React ${major} CJS`, tsCjsTest, "check-cjs.cts", ["NodeNext"]);
    console.log(`React ${major} ESM + CJS + SSR + a11y + CSP + adversarial OK`);
  }

  // 4. Real React 19 RSC (--conditions=react-server): verify React.useId() produces 5/5 unique mask IDs across 4 packages
  run(
    "node",
    "--conditions=react-server",
    "--input-type=module",
    "-e",
    `
    import assert from "node:assert/strict";
    import * as React from "react";
    import { IconHome as PlainHome } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5";
    import { IconHome as TonedHome } from "@invar-icons-react/round-toned-radius-3-stroke-2";
    import { IconHome as AliasHome } from "invar-icons";
    import { IconHome as AllHome } from "@invar-icons-react/all";

    assert.equal(typeof React.Component, "undefined", "Expected react-server condition without React.Component");
    assert.equal(typeof React.useId, "function", "Expected React 19 react-server to expose React.useId");

    // Install React 19 Flight server hook dispatcher to prove InvarIconBase calls native React.useId() in RSC
    let useIdCalls = 0;
    const internals = React.__SERVER_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    internals.H = { useId: () => ":R" + (++useIdCalls) + ":" };
    try {
      const renderIconMaskId = (Comp, props = {}) => {
        const baseEl = Comp.type.render(props, null);
        const svgEl = baseEl.type.render(baseEl.props, null);
        assert.equal(svgEl.type, "svg");
        const maskEl = svgEl.props.children[1][0];
        assert.equal(maskEl.type, "mask");
        return maskEl.props.id;
      };
      const ids = [
        renderIconMaskId(PlainHome),
        renderIconMaskId(PlainHome),
        renderIconMaskId(TonedHome),
        renderIconMaskId(AliasHome),
        renderIconMaskId(AllHome),
      ];
      assert.equal(useIdCalls, 5, "Expected React.useId() to be called 5/5 times in RSC");
      assert.equal(new Set(ids).size, 5, "All 5 RSC mask IDs must be unique: " + ids.join(", "));
      console.log("React 19 RSC (--conditions=react-server) 5/5 unique useId() mask IDs OK:", ids.join(", "));
    } finally {
      internals.H = null;
    }
    `,
  );

  // 5. Multi-package React 16/17 fallback (no useId, has Component): verify distinct SSR + post-mount mask IDs across 2 packages
  const legacyDir = mkdtempSync(join(tmpdir(), "react16-fallback-"));
  try {
    writeFileSync(join(legacyDir, "package.json"), '{"private":true,"type":"module"}');
    const mockReactDir = join(legacyDir, "node_modules/react");
    cpSync(resolve(PKG_ROOT, "node_modules/react"), mockReactDir, { recursive: true });
    writeFileSync(
      join(mockReactDir, "index.js"),
      `
      "use strict";
      class Component {
        constructor(props) { this.props = props; this.state = {}; }
        setState(next) { this.state = Object.assign({}, this.state, typeof next === "function" ? next(this.state) : next); }
      }
      function createElement(type, props, ...children) {
        return { type, props: Object.assign({}, props, children.length ? { children: children.length === 1 ? children[0] : children } : {}) };
      }
      function forwardRef(render) { return { $$typeof: Symbol.for("react.forward_ref"), render }; }
      function memo(type) { return { $$typeof: Symbol.for("react.memo"), type }; }
      exports.Component = Component;
      exports.createElement = createElement;
      exports.forwardRef = forwardRef;
      exports.memo = memo;
      `,
    );
    writeFileSync(join(mockReactDir, "package.json"), JSON.stringify({ name: "react", version: "17.0.2", main: "index.js" }));
    for (const pkgName of [
      "@invar-icons-react/round-outlined-radius-3-stroke-1.5",
      "@invar-icons-react/round-toned-radius-3-stroke-2",
    ]) {
      cpSync(join(cwd, "node_modules", pkgName), join(legacyDir, "node_modules", pkgName), { recursive: true });
    }
    execFileSync(
      "node",
      [
        "-e",
        `
        const assert = require("node:assert/strict");
        const { IconHome: HomeA } = require("@invar-icons-react/round-outlined-radius-3-stroke-1.5");
        const { IconHome: HomeB } = require("@invar-icons-react/round-toned-radius-3-stroke-2");
        const mountOne = (Comp) => {
          const baseEl = Comp.type.render({}, null);
          const clsEl = baseEl.type.render(baseEl.props, null);
          const inst = new clsEl.type(clsEl.props);
          const ssrId = inst.render().props.children[1][0].props.id;
          inst.componentDidMount();
          const mountedId = inst.render().props.children[1][0].props.id;
          return { ssrId, mountedId };
        };
        const a = mountOne(HomeA);
        const b = mountOne(HomeB);
        assert.notEqual(a.ssrId, b.ssrId, "Two variant packages must have distinct SSR mask IDs");
        assert.notEqual(a.mountedId, b.mountedId, "Two variant packages must have distinct mounted mask IDs");
        assert.match(a.mountedId, /-legacy-1$/);
        assert.match(b.mountedId, /-legacy-2$/);
        console.log("React 16/17 multi-package LegacyMaskBase OK:", a.mountedId, b.mountedId);
        `,
      ],
      { cwd: legacyDir, stdio: "inherit" },
    );
  } finally {
    rmSync(legacyDir, { recursive: true, force: true });
  }

  // 6. esbuild 3-icon tree-shaking check (static <= 2.5 KB gzip, 0 B unused for both static and all)
  const staticBundle = await esbuild({
    stdin: {
      contents:
        'export { IconArrowRight, IconBell, IconSearch } from "@invar-icons-react/round-outlined-radius-3-stroke-1.5";',
      resolveDir: cwd,
    },
    bundle: true,
    minify: true,
    format: "esm",
    external: ["react"],
    write: false,
    metafile: true,
  });
  const staticBytes = staticBundle.outputFiles[0].contents;
  const staticGzip = gzipSync(staticBytes).length;
  console.log(`Tree-shake static 3 icons: minified=${staticBytes.length} B, gzip=${staticGzip} B`);
  assert.ok(staticGzip <= 2560, `Expected static 3-icon gzip <= 2560 B, got ${staticGzip} B`);
  const staticInputs = Object.entries(Object.values(staticBundle.metafile.outputs)[0].inputs)
    .filter(([, info]) => info.bytesInOutput > 0)
    .map(([p]) => p);
  const keptStaticIcons = staticInputs
    .filter((p) => /\/Icon[A-Z][A-Za-z0-9]*\/index\.mjs$/.test(p))
    .map((p) => p.split("/").slice(-2)[0])
    .sort();
  assert.deepEqual(keptStaticIcons, ["IconArrowRight", "IconBell", "IconSearch"]);
  assert.ok(!staticInputs.some((p) => p.includes("/icons/index.mjs")), "Static 3-icon bundle must not pull full icons table");
  assert.ok(!staticInputs.some((p) => p.includes("/_internal/table.mjs")), "Static 3-icon bundle must not pull internal table");

  const allBundle = await esbuild({
    stdin: {
      contents: 'export { IconArrowRight, IconBell, IconSearch } from "@invar-icons-react/all";',
      resolveDir: cwd,
    },
    bundle: true,
    minify: true,
    format: "esm",
    external: ["react"],
    write: false,
    metafile: true,
  });
  const allBytes = allBundle.outputFiles[0].contents;
  const allGzip = gzipSync(allBytes).length;
  console.log(`Tree-shake @invar-icons-react/all 3 icons: minified=${allBytes.length} B, gzip=${allGzip} B`);
  const allInputs = Object.entries(Object.values(allBundle.metafile.outputs)[0].inputs)
    .filter(([, info]) => info.bytesInOutput > 0)
    .map(([p]) => p);
  const keptAllData = allInputs
    .filter((p) => /\/data\/[^/]+\.mjs$/.test(p))
    .map((p) => p.split("/").pop())
    .sort();
  assert.deepEqual(keptAllData, ["arrow-right.mjs", "bell.mjs", "search.mjs"]);
  assert.ok(!allInputs.some((p) => p.includes("/InvarIcon/index.mjs")), "All 3-icon bundle must not pull dynamic InvarIcon table");

  // 6b. Real bundled CJS runtime execution test (Node CJS + Browser IIFE via esbuild)
  const cjsBundleEntry = `
    const assert = require("node:assert/strict");
    const React = require("react");
    const { renderToStaticMarkup } = require("react-dom/server");
    const { IconHome, IconHomeDefault, InvarIcon } = require("@invar-icons-react/round-outlined-radius-3-stroke-1.5");
    const { IconHome: AllHome, InvarIcon: AllInvarIcon } = require("@invar-icons-react/all");
    const out1 = renderToStaticMarkup(React.createElement(IconHome));
    const out2 = renderToStaticMarkup(React.createElement(IconHomeDefault));
    const out3 = renderToStaticMarkup(React.createElement(InvarIcon, { name: "IconHome" }));
    const out4 = renderToStaticMarkup(React.createElement(AllHome, { manner: "technical" }));
    const out5 = renderToStaticMarkup(React.createElement(AllInvarIcon, { name: "IconHome", manner: "playful" }));
    for (const [label, html] of [["IconHome", out1], ["IconHomeDefault", out2], ["InvarIcon", out3], ["AllHome", out4], ["AllInvarIcon", out5]]) {
      assert.match(html, /<svg[^>]*viewBox="0 0 24 24"/, label + " missing <svg>");
      assert.match(html, /<mask id="iv-/, label + " missing <mask>");
    }
  `;
  const nodeCjsOut = await esbuild({
    stdin: { contents: cjsBundleEntry, resolveDir: cwd, loader: "js" },
    bundle: true,
    platform: "node",
    format: "cjs",
    external: ["react", "react-dom/server", "node:assert/strict"],
    write: false,
  });
  const nodeCjsFile = join(cwd, "bundled-cjs-node.cjs");
  writeFileSync(nodeCjsFile, nodeCjsOut.outputFiles[0].contents);
  run("node", nodeCjsFile);

  const browserIifeEntry = `
    const React = globalThis.__REACT__;
    const { renderToStaticMarkup } = globalThis.__REACT_DOM_SERVER__;
    const { IconHome, IconHomeDefault, InvarIcon } = require("@invar-icons-react/round-outlined-radius-3-stroke-1.5");
    const { IconHome: AllHome, InvarIcon: AllInvarIcon } = require("@invar-icons-react/all");
    globalThis.__IIFE_RESULTS__ = [
      renderToStaticMarkup(React.createElement(IconHome)),
      renderToStaticMarkup(React.createElement(IconHomeDefault)),
      renderToStaticMarkup(React.createElement(InvarIcon, { name: "IconHome" })),
      renderToStaticMarkup(React.createElement(AllHome, { manner: "technical" })),
      renderToStaticMarkup(React.createElement(AllInvarIcon, { name: "IconHome", manner: "playful" })),
    ];
  `;
  const browserIifeOut = await esbuild({
    stdin: { contents: browserIifeEntry, resolveDir: cwd, loader: "js" },
    bundle: true,
    platform: "browser",
    format: "iife",
    external: ["react"],
    plugins: [
      {
        name: "global-react",
        setup(build) {
          build.onResolve({ filter: /^react$/ }, () => ({ path: "react", namespace: "global-react" }));
          build.onLoad({ filter: /.*/, namespace: "global-react" }, () => ({
            contents: "module.exports = globalThis.__REACT__;",
            loader: "js",
          }));
        },
      },
    ],
    write: false,
  });
  const browserIifeFile = join(cwd, "bundled-browser-iife.js");
  writeFileSync(browserIifeFile, browserIifeOut.outputFiles[0].contents);
  run(
    "node",
    "-e",
    `
    const assert = require("node:assert/strict");
    globalThis.__REACT__ = require("react");
    globalThis.__REACT_DOM_SERVER__ = require("react-dom/server");
    require(${JSON.stringify(browserIifeFile)});
    assert.equal(globalThis.__IIFE_RESULTS__.length, 5);
    for (const html of globalThis.__IIFE_RESULTS__) {
      assert.match(html, /<svg[^>]*viewBox="0 0 24 24"/);
      assert.match(html, /<mask id="iv-/);
    }
    `,
  );
  console.log("Bundled CJS (Node CJS + Browser IIFE) esbuild runtime OK");

  // 7. Offline npm publish --dry-run & --trust --dry-run (0-network) checks
  execFileSync(
    process.execPath,
    [
      resolve(PKG_ROOT, "scripts/publish.mjs"),
      "--publish",
      "--dry-run",
      "--no-build",
      "--filter",
      "^@invar-icons-react/(all|round-outlined-radius-3-stroke-1\\.5)$",
    ],
    { cwd: PKG_ROOT, stdio: "inherit" },
  );
  const trustDryOut = execFileSync(
    process.execPath,
    [resolve(PKG_ROOT, "scripts/publish.mjs"), "--trust", "--dry-run", "--batch", "3"],
    {
      cwd: PKG_ROOT,
      encoding: "utf8",
      env: { ...process.env, npm_config_registry: "http://127.0.0.1:1" },
    },
  );
  assert.match(trustDryOut, /Trust complete: bound=0 dryRun=3 skipped=0/);

  // 8. Local HTTP stub tests: libnpmpublish + OIDC exchange + 503 retry + 403 no-retry + 409 false-skip vs true-skip
  let stubScenario = "oidc";
  let putCounts = new Map();
  let oidcTokenRequests = 0;
  let oidcExchangeRequests = 0;
  const publishedSet = new Set();

  const stubServer = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    // Mock GitHub Actions OIDC JWT endpoint
    if (url.pathname === "/gh-oidc") {
      oidcTokenRequests++;
      assert.equal(req.headers.authorization, "Bearer gh-req-secret");
      assert.equal(url.searchParams.get("audience"), "npm:127.0.0.1");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ value: "mock-gh-oidc-jwt" }));
      return;
    }
    // Mock npm OIDC token exchange endpoint (exact npm CLI npa().escapedName path: literal @ + lowercase %2f)
    if (req.method === "POST" && url.pathname.startsWith("/-/npm/v1/oidc/token/exchange/package/")) {
      oidcExchangeRequests++;
      assert.equal(url.pathname, "/-/npm/v1/oidc/token/exchange/package/@invar-icons-react%2fall");
      assert.equal(req.headers.authorization, "Bearer mock-gh-oidc-jwt");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ token: "mock-npm-oidc-token" }));
      return;
    }
    // Registry GET package/version check
    if (req.method === "GET") {
      const key = decodeURIComponent(url.pathname);
      if ((stubScenario === "409-true-skip" || stubScenario === "403-already-published") && putCounts.get(key) >= 1) {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ name: key, version: VERSION }));
        return;
      }
      if (publishedSet.has(key)) {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ name: key, version: VERSION }));
      } else {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Not found" }));
      }
      return;
    }
    // Registry PUT publish
    if (req.method === "PUT") {
      const chunks = [];
      req.on("data", (chunk) => {
        if (stubScenario === "oidc") chunks.push(chunk);
      });
      req.on("end", () => {
        const pkgPath = decodeURIComponent(url.pathname);
        const key = `${pkgPath}/${VERSION}`;
        const count = (putCounts.get(key) ?? 0) + 1;
        putCounts.set(key, count);

        if (stubScenario === "oidc") {
          assert.equal(req.headers.authorization, "Bearer mock-npm-oidc-token");
          const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          const ver = body.versions?.[VERSION];
          assert.ok(ver, "PUT body missing versions[VERSION]");
          assert.ok(typeof ver.readme === "string" && ver.readme.includes("# @invar-icons-react/all"), "PUT body missing populated readme");
          assert.equal(ver.readmeFilename, "README.md", "PUT body missing readmeFilename");
          assert.ok(typeof ver.dist?.integrity === "string" && ver.dist.integrity.startsWith("sha512-"), "PUT body missing sha512 integrity");
          assert.ok(Object.keys(body._attachments ?? {}).length > 0, "PUT body missing _attachments");
          publishedSet.add(key);
          res.writeHead(200, { "content-type": "application/json" });
          res.end(JSON.stringify({ ok: true }));
        } else if (stubScenario === "503-retry") {
          if (count === 1) {
            res.writeHead(503, { "content-type": "application/json" });
            res.end(JSON.stringify({ error: "Service unavailable" }));
          } else {
            publishedSet.add(key);
            res.writeHead(200, { "content-type": "application/json" });
            res.end(JSON.stringify({ ok: true }));
          }
        } else if (stubScenario === "403-no-retry") {
          res.writeHead(403, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: "Forbidden" }));
        } else if (stubScenario === "403-already-published") {
          res.writeHead(403, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: "You cannot publish over the previously published versions: " + VERSION }));
        } else if (stubScenario === "409-false-skip") {
          res.writeHead(409, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: "Failed to save packument" }));
        } else if (stubScenario === "409-true-skip") {
          res.writeHead(409, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: "cannot publish over the previously published versions" }));
        }
      });
      return;
    }
    res.writeHead(404);
    res.end();
  });

  await new Promise((r) => stubServer.listen(0, "127.0.0.1", r));
  const stubPort = stubServer.address().port;
  const stubRegistry = `http://127.0.0.1:${stubPort}/`;
  try {
    const runStubPublish = (extraArgs, extraEnv = {}) =>
      execFileAsync(
        process.execPath,
        [
          resolve(PKG_ROOT, "scripts/publish.mjs"),
          "--publish",
          "--no-build",
          "--filter",
          "^@invar-icons-react/all$",
          ...extraArgs,
        ],
        {
          cwd: PKG_ROOT,
          env: {
            ...process.env,
            npm_config_registry: stubRegistry,
            NODE_AUTH_TOKEN: "",
            NPM_TOKEN: "",
            ...extraEnv,
          },
        },
      );

    // 8a. OIDC exchange + libnpmpublish PUT
    stubScenario = "oidc";
    putCounts = new Map();
    publishedSet.clear();
    const oidcRes = await runStubPublish([], {
      GITHUB_ACTIONS: "true",
      ACTIONS_ID_TOKEN_REQUEST_URL: `http://127.0.0.1:${stubPort}/gh-oidc?foo=1`,
      ACTIONS_ID_TOKEN_REQUEST_TOKEN: "gh-req-secret",
    });
    assert.match(oidcRes.stdout, /Publish complete: published=1 skipped=0 remaining=0/);
    assert.equal(oidcTokenRequests, 1);
    assert.equal(oidcExchangeRequests, 1);

    // 8b. 503 transient retry succeeds on 2nd attempt
    stubScenario = "503-retry";
    putCounts = new Map();
    publishedSet.clear();
    const r503 = await runStubPublish(["--max-retries", "2", "--retry-base-ms", "50"], { NODE_AUTH_TOKEN: "stub-tok", GITHUB_ACTIONS: "" });
    assert.match(r503.stdout, /Publish complete: published=1 skipped=0 remaining=0/);
    assert.equal(putCounts.get(`/@invar-icons-react/all/${VERSION}`), 2);

    // 8c. 403 fails immediately with ZERO retries
    stubScenario = "403-no-retry";
    putCounts = new Map();
    publishedSet.clear();
    await assert.rejects(() =>
      runStubPublish(["--max-retries", "3", "--retry-base-ms", "50"], { NODE_AUTH_TOKEN: "stub-tok", GITHUB_ACTIONS: "" }),
    );
    assert.equal(putCounts.get(`/@invar-icons-react/all/${VERSION}`), 1, "403 must NEVER be retried");

    // 8d. 409 Failed to save packument (GET returns 404) MUST NOT silently skip!
    stubScenario = "409-false-skip";
    putCounts = new Map();
    publishedSet.clear();
    await assert.rejects(() =>
      runStubPublish(["--max-retries", "1", "--retry-base-ms", "50"], { NODE_AUTH_TOKEN: "stub-tok", GITHUB_ACTIONS: "" }),
    );
    assert.equal(putCounts.get(`/@invar-icons-react/all/${VERSION}`), 2, "409 with GET 404 must retry and fail, not skip");

    // 8e. 409 when GET returns 200 IS an idempotent skip
    stubScenario = "409-true-skip";
    putCounts = new Map();
    publishedSet.clear();
    const r409Skip = await runStubPublish(["--max-retries", "1"], { NODE_AUTH_TOKEN: "stub-tok", GITHUB_ACTIONS: "" });
    assert.match(r409Skip.stdout, /Publish complete: published=0 skipped=1 remaining=0/);

    // 8e2. 403 "cannot publish over the previously published versions" when GET returns 200 IS an idempotent skip
    stubScenario = "403-already-published";
    putCounts = new Map();
    publishedSet.clear();
    const r403Skip = await runStubPublish(["--max-retries", "1"], { NODE_AUTH_TOKEN: "stub-tok", GITHUB_ACTIONS: "" });
    assert.match(r403Skip.stdout, /Publish complete: published=0 skipped=1 remaining=0/);

    // 8f. Missing auth (no OIDC, no token, no .npmrc) fails fast before building/uploading
    stubScenario = "oidc";
    putCounts = new Map();
    publishedSet.clear();
    await assert.rejects(
      () =>
        runStubPublish([], {
          GITHUB_ACTIONS: "",
          ACTIONS_ID_TOKEN_REQUEST_URL: "",
          ACTIONS_ID_TOKEN_REQUEST_TOKEN: "",
          NODE_AUTH_TOKEN: "",
          NPM_TOKEN: "",
          npm_config_userconfig: join(cwd, "nonexistent.npmrc"),
          HOME: cwd,
        }),
      /No npm publish auth configured/,
    );
    assert.equal(putCounts.size, 0, "Missing auth must fail before any PUT upload");

    // 8g. Direct publish to registry.npmjs.org outside GitHub Actions is refused without --allow-local-publish
    await assert.rejects(
      () =>
        runStubPublish([], {
          npm_config_registry: "https://registry.npmjs.org/",
          GITHUB_ACTIONS: "",
          NODE_AUTH_TOKEN: "fake-token",
        }),
      /Refusing direct publish to registry\.npmjs\.org outside GitHub Actions without --allow-local-publish/,
    );

    console.log("Local HTTP stub publish (OIDC+readme + 503 retry + 403 no-retry/skip + 409 re-check + no-auth/local-guard + --trust --dry-run) OK");
  } finally {
    await new Promise((r) => stubServer.close(r));
  }

  console.log("test/consumer.mjs OK");
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
