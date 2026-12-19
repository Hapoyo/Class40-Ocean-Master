/**
 * Piano velico, regolazioni e suggerimenti. Angoli di scotta in gradi dall'asse barca.
 * Superfici dal certificato ORC US7589: randa 63,12, fiocco 50,43, vela di prua volante 79,92, asimmetrico 194,70 m².
 */
import { KN, approach, clamp, interp, smoothstep } from '../core/math.js';

export const MAIN_AREA = [63.1, 52, 40.5, 28]; // piena, 1ª, 2ª, 3ª mano
const MAIN_ARM = [8.7, 7.6, 6.5, 5.3];         // braccio del centro velico sul centro di deriva, m
export const HEADSAILS = {
  trinchetta: { name: 'Trinchetta', short: 'Trinc.', area: 30, arm: 6.0, min: 7, max: 80, side: 1, ideal: 17, burst: 60,
    drive: [[20, 1], [60, 1], [90, 0.85], [120, 0.55], [150, 0.3], [180, 0.2]] },
  solent: { name: 'Solent', short: 'Solent', area: 50.4, arm: 7.6, min: 7, max: 80, side: 1, ideal: 17, burst: 46,
    drive: [[20, 1], [60, 1], [90, 0.85], [120, 0.55], [150, 0.3], [180, 0.2]] },
  code0: { name: 'Code 0', short: 'Code 0', area: 79.9, arm: 8.4, min: 10, max: 82, side: 0.95, ideal: 24, burst: 26, flying: true,
    drive: [[32, 0], [42, 0.55], [52, 0.95], [65, 1.05], [95, 1], [120, 0.7], [150, 0.42], [180, 0.3]] },
  gennaker: { name: 'Gennaker', short: 'Genn.', area: 194.7, arm: 9, min: 12, max: 85, side: 0.6, ideal: 42, burst: 28, flying: true,
    drive: [[55, 0], [68, 0.35], [80, 0.7], [95, 0.85], [120, 0.9], [150, 0.85], [180, 0.7]] },
};

/** Angolo di scotta ideale per l'angolo di vento apparente. */
export function idealSheets(awa, headsail) {
  const a = Math.abs(awa), head = HEADSAILS[headsail];
  return { main: clamp(a - 22, 2, 82), head: clamp(a - head.ideal, head.min, head.max) };
}
/**
 * Resa della regolazione (0-1). Troppo lasca: la vela fileggia e perde in fretta.
 * Troppo cazzata: la vela stalla, perde spinta ma continua a sbandare.
 */
export function trimEfficiency(sheet, ideal) {
  const err = sheet - ideal;
  return err > 0 ? 0.03 + 0.97 * Math.exp(-((err / 16) ** 2)) : 0.3 + 0.7 * Math.exp(-((err / 28) ** 2));
}
/** Quota di forza laterale: lascando diminuisce, cazzando aumenta leggermente. */
export function sideLoading(sheet, ideal) {
  const err = sheet - ideal;
  return err > 0 ? 0.06 + 0.94 * Math.exp(-((err / 15) ** 2)) : 1 + 0.18 * (1 - Math.exp(-((err / 20) ** 2)));
}
const headDrive = (name, awa) => HEADSAILS[name].area * interp(HEADSAILS[name].drive, Math.abs(awa));
/** Forza laterale relativa secondo l'apparente: massima di bolina, quasi nulla in poppa. */
export const sideCoef = (awa) =>
  interp([[0, 0], [14, 0.6], [22, 1], [50, 1], [90, 0.72], [120, 0.4], [150, 0.18], [180, 0.06]], Math.abs(awa));
/** Con il rinforzo l'equipaggio smagrisce e svergola le vele: il coefficiente di portanza scende. */
const flattening = (aws) => clamp(1 - (aws - 16) / 34, 0.56, 1);
/** Frazione della tela piena che serve davvero con il vento crescente. */
export const neededArea = (tws, awa = 30) => (1 - 0.32 * smoothstep(22, 32, tws) * smoothstep(75, 125, Math.abs(awa))) * interp([[0, 1], [12, 1], [16, 0.95], [20, 0.85], [25, 0.72], [30, 0.6], [36, 0.47], [45, 0.33]], tws);

