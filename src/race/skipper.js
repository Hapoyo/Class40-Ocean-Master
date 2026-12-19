/** Avversario artificiale: usa la stessa barca e le stesse polari del giocatore. */
import { KN, angleDiff, bearing, clamp, distance, headingVec, interp, wrap360 } from '../core/math.js';
import { Navigator, steerTo } from '../sim/nav.js';
import { Crew, autoTrim } from '../sim/sails.js';
import { vmgTargets } from '../sim/polars.js';
import { keepClear } from './rules.js';
import { alongLine, lineSide, roundingPoint } from './course.js';

/**
 * Andatura da considerare per la velatura. Vicino a una boa conta anche il lato successivo:
 * le vele volanti si ammainano prima di orzare, non dopo.
 */
export function planningTwa(entry, race, twd) {
  const { boat } = entry, twa = boat.steady?.twa ?? boat.twa;
  const mark = entry.started && !entry.finished ? race.course.marks[entry.leg] : null;
  if (!mark || distance(boat.x, boat.z, mark.x, mark.z) > Math.max(110, boat.speed * KN * 22)) return twa;
  const next = race.course.marks[entry.leg + 1] ?? { x: 0, z: 0 };
  const after = Math.max(40, Math.abs(angleDiff(twd, bearing(mark.x, mark.z, next.x, next.z))));
  return Math.abs(twa) > after ? Math.sign(twa || 1) * after : twa;
}

const FAN = [0, 8, -8, 16, -16, 26, -26, 38, -38, 54, -54, 75, -75, 100, -100];
const LAUNCH = 55; // secondi di bolina verso la linea prima del via

export class Skipper {
  /** slot: posizione desiderata sulla linea, da -1 (pin) a 1 (comitato). */
  constructor({ slot = 0, startDelay = 2, minHold = 45, patrol = 50 } = {}) {
    this.slot = slot; this.startDelay = startDelay;
    this.patrol = patrol; this.reach = slot > 0 ? -1 : 1; this.phase = 'attesa'; // prima del via
    this.nav = new Navigator({ minHold });
    this.crew = new Crew(); this.twsSmooth = null; this.avoid = 0; this.luff = false;
  }

  /** Prossimo punto utile sul percorso per la voce di regata `entry`. */
  static destination(entry, course) {
    if (!entry.started) return Skipper.startPoint(entry.boat, course);
    const mark = course.marks[entry.leg];
    if (!mark) return { x: 0, z: 0 };
    const { boat } = entry;
    const legLength = distance(mark.prev.x, mark.prev.z, mark.x, mark.z);
    const fx = (mark.x - mark.prev.x) / legLength, fz = (mark.z - mark.prev.z) / legLength;
    const s = mark.side === 'port' ? 1 : -1;
    const dx = boat.x - mark.x, dz = boat.z - mark.z;
    const ahead = dx * fx + dz * fz;              // oltre la boa lungo il lato
    const lateral = (-dx * fz + dz * fx) * s;     // sul lato da cui va girata
    if (Math.hypot(dx, dz) > 130 || ahead < -10) return roundingPoint(mark, 0);
    if (lateral > 3 || (dx * mark.gate.x + dz * mark.gate.z > 6 && ahead > 8)) return roundingPoint(mark, 1);
    // Passata dal lato sbagliato: si torna indietro e si ripresenta.
    return { x: mark.x - fx * 45 - fz * 40 * s, z: mark.z - fz * 45 + fx * 40 * s };
  }

  /** Chi ha mancato la linea torna sotto e la riattraversa. */
  static startPoint(boat, course) {
    const below = -lineSide(course, boat.x, boat.z);
    const [ux, uz] = headingVec(course.line.up), [rx, rz] = headingVec(course.line.up + 90);
    const across = boat.x * rx + boat.z * rz;
    const { half } = course.line, inCone = Math.abs(across) < half - 7 + Math.max(0, below) * 0.5;
    if (below > -4 && inCone) return { x: ux * 25 + rx * clamp(across, -half * 0.6, half * 0.6), z: uz * 25 + rz * clamp(across, -half * 0.6, half * 0.6) };
    return { x: -ux * 90 + rx * clamp(across, -half * 0.4, half * 0.4), z: -uz * 90 + rz * clamp(across, -half * 0.4, half * 0.4) };
  }

