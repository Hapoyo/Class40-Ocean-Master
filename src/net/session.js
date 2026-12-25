/**
 * Sala fra amici. Ogni giocatore governa la propria barca sul proprio dispositivo e ne trasmette lo stato a tutti.
 * Uno fa da comitato: sceglie percorso e vento, tiene l'orologio, governa le barche del computer e giudica i contatti.
 * Vento e onde nascono da un seme comune, quindi sono identici per tutti senza trasmetterli.
 * Il comitato può cambiare in ogni momento: se esce o sparisce, il primo dell'elenco prende il suo posto e tutto continua,
 * in sala come in regata. `term` cresce a ogni passaggio: fra due che guidano vale il più recente.
 * Chi perde la linea ritrova la barca dove l'ha portata il pilota; chi arriva tardi prende una barca del computer.
 */
import { cleanBoat } from '../boats/index.js';
import { cleanPlace } from '../geo/geo.js';
import { COURSES, cleanPlan } from '../race/course.js';
import { FLEET, LEVELS, cleanCountdown } from '../race/race.js';
import { RACES, cleanSeries, over, round } from '../race/series.js';
import { cleanPenalty } from '../race/turns.js';
import { VERSION, cleanVersion } from '../services/version.js';
import { failure } from './transport.js';
import { apply, check, pack } from './snapshot.js';

const MINE_NEAR = 0.1, MINE_FAR = 0.22, HOST_EVERY = 0.25, PING_EVERY = 1; // secondi
const CLOSE = 140;     // m: con un altro giocatore così vicino si trasmette più spesso
const STALE = 3;       // senza notizie da tanto, la barca passa al pilota
const HOST_LOST = 7;   // in regata, senza comitato da tanto, la guida passa di mano
const START_LOST = 16; // appena lanciata la regata ogni dispositivo può fermarsi qualche secondo a preparare la scena
const OWNER_WAIT = 14; // in una sala privata si aspetta un po' di più: chi l'ha aperta magari sta mandando il codice
const TURN = 2.5;      // s fra un candidato alla guida e il successivo
const AWAY = 180;      // quanto si tiene il posto in sala a chi si è allontanato
const PATIENCE = 600;  // quanto si aspetta in una sala privata ancora vuota
const MAX_NAME = 14;

export const cleanName = (v, fallback = 'Ospite') => String(v ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME) || fallback;
const num = (v, lo, hi, fallback) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback);
const r3 = (v) => (Number.isFinite(v) ? Math.round(v * 1000) / 1000 : undefined);
const pause = (ms) => new Promise((r) => { setTimeout(r, ms); });

