// src/data/gear.ts — the club loop's gear catalogue (Stage 4, #1006,
// docs/specs/club-loop-stage-4.md, The first set). Static data only. Gear is a
// thing the club owns and one player wears: the kit bag is `clubLoop.gear`, and
// `grantGear` (systems/gear.ts) is the only way an item enters it. Each effect is
// built in its own issue (#1008 to #1010) in the club code that owns that rule;
// none is in src/match, and none rolls a dice.

import { SPONSORS } from './sponsors';

export const GEAR_IDS = [
  'nogginBucket', 'quietMouthguard', 'whiteBoots', 'moonBoot',
  'scrumCap', 'sportsStoreSpecials', 'strappingTape', 'nansScarf', 'goldLaces',
] as const;
export type GearId = typeof GEAR_IDS[number];

/** For the picture and the shelf it sits on. It changes no rule: a player wears one item. */
export type GearKind = 'headgear' | 'boots' | 'odd';

/** What hands an item out. A saved item records the source that handed it out. The two
 *  sponsor ids are saved, so they keep the first-draft board's words: the sports store is
 *  Studs & Duds Sports and the physio clinic is Crackin' Backs Physio (Stage 3b's names). */
export const GEAR_SOURCES = [
  'openCupTie', 'breakTheLine', 'micksInvitational', 'longInjury',
  'leagueTitle', 'sportsStoreSponsor', 'physioClinicSponsor', 'showAndTell', 'minorPremiership',
] as const;
export type GearSource = typeof GEAR_SOURCES[number];

/** Each source as the coach reads it. */
export const GEAR_SOURCE_TEXT: Readonly<Record<GearSource, string>> = {
  openCupTie: 'Win a played Open Cup tie',
  breakTheLine: "Win Big Mick's Break the Line",
  micksInvitational: "Win Mick's Invitational",
  longInjury: 'One of your players is ruled out for three weeks',
  leagueTitle: 'Win a League title',
  sportsStoreSponsor: `Sign ${SPONSORS.studsAndDuds.name}`,
  physioClinicSponsor: `Sign ${SPONSORS.crackinBacks.name}`,
  showAndTell: 'The Show and Tell mission comes back',
  minorPremiership: 'Finish first on the regular-season League ladder',
};

export interface GearDef {
  id: GearId;
  name: string;
  kind: GearKind;
  /** What it does, on its face. */
  effect: string;
  /** Where it comes from. */
  source: GearSource;
}

/** White Boots pays for the first this-many home League matches a season in which the wearer scores. */
export const WHITE_BOOTS_PAYS_A_SEASON = 2;
/** Nan's Scarf's Snags a week while the wearer is fit and at the club (#1013). */
export const NANS_SCARF_SNAGS = 2;
export const GOLD_LACES_SNAGS = 1;
/** The boot deal as a share of the league's match base. */
export const BOOT_DEAL_RATE = 0.025;

/** A club owns one of each item at most. */
export const GEAR: readonly GearDef[] = [
  { id: 'nogginBucket', name: 'The Noggin Bucket', kind: 'headgear', source: 'openCupTie',
    effect: 'A match injury to the wearer is one week shorter, never less than one.' },
  { id: 'quietMouthguard', name: 'The Quiet Mouthguard', kind: 'odd', source: 'breakTheLine',
    effect: "A ban on the wearer is one week shorter. A one-week ban doesn't stick." },
  { id: 'whiteBoots', name: 'White Boots', kind: 'boots', source: 'micksInvitational',
    effect: '+30 supporters when the wearer scores a try in a home League match, for the first two such matches a season.' },
  { id: 'moonBoot', name: 'The Moon Boot', kind: 'boots', source: 'longInjury',
    effect: 'The wearer can run stat drills while he is injured.' },
  { id: 'scrumCap', name: "Old Bluey's Scrum Cap", kind: 'headgear', source: 'leagueTitle',
    effect: 'The wearer does not retire this off-season, until he is 38.' },
  { id: 'sportsStoreSpecials', name: 'Sports Store Specials', kind: 'boots', source: 'sportsStoreSponsor',
    effect: "A boot deal: 2.5% of the league's match base for every League match the wearer starts." },
  { id: 'strappingTape', name: 'Industrial Strapping Tape', kind: 'odd', source: 'physioClinicSponsor',
    effect: 'An injured wearer heals one extra week each week.' },
  { id: 'nansScarf', name: "Nan's Scarf", kind: 'odd', source: 'showAndTell',
    effect: '+2 Snags a week while the wearer is fit and at the club. Nan runs the raffle.' },
  { id: 'goldLaces', name: 'Gold Laces', kind: 'boots', source: 'minorPremiership',
    effect: '+1 Snag a week while the wearer is fit and at the club.' },
];

export function gearDef(id: GearId): GearDef {
  return GEAR.find(g => g.id === id)!;
}
