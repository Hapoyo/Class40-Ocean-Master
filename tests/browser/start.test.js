/** Avvio, menu, le quattro barche in acqua e i comandi. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FILE, VERSION, alive, awake, brief, clean, device, play, sail, says, stand, text, word } from './bench.js';

const kit = stand();
const speed = (page) => page.waitForFunction(() => parseFloat(document.getElementById('sog').textContent.replace(',', '.')) > 1);

for (const [name, url, boats] of [['pagina web', () => kit.web.url, ['Mini 6.50', 'Class40', 'TP52', 'IMOCA 60']], ['file unico', () => FILE, ['Mini 6.50', 'IMOCA 60']]]) {
  test(`${name}: il menu si apre, dice la versione e le barche salpano`, async () => {
    const context = await device(kit.browser, { size: [360, 660] }), page = await play(context, url());
    assert.match(await brief(page), /^Bastone a un giro in mare aperto su un Class40, 14 nodi, contro 3 esperti, via fra 1 minuto/); await alive(page, 'scena dietro al menu');
    await page.click('#options'); assert.equal(await text(page, 'about'), `Class40 Ocean Master ${VERSION}`); await page.click('#resume');
    for (const boat of boats) {
      await word(page, 'boat'); await page.locator('#boats label', { hasText: boat }).click(); await page.waitForTimeout(600); assert.ok((await brief(page)).includes(`su un ${boat}`), await brief(page));
      await sail(page); await speed(page); await page.waitForTimeout(1200); await alive(page, boat); await says(page, 'clock', /^00:[345]\d$/);
      await awake(page); await page.click('#pause'); await page.click('#toMenu'); await page.waitForSelector('#menu:not([hidden])'); await page.waitForTimeout(500);
    }
    await clean(page, name);
  });
}

test('ogni parola del menu apre il suo comando, e in mare i comandi rispondono', async () => {
  const context = await device(kit.browser, { size: [1100, 700], touch: false }), page = await play(context, kit.web.url, { draw: false });
  for (const key of ['course', 'place', 'boat', 'wind', 'rivals', 'start', 'light']) { await word(page, key); assert.equal(await page.locator('.fold.open').count(), 1, key); }
  await sail(page); await awake(page); await page.click('#openSails'); await page.locator('#reef label').nth(1).click(); await says(page, 'hint', /mano presa/); await page.click('#closeSails');
  await page.click('#pilotChip'); await page.locator('#pilotMode label', { hasText: 'Timoni tu' }).or(page.locator('#pilotMode label').first()).first().click(); await says(page, 'pilotTitle', /Timoni tu/); await page.locator('#pilotMode label').last().click(); await page.click('#pilotChip');
  await page.click('#view'); await page.keyboard.press('Space'); await page.waitForSelector('#paused[open]'); await page.click('#resume');
  await awake(page); await page.click('#chart'); await page.waitForSelector('#bigchart:not([hidden])'); await page.waitForTimeout(300); await page.mouse.click(550, 250); await says(page, 'pinInfo', /\d (m|miglia)/); await page.click('#goPin'); await says(page, 'hint', /Punto messo/);
  await clean(page, 'comandi');
});
