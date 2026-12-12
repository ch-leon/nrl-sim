import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { preparePack } from '../../src/content';
import { bus } from '../../src/core/events';
import { __setStorage, __unlockSaves, exportSave, importSave, loadCareer, saveIfChanged, setActiveSlot } from '../../src/core/save';
import { getState, loadState, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { TRAINING_CARDS } from '../../src/data/cards';
import { cardFor } from '../../src/data/rogueliteDeck';
import { cardOfferView, cardWeekTick, passCard, plantCard, rerollCard, rerollCost, takeCard } from '../../src/systems/cardWeek';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { canScout, cancelScout, confirmScout, previewScout } from '../../src/systems/rogueliteScouting';
import { stubLocalStorage } from '../commercial/memStorage';
import { findMatchPick, firstRound, league, TRIAL_URL, weeks } from '../helpers/rogueliteScouting';

let settled: GameState;
let storage: ReturnType<typeof stubLocalStorage>;
beforeAll(async () => {
  __setStorage(stubLocalStorage());
  __unlockSaves();
  settled = firstRound(await league());
  clearHeldWeek(); clearTickHooks(); clearSeasonHooks(); bus.clear();
}, 60_000);

beforeEach(() => {
  storage = stubLocalStorage();
  __setStorage(storage); __unlockSaves(); setActiveSlot(1);
  vi.stubGlobal('location', { search: TRIAL_URL });
});

afterEach(() => {
  setCareerNamespace(null); bus.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); __setStorage(null);
});

function value<T>(result: T | string): T {
  if (typeof result === 'string') throw new Error(result);
  return result;
}

function playWeek(state: GameState, round: number, forfeit = false): GameState {
  const s = structuredClone(state);
  const week = weeks(s)[round - 1]!;
  s.week = week;
  for (const instance of s.competitions!.instances) {
    if (instance.definition.format.kind !== 'league') continue;
    for (const f of instance.fixtures) {
      if (f.slot !== week || (f.homeId !== s.clubId && f.awayId !== s.clubId)) continue;
      f.status = 'completed';
      f.result = { homeScore: 8, awayScore: 2, winnerId: f.homeId, decider: forfeit ? 'forfeit' : 'score' };
    }
  }
  return cardWeekTick(s);
}

describe('the opt-in targeted scout redraw', () => {
  it.each(['position', 'rarity'] as const)('keeps %s, saves one debit and leaves the other cards and streams alone', filter => {
    const { state, offer, index } = findMatchPick(settled);
    loadState(state);
    const card = offer.cards[index]!;
    if (card.kind !== 'player') throw new Error('No recruit');
    expect(canScout(state, offer, index)).toBe(true);
    const original = cardFor(state, card.cardId)!;
    const saved = importSave(exportSave(state));
    if (!saved.ok) throw new Error(saved.message);
    expect(saved.state.cardWeek!.offers[0]!.scoutFixtureId).toBe(offer.scoutFixtureId);
    const preview = previewScout(offer, index)!;
    expect(preview).toMatchObject({ name: card.player.name, fee: 1500, nextFee: 3000, cashLeft: state.money - 1500 });
    expect(preview.problems[filter]).toBeNull();
    const result = confirmScout(preview, filter);
    if (!result.ok) throw new Error(result.reason);
    const next = getState();
    const changed = next.cardWeek!.offers[0]!;
    const replacement = changed.cards[index]!;
    if (replacement.kind !== 'player') throw new Error('No replacement');
    const def = cardFor(next, replacement.cardId)!;
    expect(def.kind).toBe('player');
    expect(replacement.player.id).not.toBe(card.player.id);
    expect(offer.cards.map(c => c.cardId)).not.toContain(replacement.cardId);
    if (filter === 'position') expect(replacement.player.position).toBe(card.player.position);
    else expect(def.tier).toBe(original.tier);
    expect(result.outcome).toContain(replacement.player.name);
    expect(changed).toEqual({ ...offer, cards: offer.cards.map((c, i) => i === index ? replacement : c) });
    expect(cardOfferView(next).keepsLeft).toBe(2);
    expect(next.roguelite!.scoutUsed).toBe(true);
    expect(next.money).toBe(state.money - 1500);
    expect(next.cardWeek!.rng).not.toBe(state.cardWeek!.rng);
    expect(next.rngSeed).toBe(state.rngSeed);
    expect(next.eventDeck).toEqual(state.eventDeck);
    expect(next.playerPopulation).toBe(state.playerPopulation);
    expect(rerollCost(next)).toBe(3000);
    expect(confirmScout(preview, filter).ok).toBe(false);
    expect(getState()).toBe(next);
    const loaded = loadCareer(1);
    if (loaded.status !== 'ok') throw new Error(loaded.status);
    loadState(loaded.state);
    expect(loaded.state.roguelite!.scoutUsed).toBe(true);
    expect(previewScout(loaded.state.cardWeek!.offers[0]!, index)).toBeUndefined();
    expect(loaded.state.cardWeek!.offers[0]).toEqual(changed);
    const keep = value(takeCard(loaded.state, index, offer.grant));
    expect(keep.cardWeek!.hand[0]!.offered).toEqual(replacement);
    expect(cardOfferView(keep).keepsLeft).toBe(1);
    const full = value(rerollCard(keep));
    expect(full.money).toBe(next.money - 3000);
    expect(rerollCost(full)).toBe(4500);
  });
});

