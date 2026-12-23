// A career that was here before the paid version keeps the full game when its club is renamed.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DEMO, FIRST_RUN_KEY, RENAME_UNSAVED_TEXT, demoBlocked, isGrandfathered, recordFirstRun, setDemoSlot, __resetDemo,
} from '../../src/commercial/demo';
import { __resetEntitlementService } from '../../src/commercial/entitlements';
import { __setCommercial } from '../../src/commercial/flags';
import { bus } from '../../src/core/events';
import * as saves from '../../src/core/save';
import { createNewGame, getState, setState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import * as portraits from '../../src/art/portrait';
import { initLeague } from '../../src/systems/fixtures';
import { renameClub } from '../../src/systems/rename';
import { closeModal, closeScreen } from '../../src/ui/dom';
import { openKitDesigner } from '../../src/ui/screens/kit';
import { stubDocument, type StubNode } from '../ui/stubDom';
import { stubLocalStorage, type MemStorage } from './memStorage';

let storage: MemStorage;
const record = () => JSON.parse(storage.map.get(FIRST_RUN_KEY)!) as { slots: { slot: number; clubName: string }[] };

/** Kit & colours: type a name and tap Rename. Returns the line under the box. */
function viaKit(name: string): string {
  openKitDesigner();
  const body = document.body as unknown as StubNode;
  const input = body.querySelector('[data-club-rename]')! as StubNode & { value: string };
  input.value = name;
  for (const fn of (input as unknown as { listeners: Record<string, (() => void)[]> }).listeners.input ?? []) fn();
  body.querySelectorAll('button').find((b: StubNode) => b.textContent === 'Rename')!.click();
  return body.querySelector('.nrl-rename-why')?.textContent ?? '';
}

function viaNamesFile(name: string): string {
  const res = renameClub(getState(), getState().clubId, name);
  return saves.applyNamesFile(saves.exportNames({ ...getState(), ...(res.ok ? res.patch : {}) })).text;
}

beforeEach(() => {
  storage = stubLocalStorage();
  __resetEntitlementService();
  __resetDemo();
  bus.clear();
  stubDocument();
  vi.spyOn(saves, 'save').mockImplementation(() => {});
  vi.spyOn(portraits, 'portraitDataUrl').mockReturnValue('');
  vi.spyOn(portraits, 'encodeCanvas').mockReturnValue('');
  createNewGame('Old Mates', 7);
  initLeague(getState());
  setState({ week: DEMO.lastWeek + 3 });
  __setCommercial(true);
  setDemoSlot(1);
});

afterEach(() => {
  closeModal();
  closeScreen();
  setCareerNamespace(null);
  __setCommercial(null);
  __resetEntitlementService();
  __resetDemo();
  bus.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe.each([['Kit & colours', viaKit], ['a names file', viaNamesFile]] as const)('renaming the club through %s', (_how, rename) => {
  it('keeps the full game for a career that was here first, on later visits too', () => {
    recordFirstRun([{ slot: 1, status: 'ok', clubName: 'Old Mates' }]);
    rename('Older Mates');
    expect(getState().clubName).toBe('Older Mates');
    expect(demoBlocked()).toBe(false);
    __resetDemo(); // a later page load reads the record back
    setDemoSlot(1);
    expect(demoBlocked()).toBe(false);
    // An older export of the same career still counts, and the other slots gain nothing.
    expect(isGrandfathered(1, { clubName: 'Old Mates' })).toBe(true);
    expect(isGrandfathered(2, { clubName: 'Older Mates' })).toBe(false);
  });

  it('gives a new career nothing, even under the old name of another slot', () => {
    recordFirstRun([{ slot: 2, status: 'ok', clubName: 'First Mob' }]);
    const before = storage.map.get(FIRST_RUN_KEY);
    rename('First Mob');
    expect(getState().clubName).toBe('First Mob');
    expect(storage.map.get(FIRST_RUN_KEY)).toBe(before);
    expect(demoBlocked()).toBe(true);
  });

  it('leaves the name alone when the record can’t be written', () => {
    recordFirstRun([{ slot: 1, status: 'ok', clubName: 'Old Mates' }]);
    vi.mocked(storage.setItem).mockImplementation(() => { throw new Error('QuotaExceededError'); });
    expect(rename('Older Mates')).toBe(RENAME_UNSAVED_TEXT);
    expect(getState().clubName).toBe('Old Mates');
    expect(demoBlocked()).toBe(false);
  });

  it('writes nothing with the commercial flag off, or inside the finals trial', () => {
    recordFirstRun([{ slot: 1, status: 'ok', clubName: 'Old Mates' }]);
    const before = storage.map.get(FIRST_RUN_KEY);
    setCareerNamespace('nrl-sim-finals:');
    rename('Trial Name');
    setCareerNamespace(null);
    __setCommercial(false);
    rename('Free Name');
    expect(getState().clubName).toBe('Free Name');
    expect(storage.map.get(FIRST_RUN_KEY)).toBe(before);
  });
});

it('a club from Grand Final Week that shares the old name gains nothing by a rename', () => {
  recordFirstRun([{ slot: 1, status: 'ok', clubName: 'Old Mates' }]);
  setState({ prologue: { runId: 'a'.repeat(32), formerClubId: 'rival-reapers', ending: 'champion' } });
  viaKit('Older Mates');
  expect(record().slots).toEqual([{ slot: 1, clubName: 'Old Mates' }]);
  expect(demoBlocked()).toBe(true);
});
