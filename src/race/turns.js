/**
 * Penalità a giri (RRS 44): due giri per una precedenza non rispettata, uno per una boa toccata. Un giro è una virata più una
 * strambata dalla stessa parte. Chi non li fa entro l'arrivo li paga in secondi, più di quanto sarebbero costati.
 */
import { angleDiff, distance } from '../core/math.js';

export const PENALTIES = { secondi: 'In secondi', giri: 'A giri' };
export const cleanPenalty = (v) => (PENALTIES[v] ? v : 'secondi');
export const TURNS = { contact: 2, mark: 1 };
export const UNDONE = 75;               // secondi per ogni giro non fatto
const FULL = 350;                       // gradi: la bussola che balla non deve negare un giro fatto
const REVERSE = 40;                     // gradi di ritorno oltre i quali il giro ricomincia da capo
const CLEAR = 45, TIGHT = 20;           // m liberi per cominciare subito, e quelli di cui ci si accontenta dopo un po'
const WAIT = 40;                        // s di pazienza prima di accontentarsi

/** Conta i giri fatti da una barca. Ritorna true quando se ne completa uno. */
export function countTurn(e) {
  const { heading } = e.boat, d = angleDiff(heading, e.lastHeading ?? heading);
  e.lastHeading = heading;
  if (!e.owed) { e.spin = 0; e.spinPeak = 0; return false; }
  e.spin = (e.spin ?? 0) + d;
  if (Math.abs(e.spin) > Math.abs(e.spinPeak ?? 0)) e.spinPeak = e.spin;
  else if (Math.abs(e.spinPeak - e.spin) > REVERSE) e.spin = e.spinPeak = 0;
  if (Math.abs(e.spin) < FULL) return false;
  e.owed--; e.spin = e.spinPeak = 0;
  return true;
}
/** Sta girando per penalità: finché non ha finito deve tenersi discosta da tutti (RRS 21.2). */
export const atoning = (e) => !!e.owed && Math.abs(e.spin ?? 0) > 60;

/** Equipaggio che esegue i giri: aspetta di avere spazio, ammaina le vele volanti e gira. Vale per il computer e per il pilota. */
export class Penance {
  constructor() { this.way = 0; this.waited = 0; }
  get busy() { return this.way !== 0; }
  stop() { this.way = 0; this.waited = 0; }

  /** Comando di timone, oppure null se si naviga normalmente. `now` = subito, senza aspettare il momento buono. */
  update(dt, entry, race, now = false) {
    const { boat } = entry;
    if (!entry.owed || entry.finished || race.clock < 0 || !entry.started) { this.stop(); return null; }
    const room = race.entries.reduce((m, o) => (o === entry ? m : Math.min(m, distance(o.boat.x, o.boat.z, boat.x, boat.z) - boat.spec.length)), 1e9);
    if (!this.way) {
      this.waited += dt;
      const need = this.waited > WAIT ? TIGHT : CLEAR, mark = race.course.marks[entry.leg], near = mark && distance(mark.x, mark.z, boat.x, boat.z) < 60;
      this.ready = (room > need && !near) || now;
      if (!this.ready) return null;
      if (boat.spec.sails.heads[boat.headsail].flying || boat.headTimer > 0) return null; // prima si ammaina
      if (boat.speed < 3) return null;
      // Di bolina si comincia virando, di poppa strambando: è la metà più facile del giro, finché c'è velocità.
      this.way = (Math.sign(boat.twa) || 1) * (Math.abs(boat.twa) < 90 ? 1 : -1);
    }
    if (room < 6 && !now) return 0; // qualcuno è arrivato addosso: si smette di girare finché passa
    // In poppa piena si aspetta di avere la randa al centro: strambare a vela lasca rompe l'attrezzatura.
    if (Math.abs(boat.twa) > 155) { boat.mainSheet = Math.max(12, boat.mainSheet - 45 * dt); if (boat.mainSheet > 34) return this.way * 0.12; }
    return this.way * (boat.irons ? 1 : 0.92);
  }
  /** Vero quando conviene tenere giù le vele volanti. */
  get dousing() { return this.busy || (this.waited > 0 && !!this.ready); }
}
