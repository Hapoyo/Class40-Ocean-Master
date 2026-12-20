/**
 * Polare di una barca: velocità certificate per vento e angolo, più gli angoli di VMG massimo.
 * I dati stanno nella scheda di ogni barca, in src/boats.
 */
import { clamp, lerp, rad, smoothInterp } from '../core/math.js';

export class Polar {
  /** `orc`: colonne del certificato. `extra`: colonne ricavate da quelle vicine con dei moltiplicatori. */
  constructor({ orc, extra = [], noGo = 27 }) {
    this.orc = orc; this.noGo = noGo; this.cache = new Map();
    this.columns = [{ tws: 0, row: new Float32Array(181) }, ...this.#build(orc, extra)];
  }
  #build(orc, extra) {
    const angles = Object.keys(orc.speed).map(Number), { noGo } = this;
    const columns = new Map(orc.tws.map((tws, i) => [tws, {
      up: orc.beatAngle[i], beat: orc.beatVmg[i], run: orc.runVmg[i], down: orc.gybeAngle[i], speed: angles.map((a) => orc.speed[a][i]),
    }]));
    for (const e of extra) {
      const base = columns.get(e.from);
      columns.set(e.tws, { up: e.up, down: e.down, beat: base.beat * e.beat, run: base.run * e.run, speed: base.speed.map((v, i) => v * e.speed[i]) });
    }
    return [...columns].sort((a, b) => a[0] - b[0]).map(([tws, c]) => {
      const vUp = c.beat / Math.cos(rad(c.up)), vDown = c.run / -Math.cos(rad(c.down));
      const points = [[noGo, vUp * 0.42], [c.up - 5, vUp * 0.855], [c.up, vUp], ...angles.map((a, i) => [a, c.speed[i]])];
      if (c.down < 149) points.splice(points.findIndex((p) => p[0] > c.down), 0, [c.down, vDown]);
      points.push([165, c.run * 0.985], [180, c.run * 0.9]);
      // Campionata ogni grado: la lettura durante il gioco è una semplice interpolazione.
      return { tws, row: Float32Array.from({ length: 181 }, (_, a) => (a < noGo ? 0 : smoothInterp(points, a))) };
    });
  }
  /** Velocità in nodi sull'acqua per vento reale a 10 m `tws` (nodi) e angolo `twa` (gradi, segno ignorato). */
  speed(tws, twa) {
    const a = Math.min(180, Math.abs(twa)), { columns } = this;
    if (a < this.noGo) return 0;
    const w = clamp(tws, 0, 45);
    let i = 1;
    while (i < columns.length - 1 && columns[i].tws < w) i++;
    const lo = columns[i - 1], hi = columns[i], f = (w - lo.tws) / (hi.tws - lo.tws);
    const k = Math.min(179, Math.floor(a)), t = a - k;
    return lerp(lerp(lo.row[k], lo.row[k + 1], t), lerp(hi.row[k], hi.row[k + 1], t), f);
  }
  /** Angoli e VMG ottimali di bolina e di poppa per un dato vento. */
  targets(tws) {
    const key = Math.round(clamp(tws, 1, 45) * 2) / 2;
    let hit = this.cache.get(key);
    if (!hit) {
      hit = { up: { twa: 45, vmg: 0, speed: 0 }, down: { twa: 150, vmg: 0, speed: 0 } };
      for (let a = this.noGo; a <= 180; a += 0.5) {
        const speed = this.speed(key, a), vmg = speed * Math.cos(rad(a));
        if (vmg > hit.up.vmg) hit.up = { twa: a, vmg, speed };
        if (-vmg > hit.down.vmg) hit.down = { twa: a, vmg: -vmg, speed };
      }
      this.cache.set(key, hit);
    }
    return hit;
  }
}
