/**
 * Piano velico, regolazioni e suggerimenti. Angoli di scotta in gradi dall'asse barca.
 * Superfici e soglie di ogni barca stanno nella sua scheda, in src/boats.
 */
import { KN, approach, clamp, interp, smoothstep } from '../core/math.js';

/**
 * Resa della regolazione (0-1). Troppo lasca: la vela fileggia e perde in fretta.
 * Troppo cazzata: la vela stalla, perde spinta ma continua a sbandare.
 */
export function trimEfficiency(sheet, ideal) {
  const err = sheet - ideal;
  return err > 0 ? 0.03 + 0.97 * Math.exp(-((err / 16) ** 2)) : 0.3 + 0.7 * Math.exp(-((err / 28) ** 2));
}
/** Quota di forza laterale: lascando diminuisce, cazzando aumenta leggermente. */
function sideLoading(sheet, ideal) {
  const err = sheet - ideal;
  return err > 0 ? 0.06 + 0.94 * Math.exp(-((err / 15) ** 2)) : 1 + 0.18 * (1 - Math.exp(-((err / 20) ** 2)));
}
/** Forza laterale relativa secondo l'apparente: massima di bolina, quasi nulla in poppa. */
const sideCoef = (awa) =>
  interp([[0, 0], [14, 0.6], [22, 1], [50, 1], [90, 0.72], [120, 0.4], [150, 0.18], [180, 0.06]], Math.abs(awa));
/** Con il rinforzo l'equipaggio smagrisce e svergola le vele: il coefficiente di portanza scende. */
const flattening = (aws) => clamp(1 - (aws - 16) / 34, 0.56, 1);
/** Frazione della tela piena che serve davvero con il vento crescente. */
const neededArea = (tws, awa = 30) => (1 - 0.32 * smoothstep(22, 32, tws) * smoothstep(75, 125, Math.abs(awa))) * interp([[0, 1], [12, 1], [16, 0.95], [20, 0.85], [25, 0.72], [30, 0.6], [36, 0.47], [45, 0.33]], tws);

/** Nomi interni delle vele di prua, uguali per tutte le barche: li usano comandi e rete. */
export const HEADS = ['trinchetta', 'solent', 'code0', 'gennaker'];

export class SailPlan {
  /** Spinta relativa per angolo di vento apparente: fiocchi, vela piatta volante, vela portante. */
  static JIB = [[20, 1], [60, 1], [90, 0.85], [120, 0.55], [150, 0.3], [180, 0.2]];
  static ZERO = [[32, 0], [42, 0.55], [52, 0.95], [65, 1.05], [95, 1], [120, 0.7], [150, 0.42], [180, 0.3]];
  static KITE = [[55, 0], [68, 0.35], [80, 0.7], [95, 0.85], [120, 0.9], [150, 0.85], [180, 0.7]];

  /**
   * `early`: quanto prima di un Class40 la barca ha già tutta la potenza che le serve.
   * `enough`: tela di prua oltre la quale non corre di più. Conta per chi va più forte del vento: ferma, con l'apparente al traverso,
   * le basta la vela piatta per partire. `shiftTo`: angolo al vento fino a cui conviene il peso sopravento.
   */
  constructor(data) { Object.assign(this, { early: 1, enough: Infinity, shiftTo: 125 }, data); this.reefs = data.main.length - 1; }

  /** Angolo di scotta ideale per l'angolo di vento apparente. */
  ideal(awa, headsail) {
    const a = Math.abs(awa), head = this.heads[headsail];
    return { main: clamp(a - 22, 2, 82), head: clamp(a - head.ideal, head.min, head.max) };
  }
  #drive(name, awa) { const h = this.heads[name]; return h.area * interp(h.drive, Math.abs(awa)); }

