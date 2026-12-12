import { afterEach, expect, it, vi } from 'vitest';
import * as save from '../../src/core/save';
import { getState, loadState } from '../../src/core/state';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { derbyTrial } from '../../src/ui/derbyTrial';
import { closeModal } from '../../src/ui/dom';
import { openRogueliteOpening } from '../../src/ui/screens/rogueliteOpening';
import { stubDocument, type StubNode } from './stubDom';

afterEach(() => {
  closeModal();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const options = { clubName: 'Local', seed: 7, roguelite: true };
function mount(search: string) {
  vi.stubGlobal('location', { search });
  const screen = openRogueliteOpening(() => document.createElement('div')) as unknown as StubNode;
  const tap = (label: string) => screen.all().find(n => n.tagName === 'BUTTON' && n.textContent === label)!.click();
  return { screen, tap };
}

it('keeps all three development cues off in a release build even on a resumed Silver City save', async () => {
  stubDocument();
  const state = await prepareLeagueCareer({ ...options, mickPreset: 'thin' });
  const saved = JSON.stringify(state);
  const imported = save.importSave(saved);
  if (!imported.ok) throw Error(imported.message);
  vi.stubEnv('VITE_RELEASE', '1');
  loadState(imported.state);
  const search = '?labs=1&derbyTrial=warning,cover,recap';
  const { screen, tap } = mount(search);
  expect([derbyTrial('warning'), derbyTrial('cover'), derbyTrial('recap')]).toEqual([false, false, false]);
  expect(screen.querySelector('[data-derby-warning]')).toBeNull();
  tap('Reveal all');
  tap('Skip');
  expect(screen.querySelector('[data-derby-cover]')).toBeNull();
  expect(screen.querySelectorAll('[data-opening-pack-card]')).toHaveLength(8);
  vi.stubEnv('VITE_RELEASE', '0');
  expect([derbyTrial('warning'), derbyTrial('cover'), derbyTrial('recap')]).toEqual([true, true, true]);
});

it('keeps the spoken control unchanged and shows the opt-in warning before the first flip only', async () => {
  stubDocument();
  const state = await prepareLeagueCareer({ ...options, mickPreset: 'thin' });
  loadState(state);
  const raw = JSON.stringify(state);
  const write = vi.spyOn(save, 'saveIfChanged');
  expect(mount('?labs=1').screen.querySelector('[data-derby-warning]')).toBeNull();
  const { screen, tap } = mount('?labs=1&derbyTrial=warning');
  expect(screen.querySelector('[data-derby-warning]')?.textContent).toContain('Reg Tie-Up');
  expect(screen.words()).not.toContain('Bodhi');
  tap('Reveal next card');
  expect(screen.querySelector('[data-derby-warning]')).toBeNull();
  tap('Reveal all');
  tap('Skip');
  expect(screen.querySelectorAll('[data-opening-pack-card]')).toHaveLength(8);
  expect(JSON.stringify(getState())).toBe(raw);
  expect(write).not.toHaveBeenCalled();
  loadState(await prepareLeagueCareer(options));
  expect(screen.isConnected).toBe(false);
  expect(mount('?derbyTrial=warning').screen.querySelector('[data-derby-warning]')).toBeNull();
});

it('allows the cover preview independently of the warning, without a save or a booking', async () => {
  stubDocument();
  const state = await prepareLeagueCareer({ ...options, mickPreset: 'thin' });
  loadState(state);
  const write = vi.spyOn(save, 'saveIfChanged');
  const { screen, tap } = mount('?derbyTrial=cover');
  expect(screen.querySelector('[data-derby-cover]')).toBeNull();
  expect(screen.querySelector('[data-derby-warning]')).toBeNull();
  const index = state.roguelite!.opening.pack.findIndex(c => c.cardId === 'hookerSigning');
  for (let n = 0; n <= index; n++) tap('Reveal next card');
  expect(screen.querySelector('[data-derby-cover]')!.textContent).toContain('Hayden Paewai');
  tap('Skip');
  const row = screen.querySelector('[data-opening-pack-card="hookerSigning"]')!;
  expect(row.textContent).toContain('Hayden Paewai');
  expect(row.textContent).toContain('$8,000');
  expect(write).not.toHaveBeenCalled();
  expect(getState()).toBe(state);
  expect(mount('?derbyTrial=warning').screen.querySelector('[data-derby-cover]')).toBeNull();
});
