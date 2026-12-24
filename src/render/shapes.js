/**
 * Forma di progetto delle vele di prua, senza grafica. Una sezione orizzontale è una corda che parte dall'inferitura, ruota
 * dell'angolo di scotta più lo svergolamento e si gonfia verso sottovento. Assi barca: prua +Z, sinistra +X.
 */
import { lerp, rad, smoothInterp, smoothstep } from '../core/math.js';

/**
 * Sezioni della vela `def` dal piede (0) alla penna (1). `sheet`: angolo di scotta in radianti; `side`: +1 vela a sinistra;
 * `open`: da 1 (aperta) a 0 (chiusa davanti allo strallo, a metà strambata); `hoist`: quanto è issata; `full`: quanto è piena;
 * `flare`: penna aperta per non toccare la randa.
 */
export function headShape(def, { sheet, side = 1, open = 1, hoist = 1, full = 1, gust = 0, flare = 0, spinnaker = false }) {
  // In poppa l'inferitura del gennaker rotola sopravento; al traverso si tende in avanti.
  const twist = rad(def.twist), roll = spinnaker ? smoothstep(0.35, 1.15, sheet) : 0, droop = spinnaker ? def.chord[0][1] * 0.07 : 0;
  const narrow = (0.35 + 0.65 * hoist) * (0.5 + 0.5 * open) * (0.72 + 0.28 * full), sag = (1 - full) * def.chord[0][1] * 0.16;
  return (s) => {
    const v = s * hoist, b = def.bow * Math.sin(Math.PI * v) * (0.4 + 0.6 * full);
    return {
      x: lerp(def.tack[0], def.head[0], v) - side * open * b * (0.5 + 0.6 * roll), y: lerp(def.tack[1], def.head[1], v), z: lerp(def.tack[2], def.head[2], v) + b * (0.35 + (0.4 - 0.3 * roll) * open),
      chord: smoothInterp(def.chord, s) * (1 + 0.16 * roll * Math.sin(Math.PI * s)) * narrow, angle: lerp(Math.PI, sheet + (twist + gust * 0.08) * s + flare * s ** 6, open) * side,
      depth: def.depth * (spinnaker ? 1 - s * 0.25 : 1) * (1 + gust * (spinnaker ? 0.16 : 0.10)), rise: (spinnaker ? 0.5 : 0.12) * (1 - s) - sag * (1 - s), droop: droop * (1 - s) ** 5,
    };
  };
}
/** Pancia della sezione alla frazione `u` della corda, in metri. */
export const belly = ({ depth, chord }, u) => Math.sin(Math.PI * u ** 0.78) * depth * chord;
/** Punto della sezione: `u` da 0 all'inferitura a 1 in balumina, `lee` il lato della pancia, `more` metri di pancia in più o in meno. */
export function onSail(sec, u, lee, out, at = 0, more = 0) {
  const ca = Math.cos(sec.angle), sa = Math.sin(sec.angle), off = belly(sec, u) + more, run = u * sec.chord;
  out[at] = sec.x + sa * run + lee * ca * off; out[at + 1] = sec.y + sec.rise * u - sec.droop * Math.sin(Math.PI * u); out[at + 2] = sec.z - ca * run + lee * sa * off;
  return out;
}
