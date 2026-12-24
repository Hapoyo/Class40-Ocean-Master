/** Il mondo in un file: coste, laghi, nomi dei mari e porti (Natural Earth, pubblico dominio). Lo prepara tools/build_mondo.py. */
import { clamp, deg } from '../core/math.js';
import { R, chord, offset, toVec, wrapLon } from './geo.js';

const NEAR = 22000; // m: entro questa distanza un punto prende il nome del porto o dell'isola
const SEARCH = 9e5; // m: fin dove si cerca il mare partendo da terra
export const SEA = 0, LAND = 1, LAKE = 2; // che cosa c'è in una casella di `mask`: da LAKE in su è il lago numero n - LAKE

/** Numeri a lunghezza variabile, uno dopo l'altro a partire da `at`. */
const numbers = (bytes, at) => () => { let v = 0, k = 1, b; do { b = bytes[at++]; v += (b & 127) * k; k *= 128; } while (b > 127); return v % 2 ? -(v + 1) / 2 : v / 2; };

export class Atlas {
  #bytes; #groups; #ready = [];
  constructor(bytes) {
    const text = new TextDecoder(), size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(4, true);
    if (text.decode(bytes.subarray(0, 4)) !== 'MND2') throw new Error('File del mondo non riconosciuto.');
    const head = JSON.parse(text.decode(bytes.subarray(8, 8 + size)));
    let at = 8 + size; this.#bytes = bytes;
    this.#groups = head.groups.map(([count, unit, cell, length]) => { const from = at; at += length; return { count, unit, cell, from }; });
    Object.assign(this, { seas: head.seas, lakeNames: head.lakes, places: head.places.map(([name, lat, lon, rank]) => ({ name, lat, lon, rank, vec: toVec(lat, lon) })) });
    const next = numbers(bytes, at);
    // Griglia dei nomi: una riga ogni mezzo grado, dal polo nord in giù.
    this.step = head.sea; this.wide = 360 / head.sea; this.grid = new Uint16Array(this.wide * (180 / head.sea));
    for (let i = 0; i < this.grid.length;) { const v = next(), run = next(); this.grid.fill(v, i, i + run); i += run; }
  }

