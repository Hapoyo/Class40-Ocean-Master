/** Avversario artificiale: usa la stessa barca e le stesse polari del giocatore. */
import { KN, angleDiff, bearing, clamp, distance, headingVec, interp, wrap360 } from '../core/math.js';
import { Navigator, shoreAhead, steerTo } from '../sim/nav.js';
import { Crew, autoTrim } from '../sim/sails.js';
import { lookAhead } from './planner.js';
import { slot } from './slot.js';
import { Tactician } from './tactics.js';
import { Penance } from './turns.js';
import { MARK_RADIUS, alongLine, lineSide, roundingPoint } from './course.js';

/**
 * Andatura da considerare per la velatura. Vicino a una boa conta anche il lato successivo:
 * le vele volanti si ammainano prima di orzare, non dopo. Mentre si poggia conta la rotta a cui si sta andando:
 * girata la boa di bolina si issa subito il gennaker, senza passare dal code 0.
 */
export function planningTwa(entry, race, twd) {
  const { boat } = entry, steady = boat.steady?.twa ?? boat.twa;
  const aim = entry.started && Number.isFinite(entry.intent) ? Math.abs(angleDiff(twd, entry.intent)) : 0;
  const twa = Math.abs(steady) > 72 && aim > Math.abs(steady) + 8 ? (Math.sign(steady) || 1) * aim : steady;
  const mark = entry.started && !entry.finished ? race.course.marks[entry.leg] : null;
  // In un lato di bolina si poggia solo per dare acqua o per ripresentarsi alla boa: non è il momento del gennaker.
  if (mark && Math.abs(angleDiff(twd, bearing(mark.prev.x, mark.prev.z, mark.x, mark.z))) < 50) return (Math.sign(twa) || 1) * Math.min(Math.abs(twa), 60);
  if (!mark || distance(boat.x, boat.z, mark.x, mark.z) > Math.max(70, boat.speed * KN * (boat.spec.handling.headsailTime + 9))) return twa;
  const next = race.course.marks[entry.leg + 1] ?? race.course.finish;
  const after = Math.max(40, Math.abs(angleDiff(twd, bearing(mark.x, mark.z, next.x, next.z))));
  return Math.abs(twa) > after ? Math.sign(twa || 1) * after : twa;
}

const THINK = 0.2; // s fra una decisione e l'altra
/** Secondi per coprire `gap` metri verso la linea ripartendo dalla velocità di adesso a vele cazzate. */
function timeToLine(boat, gap, env, twa) {
  const goal = boat.spec.polar.speed(env.tws, twa) * boat.skill * 0.95, made = Math.cos(((twa + 4) * Math.PI) / 180) * KN;
  const sheets = Math.max(0, boat.mainSheet - 18) / 14; // s per ricazzare prima che la barca riparta
  let v = boat.speed, t = 0;
  for (let left = gap; left > 0 && t < 90; t++) { v = Math.max(0.5, v + (t < sheets ? -0.002 * v * v : 0.011 * (goal * goal - v * v))); left -= v * made; if (left < 0) t += left / (v * made); }
  return t;
}
const CROWD = 75;  // s dopo il via in cui la flotta è ancora ammassata
const SPLIT = 0.05; // posto in linea oltre il quale si va a destra
const LAUNCH = 55; // secondi di bolina verso la linea prima del via

export class Skipper {
  /** slot: posizione desiderata sulla linea, da -1 (pin) a 1 (comitato). */
  constructor({ slot = 0, startDelay = 2, minHold = 45, patrol = 50, turn = 0, expert = false } = {}) {
    this.expert = expert; this.margin = expert ? 9 : 0; // s in più per arrivare all'ultima bolina: si brucia lascando
    this.think = -turn * THINK; // a turno: non decidono tutti nello stesso istante
    this.slot = slot; this.startDelay = startDelay;
    this.patrol = patrol; this.reach = slot > 0 ? -1 : 1; this.phase = 'attesa'; // prima del via
    this.nav = new Navigator({ minHold: expert ? Infinity : minHold, lead: expert ? 3 : 0 }); // l'esperto cambia bordo quando lo dice il tattico
    this.tactician = expert ? new Tactician(turn, slot) : null;
    this.split = slot > SPLIT ? 8 + (0.92 - slot) * 32 : 0; // s dopo il via in cui chi è partito a destra vira
    this.crew = new Crew(); this.penance = new Penance(); this.twsSmooth = null; this.avoid = 0; this.luff = false;
  }

