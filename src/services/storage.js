/** Preferenze e primati salvati nel browser. Se lo spazio locale è bloccato il gioco funziona lo stesso. */
const KEY = 'class40-ocean-master';
const DEFAULTS = { version: 1, courseId: 'bastone', wind: 14, swell: 0.6, swellFrom: 'traverso', current: 0.3, currentFrom: 'traverso', level: 'medio', rivals: 4, daytime: 'giorno', quality: null, sound: true, trim: true, crew: true, seenHelp: false, hud: 'auto', records: {} };

export function loadSettings(store = safeStore()) {
  try {
    const saved = JSON.parse(store?.getItem(KEY) ?? '{}');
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
export function recordTime(settings, courseId, tws, time) {
  const key = `${courseId}/${windBand(tws)}`, best = settings.records[key];
  if (best !== undefined && best <= time) return false;
  settings.records[key] = Math.round(time * 10) / 10;
  return true;
}