  /** Le terre viste da lontano, da mezza distanza e da vicino, e i laghi. Ogni gruppo si legge la prima volta che serve. */
  get far() { return this.#group(0); }
  get middle() { return this.#group(1); }
  get near() { return this.#group(2); }
  get lakes() { return this.#group(3); }
  #group(k) {
    if (this.#ready[k]) return this.#ready[k];
    const { count, unit, cell, from } = this.#groups[k], next = numbers(this.#bytes, from); let x = 0, y = 0;
    return (this.#ready[k] = Array.from({ length: count }, () => {
      const n = next(), ring = new Float32Array(n * 2), box = [1e9, 1e9, -1e9, -1e9];
      for (let i = 0; i < n; i++) { const lon = (x += next()) / unit, lat = (y += next()) / unit; ring[i * 2] = lon; ring[i * 2 + 1] = lat; box[0] = Math.min(box[0], lon); box[1] = Math.min(box[1], lat); box[2] = Math.max(box[2], lon); box[3] = Math.max(box[3], lat); }
      return new Shape(ring, box, cell);
    }));
  }
  #inside(list, lat, x) {
    return list.findIndex(({ box, ring }) => {
      if (x < box[0] || x > box[2] || lat < box[1] || lat > box[3]) return false;
      let odd = false;
      for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) if ((ring[i + 1] > lat) !== (ring[j + 1] > lat) && x < ((ring[j] - ring[i]) * (lat - ring[i + 1])) / (ring[j + 1] - ring[i + 1]) + ring[i]) odd = !odd;
      return odd;
    });
  }
  /** Lago che contiene il punto, come posto in elenco, oppure -1. */
  lakeAt({ lat, lon }) { return this.#inside(this.lakes, lat, lon); }
  isLand({ lat, lon }) { return this.#inside(this.near, lat, lon) >= 0 && this.lakeAt({ lat, lon }) < 0; }

  /** Mare, terra e laghi su una griglia: `lats` va da nord a sud, `lons` da ovest a est a passi uguali, anche oltre i 180 gradi. */
  mask(lats, lons) {
    const rows = lats.length, cols = lons.length, west = lons[0], step = (lons[cols - 1] - west) / (cols - 1), out = new Uint16Array(rows * cols), cross = Array.from({ length: rows }, () => []);
    const fill = ({ box, ring }, turn, value) => {
      if (box[2] + turn < west || box[0] + turn > lons[cols - 1] || box[3] < lats[rows - 1] || box[1] > lats[0]) return;
      for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
        const y0 = ring[j + 1], y1 = ring[i + 1], top = Math.max(y0, y1), low = Math.min(y0, y1); if (top <= lats[rows - 1] || low > lats[0] || top === low) continue;
        let a = 0, b = rows; while (a < b) { const m = (a + b) >> 1; if (lats[m] >= top) a = m + 1; else b = m; } // prima riga sotto il capo più alto
        for (; a < rows && lats[a] >= low; a++) cross[a].push(ring[j] + ((ring[i] - ring[j]) * (lats[a] - y0)) / (y1 - y0) + turn);
      }
      cross.forEach((line, r) => {
        if (!line.length) return;
        line.sort((u, v) => u - v);
        for (let k = 0; k + 1 < line.length; k += 2) for (let c = Math.max(0, Math.ceil((line[k] - west) / step)), end = Math.min(cols, Math.ceil((line[k + 1] - west) / step)); c < end; c++) out[r * cols + c] = value;
        line.length = 0;
      });
    };
    for (const turn of [-360, 0, 360]) { for (const s of this.near) fill(s, turn, LAND); this.lakes.forEach((s, k) => fill(s, turn, LAKE + k)); }
    return out;
  }

  /** Punto in acqua più vicino, un poco al largo; null se il mare è troppo lontano. */
  water(from, margin = 0) {
    if (!this.isLand(from)) return from;
    let first = null, reach = SEARCH;
    for (let d = 800; d < reach; d *= 1.2) {
      for (let i = 0; i < 36; i++) {
        const p = offset(from, i * 10, d);
        if (Math.abs(p.lat) > 80 || this.isLand(p)) continue;
        if (!margin) return p;
        const out = offset(p, i * 10, margin); if (!this.isLand(out)) return out;
        // Un'insenatura stretta va bene solo se poco più in là non c'è di meglio.
        if (!first) { first = p; reach = Math.min(SEARCH, d * 3 + 4000); }
      }
    }
    return first;
  }
  /** Nome del punto: porto o isola se vicini, altrimenti lago o mare. */
  nameAt(p) {
    let best = null, d = NEAR;
    const v = toVec(p.lat, p.lon);
    for (const q of this.places) { const m = chord(v, q.vec) * R; if (m < d) { d = m; best = q; } }
    if (best) return best.name;
    const lake = this.lakeAt(p);
    if (lake >= 0) { const name = this.lakeNames[lake]; return !name ? 'un lago' : name.startsWith('mar ') ? name : `lago ${name}`; }
    // Sotto costa la casella può risultare terra: vale il mare della casella accanto.
    const i = Math.floor((wrapLon(p.lon) + 180) / this.step), j = Math.floor((90 - p.lat) / this.step), tall = this.grid.length / this.wide;
    for (let r = 0; r < 6; r++) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a += Math.abs(b) === r ? 1 : 2 * r || 1) {
      const name = this.seas[this.grid[clamp(j + b, 0, tall - 1) * this.wide + ((i + a + this.wide) % this.wide)]]; if (name) return name;
    }
    return '';
  }
  /** Un punto a caso dove si può navigare: spesso vicino a una costa, a volte in pieno oceano, mai fra i ghiacci. */
  random(random = Math.random) {
    for (let n = 0; n < 400; n++) {
      const p = { lat: deg(Math.asin(random() * 1.62 - 0.78)), lon: random() * 360 - 180 };
      if (this.isLand(p)) { const sea = random() < 0.85 ? this.water(p, 4000) : null; if (sea && this.lakeAt(sea) < 0 && !this.isLand(sea) && sea.lat < 66 && sea.lat > -58) return sea; } else if (random() < 0.12) return p;
    }
    return { lat: 40.797, lon: 13.43 };
  }
}

/** Un pezzo di costa: anello in gradi, riquadro, e centro e raggio angolare per scartarlo se sta dietro al globo. */
class Shape {
  constructor(ring, box, cell) {
    const [x0, y0, x1, y1] = box, x = (x0 + x1) / 2, y = (y0 + y1) / 2;
    Object.assign(this, { ring, box, cell, center: toVec(y, x), radius: 0, points: null });
    for (const [lon, lat] of [[x0, y0], [x0, y], [x0, y1], [x, y0], [x, y1], [x1, y0], [x1, y], [x1, y1]]) this.radius = Math.max(this.radius, 2 * Math.asin(Math.min(1, chord(this.center, toVec(lat, lon)) / 2)));
  }
  /** Punti sulla sfera pronti da proiettare: si calcolano la prima volta che il pezzo si vede. */
  get xyz() { return (this.points ??= this.#ready()).xyz; }
  /** 1 dove il lato che parte da un punto corre sul bordo del riquadro: lì è un taglio, non una costa. */
  get cut() { return (this.points ??= this.#ready()).cut; }
  #ready() {
    const { ring, cell } = this, n = ring.length / 2, xyz = new Float32Array(n * 3), cut = new Uint8Array(n);
    for (let i = 0, j = 1; i < n; i++, j = (i + 1) % n) {
      const x = ring[i * 2], y = ring[i * 2 + 1], u = ring[j * 2], w = ring[j * 2 + 1];
      xyz.set(toVec(y, x), i * 3); cut[i] = (x === u && x % cell === 0) || (y === w && y % cell === 0) ? 1 : 0;
    }
    return { xyz, cut };
  }
}
