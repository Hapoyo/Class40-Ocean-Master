/**
 * Dai dettagli di un guasto alle righe del codice: `node tools/leggi_guasto.mjs dettagli.txt`.
 * Ricompila il gioco tenendo le corrispondenze, quindi serve il codice della versione scritta nei dettagli.
 */
import { readFileSync } from 'node:fs';
import { SourceMap } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const report = readFileSync(process.argv[2], 'utf8'), [, said, where] = /^Versione: ([\d.]+), (.+)$/m.exec(report) ?? [], single = where === 'file scaricato' || where === 'dentro Claude';
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')), maps = new Map();
if (said !== version) console.log(`Attenzione: i dettagli vengono dalla ${said}, il codice qui è la ${version}.\n`);
if (where === 'dentro Claude') console.log('Attenzione: dentro Claude la pagina ha righe in più, e i numeri possono essere spostati.\n');

let whole = null; // programma del file unico, prima che finisca dentro la pagina
const keep = { name: 'keep', generateBundle: { order: 'pre', handler: (_, bundle) => { [whole] = Object.values(bundle).filter((f) => f.type === 'chunk').map(({ code, map }) => ({ code, map })); } } };
const { output } = await build({ root: fileURLToPath(new URL('..', import.meta.url)), mode: single ? 'single' : 'production', logLevel: 'error', build: { write: false, sourcemap: 'hidden' }, plugins: single ? [keep] : [] });
const read = (map) => new SourceMap(JSON.parse(map.toString()));
if (single) {
  const html = String(output.find((f) => f.fileName === 'index.html').source), before = html.slice(0, html.indexOf(whole.code.slice(0, 200))).split('\n');
  maps.set('index.html', { map: read(whole.map), line: before.length - 1, column: before.at(-1).length });
} else for (const f of output) if (f.type === 'chunk' && f.map) maps.set(f.fileName.split('/').pop(), { map: read(f.map), line: 0, column: 0 });

console.log(report.split('\n').map((text) => {
  const [, file, line, column] = /([\w.-]+):(\d+):(\d+)\)?$/.exec(text) ?? [], from = line && maps.get(single ? 'index.html' : file); if (!from) return text;
  const row = line - 1 - from.line, at = from.map.findEntry(row, column - 1 - (row ? 0 : from.column));
  return at?.originalSource ? `${text}  →  ${at.originalSource.replace(/^(\.\.\/)+/, '')}:${at.originalLine + 1}` : text;
}).join('\n'));