  update(dt, entry, race, env) {
    const { boat } = entry;
    this.twsSmooth = this.twsSmooth === null ? env.tws : this.twsSmooth + (env.tws - this.twsSmooth) * Math.min(1, dt / 20);
    const racing = race.clock >= 0;
    // Le decisioni si prendono dieci volte al secondo, la barra si muove sempre.
    this.crew.update(dt, boat, this.twsSmooth, planningTwa(entry, race, env.twd), { allowFlying: racing, ballast: race.clock > -40 ? null : 0 });
    const { heading, urgent } = this.#decide(dt, entry, race, env, race.clock < 0 || entry.ocs);
    boat.rudderCmd = steerTo(boat, heading, urgent ? 0.08 : 0.05);

    this.trim(dt, boat);
  }
  /** Tailer: segue il vento e lasca tutto quando si è in anticipo sul via. */
  trim(dt, boat) {
    autoTrim(boat, dt);
    if (this.luff) { boat.mainSheet = Math.min(85, boat.mainSheet + 50 * dt); boat.headSheet = Math.min(80, boat.headSheet + 50 * dt); }
    // In strambata si centra la randa prima che passi.
    if (Math.abs(boat.twa) > 165) boat.mainSheet = Math.max(20, boat.mainSheet - 40 * dt);
  }

