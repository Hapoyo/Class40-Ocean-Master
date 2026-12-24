/**
 * Tela vera per le vele di prua: una rete di nodi con massa, fili che non si allungano e il vento che preme su ogni pezzetto.
 * Quando la vela porta, la tela tende alla sua forma di progetto, come fa una vela ben tagliata. Appena il vento non la tiene più è
 * libera: si arriccia all'inferitura, si sgonfia, sbatte e si riempie di colpo. Integrazione di Verlet, in assi barca.
 */
import { clamp } from '../core/math.js';
import { onSail } from './shapes.js';

const STEP = 1 / 90, ROUNDS = 4, AIR = 1.225;

export class Fabric {
  /**
   * `luff`: 'libera' (gennaker), 'cavo' (code 0, con il cavo antitorsione), 'strallo' (fiocchi).
   * `dense`: massa per metro quadro, compresa l'aria che la vela si porta dietro.
   */
  constructor({ rows, cols, luff = 'libera', dense = 0.5 }) {
    Object.assign(this, { rows, cols, luff, dense });
    const n = this.n = (rows + 1) * (cols + 1);
    this.now = new Float32Array(n * 3); this.old = new Float32Array(n * 3); this.push = new Float32Array(n * 3); this.goal = new Float32Array(n * 3); this.grip = new Float32Array(n); this.free = new Float32Array(n); this.mass = new Float32Array(n); this.seen = new Float32Array(n * 3);
    this.carry = 0; this.time = 0;
    this.clew = cols; this.top = rows * (cols + 1);
  }
  id(r, c) { return r * (this.cols + 1) + c; }

