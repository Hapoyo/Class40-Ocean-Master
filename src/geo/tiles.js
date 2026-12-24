/**
 * Quote vere della Terra, a tasselli: PNG "Terrarium" di Mapzen ospitati nei dati aperti di Amazon (Terrain Tiles).
 * I colori si leggono a mano dal PNG, senza passare da un'immagine: un browser che corregge i colori cambierebbe le quote.
 */
import { unzlibSync } from 'three/addons/libs/fflate.module.js';
import { rad, deg } from '../core/math.js';

const SOURCE = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';
export const SIZE = 256, DEEPEST = 14;
const KEEP = 90;          // tasselli tenuti in memoria
const PARALLEL = 6;       // scaricati insieme
export const FINER = 4;   // le quote si tengono in quarti di metro

/** Posizione in tasselli (con decimali) allo zoom `z`, proiezione di Mercatore del web. */
export const toTile = (lat, lon, z) => { const n = 2 ** z, s = Math.sin(rad(lat)); return [((lon + 180) / 360) * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n]; };
export const fromTile = (x, y, z) => { const n = 2 ** z; return { lat: deg(Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n)))), lon: (x / n) * 360 - 180 }; };
/** Metri per punto a una certa latitudine. */
export const metresPerPixel = (lat, z) => (156543.034 * Math.cos(rad(lat))) / 2 ** z;

/** Punti RGB di un PNG a 8 bit senza interlacciamento. */
export function readPng(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), u32 = (p) => view.getUint32(p);
  if (u32(0) !== 0x89504e47) throw new Error('Non è un PNG.');
  let w = 0, h = 0, bits = 0, type = 0, palette = null;
  const parts = [];
  for (let p = 8; p + 8 <= bytes.length;) {
    const n = u32(p), name = String.fromCharCode(...bytes.subarray(p + 4, p + 8)), body = bytes.subarray(p + 8, p + 8 + n);
    if (name === 'IHDR') { w = u32(p + 8); h = u32(p + 12); bits = body[8]; type = body[9]; if (body[12]) throw new Error('PNG interlacciato.'); } else if (name === 'PLTE') palette = body; else if (name === 'IDAT') parts.push(body); else if (name === 'IEND') break;
    p += 12 + n;
  }
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type];
  if (!channels || (bits !== 8 && type !== 3)) throw new Error('PNG di un tipo non previsto.');
  const joined = parts.length === 1 ? parts[0] : parts.reduce((all, b) => { all.set(b, all.at); all.at += b.length; return all; }, Object.assign(new Uint8Array(parts.reduce((n, b) => n + b.length, 0)), { at: 0 }));
  const raw = unzlibSync(joined), row = Math.ceil((w * channels * bits) / 8), bpp = Math.max(1, (channels * bits) >> 3), rgb = new Uint8Array(w * h * 3);
  let last = new Uint8Array(row);
  for (let y = 0, p = 0; y < h; y++) {
    const filter = raw[p++], line = raw.subarray(p, p + row); p += row;
    for (let i = 0; i < row; i++) {
      const a = i >= bpp ? line[i - bpp] : 0, b = last[i], c = i >= bpp ? last[i - bpp] : 0;
      if (filter === 1) line[i] += a; else if (filter === 2) line[i] += b; else if (filter === 3) line[i] += (a + b) >> 1;
      else if (filter === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); line[i] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
    }
    for (let x = 0, o = y * w * 3; x < w; x++, o += 3) {
      if (type === 3) { const k = (line[(x * bits) >> 3] >> (8 - bits - ((x * bits) & 7))) & ((1 << bits) - 1); for (let j = 0; j < 3; j++) rgb[o + j] = palette[k * 3 + j]; } else for (let j = 0; j < 3; j++) rgb[o + j] = line[x * channels + (channels > 2 ? j : 0)];
    }
    last = line;
  }
  return { w, h, rgb };
}
/** Quote in quarti di metro da un tassello Terrarium. */
export function heights(png) {
  const { rgb } = png, out = new Int16Array(rgb.length / 3);
  for (let i = 0, p = 0; i < out.length; i++, p += 3) out[i] = Math.max(-32768, Math.min(32767, Math.round((rgb[p] * 256 + rgb[p + 1] + rgb[p + 2] / 256 - 32768) * FINER)));
  return out;
}

/** Magazzino dei tasselli: ognuno si scarica una volta sola e i meno usati si buttano. */
export class Tiles {
  constructor({ fetchImpl = (...a) => globalThis.fetch(...a), source = SOURCE } = {}) { this.fetch = fetchImpl; this.source = source; this.known = new Map(); this.queue = []; this.busy = 0; this.onLoad = () => {}; }
  /** Il tassello se è già arrivato, con le quote in `data`; null se manca o sta arrivando. */
  ready(z, x, y) { const t = this.known.get(`${z}/${x}/${y}`); if (t?.data) this.#touch(t); return t?.data ? t : null; }
  /** I tasselli attorno a uno, fra quelli già arrivati. */
  around({ z, x, y }) { const n = 2 ** z, out = []; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const t = (a || b) && this.known.get(`${z}/${(x + a + n) % n}/${y + b}`); if (t?.data) out.push(t); } return out; }
  /** Promessa delle quote; rifiuta se la rete non risponde. `hold`: servono comunque, anche se intanto il globo guarda altrove. */
  get(z, x, y, hold = false) {
    const key = `${z}/${x}/${y}`, known = this.known.get(key);
    if (known && !known.failed) { known.hold ||= hold; this.#touch(known); return known.promise; }
    const tile = { key, z, x, y, data: null, hold };
    tile.promise = new Promise((resolve, reject) => { this.queue.push({ tile, resolve, reject }); });
    tile.promise.catch(() => {});
    this.known.set(key, tile); this.#next();
    return tile.promise;
  }
  /** Tasselli chiesti per una vista che non c'è più: quelli non ancora partiti si lasciano stare. */
  forget(keep) { this.queue = this.queue.filter((q) => { if (q.tile.hold || keep(q.tile)) return true; this.known.delete(q.tile.key); q.reject(Object.assign(new Error('Non serve più.'), { dropped: true })); return false; }); }
  #touch(t) { this.known.delete(t.key); this.known.set(t.key, t); }
  #next() {
    while (this.busy < PARALLEL && this.queue.length) {
      const { tile, resolve, reject } = this.queue.pop(); // prima gli ultimi chiesti: sono quelli che si stanno guardando
      this.busy++;
      this.#load(tile).then(resolve, (e) => { tile.failed = true; this.known.delete(tile.key); reject(e); }).finally(() => { this.busy--; this.#next(); });
    }
  }
  async #load(tile) {
    const reply = await this.fetch(`${this.source}/${tile.z}/${tile.x}/${tile.y}.png`);
    if (!reply.ok) throw new Error(`Rilievi non disponibili (HTTP ${reply.status}).`);
    tile.data = heights(readPng(new Uint8Array(await reply.arrayBuffer())));
    while (this.known.size > KEEP) { const [key, old] = this.known.entries().next().value; if (!old.data) break; this.known.delete(key); }
    this.onLoad(tile);
    return tile.data;
  }
}
