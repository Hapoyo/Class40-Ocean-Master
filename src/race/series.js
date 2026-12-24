/**
 * Campionato: più prove con vento e percorsi diversi. Si vince con meno punti: uno al primo, due al secondo e così via.
 * Dalla quarta prova si scarta il risultato peggiore, dall'ottava due; gli spareggi seguono l'appendice A del regolamento.
 */
import { clamp, rng } from '../core/math.js';
import { COURSES, cleanPlan } from './course.js';

export const RACES = { 1: 'Una prova', 3: '3 prove', 5: '5 prove', 7: '7 prove' };
export const discards = (sailed) => (sailed >= 8 ? 2 : sailed >= 4 ? 1 : 0);
const SWING = [1.45, 0.65, 1.2, 0.8, 1.6, 0.55]; // quanto cambia il vento da una prova all'altra, rispetto a quello scelto
const WIND = [7, 30];                            // nodi: fuori da qui un comitato non dà la partenza

const text = (v, n) => String(v ?? '').replace(/[\p{C}<>]/gu, '').trim().slice(0, n);
const whole = (v, lo, hi, fallback) => (Number.isFinite(v) ? Math.round(clamp(v, lo, hi)) : fallback);

/**
 * `courses`: percorsi a turno, come [id, percorso disegnato oppure null]. Restano fissi barca, avversari e livello.
 * `fleet`: le barche come [id, nome]; ogni riga di `results` ha i loro posti nello stesso ordine, 0 per chi non è arrivato.
 */
export const newSeries = ({ of, seed, wind, boat, level, rivals, courses }) => ({ of: +of, seed, wind, boat, level, rivals, courses, fleet: [], results: [] });

/** Dati arrivati dalla memoria o dalla rete, ricondotti nei limiti; null se non sono un campionato. */
export function cleanSeries(s) {
  if (!s || typeof s !== 'object' || !(+s.of > 1) || !RACES[s.of] || !Array.isArray(s.results) || !Array.isArray(s.courses)) return null;
  const courses = s.courses.slice(0, 6).filter(Array.isArray).map(([id, plan]) => [id, id === 'mio' ? cleanPlan(plan) : null]).filter(([id, plan]) => COURSES[id] && id !== 'libera' && (id !== 'mio' || plan));
  if (!courses.length) return null;
  const fleet = (Array.isArray(s.fleet) ? s.fleet : []).slice(0, 30).filter(Array.isArray).map(([id, name]) => [text(id, 24), text(name, 24)]);
  const results = s.results.slice(0, +s.of).map((r) => (Array.isArray(r) ? r : []).slice(0, fleet.length).map((place) => whole(place, 0, 99, 0)));
  return { of: +s.of, seed: whole(s.seed, 1, 1e7, 1), wind: whole(s.wind, 4, 45, 14), boat: text(s.boat, 12), level: text(s.level, 12), rivals: whole(s.rivals, 0, 10, 0), courses, fleet, results };
}

export const sailed = (s) => s.results.length;
export const over = (s) => s.results.length >= s.of;
/** Prova da correre adesso: numero, percorso e vento. */
export function round(s, no = sailed(s)) {
  const random = rng(s.seed), order = [...SWING];
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const [courseId, plan] = s.courses[no % s.courses.length];
  return { no: no + 1, courseId, plan, wind: no ? Math.round(clamp(s.wind * order[(no - 1) % order.length], ...WIND)) : s.wind };
}

/** Aggiunge una prova. `order`: barche in classifica come { id, name, out }, dalla prima all'ultima; `out` = ritirata, prende i punti dell'ultima più uno. */
export function score(s, order) {
  for (const { id, name } of order) { const known = s.fleet.find(([who]) => who === id); if (known) known[1] = name; else s.fleet.push([id, name]); }
  s.results.push(s.fleet.map(([id]) => { const i = order.findIndex((e) => e.id === id); return i < 0 || order[i].out ? 0 : i + 1; }));
  return s;
}

/** Classifica: { id, name, points, dropped, total, place }. `points` ha un numero per prova, `dropped` le prove scartate. */
export function standings(s) {
  const worst = s.fleet.length + 1, drop = discards(s.results.length);
  const table = s.fleet.map(([id, name], k) => {
    const points = s.results.map((r) => r[k] || worst); // assente o ritirata
    const dropped = points.map((p, i) => [p, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, drop).map(([, i]) => i);
    return { id, name, points, dropped, total: points.reduce((sum, p, i) => sum + (dropped.includes(i) ? 0 : p), 0) };
  });
  const kept = (e) => e.points.filter((_, i) => !e.dropped.includes(i)).sort((a, b) => a - b);
  const differ = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
  // A parità: chi ha i piazzamenti migliori (A8.1), poi chi è andato meglio nell'ultima prova, nella penultima… (A8.2)
  table.sort((a, b) => a.total - b.total || differ(kept(a), kept(b)) || differ([...a.points].reverse(), [...b.points].reverse()));
  return table.map((e, i) => ({ ...e, place: i + 1 }));
}
