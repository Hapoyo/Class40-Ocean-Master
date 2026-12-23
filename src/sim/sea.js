/**
 * Stato del mare: mare vivo generato dal vento più onda lunga, con spettro JONSWAP,
 * dispersione direzionale che cresce con la frequenza e interazione con la corrente.
 * CPU e GPU usano gli stessi componenti, quindi lo scafo segue l'onda disegnata.
 */
import { KN, angleDiff, clamp, headingVec, rad, rng } from '../core/math.js';

const WIND_WAVES = 17, SWELL_WAVES = 5;
export const WAVE_COUNT = WIND_WAVES + SWELL_WAVES;
const G = 9.81;

/**
 * Crescita del mare con fetch limitato (JONSWAP, Hasselmann 1973), fino al mare completamente sviluppato.
 * tws in nodi, fetch in km.
 */
export function seaFromWind(tws, fetch = 70) {
  const u = Math.max(0.5, tws * KN), x = clamp((G * fetch * 1000) / (u * u), 1, 2.2e4);
  return { hs: Math.max(0.03, (0.0016 * Math.sqrt(x) * u * u) / G), tp: Math.max(1.2, (0.286 * Math.cbrt(x) * u) / G) };
}

/** Frazione di mare coperta di schiuma (Monahan e O'Muircheartaigh 1980). */
export const whitecapFraction = (tws) => clamp(3.84e-6 * (tws * KN) ** 3.41, 0, 0.5);

/** Grado del mare Douglas (0-9) dall'altezza significativa. */
export function douglas(hs) {
  const limits = [0.01, 0.1, 0.5, 1.25, 2.5, 4, 6, 9, 14];
  const i = limits.findIndex((l) => hs < l);
  return i < 0 ? 9 : i;
}
export const DOUGLAS_NAMES = ['calmo', 'quasi calmo', 'poco mosso', 'mosso', 'molto mosso',
  'agitato', 'molto agitato', 'grosso', 'molto grosso', 'tempestoso'];

/**
 * Onda su corrente: la frequenza resta, lunghezza e altezza cambiano
 * (conservazione dell'azione, Longuet-Higgins e Stewart). Contro corrente si accorcia e si alza.
 */
export function waveOnCurrent(omega, along) {
  const c0 = G / omega, q = 1 + (4 * along) / c0;
  if (q <= 0.08) return { k: (omega * omega) / G * 3.2, gain: 0.4 }; // corrente troppo forte: l'onda corta si rompe
  const c = (c0 / 2) * (1 + Math.sqrt(q));
  return { k: ((omega * omega) / G) * (c0 / c) ** 2, gain: clamp(c0 / Math.sqrt(c * Math.max(0.05 * c0, c + 2 * along)), 0.5, 2) };
}

/** Quantili di una distribuzione normale, per sparpagliare le direzioni in modo uniforme. */
function normalSpread(n, random) {
  const z = Array.from({ length: n }, (_, i) => {
    const p = (i + 0.5) / n, t = Math.sqrt(-2 * Math.log(Math.min(p, 1 - p)));
    const v = t - (2.30753 + 0.27061 * t) / (1 + 0.99229 * t + 0.04481 * t * t);
    return p < 0.5 ? -v : v;
  });
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [z[i], z[j]] = [z[j], z[i]]; }
  return z;
}

function system({ hs, tp, from }, count, { gamma, lo, hi, sharp }, random, current) {
  const out = [], z = normalSpread(count, random);
  const edge = (i) => lo * Math.pow(hi / lo, i / count);
  for (let i = 0; i < count; i++) {
    const a = edge(i), b = edge(i + 1), r = a + (b - a) * (0.2 + 0.6 * random()); // frequenze irregolari: le serie non si ripetono
    const sigma = r <= 1 ? 0.07 : 0.09;
    const energy = Math.pow(r, -5) * Math.exp(-1.25 * Math.pow(r, -4)) * Math.pow(gamma, Math.exp(-((r - 1) ** 2) / (2 * sigma * sigma))) * (b - a);
    const s = sharp * (r < 1 ? r ** 5 : r ** -2.5);      // Mitsuyasu 1975
    const angle = from + 180 + clamp(z[i] * Math.sqrt(2 / (1 + s)) * 57.3 * 0.9, -80, 80);
    const [dx, dz] = headingVec(angle), omega = (2 * Math.PI * r) / tp;
    const along = current.speed * KN * Math.cos(rad(angleDiff(current.dir, angle)));
    const { k, gain } = waveOnCurrent(omega, along);
    out.push({ a: Math.sqrt(2 * energy), gain, k, omega, dx, dz, phase: random() * Math.PI * 2 });
  }
  const m0 = out.reduce((sum, w) => sum + (w.a * w.a) / 2, 0), scale = hs / 4 / Math.sqrt(m0);
  for (const w of out) w.a *= scale * w.gain;
  return out;
}

