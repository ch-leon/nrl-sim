// Import this FIRST (before anything that loads src/match/core/field.ts) in a test
// file whose fixtures were recorded on the 100m field: RNG/event fingerprints pinned
// from an older main, seeds picked to stage a play, or hard-coded 100m coordinates.
// The game's default field is 60m since 10 Dec 2026 (DEFAULT_FIELD_LENGTH; 80m from
// 7 Dec, 100m before); every other test file runs on that default. On 100m the marked
// lines (lineM) are exactly the old metres, so a file pinned here keeps its old values. Headless Node freezes the field from the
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
