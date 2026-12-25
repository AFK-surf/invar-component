import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../../..");
const PKG_ROOT = resolve(HERE, "..");

const CORNER_MAP = {
  R0Sharp: { corner: "r0-sharp", join: "square", radius: 0 },
  R0Round: { corner: "r0-round", join: "round", radius: 0 },
  R1: { corner: "r1", join: "round", radius: 1 },
  R2: { corner: "r2", join: "round", radius: 2 },
  R3: { corner: "r3", join: "round", radius: 3 },
  C1: { corner: "c1", join: "cut", radius: 1 },
  C2: { corner: "c2", join: "cut", radius: 2 },
  C3: { corner: "c3", join: "cut", radius: 3 },
};
const STROKE_MAP = { S1: 1, S1_5: 1.5, S2: 2 };
const FILL_MAP = { Outlined: "outlined", Filled: "filled", Toned: "toned" };
const STANCE_MAP = { Upright: "upright", Leaning: "leaning" };

function capture(source, pattern, label) {
  const m = source.match(pattern);
  if (!m) throw new Error(`Missing contract field ${label}: ${pattern}`);
  return m[1];
}

function extractBraceBlock(source, startRegex, label) {
  const m = source.match(startRegex);
  if (!m) throw new Error(`Missing block ${label}`);
  const openIdx = m.index + m[0].length - 1;
  let depth = 0;
  for (let i = openIdx; i < source.length; i++) {
    const ch = source[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return source.slice(openIdx + 1, i);
    }
  }
  throw new Error(`Unterminated block ${label}`);
}

function parsePionStringArray(source, fnName) {
  const re = new RegExp(
    `(?:pub\\s+)?fn\\s+${fnName}\\s*\\(\\s*\\)\\s*->\\s*Array\\s*\\[\\s*String\\s*\\]\\s*\\{\\s*([\\s\\S]*?)\\s*\\}`,
    "m",
  );
  const raw = capture(source, re, fnName)
    .replaceAll("\\u{40}", "@")
    .replace(/,\s*\]$/, "]");
  return JSON.parse(raw);
}

function parseEnumList(expr, enumPrefix) {
  const inner = expr.trim().replace(/^\[/, "").replace(/\]$/, "").trim();
  if (!inner) throw new Error(`Empty array expression for ${enumPrefix}`);
  return inner.split(",").map((part) => {
    const t = part.trim();
    const re = new RegExp(`^${enumPrefix}::([A-Za-z0-9_]+)$`);
    const m = t.match(re);
    if (!m) throw new Error(`Unexpected enum token ${t} (expected ${enumPrefix}::*)`);
    return m[1];
  });
}

function parseVariantStruct(body, label) {
  const field = (name, prefix) => {
    const re = new RegExp(`\\b${name}\\s*:\\s*${prefix}::([A-Za-z0-9_]+)`);
    const m = body.match(re);
    if (!m) throw new Error(`Missing ${name} in ${label}: ${body}`);
    return m[1];
  };
  const cornerKey = field("corner", "IconCorner");
  const strokeKey = field("stroke", "IconStroke");
  const fillKey = field("fill", "IconFill");
  const stanceKey = field("stance", "IconStance");
  const cm = CORNER_MAP[cornerKey];
  const stroke = STROKE_MAP[strokeKey];
  const fill = FILL_MAP[fillKey];
  const stance = STANCE_MAP[stanceKey];
  if (!cm || stroke === undefined || !fill || !stance) {
    throw new Error(`Invalid variant struct fields in ${label}`);
  }
  const slug = `${cm.join}-${fill}-radius-${cm.radius}-stroke-${stroke}${stance === "leaning" ? "-leaning" : ""}`;
  return { ...cm, fill, stroke, stance, slug };
}

function evalSimpleRatio(expr, label) {
  const t = expr.trim();
  const div = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (div) return Number(div[1]) / Number(div[2]);
  const num = t.match(/^(\d+(?:\.\d+)?)$/);
  if (num) return Number(num[1]);
  throw new Error(`Unparseable weight expression in ${label}: ${expr}`);
}

