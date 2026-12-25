import { bus } from '../core/events';
import type { Fixture, GameState, SeasonRecord } from '../core/state';
import { stateInstallation } from '../core/state';

export type CallerTitle = 'redemption' | 'repeat';

/** A previous title squad or ladder finish alone cannot establish a played final. */
function outcome(row: SeasonRecord, club: string): 'won' | 'lost' | undefined {
  const final = row.league?.final;
  if (!final || final.homeId === final.awayId || (final.homeId !== club && final.awayId !== club)) return;
  const { winnerId, decider, homeScore, awayScore } = final.result;
  if (!winnerId || (winnerId !== final.homeId && winnerId !== final.awayId)
    || row.league?.championId !== winnerId || row.premiership !== (winnerId === club)) return;
  if (homeScore === awayScore) {
    if (decider !== 'higher-seed' && decider !== 'seeded-draw') return;
  } else if (decider !== 'score' || (homeScore > awayScore ? final.homeId : final.awayId) !== winnerId) return;
  return winnerId === club ? 'won' : 'lost';
}

export function titleCall(previous: SeasonRecord | undefined, current: SeasonRecord | undefined, fixture: Fixture, club: string): CallerTitle | undefined {
  const league = current?.league, final = league?.final;
  if (!previous || !current || previous.season + 1 !== current.season || !league || !final
    || previous.league?.leagueId !== league.leagueId || league.instanceId !== fixture.competitionId
    || final.fixtureId !== fixture.id || final.homeId !== fixture.homeId || final.awayId !== fixture.awayId
    || outcome(current, club) !== 'won') return;
  const prior = outcome(previous, club);
  return prior === 'won' ? 'repeat' : prior === 'lost' ? 'redemption' : undefined;
}

/** A final can settle inside the finish handler or after the rival worker.
 * Require both signals from this installation while the result is still visible. */
export function watchTitle(fixture: Fixture, { season, clubId, week }: GameState, state: () => GameState, say: (key: CallerTitle) => void) {
  const installation = stateInstallation();
  let watched = false, settled = false, retired = false;
  function check() {
    if (retired || !watched || !settled || stateInstallation() !== installation) return;
    close();
    const current = state();
    if (current.clubId !== clubId || current.season !== season) return;
    const call = titleCall(current.history.find(h => h.season === season - 1),
      current.history.find(h => h.season === season), fixture, clubId);
    if (call) say(call);
  }
  const offFinish = bus.on('match:finished', event => {
    if (event.fixture !== fixture) return;
    if (event.skipped) return close();
    watched = true;
    check();
  });
  const offSettled = bus.on('league:fixtures-settled', ({ before }) => {
    if (before.clubId !== clubId || before.season !== season || before.week !== week) return;
    settled = true;
    check();
  });
  function close() {
    retired = true;
    offFinish();
    offSettled();
  }
  return close;
}
