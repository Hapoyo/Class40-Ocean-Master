/**
 * IMOCA 60 con i foil, da giro del mondo.
 * Misure, superfici e parte dislocante della polare: ORC International Certificate 2022 (FRA/_1), "11th Hour Racing Mālama",
 * progetto Verdier 2021. Il calcolo ORC non vede i foil: dalle andature larghe in su, sopra i 10 nodi di vento, le velocità sono
 * portate ai valori dello studio AIM45 pubblicato dalla classe IMOCA nel 2023 (bolina 14 nodi, traverso stretto 22, lasco oltre 27,
 * poppa 24 di VMG).
 * Regole di classe: lunghezza 18,28 m, 20,12 con il bompresso, baglio 5,85, pescaggio 4,50, albero 29 m, chiglia fino a 38° per lato,
 * otto vele. Stimati: stabilità, spinta dei foil, superfici delle vele di prua, 4 nodi e oltre 20.
 */
import { Polar } from '../sim/polars.js';
import { Hull } from '../sim/hull.js';
import { Contour } from '../sim/contour.js';
import { SailPlan } from '../sim/sails.js';

export const imoca60 = {
  id: 'imoca60', name: 'IMOCA 60', note: '18,28 m, foil, chiglia basculante, albero alare', length: 18.28, draft: 4.46, crew: 2,
  polar: new Polar({
    noGo: 28,
    orc: {
      tws: [6, 8, 10, 12, 14, 16, 20],
      beatAngle: [46.5, 43.0, 42.5, 44.0, 45.5, 46.5, 47.5],
      beatVmg: [5.30, 6.40, 7.15, 7.84, 8.41, 8.81, 9.46],
      runVmg: [5.48, 7.17, 8.82, 11.00, 13.40, 15.70, 19.66],
      gybeAngle: [140, 142, 144, 141, 140, 142, 145],
      speed: {
        52: [8.30, 9.70, 10.70, 11.90, 12.90, 13.70, 14.90],
        60: [9.10, 10.20, 11.60, 13.20, 14.50, 15.60, 17.00],
        75: [9.80, 11.00, 13.00, 15.30, 17.20, 18.90, 21.20],
        90: [10.00, 11.60, 14.10, 16.90, 19.00, 20.90, 23.50],
        110: [9.80, 11.60, 14.60, 17.80, 20.30, 22.60, 26.00],
        120: [9.40, 11.10, 13.90, 17.40, 20.50, 23.20, 27.30],
        135: [7.60, 9.80, 12.10, 15.20, 18.50, 21.30, 26.00],
        150: [6.20, 8.10, 9.90, 12.00, 14.50, 17.20, 22.30],
      },
    },
    extra: [
      { tws: 4, from: 6, beat: 0.70, speed: [0.72, 0.74, 0.76, 0.75, 0.74, 0.73, 0.72, 0.72], run: 0.70, up: 48, down: 139 },
      { tws: 24, from: 20, beat: 1.01, speed: [1.02, 1.03, 1.05, 1.07, 1.09, 1.11, 1.13, 1.17], run: 1.15, up: 48.5, down: 147 },
      { tws: 30, from: 24, beat: 0.96, speed: [0.98, 1, 1.02, 1.03, 1.04, 1.05, 1.05, 1.05], run: 1.05, up: 49.5, down: 148 },
      { tws: 36, from: 30, beat: 0.88, speed: [0.92, 0.95, 0.97, 0.98, 0.99, 1, 1, 1], run: 1, up: 50, down: 149 },
      { tws: 45, from: 36, beat: 0.72, speed: [0.78, 0.82, 0.86, 0.88, 0.90, 0.92, 0.93, 0.93], run: 0.93, up: 51, down: 150 },
    ],
  }),
  // Dislocamento 9.100 kg più persone e dotazioni, superficie bagnata 72,67 m². Carena larga e piatta: molta stabilità di forma.
  hull: new Hull({
    displacement: 9100, people: 500, wetted: 72.7, waterline: 17.6, length: 18.28, rmOneDegree: 1450,
    gz: [[0, 0], [5, 0.70], [10, 1.18], [15, 1.48], [20, 1.66], [25, 1.75], [30, 1.77], [40, 1.66], [50, 1.45], [60, 1.20], [75, 0.82], [90, 0.48], [112, 0], [180, -0.85]],
    stations: [[-7.9, 1.80, 0.08], [-5.3, 2.10, 0.24], [-2.7, 2.18, 0.37], [0, 2.12, 0.41], [2.7, 1.86, 0.35], [5.3, 1.34, 0.19], [7.6, 0.62, 0.06]],
    waterplane: 46, heaveDamping: 5700,
    rollInertia: 176000, rollDamping: 116000,
    windage: 14, rudder: 1.25, waveDrag: 1.5, surf: 19,
    // Foil sottovento: comincia a portare a 9 nodi, tutto il suo lavoro a 24. Momento in kg·m, alzata in metri, assetto in radianti,
    // punto in cui buca l'acqua: metri dal centro barca e verso prua.
    foil: { from: 9, full: 24, moment: 11500, rise: 0.75, trim: 0.043, out: 4.5, at: 0.95 },
  }),
  contour: new Contour({
    length: 18.28, push: 10500,
    halfBeam: [[-9.14, 2.30], [-7.4, 2.55], [-5, 2.76], [-2.5, 2.84], [0, 2.82], [2.4, 2.66], [4.4, 2.36], [6, 1.96], [7.3, 1.49], [8.2, 1.05], [8.75, 0.70], [9.05, 0.40], [9.14, 0.054]],
    sheer: [[-9.14, 1.16], [-5, 1.27], [0, 1.43], [4.5, 1.60], [9.14, 1.74]],
    stations: [-9.14, -6, -3, 0, 2.8, 5, 6.8, 8.3, 9.14],
  }),
  trimWeight: { kind: 'chiglia', max: 3200, arm: 3.86, cant: 38, time: 8, adds: false },
  // `gain`: quanto in fretta gli altri si aspettano che riprenda velocità. Di norma 0,011: l'IMOCA è pesante e prima di volare ci mette mezzo minuto.
  handling: { turn: 1.1, turnMax: 10.5, sailHeight: 13, reefTime: 11, headsailTime: 10, leeway: 1.25, gain: 0.0022 },
  sails: new SailPlan({
    early: 1.2, enough: 250, shiftTo: 150,
    main: [167.7, 139, 111, 81], mainArm: [11.9, 10.5, 9.1, 7.6],
    cut: [0, 0.17, 0.34, 0.52],
    heads: {
      trinchetta: { name: 'Trinchetta J3', short: 'J3', call: ['Il J3', 'cazzato'], area: 48, arm: 7.0, min: 7, max: 80, side: 0.9, ideal: 16, burst: 72, drive: SailPlan.JIB },
      solent: { name: 'Solent J2', short: 'J2', call: ['Il J2', 'cazzato'], area: 98, arm: 9.0, min: 7, max: 80, side: 0.95, ideal: 16, burst: 56, drive: SailPlan.JIB },
      code0: { name: 'FR0', short: 'FR0', call: ['L’FR0', 'cazzato'], area: 150, arm: 9.9, min: 8, max: 82, side: 0.82, ideal: 22, burst: 38, flying: true, drive: [[24, 0], [30, 0.62], [37, 0.95], [46, 1.05], [80, 1], [110, 0.7], [150, 0.42], [180, 0.3]] },
      // Vela portante piatta: in poppa l'apparente resta davanti al traverso.
      gennaker: { name: 'Gennaker A3', short: 'A3', call: ['Il gennaker', 'cazzato'], area: 400, arm: 11.6, min: 10, max: 85, side: 0.5, ideal: 32, burst: 34, tight: 34, flying: true, drive: [[34, 0], [39, 0.14], [43, 0.45], [47, 0.78], [52, 0.95], [62, 1], [110, 0.94], [150, 0.85], [180, 0.7]] },
    },
    reefAt: { up: [13.2, 18.5, 26], reach: [16.5, 22, 31], run: [18.5, 23, 34] },
    kite: { from: [[5, 110], [10, 118], [14, 121], [18, 124], [22, 128], [26, 142]], max: 26 },
    zero: { from: [[4, 48], [8, 56], [12, 66], [16, 72], [20, 80], [24, 86]], max: 31 },
    heavyJib: [27, 38],
    ease: 20,
  }),
};
