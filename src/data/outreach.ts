// src/data/outreach.ts — the club loop's outreach days (Stage 2,
// docs/specs/club-loop-stage-2.md, Outreach). #984 adds only the ids, because the save
// keeps when each day last ran (`clubLoop.outreach.lastRun`); #985 adds the catalogue
// (names, prices, gains, what unlocks each) to this file. The ids are saved, so they
// never change.

/** The five outreach days, in the spec's table order. */
export const OUTREACH_IDS = ['under9sChaosHour', 'sausageSizzle', 'servoAutographs', 'bringYourNan', 'karaokeNight'] as const;
export type OutreachId = typeof OUTREACH_IDS[number];
