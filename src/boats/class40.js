/**
 * Class40 moderno. Fonte: ORC International Certificate US7589 (rif. 04560002S83, 8/9/2023), "Velocity", Mach 40.3, USA 145.
 * Colonne 6-20 nodi certificate. 4 e 24 nodi: rapporti del Class40 "Longbow" USA 143 (certificato 2025, rif. 04560003VJ6)
 * applicati alle colonne vicine. Oltre 24 nodi e sotto l'angolo di bolina: estrapolazione.
 * Superfici: randa 63,12, fiocco 50,43, vela di prua volante 79,92, asimmetrico 194,70 m².
 */
import { Polar } from '../sim/polars.js';
import { Hull } from '../sim/hull.js';
import { Contour } from '../sim/contour.js';
import { SailPlan } from '../sim/sails.js';

export const class40 = {
  id: 'class40', name: 'Class40', note: '12,19 m, due persone, zavorra d’acqua, due timoni', length: 12.19, draft: 2.97, crew: 2,
  polar: new Polar({
    noGo: 27, // sotto questo TWA la barca non avanza
    orc: {
      tws: [6, 8, 10, 12, 14, 16, 20],
      beatAngle: [44.2, 41.1, 40.6, 38.8, 37.8, 37.5, 39.3],
      beatVmg: [4.09, 4.98, 5.56, 5.98, 6.19, 6.32, 6.54],
      runVmg: [4.12, 5.26, 6.36, 7.23, 8.04, 8.99, 11.18],
      gybeAngle: [143.0, 145.1, 145.6, 149.6, 147.6, 146.5, 138.9],
      speed: {
        52: [6.33, 7.51, 8.13, 8.61, 9.02, 9.31, 9.71],
        60: [6.76, 7.91, 8.51, 9.06, 9.54, 9.86, 10.36],
        75: [7.14, 8.24, 9.16, 9.78, 10.30, 10.72, 11.49],
        90: [7.12, 8.25, 9.29, 10.32, 11.00, 11.61, 12.63],
        110: [6.70, 8.03, 9.11, 10.35, 11.45, 12.34, 14.22],
        120: [6.38, 7.87, 9.00, 10.22, 11.25, 12.46, 14.81],
        135: [5.64, 7.27, 8.39, 9.48, 10.75, 12.07, 14.99],
        150: [4.75, 6.07, 7.34, 8.35, 9.28, 10.38, 12.91],
      },
    },
    // Moltiplicatori per le colonne fuori certificato: partenza, bolina, 52…150, poppa, angolo di bolina, angolo di strambata.
    extra: [
      { tws: 4, from: 6, beat: 0.719, speed: [0.737, 0.75, 0.763, 0.754, 0.735, 0.718, 0.685, 0.695], run: 0.695, up: 46, down: 143 },
      { tws: 24, from: 20, beat: 0.997, speed: [0.999, 1.005, 1.026, 1.047, 1.092, 1.097, 1.162, 1.301], run: 1.3, up: 39.5, down: 145 },
      { tws: 30, from: 24, beat: 0.95, speed: [0.97, 0.98, 1, 1.03, 1.06, 1.08, 1.08, 1.06], run: 1.05, up: 41, down: 147 },
      { tws: 36, from: 30, beat: 0.88, speed: [0.91, 0.94, 0.97, 1, 1.02, 1.03, 1.04, 1.03], run: 1.03, up: 44, down: 149 },
      { tws: 45, from: 36, beat: 0.72, speed: [0.78, 0.82, 0.88, 0.92, 0.94, 0.95, 0.96, 0.96], run: 0.96, up: 48, down: 150 },
    ],
  }),
  // Dislocamento 4.636 kg più due persone, superficie bagnata 35,30 m², lunghezza IMS 11,469 m,
  // momento raddrizzante 372,2 kg·m per grado, stabilità positiva fino a 121,8°.
  hull: new Hull({
    displacement: 4636, people: 170, wetted: 35.3, waterline: 11.469, length: 12.19, rmOneDegree: 372.2,
    // Braccio di raddrizzamento (m). La pendenza iniziale è quella certificata, la forma oltre 10° è stimata.
    gz: [[0, 0], [5, 0.385], [10, 0.72], [15, 1.0], [20, 1.22], [25, 1.38], [30, 1.48], [37, 1.54], [45, 1.49], [60, 1.22], [75, 0.85], [90, 0.5], [121.8, 0], [180, -0.7]],
    // Sezioni: posizione da metà lunghezza, semilarghezza al galleggiamento, immersione a riposo.
    stations: [[-5.2, 1.75, 0.1], [-3.5, 1.95, 0.24], [-1.7, 2.0, 0.35], [0, 1.95, 0.39], [1.7, 1.75, 0.36], [3.5, 1.3, 0.22], [5.1, 0.6, 0.07]],
    waterplane: 27, // m² efficaci, coerenti con un affondamento di circa 27 kg/mm
    rollInertia: 40000, rollDamping: 26000,
  }),
  contour: new Contour({
    length: 12.19, push: 5200,
    halfBeam: [[-6.095, 2.06], [-4.6, 2.17], [-2.5, 2.23], [-0.5, 2.235], [1.2, 2.17], [2.6, 2.0], [4.095, 1.56], [5.1, 1.0], [5.895, 0.222], [6.095, 0.05]],
    sheer: [[-6.095, 1.06], [-3, 1.12], [0, 1.21], [3, 1.33], [6.095, 1.45]],
    stations: [-6.095, -4, -2, 0, 2, 3.4, 4.6, 5.5, 6.095],
  }),
  // Peso mobile sopravento: acqua che si travasa e si aggiunge al dislocamento.
  trimWeight: { kind: 'acqua', max: 750, arm: 1.75, time: 18, adds: true },
  handling: { turn: 1.45, turnMax: 13, sailHeight: 9, reefTime: 9, headsailTime: 8 },
  sails: new SailPlan({
    main: [63.1, 52, 40.5, 28], mainArm: [8.7, 7.6, 6.5, 5.3], // piena, 1ª, 2ª, 3ª mano; braccio sul centro di deriva, m
    cut: [0, 0.17, 0.34, 0.52],
    heads: {
      trinchetta: { name: 'Trinchetta', short: 'Trinc.', call: ['La trinchetta', 'cazzata'], area: 30, arm: 6.0, min: 7, max: 80, side: 1, ideal: 17, burst: 60, drive: SailPlan.JIB },
      solent: { name: 'Solent', short: 'Solent', call: ['Il solent', 'cazzato'], area: 50.4, arm: 7.6, min: 7, max: 80, side: 1, ideal: 17, burst: 46, drive: SailPlan.JIB },
      code0: { name: 'Code 0', short: 'Code 0', call: ['Il code 0', 'cazzato'], area: 79.9, arm: 8.4, min: 10, max: 82, side: 0.95, ideal: 24, burst: 26, flying: true, drive: SailPlan.ZERO },
      gennaker: { name: 'Gennaker', short: 'Genn.', call: ['Il gennaker', 'cazzato'], area: 194.7, arm: 9, min: 12, max: 85, side: 0.6, ideal: 42, burst: 28, flying: true, drive: SailPlan.KITE },
    },
    reefAt: { up: [17, 22, 30], reach: [20.5, 25.5, 33], run: [29, 36, 42] },
    kite: { from: [[5, 88], [10, 98], [16, 112], [22, 122], [28, 135]], max: 27 },
    zero: { from: [[4, 48], [8, 55], [12, 66], [18, 82], [22, 96]], max: 21 },
    heavyJib: [28, 38], // vento oltre cui si passa alla vela di prua piccola: di bolina, alle portanti
    ease: 23.5,         // sbandamento oltre cui si lasca la randa
  }),
};
