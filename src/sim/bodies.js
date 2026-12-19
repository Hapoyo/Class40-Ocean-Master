/**
 * Corpi che si toccano: scafi, boe ormeggiate e barca comitato.
 * Gli urti sono impulsi nel piano dell'acqua applicati nel punto di contatto, quindi una botta
 * a prua fa girare e una al centro sposta di lato.
 */
import { KN, clamp, deg, headingVec, interp, rad } from '../core/math.js';

/** Semilarghezza in coperta e quota del bordo, uguali a quelle del modello 3D (z positiva verso prua). */
const HALF_BEAM = [[-6.095, 2.06], [-4.6, 2.17], [-2.5, 2.23], [-0.5, 2.235], [1.2, 2.17], [2.6, 2.0], [4.095, 1.56], [5.1, 1.0], [5.895, 0.222], [6.095, 0.05]];
const SHEER = [[-6.095, 1.06], [-3, 1.12], [0, 1.21], [3, 1.33], [6.095, 1.45]];
export const halfBeam = (z) => interp(HALF_BEAM, z);
export const sheer = (z) => interp(SHEER, z);

const STATIONS = [-6.095, -4, -2, 0, 2, 3.4, 4.6, 5.5, 6.095];
/** Contorno dello scafo in assi barca [dritta, prua], in senso orario visto dall'alto. */
const OUTLINE = [...[...STATIONS].reverse().map((z) => [halfBeam(z), z]), ...STATIONS.map((z) => [-halfBeam(z), z])];
const REACH = 6.5;

/** Contorno nel mondo: coppie [x, z]. */
export function hullOutline(b) {
  const [fx, fz] = headingVec(b.heading);
  return OUTLINE.map(([s, f]) => [b.x + fx * f - fz * s, b.z + fz * f + fx * s]);
}

/** Distanza con segno da un poligono convesso (negativa dentro) e normale uscente del lato più vicino. */
function outside(poly, x, z) {
  let best = -Infinity, nx = 0, nz = 0, near = Infinity, px = 0, pz = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b[0] - a[0], ez = b[1] - a[1], l = Math.hypot(ex, ez) || 1e-9;
    const ox = ez / l, oz = -ex / l, d = (x - a[0]) * ox + (z - a[1]) * oz;
    if (d > best) { best = d; nx = ox; nz = oz; }
    const t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / (l * l), 0, 1), qx = a[0] + ex * t, qz = a[1] + ez * t, r = Math.hypot(x - qx, z - qz);
    if (r < near) { near = r; px = qx; pz = qz; }
  }
  if (best <= 0) return { d: best, nx, nz };
  return { d: near, nx: (x - px) / (near || 1), nz: (z - pz) / (near || 1) };
}

