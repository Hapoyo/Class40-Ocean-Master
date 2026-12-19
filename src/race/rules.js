/** Precedenze semplificate dalle Regole di Regata (RRS 10, 11, 12). */
import { angleDiff, bearing } from '../core/math.js';
import { hullContact } from '../sim/bodies.js';

/** Barca che deve tenersi discosta, con il motivo. */
export function keepClear(a, b) {
  const ta = Math.sign(a.twa) || 1, tb = Math.sign(b.twa) || 1;
  if (ta !== tb) return ta < 0 ? { boat: a, rule: 'mure a sinistra' } : { boat: b, rule: 'mure a sinistra' };
  const brgAB = angleDiff(bearing(a.x, a.z, b.x, b.z), a.heading); // b visto da a
  const brgBA = angleDiff(bearing(b.x, b.z, a.x, a.z), b.heading);
  if (Math.abs(brgAB) > 135 && Math.abs(brgBA) < 90) return { boat: b, rule: 'libera dalla poppa' };
  if (Math.abs(brgBA) > 135 && Math.abs(brgAB) < 90) return { boat: a, rule: 'libera dalla poppa' };
  // Ingaggiate sulle stesse mure: quella sopravento si tiene discosta.
  const aToLeeward = Math.sign(brgBA) !== ta; // a vista da b sul lato opposto al vento
  return aToLeeward ? { boat: b, rule: 'sopravento' } : { boat: a, rule: 'sopravento' };
}

/** Contatto fra i contorni veri dei due scafi. */
export const hullsTouch = (a, b) => hullContact(a, b) !== null;

/** Distanza minima prevista entro `horizon` secondi a rotta e velocità costanti. */
export function closestApproach(a, b, horizon = 25) {
  const v = (s) => { const c = (s.cog * Math.PI) / 180, k = s.sog * 0.514444; return [Math.sin(c) * k, -Math.cos(c) * k]; };
  const [avx, avz] = v(a), [bvx, bvz] = v(b);
  const dx = b.x - a.x, dz = b.z - a.z, vx = bvx - avx, vz = bvz - avz;
  const vv = vx * vx + vz * vz;
  const t = vv < 1e-4 ? 0 : Math.max(0, Math.min(horizon, -(dx * vx + dz * vz) / vv));
  return { time: t, range: Math.hypot(dx + vx * t, dz + vz * t) };
}
