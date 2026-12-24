// tests/systems/eventsClubStories.test.ts — the first ten club stories (#942): when each can turn up,
// and that both answers do what the card says.
import { beforeEach, describe, expect, it } from 'vitest';
import { createLegacyGame as createNewGame } from '../helpers/legacyGame';
import { initLeague } from '../../src/systems/fixtures';
import { drawEvent, eventChoiceProblem, isEligible, resolveEvent } from '../../src/systems/events';
import { cardById, type EventCardDef } from '../../src/data/events';
import { EVENT_COMMENTS } from '../../src/ui/coachVoice';
import { getState, type GameState, type PendingEvent } from '../../src/core/state';
import { bus } from '../../src/core/events';
import { EVENTS } from '../../src/config';
import { makeRng } from '../../src/utils/rng';
import type { FacilityDefId } from '../../src/data/facility';

const STORIES = ['twinTrial', 'bestMan', 'cursedJersey', 'luckyBoots', 'seatNumberOne', 'muralMixUp', 'pieTrial',
  'fenceSigns', 'borrowedBoots', 'everybodysTipping'];
const card = (id: string): EventCardDef => cardById(id)!;

beforeEach(() => bus.clear());

const fresh = (): GameState => {
  createNewGame('Test FC', 7);
  initLeague(getState());
  return getState();
};
const withBuilding = (s: GameState, defId: FacilityDefId): GameState =>
  ({ ...s, facilities: [...s.facilities, { id: defId, defId, level: 1, x: 5, y: 5 }] });

/** The club's first `results.length` rounds played out as given, with the next round to come. */
function afterResults(s: GameState, results: ('W' | 'D' | 'L')[]): GameState {
  const fixtures = s.league.fixtures.map(f => {
    const result = results[f.round - 1];
    if (!result || (f.homeId !== s.clubId && f.awayId !== s.clubId)) return f;
    const us = result === 'W' ? 20 : 10;
    const them = result === 'L' ? 20 : 10;
    const home = f.homeId === s.clubId;
    return { ...f, result: { homeScore: home ? us : them, awayScore: home ? them : us } };
  });
  return { ...s, week: results.length, league: { ...s.league, fixtures } };
}

describe('when a story turns up', () => {
  it('waits for the building it is about', () => {
    const s = fresh();
    const bare = { ...s, facilities: [], squad: s.squad.map((p, i) => i === 0 ? { ...p, age: 32 } : p) };
    for (const [id, building] of [['seatNumberOne', 'grandstand'], ['pieTrial', 'canteen']] as const) {
      expect(isEligible(card(id), bare, 5), id).toBe(false);
      expect(isEligible(card(id), withBuilding(bare, building), 5), id).toBe(true);
    }
  });

  it('waits for three straight wins or losses, and a draw or a shorter run is not one', () => {
    const s = fresh();
    const eligible = (results: ('W' | 'D' | 'L')[]) =>
      ['everybodysTipping', 'cursedJersey'].filter(id => isEligible(card(id), afterResults(s, results), 20));
    expect(eligible([])).toEqual([]);
    expect(eligible(['W', 'W'])).toEqual([]);
    expect(eligible(['L', 'W', 'W', 'W'])).toEqual(['everybodysTipping']);
    expect(eligible(['W', 'L', 'L', 'L'])).toEqual(['cursedJersey']);
    expect(eligible(['W', 'D', 'W', 'W'])).toEqual([]);
    expect(eligible(['W', 'W', 'W', 'L'])).toEqual([]);
  });

  it('offers the away-trip stories only before an away match', () => {
    const s = fresh();
    const away = s.league.fixtures.find(f => f.awayId === s.clubId && f.round > 1)!;
    const home = s.league.fixtures.find(f => f.homeId === s.clubId && f.round > 1)!;
    for (const id of ['bestMan', 'borrowedBoots']) {
      expect(isEligible(card(id), { ...s, week: away.round - 1 }, 5), id).toBe(true);
      expect(isEligible(card(id), { ...s, week: home.round - 1 }, 5), id).toBe(false);
    }
  });

  it('asks for an answer before the very next match when the story is about it', () => {
    const s = fresh();
    const away = s.league.fixtures.find(f => f.awayId === s.clubId && f.round > 1)!;
    const only = (id: string): GameState => ({ ...s, week: away.round - 1, eventDeck: { ...s.eventDeck, lastDrawn: 0,
      cooldowns: Object.fromEntries([...STORIES, 'homesick'].filter(other => other !== id).map(other => [other, 9_999])) } });
    const draw = (id: string) => {
      for (let i = 0; i < 2_000; i++) {
        const ev = drawEvent(only(id), 10, makeRng(i));
        if (ev?.cardId === id) return ev;
      }
      throw Error(`${id} was never drawn`);
    };
    expect(draw('borrowedBoots').expiresAt).toBe(11);
    expect(draw('bestMan').expiresAt).toBe(11);
    expect(draw('muralMixUp').expiresAt).toBe(10 + EVENTS.ANSWER_WEEKS);
  });
});

describe('answering a story', () => {
  it.each(STORIES)('%s has two answers that each do something, and a word from Mick', id => {
    const c = card(id);
    expect(EVENT_COMMENTS[id]).toBeTruthy();
    expect(c.choices).toHaveLength(2);
    const s = { ...fresh(), money: 50_000 };
    const who = s.squad[0]!;
    const pending: PendingEvent = { id: `${id}-x`, cardId: id, season: s.season, week: s.week, expiresAt: 9,
      ...(c.subject ? { subjectId: who.id, subjectName: who.name } : {}) };
    const open = { ...s, eventDeck: { ...s.eventDeck, pending: [pending] } };
    c.choices.forEach((choice, i) => {
      expect(choice.effects.length).toBeGreaterThan(0);
      const r = resolveEvent(open, pending.id, i, 5)!;
      expect(r.failed).toBeUndefined();
      expect(r.state.eventDeck.pending).toEqual([]);
      expect(r.news[0]!.text).not.toMatch(/[{}]/);
    });
  });

  it('never leaves a broke club stuck: the default answer costs no cash', () => {
    const broke = { ...fresh(), money: 0 };
    for (const id of STORIES) {
      const c = card(id);
      const ev: PendingEvent = { id, cardId: id, season: 1, week: 1, expiresAt: 9 };
      expect(eventChoiceProblem(broke, ev, c.choices[c.defaultChoice]!.effects), id).toBeUndefined();
    }
  });
});
