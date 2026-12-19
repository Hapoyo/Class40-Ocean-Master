/** Consigli in tempo reale, in ordine di urgenza. Ritorna null se va tutto bene. */
import { angleDiff } from '../core/math.js';
import { HEADSAILS, recommendedPlan } from '../sim/sails.js';

const SAIL = { solent: ['Il solent', 'cazzato'], trinchetta: ['La trinchetta', 'cazzata'], code0: ['Il code 0', 'cazzato'], gennaker: ['Il gennaker', 'cazzato'] };

/** Prima del via: lato favorito della linea e anticipo o ritardo. */
function startTip(world, entry) {
  const { race, air } = world, left = -race.clock;
  if (left > 70) {
    const turn = air ? angleDiff(air.twd, race.course.line.up) : 0;
    return Math.abs(turn) > 3 ? `Vento girato di ${Math.round(Math.abs(turn))}°: conviene partire ${turn > 0 ? 'vicino al comitato' : 'vicino alla boa'}` : null;
  }
  const { gap, time } = race.toLine(entry);
  if (gap < 0) return 'Sei oltre la linea: rientra prima del via';
  if (world.starting && world.helm === 0) return null; // ci pensa il pilota
  if (time === null) return left < 35 ? 'Punta la linea: il via è vicino' : null;
  const early = Math.round(left - time);
  if (early > 8 && gap < 120) return `In anticipo di ${early} s: lasca o allontanati`;
  return early < -8 ? `In ritardo di ${-early} s: cazza e punta la linea` : null;
}

export function advice(world) {
  const { race, player: b, assist } = world, entry = race.player;
  const heel = Math.abs(b.heelSteady), twa = Math.abs(b.steady?.twa ?? b.twa);
  if (entry.ocs) return 'Partenza anticipata: torna sotto la linea e riattraversala';
  if (b.irons && b.speed < 2) return 'Sei fermo nel vento: poggia per riprendere velocità';
  if (heel > 36) return assist.trim ? 'Sbandamento eccessivo: riduci tela o poggia' : 'Sbandamento eccessivo: lasca la randa';
  if (b.kiteStress > 0.45) return `${SAIL[b.headsail][0]} sta per rompersi: ammaina`;
  if (twa > 172 && b.tws > 12) return 'Rischio di strambata: orza un poco';
  if (world.shade && (race.free || race.clock > 5)) return `Sei nella coperta di ${world.shade.name}: cerca aria pulita`;
  if (!race.free && race.clock < 0 && race.clock > -130) { const tip = startTip(world, entry); if (tip) return tip; }
  if (b.manoeuvring || world.pilot.manoeuvre) return null;
  if (!assist.trim) {
    const main = b.mainSheet - b.idealMain, head = b.headSheet - b.idealHead;
    if (main > 10) return 'La randa fileggia: cazza';
    if (head > 10) return `${SAIL[b.headsail][0]} fileggia: cazza`;
    if (main < -18) return 'La randa è troppo cazzata: lasca';
    if (head < -18) return `${SAIL[b.headsail][0]} è troppo ${SAIL[b.headsail][1]}: lasca`;
  }
  if (!assist.crew && race.clock > 5) {
    const plan = recommendedPlan(world.twsSmooth, b.twa, { reef: b.reefTarget, headsail: b.headsailTarget });
    if (plan.reef > b.reefTarget && heel > 25) return 'Troppa tela: prendi una mano di terzaroli';
    if (plan.reef < b.reefTarget) return 'Puoi togliere una mano di terzaroli';
    if (HEADSAILS[plan.headsail].flying && b.headsailTarget !== plan.headsail && !b.lost[plan.headsail]) return `Angolo buono per il ${HEADSAILS[plan.headsail].name.toLowerCase()}`;
    if (!HEADSAILS[plan.headsail].flying && HEADSAILS[b.headsailTarget].flying) return `Troppo stretto o troppo vento per il ${HEADSAILS[b.headsailTarget].name.toLowerCase()}`;
    if (heel > 20 && plan.ballast && b.ballastTarget !== plan.ballast) return 'Riempi la zavorra sopravento';
  }
  const opposite = Math.abs(angleDiff(b.cog, b.heading)) > 160;
  return opposite ? 'La corrente ti porta indietro' : null;
}
