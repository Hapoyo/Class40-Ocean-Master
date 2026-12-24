/**
 * Porta i rilievi al pelo dell'acqua. Da soli non bastano: in certi posti il mare sta due metri più su del vero, perché lì la quota
 * viene dal laser, in altri i dati sono sbagliati, sotto lo zero ci sono anche pianure asciutte e un lago sta alla quota che vuole.
 * L'atlante dice dove c'è acqua di sicuro: lì si misura, e il resto si corregge di conseguenza.
 */
import { clamp, lerp, smoothstep } from '../core/math.js';
import { LAKE, LAND, SEA } from './atlas.js';
import { squared } from './distance.js';

const WET = 0.8, LOW = 5;     // m: fin dove è acqua, e fin dove può essere acqua misurata troppo in alto
const FLAT = 1.6;             // m: quanto può ondeggiare nei dati il pelo di un lago
const MARGIN = 20000;         // m di atlante guardati anche oltre il bordo della griglia
const CELLS = 192, BLOCKS = 16; // caselle per lato dell'atlante sotto la griglia, e riquadri per lato in cui si misura il livello
const AROUND = 2500;          // m: finestra in cui si decide se il mare è rialzato, e quanto lontano dal suo disegno può arrivare un lago
const INLAND = 1500, DEEP = 20000; // m dalla costa: oltre il primo si guarda se il paese sta sotto il mare, oltre il secondo è terra comunque

/** Coordinate di una griglia di `n` punti: latitudine di ogni riga o longitudine di ogni colonna, con `edge` metri in più attorno. */
const line = (n, of, size, edge = 0) => Float64Array.from({ length: n }, (_, k) => of((((k + 0.5) / n) * (size + 2 * edge) - edge) / size));
/**
 * L'atlante sotto una griglia quadrata: `size` è il lato in metri, `lat` e `lon` danno le coordinate di una frazione del lato, da nord e
 * da ovest. `kind` dice che cosa c'è in ogni casella, `off` quanti metri mancano alla costa del mare: positivi al largo, negativi a terra.
 */
export function under(atlas, { size, lat, lon }) {
  const cell = (size + 2 * MARGIN) / CELLS, edge = MARGIN / cell, kind = atlas.mask(line(CELLS, lat, size, MARGIN), line(CELLS, lon, size, MARGIN));
  const dry = squared((k) => kind[k] !== SEA, CELLS), wet = squared((k) => kind[k] === SEA, CELLS), inside = (k) => { const u = (k % CELLS) + 0.5, v = Math.floor(k / CELLS) + 0.5; return Math.min(u, v) > edge && Math.max(u, v) < CELLS - edge; };
  return { atlas, size, lat, lon, cell, kind, inside, off: dry.map((d, k) => (Math.sqrt(d) - Math.sqrt(wet[k])) * cell) };
}
/** Casella dell'atlante che sta sotto ogni colonna, o riga, di una griglia di `n` punti; con i decimali per leggerlo fra una casella e l'altra. */
const places = (n, { size, cell }) => Float32Array.from({ length: n }, (_, i) => (((i + 0.5) / n) * size + MARGIN) / cell), columns = (n, view) => Int32Array.from(places(n, view));

/** Quota di un'acqua piatta, null se le quote sono sparse. */
function flat(values, part = 0.4) {
  if (values.length < 12) return null;
  const bins = new Map(); for (const v of values) { const k = Math.round(v); bins.set(k, (bins.get(k) ?? 0) + 1); }
  let best = 0, at = 0;
  for (const k of bins.keys()) { const sum = (bins.get(k - 1) ?? 0) + bins.get(k) + (bins.get(k + 1) ?? 0); if (sum > best) { best = sum; at = k; } }
  if (best < values.length * part) return null;
  const near = values.filter((v) => Math.abs(v - at) <= 1.5).sort((a, b) => a - b); return near[near.length >> 1];
}

/**
 * Misura l'acqua di `n`×`n` quote. `unit`: quante unità fanno un metro. Ritorna `broken` se i dati non hanno il mare dove c'è e
 * `doubt` se potrebbe essere così, `shift` se tutta la griglia sta più in alto, `field` quanto il mare è rialzato in ogni riquadro,
 * `dry` se il paese sta sotto il livello del mare, `lakes` la quota di ogni lago.
 */
