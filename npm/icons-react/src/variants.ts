export type IconJoin = "round" | "square" | "cut";
export type IconRadius = 0 | 1 | 2 | 3;
export type IconRadiusInput = IconRadius | "0" | "1" | "2" | "3";
export type IconFill = "outlined" | "filled" | "toned";
export type IconStroke = 1 | 1.5 | 2;
export type IconStrokeInput = IconStroke | "1" | "1.5" | "2";
export type IconStance = "upright" | "leaning";
export type IconManner = "plain" | "playful" | "athletic" | "technical" | "soft" | "editorial";
export type IconCorner = "r0-sharp" | "r0-round" | "r1" | "r2" | "r3" | "c1" | "c2" | "c3";

export interface VariantSpec {
  readonly index: number;
  readonly slug: string;
  readonly packageName: string;
  readonly corner: IconCorner;
  readonly join: IconJoin;
  readonly radius: IconRadius;
  readonly fill: IconFill;
  readonly stroke: IconStroke;
  readonly stance: IconStance;
  readonly classic: boolean;
}

export interface ResolvedStyle {
  readonly join: IconJoin;
  readonly radius: IconRadius;
  readonly corner: IconCorner;
  readonly fill: IconFill;
  readonly stroke: IconStroke;
  readonly stance: IconStance;
  readonly slug: string;
}

export interface StyleInput {
  readonly manner?: IconManner;
  readonly join?: IconJoin;
  readonly radius?: IconRadiusInput;
  readonly fill?: IconFill;
  readonly stroke?: IconStrokeInput;
  readonly stance?: IconStance;
}

export const SCOPE = "@invar-icons-react";

export const CORNER_TO_JOIN_RADIUS: Readonly<Record<IconCorner, Readonly<{ join: IconJoin; radius: IconRadius }>>> =
  Object.freeze({
    "r0-sharp": Object.freeze({ join: "square", radius: 0 }),
    "r0-round": Object.freeze({ join: "round", radius: 0 }),
    r1: Object.freeze({ join: "round", radius: 1 }),
    r2: Object.freeze({ join: "round", radius: 2 }),
    r3: Object.freeze({ join: "round", radius: 3 }),
    c1: Object.freeze({ join: "cut", radius: 1 }),
    c2: Object.freeze({ join: "cut", radius: 2 }),
    c3: Object.freeze({ join: "cut", radius: 3 }),
  });

export const DEFAULT_RADIUS_FOR_JOIN: Readonly<Record<IconJoin, IconRadius>> = Object.freeze({
  round: 3,
  square: 0,
  cut: 2,
});

export function cornerToJoinRadius(corner: IconCorner): Readonly<{ join: IconJoin; radius: IconRadius }> {
  return CORNER_TO_JOIN_RADIUS[corner];
}

export function joinRadiusToCorner(join: IconJoin, radius: IconRadius): IconCorner | null {
  if (join === "square") return radius === 0 ? "r0-sharp" : null;
  if (join === "round") {
    if (radius === 0) return "r0-round";
    if (radius === 1) return "r1";
    if (radius === 2) return "r2";
    if (radius === 3) return "r3";
    return null;
  }
  if (join === "cut") {
    if (radius === 1) return "c1";
    if (radius === 2) return "c2";
    if (radius === 3) return "c3";
    return null;
  }
  return null;
}

export function slugFor(spec: {
  join: IconJoin;
  fill: IconFill;
  radius: IconRadius;
  stroke: IconStroke;
  stance: IconStance;
}): string {
  return `${spec.join}-${spec.fill}-radius-${spec.radius}-stroke-${spec.stroke}${spec.stance === "leaning" ? "-leaning" : ""}`;
}

export function packageNameFor(slug: string): string {
  return `${SCOPE}/${slug}`;
}

/** Exact order matching `packages/desktop_tokens/src/icon_variant.pion` `icon_variants()`. */
function buildVariants(): readonly VariantSpec[] {
  const out: VariantSpec[] = [];
  const roundCorners: readonly IconCorner[] = ["r0-sharp", "r0-round", "r1", "r2", "r3"];
  const cutCorners: readonly IconCorner[] = ["c1", "c2", "c3"];
  const strokes: readonly IconStroke[] = [2, 1.5, 1];
  const put = (corners: readonly IconCorner[], fills: readonly IconFill[], stance: IconStance) => {
    for (const stroke of strokes) {
      for (const corner of corners) {
        const { join, radius } = CORNER_TO_JOIN_RADIUS[corner];
        for (const fill of fills) {
          const slug = slugFor({ join, fill, radius, stroke, stance });
          out.push(
            Object.freeze({
              index: out.length,
              slug,
              packageName: packageNameFor(slug),
              corner,
              join,
              radius,
              fill,
              stroke,
              stance,
              classic:
                (join === "round" || join === "square") &&
                (fill === "outlined" || fill === "filled") &&
                stance === "upright",
            }),
          );
        }
      }
    }
  };
  put(roundCorners, ["outlined", "filled"], "upright");
  put(roundCorners, ["toned"], "upright");
  put(cutCorners, ["outlined", "filled", "toned"], "upright");
  for (const corners of [roundCorners, cutCorners]) {
    put(corners, ["outlined", "filled", "toned"], "leaning");
  }
  return Object.freeze(out);
}

