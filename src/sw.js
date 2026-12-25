/**
 * Il gioco senza rete. Alla prima visita si mette da parte tutto ciò che serve; poi:
 * - la pagina si chiede sempre alla rete, così una versione nuova arriva subito, e si prende da qui solo se la rete manca o tarda;
 * - programma, barche e caratteri hanno il contenuto nel nome: se ci sono valgono per sempre;
 * - i rilievi delle coste già viste restano, i più vecchi si buttano.
 * L'elenco dei file lo scrive la compilazione (vedi vite.config.js).
 */
const FILES = self.__FILES__, GAME = `gioco-${self.__STAMP__}`, LAND = 'rilievi', MOST = 400, PATIENCE = 3500;

// Pagina e icone non hanno il contenuto nel nome: si riscaricano, perché il browser può averne una copia di prima.
self.addEventListener('install', (e) => e.waitUntil(caches.open(GAME).then((c) => c.addAll(FILES.map((f) => (f.startsWith('./assets/') ? f : new Request(f, { cache: 'reload' })))))));
// La versione vecchia si toglie solo quando nessuna pagina la usa più: a metà di una regata deve trovare i suoi pezzi.
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('gioco-') && k !== GAME) await caches.delete(k); await self.clients.claim(); })()));

const home = async () => (await caches.open(GAME)).match('./');
async function page(request) {
  const fresh = fetch(request).then(async (reply) => (reply.ok ? reply : (await home()) ?? reply));
  // Rete lenta: meglio partire con la pagina di prima che guardare uno schermo vuoto.
  const late = new Promise((resolve) => { setTimeout(async () => resolve(await home()), PATIENCE); });
  try { return (await Promise.race([fresh, late])) ?? (await fresh); } catch { return (await home()) ?? Response.error(); }
}
async function piece(request) {
  const have = await caches.match(request, { ignoreSearch: true }); if (have) return have;
  const reply = await fetch(request); if (reply.ok) (await caches.open(GAME)).put(request, reply.clone());
  return reply;
}
async function ground(request) {
  const box = await caches.open(LAND), have = await box.match(request.url); if (have) return have;
  const reply = await fetch(request);
  if (reply.ok) { await box.put(request.url, reply.clone()); const all = await box.keys(); await Promise.all(all.slice(0, Math.max(0, all.length - MOST)).map((k) => box.delete(k))); }
  return reply;
}
self.addEventListener('fetch', (e) => {
  const { request } = e, url = new URL(request.url); if (request.method !== 'GET' || url.pathname.endsWith('/versione.json')) return; // la versione si chiede sempre alla rete
  if (url.pathname.includes('/elevation-tiles-prod/')) e.respondWith(ground(request));
  else if (url.href.startsWith(self.registration.scope) && request.mode !== 'navigate') e.respondWith(piece(request));
  else if (url.href.split(/[?#]/)[0].replace('index.html', '') === self.registration.scope) e.respondWith(page(request));
});
