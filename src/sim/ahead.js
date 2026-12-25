/**
 * Previsioni: come si muoverà una barca nei prossimi secondi e dove porta una rotta con scarroccio e corrente. I numeri vengono da virate,
 * poggiate e strambate fatte davvero con le quattro barche: dopo quindici secondi si sbaglia di pochi metri.
 */
import { KN, angleDiff, bearing, clamp, deg, headingVec, rad, wrap360 } from '../core/math.js';

export const STILL = { speed: 0, dir: 0 };
const PLAIN = 0.62; // resa poggiando col fiocco, prima che salga la vela da andature portanti

/** Gradi al secondo con cui si accosta quando mancano `err` gradi alla rotta voluta e si fanno `v` nodi. */
export function turning({ handling: { turn, turnMax } }, v, err) {
  const most = Math.min(turnMax, 1.2 + 0.79 * turn * v) * 1.1;
  return clamp(err * 0.22, -most, most);
}
/** Velocità dopo `dt` secondi, se quell'andatura ne darebbe `goal`: si rallenta in fretta e si riparte piano. */
export function pace({ handling: { gain = 0.006 } }, v, goal, dt = 1) {
  return Math.max(0, v + (goal > v ? gain : 0.014) * (goal * goal - v * v) * dt);
}
/** Velocità che la barca può dare a quell'andatura con la vela di prua che ha su adesso. */
export function promise({ spec, skill, headsail }, tws, twa) {
  return spec.polar.speed(tws, twa) * skill * (Math.abs(twa) > 85 && !spec.sails.heads[headsail]?.flying ? PLAIN : 1);
}
/** Metri al secondo della corrente, verso est e verso sud. */
export const flow = ({ speed, dir }) => headingVec(dir).map((v) => v * speed * KN);

/** Angolo al vento della scia sul fondo tenendo `twa` gradi sulle mure `tack`: la corrente la sposta. */
export function trail(twd, tack, twa, speed, { speed: k, dir }) {
  if (!k) return twa;
  const [x, z] = headingVec(twd - tack * twa), [cx, cz] = headingVec(dir);
  return clamp(tack * angleDiff(twd, bearing(0, 0, x * speed + cx * k, z * speed + cz * k)), 8, 176);
}
/** Correzione di prua per compensare scarroccio e corrente trasversale. */
export function crab(course, speed, leeway, current) {
  const cross = Math.sin(rad(angleDiff(current.dir, course))) * current.speed;
  return -leeway - deg(Math.asin(clamp(cross / Math.max(2, speed), -0.6, 0.6)));
}

/**
 * Acqua fra la boa e il centro della barca tirando di bolina sulle mure `tack`, virata compresa se adesso si è sulle altre. Negativa se la boa
 * resterebbe dal lato sbagliato. Prova la rotta un passo alla volta, sul vento che si vede arrivare se c'è `forecast`.
 */
export function clearance(boat, mark, tack, { twd, tws, current = STILL, forecast = null }, lee) {
  const { spec } = boat, [ox, oz] = flow(current);
  let { x, z, heading: h, speed: v } = boat, gap = 0, near = Infinity;
  for (let t = 0; t < 150;) {
    const air = forecast ? forecast(x, z, t) : { twd, tws }, err = angleDiff(air.twd - tack * spec.polar.targets(air.tws).up.twa, h);
    const dt = Math.abs(err) > 3 ? 1 : 3, rate = dt > 1 ? err : turning(spec, v, err); // finché gira un secondo alla volta, poi di tre in tre
    v = pace(spec, v, spec.polar.speed(air.tws, angleDiff(air.twd, h)) * boat.skill, dt);
    const [fx, fz] = headingVec(h + (dt > 1 ? rate : rate / 2) - tack * lee), sx = (fx * v * KN + ox) * dt, sz = (fz * v * KN + oz) * dt;
    const mx = mark.x - x, mz = mark.z - z, k = clamp((mx * sx + mz * sz) / (sx * sx + sz * sz || 1e-6), 0, 1), d = Math.hypot(mx - sx * k, mz - sz * k);
    if (d < near) { near = d; gap = -tack * Math.sign(mz * sx - mx * sz) * d; } else if (d > near + 12) break;
    x += sx; z += sz; h = wrap360(h + rate); t += dt;
  }
  return gap;
}
