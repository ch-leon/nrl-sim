// State-derived discovery and deadline rules. Entry remains owned by each event's
// existing preview/commit operations; this module never chooses or saves an entry.
import type { GameState } from '../core/state';
import { derbyBranch } from '../data/mickDerby';
import { CHALLENGE_EDITIONS, type ChallengeEditionId } from '../data/individualChallengeRules';
import { challengeFixture } from '../data/individualChallenges';
import { MISSIONS, type MissionId } from '../data/missions';
import { supportedCampCalendar } from '../data/playerAssignments';
import { currentSkillsCamp } from './playerAssignments';
import { closedDerbyCamp, challengeQualified, currentIndividualChallenge } from './individualChallenges';
import { closingMissionOffers } from './missionOffers';
import { openCupRegistrationOpen } from './openCupEntry';
import { isOpenCupInstance, knockedOutOfCup } from './openCup';

export type OpportunityId = ChallengeEditionId | 'skills-camp' | 'open-cup';
export type OpportunityStatus = 'available' | 'locked' | 'registered' | 'declined';
export interface EventOpportunity {
  id: OpportunityId;
  key: string;
  name: string;
  status: OpportunityStatus;
  detail: string;
  closesWeek: number;
}

/** Entry-week offers and bookings that can still be played or managed from the club. */
export function eventOpportunities(state: GameState): EventOpportunity[] {
  const c = state.competitions;
  if (!c?.leagueCareer || c.leagueCareer.phase === 'initial-choice') return [];
  const active = !state.sacked && c.leagueCareer.phase === 'active';
  const supported = supportedCampCalendar(c, state.pack ?? 'au');
  const rows: EventOpportunity[] = [];
  const add = (id: OpportunityId, name: string, status: OpportunityStatus, detail: string, closesWeek: number): void => {
    rows.push({id, key: `${state.season}:${state.clubId}:${id}`, name, status, detail, closesWeek});
  };
  const camp = currentSkillsCamp(state);
  if (camp) {
    const { rules, status } = camp;
    if (status === 'booked' || status === 'away') add('skills-camp', rules.title, 'registered', `${status === 'away' ? 'Away now' : `Registered · Away Week ${rules.departureWeek}`} · Back Week ${rules.returnWeek}`, rules.closesWeek);
    else if (status === 'available')
      add('skills-camp', rules.title, 'available', `Closes this week · Away Week ${rules.departureWeek}`, rules.closesWeek);
  }
  const campClosed = closedDerbyCamp(state);
  for (const ed of Object.values(CHALLENGE_EDITIONS)) {
    const record = currentIndividualChallenge(state, ed.id);
    if (record?.status === 'booked' || record?.status === 'coaching' || record?.status === 'ready-for-interval') {
      const detail = record.status === 'booked' ? `Registered · Away Week ${ed.eventWeek}`
        : record.status === 'coaching' ? 'Contest in progress · Resume coaching' : `Contest complete · Back Week ${ed.returnWeek}`;
      add(ed.id, ed.name, 'registered', detail, ed.bookingEndWeek);
    } else if ((!record || record.status === 'cancelled') && active && supported && state.week === ed.bookingEndWeek
      && challengeFixture(c, state.season, state.clubId, ed.id)?.fixture.status === 'scheduled') {
      if (campClosed) add(ed.id, ed.name, 'locked', campClosed, ed.bookingEndWeek);
      else if (ed.requiresFirstTitle && !challengeQualified(state))
        add(ed.id, ed.name, 'locked', derbyBranch(state) ? 'Finn earns his invitation by completing derby camp' : 'Win Break the Line to unlock entry', ed.bookingEndWeek);
      else add(ed.id, ed.name, 'available', `Closes this week · Away Week ${ed.eventWeek}`, ed.bookingEndWeek);
    }
  }
  const offer = c.openCupEntry?.current;
  if (offer?.season === state.season) {
    const closesWeek = offer.deadline - 1;
    const name = offer.definition.name;
    // Legacy migration leaves instanceId null; the saved season's Cup owns its status.
    const legacy = offer.resolution === 'legacy-cup';
    const cup = c.instances.find(i => legacy
      ? i.season === offer.season && isOpenCupInstance(i)
      : i.id === offer.instanceId);
    // Out of the cup is off this list, though the other clubs play on: the result and
    // bracket stay on SEASON ▸ Fixtures.
    const out = !!cup && knockedOutOfCup(cup, state.clubId);
    const registered = !out && (legacy
      ? cup?.status === 'scheduled' || cup?.status === 'active'
      : offer.choice === 'enter' && cup?.status !== 'completed');
    if (offer.withdrawal && !offer.withdrawal.fulfilled)
      add('open-cup', name, 'registered', 'Withdrawal queued', closesWeek);
    else if (!offer.withdrawal && registered)
      add('open-cup', name, 'registered', 'Entered · View cup details', closesWeek);
    else if (openCupRegistrationOpen(state, offer)) {
      if (offer.choice === 'decline') add('open-cup', name, 'declined', 'Declined · Optional entry', closesWeek);
      else add('open-cup', name, 'available', 'Closes this week · Free club entry', closesWeek);
    }
  }
  // Ready entries lead the home summary; otherwise show what can be managed next.
  const priority = (e: EventOpportunity): number => e.status === 'available' ? 0 : e.status === 'registered' ? 1 : 2;
  return rows.sort((a, b) => priority(a) - priority(b) || a.closesWeek - b.closesWeek);
}

/** A mission offer in the closing reminder (#996). The Missions screen (#999) lists them. */
export type MissionOpportunityId = `mission:${MissionId}`;
export type ClosingOpportunity = Omit<EventOpportunity, 'id'> & { id: OpportunityId | MissionOpportunityId };

/**
 * Only currently open opportunities: a run checks again before each later tick. A
 * mission offer that would lapse in the advance, and could be taken now, joins them
 * (#996); its key names the offer, so a later offer of the same mission asks again.
 */
export function closingEventOpportunities(state: GameState, span: number, acknowledged: ReadonlySet<string> = new Set()): ClosingOpportunity[] {
  if (span <= 0) return [];
  const missions: ClosingOpportunity[] = closingMissionOffers(state, span).map(({ offer, lastWeek }) => ({
    id: `mission:${offer.missionId}`, key: `${state.season}:${state.clubId}:mission:${offer.missionId}:${offer.offeredAt}`,
    name: MISSIONS[offer.missionId].name, status: 'available',
    detail: lastWeek === state.week ? 'Offer lapses this week' : `Offer lapses after Week ${lastWeek}`, closesWeek: lastWeek,
  }));
  return [...eventOpportunities(state).filter(e => e.status === 'available' && state.week + span > e.closesWeek), ...missions]
    .filter(e => !acknowledged.has(e.key));
}
