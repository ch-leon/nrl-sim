// Rebuild both games using their production Vite plugins. Keep the audit outside both outputs.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, normalizePath } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const rng = 'src/utils/rng.ts';
const knightsRoot = 'apps/knights/';
const beforeArt = process.argv.includes('--before-art');

function inlineAssets(text) {
  const urls = text.matchAll(/data:([\w.+/-]+);base64,([A-Za-z0-9+/=]+)/g);
  return Array.from(urls, ([, mime, data]) => ({ mime, sha256: hash(Buffer.from(data, 'base64')) }));
}

function negativeControls() {
  const audio = { name: 'public/try.m4a', sha256: hash('rugby audio') };
  const sprite = { name: 'apps/knights/art/tourney.png', sha256: hash('knights sprite') };
  const embedded = (name, mime) => ({
    files: [{ name, sha256: hash(name), inline: inlineAssets('data:' + mime + ';base64,aW5saW5l') }],
  });
  const empty = { sources: [], files: [] };
  const check = (rugby, knights) => checkBoundary({ ...empty, ...rugby }, { ...empty, ...knights }, [audio], [sprite]);
  check({ sources: ['src/main.ts', rng] }, { sources: ['apps/knights/main.ts', rng] });
  check(embedded('index.css', 'font/woff2'), embedded('offline.html', 'font/woff2'));
  assert.throws(() => check(embedded('lazy.js', 'audio/mp4'), embedded('offline.html', 'audio/mp4')), /Rugby asset in Knights/);
  assert.throws(() => check({ sources: ['apps/knights/main.ts'] }, {}), /Knights source in rugby/);
  assert.throws(() => check({}, { sources: ['src/systems/matchWorker.ts'] }), /Unexpected source in Knights/);
  assert.throws(() => check({}, { sources: ['src/ui/fonts.css'] }), /Unexpected source in Knights/);
  assert.throws(() => check({}, { files: [{ ...audio, name: 'assets/fanfare.bin' }] }), /Rugby asset in Knights/);
  assert.throws(() => check({ files: [{ ...sprite, name: 'assets/ball.bin' }] }, {}), /Knights asset in rugby/);
}

function checkBoundary(rugby, knights, publicFiles, artwork) {
  for (const name of rugby.sources) {
    assert(!name.startsWith(knightsRoot), 'Knights source in rugby: ' + name);
  }
  for (const name of knights.sources) {
    const local = name.startsWith(knightsRoot) && !name.startsWith(knightsRoot + 'work/');
    assert(local || name === rng || name.startsWith('node_modules/@fontsource/'), 'Unexpected source in Knights: ' + name);
  }
  // Filenames change on import. Compare the bytes, including inlined media.
  // Both games can independently use the same @fontsource files.
  function excludeAssets(app, other, originals, reason) {
    const assets = new Set(originals.map(f => f.sha256));
    for (const file of other.files) {
      if (!/\.woff2?$/.test(file.name)) assets.add(file.sha256);
      for (const item of file.inline ?? []) if (!item.mime.startsWith('font/')) assets.add(item.sha256);
    }
    for (const file of app.files) {
      assert(!assets.has(file.sha256), reason + file.name);
      for (const item of file.inline ?? []) assert(!assets.has(item.sha256), reason + file.name + ' (inline)');
    }
  }
  excludeAssets(knights, rugby, publicFiles, 'Rugby asset in Knights: ');
  excludeAssets(rugby, knights, artwork, 'Knights asset in rugby: ');
}

async function inventory(dir, base = dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await inventory(path, base));
    if (!entry.isFile()) continue;
    const bytes = await readFile(path);
    const file = { name: normalizePath(relative(base, path)), bytes: bytes.length, sha256: hash(bytes) };
    if (/\.(js|html|css)$/.test(path)) {
      const inline = inlineAssets(bytes.toString());
      if (inline.length) file.inline = inline;
    }
    files.push(file);
  }
  return files.sort((a, b) => a.name.localeCompare(b.name));
}

function sourceName(id) {
  if (!isAbsolute(id)) return null;
  const name = normalizePath(relative(root, id.split('?')[0]));
  const dependency = name.lastIndexOf('node_modules/');
  return dependency === -1 ? name : name.slice(dependency);
}

