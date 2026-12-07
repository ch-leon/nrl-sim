import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_FIELD_LENGTH, FIELD_LENGTHS, isFieldLength, fieldWorkerName, fieldFromWorkerName } from '../../src/labs/fieldLength';
import { __setLabs, readLabs, fieldLengthPreference, setFieldLengthPreference, setTestCareer, turnAllOff } from '../../src/labs/flags';
import { resolveBootField } from '../../src/match/fieldSettings';

describe('field experiment settings', () => {
  it('accepts exactly the three physical sizes, defaulting legacy and invalid settings to 80m', () => {
    expect(FIELD_LENGTHS).toEqual([100, 80, 60]);
    expect(DEFAULT_FIELD_LENGTH).toBe(80);
    for (const x of ['80', 0, 70, null, undefined, Infinity]) expect(isFieldLength(x)).toBe(false);
    for (const x of FIELD_LENGTHS) expect(isFieldLength(x)).toBe(true);
    for (const fieldLength of [undefined, '80', '100', 70, null]) {
      __setLabs({ visible: true, on: {}, hintsSeen: [], fieldLength } as never);
      expect(fieldLengthPreference()).toBe(80);
    }
    __setLabs(null);
  });
  it('keeps field length browser-local, visible in parsed settings and resettable', () => {
    for (const fieldLength of [100, 60] as const) {
      const state = { visible: true, on: {}, hintsSeen: [], fieldLength };
      expect(readLabs(JSON.stringify(state))).toEqual(state);
      __setLabs(state);
      expect(fieldLengthPreference()).toBe(fieldLength);
      turnAllOff();
      expect(fieldLengthPreference()).toBe(80);
    }
    __setLabs(null);
  });
  it('migrates settings stored under the old 100m default: absent reads as 80m, a stored 80m or 60m keeps working', () => {
    // Before 7 Dec 2026 the default was 100m and was left out of storage; 80m and 60m were stored.
    const old = { visible: true, on: {}, hintsSeen: [] };
    expect(readLabs(JSON.stringify(old)).fieldLength).toBeUndefined();
    expect(resolveBootField({ worker: false, stored: JSON.stringify(old) })).toBe(80);
    __setLabs(old);
    expect(fieldLengthPreference()).toBe(80);
    const old80 = { ...old, fieldLength: 80 as const };
    // 80m is the default now, so it reads back as absent and still plays on 80m.
    expect(readLabs(JSON.stringify(old80)).fieldLength).toBeUndefined();
    expect(resolveBootField({ worker: false, stored: JSON.stringify(old80) })).toBe(80);
    __setLabs(old80);
    expect(fieldLengthPreference()).toBe(80);
    const old60 = { ...old, fieldLength: 60 as const };
    expect(readLabs(JSON.stringify(old60)).fieldLength).toBe(60);
    expect(resolveBootField({ worker: false, stored: JSON.stringify(old60) })).toBe(60);
    __setLabs(old60);
    expect(fieldLengthPreference()).toBe(60);
    __setLabs(null);
  });
  it('stores an explicit 100m choice and keeps it, and leaves the 80m default out', () => {
    const memory = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value) });
    try {
      __setLabs({ visible: true, on: {}, hintsSeen: [] });
      expect(setFieldLengthPreference(100)).toBe(true);
      const raw = memory.get('nrl-sim-labs')!;
      expect(JSON.parse(raw).fieldLength).toBe(100);
      expect(readLabs(raw).fieldLength).toBe(100);
      expect(resolveBootField({ worker: false, stored: raw })).toBe(100);
      expect(fieldLengthPreference()).toBe(100);
      expect(setFieldLengthPreference(80)).toBe(true);
      expect(JSON.parse(memory.get('nrl-sim-labs')!).fieldLength).toBeUndefined();
      expect(fieldLengthPreference()).toBe(80);
    } finally { __setLabs(null); vi.unstubAllGlobals(); }
  });
  it('refuses an unpersisted setting instead of pretending it applied', () => {
    __setLabs({ visible: true, on: {}, hintsSeen: [] });
    expect(setFieldLengthPreference(60)).toBe(false); // Node has no browser storage.
    expect(setFieldLengthPreference(100)).toBe(false);
    expect(fieldLengthPreference()).toBe(80);
    __setLabs(null);
  });
  it('freezes the same validated choice for the page and every worker type', () => {
    for (const choice of [100, 60] as const) {
      const stored = JSON.stringify({ visible: true, on: {}, hintsSeen: [], fieldLength: choice });
      expect(resolveBootField({ worker: false, stored })).toBe(choice);
      const hidden = stored.replace('true', 'false');
      try {
        vi.stubEnv('VITE_DEV_SETTINGS', '0');
        expect(resolveBootField({ worker: false, stored: hidden })).toBe(80);
      } finally { vi.unstubAllEnvs(); }
      expect(resolveBootField({ worker: false, stored: hidden })).toBe(choice);
      for (const length of FIELD_LENGTHS) for (const name of ['match-skip', 'match-background', 'match-replay', 'match-art']) {
        const configured = fieldWorkerName(name, length);
        expect(resolveBootField({ worker: true, workerName: configured, stored })).toBe(length);
        expect(fieldFromWorkerName(configured)).toBe(length);
        expect(configured).toBe(length === 80 ? name : `${name}--field-${length}`);
      }
      expect(resolveBootField({ worker: true, stored })).toBe(80);
    }
    expect(fieldFromWorkerName('match-art--field-70')).toBe(80);
    expect(fieldFromWorkerName('unrelated--field-100')).toBe(80);
    expect(fieldFromWorkerName('match-skip--field-80')).toBe(80);
  });
  it('supports a visible playtest career even when the ordinary developer-page flag is off', () => {
    for (const fieldLength of [100, 60] as const) {
      const settings = { visible: false, on: {}, hintsSeen: [], fieldLength,
        testCareer: { preset: 'block-play' as const, fresh: false, from: 1 } };
      __setLabs(settings);
      expect(fieldLengthPreference()).toBe(fieldLength);
      expect(resolveBootField({ worker: false, stored: JSON.stringify(settings) })).toBe(fieldLength);
    }
    __setLabs(null);
  });
  it('removes the stored choice on reset, so reopening Experiments starts at 80m', () => {
    const memory = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value) });
    try {
      for (const choice of [100, 60] as const) {
        __setLabs({ visible: true, on: {}, hintsSeen: [] });
        expect(setFieldLengthPreference(choice)).toBe(true);
        turnAllOff();
        const raw = memory.get('nrl-sim-labs')!;
        expect(readLabs(raw).fieldLength).toBeUndefined();
        const reopened = { ...JSON.parse(raw), visible: true };
        expect(resolveBootField({ worker: false, stored: JSON.stringify(reopened) })).toBe(80);
      }
    } finally { __setLabs(null); vi.unstubAllGlobals(); }
  });
  it('does not revive a hidden playtest field after returning to a normal career', () => {
    const memory = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value) });
    try {
      __setLabs({ visible: false, on: {}, hintsSeen: [], fieldLength: 60,
        testCareer: { preset: 'block-play', fresh: false, from: 1 } });
      expect(setTestCareer(null)).toBe(true);
      const stored = readLabs(memory.get('nrl-sim-labs'));
      expect(stored.fieldLength).toBeUndefined();
      expect(resolveBootField({ worker: false, stored: JSON.stringify({ ...stored, visible: true }) })).toBe(80);
    } finally { __setLabs(null); vi.unstubAllGlobals(); }
  });
});
