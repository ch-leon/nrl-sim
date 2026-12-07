import { afterEach, describe, expect, it, vi } from 'vitest';
import { layoutPref } from '../../src/ui/layoutPref';

afterEach(() => vi.unstubAllGlobals());

function store(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));
  vi.stubGlobal('localStorage', { getItem: (k: string) => values.get(k) ?? null, setItem: (k: string, v: string) => void values.set(k, v) });
  return values;
}

describe('layoutPref', () => {
  it('reads a saved layout, and the default for nothing or an unknown value', () => {
    store({ 'nrlsim.buildView': 'list', 'nrlsim.recruitView': 'sideways' });
    expect(layoutPref('nrlsim.buildView', ['cards', 'list'], 'cards').read()).toBe('list');
    expect(layoutPref('nrlsim.recruitView', ['cards', 'list'], 'list').read()).toBe('list');
    expect(layoutPref('nrlsim.missingView', ['cards', 'list'], 'cards').read()).toBe('cards');
  });

  it('writes the plain layout name under the key, so a pick saved before the helper still reads', () => {
    const values = store();
    const pref = layoutPref('nrlsim.squadView', ['pitch', 'cards', 'list'], 'cards');
    pref.write('pitch');
    expect(values.get('nrlsim.squadView')).toBe('pitch');
    expect(pref.read()).toBe('pitch');
  });

  it('survives device storage that throws', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } });
    const pref = layoutPref('nrlsim.buildView', ['cards', 'list'], 'cards');
    expect(pref.read()).toBe('cards');
    expect(() => pref.write('list')).not.toThrow();
  });
});