export function survey(h, n, view, unit = 1) {
  const { kind, off, cell, size } = view, col = columns(n, view), B = BLOCKS, side = n / B, sure = Math.max(300, 0.7 * cell);
  const sea = new Float64Array(B * B), up = new Float64Array(B * B), high = [], lakes = new Map(); let all = 0, low = 0, inland = 0, below = 0, wet = 0;
  const block = (i, j) => Math.floor(j / side) * B + Math.floor(i / side), each = (f) => { for (let j = 1; j < n; j += 2) for (let i = 1; i < n; i += 2) f(col[j] * CELLS + col[i], h[j * n + i] / unit, i, j); };
  each((c, v, i, j) => {
    const what = kind[c]; if (v <= WET) wet++;
    if (what >= LAKE) { if (!lakes.has(what)) lakes.set(what, []); lakes.get(what).push(v); } else if (what === LAND) { if (off[c] < -INLAND) { inland++; if (v < -0.3) below++; } } else if (off[c] > sure) {
      const b = block(i, j); all++; sea[b]++; if (v <= WET) low++; else if (v <= LOW) up[b]++; else high.push(v);
    }
  });
  const points = (n / 2) ** 2, found = { broken: false, doubt: all > points * 0.01 && wet < points * 0.005, shift: 0, field: null, dry: below > inland * 0.12, lakes: new Map() };
  for (const [what, list] of lakes) { const level = flat(list) ?? list.sort((a, b) => a - b)[Math.floor(list.length * 0.9)]; found.lakes.set(what, level); }
  // Quasi ovunque troppo alto: o tutta la griglia è spostata, e allora il mare è piatto, o i dati sono da buttare.
  if (high.length > all * 0.5 && all > points * 0.06) { const level = flat(high); if (level !== null) { found.shift = level; found.doubt = false; } else found.broken = low < all * 0.2 && all > points * 0.15; return found; }
  // Più alto di poco: succede a macchie, quindi si guarda riquadro per riquadro. Un'isola bassa che nell'atlante manca non riempie mai una finestra.
  const reach = Math.round(AROUND / (size / B) - 0.01), raised = new Set();
  for (let v = 0; v < B; v++) for (let u = 0; u < B; u++) {
    let s = 0, r = 0, m = 0;
    for (let b = Math.max(0, v - reach); b <= Math.min(B - 1, v + reach); b++) for (let a = Math.max(0, u - reach); a <= Math.min(B - 1, u + reach); a++) { s += sea[b * B + a]; r += up[b * B + a]; m++; }
    if (r > s * 0.5 && s > (m * points * 0.08) / (B * B) && up[v * B + u] > sea[v * B + u] * 0.05) raised.add(v * B + u);
  }
  if (!raised.size) return found;
  const tops = Array.from({ length: B * B }, () => []); each((c, v, i, j) => { if (kind[c] === SEA && off[c] > sure && v > WET && v <= LOW) tops[block(i, j)].push(v); });
  let field = Float32Array.from(tops, (list, b) => (raised.has(b) ? list.sort((x, y) => x - y)[Math.floor(list.length * 0.92)] : 0));
  // Il livello vale anche verso riva, dove l'atlante non è più sicuro.
  for (let pass = 0; pass < 2; pass++) field = field.map((_, k) => { const u = k % B, v = (k - u) / B; let top = 0; for (let b = Math.max(0, v - 1); b <= Math.min(B - 1, v + 1); b++) for (let a = Math.max(0, u - 1); a <= Math.min(B - 1, u + 1); a++) top = Math.max(top, field[b * B + a]); return top; });
  found.field = field; found.doubt = false;
  return found;
}

/**
 * Corregge le quote con ciò che ha trovato `survey`: il mare va a zero, i laghi diventano acqua, le pianure sotto lo zero restano asciutte.
 * `part`: quale pezzo della griglia misurata è questa, come angolo e lato in frazioni.
 */
