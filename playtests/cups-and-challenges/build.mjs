import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';

const directory = import.meta.dirname;
const output = process.argv[2];
if (!output) throw new Error('Pass the output HTML path.');
const fontPackages = process.argv[3] ?? resolve(directory, '../../node_modules/@fontsource');
const fonts = [
  { id: 'barlow-condensed', family: 'Barlow Condensed', weights: [800] },
  { id: 'ibm-plex-sans', family: 'IBM Plex Sans', weights: [400, 600, 700] },
];
const fontRules = [];
const licenses = [];
for (const { id, family, weights } of fonts) {
  const packagePath = join(fontPackages, id);
  const license = join(packagePath, 'LICENSE');
  if (!existsSync(license)) continue;
  licenses.push(readFileSync(license, 'utf8'));
  for (const weight of weights) {
    const file = join(packagePath, 'files', `${id}-latin-${weight}-normal.woff2`);
    const data = readFileSync(file).toString('base64');
    fontRules.push(`@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format('woff2')}`);
  }
}
const { outputFiles } = await build({
  entryPoints: [join(directory, 'app.mjs')], bundle: true, write: false, format: 'iife', target: 'safari15.4',
});
const js = outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = readFileSync(join(directory, 'playtest.css'), 'utf8');
const html = readFileSync(join(directory, 'index.html'), 'utf8')
  .replace('<link rel="stylesheet" href="playtest.css">', () => `<style>${fontRules.join('\n')}\n${css}</style>`)
  .replace('<link rel="stylesheet" href="tour.css">', () => `<style>${readFileSync(join(directory,'tour.css'),'utf8')}</style>`)
  .replace('  <script type="module" src="app.mjs"></script>\n', '')
  .replace('</body>', () => `<script>\n${js}</script>\n</body>`);
writeFileSync(output, html + licenses.map(license => `\n<!--\n${license}\n-->`).join(''));
console.log(`Built ${output}`);
