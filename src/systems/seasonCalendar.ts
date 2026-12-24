// The weeks a League season's fixture list leaves out (#578): rest weeks, cup dates, finals
// still to earn, and the camps and contests with their entry weeks. Read from the saved
// calendar and the existing offers and bookings; it never books, enters or saves anything.
import type { GameState } from '../core/state';
import { CHALLENGE_EDITIONS } from '../data/individualChallengeRules';
import { challengeFixture } from '../data/individualChallenges';
import { CAMP_RULES, openingCampFixture, supportedCampCalendar } from '../data/playerAssignments';
import { challengeQualified, closedDerbyCamp, currentIndividualChallenge } from './individualChallenges';
import { leagueFinalsRound, remainingLeagueFixtures, type LeagueSeasonView } from './leagueSeasonView';
import { isOpenCupInstance, openCupByes } from './openCup';

export interface CalendarNote {
  slot: number;
  /** 'week' fills a week with no club match; 'event' sits beside whatever else is on. */
  kind: 'week' | 'event';
  title: string;
  detail: string;
}

type Week = Pick<CalendarNote, 'title' | 'detail'>;

const cupRound = (round: number, rounds: number): string =>
  ['final', 'semi-final', 'quarter-final'][rounds - round] ?? `round ${round}`;

/** What an Open Cup date holds for the club, when it has no tie drawn on it. */
function cupWeek(state: GameState, slot: number): Week | undefined {
  const offer = state.competitions?.openCupEntry?.current;
  if (!offer || offer.season !== state.season) return;
  const index = offer.dates.indexOf(slot);
  if (index < 0 || offer.choice === 'decline' || offer.withdrawal) return;
  const title = `Open Cup ${cupRound(index + 1, offer.dates.length)}`;
  if (offer.lifecycle === 'open') return { title, detail: offer.choice === 'enter' ? 'Draw to come' : 'If you enter' };
  const cup = state.competitions?.instances.find(i => i.id === offer.instanceId || i.season === state.season && isOpenCupInstance(i));
  if (!cup || !cup.entrantIds.includes(state.clubId) || !['scheduled', 'active'].includes(cup.status)) return;
  const ties = cup.fixtures.filter(f => f.homeId === state.clubId || f.awayId === state.clubId);
  if (ties.some(f => f.result && f.result.winnerId !== state.clubId)) return;
  const openingRound = Math.min(...cup.fixtures.map(f => f.round));
  if (index + 1 < openingRound) return;
  if (index + 1 === openingRound && openCupByes(cup).includes(state.clubId)) return { title, detail: 'Bye' };
  return { title, detail: 'If you get through' };
}

/** A finals date before the club has a match on it: still to earn, or gone. */
function finalsWeek(view: LeagueSeasonView, slot: number): Week | undefined {
  const { instance, clubId } = view;
  for (const stage of instance.definition.stages) {
    const index = stage.kind === 'knockout' ? stage.slotIds?.indexOf(slot) ?? -1 : -1;
    const final = index < 0 ? undefined : leagueFinalsRound(instance, { stageId: stage.id, round: index + 1 });
    if (!final) continue;
    const drawn = instance.fixtures.filter(f => instance.definition.stages.some(s => s.id === f.stageId && s.kind === 'knockout'));
    const own = drawn.filter(f => f.homeId === clubId || f.awayId === clubId);
    const out = own.some(f => f.result && f.result.winnerId !== clubId)
      || !own.length && drawn.length > 0 && !remainingLeagueFixtures(view).length;
    if (out) return;
    const first = stage === instance.definition.stages.find(s => s.kind === 'knockout') && index === 0;
    return { title: final.name, detail: first ? `Top ${view.finalsSize}` : 'If you win through' };
  }
  return undefined;
}

/** Entry weeks and trips still ahead, and the trips already booked. */
function eventNotes(state: GameState): CalendarNote[] {
  const c = state.competitions!;
  if (!supportedCampCalendar(c, state.pack ?? 'au')) return [];
  const notes: CalendarNote[] = [];
  const add = (slot: number, title: string, detail: string): void => {
    if (slot >= state.week) notes.push({ slot, kind: 'event', title, detail });
  };

  const camp = c.assignments?.find(r => r.season === state.season && r.clubId === state.clubId);
  if (camp?.booking && (camp.status === 'booked' || camp.status === 'away')) {
    add(CAMP_RULES.departureWeek, CAMP_RULES.title, `${camp.booking.participantName} away · back Week ${CAMP_RULES.returnWeek}`);
  } else if ((!camp || camp.status === 'available') && openingCampFixture(c, state.season, state.clubId)?.fixture.status === 'scheduled') {
    add(CAMP_RULES.closesWeek, `${CAMP_RULES.title} entry`, `Player away Week ${CAMP_RULES.departureWeek}`);
  }

  const closed = closedDerbyCamp(state);
  for (const ed of Object.values(CHALLENGE_EDITIONS)) {
    const record = currentIndividualChallenge(state, ed.id);
    if (record && ['booked', 'coaching', 'ready-for-interval'].includes(record.status)) {
      add(ed.eventWeek, ed.name, `${record.participantName} away · back Week ${ed.returnWeek}`);
    } else if ((!record || record.status === 'cancelled') && !closed
      && challengeFixture(c, state.season, state.clubId, ed.id)?.fixture.status === 'scheduled') {
      const locked = ed.requiresFirstTitle && !challengeQualified(state);
      add(ed.bookingEndWeek, `${ed.name} entry`, locked ? `Win ${CHALLENGE_EDITIONS.showground.name} first` : `Player away Week ${ed.eventWeek}`);
    }
  }

  const offer = c.openCupEntry?.current;
  if (offer?.season === state.season && offer.lifecycle === 'open') {
    add(offer.deadline - 1, `${offer.definition.name} entry`, offer.choice === 'enter' ? 'Entered' : offer.choice === 'decline' ? 'Declined' : 'Free · closes this week');
  }
  return notes;
}

/** This week and the weeks to come that the club's fixtures don't already show, in calendar order. */
export function seasonCalendarNotes(state: GameState, view: LeagueSeasonView): CalendarNote[] {
  if (state.sacked || view.phase !== 'active' || view.calendar.status !== 'active') return [];
  const played = new Set(view.fixtures.filter(f => f.slot !== null
    && (f.fixture.homeId === view.clubId || f.fixture.awayId === view.clubId)).map(f => f.slot));
  const weeks = view.calendar.slots.filter(s => s.id >= state.week && !played.has(s.id)).map((s): CalendarNote => {
    const week = s.kind === 'rest' ? { title: 'Rest week', detail: 'No match' }
      : cupWeek(state, s.id) ?? finalsWeek(view, s.id) ?? { title: 'No match', detail: 'Free week' };
    return { slot: s.id, kind: 'week', ...week };
  });
  return [...weeks, ...eventNotes(state)].sort((a, b) => a.slot - b.slot || (a.kind === b.kind ? 0 : a.kind === 'week' ? -1 : 1));
}
