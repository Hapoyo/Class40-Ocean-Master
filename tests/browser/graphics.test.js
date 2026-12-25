/** Tutti i livelli di grafica e tutte le luci. Senza scheda video i programmi si compilano piano: a Ultra ci vuole un minuto. */
import { test } from 'node:test';
import { alive, clean, device, play, stand } from './bench.js';

const kit = stand();

test('ogni livello di grafica e ogni luce disegnano senza errori della scheda', async () => {
  const context = await device(kit.browser, { size: [320, 480] }), page = await play(context, kit.web.url, { settings: { boat: 'imoca60', rivals: 1 } });
  // Si preme dalla pagina e si aspettano tre fotogrammi, non un tempo fisso.
  const press = (box, i) => page.evaluate(([at, n]) => { const button = document.getElementById(at); (n < 0 ? button : button.querySelectorAll('label')[n]).click(); }, [box, i]), frames = () => page.evaluate(() => new Promise((done) => { let n = 3; const next = () => { if (n--) requestAnimationFrame(next); else done(); }; next(); }));
  for (const [i, name] of ['Bassa', 'Media', 'Alta', 'Ultra'].entries()) { await press('options', -1); await press('quality', i); await press('resume', -1); await frames(); await alive(page, name); await clean(page, name); }
  await press('options', -1); await press('quality', 0); await press('resume', -1);
  for (let i = await page.locator('#daytimes label').count() - 1; i >= 0; i--) { await press('daytimes', i); await frames(); await clean(page, `luce ${i}`); }
 
});
