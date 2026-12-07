// Import this FIRST (before anything that loads src/match/core/field.ts) in a test
// file whose fixtures were recorded on the 100m field: RNG/event fingerprints pinned
// from an older main, seeds picked to stage a play, or hard-coded 100m coordinates.
// The game's default field is 80m since 7 Dec 2026 (DEFAULT_FIELD_LENGTH); every
// other test file runs on that default. Headless Node freezes the field from the
// worker name at import (src/labs/fieldLength.ts), as scripts/primeField.ts does,
// so the name is put back after this file and cannot leak into the next one.
import { afterAll } from 'vitest';

const g = globalThis as { name?: string };
const had = Object.prototype.hasOwnProperty.call(g, 'name');
const before = g.name;
if (!before?.includes('--field-')) g.name = 'match-skip--field-100';
afterAll(() => {
  if (had && before !== undefined) g.name = before;
  else delete g.name;
});
