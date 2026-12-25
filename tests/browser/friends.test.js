/** Sala fra amici con due telefoni, e che cosa si vede quando le versioni del gioco sono diverse. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Service } from '../fakes/messages.js';
import { VERSION, brief, clean, device, play, ready, sail, says, stand, text } from './bench.js';

const kit = stand();

/** Un amico con il suo telefono. `version`: il suo gioco è identico, ma dice di essere di un'altra versione, finché `late` è vero. */
async function friend(messages, name, version) {
  const context = await device(kit.browser, { messages }), state = { late: true };
  if (version) await context.route(/\/assets\/index-[\w-]+\.js$/, async (route) => { const reply = await route.fetch(), body = await reply.text(); await route.fulfill({ response: reply, body: state.late ? body.replaceAll(`"${VERSION}"`, `"${version}"`) : body }); });
  const page = await play(context, kit.web.url, { draw: false }); await page.click('#goOnline'); await page.fill('#myName', name); return Object.assign(page, { state });
}
const crowd = (page, n) => page.waitForFunction((want) => !document.getElementById('room').hidden && document.querySelectorAll('#crewList li:not(.away)').length === want, n);
const seconds = async (page) => { const [m, s] = (await text(page, 'clock')).split(':').map(Number); return m * 60 + s; };
async function together(...names) {
  const messages = new Service(), pages = await Promise.all(names.map(([name, version]) => friend(messages, name, version)));
  await pages[0].click('#openRoom'); await crowd(pages[0], 1); const code = await text(pages[0], 'codeOut'); assert.match(code, /^[A-Z2-9]{5}$/);
  for (const page of pages.slice(1)) { await page.fill('#roomCode', code.toLowerCase()); await page.click('#joinRoom'); }
  await Promise.all(pages.map((page) => crowd(page, pages.length))); return { messages, pages, code };
}

test('due amici: stessa sala, stessa partenza, e chi ricarica ritrova la barca', async () => {
  const { pages: [anna, bruno] } = await together(['Anna'], ['Bruno']);
  await anna.waitForFunction(() => /Dai il via a 2 giocatori/.test(document.getElementById('start').textContent)); await bruno.waitForFunction(() => /Aspetta il via di Anna/.test(document.getElementById('start').textContent)); assert.equal(await text(anna, 'versionNote'), ''); assert.equal(await brief(anna), (await brief(bruno)).replace(/ da [NSEO]+,/, ',')); // chi guida non vede da dove verrà il vento, se lo ha lasciato al caso
  await sail(anna); await bruno.waitForSelector('#hud:not([hidden])'); await bruno.waitForTimeout(2500); assert.ok(Math.abs(await seconds(anna) - await seconds(bruno)) <= 2, `${await seconds(anna)} e ${await seconds(bruno)}`); assert.ok(await bruno.isHidden('#warp'));
  await bruno.reload(); await bruno.waitForSelector('#hud:not([hidden])'); await bruno.waitForTimeout(2500); assert.ok(Math.abs(await seconds(anna) - await seconds(bruno)) <= 2);
  // Chi guida se ne va: la regata continua, e la guida passa.
  await anna.evaluate(() => document.getElementById('toMenu').click()); await says(bruno, 'hint', /ora tocca a te|lasciato la guida/); await ready(anna); assert.match(await text(anna, 'back'), /Rientra/);
  await clean(anna); await clean(bruno);
});

test('chi ha una versione vecchia si vede in sala, e chi ce l’ha trova il pulsante per ricaricare', async () => {
  const { pages: [anna, bruno] } = await together(['Anna'], ['Bruno', '0.9.0']);
  await says(anna, 'versionNote', /Bruno ha una versione vecchia del gioco: deve ricaricare la pagina/); assert.ok(await anna.isHidden('#fresh'));
  await says(bruno, 'freshText', new RegExp(`versione ${VERSION}, tu hai la 0\\.9\\.0`)); assert.equal(await text(bruno, 'versionNote'), '');
  bruno.state.late = false; await bruno.click('#renew'); await ready(bruno); await crowd(bruno, 2); await anna.waitForFunction(() => !document.getElementById('versionNote').textContent); assert.ok(await bruno.isHidden('#fresh'));
  await clean(anna); await clean(bruno);
});

test('chi è rimasto a un gioco così vecchio da non capirsi si scopre lo stesso', async () => {
  const messages = new Service(), carla = await friend(messages, 'Carla'), say = (topic, m) => { const seen = [...messages.clients].find((c) => c.topics.has(topic)); assert.ok(seen, `nessuno ascolta ${topic}`); messages.spread(seen.url, topic, new TextEncoder().encode(JSON.stringify(m))); };
  await says(carla, 'port-ponza', /Vuota/); say('class40om5/porti', { k: 'm', id: 'nonno', name: 'Nonno' }); await says(carla, 'versionNote', /Nonno ha una versione vecchia del gioco e non vi vedete/);
  await carla.click('#harbours li:nth-child(2) button'); await crowd(carla, 1); await carla.waitForTimeout(1200); say('class40om5/ponza', ['nonno', 1, 1, 'f', 1, { name: 'Nonno', pid: 'nonno' }]); await says(carla, 'versionNote', /Nonno ha una versione vecchia/);
  await clean(carla);
});
