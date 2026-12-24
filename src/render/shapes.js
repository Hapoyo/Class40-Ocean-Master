/**
 * Forma di progetto delle vele di prua, senza grafica. Una sezione orizzontale è una corda che parte dall'inferitura, ruota
 * dell'angolo di scotta più lo svergolamento e si gonfia verso sottovento. Assi barca: prua +Z, sinistra +X.
 */
import { lerp, rad, smoothInterp, smoothstep } from '../core/math.js';

/** Metri di tela per ogni metro di corda, in una sezione profonda `d`. */
export const spread = (d) => 1 + d * d * (3 - 2.28 * d);
/** Il conto inverso: profondità di una sezione con `k` metri di tela per metro di corda. */
export function deep(k) {
  if (k <= 1) return 0;
  let d = Math.sqrt((k - 1) / 2.5);
  for (let i = 0; i < 2; i++) d -= (spread(d) - k) / (d * (6 - 6.84 * d));
  return d;
}

/** Curva di un bordo libero, da un angolo (0) all'altro (1): `peak` sposta in alto il punto più curvo, `full` riempie le spalle. */
const PARTS = 24, along = ({ peak, full }, s) => (s <= 0 || s >= 1 ? 0 : Math.sin(Math.PI * s ** peak) ** full);
const free = (curve) => { const steps = Array.from({ length: PARTS }, (_, i) => along(curve, (i + 1) / PARTS) - along(curve, i / PARTS)); return { ...curve, steps, power: steps.reduce((t, d) => t + d * d, 0) }; };
const LUFF = free({ peak: 1.41, full: 0.92 }), LEECH = free({ peak: 1.52, full: 0.66 });
/** Quanto si scosta dalla retta fra `a` e `b`, verso (x, z), un bordo lungo `long`. */
function sway({ steps, power }, a, b, x, z, long) {
  const ux = (b[0] - a[0]) / PARTS, uy = (b[1] - a[1]) / PARTS, uz = (b[2] - a[2]) / PARTS, u = Math.hypot(ux, uy, uz), spare = long / (u * PARTS) - 1;
  if (spare < 1e-4) return 0;
  let k = u * Math.sqrt((2 * PARTS * spare) / (power * (x * x + z * z - ((ux * x + uz * z) / u) ** 2)));
  for (let i = 0; i < 2; i++) { let now = 0, slope = 0; for (const d of steps) { const px = ux + k * x * d, pz = uz + k * z * d, l = Math.sqrt(px * px + uy * uy + pz * pz); now += l; slope += ((px * x + pz * z) * d) / l; } k += (long - now) / slope; }
  return k;
}

/**
 * Gennaker, costruito come si guarda in mare: prima i bordi, poi la pancia. Inferitura e balumina sono lunghe quanto dicono i certificati di
 * stazza e si incurvano di quanto avanza rispetto alla retta fra gli angoli; le larghezze `girth` misurate sulla tela danno la profondità.
 * Al traverso l'inferitura si tende in avanti, in poppa rotola sopravento. La base resta più chiusa del resto, perché la scotta tira la
 * bugna verso poppa; oltre i 60 gradi la vela si apre meno della scotta.
 */
