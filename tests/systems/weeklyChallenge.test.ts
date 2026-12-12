import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { memoryTrial } from '../../src/core/rogueliteMemories';
import { reconcileRogueliteLibrary, reconcileRogueliteProfile } from '../../src/core/rogueliteProfile';
import { __setStorage, __unlockSaves, importSave, installImportedSave, loadSlot, saveIfChanged, setActiveSlot, writeSlot } from '../../src/core/save';
import { loadState, type GameState } from '../../src/core/state';
import { ACADEMY_CLUB_KEY, ACADEMY_PIN_KEY, ROGUELITE_CARD_PREFIX, slotKey } from '../../src/core/storageKeys';
import { CARDS } from '../../src/data/cards';
import { positionLabel } from '../../src/data/player';
import { deckCards, deckVersion, hasVersionedDeck, LATEST_DECK_VERSION } from '../../src/data/rogueliteDeck';
import { comparableWeek, weeklyCode, weeklyKey, weeklyOpeningId } from '../../src/data/weeklyChallenge';
import { __setLabs } from '../../src/labs/flags';
import { drawOffer, openingCardAction } from '../../src/systems/cardWeek';
import { closeLeagueSeason } from '../../src/systems/leagueCareer';
import { prepareLeagueCareer, startLeagueCareer, type LeagueCareerOptions } from '../../src/systems/leagueCareerSetup';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { openingRecord } from '../../src/systems/perfectStart';
import { scoutTrialOn } from '../../src/systems/scoutTrial';
import { ownLeague, ownsFixture } from '../../src/systems/sponsorFixture';
import { weeklyComparison } from '../../src/systems/weeklyChallenge';
import { closeModal, dialogOpen } from '../../src/ui/dom';
import { createHud } from '../../src/ui/hud';
import { showTitleFlow } from '../../src/ui/title';
import { stubLocalStorage, type MemStorage } from '../commercial/memStorage';
import { academySeasonFixture } from '../helpers/academyCareer';
import { StubNode, stubDocument } from '../ui/stubDom';

