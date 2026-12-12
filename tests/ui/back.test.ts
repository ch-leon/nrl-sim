import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { closeTopMost, installBack, setMatchBack, setOfficeBack } from '../../src/ui/back';
import { activeScreen, closeModal, closeScreen, dialogOpen, el, openModal, openScreen } from '../../src/ui/dom';
import { stubDocument } from './stubDom';

vi.mock('../../src/platform', async (original) => ({
  ...await original<typeof import('../../src/platform')>(), APP_PLATFORM: 'android',
}));
const app = vi.hoisted(() => ({ addListener: vi.fn(), toggleBackButtonHandler: vi.fn() }));
vi.mock('@capacitor/app', () => ({ App: app }));

beforeEach(() => { stubDocument(); });
afterEach(() => {
  closeModal();
  closeScreen();
  setOfficeBack(null);
  setMatchBack(null);
  vi.unstubAllGlobals();
});

it('closes one layer per Back, from dialog to sheet to Office', () => {
  const office = vi.fn();
  setOfficeBack(office);
  const sheet = openScreen(el('div'));
  openModal(el('div'));
  expect(closeTopMost()).toBe(true);
  expect(dialogOpen()).toBe(false);
  expect(activeScreen()).toBe(sheet);
  expect(closeTopMost()).toBe(true);
  expect(activeScreen()).toBeNull();
  expect(office).not.toHaveBeenCalled();
  expect(closeTopMost()).toBe(true);
  expect(office).toHaveBeenCalledOnce();
});

it('leaves Back to the system on the bare grounds', () => {
  expect(closeTopMost()).toBe(false);
});

it('pauses a live match only after dismissing the dialog above it', () => {
  const pause = vi.fn();
  setMatchBack(pause);
  openModal(el('div'));
  closeTopMost();
  expect(pause).not.toHaveBeenCalled();
  expect(closeTopMost()).toBe(true);
  expect(pause).toHaveBeenCalledOnce();
});

it('restores Android’s default Back action after the last layer closes', async () => {
  installBack();
  await vi.dynamicImportSettled();
  expect(app.addListener).toHaveBeenCalledWith('backButton', expect.any(Function));
  const back = app.addListener.mock.calls[0]![1];
  openScreen(el('div'));
  openModal(el('div'));
  await Promise.resolve();
  expect(app.toggleBackButtonHandler).toHaveBeenCalledWith({ enabled: true });
  back();
  await Promise.resolve();
  expect(app.toggleBackButtonHandler).toHaveBeenCalledTimes(1);
  back();
  await Promise.resolve();
  expect(app.toggleBackButtonHandler).toHaveBeenLastCalledWith({ enabled: false });
});
