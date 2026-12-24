/** Disegni del menu, ricavati dai dati veri: percorsi dalle boe, barche dal piano velico, flotta dai colori in regata. */
import { distance } from '../core/math.js';
import { buildCourse } from '../race/course.js';
import { LOOKS } from '../render/looks.js';

const n1 = (v) => Math.round(v * 10) / 10;

/**
 * Percorso visto dall'alto con il vento da sopra: scia, boe e linea. Le andate stanno a destra e i ritorni a sinistra,
 * e a ogni giro la scia si allarga un poco, così si leggono anche i bastoni.
 */
export function courseGlyph(id, plan = null, size = 64, pad = 13) {
  // Il percorso ancora da disegnare: una traccia a mano con la matita in cima.
  if (id === 'mio' && !plan) return { path: 'M14 50C15 33 25 40 28 29S38 14 44 22', marks: [[14, 50]], line: null, pen: true };
  const { marks, buoys, finish } = buildCourse(id, 0, 5, 1, plan);
  if (!marks.length) return { path: 'M13 51C20 26 30 58 39 34S47 20 52 12', marks: [], line: null };
  const all = [{ x: 0, z: 0 }, ...marks, finish], xs = all.map((p) => p.x), zs = all.map((p) => p.z), lo = [Math.min(...xs), Math.min(...zs)], span = [Math.max(...xs) - lo[0], Math.max(...zs) - lo[1]];
  const k = (size - 2 * pad) / Math.max(...span), at = ({ x, z }) => [size / 2 + (x - lo[0] - span[0] / 2) * k, size / 2 + (z - lo[1] - span[1] / 2) * k];
  const points = all.map(at), wide = Math.min(3.6 + 2.1 * Math.floor(marks.length / 2), 8), legs = points.slice(1).map((b, i) => {
    const a = points[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, side = (marks[i] ?? marks.at(-1)).side === 'port' ? 1 : -1, off = side * Math.min(wide, 3.6 + 2.1 * Math.floor(i / 2));
    const push = [(-(b[1] - a[1]) / d) * off, ((b[0] - a[0]) / d) * off]; // a destra di chi naviga, se le boe si lasciano a sinistra
    return { from: [a[0] + push[0], a[1] + push[1]], to: [b[0] + push[0], b[1] + push[1]], off };
  });
  let path = `M${legs[0].from.map(n1)}`;
  legs.forEach((leg, i) => {
    path += `L${leg.to.map(n1)}`;
    const next = legs[i + 1];
    if (next) { const r = n1(Math.max(Math.abs(leg.off + next.off) / 2, distance(...leg.to, ...next.from) / 2)); path += `A${r} ${r} 0 0 ${marks[i].side === 'port' ? 0 : 1} ${next.from.map(n1)}`; }
  });
  const [x, y] = points[0];
  return { path, marks: buoys.map((b) => at(b).map(n1)), line: [n1(x - 9), n1(y), n1(x + 9), n1(y)] };
}

/** Sagoma di fianco, prua a destra, in metri: scafo, deriva, randa e fiocco con le misure del piano velico. */
export function boatGlyph(id) {
  const { spec, main, heads: { solent } } = LOOKS[id], half = spec.length / 2, { contour } = spec, y = (v) => n1(-v), poly = (points) => `M${points.map(([z, h]) => `${n1(z)} ${y(h)}`).join('L')}Z`;
  const rail = Array.from({ length: 9 }, (_, i) => { const z = -half + (i / 8) * spec.length; return [z, contour.sheer(z)]; });
  const [, tackY, tackZ] = main.tack, leech = main.chord.map(([t, w]) => [tackZ - w, tackY + t * main.luff]), top = tackY + main.luff;
  const [, ty, tz] = solent.tack, [, hy, hz] = solent.head, jib = solent.chord.map(([t, w]) => [tz + (hz - tz) * t - w, ty + (hy - ty) * t]);
  return {
    hull: poly([...rail, [half - 0.7, 0], [-half + 0.5, 0]]), keel: `M-0.4 0V${y(-spec.draft)}M-1.7 ${y(-spec.draft)}H1.1`,
    main: poly([[tackZ, tackY], ...leech, [tackZ, top]]), jib: poly([[tz, ty], ...jib, [hz, hy]]),
    box: [-half - 0.4, y(Math.max(hy, top) + 0.4), spec.length + 0.8, Math.max(hy, top) + spec.draft + 0.8].map(n1),
  };
}
