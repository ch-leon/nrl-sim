// node build.mjs /path/to/index.html — a single offline file for the phone playtest.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { build } = require('esbuild');
const output = process.argv[2];
if (!output) throw new Error('Pass the output HTML path.');
const read = file => readFileSync(join(import.meta.dirname, file), 'utf8');
const licenses = [];
function face(name, weight) {
  const file = require.resolve(`@fontsource/${name}/files/${name}-latin-${weight}-normal.woff2`);
  licenses.push(readFileSync(join(file, '../../LICENSE'), 'utf8'));
  const data = readFileSync(file).toString('base64');
  return `@font-face{font-family:${name};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format('woff2')}`;
}
const fonts = face('oswald', 700) + face('archivo-black', 400) + face('inter', 600) + face('jetbrains-mono', 700);

// BIFF's standalone branch predates the chibi renderer. Use the game's own
// sources where present, otherwise read the approved revision without switching branches.
const root = join(import.meta.dirname, '../..');
const scratch = existsSync(join(root, 'src/labs/art/chibi/head.ts')) ? null : mkdtempSync(join(tmpdir(), 'biff-'));
try {
  if (scratch) {
    const revision = '7f874bd103656be8e4492b37c2d57661f39882bb';
    const archive = execFileSync('git', ['archive', revision, 'src'], { cwd: root, maxBuffer: 64 * 1024 * 1024 });
    execFileSync('tar', ['-x', '-C', scratch], { input: archive });
  }
  const bundle = await build({
    entryPoints: [join(import.meta.dirname, 'app.mjs')], write: false, bundle: true, format: 'iife',
    alias: { game: join(scratch ?? root, 'src') }, define: { 'import.meta.env': '{}' }, target: 'safari15.4', minify: true,
  });
  const html = read('index.html')
    .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + fonts + read('style.css') + '</style>')
    .replace('<script type="module" src="app.mjs"></script>', () => '<script>' + bundle.outputFiles[0].text + '</script>');
  writeFileSync(output, html + '\n<!--\n' + licenses.join('\n') + '\n-->\n');
} finally {
  if (scratch) rmSync(scratch, { recursive: true, force: true });
}
