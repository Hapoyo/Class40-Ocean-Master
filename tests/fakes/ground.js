/** Rilievi finti nel formato di quelli veri: un'isola dove sta Ventotene, lunga tre chilometri, e attorno il mare. */
import { deflateSync } from 'node:zlib';
import { SIZE, fromTile } from '../../src/geo/tiles.js';

const TABLE = Int32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (bytes) => { let c = -1; for (const b of bytes) c = TABLE[(c ^ b) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function chunk(name, body) { const out = Buffer.alloc(12 + body.length); out.writeUInt32BE(body.length); out.write(name, 4, 'latin1'); body.copy(out, 8); out.writeUInt32BE(crc(out.subarray(4, 8 + body.length)), 8 + body.length); return out; }

const ISLE = { lat: 40.797, lon: 13.43 }, LONG = 1500, WIDE = 520;
/** Quota in metri di un punto. */
export function height(lat, lon) {
  const x = (lon - ISLE.lon) * 84300, z = (ISLE.lat - lat) * 111050, a = (x + z) * Math.SQRT1_2, b = (x - z) * Math.SQRT1_2, r = Math.hypot(a / LONG, b / WIDE) + 0.06 * Math.sin(a / 170) * Math.cos(b / 130);
  return r < 1 ? 4 + 120 * (1 - r * r) + 6 * Math.sin(a / 90) * Math.sin(b / 70) : -6 - Math.min(80, (r - 1) * 40);
}
const made = new Map();
/** PNG di un tassello. */
export function tile(z, x, y) {
  const key = `${z}/${x}/${y}`; if (made.has(key)) return made.get(key);
  const row = SIZE * 3 + 1, raw = Buffer.alloc(SIZE * row), head = Buffer.alloc(13); head.writeUInt32BE(SIZE); head.writeUInt32BE(SIZE, 4); head[8] = 8; head[9] = 2;
  for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
    const { lat, lon } = fromTile(x + (i + 0.5) / SIZE, y + (j + 0.5) / SIZE, z), v = height(lat, lon) + 32768, o = j * row + 1 + i * 3;
    raw[o] = v >> 8; raw[o + 1] = v & 255; raw[o + 2] = (v % 1) * 256;
  }
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level: 1 })), chunk('IEND', Buffer.alloc(0))]);
  made.set(key, png); return png;
}
