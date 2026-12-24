/**
 * La terra attorno al campo di regata: quote vere su due griglie, una fitta vicino e una larga per l'orizzonte.
 * Da qui vengono la costa sulla carta e nella scena, la distanza da riva, il ridosso e il mare che cresce con lo spazio libero.
 * Coordinate del gioco: x = est, z = sud, metri dal centro della linea di partenza.
 */
import { clamp, headingVec, lerp } from '../core/math.js';
import { LAKE } from './atlas.js';
import { calm } from './calm.js';
import { squared } from './distance.js';
import { FINER, SIZE, metresPerPixel, toTile } from './tiles.js';
import { level, onLake, onPond, sketch, survey, trim, under } from './waterline.js';

export const NEAR = { n: 512, step: 32 };   // 16 km di lato
export const FAR = { n: 256, step: 500 };   // 128 km di lato: i monti sull'orizzonte
const WET = 0.8;                            // m sopra il livello dell'acqua sotto cui un punto è ancora acqua
const AGROUND = 9;                          // m dalla riva a cui si tocca
const POND = 500;                           // punti della griglia fitta: mezzo chilometro quadrato, il lago più piccolo

/** Metri per grado di latitudine e di longitudine a una certa latitudine (ellissoide WGS84). */
export function degrees(lat) {
  const a = (lat * Math.PI) / 180;
  return [111132.92 - 559.82 * Math.cos(2 * a) + 1.175 * Math.cos(4 * a), 111412.84 * Math.cos(a) - 93.5 * Math.cos(3 * a) + 0.118 * Math.cos(5 * a)];
}

/** Quote su una griglia quadrata centrata sul posto, più la distanza dalla riva: positiva in acqua, negativa a terra. */
export class Grid {
  constructor(h, { n, step }) {
    Object.assign(this, { n, step, h, half: (n * step) / 2 });
    const wet = (k) => h[k] <= WET;
    this.dry = h.some((v) => v > WET);
    this.shore = null;
    if (!this.dry) return;
    const land = squared((k) => !wet(k), n), water = squared(wet, n);
    this.shore = new Float32Array(n * n);
    for (let k = 0; k < this.shore.length; k++) this.shore[k] = clamp((Math.sqrt(land[k]) - Math.sqrt(water[k])) * step, -30000, 30000);
    // Il confine vero passa fra due celle, dove la quota taglia il livello dell'acqua.
    for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
      const k = j * n + i; if (Math.abs(this.shore[k]) > step * 1.01) continue;
      const here = h[k] - WET; let near = 1;
      for (const o of [1, -1, n, -n]) { const there = h[k + o] - WET; if ((here > 0) !== (there > 0)) near = Math.min(near, here / (here - there)); }
      this.shore[k] = (here > 0 ? -1 : 1) * near * step;
    }
  }
  has(x, z) { return Math.abs(x) < this.half - this.step && Math.abs(z) < this.half - this.step; }
  sample(data, x, z) {
    const { n, step, half } = this, u = clamp((x + half) / step - 0.5, 0, n - 1.001), v = clamp((z + half) / step - 0.5, 0, n - 1.001), i = Math.floor(u), j = Math.floor(v), k = j * n + i;
    return lerp(lerp(data[k], data[k + 1], u - i), lerp(data[k + n], data[k + n + 1], u - i), v - j);
  }
}

const RAY = Array.from({ length: 26 }, (_, i) => 45 * 1.22 ** i); // m sopravento a cui si guarda se c'è un rilievo, fino a 6,5 km
const LEE = { n: 128, step: 128 };

export class Land {
  /** `near` e `far` sono griglie di quote sopra il livello dell'acqua. `dx, dz`: quanto la linea di partenza sta scostata dal posto scelto. */
  constructor({ lat, lon, name = '', near = null, far = null, dx = 0, dz = 0 }) { Object.assign(this, { lat, lon, name, near, far, dx, dz, lee: null, level: 0 }); }
  get empty() { return !this.near?.dry && !this.far?.dry; }
  /** La stessa terra vista da un campo di regata spostato. */
  moved(dx, dz) { const land = new Land({ ...this, dx, dz }); land.level = this.level; return land; }

