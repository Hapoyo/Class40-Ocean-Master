/** Navigazione: rotta migliore verso un punto, virate, strambate e pilota automatico. */
import { KN, angleDiff, bearing, clamp, deg, distance, rad, wrap360 } from '../core/math.js';

/** Vento smorzato per le decisioni: filtra le pulsazioni di pochi secondi, non le raffiche vere. */
export function smoothWind(state, air, dt, tau = 6) {
  if (!state) return { tws: air.tws, twd: air.twd };
  const f = Math.min(1, dt / tau);
  state.tws += (air.tws - state.tws) * f;
  state.twd = wrap360(state.twd + angleDiff(air.twd, state.twd) * f);
  return state;
}

/** Comando di timone (-1..1) per raggiungere una rotta. */
export function steerTo(boat, heading, gain = 0.055) {
  const goal = boat.irons ? wrap360(boat.twd - (Math.sign(boat.twa) || 1) * 62) : heading;
  const err = angleDiff(goal, boat.heading);
  return clamp(err * gain - boat.yawRate * 0.11 - (boat.pull ?? 0) / Math.max(2, boat.helmRate ?? 2), -1, 1); // un buon timoniere sente se la barca tira e compensa
}

/** Correzione di prua per compensare scarroccio e corrente trasversale. */
function crab(course, speed, leeway, current) {
  const cross = Math.sin(rad(angleDiff(current.dir, course))) * current.speed;
  return -leeway - deg(Math.asin(clamp(cross / Math.max(2, speed), -0.6, 0.6)));
}

/**
 * Sceglie la prua verso un obiettivo con la stessa polare della barca.
 * Di bolina e di poppa naviga agli angoli di VMG massimo; vira sulla layline
 * o su uno scarso netto, mai per oscillazioni momentanee.
 */
export class Navigator {
  /** `lead`: secondi di anticipo sulla layline, perché anche virando si va avanti. */
  constructor({ minHold = 40, overstand = 2, lead = 0 } = {}) {
    this.minHold = minHold; this.lead = lead; this.overstand = overstand; this.reset();
  }
  reset() { this.tack = 0; this.held = 1e9; this.meanTwd = null; }

  plan(boat, target, { twd, tws, current = { speed: 0, dir: 0 } }, dt = 0) {
    this.held += dt;
    this.meanTwd = this.meanTwd === null ? twd : wrap360(this.meanTwd + angleDiff(twd, this.meanTwd) * Math.min(1, dt / 150));
    const brg = bearing(boat.x, boat.z, target.x, target.z);
    const range = distance(boat.x, boat.z, target.x, target.z);
    const rel = angleDiff(twd, brg); // TWA che si avrebbe puntando dritti
    const { polar } = boat.spec, best = polar.targets(tws);
    const lee = Math.min(5, Math.abs(boat.leeway));
    const upLimit = best.up.twa + lee, downLimit = best.down.twa;

    let mode = 'reach', heading, vmg;
    if (Math.abs(rel) < upLimit || Math.abs(rel) > downLimit) {
      mode = Math.abs(rel) < 90 ? 'up' : 'down';
      const angle = mode === 'up' ? best.up.twa : downLimit;
      const limit = mode === 'up' ? upLimit : downLimit;
      if (!this.tack || this.mode !== mode) this.tack = this.#firstTack(boat, rel, mode);
      const onLayline = mode === 'up'
        ? this.tack * (this.lead && range > 90 ? this.#soon(boat, target, twd) : rel) <= -(limit - 1) + (range < 60 ? 12 : 0)
        : this.tack * rel < 0 && Math.abs(rel) <= limit + 1;
      // Scarso: sull'altro bordo si guadagna decisamente di più.
      const shift = angleDiff(twd, this.meanTwd) * this.tack;
      const headed = mode === 'up' ? shift < -6 : shift > 7;
      if (this.held > 6 && (onLayline || (headed && this.held > this.minHold && range > 250))) this.#switch(-this.tack);
      heading = wrap360(twd - this.tack * angle);
      vmg = mode === 'up' ? best.up.vmg : best.down.vmg;
    } else {
      this.tack = Math.sign(rel) || 1;
      const speed = polar.speed(tws, rel);
      heading = wrap360(brg + crab(brg, speed, boat.leeway, current));
      vmg = speed;
    }
    this.mode = mode;
    const along = Math.cos(rad(angleDiff(current.dir, brg))) * current.speed;
    const made = Math.max(0.2, vmg + along);
    return { heading, mode, bearing: brg, range, vmg: made, eta: range / (made * KN), tack: this.tack, twa: angleDiff(twd, heading) };
  }
  /** Cambia bordo su richiesta, per uscire dalla coperta. */
  /** Angolo al vento dell'obiettivo visto da dove si sarà fra `lead` secondi. */
  #soon(boat, target, twd) {
    const c = rad(boat.cog), run = boat.sog * KN * this.lead;
    return angleDiff(twd, bearing(boat.x + Math.sin(c) * run, boat.z - Math.cos(c) * run, target.x, target.z));
  }
  escape() { if (this.tack) this.#switch(-this.tack); }
  #switch(tack) { this.tack = tack; this.held = 0; }
  #firstTack(boat, rel, mode) {
    this.held = 0;
    // Bordo lungo per primo: quello la cui prua è più vicina al rilevamento.
    if (Math.abs(rel) > (mode === 'up' ? 8 : 0) && (mode === 'up' || 180 - Math.abs(rel) > 6)) return Math.sign(rel);
    return Math.sign(boat.twa) || 1;
  }
}

