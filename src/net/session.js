/**
 * Sala fra amici. Ogni giocatore governa la propria barca sul proprio dispositivo e ne trasmette lo stato.
 * Chi apre la sala fa da comitato: sceglie percorso e vento, tiene l'orologio, governa le barche del computer
 * e giudica i contatti. Vento e onde nascono da un seme comune, quindi sono identici per tutti senza trasmetterli.
 * Se qualcuno perde la linea la sua barca prosegue col pilota; quando rientra la riprende dov'è.
 */
import { COURSES } from '../race/course.js';
import { FLEET, LEVELS } from '../race/race.js';
import { apply, check, pack } from './snapshot.js';

const MINE_EVERY = 0.1, HOST_EVERY = 0.2, PING_EVERY = 1; // secondi
const STALE = 3;       // senza notizie da tanto, la barca passa al pilota
const HOST_LOST = 12;  // senza comitato da tanto, ognuno giudica da sé
const MAX_NAME = 14;

export const cleanName = (v, fallback = 'Ospite') => String(v ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME) || fallback;
const num = (v, lo, hi, fallback) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback);
const r3 = (v) => (Number.isFinite(v) ? Math.round(v * 1000) / 1000 : undefined);

/** Condizioni della regata ridotte ai soli numeri che servono, dentro limiti sensati. */
export function cleanConditions(c = {}) {
  const tws = num(c.tws, 4, 45, 14), out = { tws, twd: num(c.twd, 0, 360, 0), gust: num(c.gust, tws, 70, tws * 1.25), shift: num(c.shift, 0, 20, 6) };
  for (const [key, lo, hi] of [['hs', 0, 12], ['tp', 1, 20], ['waveFrom', -360, 720], ['fetch', 1, 2000], ['currentSpeed', 0, 5], ['currentDir', -360, 720], ['cover', 0, 1]]) if (Number.isFinite(c[key])) out[key] = num(c[key], lo, hi);
  if (Number.isFinite(c.swell?.hs)) out.swell = { hs: num(c.swell.hs, 0, 8), tp: num(c.swell.tp, 3, 22, 8), from: num(c.swell.from, -360, 720, 0) };
  for (const k of Object.keys(out)) if (k !== 'swell') out[k] = r3(out[k]);
  if (out.swell) for (const k of Object.keys(out.swell)) out.swell[k] = r3(out.swell[k]);
  return out;
}
/** Programma della regata arrivato dalla rete: null se non è utilizzabile. */
export function cleanRace(r) {
  if (!r || !COURSES[r.courseId] || !Array.isArray(r.crew) || !r.crew.length) return null;
  const crew = r.crew.slice(0, FLEET).map((c) => ({ id: String(c?.id ?? '').slice(0, 24), name: cleanName(c?.name) }));
  return { no: num(r.no, 1, 1e15, 1), seed: Math.round(num(r.seed, 1, 1e7, 1)), courseId: r.courseId, level: LEVELS[r.level] ? r.level : 'medio', rivals: Math.round(num(r.rivals, 0, FLEET, 0)), daytime: String(r.daytime ?? 'giorno').slice(0, 12), conditions: cleanConditions(r.conditions), crew };
}

export class Session {
  constructor(transport, { pid, name, now = () => performance.now() / 1000 }) {
    Object.assign(this, { transport, pid, now, name: cleanName(name), hosting: false, phase: 'lobby', crew: [], cfg: null, race: null, world: null, people: new Map() });
    this.onChange = this.onRace = this.onLobby = this.onNotice = this.onEnd = () => {};
    transport.onState = (id, state) => this.#hear(id, state);
    transport.onLeave = (id) => this.#leave(id);
    transport.onDown = () => { this.down = true; this.onNotice('Linea caduta: provo a rientrare', true); this.onChange(); };
    transport.onUp = () => { this.down = false; this.onNotice('Di nuovo in linea'); this.onChange(); };
    transport.onError = (text) => this.#end(text);
  }
  async host() {
    this.code = await this.transport.host(); this.hosting = true;
    this.transport.publish({ host: 1, pid: this.pid, name: this.name, phase: 'lobby' });
    this.#roster(); return this.code;
  }
  async join(code) {
    this.transport.publish({ pid: this.pid, name: this.name });
    await this.transport.join(code); this.code = code;
    this.transport.publish({ pid: this.pid, name: this.name }); // la stanza accetta lo stato solo dopo l'ingresso
    await new Promise((resolve, reject) => {
      const t0 = this.now(), timer = setInterval(() => {
        if (this.boss) { clearInterval(timer); resolve(); } else if (this.now() - t0 > 8 || this.ended) { clearInterval(timer); this.close(); reject(new Error('La sala non risponde.')); }
      }, 100);
    });
  }
  get boss() { return this.hosting ? null : this.people.get(this.bossId)?.state ?? null; }
  get hostName() { return this.crew[0]?.name ?? ''; }

