/**
 * Forma di progetto delle vele di prua, senza grafica. Una sezione orizzontale è una corda che parte dall'inferitura, ruota
 * dell'angolo di scotta più lo svergolamento e si gonfia verso sottovento. Assi barca: prua +Z, sinistra +X.
 */
import { lerp, rad, smoothInterp, smoothstep } from '../core/math.js';

/** Metri di tela per ogni metro di corda, in una sezione profonda `d`. */
export const spread = (d) => 1 + d * d * (3 - 2.28 * d);

/**
 * Sezioni della vela `def` dal piede (0) alla penna (1). `sheet`: angolo di scotta in radianti; `side`: +1 vela a sinistra;
 * `open`: da 1 (aperta) a 0 (chiusa davanti allo strallo, a metà strambata); `hoist`: quanto è issata; `full`: quanto è piena;
 * `least`: angolo minimo della penna, per non toccare la randa.
 *
 * Il gennaker ha `girth`, cioè le larghezze misurate sulla tela come nei certificati di stazza: la corda viene di conseguenza.
 * La sua bugna sta più in alto della mura (`rise`), perché la balumina è molto più corta dell'inferitura.
 */
export function headShape(def, { sheet, side = 1, open = 1, hoist = 1, full = 1, gust = 0, least = 0 }) {
  const { tack, head, girth } = def, twist = rad(def.twist) + gust * 0.08, foot = (girth ?? def.chord)[0][1];
  const narrow = (0.35 + 0.65 * hoist) * (0.5 + 0.5 * open) * (0.72 + 0.28 * full), sag = (1 - full) * foot * 0.16;
  // Al traverso l'inferitura del gennaker si tende in avanti, in poppa rotola sopravento; oltre i 60 gradi la vela si apre meno della scotta.
  const run = smoothstep(0.35, 1.15, sheet), [over, ahead] = girth ? [lerp(-0.05, 0.68, run), lerp(0.95, 0.58, run)] : [0.5, 0.75];
  const wide = girth ? Math.min(sheet, 0.68 + sheet * 0.35) : sheet, flare = Math.max(0, least - wide - twist);
  const low = girth ? lerp(0.24, 0.46, run) : 0; // in basso resta più chiuso: la scotta tira la bugna verso poppa
  return (s) => {
    const v = s * hoist, bow = def.bow * Math.sin(Math.PI * v) * (0.4 + 0.6 * full), depth = def.depth * (girth ? 1 - s * 0.3 : 1) * (1 + gust * (girth ? 0.16 : 0.10));
    const turn = wide * (1 - low * (1 - s ** 0.9)) + twist * s + flare * s ** 6;
    return {
      x: lerp(tack[0], head[0], v) - side * open * bow * over, y: lerp(tack[1], head[1], v), z: lerp(tack[2], head[2], v) + bow * lerp(0.35, ahead, open), angle: lerp(Math.PI, turn, open) * side, depth,
      chord: (girth ? smoothInterp(girth, s) / spread(depth) : smoothInterp(def.chord, s)) * narrow, rise: ((girth ? def.rise * hoist : 0.12) - sag) * (1 - s), droop: girth ? foot * 0.07 * (1 - s) ** 5 : 0,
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
