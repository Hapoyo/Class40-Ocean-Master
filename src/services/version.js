/** Versione del gioco: quale ho, quale hanno gli altri e se sul sito ce n'è una più nuova. */
export const VERSION = typeof __VERSION__ === 'string' ? __VERSION__ : '0.0.0';
/** Dove sta il gioco: qui c'è sempre l'ultima versione. */
export const SITE = 'https://hapoyo.github.io/Class40-Ocean-Master/';

/** Numero di versione arrivato da fuori, null se manca o non è un numero di versione. */
export const cleanVersion = (v) => (typeof v === 'string' && /^\d{1,3}(\.\d{1,3}){2}$/.test(v) ? v : null);
/** Vero se `a` è più nuova di `b`. Chi non dice la versione è più vecchio di tutti: lo si fa dalla 7.1. */
export function newer(a, b) {
  const [x, y] = [a, b].map((v) => (cleanVersion(v) ?? '0.0.0').split('.').map(Number)), at = x.findIndex((n, i) => n !== y[i]);
  return at >= 0 && x[at] > y[at];
}

/** Ultima versione uscita sul sito, null se non si può sapere. Dentro Claude la rete è chiusa e la pagina si aggiorna da sola. */
export async function published() {
  if (!import.meta.env?.PROD || window.claude) return null;
  try { const reply = await fetch(`${__WEB__ ? './' : SITE}versione.json`, { cache: 'no-store' }); return reply.ok ? cleanVersion((await reply.json()).version) : null; } catch { return null; }
}
