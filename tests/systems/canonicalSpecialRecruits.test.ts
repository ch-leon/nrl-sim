import { afterEach, describe, expect, it, vi } from 'vitest';
import { __setStorage, __unlockSaves, exportSave, importSave, loadSlot, saveIfChanged, setActiveSlot } from '../../src/core/save';
import { getState, loadState, newCardWeek, type GameState, type OfferedCard, type Player } from '../../src/core/state';
import { generatePlayerAround, overallRating, shownStats } from '../../src/data/player';
import { validCatalogueId } from '../../src/data/playerCareer';
import { cardFloor, cardOfferView, discardCard, drawOffer, passCard, plantCard, playCard, playChosenCard, playPickCard, takeCard } from '../../src/systems/cardWeek';
import { grantGear } from '../../src/systems/gear';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { archiveRetirees, validatePlayerPopulation } from '../../src/systems/playerCareer';
import { rolloverRivalPopulationChecked } from '../../src/systems/rivals';
import { makeRng } from '../../src/utils/rng';
import { salaryDemand } from '../../src/systems/cap';
import { selectSpecialRecruitV1 } from '../../src/content/career/specialRecruitProfiles.v1';
import { stubLocalStorage } from '../commercial/memStorage';

function value<T>(result: T | string): T {
  if (typeof result === 'string') throw new Error(result);
  return result;
}

function recruit(card: OfferedCard | undefined) {
  if (card?.kind !== 'player' && card?.kind !== 'dilemma') throw new Error('Expected a recruit');
  return card;
}

afterEach(() => {
  __setStorage(null);
  vi.unstubAllGlobals();
});

const start = () => prepareLeagueCareer({ clubName: 'Special Intake FC', seed: 60, cardWeek: true });