/** Condizioni della regata ridotte ai soli numeri che servono, dentro limiti sensati. */
export function cleanConditions(c = {}) {
  const tws = num(c.tws, 4, 45, 14), out = { tws, twd: num(c.twd, 0, 360, 0), gust: num(c.gust, tws, 70, tws * 1.25), shift: num(c.shift, 0, 20, 6) };
  for (const [key, lo, hi] of [['hs', 0, 12], ['tp', 1, 20], ['waveFrom', -360, 720], ['fetch', 1, 2000], ['currentSpeed', 0, 5], ['currentDir', -360, 720], ['cover', 0, 1]]) if (Number.isFinite(c[key])) out[key] = num(c[key], lo, hi);
  if (Number.isFinite(c.swell?.hs)) out.swell = { hs: num(c.swell.hs, 0, 8), tp: num(c.swell.tp, 3, 22, 8), from: num(c.swell.from, -360, 720, 0) };
  for (const k of Object.keys(out)) if (k !== 'swell') out[k] = r3(out[k]);
  if (out.swell) for (const k of Object.keys(out.swell)) out.swell[k] = r3(out.swell[k]);
  return out;
}
/** Percorso, posto e campionato arrivati dalla rete. Null se il percorso non si può correre. */
function cleanField(r) {
  const series = cleanSeries(r?.series), leg = series && !over(series) ? round(series).plan : null, plan = r?.courseId === 'mio' ? cleanPlan(r.plan ?? leg) : null;
  if (!COURSES[r?.courseId] || (r.courseId === 'mio' && !plan)) return null;
  const shift = Array.isArray(r.shift) && r.shift.every(Number.isFinite) && r.shift.length === 2 ? r.shift.map((v) => Math.min(2e4, Math.max(-2e4, v))) : [0, 0];
  return { courseId: r.courseId, plan, place: cleanPlace(r.place), shift, series };
}
/** Le stesse cose da trasmettere: il percorso disegnato che sta già nel campionato non si ripete, perché le stanze hanno poco posto. */
const lean = ({ plan, ...rest }) => (plan && !(rest.series && !over(rest.series) && round(rest.series).plan?.id === plan.id) ? { plan, ...rest } : rest);
/** Programma della regata arrivato dalla rete: null se non è utilizzabile. */
export function cleanRace(r) {
  const ground = cleanField(r);
  if (!ground || !Array.isArray(r.crew) || !r.crew.length) return null;
  const crew = r.crew.slice(0, FLEET).map((c) => ({ id: String(c?.id ?? '').slice(0, 24), name: cleanName(c?.name) }));
  const seats = {};
  for (const [pid, v] of Object.entries(r.seats ?? {}).slice(0, FLEET)) if (/^pc\d$/.test(v?.id)) seats[String(pid).slice(0, 24)] = { id: v.id, name: cleanName(v.name) };
  return { no: num(r.no, 1, 1e15, 1), seed: Math.round(num(r.seed, 1, 1e7, 1)), ...ground, level: LEVELS[r.level] ? r.level : 'esperto', rivals: Math.round(num(r.rivals, 0, FLEET, 0)), daytime: String(r.daytime ?? 'giorno').slice(0, 12), conditions: cleanConditions(r.conditions), countdown: cleanCountdown(r.countdown), penalties: cleanPenalty(r.penalties), boat: cleanBoat(r.boat), crew, seats };
}

