// Arc reconstruction can land exactly on a half centipoint. A one-ulp
// difference in atan2 accumulates across the chords and changes SVG text.
// Reduce to |tan| <= 1/2, then sum with guard bits before rounding once.
const scale = 2 ** 100;
const quarterPi = 995610453248924340922087778488n;
function fixed(x: number) {
  return BigInt(Math.trunc(x * scale));
}
export function angle(y: number, x: number) {
  if (Number.isNaN(x) || Number.isNaN(y)) return NaN;
  const sign = y < 0 || Object.is(y, -0) ? -1 : 1;
  if (y === 0) return x < 0 || Object.is(x, -0) ? sign * Math.PI : y;
  if (x === 0) return (sign * Math.PI) / 2;
  if (!Number.isFinite(y)) return (sign * (Number.isFinite(x) ? 2 : x < 0 ? 3 : 1) * Math.PI) / 4;
  if (!Number.isFinite(x)) return sign * (x < 0 ? Math.PI : 0);
  const a = Math.abs(x),
    b = Math.abs(y);
  const unit = 2 ** Math.min(1023, Math.floor(Math.log2(Math.max(a, b))));
  const high = fixed(Math.max(a, b) / unit),
    low = fixed(Math.min(a, b) / unit);
  const reduce = 2n * low > high;
  const z = reduce ? ((low - high) << 100n) / (low + high) : (low << 100n) / high;
  const square = (z * z) >> 100n;
  let sum = reduce ? quarterPi : 0n;
  for (let term = z, i = 1n; term !== 0n; i += 2n) {
    sum += term / i;
    term = -((term * square) / (1n << 100n));
  }
  if (b > a) sum = 2n * quarterPi - sum;
  if (x < 0) sum = 4n * quarterPi - sum;
  return ((y < 0 ? -1 : 1) * Number(sum)) / scale;
}

// The same rounded samples must reach the arc fitter on every JS engine.
// Reduce to [-pi/4,pi/4] and accumulate the sine and cosine series together.
const samples = new Map<number, readonly [number, number]>();
export function sinCos(a: number): readonly [number, number] {
  const cached = samples.get(a);
  if (cached) return cached;
  const quadrant = Math.round(a / (Math.PI / 2));
  const x = fixed(a) - BigInt(quadrant) * 2n * quarterPi;
  const square = -((x * x) >> 100n);
  let s = x,
    c = 1n << 100n,
    ds = s,
    dc = c;
  for (let i = 2n; ds || dc; i += 2n) {
    dc = (dc * square) / (((i - 1n) * i) << 100n);
    ds = (ds * square) / ((i * (i + 1n)) << 100n);
    s += ds;
    c += dc;
  }
  const u = Number(s) / scale,
    v = Number(c) / scale;
  const result: [number, number] = [
    [u, v],
    [v, -u],
    [-u, -v],
    [-v, u],
  ][quadrant & 3] as [number, number];
  if (samples.size >= 512) samples.clear();
  samples.set(a, result);
  return result;
}
