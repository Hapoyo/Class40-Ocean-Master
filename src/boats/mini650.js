/**
 * Mini 6.50, prototipo con chiglia basculante e prua a cucchiaio.
 * Polare: ORC International Certificate 2022 (GER/MINI614), "Loukkoum'Mama", Classe Mini prototipo del 2006, colonne 6-20 nodi:
 * tempi in secondi per miglio convertiti in nodi. 24 nodi: rapporti del Mini "Svemar" (certificato 2024, NOR/NOR267). 4 nodi e
 * oltre 24: estrapolazione.
 * Misure: Jauge Mini 2026 (lunghezza 6,50 m, baglio 3,00, pescaggio 2,00, altezza 12, al massimo sei vele).
 * Stimati: stabilità, bulbo e angolo della chiglia, vela piatta, vela da vento forte, mani di terzaroli.
 */
import { Polar } from '../sim/polars.js';
import { Hull } from '../sim/hull.js';
import { Contour } from '../sim/contour.js';
import { SailPlan } from '../sim/sails.js';

export const mini650 = {
  id: 'mini650', name: 'Mini 6.50', note: '6,50 m, in solitario, chiglia basculante, due derive', length: 6.5, draft: 1.98, crew: 1,
  polar: new Polar({
    noGo: 27,
    orc: {
      tws: [6, 8, 10, 12, 14, 16, 20],
      beatAngle: [41.8, 38.1, 35.2, 35.0, 35.1, 37.8, 40.3],
      beatVmg: [3.80, 4.46, 4.81, 4.96, 5.05, 5.19, 5.30],
      runVmg: [4.22, 5.09, 5.73, 6.80, 8.26, 10.18, 13.36],
      gybeAngle: [145.6, 152.3, 153.2, 145.6, 138.6, 143.2, 149.0],
      speed: {
        52: [5.66, 6.28, 6.87, 7.18, 7.39, 7.72, 8.10],
        60: [5.85, 6.50, 7.26, 7.66, 7.93, 8.28, 8.88],
        75: [5.99, 6.83, 7.72, 8.50, 8.96, 9.30, 10.46],
        90: [6.12, 7.09, 8.13, 8.90, 9.95, 10.60, 12.18],
        110: [6.01, 7.10, 8.22, 9.74, 10.79, 11.99, 14.08],
        120: [5.95, 7.01, 8.31, 9.17, 11.36, 12.74, 14.72],
        135: [5.62, 6.55, 7.81, 9.29, 11.07, 12.39, 15.73],
        150: [4.87, 5.87, 6.61, 7.86, 9.54, 11.75, 15.42],
      },
    },
    extra: [
      { tws: 4, from: 6, beat: 0.72, speed: [0.74, 0.75, 0.76, 0.75, 0.74, 0.72, 0.70, 0.70], run: 0.70, up: 45, down: 144 },
      { tws: 24, from: 20, beat: 1.006, speed: [1.033, 1.034, 1.084, 1.087, 1.105, 1.104, 1.132, 1.226], run: 1.226, up: 42.5, down: 148.4 },
      { tws: 30, from: 24, beat: 0.92, speed: [0.95, 0.97, 0.99, 1.02, 1.04, 1.05, 1.05, 1.04], run: 1.04, up: 44, down: 149 },
      { tws: 36, from: 30, beat: 0.82, speed: [0.87, 0.91, 0.94, 0.97, 1, 1.01, 1.02, 1.01], run: 1.01, up: 47, down: 149 },
      { tws: 45, from: 36, beat: 0.62, speed: [0.70, 0.76, 0.82, 0.87, 0.90, 0.92, 0.93, 0.93], run: 0.93, up: 51, down: 150 },
    ],
  }),
  // Dislocamento 881 kg più chi porta la barca e le dotazioni, superficie bagnata 11,37 m².
  hull: new Hull({
    displacement: 881, people: 170, wetted: 11.4, waterline: 6.35, length: 6.5, rmOneDegree: 78,
    gz: [[0, 0], [5, 0.38], [10, 0.66], [15, 0.84], [20, 0.94], [25, 0.99], [30, 1.0], [40, 0.93], [50, 0.80], [60, 0.65], [75, 0.42], [90, 0.24], [112, 0], [180, -0.42]],
    stations: [[-2.8, 1.10, 0.04], [-1.9, 1.24, 0.09], [-1.0, 1.28, 0.16], [0, 1.26, 0.20], [1.0, 1.14, 0.16], [1.8, 0.86, 0.08], [2.4, 0.46, 0.03]],
    waterplane: 12.4, heaveDamping: 3000,
    rollInertia: 2900, rollDamping: 3600,
    windage: 2.1, rudder: 0.26, waveDrag: 0.32, surf: 9,
  }),
  contour: new Contour({
    length: 6.5, push: 1200,
    halfBeam: [[-3.25, 1.37], [-2.4, 1.455], [-1.2, 1.497], [0, 1.498], [0.9, 1.47], [1.6, 1.385], [2.2, 1.20], [2.65, 0.95], [2.95, 0.67], [3.13, 0.43], [3.22, 0.23], [3.25, 0.036]],
    sheer: [[-3.25, 0.74], [-1.5, 0.78], [0.5, 0.84], [3.25, 0.96]],
    stations: [-3.25, -2.2, -1.1, 0, 1, 1.8, 2.5, 3, 3.25],
  }),
  // Peso mobile: il bulbo, portato sopravento dalla chiglia che bascula. È già compreso nel peso della barca.
  trimWeight: { kind: 'chiglia', max: 340, arm: 1.86, cant: 40, time: 3.5, adds: false },
  handling: { turn: 2.9, turnMax: 20, sailHeight: 5.6, reefTime: 9, headsailTime: 8, leeway: 9.5 },
  sails: new SailPlan({
    early: 1.4, shiftTo: 146,
    main: [30.9, 25.6, 20.2, 14.6], mainArm: [5.0, 4.4, 3.8, 3.1],
    cut: [0, 0.17, 0.33, 0.50],
    heads: {
      trinchetta: { name: 'Trinchetta', short: 'Trinc.', call: ['La trinchetta', 'cazzata'], area: 8.4, arm: 3.3, min: 7, max: 80, side: 1, ideal: 17, burst: 58, drive: SailPlan.JIB },
      solent: { name: 'Solent', short: 'Solent', call: ['Il solent', 'cazzato'], area: 17.4, arm: 4.1, min: 7, max: 80, side: 1, ideal: 17, burst: 44, drive: SailPlan.JIB },
      code0: { name: 'Code 5', short: 'Code 5', call: ['Il code 5', 'cazzato'], area: 34, arm: 4.8, min: 10, max: 82, side: 0.85, ideal: 24, burst: 26, flying: true, drive: SailPlan.ZERO },
      gennaker: { name: 'Spi grande', short: 'Spi', call: ['Lo spi', 'cazzato'], area: 88, arm: 5.4, min: 12, max: 85, side: 0.42, ideal: 42, burst: 27, flying: true, drive: SailPlan.KITE },
    },
    reefAt: { up: [13, 16.5, 24.5], reach: [12.5, 15, 33], run: [15.5, 22.5, 40] },
    kite: { from: [[5, 100], [10, 115], [14, 118], [18, 124], [22, 136], [26, 150]], max: 20 },
    zero: { from: [[4, 50], [8, 62], [12, 72], [16, 80], [20, 98], [24, 114]], max: 25 },
    heavyJib: [26, 34],
    ease: 22,
  }),
};
