/** Navigazione: rotta migliore verso un punto, virate, strambate e pilota automatico. */
import { KN, angleDiff, bearing, clamp, deg, distance, headingVec, rad, wrap360 } from '../core/math.js';
import { STILL, clearance, crab, trail } from './ahead.js';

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

const PINCH = 5.5; // gradi oltre l'angolo migliore a cui si può ancora stringere

/**
 * Sceglie la prua verso un obiettivo con la stessa polare della barca.
 * Di bolina e di poppa naviga agli angoli di VMG massimo; vira sulla layline
 * o su uno scarso netto, mai per oscillazioni momentanee.
 */
export class Navigator {
  /** `lead`: secondi di anticipo sulla layline, perché anche virando si va avanti. */
  constructor({ minHold = 40, lead = 0 } = {}) { this.minHold = minHold; this.lead = lead; this.reset(); }
  reset() {
    this.tack = 0; this.held = 1e9;     // mure volute e da quanti secondi
    this.real = 0; this.steady = 1e9;   // mure vere e da quanti secondi
    this.meanTwd = null; this.goal = null;
    this.side = 0; this.closing = false; this.lay = null; this.foot = 0; this.round = false; // arrivo alla boa di bolina
  }

  /**
   * `target`: { x, z } e, se è una boa, `arrive` che dice come arrivarci bordeggiando. `wind`: { tws, twd, current } e, se ci sono,
   * `forecast` (vento che si vede arrivare) e `room` (chiede a chi guarda le altre barche se è il momento di virare).
   */
  plan(boat, target, wind, dt = 0) {
    const { twd, tws, current = STILL } = wind, { polar } = boat.spec, best = polar.targets(tws), lee = Math.min(5, Math.abs(boat.leeway));
    this.held += dt; this.steady += dt;
    const real = Math.sign(boat.twa) || 1; if (real !== this.real) { this.real = real; this.steady = 0; }
    this.meanTwd = this.meanTwd === null ? twd : wrap360(this.meanTwd + angleDiff(twd, this.meanTwd) * Math.min(1, dt / 150));
    /** Angolo al vento della scia sul fondo sui due bordi: oltre, l'obiettivo si prende dritti. */
    const edge = (tack, up) => (up ? trail(twd, tack, best.up.twa + lee, best.up.speed, current) : trail(twd, tack, best.down.twa, best.down.speed, current));
    const { arrive } = target, beat = arrive && Math.abs(angleDiff(this.meanTwd, arrive.axis)) < best.up.twa + 8, arrival = beat ? this.#arrive(boat, arrive, wind, edge, lee) : null;
    this.side = beat ? arrive.side : 0; this.closing = !!arrival?.heading; this.goal = arrival?.goal ?? target; this.lay = arrival?.lay ?? null;
    if (this.closing) return this.#report(boat, target, arrival.heading, arrival.mode ?? 'up', best.up.vmg, wind);
    const brg = bearing(boat.x, boat.z, this.goal.x, this.goal.z), range = distance(boat.x, boat.z, this.goal.x, this.goal.z);
    const rel = angleDiff(twd, brg), side = Math.sign(rel) || 1; // TWA che si avrebbe puntando dritti
    if (Math.abs(rel) >= edge(side, true) && Math.abs(rel) <= edge(side, false)) {
      this.tack = side;
      const speed = polar.speed(tws, rel);
      return this.#report(boat, target, wrap360(brg + crab(brg, speed, boat.leeway, current)), 'reach', speed, wind);
    }
    const mode = Math.abs(rel) < 90 ? 'up' : 'down', { twa, vmg } = best[mode];
    if (!this.tack || this.mode !== mode) this.tack = this.#firstTack(boat, rel, mode);
    const limit = edge(-this.tack, mode === 'up'); // la layline dell'altro bordo
    const onLayline = mode === 'up'
      ? !(arrival?.wait && this.tack !== arrive.side) && this.tack * (this.lead && range > 90 ? this.#soon(boat, this.goal, twd) : rel) <= -(limit - 1) + (range < 60 ? 12 : 0)
      : this.tack * rel < 0 && Math.abs(rel) <= limit + 1;
    // Scarso: sull'altro bordo si guadagna decisamente di più.
    const shift = angleDiff(twd, this.meanTwd) * this.tack, headed = mode === 'up' ? shift < -6 : shift > 7;
    if (this.held > 6 && (onLayline || (headed && this.held > this.minHold && range > 250))) this.#switch(-this.tack);
    return this.#report(boat, target, wrap360(twd - this.tack * twa), mode, vmg, wind);
  }
  /** Rotta scelta e quanto manca. Rilevamento e distanza sono quelli dell'obiettivo vero, non del punto a cui si mira. */
  #report(boat, target, heading, mode, vmg, { twd, current = STILL }) {
    const { x, z } = target.arrive ?? target, brg = bearing(boat.x, boat.z, x, z), range = distance(boat.x, boat.z, x, z);
    const made = Math.max(0.2, vmg + Math.cos(rad(angleDiff(current.dir, brg))) * current.speed);
    this.mode = mode;
    return { heading, mode, bearing: brg, range, vmg: made, eta: range / (made * KN), tack: this.tack, twa: angleDiff(twd, heading) };
  }

