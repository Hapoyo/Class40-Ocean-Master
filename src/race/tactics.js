/**
 * Tattico degli avversari esperti. Ogni pochi secondi prova sulla carta i bordi possibili: virare adesso, fra poco,
 * più tardi o solo sulla layline. Per ognuno naviga un minuto e mezzo sul vento che si vede arrivare sull'acqua,
 * raffiche, rotazioni e scie di vento sporco comprese, e sceglie quello che porta prima alla boa.
 * Usa solo ciò che vede anche chi gioca: raffiche in superficie e posizione delle altre barche.
 */
import { KN, angleDiff, bearing, headingVec, rad, wrap360 } from '../core/math.js';
import { windShadow } from '../sim/wind.js';

const EVERY = 2.5;                       // s fra un esame e l'altro
const SIGHT = 90, STEP = 6;              // s guardati avanti e passo
const WAIT = [0, 15, 30, 50, 75, Infinity]; // s dopo cui si cambia bordo nelle prove
const COST = { up: 7, down: 8 };         // s persi in una virata e in una strambata
const CORNER = 6;                         // s di rischio a finire nell'angolo del campo: lì non si sfruttano più i salti e non c'è spazio per virare
const NEAR = 260;                        // m entro cui la scia di un'altra barca conta
const SHALLOW = 60;                      // m dalla riva a cui si è costretti a cambiare bordo

export class Tactician {
  /** `side`: lato del campo preferito, da -1 a 1, diverso da barca a barca. */
  constructor(turn = 0, side = 0) { this.clock = -turn * EVERY; this.gain = 0; this.side = side; }

  /** Vero se conviene cambiare bordo subito. `nav` è il navigatore, `target` il punto da raggiungere. */
  advise(dt, entry, race, env, nav, target) {
    if ((this.clock += dt) < EVERY) return false;
    this.clock = 0;
    if (!race.forecast || nav.mode === 'reach' || !nav.tack || nav.held < 12) return false;
    const range = Math.hypot(target.x - entry.boat.x, target.z - entry.boat.z);
    if (range < 90) return false;
    const others = race.entries.filter((o) => o !== entry && !o.finished && Math.abs(o.boat.x - entry.boat.x) < NEAR && Math.abs(o.boat.z - entry.boat.z) < NEAR);
    const times = WAIT.map((wait) => this.#sail(entry.boat, race, env, nav, target, others, wait));
    const now = times[0], soon = Math.min(times[1], times[2]), later = Math.min(...times.slice(1));
    this.gain = later - now;
    return now < later - 1.2 || (now < soon - 0.6 && now < times.at(-1) - 4 && this.gain > 0.3);
  }

  /** Secondi stimati per arrivare al punto cambiando bordo dopo `wait` secondi. */
  #sail(boat, race, env, nav, target, others, wait) {
    const up = nav.mode === 'up', { polar } = boat.spec, { current } = race, drift = up ? 3 : 1;
    let { x, z } = boat, tack = nav.tack, lost = 0, done = false, corner = 0, turned = 0;
    for (let t = 0; t < SIGHT; t += STEP) {
      const air = race.forecast(x, z, t);
      let { tws } = air;
      for (const o of others) tws *= shadow(x, z, o.boat, t);
      if (!done && t >= wait) { tack = -tack; done = true; lost += COST[nav.mode]; }
      const best = polar.targets(tws)[nav.mode], brg = bearing(x, z, target.x, target.z), rel = angleDiff(air.twd, brg), limit = best.twa + (up ? drift : 0);
      const range = Math.hypot(target.x - x, target.z - z);
      if (range < 40) return t + lost + corner * CORNER + range / (Math.max(2, best.vmg) * KN);
      corner = Math.max(corner, lean(rel, limit, range, this.side));
      const across = up ? tack * rel <= -limit : tack * rel < 0 && Math.abs(rel) <= limit, ashore = race.land && race.land.shore(x, z) < SHALLOW;
      if (across || (ashore && t > turned)) { turned = t + 3 * STEP; tack = -tack; lost += COST[nav.mode]; done = true; }
      const direct = up ? tack * rel >= limit : Math.abs(rel) <= limit && tack * rel > 0; // oltre la layline si va dritti
      const twa = direct ? Math.abs(rel) : best.twa, course = direct ? brg : wrap360(air.twd - tack * (twa + drift));
      const v = (direct ? polar.speed(tws, twa) : best.speed) * boat.skill * KN * STEP, [cx, cz] = headingVec(course), [wx, wz] = headingVec(current.dir), w = current.speed * KN * STEP;
      x += cx * v + wx * w; z += cz * v + wz * w;
    }
    // Alla boa si arriva sulle mure che la lasciano dal lato giusto: chi è sulle altre deve ancora virare una volta, chi è su quelle ma non passa due.
    if (nav.side && up) lost += COST.up * (tack === nav.side ? (tack * angleDiff(nav.meanTwd ?? env.twd, bearing(x, z, target.x, target.z)) >= polar.targets(env.tws).up.twa - 2 ? 0 : 2) : 1);
    return SIGHT + lost + corner * CORNER + remaining(boat, target, x, z, nav.meanTwd ?? env.twd, env.tws, nav.mode);
  }
}

/** Quanto si è vicini all'angolo del campo: zero fino a due terzi della layline, uno sopra. Vicino alla boa non conta. */
const lean = (rel, limit, range, side) => Math.max(0, Math.min(1, (Math.abs(rel / limit - side * 0.25) - 0.62) / 0.38)) * Math.min(1, Math.max(0, range - 120) / 250);

/** Dal punto raggiunto alla boa con il vento medio: somma dei due bordi, oppure dritti se si è oltre la layline. */
function remaining(boat, target, x, z, twd, tws, mode) {
  const range = Math.hypot(target.x - x, target.z - z), rel = Math.abs(angleDiff(twd, bearing(x, z, target.x, target.z)));
  const { polar } = boat.spec, best = polar.targets(tws)[mode], straight = mode === 'up' ? rel > best.twa : rel < best.twa;
  return range / (Math.max(1.5, straight ? polar.speed(tws, rel) : Math.abs(best.vmg / Math.cos(rad(best.twa)) * laying(rel, best.twa))) * KN);
}
/** Velocità utile verso un punto a `rel` gradi dal vento navigando ai due bordi a `twa`. */
const laying = (rel, twa) => Math.cos(rad(twa)) / Math.cos(rad(rel));

/** Vento sporco fra `t` secondi, se l'altra barca continua come va ora. */
function shadow(x, z, other, t) {
  const c = rad(other.cog), v = other.sog * KN * t;
  return windShadow(x, z, { x: other.x + Math.sin(c) * v, z: other.z - Math.cos(c) * v, heading: other.heading, awa: other.awa, spec: other.spec });
}
