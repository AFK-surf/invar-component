import { angle as atan, sinCos } from "./angle.js";
// Static glyph geometry, following packages/invar_icons/src/draw.pion.
type InvarTrace = { at: number[]; joined: number[]; ends: [number, number][] };
export type InvarLook = {
  edge: "round" | "hard" | "bevel";
  mass: "outlined" | "filled" | "toned";
  lean: number;
  level: number;
};
export type Shape = {
  outlines: [number[], boolean][];
  stroke: number;
  width: number;
  fill: number;
  even_odd: boolean;
};
function shape(outlines: Shape["outlines"], pen: Partial<Shape>): Shape {
  return { outlines, stroke: 0, width: 0, fill: 0, even_odd: true, ...pen };
}
const Round = "round",
  Hard = "hard",
  Bevel = "bevel",
  Solid = "filled",
  Toned = "toned";
const Poly = 0,
  Cubic = 1,
  Arc = 2,
  Circle = 3,
  Cut = 4;
const Shell = 0,
  Rail = 1,
  SymbolMark = 2,
  Spot = 3,
  Rim = 4,
  Axis = 5,
  BreakAt = 7,
  Ring = 8,
  InsetMark = 9,
  InsetDot = 10,
  OpenOutlineClosedFill = 11;
// All fields are printable ASCII. Offsets take three bytes, coordinates two.

function invar_word(b: string, i: number): number {
  return (b.charCodeAt(i) - 35) * 89 + b.charCodeAt(i + 1) - 35;
}
// Points of a run. A contour past 88 points carries into the part digit.

function invar_points(b: string, i: number): number {
  return Math.trunc((b.charCodeAt(i + 2) - 35) / 16) * 89 + b.charCodeAt(i + 3) - 35;
}
// Where the run after the one at `i` begins. The points of a drawn curve have before them which of its pieces are straight
// lines (how many, then six to a letter), of which only the end is written, and after them which of its bends are corners.

function invar_after(b: string, i: number): number {
  const n = invar_points(b, i);
  const j = i + 6 + 4 * n;
  if ((b.charCodeAt(i) - 35) % 8 !== 1) {
    return j;
  }
  const j2 = j + 1 + Math.trunc((n + 14) / 18) - 8 * (b.charCodeAt(i + 6) - 35);
  return j2 + 1 + 3 * (b.charCodeAt(j2) - 35);
}
// The points of the drawn curve of `n` points whose record goes on at `at`, each `grid` times as far from `middle` as it is written, with
// where the record goes on after them.

function invar_curve_points(
  b: string,
  at: number,
  n: number,
  grid: number,
  middle: [number, number],
): [number[], number] {
  const pts = Array(2 * n).fill(0.0);
  const x = (i: number) => {
    return middle[0] + (invar_word(b, i) / 256.0 - 15.0) * grid;
  };
  const y = (i: number) => {
    return middle[1] + (invar_word(b, i) / 256.0 - 15.0) * grid;
  };
  let i = at + 1 + Math.trunc((n + 14) / 18);
  pts[0] = x(i);
  pts[1] = y(i + 2);
  i = i + 4;
  let bits = 0;
  for (let k = 0, limit = Math.trunc((n - 1) / 3); k < limit; k++) {
    bits = k % 6 === 0 ? b.charCodeAt(at + 1 + Math.trunc(k / 6)) - 35 : Math.trunc(bits / 2);
    const q = 6 * k;
    if (bits % 2 === 1) {
      const [u, v] = [x(i), y(i + 2)];
      const [h, w] = [(u - pts[q]) / 3.0, (v - pts[q + 1]) / 3.0];
      pts[q + 2] = pts[q] + h;
      pts[q + 3] = pts[q + 1] + w;
      pts[q + 4] = u - h;
      pts[q + 5] = v - w;
      pts[q + 6] = u;
      pts[q + 7] = v;
      i = i + 4;
    } else {
      for (let p = 0, limit = 3; p < limit; p++) {
        pts[q + 2 + 2 * p] = x(i + 4 * p);
        pts[q + 3 + 2 * p] = y(i + 4 * p + 2);
      }
      i = i + 12;
    }
  }
  return [pts, i];
}
const invar_dark: number = 64;
// How wide a pen of `width` (on the 24-unit grid) draws an icon `size` points across, in points. Beside words an icon
// grows faster than its line may: drawn in proportion a 24-point icon has a 2.25-point line, three times a hairline
// next to the same words. The line grows with the root of the size, from the icon's own at 16 points, and stays
// between one and two sixteenths of the icon, the pens every drawing is checked at. Up to 16 points it is no more than
// `invar_held` of them: a heavier one closes the small whites and stands beside word stems of a point and a half at
// most. From there to 20 points it goes evenly to its own width. A line of a point or more is never drawn thinner than
// a point: under it, it has no whole pixel left and turns grey.

export function invar_pen(width: number, size: number): number {
  if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(width) || width <= 0) {
    return 0.0;
  }
  const unit = size / 16.0;
  const rest = width / 1.5;
  const least = rest >= 1.0 && unit < 1.0 ? 1.0 / unit : rest < 1.0 ? rest : 1.0;
  let most = 2.0;
  if (unit <= 1.0) {
    most = invar_held;
  } else if (unit < invar_free) {
    const t = (unit - 1.0) / (invar_free - 1.0);
    most = (invar_held * (1.0 - t) + invar_free * invar_min(2.0, rest / Math.sqrt(invar_free)) * t) / unit;
  }
  const pen = invar_min(rest / Math.sqrt(unit), most);
  return unit * (pen < least ? least : pen);
}
const invar_held: number = 1.75;
const invar_free: number = 1.25;

function invar_min(a: number, b: number): number {
  if (a < b) {
    return a;
  } else {
    return b;
  }
}

