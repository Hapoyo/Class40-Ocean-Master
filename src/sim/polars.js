/**
 * Polari del Class40 "Velocity", Mach 40.3, USA 145.
 * Fonte: ORC International Certificate US7589 (rif. 04560002S83, 8/9/2023), colonne 6-20 nodi.
 * 4 e 24 nodi: rapporti del Class40 "Longbow" USA 143 (certificato 2025, rif. 04560003VJ6)
 * applicati alle colonne vicine. Oltre 24 nodi e sotto l'angolo di bolina: estrapolazione.
 */
import { clamp, lerp, rad, smoothInterp } from '../core/math.js';

export const ORC = {
  tws: [6, 8, 10, 12, 14, 16, 20],
  beatAngle: [44.2, 41.1, 40.6, 38.8, 37.8, 37.5, 39.3],
  beatVmg: [4.09, 4.98, 5.56, 5.98, 6.19, 6.32, 6.54],
  runVmg: [4.12, 5.26, 6.36, 7.23, 8.04, 8.99, 11.18],
  gybeAngle: [143.0, 145.1, 145.6, 149.6, 147.6, 146.5, 138.9],
  speed: {
    52: [6.33, 7.51, 8.13, 8.61, 9.02, 9.31, 9.71],
    60: [6.76, 7.91, 8.51, 9.06, 9.54, 9.86, 10.36],
    75: [7.14, 8.24, 9.16, 9.78, 10.30, 10.72, 11.49],
    90: [7.12, 8.25, 9.29, 10.32, 11.00, 11.61, 12.63],
    110: [6.70, 8.03, 9.11, 10.35, 11.45, 12.34, 14.22],
    120: [6.38, 7.87, 9.00, 10.22, 11.25, 12.46, 14.81],
    135: [5.64, 7.27, 8.39, 9.48, 10.75, 12.07, 14.99],
    150: [4.75, 6.07, 7.34, 8.35, 9.28, 10.38, 12.91],
  },
};
const ANGLES = Object.keys(ORC.speed).map(Number);
/** Moltiplicatori per le colonne fuori certificato: [TWS, colonna di partenza, bolina, 52…150, poppa, angolo di bolina, angolo di strambata]. */
const EXTRA = [
  { tws: 4, from: 6, beat: 0.719, speed: [0.737, 0.75, 0.763, 0.754, 0.735, 0.718, 0.685, 0.695], run: 0.695, up: 46, down: 143 },
  { tws: 24, from: 20, beat: 0.997, speed: [0.999, 1.005, 1.026, 1.047, 1.092, 1.097, 1.162, 1.301], run: 1.3, up: 39.5, down: 145 },
  { tws: 30, from: 24, beat: 0.95, speed: [0.97, 0.98, 1, 1.03, 1.06, 1.08, 1.08, 1.06], run: 1.05, up: 41, down: 147 },
  { tws: 36, from: 30, beat: 0.88, speed: [0.91, 0.94, 0.97, 1, 1.02, 1.03, 1.04, 1.03], run: 1.03, up: 44, down: 149 },
  { tws: 45, from: 36, beat: 0.72, speed: [0.78, 0.82, 0.88, 0.92, 0.94, 0.95, 0.96, 0.96], run: 0.96, up: 48, down: 150 },
];

export const NO_GO = 27; // sotto questo TWA la barca non avanza

function buildColumns() {
  const columns = new Map(ORC.tws.map((tws, i) => [tws, {
    up: ORC.beatAngle[i], beat: ORC.beatVmg[i], run: ORC.runVmg[i], down: ORC.gybeAngle[i], speed: ANGLES.map((a) => ORC.speed[a][i]),
  }]));
  for (const e of EXTRA) {
    const base = columns.get(e.from);
    columns.set(e.tws, { up: e.up, down: e.down, beat: base.beat * e.beat, run: base.run * e.run, speed: base.speed.map((v, i) => v * e.speed[i]) });
  }
  return [...columns].sort((a, b) => a[0] - b[0]).map(([tws, c]) => {
    const vUp = c.beat / Math.cos(rad(c.up)), vDown = c.run / -Math.cos(rad(c.down));
    const points = [[NO_GO, vUp * 0.42], [c.up - 5, vUp * 0.855], [c.up, vUp], ...ANGLES.map((a, i) => [a, c.speed[i]])];
    if (c.down < 149) points.splice(points.findIndex((p) => p[0] > c.down), 0, [c.down, vDown]);
    points.push([165, c.run * 0.985], [180, c.run * 0.9]);
    // Campionata ogni grado: la lettura durante il gioco è una semplice interpolazione.
    return { tws, row: Float32Array.from({ length: 181 }, (_, a) => (a < NO_GO ? 0 : smoothInterp(points, a))) };
  });
}
const COLUMNS = [{ tws: 0, row: new Float32Array(181) }, ...buildColumns()];

/** Velocità in nodi sull'acqua per vento reale a 10 m `tws` (nodi) e angolo `twa` (gradi, segno ignorato). */
export function polarSpeed(tws, twa) {
  const a = Math.min(180, Math.abs(twa));
  if (a < NO_GO) return 0;
  const w = clamp(tws, 0, 45);
  let i = 1;
  while (i < COLUMNS.length - 1 && COLUMNS[i].tws < w) i++;
  const lo = COLUMNS[i - 1], hi = COLUMNS[i], f = (w - lo.tws) / (hi.tws - lo.tws);
  const k = Math.min(179, Math.floor(a)), t = a - k;
  return lerp(lerp(lo.row[k], lo.row[k + 1], t), lerp(hi.row[k], hi.row[k + 1], t), f);
}

const cache = new Map();
/** Angoli e VMG ottimali di bolina e di poppa per un dato vento. */
export function vmgTargets(tws) {
  const key = Math.round(clamp(tws, 1, 45) * 2) / 2;
  let hit = cache.get(key);
  if (!hit) {
    hit = { up: { twa: 45, vmg: 0, speed: 0 }, down: { twa: 150, vmg: 0, speed: 0 } };
    for (let a = NO_GO; a <= 180; a += 0.5) {
      const speed = polarSpeed(key, a), vmg = speed * Math.cos(rad(a));
      if (vmg > hit.up.vmg) hit.up = { twa: a, vmg, speed };
      if (-vmg > hit.down.vmg) hit.down = { twa: a, vmg: -vmg, speed };
    }
    cache.set(key, hit);
  }
  return hit;
}