  /** Spinta rispetto alla velatura ottimale (0-1), più le rese delle singole vele. */
  power({ reef, headsail, mainSheet, headSheet, headAvailable = 1, awa, tws }) {
    const ideal = this.ideal(awa, headsail);
    const mainEff = trimEfficiency(mainSheet, ideal.main), headEff = trimEfficiency(headSheet, ideal.head);
    const drive = this.main[reef] * mainEff + this.#drive(headsail, awa) * headEff * headAvailable;
    const best = this.main[0] + Math.min(this.enough, Math.max(this.#drive('solent', awa), this.#drive('code0', awa), this.#drive('gennaker', awa)));
    return { factor: clamp(drive / (best * neededArea(tws * this.early, awa)), 0, 1), mainEff, headEff, ideal };
  }

  /** Momento sbandante in N·m a barca dritta. `aws` in nodi. */
  heeling({ reef, headsail, mainSheet, headSheet, headAvailable = 1, awa, aws }) {
    const ideal = this.ideal(awa, headsail), head = this.heads[headsail];
    const q = 0.5 * 1.225 * (aws * KN) ** 2 * 1.6 * flattening(aws) * sideCoef(awa);
    return q * (this.main[reef] * this.mainArm[reef] * sideLoading(mainSheet, ideal.main)
      + head.area * head.arm * head.side * sideLoading(headSheet, ideal.head) * headAvailable);
  }

  /** Vela di prua adatta ad angolo e vento reali. `current` evita cambi continui. */
  #bestHeadsail(tws, twa, current) {
    const a = Math.abs(twa), { kite, zero, heavyJib } = this, keep = (name, v) => (current === name ? v : 0);
    const kiteFrom = interp(kite.from, tws) - keep('gennaker', 9);
    // Nessun limite verso i 180°: in strambata la vela portante resta a riva.
    if (a > kiteFrom && tws < kite.max + keep('gennaker', 2.5)) return 'gennaker';
    const zeroFrom = interp(zero.from, tws) - keep('code0', 6);
    if (a > zeroFrom && a < 150 && tws < zero.max + keep('code0', 2)) return 'code0';
    return tws > (a < 118 ? heavyJib[0] : heavyJib[1]) - keep('trinchetta', 2.5) ? 'trinchetta' : 'solent';
  }
  /** Velatura consigliata. L'isteresi sul piano attuale evita cambi continui. */
  recommend(tws, twa, current = null) {
    const a = Math.abs(twa), { reefAt } = this;
    const limits = a < 80 ? reefAt.up : a < 118 ? reefAt.reach : reefAt.run;
    let reef = 0;
    limits.forEach((l, i) => { if (tws > l + (current && current.reef > i ? -2.5 : 0.5)) reef = i + 1; });
    return { reef, headsail: this.#bestHeadsail(tws, twa, current?.headsail), ballast: a < this.shiftTo && tws > 8.5 ? Math.sign(twa) || 1 : 0 };
  }
}

/** Tailer automatico: segue il vento apparente smorzato e lasca la randa quando la barca sbanda troppo. */
export function autoTrim(boat, dt) {
  const { sails } = boat.spec, ideal = sails.ideal(boat.awaSteady, boat.headsail);
  const ease = clamp((Math.abs(boat.heelSteady) - sails.ease) * 1.5, 0, 22);
  const main = clamp(ideal.main + ease, 0, 85);
  boat.mainSheet = approach(boat.mainSheet, main, (main > boat.mainSheet ? 30 : 14) * dt); // a lasciar correre si fa prima che a cazzare
  boat.headSheet = approach(boat.headSheet, ideal.head, 14 * dt);
}

/**
 * Equipaggio: decide i cambi di velatura. Un cambio costa secondi, quindi si fa solo se l'andatura è quella da un po':
 * una strambata, un'orzata per dare acqua o una raffica non bastano. Il gennaker scende subito solo se non si può più tenere.
 */
export class Crew {
  constructor() { this.hold = 0; this.wish = null; this.since = 0; this.settle = 0; this.side = 0; }
  update(dt, boat, tws, twa, { allowFlying = true, ballast = null } = {}) {
    this.hold -= dt; this.settle -= dt;
    const { sails } = boat.spec, { heads } = sails, plan = sails.recommend(tws, twa, { reef: boat.reefTarget, headsail: boat.headsailTarget });
    if (heads[plan.headsail].flying && (!allowFlying || boat.lost[plan.headsail])) plan.headsail = 'solent';
    // In virata il peso parte prima della prua: aspettare le nuove mure vuol dire trovarsi sbandati con tutto sottovento.
    const tacking = Math.abs(boat.twa) < 36 && boat.yawRate * Math.sign(boat.twa) > 3.5;
    boat.setBallast(ballast ?? (tacking && plan.ballast ? -(Math.sign(boat.twa) || 1) : plan.ballast));
    // Strambata: dal momento in cui si va in poppa piena fino a qualche secondo dopo nessuno tocca drizze e terzaroli.
    const side = Math.sign(boat.twa) || 1, off = Math.abs(boat.twa);
    if (off > 162 || (off > 90 && side !== this.side)) this.settle = 5;
    this.side = side;
    if (plan.headsail !== this.wish) { this.wish = plan.headsail; this.since = 0; } else this.since += dt;

    const now = boat.headsailTarget, flying = heads[now].flying, next = heads[plan.headsail].flying;
    if (plan.headsail !== now) {
      const unsafe = flying && !next && (!allowFlying || tws > sails.kite.max + 2.5 || Math.abs(twa) < 62);
      // Ammainare una vela portante: tre secondi di conferma. Issarla: due, senza aspettare il turno. Il resto con calma.
      const ready = now === 'gennaker' || (flying && !next) ? this.since > 3 : next && !flying ? this.since > 2 && this.hold < 14 : this.since > 4 && this.hold <= 0;
      if (unsafe || (ready && this.settle <= 0)) { boat.setHeadsail(plan.headsail); this.hold = 22; }
    }
    if (plan.reef !== boat.reefTarget && this.settle <= 0 && (this.hold <= 0 || (plan.reef > boat.reefTarget && this.hold < 16))) { boat.setReef(plan.reef); this.hold = Math.max(this.hold, 22); }
  }
}