  height(x, z) { const a = x + this.dx, b = z + this.dz; return this.near?.has(a, b) ? this.near.sample(this.near.h, a, b) : this.far?.has(a, b) ? this.far.sample(this.far.h, a, b) : -100; }
  /** Metri dalla riva: positivi in acqua. */
  shore(x, z) {
    const a = x + this.dx, b = z + this.dz, { near, far } = this, inside = near?.has(a, b);
    const close = inside && near.shore ? near.sample(near.shore, a, b) : 30000, edge = inside ? near.half - Math.max(Math.abs(a), Math.abs(b)) : -1e9;
    // Oltre il bordo della griglia fitta può esserci terra più vicina: lì si guarda anche quella larga.
    if (close <= edge || !far?.shore || !far.has(a, b)) return close;
    return Math.min(close, Math.max(edge, far.sample(far.shore, a, b)));
  }
  aground(x, z) { return this.shore(x, z) < AGROUND; }
  /** Verso della riva più lontana: da che parte andare per tornare al largo. */
  seaward(x, z) { const d = 24, u = this.shore(x + d, z) - this.shore(x - d, z), v = this.shore(x, z + d) - this.shore(x, z - d), n = Math.hypot(u, v) || 1; return [u / n, v / n]; }
  /** Punto geografico di una posizione di gioco, e viceversa. */
  toGeo(x, z) { const [a, b] = degrees(this.lat); return { lat: this.lat - (z + this.dz) / a, lon: this.lon + (x + this.dx) / b }; }
  fromGeo({ lat, lon }) { const [a, b] = degrees(this.lat); return { x: (lon - this.lon) * b - this.dx, z: (this.lat - lat) * a - this.dz }; }

  /** Vero se andando dritti da `a` a `b` si passa a meno di `margin` metri dalla riva. */
  crosses(a, b, margin = 25) {
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    for (let s = 0; s <= d;) {
      const f = d ? s / d : 0, room = this.shore(a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f);
      if (room < margin) return true;
      s += Math.max(15, (room - margin) * 0.7);
    }
    return false;
  }
  /** Chilometri di mare aperto da cui arriva il vento; null se la terra è oltre l'orizzonte della griglia. */
  fetch(twd) {
    if (!this.far?.dry && !this.near?.dry) return null;
    let sum = 0, open = 0;
    // Le onde arrivano da un ventaglio di direzioni: conta di più quella del vento.
    for (const [off, w] of [[0, 0.4], [-22, 0.2], [22, 0.2], [-42, 0.1], [42, 0.1]]) {
      const [ux, uz] = headingVec(twd + off); let d = 0;
      while (d < 60000 && this.shore(ux * d, uz * d) > 0) d += 250;
      if (d >= 60000) open += w; sum += w * d;
    }
    return open > 0.75 ? null : Math.max(1.5, (sum + open * 60000) / 1000);
  }

  /**
   * Sposta il campo di regata nel punto più vicino in cui sta tutto in acqua. `field`: punti [x, z, acqua libera] da tenere in mare.
   * Ritorna [dx, dz] rispetto al posto scelto, oppure null se lì attorno non ci sta.
   */
  settle(field) {
    const fits = (dx, dz) => field.every(([x, z, room]) => this.shore(x + dx - this.dx, z + dz - this.dz) > room);
    if (fits(0, 0)) return [0, 0];
    for (let r = 200; r < 16000; r += r < 3000 ? 150 : 400) for (let i = 0, n = Math.max(12, Math.round(r / 90)); i < n; i++) {
      const a = (i / n) * Math.PI * 2, dx = Math.round(Math.sin(a) * r), dz = Math.round(-Math.cos(a) * r);
      if (fits(dx, dz)) return [dx, dz];
    }
    return null;
  }

