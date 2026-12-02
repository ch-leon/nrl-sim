// src/systems/missions.ts — the club loop's mission rules (#995,
// docs/specs/club-loop-stage-3a.md: Missions, Who can go, Time away). Pure: no
// store, no dice, nothing saved and nothing the match engine reads. Offers turn up
// and lapse in missionOffers.ts (#996); sending and returning (missionCommit.ts) in
// #997, which confirms the same previewMission the coach was shown.
import type { GameState, MissionOffer, Player } from '../core/state';
import type { CompetitionInstance } from '../data/competition';
import { CLUB_CURRENCIES, FACILITY_CATALOG, type ClubCurrency, type FacilityDefId } from '../data/facility';
import {
  MISSION_FIRST_GRADE, MISSION_FIRST_WEEK, MISSION_LAST_AWAY_WEEK, MISSIONS, missionReservationId,
  type MissionDef, type MissionId,
} from '../data/missions';
import { overallRating, POSITION_GROUPS, type PositionGroup } from '../data/player';
import { CAMP_RULES } from '../data/playerAssignments';
import { clubLoopOn } from './clubLoop';
import { fixtureText, type FatigueFixture } from './fatiguePreview';
import { leagueFixtureView, leagueSeasonView } from './leagueSeasonView';
import { isFieldable } from './lineup';
import { drawOpenCup } from './openCup';
import { projectCampDeparture } from './playerAssignments';
import { clubReservations, reservationCovers } from './playerAvailability';

/** The Bush Bus recruit is 21 or under when the Scout Office is at this level. */
export const BUSH_BUS_YOUNG_LEVEL = 3;
export const BUSH_BUS_MAX_AGE = 21;

/** The groups the coach can ask the Bush Bus for. */
export const MISSION_ASKS: readonly PositionGroup[] = [...new Set(Object.values(POSITION_GROUPS))];

/** A match missed: a league match, or a cup tie the club is still in. */
export type MissionMatch = FatigueFixture;

/** Why an offer can't be taken now, whoever goes. */
export type MissionOptionBlock =
  | { reason: 'closed' }
  | { reason: 'out'; missionId: MissionId }
  | { reason: 'too-early' }
  | { reason: 'too-late' }
  | { reason: 'locked'; building: FacilityDefId }
  | { reason: 'short'; currency: ClubCurrency; more: number };

/** Why a player can't go. */
export type MissionPlayerBlock =
  | { reason: 'away'; title: string }
  | { reason: 'injured' }
  | { reason: 'suspended' }
  | { reason: 'booked'; title: string; week: number }
  | { reason: 'not-first-grade' }
  | { reason: 'no-cover'; match: MissionMatch; cover: number };

export type MissionRefusalReason = 'not-offered' | 'selection' | 'ask' | MissionOptionBlock['reason'] | MissionPlayerBlock['reason'];

export interface MissionRefusal {
  ok: false;
  reason: MissionRefusalReason;
  message: string;
  block?: MissionOptionBlock | MissionPlayerBlock;
}

export type MissionRewardPreview =
  | { kind: 'cash'; amount: number }
  /** The recruit's group, and his age cap at Scout Office level 3. #998 makes him. */
  | { kind: 'recruit'; group: PositionGroup; maxAge: number | null };

export interface MissionPreview {
  missionId: MissionId;
  playerId: string;
  playerName: string;
  /** Every week he is away, from this one. */
  weeks: readonly number[];
  /** Every match missed in those weeks, in date order. */
  matches: readonly MissionMatch[];
  /** The week he is back for. */
  backWeek: number;
  ask: PositionGroup | null;
  cost: Readonly<Record<ClubCurrency, number>>;
  balanceAfter: Readonly<Record<ClubCurrency, number>>;
  reward: MissionRewardPreview;
}

/** The weeks a mission leaving now covers: this week, and the next for a two-week trip (decision 9). */
export function missionWeeks(week: number, mission: Pick<MissionDef, 'weeks'>): number[] {
  return Array.from({ length: mission.weeks }, (_, i) => week + i);
}

/** The club's matches in `weeks`: scheduled league matches, and cup ties in a cup the club is still in. */
export function clubMatchesIn(state: GameState, weeks: readonly number[]): MissionMatch[] {
  const season = leagueSeasonView(state);
  if (!season || season.choiceRequired || season.calendar.status !== 'active') return [];
  const ours = (f: { homeId: string; awayId: string }): boolean => f.homeId === state.clubId || f.awayId === state.clubId;
  const dated = season.fixtures.flatMap(f => f.status === 'scheduled' && typeof f.fixture.slot === 'number'
    && weeks.includes(f.fixture.slot) && ['scheduled', 'active'].includes(f.instance.status) && ours(f.fixture)
    ? [fixtureText(state, { ...f, slot: f.fixture.slot })] : []);
  // The Open Cup's first round is drawn as Week 6 settles, so a trip leaving in Week 6
  // reads the club's opening tie from the same draw (a bye is no match).
  const undrawn = undrawnCup(state, weeks).flatMap(i => i.fixtures.filter(f => typeof f.slot === 'number' && weeks.includes(f.slot) && ours(f))
    .map(f => fixtureText(state, { ...leagueFixtureView(i, f), slot: f.slot! })));
  return [...dated, ...undrawn].sort((a, b) => a.week - b.week);
}

