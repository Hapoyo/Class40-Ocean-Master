/**
 * Aspetto di ogni barca: modello, forma delle vele, posto dell'equipaggio, coperta che si bagna, punti delle scotte.
 * Assi: prua +Z, sinistra +X, galleggiamento a Y = 0. La parte che riguarda la navigazione sta in `src/boats`.
 */
import { interp } from '../core/math.js';
import { class40 } from '../boats/class40.js';
import { tp52 } from '../boats/tp52.js';

/** Quota della superficie calpestabile: coperta bombata, tuga, pozzetto. Null fuori dallo scafo. */
function deck({ contour }, { long, camber, roofFrom, roofHalf, roofHeight, power, well }) {
  const half = 2.3, front = roofHalf.at(-1)[0];
  const floorAt = (x, z) => {
    if (Math.abs(z) > long || Math.abs(x) > contour.halfBeam(z)) return null;
    if (z < well.z && Math.abs(x) < well.half) return well.floor;
    const flat = contour.sheer(z) + camber * (1 - (x / contour.halfBeam(z)) ** 2);
    if (z > front || z < roofFrom) return flat;
    const w = interp(roofHalf, z);
    return Math.abs(x) < w ? flat + interp(roofHeight, z) * Math.sqrt(1 - (x / w) ** power) : flat;
  };
  return { half, long, floorAt, contour };
}

