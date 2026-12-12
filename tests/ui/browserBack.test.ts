import { expect, it, vi } from 'vitest';
import { installBack } from '../../src/ui/back';
import { activeScreen, closeScreen, el, openScreen } from '../../src/ui/dom';
import { stubDocument } from './stubDom';

it('reuses a restored entry and keeps a sheet opened during history cleanup', async () => {
  stubDocument();
  const win = Object.assign(new EventTarget(), { location: { href: 'https://game.test/?e2e' } });
  const history = { state: { nrlBack: true } as unknown, back: vi.fn(), pushState: vi.fn() };
  vi.stubGlobal('history', history);
  vi.stubGlobal('window', win);
  try {
    installBack();
    openScreen(el('div'));
    await Promise.resolve();
    expect(history.back).not.toHaveBeenCalled();
    expect(history.pushState).not.toHaveBeenCalled();
    closeScreen();
    await Promise.resolve();
    expect(history.back).toHaveBeenCalledOnce();
    const squad = openScreen(el('div'));
    await Promise.resolve();
    history.state = null;
    win.dispatchEvent(new Event('popstate'));
    expect(activeScreen()).toBe(squad);
    expect(history.pushState).toHaveBeenCalledWith({ nrlBack: true }, '', win.location.href);
    win.dispatchEvent(new Event('popstate'));
    expect(activeScreen()).toBeNull();
  } finally {
    closeScreen();
    await Promise.resolve();
    vi.unstubAllGlobals();
  }
});