describe('scout trial constraints', () => {
  it('leaves the final keep, a staff slot and another waiting offer untouched', () => {
    const { state, offer, index } = findMatchPick(settled, c => c.cardId.startsWith('specialist:'));
    const staffPick = TRAINING_CARDS.find(def => !offer.cards.some(card => card.cardId === def.id))!;
    const pinned = { kind: 'training', cardId: staffPick.id, staffSource: 'assistantCoach' } as const;
    const marked = (index + 1) % offer.cards.length;
    const take = (index + 2) % offer.cards.length;
    offer.cards[marked] = pinned;
    const half = value(takeCard(state, take));
    const waiting = playWeek(half, 2);
    const [first, second] = waiting.cardWeek!.offers;
    const left = first!.cards.findIndex(c => c.cardId === offer.cards[index]!.cardId);
    expect(cardOfferView(waiting, first!.grant).keepsLeft).toBe(1);
    expect(canScout(waiting, first!, first!.cards.findIndex(c => !!c.staffSource))).toBe(false);
    loadState(waiting);
    const preview = previewScout(first!, left)!;
    expect(confirmScout(preview, 'rarity').ok).toBe(true);
    const changed = getState();
    expect(changed.cardWeek!.offers[1]).toBe(second);
    const swapped = changed.cardWeek!.offers[0]!;
    expect(swapped.keptCardIds).toEqual(first!.keptCardIds);
    expect(swapped.cards).toContainEqual(pinned);
    expect(swapped.cards.map(c => c.cardId)).not.toContain(offer.cards[take]!.cardId);
    expect(cardOfferView(changed, swapped.grant).keepsLeft).toBe(1);
    const final = value(takeCard(changed, left, first!.grant));
    expect(final.cardWeek!.offers).toEqual([second]);
    expect(final.cardWeek!.hand).toHaveLength(2);
  });

  it('charges the current full reroll price and starts the next week at the base price', () => {
    const { state, offer, index } = findMatchPick(settled);
    state.cardWeek!.rerolls = { season: state.season, week: state.week, count: 2 };
    loadState(state);
    const trial = previewScout(offer, index)!;
    expect(trial).toMatchObject({ fee: 4500, nextFee: 6000 });
    expect(confirmScout(trial, 'position').ok).toBe(true);
    expect(getState().money).toBe(state.money - 4500);
    expect(rerollCost(getState())).toBe(6000);
    expect(rerollCost({ ...getState(), week: state.week + 1 })).toBe(1500);
  });

  it('cancels, refuses unaffordable draws and disables an empty position pool without spending or releasing', () => {
    const { state, offer, index } = findMatchPick(settled);
    loadState(state);
    const trial = previewScout(offer, index)!;
    cancelScout(trial);
    expect(confirmScout(trial, 'position').ok).toBe(false);
    expect(getState()).toBe(state);
    const poor = { ...state, money: 1499 };
    loadState(poor);
    const short = previewScout(offer, index)!;
    expect(short.problems.position).toMatch(/cannot afford/);
    expect(short.problems.rarity).toMatch(/cannot afford/);
    expect(confirmScout(short, 'rarity').ok).toBe(false);
    expect(getState()).toBe(poor);
    const card = offer.cards[index]!;
    if (card.kind !== 'player') throw new Error('Expected recruit');
    const star = { speed: 99, handling: 99, strength: 99, kicking: 99, footyIQ: 99, stamina: 99 };
    const strong = { ...state, squad: state.squad.map(p => p.position === card.player.position ? { ...p, stats: star } : p) };
    loadState(strong);
    const empty = previewScout(offer, index)!;
    expect(empty.problems.position).toContain('No other eligible');
    expect(confirmScout(empty, 'position').ok).toBe(false);
    expect(getState()).toBe(strong);
    expect(storage.writes).toEqual([]);
  });

  it('retains bytes, reservations, cash, allowance and RNG after a rejected storage write', () => {
    const { state, offer, index } = findMatchPick(settled);
    loadState(state);
    expect(saveIfChanged(state, true)).toBe(true);
    const prior = JSON.stringify(state);
    const before = new Map(storage.map);
    const preview = previewScout(offer, index)!;
    const money = vi.fn();
    bus.on('money:changed', money);
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.mocked(storage.setItem).mockImplementationOnce(() => { throw new Error('quota'); });
    expect(confirmScout(preview, 'rarity')).toMatchObject({ ok: false, reason: expect.stringMatching(/save/) });
    expect(getState()).toBe(state);
    expect(JSON.stringify(state)).toBe(prior);
    expect(storage.map).toEqual(before);
    expect(money).not.toHaveBeenCalled();
    expect(previewScout(offer, index)).toEqual(preview);
  });

  it('rejects stale confirmations across reroll, expiration, import, new game and slot switches', async () => {
    const { state, offer, index } = findMatchPick(settled);
    const other = await prepareLeagueCareer({ clubName: 'Ordinary', seed: 574, cardWeek: true });
    const expired = playWeek(playWeek(playWeek(state, 2), 3), 4);
    expect(expired.cardWeek!.offers.some(o => o.grant === offer.grant)).toBe(false);
    for (const changed of [value(rerollCard(state)), expired, value(passCard(state)), structuredClone(state), other]) {
      loadState(state);
      const preview = previewScout(offer, index)!;
      loadState(changed);
      expect(confirmScout(preview, 'position').ok).toBe(false);
      expect(previewScout(offer, index)).toBeUndefined();
      expect(getState()).toBe(changed);
    }
    loadState(state);
    const first = previewScout(offer, index)!;
    setActiveSlot(2);
    expect(confirmScout(first, 'position').ok).toBe(false);
    loadState(other);
    setActiveSlot(1);
    loadState(state);
    expect(confirmScout(first, 'rarity').ok).toBe(false);
    expect(storage.writes).toEqual([]);
    expect(confirmScout(previewScout(offer, index)!, 'rarity').ok).toBe(true);
    const fresh = findMatchPick(settled);
    loadState(fresh.state);
    expect(canScout(fresh.state, fresh.offer, fresh.index)).toBe(true);
  });

  it('excludes forced cards, upgrades, missing grant evidence, Decrees, forfeits and the sixth match', () => {
    const { state, offer, index } = findMatchPick(settled);
    const forced = value(plantCard(state, 'cashInjection'));
    expect(forced.cardWeek!.offers[0]!.scoutFixtureId).toBeUndefined();
    const held = value(takeCard(state, index));
    const duplicate = { ...state, cardWeek: { ...state.cardWeek!, hand: held.cardWeek!.hand } };
    expect(canScout(duplicate, offer, index)).toBe(false);
    const noProof = structuredClone(state);
    delete noProof.cardWeek!.offers[0]!.scoutFixtureId;
    expect(canScout(noProof, noProof.cardWeek!.offers[0]!, index)).toBe(false);
    expect(playWeek(state, 2, true).cardWeek!.offers.slice(-1)[0]!.scoutFixtureId).toBeUndefined();
    let next = state;
    for (let i = 2; i <= 6; i++) {
      next = playWeek(next, i);
      const last = next.cardWeek!.offers.slice(-1)[0]!;
      expect(last.kind).toBe(i === 5 ? 'decree' : 'match');
      expect(!!last.scoutFixtureId).toBe(i < 5);
    }
    expect(canScout({ ...state, season: 2 }, offer, index)).toBe(false);
  });

  it('rejects invalid pending evidence and edited use receipts on import and before writing', () => {
    const { state, offer, index } = findMatchPick(settled);
    const original = offer.scoutFixtureId!;
    offer.scoutFixtureId = 'unearned';
    expect(importSave(exportSave(state)).ok).toBe(false);
    expect(saveIfChanged(state, true)).toBe(false);
    offer.scoutFixtureId = original;
    const forged = { ...state, roguelite: { ...state.roguelite!, scoutUsed: true as const } };
    expect(importSave(exportSave(forged)).ok).toBe(false);
    expect(saveIfChanged(forged, true)).toBe(false);
    expect(storage.writes).toEqual([]);
    loadState(state);
    expect(confirmScout(previewScout(offer, index)!, 'position').ok).toBe(true);
    const used = structuredClone(getState());
    const writes = [...storage.writes];
    delete used.roguelite!.scoutUsed;
    expect(importSave(exportSave(used)).ok).toBe(false);
    expect(saveIfChanged(used, true)).toBe(false);
    expect(storage.writes).toEqual(writes);
  });

  it('changes no draw or RNG when the URL is absent, incomplete or rejected by release and isolated builds', () => {
    const { state, offer, index } = findMatchPick(settled);
    const original = structuredClone(state);
    delete original.cardWeek!.offers[0]!.scoutFixtureId;
    for (const search of ['', '?labs=1', '?scoutTrial=1']) {
      vi.stubGlobal('location', { search });
      expect(findMatchPick(settled).state).toEqual(original);
      expect(canScout(state, offer, index)).toBe(false);
    }
    vi.stubGlobal('location', { search: TRIAL_URL });
    vi.stubEnv('VITE_RELEASE', '1');
    expect(findMatchPick(settled).state).toEqual(original);
    vi.stubEnv('VITE_RELEASE', '0');
    setCareerNamespace('playtest:');
    expect(findMatchPick(settled).state).toEqual(original);
    setCareerNamespace(null);
    expect(storage.writes).toEqual([]);
  });

  it('accepts an Academy grant and leaves ordinary Card Week, old careers, Silver City and management out', async () => {
    await preparePack('uk');
    const academy = playWeek(await league('academy'), 1);
    expect(academy.cardWeek!.offers[0]!.scoutFixtureId).toBeTruthy();
    const { state, offer, index } = findMatchPick(settled);
    const old = structuredClone(state);
    delete old.roguelite!.deckVersion;
    const { roguelite: _career, ...regular } = state;
    const { cardWeek: _cw, ...management } = regular;
    for (const excluded of [old, regular, management, { ...state, pack: 'uk' },
      ...await Promise.all((['thin', 'ready'] as const).map(mickPreset =>
        prepareLeagueCareer({ clubName: 'Silver City', seed: 574, roguelite: true, mickPreset })))]) {
      expect(canScout(excluded, offer, index)).toBe(false);
      loadState(excluded);
      expect(previewScout(offer, index)).toBeUndefined();
    }
    expect(storage.writes).toEqual([]);
  });
});
