// Freeze the headless field before any match module imports.
// Node reads FIELD_LENGTH from the worker name (src/labs/fieldLength.ts); with no
// suffix it uses DEFAULT_FIELD_LENGTH (60m since 10 Dec 2026).
// NRL_SOAK_FIELD=100, 80 or 60 picks that field; anything else stays on the default.
const raw = process.env.NRL_SOAK_FIELD;
if (raw === '100' || raw === '80' || raw === '60') {
  const g = globalThis as { name?: string };
  if (!g.name?.includes('--field-')) g.name = `match-skip--field-${raw}`;
}

// Keep the script's locals out of the game's global scope.
export {};
