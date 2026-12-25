/**
 * Occhio avanti: prova le rotte possibili simulandole per un quarto di minuto, con la virata e la perdita di velocità
 * vere, contro quello che le altre barche stanno per fare. Sceglie quella che costa meno fra sicurezza, regole e strada persa.
 * Chi deve dare strada si muove presto e passa di poppa; chi ha diritto tiene la rotta e si scosta solo se l'altro non lo fa.
 */
import { KN, angleDiff, bearing, clamp, headingVec, wrap360 } from '../core/math.js';
import { flow, pace, promise, turning } from '../sim/ahead.js';
import { lineSide } from './course.js';
import { giveWay } from './rules.js';

const HORIZON = 15;                 // secondi guardati avanti, un punto al secondo
let HALF = 3.8, BEAM = 2.3, FLOW = [0, 0];         // scafo come capsula, semilunghezza dell'asse e semilarghezza; corrente in m/s
const SEE = 130;                    // m entro cui un'altra barca conta; di più per chi va molto forte
const FAN = [7, -7, 14, -14, 22, -22, 32, -32, 45, -45, 62, -62, 85, -85, 110, -110, 140, -140];
const ACT = 7, HOPE = 3;             // s: chi ha diritto tiene la rotta e si scosta solo se il contatto è più vicino di così (RRS 14); meno se l'altro sta già accostando
const TRUST = 4;                    // s sotto i quali, fra computer, chi ha diritto smette di contare sull'altro
const PATIENCE = 4;                 // s di attesa prima di farsi largo per virare
const BEACH = 34;                   // m dalla riva sotto cui non si vuole passare

/** Traiettoria prevista: x, z, direzione dello scafo e andatura, secondo per secondo. */
export function roll(boat, heading, luff, tws, twd, out = new Float32Array((HORIZON + 1) * 5)) {
  let { x, z, heading: h, speed: v } = boat, rate = boat.yawRate;
  const lee = Math.min(5, Math.abs(boat.leeway)), free = heading === null || boat.irons; // presa nel vento non governa
  for (let t = 0, i = 0; t <= HORIZON; t++, i += 5) {
    const [fx, fz] = headingVec(h), twa = angleDiff(twd, h);
    out[i] = x; out[i + 1] = z; out[i + 2] = fx; out[i + 3] = fz; out[i + 4] = twa;
    // Senza un'intenzione nota si prosegue la curva in corso ancora per tre secondi.
    rate = free ? (t < 3 ? rate : 0) : turning(boat.spec, v, angleDiff(heading, h));
    v = pace(boat.spec, v, luff || boat.irons ? 0 : promise(boat, tws, twa));
    const [cx, cz] = headingVec(h + rate / 2 - Math.sign(twa) * lee);
    x += cx * v * KN + FLOW[0]; z += cz * v * KN + FLOW[1]; h = wrap360(h + rate);
  }
  return out;
}

/** Misure della classe in regata e corrente del campo, uguali per tutte le previsioni. */
export function hull({ ship, nose, current }) { BEAM = ship.contour.widest + 0.07; HALF = nose - BEAM; FLOW = flow(current); }
const toSegment = (px, pz, cx, cz, fx, fz) => { const k = clamp((px - cx) * fx + (pz - cz) * fz, -HALF, HALF); return Math.hypot(px - cx - fx * k, pz - cz - fz * k); };
/** Acqua fra due scafi in metri, zero se si toccano. */
export function gap(a, b, i, j = i) {
  const ax = a[i], az = a[i + 1], afx = a[i + 2], afz = a[i + 3], bx = b[j], bz = b[j + 1], bfx = b[j + 2], bfz = b[j + 3], dx = bx - ax, dz = bz - az;
  const centre = Math.hypot(dx, dz);
  if (centre > 2 * (HALF + BEAM) + 18) return centre - 2 * (HALF + BEAM);
  // Assi che si incrociano: scafi sovrapposti.
  const cross = afx * bfz - afz * bfx;
  if (Math.abs(cross) > 1e-3) { const s = (dx * bfz - dz * bfx) / cross, u = (dx * afz - dz * afx) / cross; if (Math.abs(s) <= HALF && Math.abs(u) <= HALF) return 0; }
  const d = Math.min(toSegment(ax + afx * HALF, az + afz * HALF, bx, bz, bfx, bfz), toSegment(ax - afx * HALF, az - afz * HALF, bx, bz, bfx, bfz),
    toSegment(bx + bfx * HALF, bz + bfz * HALF, ax, az, afx, afz), toSegment(bx - bfx * HALF, bz - bfz * HALF, ax, az, afx, afz));
  return Math.max(0, d - 2 * BEAM);
}

