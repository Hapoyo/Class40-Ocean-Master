/** Il file del mondo si scarica la prima volta che serve. */
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import url from '../assets/mondo.bin?url';
import { Atlas } from './atlas.js';

let loaded = null;
export function loadAtlas() {
  return loaded ??= (async () => {
    let bytes;
    if (url.startsWith('data:')) bytes = Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0));
    else { const reply = await fetch(url); if (!reply.ok) throw new Error(`Mappa del mondo non trovata (HTTP ${reply.status}).`); bytes = new Uint8Array(await reply.arrayBuffer()); }
    return new Atlas(bytes[0] === 0x1f ? gunzipSync(bytes) : bytes);
  })().catch((error) => { loaded = null; throw error; });
}
