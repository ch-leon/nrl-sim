import { expect, it, vi } from 'vitest';
import { installBack } from '../../src/ui/back';
import { activeScreen, closeScreen, el, openScreen } from '../../src/ui/dom';
import { stubDocument } from './stubDom';

it('waits for reload to finish and keeps a sheet opened during history cleanup', async () => {
  stubDocument();
  vi.useFakeTimers();
  const win = new EventTarget();
  const history = { state: { nrlBack: true } as unknown, back: vi.fn(), pushState: vi.fn() };
  vi.stubGlobal('history', history);
  vi.stubGlobal('window', win);
  try {
    installBack();
    expect(history.back).not.toHaveBeenCalled();
    win.dispatchEvent(new Event('pageshow'));
    vi.runOnlyPendingTimers();
    expect(history.back).toHaveBeenCalledOnce();
    const squad = openScreen(el('div'));
    await Promise.resolve();
    history.state = null;
    win.dispatchEvent(new Event('popstate'));
    expect(activeScreen()).toBe(squad);
    expect(history.pushState).toHaveBeenCalledOnce();
    win.dispatchEvent(new Event('popstate'));
    expect(activeScreen()).toBeNull();
  } finally {
    closeScreen();
    await Promise.resolve();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  }
});