/** Traiettoria prevista di un'altra barca, calcolata una volta e usata da tutti. */
function foresee(entry, race, env) {
  const c = entry.foreseen;
  if (c && race.clock - c.at < 0.2 && race.clock >= c.at) return c.path;
  const path = roll(entry.boat, entry.intent ?? null, !!entry.easing, env.tws, env.twd, c?.path);
  entry.foreseen = { at: race.clock, path, straight: c?.straight };
  return path;
}

/** Se un'altra barca ha solo annunciato la virata potrebbe rinunciare: ecco dove andrebbe tirando dritto. */
function undecided({ boat, intent, foreseen }, env) {
  if (!Number.isFinite(intent) || Math.abs(boat.twa) < 36 || Math.sign(angleDiff(env.twd, intent)) === Math.sign(boat.twa)) return null;
  return (foreseen.straight = roll(boat, boat.heading, false, env.tws, env.twd, foreseen.straight));
}

/** Due barche ferme una contro l'altra: chi ha la prua addosso molla le vele e poggia, l'altra riparte. */
function stuck({ boat }, near) {
  if (boat.speed > 2.6) return null;
  for (const { path, other, yields } of near) {
    if (other.speed > 2.6 || gap(path, roll(boat, null, true, 0, 0), 0) > 1.2) continue;
    const mine = Math.abs(angleDiff(bearing(boat.x, boat.z, other.x, other.z), boat.heading)), its = Math.abs(angleDiff(bearing(other.x, other.z, boat.x, boat.z), other.heading));
    return (mine < 70 && its < 70 ? yields : mine < its) ? 'spinge' : 'libera'; // prua contro prua cede chi deve dare strada
  }
  return null;
}

/**
 * Due scafi a contatto si staccano subito: chi è a destra accosta a destra, chi è a sinistra a sinistra, qualunque
 * fosse la rotta voluta. Altrimenti ognuna spinge contro l'altra e restano agganciate.
 */
function part(entry, near, env) {
  const { boat } = entry, here = roll(boat, null, true, 0, 0);
  for (const { other, path } of near) {
    if (gap(path, here, 0) > 0.7) continue;
    const at = angleDiff(bearing(boat.x, boat.z, other.x, other.z), boat.heading), between = angleDiff(other.heading, boat.heading);
    if (Math.abs(between) > 100) continue; // di controbordo si sfilano da sole
    const away = at > 0 ? -1 : 1, ramming = Math.abs(at) < 40 && other.speed < boat.speed + 1;
    let heading = wrap360(boat.heading + between / 2 + away * (Math.abs(at) > 140 ? 0 : 28));
    const twa = angleDiff(env.twd, heading); if (Math.abs(twa) < 34) heading = wrap360(env.twd - (Math.sign(boat.twa) || 1) * 36); // nel vento ci si fermerebbe addosso
    return { heading, luff: ramming, urgent: true, risk: 500 };
  }
  return null;
}

/**
 * Rotta da tenere davvero, volendo andare per `want`. Ritorna { heading, luff, urgent, risk }.
 * `last`: scelta precedente, per non cambiare idea a ogni istante. `ask`: basta sapere quanto rischia `want`.
 * `lay`: arrivando a una boa di bolina, le mure giuste (`side`), se da qui si passa (`fine`) e di quanti gradi si può poggiare senza perdere il passaggio.
 */
