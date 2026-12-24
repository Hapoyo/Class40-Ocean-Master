/** Terre già scaricate, una per posto. */
import { loadLand } from './land.js';
import { Tiles } from './tiles.js';

const KEEP = 4;
const key = ({ lat, lon }) => `${lat.toFixed(4)},${lon.toFixed(4)}`;

export class Lands {
  /** `atlas`: funzione che carica l'atlante, con cui si riconosce dove i rilievi hanno il mare alla quota sbagliata. */
  constructor(tiles = new Tiles(), atlas = async () => null) { this.tiles = tiles; this.atlas = atlas; this.known = new Map(); this.broken = new Set(); }
  /** Terra attorno a un posto. Rifiuta se i rilievi non si raggiungono; si può riprovare. */
  get(place) {
    const k = key(place), known = this.known.get(k);
    if (known) return known.promise;
    const item = { land: null };
    item.promise = loadLand(this.tiles, place, this.atlas().catch(() => null)).then((land) => { this.broken.delete(k); return (item.land = land); }).catch((error) => { this.known.delete(k); this.broken.add(k); throw error; });
    this.known.set(k, item);
    while (this.known.size > KEEP) this.known.delete(this.known.keys().next().value);
    return item.promise;
  }
  /** La terra se è già qui, altrimenti null. */
  ready(place) { return place ? this.known.get(key(place))?.land ?? null : null; }
  /** Vero se l'ultima volta i rilievi non sono arrivati. */
  failed(place) { return this.broken.has(key(place)); }
  /** Aspetta la terra, ma non oltre `patience` ms: con la rete lenta si parte lo stesso, in mare aperto. */
  async soon(place, patience = 9000) {
    if (!place) return null;
    let timer;
    try { return await Promise.race([this.get(place), new Promise((resolve) => { timer = setTimeout(resolve, patience, null); })]); } catch { return null; } finally { clearTimeout(timer); }
  }
}