function invar_max(a: number, b: number): number {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

function invar_steps(r: number): number {
  const n = Math.ceil(Math.sqrt(r * 3.0));
  if (n < 3.0) {
    return 3;
  } else if (n > 12.0) {
    return 12;
  } else {
    return Math.trunc(n);
  }
}
// Unit quadrants for the ten possible subdivisions of a circle. Freeze
// libm's samples so browser-specific sin/cos rounding cannot move a point
// across an SVG rounding boundary. Each pair is (cos(a), sin(a)), with
// a = (pi / 2) * i / quarter, 0 <= i < quarter.
const quadrants = [
  [
    1.0, 0.0, 0.984807753012208, 0.17364817766693033, 0.9396926207859084, 0.3420201433256687,
    0.8660254037844387, 0.49999999999999994, 0.766044443118978, 0.6427876096865393, 0.6427876096865394,
    0.766044443118978, 0.5000000000000001, 0.8660254037844386, 0.3420201433256688, 0.9396926207859083,
    0.17364817766693041, 0.984807753012208,
  ],
  [
    1.0, 0.0, 0.9914448613738104, 0.13052619222005157, 0.9659258262890683, 0.25881904510252074,
    0.9238795325112867, 0.3826834323650898, 0.8660254037844387, 0.49999999999999994, 0.7933533402912352,
    0.6087614290087207, 0.7071067811865476, 0.7071067811865475, 0.6087614290087207, 0.7933533402912352,
    0.5000000000000001, 0.8660254037844386, 0.38268343236508984, 0.9238795325112867, 0.25881904510252074,
    0.9659258262890683, 0.1305261922200517, 0.9914448613738104,
  ],
  [
    1.0, 0.0, 0.9945218953682733, 0.10452846326765346, 0.9781476007338057, 0.20791169081775931,
    0.9510565162951535, 0.3090169943749474, 0.9135454576426009, 0.40673664307580015, 0.8660254037844387,
    0.49999999999999994, 0.8090169943749475, 0.5877852522924731, 0.7431448254773942, 0.6691306063588582,
    0.6691306063588582, 0.7431448254773942, 0.5877852522924731, 0.8090169943749475, 0.5000000000000001,
    0.8660254037844386, 0.4067366430758004, 0.9135454576426008, 0.30901699437494745, 0.9510565162951535,
    0.20791169081775923, 0.9781476007338057, 0.10452846326765346, 0.9945218953682733,
  ],
  [
    1.0, 0.0, 0.9961946980917455, 0.08715574274765817, 0.984807753012208, 0.17364817766693033,
    0.9659258262890683, 0.25881904510252074, 0.9396926207859084, 0.3420201433256687, 0.9063077870366499,
    0.42261826174069944, 0.8660254037844387, 0.49999999999999994, 0.8191520442889918, 0.573576436351046,
    0.766044443118978, 0.6427876096865393, 0.7071067811865476, 0.7071067811865475, 0.6427876096865394,
    0.766044443118978, 0.5735764363510462, 0.8191520442889917, 0.5000000000000001, 0.8660254037844386,
    0.42261826174069944, 0.9063077870366499, 0.3420201433256688, 0.9396926207859083, 0.25881904510252096,
    0.9659258262890682, 0.17364817766693041, 0.984807753012208, 0.08715574274765814, 0.9961946980917455,
  ],
  [
    1.0, 0.0, 0.9972037971811801, 0.07473009358642425, 0.9888308262251285, 0.14904226617617444,
    0.9749279121818236, 0.2225209339563144, 0.9555728057861407, 0.2947551744109042, 0.9308737486442042,
    0.365341024366395, 0.9009688679024191, 0.4338837391175581, 0.8660254037844387, 0.49999999999999994,
    0.8262387743159949, 0.5633200580636221, 0.7818314824680298, 0.6234898018587335, 0.7330518718298263,
    0.6801727377709194, 0.6801727377709195, 0.7330518718298262, 0.6234898018587336, 0.7818314824680298,
    0.563320058063622, 0.8262387743159949, 0.5000000000000001, 0.8660254037844386, 0.4338837391175582,
    0.9009688679024191, 0.365341024366395, 0.9308737486442042, 0.2947551744109041, 0.9555728057861408,
    0.22252093395631445, 0.9749279121818236, 0.14904226617617464, 0.9888308262251285, 0.07473009358642439,
    0.9972037971811801,
  ],
  [
    1.0, 0.0, 0.9978589232386035, 0.06540312923014306, 0.9914448613738104, 0.13052619222005157,
    0.9807852804032304, 0.19509032201612825, 0.9659258262890683, 0.25881904510252074, 0.9469301294951057,
    0.3214394653031616, 0.9238795325112867, 0.3826834323650898, 0.8968727415326884, 0.44228869021900125,
    0.8660254037844387, 0.49999999999999994, 0.8314696123025452, 0.5555702330196022, 0.7933533402912352,
    0.6087614290087207, 0.7518398074789775, 0.6593458151000688, 0.7071067811865476, 0.7071067811865475,
    0.6593458151000688, 0.7518398074789774, 0.6087614290087207, 0.7933533402912352, 0.5555702330196024,
    0.8314696123025451, 0.5000000000000001, 0.8660254037844386, 0.44228869021900125, 0.8968727415326884,
    0.38268343236508984, 0.9238795325112867, 0.3214394653031617, 0.9469301294951056, 0.25881904510252074,
    0.9659258262890683, 0.19509032201612833, 0.9807852804032304, 0.1305261922200517, 0.9914448613738104,
    0.06540312923014327, 0.9978589232386035,
  ],
  [
    1.0, 0.0, 0.9983081582712682, 0.05814482891047583, 0.993238357741943, 0.11609291412523023,
    0.984807753012208, 0.17364817766693033, 0.9730448705798238, 0.23061587074244017, 0.9579895123154889,
    0.2868032327110902, 0.9396926207859084, 0.3420201433256687, 0.918216106880274, 0.3960797660391568,
    0.8936326403234123, 0.44879918020046217, 0.8660254037844387, 0.49999999999999994, 0.8354878114129365,
    0.549508978070806, 0.8021231927550438, 0.5971585917027862, 0.766044443118978, 0.6427876096865393,
    0.7273736415730486, 0.6862416378687336, 0.6862416378687336, 0.7273736415730487, 0.6427876096865395,
    0.766044443118978, 0.5971585917027862, 0.8021231927550437, 0.549508978070806, 0.8354878114129364,
    0.5000000000000001, 0.8660254037844386, 0.4487991802004623, 0.8936326403234122, 0.3960797660391569,
    0.918216106880274, 0.3420201433256686, 0.9396926207859084, 0.2868032327110903, 0.9579895123154889,
    0.23061587074244025, 0.9730448705798238, 0.17364817766693041, 0.984807753012208, 0.1160929141252303,
    0.993238357741943, 0.05814482891047568, 0.9983081582712682,
  ],
  [
    1.0, 0.0, 0.9986295347545738, 0.05233595624294383, 0.9945218953682733, 0.10452846326765346,
    0.9876883405951378, 0.15643446504023087, 0.9781476007338057, 0.20791169081775931, 0.9659258262890683,
    0.25881904510252074, 0.9510565162951535, 0.3090169943749474, 0.9335804264972017, 0.35836794954530027,
    0.9135454576426009, 0.40673664307580015, 0.8910065241883679, 0.4539904997395468, 0.8660254037844387,
    0.49999999999999994, 0.838670567945424, 0.544639035015027, 0.8090169943749475, 0.5877852522924731,
    0.7771459614569708, 0.6293203910498375, 0.7431448254773942, 0.6691306063588582, 0.7071067811865477,
    0.7071067811865475, 0.6691306063588582, 0.7431448254773942, 0.6293203910498374, 0.7771459614569709,
    0.5877852522924731, 0.8090169943749475, 0.5446390350150271, 0.8386705679454239, 0.5000000000000001,
    0.8660254037844386, 0.45399049973954686, 0.8910065241883679, 0.4067366430758004, 0.9135454576426008,
    0.3583679495453004, 0.9335804264972017, 0.30901699437494745, 0.9510565162951535, 0.25881904510252074,
    0.9659258262890683, 0.20791169081775923, 0.9781476007338057, 0.15643446504023092, 0.9876883405951378,
    0.10452846326765346, 0.9945218953682733, 0.052335956242943744, 0.9986295347545738,
  ],
  [
    1.0, 0.0, 0.998867339183008, 0.04758191582374229, 0.9954719225730846, 0.09505604330418266,
    0.9898214418809327, 0.14231483827328514, 0.9819286972627067, 0.1892512443604102, 0.9718115683235417,
    0.23575893550942723, 0.9594929736144974, 0.28173255684142967, 0.9450008187146685, 0.3270679633174216,
    0.9283679330160727, 0.3716624556603275, 0.9096319953545184, 0.4154150130018864, 0.8888354486549235,
    0.4582265217274104, 0.8660254037844387, 0.49999999999999994, 0.8412535328311812, 0.5406408174555976,
    0.8145759520503357, 0.5800569095711982, 0.7860530947427875, 0.6181589862206052, 0.7557495743542584,
    0.654860733945285, 0.7237340381050702, 0.6900790114821119, 0.690079011482112, 0.7237340381050702,
    0.6548607339452851, 0.7557495743542583, 0.6181589862206053, 0.7860530947427874, 0.5800569095711982,
    0.8145759520503357, 0.5406408174555976, 0.8412535328311812, 0.5000000000000001, 0.8660254037844386,
    0.45822652172741046, 0.8888354486549235, 0.41541501300188644, 0.9096319953545183, 0.3716624556603275,
    0.9283679330160727, 0.32706796331742155, 0.9450008187146685, 0.2817325568414298, 0.9594929736144974,
    0.23575893550942728, 0.9718115683235417, 0.18925124436041021, 0.9819286972627067, 0.14231483827328534,
    0.9898214418809327, 0.09505604330418281, 0.9954719225730846, 0.0475819158237424, 0.998867339183008,
  ],
  [
    1.0, 0.0, 0.9990482215818578, 0.043619387365336, 0.9961946980917455, 0.08715574274765817,
    0.9914448613738104, 0.13052619222005157, 0.984807753012208, 0.17364817766693033, 0.9762960071199334,
    0.21643961393810288, 0.9659258262890683, 0.25881904510252074, 0.9537169507482269, 0.3007057995042731,
    0.9396926207859084, 0.3420201433256687, 0.9238795325112867, 0.3826834323650898, 0.9063077870366499,
    0.42261826174069944, 0.8870108331782217, 0.46174861323503386, 0.8660254037844387, 0.49999999999999994,
    0.8433914458128857, 0.5372996083468239, 0.8191520442889918, 0.573576436351046, 0.7933533402912353,
    0.6087614290087205, 0.766044443118978, 0.6427876096865393, 0.7372773368101241, 0.6755902076156602,
    0.7071067811865476, 0.7071067811865475, 0.6755902076156602, 0.737277336810124, 0.6427876096865394,
    0.766044443118978, 0.6087614290087207, 0.7933533402912352, 0.5735764363510462, 0.8191520442889917,
    0.5372996083468239, 0.8433914458128856, 0.5000000000000001, 0.8660254037844386, 0.4617486132350339,
    0.8870108331782217, 0.42261826174069944, 0.9063077870366499, 0.38268343236508984, 0.9238795325112867,
    0.3420201433256688, 0.9396926207859083, 0.30070579950427306, 0.9537169507482269, 0.25881904510252096,
    0.9659258262890682, 0.2164396139381029, 0.9762960071199334, 0.17364817766693041, 0.984807753012208,
    0.1305261922200515, 0.9914448613738104, 0.08715574274765814, 0.9961946980917455, 0.04361938736533601,
    0.9990482215818578,
  ],
];
// A circle as an outline. One quarter is worked out, and the others are that quarter turned.

function invar_circle(cx: number, cy: number, r: number): number[] {
  const quarter = 3 * invar_steps(r);
  const out = Array(8 * quarter).fill(0.0);
  for (let i = 0, limit = quarter; i < limit; i++) {
    const samples = quadrants[quarter / 3 - 3];
    let x = r * samples[2 * i];
    let y = r * samples[2 * i + 1];
    for (let q = 0, limit = 4; q < limit; q++) {
      const k = 2 * (i + q * quarter);
      out[k] = cx + x;
      out[k + 1] = cy + y;
      const turned = -y;
      y = x;
      x = turned;
    }
  }
  return out;
}
const invar_rung: number = 0.375;
// A corner that its edge cannot hold drops to the next circle of the ladder,
// a quarter of a construction unit apart, never to a radius of its own.

function invar_fit_radius(radius: number, room: number, unit: number): number {
  if (radius <= room) {
    return radius;
  }
  if (unit <= 0.0 || room < unit) {
    return room;
  }
  return Math.trunc(room / unit + 0.001) * unit;
}
// Offset the two incident edges before constructing each tangent. A convex
// vertex loses one inset from its outside radius, a reflex vertex gains it.
// Corners above the middle take `crown` of the radius: an object that stands
// on something has tight shoulders and a full base.

function invar_path(
  pts: number[],
  closed: boolean,
  radius: number,
  inset: number,
  crown: number = 1.0,
  unit: number = 0.0,
  cut: number = 0.0,
  full: number = 0.0,
): number[] {
  const n = Math.trunc(pts.length / 2);
  if (n < 2) {
    return [];
  }
  if (radius === 0.0 && inset === 0.0) {
    return pts;
  }
  const out: number[] = [];
  let area = 0.0;
  for (let i = 1; i < n - 1; i++)
    area =
      area +
      (pts[2 * i] - pts[0]) * (pts[2 * i + 3] - pts[1]) -
      (pts[2 * i + 2] - pts[0]) * (pts[2 * i + 1] - pts[1]);

  const sign = area < 0.0 ? -1.0 : 1.0;
  let top = pts[1];
  let base = top;
  for (let i = 1, limit = n; i < limit; i++) {
    if (pts[2 * i + 1] < top) {
      top = pts[2 * i + 1];
    }
    if (pts[2 * i + 1] > base) {
      base = pts[2 * i + 1];
    }
  }
  for (let i = 0, limit = n; i < limit; i++) {
    const j = 2 * ((i + n - 1) % n);
    const k = 2 * ((i + 1) % n);
    const [x, y] = [pts[2 * i], pts[2 * i + 1]];
    const radius2 = y < (top + base) * 0.5 ? radius * crown : radius;
    const [ax, ay] = [x - pts[j], y - pts[j + 1]];
    const [bx, by] = [pts[k] - x, pts[k + 1] - y];
    const l = Math.sqrt(ax * ax + ay * ay);
    const h = Math.sqrt(bx * bx + by * by);
    if (l * h <= 0.0) {
      continue;
    }
    const [u, v] = [ax / l, ay / l];
    const [w, z] = [bx / h, by / h];
    if (!closed && (i === 0 || i === n - 1)) {
      const [a, b] = i === 0 ? [w, z] : [u, v];
      out.push(x - sign * b * inset);
      out.push(y + sign * a * inset);
      continue;
    }
    const d = 1.0 + u * w + v * z;
    if (d < 0.125) {
      out.push(x);
      out.push(y);
      continue;
    }
    const cross = u * z - v * w;
    const ratio = Math.abs(cross) / d;
    const bend = cross * sign < 0.0 ? -1.0 : 1.0;
    const x2 = x - (sign * (v + z) * inset) / d;
    const y2 = y + (sign * (u + w) * inset) / d;
    const l2 = !closed && i === 1 ? 2.0 * l : l;
    const h2 = !closed && i === n - 2 ? 2.0 * h : h;
    const r =
      ratio > 0.0
        ? invar_fit_radius(
            cut > 0.0 ? invar_min(radius2, invar_cut_most * cut) : radius2,
            (0.45 * invar_min(l2, h2)) / ratio,
            unit,
          ) -
          bend * inset
        : 0.0;
    if (ratio < 0.001 || (r <= 0.0 && (cut === 0.0 || bend < 0.0))) {
      out.push(x2);
      out.push(y2);
      continue;
    }
    const trim = r * ratio;
    if (cut > 0.0) {
      const leg = invar_cut_leg(r > 0.0 ? r : 0.0, full, d, invar_cut_share * invar_min(l2, h2), cut);
      if (leg <= 0.0) {
        out.push(x2);
        out.push(y2);
      } else {
        for (const q of [x2 - u * leg, y2 - v * leg, x2 + w * leg, y2 + z * leg]) {
          out.push(q);
        }
      }
      continue;
    }
    const steps = 3 * invar_steps(r);
    const weight = Math.sqrt(d * 0.5);
    for (let j2 = 0, limit = steps; j2 <= limit; j2++) {
      const t = j2 / steps;
      const a = (1.0 - t) * (1.0 - t);
      const b = t * t;
      const f = trim / (a + b + 2.0 * weight * t * (1.0 - t));
      out.push(x2 + f * (w * b - u * a));
      out.push(y2 + f * (z * b - v * a));
    }
  }
  return out;
}
const invar_as_straight: number = 0.02;
// A polyline without the points it goes straight through: what a cut has left of a side runs on into the side.

function invar_unbent(pts: number[], closed: boolean): number[] {
  const n = Math.trunc(pts.length / 2);
  const out: number[] = [];
  for (let i = 0, limit = n; i < limit; i++) {
    const [m, v] = [out.length, 2 * ((i + 1) % n)];
    const [x, y] = m > 0 ? [out[m - 2], out[m - 1]] : [pts[2 * n - 2], pts[2 * n - 1]];
    const [a, b, c, d] = [
      pts[2 * i] - x,
      pts[2 * i + 1] - y,
      pts[v] - pts[2 * i],
      pts[v + 1] - pts[2 * i + 1],
    ];
    const on = a * c + b * d;
    if ((closed || (i > 0 && i < n - 1)) && on > 0.0 && Math.abs(a * d - b * c) < invar_as_straight * on) {
      continue;
    }
    out.push(pts[2 * i]);
    out.push(pts[2 * i + 1]);
  }
  return out;
}
const invar_miter_least = 0.125;
function invar_apart(pts: number[], closed: boolean, width: number) {
  const near = width * 1e-6;
  const same = (i: number, j: number) =>
    Math.abs(pts[i] - pts[j]) <= near && Math.abs(pts[i + 1] - pts[j + 1]) <= near;
  const out: number[] = [];
  for (let i = 0; i < pts.length; i += 2) {
    if (i > 0 && (same(i, i - 2) || (closed && i === pts.length - 2 && same(i, 0)))) continue;
    out.push(pts[i], pts[i + 1]);
  }
  return out;
}
// Offset both sides of a polyline along the bisector. An open end goes on past its last point by `ends`, half the width
// unless said. A miter longer than four half-widths becomes a bevel. `blunt`: every tip sharper than sixty degrees is cut
// straight across, where it is about as wide as any other cut, and the edge across a corner that is too short for the inner
// side is left out there: the sides beside it meet.

function invar_expand(
  pts: number[],
  closed: boolean,
  width: number,
  split: boolean = false,
  ends: [number, number] = [width * 0.5, width * 0.5],
  blunt: boolean = false,
): [number[], boolean][] {
  pts = invar_apart(pts, closed, width);
  const pts2 = blunt ? invar_unbent(pts, closed) : pts;
  const n = Math.trunc(pts2.length / 2);
  if (n < 2) {
    return [];
  }
  const normals: [number, number][] = [];
  for (let i = 0, limit = n; i < limit; i++) {
    const j = (i + 1) % n;
    const x = pts2[2 * j] - pts2[2 * i];
    const y = pts2[2 * j + 1] - pts2[2 * i + 1];
    const d = Math.sqrt(x * x + y * y);
    normals.push(d > 0.0 ? [0.0 - y / d, x / d] : [0.0, 0.0]);
  }
  const at = (i: number) => {
    return normals[(i + n) % n];
  };
  const fold = (i: number, side: number) => {
    if (!blunt || (!closed && (i < 1 || i > n - 3))) {
      return false;
    }
    const [a, b, c] = [at(i - 1), at(i), at(i + 1)];
    const [s, t] = [side * (a[0] * b[1] - a[1] * b[0]), side * (b[0] * c[1] - b[1] * c[0])];
    if (s <= 0.0 || t <= 0.0 || 1.0 + a[0] * c[0] + a[1] * c[1] < 0.125) {
      return false;
    }
    const [i2, j] = [2 * ((i + n) % n), 2 * ((i + 1 + n) % n)];
    const [x, y] = [pts2[j] - pts2[i2], pts2[j + 1] - pts2[i2 + 1]];
    const wide = s / (1.0 + a[0] * b[0] + a[1] * b[1]) + t / (1.0 + b[0] * c[0] + b[1] * c[1]);
    return Math.sqrt(x * x + y * y) < width * wide;
  };
  const sides: [number[], boolean][] = [];
  for (const side of [0.5, -0.5]) {
    const path: number[] = [];
    for (let k = 0, limit = n; k < limit; k++) {
      const i = side > 0.0 ? k : n - k - 1;
      if (blunt && n > 3) {
        const [was, now] = [fold(i - 1, side), fold(i, side)];
        if (was !== now && !(was ? fold(i - 2, side) : fold(i + 1, side))) {
          if (now) {
            const [a, c] = [at(i - 1), at(i + 1)];
            const j = 2 * ((i + 1) % n);
            const gone = (pts2[j] - pts2[2 * i]) * c[0] + (pts2[j + 1] - pts2[2 * i + 1]) * c[1];
            const on = gone / (a[1] * c[0] - a[0] * c[1]);
            const far = (width * side) / (1.0 + a[0] * c[0] + a[1] * c[1]);
            path.push(pts2[2 * i] + a[1] * on + (a[0] + c[0]) * far);
            path.push(pts2[2 * i + 1] - a[0] * on + (a[1] + c[1]) * far);
          }
          continue;
        }
      }
      const a = normals[i === 0 && !closed ? 0 : (i + n - 1) % n];
      const b = normals[i === n - 1 && !closed ? i - 1 : i];
      const d = Math.max(0, 1 + a[0] * b[0] + a[1] * b[1]);
      const cap = closed ? 0.0 : i === 0 ? -ends[0] : i === n - 1 ? ends[1] : 0.0;
      const put = (x: number, y: number) => {
        path.push(pts2[2 * i] + width * side * x + cap * a[1]);
        return path.push(pts2[2 * i + 1] + width * side * y - cap * a[0]);
      };
      if (d < (blunt ? invar_cut_tip : invar_miter_least) && side * (a[0] * b[1] - a[1] * b[0]) < 0.0) {
        const s = Math.sqrt(d * 0.5);
        const to = 2.0 * invar_max(s, 1.0e-6);
        const [x, y] = [(a[0] + b[0]) / to, (a[1] + b[1]) / to];
        const reach = blunt ? invar_blunt : (2 * s) / invar_miter_least;
        const w = invar_min(1.0, ((2.0 / to - reach) * s) / Math.sqrt(1.0 - s * s));
        put(x * reach - y * w, y * reach + x * w);
        put(x * reach + y * w, y * reach - x * w);
      } else if (d < invar_miter_least) {
        const first = side > 0.0 ? a : b;
        const last = side > 0.0 ? b : a;
        put(first[0], first[1]);
        put(last[0], last[1]);
      } else {
        put((a[0] + b[0]) / d, (a[1] + b[1]) / d);
      }
    }
    sides.push([path, true]);
  }
  if (closed || split) {
    return sides;
  }
  for (const v of sides[1][0]) {
    sides[0][0].push(v);
  }
  return [sides[0]];
}
// Close the outside of an open rail, preserving the cap extremities. Between square ends it closes straight across, as far
// out as each of them goes by itself: the feet of a figure whose sides slant stand on one level.

function invar_open_fill(path: number[], width: number, sharp: boolean): number[] {
  if (!sharp) {
    return invar_envelope(path, width * 0.5);
  }
  const n = Math.trunc(path.length / 2);
  let area = 0.0;
  for (let i = 0, limit = n; i < limit; i++) {
    const j = (i + 1) % n;
    area = area + path[2 * i] * path[2 * j + 1] - path[2 * j] * path[2 * i + 1];
  }
  const [x, y] = [path[2 * n - 2] - path[0], path[2 * n - 1] - path[1]];
  const whole = x * x + y * y < width * width;
  const outer = invar_expand(path, whole, width, true, [0.0, 0.0])[area > 0.0 ? 1 : 0][0];
  if (whole) {
    return outer;
  }
  const far = Math.sqrt(x * x + y * y);
  const reach = invar_square_end * width * 0.5;
  const m = outer.length;
  for (const it of [
    [0, 2],
    [m - 2, m - 4],
  ]) {
    const [i, j] = it;
    const [a, b] = [outer[i] - outer[j], outer[i + 1] - outer[j + 1]];
    const long = Math.sqrt(a * a + b * b);
    const [u, v] = a * y - b * x > 0.0 ? [y / far, 0.0 - x / far] : [0.0 - y / far, x / far];
    const level = (a * u + b * v) / long;
    const more = (reach - (outer[i] - path[0]) * u - (outer[i + 1] - path[1]) * v) / level;
    const more2 = level < 0.3 || Math.abs(more) > 2.0 * width ? reach : more;
    outer[i] = outer[i] + (a / long) * more2;
    outer[i + 1] = outer[i + 1] + (b / long) * more2;
  }
  return outer;
}
// Both edges of a ring drawn with the pen, or the outer one alone where the pen covers all that the ring runs round: moved
// inwards by half a pen the sides have then passed each other, and what they enclose is no hole. Every side loses the
// tangent of half the bend at both of its ends. (Where it goes straight back it loses nothing: one that turns over as it
// moves has such a point for a moment, and no mass comes of it.)

function invar_ring_edges(ring: number[], width: number, blunt: boolean): [number[], boolean][] {
  ring = invar_apart(ring, true, width);
  const n = Math.trunc(ring.length / 2);
  let round = 0.0;
  let bends = 0.0;
  for (let i = 0, limit = n; i < limit; i++) {
    const j = 2 * ((i + n - 1) % n);
    const k = 2 * ((i + 1) % n);
    const [a, b] = [ring[2 * i] - ring[j], ring[2 * i + 1] - ring[j + 1]];
    const [c, d] = [ring[k] - ring[2 * i], ring[k + 1] - ring[2 * i + 1]];
    const [u, v] = [Math.sqrt(a * a + b * b), Math.sqrt(c * c + d * d)];
    round = round + v;
    const turn = u * v + a * c + b * d;
    if (u * v > 0.0) {
      bends = bends + (a * d - b * c) / invar_max(turn, 0.07 * u * v);
    }
  }
  const edges = invar_expand(ring, true, width, undefined, undefined, blunt);
  if (edges.length < 2 || round > width * Math.abs(bends)) {
    return edges;
  }
  return [edges[bends > 0.0 ? 1 : 0]];
}
// Lines with every two that end in one place made one, so that a corner is a corner whichever lines run into it. Where more
// than two meet, the two that go straightest on are the line and the others end on it.

function invar_joined(lines: [number[], boolean][], near: number): [number[], boolean][] {
  const out = lines.slice();
  const end = (p: number[], last: boolean) => {
    const n = Math.trunc(p.length / 2);
    const at = last ? n - 1 : 0;
    const [x, y] = [p[2 * at], p[2 * at + 1]];
    let i = at;
    let d = 0.0;
    let u = 0.0;
    let v = 0.0;
    while (d <= near && (last ? i > 0 : i < n - 1)) {
      i = last ? i - 1 : i + 1;
      u = p[2 * i] - x;
      v = p[2 * i + 1] - y;
      d = Math.sqrt(u * u + v * v);
    }
    if (d > 0.0) {
      return [x, y, u / d, v / d];
    } else {
      return [x, y, 0.0, 0.0];
    }
  };
  while (true) {
    let best: [number, boolean, number, boolean] = [-1, false, -1, false];
    let least = 2.0;
    for (let i = 0, limit = out.length; i < limit; i++) {
      if (out[i][1] || out[i][0].length < 4) {
        continue;
      }
      for (let j = i, limit = out.length; j < limit; j++) {
        if (out[j][1] || out[j][0].length < 4 || (i === j && out[i][0].length < 8)) {
          continue;
        }
        for (const a of [false, true]) {
          for (const b of [false, true]) {
            if (i === j && (a || !b)) {
              continue;
            }
            const [p, q] = [end(out[i][0], a), end(out[j][0], b)];
            const [x, y] = [p[0] - q[0], p[1] - q[1]];
            if (x * x + y * y > near * near) {
              continue;
            }
            const along = p[2] * q[2] + p[3] * q[3];
            if (along < least - 1e-6) {
              least = along;
              best = [i, a, j, b];
            }
          }
        }
      }
    }
    const [i, a, j, b] = best;
    if (i < 0) {
      return out;
    }
    const way = (p: number[], back: boolean) => {
      if (!back) {
        return p.slice();
      }
      const q: number[] = [];
      for (let k = 0, limit = Math.trunc(p.length / 2); k < limit; k++) {
        const k2 = p.length - 2 - 2 * k;
        q.push(p[k2]);
        q.push(p[k2 + 1]);
      }
      return q;
    };
    const path = way(out[i][0], !a);
    path.length = path.length - 2;
    if (i === j) {
      out[i] = [path, true];
      continue;
    }
    for (const v of way(out[j][0], b)) {
      path.push(v);
    }
    out[i] = [path, false];
    const rest: [number[], boolean][] = [];
    for (const [k, line] of out.entries()) {
      if (k !== j) {
        rest.push(line);
      }
    }
    out.length = 0;
    for (const line of rest) {
      out.push(line);
    }
  }
  return out;
}
type Lines = [number[], boolean][];
type Rows = Map<number, Lines>;
// Marks as what is cut for them, those that meet as one line. None is left over.

function invar_carved(marks: Rows, cuts: number[][], width: number, blunt: boolean, scale: number): void {
  for (const own of marks.values())
    for (const line of invar_joined(own, invar_meet * scale)) {
      const p = line[0];
      const width2 = line[1]
        ? width
        : invar_min(width, invar_max(invar_longest(p) * invar_carved_wide, width * invar_carved_fine));
      const end = invar_square_end * width2 * 0.5;
      const ring = line[1] ? invar_ring_edges(p, width2, blunt) : [];
      if (ring.length === 1) {
        cuts.push(ring[0][0]);
        continue;
      }
      const [x, y] = [(p[0] + p[2]) * 0.5, (p[1] + p[3]) * 0.5];
      const run = line[1] ? [x, y] : p;
      if (line[1]) {
        for (let i = 2, limit = p.length; i < limit; i++) {
          run.push(p[i]);
        }
        for (const v of [p[0], p[1], x, y]) {
          run.push(v);
        }
      }
      for (const edge of invar_expand(
        run,
        false,
        width2,
        undefined,
        line[1] ? [0.0, 0.0] : [end, end],
        blunt,
      )) {
        cuts.push(edge[0]);
      }
    }
  marks.clear();
}
// Length of the longest run without a sharp bend.

function invar_longest(p: number[]): number {
  let best = 0.0;
  let way = 0,
    lx = 0,
    ly = 0,
    ld = 0;
  for (let i = 1, limit = Math.trunc(p.length / 2); i < limit; i++) {
    const [x, y] = [p[2 * i] - p[2 * i - 2], p[2 * i + 1] - p[2 * i - 1]];
    const d = Math.sqrt(x * x + y * y);
    if (lx * x + ly * y < invar_soft_bend * ld * d) way = 0;
    way += d;
    best = Math.max(best, way);
    lx = x;
    ly = y;
    ld = d;
  }
  return best;
}
const invar_carved_wide: number = 1.1;
const invar_carved_fine: number = 0.6;
function invar_buried(p: number[], plate: Lines, near: number) {
  for (let i = 0; i + 3 < p.length; i += 2) {
    const x = p[i],
      y = p[i + 1],
      u = p[i + 2],
      v = p[i + 3];
    if (
      !invar_within(plate, (x + u) * 0.5, (y + v) * 0.5) ||
      !invar_within(plate, x, y, near) ||
      !invar_within(plate, u, v, near)
    )
      return false;
  }
  return true;
}
function invar_under(plate: Lines, x: number, y: number, u: number, v: number, half: number, near: number) {
  const at = (more: number, to: number) =>
    invar_within(plate, x + u * more - v * to, y + v * more + u * to, near);
  const holds = (more: number) => at(more, 0) && at(more, half) && at(more, -half);
  if (holds(half)) return half;
  let low = holds(0) ? 0 : -half;
  if (low < 0 && !holds(low)) return at(half, 0) ? half : 0;
  let high = low + half;
  for (let i = 0; i < 6; i++) {
    const more = (low + high) * 0.5;
    if (holds(more)) low = more;
    else high = more;
  }
  return low;
}
const invar_meet: number = 0.0144;
// How far a line with a square end goes on past its last point `x,y`, on its way `u,v`: into the air so far that it has as
// much ink as a round one, or it would look longer and its corners come nearer to what stands before it, and no
// farther than the middle of a line it runs into. A corner of a square end is as far from its last point as the edge of
// that line is from its middle, so none comes out behind it.

function invar_end_reach(
  x: number,
  y: number,
  u: number,
  v: number,
  half: number,
  lines: [number[], boolean][],
  own: [number, boolean],
): number {
  let most = 1e9,
    corner = invar_square_end * half;
  for (const [k, line] of lines.entries()) {
    const p = line[0];
    const n = Math.trunc(p.length / 2);
    let left = k === own[0] ? 3.0 * half : 0.0;
    for (let i = 0, limit = line[1] ? n : n - 1; i < limit; i++) {
      const i2 = k === own[0] && own[1] ? n - 2 - i : i;
      if (i2 < 0) {
        continue;
      }
      const j = i2 + 1 === n ? 0 : i2 + 1;
      const [a, b] = [p[2 * i2], p[2 * i2 + 1]];
      const [c, d] = [p[2 * j] - a, p[2 * j + 1] - b];
      if (left > 0.0) {
        left = left - Math.sqrt(c * c + d * d);
        continue;
      }
      const det = v * c - u * d;
      if (Math.abs(det) < 1.0e-9) {
        continue;
      }
      const t = ((b - y) * c - (a - x) * d) / det;
      const s = (u * (b - y) - v * (a - x)) / det;
      if (s < -0.02 || s > 1.02) {
        continue;
      }
      const more = t >= 0.0 ? t : invar_max(0.0, 0.0 - t - 0.5 * half);
      if (!line[1] && more < 0.1 * half && (s > 0.5 ? i2 === n - 2 && s > 0.98 : i2 === 0 && s < 0.02))
        corner = Math.max(
          0,
          t + (Math.abs(det) / (Math.sqrt(c * c + d * d) + Math.abs(u * c + v * d))) * half,
        );
      else if (more < most) most = more;
    }
  }
  return Math.min(corner, most);
}
const invar_square_end: number = 0.785;
const invar_square_short: number = 1.5;
const invar_em: number = 24.0;
// The pale bodies of parts that are drawn each by itself as one shape: where one lies over another they are no darker.

function invar_pooled(shapes: Shape[]): Shape[] {
  const out: Shape[] = [];
  let at = -1;
  for (const sh of shapes) {
    const pale = sh.stroke === 0 && !sh.even_odd && (sh.fill & 255) > 0 && (sh.fill & 255) < 255;
    if (pale && at >= 0 && out[at].fill === sh.fill) {
      const lines = out[at].outlines.slice();
      for (const line of sh.outlines) {
        lines.push(line);
      }
      out[at] = { ...out[at], outlines: lines };
      continue;
    }
    if (pale) {
      at = out.length;
    }
    out.push(sh);
  }
  return out;
}
// What a drawing goes through last, whatever moment it is of: a line that has no round to its corners is laid out from its
// middle, and what leans is leant. `shapes` are upright, their lines still lines.

export function invar_finish(shapes: Shape[], size: number, look: InvarLook): Shape[] {
  const shapes2 = look.mass === Toned ? invar_pooled(shapes) : shapes;
  if (look.edge === Round) {
    return invar_leant(shapes2, size, look.lean);
  }
  const near = (size / invar_em) * invar_meet;
  const lines: [number[], boolean][][] = [];
  const all: [number[], boolean][] = [];
  for (const sh of shapes2) {
    const own = sh.stroke === 0 ? [] : invar_joined(sh.outlines, near);
    for (const line of own) {
      all.push(line);
    }
    lines.push(own);
  }
  const out: Shape[] = [];
  let first = 0;
  for (const [k, sh] of shapes2.entries()) {
    if (sh.stroke === 0) {
      out.push(sh);
      continue;
    }
    const half = sh.width * 0.5;
    for (const [i, line] of lines[k].entries()) {
      const p = line[0];
      const n = Math.trunc(p.length / 2);
      if (n < 2) {
        continue;
      }
      const edges = line[1]
        ? invar_ring_edges(p, sh.width, look.edge === Bevel)
        : (() => {
            const reach = (last: boolean) => {
              const at = last ? n - 1 : 0;
              const [x, y] = [p[2 * at], p[2 * at + 1]];
              let j = last ? n - 2 : 1;
              while (
                (last ? j > 0 : j < n - 1) &&
                Math.abs(p[2 * j] - x) + Math.abs(p[2 * j + 1] - y) < near
              ) {
                j = last ? j - 1 : j + 1;
              }
              const [u, v] = [x - p[2 * j], y - p[2 * j + 1]];
              const d = Math.sqrt(u * u + v * v);
              if (d <= 0.0) {
                return half;
              }
              for (const plate of shapes2) {
                if (
                  plate.fill !== 0 &&
                  (plate.fill & 255) >= (sh.stroke & 255) &&
                  invar_within(plate.outlines, x, y, near) &&
                  !invar_buried(p, plate.outlines, near)
                ) {
                  return invar_under(plate.outlines, x, y, u / d, v / d, half, near);
                }
              }
              return invar_end_reach(x, y, u / d, v / d, half, all, [first + i, last]);
            };
            return invar_expand(
              p,
              false,
              sh.width,
              undefined,
              [reach(false), reach(true)],
              look.edge === Bevel,
            );
          })();
      if (!(edges.length === 0)) {
        out.push(shape(edges, { fill: sh.stroke, even_odd: false }));
      }
    }
    first = first + lines[k].length;
  }
  return invar_leant(out, size, look.lean);
}
// The glyph leaning forward by `lean` (how far its top goes over its foot, in its height), about its middle. What leans needs more room to its sides, so it is drawn that much smaller.

function invar_leant(shapes: Shape[], size: number, lean: number): Shape[] {
  if (lean === 0.0) {
    return shapes;
  }
  const half = size * 0.5;
  const k = 1.0 / (1.0 + 0.5 * Math.abs(lean));
  const out: Shape[] = [];
  for (const sh of shapes) {
    const lines: [number[], boolean][] = [];
    for (const line of sh.outlines) {
      const p = line[0];
      const q: number[] = [];
      for (let i = 0, limit = Math.trunc(p.length / 2); i < limit; i++) {
        const [x, y] = [p[2 * i] - half, p[2 * i + 1] - half];
        q.push(half + k * (x - lean * y));
        q.push(half + k * y);
      }
      lines.push([q, line[1]]);
    }
    out.push({ ...sh, outlines: lines });
  }
  return out;
}
// A fillet clips the extremum of a sloping side. Restore the chosen
// keyline on the rail, before the renderer strokes it at the original width.

function invar_anchor(raw: number[], path: number[], inset: number): void {
  for (let axis = 0, limit = 2; axis < limit; axis++) {
    let lo = raw[axis];
    let hi = lo;
    for (let i = 1, limit = Math.trunc(raw.length / 2); i < limit; i++) {
      const x = raw[2 * i + axis];
      if (x < lo) {
        lo = x;
      }
      if (x > hi) {
        hi = x;
      }
    }
    let a = path[axis];
    let b = a;
    for (let i = 1, limit = Math.trunc(path.length / 2); i < limit; i++) {
      const x = path[2 * i + axis];
      if (x < a) {
        a = x;
      }
      if (x > b) {
        b = x;
      }
    }
    if (b <= a || hi - lo <= 2.0 * inset) {
      continue;
    }
    const f = (hi - lo - 2.0 * inset) / (b - a);
    for (let i = 0, limit = Math.trunc(path.length / 2); i < limit; i++) {
      const j = 2 * i + axis;
      path[j] = lo + inset + (path[j] - a) * f;
    }
  }
}
// Align an expanded join with the declared outer edge. Without this
// correction a miter can project several stroke widths past a cubic cusp.

function invar_corner_bounds(path: number[], raw: number[], width: number) {
  const straight = invar_unbent(path, true);
  path.splice(0, path.length, ...straight);
  if (path.length < 6 || raw.length < 6) return;
  let area = 0;
  for (let i = 0; i < path.length; i += 2) {
    const j = (i + 2) % path.length;
    area = area + path[i] * path[j + 1] - path[j] * path[i + 1];
  }
  const box = [raw[0], raw[1], raw[0], raw[1]];
  for (let i = 2; i < raw.length; i += 2)
    for (let axis = 0; axis < 2; axis++) {
      box[axis] = Math.min(box[axis], raw[i + axis]);
      box[2 + axis] = Math.max(box[2 + axis], raw[i + axis]);
    }
  const half = width * 0.5,
    n = path.length / 2,
    held = Array(2 * n).fill(0);
  for (let step = 0; step < 4; step++) {
    const was = path.slice();
    for (let i = 0; i < n; i++) {
      const h = 2 * ((i + n - 1) % n),
        k = 2 * ((i + 1) % n);
      const a = was[2 * i] - was[h],
        b = was[2 * i + 1] - was[h + 1],
        c = was[k] - was[2 * i],
        d = was[k + 1] - was[2 * i + 1];
      const s = Math.sqrt(a * a + b * b),
        t = Math.sqrt(c * c + d * d);
      if (s < width || t < width) continue;
      const on = Math.max(1 + (a * c + b * d) / (s * t), invar_miter_least),
        to = (area > 0 ? half : -half) / on;
      for (let axis = 0; axis < 2; axis++) {
        const j = 2 * i + axis,
          tip = was[j] + (axis === 0 ? b / s + d / t : -a / s - c / t) * to;
        if (!held[j]) held[j] = tip < box[axis] ? 1 : tip > box[2 + axis] ? 2 : 0;
        if (held[j]) path[j] = path[j] + box[2 * held[j] - 2 + axis] - tip;
      }
    }
  }
}
function invar_miter_bounds(path: number[], raw: number[], width: number): void {
  if (path.length < 6 || raw.length < 6) {
    return;
  }
  let area = 0.0;
  for (let i = 0, limit = Math.trunc(path.length / 2); i < limit; i++) {
    const j = 2 * i + 2 < path.length ? 2 * i + 2 : 0;
    area = area + path[2 * i] * path[j + 1] - path[j] * path[2 * i + 1];
  }
  for (let _ = 0, limit = 3; _ < limit; _++) {
    const outside = invar_expand(path, true, width)[area < 0.0 ? 0 : 1][0];
    for (let axis = 0, limit = 2; axis < limit; axis++) {
      let lo = raw[axis];
      let hi = lo;
      let a = outside[axis];
      let b = a;
      for (let i = 1, limit = Math.trunc(raw.length / 2); i < limit; i++) {
        const v = raw[2 * i + axis];
        if (v < lo) {
          lo = v;
        }
        if (v > hi) {
          hi = v;
        }
      }
      for (let i = 1, limit = Math.trunc(outside.length / 2); i < limit; i++) {
        const v = outside[2 * i + axis];
        if (v < a) {
          a = v;
        }
        if (v > b) {
          b = v;
        }
      }
      if (hi - lo <= width || b - a <= width) {
        continue;
      }
      const f = (hi - lo - width) / (b - a - width);
      for (let i = 0, limit = Math.trunc(path.length / 2); i < limit; i++) {
        const k = 2 * i + axis;
        path[k] = (path[k] - (a + b) * 0.5) * f + (lo + hi) * 0.5;
      }
    }
  }
}
// Normalize a free curve to its declared frame.

function invar_fit(path: number[], span: number, scale: number, width: number): void {
  invar_fit_axes([[path, false]], span, scale, width);
}
// Fit related open axes as one unit: as a line with round ends has it, whatever corners it is drawn with. The corners of a
// square end and the point of two lines that meet go a little farther, as they have to that are to look as large.

function invar_fit_axes(
  paths: [number[], boolean][],
  span: number,
  scale: number,
  width: number,
  horizontal: boolean = false,
): void {
  if (paths.length === 0 || span <= width) {
    return;
  }
  let x = span * span + span;
  let y = x;
  let u = -x;
  let v = -y;
  for (const run of paths) {
    const p = run[0];
    if (p.length < 4) {
      continue;
    }
    for (let i = 0, limit = Math.trunc(p.length / 2); i < limit; i++) {
      if (p[2 * i] < x) {
        x = p[2 * i];
      }
      if (p[2 * i] > u) {
        u = p[2 * i];
      }
      if (p[2 * i + 1] < y) {
        y = p[2 * i + 1];
      }
      if (p[2 * i + 1] > v) {
        v = p[2 * i + 1];
      }
    }
  }
  const major = horizontal || u - x > v - y ? u - x : v - y;
  if (major <= 0.0) {
    return;
  }
  const f = (span - width) / major;
  for (const run of paths) {
    const path = run[0];
    for (let j = 0, limit = Math.trunc(path.length / 2); j < limit; j++) {
      path[j * 2] = 12.0 * scale + (path[j * 2] - (x + u) * 0.5) * f;
      if (!horizontal) {
        path[j * 2 + 1] = 12.0 * scale + (path[j * 2 + 1] - (y + v) * 0.5) * f;
      }
    }
  }
}
// Exterior of a closed round stroke. Interpolate adjacent normals on a
// unit circle. Reflex joins meet on the bisector inside the corner.

function invar_envelope(p: number[], half: number): number[] {
  const n = Math.trunc(p.length / 2);
  const out: number[] = [];
  if (n < 3) {
    return out;
  }
  let area = 0.0;
  for (let i = 0, limit = n; i < limit; i++) {
    const j = (i + 1) % n;
    area = area + p[2 * i] * p[2 * j + 1] - p[2 * i + 1] * p[2 * j];
  }
  const sign = area > 0.0 ? 1.0 : -1.0;
  for (let i = 0, limit = n; i < limit; i++) {
    const j = 2 * ((i + n - 1) % n);
    const k = 2 * ((i + 1) % n);
    const x = p[2 * i];
    const y = p[2 * i + 1];
    const [a, b] = [sign * (y - p[j + 1]), sign * (p[j] - x)];
    const [c, d] = [sign * (p[k + 1] - y), sign * (x - p[k])];
    const u = Math.sqrt(a * a + b * b);
    const v = Math.sqrt(c * c + d * d);
    if (u * v <= 1.0e-12) {
      continue;
    }
    const [a2, b2, c2, d2] = [a / u, b / u, c / v, d / v];
    const dot = a2 * c2 + b2 * d2;
    if (sign * (a2 * d2 - b2 * c2) < 0.0 && dot > -0.875) {
      out.push(x + (half * (a2 + c2)) / (1.0 + dot));
      out.push(y + (half * (b2 + d2)) / (1.0 + dot));
    } else {
      const steps = dot > 0.95 ? 1 : dot > 0.65 ? 3 : 10;
      for (let j2 = 0, limit = steps; j2 <= limit; j2++) {
        const t = j2 / steps;
        const [q, r] =
          dot < -0.9
            ? (() => {
                const angle = sign * atan(a2 * d2 - b2 * c2, dot);
                const theta = t * angle * sign;
                return [
                  a2 * sinCos(theta)[1] - b2 * sinCos(theta)[0],
                  a2 * sinCos(theta)[0] + b2 * sinCos(theta)[1],
                ];
              })()
            : [a2 + (c2 - a2) * t, b2 + (d2 - b2) * t];
        const len = Math.sqrt(q * q + r * r);
        if (len > 0.0) {
          out.push(x + (half * q) / len);
          out.push(y + (half * r) / len);
        }
      }
    }
  }
  return out;
}
// Subdivide the closed contour once so even a long straight side has
// samples inside the crossing. The travelling tip only clips reached ink.

function invar_cut_rail(p: number[], step: number, closed: boolean = true): [number, number][] {
  const line: [number, number][] = [];
  if (p.length < 4 || step <= 0.0) {
    return line;
  }
  const n = Math.trunc(p.length / 2);
  for (let i = 0, limit = closed ? n : n - 1; i < limit; i++) {
    const j = 2 * ((i + 1) % n);
    const x = p[2 * i];
    const y = p[2 * i + 1];
    const u = p[j] - x;
    const v = p[j + 1] - y;
    const count = Math.trunc(Math.ceil(Math.sqrt(u * u + v * v) / step));
    for (let k = 0, limit = count; k < limit; k++) {
      const t = k / count;
      line.push([x + u * t, y + v * t]);
    }
  }
  if (!closed) {
    line.push([p[2 * n - 2], p[2 * n - 1]]);
  }
  return line;
}
// How far the point `p` is from the segment from `a` to `b` (from `a` where they meet).

function invar_seg_dist(p: [number, number], a: [number, number], b: [number, number]): number {
  const [px, py] = p;
  const [ax, ay] = a;
  const [bx, by] = b;
  const [dx, dy] = [bx - ax, by - ay];
  const l2 = dx * dx + dy * dy;
  if (l2 < 1.0e-12) {
    return Math.sqrt((px - ax) * (px - ax) + (py - ay) * (py - ay));
  }
  const u = ((px - ax) * dx + (py - ay) * dy) / l2;
  const t = u < 0.0 ? 0.0 : u > 1.0 ? 1.0 : u;
  const x = px - ax - dx * t;
  const y = py - ay - dy * t;
  return Math.sqrt(x * x + y * y);
}
// How far `p` lies to the left of the line from `a` to `b`, on a grid whose y points down.

function invar_left(p: [number, number], a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.sqrt(dx * dx + dy * dy);
  if (l < 1.0e-6) {
    return -1.0e6;
  } else {
    return ((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / l;
  }
}
// Linear zero of the signed distances on one short, already sampled edge.
// The intersection stays between its endpoints and varies continuously.

function invar_crossing(
  o: [number, number],
  i: [number, number],
  a: [number, number],
  b: [number, number],
  d: number,
  held: number,
): [number, number] {
  const left = held < d && invar_left(o, a, b) >= held;
  const [outer, inner, d2] = left
    ? [invar_left(o, a, b), invar_left(i, a, b), held]
    : [invar_seg_dist(o, a, b), invar_seg_dist(i, a, b), d];
  const t = outer > inner ? (outer - d2) / (outer - inner) : 0.0;
  return [o[0] + t * (i[0] - o[0]), o[1] + t * (i[1] - o[1])];
}
// The closed outline `poly` with what lies within `d` of the segment `a`–`b` taken out of it: itself, closed, where
// nothing of it is that near; otherwise the open runs left, each ending exactly where it meets that distance (so the
// ends move on without a jump as the segment grows).
// `held` is the distance kept on the left hand of the segment, seen from `a`. At nothing, that side runs up to the
// segment and ends under its ink.

function invar_cut(
  poly: [number, number][],
  a: [number, number],
  b: [number, number],
  d: number,
  closed: boolean = true,
  held: number = d,
): [[number, number][], boolean][] {
  const n = poly.length;
  if (n < 2) {
    return [];
  }
  const outside = Array(n).fill(false);
  let s = -1;
  let all_out = true;
  for (let i = 0, limit = n; i < limit; i++) {
    outside[i] = invar_seg_dist(poly[i], a, b) >= d || (held < d && invar_left(poly[i], a, b) >= held);
    if (outside[i]) {
      if (s < 0) {
        s = i;
      }
    } else {
      all_out = false;
    }
  }
  if (s < 0) {
    return [];
  }
  if (all_out) {
    return [[poly, closed]];
  }
  const runs: [number, number][][] = [];
  if (!closed) {
    s = 0;
  }
  let cur: [number, number][] = outside[s] ? [poly[s]] : [];
  for (let j = 0, limit = closed ? n : n - 1; j < limit; j++) {
    const p = poly[(s + j) % n];
    const q = poly[(s + j + 1) % n];
    const [po, qo] = [outside[(s + j) % n], outside[(s + j + 1) % n]];
    if (po && qo) {
      cur.push(q);
    } else if (po) {
      cur.push(invar_crossing(p, q, a, b, d, held));
      runs.push(cur);
      cur = [];
    } else if (qo) {
      cur = [invar_crossing(q, p, a, b, d, held), q];
    }
  }
  if (!closed) {
    runs.push(cur);
  } else if (cur.length > 0 && runs.length > 0) {
    const first = runs[0];
    for (let i = 1, limit = first.length; i < limit; i++) {
      cur.push(first[i]);
    }
    runs[0] = cur;
  }
  const out: [[number, number][], boolean][] = [];
  for (const r of runs) {
    if (r.length >= 2) {
      out.push([r, false]);
    }
  }
  return out;
}
// Intersect a solid contour with one side of a diagonal band.

function invar_side(path: number[], slash: number[], side: number, distance: number): number[] {
  const out: number[] = [];
  const n = Math.trunc(path.length / 2);
  if (n < 3 || slash.length < 4) {
    return out;
  }
  const dx = slash[2] - slash[0];
  const dy = slash[3] - slash[1];
  const h = distance * Math.sqrt(dx * dx + dy * dy);
  const signed = (i: number) => {
    return side * ((path[i + 1] - slash[1]) * dx - (path[i] - slash[0]) * dy) - h;
  };
  for (let k = 0, limit = n; k < limit; k++) {
    const i = k * 2;
    const j = ((k + 1) % n) * 2;
    const a = signed(i);
    const b = signed(j);
    if (a >= 0.0) {
      out.push(path[i]);
      out.push(path[i + 1]);
    }
    if (a >= 0.0 !== b >= 0.0) {
      const t = a / (a - b);
      out.push(path[i] + t * (path[j] - path[i]));
      out.push(path[i + 1] + t * (path[j + 1] - path[i + 1]));
    }
  }
  return out;
}
// Split only the portion behind the travelling line. Keep the front
// and the two sides in a single even-odd shape to avoid antialias seams.
// `held` is the distance kept on the left hand of the line.

function invar_strike(
  body: number[],
  slash: number[],
  progress: number,
  distance: number,
  held: number = distance,
): [number[], boolean][] {
  if (body.length < 6 || slash.length < 4) {
    return [];
  }
  const dx = slash[2] - slash[0];
  const dy = slash[3] - slash[1];
  const x = slash[0] + dx * progress;
  const y = slash[1] + dy * progress;
  const plane = [x, y, x - dy, y + dx];
  const out: [number[], boolean][] = [];
  const back = progress >= 1.0 ? body : invar_side(body, plane, 1.0, 0.0);
  for (const side of [-1.0, 1.0]) {
    const half = invar_side(back, slash, side, side < 0.0 ? held : distance);
    if (half.length >= 6) {
      out.push([half, true]);
    }
  }
  if (progress < 1.0) {
    const front = invar_side(body, plane, -1.0, 0.0);
    if (front.length >= 6) {
      out.push([front, true]);
    }
  }
  return out;
}
// Keep the negative half-plane. Rotate a closed rail to start in
// discarded space, so a break across its seam stays one open run.

function invar_break(
  path: number[],
  closed: boolean,
  blade: number[],
  gap: number,
  out: [number[], boolean][],
): void {
  const n = Math.trunc(path.length / 2);
  if (n < 2) {
    return;
  }
  const dx = blade[2] - blade[0];
  const dy = blade[3] - blade[1];
  const h = gap * Math.sqrt(dx * dx + dy * dy);
  const value = (i: number) => {
    return (path[2 * i + 1] - blade[1]) * dx - (path[2 * i] - blade[0]) * dy + h;
  };
  let start = 0;
  if (closed) {
    while (start < n && value(start) <= 0.0) {
      start = start + 1;
    }
    if (start === n) {
      out.push([path, true]);
      return;
    }
  }
  let piece: number[] = [];
  for (let j = 0, limit = closed ? n + 1 : n; j < limit; j++) {
    const k = (start + j) % n;
    const b = value(k);
    if (j > 0) {
      const i = (k + n - 1) % n;
      const a = value(i);
      if (a <= 0.0 !== b <= 0.0) {
        const t = a / (a - b);
        piece.push(path[2 * i] + (path[2 * k] - path[2 * i]) * t);
        piece.push(path[2 * i + 1] + (path[2 * k + 1] - path[2 * i + 1]) * t);
        if (b > 0.0) {
          if (piece.length >= 4) {
            out.push([piece, false]);
          }
          piece = [];
        }
      }
    }
    if (b <= 0.0) {
      piece.push(path[2 * k]);
      piece.push(path[2 * k + 1]);
    }
  }
  if (piece.length >= 4) {
    out.push([piece, false]);
  }
}
// Clip all previously emitted rails and contours, preserving even-odd
// holes. A later badge or strike cannot clip its own ink. An outline stays
// joined to the strike on one side, so half of the object is still whole. A
// solid keeps clear of it on both, or the strike would melt into the body. `more`: how much farther off a plate ends.

function invar_clip(
  rows: Rows,
  own: Lines,
  fills: [number[], boolean][],
  pts: number[],
  corner: boolean,
  width: number,
  gap: number,
  sharp: boolean,
  scale: number,
  solid: boolean = true,
  more: number = 0.0,
): void {
  if (pts.length < 4 || (pts[0] === pts[2] && pts[1] === pts[3])) {
    return;
  }
  const next: [number[], boolean][] = [];
  const half = width * 0.5;
  for (const run of fills) {
    if (corner) {
      const kept = invar_side(run[0], pts, -1.0, gap);
      if (kept.length >= 6) {
        next.push([kept, true]);
      }
    } else {
      const d = invar_strike_gap(half, gap) + more;
      for (const kept of invar_strike(run[0], pts, 1.0, d, solid ? d : 0.0)) {
        next.push(kept);
      }
    }
  }
  fills.length = 0;
  for (const item of next) {
    fills.push(item);
  }
  for (const strokes of rows.values()) {
    next.length = 0;
    for (const run of strokes) {
      if (corner) {
        invar_break(run[0], run[1], pts, gap, next);
      } else {
        const contour = invar_cut_rail(run[0], scale, run[1]);
        const d = half + invar_strike_gap(half, gap) + (sharp ? width * 0.25 : 0.0);
        for (const kept of invar_cut(
          contour,
          [pts[0], pts[1]],
          [pts[2], pts[3]],
          d,
          run[1],
          solid ? d : invar_strike_held(width, sharp),
        )) {
          const xy: number[] = [];
          for (const v of kept[0]) {
            xy.push(v[0]);
            xy.push(v[1]);
          }
          next.push([xy, kept[1]]);
        }
      }
    }
    strokes.length = 0;
    for (const item of next) {
      strokes.push(item);
    }
  }
  if (!corner) {
    own.push([pts, false]);
  }
}
// When a record is drawn: always, in an outline alone, in a solid alone, as the body of a toned drawing alone.

function invar_when(said: number): number {
  if (said < 36) {
    return 0;
  } else if (said < 72) {
    return 1;
  } else if (said < 84) {
    return 2;
  } else {
    return 3;
  }
}

function invar_primitive(tag: number): number {
  if (tag % 8 < 4) {
    return tag % 8;
  } else {
    return Cut;
  }
}
// Clearance between the centreline of a strike and what is cut beside it. The usual pen is one and a half times the
// gap. A thicker one takes half of what it gains out of the white, down to three quarters of it, so the edge of the cut
// stays where it is: the strike and a white as wide as ever would together swallow the thin parts beside them, and the
// microphone would lose an arm of its holder.

function invar_strike_gap(half: number, gap: number): number {
  const usual = half + gap;
  const still = invar_strike_edge * gap;
  const least = half + invar_strike_air * gap;
  if (usual <= still) {
    return usual;
  } else if (least > still) {
    return least;
  } else {
    return still;
  }
}
const invar_usual_gap: number = 1.5;
const invar_strike_edge: number = 1.75;
const invar_strike_air: number = 0.75;
// Where a line that runs into the strike ends: on its axis, or a little before
// it when the end is square and its corners would come out behind.

function invar_strike_held(width: number, sharp: boolean): number {
  if (sharp) {
    return width * 0.25;
  } else {
    return 0.0;
  }
}

function invar_grid_ratio(square: boolean, level: number): number {
  if (square && level < 2) {
    return 13.5 / 14.0;
  } else {
    return 1.0;
  }
}
// Bound linear interpolation error by max |B''| / (8 n²). A straight piece is its two ends.

function invar_curve(p: number[], closed: boolean): number[] {
  if (p.length < 8 || (p.length - 2) % 6 !== 0) {
    return [];
  }
  const out: number[] = [];
  for (let i = 0, limit = Math.trunc((p.length - 2) / 6); i < limit; i++) {
    const k = i * 6;
    const [x, y] = [p[k], p[k + 1]];
    out.push(x);
    out.push(y);
    const [a, g] = [x - 2.0 * p[k + 2] + p[k + 4], y - 2.0 * p[k + 3] + p[k + 5]];
    const [b, h] = [p[k + 2] - 2.0 * p[k + 4] + p[k + 6], p[k + 3] - 2.0 * p[k + 5] + p[k + 7]];
    const [from, to] = [a * a + g * g, b * b + h * h];
    const n = 1 + Math.trunc(invar_min(63.0, Math.sqrt(30.0 * Math.sqrt(to > from ? to : from))));
    if (n === 1) {
      continue;
    }
    const [u, v] = [3.0 * (p[k + 2] - x), 3.0 * (p[k + 3] - y)];
    for (let j = 1, limit = n; j < limit; j++) {
      const t = j / n;
      out.push(x + t * (u + t * (3.0 * a + t * (b - a))));
      out.push(y + t * (v + t * (3.0 * g + t * (h - g))));
    }
  }
  if (!closed) {
    out.push(p[p.length - 2]);
    out.push(p[p.length - 1]);
  }
  return out;
}
// The corners that are drawn into a curve, as round as `share` of a side says (a quarter: as they are drawn). The record names them, from
// `at` on: at which piece of the curve one begins, of how many it is made, and how round it stays at least, in eightieths
// of its circle. The lines beside it stay where they are and go on until they meet; the circle moves towards that place.
// `edge`: the curve is the outline of a mass or of a wall, or else the middle of a line. `half`: half the pen, which rounds
// what it draws by that much without a circle of its own. `least`: how round a mass stays, which no pen draws. The end of
// a bar that is not `round` is cut like the end of a line.

function invar_cornered(
  p: number[],
  b: string,
  at: number,
  share: number,
  edge: boolean,
  half: number,
  least: number,
  round: boolean,
  cut: number = 0.0,
): number[] {
  const count = b.charCodeAt(at) - 35;
  if (count === 0) {
    return p;
  }
  const share2 = share * 4.0;
  const m = Math.trunc((p.length - 2) / 6);
  const last = at + 3 * count - 2;
  const over = b.charCodeAt(last) + b.charCodeAt(last + 1) - 70 - m;
  let k = over > 0 ? over : 0;
  const out = [p[6 * k], p[6 * k + 1]];
  const past = (j: number) => {
    return p[j + 2 < 6 * m + 2 ? j + 2 : j + 2 - 6 * m];
  };
  const ring = p[0] === p[6 * m] && p[1] === p[6 * m + 1];
  const side = (i: number) => {
    if (!ring && (i < 0 || i >= m)) {
      return 0.0;
    }
    const i2 = 6 * ((i + m) % m);
    const [x, y] = [p[i2 + 6] - p[i2], p[i2 + 7] - p[i2 + 1]];
    const far = Math.sqrt(x * x + y * y);
    const off = (j: number) => {
      return Math.abs(x * (p[i2 + j + 1] - p[i2 + 1]) - y * (p[i2 + j] - p[i2]));
    };
    if (off(2) + off(4) > invar_as_straight * far * far) {
      return 0.0;
    } else {
      return far;
    }
  };
  const straight = (x: number, y: number) => {
    const n = out.length;
    const [u, v] = [out[n - 2], out[n - 1]];
    for (const q of [
      (2.0 * u + x) / 3.0,
      (2.0 * v + y) / 3.0,
      (u + 2.0 * x) / 3.0,
      (v + 2.0 * y) / 3.0,
      x,
      y,
    ]) {
      out.push(q);
    }
  };
  for (let c = 0, limit = count; c < limit; c++) {
    const i = at + 1 + 3 * c;
    const from = b.charCodeAt(i) - 35;
    const pieces = b.charCodeAt(i + 1) - 35;
    const held = b.charCodeAt(i + 2) - 35;
    for (let j = 6 * k, limit = 6 * from; j < limit; j++) {
      out.push(p[j + 2]);
    }
    k = from + pieces;
    const to = 6 * (k > m ? k - m : k);
    const [x, y] = [p[6 * from], p[6 * from + 1]];
    const [u, v] = [p[to], p[to + 1]];
    const [a, g] = [p[6 * from + 2] - x, p[6 * from + 3] - y];
    const [d, e] = [u - p[to - 2], v - p[to - 1]];
    const [s, t] = [Math.sqrt(a * a + g * g), Math.sqrt(d * d + e * e)];
    const [a2, g2, d2, e2] = [a / s, g / s, d / t, e / t];
    if (held > invar_eightieths) {
      if (round) {
        for (let j = 6 * from, limit = 6 * k; j < limit; j++) {
          out.push(past(j));
        }
      } else {
        const r = Math.sqrt((u - x) * (u - x) + (v - y) * (v - y)) * 0.5;
        straight(x + a2 * r, y + g2 * r);
        straight(u + a2 * r, v + g2 * r);
        straight(u, v);
      }
      continue;
    }
    const turn = a2 * e2 - g2 * d2;
    const far = ((u - x) * e2 - (v - y) * d2) / turn;
    const r = (far * (1.0 + a2 * d2 + g2 * e2)) / Math.abs(turn);
    const want =
      half > 0.0
        ? share2 * (edge && turn > 0.0 ? r : r + half) - half
        : edge && turn > 0.0 && share2 * r < least
          ? least
          : share2 * r;
    const most = held / invar_eightieths;
    let room = Math.abs(far) * 0.9;
    if (cut > 0.0) {
      const beside = invar_min(side(from - 1), side(Math.trunc(to / 6)));
      if (beside > 0.0) {
        room = invar_min(invar_cut_share * (2.0 * Math.abs(far) + beside), Math.abs(far) + beside / 3.0);
      }
    }
    const leg =
      cut > 0.0
        ? invar_cut_leg(
            invar_min(r * (share2 > most ? share2 : most), invar_cut_most * cut),
            r + half,
            1.0 + a2 * d2 + g2 * e2,
            room,
            cut,
          ) / Math.abs(far)
        : 0.0;
    const f = cut === 0.0 && want / r > most ? want / r : leg > most ? leg : most;
    if (leg > 1.0) {
      const [h, w] = [x + a2 * far, y + g2 * far];
      const n = out.length;
      out[n - 2] = h + (x - h) * f;
      out[n - 1] = w + (y - w) * f;
      straight(h + (u - h) * f, w + (v - w) * f);
      if (k >= m) {
        out[0] = out[n + 4];
        out[1] = out[n + 5];
      }
      continue;
    }
    if (leg > 0.0) {
      const [h, w] = [x + a2 * far, y + g2 * far];
      straight(h + (x - h) * f, w + (y - w) * f);
      straight(h + (u - h) * f, w + (v - w) * f);
      straight(u, v);
      continue;
    }
    if (f >= 1.0) {
      for (let j = 6 * from, limit = 6 * k; j < limit; j++) {
        out.push(past(j));
      }
      continue;
    }
    const [h, w] = [x + a2 * far, y + g2 * far];
    straight(h + (x - h) * f, w + (y - w) * f);
    if (f > 0.0) {
      for (let j = 6 * from, limit = 6 * k; j < limit; j++) {
        out.push(j % 2 === 0 ? h + (past(j) - h) * f : w + (past(j) - w) * f);
      }
    }
    straight(u, v);
  }
  for (let j = 6 * k, limit = 6 * m; j < limit; j++) {
    out.push(p[j + 2]);
  }
  if (ring) {
    const n = out.length;
    out[n - 2] = out[0];
    out[n - 1] = out[1];
  }
  return out;
}
// How far along each of its sides a corner is cut that is not rounded, and `most` at most. The new edge is as long as the
// round's radius `r` (`invar_cut_most` at most) whatever the corner's angle (`d`: one and the cosine it turns by), so
// every cut of a drawing is the same cut. None is shorter than `least`, or it would be a nick, but where the whole thing
// is that small: a round that is smaller there but plain to see when it is a round (`full`) is cut as much, and any other
// corner stays (nought). A tip that comes back on itself is always cut, or it runs out into a thorn, and never deeper than
// where its round would have its crown: a star is as large as it is with round tips, whatever its pen. A blunt corner is
// as good as cut already: two more beside it would be crumbs.

function invar_cut_leg(r: number, full: number, d: number, most: number, least: number): number {
  if (d > invar_cut_blunt) {
    return 0.0;
  }
  const half = Math.sqrt(d * 0.5);
  if (d < invar_cut_tip) {
    const crown = (r * (1.0 / half - 1.0)) / Math.sqrt(1.0 - half * half);
    const leg = invar_min(r * 0.5, crown * half) / half;
    const slight = (0.5 * invar_cut_slight * least) / half;
    return invar_min(leg < slight ? slight : leg, most);
  }
  if (r >= least) {
    return invar_min((0.5 * r) / half, most);
  }
  const leg = invar_min((0.5 * least) / half, most);
  if (full < invar_cut_seen * least || leg < invar_cut_nick * least * (1 - 1e-6)) {
    return 0.0;
  } else {
    return leg;
  }
}
const invar_cut_share: number = 0.2;
const invar_cut_nick: number = 0.4;
const invar_cut_slight: number = 0.16;
const invar_cut_seen: number = 0.525;
const invar_cut_most: number = 1.8;
const invar_cut_least: number = 1.25;
const invar_cut_tip: number = 0.74;
const invar_blunt: number = 1.3;
const invar_cut_blunt: number = 1.477;
const invar_eightieths: number = 80;
// One or more contiguous elliptical arcs, optionally flanked by straight
// legs. Scale the chain about its first centre to keep junctions coincident.

function invar_arc(p: number[], closed: boolean, inset: number, offset: number, leg: boolean): number[] {
  const out: number[] = [];
  const k = leg ? 2 : 0;
  if (p.length < 6 + 2 * k || (p.length - 2 * k) % 6 !== 0 || p[k + 2] <= inset) {
    return out;
  }
  const f = 1.0 - inset / p[k + 2];
  if (leg) {
    out.push(p[0]);
    out.push(p[1]);
  }
  for (let i = 0, limit = Math.trunc(p.length / 6); i < limit; i++) {
    const j = k + 6 * i;
    const cx = p[k] + f * (p[j] - p[k]);
    const cy = p[k + 1] + f * (p[j + 1] - p[k + 1]) + offset;
    const rx = p[j + 2] * f;
    const ry = p[j + 3] * f;
    const sweep = p[j + 5];
    const n = 1 + Math.trunc(Math.abs(sweep) * invar_steps(rx > ry ? rx : ry));
    for (let z = 0, limit = n + (closed || j + 6 + k < p.length ? 0 : 1); z < limit; z++) {
      const a = p[j + 4] + (sweep * z) / n;
      out.push(cx + rx * sinCos(a)[1]);
      out.push(cy + ry * sinCos(a)[0]);
    }
  }
  if (leg) {
    out.push(p[p.length - 2]);
    out.push(p[p.length - 1]);
  }
  return out;
}

function invar_capsule(p: number[], r: number): number[] {
  const x = p[2] - p[0];
  const y = p[3] - p[1];
  const d = Math.sqrt(x * x + y * y);
  if (d <= 0.0) {
    return invar_circle(p[0], p[1], r);
  }
  const n = 6 * invar_steps(r);
  const out: number[] = [];
  for (let j = 0, limit = 1; j <= limit; j++) {
    const k = j * 2;
    for (let i = 0, limit = n; i <= limit; i++) {
      const a = 3.141592653589793 * (j + i / n);
      const u = (r * sinCos(a)[1]) / d;
      const v = (r * sinCos(a)[0]) / d;
      out.push(p[k] - y * u - x * v);
      out.push(p[k + 1] + x * u - y * v);
    }
  }
  return out;
}
const invar_wall: number = 3.375;
const invar_overrun: number = 6.0;
const invar_seam_width: number = 2.0 / 3.0;
const invar_soft_bend: number = 0.9;
// Solid drawings are built of plates. Where an outline has a divider that
// joins the frame, the plates part along it: carry each joined end straight
// on past the edge. Returns false for a free mark, which stays as it is.

function invar_seam(path: number[], plate: [number[], boolean][], scale: number): boolean {
  const n = Math.trunc(path.length / 2);
  if (n < 2) {
    return false;
  }
  let joined = false;
  for (const end of [0, n - 1]) {
    const p: [number, number] = [path[2 * end], path[2 * end + 1]];
    let near = false;
    for (const run of plate) {
      const m = Math.trunc(run[0].length / 2);
      for (let i = 0, limit = m; i < limit; i++) {
        const j = (i + 1) % m;
        if (
          invar_seg_dist(p, [run[0][2 * i], run[0][2 * i + 1]], [run[0][2 * j], run[0][2 * j + 1]]) <
          scale * invar_wall * (1 - 1e-6)
        ) {
          near = true;
          break;
        }
      }
    }
    if (!near) {
      continue;
    }
    joined = true;
    const k = end === 0 ? 1 : end - 1;
    const [x, y] = [p[0] - path[2 * k], p[1] - path[2 * k + 1]];
    const d = Math.sqrt(x * x + y * y);
    if (d > 0.0) {
      path[2 * end] = p[0] + (x / d) * scale * invar_overrun;
      path[2 * end + 1] = p[1] + (y / d) * scale * invar_overrun;
    }
  }
  return joined;
}
// Even-odd containment in the plates painted so far.

function invar_within(plate: [number[], boolean][], x: number, y: number, edge = 0): boolean {
  let inside = false;
  for (const run of plate) {
    const p = run[0];
    const n = Math.trunc(p.length / 2);
    for (let i = 0, limit = n; i < limit; i++) {
      const j = (i + 1) % n;
      const a = p[2 * i + 1];
      const b = p[2 * j + 1];
      if (
        edge > 0 &&
        !(a > y + edge && b > y + edge) &&
        !(a < y - edge && b < y - edge) &&
        invar_seg_dist([x, y], [p[2 * i], a], [p[2 * j], b]) <= edge
      )
        return true;
      if (a > y !== b > y && p[2 * i] + ((y - a) * (p[2 * j] - p[2 * i])) / (b - a) > x) {
        inside = !inside;
      }
    }
  }
  return inside;
}

function trace_corner(self: InvarTrace, x: number, y: number): number {
  self.at.push(x);
  self.at.push(y);
  self.joined.push(-1);
  self.joined.push(-1);
  return Math.trunc(self.joined.length / 2) - 1;
}

function trace_join(self: InvarTrace, a: number, b: number): void {
  const to = self.joined;
  to[to[2 * a] < 0 ? 2 * a : 2 * a + 1] = b;
  to[to[2 * b] < 0 ? 2 * b : 2 * b + 1] = a;
}
// Goes past the upright at `x`. `open` has the sides of the area left of it, `next` those right of it, each as slope,
// intercept, number and the corner it comes from (-1: it begins here). A side that goes on gets no corner. The ends
// that are left, taken in twos from the top down, bound the stretches with the area on one side alone: those are
// outline, and what has it on both sides is not.

function trace_pass(
  self: InvarTrace,
  x: number,
  open: [number, number, number, number][],
  next: [number, number, number, number][],
): void {
  const ends = self.ends;
  ends.length = 0;
  const put = (y: number, k: number) => {
    let j = ends.length;
    ends.push([y, k]);
    while (j > 0 && ends[j - 1][0] > y) {
      ends[j] = ends[j - 1];
      j = j - 1;
    }
    ends[j] = [y, k];
  };
  for (const [i, side] of open.entries()) {
    let j = 0;
    while (j < next.length && next[j][2] !== side[2]) {
      j = j + 1;
    }
    if (j < next.length) {
      next[j] = side;
    } else {
      put(side[0] * x + side[1], i);
    }
  }
  for (const [j, side] of next.entries()) {
    if (side[3] < 0) {
      put(side[0] * x + side[1], -1 - j);
    }
  }
  for (let i = 0, limit = Math.trunc(ends.length / 2); i < limit; i++) {
    const [top, foot] = [ends[2 * i], ends[2 * i + 1]];
    const a = trace_corner(self, x, top[0]);
    const b = foot[0] - top[0] > 1.0e-8 ? trace_corner(self, x, foot[0]) : a;
    if (a !== b) {
      trace_join(self, a, b);
    }
    for (const it of [
      [top[1], a],
      [foot[1], b],
    ]) {
      if (it[0] >= 0) {
        trace_join(self, open[it[0]][3], it[1]);
      } else {
        const side = next[-1 - it[0]];
        next[-1 - it[0]] = [side[0], side[1], side[2], it[1]];
      }
    }
  }
}
// Every corner has its two others by now, so each walk comes back to where it began.

function trace_outlines(self: InvarTrace, out: [number[], boolean][]): void {
  const n = Math.trunc(self.joined.length / 2);
  const seen = Array(n).fill(false);
  for (let start = 0, limit = n; start < limit; start++) {
    if (seen[start]) {
      continue;
    }
    const run: number[] = [];
    let last = -1;
    let k = start;
    while (!seen[k]) {
      seen[k] = true;
      run.push(self.at[2 * k]);
      run.push(self.at[2 * k + 1]);
      const to = self.joined[self.joined[2 * k] !== last ? 2 * k : 2 * k + 1];
      last = k;
      k = to;
    }
    if (run.length >= 6) {
      out.push([run, true]);
    }
  }
}
// Construct the union of the expanded cuts, then subtract it once from the shell: a cut that stays within it is a hole,
// and where one leaves it the shell is drawn again as what is left. Between successive vertices and intersections,
// active edges have fixed vertical order, so what is kept there is a pile of trapezoids. Only the outline round them
// all is handed on. Their uprights would cancel in a single even-odd paint operation, but the renderer walks every side
// it gets, a shape's sides are what it takes time over, and a mark that moves is cut anew each frame. `over`: a cut may
// run over itself, as a key does whose shank ends on its ring.

function invar_union(cuts: number[][], fills: [number[], boolean][], over: boolean = false): void {
  if (cuts.length === 0) {
    return;
  }
  let spill = false;
  for (const path of cuts) {
    for (let i = 0, limit = Math.trunc(path.length / 2); i < limit; i++) {
      if (!invar_within(fills, path[2 * i], path[2 * i + 1])) {
        spill = true;
        break;
      }
    }
  }
  if (cuts.length === 1 && !spill && !over) {
    fills.push([cuts[0], true]);
    return;
  }
  const cut_count = cuts.length;
  if (spill) {
    for (const run of fills) {
      cuts.push(run[0]);
    }
  }
  const xs: number[] = [];
  const insert = (x: number) => {
    let lo = 0;
    let hi = xs.length;
    while (lo < hi) {
      const mid = Math.trunc((lo + hi) / 2);
      if (xs[mid] < x) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    if ((lo < xs.length && xs[lo] - x < 1.0e-8) || (lo > 0 && x - xs[lo - 1] < 1.0e-8)) {
      return;
    }
    return xs.splice(lo, 0, x);
  };
  const edges: [number, number, number, number, number][] = [];
  for (const [c, path] of cuts.entries()) {
    const n = Math.trunc(path.length / 2);
    let area = 0.0;
    for (let i = 0, limit = n; i < limit; i++) {
      const j = (i + 1) % n;
      area = area + path[i * 2] * path[j * 2 + 1] - path[j * 2] * path[i * 2 + 1];
    }
    for (let i = 0, limit = n; i < limit; i++) {
      const j = (i + 1) % n;
      const x = path[i * 2];
      const u = path[j * 2];
      if (Math.abs(u - x) < 1.0e-8) {
        continue;
      }
      const lo = x < u ? x : u;
      const hi = x < u ? u : x;
      const m = (path[j * 2 + 1] - path[i * 2 + 1]) / (u - x);
      const b = path[i * 2 + 1] - m * x;
      insert(lo);
      insert(hi);
      let k = 0;
      let most = edges.length;
      while (k < most) {
        const mid = Math.trunc((k + most) / 2);
        if (edges[mid][0] < lo) {
          k = mid + 1;
        } else {
          most = mid;
        }
      }
      edges.splice(k, 0, [lo, hi, m, b, c >= cut_count ? 0 : x < u === area > 0.0 ? 1 : -1]);
    }
  }
  for (const [i, e] of edges.entries()) {
    let j = i + 1;
    while (j < edges.length && edges[j][0] < e[1]) {
      const f = edges[j];
      j = j + 1;
      if (Math.abs(f[2] - e[2]) < 1.0e-8) {
        continue;
      }
      const cross = (e[3] - f[3]) / (f[2] - e[2]);
      if (cross > f[0] && cross < e[1] && cross < f[1]) {
        insert(cross);
      }
    }
  }
  if (spill) {
    fills.length = 0;
  }
  const order: number[] = [];
  let begun = 0;
  const trace: InvarTrace = { at: [], joined: [], ends: [] };
  let sides: [number, number, number, number][] = [];
  let next: [number, number, number, number][] = [];
  for (let i = 1, limit = xs.length; i < limit; i++) {
    const x = xs[i - 1];
    const u = xs[i];
    const mid = (x + u) * 0.5;
    let kept = 0;
    for (const j of order) {
      if (edges[j][1] > mid) {
        order[kept] = j;
        kept = kept + 1;
      }
    }
    order.length = kept;
    while (begun < edges.length && edges[begun][0] < mid) {
      if (edges[begun][1] > mid) {
        order.push(begun);
      }
      begun = begun + 1;
    }
    for (let at = 1, limit = order.length; at < limit; at++) {
      const j = order[at];
      const y = edges[j][2] * mid + edges[j][3];
      let k = at;
      while (k > 0 && edges[order[k - 1]][2] * mid + edges[order[k - 1]][3] > y) {
        order[k] = order[k - 1];
        k = k - 1;
      }
      order[k] = j;
    }
    let winding = 0;
    let inside = !spill;
    next.length = 0;
    for (const j of order) {
      const e = edges[j];
      const open = inside && (winding !== 0) !== spill;
      if (e[4] === 0) {
        inside = !inside;
      } else {
        winding = winding + e[4];
      }
      if (open !== (inside && (winding !== 0) !== spill)) {
        next.push([e[2], e[3], j, -1]);
      }
    }
    if (next.length % 2 === 1) {
      next.length = next.length - 1;
    }
    trace_pass(trace, x, sides, next);
    const past = sides;
    sides = next;
    next = past;
  }
  if (!(xs.length === 0)) {
    trace_pass(trace, xs[xs.length - 1], sides, []);
  }
  trace_outlines(trace, fills);
}
// A wider centred stroke gains half the extra width on either side.
// Pull a free internal rail inward by this amount at its furthest point.
// Scale both axes together so curves, diagonals and crosses keep their
// proportions. A ring keeps its centre and contracts at its perimeter.
// A plate has no line round it: it keeps its size, or it would get smaller
// just when all the lines beside it get thicker. `held`: another mark begins
// where this one does, and there it stays.

function invar_inset_symbol(pts: number[], delta: number, circle: boolean, held: boolean = false): void {
  if (delta <= 0.0) {
    return;
  }
  if (circle) {
    if (pts[2] > delta * 2.0) {
      pts[2] = pts[2] - delta;
    }
    return;
  }
  let x = pts[0];
  let y = pts[1];
  let u = x;
  let v = y;
  for (let i = 1, limit = Math.trunc(pts.length / 2); i < limit; i++) {
    const a = pts[2 * i];
    const b = pts[2 * i + 1];
    if (a < x) {
      x = a;
    }
    if (a > u) {
      u = a;
    }
    if (b < y) {
      y = b;
    }
    if (b > v) {
      v = b;
    }
  }
  const cx = held ? pts[0] : (x + u) * 0.5;
  const cy = held ? pts[1] : (y + v) * 0.5;
  const reach = (u - x > v - y ? u - x : v - y) * (held ? 1.0 : 0.5);
  if (reach <= delta * 2.0) {
    return;
  }
  const ratio = 1.0 - delta / reach;
  for (let i = 0, limit = pts.length; i < limit; i++) {
    const center = i % 2 === 0 ? cx : cy;
    pts[i] = center + (pts[i] - center) * ratio;
  }
}
const invar_ring: number = 6.375;
const invar_hole: number = 0.75;
const invar_dot: number = 2.625;
const invar_slim_share: number = 0.125;
const invar_heavy_dot: number = 1.25;
// A mass beside a hairline would be a blot, so under a thin pen its edge goes in as that of a line does, by `by`, and by
// less where it is slim itself (`p` goes round clockwise). Each side meets its neighbours again, and one too short for that is gone.

function invar_slim(p: number[], by: number): number[] {
  const n = Math.trunc(p.length / 2);
  if (n < 3 || by <= 0.0) {
    return p;
  }
  let area = 0.0;
  let round = 0.0;
  for (let i = 0, limit = n; i < limit; i++) {
    const j = (i + 1) % n;
    area = area + p[2 * i] * p[2 * j + 1] - p[2 * i + 1] * p[2 * j];
    const [a, b] = [p[2 * j] - p[2 * i], p[2 * j + 1] - p[2 * i + 1]];
    round = round + Math.sqrt(a * a + b * b);
  }
  if (round <= 0.0) {
    return p;
  }
  const by2 = invar_min(by, ((2.0 * area) / round) * invar_slim_share);
  let sides: [number, number, number, number][] = [];
  for (let i = 0, limit = n; i < limit; i++) {
    const j = (i + 1) % n;
    const [a, b] = [p[2 * j] - p[2 * i], p[2 * j + 1] - p[2 * i + 1]];
    const d = Math.sqrt(a * a + b * b);
    if (d > 1.0e-9) {
      sides.push([p[2 * i] - (b / d) * by2, p[2 * i + 1] + (a / d) * by2, a / d, b / d]);
    }
  }
  for (let _ = 0, limit = 12; _ < limit; _++) {
    const m = sides.length;
    if (m < 3) {
      return p;
    }
    const out: number[] = [];
    for (let i = 0, limit = m; i < limit; i++) {
      const [x, y, a, b] = sides[(i + m - 1) % m];
      const [u, v, c, d] = sides[i];
      const cross = a * d - b * c;
      if (Math.abs(cross) < 1.0e-6) {
        out.push(u);
        out.push(v);
      } else {
        const k = ((u - x) * d - (v - y) * c) / cross;
        out.push(x + a * k);
        out.push(y + b * k);
      }
    }
    const kept: [number, number, number, number][] = [];
    for (let i = 0, limit = m; i < limit; i++) {
      const j = (i + 1) % m;
      const [, , a, b] = sides[i];
      if ((out[2 * j] - out[2 * i]) * a + (out[2 * j + 1] - out[2 * i + 1]) * b >= 0.0) {
        kept.push(sides[i]);
      }
    }
    if (kept.length === m) {
      return out;
    }
    sides = kept;
  }
  return p;
}
// A bar that stands for a line gets thicker and thinner with the pen and no longer: `by` is what each long side of the
// level or upright plate `p` moves in. Its round ends stay round, and their tips stay where they are.

function invar_bar(p: number[], by: number): number[] {
  let x = p[0];
  let y = p[1];
  let u = x;
  let v = y;
  for (let i = 1, limit = Math.trunc(p.length / 2); i < limit; i++) {
    if (p[2 * i] < x) {
      x = p[2 * i];
    }
    if (p[2 * i] > u) {
      u = p[2 * i];
    }
    if (p[2 * i + 1] < y) {
      y = p[2 * i + 1];
    }
    if (p[2 * i + 1] > v) {
      v = p[2 * i + 1];
    }
  }
  const reach = [0.5 * (u - x), 0.5 * (v - y)];
  const thick = invar_min(reach[0], reach[1]);
  if (by === 0.0 || thick <= by) {
    return p;
  }
  const k = 1.0 - by / thick;
  const out: number[] = [];
  for (let i = 0, limit = p.length; i < limit; i++) {
    const [center, far] = i % 2 === 0 ? [x + reach[0], reach[0]] : [y + reach[1], reach[1]];
    const d = p[i] - center;
    const end = far - thick;
    out.push(
      center + (end <= 0.0 ? d * k : d > end ? far - (far - d) * k : d < -end ? (far + d) * k - far : d),
    );
  }
  return out;
}
// Whether the drawing at `slot` has a body when it is solid: a part of its own there, or a shell to fill. One without
// (a mark of lines and dots alone) is the same drawing solid or not, its masses beside the same lines.

function invar_has_body(b: string, slot: number): boolean {
  let i = slot + 8 + 4 * (b.charCodeAt(slot) - 35);
  for (let _ = 0, limit = b.charCodeAt(slot + 1) - 35; _ < limit; _++) {
    const kind = b.charCodeAt(i + 1) - 35;
    if (invar_when(kind) === 2 || kind % 12 === 0) {
      return true;
    }
    i = invar_after(b, i);
  }
  return false;
}
const invar_pale: number = 0.22;
// Evaluate the source rails at any scale. Sharp always selects level zero.
// With Optical::Off, glyph_svg uses the full unshifted drawing, including all static parts.

export function invar_draw(
  b: string,
  forced: boolean,
  scale: number,
  ink: number,
  width: number,
  look: InvarLook,
): Shape[] {
  const sharp = look.edge !== Round;
  const solid = look.mass === Solid;
  if (scale <= 0.0 || !Number.isFinite(scale) || !Number.isFinite(width) || width < 0.0) {
    return [];
  }
  const slot = 0;
  const frame = b.charCodeAt(slot + 2) - 35;
  const square = frame % 2 === 1;
  const filled = solid || frame >= invar_dark || forced;
  const level = look.edge === Hard ? 0 : look.level;
  const ratio = [0.0, 0.1, 0.17, 0.25][level];
  const nick = look.edge === Bevel ? invar_cut_least * scale : 0.0;
  const compensate = invar_grid_ratio(square, level);
  const rows: Rows = new Map();
  const fills: [number[], boolean][] = [];
  const cuts: number[][] = [];
  const marks: Rows = new Map();
  const bed: [number[], boolean][] = [];
  const toned = look.mass === Toned && !filled;
  let along: number[] = [];
  const half = width * 0.5;
  let body = false;

  const grid = scale * compensate;
  const unit = invar_rung * grid;
  const normal = (grid * 2.25) / 2.0;
  const slim = half >= normal || (filled && invar_has_body(b, slot)) ? 0.0 : normal - half;
  const span = (invar_word(b, slot + 5) / 256.0) * grid;
  let i = slot + 8 + 4 * (b.charCodeAt(slot) - 35);
  for (let _ = 0, limit = b.charCodeAt(slot + 1) - 35; _ < limit; _++) {
    const tag = b.charCodeAt(i) - 35;
    const component = (b.charCodeAt(i + 2) - 35) % 16;
    const primitive = invar_primitive(tag);
    const leg = primitive === Arc && tag % 16 >= 8;
    const crown = primitive !== Poly ? 1.0 : tag % 16 >= 8 ? 0.5 : tag >= 32 ? 0.0 : 1.0;
    const when = invar_when(b.charCodeAt(i + 1) - 35);
    const tone = toned ? Math.trunc((b.charCodeAt(i + 1) - 35) / 12) % 3 : 0;
    const role: number = (b.charCodeAt(i + 1) - 35) % 12;
    const n = invar_points(b, i);
    const side = (invar_word(b, i + 4) / 256.0) * grid;
    const base = i + 6;
    i = invar_after(b, i);
    if (n < 2 || when === (filled ? 1 : 2) || (when === 3 && !toned) || tag % 32 >= 16) {
      continue;
    }
    const part = sharp ? component : 0;
    const strokes: Lines = rows.get(part) ?? [];
    // The last component drawn is painted on top, as in invar_row.
    rows.delete(part);
    rows.set(part, strokes);
    if (filled && role === Shell) {
      body = true;
    }
    let bends = 0;
    const pts =
      primitive === Cubic
        ? (() => {
            const [p, at] = invar_curve_points(b, base, n, grid, [12.0 * scale, 12.0 * scale]);
            bends = at;
            return p;
          })()
        : Array(2 * n).fill(0.0);
    for (let j = 0, limit = primitive === Cubic ? 0 : n; j < limit; j++) {
      const u = invar_word(b, base + 4 * j);
      const v = invar_word(b, base + 4 * j + 2);
      const field = leg
        ? (() => {
            if (j === 0 || j === n - 1) {
              return 0;
            } else {
              return 1 + ((j - 1) % 3);
            }
          })()
        : 1 + (j % 3);
      if (primitive === Arc && field === 3) {
        pts[2 * j] = (u / 1920.0 - 2.0) * 3.141592653589793;
        pts[2 * j + 1] = (v / 1920.0 - 2.0) * 3.141592653589793;
      } else if ((primitive === Arc && field === 2) || (primitive === Circle && j % 2 === 1)) {
        pts[2 * j] = (u / 256.0) * grid;
        pts[2 * j + 1] = (v / 256.0) * grid;
      } else {
        pts[2 * j] = 12.0 * scale + (u / 256.0 - 12.0) * grid;
        pts[2 * j + 1] = 12.0 * scale + (v / 256.0 - 12.0) * grid;
      }
    }
    const pts2 =
      primitive === Cubic && (level < 3 || nick > 0.0)
        ? invar_cornered(
            pts,
            b,
            bends,
            ratio,
            role === Shell || role === Spot,
            sharp || role === Spot ? 0.0 : half,
            sharp ? 0.0 : half,
            !sharp,
            nick,
          )
        : pts;
    if (primitive === Circle && role === Spot) {
      const least = invar_dot * 0.5 * grid;
      if (slim > 0.0 && pts2[2] > least && !invar_within(fills, pts2[0], pts2[1])) {
        const r = pts2[2] - slim;
        pts2[2] = r < least ? least : r;
      }
      const least2 = half > normal && pts2[2] > normal && tag < 32 ? half * invar_heavy_dot : half;
      if (pts2[2] < least2) {
        pts2[2] = least2;
      }
    } else if (
      primitive === Circle &&
      role === Shell &&
      tag < 32 &&
      !filled &&
      half > normal &&
      pts2[2] <= invar_ring * grid
    ) {
      pts2[2] = pts2[2] + half - normal;
    } else if (tag >= 32 && role !== Shell && role !== Spot && width > scale * 2.25) {
      invar_inset_symbol(pts2, half - scale * 2.25 * 0.5, primitive === Circle, tag % 16 >= 8);
    }

    if (role === InsetMark || role === InsetDot) {
      if (pts2.length < 8) {
        continue;
      }
      const way = filled || half <= normal ? 0.0 : invar_min(1.0, (half / normal - 1.0) * 3.0);
      const mark = role === InsetMark && pts2.length >= 12;
      const k = mark && sharp ? 4 : 0;
      const heavy = mark ? 8 : 4;
      for (let j = 0, limit = 4; j < limit; j++) {
        pts2[k + j] = pts2[k + j] + (pts2[heavy + j] - pts2[k + j]) * way;
      }
      if (role === InsetDot) {
        fills.push([invar_circle(pts2[k], pts2[k + 1], pts2[k + 2]), true]);
      } else {
        const piece = pts2.slice(k, k + 4);
        if (way > 0.0 || filled) {
          const w = filled ? width : 2 * normal + (side - 2 * normal) * way;
          if (sharp) {
            for (const edge of invar_expand(piece, false, w)) {
              fills.push(edge);
            }
          } else {
            const line = invar_capsule(piece, w * 0.5);
            if (!(line.length === 0)) {
              fills.push([line, true]);
            }
          }
        } else {
          strokes.push([piece, false]);
        }
      }
      continue;
    }
    if (primitive === Cut && role === Axis) {
      invar_fit(pts2, span * 2.0, scale, width);
    } else if (role === Axis || role === OpenOutlineClosedFill) {
      const h = span;
      const center = 12.0 * scale;
      const unit2 = (h - half) / (h - normal);
      for (let j = 0, limit = pts2.length; j < limit; j++) {
        const d = pts2[j] - center;
        if (Math.abs(d) >= side) {
          pts2[j] = center + d * unit2;
        }
      }
    }
    if (primitive === Circle) {
      const r = pts2[2];
      if (tone > 0) {
        bed.push([invar_wound(invar_circle(pts2[0], pts2[1], r > half ? r - half : r), tone === 2), true]);
      }
      if (when === 3) {
        continue;
      }

      if (role === Spot || filled || 2.0 * r - 2.0 * width < width * invar_hole) {
        const r2 = role === Shell && !filled && tag >= 32 && r > width ? width : r;
        fills.push([invar_circle(pts2[0], pts2[1], r2), true]);
      } else if (r > half) {
        strokes.push([invar_circle(pts2[0], pts2[1], r - half), true]);
      }
      continue;
    }
    if (primitive === Cut) {
      invar_carved(marks, cuts, width, nick > 0.0, scale);
      invar_union(cuts, fills, sharp);
      cuts.length = 0;
      if (!(bed.length === 0)) {
        invar_clip(
          new Map(),
          [],
          bed,
          pts2,
          role === BreakAt,
          width,
          side,
          sharp,
          scale,
          false,
          role === BreakAt ? 0.0 : sharp ? half * invar_square_short : half,
        );
      }
      invar_clip(rows, strokes, fills, pts2, role === BreakAt, width, side, sharp, scale, body);
      continue;
    }
    const closed = role === Shell || role === Ring || role === Spot;
    const fill = filled && role === Shell;
    const path =
      primitive === Cubic
        ? (() => {
            const line = invar_curve(pts2, closed);
            if (role !== Spot && closed && !(line.length === 0)) {
              if (sharp) {
                const bounds = line.slice();
                invar_anchor(bounds, line, half);
                if (!nick) invar_corner_bounds(line, bounds, width);
                invar_miter_bounds(line, bounds, width);
              } else {
                invar_anchor(line, line, half);
              }
            }
            if (role === Rail && side > 0.0) {
              invar_fit(line, side, scale, width);
            }
            return line;
          })()
        : primitive === Arc
          ? (() => {
              const line = invar_arc(
                pts2,
                closed,
                closed || !leg ? half : 0.0,
                leg && side > 0.0 ? half - normal : 0.0,
                leg,
              );
              if (!leg && !closed && side > 0.0) {
                invar_fit_axes([[line, false]], side, scale, width, true);
              }
              return line;
            })()
          : (() => {
              if (closed || role === Rim) {
                const r = !sharp && ratio * side < half ? half : ratio * side;
                const inset = fill && sharp ? 0.0 : half;
                const line = invar_path(pts2, closed, r, inset, crown, unit, nick, 0.25 * side);
                if (closed && !(line.length === 0)) {
                  if (!sharp || (nick > 0.0 && fill)) {
                    invar_anchor(pts2, line, inset);
                  } else if (nick > 0.0) {
                    invar_miter_bounds(line, pts2, width);
                  }
                }
                return line;
              } else {
                return pts2;
              }
            })();
    if (path.length < 4) {
      continue;
    }
    if (when === 3 && role === Rail) {
      for (const v of path) {
        along.push(v);
      }
      bed.pop();
      bed.push([invar_wound(along, false), true]);
      continue;
    }
    if (tone > 0) {
      along = path.slice();
      bed.push([invar_wound(path, tone === 2), true]);
    }
    if (when === 3) {
      continue;
    }
    if (role === Spot) {
      const hole = slim > 0.0 && invar_within(fills, path[0], path[1]);
      const along2 = side / (invar_usual_gap * grid) - 1.0;
      const area =
        side > 0.0 ? invar_bar(path, along2 * (normal - half)) : hole ? path : invar_slim(path, slim);
      fills.push([area, true]);
    } else if (role === OpenOutlineClosedFill && filled) {
      fills.push([invar_open_fill(path, width, sharp), true]);
    } else if (fill) {
      if (!sharp) {
        fills.push([invar_envelope(path, half), true]);
      } else if (primitive === Poly) {
        fills.push([path, true]);
      } else {
        const sides = invar_expand(path, true, width);
        if (sides.length === 2) {
          fills.push(sides[1]);
        }
      }
    } else if (role === SymbolMark && filled) {
      const m = pts2.length;
      if (primitive === Cubic && pts2[0] === pts2[m - 2] && pts2[1] === pts2[m - 1]) {
        cuts.push(path);
        continue;
      }
      const mark = path.slice();
      const joined = tag < 32 && invar_seam(mark, fills, grid);
      if (mark.length < 4) {
        continue;
      }
      if (joined) {
        for (const edge of invar_expand(
          mark,
          false,
          width * invar_seam_width,
          undefined,
          undefined,
          nick > 0.0,
        )) {
          cuts.push(edge[0]);
        }
        continue;
      }
      if (sharp) {
        if (!marks.has(component)) marks.set(component, []);
        marks.get(component)!.push([mark, false]);
      } else {
        const m2 = Math.trunc(mark.length / 2);
        let from = 0;
        for (let i2 = 0, limit = m2; i2 < limit; i2++) {
          let hard = i2 === 0 || i2 === m2 - 1;
          if (!hard) {
            const [a, b2] = [mark[2 * i2] - mark[2 * i2 - 2], mark[2 * i2 + 1] - mark[2 * i2 - 1]];
            const [c, d] = [mark[2 * i2 + 2] - mark[2 * i2], mark[2 * i2 + 3] - mark[2 * i2 + 1]];
            hard = a * c + b2 * d < invar_soft_bend * Math.sqrt((a * a + b2 * b2) * (c * c + d * d));
          }
          if (!hard) {
            continue;
          }
          cuts.push(invar_circle(mark[2 * i2], mark[2 * i2 + 1], half));
          if (i2 > from) {
            const run: number[] = [];
            for (let k = 2 * from, limit = 2 * i2 + 2; k < limit; k++) {
              run.push(mark[k]);
            }
            for (const edge of invar_expand(run, false, width, undefined, [0.0, 0.0])) {
              cuts.push(edge[0]);
            }
            from = i2;
          }
        }
      }
    } else {
      const m = path.length;
      const round = !closed && m >= 8 && path[0] === path[m - 2] && path[1] === path[m - 1];
      if (round) {
        path.length = m - 2;
      }
      if (path.length >= 4) strokes.push([path, closed || round]);
    }
  }
  const out: Shape[] = [];
  invar_carved(marks, cuts, width, nick > 0.0, scale);
  invar_union(cuts, fills, sharp);
  if (Math.trunc(frame / 8) % 2 === 1) {
    invar_fit_axes([...rows.values()].flat(), span * 2.0, scale, width);
  }
  if (!(fills.length === 0)) {
    out.push(shape(fills, { fill: ink, even_odd: true }));
  }
  for (const strokes of rows.values())
    if (!(strokes.length === 0)) {
      out.push(shape(strokes, { stroke: ink, width: width }));
    }
  const bed2 =
    bed.length === 0
      ? []
      : [shape(bed, { fill: (ink | 255) - 255 + Math.trunc((ink & 255) * invar_pale), even_odd: false })];
  for (const sh of out) {
    bed2.push(sh);
  }
  return bed2;
}
// The way round `p` as a body goes (turning the way the hands of a clock do), or the other way as a hole.

function invar_wound(p: number[], hole: boolean): number[] {
  const n = Math.trunc(p.length / 2);
  let area = 0.0;
  for (let i = 0, limit = n; i < limit; i++) {
    const j = i + 1 === n ? 0 : i + 1;
    area = area + p[2 * i] * p[2 * j + 1] - p[2 * j] * p[2 * i + 1];
  }
  if (area < 0.0 === hole) {
    return p.slice();
  }
  const out: number[] = [];
  for (let i = 0, limit = n; i < limit; i++) {
    out.push(p[2 * (n - 1 - i)]);
    out.push(p[2 * (n - 1 - i) + 1]);
  }
  return out;
}
