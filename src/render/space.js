/** Origine mobile: la scena si disegna vicino a (0,0) anche a molte miglia dalla partenza. */
export const origin = { x: 0, z: 0 };
const CELL = 64;
export function recenter(x, z) {
  origin.x = Math.round(x / CELL) * CELL;
  origin.z = Math.round(z / CELL) * CELL;
}
