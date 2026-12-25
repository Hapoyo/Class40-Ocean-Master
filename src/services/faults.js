/**
 * Quando qualcosa si rompe. Qui gli errori si raccolgono, si scartano quelli che non dipendono dal gioco e si scrivono i dettagli.
 * Niente parte da solo: i dettagli li vede, e li manda se vuole, chi gioca.
 */
const NOISE = /ResizeObserver loop|Script error\.?$|^(AbortError|NotAllowedError)/;
const OUTSIDE = /\b(chrome|moz|safari|safari-web|ms-browser)-extension:|webkit-masked-url:/; // estensioni del browser
const GONE = /dynamically imported module|importing a module script|module script failed|unable to preload/i;
const DEEP = 8, STEPS = 14, KINDS = 12; // righe per errore, passi ricordati, errori diversi tenuti

/** Un testo senza indirizzi interi: da un file scaricato si leggerebbe il nome di chi usa il computer, da un invito il codice della sala. */
const short = (text) => String(text).replace(/\b(?:https?|file|blob):\S*\//g, '').replace(/[?#][^\s:)]*/g, '').replace(/(^|[\s(@]):(\d+:\d+)/g, '$1pagina:$2').slice(0, 400);

/** Un errore in una forma sola, da qualunque parte arrivi. Null se non dipende dal gioco. */
export function sift(raw) {
  const { tagName, rel, src, href } = raw?.target ?? {};
  // Un file che non arriva conta se è programma o stile: senza un'icona si gioca lo stesso.
  if (tagName) return tagName === 'SCRIPT' || (tagName === 'LINK' && rel === 'stylesheet') ? { text: `File non arrivato: ${short(src || href)}`, at: [], gone: true } : null;
  const e = typeof raw === 'object' && raw && 'reason' in raw ? raw.reason : raw?.error ?? raw, text = short((e?.message === undefined ? e : [e.name, e.message].filter(Boolean).join(': ')) ?? 'Errore senza descrizione');
  const stack = String(e?.stack ?? '').split('\n').filter((l) => /:\d+:\d+/.test(l)); if (!stack.length && raw?.filename) stack.push(`${raw.filename}:${raw.lineno}:${raw.colno}`);
  if (NOISE.test(text) || OUTSIDE.test(stack[0] ?? '')) return null;
  return { text, at: stack.slice(0, DEEP).map((l) => short(l.trim())), gone: GONE.test(text) };
}

export class Faults {
  constructor(clock = () => new Date()) { Object.assign(this, { clock, steps: [], seen: new Map() }); }
  /** Segna un passo: gli ultimi aiutano a capire come ci si è arrivati. */
  trace(text) { if (this.steps.at(-1)?.text === text) return; this.steps.push({ text, when: this.clock() }); if (this.steps.length > STEPS) this.steps.shift(); }
  /** Prende un errore. Null se non conta; `fresh` dice se è la prima volta. */
  take(raw) {
    const fault = sift(raw); if (!fault) return null;
    const key = `${fault.text}|${fault.at[0] ?? ''}`, known = this.seen.get(key);
    if (known) { known.times++; return { ...known, fresh: false }; }
    if (this.seen.size >= KINDS) return { ...fault, fresh: false };
    this.seen.set(key, { ...fault, times: 1, when: this.clock() });
    return { ...fault, fresh: true };
  }
  /** I dettagli da mandare. `about`: coppie che dicono com'è il gioco adesso. */
  report(about = []) {
    const at = (when) => when.toLocaleTimeString('it-IT');
    return [`Class40 Ocean Master, ${this.clock().toLocaleString('it-IT')}`, ...about.map(([what, how]) => `${what}: ${how}`),
      '', ...[...this.seen.values()].flatMap((f) => [`${at(f.when)} ${f.text}${f.times > 1 ? ` (${f.times} volte)` : ''}`, ...f.at.map((line) => `  ${line}`)]),
      '', 'Ultimi passi:', ...this.steps.map((s) => `  ${at(s.when)} ${s.text}`)].join('\n');
  }
}

/** Registro unico del gioco. */
export const faults = new Faults();
export const trace = (text) => faults.trace(text);
