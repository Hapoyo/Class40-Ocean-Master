/** Geografia di base: punti sulla sfera, coordinate scritte come sul GPS e nomi detti a parole. */
import { NM, clamp, deg, rad } from '../core/math.js';

export const R = 6371008; // m
/** Versore di un punto della Terra: x verso 0°E, y verso 90°E, z verso il polo nord. */
export const toVec = (lat, lon) => { const a = rad(lat), b = rad(lon), c = Math.cos(a); return [c * Math.cos(b), c * Math.sin(b), Math.sin(a)]; };
export const fromVec = ([x, y, z]) => ({ lat: deg(Math.asin(clamp(z, -1, 1))), lon: deg(Math.atan2(y, x)) });
export const wrapLon = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;
/** Metri fra due punti lungo la superficie. */
export function range(a, b) { const u = toVec(a.lat, a.lon), v = toVec(b.lat, b.lon); return 2 * R * Math.asin(clamp(chord(u, v) / 2, 0, 1)); }
export const chord = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]);
/** Punto a `d` metri da un altro lungo una rotta. */
export function offset({ lat, lon }, brg, d) {
  const a = rad(lat), t = rad(brg), s = d / R, la = Math.asin(Math.sin(a) * Math.cos(s) + Math.cos(a) * Math.sin(s) * Math.cos(t));
  return { lat: deg(la), lon: wrapLon(lon + deg(Math.atan2(Math.sin(t) * Math.sin(s) * Math.cos(a), Math.cos(s) - Math.sin(a) * Math.sin(la)))) };
}
/** Coordinate come si leggono sul GPS: gradi e primi con un decimale. */
export function coordinates({ lat, lon }) {
  const one = (v, plus, minus) => { let d = Math.floor(Math.abs(v)), m = Math.round((Math.abs(v) - d) * 600) / 10; if (m >= 60) { d++; m = 0; } return `${d}° ${m.toFixed(1).replace('.', ',')}' ${v < 0 ? minus : plus}`; };
  return `${one(lat, 'N', 'S')}, ${one(lon, 'E', 'O')}`;
}

/** A parole, dove si naviga: "al largo di Ventotene", "nel mar Tirreno". */
export function locative(name) {
  if (!name) return 'in mare aperto';
  const low = name[0].toLowerCase() + name.slice(1), first = low.split(' ')[0];
  if (first === 'lago') return `sul ${low}`;
  if (low === 'un lago') return 'su un lago';
  if (first === 'la') return `nella ${name.slice(3)}`;
  if (['mar', 'mare', 'golfo', 'canale', 'passaggio', 'bacino'].includes(first)) return `nel ${low}`;
  if (first === 'oceano') return `nell’${low}`;
  if (first === 'stretto') return `nello ${low}`;
  if (first === 'stretti') return `negli ${low}`;
  if (['baia', 'laguna'].includes(first)) return `nella ${low}`;
  if (/^Grande [bB]/.test(name)) return `nella ${name}`;
  if (first === 'punto') return `a ${name}`;
  return `al largo di ${name}`;
}
/** Distanza a parole, in miglia. */
export const miles = (m) => `${m < 10 * NM ? (m / NM).toFixed(1).replace('.', ',') : Math.round(m / NM)} miglia`;

/** Posto del mondo in cui si naviga, da memoria o dalla rete; null = mare aperto senza nome. */
export function cleanPlace(p) {
  if (!p || !Number.isFinite(p.lat) || !Number.isFinite(p.lon) || Math.abs(p.lat) > 80 || Math.abs(p.lon) > 180) return null;
  return { lat: Math.round(p.lat * 1e5) / 1e5, lon: Math.round(p.lon * 1e5) / 1e5, name: String(p.name ?? '').replace(/[\p{C}<>]/gu, '').trim().slice(0, 40) };
}
export const samePlace = (a, b) => (a && b ? a.lat === b.lat && a.lon === b.lon : !a && !b);
/** Coordinate scritte a mano: "40,8 13,43", "40.8, 13.43", "40°47' N 13°25' E". Null se non sono coordinate. */
export function parseCoordinates(text) {
  const t = text.trim().replace(/[′’']/g, "'").replace(/[″"]/g, '"'), num = (v) => Number(String(v).replace(',', '.'));
  const m = /^(\d{1,2})\s*°?\s*(?:(\d{1,2}(?:[.,]\d+)?)\s*'?)?\s*([NS])[\s,;]*(\d{1,3})\s*°?\s*(?:(\d{1,2}(?:[.,]\d+)?)\s*'?)?\s*([EOW])$/i.exec(t);
  const p = m ? { lat: (num(m[1]) + num(m[2] ?? 0) / 60) * (/s/i.test(m[3]) ? -1 : 1), lon: (num(m[4]) + num(m[5] ?? 0) / 60) * (/e/i.test(m[6]) ? 1 : -1) } : (() => {
    const q = /^(-?\d{1,2}(?:\.\d+)?)[\s,;]+(-?\d{1,3}(?:\.\d+)?)$/.exec(t) ?? /^(-?\d{1,2}(?:,\d+)?)[\s;]+(-?\d{1,3}(?:,\d+)?)$/.exec(t); return q && { lat: num(q[1]), lon: num(q[2]) };
  })();
  return p && Math.abs(p.lat) <= 85 && Math.abs(p.lon) <= 180 ? p : null;
}