/** Spinta rispetto alla velatura ottimale (0-1), più le rese delle singole vele. */
export function sailPower({ reef, headsail, mainSheet, headSheet, headAvailable = 1, awa, tws }) {
  const ideal = idealSheets(awa, headsail);
  const mainEff = trimEfficiency(mainSheet, ideal.main), headEff = trimEfficiency(headSheet, ideal.head);
  const drive = MAIN_AREA[reef] * mainEff + headDrive(headsail, awa) * headEff * headAvailable;
  const best = MAIN_AREA[0] + Math.max(headDrive('solent', awa), headDrive('code0', awa), headDrive('gennaker', awa));
  return { factor: clamp(drive / (best * neededArea(tws, awa)), 0, 1), mainEff, headEff, ideal };
}

/** Momento sbandante in N·m a barca dritta. `aws` in nodi. */
export function heelingMoment({ reef, headsail, mainSheet, headSheet, headAvailable = 1, awa, aws }) {
  const ideal = idealSheets(awa, headsail), head = HEADSAILS[headsail];
  const q = 0.5 * 1.225 * (aws * KN) ** 2 * 1.6 * flattening(aws) * sideCoef(awa);
  return q * (MAIN_AREA[reef] * MAIN_ARM[reef] * sideLoading(mainSheet, ideal.main)
    + head.area * head.arm * head.side * sideLoading(headSheet, ideal.head) * headAvailable);
}

/** Vela di prua adatta ad angolo e vento reali. `current` evita cambi continui. */
function bestHeadsail(tws, twa, current) {
  const a = Math.abs(twa), keep = (name, v) => (current === name ? v : 0);
  const kiteFrom = interp([[5, 88], [10, 98], [16, 112], [22, 122], [28, 135]], tws) - keep('gennaker', 9);
  if (a > kiteFrom && a < 172 && tws < 27 + keep('gennaker', 2.5)) return 'gennaker';
  const zeroFrom = interp([[4, 48], [8, 55], [12, 66], [18, 82], [22, 96]], tws) - keep('code0', 6);
  if (a > zeroFrom && a < 150 && tws < 21 + keep('code0', 2)) return 'code0';
  return tws > (a < 118 ? 28 : 38) - keep('trinchetta', 2.5) ? 'trinchetta' : 'solent';
}
/** Velatura consigliata. L'isteresi sul piano attuale evita cambi continui. */
export function recommendedPlan(tws, twa, current = null) {
  const a = Math.abs(twa);
  const limits = a < 80 ? [17, 22, 30] : a < 118 ? [20.5, 25.5, 33] : [29, 36, 42];
  let reef = 0;
  limits.forEach((l, i) => { if (tws > l + (current && current.reef > i ? -2.5 : 0.5)) reef = i + 1; });
  return { reef, headsail: bestHeadsail(tws, twa, current?.headsail), ballast: a < 125 && tws > 8.5 ? Math.sign(twa) || 1 : 0 };
}

/** Tailer automatico: segue il vento apparente smorzato e lasca la randa quando la barca sbanda troppo. */
export function autoTrim(boat, dt) {
  const ideal = idealSheets(boat.awaSteady, boat.headsail);
  const ease = clamp((Math.abs(boat.heelSteady) - 23.5) * 1.5, 0, 22);
  boat.mainSheet = approach(boat.mainSheet, clamp(ideal.main + ease, 0, 85), 14 * dt);
  boat.headSheet = approach(boat.headSheet, ideal.head, 14 * dt);
}

/** Equipaggio: decide i cambi di velatura senza rincorrere ogni raffica, ma ammaina subito se serve. */
export class Crew {
  constructor() { this.hold = 0; }
  update(dt, boat, tws, twa, { allowFlying = true, ballast = null } = {}) {
    this.hold -= dt;
    const plan = recommendedPlan(tws, twa, { reef: boat.reefTarget, headsail: boat.headsailTarget });
    if (HEADSAILS[plan.headsail].flying && (!allowFlying || boat.lost[plan.headsail])) plan.headsail = 'solent';
    boat.setBallast(ballast ?? plan.ballast);
    const striking = HEADSAILS[boat.headsailTarget].flying && !HEADSAILS[plan.headsail].flying;
    if (this.hold > 0 && !striking) return;
    if (plan.reef === boat.reefTarget && plan.headsail === boat.headsailTarget) return;
    boat.setReef(plan.reef);
    boat.setHeadsail(plan.headsail);
    this.hold = 22;
  }
}
