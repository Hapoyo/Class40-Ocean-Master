/** Consigli in tempo reale, in ordine di urgenza. Ritorna null se va tutto bene. */
import { KN, angleDiff, headingVec } from '../core/math.js';

const SHIFT = { acqua: 'Riempi la zavorra sopravento', equipaggio: 'Manda l’equipaggio in falchetta sopravento', chiglia: 'Porta la chiglia sopravento' };
/** Vela portante che rifiuta: cosa fare per riaprirla. La vela è maschile o femminile come nella sua scheda. */
function kiteTip(b, assist) {
  const { call: [name, tight], flying } = b.spec.sails.heads[b.headsail], end = tight.at(-1);
  if (!flying || b.headAvailable < 1) return null;
  if (b.fill < 0.5) return b.blanket > 0.4 ? `${name} è copert${end} dalla randa: orza` : `${name} si è sgonfiat${end}: poggia${assist.trim ? '' : ' e cazza'}`;
  return b.curl > 0.55 && !b.sagging && b.blanket < 0.3 ? `${name} rifiuta: ${assist.trim ? 'poggia un poco' : 'cazza o poggia'}` : null;
}
/** Metri che mancano alla riva andando avanti così per `seconds`, null se è libero. In rotta il pilota la evita da solo. */
export function landAhead({ land, pilot, helm, player: b }, seconds = 30) {
  const run = b.sog * KN * seconds;
  if (!land || (pilot.mode === 'route' && !helm) || run < 15 || land.shore(b.x, b.z) > run + 40) return null;
  const [ux, uz] = headingVec(b.cog);
  for (let d = 10; d < run + 20; d += 10) if (land.shore(b.x + ux * d, b.z + uz * d) < 10) return Math.max(20, d);
  return null;
}
/** Il nome della vela con il suo articolo, a metà frase. */
const the = ({ call: [name] }) => name[0].toLowerCase() + name.slice(1);

/** Prima del via: lato favorito della linea e anticipo o ritardo. */
function startTip(world, entry) {
  const { race, air } = world, left = -race.clock;
  if (left > 70) {
    const turn = air ? angleDiff(air.twd, race.course.line.up) : 0;
    return Math.abs(turn) > 3 ? `Vento girato di ${Math.round(Math.abs(turn))}°: conviene partire ${turn > 0 ? 'vicino al comitato' : 'vicino alla boa'}` : null;
  }
  const { gap, time } = race.toLine(entry);
  if (gap < 0) return 'Sei oltre la linea: rientra prima del via o prendi penalità';
  if (world.starting && world.helm === 0) return null; // ci pensa il pilota
  if (time === null) return left < 35 ? 'Punta la linea: il via è vicino' : null;
  const early = Math.round(left - time);
  if (early > 8 && gap < 120) return `In anticipo di ${early} s: lasca o allontanati`;
  return early < -8 ? `In ritardo di ${-early} s: cazza e punta la linea` : null;
}

export function advice(world) {
  const { race, player: b, assist } = world, entry = race.player;
  const { sails, trimWeight } = b.spec, { heads } = sails, heel = Math.abs(b.heelSteady), twa = Math.abs(b.steady?.twa ?? b.twa);
  if (b.irons && b.speed < 2) return 'Sei fermo nel vento: poggia per riprendere velocità';
  const shore = landAhead(world);
  if (shore !== null) return `Terra a prua a ${shore} m: cambia rotta`;
  if (heel > 36) return assist.trim ? 'Sbandamento eccessivo: riduci tela o poggia' : 'Sbandamento eccessivo: lasca la randa';
  if (b.kiteStress > 0.45) return `${heads[b.headsail].call[0]} sta per rompersi: ammaina`;
  if (twa > 172 && b.tws > 12) return 'Rischio di strambata: orza un poco';
  if (world.shade && (race.free || race.clock > 5)) return `Sei nella coperta di ${world.shade.name}: cerca aria pulita`;
  if (!race.free && race.clock < 0 && race.clock > -130) { const tip = startTip(world, entry); if (tip) return tip; }
  if (b.manoeuvring || world.pilot.manoeuvre) return null;
  const kite = kiteTip(b, assist);
  if (kite) return kite;
  if (!assist.trim) {
    const main = b.mainSheet - b.idealMain, head = b.headSheet - b.idealHead, [jib, tight] = heads[b.headsail].call;
    if (main > 10) return 'La randa fileggia: cazza';
    if (head > 10) return `${jib} fileggia: cazza`;
    if (b.wash > 3) return `${jib} è troppo ${tight} e soffia sulla randa: lasca`;
    if (main < -8 && b.mainStall > 0.45) return 'La randa è stallata: lasca';
    if (head < -8 && b.headStall > 0.45) return `${jib} è stallat${tight.at(-1)}: lasca`;
  }
  if (!assist.crew && race.clock > 5) {
    const plan = sails.recommend(world.twsSmooth, b.twa, { reef: b.reefTarget, headsail: b.headsailTarget });
    if (plan.reef > b.reefTarget && heel > 25) return 'Troppa tela: prendi una mano di terzaroli';
    if (plan.reef < b.reefTarget) return 'Puoi togliere una mano di terzaroli';
    if (heads[plan.headsail].flying && b.headsailTarget !== plan.headsail && !b.lost[plan.headsail]) return `Angolo buono: issa ${the(heads[plan.headsail])}`;
    if (!heads[plan.headsail].flying && heads[b.headsailTarget].flying) return `Troppo stretto o troppo vento: ammaina ${the(heads[b.headsailTarget])}`;
    if (heel > 20 && plan.ballast && b.ballastTarget !== plan.ballast) return SHIFT[trimWeight.kind];
  }
  const opposite = Math.abs(angleDiff(b.cog, b.heading)) > 160;
  return opposite ? 'La corrente ti porta indietro' : null;
}
