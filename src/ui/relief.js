/** Terra disegnata come su una carta nautica: tinta sabbia, ombre dei rilievi con la luce da nord-ovest, linea di costa scura. */
import { clamp, interp } from '../core/math.js';

export const SEA = [16, 47, 64];
const RAMP = [[0, [193, 176, 133]], [250, [181, 160, 117]], [900, [158, 134, 100]], [2000, [140, 121, 101]], [3200, [214, 214, 212]]];
const tint = [0, 1, 2].map((k) => RAMP.map(([h, c]) => [h, c[k]]));
const LUT = Array.from({ length: 321 }, (_, i) => tint.map((t) => interp(t, i * 12.5)));

/**
 * Immagine di `n`×`n` quote. `metres` è il lato di una cella, `unit` quante unità fanno un metro, `wet` la quota sotto cui è acqua.
 * `sea` = null lascia l'acqua trasparente.
 */
export function relief(h, n, { metres, unit = 1, wet = 0.8, sea = null }) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = n;
  const g = canvas.getContext('2d'), image = g.createImageData(n, n), { data } = image, limit = wet * unit;
  let dry = false;
  // Da lontano le pendenze si appiattiscono: si calca la mano perché i monti si leggano ancora.
  const steep = 0.9 * Math.sqrt(clamp(metres / 30, 1, 60)) / (2 * metres * unit);
  for (let j = 0, k = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, k++, o += 4) {
    if (h[k] <= limit) { if (sea) { data[o] = sea[0]; data[o + 1] = sea[1]; data[o + 2] = sea[2]; data[o + 3] = 255; } continue; }
    dry = true;
    const l = i ? h[k - 1] : h[k], r = i < n - 1 ? h[k + 1] : h[k], u = j ? h[k - n] : h[k], d = j < n - 1 ? h[k + n] : h[k];
    const sx = (r - l) * steep, sy = (d - u) * steep, light = clamp((0.62 + 0.55 * sx + 0.55 * sy) / Math.sqrt(1 + sx * sx + sy * sy) / 0.62, 0.45, 1.28);
    const shore = l <= limit || r <= limit || u <= limit || d <= limit, c = LUT[Math.min(320, Math.round(h[k] / unit / 12.5))], f = shore ? 0.42 : light;
    data[o] = c[0] * f; data[o + 1] = c[1] * f; data[o + 2] = c[2] * f; data[o + 3] = 255;
  }
  g.putImageData(image, 0, 0);
  return { canvas, dry };
}
