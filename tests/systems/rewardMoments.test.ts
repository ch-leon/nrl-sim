// What a win paid and what a loss cost, read from a played League career
// (docs/specs/reward-moments.md).
import { beforeEach, describe, expect, it } from 'vitest';
import { bus, type Events } from '../../src/core/events';
import { getState, setState, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { advanceWeek } from '../../src/core/time';
import { MISSIONS } from '../../src/data/missions';
import { gearDef } from '../../src/data/gear';
import { firstGradeIds } from '../../src/systems/missions';
import { leagueSeasonView } from '../../src/systems/leagueSeasonView';
import { cupMoment, cupRoundName, cupStakes, missedTitlePrizes, settledMoments } from '../../src/systems/rewardMoments';
import { playWeekSub } from '../../src/ui/hud';
import { enterOpenCup, leagueCareer, playSlot } from '../helpers/clubLoopCareer';
import { missionNow } from '../helpers/missionSend';
import { cup, installCupTestHooks } from '../helpers/openCupCareer';

installCupTestHooks();
beforeEach(() => setCareerNamespace(null));

/** A career whose club drew a first-round tie, stopped on the week it is played. */
async function cupWeek(): Promise<void> {
  await leagueCareer(7);
  enterOpenCup();
  while (!tie() || leagueSeasonView(getState())!.next!.bridge.id !== tie()!.id) playSlot();
}
const tie = (s: GameState = getState()) => cup(s)?.fixtures.find(f => [f.homeId, f.awayId].includes(s.clubId));

function play(won: boolean): void {
  let match: Events['match:started'] | undefined;
  const off = bus.on('match:started', m => { match = m; });
  advanceWeek();
  off();
  const home = (match!.fixture.homeId === getState().clubId) === won;
  bus.emit('match:finished', { fixture: match!.fixture, result: {
    homeScore: home ? 22 : 12, awayScore: home ? 12 : 22, events: [], injuries: [], weather: 'clear', momentumTimeline: [],
    stats: { possession: [50, 50], tackles: [0, 0], errors: [0, 0], tries: [0, 0] } } });
}
const moment = () => cupMoment(getState(), cup().id, tie()!.id);

describe('Open Cup ties', () => {
  it('names the rounds from the final back', () => {
    expect([1, 2, 3, 4, 5].map(r => cupRoundName(r, 5))).toEqual(['Round 1', 'Round 2', 'Quarter-final', 'Semi-final', 'Final']);
  });

  it('says it is a knockout and what it is worth before kick-off, then pays exactly that', async () => {
    await cupWeek();
    const stakes = cupStakes(getState(), leagueSeasonView(getState())!.next!.bridge)!;
    expect(stakes.cash).toBeGreaterThan(0);
    expect(stakes.line).toMatch(/^Win for \$[\d,]+\. Lose and you’re out\.$/);
    expect(playWeekSub(getState())).toMatch(/^Cup knockout · (home|away|neutral)$/);
    expect(playWeekSub({ ...getState(), week: getState().week - 1 })).toMatch(/^Wk 7: v .+ · Cup knockout · (home|away|neutral)$/);
    expect(moment()).toBeUndefined();
    play(true);
    const won = moment()!;
    expect(won).toMatchObject({ outcome: 'won', kicker: 'Open Cup · Round 1', title: 'Through to Round 2', why: expect.stringMatching(/^You beat .+ by 10\.$/) });
    expect(won.prizes.map(p => p.label)).toEqual(['cup prize', 'supporters', 'in the kit bag']);
    expect(stakes.line).toContain(won.prizes[0]!.value);
    expect(won.next).toBe('Next tie in Week 10. Still a knockout: lose once and you’re out.');
  });

  it('tells a beaten club it is out, why, and what it missed', async () => {
    await cupWeek();
    const stakes = cupStakes(getState(), leagueSeasonView(getState())!.next!.bridge)!;
    play(false);
    const lost = moment()!;
    expect(lost).toMatchObject({ outcome: 'missed', title: 'Out of the Open Cup', next: 'Another crack next season.' });
    expect(lost.why).toMatch(/^You lost to .+ by 10\. It’s a knockout: lose once and you’re out\.$/);
    expect(lost.prizes.map(p => p.label)).toEqual(['cup prize', 'supporters', 'trophy']);
    expect(stakes.line).toContain(lost.prizes[0]!.value);
  });

  it('leaves league matches alone', async () => {
    await leagueCareer(7);
    while (!leagueSeasonView(getState())?.next) playSlot();
    const next = leagueSeasonView(getState())!.next!;
    expect(cupStakes(getState(), next.bridge)).toBeUndefined();
    playSlot();
    expect(cupMoment(getState(), next.bridge.competitionId, next.bridge.id)).toBeUndefined();
  });
});

describe('the finals', () => {
  it('names the title and the cash a knocked-out club missed', async () => {
    await leagueCareer(7);
    const league = getState().competitions!.world!.divisions.find(d => d.instanceId === leagueSeasonView(getState())!.instance.id)!;
    const missed = missedTitlePrizes(getState(), league.instanceId);
    expect(missed.map(p => p.label)).toEqual(['title prize', 'title']);
    expect(missed[1]!.value).toBe(league.name);
    expect(missedTitlePrizes(getState(), 'nowhere')).toEqual([]);
  });
});

describe('settled away from a match', () => {
  async function away(): Promise<GameState> {
    await leagueCareer(7);
    while (getState().week < 5) playSlot();
    const s = getState(), now = s.competitions!.calendar!.elapsedIntervals, m = s.clubLoop.missions;
    setState({ clubLoop: { ...s.clubLoop, missions: { ...m, offers: [{ missionId: 'roundabout', offeredAt: now, lapsesAfter: now + 2, why: 'random' }],
      lastOffered: { ...m.lastOffered, roundabout: { season: s.season, elapsedIntervals: now } } } } });
    expect(missionNow.send('roundabout', s.squad.find(p => firstGradeIds(s.squad).has(p.id))!.id).ok).toBe(true);
    return getState();
  }

  it('shows a returned mission once, with its prize', async () => {
    const before = await away();
    playSlot();
    const after = getState();
    expect(settledMoments(before, after)).toEqual([expect.objectContaining({ outcome: 'won', title: 'Mission complete!',
      kicker: `Mission · ${MISSIONS.roundabout.name}`, prizes: [{ art: { kind: 'cash' }, value: '$3,000', label: 'cash' }] })]);
    playSlot();
    expect(settledMoments(after, getState())).toEqual([]);
  });

  it('says nothing for a player called home', async () => {
    const before = await away();
    playSlot();
    const s = getState(), m = s.clubLoop.missions;
    const home = { ...s, clubLoop: { ...s.clubLoop, missions: { ...m, log: m.log.map(r => ({ ...r, calledHome: true, reward: null })) } } } as GameState;
    expect(settledMoments(before, home)).toEqual([]);
  });

  it('leaves a played tie to the full-time card', async () => {
    await cupWeek();
    const before = getState();
    play(false);
    expect(settledMoments(before, getState())).toEqual([]);
  });

  it('reports a forfeited tie, which has no full-time card', async () => {
    await cupWeek();
    const before = getState();
    play(false);
    const s = getState();
    const forfeited = { ...s, competitions: { ...s.competitions!, instances: s.competitions!.instances.map(i => i.id !== cup().id ? i
      : { ...i, fixtures: i.fixtures.map(f => f.id === tie()!.id ? { ...f, result: { ...f.result!, decider: 'forfeit' as const } } : f) }) } };
    expect(settledMoments(before, forfeited)).toEqual([expect.objectContaining({ outcome: 'missed', title: 'Out of the Open Cup',
      why: 'The tie went down as a forfeit. It’s a knockout, so that’s your cup run done.' })]);
  });

  it('shows a milestone with its Snags, and gear with why it came', async () => {
    await leagueCareer(7);
    const s = getState(), loop = s.clubLoop;
    const owned = [...loop.gear.owned, { gearId: 'moonBoot' as const, season: 1, elapsedIntervals: 0, source: 'longInjury' as const }];
    const after = { ...s, clubLoop: { ...loop, supporters: { ...loop.supporters, reached: ['regulars' as const] }, gear: { ...loop.gear, owned } } };
    expect(settledMoments(s, after)).toEqual([
      expect.objectContaining({ outcome: 'won', title: 'New gear!', why: expect.stringContaining('out for three weeks'), prizes: [expect.objectContaining({ value: gearDef('moonBoot').name })] }),
      expect.objectContaining({ outcome: 'won', title: 'The Hill Has Regulars', prizes: [{ art: { kind: 'currency', currency: 'snags' }, value: '+20', label: 'Snags' }] }),
    ]);
    const laces = [...loop.gear.owned, { gearId: 'goldLaces' as const, season: 1, elapsedIntervals: 0, source: 'minorPremiership' as const }];
    expect(settledMoments(s, { ...s, clubLoop: { ...loop, gear: { ...loop.gear, owned: laces } } })).toEqual([]);
  });
});
