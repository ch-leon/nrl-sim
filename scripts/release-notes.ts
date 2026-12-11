import { parseArgs } from 'node:util';
import { APP_VERSION, CHANGELOG, formatReleaseNotes, validateChangelog } from '../src/content/releases';

try {
  const { positionals, values } = parseArgs({
    args: process.argv.slice(2).filter((arg) => arg !== '--'),
    options: { store: { type: 'string' } },
    allowPositionals: true,
  });
  const [version] = positionals;
  const store = values.store;
  if (!version || positionals.length !== 1 || (store !== undefined && store !== 'play' && store !== 'app-store')) {
    throw new Error('Usage: npm run release-notes -- <version> [--store play|app-store]');
  }
  validateChangelog(CHANGELOG, APP_VERSION);
  if (store !== undefined) {
    console.log(formatReleaseNotes(CHANGELOG, version, store));
  } else {
    console.log('Google Play:\n' + formatReleaseNotes(CHANGELOG, version, 'play') +
      '\n\nApp Store:\n' + formatReleaseNotes(CHANGELOG, version, 'app-store'));
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
