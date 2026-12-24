/**
 * Dove si è perso. Per ogni istante si confronta la strada fatta con quella di una barca perfetta nel vento medio del lato:
 * il tempo che manca alla boa, bordeggiando se serve, deve calare di un secondo al secondo. Ciò che non cala è perso, e si guarda perché:
 * partenza, virate, layline superate, vento più debole o contrario, giri larghi alle boe, velocità sotto la polare.
 */
import { KN, angleDiff, bearing, distance, headingVec, rad } from '../core/math.js';

const TURNING = 26;  // s dopo una virata in cui il rallentamento è ancora colpa sua
const BEFORE = 4;    // s prima, quando si comincia a girare
const ROUND = 55;    // m dalla boa in cui si sta girando
const LEEWAY = 3.5;  // gradi di scarroccio che di bolina ha anche la barca perfetta
const KINDS = { partenza: 'Partenza', manovra: 'Virate e strambate', layline: 'Layline', vento: 'Vento', boa: 'Giri di boa', velocita: 'Velocità', penalita: 'Penalità' };

/** Secondi per coprire (dx, dz) con quel vento: dritti se si può, altrimenti sui due bordi migliori. */
export function sailTime(polar, tws, twd, dx, dz) {
  const d = Math.hypot(dx, dz); if (d < 0.5) return 0;
  const rel = Math.abs(angleDiff(twd, bearing(0, 0, dx, dz))), { up, down } = polar.targets(tws);
  if (rel < up.twa + LEEWAY) return (d * Math.cos(rad(rel))) / (Math.max(0.3, up.speed * Math.cos(rad(up.twa + LEEWAY))) * KN);
  if (rel > down.twa) return (d * -Math.cos(rad(rel))) / (Math.max(0.3, down.vmg) * KN);
  return d / (Math.max(0.3, polar.speed(tws, rel)) * KN);
}
const mean = (list) => { let s = 0, x = 0, z = 0; for (const [tws, twd] of list) { s += tws; x += Math.sin(rad(twd)); z += Math.cos(rad(twd)); } return { tws: s / Math.max(1, list.length), twd: ((Math.atan2(x, z) * 180) / Math.PI + 360) % 360 }; };

/** Lati del percorso con il vento medio che ci ha trovato la flotta. */
export function legs(tape) {
  const { course, ship } = tape, stops = [{ x: course.line.x, z: course.line.z }, ...course.marks, course.finish];
  const winds = stops.slice(1).map(() => []);
  for (let k = 0; k < tape.n; k += 4) { if (tape.clock[k] < 0) continue; for (const b of tape.boats) { const r = tape.row(b, k), i = Math.max(0, r.leg); if (r.leg < 99 && winds[i]) winds[i].push([r.tws, r.twd]); } }
  return stops.slice(1).map((to, i) => {
    const from = stops[i], wind = winds[i].length ? mean(winds[i]) : { tws: tape.race.course.tws ?? 12, twd: course.twd }, brg = bearing(from.x, from.z, to.x, to.z), rel = Math.abs(angleDiff(wind.twd, brg)), { up, down } = ship.polar.targets(wind.tws);
    return { i, from, to, ...wind, name: rel < up.twa + 4 ? 'bolina' : rel > down.twa - 4 ? 'poppa' : 'lasco', ideal: sailTime(ship.polar, wind.tws, wind.twd, to.x - from.x, to.z - from.z) };
  });
}

/** Secondi ideali che mancano all'arrivo da un punto del lato `leg`. */
export function toGo(tape, sides, x, z, leg) {
  if (leg >= sides.length) return 0;
  const s = sides[Math.max(0, leg)]; let t = sailTime(tape.ship.polar, s.tws, s.twd, s.to.x - x, s.to.z - z);
  for (let i = Math.max(0, leg) + 1; i < sides.length; i++) t += sides[i].ideal;
  return t;
}

