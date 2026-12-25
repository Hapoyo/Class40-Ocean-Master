/**
 * Banco di prova delle schermate: apre il gioco già compilato in un browser vero e lo usa come farebbe una persona.
 * Rilievi, meteo e messaggi fra i giocatori sono finti, quindi le prove non dipendono dalla rete. Serve Google Chrome.
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { after, afterEach, before } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { readPng } from '../../src/geo/tiles.js';
import { tile } from '../fakes/ground.js';
import { reply } from '../fakes/weather.js';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const { version: VERSION } = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'));
export const FILE = `file://${ROOT}dist-single/index.html`;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const KEY = 'class40-ocean-master', PATIENCE = 60000;
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = '1'; // anche ciò che chiede il servizio senza rete passa dai dati finti

/** Il sito com'è su GitHub: dieci minuti di memoria e un timbro per ogni file. `files` si può cambiare, come quando esce una versione nuova. */
async function site(dir = 'dist') {
  const files = new Map(), root = join(ROOT, dir);
  for (const f of await readdir(root, { recursive: true, withFileTypes: true })) if (f.isFile()) { const path = join(f.parentPath ?? f.path, f.name); files.set(path.slice(root.length + 1), await readFile(path)); }
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://x').pathname).slice(1), body = files.get(!path || path.endsWith('/') ? `${path}index.html` : path);
    if (!body) { response.writeHead(404).end('Manca'); return; }
    const etag = `"${createHash('sha1').update(body).digest('hex')}"`, head = { etag, 'cache-control': 'max-age=600', 'access-control-allow-origin': '*' };
    if (request.headers['if-none-match'] === etag) { response.writeHead(304, head).end(); return; }
    response.writeHead(200, { ...head, 'content-type': TYPES[extname(path) || '.html'] ?? 'application/octet-stream' }).end(body);
  });
  await new Promise((done) => { server.listen(0, '127.0.0.1', done); });
  /** Esce una versione nuova: il programma cambia nome, quello di prima sparisce, e con lui i pezzi che si caricano dopo. */
  const release = (next) => {
    const names = [...files.keys()].filter((f) => /^assets\/.*\.js$/.test(f) && !f.includes('three')), fresh = (f) => f.replace(/-[\w-]+\.js$/, `-nuovo${next.replaceAll('.', '')}.js`), swap = (s) => names.reduce((t, f) => t.replaceAll(f.slice(7), fresh(f).slice(7)), s).replaceAll(`"${VERSION}"`, `"${next}"`);
    const moved = names.map((f) => [fresh(f), Buffer.from(swap(files.get(f).toString()))]); names.forEach((f) => files.delete(f)); moved.forEach(([f, body]) => files.set(f, body));
    for (const f of ['index.html', 'sw.js']) files.set(f, Buffer.from(swap(files.get(f).toString()).replace(/gioco-\$\{["'`][0-9a-f]+["'`]\}|(['"`])([0-9a-f]{10})\1/, (s) => s.replace(/[0-9a-f]{10}/, 'nuovatimbr'))));
    files.set('versione.json', Buffer.from(JSON.stringify({ version: next })));
  };
  return { files, release, url: `http://127.0.0.1:${server.address().port}/`, close: () => { server.closeAllConnections(); server.close(); } };
}

const open = new Set(); // dispositivi aperti dalla prova in corso
/**
 * Browser e sito per le prove di un file. Alla fine di ogni prova chiude quello che è rimasto aperto; se è fallita tiene una foto delle pagine
 * in `tests/browser/foto`.
 */
export function stand() {
  const sites = [], kit = { another: async () => { const more = await site(); sites.push(more); return more; } }; // un sito a parte, da cambiare senza disturbare le altre prove
  before(async () => { [kit.browser, kit.web] = await Promise.all([launch(), site()]); });
  afterEach(async (t) => {
    let n = 0;
    for (const context of open) {
      if (!t.passed) for (const page of context.pages()) await witness(page, `${t.name.replace(/[^\p{L}\d]+/gu, '-').slice(0, 60)}-${++n}`, t);
      await context.close().catch(() => {});
    }
    open.clear();
  });
  after(async () => { await kit.browser?.close(); for (const s of [kit.web, ...sites]) s?.close(); });
  return kit;
}
/** Che cosa mostrava la pagina quando la prova è fallita: una foto, gli errori, e se i fotogrammi scorrono ancora. */
async function witness(page, name, t) {
  const folder = join(ROOT, 'tests/browser/foto'); await mkdir(folder, { recursive: true });
  const state = await Promise.race([page.evaluate(() => new Promise((done) => {
    const say = (frames) => done(`${document.visibilityState}, fotogrammi ${frames ? 'vivi' : 'fermi'}, ${['clock', 'phase', 'hint', 'brief'].map((id) => `${id} «${(document.getElementById(id)?.textContent ?? '').replace(/\s+/g, ' ').trim()}»`).join(', ')}`);
    requestAnimationFrame(() => say(true)); setTimeout(say, 4000);
  })), new Promise((done) => { setTimeout(done, 15000, 'non risponde'); })]).catch((e) => e.message);
  t.diagnostic(`${name}: ${state}. Errori: ${page.trouble?.join(' | ') || 'nessuno'}`); await page.screenshot({ path: join(folder, `${name}.png`), timeout: 20000 }).catch(() => {});
}
/** Senza scheda video disegna il processore. La grafica software di Mesa, se è installata (`VK_ICD_FILENAMES`), ci mette la metà di quella dentro Chrome. */
async function launch() {
  const start = (...args) => chromium.launch({ channel: 'chrome', args: ['--no-sandbox', '--enable-unsafe-swiftshader', ...args] });
  if (process.env.VK_ICD_FILENAMES) {
    const browser = await start('--use-angle=vulkan', '--ignore-gpu-blocklist', '--disable-gpu-compositing', '--disable-gpu-rasterization', '--disable-accelerated-2d-canvas', '--disable-gpu-watchdog'), page = await browser.newPage();
    if (await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))) { await page.close(); return browser; }
    await browser.close();
  }
  return start('--use-gl=angle', '--use-angle=swiftshader');
}

/** Un dispositivo nuovo: telefono, se non si dice altro. Tutto ciò che sta fuori dal sito è finto o chiuso. */
export async function device(browser, { size = [390, 800], touch = true, workers = 'block', messages = null } = {}) {
  const context = await browser.newContext({ viewport: { width: size[0], height: size[1] }, hasTouch: touch, isMobile: touch, locale: 'it-IT', timezoneId: 'Europe/Rome', serviceWorkers: workers }), cors = { 'access-control-allow-origin': '*' };
  open.add(context); context.setDefaultTimeout(PATIENCE);
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  await context.route('**/elevation-tiles-prod/**', (route) => { const [z, x, y] = /(\d+)\/(\d+)\/(\d+)\.png/.exec(route.request().url()).slice(1).map(Number); return route.fulfill({ body: tile(z, x, y), contentType: 'image/png', headers: cors }); });
  await context.route('**/*open-meteo.com/**', (route) => route.fulfill({ json: reply(route.request().url()), headers: cors }));
  await context.routeWebSocket(/\/mqtt$/, (ws) => {
    if (!messages) { ws.close(); return; }
    const line = { onmessage: ({ data }) => ws.send(Buffer.from(data)), onclose: () => ws.close() };
    messages.open(line, ws.url()); ws.onMessage((data) => messages.take(line, new Uint8Array(data))); ws.onClose(() => messages.clients.delete(line));
  });
  return context;
}

/**
 * Apre il gioco e aspetta il menu. `settings`: salvataggi con cui comincia, se è la prima volta. Senza scheda video il disegno prenderebbe
 * tutto il computer: si fanno pochi fotogrammi al secondo, e con `draw: false` la scena 3D resta vuota. In `trouble` finiscono gli errori.
 */
export async function play(context, url, { settings = {}, draw = true, wait = true } = {}) {
  const page = await context.newPage(), trouble = [];
  page.on('pageerror', (e) => trouble.push(`${e.name}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_|WebSocket/.test(m.text())) trouble.push(m.text().slice(0, 300)); });
  const saved = { version: 5, seenMenu: true, seenHelp: true, sound: false, quality: 'bassa', countdown: 60, rivals: 3, ...settings };
  await page.addInitScript(([key, value, visible]) => {
    try { if (!localStorage.getItem(key)) localStorage.setItem(key, value); } catch { /* pagina senza memoria */ }
    // Anche l'annullamento va rifatto: i numeri dei ritardi e quelli dei fotogrammi si somigliano, e si fermerebbe il fotogramma di qualcun altro.
    const next = window.requestAnimationFrame.bind(window), live = new Set(); let last = 0;
    window.requestAnimationFrame = (f) => { const id = ++last; live.add(id); setTimeout(() => next((t) => { if (live.delete(id)) f(t); }), 60); return id; };
    window.cancelAnimationFrame = (id) => { live.delete(id); };
    if (!visible) for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements']) WebGL2RenderingContext.prototype[k] = () => {};
  }, [KEY, JSON.stringify(saved), draw]);
  await page.goto(url); if (wait) await ready(page);
  return Object.assign(page, { trouble });
}
export const ready = async (page) => { await page.waitForSelector('#menu:not([hidden])'); await page.waitForFunction(() => document.getElementById('boot').hidden); };
/** La frase del menu che riassume la regata, tutta su una riga. */
export const brief = async (page) => (await page.innerText('#brief')).replace(/\s+/g, ' ').trim();
export const text = async (page, id) => (await page.innerText(`#${id}`)).replace(/\s+/g, ' ').trim();
/** Aspetta che il testo di un elemento somigli a `pattern`. */
export const says = (page, id, pattern, timeout = PATIENCE) => page.waitForFunction(([at, source]) => new RegExp(source).test(document.getElementById(at).textContent), [id, pattern.source], { timeout });
/** Apre la parola della frase che si vuole cambiare. */
export async function word(page, key) { await page.click(`[data-word=${key}]`); await page.waitForTimeout(450); }
export async function sail(page) { await page.click('#start'); await page.waitForSelector('#hud:not([hidden])'); }
/** Gli strumenti si ritirano da soli: un tocco sulla scena li fa tornare. */
export async function awake(page) { const { width, height } = page.viewportSize(); if (await page.evaluate(() => navigator.maxTouchPoints > 0)) await page.touchscreen.tap(width / 2, height * 0.42); else await page.mouse.move(width / 2, height * 0.42, { steps: 4 }); await page.waitForTimeout(500); }

/** Che cosa si vede in un pezzo di schermo: luce media e quanto varia. Una scena nera o vuota non varia. */
export async function look(page, clip) {
  const { w, h, rgb } = readPng(new Uint8Array(await page.screenshot({ clip }))); let sum = 0, square = 0; const n = w * h;
  for (let i = 0; i < n; i++) { const v = (rgb[i * 3] * 2 + rgb[i * 3 + 1] * 5 + rgb[i * 3 + 2]) / 8; sum += v; square += v * v; }
  return { light: sum / n, spread: Math.sqrt(Math.max(0, square / n - (sum / n) ** 2)) };
}
/** `least`: quanto deve variare. Una carta scura con poche linee varia meno di una scena. */
export async function alive(page, what, least = 9) {
  const { width, height } = page.viewportSize(), seen = await look(page, { x: 0, y: height * 0.12, width, height: height * 0.4 });
  assert.ok(seen.spread > least && seen.light > 12 && seen.light < 235, `${what}: luce ${seen.light.toFixed(0)}, varietà ${seen.spread.toFixed(0)}`);
}
/** Nessun errore, e nessun avviso di guasto sullo schermo. */
export async function clean(page, what = '') {
  assert.deepEqual(page.trouble, [], what); assert.ok(await page.evaluate(() => document.getElementById('oops').hidden && !document.getElementById('fault').open), `${what}: avviso di guasto`);
}

/** Che cosa non va in `at`: cose visibili fuori dallo schermo, scritte che escono dal loro riquadro, tasti troppo piccoli per un dito. */
export const misfits = (page, at) => page.evaluate((root) => {
  const wide = document.documentElement.clientWidth, said = [], touch = navigator.maxTouchPoints > 0, page = document.documentElement.scrollWidth;
  if (page > wide) said.push(`la pagina scorre di lato (${page} su ${wide})`);
  for (const e of document.querySelectorAll(`${root}, ${root} *`)) {
    if (!e.matches('button, label, input, p, strong, h1, h2, td, th, output, summary, small, b, li, a, dialog, .panel') || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const box = e.getBoundingClientRect(), name = `${e.tagName.toLowerCase()}${e.id ? `#${e.id}` : ''} "${(e.textContent || e.placeholder || e.ariaLabel || '').trim().replace(/\s+/g, ' ').slice(0, 30)}"`; if (box.width < 2 || box.height < 2) continue;
    if ((box.left < -1 || box.right > wide + 1) && !e.closest('.chips')) said.push(`${name} esce dallo schermo: ${box.left.toFixed(0)}–${box.right.toFixed(0)} su ${wide}`);
    if (e.matches('button, label, output, summary, h1, h2, td, th, small, b')) { const range = document.createRange(); range.selectNodeContents(e); const ink = range.getBoundingClientRect(); if (ink.width && (ink.right > box.right + 1.5 || ink.left < box.left - 1.5)) said.push(`${name}: la scritta è più larga (${ink.width.toFixed(0)} in ${box.width.toFixed(0)})`); }
    if (getComputedStyle(e).textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) said.push(`${name}: scritta tagliata`);
    if (touch && e.matches('button:not(p button), .seg label, .glyphs label') && Math.min(box.width, box.height) < 28) said.push(`${name}: piccolo per un dito (${box.width.toFixed(0)}×${box.height.toFixed(0)})`);
  }
  return said;
}, at);
/** Riquadri che si coprono fra loro. */
export const overlaps = (page, ids) => page.evaluate((list) => {
  const boxes = list.map((id) => [id, document.getElementById(id)]).filter(([, e]) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map(([id, e]) => [id, e.getBoundingClientRect()]), said = [];
  boxes.forEach(([a, p], i) => boxes.slice(i + 1).forEach(([b, q]) => { const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top); if (w > 1 && h > 1) said.push(`${a} e ${b} si coprono (${w.toFixed(0)}×${h.toFixed(0)})`); }));
  for (const [id, b] of boxes) if (b.top < -1 || b.bottom > innerHeight + 1) said.push(`${id} esce in alto o in basso: ${b.top.toFixed(0)}–${b.bottom.toFixed(0)} su ${innerHeight}`);
  return said;
}, ids);