/** Vero se bordeggiando si sta finendo a riva: è ora di cambiare bordo. */
export function shoreAhead(land, boat, nav) {
  if (!land || nav.mode === 'reach' || !nav.tack || nav.held < 8) return false;
  const run = Math.max(60, boat.sog * KN * 16), c = rad(boat.cog);
  return land.shore(boat.x, boat.z) < run + 60 && land.crosses(boat, { x: boat.x + Math.sin(c) * run, z: boat.z - Math.cos(c) * run }, 32);
}

/** Rotte di layline su cui si raggiunge l'obiettivo: rilevamenti DAL segno verso fuori. */
export function laylines(twd, tws, mode, polar) {
  const best = polar.targets(tws);
  const a = mode === 'up' ? best.up.twa : best.down.twa;
  return [wrap360(twd - a + 180), wrap360(twd + a + 180)];
}

export const PILOT_MODES = ['off', 'heading', 'wind', 'route'];

/**
 * Pilota automatico: prua, angolo al vento o rotta, più virata e strambata assistite.
 * `course` è la prua che sta cercando: lo schermo la mostra a chi gioca.
 */
export class Pilot {
  constructor() { this.giving = false; this.navigator = new Navigator(); this.mode = 'off'; this.target = 0; this.manoeuvre = null; this.course = null; }
  set(mode, boat) {
    this.mode = mode; this.manoeuvre = null; this.course = null; this.plan = null; this.stay = null;
    if (mode === 'heading') this.target = Math.round(boat.heading) % 360;
    if (mode === 'wind') {
      const twa = boat.steady?.twa ?? boat.twa;
      this.target = Math.sign(twa || 1) * clamp(Math.round(Math.abs(twa)), 34, 172);
    }
    if (mode === 'route') this.navigator.reset();
  }
  /** Passa sull'altro bordo allo stesso angolo: vira di bolina, stramba di poppa. */
  turn(boat) {
    const twa = boat.steady?.twa ?? boat.twa, up = Math.abs(twa) < 90, best = boat.spec.polar.targets(boat.steady?.tws ?? boat.tws);
    const angle = up ? Math.max(Math.abs(twa), best.up.twa) : Math.min(Math.abs(twa), best.down.twa);
    this.manoeuvre = { type: up ? 'tack' : 'gybe', twa: -Math.sign(twa || 1) * Math.round(angle), time: 0, asked: true };
    return this.manoeuvre.type;
  }
  /** Correzione di rotta in gradi: positiva accosta a dritta, come sui tasti di un pilota vero. */
  adjust(delta) {
    if (this.mode === 'heading') this.target = wrap360(this.target + delta);
    else if (this.mode === 'wind') { const s = Math.sign(this.target || 1); this.target = s * clamp(s * (this.target - delta), 34, 172); }
  }
  /** Vero quando il pilota ha il timone. */
  get steering() { return this.mode !== 'off' || !!this.manoeuvre; }

