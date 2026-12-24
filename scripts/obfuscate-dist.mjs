// scripts/obfuscate-dist.mjs — APK-only hardening (#89).
//
// Runs after the native build (`npm run build:android`, with NRL_NATIVE=1) and
// before `npx cap sync android`, over the JS the APK ships (dist/assets/*.js);
// `npm run build:ios` runs it the same way. It renames identifiers everywhere, so the
// bundle can't be read at a glance once pulled out of the app. This only deters casual inspection — it is NOT
// real protection (see docs/android-test-build.md).
//
// It is never run for the web or GitHub Pages build: those keep readable bundles.
// The perf budget's native run (`npm run e2e:perf -- --native`, #1708) runs it over
// its own build's assets: `node scripts/obfuscate-dist.mjs <assets dir>`.
//
// Settings are deliberately moderate. Every chunk gets identifier renaming;
// control-flow flattening and dead-code injection (which bloat the bundle and cost
// real FPS) are OFF, and renameGlobals stays OFF so the Web Worker entry points
// (self/onmessage/postMessage) keep working. The transform preserves behaviour, so
// the match sim stays deterministic and its fingerprints are unchanged.
//
// No chunk gets a string array. It turns hot property reads into lookup calls: on the
// main thread it cost about 2× CPU in a live match (#1708), and in the Workers it made
// painting a fixture's art about 7× slower and playing a match about 11× slower, which
// a coach waits for at every kick-off, Skip and week advance (#1626). It hid nothing
// there either: the main chunks carry the same strings in the clear, because the page
// runs the same match and art code. See docs/android-test-build.md.

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import JavaScriptObfuscator from 'javascript-obfuscator';

const __dirname = dirname(fileURLToPath(import.meta.url));
// The assets folder: dist/assets unless another is given.
const ASSETS = process.argv[2] ? resolve(process.argv[2]) : join(__dirname, '..', 'dist', 'assets');

/** Moderate preset: name mangling only, no control-flow, dead-code or string-array cost. */
const OPTIONS = {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  identifierNamesGenerator: 'mangled-shuffled',
  renameGlobals: false,
  stringArray: false,
  splitStrings: false,
  numbersToExpressions: false,
  simplify: true,
  selfDefending: false,
  debugProtection: false,
  disableConsoleOutput: false,
  sourceMap: false,
  target: 'browser',
};

const kib = (n) => (n / 1024).toFixed(1);

let files;
try {
  files = readdirSync(ASSETS).filter((f) => f.endsWith('.js'));
} catch {
  console.error(`obfuscate-dist: ${ASSETS} not found — run the native build first.`);
  process.exit(1);
}
if (files.length === 0) {
  console.error(`obfuscate-dist: no .js files in ${ASSETS} — nothing to obfuscate.`);
  process.exit(1);
}

let before = 0;
let after = 0;
console.log(`Obfuscating the APK JS (${relative(process.cwd(), ASSETS)}):`);
for (const f of files.sort()) {
  const p = join(ASSETS, f);
  const src = readFileSync(p, 'utf8');
  const out = JavaScriptObfuscator.obfuscate(src, OPTIONS).getObfuscatedCode();
  writeFileSync(p, out);
  before += Buffer.byteLength(src);
  after += Buffer.byteLength(out);
  console.log(`  ${f}: ${kib(Buffer.byteLength(src))} → ${kib(Buffer.byteLength(out))} KiB`);
}
const pct = (((after - before) / before) * 100).toFixed(1);
console.log(`APK JS total: ${kib(before)} → ${kib(after)} KiB (${pct >= 0 ? '+' : ''}${pct}%)`);