/** Secondi persi da una barca, momento per momento, con il motivo. */
export function losses(tape, boat, sides) {
  const { polar } = tape.ship, { entry } = boat, out = [], turns = [];
  const add = (kind, t, dt, lost, extra) => { const last = out.at(-1); if (last && last.kind === kind && last.leg === extra.leg && last.key === extra.key && t - last.to < 6) { last.lost += lost; last.to = t + dt; last.sum += extra.v ?? 0; last.wide += extra.wide ?? 0; last.count++; if (Math.abs(extra.peak ?? 0) > Math.abs(last.peak)) last.peak = extra.peak; } else out.push({ kind, from: t, to: t + dt, lost, sum: extra.v ?? 0, wide: extra.wide ?? 0, count: 1, peak: extra.peak ?? 0, x: extra.x, z: extra.z, leg: extra.leg, key: extra.key }); };
  // Cambi di mure: la prima metà del giro è già tempo perso.
  for (let k = 1; k < tape.n; k++) { const a = tape.row(boat, k - 1), b = tape.row(boat, k); if (tape.clock[k] > 0 && a.leg >= 0 && b.leg < 99 && Math.sign(a.twa) !== Math.sign(b.twa) && Math.abs(angleDiff(b.heading, a.heading)) < 60) turns.push({ t: tape.clock[k], up: Math.abs(b.twa) < 90 }); }
  let turn = 0;
  for (let k = 0; k < tape.n - 1; k++) {
    const t = tape.clock[k], dt = tape.clock[k + 1] - t; if (t < 0 || dt <= 0) continue;
    const a = tape.row(boat, k), b = tape.row(boat, k + 1); if (a.leg < 0 || a.leg >= sides.length || b.leg !== a.leg) continue;
    const s = sides[a.leg], mark = s.to, dx = mark.x - a.x, dz = mark.z - a.z, d = Math.hypot(dx, dz), now = sailTime(polar, s.tws, s.twd, dx, dz), then = sailTime(polar, s.tws, s.twd, mark.x - b.x, mark.z - b.z), lost = dt - (now - then);
    while (turn < turns.length && t > turns[turn].t + TURNING) turn++;
    const m = turns[turn], place = { leg: a.leg, x: a.x, z: a.z };
    if (m && t > m.t - BEFORE) { add('manovra', t, dt, lost, { ...place, key: `${m.t}`, v: a.speed, peak: m.up ? 1 : -1 }); continue; }
    if (d < ROUND || (a.leg && distance(a.x, a.z, s.from.x, s.from.z) < ROUND)) { add('boa', t, dt, lost, { ...place, key: d < ROUND ? a.leg : a.leg - 1 }); continue; }
    const rel = angleDiff(s.twd, bearing(0, 0, dx, dz)), { up, down } = polar.targets(s.tws), over = s.name === 'bolina' ? Math.abs(rel) - up.twa - LEEWAY : s.name === 'poppa' ? down.twa - Math.abs(rel) : 0;
    if (over > 3 && d > 90) { add('layline', t, dt, lost, { ...place, key: Math.sign(rel), v: over, peak: d * Math.sin(rad(over)) }); continue; }
    // Quanto avrebbe fatto qui, nel suo vento, una barca portata alla perfezione sulle stesse mure.
    const local = polar.targets(a.tws), side = Math.sign(a.twa) || 1;
    const best = s.name === 'bolina' ? local.up : s.name === 'poppa' ? local.down : { twa: Math.abs(angleDiff(a.twd, bearing(0, 0, dx, dz))), speed: polar.speed(a.tws, angleDiff(a.twd, bearing(0, 0, dx, dz))) };
    const [hx, hz] = headingVec(a.twd - side * (best.twa + (s.name === 'bolina' ? LEEWAY : 0))), run = best.speed * KN * dt, could = dt - (now - sailTime(polar, s.tws, s.twd, dx - hx * run, dz - hz * run));
    add('vento', t, dt, could, { ...place, key: side, v: a.tws, peak: angleDiff(a.twd, s.twd) }); add('velocita', t, dt, lost - could, { ...place, key: 'v', v: a.speed / Math.max(1, polar.speed(a.tws, a.twa)), wide: Math.abs(a.twa) - best.twa });
  }
  // Partenza: ritardo sulla linea e velocità ancora da prendere.
  if (entry.started || Number.isFinite(entry.startTime)) {
    const t0 = entry.startTime ?? 0, r = tape.at(boat, t0), full = polar.targets(r.tws).up.speed, share = Math.min(1, r.speed / Math.max(1, full));
    out.push({ kind: 'partenza', from: Math.max(tape.start, t0 - 15), to: t0, at: t0, lost: entry.ocs ? 0 : t0 + (1 - share) * 7, share, late: t0, x: r.x, z: r.z, leg: 0, count: 1, sum: 0, peak: 0 });
  }
  if (entry.penalty) { const n = tape.notes.filter((x) => x.id === boat.id && x.seconds); (n.length ? n : [{ clock: entry.time ?? tape.end, seconds: entry.penalty }]).forEach((x) => { const r = tape.at(boat, x.clock); out.push({ kind: 'penalita', from: x.clock - 8, to: x.clock, at: x.clock, lost: x.seconds, why: x.type, x: r.x, z: r.z, leg: r.leg, count: 1, sum: 0, peak: 0 }); }); }
  return out;
}
/** Somma per motivo. */
export function totals(list) { const sum = Object.fromEntries(Object.keys(KINDS).map((k) => [k, 0])); for (const e of list) sum[e.kind] += e.lost; return sum; }
export const kindName = (kind) => KINDS[kind];
/** Arrivata davvero: chi si ritira ha finito la sua regata, ma senza un tempo. */
export const home = (entry) => entry.finished && !entry.out;

const comma = (v, d = 1) => v.toFixed(d).replace('.', ',');
const stamp = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

