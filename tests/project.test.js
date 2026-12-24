import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');

test('ogni id usato dal codice esiste nella pagina ed è unico', async () => {
  const html = await read('index.html');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'id duplicati');
  const files = ['src/main.js', ...(await readdir(new URL('../src/ui', import.meta.url))).map((f) => `src/ui/${f}`)];
  for (const file of files) {
    for (const m of (await read(file)).matchAll(/\$\('([^']+)'\)|segmented\('([^']+)'/g)) assert.ok(ids.includes(m[1] ?? m[2]), `${file}: manca #${m[1] ?? m[2]}`);
  }
});

test('i server di sviluppo ascoltano solo sul computer locale', async () => {
  const { scripts, devDependencies } = JSON.parse(await read('package.json'));
  for (const s of [scripts.dev, scripts.preview]) assert.match(s, /--host 127\.0\.0\.1/);
  const [major, minor, patch] = devDependencies.vite.split('.').map(Number);
  assert.ok(major > 6 || (major === 6 && (minor > 4 || (minor === 4 && patch >= 6))), 'Vite almeno 6.4.6');
});

test('il modello 3D contiene i nodi animati e le luci dal lato giusto', async () => {
  const buffer = await readFile(new URL('../src/assets/class40.glb', import.meta.url));
  assert.equal(buffer.toString('latin1', 0, 4), 'glTF');
  const gltf = JSON.parse(buffer.toString('utf8', 20, 20 + buffer.readUInt32LE(12)));
  const names = gltf.nodes.map((n) => n.name);
  for (const n of ['BASE', 'DETAIL', 'BOOM', 'RUDDER_PORT', 'RUDDER_STARBOARD', 'BASE_HULL']) assert.ok(names.includes(n), n);
  const bounds = (name) => { const mesh = gltf.meshes[gltf.nodes[names.indexOf(name)].mesh]; return gltf.accessors[mesh.primitives[0].attributes.POSITION]; };
  assert.ok(bounds('DETAIL_PORT').min[0] > 0 && bounds('DETAIL_STARBOARD').max[0] < 0, 'rosso a sinistra (+X), verde a dritta');
  const hull = bounds('BASE_HULL');
  assert.ok(Math.abs(hull.max[2] - hull.min[2] - 12.19) < 0.01 && hull.max[0] - hull.min[0] <= 4.5);
});

test('il vecchio indirizzo gioca/ porta alla pagina e conserva il codice della sala', async () => {
  const [, script] = /<script>(.*)<\/script>/.exec(await read('public/gioca/index.html'));
  const from = new URL('https://hapoyo.github.io/Class40-Ocean-Master/gioca/#sala=ABCDE'); let to = null;
  new Function('location', script)({ hash: from.hash, replace: (path) => { to = new URL(path, from).href; } });
  assert.equal(to, 'https://hapoyo.github.io/Class40-Ocean-Master/#sala=ABCDE');
});

test('schermata Home: manifesto, icone e pagina senza rete', async () => {
  const manifest = JSON.parse(await read('public/manifest.webmanifest')), size = async (file) => { const b = await readFile(new URL(`../public/${file}`, import.meta.url)); assert.equal(b.toString('latin1', 1, 4), 'PNG', file); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; };
  for (const icon of manifest.icons) assert.equal(await size(icon.src), icon.sizes); assert.ok(manifest.icons.some((i) => i.purpose === 'maskable') && manifest.icons.some((i) => !i.purpose && i.sizes === '512x512'));
  assert.equal(await size('icone/icona-180.png'), '180x180', 'per iPhone'); for (const key of ['start_url', 'scope']) assert.equal(manifest[key], './', 'il gioco può stare in una sottocartella');
  const [worker, config] = await Promise.all([read('src/sw.js'), read('vite.config.js')]);
  for (const mark of ['self.__FILES__', 'self.__STAMP__']) { assert.equal(worker.split(mark).length, 2, mark); assert.ok(config.includes(`'${mark}'`), `${mark} lo riempie la compilazione`); }
  new Function(worker.replace('self.__FILES__', '[]').replace('self.__STAMP__', "''")); // si legge senza errori
  assert.doesNotMatch(worker, /skipWaiting/, 'una versione nuova non toglie i file a una regata in corso');
});

test('la pagina senza rete risponde nell’ordine giusto', async () => {
  const code = (await read('src/sw.js')).replace('self.__FILES__', "['./', './assets/a.js']").replace('self.__STAMP__', "'uno'"), at = 'https://sito.it/gioco/', on = {}, boxes = new Map(); let net = async () => { throw new TypeError('rete'); };
  const key = (r) => new URL(typeof r === 'string' ? r : r.url, at).href.split('?')[0];
  const box = (name) => { if (!boxes.has(name)) boxes.set(name, new Map()); const m = boxes.get(name); return { put: async (r, v) => { m.set(key(r), v); }, match: async (r) => m.get(key(r)), keys: async () => [...m.keys()], delete: async (k) => m.delete(key(k)), addAll: async (list) => { for (const r of list) m.set(key(r), reply(`vecchio ${key(r)}`)); } }; };
  const caches = { open: async (n) => box(n), keys: async () => [...boxes.keys()], delete: async (n) => boxes.delete(n), match: async (r) => { for (const n of boxes.keys()) { const v = await box(n).match(r); if (v) return v; } return undefined; } };
  const reply = (body, ok = true) => ({ body, ok, clone() { return this; } }), Request = class { constructor(u) { this.url = new URL(u, at).href; } };
  new Function('self', 'caches', 'fetch', 'Request', 'Response', 'setTimeout', code)({ addEventListener: (n, f) => { on[n] = f; }, registration: { scope: at }, location: new URL(at), clients: { claim: async () => {} } }, caches, (r) => net(r), Request, { error: () => reply('errore', false) }, (f) => setTimeout(f, 20));
  const wait = (name) => { let p; on[name]({ waitUntil: (x) => { p = x; } }); return p; }, ask = (url, mode = 'cors') => { let p = null; on.fetch({ request: { url: new URL(url, at).href, method: 'GET', mode }, respondWith: (x) => { p = x; } }); return p; };
  boxes.set('gioco-zero', new Map()); await wait('install'); await wait('activate'); assert.deepEqual([...boxes.keys()], ['gioco-uno'], 'la versione di prima si butta');
  assert.match((await ask('./', 'navigate')).body, /vecchio/, 'senza rete si apre quella tenuta da parte'); assert.match((await ask('./assets/a.js')).body, /vecchio/);
  net = async () => reply('nuovo'); assert.equal((await ask('./', 'navigate')).body, 'nuovo', 'con la rete vale la pagina nuova'); assert.match((await ask('./assets/a.js')).body, /vecchio/); assert.equal((await ask('./assets/b.js')).body, 'nuovo');
  net = async () => reply('guasto', false); assert.match((await ask('./', 'navigate')).body, /vecchio/, 'se il sito risponde con un errore'); assert.equal((await ask('./assets/c.js')).ok, false);
  net = () => new Promise(() => {}); assert.match((await ask('./index.html', 'navigate')).body, /vecchio/, 'se la rete non risponde mai');
  assert.equal(ask('https://api.open-meteo.com/v1/forecast'), null, 'le previsioni non passano da qui'); assert.equal(ask('./gioca/', 'navigate'), null, 'né il vecchio indirizzo');
  net = async () => reply('rilievo'); await ask('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/5/1/2.png'); net = async () => { throw new TypeError('rete'); }; assert.equal((await ask('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/5/1/2.png')).body, 'rilievo', 'una costa già vista resta');
});
