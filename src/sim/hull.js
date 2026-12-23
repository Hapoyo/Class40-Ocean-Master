/**
 * Scafo: pesi, stabilità, resistenza e moto sulle onde. I numeri di ogni barca stanno nella sua scheda, in src/boats.
 */
import { KN, clamp, headingVec, interp, smoothInterp, smoothstep } from '../core/math.js';

const RHO = 1025, G = 9.81;
/** Resistenza residua (frazione del peso) per numero di Froude: carena larga e leggera che entra in planata. */
const RESIDUARY = [[0, 0], [0.15, 0.0003], [0.2, 0.0009], [0.3, 0.0052], [0.35, 0.0102], [0.4, 0.0195], [0.45, 0.0315], [0.5, 0.0405], [0.6, 0.0495], [0.8, 0.0585], [1.0, 0.067], [1.3, 0.083], [1.7, 0.11]];

const STRIP = 1.72; // m di scafo rappresentati da ogni sezione, prima della correzione di area
/** Valori che cambiano solo per barche molto più piccole o più grandi del Class40. */
const USUAL = { heaveDamping: 5200, windage: 6, rudder: 0.9, waveDrag: 1, surf: 11, foil: null };

export class Hull {
  constructor(data) {
    Object.assign(this, USUAL, data);
    this.mass = data.displacement + data.people;
    this.areaScale = data.waterplane / data.stations.reduce((s, [, b]) => s + 2 * b * STRIP, 0);
    this.heaveMass = this.mass * 2.1; this.pitchInertia = this.mass * (0.25 * data.length) ** 2 * 1.95;
    this.bowAt = data.stations.at(-1)[0];
  }
  /** Quanto lavorano i foil a questa velocità, da 0 a 1. */
  foiling(knots) { return this.foil ? smoothstep(this.foil.from, this.foil.full, knots) : 0; }
  righting(heel) { return Math.sign(heel) * smoothInterp(this.gz, Math.abs(heel)); }
  /** Resistenza all'avanzamento in newton per velocità in nodi. */
  resistance(knots, mass = this.mass) {
    const v = Math.max(0, knots) * KN, { waterline } = this;
    if (v < 0.01) return 0;
    const re = Math.max(1e5, (v * waterline * 0.9) / 1.19e-6);
    const cf = 0.075 / (Math.log10(re) - 2) ** 2;
    return 0.5 * RHO * this.wetted * cf * 1.14 * v * v + mass * G * interp(RESIDUARY, v / Math.sqrt(G * waterline));
  }
}

/**
 * Moto verticale e beccheggio per sezioni: ogni sezione riceve la spinta dell'acqua
 * che trova sotto di sé. Quando la prua esce e ricade nasce il colpo sull'onda.
 */
export class Seakeeping {
  constructor(hull, full = true) {
    this.hull = hull; this.full = full;
    this.heave = 0; this.heaveRate = 0; this.pitch = 0; this.pitchRate = 0;
    this.along = 0; this.across = 0; this.twist = 0; this.orbital = 0; this.slam = 0;
    this.sample = { y: 0, ux: 0, uz: 0 };
  }
  step(dt, boat, sea) {
    const [fx, fz] = headingVec(boat.heading), sx = -fz, sz = fx; // prua e dritta
    const { hull: shape } = this, { stations, areaScale, bowAt } = shape;
    const list = this.full ? stations : [stations[0], stations[3], stations[6]];
    const share = this.full ? 1 : shape.waterplane / (2 * areaScale * STRIP * list.reduce((s, [, b]) => s + b, 0));
    // Sui foil la barca cerca un equilibrio più alto, con la prua che si alza.
    const fly = shape.foiling(boat.speed), up = fly * (shape.foil?.rise ?? 0), nose = fly * (shape.foil?.trim ?? 0), damp = shape.heaveDamping;
    let force = 0, moment = 0, sumXX = 0, sumXY = 0, side = 0, bow = 0, stern = 0, bowGap = 0;
    this.slam = 0;
    for (const [x, b, draft] of list) {
      const area = b * STRIP * areaScale * share;
      const hull = this.heave - up + (this.pitch - nose) * x, hullRate = this.heaveRate + this.pitchRate * x;
      for (const s of this.full ? [1, -1] : [0]) {
        const off = b * 0.6 * s;
        const eta = sea.heightAt(boat.x + fx * x + sx * off, boat.z + fz * x + sz * off);
        const gap = eta - hull, a = s ? area : area * 2;
        const wet = clamp((gap + draft) / draft, 0, 1);
        force += RHO * G * a * Math.max(-draft, gap) - damp * a * hullRate * wet;
        moment += x * (RHO * G * a * Math.max(-draft, gap) - damp * a * hullRate * wet);
        sumXX += x * x; sumXY += x * eta;
        side += (s * eta) / (2 * b * 0.6);
        if (x > bowAt * 0.59) bow += (s * eta) / (2 * b * 0.6); else if (x < -bowAt * 0.59) stern += (s * eta) / (2 * b * 0.6);
        if (x > bowAt - 0.1) bowGap = gap + draft;
      }
    }
    const wasOut = this.bowOut;
    this.bowOut = bowGap < 0.02;
    if (wasOut && !this.bowOut) this.slam = clamp((-(this.heaveRate + this.pitchRate * bowAt) - 0.9) / 2.2, 0, 1);
    this.heaveRate = clamp(this.heaveRate + (force / shape.heaveMass) * dt, -8, 8);
    this.heave += this.heaveRate * dt;
    this.pitchRate = clamp(this.pitchRate + (moment / shape.pitchInertia) * dt, -1.6, 1.6);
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