  /** Misura i fili dalla forma di progetto: `shape(s)` descrive le sezioni, come in shapes.js. */
  cut(shape) {
    const at = (s, u, out) => onSail(shape(s), u, 1, out), { rows, cols, n } = this, w = cols + 1, p = new Float32Array(n * 3), a = [0, 0, 0], b = [0, 0, 0];
    for (let r = 0, i = 0; r <= rows; r++) for (let c = 0; c <= cols; c++, i++) { at(r / rows, c / cols, a); p.set(a, i * 3); }
    const links = [], gap = (i, j) => Math.hypot(p[i * 3] - p[j * 3], p[i * 3 + 1] - p[j * 3 + 1], p[i * 3 + 2] - p[j * 3 + 2]);
    // `pull` quanto corregge se è troppo lungo, `prop` se è troppo corto.
    const link = (i, j, pull, prop = 0, rest = gap(i, j)) => links.push([i, j, Math.max(rest, 0.02), pull, prop]);
    for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) link(this.id(r, c), this.id(r + 1, c), 1, 0.04);
    for (let r = 0; r <= rows; r++) for (let c = 0; c < cols; c++) link(this.id(r, c), this.id(r, c + 1), 1, 0.04);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { link(this.id(r, c), this.id(r + 1, c + 1), 0.35, 0.02); link(this.id(r, c + 1), this.id(r + 1, c), 0.35, 0.02); }
    // La tela non si piega ad angolo vivo.
    for (let r = 0; r <= rows; r++) for (let c = 0; c + 2 <= cols; c++) link(this.id(r, c), this.id(r, c + 2), 0, 0.05, gap(this.id(r, c), this.id(r, c + 1)) * 1.25);
    for (let r = 0; r + 2 <= rows; r++) for (let c = 0; c <= cols; c++) link(this.id(r, c), this.id(r + 2, c), 0, 0.05, gap(this.id(r, c), this.id(r + 1, c)) * 1.3);
    this.links = links.length; this.ends = new Uint16Array(links.flatMap(([i, j]) => [i * 3, j * 3])); this.rest = new Float32Array(links.map((l) => l[2])); this.pull = new Float32Array(links.map((l) => l[3])); this.prop = new Float32Array(links.map((l) => l[4]));
    // Da ogni angolo nessun punto può stare più lontano della tela che c'è in mezzo.
    const along = (s0, u0, s1, u1) => { let sum = 0; at(s0, u0, a); for (let k = 1; k <= 10; k++) { at(s0 + ((s1 - s0) * k) / 10, u0 + ((u1 - u0) * k) / 10, b); sum += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); a[0] = b[0]; a[1] = b[1]; a[2] = b[2]; } return sum; };
    this.reach = [[0, 0], [1, 0], [0, 1]].map(([s, u]) => { const d = new Float32Array(n); for (let r = 0, i = 0; r <= rows; r++) for (let c = 0; c <= cols; c++, i++) d[i] = along(s, u, r / rows, c / cols) * 1.01; return d; });
    this.mass.fill(0); this.area = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = this.id(r, c), q = [i, i + 1, i + w, i + w + 1], [x1, y1, z1, x2, y2, z2] = [p[q[3] * 3] - p[q[0] * 3], p[q[3] * 3 + 1] - p[q[0] * 3 + 1], p[q[3] * 3 + 2] - p[q[0] * 3 + 2], p[q[2] * 3] - p[q[1] * 3], p[q[2] * 3 + 1] - p[q[1] * 3 + 1], p[q[2] * 3 + 2] - p[q[1] * 3 + 2]];
      const area = Math.hypot(y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2) / 2; this.area += area; for (const k of q) this.mass[k] += (area / 4) * this.dense;
    }
    for (let i = 0; i < n; i++) this.mass[i] = Math.max(this.mass[i], 0.02 * this.dense);
    return this;
  }
  /** Forma verso cui tende la tela, pancia dal lato `lee`. `grip(s, u)`: quanto la segue in quel punto, da 0 (libera) a 1. */
  aim(shape, lee, grip) {
    for (let r = 0, i = 0; r <= this.rows; r++) { const s = r / this.rows, section = shape(s); for (let c = 0; c <= this.cols; c++, i++) { const u = c / this.cols; onSail(section, u, lee, this.goal, i * 3); this.grip[i] = grip(s, u); } }
  }
  /** Mette la vela ferma nella forma che ha come obiettivo. */
  settle() { this.now.set(this.goal); this.old.set(this.goal); this.carry = 0; }
  /** Colpo: tutta la tela riceve la velocità (x, y, z) in metri al secondo. */
  jolt(x, y, z) { const { old: o } = this; for (let i = 0; i < o.length; i += 3) { o[i] -= x * STEP; o[i + 1] -= y * STEP; o[i + 2] -= z * STEP; } }

  /**
   * Un passo. `rig`: mura `tack`, penna `head`, bozzelli `blocks` a sinistra e a dritta con le lunghezze di scotta `lengths`;
   * `wind`: vento apparente in m/s; `down`: gravità; `keep(p, i)`: tiene i punti fuori da albero e randa; `sag`: cedimento dello strallo.
   */
  step(dt, rig, { wind, down, keep = null, sag = 0.02 }) {
    this.carry = Math.min(this.carry + dt, STEP * 8);
    while (this.carry >= STEP) { this.carry -= STEP; this.#tick(rig, wind, down, keep, sag); }
  }
  #tick({ tack, head, blocks, lengths }, wind, down, keep, sag) {
    const { rows, cols, n, now: p, old: o, push: f, mass, free, ends, rest, pull, prop, reach, clew, top } = this, w = cols + 1, h = STEP, hh = h * h;
    this.time += h; f.fill(0);
    // Pressione del vento su ogni quadretto, con la velocità della tela: è questa che la smorza.
    for (let r = 0; r < rows; r++) {
      const s = (r + 0.5) / rows, blow = (0.92 + 0.16 * s) * (1 + 0.05 * Math.sin(this.time * 5.3 + s * 7) + 0.035 * Math.sin(this.time * 11.7 - s * 11));
      for (let c = 0; c < cols; c++) {
        const a = (r * w + c) * 3, b = a + 3, d = a + w * 3, e = d + 3;
        const x1 = p[e] - p[a], y1 = p[e + 1] - p[a + 1], z1 = p[e + 2] - p[a + 2], x2 = p[d] - p[b], y2 = p[d + 1] - p[b + 1], z2 = p[d + 2] - p[b + 2];
        const nx = (y1 * z2 - z1 * y2) / 2, ny = (z1 * x2 - x1 * z2) / 2, nz = (x1 * y2 - y1 * x2) / 2, area = Math.sqrt(nx * nx + ny * ny + nz * nz); if (area < 1e-5) continue;
        const k = 0.25 / h, vx = (p[a] - o[a] + p[b] - o[b] + p[d] - o[d] + p[e] - o[e]) * k, vy = (p[a + 1] - o[a + 1] + p[b + 1] - o[b + 1] + p[d + 1] - o[d + 1] + p[e + 1] - o[e + 1]) * k, vz = (p[a + 2] - o[a + 2] + p[b + 2] - o[b + 2] + p[d + 2] - o[d + 2] + p[e + 2] - o[e + 2]) * k;
        const wx = wind[0] * blow - vx, wy = wind[1] * blow - vy, wz = wind[2] * blow - vz, fast = Math.sqrt(wx * wx + wy * wy + wz * wz), through = (wx * nx + wy * ny + wz * nz) / area;
        const face = Math.min(1, Math.abs(through) / (fast + 1e-4)), lift = 1.15 + 1.7 * (1 - face) * (1 - face), q = 0.5 * AIR * fast * 0.25;
        const m = q * lift * through, t = q * 0.035 * area, fx = nx * m + wx * t, fy = ny * m + wy * t, fz = nz * m + wz * t;
        f[a] += fx; f[a + 1] += fy; f[a + 2] += fz; f[b] += fx; f[b + 1] += fy; f[b + 2] += fz; f[d] += fx; f[d + 1] += fy; f[d + 2] += fz; f[e] += fx; f[e + 1] += fy; f[e + 2] += fz;
      }
    }
    const slow = 1 - 0.9 * h, weight = 0.12; // la gravità agisce solo sulla tela, non sull'aria che si porta dietro
    for (let i = 0, q = 0; i < n; i++, q += 3) for (let k = 0; k < 3; k++) { const v = clamp((p[q + k] - o[q + k]) * slow, -0.35, 0.35); o[q + k] = p[q + k]; p[q + k] += v + (f[q + k] / mass[i] + down[k] * weight) * hh; }
    const { goal, grip } = this; for (let i = 0, q = 0; i < n; i++, q += 3) { const g = grip[i] * 0.16; if (g) { p[q] += (goal[q] - p[q]) * g; p[q + 1] += (goal[q + 1] - p[q + 1]) * g; p[q + 2] += (goal[q + 2] - p[q + 2]) * g; } }
    free.fill(1); free[0] = 0; free[top] = 0; if (this.luff === 'strallo') for (let r = 0; r <= rows; r++) free[r * w] = 0;
    const pin = (i, x, y, z) => { p[i] = x; p[i + 1] = y; p[i + 2] = z; };
    const lx = head[0] - tack[0], ly = head[1] - tack[1], lz = head[2] - tack[2], long = Math.hypot(lx, ly, lz), speed = Math.hypot(wind[0], wind[1], wind[2]) || 1;
    for (let round = 0; round < ROUNDS; round++) {
      pin(0, ...tack); pin(top * 3, ...head);
      if (this.luff !== 'libera') for (let r = 1; r < rows; r++) {
        // Strallo e cavo cedono un poco sottovento al centro.
        const s = r / rows, i = r * w * 3, slack = sag * long * 4 * s * (1 - s), x = tack[0] + lx * s, y = tack[1] + ly * s, z = tack[2] + lz * s;
        if (this.luff === 'strallo') { pin(i, x + (wind[0] / speed) * slack, y, z + Math.min(0, wind[2] / speed) * slack * 0.3); continue; }
        const dx = p[i] - x, dy = p[i + 1] - y, dz = p[i + 2] - z, d = Math.hypot(dx, dy, dz), most = 0.03 + slack; if (d > most) pin(i, x + (dx / d) * most, y + (dy / d) * most, z + (dz / d) * most);
      }
      for (let k = 0, e = 0; k < this.links; k++, e += 2) {
        const i = ends[e], j = ends[e + 1], wi = free[i / 3], wj = free[j / 3], sum = wi + wj; if (!sum) continue;
        const dx = p[j] - p[i], dy = p[j + 1] - p[i + 1], dz = p[j + 2] - p[i + 2], d2 = dx * dx + dy * dy + dz * dz, l = rest[k], stiff = d2 > l * l ? pull[k] : prop[k]; if (!stiff) continue;
        const d = Math.sqrt(d2) + 1e-6, m = (stiff * (d - l)) / (d * sum);
        p[i] += dx * m * wi; p[i + 1] += dy * m * wi; p[i + 2] += dz * m * wi; p[j] -= dx * m * wj; p[j + 1] -= dy * m * wj; p[j + 2] -= dz * m * wj;
      }
      // Le scotte tirano e non spingono.
      const q = clew * 3;
      for (let k = 0; k < 2; k++) { const b = blocks[k], dx = p[q] - b[0], dy = p[q + 1] - b[1], dz = p[q + 2] - b[2], d = Math.hypot(dx, dy, dz); if (d > lengths[k]) { const m = lengths[k] / d; pin(q, b[0] + dx * m, b[1] + dy * m, b[2] + dz * m); } }
      if (round % 3 === 0) for (const [d, i] of [[reach[0], 0], [reach[1], top * 3], [reach[2], q]]) for (let j = 0, e = 0; j < n; j++, e += 3) {
        if (!free[j]) continue; const dx = p[e] - p[i], dy = p[e + 1] - p[i + 1], dz = p[e + 2] - p[i + 2], far = dx * dx + dy * dy + dz * dz; if (far > d[j] * d[j] && d[j] > 0) { const m = d[j] / Math.sqrt(far); p[e] = p[i] + dx * m; p[e + 1] = p[i + 1] + dy * m; p[e + 2] = p[i + 2] + dz * m; }
      }
    }
    if (keep) for (let i = 0; i < n; i++) if (free[i]) keep(p, i * 3);
  }

  /** Superficie liscia su una griglia più fitta: pesi delle curve B-spline, una volta sola. */
  weave(rows, cols) {
    const line = (fine, coarse) => Array.from({ length: fine + 1 }, (_, i) => { const t = (i / fine) * coarse, k = Math.min(coarse - 1, Math.floor(t)), x = t - k; return [k, (1 - x) ** 3 / 6, (3 * x ** 3 - 6 * x * x + 4) / 6, (-3 * x ** 3 + 3 * x * x + 3 * x + 1) / 6, x ** 3 / 6]; });
    this.fine = { rows, cols, r: line(rows, this.rows), c: line(cols, this.cols), mid: new Float32Array((rows + 1) * (this.cols + 1) * 3) };
    return this;
  }
  /** Scrive in `out` i punti della griglia fitta, a metà strada fra gli ultimi due passi secondo il tempo avanzato. Oltre il bordo la tela continua dritta. */
  skin(out) {
    const { rows, cols, r, c, mid } = this.fine, { now, old, seen: p } = this, w = this.cols + 1, k0 = this.carry / STEP;
    for (let i = 0; i < p.length; i++) p[i] = old[i] + (now[i] - old[i]) * k0;
    const smooth = (src, dst, [k, a, b, d, e], count, stride, last, from, to) => { // curva lungo una direzione
      const i1 = from + k * stride, i2 = i1 + stride, i0 = k ? i1 - stride : -1, i3 = k + 2 <= last ? i2 + stride : -1;
      for (let m = 0; m < count; m++) { const p1 = src[i1 + m], p2 = src[i2 + m], p0 = i0 < 0 ? 2 * p1 - p2 : src[i0 + m], p3 = i3 < 0 ? 2 * p2 - p1 : src[i3 + m]; dst[to + m] = a * p0 + b * p1 + d * p2 + e * p3; }
    };
    for (let i = 0; i <= rows; i++) smooth(p, mid, r[i], w * 3, w * 3, this.rows, 0, i * w * 3);
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) smooth(mid, out, c[j], 3, 3, this.cols, i * w * 3, (i * (cols + 1) + j) * 3);
  }
}
