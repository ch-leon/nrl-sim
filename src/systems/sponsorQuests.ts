// src/systems/sponsorQuests.ts — the three sponsor quests, counted (#1018,
// docs/specs/club-loop-stage-3b-sponsors.md, Quests). Pure: each count is written
// into the same state change as the thing counted (a committed fixture result, a
// confirmed outreach day, a settled slot), so it saves or fails with it. Club loop
// careers only; no dice, no deadline, and nothing the match engine reads. A quest
// that is done stays done. Showing and announcing quests is #1023.
import type { GameState } from '../core/state';
import type { CompetitionFixture, CompetitionInstance } from '../data/competition';
import { SPONSOR_QUESTS, sponsorQuestFull, type SponsorQuestId } from '../data/sponsors';
import { clubLoopOn } from './clubLoop';
import { derbyRival } from './derby';
import { isLeagueMatch, ownLeague, ownsFixture, playedResult } from './sponsorFixture';

type QuestState = Pick<GameState, 'clubLoop'>;
type RivalState = Pick<GameState, 'home' | 'league' | 'clubId' | 'season' | 'competitions'>;

/**
 * The derby rival the pizza quest means: the nearest club in the club's own
 * division this season, by `derbyRival`'s rule run over the division's clubs only
 * (the way `generateLeagueObjectives` narrows its field), so it is a club met in
 * the league. Null when the club is in no division, or its own ground or every
 * other ground in the division has no map location. It can change when the club
 * changes division. What the rest of the game calls a derby is `derbyRival`.
 */
export function questDerbyRival(state: RivalState): string | null {
  const field = ownLeague(state)?.entrantIds;
  if (!field) return null;
  return derbyRival({ ...state, league: { ...state.league, clubs: state.league.clubs.filter(c => field.includes(c.id)) } });
}

/** A quest is done once its saved count is full, and stays done. */
export function sponsorQuestDone(state: QuestState, id: SponsorQuestId): boolean {
  return state.clubLoop.sponsors.quests[id] >= sponsorQuestFull(id);
}

/** A quest as its sponsor's row will read it (#1023): what is asked, how far along, and the rival when it is the derby. */
export interface SponsorQuestProgress {
  id: SponsorQuestId;
  name: string;
  count: number;
  target: number;
  done: boolean;
  /** The derby quest only: the club to beat, or null when it asks for league wins instead. */
  rivalId?: string | null;
}

export function sponsorQuestProgress(state: QuestState & RivalState, id: SponsorQuestId): SponsorQuestProgress {
  const quest = SPONSOR_QUESTS[id];
  const done = sponsorQuestDone(state, id);
  const saved = state.clubLoop.sponsors.quests[id];
  if (id !== 'winDerby') return { id, name: quest.name, count: Math.min(saved, quest.target), target: quest.target, done };
  const rivalId = questDerbyRival(state);
  // With a rival the ask is one derby win: league wins banked without one do not show.
  if (rivalId || !quest.noRival) return { id, name: quest.name, count: done ? quest.target : 0, target: quest.target, done, rivalId };
  return { id, name: quest.noRival.name, count: Math.min(saved, quest.noRival.target), target: quest.noRival.target, done, rivalId };
}

function withCount(state: GameState, id: SponsorQuestId, count: number): GameState {
  const sponsors = state.clubLoop.sponsors;
  const next = Math.min(sponsorQuestFull(id), count);
  if (next <= sponsors.quests[id]) return state;
  return { ...state, clubLoop: { ...state.clubLoop, sponsors: { ...sponsors, quests: { ...sponsors.quests, [id]: next } } } };
}

/**
 * The derby quest, for a newly committed fixture (`commitFixtureResult`, the one
 * place a result is seen exactly once). Counts a played league or finals win by
 * the player's club in its own league: over the quest's rival, which completes
 * it; or, for a club with no rival in its division, any such win, three of which
 * complete it. A forfeit or walkover, a trial, a Cup tie, a draw and a loss count
 * nothing.
 */
export function countSponsorQuestFixture(state: GameState, instance: CompetitionInstance, fixture: CompetitionFixture): GameState {
  const result = fixture.result;
  if (!clubLoopOn(state) || sponsorQuestDone(state, 'winDerby') || !ownsFixture(state, fixture)
    || fixture.status !== 'completed' || !result || !playedResult(result) || result.winnerId !== state.clubId
    || instance.id !== ownLeague(state)?.id || !isLeagueMatch(instance, fixture)) return state;
  const rival = questDerbyRival(state);
  if (!rival) return withCount(state, 'winDerby', state.clubLoop.sponsors.quests.winDerby + 1);
  const beaten = fixture.homeId === state.clubId ? fixture.awayId : fixture.homeId;
  return beaten === rival ? withCount(state, 'winDerby', sponsorQuestFull('winDerby')) : state;
}

/** The radio's quest: one more outreach day, counted in the change that confirms the day. */
export function countSponsorQuestOutreach(state: GameState): GameState {
  if (!clubLoopOn(state)) return state;
  return withCount(state, 'outreachDays', state.clubLoop.sponsors.quests.outreachDays + 1);
}

/** The physio's quest: done when a slot settles with a Physio Centre placed (any copy, any level). */
export function settleSponsorQuestSlot(state: GameState): GameState {
  if (!clubLoopOn(state) || !state.facilities.some(f => f.defId === 'physioCentre')) return state;
  return withCount(state, 'physioCentre', sponsorQuestFull('physioCentre'));
}
