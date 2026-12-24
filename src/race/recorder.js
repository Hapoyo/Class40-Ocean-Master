/** Registratore di bordo: posizione, rotta, vento e velocità di tutte le barche durante la regata, per rivederla dopo. */
import { angleDiff, lerp, wrap360 } from '../core/math.js';

const EVERY = 0.5;  // s fra un campione e l'altro all'inizio
const MOST = 3600;  // campioni al massimo: poi se ne tiene uno su due e si rallenta
const F = 8;        // numeri per campione: x, z, prua, provenienza e forza del vento, velocità, boa cercata, vela volante

export class Recorder {
  constructor(world) {
    const { race, ship } = world;
    this.course = race.course; this.ship = ship; this.land = world.land; this.race = race; this.every = EVERY; this.n = 0; this.last = -1e9; this.turn = 0;
    this.clock = new Float32Array(MOST); this.boats = race.entries.map((e) => ({ entry: e, id: e.id, data: new Float32Array(MOST * F) }));
    this.notes = []; // ciò che è successo a chi: contatti, boe toccate, secche, penalità
  }
  /** Da chiamare dopo ogni avanzamento del mondo. */
  sample(world) {
    const { clock } = world.race;
    if (clock - this.last < this.every) return;
    if (this.n === MOST) this.#thin();
    this.last = clock; const k = this.n++;
    this.clock[k] = clock;
    for (const { entry, data } of this.boats) { const b = entry.boat; data.set([b.x, b.z, b.heading, b.twd ?? world.wind.twd, b.tws ?? world.wind.tws, b.speed, entry.finished && !entry.out ? 99 : entry.started ? entry.leg : -1, b.spec.sails.heads[b.headsail].flying ? 1 : 0], k * F); }
  }
  note(type, entry, data = {}) { this.notes.push({ type, id: entry.id, clock: this.race.clock, ...data }); }
  #thin() {
    for (let k = 0; k < MOST / 2; k++) { this.clock[k] = this.clock[k * 2]; for (const { data } of this.boats) data.copyWithin(k * F, k * 2 * F, k * 2 * F + F); }
    this.n = MOST / 2; this.every *= 2;
  }
  get start() { return this.clock[0]; }
  get end() { return this.clock[Math.max(0, this.n - 1)]; }
  /** Ultimo campione prima di un istante. */
  index(t) { let lo = 0, hi = this.n - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.clock[m] <= t) lo = m; else hi = m - 1; } return lo; }
  /** Campione numero `k` di una barca. */
  row(boat, k) { const d = boat.data, o = k * F; return { x: d[o], z: d[o + 1], heading: d[o + 2], twd: d[o + 3], tws: d[o + 4], speed: d[o + 5], leg: d[o + 6], flying: d[o + 7] > 0, twa: angleDiff(d[o + 3], d[o + 2]) }; }
  /** Stato di una barca in un istante qualsiasi, fra un campione e l'altro. */
  at(boat, t) {
    const k = this.index(t), a = this.row(boat, k); if (k >= this.n - 1) return a;
    const b = this.row(boat, k + 1), f = Math.min(1, Math.max(0, (t - this.clock[k]) / (this.clock[k + 1] - this.clock[k])));
    return { ...a, x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f), heading: wrap360(a.heading + angleDiff(b.heading, a.heading) * f), speed: lerp(a.speed, b.speed, f), tws: lerp(a.tws, b.tws, f) };
  }
}
