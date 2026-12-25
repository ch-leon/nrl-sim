// How each set play ended reaches the coach (#1819): one message a launch, the tag on a called play, and no dice.
import { describe, expect, it } from 'vitest';
import type { SimEvent } from '../../../src/match/core/snapshot';
import { CallJudge, callResultText } from '../../../src/match/league/calls';
import { LiveSim } from '../../../src/match/league/live';
import { PLAY_ENDINGS, type PlayTally } from '../../../src/match/league/plays';
import { sideSheet } from '../../../src/match/balance/measure';
import { Commentator } from '../../../src/match/view/commentary';
import { popupFor } from '../../../src/match/view/popups';
import { PLAYS_BY_ID, SCRUM_PLAY_IDS, type PlayId } from '../../../src/data/plays';

const WIDE: PlayId[] = ['cut-out-winger', 'second-man', 'block-shift'];
const DIRECT: PlayId[] = ['block-play', 'inside-ball', 'short-side-raid'];

function play(seed: number, plays?: PlayId[], aiCoach = false, scrumPlays?: PlayId[]) {
  const sheet = { ...sideSheet('H', { rating: 60, tactics: { attack: 'expansive' } }), ...(plays ? { plays } : {}), ...(scrumPlays ? { scrumPlays } : {}) };
  const sim = new LiveSim(sheet, sideSheet('A', { rating: 60 }), seed, aiCoach ? { aiCoach: ['home'] } : {});
  const events: SimEvent[] = [];
  while (!sim.finished && sim.tick < 100_000) { sim.step(); events.push(...sim.tickEvents); }
  return { sim, events };
}
const ev = (kind: string, extra: Partial<SimEvent> = {}): SimEvent => ({ tick: 1, kind, text: '', side: 'home', slot: 6, player: 'Jai Rowe', ...extra });

