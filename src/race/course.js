/**
 * Percorsi di regata. Due bastoni pronti, quelli disegnati da chi gioca e l'uscita libera.
 * La linea di partenza è sempre perpendicolare al vento e il suo centro è l'origine del campo di regata.
 */
import { angleDiff, bearing, clamp, distance, headingVec } from '../core/math.js';

/** Boe come [di lato, sopravento] in metri dal centro della linea, guardando il vento. */
export const COURSES = {
  bastone: { name: 'Bastone a un giro', short: 'Un giro', detail: 'Bolina e poppa, arrivo sulla linea', marks: [[0, 850]] },
  doppio: { name: 'Bastone a due giri', short: 'Due giri', detail: 'Bolina e poppa due volte, arrivo sulla linea', marks: [[0, 1000], [0, -120], [0, 1000]] },
  mio: { name: 'Il tuo percorso', short: 'Il tuo', marks: [] },
  libera: { name: 'Uscita libera', short: 'Libera', detail: 'Nessuna regata: scegli tu dove andare', marks: [] },
};
export const MARK_RADIUS = 1.4;
export const PLAN = { marks: 10, laps: 5, reach: 30000, name: 22, apart: 60 }; // limiti di un percorso disegnato: boe, giri, metri dalla linea, lettere del nome, metri fra due boe

/** Mezza linea in metri: con una flotta numerosa il comitato la allunga. */
const halfLine = (boats) => (boats > 6 ? 130 : 95);
const FINISH = 55;   // m, mezza linea d'arrivo quando sta per conto suo
const LOOP = 120;    // gradi: accostate più strette di così si fanno girando attorno alla boa, le altre si passano di lato
const unit = (x, z) => { const n = Math.hypot(x, z); return n > 1e-6 ? [x / n, z / n] : [0, 0]; };
const right = ([x, z]) => [-z, x];

/**
 * Percorso disegnato, da memoria o dalla rete, ricondotto nei limiti; null se non si può correre.
 * `marks`: [x, y, lato] in metri dalla linea. Con `at` (lat, lon) x è verso est e y verso nord, e il percorso vale solo lì;
 * senza, y è verso il vento e il percorso si corre ovunque.
 */
export function cleanPlan(plan) {
  if (!plan || !Array.isArray(plan.marks)) return null;
  const point = (p) => (Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]) ? [Math.round(clamp(p[0], -PLAN.reach, PLAN.reach)), Math.round(clamp(p[1], -PLAN.reach, PLAN.reach))] : null);
  const marks = plan.marks.slice(0, PLAN.marks).map((m) => { const p = point(m); return p && (m[2] === 'port' || m[2] === 'starboard' ? [...p, m[2]] : p); });
  if (!marks.length || marks.includes(null)) return null;
  const { at } = plan, place = at && Number.isFinite(at.lat) && Number.isFinite(at.lon) && Math.abs(at.lat) <= 85 && Math.abs(at.lon) <= 180;
  const name = String(plan.name ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, PLAN.name) || COURSES.mio.name;
  const out = { name, laps: Math.round(clamp(Number(plan.laps) || 1, 1, PLAN.laps)), marks, finish: point(plan.finish) }, id = String(plan.id ?? '').replace(/[^a-z0-9]/gi, '').slice(0, 12);
  if (id) out.id = id; // lo stesso percorso ha lo stesso numero anche sul dispositivo degli amici
  if (place) out.at = { lat: at.lat, lon: at.lon, ...(at.name && { name: String(at.name).replace(/[\p{C}<>]/gu, '').slice(0, 40) }) };
  return out;
}

/** Genera linea, boe e arrivo. L'origine è il centro della linea di partenza. `plan` serve al percorso disegnato. */
export function buildCourse(id, twd, boats = 5, scale = 1, plan = null) {
  const def = COURSES[id], own = id === 'mio' ? plan : null;
  const [rx, rz] = headingVec(twd + 90), half = halfLine(boats) * scale;
  const line = {
    committee: { x: rx * half, z: rz * half }, // dritta guardando il vento
    pin: { x: -rx * half, z: -rz * half },
    x: 0, z: 0, up: twd, half,
  };
  // Un percorso legato a un posto guarda il nord, gli altri il vento.
  const [ex, ez] = headingVec((own?.at ? 0 : twd) + 90), [ux, uz] = headingVec(own?.at ? 0 : twd);
  const place = ([a, b]) => ({ x: ex * a + ux * b, z: ez * a + uz * b });
  const list = own ? Array.from({ length: own.laps }, () => own.marks).flat() : def.marks;
  // La stessa boa girata due volte resta una boa sola.
  const buoys = [];
  const marks = list.map((m, index) => {
    const p = place(m), known = buoys.findIndex((b) => distance(b.x, b.z, p.x, p.z) < 1), buoy = known < 0 ? buoys.push({ ...p, name: `Boa ${buoys.length + 1}` }) - 1 : known;
    return { ...p, name: buoys[buoy].name, buoy, index, want: m[2] };
  });
  const finish = finishLine(line, marks, own?.finish ? place(own.finish) : null, scale);
  marks.forEach((m, i) => rounding(m, i ? marks[i - 1] : { x: 0, z: 0 }, marks[i + 1] ?? finish));
  const laps = marks.filter((m) => !m.buoy).length; // quante volte si gira la prima boa
  return { id, name: own?.name ?? def.name, twd, line, marks, buoys, finish, laps, length: courseLength(marks, finish) };
}

/**
 * Arrivo. Di norma è la linea di partenza, tagliata venendo dall'ultima boa. Se l'arrivo sta altrove, o se dall'ultima boa si
 * arriverebbe di taglio, è una linea sua perpendicolare all'ultimo lato, fra due boe.
 */
