/**
 * Dinamica della barca con forze in newton: spinta delle vele, resistenza della carena,
 * gravità lungo l'onda, sbandamento, imbardata e scarroccio.
 * Convenzioni: TWA/AWA positivi con vento da dritta (mure a dritta); sbandamento
 * positivo verso sinistra; scarroccio negativo verso sinistra. Si scarroccia sempre sottovento.
 */
import { KN, angleDiff, approach, clamp, deg, headingVec, interp, lerp, rad, smoothstep, wrap360 } from '../core/math.js';
import { class40 } from '../boats/class40.js';
import { Seakeeping, addedResistance } from './hull.js';

const G = 9.81, RHO = 1025;
const NO_WAY = 42;              // dentro questo angolo la barca ferma abbatte da sola
export const TOP_SPEED = 45;    // nodi

export class Boat {
  constructor(init = {}) {
    Object.assign(this, {
      x: 0, z: 0, heading: 0, speed: 0, yawRate: 0, irons: false, rudder: 0, rudderCmd: 0,
      heel: 0, heelRate: 0, pitch: 0, heave: 0, leeway: 0,
      pushX: 0, pushZ: 0, // m/s di scarto laterale dopo un urto
      mainSheet: 20, headSheet: 20, reef: 0, reefTarget: 0, headsail: 'solent', headsailTarget: 'solent',
      headAvailable: 1, reefTimer: 0, headTimer: 0, ballast: 0, ballastTarget: 0,
      damage: 0, kiteStress: 0, lost: {}, skill: 1, surfing: false,
      tws: 0, twd: 0, twa: 0, aws: 0, awa: 0, sog: 0, cog: 0, vt: 0, polar: 0, power: 0,
      idealMain: 0, idealHead: 0, distanceSailed: 0,
      // Vele: quota che sbatte, quota stallata, flusso del fiocco sulla randa in gradi. Vela portante: quanto è piena e quanto si arriccia.
      mainFlap: 0, headFlap: 0, mainStall: 0, headStall: 0, mainLoose: 0, headLoose: 0, wash: 0, fill: 1, curl: 0, blanket: 0, pull: 0, helmRate: 1, sagging: false, emptied: false, fresh: false,
      steady: null, // strumenti smorzati
      spec: class40, // scheda della barca: polare, scafo, vele
    }, init);
    this.cog = this.heading;
    this.events = [];
    this.sea = new Seakeeping(this.spec.hull, !init.light);
  }
  // Valori smorzati come sugli strumenti di bordo: li usano strumenti, tailer e pilota.
  get awaSteady() { return this.steady?.awa ?? this.awa; }
  get heelSteady() { return this.steady?.heel ?? this.heel; }

  emit(type, data = {}) { this.events.push({ type, ...data }); }
  drainEvents() { return this.events.splice(0); }

  setReef(n) { this.reefTarget = clamp(Math.round(n), 0, this.spec.sails.reefs); }
  /** Ritorna false se la vela richiesta non è disponibile. */
  setHeadsail(name) {
    if (!this.spec.sails.heads[name] || this.lost[name]) return false;
    this.headsailTarget = name;
    return true;
  }
  /** -1 = pieno a sinistra, 0 = vuoto, 1 = pieno a dritta. */
  setBallast(side) { this.ballastTarget = clamp(side, -1, 1); }
  get manoeuvring() { return this.reefTimer > 0 || this.headTimer > 0; }

  #updateSailPlan(dt) {
    const { handling, sails: { heads }, trimWeight } = this.spec;
    if (this.reefTimer > 0) {
      this.reefTimer -= dt;
      if (this.reefTimer <= 0) { this.reef += Math.sign(this.reefTarget - this.reef); this.emit('reef', { reef: this.reef }); }
    } else if (this.reef !== this.reefTarget) this.reefTimer = handling.reefTime;

