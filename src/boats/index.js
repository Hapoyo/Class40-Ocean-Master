/** Barche disponibili, dalla più piccola alla più grande. In una regata sono tutte della stessa classe. */
import { mini650 } from './mini650.js';
import { class40 } from './class40.js';
import { tp52 } from './tp52.js';
import { imoca60 } from './imoca60.js';

export const BOATS = { mini650, class40, tp52, imoca60 };
export const cleanBoat = (v) => (Object.hasOwn(BOATS, v) ? v : 'class40');
