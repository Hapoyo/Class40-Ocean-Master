/** Regata: conto alla rovescia, partenza anticipata, boe, penalità, arrivi e classifica. */
import { KN, distance, headingVec, rng, wrap360 } from '../core/math.js';
import { Boat } from '../sim/boat.js';
import { class40 } from '../boats/class40.js';
import { collideHulls, Float } from '../sim/bodies.js';
import { MARK_RADIUS, buildCourse, crossesLine, finishes, lineSide, roundsMark } from './course.js';
import { Skipper } from './skipper.js';
import { Umpire } from './rules.js';
import { TURNS, UNDONE, cleanPenalty, countTurn } from './turns.js';

/** Attese possibili prima del via, in secondi. */
export const COUNTDOWNS = { 60: '1 min', 120: '2 min', 180: '3 min', 300: '5 min', 600: '10 min' };
export const cleanCountdown = (v) => (COUNTDOWNS[v] ? +v : 300);
/** Durata detta a parole: "cinque minuti", "45 secondi". */
export const spell = (s) => (s % 60 ? `${s} secondi` : s === 60 ? 'un minuto' : `${{ 2: 'due', 3: 'tre', 4: 'quattro', 5: 'cinque', 10: 'dieci' }[s / 60] ?? s / 60} minuti`);
/** Sequenza di partenza (RRS 26): avviso, preparatorio, ultimo minuto. Con attese corte si stringe in proporzione. */
export function signalsFor(countdown) {
  const [warning, ready, last] = countdown >= 300 ? [300, 240, 60] : countdown === 180 ? [180, 120, 60] : countdown === 120 ? [120, 90, 30] : [60, 45, 15];
  const say = (s, text) => `${spell(s).replace(/^./, (c) => c.toUpperCase())}: ${text}`;
  return [
    { at: warning, name: 'avviso', text: say(warning, 'bandiera di classe') },
    { at: ready, name: 'preparatorio', text: say(ready, 'bandiera P, da ora sei in regata') },
    { at: last, name: last === 60 ? 'ultimo minuto' : 'ultimi secondi', text: say(last, 'la bandiera P scende') },
  ];
}
/** Barche al massimo in acqua, persone e computer insieme. */
export const FLEET = 11;
export const LEVELS = {
  facile: { name: 'Principianti', one: 'un principiante', detail: 'Barca lenta e partenza in ritardo.', skill: [0.84, 0.9] },
  medio: { name: 'Intermedi', one: 'un intermedio', detail: 'Buona velocità, tattica semplice.', skill: [0.91, 0.965] },
  esperto: { name: 'Esperti', one: 'un esperto', detail: 'Partenza sul filo, bordi scelti su raffiche, salti di vento e aria pulita.', skill: [0.985, 1] },
};
const RIVALS = [
  { name: 'Maestrale', sail: 'ITA 112', color: 0x1f6f8b }, { name: 'Vent Debout', sail: 'FRA 87', color: 0xc8452f },
  { name: 'Black Swan', sail: 'SUI 163', color: 0x22262c },
  { name: 'Nordlicht', sail: 'GER 154', color: 0x3f7f4f }, { name: 'Cabo Norte', sail: 'ESP 131', color: 0xd9a21b },
  { name: 'Grey Heron', sail: 'GBR 168', color: 0x5a5f78 }, { name: 'Aurora', sail: 'NOR 144', color: 0x5fb3e0 },
  { name: 'Saudade', sail: 'POR 118', color: 0xd65f94 }, { name: 'Libeccio', sail: 'ITA 127', color: 0x7a3f8f },
  { name: 'Oranje Wind', sail: 'NED 151', color: 0x9bbf3a },
];
const MINE = { sail: 'ITA 40', color: 0xe8743b };
/** Aspetto della barca della persona numero `i`: prende i colori rimasti liberi in fondo alla flotta. */
export const livery = (i) => (i ? { sail: RIVALS[FLEET - 1 - i].sail, color: RIVALS[FLEET - 1 - i].color } : MINE);
/** Colore della barca numero `i` del computer. */
export const rivalColor = (i) => RIVALS[i].color;
const PENALTY = { contact: 30, mark: 15, early: 20 };
const EARLY_RATE = 2; // secondi di penalità per ogni secondo di anticipo: rubare il via non conviene mai
const FEND = 0.9; // m/s di scarto quando ci si respinge da fermi
const HARD_HIT = 3200; // N·s oltre i quali l'attrezzatura si danneggia

