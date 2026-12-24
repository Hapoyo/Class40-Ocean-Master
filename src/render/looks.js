/**
 * Aspetto di ogni barca: modello, forma delle vele, posto dell'equipaggio, coperta che si bagna, punti delle scotte, livrea.
 * Assi: prua +Z, sinistra +X, galleggiamento a Y = 0. La parte che riguarda la navigazione sta in `src/boats`.
 */
import { interp } from '../core/math.js';
import { BOATS } from '../boats/index.js';

const { mini650, class40, tp52, imoca60 } = BOATS;

/**
 * Quota della superficie calpestabile: coperta bombata, tuga, pozzetto. Null fuori dallo scafo.
 * `crown`: esponente del bolzone; `round`: raggio del bordo; `well.aft`: fondo del pozzetto, se è chiuso a poppa.
 */
function deck({ contour }, { half = 2.3, long, camber, crown, round, roofFrom, roofHalf, roofHeight, power, well }) {
  const front = roofHalf.at(-1)[0], aft = well.aft ?? -Infinity;
  const floorAt = (x, z) => {
    const edge = contour.halfBeam(z), out = Math.abs(x);
    if (Math.abs(z) > long || out > edge) return null;
    if (z < well.z && z > aft && out < well.half) return well.floor;
    const inner = Math.max(0.02, edge - round), flat = contour.sheer(z) + camber * Math.min(1, inner / 0.6) * (1 - Math.min(1, out / inner) ** crown);
    if (z > front || z < roofFrom) return flat;
    const w = interp(roofHalf, z);
    return out < w ? flat + interp(roofHeight, z) * Math.sqrt(1 - (out / w) ** power) : flat;
  };
  return { half, long, floorAt, contour, closed: well.aft !== undefined };
}

/**
 * Larghezze di un gennaker, in metri di tela dal piede `foot` alla penna `tip`, con `half` a mezza altezza: una curva sola, senza gobbe.
 * Le misure seguono i certificati di stazza: balumina più corta dell'inferitura di circa un sesto, mezza larghezza vicina alla base.
 */
const widths = (foot, half, tip) => { const n = 3.6, k = 2 * (half / foot / (1 - 0.5 ** n) - 1); return Array.from({ length: 17 }, (_, i) => { const v = i / 16; return [v, foot * (1 + k * v) * (1 - v ** n) + tip * v]; }); };

/** Nodi che ogni modello deve avere; gli altri dipendono dalla barca. */
const ALWAYS = ['BASE', 'DETAIL', 'TRIM', 'BOOM', 'BOOM_TRIM', 'BASE_HULL', 'HELM', 'DISPLAY', 'FAR', 'FAR_HULL', 'HELM_FAR'];
const pair = (name) => [`${name}_PORT`, `${name}_STARBOARD`];

