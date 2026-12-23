import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { defineConfig } from 'vite';
import { pack } from './src/core/pack.js';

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

/** Incorpora script e stili nella pagina: il gioco diventa un solo file apribile con doppio clic. */
const singleFile = {
  name: 'single-file', enforce: 'post',
  generateBundle(_, bundle) {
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
  },
};

/** Toglie dalla pagina compilata il rimando che serve solo al sorgente. */
const stripSource = { name: 'strip-source', apply: 'build', transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/<!--sorgente-->[\s\S]*<!--\/sorgente-->\n/, '') } };

/** Commenti e rientri degli shader restano nel sorgente. */
const tidyShaders = { name: 'tidy-shaders', apply: 'build', transform: (code, id) => (/src\/render\/\w+\.js$/.test(id) ? { code: code.replace(/\/\* glsl \*\/ `[^`]*`/g, (s) => s.replace(/\/\/[^\n]*/g, '').replace(/[ \t]*\n\s*/g, '\n')), map: null } : null) };

export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    build: {
      target: 'es2022',
      outDir: { single: 'dist-single', pagina: 'gioca' }[mode] ?? 'dist',
      assetsInlineLimit: single ? 50_000_000 : 4096,
      chunkSizeWarningLimit: 900,
      modulePreload: { polyfill: false },
      // Il motore 3D sta in un file suo: fra una versione e l'altra non cambia e non si riscarica.
      rollupOptions: { output: single ? { inlineDynamicImports: true } : { manualChunks: (id) => (id.includes('node_modules/three/') ? 'three' : undefined) } },
    },
    plugins: [packedModels(single), tidyShaders, stripSource, single ? singleFile : early],
  };
});
