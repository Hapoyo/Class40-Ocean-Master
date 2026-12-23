/**
 * Regole di Regata fra due barche, parte 2 delle RRS, ridotte a ciò che il gioco può vedere:
 * 10 mure opposte, 11 ingaggiate sulle stesse mure, 12 non ingaggiate, 13 in virata, 15 e 16 dare spazio
 * quando si acquista la precedenza o si cambia rotta, 18 spazio alla boa, 19 spazio a un ostacolo, 21 chi sta facendo i giri.
 * Le stesse funzioni servono agli avversari per decidere e al comitato per giudicare.
 */
import { KN, angleDiff, headingVec } from '../core/math.js';
import { class40 } from '../boats/class40.js';
import { hullContact } from '../sim/bodies.js';
import { atoning } from './turns.js';

const ZONE = 3; // raggio della zona attorno alla boa, in lunghezze
const lengthOf = (b) => (b.spec ?? class40).length;
const CLOSE_HAULED = 37;        // sotto questo angolo, dopo il passaggio nel vento, si sta ancora virando
const SETTLE = 3;               // s in cui chi ha appena acquistato la precedenza deve ancora lasciare spazio (RRS 15)
const MEMORY = 4;               // s di rotta ricordati per giudicare i cambi improvvisi (RRS 16)

const side = (b) => Math.sign(b.twa) || 1;
/** Vero se `a` è libera dalla poppa di `b`: tutta dietro il traverso della poppa di b. */
export function clearAstern(a, b) {
  const [fx, fz] = headingVec(b.heading), along = (a.x - b.x) * fx + (a.z - b.z) * fz;
  return along + (lengthOf(a) / 2) * Math.abs(Math.cos((angleDiff(a.heading, b.heading) * Math.PI) / 180)) < -lengthOf(b) / 2;
}
export const overlapped = (a, b) => !clearAstern(a, b) && !clearAstern(b, a);
/** Vero se `a` sta dal lato sottovento di `b`. */
function toLeeward(a, b) {
  const [fx, fz] = headingVec(b.heading), starboard = (a.x - b.x) * -fz + (a.z - b.z) * fx;
  return Math.sign(starboard) !== side(b);
}

/** Barca che deve tenersi discosta secondo posizione e mure, con il motivo. Le boe le guarda `Umpire`. */
export function keepClear(a, b) {
  if (!!a.tacking !== !!b.tacking) return { boat: a.tacking ? a : b, rule: 'stava virando' };
  const ta = side(a), tb = side(b);
  if (ta !== tb) return { boat: ta < 0 ? a : b, rule: 'mure a sinistra' };
  if (clearAstern(a, b)) return { boat: a, rule: 'libera dalla poppa' };
  if (clearAstern(b, a)) return { boat: b, rule: 'libera dalla poppa' };
  return { boat: toLeeward(a, b) ? b : a, rule: 'sopravento' };
}

/** Contatto fra i contorni veri dei due scafi. */
export const hullsTouch = (a, b) => hullContact(a, b) !== null;

/** Distanza minima prevista entro `horizon` secondi a rotta e velocità costanti. */
export function closestApproach(a, b, horizon = 25) {
  const v = (s) => { const c = (s.cog * Math.PI) / 180, k = s.sog * KN; return [Math.sin(c) * k, -Math.cos(c) * k]; };
  const [avx, avz] = v(a), [bvx, bvz] = v(b);
  const dx = b.x - a.x, dz = b.z - a.z, vx = bvx - avx, vz = bvz - avz;
  const vv = vx * vx + vz * vz;
  const t = vv < 1e-4 ? 0 : Math.max(0, Math.min(horizon, -(dx * vx + dz * vz) / vv));
  return { time: t, range: Math.hypot(dx + vx * t, dz + vz * t) };
}

/**
 * Occhio del comitato: segue virate, ingressi in zona e ultime rotte, e dice chi deve tenersi discosto.
 * Lavora solo sulle posizioni, quindi online ognuno ricostruisce lo stesso quadro.
 */
export class Umpire {
  constructor(race) { this.race = race; this.zone = ZONE * race.ship.length; this.room = new Map(); this.clock = 0; }