/**
 * Il racconto della regata di una barca: { place, gap, first, moments, totals, theirs }.
 * `moments`: i punti dove ha perso di più, ognuno con istante, secondi, titolo e spiegazione.
 */
export function review(tape, me, rival = null) {
  const sides = legs(tape), mine = losses(tape, me, sides), list = tape.race.standings().map((s) => s.entry), place = list.indexOf(me.entry) + 1;
  const first = rival ?? tape.boats.find((b) => b.entry === list[place === 1 ? 1 : 0]) ?? null, theirs = first ? losses(tape, first, sides) : [], sum = totals(mine), their = totals(theirs), turnsOf = (l) => l.filter((e) => e.kind === 'manovra'), other = turnsOf(theirs);
  const usual = other.length ? other.reduce((s, e) => s + e.lost, 0) / other.length : 7, moments = [], push = (e, lost, title, text) => { if (lost > 1.5) moments.push({ kind: e.kind, at: e.at ?? (e.from + e.to) / 2, from: e.from, to: e.to, lost, title, text, x: e.x, z: e.z }); };
  const tws = (leg) => sides[leg]?.tws ?? 0;
  for (const e of mine) {
    const leg = sides[Math.min(sides.length - 1, Math.max(0, e.leg))], when = `a ${stamp(e.at ?? e.from)}`;
    if (e.kind === 'partenza') push(e, e.lost, 'Partenza', `${e.late < 1.5 ? 'Sulla linea al colpo' : `Linea tagliata ${Math.round(e.late)} s dopo il via`}, al ${Math.round(e.share * 100)}% della velocità.`);
    else if (e.kind === 'penalita') push(e, e.lost, 'Penalità', `${{ ocs: 'Oltre la linea al via', touch: 'Boa toccata', contact: 'Contatto senza precedenza' }[e.why] ?? 'Secondi aggiunti al tempo'}, ${when}.`);
    else if (e.kind === 'manovra') push(e, e.lost, e.peak > 0 ? 'Virata' : 'Strambata', `${when.replace('a', 'A')}. ${e.lost > usual * 1.35 ? `Le sue costano in media ${Math.round(usual)} s.` : 'Pulita: il tempo è quello che serve.'}`.replace('Le sue', first ? `Quelle di ${first.entry.player ? 'te' : first.entry.name}` : 'Una buona'));
    else if (e.kind === 'layline') push(e, e.lost, 'Layline superata', `${e.key > 0 ? 'Mure a dritta' : 'Mure a sinistra'}, ${Math.round(e.peak / 10) * 10} m oltre: si poteva ${leg.name === 'poppa' ? 'strambare' : 'virare'} prima.`);
    else if (e.kind === 'boa') push(e, e.lost, `Giro della ${(tape.course.marks[e.key]?.name ?? 'boa').toLowerCase()}`, `${when.replace('a', 'A')}. Giro largo o rallentato.`);
    else if (e.kind === 'vento') { const v = e.sum / e.count, turn = Math.abs(e.peak); push(e, e.lost, v < tws(e.leg) - 0.7 ? 'Raffiche mancate' : 'Bordo contrario', v < tws(e.leg) - 0.7 ? `${comma(v)} nodi in questo tratto, contro ${comma(tws(e.leg))} di media.` : `Il vento era girato di ${Math.round(turn)}°: l’altro bordo portava di più.`); }
  }
  // La velocità si perde un poco dappertutto: si dice lato per lato, distinguendo chi va piano da chi tiene un angolo sbagliato.
  for (const s of sides) {
    const part = mine.filter((e) => e.kind === 'velocita' && e.leg === s.i); if (!part.length) continue;
    const add = (key) => part.reduce((n, e) => n + e[key], 0), n = add('count'), pace = Math.round((add('sum') / n) * 100), off = Math.round(add('wide') / n), worst = part.reduce((a, b) => (b.lost > a.lost ? b : a)), leg = `${s.name[0].toUpperCase()}${s.name.slice(1)}`;
    const text = Math.abs(off) >= 3 && s.name !== 'lasco' && pace > 95 ? `${leg} ${Math.abs(off)}° troppo ${off > 0 ? (s.name === 'poppa' ? 'poggiata' : 'larga') : s.name === 'poppa' ? 'orzata' : 'stretta'}.` : `${leg} al ${Math.min(pace, 100)}% della polare.`;
    push({ ...worst, from: part[0].from, to: part.at(-1).to, at: (worst.from + worst.to) / 2 }, add('lost'), Math.abs(off) >= 3 && pace > 95 ? 'Angolo' : 'Velocità', text);
  }
  moments.sort((a, b) => b.lost - a.lost);
  const gap = first && home(me.entry) && home(first.entry) ? me.entry.time - first.entry.time : null;
  return { place, gap, first, sides, moments, totals: sum, theirs: their, turns: turnsOf(mine).length, theirTurns: other.length };
}
