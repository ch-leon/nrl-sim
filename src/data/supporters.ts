// src/data/supporters.ts — the supporter milestone ladder (Stage 2, #984,
// docs/specs/club-loop-stage-2.md, Milestones). Static data only: the five head
// counts, their names and the one-off Snags gift each pays. The ids are saved
// (`clubLoop.supporters.reached`) and Stage 3 and 4 hang unlocks on them, so they
// never change. Playtest defaults: #547 owns tuning. Marking a milestone and paying
// its gift is #986's; this file only names them.

/** The five milestones, in ladder order. */
export const SUPPORTER_MILESTONE_IDS = ['regulars', 'standingRoom', 'gotASong', 'awayBus', 'wholeTown'] as const;
export type SupporterMilestoneId = typeof SUPPORTER_MILESTONE_IDS[number];

export interface SupporterMilestoneDef {
  id: SupporterMilestoneId;
  /** The head count that reaches it: reached when the count is at or above this. */
  supporters: number;
  name: string;
  /** The one-off Snags gift from the supporters' club. */
  gift: number;
}

/** The ladder, lowest first. A milestone, once reached, is kept. */
export const SUPPORTER_MILESTONES: readonly SupporterMilestoneDef[] = [
  { id: 'regulars', supporters: 1350, name: 'The Hill Has Regulars', gift: 20 },
  { id: 'standingRoom', supporters: 1500, name: 'Standing Room Only', gift: 20 },
  { id: 'gotASong', supporters: 1800, name: 'They\'ve Got a Song Now', gift: 30 },
  { id: 'awayBus', supporters: 2400, name: 'The Away Bus Is Full', gift: 40 },
  { id: 'wholeTown', supporters: 3000, name: 'The Whole Town\'s Here', gift: 50 },
];

/** A milestone by id. */
export const SUPPORTER_MILESTONE: Readonly<Record<SupporterMilestoneId, SupporterMilestoneDef>> =
  Object.fromEntries(SUPPORTER_MILESTONES.map(m => [m.id, m])) as Record<SupporterMilestoneId, SupporterMilestoneDef>;
