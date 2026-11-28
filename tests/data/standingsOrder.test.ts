import { describe, expect, it } from 'vitest';
import { standingsOrder, type CompetitionFixture, type CompetitionStandingsPolicy } from '../../src/data/competition';

function fixture(homeId: string, awayId: string, homeScore: number, awayScore: number): CompetitionFixture {
  return { id: homeId + awayId, competitionId: 'league', stageId: 'regular', round: 1,
    homeId, awayId, status: 'completed', neutral: false,
    result: homeScore === awayScore ? { homeScore, awayScore, decider: 'draw' }
    : { homeScore, awayScore, decider: 'score', winnerId: homeScore > awayScore ? homeId : awayId } };
}

const policy: CompetitionStandingsPolicy = { win: 3, draw: 1, loss: 0, tieBreakers: ['head-to-head-points', 'frozen-order'] };

describe('standings tied cohorts', () => {
  it('compares only the ties inside each cohort and leaves already separated clubs ordered', () => {
    const clubs = ['A', 'B', 'C', 'D', 'E'];
    const games = [fixture('A', 'B', 12, 6), fixture('C', 'A', 30, 6), fixture('B', 'C', 8, 6),
      fixture('D', 'A', 6, 6), fixture('B', 'E', 6, 6)];
    // A, B: 4 points each; C: 3; D, E: 1 each. A wins head to head, whereas D/E fall back to frozen order.
    expect(standingsOrder(clubs, games, policy, ['E', 'D', 'C', 'B', 'A'])).toEqual(['A', 'B', 'C', 'E', 'D']);
  });
});