/** The Open Cup the club has entered but not yet seen drawn, drawn now exactly as registration closing will draw it. */
function undrawnCup(state: GameState, weeks: readonly number[]): CompetitionInstance[] {
  const c = state.competitions;
  const o = c?.openCupEntry?.current;
  const opening = o?.definition.stages[0]?.slotIds?.[0];
  if (!c || !o || o.lifecycle !== 'open' || o.choice !== 'enter' || o.season !== state.season
    || opening === undefined || !weeks.includes(opening)) return [];
  try {
    return [drawOpenCup({ definition: o.definition, season: o.season, seed: o.draw.scheduleSeed, ordinal: o.draw.ordinal,
      clubIds: o.eligibleClubIds, playerId: state.clubId, enterPlayer: true, currentSlot: state.week, existingInstances: c.instances }).instance];
  } catch {
    return [];
  }
}

/**
 * The club's best nine by overall rating among fit, unsuspended squad players
 * (decision 2). Ties go to the younger player, then squad order.
 */
export function firstGradeIds(squad: readonly Player[]): ReadonlySet<string> {
  const ranked = squad.map((p, at) => ({ p, at, rating: overallRating(p) })).filter(({ p }) => isFieldable(p))
    .sort((a, b) => b.rating - a.rating || a.p.age - b.p.age || a.at - b.at);
  return new Set(ranked.slice(0, MISSION_FIRST_GRADE).map(({ p }) => p.id));
}

function cost(mission: MissionDef): Record<ClubCurrency, number> {
  return Object.fromEntries(CLUB_CURRENCIES.map(c => [c, mission.cost[c] ?? 0])) as Record<ClubCurrency, number>;
}

/** Why `missionId` can't be taken now by anyone, or null when it can (offer aside). */
export function missionOptionBlock(state: GameState, missionId: MissionId): MissionOptionBlock | null {
  const mission = MISSIONS[missionId];
  if (!clubLoopOn(state) || state.competitions?.leagueCareer?.phase !== 'active') return { reason: 'closed' };
  const out = state.clubLoop.missions.out;
  if (out) return { reason: 'out', missionId: out.missionId };
  if (state.week < MISSION_FIRST_WEEK) return { reason: 'too-early' };
  if (state.week + mission.weeks - 1 > MISSION_LAST_AWAY_WEEK) return { reason: 'too-late' };
  if (mission.building && !state.facilities.some(f => f.defId === mission.building)) return { reason: 'locked', building: mission.building };
  const price = cost(mission);
  const currency = CLUB_CURRENCIES.find(c => state.clubLoop[c] < price[c]);
  return currency ? { reason: 'short', currency, more: price[currency] - state.clubLoop[currency] } : null;
}

/** Every open offer, with the reason it can't be taken (null when it can). */
export function missionOptions(state: GameState): { offer: MissionOffer; mission: MissionDef; block: MissionOptionBlock | null }[] {
  return state.clubLoop.missions.offers.map(offer => ({ offer, mission: MISSIONS[offer.missionId], block: missionOptionBlock(state, offer.missionId) }));
}

/** Why `player` can't go on `missionId` leaving this week, or null when he can. */
export function missionPlayerBlock(state: GameState, missionId: MissionId, player: Player,
  firstGrade: ReadonlySet<string> = firstGradeIds(state.squad)): MissionPlayerBlock | null {
  const mission = MISSIONS[missionId];
  const weeks = missionWeeks(state.week, mission);
  const trips = clubReservations(state).filter(r => r.playerId === player.id);
  const away = trips.find(r => r.away);
  if (away) return { reason: 'away', title: away.title };
  if (player.injuredWeeks > 0) return { reason: 'injured' };
  if ((player.suspendedWeeks ?? 0) > 0) return { reason: 'suspended' };
  const booked = trips.find(r => weeks.some(w => reservationCovers(r, w)));
  if (booked) return { reason: 'booked', title: booked.title, week: booked.week };
  if (!firstGrade.has(player.id)) return { reason: 'not-first-grade' };
  // The camp's cover rule, for every match in the weeks the mission covers, counting
  // everyone else away or booked that week (Cover and guards).
  const own = missionReservationId(state.season, missionId);
  for (const match of clubMatchesIn(state, weeks)) {
    const cover = projectCampDeparture(state, { participantId: player.id }, match.week, undefined, own, mission.name).coverCount;
    if (cover < CAMP_RULES.minSquad) return { reason: 'no-cover', match, cover };
  }
  return null;
}

