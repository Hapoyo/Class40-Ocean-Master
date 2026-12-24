/** La terra attorno al campo di regata, disegnata sotto a qualunque carta: `view` sa passare dai metri ai pixel. */
import { relief } from './relief.js';

/** Immagine di una griglia, preparata una volta sola per ogni posto. */
const art = (grid) => (grid?.dry ? grid.art ??= relief(grid.h, grid.n, { metres: grid.step }).canvas : null);
export function drawCoast(g, view, land) {
  if (!land || land.empty) return;
  const near = art(land.near), far = art(land.far), { scale } = view, corner = (grid) => view.toScreen(-grid.half - land.dx, -grid.half - land.dz);
  g.imageSmoothingEnabled = true;
  if (far) {
    const [x, y] = corner(land.far), side = land.far.half * 2 * scale;
    // Dove c'è la griglia fitta quella larga non serve: la si ritaglia via.
    if (near) { const [u, v] = corner(land.near), s = land.near.half * 2 * scale; g.save(); g.beginPath(); g.rect(x, y, side, side); g.rect(u + s, v, -s, s); g.clip(); g.drawImage(far, x, y, side, side); g.restore(); } else g.drawImage(far, x, y, side, side);
  }
  if (near) { const [x, y] = corner(land.near), side = land.near.half * 2 * scale; g.drawImage(near, x, y, side, side); }
}
