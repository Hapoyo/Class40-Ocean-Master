/** Contorno dello scafo visto dall'alto, uguale a quello del modello 3D: serve per urti, acqua in coperta e distanze. */
import { headingVec, interp } from '../core/math.js';

export class Contour {
  /** `halfBeam` e `sheer`: semilarghezza e quota del bordo lungo la barca, z positiva verso prua. `push`: massa negli urti, kg. */
  constructor({ length, halfBeam, sheer, stations, push }) {
    this.length = length; this.push = push; this.beam = halfBeam; this.edge = sheer;
    this.reach = length / 2 + 0.4;
    // In assi barca [dritta, prua], in senso orario visto dall'alto.
    this.outline = [...[...stations].reverse().map((z) => [this.halfBeam(z), z]), ...stations.map((z) => [-this.halfBeam(z), z])];
    this.widest = Math.max(...halfBeam.map((p) => p[1]));
  }
  halfBeam(z) { return interp(this.beam, z); }
  sheer(z) { return interp(this.edge, z); }
  /** Contorno nel mondo: coppie [x, z]. */
  place(b) {
    const [fx, fz] = headingVec(b.heading);
    return this.outline.map(([s, f]) => [b.x + fx * f - fz * s, b.z + fz * f + fx * s]);
  }
}
