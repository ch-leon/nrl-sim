// Keep a single source of history. Even the coach's memory can be rebuilt
// from settled receipts, up to the season whose engraving is open.
import type { GameState } from '../core/state';
import { REP_COACHES, REP_RULES, type RepReceipt, type RepSeries, type RepSide } from '../data/repFooty';
import { leagueClubResults, leagueFixtureView } from './leagueSeasonView';
import { ownLeague, playedResult } from './sponsorFixture';
import { repSide } from './repFooty';
import { repTally } from './repHonours';

interface PlayerRecord {
  id: string;
  name: string;
  side: RepSide;
  games: number;
  tries: number;
}

function leaders(players: PlayerRecord[], field: 'games' | 'tries') {
  const value = players.reduce((best, p) => Math.max(best, p[field]), 0);
  if (!value) return;
  const joint = players.filter(p => p[field] === value).sort((a, b) =>
    a.name.localeCompare(b.name, 'en') || (a.id < b.id ? -1 : 1));
  return { value, joint };
}

/** A cap belongs to the player ID. Display his name at his last appearance.
 * The same cap counts towards the overall list and his side's own bests. */
export function repRecords(state: GameState, through = state.season) {
  const players = new Map<string, PlayerRecord>();
  for (const series of state.competitions?.repFooty ?? []) {
    if (series.season > through) continue;
    for (const game of series.games) {
      if (game.status !== 'played') continue;
      for (const line of game.players) {
        if (!line.played) continue;
        const previous = players.get(line.playerId);
        players.set(line.playerId, { id: line.playerId, name: line.name, side: line.side,
          games: (previous?.games ?? 0) + 1, tries: (previous?.tries ?? 0) + line.tries });
      }
    }
  }
  const all = [...players.values()];
  function bests(group: PlayerRecord[]) {
    return { games: leaders(group, 'games'), tries: leaders(group, 'tries') };
  }
  return { all: bests(all), bush: bests(all.filter(p => p.side === 'bush')), beach: bests(all.filter(p => p.side === 'beach')) };
}

/** A reserve who never got on was still missing from the club. Read the
 * actual League book for this series only. Old fixture books can be pruned. */
export function clubWithoutReps(state: GameState, series: RepSeries) {
  const dates = new Set(series.games.filter(g => g.status === 'played'
    && g.players.some(p => p.clubId === state.clubId)).map(g => g.week));
  if (!dates.size) return [];
  const past = state.history.find(h => h.season === series.season)?.league?.instanceId;
  const league = state.season === series.season ? ownLeague(state)
    : state.competitions?.instances.find(i => i.id === past && i.season === series.season);
  if (!league) return [];
  const fixtures = league.fixtures.filter(f => f.status === 'completed' && f.result && playedResult(f.result)
    && (f.homeId === state.clubId || f.awayId === state.clubId))
    .map(f => leagueFixtureView(league, f))
    .filter(f => f.stageKind === 'league' && f.slot !== null && dates.has(f.slot));
  return leagueClubResults({ fixtures }, state.clubId);
}

interface Meeting { season: number; game: RepReceipt; margin: number; coached: boolean }

/** Count only games where the player held the job as head-to-head meetings.
 * A supporter still hears from the rival about his side's last result. */
export function repRival(state: GameState, series: RepSeries, support = series.support) {
  if (!support) return;
  const side: RepSide = support === 'bush' ? 'beach' : 'bush';
  const coach = REP_COACHES[side];
  const record = { wins: 0, draws: 0, losses: 0 };
  let last: Meeting | undefined, duel: Meeting | undefined;
  for (const season of state.competitions?.repFooty ?? []) {
    if (season.season > series.season || (season.support && season.support !== support)) continue;
    for (const game of season.games) {
      if (game.status !== 'played') continue;
      const margin = game[side] - game[support];
      last = { season: season.season, game, margin, coached: !!season.job };
      if (!season.job) continue;
      duel = last;
      if (margin > 0) record.losses++;
      else if (margin < 0) record.wins++;
      else record.draws++;
    }
  }
  const returning = series.job && duel && duel.season < series.season;
  const washedOut = series.games.length === REP_RULES.weeks.length && series.games.every(g => g.status === 'cancelled');
  const memory = returning ? duel : last;
  const quote = washedOut ? 'Three games called off. At least the tongs got a run.'
    : returning ? series.job === 'retained'
    ? 'I’ve had all summer to look at your name on our plate. My turn this year.'
    : 'Back in the big chair, eh? I kept your spot on the sideline.'
    : !last ? coach.welcome : reaction(series, side, support, last);
  return { side, name: coach.name, record, memory, quote };
}

function reaction(series: RepSeries, side: RepSide, support: RepSide, last: Meeting): string {
  const { game, season, margin } = last;
  if (season === series.season) {
    const tally = repTally(series);
    const settled = series.games.filter(g => g.status === 'played' || g.status === 'cancelled').length;
    if (settled === REP_RULES.weeks.length) {
      if (tally[side] === tally[support]) return 'All square. Tell the engraver to knock off early.';
      return tally[side] > tally[support] ? 'Pass us the tongs. We’ve got a name to scratch in.'
        : 'Fair play. Leave a bit of room for us next year.';
    }
    if (settled === 2 && tally[side] === 1 && tally[support] === 1) return 'One each. Whoever wins the next one gets the crispy bits.';
    if (tally[side] === 2) return 'Got the plate. Now let’s see if we can get the set.';
    if (tally[support] === 2) return 'You’ve got the plate. We’re still after that last snag.';
    const scorer = game.players.find(p => p.side === support && p.played && p.tries >= 2);
    if (scorer) return `I’ve written ${scorer.name} on the whiteboard ${scorer.tries === 2 ? 'twice' : scorer.tries + ' times'}. Once for each try.`;
    if (game.refusal && margin > 0 && repSide(game.refusal.playerId) === support) return `You kept ${game.refusal.name} home. Reckon we owe him a sausage.`;
  }
  if (!margin) return 'Still can’t split us. We’ll need a longer tape measure.';
  if (Math.abs(margin) === 1) return margin > 0 ? 'One point’s plenty. I checked.' : 'One lousy point. Been practising field goals ever since.';
  return margin > 0 ? 'I kept the scoresheet. Happy to lend it to you.' : 'I remember the score. The boys have heard it all week.';
}
