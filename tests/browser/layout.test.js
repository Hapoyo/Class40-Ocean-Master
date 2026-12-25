/** Su ogni schermo, dal telefono piccolo al computer, tutto ci sta: niente esce di lato, niente testo tagliato, niente comandi uno sull'altro. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { awake, clean, device, misfits, overlaps, play, sail, says, stand, word } from './bench.js';

const kit = stand();

/** Le scritte più lunghe che il riquadro della regata può dover mostrare: ore, giri, posto, distanze. */
const longest = (page) => page.evaluate(() => {
  const at = (id) => document.getElementById(id), cut = (id) => at(id).scrollWidth > at(id).clientWidth;
  return [['12:34', 'giro 1 di 2', '11ª di 11', 'Boa d’arrivo', '123° 1.250 m'], ['12:34', 'taglia la linea', '', 'Oltre la linea', '1.250 m'], ['04:59', 'preparatorio', '', 'Linea', '1.250 m, 594 s'], ['59:59', 'in regata', '10ª di 11', 'Boa 10', '123° 12,5 miglia']]
    .filter((row) => { ['clock', 'phase', 'placing', 'goalName', 'goalInfo'].forEach((id, i) => { at(id).textContent = row[i]; }); return cut('phase') || cut('goalName'); }).map((row) => `riquadro della regata: "${row.join(' ')}" è tagliato`);
});

for (const size of [[320, 568], [390, 844], [844, 390], [820, 1180], [1280, 800]]) {
  test(`schermo ${size.join('×')}: tutto ci sta`, async () => {
    const context = await device(kit.browser, { size, touch: size[0] < 1200 }), page = await play(context, kit.web.url, { draw: false }), said = [];
    const check = async (where, at, ids = []) => { for (const s of [...await misfits(page, at), ...await overlaps(page, ids)]) said.push(`${where}: ${s}`); };
    await check('menu', '#menu');
    for (const key of ['course', 'place', 'boat', 'wind', 'rivals', 'start', 'light']) { await word(page, key); if (key === 'wind') await page.click('#seaBox summary'); await page.waitForTimeout(200); await check(`menu, ${key}`, '#menu'); }
    await page.click('#goOnline'); await page.waitForTimeout(500); await check('con gli amici', '#menu'); await page.click('#goSolo');
    await page.click('#options'); await check('opzioni', '#paused'); await page.click('#helpBox > summary'); for (const s of await page.locator('#helpBox details > summary').all()) { await s.click(); await check('come si gioca', '#paused'); } await page.click('#resume');
    await word(page, 'place'); await page.click('#toGlobe'); await page.waitForSelector('#globe:not([hidden])'); await page.waitForTimeout(500); await page.click('#dice'); await says(page, 'spotNote', /./); await page.waitForTimeout(600); await check('globo', '#globe', ['seek', 'closeGlobe']); await page.click('#closeGlobe');
    await word(page, 'course'); await page.locator('#courses label').nth(2).click(); await page.waitForSelector('#editor:not([hidden])'); await page.waitForTimeout(500); await check('percorso', '#editor', ['planName', 'closeEditor']); await page.click('#closeEditor'); await page.locator('#races label').nth(1).click(); await page.waitForTimeout(300); await check('campionato', '#menu');

    const panels = ['race', 'dials', 'tools', 'chart', 'pilotChip', 'openSails', 'turn', 'pad'];
    await sail(page); await awake(page); await check('in mare', '#hud', panels); said.push(...await longest(page)); await page.click('#moreDials'); await page.waitForTimeout(500); await check('strumenti aperti', '#hud', panels); await page.click('#moreDials');
    await page.click('#openSails'); await page.waitForTimeout(500); await check('vele', '#sails'); await page.click('#closeSails'); await page.click('#pilotChip'); await page.waitForTimeout(400); await check('pilota', '#helm', ['pilot', 'pilotChip', 'race', 'tools']); await page.click('#pilotChip');
    await awake(page); await page.click('#chart'); await page.waitForSelector('#bigchart:not([hidden])'); await page.waitForTimeout(400); await check('carta', '#bigchart', ['chartInfo', 'chartMode', 'closeChart']); await page.click('#closeChart');
    await awake(page); await page.click('#pause'); await check('pausa', '#paused');
    assert.deepEqual([...new Set(said)], []); await clean(page);
  });
}
