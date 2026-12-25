/** Versione del gioco ed errori: che cosa conta, che cosa si racconta e che cosa non deve uscire. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Faults, sift } from '../src/services/faults.js';
import { SITE, cleanVersion, newer } from '../src/services/version.js';

const failing = (message, ...at) => Object.assign(new TypeError(message), { stack: [`TypeError: ${message}`, ...at.map((l) => `    at ${l}`)].join('\n') });

test('le versioni si confrontano numero per numero', async () => {
  for (const [a, b, sign] of [['7.1.0', '7.0.9', 1], ['7.10.0', '7.9.3', 1], ['8.0.0', '7.99.99', 1], ['7.1.0', '7.1.0', 0], ['7.0.1', '7.1.0', -1], ['7.1.0', null, 1], [null, null, 0], ['pippo', '0.0.1', -1]]) { assert.equal(newer(a, b), sign > 0, `${a} ${b}`); assert.equal(newer(b, a), sign < 0, `${b} ${a}`); }
  for (const bad of [undefined, 7, '7.1', '7.1.0.2', '7.1.0-beta', '<b>7.1.0', {}, '9999.0.0']) assert.equal(cleanVersion(bad), null);
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8'); assert.ok(html.includes(`property="og:url" content="${SITE}"`), 'l’indirizzo del sito è uno solo');
});

test('gli errori di fuori non contano', () => {
  for (const raw of [
    { message: 'Script error.', filename: '', lineno: 0, colno: 0, error: null }, { message: 'ResizeObserver loop completed with undelivered notifications.', error: null }, { reason: Object.assign(new Error('chiuso'), { name: 'AbortError' }) },
    { error: failing('x', 'f (chrome-extension://abc/inject.js:1:2)') }, { target: { tagName: 'IMG', src: 'https://a.b/c.png' } }, { target: { tagName: 'LINK', rel: 'preload', href: 'x.woff2' } },
  ]) assert.equal(sift(raw), null, JSON.stringify(raw));
  for (const raw of [{ error: failing('x') }, { reason: failing('x') }, failing('x')]) assert.equal(sift(raw).text, 'TypeError: x');
  assert.equal(sift({ reason: undefined }).text, 'Errore senza descrizione'); assert.equal(sift({ reason: 'testo' }).text, 'testo'); assert.deepEqual(sift({ message: 'Uncaught x', filename: 'https://a.b/c/', lineno: 3, colno: 4 }), { text: 'Uncaught x', at: ['pagina:3:4'], gone: false });
  for (const text of ['Failed to fetch dynamically imported module: https://a.b/assets/globe-X.js', 'error loading dynamically imported module', 'Importing a module script failed.', 'Unable to preload CSS for /assets/a.css']) assert.ok(sift({ reason: new TypeError(text) }).gone, text);
  assert.deepEqual(sift({ target: { tagName: 'SCRIPT', src: 'https://a.b/assets/index-1.js' } }), { text: 'File non arrivato: index-1.js', at: [], gone: true });
});

test('nei dettagli restano i nomi dei file, non gli indirizzi: né chi usa il computer né il codice della sala', () => {
  const { text, at } = sift({ error: failing('non trovo https://a.b/c/#sala=ABCDE qui', 'Game.step (https://hapoyo.github.io/Class40-Ocean-Master/assets/index-C2.js:1:234)', 'https://hapoyo.github.io/Class40-Ocean-Master/#sala=ABCDE:310:5', 'g (file:///C:/Users/Mario%20Rossi/Downloads/Gioca.html?x=1:12:34)', 'blob:https://hapoyo.github.io/1234-5678:1:9') });
  assert.deepEqual(at, ['at Game.step (index-C2.js:1:234)', 'at pagina:310:5', 'at g (Gioca.html:12:34)', 'at 1234-5678:1:9']); assert.ok(!`${text}${at}`.match(/ABCDE|Mario|hapoyo/), text);
});

test('un errore che si ripete si conta, e i dettagli raccontano come ci si è arrivati', () => {
  let t = 0; const f = new Faults(() => new Date(2026, 11, 25, 9, 0, t++));
  for (let i = 0; i < 40; i++) f.trace(`passo ${i % 20}`); f.trace('passo 19'); assert.equal(f.steps.length, 14); assert.equal(f.steps.at(-1).text, 'passo 19');
  assert.equal(f.take(failing('a', 'x (i.js:1:2)')).fresh, true); for (let i = 0; i < 9; i++) assert.equal(f.take(failing('a', 'x (i.js:1:2)')).fresh, false); assert.equal(f.take(failing('a', 'y (i.js:9:9)')).fresh, true, 'altro punto, altro errore'); assert.equal(f.take({ message: 'Script error.' }), null);
  const report = f.report([['Versione', '7.1.0, sito']]); assert.match(report, /^Class40 Ocean Master, 25\/12\/2026/); assert.match(report, /Versione: 7\.1\.0, sito/); assert.match(report, /TypeError: a \(10 volte\)\n {2}at x \(i\.js:1:2\)/); assert.match(report, /Ultimi passi:[\s\S]*passo 19$/);
  for (let i = 0; i < 100; i++) f.take(failing(`tanti ${i}`)); assert.ok(f.report().length < 4000, 'non cresce senza fine');
});
