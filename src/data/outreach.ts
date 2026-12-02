// src/data/outreach.ts — the outreach days' ids (#984, docs/specs/club-loop-stage-2.md,
// Outreach). The save marks when each last ran; #985 adds the catalogue and its rules.

/** Under-9s Chaos Hour, Sausage Sizzle Open Day, Autographs at the Servo, Bring Your
 *  Nan Day and Club Song Karaoke Night, in the spec's table order. */
export const OUTREACH_DAY_IDS = ['chaosHour', 'sausageSizzle', 'autographs', 'nanDay', 'karaoke'] as const;
export type OutreachDayId = typeof OUTREACH_DAY_IDS[number];
