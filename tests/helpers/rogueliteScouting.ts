import { getState, loadState, type GameState, type OfferedCard } from '../../src/core/state';
import { advanceWeek, withFastForward } from '../../src/core/time';
import { cardWeekTick } from '../../src/systems/cardWeek';
import { registerFixturesSystem } from '../../src/systems/fixtures';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { registerPlayerMatchSystem } from '../../src/systems/matchday';

export const TRIAL_URL = '?labs=1&scoutTrial=1';

export async function league(startingClub: 'local' | 'academy' = 'local') {
  const base = await prepareLeagueCareer({ clubName: 'Scouts', seed: 574, roguelite: true, startingClub });
  base.roguelite!.opening = { ...base.roguelite!.opening, confirmed: true, remaining: [] };
  const quote = previewLeagueEntry(base, base.competitions!.world!.profile.startingDivisionId);
  if (!quote.ok) throw new Error(quote.message);
  const entered = acceptLeagueEntry(base, quote.preview);
  if (!entered.ok) throw new Error(entered.message);
  return entered.state;
}

export function weeks(s: GameState): number[] {
  return s.competitions!.instances.filter(i => i.definition.format.kind === 'league')
    .flatMap(i => i.fixtures.filter(f => (f.homeId === s.clubId || f.awayId === s.clubId) && f.slot !== null
      && i.definition.stages.some(stage => stage.id === f.stageId && stage.kind === 'league')).map(f => f.slot!))
    .sort((a, b) => a - b);
}

/** A fully played first round, with the ordinary card hook left to the caller
 * so different card streams can be tried on exactly the same result. */
export function firstRound(state: GameState): GameState {
  loadState(state);
  registerFixturesSystem();
  registerPlayerMatchSystem();
  const week = weeks(state)[0]!;
  withFastForward(() => {
    for (let i = 0; i < 20 && getState().week <= week; i++) advanceWeek();
  });
  if (getState().week !== week + 1) throw new Error('Did not settle the first match');
  return getState();
}

export function findMatchPick(state: GameState, wanted: (card: OfferedCard) => boolean = c => c.kind === 'player') {
  const week = weeks(state)[0]!;
  for (let stream = 1; stream <= 400; stream++) {
    const next = cardWeekTick({ ...state, week, cardWeek: { ...state.cardWeek!, rng: Math.imul(stream, 7919) } });
    const offer = next.cardWeek?.offers.slice(-1)[0];
    const index = offer?.cards.findIndex(wanted) ?? -1;
    if (offer && index !== -1) return { state: { ...next, week: state.week }, offer, index };
  }
  throw new Error('No matching recruit');
}
