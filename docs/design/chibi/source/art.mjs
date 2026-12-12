// Node companion for the exporter and the checks. Bundle just the pure drawing
// modules against this checkout. No game boot, canvas, network or browser.
import { build } from 'esbuild';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const modules = [
  'identity',
  'head',
  'athlete',
  'pitch-player',
  'ink',
  'cards',
  'actions',
  'ball',
  'scales',
  'stage',
  'spans',
  '../../src/art/match/font',
  '../../src/art/match/livePlayer',
];
const { outputFiles } = await build({
  stdin: {
    contents: modules.map(name => `export * from './${name}';`).join('\n'),
    resolveDir: dirname(fileURLToPath(import.meta.url)),
    sourcefile: 'player-study.ts',
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
});
const url = 'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64');
export default await import(url);
