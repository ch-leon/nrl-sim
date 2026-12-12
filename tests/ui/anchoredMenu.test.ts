import { afterEach, describe, expect, it, vi } from 'vitest';
import { anchoredMenu } from '../../src/ui/anchoredMenu';

type Listener = (event: Event) => void;
function surface() {
  const listeners = new Map<string, Set<Listener>>();
  const add = vi.fn((name: string, fn: Listener, _capture?: boolean) => {
    const set = listeners.get(name) ?? new Set<Listener>();
    set.add(fn); listeners.set(name, set);
  });
  const remove = vi.fn((name: string, fn: Listener, _capture?: boolean) => listeners.get(name)?.delete(fn));
  const dispatch = (name: string, event: Event): void => { for (const fn of listeners.get(name) ?? []) fn(event); };
  const doc = { addEventListener: add, removeEventListener: remove, documentElement: {} };
  const win = { addEventListener: add, removeEventListener: remove };
  vi.stubGlobal('document', doc);
  vi.stubGlobal('window', win);
  return { add, remove, dispatch };
}

afterEach(() => vi.unstubAllGlobals());

describe('anchored menu lifetime', () => {
  it('positions on open, dismisses outside and removes the same listeners on disposal', () => {
    const { add, remove, dispatch } = surface();
    const trigger = makeNode();
    const menu = makeNode();
    const host = makeHost();
    trigger.closest.mockReturnValue(host);
    const lifetime = anchoredMenu(trigger as unknown as HTMLElement);

    lifetime.open(menu as unknown as HTMLElement);

    expect(menu.style).toMatchObject({ top: '44px', right: '220px', maxHeight: 'calc(100% - 48px)' });
    expect(trigger.attrs['aria-expanded']).toBe('true');
    expect(add).toHaveBeenCalledTimes(3);
    dispatch('pointerdown', { target: {} } as Event);
    expect(menu.parentNode).toBeNull();
    expect(trigger.attrs['aria-expanded']).toBe('false');
    lifetime.dispose();
    lifetime.dispose();
    expect(remove).toHaveBeenCalledTimes(3);
  });

  it('repositions on resize and restores keyboard focus on Escape', () => {
    const { add, remove, dispatch } = surface();
    const trigger = makeNode();
    const menu = makeNode();
    const host = makeHost();
    trigger.closest.mockReturnValue(host);
    const lifetime = anchoredMenu(trigger as unknown as HTMLElement);
    lifetime.open(menu as unknown as HTMLElement);
    trigger.box = { left: 10, right: 120, top: 20, bottom: 60 };
    dispatch('resize', new Event('resize'));
    expect(menu.style.top).toBe('64px');
    expect(menu.style.maxHeight).toBe('calc(100% - 68px)');
    const key = { key: 'Escape', preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as KeyboardEvent;
    dispatch('keydown', key);
    expect(key.preventDefault).toHaveBeenCalledOnce();
    expect(trigger.focus).toHaveBeenCalledOnce();
    expect(menu.parentNode).toBeNull();
    expect(key.stopPropagation).toHaveBeenCalledOnce();
    expect(add.mock.calls.find(([name]) => name === 'keydown')?.[2]).toBe(true);
    expect(remove.mock.calls.find(([name]) => name === 'keydown')?.[2]).toBe(true);
    lifetime.dispose();
  });

  it('closes and detaches listeners if its trigger is removed before resize', () => {
    const { add, remove, dispatch } = surface();
    const trigger = makeNode();
    const menu = makeNode();
    trigger.closest.mockReturnValue(makeHost());
    const lifetime = anchoredMenu(trigger as unknown as HTMLElement);
    lifetime.open(menu as unknown as HTMLElement);
    trigger.isConnected = false;
    dispatch('resize', new Event('resize'));
    expect(menu.parentNode).toBeNull();
    expect(remove).toHaveBeenCalledTimes(3);
    lifetime.dispose();
    expect(add).toHaveBeenCalledTimes(3);
  });

  it('watches for a detached trigger and disconnects the observer on close', () => {
    let changed!: () => void;
    const disconnect = vi.fn();
    class Observer {
      constructor(callback: () => void) { changed = callback; }
      observe(): void {}
      disconnect(): void { disconnect(); }
    }
    vi.stubGlobal('MutationObserver', Observer);
    surface();
    const trigger = makeNode();
    const menu = makeNode();
    trigger.closest.mockReturnValue(makeHost());
    const lifetime = anchoredMenu(trigger as unknown as HTMLElement);
    lifetime.open(menu as unknown as HTMLElement);
    trigger.isConnected = false;
    changed();
    expect(menu.parentNode).toBeNull();
    expect(disconnect).toHaveBeenCalledOnce();
    lifetime.dispose();
    expect(disconnect).toHaveBeenCalledOnce();
  });
});

function makeNode() {
  const result = {
    isConnected: true,
    parentNode: null as unknown,
    style: {} as Record<string, string>,
    attrs: {} as Record<string, string>,
    box: { left: 10, right: 80, top: 20, bottom: 40 },
    closest: vi.fn(),
    contains: vi.fn((other: unknown) => other === result),
    getBoundingClientRect: () => result.box,
    setAttribute: (key: string, value: string) => { result.attrs[key] = value; },
    focus: vi.fn(),
    remove: () => { result.parentNode = null; result.isConnected = false; },
  };
  return result;
}

function makeHost() {
  const host = {
    getBoundingClientRect: () => ({ left: 0, right: 300, top: 0, bottom: 200 }),
    append(menu: ReturnType<typeof makeNode>) { menu.parentNode = host; menu.isConnected = true; },
  };
  return host;
}
