// Trial eligibility belongs to a real, regular-season League grant. A grant
// without evidence stays ineligible even if the trial opens on a later visit.
import type { GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import { deckVersion } from '../data/rogueliteDeck';
import { releaseBuild } from '../labs/flags';

export const SCOUT_TRIAL_MATCHES = 5;
export const SCOUT_HISTORY_ID = 'scout-redraw';

export function scoutTrialOn(state: GameState): boolean {
  if (!deckVersion(state) || !state.roguelite?.opening.confirmed || state.roguelite.scoutUsed
    || state.season !== 1 || !state.cardWeek || !state.competitions?.leagueCareer
    || state.competitions.world?.profile.pack !== 'au' || careerNamespace() !== null
    || releaseBuild() || typeof location === 'undefined') return false;
  const query = new URLSearchParams(location.search);
  return query.get('labs') === '1' && query.get('scoutTrial') === '1';
}

/** Count fixtures, including forfeits, but never offer a redraw for a forfeit. */
export function scoutFixture(state: GameState, week: number): string | undefined {
  if (state.season !== 1 || week > state.week) return;
  const games = state.competitions?.instances.flatMap(instance => {
    if (instance.season !== 1 || instance.definition.format.kind !== 'league') return [];
    return instance.fixtures.filter(f => typeof f.slot === 'number' && f.slot <= week && f.status === 'completed' && f.result
      && (f.homeId === state.clubId || f.awayId === state.clubId)
      && instance.definition.stages.some(stage => stage.id === f.stageId && stage.kind === 'league'));
  }) ?? [];
  if (games.length > SCOUT_TRIAL_MATCHES) return;
  return games.find(f => f.slot === week && f.result!.decider !== 'forfeit')?.id;
}

/** Saved trial evidence must be valid even when resumed without the URL opt-in.
 * A queued pick can survive rollover. Old fixtures need not be in the new calendar. */
export function validScoutRecords(state: GameState): boolean {
  const cards = state.cardWeek;
  const used = state.roguelite?.scoutUsed;
  if (used !== undefined && (used !== true || !deckVersion(state) || !state.roguelite?.opening.confirmed)) return false;
  if (!cards) return !used;
  const uses = cards.history?.filter(h => h.cardId === SCOUT_HISTORY_ID) ?? [];
  if (uses.length !== Number(!!used) || uses.some(h => h.action !== 'reroll' || h.season !== 1)) return false;
  const grants = new Set<string>();
  for (const offer of cards.offers ?? []) {
    const fixture = offer.scoutFixtureId;
    if (fixture === undefined) continue;
    if (!deckVersion(state) || !state.roguelite?.opening.confirmed || grants.has(fixture)
      || (state.season === 1 && scoutFixture(state, offer.week) !== fixture)) return false;
    grants.add(fixture);
  }
  return true;
}