describe('how a set play ended (#1819)', () => {
  it('says once that a launch came off or fell apart, matching the endings counted', () => {
    const said: Record<string, number> = {};
    const counted: Record<string, number> = {};
    for (const plays of [WIDE, DIRECT]) for (const seed of [1, 2, 3, 4]) {
      const { sim, events } = play(seed, plays);
      for (const id of plays) {
        const t: PlayTally | undefined = sim.playsRun.home[id];
        if (!t) continue;
        expect(PLAY_ENDINGS.reduce((n, k) => n + t[k], 0)).toBe(t.launched);
        const of = (kind: string) => events.filter((e) => e.kind === kind && e.side === 'home' && e.detail === id).length;
        for (const [kind, k] of [['play-comes-off', 'cameOff'], ['play-falls-apart', 'fellApart'], ['play-breaks-down', 'brokeDown']] as const) {
          // A side that scores before its play finishes gets the try alone, so there can be one message fewer.
          if (kind === 'play-falls-apart') expect(of(kind)).toBeLessThanOrEqual(t[k]);
          else expect(of(kind)).toBe(t[k]);
          said[kind] = (said[kind] ?? 0) + of(kind);
        }
        for (const k of PLAY_ENDINGS) counted[k] = (counted[k] ?? 0) + t[k];
      }
    }
    expect(said['play-comes-off']).toBeGreaterThan(0);
    expect(said['play-falls-apart']).toBeGreaterThan(0);
    expect(counted.tackledFirst).toBeGreaterThan(0);
  }, 30_000);

  it('stays quiet when neither side carries plays, though every club runs them off a scrum', () => {
    const matches = [1, 2, 3, 4, 5, 6].map((seed) => play(seed, undefined, false, [...SCRUM_PLAY_IDS]).events);
    expect(matches.some((es) => es.some((e) => e.kind === 'set-play'))).toBe(true);
    expect(matches.flat().some((e) => e.kind === 'play-comes-off' || e.kind === 'play-falls-apart')).toBe(false);
  }, 30_000);

  it('gives every coach-called launch a verdict', () => {
    let called = 0;
    for (let seed = 1; seed <= 6; seed++) {
      const { sim, events } = play(seed, WIDE, true);
      const runs = events.filter((e) => e.kind === 'coach-call' && e.detail?.startsWith('set-play:'));
      called += runs.length;
      expect(sim.verdicts.filter((v) => v.side === 'home' && v.call === 'set-play').length).toBe(runs.length);
    }
    expect(called).toBeGreaterThan(0);
  }, 30_000);

  it('says nothing about the play when its side scores before it finishes', () => {
    // Matches where the half goes over himself while the inside ball is still on.
    for (const seed of [36, 54, 161]) {
      const sim = new LiveSim({ ...sideSheet('H', { rating: 80, tactics: { attack: 'grind' } }), plays: ['inside-ball'] }, sideSheet('A', { rating: 45 }), seed);
      let quiet = 0;
      let before = 0;
      while (!sim.finished) {
        sim.step();
        const now = sim.playsRun.home['inside-ball']?.fellApart ?? 0;
        const tick = sim.tickEvents;
        if (now > before && tick.some((e) => e.kind === 'try' && e.side === 'home')) {
          quiet++;
          expect(tick.some((e) => e.kind === 'play-falls-apart')).toBe(false);
        }
        before = now;
      }
      expect(quiet, `seed ${seed} no longer has the case`).toBeGreaterThan(0);
    }
  }, 30_000);

  it('does not name a scrum play the side never brought in a later tackle', () => {
    const sheets = { home: sideSheet('H', { rating: 60 }), away: sideSheet('A', { rating: 60 }) };
    for (const [plays, named] of [[undefined, false], [['long-ball' as const], true]] as const) {
      const c = new Commentator(3, { home: 'Lions', away: 'Roos' }, { ...sheets, home: { ...sheets.home, ...(plays ? { plays: [...plays] } : {}) } });
      c.line(ev('set-play', { detail: 'long-ball', tick: 2 }));
      expect(/long ball/.test(c.line(ev('tackle', { side: 'away', tick: 30 })))).toBe(named);
    }
  });

  it('counts a called play that falls apart as a miss, and tags it', () => {
    const j = new CallJudge();
    j.make('home', 'set-play', 'home', 1, 30, 'block-shift');
    const [v] = j.observe([ev('play-falls-apart', { detail: 'block-shift' })], 40, false, false);
    expect(v).toMatchObject({ paid: false, how: 'fell-apart' });
    expect(callResultText(v!)).toBe(`${PLAYS_BY_ID['block-shift'].short}: fell apart`);
    expect(j.paid.home).toBe(0);
    // Coming off is not a verdict yet: the ground it makes still decides.
    j.make('home', 'set-play', 'home', 1, 30, 'block-shift');
    expect(j.observe([ev('play-comes-off', { detail: 'block-shift' })], 40, false, false)).toEqual([]);
  });

  it('pops up over the carrier, muted for a miss, and gives way to a bigger moment', () => {
    const on = ev('play-comes-off', { detail: 'block-play' });
    const off = ev('play-falls-apart', { detail: 'block-play' });
    expect(popupFor(on)).toMatchObject({ word: "IT'S ON!", sub: 'ROWE', big: false });
    expect(popupFor(off)).toMatchObject({ word: 'FELL APART', sub: 'ROWE', muted: true });
    for (const kind of ['try', 'kick', 'error']) expect(popupFor(on, [ev(kind), on])).toBeNull();
  });

  it('names the play in the tackle or the intercept that stops it, once', () => {
    for (const kind of ['tackle', 'intercept']) {
      const c = new Commentator(3, { home: 'Lions', away: 'Roos' });
      c.line(ev('set-play', { detail: 'block-play', tick: 2 }));
      expect(c.line(ev(kind, { side: 'away', tick: 9 }))).toMatch(/block play/);
      expect(c.line(ev('tackle', { side: 'away', tick: 30 }))).not.toMatch(/block play/);
    }
    // Once it has come off, the tackle is an ordinary one.
    const c = new Commentator(3, { home: 'Lions', away: 'Roos' });
    c.line(ev('set-play', { detail: 'block-play', tick: 2 }));
    expect(c.line(ev('play-comes-off', { detail: 'block-play', tick: 6 }))).toMatch(/block play/);
    expect(c.line(ev('tackle', { side: 'away', tick: 9 }))).not.toMatch(/block play/);
  });
});