function kiteShape({ tack, head, girth, luff, leech }, { sheet, side, open, hoist, full, gust, least }) {
  const foot = girth[0][1], tip = girth.at(-1)[1], run = smoothstep(0.35, 1.15, sheet), low = Math.min(sheet, 0.68 + sheet * 0.35) * lerp(0.68, 0.48, run), chord = foot / spread(0.17);
  const end = [tip * Math.sin(low + 0.45), head[1], head[2] - tip * Math.cos(low + 0.45)], x = chord * Math.sin(low), z = tack[2] - chord * Math.cos(low);
  // La bugna sta dove arriva la balumina: più bassa a vela cazzata, più alta lascando.
  const clew = [x, end[1] - Math.sqrt((leech / 1.069) ** 2 - (x - end[0]) ** 2 - (z - end[2]) ** 2), z];
  const lx = -lerp(0.18, 0.46, run), lz = lerp(1, 0.44, run), ex = lerp(0.92, 0.81, run), ez = lerp(-0.7, -0.21, run), l = sway(LUFF, tack, head, lx, lz, luff) * (0.4 + 0.6 * full), e = sway(LEECH, clew, end, ex, ez, leech);
  const narrow = (0.35 + 0.65 * hoist) * (0.5 + 0.5 * open) * (0.72 + 0.28 * full), sag = (1 - full) * foot * 0.16;
  const edges = (s) => { const a = l * along(LUFF, s), b = e * along(LEECH, s), dx = lerp(clew[0], end[0], s) + b * ex - a * lx, dz = lerp(tack[2] - clew[2], head[2] - end[2], s) + a * lz - b * ez; return [a, dx, dz, Math.atan2(dx, dz) + gust * 0.08 * s]; };
  const flare = Math.max(0, least - edges(0.9)[3]);
  return (s) => {
    const [a, dx, dz, turn] = edges(s), v = s * hoist, flat = Math.sqrt(dx * dx + dz * dz), rise = (clew[1] - tack[1]) * (1 - s);
    return {
      x: lerp(tack[0], head[0], v) + side * open * a * lx, y: lerp(tack[1], head[1], v), z: lerp(tack[2], head[2], v) + a * lerp(0.5, lz, open), angle: lerp(Math.PI, turn + flare * s ** 6, open) * side,
      chord: flat * narrow, depth: deep(smoothInterp(girth, s) / Math.sqrt(flat * flat + rise * rise)) * (1 + gust * 0.1), rise: rise * hoist - sag * (1 - s), droop: foot * 0.045 * (1 - s) ** 5,
    };
  };
}

/** Fiocchi e code 0, inferiti su uno strallo o su un cavo. */
function jibShape({ tack, head, chord, twist, depth, bow }, { sheet, side, open, hoist, full, gust, least }) {
  const open0 = rad(twist) + gust * 0.08, narrow = (0.35 + 0.65 * hoist) * (0.5 + 0.5 * open) * (0.72 + 0.28 * full), sag = (1 - full) * chord[0][1] * 0.16, flare = Math.max(0, least - sheet - open0);
  return (s) => {
    const v = s * hoist, b = bow * Math.sin(Math.PI * v) * (0.4 + 0.6 * full);
    return {
      x: lerp(tack[0], head[0], v) - side * open * b * 0.5, y: lerp(tack[1], head[1], v), z: lerp(tack[2], head[2], v) + b * lerp(0.35, 0.75, open), angle: lerp(Math.PI, sheet + open0 * s + flare * s ** 6, open) * side,
      chord: smoothInterp(chord, s) * narrow, depth: depth * (1 + gust * 0.1), rise: (0.12 - sag) * (1 - s), droop: 0,
    };
  };
}

/**
 * Sezioni della vela `def` dal piede (0) alla penna (1). `sheet`: angolo di scotta in radianti; `side`: +1 vela a sinistra;
 * `open`: da 1 (aperta) a 0 (chiusa davanti allo strallo, a metà strambata); `hoist`: quanto è issata; `full`: quanto è piena;
 * `least`: angolo minimo della penna, per non toccare la randa.
 */
export const headShape = (def, how) => (def.girth ? kiteShape : jibShape)(def, { side: 1, open: 1, hoist: 1, full: 1, gust: 0, least: 0, ...how });

/** Pancia della sezione alla frazione `u` della corda, in metri. */
export const belly = ({ depth, chord }, u) => Math.sin(Math.PI * u ** 0.78) * depth * chord;
/** Punto della sezione: `u` da 0 all'inferitura a 1 in balumina, `lee` il lato della pancia, `more` metri di pancia in più o in meno. */
export function onSail(sec, u, lee, out, at = 0, more = 0) {
  const ca = Math.cos(sec.angle), sa = Math.sin(sec.angle), off = belly(sec, u) + more, run = u * sec.chord;
  out[at] = sec.x + sa * run + lee * ca * off; out[at + 1] = sec.y + sec.rise * u - (sec.droop && sec.droop * Math.sin(Math.PI * u) ** 2); out[at + 2] = sec.z - ca * run + lee * sa * off;
  return out;
}
