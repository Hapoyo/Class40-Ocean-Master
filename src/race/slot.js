/**
 * Il varco: quando virare arrivando alla boa di bolina. Prova la manovra intera fino alla boa, adesso o fra qualche secondo, contro la strada che
 * faranno le altre barche, e sceglie il momento in cui si passa senza chiudere nessuno perdendo meno tempo. Chi non trova posto prosegue, sfila
 * dietro la poppa di chi ha la precedenza e vira dopo. Fra computer ci si dice dove si va.
 */
import { KN, angleDiff, bearing, distance, headingVec, wrap360 } from '../core/math.js';
import { crab, flow, pace, promise, trail, turning } from '../sim/ahead.js';
import { gap, hull } from './planner.js';

const SPAN = 46;                                   // secondi guardati avanti
const LATER = [0, 2, 4, 6, 9, 12, 16, 21, 27, 34]; // s di attesa provati
const FOOT = 18;                                   // gradi da poggiare, aspettando, per sfilare di poppa a chi passa
const FRESH = 1.3;                                 // s per cui vale la strada detta da un'altra barca
const NEAR = 170;                                  // m entro cui un'altra barca conta
const WATER = 8;                                   // m fra due scafi sotto cui si rischia
const SETTLED = 9;                                 // s dopo la virata: da lì chi è mure a sinistra ha il tempo di scostarsi
const LEE = 3;                                     // gradi di scarroccio di bolina
const ROUND = 8;                                   // s in più messi in conto a chi poggia e si rimette in fila
const TRUST = 14;                                  // s entro cui di una virata solo annunciata non ci si fida

/** Strada secondo per secondo: x, z, direzione dello scafo e andatura. `route.aim` dice dove si vuole la prua, `route.past` se la boa è girata. */
function drive(boat, route, { tws, twd }, current, path) {
  const [ox, oz] = flow(current); let { x, z, heading: h, speed: v } = boat, when = 0;
  for (let t = 0, i = 0; t < SPAN; t++, i += 5) {
    const [fx, fz] = headingVec(h), twa = angleDiff(twd, h), want = route.aim(t, x, z, h);
    path[i] = x; path[i + 1] = z; path[i + 2] = fx; path[i + 3] = fz; path[i + 4] = twa;
    if (route.past && !when) when = Math.max(1, t);
    const rate = turning(boat.spec, v, angleDiff(want, h)); v = pace(boat.spec, v, promise(boat, tws, twa));
    const [cx, cz] = headingVec(h + rate / 2 - Math.sign(twa) * LEE);
    x += cx * v * KN + ox; z += cz * v * KN + oz; h = wrap360(h + rate);
  }
  return { path, when, x, z };
}

/** Quello che serve per arrivare a `to`: angoli, scia sul fondo e verso del lato. */
function course(boat, { side: g, axis, floor, x, z }, { tws, twd }, current) {
  const { up } = boat.spec.polar.targets(tws), edge = trail(twd, g, up.twa + LEE, up.speed, current), [ux, uz] = headingVec(twd - g * edge);
  return { g, up, edge, twd, current, ahead: headingVec(axis), under: { x: x - ux * floor, z: z - uz * floor } };
}
/** Verso la boa sulle mure buone: dritti se ci si passa, se no di bolina. Girata la boa si va verso il lato dopo. */
function homing(to, { g, up, edge, twd, current, ahead: [ax, az] }) {
  return { past: false, aim(t, x, z) {
    const mx = x - to.mark.x, mz = z - to.mark.z, beside = (mz * ax - mx * az) * g; // m a lato della boa, dalla parte giusta
    this.past ||= distance(x, z, to.x, to.z) < 14 || (mx * ax + mz * az > 0 && beside > 0 && beside < 16);
    if (this.past) return wrap360(twd - g * 125);
    const brg = bearing(x, z, to.x, to.z), rel = g * angleDiff(twd, brg);
    return rel > edge && rel < 150 ? wrap360(brg + crab(brg, up.speed, -g * LEE, current)) : wrap360(twd - g * up.twa);
  } };
}

/** Dove andrà un'altra barca nei prossimi secondi: lo dice lei se è del computer, se no si suppone che tenga la rotta o che tiri alla boa. */
function lane(o, race, env, to) {
  if (o.lane && race.clock - o.lane.at < FRESH && race.clock >= o.lane.at) return o.lane;
  const { boat } = o, fetching = race.course.marks[o.leg] === to.mark && Math.sign(boat.twa) === to.side && Math.abs(boat.twa) < 80 && distance(boat.x, boat.z, to.x, to.z) < 45 * boat.spec.length;
  const route = fetching ? homing(to, course(boat, to, env, race.current)) : { aim: () => o.intent ?? boat.heading };
  return (o.lane = { at: race.clock, path: drive(boat, route, env, race.current, o.lane?.path ?? new Float32Array(SPAN * 5)).path });
}
/** Se una barca ha detto che virerà ma non ha ancora cominciato potrebbe rinunciare: ecco dove andrebbe tirando dritto. */
function straight(o, { path }, race, env) {
  const { boat } = o, now = Math.sign(boat.twa); let turns = false;
  for (let t = 1; t < TRUST && !turns; t++) turns = Math.sign(path[t * 5 + 4]) !== now;
  return turns && Math.abs(boat.twa) > 36 ? drive(boat, { aim: () => boat.heading }, env, race.current, new Float32Array(SPAN * 5)).path : null;
}