export function level(h, n, view, found, unit = 1, [left, top, side] = [0, 0, 1]) {
  const { kind, off } = view, col = columns(n, view), { shift, field, dry, lakes } = found, B = BLOCKS;
  for (const [what, quota] of lakes) shores(h, n, view, what, quota, unit, (k) => { h[k] = 0; });
  if (shift) for (let k = 0; k < h.length; k++) { const v = h[k] / unit - shift; h[k] = Math.abs(v) < FLAT ? 0 : v * unit; }
  if (field) {
    const at = (from) => Float32Array.from({ length: n }, (_, i) => clamp((from + ((i + 0.5) / n) * side) * B - 0.5, 0, B - 1.001)), us = at(left), vs = at(top);
    for (let j = 0, k = 0; j < n; j++) { const v = Math.floor(vs[j]), fv = vs[j] - v; for (let i = 0; i < n; i++, k++) { const u = Math.floor(us[i]), fu = us[i] - u, b = v * B + u; h[k] -= lerp(lerp(field[b], field[b + 1], fu), lerp(field[b + B], field[b + B + 1], fu), fv) * unit; } }
  }
  const spot = places(n, view), dune = -Math.max(500, view.cell);
  for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) {
    if (h[k] >= -0.3 * unit || kind[col[j] * CELLS + col[i]] !== LAND) continue;
    const x = spot[i] - 0.5, y = spot[j] - 0.5, u = Math.floor(x), v = Math.floor(y), c = v * CELLS + u, room = lerp(lerp(off[c], off[c + 1], x - u), lerp(off[c + CELLS], off[c + CELLS + 1], x - u), y - v);
    if (room < -DEEP || (dry && room < dune && h[k] > -8 * unit)) h[k] = 1.5 * unit;
  }
  return h;
}

/** Chiama `wet` per i punti di un lago, e `rest` per gli altri. Il disegno dell'atlante è approssimato: la riva vera è dove finisce il piatto. */
function shores(h, n, view, what, quota, unit, wet, rest = () => {}) {
  const col = columns(n, view), near = squared((k) => view.kind[k] === what, CELLS), reach = (AROUND / view.cell) ** 2;
  for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) {
    const c = col[j] * CELLS + col[i], v = h[k] / unit - quota;
    if (near[c] === 0 ? v < FLAT : near[c] < reach && Math.abs(v) < FLAT) wet(k); else rest(k);
  }
}
/** Quote rispetto al pelo di un lago dell'atlante. Tutto il resto è terra, anche le pianure più basse del lago. */
export function onLake(h, n, view, what, quota) {
  const out = new Float32Array(h.length); shores(h, n, view, what, quota, 1, () => {}, (k) => { out[k] = Math.max(1.5, h[k] - quota); }); return out;
}
/** Come `onLake` per un lago che nell'atlante non c'è: è l'acqua piatta attorno al centro della griglia. Null se ha meno di `least` punti o se è solo un prato in piano. */
export function onPond(h, n, quota, least = 0) {
  const out = Float32Array.from(h, (v) => Math.max(1.5, v - quota)), start = (n / 2) * n + n / 2, queue = [start], seen = new Uint8Array(h.length); seen[start] = 1;
  for (let q = 0; q < queue.length; q++) { const k = queue[q], x = k % n; out[k] = 0; for (const [e, inside] of [[k - 1, x > 0], [k + 1, x < n - 1], [k - n, k >= n], [k + n, k < h.length - n]]) if (inside && !seen[e] && Math.abs(h[e] - quota) < FLAT) { seen[e] = 1; queue.push(e); } }
  return queue.length < least || (least && queue.filter((k) => Math.abs(h[k] - quota) < 0.5).length < queue.length * 0.6) ? null : out;
}

/** Dove i rilievi vicini non hanno il mare, anche in quelli larghi la terra che per l'atlante è mare si toglie. */
export function trim(h, n, view) { const col = columns(n, view); for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) if (h[k] > WET && view.kind[col[j] * CELLS + col[i]] === SEA) h[k] = -10; return h; }
/**
 * Costa presa dall'atlante, per quando i rilievi non ne sanno niente. Dei dati si tiene solo quanto il terreno sale, e i lati dritti
 * del disegno si increspano di un centinaio di metri perché somiglino a una riva.
 */
export function sketch(h, n, { atlas, size, lat, lon }) {
  const kind = atlas.mask(line(n, lat, size), line(n, lon, size)), wet = squared((k) => kind[k] !== LAND, n), dry = squared((k) => kind[k] === LAND, n), step = size / n, floor = h.reduce((a, v) => Math.min(a, v), 1e9);
  const sway = (a, b) => 85 * Math.sin(a / 310 + 1.7 * Math.sin(b / 540)) + 40 * Math.sin(a / 97 + b / 130), cell = (v) => clamp(Math.round(v / step), 0, n - 1);
  return h.map((v, k) => {
    const x = (k % n) * step, z = Math.floor(k / n) * step, at = cell(z + sway(x, z)) * n + cell(x + sway(z, x)), off = (Math.sqrt(dry[at]) - Math.sqrt(wet[at])) * step;
    return off < 0 ? 1.5 + (3 + v - floor) * smoothstep(0, 400, -off) : -Math.min(40, 1 + off * 0.03);
  });
}