  step(dt) {
    for (const e of this.race.entries) this.#watch(e, dt);
    if ((this.clock += dt) < 0.25) return;
    this.clock = 0;
    for (const e of this.race.entries) this.#zone(e);
  }
  /** Mure, virate in corso e storia recente di una barca. */
  #watch(e, dt) {
    const b = e.boat, now = side(b), log = e.log ??= { side: now, past: [], wait: 0, tacked: 99 };
    log.tacked += dt;
    if (now !== log.side) { log.side = now; if (Math.abs(b.twa) < 90) { b.tacking = true; } log.tacked = 0; }
    if (b.tacking && (Math.abs(b.twa) >= CLOSE_HAULED || log.tacked > 12)) { b.tacking = false; log.tacked = 0; }
    if ((log.wait -= dt) > 0) return;
    log.wait = 0.5;
    log.past.push({ x: b.x, z: b.z, heading: b.heading, cog: b.cog, sog: b.sog, twa: b.twa, tacking: b.tacking });
    if (log.past.length > MEMORY * 2) log.past.shift();
  }
  /** All'ingresso della prima barca in zona si fissa chi ha diritto allo spazio (RRS 18.2). */
  #zone(e) {
    const mark = this.#mark(e), inside = mark && Math.hypot(e.boat.x - mark.x, e.boat.z - mark.z) < this.zone;
    if (!inside) {
      // Il diritto finisce quando la boa è girata e lasciata alle spalle.
      if (e.zone && !(e.zone.mark === this.race.course.marks[e.leg - 1] && Math.hypot(e.boat.x - e.zone.mark.x, e.boat.z - e.zone.mark.z) < this.zone)) { for (const key of this.room.keys()) if (key.includes(`|${e.id}|`)) this.room.delete(key); e.zone = null; }
      return;
    }
    if (e.zone?.mark === mark) return;
    e.zone = { mark };
    for (const o of this.race.entries) {
      if (o === e || o.finished || this.#mark(o) !== mark || this.room.has(this.#key(e, o)) || Math.hypot(o.boat.x - e.boat.x, o.boat.z - e.boat.z) > 90 + this.zone - 36) continue;
      const s = mark.side === 'port' ? 1 : -1, beat = Math.abs(e.boat.twa) < 70;
      if (beat && side(e.boat) !== side(o.boat)) continue; // mure opposte in bolina: vale solo la regola 10
      let owner = e;
      if (overlapped(e.boat, o.boat)) {
        // Interna è quella dal lato della boa.
        const [fx, fz] = headingVec(e.boat.heading), right = (o.boat.x - e.boat.x) * -fz + (o.boat.z - e.boat.z) * fx;
        owner = right * s > 0 ? e : o; // boa a sinistra: interna è quella più a sinistra
      } else if (clearAstern(e.boat, o.boat)) owner = o;
      this.room.set(this.#key(e, o), owner);
    }
  }
  #mark(e) { return e.started && !e.finished ? this.race.course.marks[e.leg] : null; }
  #key(a, b) { return a.id < b.id ? `|${a.id}|${b.id}|` : `|${b.id}|${a.id}|`; }

  /** Voce di regata che deve tenersi discosta adesso, con il motivo. */
  duty(a, b) {
    if (atoning(a) !== atoning(b)) return { entry: atoning(a) ? a : b, rule: 'stava facendo i giri' };
    const owner = this.room.get(this.#key(a, b));
    if (owner && !a.boat.tacking && !b.boat.tacking) return { entry: owner === a ? b : a, rule: 'spazio alla boa' };
    const { boat, rule } = keepClear(a.boat, b.boat), upper = boat === a.boat ? a : b, lower = upper === a ? b : a;
    if (rule === 'sopravento' && this.#obstacle(upper, lower)) return { entry: lower, rule: 'spazio all’ostacolo' };
    return { entry: upper, rule };
  }
  /**
   * Spazio a un ostacolo (RRS 19). Due barche ingaggiate mure a sinistra incontrano una mure a dritta: per entrambe è un ostacolo.
   * Se quella sopravento deve poggiare per passarle di poppa, quella sottovento le fa posto anche se avrebbe diritto.
   */
  #obstacle(upper, lower) {
    if (side(upper.boat) > 0 || upper.boat.tacking || lower.boat.tacking || upper.zone || lower.zone || !this.#mark(upper)) return false; // alla boa vale la 18, sulla linea la 10
    const reach = lengthOf(upper.boat) * 5;
    return this.race.entries.some((o) => {
      if (o === upper || o === lower || o.finished || o.boat.tacking || side(o.boat) < 0) return false;
      const dx = o.boat.x - upper.boat.x, dz = o.boat.z - upper.boat.z;
      if (Math.hypot(dx, dz) > reach || Math.hypot(o.boat.x - lower.boat.x, o.boat.z - lower.boat.z) > reach + lengthOf(upper.boat)) return false;
      const [fx, fz] = headingVec(upper.boat.heading);
      return dx * fx + dz * fz > -lengthOf(upper.boat) / 2 && closestApproach(upper.boat, o.boat, 8).range < lengthOf(upper.boat) * 1.3;
    });
  }
  /** Chi ha torto in un contatto, compresi i casi in cui la precedenza non basta. */
  judge(a, b) {
    const { entry, rule } = this.duty(a, b), right = entry === a ? b : a, log = right.log;
    if (!log) return { entry, rule };
    // Ha appena virato davanti all'altra: la precedenza non era ancora piena.
    if (log.tacked < SETTLE && Math.abs(right.boat.twa) < 90 && rule !== 'spazio alla boa') return { entry: right, rule: 'ha virato troppo vicino' };
    // Aveva diritto ma ha accostato verso chi si stava tenendo discosto.
    const was = log.past[0], other = entry.log?.past[0];
    if (was && other && log.past.length === entry.log.past.length && Math.abs(angleDiff(right.boat.heading, was.heading)) > 18 && Math.abs(angleDiff(entry.boat.heading, other.heading)) < 12
      && closestApproach(was, other, 8).range > lengthOf(entry.boat) * 1.2) return { entry: right, rule: 'cambio di rotta improvviso' };
    return { entry, rule };
  }
}