  /**
   * Cinque minuti prima del via. Attesa: si va e viene al traverso dietro la linea. Ritorno: si raggiunge il punto
   * da cui parte l'ultima bolina. Lancio: mure a dritta verso il proprio posto, lascando se si è in anticipo.
   */
  #preStart(dt, entry, race, env) {
    const { boat } = entry, { course } = race, { up: axis, half } = course.line;
    this.luff = false;
    if (entry.ocs) return wrap360(axis + 180 + (this.slot > 0 ? 15 : -15));
    const best = vmgTargets(env.tws).up, climb = Math.max(0.6, best.vmg * KN * interp([[8, 0.9], [18, 0.86], [30, 0.72]], env.tws)), slope = Math.tan((best.twa * Math.PI) / 180);
    const remaining = -race.clock + this.startDelay, below = -lineSide(course, boat.x, boat.z), across = alongLine(course, boat.x, boat.z);
    const seat = (half - 12) * this.slot, depth = climb * LAUNCH + 8, gate = { across: seat + depth * slope, below: depth };
    const range = Math.hypot(across - gate.across, below - gate.below), pace = Math.max(2.2, best.speed * KN * 0.8);
    if (this.phase === 'attesa' && remaining < LAUNCH + 34 + range / pace) { this.phase = 'ritorno'; this.nav.reset(); }
    if (this.phase === 'ritorno' && (range < 22 || remaining < LAUNCH || (below < gate.below && Math.abs(across - seat - below * slope) < 14))) this.phase = 'lancio';
    if (this.phase === 'attesa') return this.#patrol(boat, env, axis, across - gate.across + 30, below - gate.below - this.patrol);
    if (this.phase === 'ritorno') {
      const [rx, rz] = headingVec(axis + 90), [ux, uz] = headingVec(axis);
      return this.nav.plan(boat, { x: rx * gate.across - ux * gate.below, z: rz * gate.across - uz * gate.below }, { ...env, current: race.current }, dt).heading;
    }
    const need = (below - 6) / climb;
    const lag = clamp(1 - boat.speed / best.speed, 0, 1) * 11; // secondi per riprendere velocità
    this.luff = need + lag < remaining - 0.8 || (below < 13 && remaining > 3.5);
    // Fra due barche vicine si corregge poco: meglio tenere il posto che attraversare la flotta.
    const correction = clamp((across - seat - below * slope) * -0.3, -22, 9);
    return wrap360(env.twd - best.twa + correction);
  }
  /** Va e vieni al traverso. Chi è rimasto basso torna indietro virando, chi è alto strambando. */
  #patrol(boat, env, axis, across, deep) {
    if (across * this.reach > 65) { this.reach = -this.reach; this.swing = deep > 10 && boat.speed > 4.5 ? 'vira' : 'stramba'; }
    const heading = wrap360(axis + 90 * this.reach - clamp(deep * 0.5, -28, 32) * this.reach);
    const off = angleDiff(heading, boat.heading);
    if (this.swing && Math.abs(off) < 70) this.swing = null;
    if (!this.swing) return heading;
    const toWind = Math.sign(boat.twa) || 1; // +1: vento da dritta
    const crossed = Math.sign(angleDiff(env.twd, heading)) === Math.sign(boat.twa);
    return crossed ? heading : wrap360(boat.heading + (this.swing === 'vira' ? toWind : -toWind) * 60);
  }
  /** Rotta e velatura consigliate prima del via: le usa anche il pilota di chi gioca. */
  start(dt, entry, race, env) {
    return this.#decide(dt, entry, race, env, true);
  }
  #decide(dt, entry, race, env, before) {
    this.think = (this.think ?? 0) + dt;
    if (this.choice && this.think < 0.1) { this.luff = this.choice.luff; return this.choice; }
    const heading = before ? this.#preStart(this.think, entry, race, env) : this.#sail(this.think, entry, race, env);
    const [course, urgent] = this.#avoidance(heading, entry, race, env);
    this.think = 0;
    return this.choice = { heading: course, urgent, luff: this.luff };
  }

  #sail(dt, entry, race, env) {
    this.luff = false;
    const target = Skipper.destination(entry, race.course);
    const key = entry.started ? entry.leg : lineSide(race.course, entry.boat.x, entry.boat.z) > 4 ? 'back' : 'start';
    if (key !== this.legKey) { this.legKey = key; this.nav.reset(); }
    // Nella coperta di un avversario, di bolina, si cerca aria pulita sull'altro bordo.
    this.covered = env.shade && this.nav.mode === 'up' ? (this.covered ?? 0) + dt : 0;
    if (this.covered > 14 && this.nav.held > 30 && race.remaining(entry) > 400) { this.nav.escape(); this.covered = 0; }
    this.plan = this.nav.plan(entry.boat, target, { ...env, current: race.current }, dt);
    return this.plan.heading;
  }

  /**
   * Prova più rotte attorno a quella voluta e sceglie la più vicina che passa libera da tutte le barche.
   * Chi deve dare strada si sposta presto; chi ha diritto si muove solo se il contatto è imminente.
   */
  #avoidance(heading, entry, race, env) {
    const { boat } = entry, near = [];
    for (const other of race.entries) {
      if (other === entry || other.finished) continue;
      const dx = other.boat.x - boat.x, dz = other.boat.z - boat.z, range = Math.hypot(dx, dz);
      if (range > 85) continue;
      const [vx, vz] = headingVec(other.boat.cog), [fx, fz] = headingVec(other.boat.heading), v = other.boat.sog * KN;
      near.push({ dx, dz, vx: vx * v, vz: vz * v, fx, fz, duty: keepClear(boat, other.boat).boat === boat, range });
    }
    if (near.length) {
      const speed = Math.max(4, boat.sog) * KN, wind = angleDiff(env.twd, boat.heading);
      let best = null;
      for (const off of FAN) {
        const h = wrap360(heading + off), [hx, hz] = headingVec(h), twa = angleDiff(env.twd, h);
        let cost = Math.abs(off) * 0.55;
        if (off && Math.abs(twa) < 36) cost += 45;                              // controvento ci si ferma
        if (off && Math.sign(twa) !== Math.sign(wind)) cost += 22;              // una manovra in più costa
        let risk = 0;
        for (const o of near) {
          const rx = o.vx - hx * speed, rz = o.vz - hz * speed, vv = rx * rx + rz * rz;
          const t = vv < 0.02 ? 2.5 : clamp(-(o.dx * rx + o.dz * rz) / vv, 2.5, 13), px = o.dx + rx * t, pz = o.dz + rz * t;
          // Distanza misurata in lunghezze e larghezze: affiancati si può stare più vicini che in fila.
          const gap = Math.hypot((px * o.fx + pz * o.fz) / 19, (px * -o.fz + pz * o.fx) / 13);
          if (gap < 1) risk += (1 - gap * 0.75) * (1 - t * 0.05) * (o.duty ? 1 : o.range < 30 ? 0.8 : 0.4);
        }
        cost += risk * 300;
        if (!best || cost < best.cost) best = { cost, h, off, risk };
      }
      if (best.risk > 0.45 && race.clock < -8 && near.some((o) => o.duty && o.range < 30)) this.luff = true; // nessuna via libera: si rallenta
      if (best.off) return [best.h, true];
    }
    for (const m of [...race.course.marks, race.course.line.committee, race.course.line.pin]) {
      const range = distance(boat.x, boat.z, m.x, m.z);
      if (range > 45 || range < 0.5) continue;
      const rel = angleDiff(bearing(boat.x, boat.z, m.x, m.z), boat.cog);
      const miss = Math.sin((rel * Math.PI) / 180) * range;
      if (Math.abs(rel) < 80 && Math.abs(miss) < 8) {
        const desired = m.side === 'starboard' ? -1 : m.side === 'port' ? 1 : -(Math.sign(miss) || 1);
        return [wrap360(boat.heading + desired * 22), true];
      }
    }
    return [heading, false];
  }
}
