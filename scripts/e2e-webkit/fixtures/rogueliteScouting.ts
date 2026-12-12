// Stage a genuine first-round grant. The phone must request, pay for and
// keep its own replacement through the normal pick controls.
import { writeFileSync } from 'node:fs';
import { __setStorage, __unlockSaves, migrateState } from '../../../src/core/save';
import { findMatchPick, firstRound, league, TRIAL_URL } from '../../../tests/helpers/rogueliteScouting';

const destination = process.argv[2];
if (!destination) throw new Error('Supply a destination save path.');
const bytes = new Map<string, string>();
__setStorage({
  getItem: key => bytes.get(key) ?? null,
  setItem: (key, value) => { bytes.set(key, value); },
  removeItem: key => { bytes.delete(key); },
});
__unlockSaves();
Object.defineProperty(globalThis, 'location', { value: { search: TRIAL_URL } });
const { state, offer } = findMatchPick(firstRound(await league()));
if (!offer.scoutFixtureId) throw new Error('Missing earned scout grant');
const result = migrateState(state);
if (!result.ok) throw new Error(result.message);
writeFileSync(destination, JSON.stringify(result.state));