export class Race {
  constructor({ courseId = 'bastone', plan = null, twd = 0, tws = 14, level = 'esperto', rivals = 4, seed = 11, current = { speed: 0, dir: 0 }, crew = [{ id: 'io', name: 'Tu' }], me = crew[0].id, countdown = 300, ship = class40, penalties = 'secondi' } = {}) {
    this.ship = ship; this.nose = ship.length / 2; const k = ship.length / 12.19; // spazi in proporzione alla barca
    this.free = courseId === 'libera';
    const others = this.free ? 0 : Math.max(0, Math.min(rivals, RIVALS.length, FLEET - crew.length));
    this.course = buildCourse(courseId, twd, crew.length + others, k, plan);
    this.referee = true; // chi decide i contatti: online lo fa solo chi ha aperto la sala
    this.turns = cleanPenalty(penalties) === 'giri'; // contatti e boe si scontano girando, l'anticipo resta in secondi
    this.umpire = new Umpire(this);
    this.calls = [];     // ultime decisioni, da trasmettere agli altri
    this.countdown = cleanCountdown(countdown); this.signals = this.free ? [] : signalsFor(this.countdown);
    this.clock = this.free ? 0 : -this.countdown;
    this.current = current;
    this.events = [];
    const random = rng(seed);
    // Boe e comitato sono corpi galleggianti: il percorso resta legato all'ancora, il contatto a dove stanno davvero.
    const { line: { pin, committee }, buoys, finish } = this.course;
    this.floats = this.free ? [] : [
      ...[...buoys, ...(finish.buoys ?? [])].map((m) => new Float(m, { radius: MARK_RADIUS, mark: m })),
      new Float(pin, { radius: MARK_RADIUS * 0.8, mass: 300, mark: { ...pin, name: 'Boa di partenza' } }),
      new Float(committee, { radius: 2.6, mass: 7000, slack: 2.5, heavy: true, mark: { ...committee, name: 'Barca comitato' } }),
    ];
    const { reef, headsail } = ship.sails.recommend(tws, 45);
    const rig = { reef, reefTarget: reef, headsail, headsailTarget: headsail, mainSheet: 14, headSheet: 12, heel: 12, ballast: 0 };
    const [lo, hi] = LEVELS[level].skill;
    const up = ship.polar.targets(tws);
    this.pace = Math.max(1.5, up.up.vmg * KN); // metri al secondo verso la linea
    this.entries = [];
    const total = crew.length + others, [rx, rz] = headingVec(twd + 90), [ux, uz] = headingVec(twd);
    // Posti in linea e in attesa: mescolati col seme, quindi uguali per tutti quelli che giocano insieme.
    const shuffle = (n) => { const list = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
    const slotOf = (n) => (total > 1 ? -0.74 + (1.66 * slots[n]) / (total - 1) : 0.3);
    const slots = shuffle(total), berths = shuffle(total);
    /** In attesa la flotta gira dietro la linea, su file sfalsate. Con un minuto solo è già lanciata, ognuno verso il suo posto. */
    const place = (n) => {
      if (this.free) return { x: rx * n * 45 * k, z: rz * n * 45 * k, heading: wrap360(twd - 70), speed: 5, twa: 70 };
      if (this.countdown <= 60) {
        const below = this.pace * this.countdown * 0.8 + 8, across = (this.course.line.half - this.ship.length) * slotOf(n) + below * Math.tan((up.up.twa * Math.PI) / 180);
        return { x: rx * across - ux * below, z: rz * across - uz * below, heading: wrap360(twd - up.up.twa), speed: up.up.speed * 0.6, twa: up.up.twa };
      }
      const row = berths[n] % 3, col = Math.floor(berths[n] / 3), side = row % 2 ? 1 : -1;
      const lateral = (col - Math.floor((total - 1) / 3) / 2) * 78 * k + row * 22 - 22, below = 130 + row * 62 * k;
      return { x: rx * lateral - ux * below, z: rz * lateral - uz * below, heading: wrap360(twd + 90 * side), speed: up.up.speed * 0.6, twa: -90 * side };
    };
    const add = (n, data, skill, light, startDelay, expert = false) => {
      const slot = slotOf(n);
      this.entries.push({
        ...data, slot, boat: new Boat({ spec: ship, light, ...place(n), ...rig, skill }), skipper: new Skipper({ slot, startDelay, minHold: 35 + random() * 50, patrol: 10 + random() * 60, turn: n / total, expert }),
        leg: 0, started: this.free, ocs: false, finished: false, time: null, penalty: 0, owed: 0, spin: 0, splits: [], lastContact: -1e9, lastMark: -1e9,
        remote: false, fresh: false, // online: governata altrove, e notizie recenti
      });
    };
    crew.forEach((c, i) => add(i, { id: c.id, name: c.name, human: true, player: c.id === me, ...livery(i) }, 1, c.id !== me, 3));
    RIVALS.slice(0, others).forEach((r, i) => add(crew.length + i, { id: `pc${i}`, player: me === `pc${i}`, ...r }, lo + (hi - lo) * random(), me !== `pc${i}`, level === 'esperto' ? -1.2 + random() * 1.1 : 2 + random() * (level === 'medio' ? 5 : 11), level === 'esperto'));
    // La barca di chi guarda sta sempre al primo posto dell'elenco.
    this.entries.sort((a, b) => (b.player ? 1 : 0) - (a.player ? 1 : 0));
  }
  get player() { return this.entries[0]; }
  emit(type, entry, data = {}) { this.events.push({ type, entry, ...data }); }
  drainEvents() { return this.events.splice(0); }

  /** Avanza la regata di dt dopo che tutte le barche si sono mosse. `before` = posizioni precedenti. */
  step(dt, before) {
    const previous = this.clock;
    this.clock += dt;
    if (this.free) return;
    if (previous < 0 && this.clock >= 0) this.#gun();
    for (const s of this.signals) if (previous < -s.at + 1e-6 && this.clock >= -s.at + 1e-6) this.emit('signal', null, { signal: s });
    this.entries.forEach((e, i) => { if (!e.finished && !(e.remote && e.fresh)) this.#progress(e, before[i]); });
    for (const e of this.entries) if (countTurn(e)) this.emit('turned', e, { left: e.owed });
    this.umpire.step(dt);
    this.#contacts();
  }

  #gun() {
    for (const e of this.entries) {
      if (e.remote && e.fresh) continue;
      const [hx, hz] = headingVec(e.boat.heading);
      const over = lineSide(this.course, e.boat.x + hx * this.nose, e.boat.z + hz * this.nose);
      if (over <= 0) continue;
      // In anticipo: niente rientro, si paga in secondi quanto prima si sarebbe dovuti passare.
      const early = Math.max(1, Math.round(over / this.pace)), seconds = PENALTY.early + EARLY_RATE * early;
      Object.assign(e, { ocs: true, started: true, startTime: 0 }); e.penalty += seconds;
      this.emit('ocs', e, { early, seconds });
    }
    this.emit('gun', null);
  }

  #progress(e, a) {
    const b = e.boat;
    if (this.clock < 0) return;
    if (!e.started) {
      if (crossesLine(this.course, a, b) === 1) { e.started = true; e.startTime = this.clock; this.emit('started', e); }
      return;
    }
    const mark = this.course.marks[e.leg];
    if (mark) {
      if (roundsMark(mark, a, b)) {
        e.leg++;
        e.splits.push(this.clock);
        this.emit('mark', e, { mark });
      }
    } else if (finishes(this.course, a, b)) {
      e.finished = true;
      e.undone = e.owed; e.penalty += e.owed * UNDONE; e.owed = 0; // i giri non fatti si pagano cari
      e.time = this.clock + e.penalty;
      this.emit('finish', e);
    }
  }

  #contacts() {
    const list = this.entries;
    for (let i = 0; i < list.length; i++) {
      for (const f of this.floats) this.#bump(list[i], f);
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j];
        if (!this.referee && i) break; // qui si risolvono solo gli urti della propria barca
        const hit = collideHulls(a.boat, b.boat);
        if (!hit) continue;
        // Fianco a fianco quasi ferme, gli equipaggi si respingono a braccia: così non restano incastrate.
        if (a.boat.speed < 3 && b.boat.speed < 3) for (const [e, k] of [[a, -FEND], [b, FEND]]) if (!(e.remote && e.fresh)) { e.boat.pushX += (hit.nx * k - e.boat.pushX) * 0.2; e.boat.pushZ += (hit.nz * k - e.boat.pushZ) * 0.2; }
        if (hit.impulse > 60) this.emit('hit', a, { other: b, impulse: hit.impulse, x: hit.x, z: hit.z });
        for (const e of [a, b]) if (hit.impulse > HARD_HIT && !(e.remote && e.fresh)) e.boat.damage = Math.min(0.6, e.boat.damage + (hit.impulse - HARD_HIT) / 90000);
        if (!this.referee || a.finished || b.finished || this.clock - Math.max(a.lastContact, b.lastContact) < 15) continue;
        a.lastContact = b.lastContact = this.clock;
        const { entry: guilty, rule } = this.umpire.judge(a, b);
        this.sentence(guilty, guilty === a ? b : a, rule, this.clock >= 0 ? PENALTY.contact : 0);
      }
    }
  }
  /** Decisione su un contatto. La penalità la segna solo chi governa davvero la barca in torto. */
  sentence(guilty, other, rule, seconds, n = null) {
    const turns = this.turns && seconds > 0 ? TURNS.contact : 0;
    if (!(guilty.remote && guilty.fresh)) { if (turns) guilty.owed += turns; else guilty.penalty += seconds; }
    // Anche chi la riceve la ricorda: se domani guida lui, il conto prosegue da lì.
    if (this.referee || n) { this.calls.push({ n: n ?? (this.calls.at(-1)?.n ?? 0) + 1, who: guilty.id, other: other.id, rule, seconds }); if (this.calls.length > 6) this.calls.shift(); }
    this.emit('contact', guilty, { other, rule, seconds: turns ? 0 : seconds, turns });
  }
  #bump(e, f) {
    const hit = f.collide(e.boat);
    if (!hit) return;
    if (hit.impulse > 30) this.emit('hit', e, { float: f, impulse: hit.impulse, x: hit.x, z: hit.z });
    if (e.finished || this.clock < 0 || this.clock - e.lastMark < 20 || (e.remote && e.fresh)) return;
    e.lastMark = this.clock;
    if (this.turns) e.owed += TURNS.mark; else e.penalty += PENALTY.mark;
    this.emit('touch', e, { mark: f.mark, seconds: this.turns ? 0 : PENALTY.mark, turns: this.turns ? TURNS.mark : 0 });
  }

  /** Prima del via: metri dalla prua alla linea e secondi per raggiungerla alla velocità di adesso (null se non ci si avvicina). */
  toLine(e) {
    const b = e.boat, [hx, hz] = headingVec(b.heading), [vx, vz] = headingVec(b.cog);
    const gap = -lineSide(this.course, b.x + hx * this.nose, b.z + hz * this.nose), closing = lineSide(this.course, vx, vz) * b.sog * KN;
    return { gap, time: gap <= 0 ? 0 : closing > 0.25 ? gap / closing : null };
  }

  /** Metri mancanti all'arrivo lungo il percorso. */
  remaining(e) {
    if (e.finished) return 0;
    let { x, z } = e.boat, total = 0;
    for (const m of this.course.marks.slice(e.leg)) { total += distance(x, z, m.x, m.z); x = m.x; z = m.z; }
    const { finish } = this.course;
    return total + distance(x, z, finish.x, finish.z) + (e.started ? 0 : 1);
  }

  /** Classifica: prima gli arrivati per tempo corretto, poi gli altri per distanza residua. */
  standings() {
    return [...this.entries].sort((a, b) => {
      if (!!a.out !== !!b.out) return a.out ? 1 : -1; // chi si è ritirato sta in fondo
      if (a.finished && b.finished) return a.time - b.time;
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      return (this.remaining(a) + (a.penalty + a.owed * 30) * 3) - (this.remaining(b) + (b.penalty + b.owed * 30) * 3);
    }).map((entry, i) => ({ entry, place: i + 1 }));
  }
}

