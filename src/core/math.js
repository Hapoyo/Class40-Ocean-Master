/** Funzioni numeriche condivise. Angoli in gradi, rotte bussola 0-360 (0 = nord, 90 = est). */
export const KN = 0.514444; // nodi -> m/s
export const NM = 1852;     // miglia -> m

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, f) => a + (b - a) * f;
export const rad = (d) => (d * Math.PI) / 180;
export const deg = (r) => (r * 180) / Math.PI;
export const wrap360 = (d) => ((d % 360) + 360) % 360;
/** Differenza angolare a - b in (-180, 180]. */
export const angleDiff = (a, b) => {
  const d = wrap360(a - b);
  return d > 180 ? d - 360 : d;
};
export const smoothstep = (lo, hi, v) => {
  const f = clamp((v - lo) / (hi - lo), 0, 1);
  return f * f * (3 - 2 * f);
};
/** Avvicina `v` a `target` di al massimo `step`. */
export const approach = (v, target, step) =>
  Math.abs(target - v) <= step ? target : v + Math.sign(target - v) * step;

/** Interpolazione lineare a tratti su punti [[x, y], ...] ordinati. */
export function interp(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i];
    if (x <= x1) {
      const [x0, y0] = points[i - 1];
      return lerp(y0, y1, (x - x0) / (x1 - x0));
    }
  }
  return points[points.length - 1][1];
}

/** Rilevamento da A a B. Mondo: x = est, z = sud. */
export const bearing = (ax, az, bx, bz) => wrap360(deg(Math.atan2(bx - ax, az - bz)));
export const distance = (ax, az, bx, bz) => Math.hypot(bx - ax, bz - az);
/** Versore [x, z] di una rotta bussola. */
export const headingVec = (h) => [Math.sin(rad(h)), -Math.cos(rad(h))];

/** Generatore pseudo-casuale riproducibile (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const formatTime = (s) => {
  const sign = s < 0 ? '-' : '';
  const t = Math.floor(Math.abs(s));
  const h = Math.floor(t / 3600);
  const mm = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  const ss = String(t % 60).padStart(2, '0');
  return h ? `${sign}${h}:${mm}:${ss}` : `${sign}${mm}:${ss}`;
};
export const pad3 = (d) => String(Math.round(wrap360(d)) % 360).padStart(3, '0');

/** Come interp, ma con raccordo cubico monotono: adatta ai profili delle vele. */
export function smoothInterp(points, x) {
  const n = points.length;
  if (x <= points[0][0]) return points[0][1];
  if (x >= points[n - 1][0]) return points[n - 1][1];
  let i = 0;
  while (x > points[i + 1][0]) i++;
  const slope = (j) => (points[j + 1][1] - points[j][1]) / (points[j + 1][0] - points[j][0]);
  const tangent = (j) => {
    if (j === 0) return slope(0);
    if (j === n - 1) return slope(n - 2);
    const a = slope(j - 1), b = slope(j);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const h = points[i + 1][0] - points[i][0], t = (x - points[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * points[i][1] + (t3 - 2 * t2 + t) * h * tangent(i)
    + (3 * t2 - 2 * t3) * points[i + 1][1] + (t3 - t2) * h * tangent(i + 1);
}
