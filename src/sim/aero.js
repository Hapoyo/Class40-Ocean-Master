/**
 * Aerodinamica di una vela. L'angolo che conta è l'incidenza: quella fra vento apparente e corda della vela.
 * Troppo poca e la vela fileggia; giusta e il flusso resta attaccato; troppa e si stacca, la vela stalla: la portanza cala e
 * la resistenza sale. Di bolina la resistenza frena, in poppa spinge: per questo cazzare troppo costa caro stringendo e poco poggiando.
 */
import { clamp, rad, smoothstep } from '../core/math.js';

/**
 * Portanza massima, allungamento efficace, svergolamento in gradi dal basso alla penna.
 * `edge`: incidenza, in parti di quella ideale, sotto cui la vela non porta più. `rise`: quanto presto si riempie salendo da lì.
 */
export const CLOTH = {
  main: { lift: 1.45, aspect: 4.6, edge: 0.08, rise: 0.8, twist: 14 },
  jib: { lift: 1.5, aspect: 4.2, edge: 0.08, rise: 0.8, twist: 11 },
  zero: { lift: 1.6, aspect: 3.6, edge: 0.14, rise: 0.75, twist: 13 },
  kite: { lift: 1.55, aspect: 2.6, edge: 0.28, rise: 0.65, twist: 16 },
};
/** Tre strisce dal basso alla penna: posto rispetto a metà altezza e parte della superficie. */
const STRIPS = [[-0.33, 0.42], [0.02, 0.36], [0.35, 0.22]];

/**
 * Coefficienti di portanza e resistenza per incidenza `alpha` in gradi. `best`: incidenza ideale della vela.
 * `loose`: quanto del flusso era già staccato, da 0 a 1. Una vela stallata riattacca solo dopo aver lascato qualche grado in più.
 */
export function section({ lift, aspect, edge, rise }, alpha, best, loose = 0) {
  const x = alpha / best, flap = 1 - smoothstep(edge, edge + 0.34, x), stall = smoothstep(1.14, 1.95, x + 0.16 * loose);
  const attached = lift * Math.sin(clamp((x - edge) / (1.06 - edge), 0, 1) ** rise * Math.PI * 0.5);
  const a = rad(clamp(alpha, 0, 180)), plate = 1.28 * Math.min(1, Math.sin(a) / 0.42); // a flusso staccato una vela è una lastra di traverso
  return {
    cl: attached * (1 - stall) + plate * Math.cos(a) * stall,
    cd: (0.03 + (attached * attached) / (Math.PI * aspect)) * (1 - stall) + plate * Math.sin(a) * stall + 0.13 * flap,
    flap, stall,
  };
}

/** Spinta e carico laterale, per unità di pressione e superficie, di una vela con la scotta a `sheet` gradi dall'asse. */
function force(cloth, awa, sheet, best, { loose = 0, wash = 0 } = {}) {
  const b = rad(awa), sin = Math.sin(b), cos = Math.cos(b); let thrust = 0, side = 0, flap = 0, stall = 0;
  for (const [s, share] of STRIPS) {
    // Il flusso scaricato dal fiocco arriva più stretto, soprattutto in basso.
    const { cl, cd, flap: f, stall: d } = section(cloth, awa - sheet - cloth.twist * s - wash * (0.7 - s), best, loose);
    // Al carico di lato si somma una parte della forza totale: sartie e scafo la sentono anche quando la vela tira in avanti.
    thrust += share * (cl * sin - cd * cos); side += share * (Math.max(0, cl * cos + cd * sin) + 0.45 * Math.hypot(cl, cd)); flap += share * f; stall += share * d;
  }
  return { thrust, side, flap, stall };
}

/** Una vela tarata: la resa vale 1 alla regolazione ideale, quella che dà la velocità certificata dalla polare. */
export class Aerofoil {
  constructor(kind, best, ideal) {
    Object.assign(this, { cloth: CLOTH[kind], best });
    this.reference = Array.from({ length: 181 }, (_, awa) => { const f = force(this.cloth, awa, ideal(awa), best); return [Math.max(0.1, f.thrust), Math.max(0.3, f.side)]; });
  }
  /** Resa in spinta (-0,2…1), carico laterale (0…1,5), quota di tela che sbatte e quota stallata. */
  at(awa, sheet, state) {
    const a = clamp(Math.abs(awa), 0, 180), i = Math.min(179, Math.floor(a)), k = a - i, [t0, s0] = this.reference[i], [t1, s1] = this.reference[i + 1], f = force(this.cloth, a, sheet, this.best, state);
    return { drive: clamp(f.thrust / (t0 + (t1 - t0) * k), -0.2, 1), side: clamp(f.side / (s0 + (s1 - s0) * k), 0, 1.5), flap: f.flap, stall: f.stall };
  }
}
