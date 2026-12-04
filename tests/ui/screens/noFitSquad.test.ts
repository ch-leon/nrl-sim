// tests/ui/screens/noFitSquad.test.ts — a club can have nobody fit now (no minimum squad: everyone hurt, away, or
// released). The next-match preview and a rival's squad screen must still open, not throw 'no fit players'.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { stubDocument } from '../stubDom';
import { createNewGame, getState, setState } from '../../../src/core/state';
import { bus } from '../../../src/core/events';
import { initLeague } from '../../../src/systems/fixtures';
import { closeModal } from '../../../src/ui/dom';
import { openNextMatch } from '../../../src/ui/screens/fixtures';
import { openRivalSquad } from '../../../src/ui/screens/rivalSquad';

beforeEach(() => {
  bus.clear();
  stubDocument();
  vi.stubGlobal('requestAnimationFrame', () => 1);
  vi.stubGlobal('cancelAnimationFrame', () => {});
  setState(createNewGame('Test Club', 2301));
  initLeague(getState());
});
afterEach(() => { closeModal(); bus.clear(); vi.unstubAllGlobals(); });

const allHurt = () => setState({ squad: getState().squad.map((p) => ({ ...p, injuredWeeks: 3 })) });
const emptied = () => setState({ squad: [] });

describe.each([['all injured', allHurt], ['no players at all', emptied]] as const)('a club with %s', (_name, shrink) => {
  it('still opens the next-match preview', () => {
    shrink();
    expect(() => openNextMatch(getState())).not.toThrow();
  });
  it('still opens a rival squad screen', () => {
    shrink();
    const rival = getState().league.clubs.find((c) => c.squad)!;
    expect(() => openRivalSquad(rival)).not.toThrow();
  });
});
