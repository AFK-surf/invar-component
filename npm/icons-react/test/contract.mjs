import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parsePionContract, runContractCheck, verifyContractAgainstTs } from "../scripts/check_contract.mjs";
import {
  CLASSIC_SLUGS,
  MANNERS,
  VARIANTS,
  getVariantBySlug,
  iconSymbol,
  resolveStyle,
  slugFor,
} from "../src/variants.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "../../..");

const summary = await runContractCheck();

// Verify exact 30 classic @central-icons-react slugs character-for-character
const expectedClassic = [];
for (const stroke of [2, 1.5, 1]) {
  for (const [join, radius] of [
    ["square", 0],
    ["round", 0],
    ["round", 1],
    ["round", 2],
    ["round", 3],
  ]) {
    for (const fill of ["outlined", "filled"]) {
      expectedClassic.push(`${join}-${fill}-radius-${radius}-stroke-${stroke}`);
    }
  }
}
assert.deepEqual(CLASSIC_SLUGS, expectedClassic, "Classic 30 slugs must match 1:1");

// Verify resolveStyle edge cases
assert.deepEqual(resolveStyle({}), {
  join: "round",
  radius: 3,
  corner: "r3",
  fill: "outlined",
  stroke: 1.5,
  stance: "upright",
  slug: "round-outlined-radius-3-stroke-1.5",
});

assert.equal(resolveStyle({ manner: "technical", join: "square" })?.slug, "square-toned-radius-0-stroke-1");
assert.equal(resolveStyle({ manner: "plain", join: "cut" })?.slug, "cut-outlined-radius-3-stroke-1.5");
assert.equal(resolveStyle({ manner: "plain", join: "square" })?.slug, "square-outlined-radius-0-stroke-1.5");
assert.equal(resolveStyle({ join: "cut" })?.slug, "cut-outlined-radius-3-stroke-1.5");
assert.equal(
  resolveStyle({ join: "round", radius: 0, fill: "filled", stroke: "2", stance: "leaning" })?.slug,
  "round-filled-radius-0-stroke-2-leaning",
);

// Invalid explicit combinations must return null
assert.equal(resolveStyle({ join: "square", radius: 2 }), null);
assert.equal(resolveStyle({ join: "square", radius: "1" }), null);
assert.equal(resolveStyle({ join: "cut", radius: 0 }), null);
assert.equal(resolveStyle({ join: "cut", radius: "0" }), null);
assert.equal(resolveStyle({ manner: "technical", radius: 0 }), null);
assert.equal(resolveStyle({ manner: "athletic", radius: "0" }), null);
assert.equal(resolveStyle({ manner: "unknown" }), null);
assert.equal(resolveStyle({ stroke: 3 }), null);

// Every single one of 144 variants round-trips through getVariantBySlug and resolveStyle
for (const v of VARIANTS) {
  assert.equal(getVariantBySlug(v.slug), v);
  assert.equal(slugFor(v), v.slug);
  const resolved = resolveStyle({
    join: v.join,
    radius: v.radius,
    fill: v.fill,
    stroke: v.stroke,
    stance: v.stance,
  });
  assert.ok(resolved, `Failed to resolve ${v.slug}`);
  assert.equal(resolved.slug, v.slug);
  assert.equal(resolved.corner, v.corner);
}

// Symbol naming samples
assert.equal(iconSymbol("home"), "IconHome");
assert.equal(iconSymbol("arrow-right"), "IconArrowRight");
assert.equal(iconSymbol("scale-3d"), "IconScale3d");
assert.equal(iconSymbol("clock-24"), "IconClock24");
assert.equal(Object.keys(MANNERS).length, 6);

// 9-mutation negative tests proving parsePionContract + verifyContractAgainstTs catches real Pion drift
const baseVariantSrc = readFileSync(resolve(REPO_ROOT, "packages/desktop_tokens/src/icon_variant.pion"), "utf8");
const baseMotionSrc = readFileSync(resolve(REPO_ROOT, "packages/desktop_tokens/src/icon_motion.pion"), "utf8");
const baseListSrc = readFileSync(resolve(REPO_ROOT, "packages/invar_icons/src/list.pion"), "utf8");

const mutations = [
  [
    "reversed stroke order in icon_variants()",
    baseVariantSrc.replace(
      "[IconStroke::S2,IconStroke::S1_5,IconStroke::S1]",
      "[IconStroke::S1,IconStroke::S1_5,IconStroke::S2]",
    ),
  ],
  [
    "deleted put(round, [IconFill::Toned], ...) (144 -> 129)",
    baseVariantSrc.replace("put(round,[IconFill::Toned],IconStance::Upright)", ""),
  ],
  [
    "changed Playful stroke S2 -> S1",
    baseVariantSrc.replace(
      "Playful => { corner:IconCorner::R3,stroke:IconStroke::S2,fill:IconFill::Toned,stance:IconStance::Upright }",
      "Playful => { corner:IconCorner::R3,stroke:IconStroke::S1,fill:IconFill::Toned,stance:IconStance::Upright }",
    ),
  ],
  [
    "changed IconVariant::default() corner R3 -> R1",
    baseVariantSrc.replace(
      "IconVariant::{ corner: IconCorner::R3, stroke: IconStroke::S1_5, fill: IconFill::Outlined, stance: IconStance::Upright }",
      "IconVariant::{ corner: IconCorner::R1, stroke: IconStroke::S1_5, fill: IconFill::Outlined, stance: IconStance::Upright }",
    ),
  ],
  [
    "changed IconVariant::weight() S2 => 2.0",
    baseVariantSrc.replace("S2=>4.0/3.0", "S2=>2.0"),
  ],
  [
    "swapped corner/fill loop order inside put",
    baseVariantSrc.replace(
      "for corner in corners {for fill in fills {out.push(IconVariant::{corner,stroke,fill,stance})}}",
      "for fill in fills {for corner in corners {out.push(IconVariant::{corner,stroke,fill,stance})}}",
    ),
  ],
  [
    "conditional skip if corner == IconCorner::R1 inside put",
    baseVariantSrc.replace(
      "for corner in corners {for fill in fills {out.push(IconVariant::{corner,stroke,fill,stance})}}",
      "for corner in corners {if corner == IconCorner::R1 { continue }; for fill in fills {out.push(IconVariant::{corner,stroke,fill,stance})}}",
    ),
  ],
  [
    "hardcoded stance: IconStance::Upright inside put",
    baseVariantSrc.replace(
      "out.push(IconVariant::{corner,stroke,fill,stance})",
      "out.push(IconVariant::{corner,stroke,fill,stance:IconStance::Upright})",
    ),
  ],
  [
    "changed IconVariant::level() R3 | C3 => 2",
    baseVariantSrc.replace("R3 | C3=>3", "R3 | C3=>2"),
  ],
];

for (const [label, mutatedVariantSrc] of mutations) {
  assert.notEqual(mutatedVariantSrc, baseVariantSrc, `Mutation failed to apply: ${label}`);
  let rejected = false;
  try {
    const parsed = parsePionContract({
      variantSrc: mutatedVariantSrc,
      motionSrc: baseMotionSrc,
      listSrc: baseListSrc,
    });
    await verifyContractAgainstTs(parsed);
  } catch {
    rejected = true;
  }
  assert.ok(rejected, `Contract parser MUST reject mutation: ${label}`);
}

console.log(
  `test/contract.mjs OK (${summary.variantCount} variants, ${summary.classicCount} classic, ${summary.mannerCount} manners, ${summary.iconCount} icons, ${mutations.length}/${mutations.length} mutations rejected)`,
);