export class Sea {
  /** Mare vivo { hs, tp, from } e, se c'è, onda lunga `swell` con gli stessi campi. `from` = provenienza. */
  constructor({ hs = 1, tp = 5, from = 0, swell = null, current = { speed: 0, dir: 0 }, seed = 3 } = {}) {
    this.seed = seed; this.time = 0; this.goal = null;
    Object.assign(this, { hs, tp, from, swell });
    this.#lay(this.#waves({ hs, tp, from, swell, current }));
  }
  /** Le onde di uno stato del mare. Dalla più lunga alla più corta: la grafica leggera può trascurare le ultime nel calcolo della luce. */
  #waves({ hs, tp, from, swell = null, current = { speed: 0, dir: 0 } }) {
    const random = rng(this.seed);
    return [
      ...system(swell ?? { hs: 0.001, tp: 9, from }, SWELL_WAVES, { gamma: 6, lo: 0.86, hi: 1.28, sharp: 60 }, random, current),
      ...system({ hs, tp, from }, WIND_WAVES, { gamma: 3.3, lo: 0.72, hi: 3.4, sharp: 10 }, random, current),
    ];
  }
  /** Mette in acqua queste onde e prepara i numeri che servono a ogni passo. */
  #lay(waves) {
    this.waves = waves;
    const energy = this.waves.reduce((s, w) => s + (w.a * w.a) / 2, 0);
    this.total = 4 * Math.sqrt(energy);
    const steep = this.waves.reduce((s, w) => s + w.k * w.a, 0);
    this.q = steep > 0 ? Math.min(1, 0.8 / steep) : 0;
    const numbers = (f) => Float64Array.from(this.waves, f);
    this.waveX = numbers((w) => w.dx * w.k); this.waveZ = numbers((w) => w.dz * w.k);
    this.ampX = numbers((w) => w.dx * w.a * this.q); this.ampZ = numbers((w) => w.dz * w.a * this.q); this.ampY = numbers((w) => w.a);
    this.phase = new Float64Array(this.waves.length); this.#phases();
  }
  /** Fase di ogni onda adesso: si calcola una volta per passo, non per ogni punto chiesto. */
  #phases() { const { waves, phase, time } = this; for (let i = 0; i < waves.length; i++) phase[i] = waves[i].phase - waves[i].omega * time; }
  /** Deviazione standard dell'indice di ripiegamento delle prime `n` onde: lo shader ne ricava la soglia di frangimento. */
  foldDeviation(n) { return Math.sqrt(this.waves.slice(0, n).reduce((s, w) => s + (w.k * w.a * this.q) ** 2 / 2, 0)); }
  /**
   * Passa a un altro stato del mare in circa `seconds`. Le onde si danno il cambio una alla volta: la vecchia si spegne e
   * al suo posto cresce la nuova, quindi il mare non si spiana mai. Si può cambiare meta anche a metà strada.
   */
  transitionTo(params, seconds = 10) {
    const { turn = 0, cast = this.waves.map((wave) => ({ wave, age: 1 })) } = this.goal ?? {};
    this.goal = { params, seconds, turn, cast, waves: this.#waves(params) };
  }
  #renew(dt) {
    const { params, seconds, cast, waves } = this.goal, n = waves.length, fade = seconds * 0.35;
    this.goal.turn += (dt * n) / (seconds - fade);
    // Ordine sparso: lunghe e corte si alternano.
    for (let done = Math.floor(this.goal.turn); done > 0; done--, this.goal.turn--) {
      const i = this.next = ((this.next ?? 0) + 7) % n;
      if (cast[i].wave !== waves[i] && cast[i].age >= 1) cast[i].age = 0;
    }
    cast.forEach((c, i) => {
      const before = c.age; c.age = Math.min(1, before + dt / fade);
      if (before < 0.5 && c.age >= 0.5) c.wave = waves[i];
    });
    const busy = cast.some((c, i) => c.age < 1 || c.wave !== waves[i]);
    const k = Math.min(1, (dt * 3) / seconds);
    this.hs += (params.hs - this.hs) * k; this.tp += (params.tp - this.tp) * k; this.from += angleDiff(params.from, this.from) * k;
    if (!busy) { this.goal = null; Object.assign(this, { hs: params.hs, tp: params.tp, from: params.from, swell: params.swell ?? null }); }
    this.#lay(busy ? cast.map(({ wave, age }) => ({ ...wave, a: wave.a * Math.abs(Math.cos(Math.PI * age)) })) : waves);
  }
  advance(dt) {
    this.time += dt;
    if (this.goal) this.#renew(dt); else this.#phases();
  }
  displacement(X, Z, out = { x: 0, y: 0, z: 0 }) {
    let x = 0, y = 0, z = 0;
    const { waves, waveX, waveZ, time, q } = this;
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i], th = waveX[i] * X + waveZ[i] * Z - w.omega * time + w.phase;
      const c = Math.cos(th) * w.a * q;
      x += w.dx * c; z += w.dz * c; y += Math.sin(th) * w.a;
    }
    out.x = x; out.y = y; out.z = z;
    return out;
  }
  /** Quota dell'acqua nel punto geografico (x, z): inverte lo spostamento orizzontale. */
  heightAt(x, z) {
    const { waveX, waveZ, phase, ampX, ampZ, ampY } = this, n = phase.length;
    let X = x, Z = z, y = 0;
    for (let k = 0; k < 2; k++) {
      let dx = 0, dz = 0;
      for (let i = 0; i < n; i++) { const c = Math.cos(waveX[i] * X + waveZ[i] * Z + phase[i]); dx += ampX[i] * c; dz += ampZ[i] * c; }
      X = x - dx; Z = z - dz;
    }
    for (let i = 0; i < n; i++) y += Math.sin(waveX[i] * X + waveZ[i] * Z + phase[i]) * ampY[i];
    return y;
  }
  /** Quota e velocità orbitale dell'acqua in superficie (m/s): in cresta l'acqua corre con l'onda. */
  particle(x, z, out) {
    out.y = out.ux = out.uz = 0;
    this.waves.forEach((w, i) => {
      const th = this.waveX[i] * x + this.waveZ[i] * z - w.omega * this.time + w.phase, s = Math.sin(th) * w.a;
      out.y += s; out.ux += w.dx * w.omega * s; out.uz += w.dz * w.omega * s;
    });
    return out;
  }
}