export function lookAhead(entry, race, env, want, { luff = false, last = null, span = 0.2, ask = false, lay = null } = {}) {
  const { boat } = entry, near = [], early = -race.clock, { nose } = race, see = Math.max(SEE, boat.speed * KN * 16);
  hull(race);
  for (const o of race.entries) {
    if (o === entry || Math.abs(o.boat.x - boat.x) > see || Math.abs(o.boat.z - boat.z) > see) continue;
    // Chi sta virando non ha diritti, ma fra pochi secondi li avrà: conviene scostarsi subito.
    const yields = race.umpire.duty(entry, o).entry === entry || o.finished || (o.boat.tacking && !boat.tacking && giveWay(boat, o.boat).boat === boat), human = !!o.human;
    near.push({ other: o.boat, path: foresee(o, race, env), straight: undecided(o, env), yields, human, leaves: !human && !!o.skipper.nav.tack && o.skipper.nav.tack !== Math.sign(o.boat.twa) });
  }
  const floats = race.floats.filter((f) => Math.hypot(f.x - boat.x, f.z - boat.z) < 90);
  const free = { heading: want, luff, urgent: false, risk: 0 }; // via libera
  const land = race.land && race.land.shore(boat.x, boat.z) < Math.max(150, boat.speed * KN * (HORIZON + 3) + BEACH) ? race.land : null;
  if (!near.length && !floats.length && !land && (early <= 0 || early > 60)) return free;

  const locked = stuck(entry, near);
  if (locked) return locked === 'spinge' ? { heading: wrap360(env.twd - (Math.sign(boat.twa) || 1) * 80), luff: true, urgent: true, risk: 999 } : { ...free, luff: false };

  const apart = part(entry, near, env);
  if (apart) return apart;

  // A virata iniziata si finisce: tornare indietro o fermarsi nel vento è peggio.
  const turning = Math.abs(boat.twa) < 36 && Math.abs(angleDiff(env.twd, want)) > 30;
  const tack = (turning ? Math.sign(angleDiff(env.twd, want)) : Math.sign(boat.twa)) || 1, path = new Float32Array((HORIZON + 1) * 5), wanted = angleDiff(env.twd, want);
  /** Costo in sicurezza di una rotta; smette di contare appena supera `limit`. */
  const danger = (heading, ease, limit, escape = true) => {
    roll(boat, heading, ease, env.tws, env.twd, path);
    const turned = Math.sign(angleDiff(env.twd, heading)) !== tack;
    let cost = 0;
    for (const o of near) {
      // Chi cambia mure non ha diritti finché non ha finito, e poi deve lasciare all'altro il tempo di scostarsi.
      const yields = o.yields || turned || turning, firm = !yields && o.human;
      // Contro una persona chi ha diritto tiene duro. Fra computer, che si dicono dove vanno, resta un margine per gli imprevisti.
      const water = firm ? (escape ? 2.5 : 1.2) : !yields ? 2.5 : turned ? (o.human ? 11 : 9) : 7 + (o.human ? 2 : 0), until = !firm || escape ? HORIZON : Math.abs(o.other.yawRate) > 2.5 ? HOPE : ACT;
      for (let t = 1, i = 5; t <= until; t++, i += 5) {
        let d = gap(path, o.path, i);
        if (turned && o.straight) d = Math.min(d, gap(path, o.straight, i)); // non ci si fida di una virata solo annunciata
        if (d > water + 8) continue;
        if (yields && d > 0) { // davanti alla prua dell'altra serve molta più acqua che dietro
          const rx = path[i] - o.path[i], rz = path[i + 1] - o.path[i + 1], ahead = rx * o.path[i + 2] + rz * o.path[i + 3], off = Math.abs(rx * -o.path[i + 3] + rz * o.path[i + 2]);
          if (ahead > 5 && off < 11) d = Math.max(0.1, d - 7);
        }
        if (d >= water) continue;
        cost += (d < 0.4 ? 260 : 60 * (1 - d / water) ** 2) * (1 - t / 22) * (yields || firm || t <= TRUST ? 1 : 0.15);
        if (cost > limit) return cost;
      }
    }
    for (const f of floats) for (let i = 5; i < path.length; i += 5) {
      const d = toSegment(f.x, f.z, path[i], path[i + 1], path[i + 2], path[i + 3]) - BEAM - f.radius, water = f.heavy ? 6 : 3.5;
      if (d < water) cost += (d < 0.5 ? 200 : 40 * (1 - d / water) ** 2) * (1 - i / 110);
    }
    if (land) for (let t = 1, i = 5; t <= HORIZON; t++, i += 5) {
      const d = land.shore(path[i], path[i + 1]) - nose;
      if (d < BEACH) { cost += (d < 9 ? 160 : 34 * (1 - d / BEACH) ** 2) * (1 - t / 22); if (cost > limit) return cost; }
    }
    // Oltre la linea prima del via si paga: meglio frenare.
    for (let t = 1, i = 5; t <= HORIZON && t < early - 0.3; t++, i += 5) if (lineSide(race.course, path[i] + path[i + 2] * nose, path[i + 1] + path[i + 3] * nose) > -1.5) cost += 30;
    return cost;
  };

  const pinned = Math.sign(wanted) !== tack && !turning, waited = pinned ? last?.waited ?? 0 : 0; // da quanto si vorrebbe virare e non si può
  const base = danger(want, luff, Infinity, false);
  if (base < 1) return free;
  if (ask) return { ...free, urgent: true, risk: base };
  let best = { ...free, risk: base, cost: base < 1 ? base : danger(want, luff, Infinity) }; // chi si deve scostare guarda la via d'uscita fino in fondo
  const test = (heading, ease, price) => {
    if (price >= best.cost) return;
    const risk = danger(heading, ease, best.cost + 5 - price), cost = risk + price - (last && last.luff === ease && Math.abs(angleDiff(last.heading, heading)) < 6 ? (pinned && Math.sign(angleDiff(env.twd, heading)) === tack ? 0 : 12) : 0); // cambiare idea a ogni istante è il modo migliore per toccarsi
    if (cost < best.cost) best = { heading, luff: ease, urgent: true, risk, cost };
  };
  const flip = turning ? 90 : near.some((o) => o.yields) ? 28 : 60; // chi ha diritto non si butta in virata
  // Chi vorrebbe virare e non può resta sulle sue mure all'angolo giusto, non sulla rotta che gli è capitata scansandosi.
  const mirror = Math.abs(wanted) > 130 ? Math.abs(wanted) : clamp(Math.abs(wanted), 36, boat.spec.polar.targets(env.tws).up.twa), kept = wrap360(env.twd - tack * mirror);
  const fetching = lay?.fine && lay.side === tack && !turning;
  const price = (heading) => {
    const twa = angleDiff(env.twd, heading), off = Math.abs(angleDiff(heading, want)), other = Math.sign(twa) !== tack;
    if (Math.abs(twa) < 34) return 60 + off;
    const round = !turning && Math.abs(angleDiff(heading, boat.heading)) > 125 ? 80 : 0; // un giro quasi completo non è una scansata
    if (!other && Math.sign(wanted) !== tack) return 14 + Math.min(30, waited * 1.5) + Math.abs(angleDiff(heading, kept)) * 0.4; // si rimanda la manovra, ma non all'infinito
    // Chi ha diritto, se deve scostarsi, orza: poggiando andrebbe addosso a chi gli passa di poppa.
    const down = holding && !other && Math.abs(twa) > Math.abs(wanted) + 1 ? 30 : 0;
    const lost = fetching && !other ? Math.max(0, Math.abs(twa) - Math.abs(wanted) - lay.spare) * 1.2 : 0; // poggiando si perderebbe il passaggio alla boa: meglio rallentare
    return off * 0.45 + down + round + lost + (other && Math.sign(wanted) === tack ? flip : 0);
  };
  const holding = !turning && !near.some((o) => o.yields);
  const steady = pinned ? kept : wrap360(Math.abs(boat.twa) < 36 ? env.twd - tack * 42 : boat.heading);
  test(steady, luff, price(steady));
  for (const off of FAN) { const h = wrap360(want + off); test(h, luff, price(h)); }
  if (Math.sign(wanted) !== tack) for (const off of [12, -12, 24, -24, 40, -40]) { const h = wrap360(steady + off); test(h, luff, price(h)); }
  if (!luff && !turning) for (const h of [want, steady, wrap360(steady + 15), wrap360(steady - 15)]) test(h, true, (holding ? 90 : fetching ? 7 : 16) + price(h)); // chi ha diritto usa il timone, non si ferma
  if (pinned && Math.sign(angleDiff(env.twd, best.heading)) === tack) {
    best.waited = waited + (span ?? 0.2);
    // Bloccati da chi naviga accanto, sopravento: si rallenta un poco per farlo sfilare e virare dietro la sua poppa.
    const short = lay && !lay.fine && lay.side === tack; // sotto la layline e chiusa: ogni metro in più è perso
    if (best.waited > (short ? 1.5 : PATIENCE) && !best.luff && early < 0 && boat.speed > (short ? 0.45 : 0.62) * boat.spec.polar.speed(env.tws, boat.twa)) {
      const [fx, fz] = headingVec(boat.heading), L = 2 * nose;
      best.luff = near.some(({ other: o, leaves }) => {
        if (leaves && !short) return false; // sta per virare anche lei: basta aspettare il proprio turno, senza fermarsi
        const dx = o.x - boat.x, dz = o.z - boat.z, ahead = dx * fx + dz * fz, abeam = (-dx * fz + dz * fx) * tack; // positivo dal lato del vento
        return Math.sign(o.twa) === tack && abeam > 0 && abeam < 6 * L && ahead > -3.5 * L && ahead < 1.5 * L;
      });
    }
  }
  return best;
}
