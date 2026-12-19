/**
 * Scafo: pesi, stabilità, resistenza e moto sulle onde.
 * Dati certificati (ORC US7589, Mach 40.3): dislocamento 4.636 kg, superficie bagnata 35,30 m²,
 * lunghezza IMS 11,469 m, momento raddrizzante 372,2 kg·m per grado, stabilità positiva fino a 121,8°.
 */
import { KN, clamp, headingVec, interp, smoothInterp } from '../core/math.js';

const RHO = 1025, G = 9.81;
export const DISPLACEMENT = 4636, CREW = 170;
export const MASS = DISPLACEMENT + CREW;
const WETTED = 35.3, LENGTH = 11.469;
export const RM_1DEG = 372.2; // kg·m per grado

/** Braccio di raddrizzamento (m). La pendenza iniziale è quella certificata, la forma oltre 10° è stimata. */
const GZ = [[0, 0], [5, 0.385], [10, 0.72], [15, 1.0], [20, 1.22], [25, 1.38], [30, 1.48], [37, 1.54], [45, 1.49], [60, 1.22], [75, 0.85], [90, 0.5], [121.8, 0], [180, -0.7]];
export const gz = (heel) => Math.sign(heel) * smoothInterp(GZ, Math.abs(heel));

/** Resistenza residua (frazione del peso) per numero di Froude: carena larga e leggera che entra in planata. */
const RESIDUARY = [[0, 0], [0.15, 0.0003], [0.2, 0.0009], [0.3, 0.0052], [0.35, 0.0102], [0.4, 0.0195], [0.45, 0.0315], [0.5, 0.0405], [0.6, 0.0495], [0.8, 0.0585], [1.0, 0.067], [1.3, 0.083], [1.7, 0.11]];

/** Resistenza all'avanzamento in newton per velocità in nodi. */
export function resistance(knots, mass = MASS) {
  const v = Math.max(0, knots) * KN;
  if (v < 0.01) return 0;
  const re = Math.max(1e5, (v * LENGTH * 0.9) / 1.19e-6);
  const cf = 0.075 / (Math.log10(re) - 2) ** 2;
  return 0.5 * RHO * WETTED * cf * 1.14 * v * v + mass * G * interp(RESIDUARY, v / Math.sqrt(G * LENGTH));
}

// Sezioni lungo lo scafo: posizione da metà lunghezza, semilarghezza al galleggiamento, immersione a riposo.
const STATIONS = [[-5.2, 1.75, 0.1], [-3.5, 1.95, 0.24], [-1.7, 2.0, 0.35], [0, 1.95, 0.39], [1.7, 1.75, 0.36], [3.5, 1.3, 0.22], [5.1, 0.6, 0.07]];
const WATERPLANE = 27; // m² efficaci, coerenti con un affondamento di circa 27 kg/mm
const areaScale = WATERPLANE / STATIONS.reduce((s, [, b]) => s + 2 * b * 1.72, 0);
const HEAVE_MASS = MASS * 2.1, PITCH_INERTIA = MASS * (0.25 * 12.19) ** 2 * 1.95;

/**
 * Moto verticale e beccheggio per sezioni: ogni sezione riceve la spinta dell'acqua
 * che trova sotto di sé. Quando la prua esce e ricade nasce il colpo sull'onda.
 */
export class Seakeeping {
  constructor(full = true) {
    this.full = full;
    this.heave = 0; this.heaveRate = 0; this.pitch = 0; this.pitchRate = 0;
    this.along = 0; this.across = 0; this.twist = 0; this.orbital = 0; this.slam = 0;
    this.sample = { y: 0, ux: 0, uz: 0 };
  }
  step(dt, boat, sea) {
    const [fx, fz] = headingVec(boat.heading), sx = -fz, sz = fx; // prua e dritta
    const list = this.full ? STATIONS : [STATIONS[0], STATIONS[3], STATIONS[6]];
    const share = this.full ? 1 : WATERPLANE / (2 * areaScale * 1.72 * list.reduce((s, [, b]) => s + b, 0));
    let force = 0, moment = 0, sumXX = 0, sumXY = 0, side = 0, bow = 0, stern = 0, bowGap = 0;
    this.slam = 0;
    for (const [x, b, draft] of list) {
      const area = b * 1.72 * areaScale * share;
      const hull = this.heave + this.pitch * x, hullRate = this.heaveRate + this.pitchRate * x;
      for (const s of this.full ? [1, -1] : [0]) {
        const off = b * 0.6 * s;
        const eta = sea.heightAt(boat.x + fx * x + sx * off, boat.z + fz * x + sz * off);
        const gap = eta - hull, a = s ? area : area * 2;
        const wet = clamp((gap + draft) / draft, 0, 1);
        force += RHO * G * a * Math.max(-draft, gap) - 5200 * a * hullRate * wet;
        moment += x * (RHO * G * a * Math.max(-draft, gap) - 5200 * a * hullRate * wet);
        sumXX += x * x; sumXY += x * eta;
        side += (s * eta) / (2 * b * 0.6);
        if (x > 3) bow += (s * eta) / (2 * b * 0.6); else if (x < -3) stern += (s * eta) / (2 * b * 0.6);
        if (x > 5) bowGap = gap + draft;
      }
    }
    const wasOut = this.bowOut;
    this.bowOut = bowGap < 0.02;
    if (wasOut && !this.bowOut) this.slam = clamp((-(this.heaveRate + this.pitchRate * 5.1) - 0.9) / 2.2, 0, 1);
    this.heaveRate = clamp(this.heaveRate + (force / HEAVE_MASS) * dt, -8, 8);
    this.heave += this.heaveRate * dt;
    this.pitchRate = clamp(this.pitchRate + (moment / PITCH_INERTIA) * dt, -1.6, 1.6);
    this.pitch = clamp(this.pitch + this.pitchRate * dt, -0.6, 0.6);
    // Pendenze medie viste dallo scafo (radianti): + prua in salita, + dritta più alta.
    this.along = Math.atan(sumXY / sumXX);
    this.across = this.full ? Math.atan(side / list.length) : 0;
    this.twist = this.full ? bow / 2 - stern / 2 : 0;
    sea.particle(boat.x, boat.z, this.sample);
    this.orbital = (this.sample.ux * fx + this.sample.uz * fz) / KN; // nodi, positiva verso prua
    this.orbitalSide = (this.sample.ux * sx + this.sample.uz * sz) / KN;
  }
}

/** Resistenza aggiunta media (N) di un mare rispetto a uno di riferimento, navigandogli contro. */
export function addedResistance(hs, tp, baseHs, baseTp, headness) {
  const one = (h, t) => (430 * h * h) / (1 + ((1.56 * t * t) / 75) ** 2);
  return clamp(one(hs, tp) - one(baseHs, baseTp), -400, 2600) * headness;
}

