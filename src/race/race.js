/** Regata: conto alla rovescia, partenza anticipata, boe, penalità, arrivi e classifica. */
import { KN, distance, headingVec, rng, wrap360 } from '../core/math.js';
import { Boat } from '../sim/boat.js';
import { recommendedPlan } from '../sim/sails.js';
import { vmgTargets } from '../sim/polars.js';
import { collideHulls, Float } from '../sim/bodies.js';
import { MARK_RADIUS, buildCourse, crossesLine, lineSide, roundsMark } from './course.js';
import { Skipper } from './skipper.js';
import { keepClear } from './rules.js';

export const COUNTDOWN = 90;
export const LEVELS = {
  facile: { name: 'Facile', skill: [0.84, 0.9] },
  medio: { name: 'Medio', skill: [0.91, 0.965] },
  esperto: { name: 'Esperto', skill: [0.97, 1] },
};
const RIVALS = [
  { name: 'Maestrale', sail: 'ITA 112', color: 0x1f6f8b }, { name: 'Vent Debout', sail: 'FRA 87', color: 0xc8452f },
  { name: 'Nordlicht', sail: 'GER 154', color: 0x3f7f4f }, { name: 'Cabo Norte', sail: 'ESP 131', color: 0xd9a21b },
  { name: 'Grey Heron', sail: 'GBR 168', color: 0x5a5f78 },
];
const PENALTY = { contact: 30, mark: 15 };
const HARD_HIT = 3200; // N·s oltre i quali l'attrezzatura si danneggia

export class Race {
  constructor({ courseId = 'bastone', twd = 0, tws = 14, level = 'medio', rivals = 4, seed = 11, current = { speed: 0, dir: 0 } } = {}) {
    this.course = buildCourse(courseId, twd);
    this.free = courseId === 'libera';
    this.clock = this.free ? 0 : -COUNTDOWN;
    this.current = current;
    this.events = [];
    const random = rng(seed);
    // Boe e comitato sono corpi galleggianti: il percorso resta legato all'ancora, il contatto a dove stanno davvero.
    const { pin, committee } = this.course.line;
    this.floats = this.free ? [] : [
      ...this.course.marks.map((m) => new Float(m, { radius: MARK_RADIUS, mark: m })),
      new Float(pin, { radius: MARK_RADIUS * 0.8, mass: 300, mark: { ...pin, name: 'Boa di partenza' } }),
      new Float(committee, { radius: 2.6, mass: 7000, slack: 2.5, heavy: true, mark: { ...committee, name: 'Barca comitato' } }),
    ];
    const { reef, headsail } = recommendedPlan(tws, 45);
    const rig = { reef, reefTarget: reef, headsail, headsailTarget: headsail, mainSheet: 14, headSheet: 12, heel: 12, ballast: 0 };
    const [lo, hi] = LEVELS[level].skill;
    const up = vmgTargets(tws);
    this.entries = [];
    const slots = [-0.75, 0.55, -0.25, 0.85, 0.15];
    const run = up.up.vmg * KN; // metri al secondo verso la linea
    const add = (data, boat, skipper = null) => this.entries.push({
      ...data, boat, skipper, leg: 0, started: this.free, ocs: false, finished: false, time: null, penalty: 0, splits: [], lastContact: -1e9, lastMark: -1e9,
    });
    const place = (slot, below) => {
      const [rx, rz] = headingVec(twd + 90), [ux, uz] = headingVec(twd);
      const lateral = 80 * slot + below * Math.tan((up.up.twa * Math.PI) / 180);
      return { x: rx * lateral - ux * below, z: rz * lateral - uz * below, heading: wrap360(twd - up.up.twa), speed: up.up.speed * 0.7, twa: up.up.twa };
    };
    const player = this.free
      ? { x: 0, z: 0, heading: wrap360(twd - 70), speed: 5, twa: 70 }
      : place(0.35, run * 74);
    add({ name: 'Tu', sail: 'ITA 40', color: 0xe8743b, player: true }, new Boat({ ...player, ...rig }));
    if (!this.free) {
      RIVALS.slice(0, rivals).forEach((r, i) => {
        const boat = new Boat({ light: true, ...place(slots[i], run * (60 + random() * 12)), ...rig, skill: lo + (hi - lo) * random() });
        add(r, boat, new Skipper({ slot: slots[i], startDelay: 1 + random() * (level === 'esperto' ? 2 : 6), minHold: 35 + random() * 50 }));
      });
    }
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
    this.entries.forEach((e, i) => { if (!e.finished) this.#progress(e, before[i]); });
    this.#contacts();
  }

  #gun() {
    for (const e of this.entries) {
      const [hx, hz] = headingVec(e.boat.heading);
      e.ocs = lineSide(this.course, e.boat.x + hx * 6.1, e.boat.z + hz * 6.1) > 0;
      if (e.ocs) this.emit('ocs', e);
    }
    this.emit('gun', null);
  }

  #progress(e, a) {
    const b = e.boat;
    if (this.clock < 0) return;
    if (!e.started) {
      if (e.ocs) {
        if (lineSide(this.course, b.x, b.z) < -6.5) { e.ocs = false; this.emit('ocsClear', e); }
        return;
      }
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
    } else if (crossesLine(this.course, a, b) === -1) {
      e.finished = true;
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
        const hit = collideHulls(a.boat, b.boat);
        if (!hit) continue;
        if (hit.impulse > 60) this.emit('hit', a, { other: b, impulse: hit.impulse, x: hit.x, z: hit.z });
        for (const e of [a, b]) if (hit.impulse > HARD_HIT) e.boat.damage = Math.min(0.6, e.boat.damage + (hit.impulse - HARD_HIT) / 90000);
        if (a.finished || b.finished || this.clock - Math.max(a.lastContact, b.lastContact) < 15) continue;
        a.lastContact = b.lastContact = this.clock;
        const duty = keepClear(a.boat, b.boat);
        const guilty = duty.boat === a.boat ? a : b;
        if (this.clock >= 0) guilty.penalty += PENALTY.contact;
        this.emit('contact', guilty, { other: guilty === a ? b : a, rule: duty.rule, seconds: this.clock >= 0 ? PENALTY.contact : 0 });
      }
    }
  }
  #bump(e, f) {
    const hit = f.collide(e.boat);
    if (!hit) return;
    if (hit.impulse > 30) this.emit('hit', e, { float: f, impulse: hit.impulse, x: hit.x, z: hit.z });
    if (e.finished || this.clock < 0 || this.clock - e.lastMark < 20) return;
    e.lastMark = this.clock;
    e.penalty += PENALTY.mark;
    this.emit('touch', e, { mark: f.mark, seconds: PENALTY.mark });
  }

  /** Metri mancanti all'arrivo lungo il percorso. */
  remaining(e) {
    if (e.finished) return 0;
    let { x, z } = e.boat, total = 0;
    for (const m of this.course.marks.slice(e.leg)) { total += distance(x, z, m.x, m.z); x = m.x; z = m.z; }
    return total + distance(x, z, 0, 0) + (e.started ? 0 : 1);
  }

  /** Classifica: prima gli arrivati per tempo corretto, poi gli altri per distanza residua. */
  standings() {
    return [...this.entries].sort((a, b) => {
      if (a.finished && b.finished) return a.time - b.time;
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      return (this.remaining(a) + a.penalty * 3) - (this.remaining(b) + b.penalty * 3);
    }).map((entry, i) => ({ entry, place: i + 1 }));
  }
}