const request: LeagueCareerOptions = {
  seed: 1278, clubName: 'Personal Club', coachName: 'Secret Coach', roguelite: true,
  startingClub: 'local', weeklyChallenge: true, difficulty: 'hard', openAll: true,
};
let storage: MemStorage;
function profile(initial: Record<string, string> = {}) {
  storage = stubLocalStorage(initial);
  __setStorage(storage);
  __unlockSaves();
  setActiveSlot(1);
}
beforeEach(() => {
  profile();
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-13T23:59:59Z'));
});
afterEach(() => {
  bus.clear();
  __setLabs(null);
  __setStorage(null);
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function enter(base: GameState): GameState {
  const opening = base.roguelite!.opening;
  opening.confirmed = true;
  opening.remaining = opening.pack.map(c => c.cardId);
  const preview = previewLeagueEntry(base, 'au-local');
  if (!preview.ok) throw Error(preview.message);
  const start = acceptLeagueEntry(base, preview.preview);
  if (!start.ok) throw Error(start.message);
  return start.state;
}
function outcome<T>(value: T | string): T {
  if (typeof value === 'string') throw Error(value);
  return value;
}
function reload(state: GameState): GameState {
  const loaded = importSave(JSON.stringify(state));
  if (!loaded.ok) throw Error(loaded.message);
  return loaded.state;
}
function drawSequence(state: GameState) {
  const draws = [];
  for (let i = 0; i < 6; i++) {
    const draw = drawOffer(state);
    draws.push(draw);
    state = { ...state, cardWeek: { ...state.cardWeek!, rng: draw.rng } };
  }
  return draws;
}

it('gives different profiles one seeded Local squad, opening, schedule and card stream', async () => {
  const fresh = await prepareLeagueCareer(request);
  profile({ [ACADEMY_CLUB_KEY]: '1', [ACADEMY_PIN_KEY]: '1',
    ...Object.fromEntries(CARDS.map(c => [ROGUELITE_CARD_PREFIX + c.id, '1'])) });
  const reads = vi.spyOn(storage, 'getItem');
  const full = await prepareLeagueCareer({ ...request, seed: 12345, clubName: 'Other', difficulty: 'easy', openAll: false });
  expect(full).toEqual(fresh);
  expect(full.settings.difficulty).toBe('normal');
  expect(full.roguelite!.opening.pack).toHaveLength(8);
  expect(full.roguelite!.opening.library).toEqual([]);
  expect(hasVersionedDeck(full)).toBe(false);
  expect(deckCards(deckVersion(full), 'match')).toEqual(CARDS.filter(c => c.weight));
  expect(comparableWeek(full)).toBe(true);
  expect(weeklyOpeningId(full)).toBe(full.roguelite!.weeklyChallenge!.openingId);
  expect(weeklyOpeningId({ ...full, money: full.money + 1 })).not.toBe(weeklyOpeningId(full));
  const player = full.roguelite!.opening.pack.find(c => c.kind === 'player')!;
  const a = enter(fresh);
  const b = enter(full);
  const seed = a.rngSeed;
  expect(drawSequence(a)).toEqual(drawSequence(b));
  const signed = outcome(openingCardAction(a, player.cardId, 'play')).state;
  const same = outcome(openingCardAction(b, player.cardId, 'play')).state;
  const declined = outcome(openingCardAction(b, player.cardId, 'discard')).state;
  expect(signed.squad.length).toBeGreaterThan(declined.squad.length);
  expect(drawSequence(signed)).toEqual(drawSequence(same));
  expect(signed.rngSeed).toBe(seed);
  expect(reads.mock.calls.filter(([key]) => key.includes('roguelite'))).toEqual([]);
  expect(storage.writes.filter(key => key.includes('roguelite'))).toEqual([]);
});

it('isolates weekly saves even when every personal trial is on or a write tries to add the expanded deck', async () => {
  vi.stubGlobal('location', { search: '?labs=1&weeklyTrial=1&memoryTrial=1&scoutTrial=1&derbyTrial=warning,cover,recap' });
  const personal = enter(await prepareLeagueCareer({ seed: 28, clubName: 'Personal', roguelite: true }));
  expect([hasVersionedDeck(personal), memoryTrial(personal), scoutTrialOn(personal)]).toEqual([true, true, true]);
  const weekly = reload(enter(await prepareLeagueCareer(request)));
  expect([hasVersionedDeck(weekly), memoryTrial(weekly), scoutTrialOn(weekly)]).toEqual([false, false, false]);
  const forged = { ...weekly, roguelite: { ...weekly.roguelite!, deckVersion: LATEST_DECK_VERSION } };
  expect(hasVersionedDeck(forged)).toBe(false);
  expect(importSave(JSON.stringify(forged)).ok).toBe(false);
  expect(writeSlot(1, forged)).toBe(false);
  expect(storage.getItem(slotKey(1))).toBeNull();
  expect(writeSlot(1, weekly)).toBe(true);
  expect(loadSlot(1).status).toBe('ok');
});

it('allows an existing week to resume on release but never creates a trial, even with a stale setup action', async () => {
  const weekly = enter(await prepareLeagueCareer(request));
  const normal = enter(await prepareLeagueCareer({ seed: 28, clubName: 'Personal', roguelite: true }));
  vi.stubGlobal('location', { search: '?labs=1&weeklyTrial=1&memoryTrial=1&scoutTrial=1' });
  vi.stubEnv('VITE_RELEASE', '1');
  expect(await startLeagueCareer(request)).toMatchObject({ ok: false });
  expect(storage.getItem(slotKey(1))).toBeNull();
  expect([hasVersionedDeck(normal), memoryTrial(normal), scoutTrialOn(normal)]).toEqual([true, false, false]);
  expect(reload(weekly).roguelite!.weeklyChallenge).toEqual(weekly.roguelite!.weeklyChallenge);
  expect(writeSlot(1, weekly)).toBe(true);
  expect(loadSlot(1).status).toBe('ok');
});

it('keeps Sunday saves on their original week across Monday UTC and refuses incompatible comparisons', async () => {
  const current = enter(await prepareLeagueCareer(request));
  const identity = current.roguelite!.weeklyChallenge!;
  expect(identity.week).toBe('2026-12-07');
  expect(weeklyKey(new Date('2027-01-03T23:59:59Z'))).toBe('2026-12-28');
  vi.setSystemTime(new Date('2026-12-14T00:00:00Z'));
  const next = await prepareLeagueCareer(request);
  expect(next.roguelite!.weeklyChallenge!.week).toBe('2026-12-14');
  expect(next.roguelite!.opening.pack).not.toEqual(current.roguelite!.opening.pack);
  expect(reload(current).roguelite!.weeklyChallenge).toEqual(identity);
  expect(drawSequence(reload(current))).toEqual(drawSequence(current));
  const finished = academySeasonFixture(current);
  expect(weeklyComparison(reload(finished))).toContain(weeklyCode(identity));
  for (const key of ['rules', 'catalogue', 'deck'] as const) {
    const other = reload({ ...finished, roguelite: { ...finished.roguelite!, weeklyChallenge: { ...identity, [key]: 99 } } });
    expect(comparableWeek(other)).toBe(false);
    expect(weeklyComparison(other)).toBeUndefined();
  }
  for (const changed of [
    { weeklyChallenge: { ...identity, week: '2026-12-11' } },
    { weeklyChallenge: next.roguelite!.weeklyChallenge }, { deckVersion: 0 }, { startingClub: 'academy' },
    { opening: { ...current.roguelite!.opening, library: next.roguelite!.opening.pack } },
  ]) expect(importSave(JSON.stringify({ ...current, roguelite: { ...current.roguelite!, ...changed } })).ok).toBe(false);
});

it('can only start in an empty slot and never banks a weekly reward, even after a qualifying season', async () => {
  const normal = await prepareLeagueCareer({ seed: 11, clubName: 'Personal', roguelite: true });
  expect(writeSlot(1, normal)).toBe(true);
  const bytes = storage.getItem(slotKey(1))!;
  expect(await startLeagueCareer(request, { slot: 1, expectedOriginal: bytes })).toMatchObject({ ok: false, message: /empty slot/ });
  expect(await startLeagueCareer(request)).toMatchObject({ ok: false });
  setActiveSlot(2);
  const started = await startLeagueCareer(request);
  if (!started.ok) throw Error(started.message);
  expect(installImportedSave(JSON.stringify(started.state), 1)).toMatchObject({ ok: false, message: /empty slot/ });
  expect(writeSlot(1, started.state, bytes)).toBe(false);
  setActiveSlot(1);
  expect(saveIfChanged(started.state)).toBe(false);
  setActiveSlot(2);
  expect(saveIfChanged(normal)).toBe(false);
  const closed = closeLeagueSeason(academySeasonFixture(enter(started.state)));
  expect(closed.roguelite!.libraryEarned).toBeUndefined();
  expect(closed.history[0]?.review?.academy).toBeUndefined();
  loadState(closed);
  expect(saveIfChanged(closed, true)).toBe(true);
  expect(loadSlot(2).status).toBe('ok');
  expect(reconcileRogueliteProfile(closed, storage)).toBe(true);
  expect(reconcileRogueliteLibrary({ ...closed.roguelite!, libraryEarned: true }, storage)).toBe(true);
  expect(storage.writes.filter(key => key.includes('roguelite'))).toEqual([]);
  expect(storage.getItem(slotKey(1))).toBe(bytes);
  expect(weeklyComparison(normal)).toBeUndefined();
});

it('rejects non-Local, ordinary and pinned starts before creating or writing a shared challenge', async () => {
  for (const change of [
    { roguelite: false, cardWeek: true }, { roguelite: false }, { startingClub: 'academy' }, { mickPreset: 'ready' },
    { pinnedPlaytest: true }, { pack: 'uk' }, { deckVersionForQA: 0 },
  ] satisfies Partial<LeagueCareerOptions>[]) {
    expect(await startLeagueCareer({ ...request, ...change })).toMatchObject({ ok: false });
    expect(storage.getItem(slotKey(1))).toBeNull();
  }
});

it('requires trial setup, explicit Roguelite and a Local tap, then enters through the dedicated button only', async () => {
  stubDocument();
  __setLabs({ visible: true, on: { 'card-week': true }, hintsSeen: [] });
  const setup = (search: string) => {
    vi.stubGlobal('location', { search });
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    root.querySelector('[data-nrl-next]')!.click();
    const local = root.querySelector('[data-starting-local]')!;
    const roguelite = root.querySelector('[data-nrl-roguelite]')!;
    root.querySelector('[data-nrl-mick-preset]')!.value = 'local';
    const weekly = () => root.querySelector('[data-start-weekly]');
    local.click();
    expect(weekly()).toBeNull();
    roguelite.checked = true;
    expect(weekly()).toBeNull();
    local.click();
    return { choice, weekly, roguelite, root };
  };
  const off = setup('?labs=1');
  expect(off.weekly()).toBeNull();
  const on = setup('?labs=1&weeklyTrial=1');
  on.roguelite.checked = false;
  on.weekly()!.click();
  on.roguelite.checked = true;
  on.root.querySelector('[data-nrl-start]')!.click();
  expect((await on.choice).weeklyChallenge).toBeUndefined();
  const trial = setup('?labs=1&weeklyTrial=1');
  trial.weekly()!.click();
  expect(await trial.choice).toMatchObject({ weeklyChallenge: true, roguelite: true, startingClub: 'local',
    destination: { slot: 1, expectedOriginal: null } });
});

it('previews only the public record and actual signings, works offline, and rejects stale copy buttons', async () => {
  stubDocument();
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { onLine: false, clipboard: { writeText } });
  const state = enter(await prepareLeagueCareer(request));
  const player = state.roguelite!.opening.pack.find(c => c.kind === 'player')!;
  const signed = outcome(openingCardAction(state, player.cardId, 'play')).state;
  expect(weeklyComparison(signed)).toBeUndefined();
  const fifth = ownLeague(signed)!.fixtures.filter(f => ownsFixture(signed, f))[4]!;
  const finished = reload(academySeasonFixture(signed));
  expect(openingRecord(finished)?.fixtureIds[4]).toBe(fifth.id);
  finished.clubName = 'Personal Club';
  finished.coachName = 'Secret Coach';
  const real = finished.squad.find(p => finished.cardWeek!.cardPlayers.includes(p.id))!;
  real.name = 'Private Name';
  const message = weeklyComparison(finished)!;
  expect(message).toBe(`Weekly challenge · ${weeklyCode(finished.roguelite!.weeklyChallenge!)}\nFirst 5 League games · W5 L0 D0\nSignings · W1 ${positionLabel(real.position)}`);
  loadState(finished);
  const hud = createHud({ onEvents: () => {} });
  const body = document.body as unknown as StubNode;
  const view = () => body.querySelector('[data-weekly-view]')!;
  const copy = () => body.querySelector('[data-weekly-copy]')!;
  try {
    expect(body.querySelector('[data-opening-record]')).toBeNull();
    view().click();
    expect(body.querySelector('[data-weekly-preview]')!.value).toBe(message);
    const stale = copy();
    body.all().find(el => el.tagName === 'BUTTON' && el.textContent === 'Cancel')!.click();
    stale.click();
    expect(writeText).not.toHaveBeenCalled();
    view().click();
    copy().click();
    expect(writeText.mock.calls).toEqual([[message]]);
    closeModal();
    vi.stubGlobal('navigator', { onLine: false });
    view().click();
    copy().click();
    expect(body.words()).toContain('Copy the selected text');
    const old = copy();
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    setActiveSlot(2);
    loadState(await prepareLeagueCareer({ seed: 1, clubName: 'Local', cardWeek: true }));
    expect(dialogOpen()).toBe(false);
    expect(body.querySelector('[data-weekly-challenge]')).toBeNull();
    old.click();
    expect(writeText).toHaveBeenCalledOnce();
    setActiveSlot(1);
    loadState({ ...finished, roguelite: { ...finished.roguelite!, weeklyChallenge: { ...finished.roguelite!.weeklyChallenge!, rules: 99 } } });
    expect(body.words()).toContain('comparison is unavailable');
    expect(view()).toBeNull();
  } finally { closeModal(); hud.destroy(); }
});
