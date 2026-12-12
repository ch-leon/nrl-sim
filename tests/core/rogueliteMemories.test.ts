import { afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { bus, type Events } from '../../src/core/events';
import { __setStorage, __unlockSaves, importSave, installImportedSave, retryPendingLeagueSave, saveIfChanged, setActiveSlot } from '../../src/core/save';
import { getState, loadState, setState, type GameState } from '../../src/core/state';
import { advanceWeek, clearHeldWeek, clearSeasonHooks, clearTickHooks, failedIntervalProblem, weekHeld } from '../../src/core/time';
import { setCareerNamespace } from '../../src/core/storage/local';
import { ACADEMY_CLUB_KEY, DEV_TEST_PREFIX, ROGUELITE_CARD_PREFIX, ROGUELITE_MEMORY_KEY, slotKey } from '../../src/core/storageKeys';
import { clearRecruitMemories, memoryTrial, recruitMemory, MEMORY_LIMIT } from '../../src/core/rogueliteMemories';
import { cardOfferView, plantCard, playPickCard } from '../../src/systems/cardWeek';
import { registerFixturesSystem } from '../../src/systems/fixtures';
import { signPlayer } from '../../src/systems/freeagency';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { placeAt } from '../../src/systems/lineup';
import { registerPlayerMatchSystem } from '../../src/systems/matchday';
import { discoveredFreeAgents } from '../../src/systems/playerCareer';
import { cardFacts } from '../../src/ui/cardWeek';
import { closeModal, closeScreen } from '../../src/ui/dom';
import { openInPlaySheet } from '../../src/ui/screens/cards';
import { openPlayerPage } from '../../src/ui/screens/player';
import { stubLocalStorage, type MemStorage } from '../commercial/memStorage';
import { academySeasonFixture } from '../helpers/academyCareer';
import { StubNode, stubDocument } from '../ui/stubDom';

const trial = '?labs=1&memoryTrial=1';
const key = ROGUELITE_MEMORY_KEY;
const note = 'Started a League final for you in a previous career.';
const body = () => document.body as unknown as StubNode;
let storage: MemStorage;
let earlier: GameState, later: GameState;
let id: string;

async function career(seed: number, startingClub: 'local' | 'academy' = 'local') {
  const state = await prepareLeagueCareer({ seed, clubName: 'Private Coach Name', roguelite: true, startingClub });
  state.roguelite!.opening.confirmed = true;
  const preview = previewLeagueEntry(state, state.competitions!.world!.profile.startingDivisionId);
  if (!preview.ok) throw new Error(preview.message);
  const started = acceptLeagueEntry(state, preview.preview);
  if (!started.ok) throw new Error(started.message);
  return started.state;
}

beforeAll(async () => {
  earlier = await career(574);
  later = await career(575, 'academy');
  const common = discoveredFreeAgents(later).find(p => earlier.freeAgents.some(a => a.catalogueId === p.catalogueId));
  if (!common) throw new Error('Expected a returning free agent');
  id = common.catalogueId!;
});

beforeEach(() => {
  stubDocument();
  vi.stubGlobal('location', { search: trial });
  storage = stubLocalStorage();
  __setStorage(storage);
  __unlockSaves();
  setActiveSlot(1);
});

afterEach(() => {
  closeModal(); closeScreen(); clearHeldWeek(); clearTickHooks(); clearSeasonHooks(); bus.clear();
  setCareerNamespace(null); __setStorage(null); vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.unstubAllEnvs();
});

function reload(state: GameState): GameState {
  const read = importSave(JSON.stringify(state));
  if (!read.ok) throw new Error(read.message);
  return read.state;
}

function atFinal() {
  const state = structuredClone(earlier);
  loadState(state);
  const agent = state.freeAgents.find(p => p.catalogueId === id)!;
  expect(signPlayer(state, agent.id)).toMatchObject({ ok: true });
  const lineup = placeAt(getState().lineup, { kind: 'starter', slot: 1 }, agent.id);
  setState({ lineup });
  const final = reload(academySeasonFixture(getState(), true, 6, 'semi-final'));
  loadState(final);
  expect(saveIfChanged(final, true)).toBe(true);
  registerFixturesSystem(); registerPlayerMatchSystem();
  return final;
}

function kickOff() {
  let start: Events['match:started'] | undefined;
  const off = bus.on('match:started', m => { start = m; });
  advanceWeek();
  off();
  expect(failedIntervalProblem()).toBeNull();
  if (!start) throw new Error('Expected a League semi-final');
  return start;
}

function finish(start: Events['match:started']) {
  bus.emit('match:finished', { fixture: start.fixture, result: {
    homeScore: 24, awayScore: 0, events: [], injuries: [], weather: 'clear', momentumTimeline: [],
    stats: { possession: [50, 50], tackles: [0, 0], errors: [0, 0], tries: [0, 0] },
  } });
  expect(weekHeld()).toBe(false);
  expect(failedIntervalProblem()).toBeNull();
}

it('remembers a real final starter only after a durable result and shows just one true line on the returning recruit', () => {
  const final = atFinal();
  const start = kickOff();
  expect(start.fixture.stageId).toBe('finals');
  expect(storage.getItem(key)).toBeNull();
  finish(start);
  expect(storage.getItem(slotKey(1))).toBe(JSON.stringify(getState()));
  const history = storage.getItem(key)!;
  expect(history).toContain(id);
  expect(history).not.toContain(final.clubName);
  for (const player of final.squad) {
    expect(history).not.toContain(player.name);
    if (final.lineup.bench.includes(player.id)) expect(history).not.toContain(player.catalogueId);
  }
  const writes = () => storage.writes.filter(k => k === key).length;
  expect(writes()).toBe(1);
  finish(start);
  expect(saveIfChanged(getState())).toBe(true);
  loadState(reload(getState()));
  expect(saveIfChanged(getState())).toBe(true);
  expect(writes()).toBe(1);
  setActiveSlot(2);
  const incoming = reload(later);
  loadState(incoming);
  const player = discoveredFreeAgents(incoming).find(p => p.catalogueId === id)!;
  expect(recruitMemory(incoming, player)).toBe(note);
  expect(recruitMemory(incoming, { ...player, catalogueId: 'v1-unresolved-007' })).toBeUndefined();
  const namesake = incoming.freeAgents.find(p => p.id !== player.id)!;
  expect(recruitMemory(incoming, { ...namesake, name: player.name })).toBeUndefined();
  openPlayerPage(player, { kind: 'freeAgent' });
  expect(body().querySelectorAll('[data-recruit-memory]')).toHaveLength(1);
  expect(body().words()).toContain(note);
  expect(getState()).toEqual(incoming);
});

it.each(['fullbackSigning', 'specialist:sweeper'])('recognises the same %s recruit with a different in-career ID', cardId => {
  const offered = plantCard(earlier, cardId);
  if (typeof offered === 'string') throw new Error(offered);
  const face = offered.cardWeek!.offers[0]!.cards[0]!;
  if (face.kind !== 'player') throw new Error('Expected a fixed recruit');
  const signed = playPickCard(offered, 0);
  if (typeof signed === 'string') throw new Error(signed);
  const recruit = signed.joined!;
  expect(recruit.id).not.toEqual(face.player.id);
  expect(recruit.catalogueId).toEqual(face.player.catalogueId);
  signed.state.lineup = placeAt(signed.state.lineup, { kind: 'starter', slot: 0 }, recruit.id);
  const final = reload(academySeasonFixture(signed.state, true, 6, 'semi-final'));
  loadState(final);
  registerFixturesSystem(); registerPlayerMatchSystem();
  finish(kickOff());
  expect(storage.getItem(key)).toContain(recruit.catalogueId);
  setActiveSlot(2);
  const other = plantCard(later, cardId);
  if (typeof other === 'string') throw new Error(other);
  // Replay the same stock face. A fixed specialist should already be the same person.
  if (cardId === 'fullbackSigning') other.cardWeek!.offers[0]!.cards[0] = structuredClone(face);
  else expect(other.cardWeek!.offers[0]!.cards[0]).toMatchObject({ player: face.player });
  const incoming = reload(other);
  loadState(incoming);
  const [preview] = cardOfferView(incoming).cards;
  expect(preview!.recruitMemory).toBe(note);
  expect((cardFacts(preview!) as unknown as StubNode).words().split(note)).toHaveLength(2);
  const before = playPickCard(incoming, 0);
  const bytes = JSON.stringify(incoming);
  expect(clearRecruitMemories(incoming)).toBe(true);
  expect(cardOfferView(incoming).cards[0]!.recruitMemory).toBeUndefined();
  expect(playPickCard(incoming, 0)).toEqual(before);
  expect(JSON.stringify(incoming)).toEqual(bytes);
});

it('refuses to bank a failed career write and remembers the actual starters once when the save succeeds', () => {
  atFinal();
  const start = kickOff();
  const write = vi.mocked(storage.setItem).getMockImplementation()!;
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.mocked(storage.setItem).mockImplementation((k, value) => {
    if (k === slotKey(1)) throw new Error('Storage full');
    write(k, value);
  });
  finish(start);
  expect(storage.getItem(key)).toBeNull();
  vi.mocked(storage.setItem).mockImplementation(write);
  expect(retryPendingLeagueSave()).toBeNull();
  expect(saveIfChanged(getState())).toBe(true);
  expect(storage.getItem(key)).toContain(id);
  expect(storage.writes.filter(k => k === key)).toHaveLength(1);
});

it('never blocks career saves, unlocks or signings if the optional profile fails, is damaged or is new', () => {
  atFinal();
  const start = kickOff();
  const put = vi.mocked(storage.setItem).getMockImplementation()!;
  vi.mocked(storage.setItem).mockImplementation((k, value) => {
    if (k === key) throw new Error('Unwritable profile');
    put(k, value);
  });
  finish(start);
  expect(storage.getItem(slotKey(1))).toBe(JSON.stringify(getState()));
  expect(storage.getItem(key)).toBeNull();
  const incoming = reload(later);
  loadState(incoming);
  const player = incoming.freeAgents.find(p => p.catalogueId === id)!;
  expect(recruitMemory(incoming, player)).toBeUndefined();
  for (const bad of ['{bad', 'null', '[{}]', JSON.stringify(Array(MEMORY_LIMIT + 1).fill({ player: id, career: 574 }))]) {
    storage.map.set(key, bad);
    expect(recruitMemory(incoming, player)).toBeUndefined();
  }
  vi.spyOn(storage, 'getItem').mockImplementation(k => {
    if (k === key) throw new Error('Blocked');
    return storage.map.get(k) ?? null;
  });
  expect(recruitMemory(incoming, player)).toBeUndefined();
  expect(clearRecruitMemories(incoming)).toBe(false);
});

it('requires an opted-in ordinary versioned Roguelite for reads, clearing and display, even when the player ID matches', async () => {
  storage.map.set(key, JSON.stringify([{ player: id, career: 574 }]));
  const read = vi.spyOn(storage, 'getItem');
  const incoming = reload(later);
  const player = incoming.freeAgents.find(p => p.catalogueId === id)!;
  loadState(incoming);
  expect(memoryTrial(incoming)).toBe(true);
  expect(recruitMemory(incoming, player)).toBe(note);
  const { roguelite: _rogue, ...ordinary } = incoming;
  const { cardWeek: _cards, ...management } = ordinary;
  const legacy = structuredClone(incoming);
  delete legacy.roguelite!.deckVersion;
  const weekly = { ...incoming, roguelite: { ...incoming.roguelite!, weeklyChallenge: {} } };
  const pinned = await prepareLeagueCareer({ clubName: 'Pinned', seed: 574, roguelite: true, pinnedPlaytest: true });
  const mick = await prepareLeagueCareer({ clubName: 'Silver City', seed: 574, roguelite: true, mickPreset: 'thin' });
  read.mockClear();
  vi.stubEnv('VITE_RELEASE', '1');
  expect(memoryTrial(incoming)).toBe(false);
  expect(recruitMemory(incoming, player)).toBeUndefined();
  expect(clearRecruitMemories(incoming)).toBe(false);
  vi.stubEnv('VITE_RELEASE', '0');
  for (const other of [ordinary, management, legacy, weekly, pinned, mick]) {
    setActiveSlot(2);
    loadState(other);
    expect(memoryTrial(other)).toBe(false);
    expect(recruitMemory(other, player)).toBeUndefined();
    expect(clearRecruitMemories(other)).toBe(false);
    if ('cardWeek' in other && other.cardWeek) {
      openInPlaySheet();
      expect(body().querySelector('[data-clear-recruit-memories]')).toBeNull();
      closeScreen();
    }
  }
  loadState(incoming);
  setCareerNamespace(DEV_TEST_PREFIX);
  expect(recruitMemory(incoming, player)).toBeUndefined();
  expect(clearRecruitMemories(incoming)).toBe(false);
  setCareerNamespace(null);
  for (const search of ['', '?labs=1', '?memoryTrial=1']) {
    vi.stubGlobal('location', { search });
    expect(recruitMemory(incoming, player)).toBeUndefined();
  }
  expect(read.mock.calls.some(([k]) => k === key)).toBe(false);
  expect(storage.writes).not.toContain(key);
});

it('keeps both ordinary Card Week and a Roguelite walkover out of history', () => {
  const final = atFinal();
  const { roguelite: _rogue, ...ordinary } = final;
  setActiveSlot(2);
  loadState(ordinary);
  finish(kickOff());
  expect(storage.getItem(key)).toBeNull();
  setActiveSlot(1);
  loadState({ ...final, squad: final.squad.map(p => ({ ...p, injuredWeeks: 5 })) });
  advanceWeek();
  expect(weekHeld()).toBe(false);
  expect(failedIntervalProblem()).toBeNull();
  expect(storage.getItem(key)).toBeNull();
});

it('keeps the record bounded, ignores duplicate imports and cannot resurrect erased facts from a saved score', () => {
  const old = Array.from({ length: MEMORY_LIMIT }, (_, i) => ({ player: id, career: i + 1 }));
  storage.map.set(key, JSON.stringify(old));
  const state = atFinal();
  const library = ROGUELITE_CARD_PREFIX + 'cash';
  storage.map.set(library, '1');
  storage.map.set(ACADEMY_CLUB_KEY, '1');
  finish(kickOff());
  const rows = JSON.parse(storage.getItem(key)!);
  expect(rows).toHaveLength(MEMORY_LIMIT);
  expect(rows).toContainEqual({ player: id, career: state.competitions!.leagueCareer!.scheduleSeed });
  const result = storage.getItem(slotKey(1))!;
  expect(installImportedSave(result, 3).ok).toBe(true);
  expect(installImportedSave(result, 3).ok).toBe(true);
  expect(storage.writes.filter(k => k === key)).toHaveLength(1);
  setActiveSlot(2);
  const incoming = reload(later);
  loadState(incoming);
  openInPlaySheet();
  const first = body().querySelector('[data-clear-recruit-memories]')!;
  first.click();
  expect(storage.getItem(key)).not.toBeNull();
  setActiveSlot(3);
  first.click();
  expect(storage.getItem(key)).not.toBeNull();
  closeScreen();
  setActiveSlot(2);
  openInPlaySheet();
  const clear = body().querySelector('[data-clear-recruit-memories]')!;
  clear.click(); clear.click();
  expect(storage.getItem(key)).toBeNull();
  expect(storage.getItem(library)).toBe('1');
  expect(storage.getItem(ACADEMY_CLUB_KEY)).toBe('1');
  expect(getState()).toBe(incoming);
  expect(installImportedSave(result, 3).ok).toBe(true);
  expect(storage.getItem(key)).toBeNull();
});
