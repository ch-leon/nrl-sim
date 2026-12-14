// node build.mjs /path/to/index.html — a single offline file for the phone playtest.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { build } = require('esbuild');
const output = process.argv[2];
if (!output) throw new Error('Pass the output HTML path.');
const read = file => readFileSync(join(import.meta.dirname, file), 'utf8');
const font = require.resolve('@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2');
const license = readFileSync(join(font, '../../LICENSE'), 'utf8');
const data = readFileSync(font).toString('base64');
const face = "@font-face{font-family:Barlow;font-weight:800;font-display:swap;src:url(data:font/woff2;base64," + data + ") format('woff2')}";
const bundle = await build({
  entryPoints: [join(import.meta.dirname, 'app.mjs')], write: false, bundle: true, format: 'iife',
  target: 'safari15.4', minify: true,
});
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + face + read('style.css') + '</style>')
  .replace('<script type="module" src="app.mjs"></script>', () => '<script>' + bundle.outputFiles[0].text + '</script>');
writeFileSync(output, html + '\n<!--\n' + license + '\n-->\n');
