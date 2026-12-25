/** Globo, costa, percorso disegnato, campionato, ritiro e regata rivista: tutto di fila, come lo farebbe una persona. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FILE, alive, awake, brief, clean, device, misfits, overlaps, play, ready, sail, says, stand, text, word } from './bench.js';

const kit = stand();
/** Gira e rigira il telefono con una schermata aperta: deve starci sempre. */
async function turned(page, at, ids = []) {
  const kept = page.viewportSize(), said = [];
  for (const [width, height] of [[320, 568], [844, 390], [1280, 800]]) { await page.setViewportSize({ width, height }); await page.waitForTimeout(500); for (const s of [...await misfits(page, at), ...await overlaps(page, ids)]) said.push(`${at} su ${width}×${height}: ${s}`); }
  await page.setViewportSize(kept); await page.waitForTimeout(300); assert.deepEqual(said, []);
}
async function globe(page) { await word(page, 'place'); await page.click('#toGlobe'); await page.waitForSelector('#globe:not([hidden])'); }

for (const [name, url] of [['pagina web', () => kit.web.url], ['file unico', () => FILE]]) {
  test(`${name}: un posto sul globo, un percorso disegnato, un campionato e la regata da rivedere`, async () => {
    const context = await device(kit.browser), page = await play(context, url(), { draw: false });
    await globe(page); await page.fill('#seekText', '40.812 13.452'); await page.press('#seekText', 'Enter'); await says(page, 'spotNote', /nodi/); await page.waitForTimeout(1500); await alive(page, 'globo');
    await page.click('#goSpot'); await says(page, 'placeNote', /La costa vera/); assert.match(await brief(page), /Ventotene.*ore \d+/);

    await word(page, 'course'); await page.locator('#courses label').nth(2).click(); await page.waitForSelector('#editor:not([hidden])'); await page.waitForTimeout(1200);
    const box = await page.locator('#drawing').boundingBox(); for (const [x, y] of [[200, 130], [100, 200]]) { await page.touchscreen.tap(box.x + x, box.y + y); await page.waitForTimeout(300); }
    await says(page, 'planInfo', /2 boe/); await page.fill('#planName', 'Prova'); await page.click('#savePlan'); await page.waitForSelector('#editor', { state: 'hidden' }); await page.waitForFunction(() => /Prova/.test(document.getElementById('brief').textContent));
    await page.locator('#races label').nth(1).click(); await page.waitForFunction(() => /Campionato di 3 prove/.test(document.getElementById('brief').textContent));

    await sail(page); await says(page, 'phase', /in regata|giro/, 150000); await page.waitForTimeout(6000);
    await awake(page); await page.click('#pause'); await page.click('#retire'); await page.waitForSelector('#results[open]'); assert.equal(await text(page, 'resultTitle'), 'Ritirata');
    await page.locator('#resultTab label').nth(1).click(); assert.match(await text(page, 'seriesTable'), /Tu/); if (name === 'pagina web') await turned(page, '#results');
    await page.click('#resultReplay'); await page.waitForSelector('#replay:not([hidden])'); await page.click('#filmPlay'); await says(page, 'filmInfo', /nodi/); await alive(page, 'tracce', 4); if (name === 'pagina web') await turned(page, '#replay', ['filmInfo', 'closeReplay', 'filmFoot']); await page.click('#closeReplay'); await page.waitForSelector('#results[open]');
    await page.click('#resultAgain'); await says(page, 'clock', /^00:5/);
    // Il campionato resta anche ricaricando. Dal file non si può provare: in una finestra anonima Chrome a volte dimentica i salvataggi dei file.
    if (name === 'pagina web') { await page.reload(); await ready(page); await page.waitForFunction(() => /Prova 2 di 3/.test(document.getElementById('brief').textContent)); }
    await clean(page, name);
  });
}

test('sul globo si cerca per nome o si va a caso, e si torna in mare aperto', async () => {
  const context = await device(kit.browser), page = await play(context, kit.web.url, { draw: false });
  await globe(page); await page.fill('#seekText', 'capr'); await page.waitForFunction(() => [...document.querySelectorAll('#found li, #found button')].some((e) => /Capri/.test(e.textContent))); await page.press('#seekText', 'Enter'); await says(page, 'spotName', /Capri/);
  const seen = new Set(); for (let i = 0; i < 4; i++) { await page.click('#dice'); await page.waitForTimeout(700); seen.add(await text(page, 'spotName')); } assert.ok(seen.size > 1, [...seen].join());
  for (let i = 0; i < 5; i++) { await page.click('#globeIn'); await page.waitForTimeout(250); } await alive(page, 'da vicino'); await page.click('#goSpot'); await page.waitForSelector('#globe', { state: 'hidden' }); assert.doesNotMatch(await brief(page), /mare aperto/);
  await page.click('#openSea'); assert.match(await brief(page), /mare aperto/); await clean(page, 'globo');
});
