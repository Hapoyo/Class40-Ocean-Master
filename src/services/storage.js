/** Preferenze e primati salvati nel browser. Se lo spazio locale è bloccato il gioco funziona lo stesso. */
import { cleanPlace } from '../geo/geo.js';
import { COURSES, cleanPlan } from '../race/course.js';
import { cleanSeries } from '../race/series.js';

const KEY = 'class40-ocean-master';
export const PLANS = 12; // percorsi disegnati che si possono tenere
const DEFAULTS = {
  version: 5, courseId: 'bastone', planId: null, wind: 14, windFrom: null, swell: 0.6, swellFrom: 'traverso', current: 0.3, currentFrom: 'traverso', place: null,
  level: 'esperto', rivals: 10, countdown: 300, penalties: 'secondi', boat: 'class40', daytime: 'giorno', races: 1, mix: true, series: null,
  quality: null, fps: null, sound: true, trim: true, crew: true, seenHelp: false, seenMenu: false, hud: 'auto', name: '', mode: 'solo',
};
const object = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

export function loadSettings(store = safeStore()) {
  let saved = {};
  try { saved = object(JSON.parse(store?.getItem(KEY) ?? '{}')); } catch { /* dati rovinati: si riparte da capo */ }
  const { version = DEFAULTS.version } = saved;
  if (!(version >= 2)) delete saved.rivals;                                    // dalla 6.0 la flotta è di 11 barche
  if (!(version >= 3) && saved.level !== 'nessuno') delete saved.level;        // dalla 6.5 gli avversari partono dal livello esperto
  if (saved.level === 'nessuno') { delete saved.level; saved.rivals = 0; }     // dalla 6.7 chi va da solo ha zero avversari
  const out = { ...DEFAULTS, ...saved, version: DEFAULTS.version };
  // Dalla 7.0 i percorsi pronti sono due, più quelli disegnati: i tempi di quelli tolti non servono più.
  out.records = Object.fromEntries(Object.entries(object(saved.records)).filter(([key]) => !/(^|:)(triangolo|altura)\//.test(key)));
  out.plans = (Array.isArray(saved.plans) ? saved.plans : []).slice(0, PLANS).map((p) => { const plan = cleanPlan(p); return plan && { ...plan, id: plan.id ?? newId() }; }).filter(Boolean);
  if (!out.plans.some((p) => p.id === out.planId)) out.planId = out.plans[0]?.id ?? null;
  if (!COURSES[out.courseId] || (out.courseId === 'mio' && !out.plans.length)) out.courseId = 'bastone';
  out.place = cleanPlace(out.place); out.series = cleanSeries(out.series);
  return out;
}
export function saveSettings(settings, store = safeStore()) {
  try { store?.setItem(KEY, JSON.stringify(settings)); return true; } catch { return false; }
}
function safeStore() { try { return globalThis.localStorage ?? null; } catch { return null; } }

export const newId = () => Math.random().toString(36).slice(2, 8);
/** Percorso disegnato scelto in questo momento. */
export const chosenPlan = (settings) => (settings.courseId === 'mio' ? settings.plans.find((p) => p.id === settings.planId) ?? null : null);

/** Fascia di vento usata per confrontare i primati in condizioni simili. */
export const windBand = (tws) => (tws < 10 ? 'leggero' : tws < 18 ? 'medio' : tws < 26 ? 'forte' : 'burrasca');
/** I primati del Class40 tengono il nome di sempre, gli altri portano davanti la barca. Ogni percorso disegnato ha i suoi. */
export const recordKey = (courseId, tws, boat = 'class40', plan = null) => `${boat === 'class40' ? '' : `${boat}:`}${plan ? `mio-${plan.id}` : courseId}/${windBand(tws)}`;
/** Registra il tempo se migliora il primato; ritorna true in caso di nuovo record. */
export function recordTime(settings, courseId, tws, time, boat, plan) {
  const key = recordKey(courseId, tws, boat, plan), best = settings.records[key];
  if (best !== undefined && best <= time) return false;
  settings.records[key] = Math.round(time * 10) / 10;
  return true;
}
/** Cambiato o buttato un percorso disegnato, i suoi tempi non valgono più. */
export function forgetRecords(settings, planId) {
  for (const key of Object.keys(settings.records)) if (key.includes(`mio-${planId}/`)) delete settings.records[key];
}
