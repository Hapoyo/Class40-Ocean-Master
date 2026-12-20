/** Barche disponibili. In una regata sono tutte della stessa classe. */
import { class40 } from './class40.js';
import { tp52 } from './tp52.js';

export const BOATS = { class40, tp52 };
export const cleanBoat = (v) => (Object.hasOwn(BOATS, v) ? v : 'class40');
