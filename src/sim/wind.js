/**
 * Campo di vento a 10 m: celle di raffica che viaggiano sull'acqua, allungate nel verso del vento,
 * con fronte ripido e coda lenta. La raffica porta giù aria più alta: rinforza, ruota a destra
 * (emisfero nord) e si apre a ventaglio. Lo shader del mare legge la stessa mappa.
 */
import { KN, clamp, headingVec, lerp, rng, wrap360 } from '../core/math.js';

export const GUST_GRID = 192;
export const GUST_TILE = 2600; // metri coperti da una ripetizione della mappa
const VEER = 5, FAN = 600;

/** Rumore periodico in [-1, 1]; `stretch` allunga le celle lungo il primo asse. */
export function makeNoiseGrid(seed, size = GUST_GRID, stretch = 1) {
  const out = new Float32Array(size * size), random = rng(seed);
  for (const [cells, weight] of [[8, 0.5], [16, 0.32], [32, 0.18]]) {
    const cu = Math.max(2, Math.round(cells / stretch)), cv = cells;
    const lattice = Array.from({ length: cu * cv }, () => random() * 2 - 1);
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const u = (i / size) * cu, v = (j / size) * cv, i0 = Math.floor(u), j0 = Math.floor(v);
        const fu = u - i0, fv = v - j0, su = fu * fu * (3 - 2 * fu), sv = fv * fv * (3 - 2 * fv);
        const at = (a, b) => lattice[(b % cv) * cu + (a % cu)];
        out[j * size + i] += weight * lerp(lerp(at(i0, j0), at(i0 + 1, j0), su), lerp(at(i0, j0 + 1), at(i0 + 1, j0 + 1), su), sv);
      }
    }
  }
  return normalize(out);
}
function normalize(grid) {
  let mean = 0, max = 0;
  for (const v of grid) mean += v / grid.length;
  for (let i = 0; i < grid.length; i++) { grid[i] -= mean; max = Math.max(max, Math.abs(grid[i])); }
  for (let i = 0; i < grid.length; i++) grid[i] /= max;
  return grid;
}
/** Mappa delle raffiche: il primo asse punta sottovento, quindi il fronte è sul lato alto di u. */
function makeGustGrid(seed, size = GUST_GRID) {
  const grid = makeNoiseGrid(seed, size, 1);
  const decay = Math.exp(-(GUST_TILE / size) / 480); // la coda si smorza in mezzo chilometro, circa un minuto
  for (let j = 0; j < size; j++) {
    let tail = -1;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = size - 1; i >= 0; i--) {
        const k = j * size + i;
        tail = Math.max(grid[k], (tail + 1) * decay - 1);
        if (pass) grid[k] = tail;
      }
    }
  }
  return normalize(grid);
}

export function sampleGrid(grid, u, v, size = GUST_GRID) {
  const x = (u - Math.floor(u)) * size, y = (v - Math.floor(v)) * size, i = Math.floor(x), j = Math.floor(y);
  const at = (a, b) => grid[(b % size) * size + (a % size)];
  return lerp(lerp(at(i, j), at(i + 1, j), x - i), lerp(at(i, j + 1), at(i + 1, j + 1), x - i), y - j);
}

