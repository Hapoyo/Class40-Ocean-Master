/** Il comunicato: la regata scelta, detta in una frase. Ogni parola che cambia è un comando del menu. */
import { BOATS } from '../boats/index.js';
import { COURSES } from '../race/course.js';
import { FLEET, LEVELS } from '../race/race.js';

const LIGHTS = { alba: 'all’alba', giorno: 'di giorno', tramonto: 'al tramonto', notte: 'di notte' };

/** Chi si trova in acqua: amici, barche del computer, o nessuno. `present` conta anche chi gioca. */
export function company({ rivals, level }, present = 1) {
  const friends = present - 1, others = Math.min(rivals, FLEET - present), kind = LEVELS[level];
  const pals = friends === 1 ? 'un amico' : `${friends} amici`, crowd = !kind ? (others === 1 ? 'una barca del computer' : `${others} barche del computer`) : others === 1 ? kind.one : `${others} ${kind.name.toLowerCase()}`;
  if (!friends) return others ? `contro ${crowd}` : 'senza avversari';
  return `con ${pals}${others ? ` e ${crowd}` : ''}`;
}

/** Parole della frase. Vuote quando non servono: in uscita libera non c'è partenza né avversari. */
export function brief({ courseId, boat, countdown, penalties, daytime, ...rest }, { tws, place = '', present } = {}) {
  const race = COURSES[courseId].legs.length > 0, minutes = countdown / 60;
  return {
    course: COURSES[courseId].name, boat: BOATS[boat].name,
    wind: tws === undefined ? 'vento da scaricare' : `${Math.round(tws)} nodi${place ? ` (${place})` : ''}`,
    rivals: race ? company(rest, present) : '',
    start: race ? `via fra ${minutes} minut${minutes === 1 ? 'o' : 'i'}` : '',
    rules: race && penalties === 'giri' ? 'penalità a giri' : '',
    light: LIGHTS[daytime] ?? LIGHTS.giorno,
  };
}
