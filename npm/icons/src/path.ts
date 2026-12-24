import { angle, sinCos } from "./angle.js";
// Keep the same rounding, arc fitting and tie breaks as desktop_ui/glyph_svg.pion.
type Point = [number, number];
type Arc = [number, number, number, number];
type Piece = { end: number; arc?: Arc };
const near = 0.01,
  bow = 0.045,
  sweepLimit = 1.75;
export function num(x: number, digits = 2) {
  const unit = 10 ** digits;
  const whole = Math.floor(Math.abs(x) * unit + 0.5);
  if (!whole) return "0";
  return (x < 0 ? "-" : "") + String(whole / unit).replace(/^0\./, ".");
}
function arc(p: Point[], i: number, j: number): Arc | undefined {
  const n = j - i,
    [ax, ay] = p[i],
    b = p[i + Math.floor(n / 3)],
    c = p[i + Math.floor((2 * n) / 3)];
  const bx = b[0] - ax,
    by = b[1] - ay,
    cx = c[0] - ax,
    cy = c[1] - ay;
  const d = 2 * (bx * cy - by * cx);
  if (Math.abs(d) < 0.000001) return;
  const bb = bx * bx + by * by,
    cc = cx * cx + cy * cy;
  const u = (cy * bb - by * cc) / d,
    v = (bx * cc - cx * bb) / d;
  const x = ax + u,
    y = ay + v,
    r = Math.sqrt(u * u + v * v);
  if (r > 960) return;
  let off = 0,
    way = 0;
  for (let k = i; k <= j; k++) {
    const dx = p[k][0] - x,
      dy = p[k][1] - y;
    const far = Math.abs(Math.sqrt(dx * dx + dy * dy) - r);
    if (far > near) return;
    off = Math.max(far, off);
    if (k < j) {
      const ex = p[k + 1][0] - x,
        ey = p[k + 1][1] - y;
      const cross = dx * ey - dy * ex,
        along = dx * ex + dy * ey;
      if (along < 0.9 * r * r || (ex - dx) ** 2 + (ey - dy) ** 2 > 8 * bow * r || (k > i && cross * way <= 0))
        return;
      way = cross;
    }
  }
  return [x, y, r, off];
}
function straight(p: Point[], i: number, j: number) {
  const dx = p[j][0] - p[i][0],
    dy = p[j][1] - p[i][1],
    l = Math.sqrt(dx * dx + dy * dy);
  if (l < near) return false;
  let far = 0;
  for (let k = i + 1; k < j; k++) {
    const ex = p[k][0] - p[i][0],
      ey = p[k][1] - p[i][1],
      along = (ex * dx + ey * dy) / l;
    if (Math.abs((ex * dy - ey * dx) / l) > near * 0.5 || along < far || along > l) return false;
    far = along;
  }
  return true;
}
// Cheapest suffix from each point. Prefer longer lines on ties.
function pieces(p: Point[]) {
  const n = p.length,
    cost = new Float64Array(n),
    next: Piece[] = [];
  for (let i = n - 2; i >= 0; i--) {
    cost[i] = cost[i + 1] + 1;
    next[i] = { end: i + 1 };
    for (let j = i + 2; j < n && straight(p, i, j); j++) {
      if (cost[j] + 1 <= cost[i]) {
        cost[i] = cost[j] + 1;
        next[i] = { end: j };
      }
    }
    for (let j = i + 3; j < n; j++) {
      const a = arc(p, i, j);
      if (!a) break;
      const whole = cost[j] + 1 + (0.3 * a[3]) / near;
      if (whole < cost[i]) {
        cost[i] = whole;
        next[i] = { end: j, arc: a };
      }
    }
  }
  const result: Piece[] = [];
  for (let i = 0; i < n - 1; i = next[i].end) result.push(next[i]);
  return result;
}
function pair([x, y]: Point) {
  return (num(x) + " " + num(y)).replace(" -", "-");
}
export function outline([line, closed]: [number[], boolean]) {
  let p: Point[] = [];
  function put(q: Point) {
    const prev = p[p.length - 1];
    if (!prev || Math.sqrt((q[0] - prev[0]) ** 2 + (q[1] - prev[1]) ** 2) > 0.0005) p.push(q);
  }
  for (let i = 0; i < line.length; i += 2) put([line[i], line[i + 1]]);
  if (!p.length) return "";
  if (closed) put(p[0]);
  let parts = pieces(p);
  if (closed && parts.length > 1) {
    p = p.map((_, k) => p[(parts[0].end + k) % (p.length - 1)]);
    parts = pieces(p);
  }
  let d = "M" + pair(p[0]),
    start = 0;
  for (const { end, arc } of parts) {
    const at = p[start],
      q = p[end];
    if (arc) {
      const [x, y, r] = arc;
      function sweepAngle(of: typeof angle) {
        let sweep = 0;
        for (let k = start; k < end; k++) {
          const dx = p[k][0] - x,
            dy = p[k][1] - y,
            ex = p[k + 1][0] - x,
            ey = p[k + 1][1] - y;
          sweep += of(dx * ey - dy * ex, dx * ex + dy * ey);
        }
        return sweep;
      }
      // A single segment ends at the original point. Only a subdivided arc
      // needs a newly calculated endpoint.
      // The engine's own atan2 is near enough to tell that no endpoint is
      // wanted, unless the sweep lies at the very limit.
      let sweep = sweepAngle(Math.atan2);
      if (Math.abs(sweep) > sweepLimit - 0.000001) sweep = sweepAngle(angle);
      const count = Math.ceil(Math.abs(sweep) / sweepLimit),
        from = count > 1 ? angle(at[1] - y, at[0] - x) : 0;
      for (let i = 1; i <= count; i++) {
        const a = from + (sweep * i) / count;
        const point = pair(i === count ? q : [x + r * sinCos(a)[1], y + r * sinCos(a)[0]]);
        d +=
          "A" +
          num(r, 3) +
          " " +
          num(r, 3) +
          " 0 0 " +
          Number(sweep > 0) +
          (point.startsWith("-") ? "" : " ") +
          point;
      }
    } else if (!closed || end !== p.length - 1) {
      d +=
        Math.abs(q[1] - at[1]) < 0.005
          ? "H" + num(q[0])
          : Math.abs(q[0] - at[0]) < 0.005
            ? "V" + num(q[1])
            : "L" + pair(q);
    }
    start = end;
  }
  return d + (closed ? "Z" : "");
}
