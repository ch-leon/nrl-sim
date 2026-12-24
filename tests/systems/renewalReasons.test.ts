import { beforeEach, describe, expect, it } from 'vitest';
import { createNewGame, getState, loadState, type Player } from '../../src/core/state';
import { bus } from '../../src/core/events';
import { importSave } from '../../src/core/save';
import { overallRating } from '../../src/data/player';
import { renewalQuote } from '../../src/systems/contracts';
import { attitudeOf, feeReasons, feeSwing } from '../../src/systems/renewalReasons';
import { noteSelection } from '../../src/systems/stats';

const tally = { tries: 0, tackles: 0, lineBreaks: 0 };
/** Ids with each attitude, found once: it is fixed by the id. */
const idFor = (want: ReturnType<typeof attitudeOf>): string => {
  for (let i = 0; ; i++) if (attitudeOf({ id: `p${i}` }) === want) return `p${i}`;
};
let base: Player;
function reasons(patch: Partial<Player>, squadPatch: Player[] = []) {
  const p = { ...base, ...patch };
  const s = { ...getState(), squad: [p, ...squadPatch] };
  return feeReasons(s, p).map(r => [r.text, Math.round(r.pct * 100)]);
}
beforeEach(() => {
  bus.clear(); createNewGame('Reasons', 3);
  const s = getState();
  base = { ...s.squad[0]!, id: idFor(null), morale: 50, joinedSeason: 1 };
  delete base.seasonStats;
});

describe('what moves a signing-on fee', () => {
  it('wants the usual fee with nothing to bring up', () => { expect(reasons({})).toEqual([]); });

  it('follows morale up to 15% either way', () => {
    expect(reasons({ morale: 60 })).toEqual([['Happy here', -5]]);
    expect(reasons({ morale: 53 })).toEqual([]); // too little to mention
    expect(reasons({ morale: 100 })).toEqual([['Happy here', -15]]);
    expect(reasons({ morale: 1 })).toEqual([['Unhappy here', 15]]);
  });

  it('remembers how often he was picked when fit, once there are five games to judge', () => {
    const season = getState().season;
    expect(reasons({ seasonStats: { ...tally, games: 19, benched: 1, leftOut: 1, season } })).toEqual([['Started 19 of 21 games', -10]]);
    expect(reasons({ seasonStats: { ...tally, games: 2, benched: 2, leftOut: 17, season } })).toEqual([['Picked in only 4 of 21 games', 15]]);
    expect(reasons({ seasonStats: { ...tally, games: 0, leftOut: 18, season } })).toEqual([['Not picked in 18 games', 15]]);
    expect(reasons({ seasonStats: { ...tally, games: 0, benched: 20, season } })).toEqual([]);
    expect(reasons({ seasonStats: { ...tally, games: 0, leftOut: 4, season } })).toEqual([]);
    expect(reasons({ seasonStats: { ...tally, games: 0, leftOut: 21, season: season + 1 } })).toEqual([]);
  });

  it('only a first-choice player minds being left out', () => {
    const better = Array.from({ length: 13 }, (_, i) => ({ ...base, id: `better${i}`,
      stats: { speed: 100, strength: 100, stamina: 100, handling: 100, kicking: 100, footyIQ: 100 } }));
    expect(overallRating(better[0]!)).toBeGreaterThan(overallRating(base));
    const seasonStats = { ...tally, games: 0, leftOut: 21, season: getState().season };
    expect(reasons({ seasonStats }, better.slice(1))).toHaveLength(1);
    expect(reasons({ seasonStats }, better)).toEqual([]);
  });

  it('counts long service, and a title only if he was there', () => {
    loadState({ ...getState(), season: 3, history: [{ season: 2, ladderPosition: 1, premiership: true }] });
    expect(reasons({})).toEqual([['3 seasons at the club', -5], ['Won a title with you', -5]]);
    expect(reasons({ joinedSeason: 3 })).toEqual([]);
  });

  it('gives a minority an attitude, for life', () => {
    expect(reasons({ id: idFor('loyal') })).toEqual([['Loyal', -10]]);
    expect(reasons({ id: idFor('money') })).toEqual([['Money first', 10]]);
    const all = Array.from({ length: 2000 }, (_, i) => attitudeOf({ id: `player-${i}` }));
    for (const kind of ['loyal', 'money'] as const) {
      const share = all.filter(a => a === kind).length / all.length;
      expect(share).toBeGreaterThan(0.15); expect(share).toBeLessThan(0.25);
    }
  });

  it('stops at 30% off and 40% on top, and moves the fee but not his pay', () => {
    expect(feeSwing([{ text: '', pct: -0.25 }, { text: '', pct: -0.2 }])).toBe(-0.3);
    expect(feeSwing([{ text: '', pct: 0.3 }, { text: '', pct: 0.3 }])).toBe(0.4);
    const s = getState(); const plain = { ...base }, sour = { ...base, morale: 1 };
    const a = renewalQuote({ ...s, squad: [plain] }, plain, 2), b = renewalQuote({ ...s, squad: [sour] }, sour, 2);
    expect(b.salary).toBe(a.salary);
    expect(b.usualFee).toBe(a.fee);
    expect(b.fee).toBe(Math.round(a.salary * 0.2 * 1.15));
  });
});

describe('noting who was picked', () => {
  it('counts the bench and the left out, but not the hurt, the banned or the away', () => {
    const s = getState(); const [a, b, c, d, e, f] = s.squad as Player[];
    const squad = [a!, b!, c!, { ...d!, injuredWeeks: 2 }, { ...e!, suspendedWeeks: 1 }, f!];
    const sheet = { roster: [a!], bench: [b!] } as unknown as Parameters<typeof noteSelection>[1];
    const once = noteSelection(squad, sheet, 1, new Set([f!.id]));
    const twice = noteSelection(once, sheet, 1, new Set([f!.id]));
    expect(twice.map(p => [p.seasonStats?.benched, p.seasonStats?.leftOut])).toEqual(
      [[undefined, undefined], [2, undefined], [undefined, 2], [undefined, undefined], [undefined, undefined], [undefined, undefined]]);
    expect(noteSelection(twice, sheet, 2)[2]!.seasonStats).toMatchObject({ season: 2, leftOut: 1 }); // a new season starts fresh
    const saved = { ...s, squad: s.squad.map((p, i) => twice[i]?.seasonStats ? { ...p, seasonStats: twice[i]!.seasonStats! } : p) };
    const loaded = importSave(JSON.stringify(saved));
    expect(loaded.ok && loaded.state.squad[2]!.seasonStats).toMatchObject({ leftOut: 2 });
  });
});