  /* ---- sala ---- */
  #roster() {
    const list = [{ id: this.pid, name: this.name }];
    for (const p of this.people.values()) if (p.state.pid && list.length < FLEET && !list.some((c) => c.id === p.state.pid)) list.push({ id: p.state.pid, name: cleanName(p.state.name) });
    if (JSON.stringify(list) === JSON.stringify(this.crew)) return;
    this.crew = list; this.transport.publish({ crew: list }); this.onChange();
  }
  /** Scelte del comitato, mostrate agli ospiti in attesa. */
  setConfig(cfg) { this.cfg = cfg; if (this.hosting && this.phase === 'lobby') this.transport.publish({ cfg: { ...cfg, conditions: cleanConditions(cfg.conditions) } }); }
  start(spec) {
    const race = cleanRace({ ...spec, no: this.lastNo = Math.max(Date.now(), (this.lastNo ?? 0) + 1), crew: this.crew });
    this.phase = 'race'; this.race = race; this.zero = this.now();
    this.transport.publish({ phase: 'race', race, cfg: null, t: 0, b: null, calls: null });
    this.onRace(race);
  }
  backToLobby() {
    this.phase = 'lobby'; this.race = null; this.world = null;
    this.transport.publish({ phase: 'lobby', race: null, t: null, b: null, calls: null, s: null });
    if (this.cfg) this.setConfig(this.cfg);
    this.onLobby();
  }
  close() {
    if (this.ended) return;
    this.ended = true;
    if (this.hosting) this.transport.publish({ bye: 1 });
    setTimeout(() => this.transport.close(), this.hosting ? 250 : 0);
  }
  #end(text) { if (this.ended) return; this.close(); this.onEnd(text); }

  /* ---- in ascolto ---- */
  #hear(id, state) {
    if (this.ended || !state || typeof state !== 'object') return;
    const known = this.people.get(id), p = known ?? { news: -1e9 };
    p.state = state; p.at = this.now(); this.people.set(id, p);
    if (state.ping !== p.ping) { p.ping = state.ping; p.pingAt = p.at; }
    if (this.hosting) { if (state.pid && (!known || p.pid !== state.pid || p.name !== state.name)) { p.pid = state.pid; p.name = state.name; this.#roster(); } } else if (state.host) this.#boss(id, state, p);
    if (this.world) this.#boat(state.pid, state.s, p);
  }
  #leave(id) {
    const p = this.people.get(id); if (!p) return;
    this.people.delete(id);
    if (this.hosting) { const name = cleanName(p.state.name); this.#roster(); this.onNotice(this.phase === 'race' ? `${name} si è scollegato: la sua barca va col pilota` : `${name} è uscito`); } else if (id === this.bossId) this.onNotice('Il comitato si è scollegato', true);
  }
  /** Notizie da chi ospita: sala, orologio, barche del computer, decisioni. */
  #boss(id, s, p) {
    this.bossId = id;
    if (s.bye) { this.#end(`${this.hostName || 'Chi ospita'} ha chiuso la sala.`); return; }
    if (Number.isFinite(s.t) && s.t !== this.lastT) {
      this.lastT = s.t; this.hostNews = p.at;
      const e = s.echo?.[this.pid];
      if (Array.isArray(e) && e[0] !== this.lastEcho && Number.isFinite(e[0] + e[1])) { this.lastEcho = e[0]; const rtt = p.at - e[0] - e[1]; if (rtt >= 0 && rtt < 5) { this.rtt = rtt; this.best = Math.min(rtt, (this.best ?? rtt) + 0.004); } }
      const offset = s.t + (this.rtt ?? 0.08) / 2 - p.at, gap = offset - (this.offset ?? 1e9);
      // I messaggi più rapidi dicono meglio l'ora: gli altri contano poco.
      if (Math.abs(gap) > 0.6) this.offset = offset; else this.offset += gap * ((this.rtt ?? 1) < (this.best ?? 0) * 1.5 + 0.01 ? 0.15 : 0.03);
    }
    const crew = Array.isArray(s.crew) ? s.crew : [], key = JSON.stringify([crew, s.cfg, s.phase, s.race?.no]);
    if (key !== this.seen) {
      this.seen = key;
      this.crew = crew.slice(0, FLEET).map((c) => ({ id: String(c?.id ?? ''), name: cleanName(c?.name) }));
      this.cfg = s.cfg && COURSES[s.cfg.courseId] ? { courseId: s.cfg.courseId, rivals: num(s.cfg.rivals, 0, FLEET, 0), conditions: cleanConditions(s.cfg.conditions) } : null;
      const race = s.phase === 'race' ? cleanRace(s.race) : null;
      if (race && race.no > (this.lastNo ?? 0) && Number.isFinite(s.t)) {
        this.lastNo = race.no; this.race = race; this.late = !race.crew.some((c) => c.id === this.pid);
        if (!this.late) { this.phase = 'race'; this.lastCall = s.t < 5 ? 0 : s.calls?.at?.(-1)?.n ?? 0; this.onRace(race); }
      } else if (!race && this.race) { const wasIn = this.phase === 'race'; this.race = null; this.phase = 'lobby'; this.late = false; this.world = null; this.transport.publish({ s: null }); if (wasIn) this.onLobby(); }
      this.onChange();
    }
    const { world } = this;
    if (!world || !s.b || typeof s.b !== 'object') return;
    for (const e of world.race.entries) if (!e.player && (!e.owner || this.now() - e.owner > STALE)) this.#put(e, s.b[e.id], false);
    for (const c of Array.isArray(s.calls) ? s.calls : []) {
      if (!(c?.n > this.lastCall)) continue;
      this.lastCall = c.n;
      const who = world.race.entries.find((e) => e.id === c.who), other = world.race.entries.find((e) => e.id === c.other);
      if (who && other && who !== other) world.race.sentence(who, other, String(c.rule ?? '').slice(0, 40), num(c.seconds, 0, 60, 0));
    }
  }
  #boat(pid, data, p) {
    const entry = pid && this.world.race.entries.find((e) => e.id === pid);
    if (entry && !entry.player && data && this.#put(entry, data, true)) p.news = this.now();
  }
  #put(entry, raw, owner) {
    const last = entry.lastSnap ?? -1;
    if (!raw || raw[0] === last) return false;
    const data = check(raw);
    if (!data || (data[0] < last && last - data[0] < 5)) return false;
    apply(entry, data, this.time, this.world.race.course.marks.length, !entry.heard);
    entry.lastSnap = data[0]; entry.heard = this.now(); entry.remote = entry.fresh = true;
    if (owner) entry.owner = entry.heard;
    return true;
  }

  /* ---- in regata ---- */
  /** Istante comune della regata, in secondi. */
  get time() { return Math.max(0, this.hosting ? this.now() - this.zero : this.now() + (this.offset ?? 0)); }
  /** Collega il mondo appena creato. Chi rientra ritrova la propria barca dove l'ha lasciata il pilota. */
  bind(world) {
    this.world = world; this.sent = { mine: -1, host: -1, ping: -1 };
    world.race.referee = this.hosting;
    const back = !this.hosting && this.time > 8 && check(this.boss?.b?.[this.pid]);
    if (back) { world.advanceTo(this.time); apply(world.race.player, back, this.time, world.race.course.marks.length, true); world.race.player.fix = null; }
    for (const p of this.people.values()) this.#boat(p.state.pid, p.state.s, p);
    return !!back;
  }
  /** Da chiamare a ogni fotogramma, e ogni tanto anche con la pagina in secondo piano. */
  step() {
    const { world, transport } = this;
    if (!world || this.ended) return;
    const now = this.now(), { race } = world;
    for (const e of race.entries) if (!e.player) e.fresh = e.remote && now - (e.heard ?? -1e9) < STALE;
    if (!this.hosting) race.referee = now - (this.hostNews ?? now) > HOST_LOST;
    world.advanceTo(this.time);
    const patch = {};
    if (now - this.sent.mine >= MINE_EVERY) { this.sent.mine = now; patch.s = pack(race.player, world.time); }
    if (!this.hosting && now - this.sent.ping >= PING_EVERY) { this.sent.ping = now; patch.ping = r3(now); }
    if (this.hosting && now - this.sent.host >= HOST_EVERY) {
      this.sent.host = now;
      patch.t = r3(this.time);
      patch.b = Object.fromEntries(race.entries.filter((e) => !e.player && !e.fresh).map((e) => [e.id, pack(e, world.time)]));
      patch.echo = Object.fromEntries([...this.people.values()].filter((p) => Number.isFinite(p.ping) && now - p.pingAt < 5).map((p) => [p.state.pid, [p.ping, r3(now - p.pingAt)]]));
      const n = race.calls.at(-1)?.n ?? 0;
      if (n !== this.told) { this.told = n; patch.calls = race.calls; }
    }
    if (Object.keys(patch).length) transport.publish(patch);
  }
}