/** Quanto pesa, in secondi, il momento peggiore fra due strade. `shift`: secondi di ritardo della seconda, `wait`: quando comincia la virata della prima. */
function clash(mine, theirs, shift, wait, until) {
  let worst = 0;
  for (let t = 1; t < SPAN - 1 && t <= until; t++) {
    const i = t * 5, j = Math.min(SPAN - 1, t + shift) * 5, d = gap(mine, theirs, i, j); if (d >= WATER) continue;
    // Finché si aspetta basta scostarsi un poco. Virati da un pezzo e mure a dritta, tocca agli altri passare di poppa.
    const right = mine[i + 4] > 0, its = theirs[j + 4] > 0, weight = t < wait ? (its && !right ? 0.35 : 0.12) : right && !its && t > wait + SETTLED ? 0.25 : 1;
    worst = Math.max(worst, weight * (7 + 34 * (1 - d / WATER) ** 2) * (1 - t / 70));
  }
  return worst;
}

/**
 * Quando passare sulle mure `side`: i secondi da aspettare (`wait`, 0 vuol dire adesso), oppure `round` se conviene poggiare, strambare e rimettersi in fila
 * da sotto. `foot`: di quanto poggiare intanto. `to`: arrivo alla boa, come lo dà `Skipper.destination`. `first`: secondi prima dei quali, virando, non si
 * passerebbe ancora.
 */
export function slot(entry, race, env, to, side, first = 0) {
  const { boat } = entry, { twd } = env, c = course(boat, to, env, race.current), { g, up, edge, under } = c, now = Math.sign(boat.twa) || 1, near = [];
  hull(race);
  for (const o of race.entries) if (o !== entry && !o.finished && Math.abs(o.boat.x - boat.x) < NEAR && Math.abs(o.boat.z - boat.z) < NEAR) { const l = lane(o, race, env, to), dry = straight(o, l, race, env); near.push({ path: l.path, shift: Math.round(race.clock - l.at) }); if (dry) near.push({ path: dry, shift: 0, until: TRUST }); }
  const lays = (x, z) => g * angleDiff(twd, bearing(x, z, to.x, to.z)) > edge + 2;
  let pick = null;
  /** Prova una manovra; falso se aspettare ancora non può più convenire. */
  const attempt = (wait, foot = 0, round = false) => {
    const home = homing(to, c), stay = wrap360(twd - now * (up.twa + foot)); let short = side !== g, turned = !round;
    const run = drive(boat, { get past() { return home.past; }, aim(t, x, z, h) {
      if (t < wait) return stay;
      if (!turned) { const twa = angleDiff(twd, h); if (Math.sign(twa) === g || Math.abs(twa) > 150) return wrap360(h - g * 80); turned = true; }
      if (short && !lays(x, z)) { // bordo corto sulle mure sbagliate, finché virando si passa
        const brg = bearing(x, z, under.x, under.z);
        return round && distance(x, z, under.x, under.z) > 20 && -g * angleDiff(twd, brg) > up.twa ? brg : wrap360(twd + g * up.twa);
      }
      short = false; return home.aim(t, x, z);
    } }, env, race.current, new Float32Array(SPAN * 5));
    let cost = (run.when || SPAN + distance(run.x, run.z, to.x, to.z) / (up.speed * KN)) + (round ? ROUND : 0);
    if (pick && cost >= pick.cost - 0.4) return false;
    for (const { path, shift, until = SPAN } of near) cost += clash(run.path, path, shift, wait, Math.min(until, (run.when || SPAN) + 4));
    if (!pick || cost < pick.cost - 0.4) pick = { wait, foot, round, cost, path: run.path };
    return true;
  };
  if (side === g) { for (const more of LATER) { if (!attempt(first + more)) break; if (more > 3) attempt(first + more, FOOT); } }
  else {
    // Prima di arrivare all'altezza della boa.
    const range = distance(boat.x, boat.z, to.mark.x, to.mark.z), before = Math.abs(angleDiff(to.axis, bearing(boat.x, boat.z, to.mark.x, to.mark.z))) < 90 ? range / Math.max(1, boat.speed * KN) - 4 : 0;
    for (const wait of LATER) if ((wait && wait >= before) || !attempt(wait)) break;
    attempt(0, 0, true);
  }
  entry.lane = { at: race.clock, path: pick.path };
  return pick;
}
