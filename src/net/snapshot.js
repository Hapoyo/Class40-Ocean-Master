/**
 * Stato di una barca in viaggio sulla rete: un elenco corto di numeri, con l'istante a cui si riferisce.
 * Chi lo riceve continua a simulare la barca con gli stessi comandi e assorbe lo scarto senza scatti.
 * Tutto ciò che arriva da fuori viene controllato prima dell'uso.
 */
import { KN, angleDiff, clamp, headingVec, wrap360 } from '../core/math.js';
import { HEADS as SAILS } from '../sim/sails.js';

const r1 = (v) => Math.round(v * 10) / 10, r2 = (v) => Math.round(v * 100) / 100;
const STARTED = 1, OCS = 2, FINISHED = 4, IRONS = 8, LOST_CODE = 16, LOST_KITE = 32;
const LIMITS = [[0, 1e6], [-2e5, 2e5], [-2e5, 2e5], [0, 360], [0, 45], [-85, 85], [-40, 40], [-15, 15], [-1, 1], [0, 85], [0, 85], [0, 3], [0, 3], [0, SAILS.length - 1], [0, SAILS.length - 1], [-1, 1], [-1, 1], [0, 0.6], [0, 63], [0, 12], [0, 9999], [-1, 1e6], [-1, 1e6], [0, 20]], FIXED = LIMITS.length - 1;

export function pack(entry, time) {
  const b = entry.boat;
  const flags = (entry.started ? STARTED : 0) | (entry.ocs ? OCS : 0) | (entry.finished ? FINISHED : 0) | (b.irons ? IRONS : 0) | (b.lost.code0 ? LOST_CODE : 0) | (b.lost.gennaker ? LOST_KITE : 0);
  const state = [r2(time), r2(b.x), r2(b.z), r1(b.heading), r2(b.speed), r1(b.heel), r1(b.yawRate), r1(b.leeway), r2(b.rudderCmd), Math.round(b.mainSheet), Math.round(b.headSheet),
    b.reef, b.reefTarget, SAILS.indexOf(b.headsail), SAILS.indexOf(b.headsailTarget), r2(b.ballast), b.ballastTarget, r2(b.damage), flags, entry.leg, entry.penalty, r1(entry.time ?? -1), r1(entry.startTime ?? -1)];
  if (entry.owed) state.push(entry.owed); // solo nelle regate con i giri
  return state;
}
/** Ritorna i numeri ricondotti nei limiti, oppure null se il messaggio non è valido. */
export function check(data) {
  if (!Array.isArray(data) || data.length < FIXED || data.length > LIMITS.length || !data.every(Number.isFinite)) return null;
  return data.map((v, i) => clamp(v, ...LIMITS[i]));
}

/** Applica lo stato ricevuto. `now` è l'istante comune attuale, `jump` forza la posizione (primo arrivo o rientro). */
export function apply(entry, data, now, marks, jump = false) {
  const b = entry.boat, [time, x, z, heading, speed, heel, yaw, leeway, rudder, main, head, reef, reefTarget, sail, sailTarget, ballast, ballastTarget, damage, flags, leg, penalty, finish, start, owed = 0] = data;
  const age = clamp(now - time, 0, 1.5), [vx, vz] = headingVec(heading + leeway), run = speed * KN * age;
  const fix = { x: x + vx * run - b.x, z: z + vz * run - b.z, h: angleDiff(wrap360(heading + yaw * age), b.heading) };
  if (jump || !entry.fix || Math.hypot(fix.x, fix.z) > 25 || Math.abs(fix.h) > 70) {
    b.x += fix.x; b.z += fix.z; b.heading = wrap360(b.heading + fix.h); b.pushX = b.pushZ = 0;
    Object.assign(b, { speed, heel, yawRate: yaw, leeway, mainSheet: main, headSheet: head, ballast });
    entry.fix = { x: 0, z: 0, h: 0 };
  } else {
    entry.fix = fix;
    b.speed += (speed - b.speed) * 0.5; b.heel += (heel - b.heel) * 0.3; b.yawRate += (yaw - b.yawRate) * 0.5; b.leeway = leeway; b.ballast += (ballast - b.ballast) * 0.3;
    b.mainSheet += (main - b.mainSheet) * 0.5; b.headSheet += (head - b.headSheet) * 0.5;
  }
  b.rudderCmd = rudder; b.damage = damage; b.irons = !!(flags & IRONS);
  b.lost = { ...(flags & LOST_CODE && { code0: true }), ...(flags & LOST_KITE && { gennaker: true }) };
  b.reefTarget = Math.round(reefTarget); b.headsailTarget = SAILS[Math.round(sailTarget)]; b.ballastTarget = ballastTarget;
  // Le manovre hanno la loro durata anche qui; a manovra finita comanda quello che dice il proprietario.
  if (b.reefTimer <= 0 && reef === reefTarget) b.reef = Math.round(reef);
  if (b.headTimer <= 0 && sail === sailTarget && b.headsail !== SAILS[sail]) b.headsail = SAILS[Math.round(sail)];
  entry.started = !!(flags & STARTED); entry.ocs = !!(flags & OCS); entry.finished = !!(flags & FINISHED);
  entry.leg = Math.min(Math.round(leg), marks); entry.penalty = penalty; entry.owed = Math.round(owed);
  entry.time = finish >= 0 ? finish : null; if (start >= 0) entry.startTime = start;
}
