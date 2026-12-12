import type { GameState } from '../core/state';
import { POSITIONS, positionLabel } from '../data/player';
import { comparableWeek, weeklyCode } from '../data/weeklyChallenge';
import { OPENING_GAMES, openingRecord, openingRecordText } from './perfectStart';
import { allPlayers } from './rename';
import { ownLeague } from './sponsorFixture';

/** Only completed signings, through the fifth League fixture. Club spells
 * survive a release. Merely taking a card or upgrading a recruit adds none. */
export function weeklyComparison(state: GameState): string | undefined {
  const challenge = state.roguelite?.weeklyChallenge;
  if (!challenge || !comparableWeek(state)) return;
  const record = openingRecord(state);
  if (record?.played !== OPENING_GAMES) return;
  const last = ownLeague(state)?.fixtures.find(f => f.id === record.fixtureIds[OPENING_GAMES - 1])?.slot;
  if (!last) return;
  // Only whitelisted position labels and weeks appear, even if someone has
  // renamed the club, coach or players. No card lists, IDs or save metadata.
  const people = [...allPlayers(state), ...state.playerPopulation.retired];
  const signed = people.flatMap(player => (player.clubHistory?.spells ?? [])
    .filter(spell => spell.clubId === state.clubId && spell.start.season === 1 && spell.start.week <= last
      && (spell.arrival === 'signing' || spell.arrival === 'transfer') && POSITIONS.includes(player.position))
    .map(spell => ({ week: spell.start.week, position: player.position })))
    .sort((a, b) => a.week - b.week || POSITIONS.indexOf(a.position) - POSITIONS.indexOf(b.position))
    .map(s => `W${s.week} ${positionLabel(s.position)}`);
  return [`Weekly challenge · ${weeklyCode(challenge)}`, `First 5 League games · ${openingRecordText(record)}`,
    `Signings · ${signed.join(', ') || 'None'}`].join('\n');
}
