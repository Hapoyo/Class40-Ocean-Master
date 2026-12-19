/**
 * Colore del cielo calcolato dalla fisica dell'aria: diffusione di Rayleigh e Mie, ozono e luce
 * rimbalzata più volte (schema di Hillaire 2020). Il conto si fa una volta per ogni ora scelta
 * e finisce in una piccola tabella letta dagli shader.
 */
import { clamp } from '../core/math.js';

const GROUND = 6371, TOP = 6471;                    // km
const RAYLEIGH = [5.802e-3, 13.558e-3, 33.1e-3];    // per km, al livello del mare
const MIE = 3.996e-3, MIE_LOSS = 4.44e-3;
const OZONE = [0.650e-3, 1.881e-3, 0.085e-3];
export const LUT_W = 48, LUT_H = 64;

const density = (h) => [Math.exp(-h / 8), Math.exp(-h / 1.2), Math.max(0, 1 - Math.abs(h - 25) / 15)];

/** Distanza dal bordo dell'atmosfera, o dal suolo se il raggio lo tocca. */
function reach(r, mu) {
  const ground = r * r * (mu * mu - 1) + GROUND * GROUND;
  if (mu < 0 && ground > 0) return [-r * mu - Math.sqrt(ground), true];
  return [-r * mu + Math.sqrt(Math.max(0, r * r * (mu * mu - 1) + TOP * TOP)), false];
}

/** Frazione di luce che arriva attraverso l'aria lungo una direzione (mu = seno dell'altezza). */
export function transmittance(h, mu, haze = 1, steps = 24) {
  const r = GROUND + h, [length, hit] = reach(r, mu);
  if (hit) return [0, 0, 0];
  let a = 0, b = 0, c = 0;
  for (let i = 0; i < steps; i++) {
    // Passi fitti vicino al suolo, dove l'aria è densa.
    const t0 = length * (i / steps) ** 2, t1 = length * ((i + 1) / steps) ** 2, t = (t0 + t1) / 2;
    const d = density(Math.sqrt(r * r + t * t + 2 * r * t * mu) - GROUND), dt = t1 - t0;
    a += d[0] * dt; b += d[1] * dt; c += d[2] * dt;
  }
  return RAYLEIGH.map((k, i) => Math.exp(-(k * a + MIE_LOSS * haze * b + OZONE[i] * c)));
}

/**
 * Tabella del cielo. Riga superiore: Rayleigh e luce multipla; riga inferiore: Mie senza fase.
 * Colonna = (1 - cos azimut dal sole) / 2, riga = radice del seno dell'altezza.
 */