export class WindField {
  /** tws in nodi, twd = provenienza, gust = raffica massima in nodi, shift = ampiezza dei salti in gradi. */
  constructor({ tws = 14, twd = 0, gust = tws * 1.25, shift = 6, seed = 7, south = false } = {}) {
    this.seed = seed;
    this.grid = makeGustGrid(seed);
    this.shiftGrid = makeNoiseGrid(seed + 101);
    this.origin = { x: 0, z: 0 }; this.travel = 0; // centro della mappa e strada fatta dalle celle
    this.time = 0; this.veer = south ? -VEER : VEER;
    this.land = null; // coste e rilievi che riparano
    const random = rng(seed + 5);
    this.phase = [random() * 6.28, random() * 6.28]; this.period = [240 + random() * 160, 620 + random() * 380];
    this.set({ tws, twd, gust, shift });
  }
  /** `pivot` è il punto attorno a cui ruotare la mappa perché lì il vento non faccia scatti. */
  set({ tws, twd, gust, shift }, pivot = null) {
    const uv = pivot && this.axis ? this.toMap(pivot.x, pivot.z) : null;
    if (tws !== undefined) this.tws = clamp(tws, 0, 60);
    if (twd !== undefined) this.twd = wrap360(twd);
    this.gust = Math.max(this.tws, gust ?? this.gust ?? this.tws * 1.25);
    if (shift !== undefined) this.shift = shift;
    this.axis = headingVec(this.twd + 180);
    if (uv) {
      const [ax, az] = this.axis, u = uv[0] + this.travel, v = uv[1];
      this.origin = { x: pivot.x - (ax * u - az * v), z: pivot.z - (az * u + ax * v) };
    }
  }
  advance(dt) { this.time += dt; this.travel += this.tws * KN * 0.8 * dt; }
  /** Coordinate sulla mappa in metri: u sottovento, v verso destra guardando sottovento. */
  toMap(x, z, ahead = 0) {
    const [ax, az] = this.axis, dx = x - this.origin.x, dz = z - this.origin.z;
    return [dx * ax + dz * az - this.travel - this.tws * KN * 0.8 * ahead, -dx * az + dz * ax];
  }
  /** Intensità locale della raffica in [-1, 1]. */
  gustAt(x, z) { const [u, v] = this.toMap(x, z); return sampleGrid(this.grid, u / GUST_TILE, v / GUST_TILE); }
  /** Vento in un punto; con `ahead` quello che le raffiche in viaggio vi porteranno fra tanti secondi. */
  at(x, z, ahead = 0) {
    const [u, v] = this.toMap(x, z, ahead), T = GUST_TILE;
    const g = sampleGrid(this.grid, u / T, v / T);
    const ripple = sampleGrid(this.shiftGrid, (u * 7.3) / T, (v * 7.3) / T);      // turbolenza di pochi secondi
    const wide = sampleGrid(this.shiftGrid, u / (T * 1.9) + 0.31, v / (T * 1.9) + 0.17);
    const spread = this.gust - this.tws, open = this.land ? this.land.shelter(x, z) : 1;
    // Dietro a un rilievo la media cala ma le raffiche arrivano quasi intere, e girano.
    const tws = Math.max(0, this.tws * open + ((g > 0 ? g * spread : g * spread * 0.65) + ripple * spread * 0.16) * (0.5 + 0.5 * open));
    const slope = (sampleGrid(this.grid, u / T, (v + 25) / T) - sampleGrid(this.grid, u / T, (v - 25) / T)) / 50;
    const puffiness = this.tws > 1 ? clamp(spread / this.tws, 0, 0.6) / 0.25 : 0;
    const fan = clamp(-slope * FAN, -7, 7);
    const slow = 0.62 * Math.sin((this.time / this.period[0]) * Math.PI * 2 + this.phase[0]) + 0.38 * Math.sin((this.time / this.period[1]) * Math.PI * 2 + this.phase[1]);
    const turn = this.shift * (0.65 * slow + 0.55 * wide) + (this.veer * g + fan + ripple * 1.6) * Math.min(1.4, puffiness) * Math.min(1, this.shift / 4);
    return { tws, twd: wrap360(this.twd + turn + (1 - open) * (wide + ripple) * 28), gust: g };
  }
}

const BEAUFORT = [[1, 'calma'], [4, 'bava di vento'], [7, 'brezza leggera'], [11, 'brezza tesa'], [17, 'vento moderato'], [22, 'vento teso'], [28, 'vento fresco'], [34, 'vento forte'], [41, 'burrasca'], [48, 'burrasca forte'], [Infinity, 'tempesta']];
/** Forza e nome del vento nella scala Beaufort. */
export function beaufort(tws) { const force = BEAUFORT.findIndex(([below]) => Math.round(tws) < below); return { force, name: BEAUFORT[force][1] }; }

/**
 * Coperta: dietro le vele di un'altra barca, lungo il suo vento apparente, il vento cala.
 * Ritorna il fattore moltiplicativo per chi si trova in `x, z`.
 */
export function windShadow(x, z, other) {
  const [dx, dz] = headingVec(other.heading + other.awa + 180); // verso dell'aria che lascia le vele
  const rx = x - other.x, rz = z - other.z, along = rx * dx + rz * dz;
  if (along < 4 || along > 190) return 1;
  const across = -rx * dz + rz * dx, k = (other.spec?.length ?? 12.19) / 12.19, width = 5 * k + along * 0.11;
  const size = 0.55 + 0.45 * Math.min(1, Math.abs(other.awa) / 90);
  return 1 - 0.42 * size * Math.exp(-along / (75 * k)) * Math.exp(-((across / width) ** 2));
}