/** Every squad player, in squad order, with the reason he can't go on `missionId` (null when he can). */
export function missionCandidates(state: GameState, missionId: MissionId): { player: Player; block: MissionPlayerBlock | null }[] {
  const firstGrade = firstGradeIds(state.squad);
  return state.squad.map(player => ({ player, block: missionPlayerBlock(state, missionId, player, firstGrade) }));
}

const COUNT_WORDS = ['no', 'one', 'two', 'three'];
const CURRENCY_NAME: Readonly<Record<ClubCurrency, string>> = { electrolytes: 'Electrolytes', smarts: 'Smarts', snags: 'Snags' };

export function missionBlockText(block: MissionOptionBlock | MissionPlayerBlock): string {
  switch (block.reason) {
    case 'closed': return 'No jobs on until the season is running.';
    case 'out': return `${MISSIONS[block.missionId].name} is still out. One at a time, coach.`;
    case 'too-early': return 'Jobs start coming in from Round 1.';
    case 'too-late': return 'He wouldn\'t be back before the finals.';
    case 'locked': return `Needs a ${FACILITY_CATALOG[block.building].name}.`;
    case 'short': return `Need ${block.more} more ${CURRENCY_NAME[block.currency]}.`;
    case 'away': return `Away at ${block.title}.`;
    case 'injured': return 'Injured.';
    case 'suspended': return 'Suspended.';
    case 'booked': return `Booked for ${block.title}.`;
    case 'not-first-grade': return 'They asked for a first-grader, not the bloke who carries the cones.';
    case 'no-cover': {
      const short = CAMP_RULES.minSquad - block.cover;
      return `Leaves you ${COUNT_WORDS[short] ?? short} short for ${block.match.label}.`;
    }
  }
}

const refuse = (reason: MissionRefusalReason, message: string, block?: MissionRefusal['block']): MissionRefusal =>
  block ? { ok: false, reason, message, block } : { ok: false, reason, message };

/**
 * The one calculation behind the confirm (#997): who goes, every match missed,
 * the week he is back for, the price and the balance left, and what comes back.
 * Refuses a mission that is not on offer, every reason in Who can go, and a
 * missing or needless ask, and changes nothing.
 */
export function previewMission(state: GameState, missionId: MissionId, playerId: string,
  ask: PositionGroup | null = null): { ok: true; preview: MissionPreview } | MissionRefusal {
  const mission = MISSIONS[missionId];
  if (!mission || !state.clubLoop.missions.offers.some(o => o.missionId === missionId))
    return refuse('not-offered', 'That job isn\'t on offer.');
  const option = missionOptionBlock(state, missionId);
  if (option) return refuse(option.reason, missionBlockText(option), option);
  const player = state.squad.find(p => p.id === playerId);
  if (!player) return refuse('selection', 'Pick a player from the squad.');
  if (mission.reward.kind === 'recruit' ? !ask || !MISSION_ASKS.includes(ask) : ask !== null)
    return refuse('ask', mission.reward.kind === 'recruit' ? 'Say what the bus is looking for: forwards, halves, a hooker or outside backs.' : 'This job takes no ask.');
  const block = missionPlayerBlock(state, missionId, player);
  if (block) return refuse(block.reason, `${player.name}: ${missionBlockText(block)}`, block);
  const weeks = missionWeeks(state.week, mission);
  const price = cost(mission);
  const scoutLevel = state.facilities.reduce((m, f) => f.defId === 'scoutOffice' ? Math.max(m, f.level) : m, 0);
  return {
    ok: true,
    preview: {
      missionId,
      playerId: player.id,
      playerName: player.name,
      weeks,
      matches: clubMatchesIn(state, weeks),
      backWeek: weeks[weeks.length - 1]! + 1,
      ask,
      cost: price,
      balanceAfter: Object.fromEntries(CLUB_CURRENCIES.map(c => [c, state.clubLoop[c] - price[c]])) as Record<ClubCurrency, number>,
      reward: mission.reward.kind === 'cash' ? { kind: 'cash', amount: mission.reward.amount }
        : { kind: 'recruit', group: ask!, maxAge: scoutLevel >= BUSH_BUS_YOUNG_LEVEL ? BUSH_BUS_MAX_AGE : null },
    },
  };
}