export const LOOKS = {
  class40: {
    spec: class40, scale: 1, size: { z: 12.19, x: 4.55 },
    nodes: ['BASE', 'DETAIL', 'BOOM', 'RUDDER_PORT', 'RUDDER_STARBOARD', 'BASE_HULL', 'HELM', 'CREW', 'DISPLAY'],
    rudders: ['RUDDER_PORT', 'RUDDER_STARBOARD'], livery: 'taglio',
    vane: [18.9, 1.30, -5.83], // quota del segnavento, perno, bandierina dell'asta
    // Semilunghezza, semilarghezza, rastremazione a poppa, forma della prua; chiglia e sezione; bordo.
    lines: [[6.1, 2.235, 0.075, 2.7], [0.5, -0.41, 0.51, 1.05], [2.6, 0.48, 0.40, 0.07], [1.245, 0.037, -6.07, 5.9]],
    deck: deck(class40, { long: 6.1, camber: 0.07, roofFrom: -2.7, power: 4, well: { z: -2.7, half: 1.32, floor: 0.6 },
      roofHalf: [[-2.7, 1.30], [-1, 1.27], [0.8, 1.08], [2, 0.74], [2.9, 0.30]], roofHeight: [[-2.7, 0.62], [-1, 0.60], [0.8, 0.46], [2, 0.24], [2.9, 0.01]] }),
    main: { tack: [0, 2.55, 0.42], luff: 16.0, chord: [[0, 5.45], [0.25, 5.2], [0.5, 4.5], [0.75, 3.45], [0.92, 2.55], [1, 1.9]], twist: 13, depth: 0.105 },
    heads: {
      solent: { tack: [0, 1.66, 5.5], head: [0, 17.1, 0.78], chord: [[0, 5.0], [0.3, 3.75], [0.7, 1.75], [1, 0.3]], twist: 12, depth: 0.12, bow: 0 },
      trinchetta: { tack: [0, 1.62, 4.75], head: [0, 13.6, 0.8], chord: [[0, 3.75], [0.5, 2.05], [1, 0.2]], twist: 10, depth: 0.1, bow: 0 },
      code0: { tack: [0, 1.75, 7.9], head: [0, 18.0, 0.9], chord: [[0, 7.9], [0.3, 6.5], [0.65, 3.7], [0.9, 1.3], [1, 0.25]], twist: 13, depth: 0.135, bow: 0.12 },
      gennaker: { tack: [0, 1.75, 7.9], head: [0, 18.2, 0.9], chord: [[0, 8.4], [0.25, 9.0], [0.55, 7.9], [0.8, 4.9], [0.94, 2.2], [1, 0.4]], twist: 20, depth: 0.235, bow: 1.1 },
    },
    furls: true, // il solent resta avvolto sullo strallo
    cloth: { main: '#dedfd9', head: '#dadcd7', ink: 'rgba(16,24,32,.94)', through: 0.34 },
    spreaders: { from: 0.50, sweep: 0.42, tip: 1.2 },
    lines3: { boom: [4.7, 2.3, 0.44], car: [1.25, 0.8, -4.95], jib: [1.5, 1.2, 0.4, 0.6], kite: [1.95, 1.2, -4.3], lazy: [1.36, 1.36, 0.5] },
    displays: { size: [0.256, 0.156], at: [[0.30, 0], [0, 0], [-0.30, 0]], z: -0.0225 },
    lamps: { bow: [0.2, 2.1, 6.0], stern: [0, 1.75, -6.1], cockpit: [0, 2.1, -2.6], mast: [0, 9, 1.2] },
    camera: { helm: [1.15, 3.15, -8.1] },
  },

  tp52: {
    spec: tp52, scale: 1.3, size: { z: 15.85, x: 4.43 },
    nodes: ['BASE', 'DETAIL', 'BOOM', 'RUDDER', 'BASE_HULL', 'HELM', 'CREW', 'RAIL', 'DISPLAY', 'WHEEL_PORT', 'WHEEL_STARBOARD', 'RUNNER_PORT', 'RUNNER_STARBOARD'],
    rudders: ['RUDDER'], livery: 'onda', vane: [24.0, 1.24, -99],
    lines: [[7.925, 2.149, 0.127, 1.23], [0.722, -0.384, 0.442, 0.54], [2.556, 0.911, 0.414, 0.13], [1.28, 0.0205, -7.88, 7.5]],
    deck: deck(tp52, { long: 7.925, camber: 0.085, roofFrom: -0.80, power: 6, well: { z: -0.78, half: 1.40, floor: 0.70 },
      roofHalf: [[-0.80, 1.00], [0.6, 0.92], [2, 0.62], [3, 0.24]], roofHeight: [[-0.80, 0.24], [0.6, 0.20], [2, 0.10], [3, 0.005]] }),
    main: { tack: [0, 3.52, 0.91], luff: 20.25, chord: [[0, 6.95], [0.25, 6.2], [0.5, 5.15], [0.75, 3.8], [0.92, 2.65], [1, 2.0]], twist: 12, depth: 0.098 },
    heads: {
      solent: { tack: [0, 1.62, 7.06], head: [0, 20.5, 1.34], chord: [[0, 6.5], [0.25, 4.9], [0.5, 3.25], [0.75, 1.8], [1, 0.14]], twist: 10, depth: 0.105, bow: 0 },
      trinchetta: { tack: [0, 1.62, 7.06], head: [0, 17.6, 2.22], chord: [[0, 4.9], [0.25, 3.7], [0.5, 2.5], [0.75, 1.35], [1, 0.14]], twist: 9, depth: 0.085, bow: 0 },
      code0: { tack: [0, 1.78, 9.96], head: [0, 21.6, 1.35], chord: [[0, 9.8], [0.3, 7.8], [0.65, 4.2], [0.9, 1.5], [1, 0.25]], twist: 13, depth: 0.125, bow: 0.15 },
      gennaker: { tack: [0, 1.78, 9.96], head: [0, 23.3, 1.35], chord: [[0, 11.4], [0.25, 12.4], [0.55, 11.0], [0.8, 6.9], [0.94, 3.0], [1, 0.4]], twist: 20, depth: 0.22, bow: 1.5 },
    },
    cloth: { main: '#80868a', head: '#868c90', ink: 'rgba(240,242,240,.92)', through: 0.16 },
    spreaders: { from: 0.98, sweep: 0.40, tip: 1.56 },
    lines3: { boom: [6.92, 3.17, 0.91], car: [1.28, 0.84, -6.5], jib: [1.45, 1.36, 0.2, 0.5], kite: [1.86, 1.28, -6.2], lazy: [1.45, 1.36, 0.1] },
    displays: { size: [0.29, 0.21], at: [[0, 0.25], [0, 0], [0, -0.25]], z: -0.006 },
    lamps: { bow: [0.2, 2.2, 7.75], stern: [0, 1.9, -7.9], cockpit: [0, 2.2, -2.2], mast: [0, 11, 1.5] },
    camera: { helm: [0.45, 3.35, -8.9] },
    wheels: ['WHEEL_PORT', 'WHEEL_STARBOARD'], runners: ['RUNNER_PORT', 'RUNNER_STARBOARD'],
    // Dodici a bordo: timoniere, tre in pozzetto, otto in falchetta.
    crew: { helm: [0.98, 0.70, -6.02], grind: [[0.0, 0.70, -2.82, 0], [0.0, 0.70, -1.88, Math.PI], [0.0, 0.70, -4.42, 0]], rail: [-5.45, -4.85, -4.25, -3.65, -3.05, -2.45, -1.85, -1.25] },
  },
};
