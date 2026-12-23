/**
 * TP52, monotipo a restrizioni della 52 Super Series.
 * Polare: ORC International Certificate 2022 (rif. 044200027HJ), "Crioula 52", colonne 6-20 nodi: tempi in secondi per miglio
 * convertiti in nodi. Oltre 20 nodi e sotto 6: estrapolazione, prudente perché il certificato si ferma lì.
 * Misure e superfici massime: TP52 Rule 2026 (lunghezza 15,85 m, baglio 4,42, pescaggio 3,50, bulbo 3.800 kg, randa 98 m²,
 * fiocco 66 m², gennaker 270 m², niente zavorra liquida, un solo timone, equipaggio fino a 1.130 kg).
 * Stimati: stabilità, fiocco da vento forte, vela piatta volante, mani di terzaroli.
 */
import { Polar } from '../sim/polars.js';
import { Hull } from '../sim/hull.js';
import { Contour } from '../sim/contour.js';
import { SailPlan } from '../sim/sails.js';

export const tp52 = {
  id: 'tp52', name: 'TP52', note: '15,85 m, dodici persone, peso in falchetta, un timone', length: 15.85, draft: 3.49, crew: 12,
  polar: new Polar({
    noGo: 25,
    orc: {
      tws: [6, 8, 10, 12, 14, 16, 20],
      beatAngle: [44.2, 41.8, 39.6, 38.1, 36.9, 36.3, 36.1],
      beatVmg: [5.00, 6.10, 6.62, 6.90, 7.13, 7.30, 7.42],
      runVmg: [5.02, 6.53, 7.68, 8.58, 9.71, 11.07, 14.03],
      gybeAngle: [140.6, 141.2, 147.4, 146.9, 143.5, 143.3, 145.3],
      speed: {
        52: [7.76, 9.08, 9.54, 9.86, 10.12, 10.51, 10.90],
        60: [8.33, 9.44, 10.01, 10.44, 10.76, 11.14, 11.69],
        75: [8.74, 9.80, 10.79, 11.39, 11.83, 12.17, 13.20],
        90: [8.70, 9.75, 10.99, 12.09, 12.82, 13.41, 14.16],
        110: [8.06, 9.56, 10.48, 11.24, 12.64, 14.18, 16.20],
        120: [7.81, 9.43, 10.75, 11.65, 12.51, 13.36, 16.08],
        135: [6.98, 8.90, 10.06, 11.50, 13.09, 14.31, 16.38],
        150: [5.80, 7.54, 8.86, 9.90, 11.21, 12.78, 16.20],
      },
    },
    extra: [
      { tws: 4, from: 6, beat: 0.70, speed: [0.73, 0.74, 0.75, 0.74, 0.72, 0.71, 0.69, 0.69], run: 0.69, up: 46, down: 140 },
      { tws: 24, from: 20, beat: 0.995, speed: [1, 1.01, 1.03, 1.05, 1.08, 1.10, 1.13, 1.18], run: 1.18, up: 37, down: 147 },
      { tws: 30, from: 24, beat: 0.95, speed: [0.97, 0.98, 1, 1.02, 1.04, 1.06, 1.07, 1.06], run: 1.05, up: 39.5, down: 148 },
      { tws: 36, from: 30, beat: 0.87, speed: [0.90, 0.93, 0.96, 0.98, 1, 1.01, 1.02, 1.02], run: 1.02, up: 43, down: 149 },
      { tws: 45, from: 36, beat: 0.70, speed: [0.76, 0.80, 0.86, 0.90, 0.92, 0.93, 0.94, 0.94], run: 0.94, up: 47, down: 150 },
    ],
  }),
  // Dislocamento 6.829 kg più vele e dotazioni, superficie bagnata 40,36 m², lunghezza IMS 15,536 m.
  // Il momento raddrizzante è stimato dal bulbo, dal pescaggio e dalla forma: circa 730 kg·m per grado senza equipaggio.
  hull: new Hull({
    displacement: 7200, people: 1050, wetted: 40.4, waterline: 15.536, length: 15.85, rmOneDegree: 730,
    gz: [[0, 0], [5, 0.44], [10, 0.85], [15, 1.20], [20, 1.49], [25, 1.72], [30, 1.90], [40, 2.12], [50, 2.17], [60, 2.08], [75, 1.75], [90, 1.32], [135, 0], [180, -0.9]],
    stations: [[-7.1, 1.35, 0.07], [-4.8, 1.68, 0.26], [-2.4, 1.78, 0.42], [0, 1.74, 0.50], [2.4, 1.50, 0.45], [4.8, 1.02, 0.26], [6.8, 0.42, 0.12]],
    waterplane: 35,
    rollInertia: 92000, rollDamping: 58000,
  }),
  contour: new Contour({
    length: 15.85, push: 9000,
    halfBeam: [[-7.925, 1.74], [-6, 1.98], [-3.5, 2.165], [-1.2, 2.208], [1, 2.12], [3, 1.85], [5, 1.32], [6.5, 0.75], [7.5, 0.26], [7.925, 0.04]],
    sheer: [[-7.925, 1.14], [-3, 1.17], [1.5, 1.27], [5, 1.38], [7.925, 1.46]],
    stations: [-7.925, -5, -2.5, 0, 2.4, 4.4, 6, 7.2, 7.925],
  }),
  // Peso mobile: l'equipaggio che si sposta in falchetta. È già compreso nel peso della barca.
  trimWeight: { kind: 'equipaggio', max: 900, arm: 2.0, time: 3.5, adds: false },
  handling: { turn: 1.3, turnMax: 12, sailHeight: 11.5, reefTime: 9, headsailTime: 6, leeway: 1.45 },
  sails: new SailPlan({
    main: [98, 82, 67], mainArm: [10.9, 9.6, 8.4],
    cut: [0, 0.15, 0.30],
    heads: {
      trinchetta: { name: 'Fiocco J4', short: 'J4', call: ['Il J4', 'cazzato'], area: 41, arm: 7.4, min: 6, max: 80, side: 1, ideal: 16, burst: 62, drive: SailPlan.JIB },
      solent: { name: 'Fiocco J1', short: 'J1', call: ['Il J1', 'cazzato'], area: 66, arm: 8.9, min: 6, max: 80, side: 1, ideal: 16, burst: 48, drive: SailPlan.JIB },
      code0: { name: 'Code 0', short: 'Code 0', call: ['Il code 0', 'cazzato'], area: 118, arm: 9.8, min: 10, max: 82, side: 0.95, ideal: 24, burst: 28, flying: true, drive: SailPlan.ZERO },
      gennaker: { name: 'Gennaker', short: 'Genn.', call: ['Il gennaker', 'cazzato'], area: 270, arm: 10.4, min: 12, max: 85, side: 0.6, ideal: 42, burst: 32, flying: true, drive: SailPlan.KITE },
    },
    reefAt: { up: [18.5, 26], reach: [26, 32], run: [33, 40] },
    kite: { from: [[5, 82], [10, 92], [16, 102], [22, 108], [30, 126]], max: 30 },
    zero: { from: [[4, 50], [8, 56], [12, 66], [18, 80], [22, 92]], max: 20 },
    heavyJib: [21, 34],
    ease: 22,
  }),
};
