import { fontCss } from './fonts.mjs';
// Run from any directory, with the source folder two levels below the checkout.
import { record } from './record.mjs';
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const target = resolve(process.argv[2] ?? 'player-study.html');
const source = name => readFile(resolve(dir, name), 'utf8');
const bundle = await build({
  absWorkingDir: dir,
  entryPoints: ['viewer.ts'],
  format: 'iife',
  bundle: true,
  write: false,
  target: 'es2020',
  minify: true,
});
const fonts = await fontCss();
const css = await source('style.css');
const json = process.argv[3] ? await readFile(resolve(process.argv[3]), 'utf8') : await record();
const html = (await source('page.html'))
  .replace('/*REPLAY*/', () => json)
  .replace('/*FONTS*/', () => fonts)
  .replace('/*CSS*/', () => css)
  .replace('/*BUNDLE*/', () => bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'));
await mkdir(dirname(target), { recursive: true });
await writeFile(target, html);
console.log(target, Math.round(Buffer.byteLength(html) / 1024) + ' KiB');
