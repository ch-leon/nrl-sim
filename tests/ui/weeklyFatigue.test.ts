import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createNewGame, getState, loadState, newCardWeek, setState } from '../../src/core/state';
import { recoverWeeklyFatigue } from '../../src/systems/weeklyFatigue';
import { fatigueBarMotion, fatigueSquadMotion } from '../../src/ui/cardMotion';
import { leagueIntervalInProgress, weekHeld } from '../../src/core/time';
import { trackWeekRecovery } from '../../src/ui/weeklyFatigue';

vi.mock('../../src/ui/cardMotion', async importOriginal => ({
  ...await importOriginal<typeof import('../../src/ui/cardMotion')>(),
  cardMotionAvailable: () => true,
  fatigueBarMotion: vi.fn(),
  fatigueSquadMotion: vi.fn(),
}));
vi.mock('../../src/core/time', async importOriginal => ({
  ...await importOriginal<typeof import('../../src/core/time')>(),
  leagueIntervalInProgress: vi.fn(),
  weekHeld: vi.fn(),
}));

describe('weekly recovery motion', () => {
  let first: string;
  let second: string;
  let before: ReturnType<typeof getState>;
  let stop: () => void;
  const meters = vi.fn();

  function changeFatigue(weeklyFatigue: Record<string, number>) {
    setState({ cardWeek: { ...getState().cardWeek!, weeklyFatigue } });
  }

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    vi.stubGlobal('document', { querySelectorAll: meters.mockReturnValue([]) });
    vi.mocked(leagueIntervalInProgress).mockReturnValue(false);
    vi.mocked(weekHeld).mockReturnValue(false);
    const s = createNewGame('Recovery FC', 854);
    first = s.squad[0]!.id;
    second = s.squad[1]!.id;
    before = { ...s, facilities: [{ id: 'physio', defId: 'physioCentre', level: 1, x: 0, y: 0 }],
      cardWeek: { ...newCardWeek(854), weeklyFatigue: { [first]: 55, [second]: 10 } } };
    loadState(before);
    stop = trackWeekRecovery();
  });

  afterEach(() => {
    stop();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('recognises exact weekly recovery only while a week is progressing', async () => {
    const recovered = recoverWeeklyFatigue(before).cardWeek!.weeklyFatigue;
    changeFatigue(recovered);
    await Promise.resolve();
    expect(fatigueSquadMotion).not.toHaveBeenCalled();

    changeFatigue(before.cardWeek!.weeklyFatigue);
    vi.mocked(leagueIntervalInProgress).mockReturnValue(true);
    changeFatigue({ [first]: recovered[first]! + 1 });
    await Promise.resolve();
    expect(fatigueSquadMotion).not.toHaveBeenCalled();

    changeFatigue(before.cardWeek!.weeklyFatigue);
    changeFatigue(recovered);
    await Promise.resolve();
    expect(fatigueSquadMotion).toHaveBeenCalledOnce();
    const shown = vi.mocked(fatigueSquadMotion).mock.calls[0]?.[0].flat();
    expect(shown).toHaveLength(2);
    expect(shown).toEqual(expect.arrayContaining([
      { name: before.squad[0]!.name, before: 55, after: 33 },
      { name: before.squad[1]!.name, before: 10, after: 0 },
    ]));
    expect(fatigueBarMotion).not.toHaveBeenCalled();
  });

  it('animates newly mounted meters during a held week and ignores an installed replacement', async () => {
    const recovered = recoverWeeklyFatigue(before);
    vi.mocked(weekHeld).mockReturnValue(true);
    loadState(recovered);
    await Promise.resolve();
    expect(meters).not.toHaveBeenCalled();

    const fill = { getAnimations: () => [] };
    const meter = {
      dataset: { weeklyFatigue: first },
      closest: () => null,
      getClientRects: () => [{}],
      querySelector: () => fill,
      getAttribute: () => '33',
    };
    changeFatigue(before.cardWeek!.weeklyFatigue);
    changeFatigue(recovered.cardWeek!.weeklyFatigue);
    meters.mockReturnValue([meter]);
    await Promise.resolve();
    expect(fatigueBarMotion).toHaveBeenCalledOnce();
    expect(fatigueBarMotion).toHaveBeenCalledWith(fill, 55, 33);
    expect(fatigueSquadMotion).not.toHaveBeenCalled();
  });
});
