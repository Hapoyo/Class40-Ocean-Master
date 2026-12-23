/** Preferenze e primati salvati nel browser. Se lo spazio locale è bloccato il gioco funziona lo stesso. */
const KEY = 'class40-ocean-master';
const DEFAULTS = { version: 4, courseId: 'bastone', wind: 14, swell: 0.6, swellFrom: 'traverso', current: 0.3, currentFrom: 'traverso', level: 'esperto', rivals: 10, countdown: 300, penalties: 'secondi', boat: 'class40', daytime: 'giorno', quality: null, fps: null, sound: true, trim: true, crew: true, seenHelp: false, seenMenu: false, hud: 'auto', name: '', mode: 'solo', records: {} };

export function loadSettings(store = safeStore()) {
  try {
    const saved = JSON.parse(store?.getItem(KEY) ?? '{}');
    if (saved && saved.version !== DEFAULTS.version) {
      if (!(saved.version >= 2)) delete saved.rivals;            // dalla 6.0 la flotta è di 11 barche
      if (!(saved.version >= 3) && saved.level !== 'nessuno') delete saved.level; // dalla 6.5 gli avversari partono dal livello esperto
      if (saved.level === 'nessuno') { delete saved.level; saved.rivals = 0; }     // dalla 6.7 chi va da solo ha zero avversari
      saved.version = DEFAULTS.version;
    }
    return { ...DEFAULTS, ...(saved && typeof saved === 'object' ? saved : {}), records: { ...(saved?.records ?? {}) } };
  } catch { return { ...DEFAULTS, records: {} }; }
}
export function saveSettings(settings, store = safeStore()) {
  try { store?.setItem(KEY, JSON.stringify(settings)); return true; } catch { return false; }
}
function safeStore() { try { return globalThis.localStorage ?? null; } catch { return null; } }

/** Fascia di vento usata per confrontare i primati in condizioni simili. */
export const windBand = (tws) => (tws < 10 ? 'leggero' : tws < 18 ? 'medio' : tws < 26 ? 'forte' : 'burrasca');
/** Registra il tempo se migliora il primato; ritorna true in caso di nuovo record. */
/** I primati del Class40 tengono il nome di sempre, gli altri portano davanti la barca. */
export const recordKey = (courseId, tws, boat = 'class40') => `${boat === 'class40' ? '' : `${boat}:`}${courseId}/${windBand(tws)}`;
export function recordTime(settings, courseId, tws, time, boat) {
  const key = recordKey(courseId, tws, boat), best = settings.records[key];
  if (best !== undefined && best <= time) return false;
  settings.records[key] = Math.round(time * 10) / 10;
  return true;
}
