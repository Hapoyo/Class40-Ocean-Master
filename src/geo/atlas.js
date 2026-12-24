/** Il mondo in un file: coste, laghi, nomi dei mari e porti (Natural Earth, pubblico dominio). Lo prepara tools/build_mondo.py. */
import { clamp, deg } from '../core/math.js';
import { R, chord, offset, toVec, wrapLon } from './geo.js';

const NEAR = 22000; // m: entro questa distanza un punto prende il nome del porto o dell'isola
const SEARCH = 9e5; // m: fin dove si cerca il mare partendo da terra

export class Atlas {
  constructor(bytes) {
    const text = new TextDecoder(), view = new DataView(bytes.buffer, bytes.byteOffset), size = view.getUint32(4, true);
    if (text.decode(bytes.subarray(0, 4)) !== 'MND1') throw new Error('File del mondo non riconosciuto.');
    const head = JSON.parse(text.decode(bytes.subarray(8, 8 + size)));
    let at = 8 + size;
    const next = () => { let v = 0, k = 1, b; do { b = bytes[at++]; v += (b & 127) * k; k *= 128; } while (b > 127); return v % 2 ? -(v + 1) / 2 : v / 2; };
    const [far, near, lakes] = head.pieces.map((count) => {
      let x = 0, y = 0;
      return Array.from({ length: count }, () => {
        const n = next(), ring = new Int32Array(n * 2), box = [1e9, 1e9, -1e9, -1e9];
        for (let i = 0; i < n; i++) { ring[i * 2] = x += next(); ring[i * 2 + 1] = y += next(); box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); }
        return shape(ring, box, head.unit, head.cell * head.unit);
      });
    });
    Object.assign(this, { far, near, lakes, unit: head.unit, seas: head.seas, lakeNames: head.lakes, places: head.places.map(([name, lat, lon, rank]) => ({ name, lat, lon, rank, vec: toVec(lat, lon) })) });
    // Griglia dei nomi: una riga ogni mezzo grado, dal polo nord in giù.
    this.step = head.sea; this.wide = 360 / head.sea; this.grid = new Uint16Array(this.wide * (180 / head.sea));
    for (let i = 0; i < this.grid.length;) { const v = next(), run = next(); this.grid.fill(v, i, i + run); i += run; }
  }

  #inside(list, lat, lon) {
    const x = lon * this.unit, y = lat * this.unit;
    return list.findIndex(({ box, ring }) => {
      if (x < box[0] || x > box[2] || y < box[1] || y > box[3]) return false;
      let odd = false;
      for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) if ((ring[i + 1] > y) !== (ring[j + 1] > y) && x < ((ring[j] - ring[i]) * (y - ring[i + 1])) / (ring[j + 1] - ring[i + 1]) + ring[i]) odd = !odd;
      return odd;
    });
  }
  /** Lago che contiene il punto, come posto in elenco, oppure -1. */
  lakeAt({ lat, lon }) { return this.#inside(this.lakes, lat, lon); }
  isLand({ lat, lon }) { return this.#inside(this.near, lat, lon) >= 0 && this.lakeAt({ lat, lon }) < 0; }

  /** Punto in acqua più vicino, un poco al largo; null se il mare è troppo lontano. */
  water(from, margin = 0) {
    if (!this.isLand(from)) return from;
    for (let d = 2000; d < SEARCH; d *= 1.22) {
      for (let i = 0; i < 36; i++) {
        const p = offset(from, i * 10, d);
        if (Math.abs(p.lat) < 80 && !this.isLand(p)) return margin ? offset(p, i * 10, margin) : p;
      }
    }
    return null;
  }
  /** Nome del punto: porto o isola se vicini, altrimenti lago o mare. */
  nameAt(p) {
    let best = null, d = NEAR;
    const v = toVec(p.lat, p.lon);
    for (const q of this.places) { const m = chord(v, q.vec) * R; if (m < d) { d = m; best = q; } }
    if (best) return best.name;
    const lake = this.lakeAt(p);
    if (lake >= 0) return this.lakeNames[lake] ? `lago ${this.lakeNames[lake]}` : 'un lago';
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

/** Anello con riquadro, centro e raggio angolare per scartarlo se sta dietro al globo, e punti già pronti da proiettare. */
function shape(ring, box, unit, cell) {
  const n = ring.length / 2, xyz = new Float32Array(n * 3), cut = new Uint8Array(n), mid = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const v = toVec(ring[i * 2 + 1] / unit, ring[i * 2] / unit), j = (i + 1) % n;
    xyz.set(v, i * 3); for (let k = 0; k < 3; k++) mid[k] += v[k];
    // Il lato lungo il bordo di un riquadro è un taglio, non una costa.
    const [x, y, u, w] = [ring[i * 2], ring[i * 2 + 1], ring[j * 2], ring[j * 2 + 1]];
    cut[i] = (x === u && x % cell === 0) || (y === w && y % cell === 0) ? 1 : 0;
  }
  const size = Math.hypot(...mid) || 1, center = mid.map((v) => v / size);
  let radius = 0;
  for (let i = 0; i < n; i++) radius = Math.max(radius, 2 * Math.asin(Math.min(1, chord(center, xyz.subarray(i * 3, i * 3 + 3)) / 2)));
  return { ring, box, xyz, cut, center, radius };
}