  /** Come `settle`, ma cerca un punto da cui guardando verso `brg` si veda il rilievo più bello dei dintorni. */
  facing(brg, field) {
    const grid = this.near?.dry ? this.near : this.far?.dry ? this.far : null; if (!grid) return null;
    let best = 0, peak = null;
    for (let j = 4; j < grid.n; j += 8) for (let i = 4; i < grid.n; i += 8) { const x = (i + 0.5) * grid.step - grid.half, z = (j + 0.5) * grid.step - grid.half, h = grid.h[j * grid.n + i], view = h > 2 ? (h + 25) / (1500 + Math.hypot(x, z)) : 0; if (view > best) { best = view; peak = [x, z]; } }
    if (!peak) return null;
    const free = (dx, dz) => field.every(([x, z, room]) => this.shore(x + dx - this.dx, z + dz - this.dz) > room);
    for (let d = 1100; d < 9000; d += 200) for (const off of [0, 6, -6, 12, -12]) { const [ux, uz] = headingVec(brg + off), at = [Math.round(peak[0] - ux * d), Math.round(peak[1] - uz * d)]; if (free(...at)) return at; }
    return null;
  }

  /** Prepara il ridosso per un vento da `twd`: dietro a un rilievo l'aria cala per una quindicina di volte la sua altezza. */
  setWind(twd) {
    if (!this.near?.dry && !this.far?.dry) { this.lee = null; return; }
    if (this.lee && Math.abs(((twd - this.lee.twd + 540) % 360) - 180) < 3) return;
    const { n, step } = LEE, half = (n * step) / 2, raw = new Float32Array(n * n), [ux, uz] = headingVec(twd);
    for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) {
      const x = (i + 0.5) * step - half - this.dx, z = (j + 0.5) * step - half - this.dz; let worst = 0;
      if (this.shore(x, z) > -200) for (const d of RAY) {
        const high = this.height(x + ux * d, z + uz * d) - 4;
        if (high > 3) worst = Math.max(worst, 0.8 / (1 + (d / (7 * high)) ** 2));
      }
      raw[k] = 1 - worst;
    }
    // La scia si allarga e si confonde: due passate di media tolgono i bordi netti.
    let grid = raw;
    for (let pass = 0; pass < 2; pass++) { const next = new Float32Array(n * n); for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) { let s = 0, c = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const p = i + a, q = j + b; if (p < 0 || q < 0 || p >= n || q >= n) continue; const w = a && b ? 1 : a || b ? 2 : 4; s += grid[q * n + p] * w; c += w; } next[k] = s / c; } grid = next; }
    this.lee = { twd, n, step, half, grid, any: grid.some((v) => v < 0.97) };
  }
  /** Quanta parte del vento arriva in un punto, da 0,2 a 1. */
  shelter(x, z) {
    const { lee } = this;
    if (!lee?.any) return 1;
    const u = (x + this.dx + lee.half) / lee.step - 0.5, v = (z + this.dz + lee.half) / lee.step - 0.5;
    if (u < 0 || v < 0 || u >= lee.n - 1 || v >= lee.n - 1) return 1;
    const i = Math.floor(u), j = Math.floor(v), k = j * lee.n + i, { grid, n } = lee;
    return lerp(lerp(grid[k], grid[k + 1], u - i), lerp(grid[k + n], grid[k + n + 1], u - i), v - j);
  }
}

/**
 * Scarica le quote attorno a un posto e le mette sulle due griglie, contate dal pelo dell'acqua in cui si naviga. Con l'atlante, che
 * può anche essere ancora in arrivo, si correggono i posti in cui i dati hanno il mare alla quota sbagliata; senza, si prendono come sono.
 */
