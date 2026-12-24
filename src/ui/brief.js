/** Il comunicato: la regata scelta, detta in una frase. Ogni parola che cambia è un comando del menu. */
import { BOATS } from '../boats/index.js';
import { locative } from '../geo/geo.js';
import { COURSES } from '../race/course.js';
import { FLEET, LEVELS } from '../race/race.js';

const LIGHTS = { alba: 'all’alba', giorno: 'di giorno', tramonto: 'al tramonto', notte: 'di notte' };
/** Rosa dei venti a otto punte, dal nord in senso orario. */
export const ROSE = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
export const quarterOf = (twd) => ROSE[Math.round((((twd % 360) + 360) % 360) / 45) % 8];

/** Chi si trova in acqua: amici, barche del computer, o nessuno. `present` conta anche chi gioca. */
export function company({ rivals, level }, present = 1) {
  const friends = present - 1, others = Math.min(rivals, FLEET - present), kind = LEVELS[level];
  const pals = friends === 1 ? 'un amico' : `${friends} amici`, crowd = !kind ? (others === 1 ? 'una barca del computer' : `${others} barche del computer`) : others === 1 ? kind.one : `${others} ${kind.name.toLowerCase()}`;
  if (!friends) return others ? `contro ${crowd}` : 'senza avversari';
  return `con ${pals}${others ? ` e ${crowd}` : ''}`;
}

/**
 * Parole della frase. Vuote quando non servono: in uscita libera non c'è partenza né avversari.
 * `races` è la lunghezza del campionato da cominciare, `leg` = { no, of } la prova di quello in corso.
 */
export function brief({ courseId, plan, place, boat, countdown, penalties, daytime, races = 1, leg = null, ...rest }, { tws, from, hour = '', present } = {}) {
  const race = courseId !== 'libera', minutes = countdown / 60, name = plan?.name ?? COURSES[courseId].name;
  const what = !race ? name : leg ? `Prova ${leg.no} di ${leg.of}: ${plan ? name : name.toLowerCase()}` : races > 1 ? `Campionato di ${races} prove` : name;
  const wind = [Number.isFinite(from) && `da ${quarterOf(from)}`, hour && `(${hour})`].filter(Boolean).join(' ');
  return {
    course: what, place: locative(place?.name), boat: BOATS[boat].name,
    wind: tws === undefined ? 'vento da scaricare' : `${Math.round(tws)} nodi${wind ? ` ${wind}` : ''}`,
    rivals: race ? company(rest, present) : '',
    start: race ? `via fra ${minutes} minut${minutes === 1 ? 'o' : 'i'}` : '',
    rules: race && penalties === 'giri' ? 'penalità a giri' : '',
    light: LIGHTS[daytime] ?? LIGHTS.giorno,
  };
}
