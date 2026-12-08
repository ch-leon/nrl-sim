// A release build (VITE_RELEASE) has no way into Developer settings: ?labs=1, a stored page,
// a playtest career's marker and the logo unlock are all ignored, every developer choice reads
// as its default, and #lab, #artlab and ?e2e boot nothing of their own.
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  __setLabs, commentaryMode, developerSession, devBootTarget, devSettingsBuildOn, devSettingsEntryVisible, devSettingsUnlocked,
  e2eHooksOn, experimentOn, fieldLengthPreference, labsBlocksAnalytics, labsVisible, overrideOn, releaseBuild, releaseFrom,
  setCommentaryMode, setDevSettingsUnlocked, setExperiment, setFieldLengthPreference, setOverride, setTestCareer, testCareer,
  hintSeen, markHintSeen, OPEN_SCREENS, CSS_PIXELS, type LabsState,
} from '../../src/labs/flags';
import { bootCareerNamespace, enterTestCareer } from '../../src/labs/devCareer';
import { resolveBootField } from '../../src/match/fieldSettings';
import { isLabHash } from '../../src/match/lab/controller';
import { DEV_SETTINGS_UNLOCK_KEY, LABS_KEY } from '../../src/core/storageKeys';
import { careerNamespace, setCareerNamespace } from '../../src/core/storage/local';
import { DEFAULT_FIELD_LENGTH } from '../../src/labs/fieldLength';
import { stubLocalStorage } from '../commercial/memStorage';

/** Everything a developer could have left on this browser. */
const loaded: LabsState = {
  visible: true,
  on: { 'match-controls': true },
  hintsSeen: ['match-controls'],
  overrides: { [OPEN_SCREENS]: true, [CSS_PIXELS]: true },
  fieldLength: 100,
  commentary: 'stock',
  testCareer: { preset: 'block-play', fresh: false, from: 1 },
};

/** A fresh page: storage holding `stored`, the address `search`, nothing cached. */
function boot(search: string, stored: Partial<Record<string, string>> = {}) {
  const storage = stubLocalStorage(Object.fromEntries(Object.entries(stored).filter(([, v]) => v !== undefined)) as Record<string, string>);
  vi.stubGlobal('location', { search, hash: '', reload: vi.fn() });
  __setLabs(null);
  return storage;
}