  /**
   * Arrivo a una boa di bolina come lo fa un buon equipaggio. L'ultimo bordo è quello che la lascia dal lato giusto, mure a dritta se va lasciata a
   * sinistra, ed è lungo almeno `last` metri. Di lì in poi si guarda passo per passo se si passa: a chi manca poco basta stringere, chi vede per tempo di
   * non passare fa due virate corte, chi è troppo sotto poggia, sfila sotto la boa e si ripresenta. Attorno alla boa, al contrario, non si gira mai.
   * Ritorna da lontano il punto a cui mirare (`goal`), da vicino la rotta (`heading`). `wait`: di virare sulle mure buone si decide qui, non sulla layline.
   */
  #arrive(boat, to, wind, edge, lee) {
    const { side: g, mark, last, floor } = to, { twd, tws, current = STILL } = wind, L = boat.spec.length, angle = boat.spec.polar.targets(tws).up.twa;
    const hauled = (tack, lower = 0) => wrap360(twd - tack * (angle + lower)); // di bolina, poggiando di `lower` gradi
    const [ux, uz] = headingVec(twd - g * edge(g, true)), [wx, wz] = headingVec(twd + g * edge(-g, true)), dx = to.x - boat.x, dz = to.z - boat.z, det = ux * wz - uz * wx;
    const left = (dx * wz - dz * wx) / det, across = (ux * dz - uz * dx) / det; // metri da fare sulle mure buone e, prima, sulle altre
    // Se per virare non c'era posto e si è rimasti com'era, si torna a guardare da capo.
    if (this.tack && this.real !== this.tack && this.held > 3 && Math.abs(boat.twa) > 34 && !this.round) this.tack = this.real;
    const on = this.tack === g, near = left < 40 * L && across < 5 * L && across > -8 * L;
    const gap = near ? clearance(boat, mark, g, wind, lee) : across > 0 ? -1e3 : 1e3, spare = 2 * current.speed, ok = to.ok + spare, want = to.want + spare + Math.max(0, left) * 0.02;
    const pinch = on ? deg(Math.atan2(ok + 3 - gap, Math.max(1, left))) : 0; // due virate costano più di qualche grado
    if (on ? gap >= ok || pinch < PINCH : gap >= want) {
      if (!on && this.tack && (this.steady < 5 || Math.abs(boat.yawRate) > 3 || wind.room?.(to, g).wait)) return { heading: hauled(-g, this.foot) };
      if (!on) this.#switch(g);
      const brg = bearing(boat.x, boat.z, to.x, to.z), lay = { side: g, fine: true, spare: clamp(deg(Math.atan2(gap - ok, Math.max(8, boat.speed * KN * 8))), 0, 60) };
      return { heading: g * angleDiff(twd, brg) >= edge(g, true) ? wrap360(brg + crab(brg, boat.speed, boat.leeway, current)) : hauled(g, -clamp(pinch, 0, PINCH)), lay };
    }
    if (!on && this.tack && wind.room) { // agli altri si dice già dove si virerà
      const first = (near ? want - gap : across) / (Math.max(2, boat.speed) * KN * Math.abs(det));
      if (first < 25) wind.room(to, g, Math.max(1, Math.round(first)));
    }
    if (left > last) return { goal: { x: to.x - ux * last, z: to.z - uz * last }, wait: near };
    const close = distance(boat.x, boat.z, mark.x, mark.z) < 15 * L, lay = close ? { side: g, fine: false, spare: 0 } : null; // lontano dalla boa si vira appena c'è posto
    if (on && this.steady < 8) return { heading: hauled(g, -3), lay };
    if (this.tack !== -g) {
      const seen = this.tack && close ? wind.room?.(to, -g) : null;
      if (seen?.wait) return { heading: hauled(g, -4), lay };
      this.#switch(-g); this.round = !!seen?.round;
    }
    // Chiusa sotto la layline: poggia e stramba prima della boa, passa dietro a tutti e si rimette in fila.
    if (this.round && (Math.sign(boat.twa) === g || Math.abs(boat.twa) > 150)) return { heading: wrap360(boat.heading - g * 75), mode: 'down' };
    this.round = false;
    const x = to.x - ux * floor, z = to.z - uz * floor;
    return { heading: left < floor && distance(boat.x, boat.z, x, z) > 1.5 * L ? bearing(boat.x, boat.z, x, z) : hauled(-g), lay };
  }
  /** Angolo al vento dell'obiettivo visto da dove si sarà fra `lead` secondi. */
  #soon(boat, target, twd) {
    const c = rad(boat.cog), run = boat.sog * KN * this.lead;
    return angleDiff(twd, bearing(boat.x + Math.sin(c) * run, boat.z - Math.cos(c) * run, target.x, target.z));
  }
  /** Cambia bordo su richiesta, per uscire dalla coperta. */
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

/** Rotte di layline su cui si raggiunge l'obiettivo, corrente compresa: rilevamenti DAL segno verso fuori. */
export function laylines(twd, tws, mode, polar, current = STILL) {
  const { twa, speed } = polar.targets(tws)[mode];
  return [1, -1].map((tack) => wrap360(twd - tack * trail(twd, tack, twa, speed, current) + 180));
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
    if (crossed) return steerTo(boat, final, 0.08);
    if (boat.irons) return steerTo(boat, 0);
    const toWind = Math.sign(boat.twa) || 1; // +1: il vento è a dritta, si orza accostando a dritta
    const slow = m.type === 'gybe' && boat.mainSheet > 38 && Math.abs(boat.twa) > 168 ? 0.1 : 1;
    return (m.type === 'tack' ? toWind : -toWind) * 0.9 * slow;
  }
}