  /** Prossimo punto utile sul percorso per la voce di regata `entry`. `arrive`: come arrivarci, se è una boa e ci si arriva bordeggiando. */
  static destination(entry, course) {
    if (!entry.started) return Skipper.startPoint(entry.boat, course);
    const mark = course.marks[entry.leg];
    if (!mark) return { x: course.finish.x, z: course.finish.z };
    const { boat } = entry;
    const legLength = distance(mark.prev.x, mark.prev.z, mark.x, mark.z);
    const fx = (mark.x - mark.prev.x) / legLength, fz = (mark.z - mark.prev.z) / legLength;
    const s = mark.side === 'port' ? 1 : -1;
    const dx = boat.x - mark.x, dz = boat.z - mark.z;
    const ahead = dx * fx + dz * fz;              // oltre la boa lungo il lato
    const lateral = (-dx * fz + dz * fx) * s;     // sul lato da cui va girata
    const early = Math.hypot(dx, dz) > 130 || ahead < -10, point = roundingPoint(mark, 0);
    if (!early && (lateral > 3 || (dx * mark.gate.x + dz * mark.gate.z > 6 && ahead > 8))) return roundingPoint(mark, 1);
    const L = boat.spec.length, ok = boat.spec.contour.widest + MARK_RADIUS + 4.5;
    const arrive = { ...point, side: s, mark, axis: bearing(mark.prev.x, mark.prev.z, mark.x, mark.z), last: Math.min(L * (8 + 5 * ((entry.slot ?? 0) * 0.5 + 0.5)), legLength * 0.35), floor: 4 * L, ok, want: ok + 6 };
    // Passata dal lato sbagliato: si torna indietro e si ripresenta.
    return early ? { ...point, arrive } : { x: mark.x - fx * 45 - fz * 40 * s, z: mark.z - fz * 45 + fx * 40 * s, arrive };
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
    // Le decisioni si prendono cinque volte al secondo, la barra si muove sempre.
    this.crew.update(dt, boat, this.twsSmooth, planningTwa(entry, race, env.twd), { allowFlying: racing && !this.penance.dousing, ballast: race.clock > -40 || boat.spec.trimWeight.cant ? null : 0 });
    const spin = this.penance.update(dt, entry, race);
    if (spin !== null) { this.luff = false; this.choice = null; this.nav.reset(); entry.intent = null; entry.easing = false; boat.rudderCmd = spin; this.trim(dt, boat); return; }
    const { heading, urgent } = this.#decide(dt, entry, race, env, race.clock < 0);
    entry.intent = heading; entry.easing = this.luff;
    boat.rudderCmd = steerTo(boat, heading, urgent || Math.abs(boat.twa) < 34 ? 0.08 : 0.05); // attraverso il vento si gira con decisione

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
    const { spec } = boat, best = spec.polar.targets(env.tws).up, climb = Math.max(0.6, best.vmg * KN * interp([[8, 0.9], [18, 0.86], [30, 0.72]], env.tws)), slope = Math.tan((best.twa * Math.PI) / 180);
    const remaining = -race.clock + this.startDelay, below = -lineSide(course, boat.x, boat.z), across = alongLine(course, boat.x, boat.z);
    const seat = (half - spec.length) * this.slot, tip = this.expert ? race.nose : 6, pace = Math.max(2.2, best.speed * KN * 0.8);
    let depth = climb * (LAUNCH - this.margin) + 8;
    // Chi è in ritardo non insiste sul punto di lancio lontano: ne prende uno più vicino alla linea, che si fa in tempo a raggiungere.
    if (this.expert) while (depth > 45 && Math.hypot(across - seat - depth * slope, below - depth) / pace + depth / climb + 6 > remaining) depth -= 8;
    const gate = { across: seat + depth * slope, below: depth }, range = Math.hypot(across - gate.across, below - gate.below);
    const lands = (across - below * slope) / (half - spec.length); // dove si taglierebbe la linea lanciandosi adesso
    if (this.phase === 'attesa' && remaining < LAUNCH + (this.expert ? 30 : 60) + range / pace) { this.phase = 'ritorno'; this.nav.reset(); }
    if (this.phase === 'ritorno' && (range < 22 || (remaining < LAUNCH && !this.expert) || (below < gate.below && Math.abs(across - seat - below * slope) < 14) || ((below - tip) / climb + 4 + this.margin * 0.6 > remaining && (!this.expert || lands > -0.92 || remaining < 12)))) {
      // Si parte da dove si è arrivati: se il posto scelto è fuori portata, si prende quello che si raggiunge.
      this.phase = 'lancio';
    }
    if (this.phase === 'lancio') {
      if ((this.slot - lands) * half > 6) this.slot = clamp(lands + 4 / half, -0.85, 0.95); // sottovento al posto: stringere fermerebbe la barca
      else if ((lands - this.slot) * half > 25) this.slot = clamp(lands, -0.85, 0.95);
    }
    if (this.phase === 'attesa') return this.#patrol(boat, env, axis, across - gate.across + 30, below - gate.below - this.patrol);
    if (this.phase === 'ritorno') {
      const [rx, rz] = headingVec(axis + 90), [ux, uz] = headingVec(axis);
      return this.nav.plan(boat, { x: rx * gate.across - ux * gate.below, z: rz * gate.across - uz * gate.below }, { ...env, current: race.current }, dt).heading;
    }
    const need = (below - tip) / climb;
    const lag = clamp(1 - boat.speed / best.speed, 0, 1) * 14; // secondi per riprendere velocità
    const time = this.expert ? timeToLine(boat, below - tip, env, best.twa) : need + lag + 0.8;
    this.luff = (time < remaining && boat.speed > best.speed * (this.expert ? (time + 6 < remaining ? 0.28 : 0.45) : 0.4)) || (below < 13 && remaining > (this.expert ? time + 1 : 3.5));
    // Ultimi metri: l'esperto arriva lanciato e lasca solo se taglierebbe prima dello sparo.
    if (this.expert && race.clock > -9) this.luff = (below - tip) / Math.max(0.5, boat.speed * Math.cos(((Math.abs(boat.twa) + 4) * Math.PI) / 180) * KN) < -race.clock + 1;
    if (this.expert && boat.twa < 12) this.luff = false; // prima si gira la prua, poi si frena
    // Fra due barche vicine si corregge poco: meglio tenere il posto che attraversare la flotta.
    const correction = clamp((across - seat - below * slope) * -0.3, -22, 3);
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
    this.think += dt;
    if (this.choice && this.think < THINK) { this.luff = this.choice.luff; return this.choice; }
    const span = Math.max(0, this.think), want = before ? this.#preStart(span, entry, race, env) : this.#sail(span, entry, race, env);
    this.think = 0;
    this.choice = this.clear(entry, race, env, want, this.luff);
    this.luff = this.choice.luff;
    return this.choice;
  }
  /** La rotta voluta, corretta per le altre barche, le boe e la linea. La usa anche il pilota di chi gioca. */
  clear(entry, race, env, want, luff = false, lay = this.nav.lay) { return lookAhead(entry, race, env, want, { luff, last: this.choice, lay }); }

