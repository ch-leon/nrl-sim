import { describe, expect, it } from 'vitest';
import { getState } from '../../src/core/state';
import { REP_RULES, type RepBooking, type RepCall } from '../../src/data/repFooty';
import { answerSelectors, policies, type RepObservation, type RepPolicy } from '../../src/qa/personas/repFooty';
import { compareClubPayments, compareRivalSettings, repReport, type RepRun } from '../../src/qa/personas/repFootyReport';
import { currentRepGame } from '../../src/systems/repDuty';
import { installCupTestHooks } from '../helpers/openCupCareer';
import { repWeek } from '../helpers/repCareer';

installCupTestHooks();

function sample(policy: RepPolicy, seed = 43101): RepRun {
  const rules = { ...REP_RULES, payRivals: false, maxAway: 4, refusalCosts: [10, 20, 30], matchBaseShare: 0.25 };
  const playing = policy !== 'off';
  const seasons = [2, 3, 4].map(season => ({
    season, league: 'au-local', title: playing && season === 2, top: false,
    status: 'complete', cash: 10000, payroll: 10000, strength: 50, injuries: 0, injuryWeeks: 0, wins: 5,
    repWins: 0, otherWins: 5, repGames: 3, otherGames: 11, forfeits: 0,
  }));
  const weeks = seasons.flatMap(({ season }) => REP_RULES.weeks.map((week, i): RepObservation => {
    const refused = policy === 'keep' ? rules.refusalCosts[i]! : 0;
    return {
      season, week, status: playing ? 'played' : 'off',
      clubs: [18, 17, 16, 13, 18, 18, 16, 16].map((fit, j) => {
        const named = playing ? Math.min(4, fit - 13) : 0;
        return { rank: j + 1, fit, strength: 50, own: j === 0, demand: [5, 5, 4, 2, 4, 4, 1, 1][j]!,
          named, away: named - Number(!!refused && !j), won: false, walkover: false, opposite: 0 };
      }),
      bush: playing ? 4 : 0, beach: 0, bushPlayers: playing ? 13 : 0, beachPlayers: playing ? 12 - Number(!!refused) : 0,
      payment: playing ? (4 - Number(!!refused)) * 2000 : 0, refused, ...(refused ? { before: 40, after: 40 - refused } : {}),
      injuries: 0, ownInjuries: 0, bushRating: 0, beachRating: 0, injuryWeeks: 0, xp: 0, unused: 0,
    };
  }));
  return { policy, seed, persona: 'casual-weekly', liveRivals: false, division: 0, fingerprint: seed,
    rules, seasons, weeks, leagueFixtures: 168, leagueForfeits: 0, saves: 9 };
}

