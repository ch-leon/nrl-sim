// src/data/missions.ts — the club loop's missions (Stage 3a,
// docs/specs/club-loop-stage-3a.md). #992 holds only what a save needs to check a
// saved mission; the catalogue (`MISSIONS`) and its rules come with #995.

/** The missions a save may name. Show and Tell and The Long Lunch join when Stage 2 and 3b build them. */
export const MISSION_IDS = ['roundabout', 'bushBus'] as const;
export type MissionId = typeof MISSION_IDS[number];

/** Why an offer turned up: at random, or a trigger's name (the Bush Bus's three-week injury). */
export const MISSION_OFFER_REASONS = ['random', 'longInjury'] as const;
export type MissionOfferReason = typeof MISSION_OFFER_REASONS[number];

/** What a mission can bring back. Stage 2 and 3b add `supporters` and `sponsorProgress`. */
export const MISSION_REWARD_KINDS = ['cash', 'recruit'] as const;

/** The last week a mission can be away: a one-week mission leaves by Week 23 and a
 *  two-week one by Week 22, so everyone is back before the finals. */
export const MISSION_LAST_AWAY_WEEK = 23;
