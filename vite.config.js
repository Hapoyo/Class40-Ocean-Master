import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { defineConfig } from 'vite';
import { pack } from './src/core/pack.js';

const { version } = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));

/** `import url from 'modello.glb?pack'`: l'indirizzo del modello compatto e compresso. */
function packedModels(single) {
  const done = new Map();
  let serve = false;
  return {
    name: 'packed-models', enforce: 'pre',
    configResolved(config) { serve = config.command === 'serve'; },
    load(id) {
      if (!id.endsWith('.glb?pack')) return null;
      const file = id.slice(0, -5), glb = readFileSync(file), known = done.get(file), source = known?.glb.equals(glb) ? known.source : gzipSync(pack(new Uint8Array(glb)), { level: 9 });
      done.set(file, { glb, source }); this.addWatchFile(file);
      if (serve || single) return `export default 'data:application/octet-stream;base64,${source.toString('base64')}'`;
      const ref = this.emitFile({ type: 'asset', name: file.split('/').pop().replace('.glb', '.model'), source });
      return `export default import.meta.ROLLUP_FILE_URL_${ref}`;
    },
  };
}

/** Caratteri e prima barca si chiedono subito, insieme al programma, invece che dopo averlo letto. */
const early = {
  name: 'early', apply: 'build', enforce: 'post',
  transformIndexHtml: { order: 'post', handler: (_, { bundle = {} }) => Object.keys(bundle).filter((f) => /\.woff2$|class40.*\.model$/.test(f)).map((f) => ({ tag: 'link', injectTo: 'head', attrs: { rel: 'preload', href: `./${f}`, crossorigin: true, ...(f.endsWith('.model') ? { as: 'fetch' } : { as: 'font', type: 'font/woff2' }) } })) },
};

/** Gioco sulla schermata Home e senza rete: scrive sw.js con l'elenco dei file di questa versione. */
const offline = {
  name: 'offline', apply: 'build', enforce: 'post',
  transformIndexHtml: { order: 'post', handler: () => [{ tag: 'link', injectTo: 'head', attrs: { rel: 'manifest', href: './manifest.webmanifest' } }, { tag: 'link', injectTo: 'head', attrs: { rel: 'apple-touch-icon', href: './icone/icona-180.png' } }] },
  generateBundle(_, bundle) {
    const files = ['./', './manifest.webmanifest', './icone/icona-192.png', ...Object.keys(bundle).filter((f) => f !== 'index.html').map((f) => `./${f}`)];
    // Il timbro cambia con il contenuto: stessa versione, stesso file.
    const stamp = createHash('sha256').update(JSON.stringify(files)).update(bundle['index.html']?.source ?? '').digest('hex').slice(0, 10);
    this.emitFile({ type: 'asset', fileName: 'versione.json', source: JSON.stringify({ version }) }); // chi ha la pagina aperta da giorni scopre così che ce n'è una nuova
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: readFileSync('src/sw.js', 'utf8').replace('self.__FILES__', JSON.stringify(files)).replace('self.__STAMP__', `'${stamp}'`) });
  },
};

/** Incorpora script e stili nella pagina: il gioco diventa un solo file apribile con doppio clic. */
const singleFile = {
  name: 'single-file', enforce: 'post',
  // Per ultimo: prima Vite deve togliere i suoi segnaposto dai moduli che si caricano solo quando servono.
  generateBundle: { order: 'post', handler(_, bundle) {
    const html = bundle['index.html'];
    for (const [name, item] of Object.entries(bundle)) {
      if (item.type === 'chunk') {
        const code = item.code.replace(/<\/script/g, '<\\/script');
        html.source = html.source.replace(new RegExp(`<script[^>]*src="[^"]*${item.fileName}"[^>]*></script>`), '').replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
        delete bundle[name];
      } else if (name.endsWith('.css')) {
        html.source = html.source.replace(new RegExp(`<link[^>]*href="[^"]*${name}"[^>]*>`), () => `<style>${item.source}</style>`);
        delete bundle[name];
      }
    }
    // Un pezzo rimasto fuori si scoprirebbe solo giocando: meglio fermarsi qui.
    const left = /__VITE_\w+__|<script[^>]*\ssrc=[^>]*>|<link[^>]*href="\.\/[^>]*>/.exec(html.source); if (left) this.error(`Il file unico non è completo: ${left[0]}`);
  } },
};

/** Commenti e rientri degli shader restano nel sorgente. */
const tidyShaders = { name: 'tidy-shaders', apply: 'build', transform: (code, id) => (/src\/render\/\w+\.js$/.test(id) ? { code: code.replace(/\/\* glsl \*\/ `[^`]*`/g, (s) => s.replace(/\/\/[^\n]*/g, '').replace(/[ \t]*\n\s*/g, '\n')), map: null } : null) };

export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    publicDir: single ? false : 'public', // nella pagina web, il rimando dal vecchio indirizzo
    define: { __WEB__: !single, __VERSION__: JSON.stringify(version) }, // solo la pagina web si può mettere sulla schermata Home
    build: {
      target: 'es2022',
      outDir: single ? 'dist-single' : 'dist',
      assetsInlineLimit: single ? 50_000_000 : 4096,
      chunkSizeWarningLimit: 900,
      modulePreload: { polyfill: false },
      // Il motore 3D sta in un file suo: fra una versione e l'altra non cambia e non si riscarica.
      rollupOptions: { output: single ? { inlineDynamicImports: true } : { manualChunks: (id) => (id.includes('node_modules/three/') ? 'three' : undefined) } },
    },
    plugins: [packedModels(single), tidyShaders, ...(single ? [singleFile] : [early, offline])],
  };
});
