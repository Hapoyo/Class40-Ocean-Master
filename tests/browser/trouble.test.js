/** Quando qualcosa si rompe: che cosa vede chi gioca e che cosa c'è nei dettagli da mandare. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FILE, VERSION, device, play, ready, sail, says, stand, text, word } from './bench.js';

const kit = stand();

test('un errore di passaggio: una riga, e i dettagli si copiano', async () => {
  const context = await device(kit.browser, { touch: false }); await context.grantPermissions(['clipboard-read', 'clipboard-write']); const page = await play(context, kit.web.url, { draw: false, settings: { place: { lat: 40.815, lon: 13.45, name: 'Ventotene' } } }); await sail(page);
  await page.evaluate(() => { setTimeout(() => { throw new TypeError('guasto di prova'); }); }); await page.waitForSelector('#oops:not([hidden])'); await page.click('#oopsMore'); assert.equal(await text(page, 'faultTitle'), 'Qualcosa non ha funzionato'); await page.click('#faultSend'); await says(page, 'faultSaid', /Copiati/);
  const said = await page.evaluate(() => navigator.clipboard.readText()); for (const want of [`Versione: ${VERSION}, sito`, 'TypeError: guasto di prova', 'Momento: in mare da', 'Grafica: bassa', '"courseId":"bastone"', '"seed":', 'Ultimi passi:', 'regata: bastone, class40, 14 nodi, 3 avversari']) assert.ok(said.includes(want), `manca "${want}" in\n${said}`); assert.ok(said.length < 3000);
  await page.click('#faultClose'); assert.ok(await page.isHidden('#oops')); const before = await text(page, 'clock'); await page.waitForTimeout(2200); assert.notEqual(await text(page, 'clock'), before, 'il gioco va avanti'); assert.deepEqual(page.trouble, ['TypeError: guasto di prova']);
});

test('il disegno che fallisce a ogni fotogramma ferma il gioco, e lo si dice', async () => {
  const context = await device(kit.browser), page = await play(context, FILE, { draw: false }); await sail(page);
  await page.evaluate(() => { const kept = WebGL2RenderingContext.prototype.drawElements; WebGL2RenderingContext.prototype.drawElements = () => { throw new Error('scheda guasta'); }; window.repair = () => { WebGL2RenderingContext.prototype.drawElements = kept; }; });
  await page.waitForSelector('#fault[open]'); assert.equal(await text(page, 'faultTitle'), 'Il gioco si è fermato'); await page.click('#faultBox summary'); assert.match(await text(page, 'faultText'), /Versione: [\d.]+, file scaricato[\s\S]*Error: scheda guasta \(\d+ volte\)/);
  await page.evaluate(() => window.repair()); await page.click('#faultClose'); await page.waitForTimeout(5000); assert.ok(await page.isHidden('#fault'), 'riparato, non torna');
});

test('una pagina di prima che non trova più i suoi pezzi dice di ricaricare', async () => {
  const mine = await kit.another(), context = await device(kit.browser), page = await play(context, mine.url, { draw: false }); mine.release('9.9.9'); await word(page, 'place'); await page.click('#toGlobe');
  await page.waitForSelector('#fault[open]'); assert.equal(await text(page, 'faultTitle'), 'Manca un pezzo del gioco'); await page.click('#faultRenew'); await ready(page); await word(page, 'place'); await page.click('#toGlobe'); await page.waitForSelector('#globe:not([hidden])'); assert.deepEqual(page.trouble.filter((t) => !/dynamically imported/.test(t)), []);
});

test('se il programma non arriva o manca la grafica 3D, lo dice la schermata d’avvio', async () => {
  const context = await device(kit.browser); await context.route(/\/assets\/index-[\w-]+\.js$/, (route) => route.abort()); let page = await play(context, kit.web.url, { wait: false }); await says(page, 'bootText', /Il gioco non si avvia/); assert.ok(await page.isVisible('#bootRetry'));
  const old = await device(kit.browser); await old.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; }); page = await play(old, kit.web.url, { wait: false }); await says(page, 'bootText', /non riesce ad aprire la grafica 3D/);
});
