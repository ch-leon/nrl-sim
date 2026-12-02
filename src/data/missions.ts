// src/data/missions.ts — the club loop's missions (Stage 3a,
// docs/specs/club-loop-stage-3a.md). Static data only: the ids a save accepts
// (#992), the catalogue (#995) and how offers turn up (#996). The rules that say
// who can go and preview a trip live in systems/missions.ts. Playtest defaults:
// #547 owns tuning.
import type { ClubCurrency, FacilityDefId } from './facility';

/** The missions a save may name. Show and Tell and The Long Lunch join when Stage 2 and 3b build them. */
export const MISSION_IDS = ['roundabout', 'bushBus'] as const;
export type MissionId = typeof MISSION_IDS[number];

/** Why an offer turned up: at random, or a trigger's name (the Bush Bus's three-week injury). */
export const MISSION_OFFER_REASONS = ['random', 'longInjury'] as const;
export type MissionOfferReason = typeof MISSION_OFFER_REASONS[number];

/** What a mission can bring back. Stage 2 and 3b add `supporters` and `sponsorProgress`. */
export const MISSION_REWARD_KINDS = ['cash', 'recruit'] as const;

/** The first week a mission can leave: Round 1. */
export const MISSION_FIRST_WEEK = 5;

/** The last week a mission can be away: a one-week mission leaves by Week 23 and a
 *  two-week one by Week 22, so everyone is back before the finals. */
export const MISSION_LAST_AWAY_WEEK = 23;

/** Only one of the club's best this-many players can go (decision 2): the absence has to cost something. */
export const MISSION_FIRST_GRADE = 9;

/** An offer stays open this many weeks: the week it turns up and the next two (#996). */
export const MISSION_OFFER_WEEKS = 3;

/** A squad player out this many weeks or more is a long injury: the bush clubs hear about it. */
export const MISSION_LONG_INJURY_WEEKS = 3;

/** How a mission turns up at random (#996): its chance each week, and the weeks after
 *  it last turned up before it can turn up again. Playtest defaults: #547 owns them. */
export interface MissionOfferRule {
  chance: number;
  gapWeeks: number;
}

export const MISSION_OFFER_RULES: Readonly<Record<MissionId, MissionOfferRule>> = {
  roundabout: { chance: 1 / 4, gapWeeks: 4 },
  bushBus: { chance: 1 / 8, gapWeeks: 6 },
};

/** What a mission brings back: a fixed sum, or one recruit in the position group the coach asks for. */
export type MissionRewardDef = { kind: 'cash'; amount: number } | { kind: 'recruit' };

export interface MissionDef {
  id: MissionId;
  name: string;
  /** What Squad's list calls it, where the full name will not fit beside a name at large text (#999). */
  short: string;
  /** Weeks away, counting the week he leaves (decision 9). */
  weeks: 1 | 2;
  /** The bus fare. None costs cash. */
  cost: Readonly<Partial<Record<ClubCurrency, number>>>;
  reward: MissionRewardDef;
  /** Placed at any level, this building lets the mission turn up and be taken. */
  building: FacilityDefId | null;
}

export const MISSIONS: Readonly<Record<MissionId, MissionDef>> = {
  roundabout: { id: 'roundabout', name: 'Open the New Roundabout', short: 'Roundabout', weeks: 1, cost: {}, reward: { kind: 'cash', amount: 3000 }, building: null },
  bushBus: { id: 'bushBus', name: 'Two Weeks on the Bush Bus', short: 'Bush Bus', weeks: 2, cost: { smarts: 16 }, reward: { kind: 'recruit' }, building: 'scoutOffice' },
};

/** The reservation id for a mission that is out (`clubReservations`). */
export function missionReservationId(season: number, missionId: MissionId): string {
  return `mission:${season}:${missionId}`;
}

/** Whether a reservation id is a mission's (`missionReservationId`), not the camp's or a contest's. */
export function isMissionReservationId(id: string): boolean {
  return id.startsWith('mission:');
}