export const VARIANTS: readonly VariantSpec[] = buildVariants();

const BY_SLUG = new Map<string, VariantSpec>(VARIANTS.map((v) => [v.slug, v]));

export function getVariantBySlug(slug: string): VariantSpec | undefined {
  return BY_SLUG.get(slug);
}

export const CLASSIC_SLUGS: readonly string[] = Object.freeze(VARIANTS.filter((v) => v.classic).map((v) => v.slug));

export const MANNERS: Readonly<Record<IconManner, VariantSpec>> = Object.freeze({
  plain: BY_SLUG.get("round-outlined-radius-3-stroke-1.5")!,
  playful: BY_SLUG.get("round-toned-radius-3-stroke-2")!,
  athletic: BY_SLUG.get("cut-filled-radius-3-stroke-2-leaning")!,
  technical: BY_SLUG.get("cut-toned-radius-2-stroke-1")!,
  soft: BY_SLUG.get("round-outlined-radius-3-stroke-2")!,
  editorial: BY_SLUG.get("round-outlined-radius-1-stroke-1")!,
});

/** Representative 7 variants + `all` (8 packages total) for fast PR CI coverage across every axis. */
export const CI_SLUGS: readonly string[] = Object.freeze([
  "round-outlined-radius-3-stroke-1.5", // plain (default)
  "round-outlined-radius-2-stroke-1.5", // classic mid-radius outlined
  "square-filled-radius-0-stroke-2", // classic square filled heavy
  "round-toned-radius-3-stroke-2", // playful (toned)
  "cut-filled-radius-3-stroke-2-leaning", // athletic (cut + filled + leaning)
  "cut-toned-radius-2-stroke-1", // technical (cut + toned + thin)
  "round-outlined-radius-0-stroke-1", // r0-round + thin
]);

function parseRadius(value: unknown): IconRadius | null {
  if (value === 0 || value === "0") return 0;
  if (value === 1 || value === "1") return 1;
  if (value === 2 || value === "2") return 2;
  if (value === 3 || value === "3") return 3;
  return null;
}

function parseStroke(value: unknown): IconStroke | null {
  if (value === 1 || value === "1") return 1;
  if (value === 1.5 || value === "1.5") return 1.5;
  if (value === 2 || value === "2") return 2;
  return null;
}

/**
 * Resolve dynamic style props (`manner`, `join`, `radius`, `fill`, `stroke`, `stance`)
 * to a concrete variant, or return `null` when an explicitly invalid combination is passed.
 */
export function resolveStyle(input: StyleInput = {}): ResolvedStyle | null {
  const { manner, join: rawJoin, radius: rawRadius, fill: rawFill, stroke: rawStroke, stance: rawStance } = input ?? {};
  let base: VariantSpec = MANNERS.plain;
  if (manner !== undefined) {
    if (typeof manner !== "string" || !Object.hasOwn(MANNERS, manner)) return null;
    base = MANNERS[manner as IconManner];
  }

  let join: IconJoin = base.join;
  const joinOverridden = rawJoin !== undefined;
  if (joinOverridden) {
    if (rawJoin !== "round" && rawJoin !== "square" && rawJoin !== "cut") return null;
    join = rawJoin;
  }

  let radius: IconRadius;
  if (rawRadius !== undefined) {
    const parsed = parseRadius(rawRadius);
    if (parsed === null) return null;
    radius = parsed;
  } else if (joinOverridden && joinRadiusToCorner(join, base.radius) === null) {
    radius = DEFAULT_RADIUS_FOR_JOIN[join];
  } else {
    radius = base.radius;
  }

  const corner = joinRadiusToCorner(join, radius);
  if (corner === null) return null;

  let fill: IconFill = base.fill;
  if (rawFill !== undefined) {
    if (rawFill !== "outlined" && rawFill !== "filled" && rawFill !== "toned") return null;
    fill = rawFill;
  }

  let stroke: IconStroke = base.stroke;
  if (rawStroke !== undefined) {
    const parsed = parseStroke(rawStroke);
    if (parsed === null) return null;
    stroke = parsed;
  }

  let stance: IconStance = base.stance;
  if (rawStance !== undefined) {
    if (rawStance !== "upright" && rawStance !== "leaning") return null;
    stance = rawStance;
  }

  return Object.freeze({
    join,
    radius,
    corner,
    fill,
    stroke,
    stance,
    slug: slugFor({ join, fill, radius, stroke, stance }),
  });
}

export const RESERVED_EXPORTS: ReadonlySet<string> = new Set([
  "index",
  "InvarIcon",
  "InvarIconBase",
  "icons",
  "skills",
  "data",
  "engine",
  "_internal",
  "README",
  "LICENSE",
  "package",
]);

/** Convert kebab-case icon name (`home`, `arrow-right`, `3d`) to `Icon*` symbol (`IconHome`, `IconArrowRight`, `Icon3d`). */
export function iconSymbol(name: string): string {
  return (
    "Icon" +
    name
      .split("-")
      .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1) : ""))
      .join("")
  );
}

/** Human-readable default label (`arrow-right` -> `Arrow Right`). */
export function defaultLabelFor(name: string): string {
  return name
    .split("-")
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1) : ""))
    .join(" ");
}