function finishLine(line, marks, at, scale) {
  const last = marks.at(-1);
  if (!last) return { ...line, dir: -1 };
  const { x, z } = at ?? line, up = bearing(last.x, last.z, x, z), slant = Math.abs(angleDiff(up, line.up));
  if (!at && (slant < 50 || slant > 130)) return { ...line, dir: slant < 90 ? 1 : -1 };
  const half = FINISH * scale, [rx, rz] = headingVec(up + 90);
  return { x, z, up, half, dir: 1, own: true, buoys: [{ x: x + rx * half, z: z + rz * half, name: 'Boa d’arrivo' }, { x: x - rx * half, z: z - rz * half, name: 'Boa d’arrivo' }] };
}

/** Lato da cui lasciare la boa e semiretta che si deve attraversare per averla girata. */
function rounding(m, prev, next) {
  const into = unit(m.x - prev.x, m.z - prev.z), out = unit(next.x - m.x, next.z - m.z);
  const turn = angleDiff(bearing(m.x, m.z, next.x, next.z), bearing(prev.x, prev.z, m.x, m.z));
  // Inversioni quasi complete si lasciano a sinistra, come d'uso sui bastoni.
  const usual = Math.abs(turn) > 165 || turn < 0 ? 'port' : 'starboard';
  m.side = m.want ?? usual; m.turn = turn; m.prev = prev; m.out = out;
  const outer = unit(into[0] - out[0], into[1] - out[1]); // esterno della curva
  if (m.side === usual || Math.abs(turn) > LOOP) m.gate = { x: outer[0], z: outer[1] };
  if (!m.gate || (!m.gate.x && !m.gate.z)) {
    // Boa solo da lasciare di lato: si passa a destra se resta a sinistra, e viceversa.
    const [x, z] = right(unit(into[0] + out[0], into[1] + out[1])), s = m.side === 'port' ? 1 : -1;
    m.gate = { x: x * s, z: z * s };
  }
}

function courseLength(marks, finish) {
  let total = 0, px = 0, pz = 0;
  for (const m of marks) { total += distance(px, pz, m.x, m.z); px = m.x; pz = m.z; }
  return total + distance(px, pz, finish.x, finish.z);
}

/** Coordinata firmata rispetto alla linea di partenza: positiva sul lato del percorso (sopravento). */
export const lineSide = (course, x, z) => sideOf(course.line, x, z);
const sideOf = (line, x, z) => { const [ux, uz] = headingVec(line.up); return (x - line.x) * ux + (z - line.z) * uz; };
const along = (line, x, z) => { const [rx, rz] = headingVec(line.up + 90); return (x - line.x) * rx + (z - line.z) * rz; };
/** Coordinata lungo la linea di partenza: positiva verso la barca comitato. */
export const alongLine = (course, x, z) => along(course.line, x, z);

/** +1 se il segmento attraversa la linea nel suo verso (`up`), -1 nel verso opposto, 0 altrimenti. */
export function crosses(line, a, b) {
  const sa = sideOf(line, a.x, a.z), sb = sideOf(line, b.x, b.z);
  if ((sa < 0) === (sb < 0)) return 0;
  const f = sa / (sa - sb);
  if (Math.abs(along(line, a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f)) > line.half) return 0;
  return sb >= 0 ? 1 : -1;
}
export const crossesLine = (course, a, b) => crosses(course.line, a, b);
/** Vero se il segmento taglia l'arrivo venendo dall'ultima boa. */
export const finishes = ({ finish }, a, b) => crosses(finish, a, b) === finish.dir;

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
  // Curva larga: si prosegue lungo il lato nuovo, senza stringere sulla boa.
  if (mark.out && Math.abs(mark.turn) < 80) return { x: mark.x + (g.x + mark.out[0]) * clearance, z: mark.z + (g.z + mark.out[1]) * clearance };
  return { x: mark.x + g.x * clearance - ex * clearance * 0.9, z: mark.z + g.z * clearance - ez * clearance * 0.9 };
}

/**
 * Punti [x, z, metri liberi] che devono stare in acqua perché il percorso si possa correre: la zona di partenza, i lati
 * e, dove si bordeggia, lo spazio per farlo.
 */
export function field(course) {
  const out = [], { line, marks, finish } = course, [ux, uz] = headingVec(line.up), [rx, rz] = headingVec(line.up + 90);
  for (const a of [-1.6, -0.8, 0, 0.8, 1.6]) for (const b of [0, 140, 280, 420]) out.push([rx * a * line.half - ux * b, rz * a * line.half - uz * b, 45]);
  let from = line;
  for (const to of [...marks, finish]) {
    const d = distance(from.x, from.z, to.x, to.z), brg = bearing(from.x, from.z, to.x, to.z), off = Math.abs(angleDiff(line.up, brg));
    const [fx, fz] = headingVec(brg), n = Math.max(2, Math.ceil(d / 150)), sides = off < 50 || off > 140 ? [-1, -0.5, 0, 0.5, 1] : [0];
    for (let i = 0; i <= n; i++) for (const s of sides) { const f = i / n, w = Math.min(f, 1 - f) * d * 0.75 * s; out.push([from.x + fx * d * f - fz * w, from.z + fz * d * f + fx * w, 70]); }
    from = to;
  }
  return out;
}
/** Lati del percorso che passano sulla terra, contati dalla partenza. */
export function blocked(course, land, margin = 45) {
  if (!land) return [];
  const stops = [course.line, ...course.marks, course.finish];
  return stops.slice(1).map((to, i) => (land.crosses(stops[i], to, margin) ? i : -1)).filter((i) => i >= 0);
}
