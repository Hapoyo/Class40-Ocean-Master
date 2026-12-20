/** Percorsi di regata costruiti rispetto al vento della partenza. */
import { angleDiff, bearing, distance, headingVec } from '../core/math.js';

export const COURSES = {
  bastone: { name: 'Bastone', detail: 'Bolina e poppa, arrivo sulla linea', legs: [[0, 850, 'Bolina']] },
  doppio: { name: 'Doppio bastone', detail: 'Due giri, tre boe', legs: [[0, 1000, 'Bolina'], [180, 120, 'Poppa'], [0, 1000, 'Bolina']] },
  triangolo: { name: 'Triangolo', detail: 'Bolina, due laschi, bolina e poppa', legs: [[0, 1000, 'Bolina'], [-62, 560, 'Lasco'], [180, 120, 'Poppa'], [0, 1000, 'Bolina']] },
  altura: { name: 'Altura 12 miglia', detail: 'Quattro boe su tutte le andature', legs: [[14, 5200, 'Nord'], [72, 6900, 'Est'], [118, 4300, 'Sud'], [-100, 2600, 'Ovest']] },
  libera: { name: 'Uscita libera', detail: 'Nessuna regata: scegli tu dove andare', legs: [] },
};

/** Mezza linea in metri: con una flotta numerosa il comitato la allunga. */
const halfLine = (boats) => (boats > 6 ? 130 : 95);
export const MARK_RADIUS = 1.4;

const polarPoint = (angle, range) => { const [x, z] = headingVec(angle); return { x: x * range, z: z * range }; };

/** Genera linea, boe e arrivo. L'origine è il centro della linea di partenza. */
export function buildCourse(id, twd, boats = 5, scale = 1) {
  const def = COURSES[id];
  const [rx, rz] = headingVec(twd + 90);
  const half = halfLine(boats) * scale;
  const line = {
    committee: { x: rx * half, z: rz * half }, // dritta guardando il vento
    pin: { x: -rx * half, z: -rz * half },
    x: 0, z: 0, up: twd, half,
  };
  const marks = def.legs.map(([angle, range, name], i) => ({ ...polarPoint(twd + angle, range), name: `Boa ${i + 1}`, label: name, index: i }));
  const before = { x: 0, z: 0 };
  marks.forEach((m, i) => {
    const prev = i ? marks[i - 1] : before;
    const next = marks[i + 1] ?? { x: 0, z: 0 };
    const inX = (m.x - prev.x) / distance(prev.x, prev.z, m.x, m.z), inZ = (m.z - prev.z) / distance(prev.x, prev.z, m.x, m.z);
    const outD = distance(m.x, m.z, next.x, next.z);
    const outX = (next.x - m.x) / outD, outZ = (next.z - m.z) / outD;
    const turn = angleDiff(bearing(m.x, m.z, next.x, next.z), bearing(prev.x, prev.z, m.x, m.z));
    // Inversioni quasi complete si lasciano a sinistra, come d'uso sui bastoni.
    m.side = Math.abs(turn) > 165 || turn < 0 ? 'port' : 'starboard';
    let gx = inX - outX, gz = inZ - outZ; // esterno della curva
    const n = Math.hypot(gx, gz) || 1;
    m.gate = { x: gx / n, z: gz / n };
    m.prev = prev;
  });
  return { id, name: def.name, twd, line, marks, length: courseLength(marks) };
}

export function courseLength(marks) {
  let total = 0, px = 0, pz = 0;
  for (const m of marks) { total += distance(px, pz, m.x, m.z); px = m.x; pz = m.z; }
  return total + distance(px, pz, 0, 0);
}

/** Coordinata firmata rispetto alla linea: positiva sul lato del percorso (sopravento). */
export function lineSide(course, x, z) {
  const [ux, uz] = headingVec(course.line.up);
  return x * ux + z * uz;
}
/** Coordinata lungo la linea: positiva verso la barca comitato. */
export const alongLine = (course, x, z) => {
  const [rx, rz] = headingVec(course.line.up + 90);
  return x * rx + z * rz;
};

/** +1 se il segmento attraversa la linea verso sopravento, -1 verso sottovento, 0 altrimenti. */
export function crossesLine(course, a, b) {
  const sa = lineSide(course, a.x, a.z), sb = lineSide(course, b.x, b.z);
  if ((sa < 0) === (sb < 0)) return 0;
  const f = sa / (sa - sb);
  const pos = alongLine(course, a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f);
  if (Math.abs(pos) > course.line.half) return 0;
  return sb >= 0 ? 1 : -1;
}

/**
 * Una boa è girata quando la scia attraversa la semiretta che esce dalla boa verso
 * l'esterno della curva, nel senso previsto (lasciandola dal lato giusto).
 */
export function roundsMark(mark, a, b, reach = 900) {
  const g = mark.gate;
  const ax = a.x - mark.x, az = a.z - mark.z, bx = b.x - mark.x, bz = b.z - mark.z;
  const ca = g.x * az - g.z * ax, cb = g.x * bz - g.z * bx;
  if ((ca < 0) === (cb < 0)) return false;
  const f = ca / (ca - cb);
  const out = (ax + (bx - ax) * f) * g.x + (az + (bz - az) * f) * g.z;
  if (out <= 0 || out > reach) return false;
  const clockwise = cb > ca; // con x = est e z = sud, il segno positivo è la rotazione oraria
  return mark.side === 'starboard' ? clockwise : !clockwise;
}

/** Punto da puntare per girare una boa con acqua libera. `phase` 0 = ingresso, 1 = uscita. */
export function roundingPoint(mark, phase, clearance = 22) {
  const s = mark.side === 'port' ? 1 : -1;
  const g = mark.gate;
  // Lato di ingresso: a destra della rotta se la boa va lasciata a sinistra.
  const inBrg = bearing(mark.prev.x, mark.prev.z, mark.x, mark.z);
  const [ex, ez] = headingVec(inBrg + 90 * s);
  if (phase === 0) return { x: mark.x + ex * clearance, z: mark.z + ez * clearance };
  return { x: mark.x + g.x * clearance - ex * clearance * 0.9, z: mark.z + g.z * clearance - ez * clearance * 0.9 };
}

