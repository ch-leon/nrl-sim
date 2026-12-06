import { afterEach, expect, it, vi } from 'vitest';
import * as save from '../../src/core/save';
import { getState, loadState } from '../../src/core/state';
import { ROGUELITE_CARD_PREFIX } from '../../src/core/storageKeys';
import { OPENING_CARD_DEFS } from '../../src/data/roguelite';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { closeModal } from '../../src/ui/dom';
import { openRogueliteOpening } from '../../src/ui/screens/rogueliteOpening';
import { stubDocument, type StubNode } from './stubDom';

afterEach(() => {
  closeModal();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function mountOpening(owned: string[]) {
  stubDocument();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => owned.some(id => key === ROGUELITE_CARD_PREFIX + id) ? '1' : null,
  });
  const state = await prepareLeagueCareer({ clubName: 'Local', seed: 574, roguelite: true });
  loadState(state);
  const onContinue = vi.fn(() => document.createElement('div'));
  const screen = openRogueliteOpening(onContinue) as unknown as StubNode;
  const tap = (label: string) => {
    const control = screen.all().find(node => node.tagName === 'BUTTON' && node.textContent === label);
    expect(control, label).toBeDefined();
    control!.click();
  };
  return { screen, tap, onContinue, state };
}

it('lets an empty-library career confirm the same pack shown by Skip', async () => {
  const { screen, tap, onContinue, state } = await mountOpening([]);
  const write = vi.spyOn(save, 'saveIfChanged').mockReturnValue(true);
  tap('Skip');
  const pack = state.roguelite!.opening.pack.map(card => card.cardId);
  expect(screen.querySelectorAll('[data-opening-pack-card]').map(card => card.getAttribute('data-opening-pack-card'))).toEqual(pack);
  tap('Bring cards from your library');
  expect(screen.textContent).toContain('No additional cards are available. Finish a season to collect your opening discoveries.');
  expect(write).not.toHaveBeenCalled();
  tap('Confirm opening cards');
  expect(getState().roguelite!.opening).toMatchObject({ confirmed: true, remaining: pack });
  expect(onContinue).toHaveBeenCalledTimes(1);
});

it('keeps the library and confirmation retryable when storage fails', async () => {
  const { screen, tap, onContinue, state } = await mountOpening(OPENING_CARD_DEFS.map(card => card.id));
  const write = vi.spyOn(save, 'saveIfChanged').mockReturnValue(false);
  tap('Skip');
  tap('Bring cards from your library');
  tap('Bring card');
  expect(screen.textContent).toContain('The opening setup could not be saved. Check your storage and try again.');
  expect(getState().roguelite!.opening.picks).toEqual([]);
  expect(screen.querySelector('[data-opening-library-card]')?.getAttribute('aria-pressed')).toBe('false');
  write.mockReturnValueOnce(true);
  tap('Bring card');
  const picks = getState().roguelite!.opening.picks;
  expect(picks).toHaveLength(1);
  expect(screen.textContent).not.toContain('The opening setup could not be saved.');
  tap('Confirm opening cards');
  expect(onContinue).not.toHaveBeenCalled();
  expect(getState().roguelite!.opening).toMatchObject({ picks, confirmed: false, remaining: [] });
  write.mockReturnValueOnce(true);
  tap('Confirm opening cards');
  expect(getState().roguelite!.opening.remaining).toEqual([...state.roguelite!.opening.pack.map(card => card.cardId), ...picks]);
  expect(onContinue).toHaveBeenCalledTimes(1);
});
