// Mick's weekly line in a Management career (src/ui/coachTips.ts): what comes first,
// what takes turns, and that nothing is offered the club can't act on.
import { beforeEach, describe, expect, it } from 'vitest';
import { getState, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { setTactics } from '../../src/systems/lineup';
import { kickoffRoster } from '../../src/systems/rivalRound';
import { STAT_POINTS_SCREEN, weeklyCoachTip, type CoachTip } from '../../src/ui/coachTips';
import { leagueCareer } from '../helpers/clubLoopCareer';
import { installCupTestHooks } from '../helpers/openCupCareer';

installCupTestHooks();
let s: GameState;
beforeEach(async () => {
  setCareerNamespace(null);
  await leagueCareer(42);
  s = structuredClone(getState());
  s.money = 0;
  s.squad.forEach(p => { p.injuredWeeks = 0; p.suspendedWeeks = 0; p.unspentPoints = 0; });
});

/** Every line that takes a turn, over a run of weeks with the club left as it is. */
function turns(state: GameState, opts?: { pointsShown?: boolean }): Map<string, CoachTip> {
  const seen = new Map<string, CoachTip>();
  const calendar = state.competitions!.calendar!;
  for (let i = 0; i < 12; i++) {
    const tip = weeklyCoachTip({ ...state, competitions: { ...state.competitions!, calendar: { ...calendar, elapsedIntervals: i } } }, opts);
    if (tip) seen.set(tip.id, tip);
  }
  return seen;
}
const place = (state: GameState, defId: GameState['facilities'][number]['defId']): void => {
  state.facilities = [...state.facilities, { id: `tip-${defId}`, defId, level: 1, x: 0, y: 14 }];
};

describe('weeklyCoachTip', () => {
  it('names a starter who can’t play before anything that can wait', () => {
    s.money = 500_000;
    const starter = s.squad.find(p => p.id === s.lineup.starters[0])!;
    starter.injuredWeeks = 4;
    expect([...turns(s).keys()]).toEqual(['unfit']);
    expect(weeklyCoachTip(s)).toMatchObject({ screen: 'lineup', text: `${starter.name} can't play. Get someone else in the nine.` });
  });

  it('leaves a starter alone when he is due back by kick-off, as Lineup does', () => {
    const starter = s.squad.find(p => p.id === s.lineup.starters[0])!;
    starter.injuredWeeks = 1;
    expect(kickoffRoster(s).some(p => p.name === starter.name)).toBe(true);
    expect(turns(s).has('unfit')).toBe(false);
    // Nor is his position short, with nobody else in the squad who plays it.
    s.squad.forEach(p => { if (p !== starter && p.position === starter.position) p.position = 'prop'; });
    const short = turns(s).get('short');
    expect(short?.text ?? '').not.toContain(starter.position);
  });

  it('offers stat points on the stat points screen, but not twice on one payout', () => {
    const i = s.squad.findIndex(q => q.id === s.lineup.starters[0]);
    const was = s.squad[i]!;
    const p = s.squad[i] = { ...was, unspentPoints: 1,
      ceilings: Object.fromEntries(Object.entries(was.stats).map(([k, n]) => [k, n + 4])) as unknown as typeof was.ceilings };
    expect(turns(s).get('points')).toMatchObject({ screen: STAT_POINTS_SCREEN, text: `${p.name} has stat points going begging.` });
    expect(turns(s, { pointsShown: true }).has('points')).toBe(false);
  });

  it('offers a drill only once its building is up and the club can pay for it', () => {
    s.clubLoop.electrolytes = 50;
    expect(turns(s).has('drill')).toBe(false);
    place(s, 'trainingPaddock');
    expect(turns(s).get('drill')).toMatchObject({ screen: 'drills' });
    s.clubLoop.electrolytes = 0;
    expect(turns(s).has('drill')).toBe(false);
  });

  it('asks for a Sponsor Board while a sponsor waits on one, then for the sit-down', () => {
    s.money = 200_000;
    expect(turns(s).has('sponsor-board')).toBe(false);
    s.clubLoop.supporters = { ...s.clubLoop.supporters, reached: ['regulars'] };
    expect(turns(s).get('sponsor-board')!.text).toContain('The Wandering Dim Sim');
    place(s, 'sponsorBoard');
    s.clubLoop.snags = 0;
    expect(turns(s).has('sponsor')).toBe(false);
    s.clubLoop.snags = 500;
    expect(turns(s).get('sponsor')).toMatchObject({ screen: 'sponsors' });
    expect(turns(s).has('sponsor-board')).toBe(false);
  });

  it('offers a building only while it costs half the bank or less', () => {
    s.money = 1_000;
    expect(turns(s).has('build')).toBe(false);
    s.money = 200_000;
    expect(turns(s).get('build')!.text).toBe("Get a paddock down, coach. The boys can't train on a promise.");
  });

  it('points a full tin at the recruit list only with room under the cap', () => {
    s.money = 99_999;
    expect(turns(s).has('cash')).toBe(false);
    s.money = 250_000;
    const term = (salary: number) => ({ salary, startSeason: s.season, endSeason: s.season });
    s.squad.forEach(p => { p.deal = term(0); });
    expect(turns(s).get('cash')).toMatchObject({ screen: 'recruit' });
    s.squad.forEach(p => { p.deal = term(10_000_000); });
    expect(turns(s).has('cash')).toBe(false);
  });

  it('names the attacks that suit, and stops once one of them is picked', () => {
    // Which opponent is next depends on the draw, so walk the attacks until none is suggested.
    const plan = turns(s).get('plan');
    expect(plan).toMatchObject({ screen: 'plan' });
    const picked = (['grind', 'expansive', 'kick-chase', 'all-out'] as const)
      .filter(attack => !turns({ ...s, lineup: setTactics(s.lineup, { attack }) }).has('plan'));
    expect(picked.length).toBeGreaterThan(0);
    expect(picked.length).toBeLessThan(4);
  });

  it('takes turns by the week, has nothing to add once sacked, and changes no state', () => {
    s.money = 250_000;
    s.clubLoop.electrolytes = 50;
    place(s, 'trainingPaddock');
    expect(turns(s).size).toBeGreaterThan(2);
    const before = JSON.stringify(s);
    expect(weeklyCoachTip(s)).toEqual(weeklyCoachTip(structuredClone(s)));
    expect(JSON.stringify(s)).toBe(before);
    expect(weeklyCoachTip({ ...s, sacked: { reason: 'board' } } as unknown as GameState)).toBeNull();
  });
});