export async function loadLand(tiles, { lat, lon, name = '' }, map = null) {
  const here = { lat, lon }, z = clamp(Math.ceil(Math.log2(metresPerPixel(lat, 0) / 40)), 6, 13), [a, b] = degrees(lat);
  let [wide, atlas] = await Promise.all([quotas(tiles, here, FAR, z - 4), map]), fine = null, quota = 0;
  const view = ({ n, step }) => under(atlas, { size: n * step, lat: (f) => lat - ((f - 0.5) * n * step) / a, lon: (f) => lon + ((f - 0.5) * n * step) / b });
  const seen = atlas && view(NEAR), lake = atlas ? atlas.lakeAt(here) : -1, middle = (h, { n }) => h[(n / 2) * n + n / 2];
  // Vicino serve il dettaglio solo se c'è terra, nei dati o nell'atlante.
  const ashore = wide.some((v, k) => v > WET && Math.max(Math.abs((k % FAR.n) + 0.5 - FAR.n / 2), Math.abs(Math.floor(k / FAR.n) + 0.5 - FAR.n / 2)) < FAR.n * 0.08);
  if (lake >= 0 || ashore || seen?.off.some((d, k) => d < 0 && seen.inside(k))) fine = await quotas(tiles, here, NEAR, z);
  const pond = lake < 0 && fine && middle(fine, NEAR) > 3 && !(atlas && !atlas.isLand(here)) ? onPond(fine, NEAR.n, middle(fine, NEAR), POND) : null;
  if (lake >= 0) {
    quota = survey(fine, NEAR.n, seen).lakes.get(LAKE + lake) ?? middle(fine, NEAR);
    fine = onLake(fine, NEAR.n, seen, LAKE + lake, quota); wide = onLake(wide, FAR.n, view(FAR), LAKE + lake, quota);
  } else if (pond) {
    quota = middle(fine, NEAR); fine = pond; wide = onPond(wide, FAR.n, quota);
  } else if (atlas) {
    const from = view(FAR), found = survey(wide, FAR.n, from), close = fine && survey(fine, NEAR.n, seen);
    // Qui si è scelto di navigare: se per otto chilometri attorno i dati non hanno acqua, la costa si prende dall'atlante.
    const lost = close && (close.broken || close.doubt);
    wide = found.broken ? sketch(wide, FAR.n, from) : lost ? trim(wide, FAR.n, from) : level(wide, FAR.n, from, found);
    if (fine) fine = lost ? sketch(fine, NEAR.n, seen) : level(fine, NEAR.n, seen, close);
  }
  if (fine) calm(fine, NEAR.n, NEAR.step, WET);
  const land = new Land({ lat, lon, name, near: fine && new Grid(fine, NEAR), far: new Grid(wide, FAR) });
  land.level = quota;
  return land;
}

/** Quote su una griglia, lette dai tasselli che la coprono. */
async function quotas(tiles, { lat, lon }, { n, step }, z) {
  const [a, b] = degrees(lat), half = (n * step) / 2, count = 2 ** z;
  const px = new Float64Array(n), py = new Float64Array(n);
  for (let i = 0; i < n; i++) { px[i] = toTile(0, lon + ((i + 0.5) * step - half) / b, z)[0] * SIZE - 0.5; py[i] = toTile(clamp(lat - ((i + 0.5) * step - half) / a, -85, 85), 0, z)[1] * SIZE - 0.5; }
  const x0 = Math.floor(px[0] / SIZE), x1 = Math.floor((px[n - 1] + 1) / SIZE), y0 = Math.max(0, Math.floor(py[0] / SIZE)), y1 = Math.min(count - 1, Math.floor((py[n - 1] + 1) / SIZE)), wide = x1 - x0 + 1;
  const jobs = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) jobs.push(tiles.get(z, ((x % count) + count) % count, y, true));
  const all = await Promise.all(jobs), W = wide * SIZE, H = (y1 - y0 + 1) * SIZE;
  const read = (x, y) => { const p = clamp(x - x0 * SIZE, 0, W - 1), q = clamp(y - y0 * SIZE, 0, H - 1); return all[Math.floor(q / SIZE) * wide + Math.floor(p / SIZE)][(q % SIZE) * SIZE + (p % SIZE)] / FINER; };
  const h = new Float32Array(n * n);
  for (let j = 0, k = 0; j < n; j++) { const v = Math.floor(py[j]), fv = py[j] - v; for (let i = 0; i < n; i++, k++) { const u = Math.floor(px[i]), fu = px[i] - u; h[k] = lerp(lerp(read(u, v), read(u + 1, v), fu), lerp(read(u, v + 1), read(u + 1, v + 1), fu), fv); } }
  return h;
}
