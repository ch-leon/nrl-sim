// A club with fewer than nine fit players has no minimum squad to hide behind: it plays a man down
// (or several) for the whole match, with no anonymous fill-ins, and the match still finishes.
import { describe, it, expect } from 'vitest';
import { createLegacyGame } from '../../helpers/legacyGame';
import { getState } from '../../../src/core/state';
import { ON_FIELD } from '../../../src/config';
import { teamSheetFromRival, teamSheetFromSquad } from '../../../src/match/league/sheets';
import { LiveSim } from '../../../src/match/league/live';
import { runMatch } from '../../../src/match/league/match';
import { scrumPack } from '../../../src/match/league/scrum';
import { autoPick, resolveLineup } from '../../../src/systems/lineup';

const rival = teamSheetFromRival({ id: 'rival-gulls', name: 'Gulls', strength: 55, colors: ['#222', '#ddd'] } as never);

function ownSheet(n: number) {
  createLegacyGame('Short FC', 5);
  const squad = getState().squad.slice(0, n);
  const picked = resolveLineup(autoPick(squad), squad);
  return teamSheetFromSquad(squad, 'player', 'Short FC', ['#111', '#eee'], picked);
}

describe('a short-handed side', () => {
  it.each([13, 10, 9])('a squad of %i fields a full nine and is not marked short', (n) => {
    const sheet = ownSheet(n);
    expect(sheet.roster).toHaveLength(ON_FIELD);
    expect(sheet.shortHanded).toBeUndefined();
  });

  it.each([8, 5, 2, 1])('a squad of %i plays a man down for every empty place, with nobody invented', (n) => {
    const sheet = ownSheet(n);
    expect(sheet.roster).toHaveLength(n);
    expect(sheet.shortHanded).toBe(ON_FIELD - n);
    const sim = new LiveSim(sheet, rival, 17);
    expect(sim.binnedOf('home')).toBe(ON_FIELD - n);
    expect(sim.binnedOf('away')).toBe(0);
    for (let i = 0; i < 4000 && !sim.finished; i++) sim.step();
    // The empty places stay empty: the absent men never come back from the bin.
    expect(sim.binnedOf('home')).toBeGreaterThanOrEqual(ON_FIELD - n);
  });

  it.each([8, 5, 1])('a squad of %i plays whole matches to full time on several seeds (scrums included)', (n) => {
    const sheet = ownSheet(n);
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const result = runMatch(sheet, rival, { seed });
      expect(Number.isInteger(result.homeScore) && Number.isInteger(result.awayScore)).toBe(true);
      expect(result.events.some((e) => e.kind === 'full-time')).toBe(true);
    }
  });

  it('one fit man against a full side is not a free win', () => {
    const lone = ownSheet(1);
    let wins = 0;
    for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const r = runMatch(lone, rival, { seed });
      if (r.homeScore > r.awayScore) wins++;
    }
    expect(wins).toBeLessThanOrEqual(2);
  });

  it('a scrum pack can be named with almost nobody on the field', () => {
    const man = (slot: number) => ({ slot, energy: 1, stats: { strength: 50, footyIQ: 50 } });
    for (const slots of [[], [4], [0, 4], [0, 1, 4]]) {
      const pack = scrumPack(slots.map(man));
      expect(new Set([pack.prop, pack.hooker, pack.secondRow]).size).toBe(3);
    }
  });
});