async function inspect(config, outDir, mode = 'production') {
  const sources = new Set();
  const chunks = [];
  const rngChunks = [];
  function collect(worker) {
    return {
      name: 'inspect-knights-boundary',
      generateBundle(_options, bundle) {
        // Extracted CSS can contribute zero JS. Nested CSS imports can appear
        // only as watched files. Inspect the entire graph, including workers.
        for (const id of [...this.getModuleIds(), ...this.getWatchFiles().filter(id => id.endsWith('.css'))]) {
          const name = sourceName(id);
          if (name) sources.add(name);
        }
        for (const file of Object.values(bundle)) {
          if (file.type !== 'chunk') continue;
          const modules = Object.keys(file.modules).map(sourceName).filter(Boolean);
          chunks.push({ name: file.fileName, worker, modules, dynamicImports: file.dynamicImports });
          for (const [id, info] of Object.entries(file.modules)) {
            if (sourceName(id) === rng && info.renderedLength && info.renderedExports.includes('makeRng')) {
              rngChunks.push(file.fileName);
            }
          }
        }
      },
    };
  }
  await build({
    configFile: resolve(root, config), mode, logLevel: 'warn',
    plugins: [collect(false)], worker: { plugins: () => [collect(true)] },
  });
  const files = await inventory(resolve(root, outDir));
  return { files, sources: [...sources].sort(), chunks, rngChunks };
}

negativeControls();
const rugby = await inspect('vite.config.ts', 'dist');
const knights = await inspect('apps/knights/vite.config.ts', 'dist-knights');
const offline = await inspect('apps/knights/vite.config.ts', 'dist-knights-offline', 'offline');
const publicFiles = await inventory(resolve(root, 'public'));
const artwork = await inventory(resolve(root, knightsRoot, 'art'));
checkBoundary(rugby, knights, publicFiles, artwork);
checkBoundary(rugby, offline, publicFiles, artwork);

for (const [name, app, prefix] of [['rugby', rugby, 'src/'], ['knights', knights, knightsRoot], ['offline', offline, knightsRoot]]) {
  assert(app.sources.includes(prefix + 'main.ts'), 'Missing entry module for ' + name);
  assert(app.rngChunks.length, 'Missing rendered makeRng in ' + name);
  assert(app.sources.some(s => s.startsWith(prefix) && s.endsWith('.css')), 'Missing project CSS in ' + name);
  if (app !== offline) {
    assert(app.files.some(f => f.name.endsWith('.css')), 'Missing output CSS in ' + name);
    assert(app.files.some(f => f.name === 'index.html'), 'Missing page in ' + name);
  }
  console.log(name, app.files.length, 'files,', app.chunks.length, 'chunks,', app.sources.length, 'source modules');
}
assert(rugby.chunks.some(chunk => chunk.dynamicImports.length), 'Missing rugby lazy chunks');
assert(rugby.chunks.some(chunk => chunk.modules.includes('src/systems/matchWorker.ts')), 'Missing shared match worker');
assert(rugby.chunks.some(chunk => chunk.worker && chunk.modules.includes('src/art/match/artWorker.ts')), 'Missing art worker');
assert(rugby.files.some(f => f.name === 'sw.js'), 'Missing rugby service worker');
assert(!knights.files.some(f => /(^|\/)(sw\.js|manifest\.webmanifest|workbox-)/.test(f.name)), 'PWA in Knights');
if (beforeArt) {
  assert(!artwork.some(a => a.name.endsWith('.png')), 'Preview mode requires an empty art catalog');
  assert(!knights.files.some(f => f.name.endsWith('.png')), 'Unexpected art in the preview build');
  assert(!offline.files[0].inline.some(item => item.mime.startsWith('image/')), 'Unexpected embedded art');
  console.log('Pre-art verification. No game artwork has been integrated.');
} else {
  assert(knights.files.some(f => /-[\w-]{8}\.png$/.test(f.name) && artwork.some(a => a.sha256 === f.sha256)),
    'Expected an imported, hashed Knights PNG');
}
assert.doesNotMatch(await readFile(resolve(root, 'dist/sw.js'), 'utf8'), /apps\/knights|dist-knights|knights-tourney/i);

assert.deepEqual(offline.files.map(f => f.name), ['knights-tourney.html'], 'Expected a single offline HTML file');
const portable = await readFile(resolve(root, 'dist-knights-offline/knights-tourney.html'), 'utf8');
assert.match(portable, /<script type="module">/);
assert.match(portable, /<style>/);
assert.doesNotMatch(portable, /<script\b[^>]*\ssrc=|<link\b[^>]*\brel="stylesheet"/i);
for (const file of knights.files.filter(f => /\.(png|woff2?)$/.test(f.name))) {
  assert(offline.files[0].inline?.some(a => a.sha256 === file.sha256), 'Missing inline asset: ' + file.name);
}

const evidence = resolve(root, 'e2e-output/knights-builds.json');
await mkdir(resolve(root, 'e2e-output'), { recursive: true });
await writeFile(evidence, JSON.stringify({ beforeArt, rugby, knights, offline }, null, 2) + '\n');
console.log('Boundary checks and negative controls passed. Inventory in e2e-output/knights-builds.json');