export function skyTable(sunSin, haze = 1.6) {
  const N = 32, sunCos = Math.sqrt(1 - sunSin * sunSin);
  // Trasmittanza verso il sole in funzione di quota e altezza locale del sole.
  const TH = 40, TM = 48, trans = new Float64Array(TH * TM * 3);
  const span = 0.35;
  for (let i = 0; i < TH; i++) for (let j = 0; j < TM; j++) trans.set(transmittance(60 * (i / (TH - 1)) ** 2, clamp(sunSin - span + (2 * span * j) / (TM - 1), -1, 1), haze, 20), (i * TM + j) * 3);
  const toSun = (h, mu, out) => {
    const a = clamp(Math.sqrt(Math.max(0, h) / 60), 0, 0.9999) * (TH - 1), b = clamp((mu - sunSin + span) / (2 * span), 0, 0.9999) * (TM - 1);
    const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j;
    for (let k = 0; k < 3; k++) {
      const at = (p, q) => trans[(p * TM + q) * 3 + k];
      out[k] = (at(i, j) * (1 - v) + at(i, j + 1) * v) * (1 - u) + (at(i + 1, j) * (1 - v) + at(i + 1, j + 1) * v) * u;
    }
    return out;
  };
  const sun = [0, 0, 0];
  // Integra lungo un raggio; `multi` è la luce diffusa isotropa già nota a ogni quota.
  const march = (h0, up, side, cosAz, multi, isotropic) => {
    const r = GROUND + h0, [full, hit] = reach(r, up);
    const length = Math.min(full, 400), ray = [0, 0, 0], mie = [0, 0, 0], fms = [0, 0, 0], T = [1, 1, 1];
    const cosSun = up * sunSin + side * cosAz * sunCos;
    const phaseR = isotropic ? 1 / (4 * Math.PI) : (3 / (16 * Math.PI)) * (1 + cosSun * cosSun);
    for (let i = 0; i < N; i++) {
      const t0 = length * (i / N) ** 2, t1 = length * ((i + 1) / N) ** 2, t = (t0 + t1) / 2, dt = t1 - t0;
      const x = side * cosAz * t, z = side * Math.sqrt(Math.max(0, 1 - cosAz * cosAz)) * t, y = r + up * t;
      const R = Math.hypot(x, y, z), h = R - GROUND, d = density(h);
      toSun(h, (x * sunCos + y * sunSin) / R, sun);
      const m = multi ? multi(h) : null;
      for (let k = 0; k < 3; k++) {
        const sr = RAYLEIGH[k] * d[0], sm = MIE * haze * d[1], loss = sr + MIE_LOSS * haze * d[1] + OZONE[k] * d[2];
        const step = Math.exp(-loss * dt), w = T[k] * (loss > 1e-9 ? (1 - step) / loss : dt);
        ray[k] += w * (sr * sun[k] * phaseR + (m ? (sr + sm) * m[k] : 0));
        mie[k] += w * sm * sun[k] * (isotropic ? 1 / (4 * Math.PI) : 1);
        fms[k] += w * (sr + sm);
        T[k] *= step;
      }
    }
    if (hit && isotropic) { toSun(0, sunSin, sun); for (let k = 0; k < 3; k++) ray[k] += T[k] * sun[k] * Math.max(0, sunSin) * 0.06 / Math.PI; }
    return { ray, mie, fms };
  };
  // Diffusione multipla per 12 quote.
  const levels = Array.from({ length: 12 }, (_, i) => 40 * (i / 11) ** 2), table = levels.map((h) => {
    const L = [0, 0, 0], F = [0, 0, 0], n = 48;
    for (let i = 0; i < n; i++) {
      const up = 1 - (2 * (i + 0.5)) / n, az = i * 2.399963;
      const s = march(h + 0.01, up, Math.sqrt(1 - up * up), Math.cos(az), null, true);
      for (let k = 0; k < 3; k++) { L[k] += (s.ray[k] + s.mie[k]) / n; F[k] += s.fms[k] / n; }
    }
    return L.map((v, k) => v / Math.max(0.05, 1 - F[k]));
  });
  const multi = (h) => {
    const a = clamp(Math.sqrt(Math.max(0, h) / 40), 0, 0.9999) * 11, i = Math.floor(a), f = a - i;
    return [0, 1, 2].map((k) => table[i][k] * (1 - f) + table[i + 1][k] * f);
  };
  const data = new Float32Array(LUT_W * LUT_H * 2 * 4);
  for (let j = 0; j < LUT_H; j++) {
    const up = Math.max(0.0004, (j / (LUT_H - 1)) ** 2), side = Math.sqrt(Math.max(0, 1 - up * up));
    for (let i = 0; i < LUT_W; i++) {
      const s = march(0.01, up, side, 1 - (2 * i) / (LUT_W - 1), multi, false);
      data.set([...s.ray, 1], (j * LUT_W + i) * 4);
      data.set([...s.mie, 1], ((j + LUT_H) * LUT_W + i) * 4);
    }
  }
  return { data, sun: transmittance(0.01, sunSin, haze, 40) };
}

/** Fase di Mie usata anche negli shader: alone largo più nucleo stretto attorno al sole. */
export function miePhase(c) {
  const hg = (g) => (1 - g * g) / (4 * Math.PI * (1 + g * g - 2 * g * c) ** 1.5);
  return 0.82 * hg(0.76) + 0.18 * hg(0.93);
}

/** Legge la tabella in JavaScript, come fa lo shader. */
export function sampleSky(table, sunDir, dir) {
  const y = Math.max(0, dir[1]), v = Math.sqrt(y) * (LUT_H - 1), j = Math.min(LUT_H - 2, Math.floor(v)), f = v - j;
  const a = Math.hypot(dir[0], dir[2]) || 1, b = Math.hypot(sunDir[0], sunDir[2]) || 1;
  const i = Math.round(((1 - (dir[0] * sunDir[0] + dir[2] * sunDir[2]) / (a * b)) / 2) * (LUT_W - 1));
  const phase = miePhase(dir[0] * sunDir[0] + dir[1] * sunDir[1] + dir[2] * sunDir[2]);
  return [0, 1, 2].map((k) => {
    const at = (row) => table[(row * LUT_W + i) * 4 + k];
    return at(j) * (1 - f) + at(j + 1) * f + (at(j + LUT_H) * (1 - f) + at(j + 1 + LUT_H) * f) * phase;
  });
}

/** Irradianza del cielo su un piano orizzontale. */
export function skyIrradiance(table, sunDir) {
  const E = [0, 0, 0], n = 256;
  for (let i = 0; i < n; i++) {
    const y = Math.sqrt((i + 0.5) / n), s = Math.sqrt(1 - y * y), az = i * 2.399963;
    sampleSky(table, sunDir, [s * Math.cos(az), y, s * Math.sin(az)]).forEach((v, k) => { E[k] += (v * Math.PI) / n; });
  }
  return E;
}