/** Contatto fra due scafi: punto, normale da a verso b e profondità; null se non si toccano. */
export function hullContact(a, b) {
  if (Math.hypot(a.x - b.x, a.z - b.z) > 2 * REACH) return null;
  const pa = hullOutline(a), pb = hullOutline(b);
  // Asse di minima compenetrazione fra i lati dei due contorni.
  let best = null;
  for (const [ref, other, sign] of [[pa, pb, 1], [pb, pa, -1]]) for (let i = 0; i < ref.length; i++) {
    const p = ref[i], q = ref[(i + 1) % ref.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (l < 1e-6) continue;
    const nx = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l;
    let low = Infinity;
    for (const v of other) low = Math.min(low, (v[0] - p[0]) * nx + (v[1] - p[1]) * nz);
    if (low >= 0) return null;
    if (!best || low > best.low) best = { low, nx: nx * sign, nz: nz * sign };
  }
  let x = 0, z = 0, n = 0;
  for (const [poly, mine] of [[pa, pb], [pb, pa]]) for (const v of mine) if (outside(poly, v[0], v[1]).d < 0.02) { x += v[0]; z += v[1]; n++; }
  if (!n) { x = (a.x + b.x) / 2; z = (a.z + b.z) / 2; n = 1; }
  return { x: x / n, z: z / n, nx: best.nx, nz: best.nz, depth: -best.low };
}

const INERTIA = 0.085; // frazione di m·L² per l'imbardata, acqua trascinata compresa

/** Vista di una barca come corpo rigido: velocità in m/s nel mondo, rotazione in rad/s oraria. */
function hullBody(b) {
  const m = 5200, [vx, vz] = headingVec(b.heading + b.leeway), v = b.speed * KN;
  return {
    x: b.x, z: b.z, im: 1 / m, ii: 1 / (m * 12.19 ** 2 * INERTIA), vx: vx * v + b.pushX, vz: vz * v + b.pushZ, w: rad(b.yawRate),
    apply(jx, jz, spin) {
      const [fx, fz] = headingVec(b.heading), along = (jx * fx + jz * fz) / m, sx = jx / m - fx * along, sz = jz / m - fz * along;
      b.speed = Math.max(0, b.speed + along / KN); b.pushX += sx; b.pushZ += sz;
      b.yawRate = clamp(b.yawRate + deg(spin / (m * 12.19 ** 2 * INERTIA)), -35, 35);
      b.heelRate += clamp(-(sx * -fz + sz * fx) * 0.35, -0.6, 0.6); // la botta arriva sotto il baricentro: lo scafo rolla
    },
    move(dx, dz) { b.x += dx; b.z += dz; },
  };
}

/** Risolve un urto. Normale da a verso b. Ritorna l'impulso in N·s. */
function resolve(a, b, hit, bounce, friction) {
  const ax = hit.x - a.x, az = hit.z - a.z, bx = hit.x - b.x, bz = hit.z - b.z;
  // Rotazione oraria positiva con x = est e z = sud: v = w × r = (-w·rz, w·rx).
  const rvx = b.vx - b.w * bz - a.vx + a.w * az, rvz = b.vz + b.w * bx - a.vz - a.w * ax;
  const along = (tx, tz) => { const ca = ax * tz - az * tx, cb = bx * tz - bz * tx; return a.im + b.im + ca * ca * a.ii + cb * cb * b.ii; };
  const vn = rvx * hit.nx + rvz * hit.nz, total = a.im + b.im;
  const fix = Math.max(0, hit.depth - 0.01) * 0.7;
  a.move(-hit.nx * fix * (a.im / total), -hit.nz * fix * (a.im / total)); b.move(hit.nx * fix * (b.im / total), hit.nz * fix * (b.im / total));
  if (vn >= 0) return 0;
  const jn = (-(1 + (vn < -0.4 ? bounce : 0)) * vn) / along(hit.nx, hit.nz);
  const tx = -hit.nz, tz = hit.nx, vt = rvx * tx + rvz * tz, jt = clamp(-vt / along(tx, tz), -friction * jn, friction * jn);
  const jx = hit.nx * jn + tx * jt, jz = hit.nz * jn + tz * jt;
  a.apply(-jx, -jz, -(ax * jz - az * jx)); b.apply(jx, jz, bx * jz - bz * jx);
  return jn;
}

/** Urto fra due barche. Ritorna { impulse, x, z } oppure null. */
export function collideHulls(a, b) {
  const hit = hullContact(a, b);
  return hit && { ...hit, impulse: resolve(hullBody(a), hullBody(b), hit, 0.12, 0.18) };
}

/**
 * Boa gonfiabile o barca comitato all'ormeggio. Galleggia, segue l'acqua delle onde e la corrente,
 * tira sulla catena, si inclina e torna dritta; se viene urtata scappa, gira e si corica.
 */
export class Float {
  constructor(at, { radius = 1.4, mass = 520, slack = 1.2, heavy = false, mark = null } = {}) {
    Object.assign(this, { anchor: { x: at.x, z: at.z }, x: at.x, z: at.z, radius, mass, slack, heavy, mark });
    this.vx = this.vz = 0; this.w = 0; this.yaw = 0; this.y = 0; this.vy = 0;
    this.tiltX = this.tiltZ = 0; this.rateX = this.rateZ = 0; // inclinazione (rad) verso +x e +z
    this.knock = 0; this.lastHit = -1e9;
    this.water = { y: 0, ux: 0, uz: 0 };
  }
  step(dt, sea, current, wind) {
    const { water } = this, [cx, cz] = headingVec(current.dir), [wx, wz] = headingVec(wind.twd + 180);
    sea.particle(this.x, this.z, water);
    const top = sea.heightAt(this.x, this.z), e = this.radius;
    // Trascinamento dell'acqua, spinta del vento sulla parte emersa, richiamo della catena.
    const drag = this.heavy ? 0.5 : 2.2, lean = 0.004 * wind.tws ** 2 * KN;
    const dx = this.x - this.anchor.x, dz = this.z - this.anchor.z, r = Math.hypot(dx, dz), pull = r > this.slack ? (r - this.slack) * (this.heavy ? 0.9 : 1.6) / r : 0;
    const ux = water.ux + cx * current.speed * KN, uz = water.uz + cz * current.speed * KN;
    this.vx += ((ux - this.vx) * drag + wx * lean * 0.4 - dx * pull) * dt; this.vz += ((uz - this.vz) * drag + wz * lean * 0.4 - dz * pull) * dt;
    if (r > this.slack) { const out = (this.vx * dx + this.vz * dz) / r; if (out > 0) { const f = Math.min(1, dt * 1.5) * out / r; this.vx -= dx * f; this.vz -= dz * f; } }
    this.x += this.vx * dt; this.z += this.vz * dt;
    this.vy += ((top - this.y) * (this.heavy ? 14 : 34) - (this.vy) * (this.heavy ? 4 : 5)) * dt; this.y += this.vy * dt;
    // Raddrizzamento rispetto alla superficie dell'onda, più la trazione della catena al piede.
    const slopeX = (sea.heightAt(this.x + e, this.z) - sea.heightAt(this.x - e, this.z)) / (2 * e), slopeZ = (sea.heightAt(this.x, this.z + e) - sea.heightAt(this.x, this.z - e)) / (2 * e);
    const k = this.heavy ? 5 : 11, c = this.heavy ? 1.6 : 1.5;
    const goalX = -slopeX * 0.8 + wx * lean * 0.05 + dx * pull * 0.12, goalZ = -slopeZ * 0.8 + wz * lean * 0.05 + dz * pull * 0.12;
    this.rateX += ((goalX - this.tiltX) * k - this.rateX * c) * dt; this.rateZ += ((goalZ - this.tiltZ) * k - this.rateZ * c) * dt;
    this.tiltX = clamp(this.tiltX + this.rateX * dt, -1.2, 1.2); this.tiltZ = clamp(this.tiltZ + this.rateZ * dt, -1.2, 1.2);
    this.w *= Math.exp(-dt * (this.heavy ? 1.2 : 0.5)); this.yaw += this.w * dt;
    this.knock *= Math.exp(-dt * 1.1);
  }
  /** Urto con uno scafo. Ritorna { impulse, x, z } oppure null. */
  collide(boat) {
    if (Math.hypot(boat.x - this.x, boat.z - this.z) > REACH + this.radius) return null;
    const near = outside(hullOutline(boat), this.x, this.z);
    if (near.d > this.radius) return null;
    const hit = { x: this.x - near.nx * Math.min(this.radius, Math.max(near.d, 0)), z: this.z - near.nz * Math.min(this.radius, Math.max(near.d, 0)), nx: near.nx, nz: near.nz, depth: this.radius - near.d };
    const self = this, body = {
      x: this.x, z: this.z, im: 1 / this.mass, ii: 1 / (0.5 * this.mass * this.radius ** 2), vx: this.vx, vz: this.vz, w: this.w,
      apply(jx, jz, spin) {
        self.vx += jx / self.mass; self.vz += jz / self.mass; self.w += spin / (0.5 * self.mass * self.radius ** 2);
        // Lo scafo la prende in basso: la testa resta indietro e la boa si corica verso chi l'ha urtata.
        const tip = self.heavy ? 0.12 : 0.55; self.rateX -= (jx / self.mass) * tip; self.rateZ -= (jz / self.mass) * tip;
      },
      move(dx, dz) { self.x += dx; self.z += dz; },
    };
    const impulse = resolve(hullBody(boat), body, hit, this.heavy ? 0.1 : 0.45, 0.25);
    this.knock = Math.min(1, this.knock + impulse / 2500);
    return { ...hit, impulse };
  }
}
