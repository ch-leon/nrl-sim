import { createLegacyGame as createNewGame } from '../helpers/legacyGame';
// There is no minimum squad: the Academy no longer calls up juniors to fill a short squad.
import { describe, it, expect, afterEach } from 'vitest';
import { bus } from '../../src/core/events';
import { getState, setState } from '../../src/core/state';
import { advanceWeek, clearHeldWeek, clearSeasonHooks, clearTickHooks, registerTickHook, TICK_ORDER, withFastForward } from '../../src/core/time';
import { initLeague, registerFixturesSystem } from '../../src/systems/fixtures';
import { applyAnnualYouth, registerYouthSystem } from '../../src/systems/youth';
import { fitSquadCount } from '../../src/systems/matchday';
import { SQUAD_MIN } from '../../src/config';

afterEach(() => {
  bus.clear();
  clearTickHooks();
  clearSeasonHooks();
});

describe('no automatic fill-ins (no minimum squad)', () => {
  it('a short or empty squad gets nobody from the annual Academy step; only the pool grows', () => {
    for (const keep of [0, 5, SQUAD_MIN - 1, SQUAD_MIN]) {
      createNewGame('Call-up FC', 7);
      const s = getState();
      const input = { ...s, season: 2, week: 1, squad: s.squad.slice(0, keep) };
      const result = applyAnnualYouth(input);
      expect(result.ok).toBe(true); if (!result.ok) return;
      expect(result.state.squad).toEqual(input.squad);
      expect(result.state.squad.some(p => p.emergencyDealEndSeason !== undefined)).toBe(false);
      expect(result.state.freeAgents.length).toBeGreaterThan(input.freeAgents.length);
    }
  });

  it('nobody is called up for a short squad that plays on: the prospects are in the pool to sign', () => {
    createNewGame('Call-up FC', 7);
    const s = getState();
    const input = { ...s, season: 2, week: 1, squad: s.squad.slice(0, 3) };
    const result = applyAnnualYouth(input);
    expect(result.ok).toBe(true); if (!result.ok) return;
    expect(result.state.freeAgents.filter(p => p.junior)).not.toHaveLength(0);
    expect(fitSquadCount(result.state.squad)).toBe(3);
  });
});

describe('the call-up in the week', () => {
  function newGame(): void {
    bus.clear();
    clearTickHooks();
    clearSeasonHooks();
    clearHeldWeek();
    createNewGame('Call-up FC', 11);
    initLeague(getState());
    registerFixturesSystem();
    registerYouthSystem();
  }

  it('does not manufacture players for injuries or bans during a week', () => {
    newGame();
    setState({ squad: getState().squad.map((p, i) => ({ ...p, injuredWeeks: i < 9 ? 0 : 5 })) });
    const before = getState().squad.map(p => p.id);
    withFastForward(() => advanceWeek());
    expect(getState().squad.map(p => p.id)).toEqual(before);
  });

  it('a club with enough fit men draws no dice for it: the week plays as before', () => {
    const seedAtMatch = (withYouth: boolean): number => {
      bus.clear();
      clearTickHooks();
      clearSeasonHooks();
      clearHeldWeek();
      createNewGame('Call-up FC', 11);
      initLeague(getState());
      registerFixturesSystem();
      if (withYouth) registerYouthSystem();
      let seed = -1;
      registerTickHook('probe-seed', TICK_ORDER.match - 0.5, () => { seed = getState().rngSeed; });
      withFastForward(() => advanceWeek());
      return seed;
    };
    const without = seedAtMatch(false);
    expect(without).not.toBe(-1);
    expect(seedAtMatch(true)).toBe(without);
  });
});
