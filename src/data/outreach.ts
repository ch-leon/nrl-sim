// src/data/outreach.ts — the outreach days (#984 ids, #985 catalogue;
// docs/specs/club-loop-stage-2.md, Outreach). A day spends Snags and brings
// supporters in, nothing else. Price and gain are the same at every building
// level. Playtest defaults: #547 owns tuning.
import type { FacilityDefId } from './facility';
import type { SupporterMilestoneId } from './supporters';

/** Under-9s Chaos Hour, Sausage Sizzle Open Day, Autographs at the Servo, Bring Your
 *  Nan Day and Club Song Karaoke Night, in the spec's table order. */
export const OUTREACH_DAY_IDS = ['chaosHour', 'sausageSizzle', 'autographs', 'nanDay', 'karaoke'] as const;
export type OutreachDayId = typeof OUTREACH_DAY_IDS[number];

/** What opens a day: always, a placed building (any copy, any level), or a milestone reached. */
export type OutreachUnlock =
  | { kind: 'always' }
  | { kind: 'building'; building: FacilityDefId }
  | { kind: 'milestone'; milestone: SupporterMilestoneId };

export interface OutreachDayDef {
  id: OutreachDayId;
  name: string;
  unlock: OutreachUnlock;
  /** Snags a day costs. */
  cost: number;
  /** Supporters a day brings in (30 is one reputation point). */
  supporters: number;
  /** Runs only in a week the club plays at its own ground (a trial counts). */
  needsHomeGame: boolean;
}

export const OUTREACH_DAYS: Readonly<Record<OutreachDayId, OutreachDayDef>> = {
  chaosHour: { id: 'chaosHour', name: 'Under-9s Chaos Hour', unlock: { kind: 'always' }, cost: 36, supporters: 30, needsHomeGame: false },
  sausageSizzle: { id: 'sausageSizzle', name: 'Sausage Sizzle Open Day', unlock: { kind: 'building', building: 'canteen' }, cost: 30, supporters: 30, needsHomeGame: false },
  autographs: { id: 'autographs', name: 'Autographs at the Servo', unlock: { kind: 'building', building: 'sponsorBoard' }, cost: 30, supporters: 30, needsHomeGame: false },
  nanDay: { id: 'nanDay', name: 'Bring Your Nan Day', unlock: { kind: 'building', building: 'grandstand' }, cost: 45, supporters: 60, needsHomeGame: true },
  karaoke: { id: 'karaoke', name: 'Club Song Karaoke Night', unlock: { kind: 'milestone', milestone: 'gotASong' }, cost: 20, supporters: 30, needsHomeGame: false },
};

/** League slots that must settle after any outreach day before the next (decision 5). */
export const OUTREACH_GAP_SLOTS = 3;
/** League slots a day rests before the same one runs again (decision 5). */
export const OUTREACH_REST_SLOTS = 6;
/** The top head count: no day runs here, the whole town already comes. */
export const SUPPORTERS_TOP = 3300;
