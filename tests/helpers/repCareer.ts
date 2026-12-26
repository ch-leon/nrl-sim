import { readFileSync } from 'node:fs';
import { migrateState } from '../../src/core/save';
import { setCareerNamespace } from '../../src/core/storage/local';
import { getState, loadState, type GameState } from '../../src/core/state';
import { advanceWeeks, clearTickHooks } from '../../src/core/time';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { openRepSeries } from '../../src/systems/repSeries';
import { fixtureHooks } from './openCupCareer';

export function nextYear(state: GameState) {
  const choice = previewLeagueEntry(state, state.competitions!.world!.profile.startingDivisionId);
  if (!choice.ok) throw Error(choice.message);
  const result = acceptLeagueEntry(state, choice.preview);
  if (!result.ok) throw Error(result.message);
  return result.state;
}

export function repStart(renew = true) {
  setCareerNamespace(null);
  const bytes = readFileSync(new URL('../fixtures/saves/league-career/v32-au-next-season-choice.json', import.meta.url), 'utf8');
  const migrated = migrateState(JSON.parse(bytes));
  if (!migrated.ok) throw new Error(migrated.message);
  // Retain the starting squad through year two so the fit floor leaves room for call-ups.
  if (renew) for (const p of migrated.state.squad) {
    if (p.deal?.endSeason === 1 && !p.deal.renewal) p.deal.renewal = { salary: p.deal.salary, startSeason: 2, endSeason: 3 };
  }
  return nextYear(migrated.state);
}

export function repWeek(week = 9): GameState {
  loadState(openRepSeries(repStart()));
  fixtureHooks();
  advanceWeeks(week - 1);
  clearTickHooks();
  return getState();
}