  #sail(dt, entry, race, env) {
    this.luff = false;
    const target = Skipper.destination(entry, race.course);
    const key = entry.started ? entry.leg : lineSide(race.course, entry.boat.x, entry.boat.z) > 4 ? 'back' : 'start';
    if (key !== this.legKey) { this.legKey = key; this.nav.reset(); }
    // Dopo il via la flotta si divide: chi è partito a destra vira presto, gli altri tirano a sinistra. Tutti dalla stessa parte si arriverebbe in coda alla boa.
    if (this.split && race.clock > this.split && this.nav.mode === 'up') {
      if (entry.leg || this.nav.tack < 0 || race.clock > this.split + 45) this.split = 0;
      else if (this.#room(entry, race, env)) { this.nav.escape(); this.split = 0; }
    }
    if (!this.nav.closing) {
      if (this.tactician) { if (this.tactician.advise(dt, entry, race, env, this.nav, this.nav.goal ?? target) && this.#room(entry, race, env)) this.nav.escape(); }
      else this.#cleanAir(dt, entry, race, env);
    }
    if (shoreAhead(race.land, entry.boat, this.nav)) this.nav.escape();
    this.plan = this.nav.plan(entry.boat, target, { ...env, current: race.current, forecast: this.expert ? race.forecast : null, room: (to, side, first) => this.find(entry, race, env, to, side, this.nav, first) }, dt);
    return this.plan.heading;
  }
  /** Quando virare arrivando alla boa: si guarda due volte al secondo, e per il resto vale l'ultima risposta. */
  find(entry, race, env, to, side, nav, first = 0) {
    if (this.seen?.side === side && race.clock - this.seen.at < 0.5 && race.clock >= this.seen.at) return this.seen;
    const { wait, foot, round } = slot(entry, race, env, to, side, first); nav.foot = foot;
    return (this.seen = { side, at: race.clock, wait, round });
  }
  /** Una virata di scelta si fa solo se c'è spazio: se no si riprova fra poco. */
  #room(entry, race, env) {
    const best = entry.boat.spec.polar.targets(env.tws)[this.nav.mode === 'up' ? 'up' : 'down'].twa;
    return lookAhead(entry, race, env, wrap360(env.twd + this.nav.tack * best), { ask: true }).risk < (race.clock < CROWD ? 1 : 200); // nel mucchio della partenza serve spazio vero, dopo basta non toccarsi
  }
  /** Nella coperta di un avversario, di bolina, si cerca aria pulita sull'altro bordo. */
  #cleanAir(dt, entry, race, env) {
    this.covered = env.shade && this.nav.mode === 'up' ? (this.covered ?? 0) + dt : 0;
    if (this.covered > 14 && this.nav.held > 30 && race.remaining(entry) > 400) { this.nav.escape(); this.covered = 0; }
  }
}