export const LOOKS = {
  mini650: {
    spec: mini650, scale: 0.62, size: { z: 6.5, x: 3.01 },
    nodes: [...ALWAYS, 'KEEL', 'TILLER', ...pair('RUDDER'), ...pair('BOARD'), ...pair('RUNNER')],
    lid: [-3.25, -1.0, 0.43, 0.945, 0.023],
    rudders: pair('RUDDER'), keel: 'KEEL', tiller: 'TILLER', boards: { nodes: pair('BOARD'), lift: 1.35 },
    runners: { nodes: pair('RUNNER'), turn: -0.30, short: 0.05 },
    livery: { side: [-0.3, 1.4], panel: [2.9, -0.02, 1.0], emblem: [0.62, 0.38], mark: '6.50', water: 0.06, transom: { name: [0, 0.20, 0.10], number: [-1.0, 0.52, 0.10] } },
    vane: [11.6, 0.44, -99],
    deck: deck(mini650, { half: 1.55, long: 3.25, camber: 0.165, crown: 2.4, round: 0.07, roofFrom: -1.06, power: 5, well: { z: -1.06, half: 0.43, floor: 0.30 },
      roofHalf: [[-1.06, 0.66], [-0.4, 0.68], [0.3, 0.60], [0.8, 0.42], [1.18, 0.18]], roofHeight: [[-1.06, 0.31], [-0.4, 0.335], [0.2, 0.27], [0.7, 0.13], [1.18, 0.004]] }),
    main: { tack: [0, 1.97, 0.345], luff: 9.4, chord: [[0, 3.38], [0.25, 3.55], [0.5, 3.4], [0.75, 3.0], [0.92, 2.45], [1, 1.9]], twist: 13, depth: 0.105 },
    heads: {
      solent: { tack: [0, 1.2, 2.96], head: [0, 9.55, 0.52], chord: [[0, 3.55], [0.3, 2.65], [0.7, 1.28], [1, 0.18]], twist: 12, depth: 0.12, bow: 0 },
      trinchetta: { tack: [0, 1.16, 2.3], head: [0, 6.95, 0.6], chord: [[0, 2.7], [0.5, 1.38], [1, 0.12]], twist: 10, depth: 0.1, bow: 0 },
      code0: { tack: [0, 1.33, 5.5], head: [0, 10.3, 0.52], chord: [[0, 5.6], [0.3, 4.6], [0.65, 2.7], [0.9, 1.0], [1, 0.2]], twist: 14, depth: 0.14, bow: 0.12 },
      gennaker: { tack: [0, 1.33, 5.5], head: [0, 11.45, 0.52], girth: widths(8.4, 8.8, 0.2), luff: 12.7, leech: 10.8, twist: 7, depth: 0.26, bow: 3.17, rise: 1.58 },
    },
    cloth: { main: '#d9dad5', head: '#d6d8d4', ink: 'rgba(16,24,32,.94)', through: 0.36, block: 'testa' },
    spreaders: { from: 0.34, sweep: 0.36, tip: 0.78 },
    lines3: { boom: [3.28, 1.77, 0.32], car: [0.95, 0.93, -3.17], jib: [0.93, 1.015, -0.12], kite: [1.16, 0.87, -2.55], lazy: [0.93, 1.015, -0.12, 0.62] },
    displays: { z: -0.0195, screens: [[0.45, 0, 0.128, 0.10], [0, 0.215, 0.216, 0.116, 0.0895], [-0.45, 0, 0.128, 0.10]] },
    lamps: { bow: [0.32, 1.45, 3.0], stern: [0, 1.3, -3.2], cockpit: [0, 1.5, -1.5], mast: [0, 5.5, 0.9] },
    camera: { helm: [0.42, 2.25, -4.6] },
    seats: { helm: [1.20, 0.92, -1.9, 0.4] },
  },

  class40: {
    spec: class40, scale: 1, size: { z: 12.19, x: 4.55 },
    nodes: [...ALWAYS, ...pair('RUDDER'), 'CREW', 'CREW_FAR'],
    lid: [-6.1, -2.7, 1.32, 1.245, 0.037], // apertura del pozzetto: da poppa a prua, mezza larghezza, quota e pendenza del bordo
    rudders: pair('RUDDER'),
    // Livrea: quota di partenza e altezza della fiancata, larghezza e quote dello specchio, mezza larghezza e lunghezza del riquadro in coperta,
    // marchio di classe, quota del galleggiamento dipinto. Allo specchio: posto, quota e altezza di nome e numero, in metri.
    livery: { side: [-0.5, 2], panel: [4.6, -0.05, 1.3], emblem: [0.86, 0.6], mark: '40', water: 0.13, transom: { name: [0.46, 0.40, 0.17], number: [1.78, 0.80, 0.11] } },
    vane: [18.9, 1.30, -5.83], // quota del segnavento, perno, bandierina dell'asta
    deck: deck(class40, { long: 6.1, camber: 0.10, crown: 3.2, round: 0.10, roofFrom: -2.7, power: 5, well: { z: -2.7, half: 1.32, floor: 0.6 },
      roofHalf: [[-2.7, 1.30], [-1, 1.27], [0.8, 1.08], [2, 0.74], [2.9, 0.34]], roofHeight: [[-2.7, 0.49], [-1.4, 0.52], [0.4, 0.45], [1.6, 0.27], [2.4, 0.10], [2.9, 0.006]] }),
    main: { tack: [0, 2.55, 0.42], luff: 16.0, chord: [[0, 5.45], [0.25, 5.2], [0.5, 4.5], [0.75, 3.45], [0.92, 2.55], [1, 1.9]], twist: 13, depth: 0.105 },
    heads: {
      solent: { tack: [0, 1.66, 5.5], head: [0, 17.1, 0.78], chord: [[0, 5.0], [0.3, 3.75], [0.7, 1.75], [1, 0.3]], twist: 12, depth: 0.12, bow: 0 },
      trinchetta: { tack: [0, 1.62, 4.75], head: [0, 13.6, 0.8], chord: [[0, 3.75], [0.5, 2.05], [1, 0.2]], twist: 10, depth: 0.1, bow: 0 },
      code0: { tack: [0, 1.75, 7.9], head: [0, 18.0, 0.9], chord: [[0, 7.9], [0.3, 6.5], [0.65, 3.7], [0.9, 1.3], [1, 0.25]], twist: 13, depth: 0.135, bow: 0.12 },
      gennaker: { tack: [0, 1.75, 7.9], head: [0, 18.4, 0.9], girth: widths(11.8, 12.5, 0.3), luff: 20.0, leech: 17.1, twist: 7, depth: 0.25, bow: 4.62, rise: 2.55 },
    },
    furls: ['solent'], // resta avvolto sullo strallo
    cloth: { main: '#dedfd9', head: '#dadcd7', ink: 'rgba(16,24,32,.94)', through: 0.34, block: 'testa' },
    spreaders: { from: 0.50, sweep: 0.42, tip: 1.2 },
    lines3: { boom: [4.62, 2.27, 0.44], car: [1.25, 0.9, -4.91], jib: [1.40, 1.365, -0.25], kite: [1.90, 1.22, -3.8], lazy: [1.40, 1.365, -0.25, 0.92], tackle: 2 },
    displays: { z: -0.0225, screens: [[0.30, 0, 0.256, 0.156], [0, 0, 0.256, 0.156], [-0.30, 0, 0.256, 0.156]] },
    lamps: { bow: [0.2, 2.1, 6.0], stern: [0, 1.75, -6.1], cockpit: [0, 2.0, -2.6], mast: [0, 9, 1.2] },
    camera: { helm: [1.15, 3.15, -8.1] },
    seats: { helm: [1.50, 1.17, -5.05, 0.28], mate: [1.02, 0.61, -3.45, 0.95] },
  },

  tp52: {
    spec: tp52, scale: 1.3, size: { z: 15.85, x: 4.43 },
    nodes: [...ALWAYS, 'RUDDER', 'CREW', 'CREW_FAR', 'RAIL', 'RAIL_FAR', 'MATE', 'MATE_FAR', ...pair('WHEEL'), ...pair('RUNNER')],
    lid: [-7.92, -0.78, 1.40, 1.28, 0.0205],
    rudders: ['RUDDER'], vane: [24.0, 1.24, -99],
    livery: { side: [-0.5, 2], panel: [4.6, -0.05, 1.3], emblem: [0.60, 0.54], mark: '52', water: 0.13, solid: true, transom: { name: [0, 0.46, 0.20], number: [0, 0.23, 0.11] } },
    deck: deck(tp52, { long: 7.925, camber: 0.085, crown: 3, round: 0.07, roofFrom: -0.80, power: 6, well: { z: -0.78, half: 1.40, floor: 0.70 },
      roofHalf: [[-0.80, 1.00], [0.6, 0.92], [2, 0.62], [3, 0.24]], roofHeight: [[-0.80, 0.24], [0.6, 0.20], [2, 0.10], [3, 0.005]] }),
    main: { tack: [0, 3.52, 0.91], luff: 20.25, chord: [[0, 6.95], [0.25, 6.2], [0.5, 5.15], [0.75, 3.8], [0.92, 2.65], [1, 2.0]], twist: 12, depth: 0.098 },
    heads: {
      solent: { tack: [0, 1.62, 7.06], head: [0, 20.5, 1.34], chord: [[0, 6.5], [0.25, 4.9], [0.5, 3.25], [0.75, 1.8], [1, 0.14]], twist: 10, depth: 0.105, bow: 0 },
      trinchetta: { tack: [0, 1.62, 7.06], head: [0, 17.6, 2.22], chord: [[0, 4.9], [0.25, 3.7], [0.5, 2.5], [0.75, 1.35], [1, 0.14]], twist: 9, depth: 0.085, bow: 0 },
      code0: { tack: [0, 1.78, 9.96], head: [0, 21.6, 1.35], chord: [[0, 9.8], [0.3, 7.8], [0.65, 4.2], [0.9, 1.5], [1, 0.25]], twist: 13, depth: 0.125, bow: 0.15 },
      gennaker: { tack: [0, 1.78, 9.96], head: [0, 23.7, 1.35], girth: widths(13.4, 13.5, 0.3), luff: 25.3, leech: 21.6, twist: 7, depth: 0.24, bow: 4.95, rise: 3.09 },
    },
    cloth: { main: '#80868a', head: '#868c90', ink: 'rgba(240,242,240,.92)', through: 0.16, block: 'fascia' },
    spreaders: { from: 0.98, sweep: 0.40, tip: 1.56 },
    lines3: { boom: [6.92, 3.17, 0.91], car: [1.28, 0.86, -6.5], jib: [1.24, 1.41, 0.10], kite: [1.86, 1.21, -6.2], lazy: [1.24, 1.41, 0.10, 1.45] },
    displays: { z: -0.006, screens: [[0, 0.25, 0.29, 0.21], [0, 0, 0.29, 0.21], [0, -0.25, 0.29, 0.21]] },
    lamps: { bow: [0.2, 2.2, 7.75], stern: [0, 1.9, -7.9], cockpit: [0, 2.2, -2.2], mast: [0, 11, 1.5] },
    camera: { helm: [0.45, 3.35, -8.9] },
    wheels: pair('WHEEL'), runners: { nodes: pair('RUNNER'), turn: -0.335, short: 0.065 },
    // Dodici a bordo: timoniere, tre in pozzetto, otto in falchetta.
    crew: { helm: [0.98, 0.70, -6.02], grind: [[0.0, 0.70, -2.82, 0], [0.0, 0.70, -1.88, Math.PI], [0.0, 0.70, -4.42, 0]], rail: [-5.45, -4.85, -4.25, -3.65, -3.05, -2.45, -1.85, -1.25] },
  },

  imoca60: {
    spec: imoca60, scale: 1.52, size: { z: 18.29, x: 5.85 },
    nodes: [...ALWAYS, 'KEEL', 'MAST', ...pair('RUDDER'), ...pair('FOIL'), ...pair('RUNNER'), 'CREW', 'CREW_FAR'],
    lid: [-6.70, -2.72, 1.18, 1.69, 0.028],
    rudders: pair('RUDDER'), keel: 'KEEL', wing: 'MAST', foils: { nodes: pair('FOIL'), in: 0.66, half: 0.24 },
    runners: { nodes: pair('RUNNER'), turn: -0.19, short: 0.03 },
    livery: { side: [-0.5, 2.4], panel: [4.8, -0.05, 1.6], emblem: [0.92, 0.8], mark: '60', water: 0.10, solid: true, transom: { name: [0, 0.98, 0.24], number: [0, 0.28, 0.13] } },
    vane: [26.55, 0.0, -99],
    deck: deck(imoca60, { half: 2.95, long: 9.14, camber: 0.30, crown: 4.2, round: 0.16, roofFrom: -4.75, power: 6, well: { z: -4.75, aft: -6.70, half: 1.18, floor: 0.66 },
      roofHalf: [[-4.75, 1.62], [-3.4, 1.70], [-2, 1.60], [-0.9, 1.28], [0.2, 0.82], [1.15, 0.30]], roofHeight: [[-4.75, 0.66], [-3.6, 0.74], [-2.5, 0.68], [-1.5, 0.36], [-0.6, 0.18], [0.3, 0.07], [1.15, 0.004]] }),
    // Albero alare inclinato a poppa: ruota su se stesso e porta con sé l'inferitura, che sta `track` metri dietro al suo asse.
    main: { tack: [0, 3.62, -1.545], luff: 24.2, rake: 0.0628, track: 0.385, chord: [[0, 7.2], [0.25, 7.6], [0.5, 7.2], [0.75, 6.2], [0.92, 5.1], [1, 4.0]], twist: 12, depth: 0.095 },
    heads: {
      solent: { tack: [0, 2.22, 7.1], head: [0, 20.3, -2.0], chord: [[0, 8.6], [0.3, 6.7], [0.7, 3.35], [1, 0.25]], twist: 11, depth: 0.105, bow: 0 },
      trinchetta: { tack: [0, 2.2, 3.9], head: [0, 15.0, -1.66], chord: [[0, 5.8], [0.5, 3.7], [1, 0.2]], twist: 9, depth: 0.09, bow: 0 },
      code0: { tack: [0, 2.3, 10.75], head: [0, 23.8, -2.15], chord: [[0, 10.2], [0.3, 8.2], [0.65, 4.8], [0.9, 1.8], [1, 0.25]], twist: 12, depth: 0.115, bow: 0.15 },
      gennaker: { tack: [0, 2.3, 10.75], head: [0, 27.7, -2.45], girth: widths(17.0, 16.4, 0.4), luff: 30.6, leech: 26.6, twist: 7, depth: 0.19, bow: 5.89, rise: 2.23 },
    },
    furls: ['solent', 'trinchetta'],
    cloth: { main: '#5d656c', head: '#666e75', ink: 'rgba(244,246,244,.94)', through: 0.14, block: 'piena' },
    spreaders: { from: -1.40, sweep: 0.30, tip: 2.9 },
    lines3: { boom: [6.95, 3.17, -1.573], car: [1.85, 1.70, -7.42], jib: [1.92, 1.70, -1.35], kite: [2.10, 1.38, -7.6], lazy: [1.92, 1.70, -1.35, -0.45], tackle: 2 },
    displays: { z: -0.0265, screens: [[0.38, 0, 0.30, 0.184], [0, 0, 0.30, 0.184], [-0.38, 0, 0.30, 0.184]] },
    lamps: { bow: [0.38, 2.45, 8.9], stern: [0, 1.9, -9.1], cockpit: [0, 1.6, -3.4], mast: [0, 13, 0.4] },
    camera: { helm: [1.35, 4.1, -11.8] },
    seats: { helm: [1.42, 1.50, -6.70, 0.3], mate: [0.0, 0.66, -4.28, 0] },
  },
};