afterEach(() => { __setLabs(null); setCareerNamespace(''); vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe('the release switch', () => {
  it('reads 1, true, on and yes as release; unset or anything else is a testing build', () => {
    for (const v of ['1', 'true', 'on', 'yes', ' YES ', 'True']) expect(releaseFrom({ VITE_RELEASE: v })).toBe(true);
    expect(releaseFrom({})).toBe(false);
    for (const v of ['', '0', 'false', 'off', 'no', 'release']) expect(releaseFrom({ VITE_RELEASE: v })).toBe(false);
    expect(releaseBuild()).toBe(false);
    vi.stubEnv('VITE_RELEASE', '1');
    expect(releaseBuild()).toBe(true);
  });
});

describe('a release build', () => {
  it('ignores ?labs=1 and never writes it down', () => {
    vi.stubEnv('VITE_RELEASE', '1');
    const storage = boot('?labs=1');
    expect(labsVisible()).toBe(false);
    expect(devSettingsEntryVisible()).toBe(false);
    expect(devSettingsBuildOn()).toBe(false);
    expect(labsBlocksAnalytics()).toBe(false);
    expect(developerSession()).toBeNull();
    expect(storage.map.has(LABS_KEY)).toBe(false);
  });

  it('ignores a stored page, playtest marker and logo unlock, and leaves them as stored', () => {
    vi.stubEnv('VITE_RELEASE', '1');
    vi.stubEnv('VITE_DEV_SETTINGS', '1');
    const raw = JSON.stringify(loaded);
    const storage = boot('?labs=1', { [LABS_KEY]: raw, [DEV_SETTINGS_UNLOCK_KEY]: '1' });
    expect(devSettingsUnlocked()).toBe(false);
    expect(devSettingsEntryVisible()).toBe(false);
    expect(labsVisible()).toBe(false);
    expect(testCareer()).toBeNull();
    expect(bootCareerNamespace()).toBeNull();
    expect(careerNamespace()).toBe('');
    expect(labsBlocksAnalytics()).toBe(false);
    expect(developerSession()).toBeNull();
    // Defaults everywhere.
    expect(experimentOn('match-controls')).toBe(false);
    expect(overrideOn(OPEN_SCREENS)).toBe(false);
    expect(overrideOn(CSS_PIXELS)).toBe(false);
    expect(commentaryMode()).toBe('off');
    expect(fieldLengthPreference()).toBe(DEFAULT_FIELD_LENGTH);
    expect(resolveBootField({ worker: false, stored: raw })).toBe(DEFAULT_FIELD_LENGTH);
    // Nothing was rewritten.
    expect(storage.map.get(LABS_KEY)).toBe(raw);
    expect(storage.map.get(DEV_SETTINGS_UNLOCK_KEY)).toBe('1');
  });

  it('refuses every developer setter', () => {
    vi.stubEnv('VITE_RELEASE', '1');
    const storage = boot('');
    setExperiment('match-controls', true);
    setOverride(OPEN_SCREENS, true);
    setCommentaryMode('stock');
    setDevSettingsUnlocked(true);
    expect(setFieldLengthPreference(100)).toBe(false);
    expect(setTestCareer({ preset: 'block-play', fresh: true, from: 1 })).toBe(false);
    expect(enterTestCareer({ storage, reload: vi.fn(), probe: { held: false, parked: false, resumable: false, advancing: false, matchScene: false } }).ok).toBe(false);
    expect(experimentOn('match-controls')).toBe(false);
    expect(overrideOn(OPEN_SCREENS)).toBe(false);
    expect(commentaryMode()).toBe('off');
    expect(fieldLengthPreference()).toBe(DEFAULT_FIELD_LENGTH);
    expect(devSettingsUnlocked()).toBe(false);
    expect(testCareer()).toBeNull();
    expect(storage.map.has(LABS_KEY)).toBe(false);
    expect(storage.map.has(DEV_SETTINGS_UNLOCK_KEY)).toBe(false);
  });

  it('still keeps the hints a player has seen', () => {
    vi.stubEnv('VITE_RELEASE', '1');
    const storage = boot('', { [LABS_KEY]: JSON.stringify(loaded) });
    expect(hintSeen('match-controls')).toBe(true);
    expect(hintSeen('other')).toBe(false);
    markHintSeen('other');
    expect(hintSeen('other')).toBe(true);
    expect(JSON.parse(storage.map.get(LABS_KEY)!).hintsSeen).toEqual(['match-controls', 'other']);
  });

  it('boots the game, not #lab or #artlab, and installs no ?e2e hooks', () => {
    for (const [hash, target] of [['#artlab', 'artlab'], ['#lab', 'lab'], ['#lab?seed=4', 'lab'], ['#club', null], ['', null]] as const) {
      expect(devBootTarget(hash, isLabHash)).toBe(target);
    }
    expect(e2eHooksOn('?e2e')).toBe(true);
    expect(e2eHooksOn('?labs=1&e2e=1')).toBe(true);
    expect(e2eHooksOn('')).toBe(false);
    vi.stubEnv('VITE_RELEASE', 'true');
    for (const hash of ['#artlab', '#lab', '#lab?seed=4', '#club', '']) expect(devBootTarget(hash, isLabHash)).toBeNull();
    expect(e2eHooksOn('?e2e')).toBe(false);
    expect(e2eHooksOn('?labs=1&e2e=1')).toBe(false);
  });
});

describe('without the release switch', () => {
  it('keeps today\'s behaviour: ?labs=1, a stored page and a playtest marker all still work', () => {
    vi.stubEnv('VITE_DEV_SETTINGS', '0');
    let storage = boot('?labs=1');
    expect(labsVisible()).toBe(true);
    expect(devSettingsEntryVisible()).toBe(true);
    expect(JSON.parse(storage.map.get(LABS_KEY)!).visible).toBe(true);
    expect(labsBlocksAnalytics()).toBe(true);

    const raw = JSON.stringify(loaded);
    storage = boot('', { [LABS_KEY]: raw });
    expect(labsVisible()).toBe(true);
    expect(testCareer()).toEqual(loaded.testCareer);
    expect(experimentOn('match-controls')).toBe(true);
    expect(overrideOn(OPEN_SCREENS)).toBe(true);
    expect(commentaryMode()).toBe('stock');
    expect(fieldLengthPreference()).toBe(100);
    expect(resolveBootField({ worker: false, stored: raw })).toBe(100);
    expect(developerSession()).not.toBeNull();
    expect(storage.map.get(LABS_KEY)).toBe(raw);
  });
});
