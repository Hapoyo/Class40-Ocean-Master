/** Il gioco sulla schermata Home: va senza rete, e quando esce una versione nuova arriva alla prima apertura. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { VERSION, brief, clean, device, play, ready, sail, says, stand, text } from './bench.js';

const kit = stand();
const about = async (page) => { await page.click('#options'); const said = await text(page, 'about'); await page.click('#resume'); return said; };
const stores = (page) => page.evaluate(async () => (await caches.keys()).filter((k) => k.startsWith('gioco-')));

test('dopo la prima visita si gioca senza rete, con la costa già vista; poi arriva la versione nuova', async () => {
  const context = await device(kit.browser, { workers: 'allow' }), settings = { place: { lat: 40.815, lon: 13.45, name: 'Ventotene' } }; let page = await play(context, kit.web.url, { draw: false, settings });
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => 1)); await page.reload(); await ready(page); await says(page, 'placeNote', /La costa vera/);
  await context.setOffline(true); await page.reload(); await ready(page); await says(page, 'placeNote', /La costa vera/); assert.match(await brief(page), /Ventotene/); await sail(page); await says(page, 'clock', /^00:[345]/); await clean(page, 'senza rete');
  await context.setOffline(false); const [old] = await stores(page); kit.web.release('9.9.9');
  await page.reload(); await ready(page); assert.match(await about(page), / 9\.9\.9$/, 'la versione nuova si vede subito');
  await page.waitForFunction(async () => (await caches.keys()).filter((k) => k.startsWith('gioco-')).length === 2 || !!(await navigator.serviceWorker.getRegistration())?.waiting, null, { timeout: 90000, polling: 1000 });
  await clean(page, 'aggiornata'); await page.close(); await new Promise((r) => { setTimeout(r, 1500); });
  page = await play(context, kit.web.url, { draw: false }); await page.waitForFunction(async (name) => !(await caches.keys()).includes(name), old, { timeout: 60000, polling: 500 }); assert.equal((await stores(page)).length, 1, 'della versione vecchia non resta nulla');
});

test('una pagina rimasta aperta scopre che è uscita una versione nuova, e la prende', async () => {
  const mine = await kit.another(), context = await device(kit.browser), page = await play(context, mine.url, { draw: false }); assert.ok(await page.isHidden('#fresh')); assert.equal(await about(page), `Class40 Ocean Master ${VERSION}`);
  mine.files.set('versione.json', Buffer.from('{"version":"9.9.9"}')); await page.reload(); await ready(page); await says(page, 'freshText', /uscita la versione 9\.9\.9/);
  // Il sito può metterci qualche minuto a dare la pagina nuova: se si è appena ricaricato non si insiste.
  await page.click('#renew'); await ready(page); await page.waitForTimeout(800); assert.ok(await page.isHidden('#fresh')); await clean(page);
});
