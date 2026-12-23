import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { defineConfig } from 'vite';
import { pack } from './src/core/pack.js';

/** `import url from 'modello.glb?pack'`: l'indirizzo del modello impacchettato e compresso. */
function packedModels(single) {
  let serve = false;
  return {
    name: 'packed-models', enforce: 'pre',
    configResolved(config) { serve = config.command === 'serve'; },
    load(id) {
      if (!id.endsWith('.glb?pack')) return null;
      const file = id.slice(0, -5), source = gzipSync(pack(new Uint8Array(readFileSync(file))), { level: 9 });
      this.addWatchFile(file);
      if (serve || single) return `export default 'data:application/octet-stream;base64,${source.toString('base64')}'`;
      const ref = this.emitFile({ type: 'asset', name: file.split('/').pop().replace('.glb', '.model'), source });
      return `export default import.meta.ROLLUP_FILE_URL_${ref}`;
    },
  };
}

/** Incorpora script e stili nella pagina: il gioco diventa un solo file apribile con doppio clic. */
function singleFile() {
  return {
    name: 'single-file',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html'];
      for (const [name, item] of Object.entries(bundle)) {
        if (item.type === 'chunk') {
          const code = item.code.replace(/<\/script/g, '<\\/script');
          html.source = html.source.replace(new RegExp(`<script[^>]*src="[^"]*${item.fileName}"[^>]*></script>`), '')
            .replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
          delete bundle[name];
        } else if (name.endsWith('.css')) {
          html.source = html.source.replace(new RegExp(`<link[^>]*href="[^"]*${name}"[^>]*>`), () => `<style>${item.source}</style>`);
          delete bundle[name];
        }
      }
    },
  };
}

/** Toglie dalla pagina compilata il rimando che serve solo al sorgente. */
const stripSource = { name: 'strip-source', apply: 'build', transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/<!--sorgente-->[\s\S]*<!--\/sorgente-->\n/, '') } };

export default defineConfig(({ mode }) => ({
  base: './',
  define: { __SINGLE__: JSON.stringify(mode === 'single') },
  build: {
    target: 'es2022',
    outDir: { single: 'dist-single', pagina: 'gioca' }[mode] ?? 'dist',
    assetsInlineLimit: mode === 'single' ? 50_000_000 : 4096,
    chunkSizeWarningLimit: 900,
    modulePreload: mode !== 'single' && undefined,
    rollupOptions: mode === 'single' ? { output: { inlineDynamicImports: true } } : undefined,
  },
  plugins: [packedModels(mode === 'single'), stripSource, ...(mode === 'single' ? [singleFile()] : [])],
}));
