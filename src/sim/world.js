/** Mondo simulato a passo fisso: vento, mare, barche e regata. Nessuna dipendenza dal browser. */
import { KN, angleDiff, bearing, clamp, headingVec, wrap360 } from '../core/math.js';
import { BOATS } from '../boats/index.js';
import { Race } from '../race/race.js';
import { Skipper, planningTwa } from '../race/skipper.js';
import { Pilot, smoothWind, steerTo } from './nav.js';
import { Crew, autoTrim } from './sails.js';
import { Sea, seaFromWind } from './sea.js';
import { WindField, windShadow } from './wind.js';

export const STEP = 1 / 60;
const TOUCH = 7; // m dalla riva a cui il bulbo tocca il fondo
/** Resa persa con gli aiuti: chi regola e manovra bene a mano va più forte. */
const AID_COST = { trim: 0.02, crew: 0.01, route: 0.01 };

export class World {
  /** conditions: { tws, twd, gust, shift, hs, tp, waveFrom, swell: { hs, tp, from }, currentSpeed, currentDir }. `land`: la terra attorno, se c'è. */
  constructor({ conditions, land = null, courseId, plan, level, rivals, seed = 11, crew, me, countdown, penalties, boat = 'class40' }) {
    this.ship = BOATS[boat] ?? BOATS.class40; // tutte le barche in acqua sono della stessa classe
    this.conditions = { ...conditions };
    const c = this.conditions;
    this.land = land && !land.empty ? land : null;
    this.wind = new WindField({ ...c, seed, south: land?.lat < 0 });
    this.wind.land = this.land; this.land?.setWind(c.twd);
    this.current = { speed: c.currentSpeed ?? 0, dir: c.currentDir ?? 0 };
    this.sea = new Sea({ ...this.#seaState(), seed });
    this.base = seaFromWind(c.tws);
    this.race = new Race({ courseId, plan, twd: c.twd, tws: c.tws, level, rivals, seed, current: this.current, crew, me, countdown, penalties, ship: this.ship });
    this.race.forecast = (x, z, ahead) => this.wind.at(x, z, ahead); // ciò che si legge sull'acqua
    this.race.land = this.land;
    this.pilot = new Pilot();
    this.assist = { trim: true, crew: false };
    this.helm = 0;
    this.steered = false;
    this.route = []; // punti messi sulla carta, il primo è quello verso cui si naviga
    this.twsSmooth = c.tws;
    this.crew = new Crew();
    this.shade = null; // avversario che ci copre il vento
    this.accumulator = 0;
    this.time = 0;
    this.playerEnv = this.wind.at(this.player.x, this.player.z);
  }
  get waypoint() { return this.route[0] ?? null; }
  set waypoint(p) { this.route = p ? [p] : []; }
  get player() { return this.race.player.boat; }

  #seaState() {
    const c = this.conditions, own = seaFromWind(c.tws, c.fetch);
    return { hs: c.hs ?? own.hs, tp: c.tp ?? own.tp, from: c.waveFrom ?? c.twd, swell: c.swell?.hs > 0.05 ? c.swell : null, current: this.current };
  }
  /** Cambia condizioni in corsa. Il mare segue in circa `seconds`, oppure resta com'è se vale 0. */
  setConditions(next, seconds = 10) {
    const c = Object.assign(this.conditions, next);
    this.wind.set(c, this.player); this.land?.setWind(this.wind.twd);
    this.base = seaFromWind(c.tws);
    this.current.speed = c.currentSpeed ?? 0;
    this.current.dir = c.currentDir ?? 0;
    if (seconds) this.sea.transitionTo({ ...this.#seaState(), current: { ...this.current } }, seconds);
  }
  /** Vento che arriva davvero a una barca, coperta delle altre compresa. */
  windFor(entry) {
    const { x, z } = entry.boat, air = this.wind.at(x, z);
    let worst = 1, by = null, factor = 1;
    for (const other of this.race.entries) {
      if (other === entry || Math.abs(other.boat.x - x) > 200 || Math.abs(other.boat.z - z) > 200) continue;
      const f = windShadow(x, z, other.boat);
      factor *= f;
      if (f < worst) { worst = f; by = other; }
    }
    air.tws *= Math.max(0.45, factor);
    air.shade = worst < 0.9 ? by : null;
    return air;
  }

  /**
   * Prossima raffica sulla rotta attuale: le celle viaggiano sottovento e la barca va loro incontro.
   * Ritorna { in: secondi, tws } con in = 0 se ci siamo già dentro, oppure null.
   */
  nextGust(horizon = 25) {
    const { wind, player: b } = this, spread = wind.gust - wind.tws;
    if (spread < 1.2) return null;
    const [cx, cz] = headingVec(b.cog), [ax, az] = wind.axis, v = b.sog * KN, g = wind.tws * KN * 0.8;
    const at = (t) => wind.gustAt(b.x + (cx * v - ax * g) * t, b.z + (cz * v - az * g) * t);
    const tws = (value) => Math.round(wind.tws + Math.max(0, value) * spread);
    if (at(0) > 0.34) return { in: 0, tws: tws(at(0)) };
    for (let t = 1; t <= horizon; t++) if (at(t) > 0.42) return { in: t, tws: tws(Math.max(at(t), at(t + 2), at(t + 4))) };
    return null;
  }

  /** Punto verso cui naviga il giocatore: prossima boa, arrivo o waypoint. */
  destination() {
    if (this.waypoint) return this.waypoint;
    const { race } = this, entry = race.player;
    if (race.free || entry.finished) return null;
    return Skipper.destination(entry, race.course);
  }

  /** Avanza del tempo reale `elapsed`, accelerato di `warp`. */
  advance(elapsed, warp = 1) {
    this.accumulator += Math.min(elapsed, 0.1) * warp;
    let guard = 0;
    while (this.accumulator >= STEP && guard++ < 120) { this.tick(STEP); this.accumulator -= STEP; }
    if (guard >= 120) this.accumulator = 0;
  }

  /** Online: porta la simulazione all'istante comune a tutti. Dopo un buco lungo vento e mare saltano, le barche no. */
  advanceTo(time) {
    const gap = time - this.time;
    if (gap > 120) this.skip(gap - 1);
    for (let n = 0; this.time + STEP <= time && n < 900; n++) this.tick(STEP);
  }
  skip(seconds) {
    this.time += seconds; this.wind.advance(seconds); this.sea.advance(seconds);
    const here = this.race.entries.map(({ boat }) => ({ x: boat.x, z: boat.z }));
    this.race.step(seconds, here);
  }

  tick(dt) {
    this.time += dt;
    this.wind.advance(dt);
    this.sea.advance(dt);
    const before = this.race.entries.map(({ boat }) => ({ x: boat.x, z: boat.z }));
    this.count = (this.count ?? 0) + 1;
    this.race.entries.forEach((entry, i) => {
      if (entry.player) this.#stepPlayer(dt, entry);
      else {
        // Le altre barche si calcolano un passo sì e uno no, a turno. Nel passo saltato avanzano per inerzia.
        const { boat, ahead } = entry;
        if ((this.count + i) % 2) { this.#coast(dt, entry); return; }
        let span = dt;
        if (ahead) { boat.x -= ahead.x; boat.z -= ahead.z; boat.heading = wrap360(boat.heading - ahead.h); span += ahead.dt; entry.ahead = null; }
        const air = this.windFor(entry);
        entry.air = smoothWind(entry.air, air, span);
        if (entry.finished && !(entry.remote && entry.fresh)) this.#heaveTo(entry, span, i);
        else if (entry.remote && entry.fresh) this.#follow(span, entry);
        else entry.skipper.update(span, entry, this.race, { ...entry.air, shade: air.shade });
        boat.step(span, this.#env(air)); boat.events.length = 0; // colpi e manovre degli altri non li racconta nessuno
      }
    });
    if (this.land) for (const entry of this.race.entries) if (!(entry.remote && entry.fresh)) this.#ground(dt, entry);
    for (const f of this.race.floats) f.step(dt, this.sea, this.current, this.wind.at(f.x, f.z));
    this.race.step(dt, before);
    const wp = this.waypoint;
    if (wp && Math.hypot(this.player.x - wp.x, this.player.z - wp.z) < 25) {
      this.route.shift();
      this.race.emit('waypoint', this.race.player, { left: this.route.length });
    }
  }

  /** In secca: la barca si pianta, l'equipaggio la gira con la prua al largo e si riparte. */
  #ground(dt, entry) {
    const { boat } = entry, room = this.land.shore(boat.x, boat.z) - TOUCH;
    if (room > 0) { if (room > 12) entry.aground = false; return; }
    const [ux, uz] = this.land.seaward(boat.x, boat.z), [hx, hz] = headingVec(boat.heading), into = -(hx * ux + hz * uz);
    boat.x -= ux * room; boat.z -= uz * room; entry.ahead = null;
    if (!entry.aground) { entry.aground = true; if (boat.speed > 4 && into > 0.2) boat.damage = Math.min(0.6, boat.damage + boat.speed * 0.012); this.race.emit('aground', entry, { speed: boat.speed }); }
    if (into < -0.25) return;
    boat.speed *= Math.exp(-dt * (into > 0 ? 3 : 0.8));
    // Rotta verso il largo che riempia ancora le vele.
    const out = bearing(0, 0, ux, uz), twa = angleDiff(boat.twd, out), away = Math.abs(twa) < 55 ? wrap360(boat.twd - (Math.sign(twa) || 1) * 55) : out;
    boat.heading = wrap360(boat.heading + clamp(angleDiff(away, boat.heading), -14 * dt, 14 * dt));
  }

  #coast(dt, entry) {
    const { boat } = entry, [cx, cz] = headingVec(boat.cog), v = boat.sog * KN * dt;
    entry.ahead = { x: cx * v, z: cz * v, h: boat.yawRate * dt, dt };
    boat.x += entry.ahead.x; boat.z += entry.ahead.z; boat.heading = wrap360(boat.heading + entry.ahead.h);
  }

  /** Barca governata altrove: qui si simula con gli stessi comandi e si assorbe un poco alla volta lo scarto. */
  #follow(dt, { boat, fix }) {
    if (!fix) return;
    const k = Math.min(1, dt / 0.35);
    boat.x += fix.x * k; boat.z += fix.z * k; boat.heading = wrap360(boat.heading + fix.h * k);
    fix.x -= fix.x * k; fix.z -= fix.z * k; fix.h -= fix.h * k;
  }

  /** Dopo l'arrivo gli avversari liberano la linea, ognuno su una rotta un poco diversa, poi si fermano con le vele lasche. */
  #heaveTo(entry, dt, i) {
    const { boat } = entry, leaving = (entry.resting = (entry.resting ?? 0) + dt) < 45 + i * 3;
    boat.setHeadsail('solent');
    if ((entry.looked = (entry.looked ?? 1) + dt) >= 0.25) { entry.looked = 0; entry.way = entry.skipper.clear(entry, this.race, entry.air, wrap360(boat.twd - (Math.sign(boat.twa) || 1) * (leaving ? 88 + (i % 5) * 9 : 75))); }
    boat.rudderCmd = steerTo(boat, entry.way.heading);
    autoTrim(boat, dt);
    if (!leaving && !entry.way.urgent && Math.abs(boat.twa) < 95) { boat.mainSheet = Math.min(85, boat.mainSheet + 40 * dt); boat.headSheet = Math.min(80, boat.headSheet + 40 * dt); }
  }

  #stepPlayer(dt, entry) {
    const { boat } = entry;
    const wind = this.playerEnv = this.windFor(entry);
    this.air = smoothWind(this.air, wind, dt);
    this.shade = wind.shade;
    this.twsSmooth += (wind.tws - this.twsSmooth) * Math.min(1, dt / 20);
    if (this.assist.crew) {
      // In virata si comincia subito a travasare verso il nuovo lato sopravento.
      const m = this.pilot.manoeuvre, racing = this.race.free || this.race.clock > -40;
      // Prima del via si gira spesso: niente vele volanti e zavorra vuota fino al lancio. La chiglia invece bascula in fretta.
      const ballast = !racing && !boat.spec.trimWeight.cant ? 0 : m?.type === 'tack' && boat.ballastTarget ? Math.sign(m.twa) : null;
      this.crew.update(dt, boat, this.twsSmooth, planningTwa(entry, this.race, this.air.twd), { ballast, allowFlying: (this.race.free || this.race.clock >= 0) && !entry.skipper.penance.dousing });
    }
    if (this.helm) { this.steered = true; this.pilot.manoeuvre = null; }
    else if (this.steered) {
      // Lasciato il timone, il pilota riprende dalla rotta appena scelta.
      this.steered = false;
      if (this.pilot.mode !== 'off') this.pilot.set(this.pilot.mode === 'route' ? 'wind' : this.pilot.mode, boat);
    }
    const { skipper } = entry;
    skipper.luff = false;
    // Giri di penalità: il pilota in rotta li fa da solo appena c'è spazio, negli altri modi quando chi gioca lo chiede.
    if (this.helm || !entry.owed) this.atone = false;
    const spin = !this.helm && entry.owed && (this.atone || this.pilot.mode === 'route') ? skipper.penance.update(dt, entry, this.race, this.atone) : (skipper.penance.stop(), null);
    if (spin !== null && !this.spinning) this.pilot.manoeuvre = null;
    if (this.spinning && spin === null) { this.pilot.navigator.reset(); this.safe = null; if (this.pilot.mode === 'heading') this.pilot.target = this.spinHeading; }
    if (!this.spinning) this.spinHeading = Math.round(boat.heading) % 360;
    this.spinning = spin !== null;
    this.starting = this.pilot.mode === 'route' && !this.waypoint && !this.race.free && this.race.clock < 0;
    const auto = this.helm ? null : this.spinning ? spin : this.starting && !this.pilot.manoeuvre ? this.pilot.follow(boat, skipper.start(dt, entry, this.race, this.air))
      : this.pilot.update(boat, dt, this.destination(), { ...this.air, current: this.current, land: this.land, forecast: this.race.forecast, room: (to, side, first) => skipper.find(entry, this.race, this.air, to, side, this.pilot.navigator, first) }, this.race.free && !this.land ? null : (want) => this.#lookout(dt, entry, want));
    entry.intent = this.spinning ? null : this.pilot.course; entry.easing = skipper.luff; // a mano nessuno sa dove andrai: gli altri guardano come giri
    boat.rudderCmd = auto ?? this.helm;
    boat.skill = 1 - (this.assist.trim ? AID_COST.trim : 0) - (this.assist.crew ? AID_COST.crew : 0) - (this.pilot.mode === 'route' ? AID_COST.route : 0);
    if (this.assist.trim && this.pilot.manoeuvre?.type !== 'gybe') skipper.trim(dt, boat);
    boat.step(dt, this.#env(wind));
  }

  /** Vedetta del pilota in rotta: guarda se la via è libera cinque volte al secondo, e subito quando si vuole cambiare rotta. */
  #lookout(dt, entry, want) {
    if ((this.looked = (this.looked ?? 1) + dt) >= 0.2 || Math.abs(angleDiff(want, this.asked)) > 8) { this.looked = 0; this.asked = want; const seen = entry.skipper.choice = entry.skipper.clear(entry, this.race, this.air, want, false, this.pilot.navigator.lay); this.safe = seen.urgent ? seen.heading : null; entry.skipper.luff = seen.luff; }
    return this.safe ?? null;
  }

  #env(wind) {
    return { tws: wind.tws, twd: wind.twd, currentSpeed: this.current.speed, currentDir: this.current.dir, sea: this.sea, base: this.base };
  }
}