  /**
   * Ritorna il comando di timone, oppure null se governa il timoniere.
   * `clear(rotta)`: vedetta che in rotta corregge la prua per dare acqua alle altre barche, o null se è libera.
   */
  update(boat, dt, destination, wind, clear = null) {
    const rudder = this.#command(boat, dt, destination, wind, clear);
    if (rudder === null) this.course = null;
    if (this.mode !== 'route' || rudder === null) this.giving = false;
    return rudder;
  }
  /** Rotta decisa da chi prepara la partenza. */
  follow(boat, { heading, urgent }) { this.plan = null; return this.#steer(boat, heading, urgent ? 0.08 : 0.05); }
  #steer(boat, course, gain) { this.course = course; return steerTo(boat, course, gain); }
  #command(boat, dt, destination, wind, clear) {
    if (this.manoeuvre) return this.#turning(boat, dt, wind);
    if (this.mode === 'heading') return this.#steer(boat, this.target);
    if (this.mode === 'wind') return this.#steer(boat, wrap360(wind.twd - this.target), 0.05);
    if (this.mode === 'route' && destination) {
      if (shoreAhead(wind.land, boat, this.navigator)) this.navigator.escape();
      this.plan = this.navigator.plan(boat, destination, wind, dt);
      if (this.stay && (this.stay.left -= dt) > 0) { this.plan.heading = wrap360(wind.twd - this.stay.twa); return this.#steer(boat, this.plan.heading); }
      this.stay = null;
      const want = angleDiff(wind.twd, this.plan.heading), safe = clear?.(this.plan.heading) ?? null;
      this.giving = safe !== null;
      if (this.giving) return this.#steer(boat, safe, 0.08); // prima si dà acqua, poi si manovra
      const opposite = Math.sign(want) !== Math.sign(boat.twa) && Math.abs(want) > 25 && Math.abs(want) < 172;
      if (opposite && this.plan.mode !== 'reach') {
        this.manoeuvre = { type: this.plan.mode === 'up' ? 'tack' : 'gybe', twa: want, time: 0 };
      }
      return this.#steer(boat, this.plan.heading);
    }
    return null;
  }
  #turning(boat, dt, wind) {
    const m = this.manoeuvre, final = wrap360(wind.twd - m.twa);
    m.time += dt; this.course = final;
    if (m.type === 'gybe' && Math.sign(boat.twa) !== Math.sign(m.twa)) boat.mainSheet = Math.max(12, boat.mainSheet - 34 * dt);
    const crossed = Math.sign(boat.twa) === Math.sign(m.twa);
    if ((Math.abs(angleDiff(boat.heading, final)) < 5 && crossed) || m.time > 45) {
      this.manoeuvre = null;
      if (this.mode === 'wind') this.target = m.twa;
      if (this.mode === 'heading') this.target = Math.round(final) % 360;
      if (this.mode === 'route') {
        this.navigator.tack = Math.sign(m.twa); this.navigator.held = 0;
        // Un bordo chiesto da chi gioca si tiene almeno mezzo minuto prima di tornare alla rotta calcolata.
        if (m.asked) this.stay = { twa: m.twa, left: 30 };
      }
      return 0;
    }
    // La rotazione passa sempre per la prua (virata) o per la poppa (strambata).
    if (crossed) return steerTo(boat, final, 0.07);
    if (boat.irons) return steerTo(boat, 0);
    const toWind = Math.sign(boat.twa) || 1; // +1: il vento è a dritta, si orza accostando a dritta
    const slow = m.type === 'gybe' && boat.mainSheet > 38 && Math.abs(boat.twa) > 168 ? 0.1 : 1;
    return (m.type === 'tack' ? toWind : -toWind) * 0.9 * slow;
  }
}
