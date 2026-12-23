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