/**
 * Parse `icon_variant.pion`, `icon_motion.pion`, and `list.pion` directly from source text
 * without hardcoding variant order or manner mappings.
 */
export function parsePionContract({ variantSrc, motionSrc, listSrc }) {
  // 1. Parse all 4 enums
  const enumCorners = capture(variantSrc, /pub enum IconCorner\s*\{([^}]+)\}/, "IconCorner")
    .trim()
    .split(/\s+/);
  assert.deepEqual(enumCorners, Object.keys(CORNER_MAP), "IconCorner enum changed in icon_variant.pion");

  const enumStrokes = capture(variantSrc, /pub enum IconStroke\s*\{([^}]+)\}/, "IconStroke")
    .trim()
    .split(/\s+/);
  assert.deepEqual(enumStrokes, Object.keys(STROKE_MAP), "IconStroke enum changed in icon_variant.pion");

  const enumFills = capture(variantSrc, /pub enum IconFill\s*\{([^}]+)\}/, "IconFill")
    .trim()
    .split(/\s+/);
  assert.deepEqual(enumFills, Object.keys(FILL_MAP), "IconFill enum changed in icon_variant.pion");

  const enumStances = capture(variantSrc, /pub enum IconStance\s*\{([^}]+)\}/, "IconStance")
    .trim()
    .split(/\s+/);
  assert.deepEqual(enumStances, Object.keys(STANCE_MAP), "IconStance enum changed in icon_variant.pion");

  // 2. Parse IconVariant::default()
  const defaultBody = extractBraceBlock(variantSrc, /pub fn IconVariant::default\s*\(\s*\)\s*->\s*IconVariant\s*\{/, "IconVariant::default");
  const defaultVariant = parseVariantStruct(defaultBody, "IconVariant::default");

  // 3. Parse IconVariant::weight() match arms and verify exact ratios
  const weightBody = extractBraceBlock(variantSrc, /pub fn IconVariant::weight\s*\([^)]*\)\s*->\s*Double\s*\{/, "IconVariant::weight");
  const weightMatchBody = extractBraceBlock(weightBody, /match\s+self\.stroke\s*\{/, "weight match");
  const weights = {};
  for (const arm of weightMatchBody.split(";").map((s) => s.trim()).filter(Boolean)) {
    const m = arm.match(/^(S1|S1_5|S2)\s*=>\s*(.+)$/);
    if (!m) throw new Error(`Unparseable IconVariant::weight arm: ${arm}`);
    weights[m[1]] = evalSimpleRatio(m[2], `weight ${m[1]}`);
  }
  assert.equal(Object.keys(weights).length, 3, "Expected 3 IconVariant::weight arms");
  assert.ok(Math.abs(weights.S1 - 2 / 3) < 1e-12, `Unexpected S1 weight: ${weights.S1}`);
  assert.ok(Math.abs(weights.S1_5 - 1.0) < 1e-12, `Unexpected S1_5 weight: ${weights.S1_5}`);
  assert.ok(Math.abs(weights.S2 - 4 / 3) < 1e-12, `Unexpected S2 weight: ${weights.S2}`);

  // 3b. Parse IconVariant::level() and verify exact match with CORNER_MAP radii
  const levelBody = extractBraceBlock(variantSrc, /pub fn IconVariant::level\s*\([^)]*\)\s*->\s*Int\s*\{/, "IconVariant::level");
  const levelMatchBody = extractBraceBlock(levelBody, /match\s+self\.corner\s*\{/, "level match");
  const cornerLevels = {};
  for (const arm of levelMatchBody.split(";").map((s) => s.trim()).filter(Boolean)) {
    const m = arm.match(/^([A-Za-z0-9_|\s]+)=>\s*(\d+)$/);
    if (!m) throw new Error(`Unparseable IconVariant::level arm: ${arm}`);
    const lvl = Number(m[2]);
    for (const c of m[1].split("|").map((s) => s.trim()).filter(Boolean)) {
      cornerLevels[c] = lvl;
    }
  }
  assert.equal(Object.keys(cornerLevels).length, Object.keys(CORNER_MAP).length, "Expected all 8 corners in IconVariant::level()");
  for (const [k, info] of Object.entries(CORNER_MAP)) {
    assert.equal(cornerLevels[k], info.radius, `IconVariant::level() mismatch for ${k}: ${cornerLevels[k]} != ${info.radius}`);
  }

  // 4. Parse IconVariant::look() mapping
  const lookBody = extractBraceBlock(variantSrc, /pub fn IconVariant::look\s*\([^)]*\)\s*->\s*invar_icons::InvarLook\s*\{/, "IconVariant::look");
  assert.match(lookBody, /R0Sharp\s*=>\s*invar_icons::InvarEdge::Hard/, "IconVariant::look missing R0Sharp => Hard");
  assert.match(lookBody, /C1\s*\|\s*C2\s*\|\s*C3\s*=>\s*invar_icons::InvarEdge::Bevel/, "IconVariant::look missing C1|C2|C3 => Bevel");
  assert.match(lookBody, /_\s*=>\s*invar_icons::InvarEdge::Round/, "IconVariant::look missing _ => Round");
  assert.match(lookBody, /Outlined\s*=>\s*invar_icons::InvarMass::Outline/, "IconVariant::look missing Outlined => Outline");
  assert.match(lookBody, /Filled\s*=>\s*invar_icons::InvarMass::Solid/, "IconVariant::look missing Filled => Solid");
  assert.match(lookBody, /Toned\s*=>\s*invar_icons::InvarMass::Toned/, "IconVariant::look missing Toned => Toned");
  assert.match(lookBody, /self\.stance\s*==\s*IconStance::Leaning/, "IconVariant::look missing Leaning check");

  // 5. Parse and evaluate `icon_variants()` directly from Pion source
  const variantsFnBody = extractBraceBlock(
    variantSrc,
    /pub fn icon_variants\s*\(\s*\)\s*->\s*Array\s*\[\s*IconVariant\s*\]\s*\{/,
    "icon_variants",
  );
  const cornerGroups = {
    round: parseEnumList(capture(variantsFnBody, /let\s+round\s*=\s*(\[[^\]]+\])/, "icon_variants round"), "IconCorner"),
    cut: parseEnumList(capture(variantsFnBody, /let\s+cut\s*=\s*(\[[^\]]+\])/, "icon_variants cut"), "IconCorner"),
  };
  const putBody = extractBraceBlock(variantsFnBody, /let\s+put\s*=\s*fn\s*\([^)]*\)\s*\{/, "icon_variants put");
  assert.doesNotMatch(putBody, /\bif\b/, "icon_variants put body must not contain conditional skips");
  const strokesOrder = parseEnumList(
    capture(putBody, /for\s+stroke\s+in\s*(\[[^\]]+\])/, "icon_variants stroke loop"),
    "IconStroke",
  );
  const putNormalized = putBody.replace(/\/\/[^\n]*/g, "").replace(/\s+/g, " ").trim();
  assert.match(
    putNormalized,
    /^for stroke in \[[^\]]+\] \{\s*for corner in corners \{\s*for fill in fills \{\s*out\.push\(IconVariant::\{\s*corner\s*,\s*stroke\s*,\s*fill\s*,\s*stance\s*\}\)\s*\}\s*\}\s*\}$/,
    `Unexpected nested loop or struct literal inside icon_variants() put: ${putNormalized}`,
  );

  // Extract statements after `let put = fn(...) { ... }` and before final `out`
  const putEndIdx = variantsFnBody.indexOf(putBody) + putBody.length + 1;
  const tailLines = variantsFnBody
    .slice(putEndIdx)
    .split("\n")
    .map((l) => l.replace(/\/\/.*$/, "").trim())
    .filter((l) => l.length > 0 && l !== "out");

  const pionVariants = [];
  const evalPut = (cornersKey, fillsExpr, stanceKey) => {
    const corners = cornerGroups[cornersKey];
    if (!corners) throw new Error(`Unknown corners group: ${cornersKey}`);
    const fills = parseEnumList(fillsExpr, "IconFill");
    const st = STANCE_MAP[stanceKey];
    if (!st) throw new Error(`Unknown stance: ${stanceKey}`);
    for (const s of strokesOrder) {
      const stroke = STROKE_MAP[s];
      for (const c of corners) {
        const cm = CORNER_MAP[c];
        for (const f of fills) {
          const fill = FILL_MAP[f];
          const slug = `${cm.join}-${fill}-radius-${cm.radius}-stroke-${stroke}${st === "leaning" ? "-leaning" : ""}`;
          pionVariants.push({ ...cm, fill, stroke, stance: st, slug });
        }
      }
    }
  };

  for (const line of tailLines) {
    const direct = line.match(/^put\s*\(\s*(round|cut)\s*,\s*(\[[^\]]+\])\s*,\s*IconStance::(Upright|Leaning)\s*\)$/);
    if (direct) {
      evalPut(direct[1], direct[2], direct[3]);
      continue;
    }
    const loop = line.match(
      /^for\s+corners\s+in\s*\[\s*([^\]]+)\s*\]\s*\{\s*put\s*\(\s*corners\s*,\s*(\[[^\]]+\])\s*,\s*IconStance::(Upright|Leaning)\s*\)\s*\}$/,
    );
    if (loop) {
      const groupNames = loop[1].split(",").map((g) => g.trim()).filter(Boolean);
      for (const g of groupNames) evalPut(g, loop[2], loop[3]);
      continue;
    }
    throw new Error(`Unparseable statement in icon_variants(): ${line}`);
  }

  // 6. Parse `icon_manners` list AND `IconManner::variant()` match arms directly from Pion source
  const mannersList = capture(variantSrc, /pub let icon_manners[^=]*=\s*\[([^\]]+)\]/, "icon_manners")
    .split(",")
    .map((s) => s.trim().split("::").pop().toLowerCase())
    .filter(Boolean);

  const mannerFnBody = extractBraceBlock(
    variantSrc,
    /pub fn IconManner::variant\s*\([^)]*\)\s*->\s*IconVariant\s*\{/,
    "IconManner::variant",
  );
  const mannerMatchBody = extractBraceBlock(mannerFnBody, /match\s+self\s*\{/, "IconManner::variant match");
  const pionManners = {};
  for (const rawLine of mannerMatchBody.split("\n")) {
    const line = rawLine.replace(/\/\/.*$/, "").trim();
    if (!line) continue;
    const arm = line.match(/^([A-Z][A-Za-z0-9_]*)\s*=>\s*(.+)$/);
    if (!arm) throw new Error(`Unparseable IconManner::variant arm: ${line}`);
    const key = arm[1].toLowerCase();
    const rhs = arm[2].trim();
    if (rhs === "IconVariant::default()") {
      pionManners[key] = defaultVariant;
    } else if (rhs.startsWith("{") && rhs.endsWith("}")) {
      pionManners[key] = parseVariantStruct(rhs, `IconManner::variant ${arm[1]}`);
    } else {
      throw new Error(`Unsupported IconManner::variant expression for ${arm[1]}: ${rhs}`);
    }
  }
  assert.deepEqual(Object.keys(pionManners), mannersList, "IconManner::variant arms mismatch icon_manners");

  // 7. Parse `icon_spins` (compatible with both `match name` and `match icon.name`)
  const spinsRaw = capture(
    motionSrc,
    /fn icon_spins\([^)]*\)\s*->\s*Bool\s*\{\s*match\s+(?:name|icon\.name)\s*\{\s*([^=]+)=>\s*true/,
    "icon_spins",
  );
  const spins = spinsRaw.split("|").map((s) => JSON.parse(s.trim()));

  // 8. Parse public icon names
  const allNames = parsePionStringArray(listSrc, "invar_names");
  const publicNames = allNames.filter((n) => !n.endsWith("-filled"));

  return { defaultVariant, weights, pionVariants, mannersList, pionManners, spins, publicNames };
}

export function loadPionContract() {
  return parsePionContract({
    variantSrc: readFileSync(resolve(ROOT, "packages/desktop_tokens/src/icon_variant.pion"), "utf8"),
    motionSrc: readFileSync(resolve(ROOT, "packages/desktop_tokens/src/icon_motion.pion"), "utf8"),
    listSrc: readFileSync(resolve(ROOT, "packages/invar_icons/src/list.pion"), "utf8"),
  });
}

export async function verifyContractAgainstTs(contract) {
  const { pionVariants, mannersList, pionManners, spins, publicNames } = contract;
  const variantsTs = await import(pathToFileURL(resolve(PKG_ROOT, "src/variants.ts")).href);
  const { VARIANTS, MANNERS, CLASSIC_SLUGS, RESERVED_EXPORTS, iconSymbol } = variantsTs;

  assert.equal(pionVariants.length, 144, `Expected 144 Pion variants, got ${pionVariants.length}`);
  assert.equal(VARIANTS.length, 144, "Expected 144 TS variants");

  // Exact bijection & index order with parsed icon_variants()
  for (let i = 0; i < 144; i++) {
    const p = pionVariants[i];
    const v = VARIANTS[i];
    assert.equal(v.index, i, `Variant index mismatch at ${i}`);
    assert.equal(v.slug, p.slug, `Variant slug mismatch at ${i}: ${v.slug} != ${p.slug}`);
    assert.equal(v.corner, p.corner, `Variant corner mismatch at ${i}`);
    assert.equal(v.join, p.join, `Variant join mismatch at ${i}`);
    assert.equal(v.radius, p.radius, `Variant radius mismatch at ${i}`);
    assert.equal(v.fill, p.fill, `Variant fill mismatch at ${i}`);
    assert.equal(v.stroke, p.stroke, `Variant stroke mismatch at ${i}`);
    assert.equal(v.stance, p.stance, `Variant stance mismatch at ${i}`);
  }

  assert.equal(new Set(VARIANTS.map((v) => v.slug)).size, 144, "Duplicate variant slugs");
  assert.equal(CLASSIC_SLUGS.length, 30, "Expected 30 classic slugs");

  // Compare EVERY parsed IconManner::variant() arm against TS MANNERS
  assert.deepEqual(Object.keys(MANNERS), mannersList, "Manner keys mismatch with icon_variant.pion");
  for (const key of mannersList) {
    assert.equal(
      MANNERS[key].slug,
      pionManners[key].slug,
      `Manner ${key} mismatch: TS=${MANNERS[key].slug} vs Pion=${pionManners[key].slug}`,
    );
  }

  // Verify icon_spins matches npm/icons/src/svg.ts
  const svgTs = readFileSync(resolve(ROOT, "npm/icons/src/svg.ts"), "utf8");
  const svgSpins = JSON.parse(capture(svgTs, /const spinning = new Set\((\[[^\]]+\])\)/, "svg spinning"));
  assert.deepEqual(svgSpins, spins, "icon_spins mismatch between Pion and npm/icons/src/svg.ts");

  // Symbol naming invariants across all public icons
  assert.ok(publicNames.length >= 2400, `Expected >= 2400 public icons, got ${publicNames.length}`);
  const seenSymbols = new Set();
  for (const name of publicNames) {
    const sym = iconSymbol(name);
    assert.match(sym, /^Icon[A-Za-z0-9]+$/, `Invalid symbol ${sym} for ${name}`);
    assert.ok(!seenSymbols.has(sym), `Duplicate symbol ${sym} for ${name}`);
    assert.ok(!RESERVED_EXPORTS.has(sym), `Reserved path collision for ${sym}`);
    assert.ok(!RESERVED_EXPORTS.has(`${sym}Default`), `Reserved default collision for ${sym}`);
    seenSymbols.add(sym);
  }

  return {
    variantCount: VARIANTS.length,
    classicCount: CLASSIC_SLUGS.length,
    mannerCount: Object.keys(MANNERS).length,
    iconCount: publicNames.length,
    spinCount: spins.length,
  };
}

export async function runContractCheck() {
  return verifyContractAgainstTs(loadPionContract());
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const summary = await runContractCheck();
  console.log(
    `Contract OK: ${summary.variantCount} variants (${summary.classicCount} classic), ${summary.mannerCount} manners, ${summary.iconCount} public icons, ${summary.spinCount} spinning overrides`,
  );
}
