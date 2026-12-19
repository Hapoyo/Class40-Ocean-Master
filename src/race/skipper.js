/** Avversario artificiale: usa la stessa barca e le stesse polari del giocatore. */
import { KN, angleDiff, bearing, clamp, distance, headingVec, wrap360 } from '../core/math.js';
import { Navigator, steerTo } from '../sim/nav.js';
import { Crew, autoTrim } from '../sim/sails.js';
import { vmgTargets } from '../sim/polars.js';
import { closestApproach, keepClear } from './rules.js';
import { lineSide, roundingPoint } from './course.js';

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

export class Skipper {
  /** slot: posizione desiderata sulla linea, da -1 (pin) a 1 (comitato). */
  constructor({ slot = 0, startDelay = 2, minHold = 45 } = {}) {
    this.slot = slot; this.startDelay = startDelay;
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
    const inCone = Math.abs(across) < 88 + Math.max(0, below) * 0.5;
    if (below > -4 && inCone) return { x: ux * 25 + rx * clamp(across, -55, 55), z: uz * 25 + rz * clamp(across, -55, 55) };
    return { x: -ux * 90 + rx * clamp(across, -40, 40), z: -uz * 90 + rz * clamp(across, -40, 40) };
  }

  update(dt, entry, race, env) {
    const { boat } = entry;
    this.twsSmooth = this.twsSmooth === null ? env.tws : this.twsSmooth + (env.tws - this.twsSmooth) * Math.min(1, dt / 20);
    const racing = race.clock >= 0;
    this.crew.update(dt, boat, this.twsSmooth, planningTwa(entry, race, env.twd), { allowFlying: racing, ballast: racing ? null : 0 });
    const heading = race.clock < 0 || entry.ocs ? this.#preStart(dt, entry, race, env) : this.#sail(dt, entry, race, env);
    const [course, urgent] = this.#avoidance(heading, entry, race, env);
    boat.rudderCmd = steerTo(boat, course, urgent ? 0.08 : 0.05);

    autoTrim(boat, dt);
    if (this.luff) { boat.mainSheet = Math.min(85, boat.mainSheet + 50 * dt); boat.headSheet = Math.min(80, boat.headSheet + 50 * dt); }
    // In strambata si centra la randa prima che passi.
    if (Math.abs(boat.twa) > 165) boat.mainSheet = Math.max(20, boat.mainSheet - 40 * dt);
  }

  #preStart(dt, entry, race, env) {
    const { boat } = entry, { course } = race;
    const [rx, rz] = headingVec(course.line.up + 90), [ux, uz] = headingVec(course.line.up);
    const half = 80 * this.slot;
    if (entry.ocs) { this.luff = false; return wrap360(course.line.up + 180 + (this.slot > 0 ? 15 : -15)); }
    const up = vmgTargets(env.tws).up;
    const remaining = -race.clock + this.startDelay;
    const below = -lineSide(course, boat.x, boat.z);
    // Avvicinamento con mure a dritta lungo la layline del proprio posto in linea.
    const approachHeading = wrap360(env.twd - up.twa);
    const need = below / Math.max(0.6, up.vmg * KN * 0.92);
    this.luff = need < remaining - 1.5;
    if (below < 14 && remaining > 4) this.luff = true;
    const slot = { x: rx * half - ux * 8, z: rz * half - uz * 8 };
    const lateral = (boat.x - slot.x) * rx + (boat.z - slot.z) * rz;
    const wanted = below * Math.tan((up.twa * Math.PI) / 180);
    const correction = clamp((lateral - wanted) * -0.25, -16, 9);
    return wrap360(approachHeading + correction);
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

  #avoidance(heading, entry, race, env) {
    const { boat } = entry;
    for (const other of race.entries) {
      if (other === entry || other.finished) continue;
      const range = distance(boat.x, boat.z, other.boat.x, other.boat.z);
      if (range > 90) continue;
      const cpa = closestApproach(boat, other.boat, 14);
      if (cpa.range > 13 && range > 16) continue;
      const duty = keepClear(boat, other.boat);
      if (duty.boat !== boat && range > 18) continue;
      // Poggia passando di poppa; se l'altra è sottovento orza per aprire lo spazio.
      const rel = angleDiff(bearing(boat.x, boat.z, other.boat.x, other.boat.z), boat.heading);
      const away = Math.sign(boat.twa) === Math.sign(other.boat.twa)
        ? -(Math.sign(rel) || 1) * 24
        : -(Math.sign(boat.twa) || 1) * 32;
      return [wrap360(boat.heading + away), true];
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