describe('fixed special recruits', () => {
  it('draws the same named stock from distinct career and card streams', async () => {
    const id = 'v1-card-week-offer-stock-centre-32-qsi80-i1';
    const streams = [[1, 31], [2, 11]] as const;
    const draws = await Promise.all(streams.map(async ([seed, stream]) => {
      const state = await prepareLeagueCareer({ clubName: 'Stock test', seed, cardWeek: true });
      const { offer } = drawOffer({ ...state, cardWeek: newCardWeek(Math.imul(seed, 4919) + stream) });
      const card = offer?.cards.find(candidate => (candidate.kind === 'player' || candidate.kind === 'dilemma')
        && candidate.player.catalogueId === id);
      const { name, age, position, stats, ceilings, traits, injuryRisk } = recruit(card).player;
      return { name, age, position, stats, ceilings, traits, injuryRisk };
    }));
    expect(draws[0]).toMatchObject({ name: 'Levi Faleolo', age: 32, position: 'centre' });
    expect(draws[1]).toEqual(draws[0]);
  });

  it('reserves fixed generated faces while waiting and moves the reservation to the hand', async () => {
    const state = await start();
    const first = value(plantCard({ ...state, money: 10_000_000 }, 'propSigning'));
    const offered = recruit(first.cardWeek?.offers[0]?.cards[0]);
    const key = offered.player.catalogueId;
    expect(key).toMatch(/^v1-card-week-offer-/);
    expect(overallRating(offered.player)).toBeGreaterThan(cardFloor(state.squad, offered.player.position));
    expect(first.playerPopulation.catalogue?.admittedIds).not.toContain(key);
    const imported = importSave(exportSave(first));
    expect(imported.ok).toBe(true);
    if (!imported.ok) throw new Error(imported.message);
    expect(imported.state.cardWeek?.offers).toEqual(first.cardWeek?.offers);
    const held = value(takeCard(imported.state, 0));
    expect(held.cardWeek?.hand.slice(-1)[0]?.offered).toEqual(offered);
    const discarded = value(discardCard(held, held.cardWeek!.hand.length - 1));
    expect(discarded.playerPopulation.catalogue?.admittedIds).not.toContain(key);
    const played = value(playPickCard(first, 0));
    expect(played.joined).toMatchObject({ catalogueId: key, name: offered.player.name });
    expect(played.state.playerPopulation.catalogue?.admittedIds.filter(id => id === key)).toHaveLength(1);
    expect(validatePlayerPopulation(played.state)).toBeNull();
  });

  it('keeps a reoffered held recruit tied to the same person when the original is played', async () => {
    const state = { ...await start(), money: 10_000_000 };
    const first = value(plantCard(state, 'propSigning'));
    const held = value(takeCard(first, 0));
    const alias = value(plantCard(held, 'propSigning'));
    const original = recruit(held.cardWeek!.hand.slice(-1)[0]?.offered);
    expect(original.player.catalogueId).toBeTruthy();
    expect(recruit(alias.cardWeek?.offers[0]?.cards[0]).player).toEqual(original.player);
    const played = value(playCard(alias, alias.cardWeek!.hand.length - 1));
    expect(played.joined?.catalogueId).toBe(original.player.catalogueId);
    expect(recruit(played.state.cardWeek?.offers[0]?.cards[0]).player.id).toBe(played.joined?.id);
    expect(validatePlayerPopulation(played.state)).toBeNull();
    expect(value(passCard(played.state)).playerPopulation.catalogue?.admittedIds).toContain(original.player.catalogueId);
  });

  it('releases a declined pick without admitting or spending for its recruit', async () => {
    const state = await start();
    const offered = value(plantCard(state, 'propSigning'));
    const person = recruit(offered.cardWeek!.offers[0]?.cards[0]).player;
    const passed = value(passCard(offered));
    const again = value(plantCard({ ...passed, cardWeek: { ...passed.cardWeek!, rng: state.cardWeek!.rng } }, 'propSigning'));
    expect(recruit(again.cardWeek!.offers[0]?.cards[0]).player).toEqual(person);
    expect(passed.money).toBe(state.money);
    expect(passed.playerPopulation).toBe(state.playerPopulation);
  });

  it('returns a released player’s gear in memory and in the same saved signing', async () => {
    __setStorage(stubLocalStorage()); __unlockSaves(); setActiveSlot(1);
    const state = grantGear({ ...await start(), money: 10_000_000 }, 'whiteBoots', 'micksInvitational').state;
    const target = state.squad[0]!;
    state.clubLoop.gear.worn.whiteBoots = { playerId: target.id, season: state.season, elapsedIntervals: 0 };
    const offered = value(plantCard(state, 'propSigning'));
    const card = recruit(offered.cardWeek!.offers[0]?.cards[0]);
    Object.assign(card, { replacesId: target.id, replacesName: target.name });
    loadState(offered);
    expect(playChosenCard('pick', 0).ok).toBe(true);
    expect(getState().clubLoop.gear.worn.whiteBoots).toBeUndefined();
    expect(getState().clubLoop.gear.owned).toHaveLength(1);
    const saved = loadSlot(1);
    expect(saved.status).toBe('ok');
    if (saved.status === 'ok') expect(saved.state.clubLoop.gear).toEqual(getState().clubLoop.gear);
  });

  it('keeps the offer and cash after a failed save and admits once on retry', async () => {
    const storage = stubLocalStorage();
    __setStorage(storage); __unlockSaves(); setActiveSlot(1);
    const before = value(plantCard({ ...await start(), money: 10_000_000 }, 'propSigning'));
    const key = recruit(before.cardWeek!.offers[0]?.cards[0]).player.catalogueId;
    const grant = before.cardWeek!.offers[0]?.grant;
    loadState(before);
    expect(saveIfChanged(before, true)).toBe(true);
    const original = new Map(storage.map);
    vi.mocked(storage.setItem).mockImplementationOnce(() => { throw Error('quota'); });
    expect(playChosenCard('pick', 0, undefined, grant)).toMatchObject({ ok: false, reason: expect.stringMatching(/could not be saved/) });
    expect(getState()).toEqual(before);
    expect(storage.map).toEqual(original);
    expect(playChosenCard('pick', 0, undefined, grant).ok).toBe(true);
    const after = getState();
    const once = after.playerPopulation.catalogue?.admittedIds.filter(id => id === key);
    expect(once).toHaveLength(1);
    expect(after.money).toBeLessThan(before.money);
    const restored = loadSlot(1);
    expect(restored.status).toBe('ok');
    if (restored.status !== 'ok') throw new Error('The signed recruit did not reload');
    expect(restored.state.money).toBe(after.money);
    expect(restored.state.playerPopulation.catalogue?.admittedIds).toContain(key);
    expect(playChosenCard('pick', 0, undefined, grant).ok).toBe(false);
    expect(getState()).toEqual(after);
  });

  it('does not play the next card when a match-pick confirmation is replayed', async () => {
    __setStorage(stubLocalStorage()); __unlockSaves(); setActiveSlot(1);
    const base = await start();
    const cw = { ...base.cardWeek!, starterLeft: 0, owed: 1, grants: 1 };
    const initial = value(plantCard({ ...base, money: 10_000_000 }, 'propSigning'));
    const card = recruit(initial.cardWeek!.offers[0]?.cards[0]);
    const seeded = { ...initial, cardWeek: { ...cw, offers: [{ season: 1, week: 1, grant: 1, kind: 'match' as const,
      keptCardIds: [], cards: [card, { cardId: 'cashInjection', kind: 'cash' as const }] }] } };
    loadState(seeded);
    const face = cardOfferView(seeded, 1).cards[0]!;
    expect(playChosenCard('pick', face.index, undefined, 1, face.selectionKey).ok).toBe(true);
    const signed = getState();
    expect(signed.cardWeek?.offers[0]?.keptCardIds).toContain('propSigning');
    expect(playChosenCard('pick', face.index, undefined, 1, face.selectionKey)).toMatchObject({ ok: false });
    expect(getState()).toBe(signed);
  });

  it('rejects a forged second reservation with the same key on another card', async () => {
    const offered = value(plantCard(await start(), 'propSigning'));
    const cw = offered.cardWeek!;
    const card = recruit(cw.offers[0]?.cards[0]);
    const fake: OfferedCard = { ...card, cardId: 'hookerSigning' };
    const tampered = { ...offered, cardWeek: { ...cw,
      offers: cw.offers.map((pick, i) => i !== 0 ? pick : { ...pick, cards: [card, fake] }) } };
    expect(validatePlayerPopulation(tampered)).toMatch(/duplicate card recruit reservation/i);
    expect(importSave(exportSave(tampered)).ok).toBe(false);
  });

  it('never regenerates a signed card recruit after retirement', async () => {
    const state = { ...await start(), money: 10_000_000 };
    const signed = value(playPickCard(value(plantCard(state, 'propSigning')), 0));
    const player = signed.joined!;
    const retired = archiveRetirees({ ...signed.state, squad: signed.state.squad.filter(p => p.id !== player.id) }, [player], signed.state);
    const recast = value(plantCard({ ...retired, cardWeek: { ...retired.cardWeek!, rng: state.cardWeek!.rng } }, 'propSigning'));
    expect(recruit(recast.cardWeek!.offers[0]?.cards[0]).player.catalogueId).not.toBe(player.catalogueId);
    expect(recast.playerPopulation.catalogue?.admittedIds).toContain(player.catalogueId);
  });

  it('keeps late elite offers at the capped target spread and supports repeated draws', () => {
    const rng = makeRng(1152);
    const used = new Set<string>();
    const names = new Set<string>();
    for (let i = 0; i < 250; i++) {
      const reference = generatePlayerAround(rng, 99, { position: 'halfback' });
      const person = selectSpecialRecruitV1(reference, 'card-week-offer', 99, 1152, used, names);
      expect(used.has(person.catalogueId)).toBe(false);
      expect(overallRating(person)).toBe(overallRating(reference));
      expect(person.stats.footyIQ).toBe(reference.stats.footyIQ);
      expect(shownStats(person.position).every(stat => person.stats[stat] >= 93 && person.stats[stat] <= 100)).toBe(true);
      expect(salaryDemand(person)).toBe(salaryDemand(reference));
      used.add(person.catalogueId);
      names.add(person.name);
    }
  });

  it('keeps even crowded replacement profiles within the save key limit', () => {
    const original = generatePlayerAround(makeRng(573), 99, { age: 31, position: 'five-eighth' });
    const sample: Player = { ...original, traits: [
      { id: 'playmaker', level: 1 }, { id: 'bigBoot', level: 1 }, { id: 'veteran', level: 1 },
      { id: 'razzleDazzle', level: 1 }, { id: 'hothead', level: 1 },
    ] };
    const keys = new Set<string>();
    for (let i = 0; i < 48; i++) {
      const candidate = selectSpecialRecruitV1(sample, 'card-week-replacement', 99, 573, keys, new Set());
      expect(validCatalogueId(candidate.catalogueId)).toBe(true);
      keys.add(candidate.catalogueId);
    }
    expect(keys.size).toBe(48);
  });

  it('moves the actual rival and admits one same-position fixed replacement', async () => {
    const state = { ...await start(), money: 10_000_000 };
    const club = state.league.clubs.find(c => c.squad && c.squad.some(p => overallRating(p) > cardFloor(state.squad, p.position) + 10))!;
    const original = club.squad!.find(p => overallRating(p) > cardFloor(state.squad, p.position) + 10)!;
    const player = { ...original, career: { games: 12, tries: 4, tackles: 21, lineBreaks: 2 }, xp: 30 };
    const clubs = state.league.clubs.map(c => c !== club ? c : { ...c, squad: c.squad!.map(p => p === original ? player : p) });
    const card: OfferedCard = { cardId: `steal-player:${player.position}:${player.id}`, kind: 'player', player,
      fromClubId: club.id, salary: salaryDemand(player) };
    const cw = state.cardWeek!;
    const from = { ...state, league: { ...state.league, clubs }, cardWeek: { ...cw,
      offers: cw.offers.map((offer, i) => i === 0 ? { ...offer, cards: [card] } : offer) } };
    const result = value(playPickCard(from, 0));
    expect(result.joined).toMatchObject({ id: player.id, catalogueId: player.catalogueId, career: player.career, xp: player.xp });
    const squad = result.state.league.clubs.find(c => c.id === club.id)!.squad!;
    expect(squad.some(p => p.id === player.id)).toBe(false);
    const replacement = squad.find(p => p.catalogueId?.startsWith('v1-card-week-replacement-'));
    expect(replacement?.position).toBe(player.position);
    expect(result.state.playerPopulation.catalogue?.admittedIds).toContain(replacement?.catalogueId);
    expect(validatePlayerPopulation(result.state)).toBeNull();
  });

  it('admits the same emergency scholarship after an unchanged preview and keeps its low ceilings', async () => {
    const startState = await start();
    const target = startState.league.clubs.find(c => c.squad?.length)!;
    const altered: GameState = {
      ...startState, season: 2, week: 1, freeAgents: [],
      playerPopulation: { ...startState.playerPopulation, shortlistIds: [] },
      league: { ...startState.league, clubs: startState.league.clubs.map(c => c !== target ? c : {
        ...c, cash: 0, squad: c.squad!.slice(0, 12).map((p, i) => ({ ...p, age: i === 0 ? 40 : 26, deal: { salary: 1_000, startSeason: 1, endSeason: 3 } })),
      }) },
    };
    const result = rolloverRivalPopulationChecked(altered, makeRng(91));
    if (!result.ok) throw new Error(result.error);
    const scholarship = result.state.league.clubs.find(c => c.id === target.id)?.squad?.find(p => p.emergencyDealEndSeason === 2);
    expect(scholarship?.catalogueId).toMatch(/^v1-emergency-/);
    expect(scholarship!.age).toBeGreaterThanOrEqual(17);
    expect(scholarship!.age).toBeLessThanOrEqual(19);
    expect(Object.values(scholarship!.ceilings)).toEqual([45, 45, 45, 45]);
    expect(result.state.playerPopulation.catalogue?.admittedIds).toContain(scholarship?.catalogueId);
    expect(rolloverRivalPopulationChecked(altered, makeRng(91))).toEqual(result);
    expect(validatePlayerPopulation(result.state)).toBeNull();
  });
});