    if (this.headTimer > 0) {
      const before = this.headTimer, h = handling.headsailTime / 2;
      this.headTimer -= dt;
      // A metà manovra la vecchia vela è ammainata e si issa la nuova.
      if (before > h && this.headTimer <= h) {
        this.headsail = this.headsailTarget;
        this.headSheet = clamp(this.headSheet, heads[this.headsail].min, heads[this.headsail].max);
        this.emit('headsail', { headsail: this.headsail });
      }
      this.headAvailable = clamp(Math.abs(this.headTimer - h) / h, 0, 1);
      if (this.headTimer <= 0) { this.headTimer = 0; this.headAvailable = 1; }
    } else if (this.headsail !== this.headsailTarget) this.headTimer = handling.headsailTime;
    this.ballast = approach(this.ballast, this.ballastTarget, dt / trimWeight.time);
  }

  /** env: { tws, twd, currentSpeed, currentDir, sea, base }: `base` è il mare tipico di quel vento. */
  step(dt, env) {
    const { tws, twd, currentSpeed = 0, currentDir = 0, sea = null, base = null } = env;
    this.#updateSailPlan(dt);
    this.tws = tws; this.twd = twd;
    if (sea) {
      this.sea.step(dt, this, sea);
      this.heave = this.sea.heave; this.pitch = deg(this.sea.pitch);
      if (this.sea.slam > 0.18 && this.speed > 4) { this.speed *= 1 - 0.07 * this.sea.slam; this.emit('slam', { force: this.sea.slam }); }
    }

    // Il vento che conta per la barca è quello rispetto all'acqua, che si muove con la corrente.
    const [wx, wz] = headingVec(twd + 180), [cx, cz] = headingVec(currentDir);
    const rx = wx * tws - cx * currentSpeed, rz = wz * tws - cz * currentSpeed;
    const twsWater = Math.hypot(rx, rz), prevTwa = this.twa;
    this.twa = angleDiff(deg(Math.atan2(-rx, rz)), this.heading);
    const side = Math.sign(this.twa) || 1; // +1 = vento da dritta

    const [bx, bz] = headingVec(this.heading + this.leeway), [fx, fz] = headingVec(this.heading);
    // Rollio e beccheggio spostano le vele nell'aria: il vento apparente pulsa e il rollio si smorza.
    const rollWind = (this.heelRate * this.spec.handling.sailHeight * Math.cos(rad(this.heel))) / KN;
    const pitchWind = sea ? (this.sea.pitchRate * this.spec.handling.sailHeight) / KN : 0;
    const ax = rx - bx * this.speed - fz * rollWind + fx * pitchWind, az = rz - bz * this.speed + fx * rollWind + fz * pitchWind;
    this.aws = Math.hypot(ax, az);
    this.awa = this.aws > 0.05 ? angleDiff(deg(Math.atan2(-ax, az)), this.heading) : this.twa;
    this.#detectTackOrGybe(prevTwa, tws);

    this.#fly(dt);
    const plan = { reef: this.reef, headsail: this.headsail, mainSheet: this.mainSheet, headSheet: this.headSheet,
      headAvailable: this.headAvailable, awa: this.awa, fill: this.fill, mainLoose: this.mainLoose, headLoose: this.headLoose };
    const loads = this.#trim(dt, plan);
    const { hull, trimWeight } = this.spec, mass = hull.mass + (trimWeight.adds ? Math.abs(this.ballast) * trimWeight.max : 0);
    const hm = this.#roll(dt, plan, loads, mass, Math.sign(this.awa) || side);
    const heelAbs = Math.abs(this.heel);
    this.#surge(dt, { plan, loads, mass, twsWater, rx, rz, heelAbs, sea, base });
    this.#yaw(dt, side, heelAbs, sea, this.spec.sails.balance(plan, loads));

    // Scarroccio sottovento, inversamente proporzionale al quadrato della velocità.
    const leewayTarget = -side * clamp(((this.spec.handling.leeway ?? 2.3) * Math.abs(hm)) / 1000 / Math.max(this.speed, 2.6) ** 2, 0, 12) * smoothstep(0.2, 1.5, this.speed);
    this.leeway += (leewayTarget - this.leeway) * Math.min(1, dt * 1.5);

    const [vx, vz] = headingVec(this.heading + this.leeway);
    const gx = vx * this.speed + cx * currentSpeed, gz2 = vz * this.speed + cz * currentSpeed;
    this.x += (gx * KN + this.pushX) * dt;
    this.z += (gz2 * KN + this.pushZ) * dt;
    const hold = Math.exp(-dt * 1.4); // la carena resiste allo spostamento di lato
    this.pushX *= hold; this.pushZ *= hold;
    this.sog = Math.hypot(gx, gz2);
    this.distanceSailed += this.sog * KN * dt;
    if (this.sog > 0.15) this.cog = wrap360(deg(Math.atan2(gx, -gz2)));
    this.#instruments(dt);
    this.#wear(dt, heelAbs);
  }

  /**
   * Vela portante. Se l'incidenza scende troppo l'inferitura si arriccia, poi la vela si sgonfia: per riaprirla serve più incidenza di
   * quella che bastava a tenerla. In poppa piena la randa le toglie il vento. Quando si riempie di colpo dà uno strappo.
   */
  #fly(dt) {
    const head = this.spec.sails.heads[this.headsail];
    // Sale chiusa e si apre quando è quasi a riva.
    if (!head.flying || this.headAvailable < 0.7) { this.fill = head.flying ? 0.3 : 1; this.curl = this.blanket = 0; this.sagging = false; this.emptied = this.fresh = !!head.flying; return; }
    const a = Math.abs(this.awa), x = (a - this.headSheet) / head.ideal, lee = this.blanket = this.headsail === 'gennaker' ? smoothstep(160, 176, a) : 0, [curl, drop] = head.ideal > 30 ? [0.74, 0.44] : [0.5, 0.2];
    this.curl += (Math.max(smoothstep(curl, drop, x), lee) - this.curl) * Math.min(1, dt * 3);
    if (x < drop || lee > 0.75) this.sagging = true; else if (x > curl + 0.06 && lee < 0.35) this.sagging = false;
    const before = this.fill; this.fill = clamp(before + (this.sagging ? -0.75 : 0.5) * dt, lee ? 0.35 : 0.08, 1);
    if (before >= 0.5 && this.fill < 0.5) { this.emptied = true; this.emit('collapse', { headsail: this.headsail }); }
    if (this.emptied && this.fill > 0.85) {
      const force = clamp((this.aws / 24) ** 2, 0, 1) * (this.fresh ? 0.5 : 1);
      this.heelRate += Math.sign(this.awa) * 0.10 * force; if (!this.fresh) this.kiteStress = Math.min(0.95, this.kiteStress + 0.10 * force);
      this.emptied = this.fresh = false; this.emit('snap', { force });
    }
  }
  /** Rese delle vele in questo istante. Lo stallo ha memoria: il flusso si stacca in un secondo e ci mette di più a riattaccare. */
  #trim(dt, plan) {
    const loads = this.spec.sails.loads(plan), { main, head } = loads, settle = (now, stall) => clamp(now + (stall > 0.55 ? 1.2 : stall < 0.3 ? -0.7 : 0) * dt, 0, 1);
    this.mainLoose = settle(this.mainLoose, main.stall); this.headLoose = settle(this.headLoose, head.stall);
    Object.assign(this, { idealMain: loads.ideal.main, idealHead: loads.ideal.head, mainFlap: main.flap, headFlap: head.flap, mainStall: main.stall, headStall: head.stall, wash: loads.wash });
    return loads;
  }

  /** Equilibrio dinamico fra momento delle vele, forma di carena e zavorra, rispetto alla superficie inclinata dell'onda. */
  #roll(dt, plan, loads, mass, side) {
    const phi = rad(this.heel), { hull, sails, trimWeight } = this.spec;
    const hm = sails.heeling({ ...plan, aws: this.aws }, loads) * Math.cos(phi) ** 2 * side * (1 - this.damage * 0.4);
    // Zavorra ed equipaggio pesano di lato; la chiglia basculante gira attorno al fondo, quindi conta di quanto si alza il bulbo.
    const swing = trimWeight.cant ? Math.sin(rad(this.ballast * trimWeight.cant) + phi) - Math.sin(phi) : this.ballast * Math.cos(phi);
    const water = trimWeight.max * G * trimWeight.arm * swing;
    let rm = mass * G * hull.righting(this.heel - deg(this.sea.across) * 0.75);
    if (hull.foil) rm += hull.foil.moment * G * hull.foiling(this.speed) * Math.sin(clamp(this.heel / 12, -1, 1) * Math.PI / 2); // il foil sottovento spinge in su
    this.heelRate += ((hm - water - rm - this.heelRate * hull.rollDamping) / hull.rollInertia) * dt;
    this.heel = clamp(this.heel + deg(this.heelRate) * dt, -85, 85);
    return hm;
  }

  /**
   * Avanzamento. La spinta è quella che, a velatura perfetta, pareggia la resistenza alla
   * velocità certificata dalla polare. Da lì tutto il resto è bilancio di forze.
   */
  #surge(dt, { plan, loads, mass, twsWater, rx, rz, heelAbs, sea, base }) {
    const { polar, hull, sails } = this.spec;
    this.polar = polar.speed(twsWater, this.twa);
    const power = this.power = sails.power({ ...plan, tws: twsWater }, loads);
    const twa = Math.abs(this.twa), target = this.polar * this.skill;
    // Alle andature portanti la spinta segue il quadrato dell'apparente: cala se la barca corre più della polare.
    const [fx, fz] = headingVec(this.heading);
    const awsTarget = Math.hypot(rx - fx * target, rz - fz * target);
    // Una barca con i foil corre più del vento e l'apparente se lo crea da sola: lì la spinta è già quella della polare.
    const follow = hull.foil ? 1 : clamp((this.aws / Math.max(1, awsTarget)) ** 2, 0.2, 3.2);
    const heelFactor = interp([[0, 1], [22, 1], [28, 0.9], [35, 0.68], [45, 0.36], [60, 0.12]], heelAbs);
    let drive = hull.resistance(target, mass) * power * heelFactor * lerp(1, follow, smoothstep(65, 125, twa))
      * (this.reefTimer > 0 ? 0.82 : 1) * (1 - this.damage * 0.5);
    this.vt = target * power * heelFactor;
    // Prua al vento: vele che sbattono e alberatura frenano.
    drive -= 0.5 * 1.225 * (this.aws * KN) ** 2 * hull.windage * (1 - smoothstep(polar.noGo - 3, 38, twa)) * Math.min(1, this.speed);

    let drag = hull.resistance(this.speed - this.sea.orbital, mass);
    drag += 0.5 * RHO * hull.rudder * (this.speed * KN) ** 2 * 0.07 * this.rudder ** 2;
    if (sea && base) {
      const head = (from) => Math.max(0, Math.cos(rad(angleDiff(this.heading, from))));
      drag += hull.waveDrag * addedResistance(sea.hs, sea.tp, base.hs, base.tp, head(sea.from));
      if (sea.swell) drag += hull.waveDrag * addedResistance(sea.swell.hs, sea.swell.tp, 0, 5, head(sea.swell.from));
    }
    const slope = -mass * G * Math.sin(this.sea.along); // giù dall'onda si accelera, in salita si frena
    this.speed = clamp(this.speed + ((drive - drag + slope) / (mass * 1.06) / KN) * dt, 0, TOP_SPEED);

    const fast = this.speed > Math.max(hull.surf, this.polar * 1.18) && this.sea.along < -0.02;
    if (fast && !this.surfing) this.emit('surf', { speed: this.speed });
    this.surfing = fast || (this.surfing && this.speed > Math.max(hull.surf - 1, this.polar * 1.06));
  }

  #yaw(dt, side, heelAbs, sea, balance) {
    this.rudder = approach(this.rudder, clamp(this.rudderCmd, -1, 1), dt * 2.6);
    const grip = interp([[0, 1], [27, 1], [38, 0.6], [50, 0.2]], heelAbs);
    this.helmRate = Math.min(this.spec.handling.turnMax, 1.2 + this.speed * this.spec.handling.turn) * grip; // gradi al secondo a timone tutto alla banda
    this.pull = side * balance * 3.4 * clamp(this.speed / 8, 0, 1.2); // randa cazzata: orza. Fiocco cazzato: poggia
    let target = this.rudder * this.helmRate + this.pull;
    target += side * Math.max(0, heelAbs - 18) * 0.17 * clamp(this.speed / 8, 0, 1.4); // orziera
    if (sea) target -= clamp(deg(this.sea.twist) * 0.16, -4, 4);                        // l'onda al giardinetto fa straorzare
    if (Math.abs(this.twa) < NO_WAY && this.speed < 1.6) target -= side * 2.6;          // abbatte quando è ferma nel vento
    // Presa nel vento: serve riprendere velocità prima di poter virare.
    if (Math.abs(this.twa) < 32 && this.speed < 1.1) this.irons = true;
    else if (Math.abs(this.twa) > 50 && this.speed > Math.min(5.8, this.vt * 0.75)) this.irons = false;
    this.yawRate += (target - this.yawRate) * Math.min(1, dt * 1.8);
    this.heading = wrap360(this.heading + this.yawRate * dt);
  }

  #instruments(dt) {
    const s = this.steady ??= { tws: this.tws, twd: this.twd, twa: this.twa, awa: this.awa, aws: this.aws, sog: this.sog, cog: this.cog, heel: this.heel, speed: this.speed };
    const f = Math.min(1, dt / 1.8), slow = Math.min(1, dt / 3.5);
    s.tws += (this.tws - s.tws) * slow;
    s.twd = wrap360(s.twd + angleDiff(this.twd, s.twd) * slow);
    s.awa += angleDiff(this.awa, s.awa) * f;
    if (Math.abs(s.awa) > 180) s.awa -= Math.sign(s.awa) * 360;
    s.cog = wrap360(s.cog + angleDiff(this.cog, s.cog) * f);
    for (const k of ['aws', 'sog', 'heel', 'speed']) s[k] += (this[k] - s[k]) * f;
    s.twa = angleDiff(s.twd, this.heading);
  }

  #detectTackOrGybe(prev, tws) {
    if (!prev || Math.sign(prev) === Math.sign(this.twa)) return;
    if (Math.abs(this.twa) < 90) { this.emit('tack'); return; }
    const violent = this.mainSheet > 42 && tws > 17;
    if (violent) {
      this.damage = clamp(this.damage + (tws - 15) * 0.008, 0, 0.6);
      this.heelRate += Math.sign(this.twa) * 0.5;
    }
    this.emit('gybe', { violent });
  }

  #wear(dt, heelAbs) {
    const head = this.spec.sails.heads[this.headsail];
    if (head.flying && this.headAvailable > 0.5) {
      const overload = Math.max(0, this.aws - head.burst) / 8 + (Math.abs(this.awa) < (head.tight ?? 45) && this.headsail === 'gennaker' ? Math.max(0, this.aws - 14) / 14 : 0);
      this.kiteStress = clamp(this.kiteStress + (overload > 0 ? overload * 0.06 : -0.02) * dt, 0, 1);
      if (this.kiteStress >= 1) {
        this.emit('sailLost', { headsail: this.headsail });
        this.lost[this.headsail] = true; this.kiteStress = 0;
        this.headsail = this.headsailTarget = 'solent';
        this.headTimer = this.spec.handling.headsailTime / 2;
      }
    } else this.kiteStress = 0;
    if (heelAbs > 42) {
      this.damage = clamp(this.damage + dt * 0.004, 0, 0.6);
      if (!this.broached) { this.broached = true; this.emit('broach'); }
    } else if (heelAbs < 28) this.broached = false;
  }
}