export class Session {
  constructor(transport, { pid, name, open = false, now = () => Date.now() / 1000 }) {
    Object.assign(this, { transport, pid, now, open, order: [], blocked: new Set(), name: cleanName(name), hosting: false, term: 0, owner: null, phase: 'lobby', crew: [], cfg: null, race: null, world: null, people: new Map(), strangers: [], down: 0 });
    this.onChange = this.onRace = this.onLobby = this.onNotice = this.onEnd = this.onWait = this.onLead = () => {};
    transport.onState = (id, state) => this.#hear(id, state);
    transport.onLeave = (id) => this.#leave(id);
    transport.onDown = () => { this.down = this.now(); this.onNotice('Linea caduta: provo a rientrare', true); this.onChange(); };
    transport.onUp = () => { this.down = 0; this.upAt = this.now(); this.onNotice('Di nuovo in linea'); this.onChange(); };
    transport.onTaken = () => this.#end('', 'taken');
    transport.onStrangers = (list) => { this.strangers = list; this.onChange(); };
  }
  /**
   * Entra nella sala `code`. Se qualcuno la guida ci si accoda, altrimenti la si guida se `lead` lo permette, e se no si aspetta.
   * `owner`: di chi è la sala privata. `saved`: quanto ricordato prima di una ricarica.
   */
  async enter(code, { lead = this.open, owner = null, saved = null } = {}) {
    this.code = code; this.saved = saved; this.lastNo = saved?.lastNo; this.order = Array.isArray(saved?.order) ? saved.order.slice(0, FLEET) : [];
    this.transport.publish({ pid: this.pid, name: this.name, v: VERSION });
    await this.transport.open(code);
    const t0 = this.now(), settle = (this.transport.settle ?? 0) / 1000;
    for (let told = false; !this.boss; await pause(80)) {
      if (this.ended) throw failure('closed', '');
      const waited = this.now() - t0;
      if (waited < settle) continue;
      // Due persone che aprono insieme una sala vuota: comincia la prima in ordine di nome, l'altra la trova aperta.
      const first = ![...this.people.values()].some((p) => p.state.pid < this.pid);
      if (lead && (first || waited > settle + 3)) { this.#lead({ owner: this.open ? null : owner ?? this.pid, saved }); break; }
      if (!lead && !told) { told = true; this.onWait(); }
      if (waited > PATIENCE) { this.close(); throw failure('timeout', 'La sala è rimasta vuota.'); }
    }
    return this.code;
  }
  get boss() { const p = this.hosting ? null : this.people.get(this.bossId); return p && !p.away ? p.state : null; }
  get hostName() { return this.crew[0]?.name ?? ''; }
  /** Versione del gioco di una persona in sala: null se è di prima che lo si dicesse, `undefined` se non si sa ancora. */
  versionOf(pid) {
    if (pid === this.pid) return VERSION;
    const p = [...this.people.values()].find((q) => q.state.pid === pid && !q.away); return p && cleanVersion(p.state.v);
  }
  /** Persone in sala adesso, io compreso. */
  get present() { return this.crew.filter((c) => !c.away).length; }

  /* ---- guida ---- */
  /** Prende la guida: la sala, e la regata se ce n'è una, continuano da dove sono. */
  #lead({ owner = this.owner, saved = null } = {}) {
    const time = this.world ? this.time : null, before = this.crew.map((c) => c.id);
    this.hosting = true; this.term++; this.bossId = null; this.owner = owner;
    if (time !== null) this.zero = this.now() - time;
    if (before.length) this.order = [...before.filter((id) => id !== this.pid)];
    const resumed = time === null && this.#resume(saved), racing = this.phase === 'race' && this.race;
    // Le scelte di chi guidava prima si prendono adesso: fra un attimo il menu comincia a trasmettere quelle di chi guida.
    const cfg = saved?.host ? null : racing ? { ...racing, races: racing.series?.of ?? 1 } : this.cfg;
    this.crew = [];
    // Tutto in un solo messaggio: chi era in regata non deve credere, nemmeno per un attimo, di essere tornato in sala.
    this.transport.publish({ host: this.term, owner, pid: this.pid, name: this.name, phase: this.phase, give: null, cfg: null, ...(racing && { race: lean(this.race), t: r3(this.time), calls: this.world?.race.calls.slice(-6) ?? saved?.calls ?? null }) });
    if (this.world) { this.world.race.referee = true; this.sent.host = -1; }
    this.#roster(); this.onLead(cfg); if (this.cfg) this.setConfig(this.cfg); this.tend();
    if (resumed) this.onRace(this.#mine(this.race));
    this.onChange();
  }
  /** C'è qualcuno che guida con più diritto: torno fra i partecipanti, senza uscire dalla regata. */
  #yield(id) {
    this.hosting = false; this.seen = null; this.offset = undefined; this.bossId = id; this.hostNews = this.now(); this.transport.announce(null);
    if (this.world && this.zero !== undefined) this.offset = -this.zero;
    this.transport.publish({ host: null, owner: null, give: null, crew: null, cfg: null, phase: null, race: null, t: null, b: null, calls: null, echo: null, out: null });
  }
  /** Chi guida non si sente più: dopo un'attesa che dipende dal posto in elenco, tocca a me. */
  #succeed() {
    if (this.hosting || this.ended || this.down || !this.bossId || this.late || !this.crew.length) return;
    const now = this.now(), slept = now - (this.looked ?? now) > 2.5; this.looked = now;
    if (slept) { this.upAt = now; this.lostAt = 0; return; } // ero fermo io (pagina sospesa o dispositivo lento): prima si ascolta
    const p = this.people.get(this.bossId), racing = this.phase === 'race' && this.world;
    const quiet = racing ? now - Math.max(this.hostNews ?? 0, this.upAt ?? 0) > (this.time < 20 ? START_LOST : HOST_LOST) : false, gone = !p || p.away || p.state.bye;
    if (!quiet && !gone) { this.lostAt = 0; return; }
    this.lostAt ||= now;
    const left = !p || p.state.bye, patience = left || racing || this.open ? 0 : OWNER_WAIT;
    const alive = this.crew.slice(1).filter((c) => c.id === this.pid || [...this.people.values()].some((q) => q.state.pid === c.id && !q.away && !q.state.bye)), rank = Math.max(0, alive.findIndex((c) => c.id === this.pid));
    if (now - this.lostAt < patience + rank * TURN) return;
    const name = this.hostName; this.lostAt = 0;
    this.term = Math.max(this.term, this.bossTerm ?? 0);
    this.#lead(); this.onNotice(`${name || 'Chi guidava'} ha lasciato la guida: ora tocca a te`, true);
  }

  /* ---- sala ---- */
  #roster() {
    const list = [{ id: this.pid, name: this.name }], people = [...this.people.values()].filter((p) => p.state.pid && !p.state.bye && !this.blocked.has(p.state.pid));
    for (const p of people) if (!this.order.includes(p.state.pid)) this.order.push(p.state.pid);
    for (const pid of this.order) {
      const same = people.filter((p) => p.state.pid === pid), p = same.find((x) => !x.away) ?? same[0];
      if (p && pid !== this.pid && list.length < FLEET) list.push({ id: pid, name: cleanName(p.state.name), ...(p.away && { away: 1 }) });
    }
    if (JSON.stringify(list) === JSON.stringify(this.crew)) return;
    this.crew = list; this.transport.publish({ crew: list }); this.onChange();
  }
  /** Una volta al secondo, anche in attesa: posti da liberare, riassunto per l'elenco, guida scomparsa. */
  tend() {
    if (this.ended) return;
    const now = this.now();
    if (!this.hosting) { this.#succeed(); this.#checkSeat(now); return; }
    for (const [id, p] of this.people) if (p.away && now - p.away > AWAY) { this.people.delete(id); this.#roster(); }
    if (this.phase === 'race' && this.world) this.#seatLate();
    // La sala privata torna a chi l'ha aperta appena si ripresenta.
    if (this.owner && this.owner !== this.pid && this.phase === 'lobby' && !this.blocked.has(this.owner)) {
      const back = [...this.people.values()].some((p) => p.state.pid === this.owner && !p.away && !p.state.bye);
      if (back !== !!this.giving) { this.giving = back; this.transport.publish({ give: back ? this.owner : null }); }
    }
    if (this.open) this.transport.announce({ n: this.present, names: this.crew.filter((c) => !c.away).map((c) => c.name), race: this.phase === 'race' ? 1 : 0, tws: r3((this.race ?? this.cfg)?.conditions.tws), course: (this.race ?? this.cfg)?.courseId, boat: (this.race ?? this.cfg)?.boat });
  }
  #checkSeat(now) {
    const full = this.boss && this.crew.length >= FLEET && !this.crew.some((c) => c.id === this.pid);
    if (!full) this.fullAt = 0; else if (now - (this.fullAt ||= now) > 4) this.#end('La sala è piena.', 'full');
  }
  /** Chi guida toglie una persona, che non può rientrare finché la sala resta sua. */
  remove(pid) {
    this.blocked.add(pid); this.transport.publish({ out: [...this.blocked].slice(-20) });
    for (const [id, p] of this.people) if (p.state.pid === pid) this.people.delete(id);
    this.#roster();
  }
  /** Quanto serve per ritrovare sala e regata dopo una ricarica della pagina. */
  save() {
    const { world, race } = this, out = { lastNo: this.lastNo, order: this.crew.map((c) => c.id), at: Date.now(), ...(this.hosting && { host: 1 }) };
    if (world && race && this.phase === 'race') Object.assign(out, { race, zero: this.hosting ? this.zero : -(this.offset ?? 0), t: world.time, b: Object.fromEntries(world.race.entries.map((e) => [e.id, pack(e, world.time)])), calls: world.race.calls });
    return out;
  }
  #resume(saved) {
    const race = saved?.race && cleanRace(saved.race);
    if (!race || !Number.isFinite(saved.zero) || !saved.b || Date.now() - (saved.at ?? 0) > 20 * 60000) return false;
    Object.assign(this, { race, phase: 'race', zero: saved.zero, saved, racing: race.no, lastNo: race.no });
    return !!this.#mine(race).me;
  }
  /** Scelte del comitato, mostrate a chi aspetta. */
  setConfig(cfg) { this.cfg = cfg; if (this.hosting && this.phase === 'lobby') this.transport.publish({ cfg: lean({ ...cfg, conditions: cleanConditions(cfg.conditions) }) }); }
  start(spec) {
    const race = cleanRace({ ...spec, seats: {}, no: this.lastNo = Math.max(Date.now(), (this.lastNo ?? 0) + 1), crew: this.crew });
    this.phase = 'race'; this.race = race; this.racing = race.no; this.zero = this.now();
    this.transport.publish({ phase: 'race', race: lean(race), cfg: null, t: 0, b: null, calls: null });
    this.onRace(this.#mine(race));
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
    this.transport.publish({ bye: 1, host: this.hosting ? this.term : null });
    setTimeout(() => this.transport.close(), 250);
  }
  #end(text, why = 'lost') { if (this.ended) return; this.ended = true; if (why !== 'taken') this.transport.publish({ bye: 1 }); setTimeout(() => this.transport.close(), 250); this.onEnd(text, why); }

  /* ---- posti in regata ---- */
  /** Programma della regata visto da me: `me` è la barca che mi spetta, se c'è. */
  #mine(race) { const me = race.crew.some((c) => c.id === this.pid) ? this.pid : race.seats[this.pid]?.id; return { ...race, me }; }
  /** Chi arriva a regata iniziata prende il timone di una barca del computer. */
  #seatLate() {
    const { race, world } = this; let seats = race.seats;
    for (const p of this.people.values()) {
      const { pid } = p.state;
      if (!pid || p.away || p.state.bye || this.blocked.has(pid) || seats[pid] || race.crew.some((c) => c.id === pid)) continue;
      // L'ultima in classifica: chi arriva tardi non si ritrova in testa.
      const free = world.race.standings().map((s) => s.entry).filter((e) => !e.human && !e.finished).at(-1);
      if (!free) break;
      seats = { ...seats, [pid]: { id: free.id, name: cleanName(p.state.name) } };
      this.race = { ...this.race, seats }; this.#seat();
      this.onNotice(`${seats[pid].name} entra in regata al posto di una barca del computer`);
    }
    if (seats !== race.seats) this.transport.publish({ race: lean(this.race) });
  }
  /** Mette nomi e proprietari sulle barche assegnate a regata iniziata. */
  #seat() {
    for (const [pid, { id, name }] of Object.entries(this.race?.seats ?? {})) {
      const e = this.world?.race.entries.find((x) => x.id === id);
      if (e) { Object.assign(e, { id: pid, human: true, name }); e.boat.skill = 1; }
    }
  }

  /* ---- in ascolto ---- */
  #hear(id, state) {
    if (this.ended || !state || typeof state !== 'object') return;
    const known = this.people.get(id), p = known ?? { news: -1e9 };
    if (this.hosting && this.blocked.has(state.pid)) return;
    if (state.bye && !known) return;
    p.state = state; p.at = this.now(); this.people.set(id, p);
    if (p.away) { p.away = 0; if (this.hosting) this.#roster(); }
    if (!known || p.v !== state.v) { p.v = state.v; this.onChange(); }
    if (state.ping !== p.ping) { p.ping = state.ping; p.pingAt = p.at; }
    if (state.bye) { this.#leave(id); return; }
    if (Number.isFinite(state.host)) {
      const boss = this.boss, rival = (term, pid) => state.host > term || (state.host === term && state.pid < pid);
      if (this.hosting) { if (rival(this.term, this.pid)) { this.#yield(id); this.onNotice(`Ora guida ${cleanName(state.name)}`); } }
      else if (id !== this.bossId && (!boss || !Number.isFinite(boss.host) || rival(boss.host, boss.pid))) { const name = cleanName(state.name), change = this.bossId && this.crew.length; this.bossId = id; this.lostAt = 0; if (change) this.onNotice(`Ora guida ${name}`); }
      if (!this.hosting && id === this.bossId) this.#boss(id, state, p);
    } else if (id === this.bossId) this.bossId = null;
    if (this.hosting && state.pid && (!known || p.pid !== state.pid || p.name !== state.name)) {
      p.pid = state.pid; p.name = state.name;
      for (const [other, q] of this.people) if (other !== id && q.away && q.state.pid === state.pid) this.people.delete(other);
      this.#roster();
    }
    if (this.world) this.#boat(state.pid, state.s, p);
  }
  #leave(id) {
    const p = this.people.get(id); if (!p || p.away) return;
    const { pid, bye } = p.state, name = cleanName(p.state.name), doubled = [...this.people].some(([other, q]) => other !== id && q.state.pid === pid && !q.away);
    if (!bye && !doubled && pid) p.away = this.now(); else if (id !== this.bossId || doubled) this.people.delete(id);
    if (!this.hosting) { if (id === this.bossId) { this.#succeed(); this.onChange(); } return; }
    this.#roster();
    if (!doubled && pid && !this.blocked.has(pid)) this.onNotice(this.phase === 'race' ? `${name} ${bye ? 'ha lasciato la regata' : 'ha perso la linea'}: la sua barca va col pilota` : bye ? `${name} ha lasciato la sala` : `${name} è lontano dal gioco: il posto resta suo`);
  }
  /** Notizie da chi guida: sala, orologio, barche del computer, decisioni. */
  #boss(id, s, p) {
    this.bossTerm = s.host; this.term = Math.max(this.term, s.host); this.owner = typeof s.owner === 'string' ? s.owner : null;
    if (Array.isArray(s.out) && s.out.includes(this.pid)) { this.#end(`${this.hostName || 'Chi guida'} ti ha tolto dalla sala.`, 'out'); return; }
    if (s.give === this.pid && this.phase === 'lobby') { this.#lead(); this.onNotice('La sala è di nuovo tua'); return; }
    if (Number.isFinite(s.t) && (s.t !== this.lastT || id !== this.lastFrom)) {
      this.lastT = s.t; this.lastFrom = id; this.hostNews = p.at;
      const e = s.echo?.[this.pid];
      if (Array.isArray(e) && e[0] !== this.lastEcho && Number.isFinite(e[0] + e[1])) { this.lastEcho = e[0]; const rtt = p.at - e[0] - e[1]; if (rtt >= 0 && rtt < 5) { this.rtt = rtt; this.best = Math.min(rtt, (this.best ?? rtt) + 0.004); } }
      const offset = s.t + (this.rtt ?? 0.08) / 2 - p.at, gap = offset - (this.offset ?? 1e9);
      // I messaggi più rapidi dicono meglio l'ora: gli altri contano poco.
      if (Math.abs(gap) > 0.6) this.offset = offset; else this.offset += gap * ((this.rtt ?? 1) < (this.best ?? 0) * 1.5 + 0.01 ? 0.15 : 0.03);
    }
    const crew = Array.isArray(s.crew) ? s.crew : [], key = JSON.stringify([id, crew, s.cfg, s.phase, s.race?.no, s.race?.seats]);
    if (key !== this.seen) {
      this.seen = key;
      if (crew.length) this.crew = crew.slice(0, FLEET).map((c) => ({ id: String(c?.id ?? ''), name: cleanName(c?.name), ...(c?.away && { away: 1 }) }));
      const ground = s.cfg && cleanField(s.cfg);
      if (ground) this.cfg = { ...ground, races: RACES[s.cfg.races] ? s.cfg.races : 1, boat: cleanBoat(s.cfg.boat), rivals: num(s.cfg.rivals, 0, FLEET, 0), level: LEVELS[s.cfg.level] ? s.cfg.level : null, countdown: cleanCountdown(s.cfg.countdown), penalties: cleanPenalty(s.cfg.penalties), conditions: cleanConditions(s.cfg.conditions) };
      const race = s.phase === 'race' ? cleanRace(s.race) : null;
      if (race && Number.isFinite(s.t) && race.no >= (this.racing ?? 0)) {
        this.lastNo = Math.max(this.lastNo ?? 0, race.no); this.race = race; this.#seat();
        const mine = this.#mine(race); this.late = !mine.me;
        if (mine.me && (race.no !== this.racing || !this.world)) { this.racing = race.no; this.phase = 'race'; this.lastCall = s.t < 5 ? 0 : s.calls?.at?.(-1)?.n ?? 0; this.onRace(mine); }
      } else if (!race && this.race && s.phase === 'lobby') { const wasIn = this.phase === 'race'; this.race = null; this.phase = 'lobby'; this.late = false; this.world = null; this.transport.publish({ s: null }); if (wasIn) this.onLobby(); }
      this.onChange();
    }
    const { world } = this;
    if (!world || !s.b || typeof s.b !== 'object') return;
    for (const e of world.race.entries) if (!e.player && (!e.owner || this.now() - e.owner > STALE)) this.#put(e, s.b[e.id], false);
    for (const c of Array.isArray(s.calls) ? s.calls : []) {
      if (!(c?.n > this.lastCall)) continue;
      this.lastCall = c.n;
      const who = world.race.entries.find((e) => e.id === c.who), other = world.race.entries.find((e) => e.id === c.other);
      if (who && other && who !== other) world.race.sentence(who, other, String(c.rule ?? '').slice(0, 40), num(c.seconds, 0, 60, 0), c.n);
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
    this.world = world; this.sent = { mine: -1, host: -1, ping: -1 }; this.#seat();
    world.race.referee = this.hosting;
    const { saved } = this, marks = world.race.course.marks.length, kept = saved?.race?.no === this.race?.no ? saved : null;
    this.saved = null;
    let back = false;
    if (this.hosting && kept?.b) {
      // Chi ospita rimette ogni barca dov'era e recupera il tempo perso simulandolo.
      world.skip(Math.max(0, kept.t - world.time));
      for (const e of world.race.entries) { const data = check(kept.b[e.id]); if (data) { apply(e, data, kept.t, marks, true); e.fix = null; } }
      if (Array.isArray(kept.calls)) world.race.calls = kept.calls.slice(-6);
      back = true;
    } else if (!this.hosting && this.time > 8) {
      const there = this.boss?.b, [data] = [there?.[this.pid], there?.[this.race?.seats[this.pid]?.id], kept?.b?.[this.pid]].map(check).filter(Boolean).sort((a, b) => b[0] - a[0]);
      world.skip(Math.max(0, this.time - world.time)); // le posizioni arrivano dagli altri: inutile simulare il passato
      if (data) { apply(world.race.player, data, this.time, marks, true); world.race.player.fix = null; back = true; }
    }
    for (const p of this.people.values()) this.#boat(p.state.pid, p.state.s, p);
    return back;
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
    const { boat } = race.player, busy = race.entries.some((e) => e.human && !e.player && e.fresh && Math.abs(e.boat.x - boat.x) < CLOSE && Math.abs(e.boat.z - boat.z) < CLOSE);
    if (now - this.sent.mine >= (busy ? MINE_NEAR : MINE_FAR)) { this.sent.mine = now; patch.s = pack(race.player, world.time); }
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