describe('paired Hotplate careers', () => {
  it.each(['release', 'keep'] as const)('answers the saved call once with the %s policy', policy => {
    const state = repWeek();
    const picks = (currentRepGame(state) as RepCall).named.filter(p => p.clubId === state.clubId);
    expect(picks.length).toBeGreaterThan(0);
    answerSelectors(state, policy);
    const game = currentRepGame(getState()) as RepBooking;
    expect(game.status).toBe('confirmed');
    if (policy === 'keep') {
      expect(picks.find(p => p.playerId === game.keep)?.rating).toBe(Math.max(...picks.map(p => p.rating)));
    } else expect(game.keep).toBeUndefined();
    answerSelectors(getState(), 'keep');
    expect(currentRepGame(getState())).toBe(game);
  }, 20000);

  it('pairs on the seed and splits joint limits from a coincidental four', () => {
    const runs = [43101, 43102].flatMap(seed => policies.map(p => sample(p, seed)));
    runs[1]!.seasons[0]!.title = false;
    const alternate = runs.filter(r => r.policy === 'keep').map(r => {
      const costs = [10, 15, 20];
      const weeks = r.weeks.map((w, i) => ({ ...w, refused: costs[i % 3]!, after: 40 - costs[i % 3]! }));
      return { ...r, rules: { ...r.rules, refusalCosts: costs }, weeks };
    });
    const more = runs.filter(r => r.policy === 'release').map(r => ({ ...r, rules: { ...r.rules, maxAway: 5 } }));
    const half = runs.filter(r => r.policy === 'release').map(r => ({ ...r, rules: { ...r.rules, matchBaseShare: 0.125 },
      weeks: r.weeks.map(w => ({ ...w, payment: w.payment / 2 })) }));
    const report = repReport(runs.reverse(), { costs: alternate, cap: more, payment: half });
    expect(report.payment?.payment).toBe(report.release.payment / 2);
    expect(report.cap?.byRank[0]).toMatchObject({ four: 36, capOnly: 0, both: 0, floorOnly: 18 });
    expect(report.seeds).toEqual([43101, 43102]);
    expect(report.release).toMatchObject({ careers: 2, played: 18, short: 18, bush: 18, beach: 0 });
    expect(report.release.capacity).toEqual([
      { maxAway: 4, short: 18, unfilled: 18, cancelled: 0 },
      { maxAway: 5, short: 0, unfilled: 0, cancelled: 0 },
      { maxAway: 6, short: 0, unfilled: 0, cancelled: 0 },
    ]);
    expect(report.release.byRank[0]).toMatchObject({ four: 36, capOnly: 18, both: 18, floorOnly: 0 });
    expect(report.release.deepByRank.map(g => g.n)).toEqual([18, 36, 0]);
    expect(report.release.deepByRank[0]).toMatchObject({ meanAway: 4, capOnly: 18 });
    expect(report.release.byRank[1]).toMatchObject({ capOnly: 0, floorOnly: 36 });
    expect(report.releaseVsOff.topTwo).toMatchObject({ n: 18, firstAway: 0, secondAway: 72 });
    expect(report.keepVsRelease.deep).toMatchObject({ n: 18, firstAway: 72, secondAway: 54 });
    expect(report.releaseVsOff.titles.change).toBeCloseTo(1 / 6);
    expect(report.releaseVsOff.titles.se).toBeCloseTo(1 / 6);
    expect(report.alternative?.refusals[2]).toMatchObject({ n: 6, low: 0, after: 20 });
  });

  it('retains a sacking and shows the shared years outside full-length effects', () => {
    const runs = [1, 2].flatMap(seed => policies.map(p => sample(p, seed)));
    const cap = runs.filter(r => r.policy === 'release').map(r => ({ ...structuredClone(r), rules: { ...r.rules, maxAway: 5 } }));
    const early = cap[1]!;
    early.seasons.pop();
    early.weeks.splice(6);
    early.leagueFixtures = 112;
    expect(() => repReport(runs, { cap })).toThrow('Incomplete');
    early.seasons[1]!.status = 'sacked';
    early.seasons[1]!.cash = 99;
    early.seasons[1]!.title = true;
    const result = repReport(runs, { cap });
    expect(result.cap).toMatchObject({ careers: 2, complete: 1, seasons: 5, sacked: 1, titles: 3,
      played: 15, finalCash: 10000, early: [{ seed: 2, seasons: 2 }] });
    expect(result.capVsRelease).toMatchObject({ n: 1, titles: { change: 0, se: null },
      early: [{ seed: 2, years: 2, reference: { titles: 1, short: 6 }, variant: { titles: 2, short: 6 } }] });
    expect(result.releaseVsOff.n).toBe(2);
    expect(() => repReport(runs.filter(r => r.seed === 2), { cap: [early] })).toThrow('complete pair');
    early.weeks.reverse();
    expect(() => repReport(runs, { cap })).toThrow('Unmatched League season');
  });

  it('matches rival settings only when setup differs by the switch alone', () => {
    const live = [1, 2].flatMap(seed => policies.map(p => ({ ...sample(p, seed), liveRivals: true })));
    const quick = live.map(r => ({ ...sample(r.policy, r.seed), fingerprint: r.seed + 10, asLive: r.seed }));
    live[1]!.seasons[0]!.title = false;
    const report = compareRivalSettings(live, quick.reverse());
    expect(report.playedOutMinusQuick.release.titles.change).toBeCloseTo(-1 / 6);
    expect(report.playedOutMinusQuick.release.titles.se).toBeCloseTo(1 / 6);
    expect(report.playedOutMinusQuick.keep.other.change).toEqual(0);
    const unfinished = quick.find(r => r.seed === 2 && r.policy === 'release')!;
    unfinished.seasons.splice(2);
    unfinished.seasons[1]!.status = 'sacked';
    unfinished.weeks.splice(6);
    unfinished.leagueFixtures = 112;
    const fewer = compareRivalSettings(live, quick).playedOutMinusQuick;
    expect(fewer.release).toMatchObject({ n: 1, early: [2], titles: { se: null } });
    expect(fewer.keep.n).toBe(2);
    expect(() => compareRivalSettings(live, live)).toThrow('Unmatched settings');
    quick[1]!.asLive++;
    expect(() => compareRivalSettings(live, quick)).toThrow('Unmatched settings');
  });

  it('isolates rival payments and guards the untouched series-off control', () => {
    const managed = policies.map(p => sample(p));
    const all = managed.map(r => ({ ...structuredClone(r), rules: { ...r.rules, payRivals: true } }));
    expect(repReport(all).release.rivalFees).toBe(21 * 2000 * 9);
    expect(compareClubPayments(managed, all).release).toMatchObject({ identical: 1, n: 1 });
    expect(() => compareClubPayments(all, all)).toThrow('Only rival payments');
    all.forEach(r => r.fingerprint++);
    expect(() => compareClubPayments(managed, all)).toThrow('Unmatched payment trial');
    all.forEach(r => r.fingerprint--);
    all.find(r => r.policy === 'off')!.seasons[1]!.cash++;
    expect(() => compareClubPayments(managed, all)).toThrow('Series-off control');
  });

  it('keeps natural first years separate and freezes the rank earned in Local', () => {
    const ordinary = policies.map(p => ({ ...sample(p), opener: 'neither' as const }));
    expect(repReport(ordinary).release.opener?.neither).toMatchObject({ careers: 1, seasons: 3 });
    expect(() => repReport([...ordinary, ...policies.map(p => sample(p, 43102))])).toThrow('Unmatched trial');
    expect(() => repReport(ordinary.map(r => ({ ...r, opener: 'title' })))).toThrow('Incomplete');
    expect(() => repReport(ordinary.map(r => r.policy === 'keep' ? { ...r, opener: 'ladder' } : r))).toThrow('Unmatched');
  });

  it('rejects unmatched setups, partial seasons, mixed settings and missing arms', () => {
    const [off, release, keep] = policies.map(p => sample(p));
    expect(() => repReport([off, release])).toThrow('Missing');
    expect(() => repReport([off, release, keep], { costs: [{ ...keep, fingerprint: 1 }] })).toThrow('Unmatched');
    expect(() => repReport([off, release, { ...keep, liveRivals: true }])).toThrow('Unmatched');
    expect(() => repReport([off, release, { ...keep, seasons: keep.seasons.slice(1) }])).toThrow('Incomplete');
    expect(() => repReport([off, release, keep], { cap: [keep] })).toThrow('Missing');
    expect(() => repReport([off, release, keep], { cap: [{ ...release, rules: { ...release.rules, maxAway: 7 } }] }))
      .toThrow('Invalid cap');
    expect(() => repReport([off, release, keep], { payment: [release] })).toThrow('Unmatched');
    release.weeks[0]!.payment++;
    expect(() => repReport([off, release, keep])).toThrow('Inconsistent');
    release.weeks[0]!.payment--;
    keep.weeks[0]!.clubs[3]!.named = 1;
    expect(() => repReport([off, release, keep])).toThrow('Inconsistent');
  });
});
