import type { LiveMatchRecord } from '../systems/liveMatchRecord';
import type { FinanceTier } from './financeRules';

// The Hotplate. A series is only created at annual League entry.
export const REP_RULES = {
  weeks: [9, 12, 15],
  hashVersion: 1,
  maxAway: 4,
  minimumLeft: 13,
  refusalCosts: [10, 20, 30],
  morale: 8,
  baseXp: 50,
  matchBaseShare: 0.25,
} as const;

export const REP_SIDES = ['bush', 'beach'] as const;
export type RepSide = typeof REP_SIDES[number];
export const REP_TITLE = 'The Hotplate';
export const REP_TEAMS: Record<RepSide, { name: string; mark: string; colors: [string, string]; chant: string }> = {
  bush: { name: 'Bush', mark: '▲', colors: ['#ad561d', '#fff2ce'],
    chant: 'Bush brought half the town. The other half’s on the gate.' },
  beach: { name: 'Beach', mark: '≈', colors: ['#107fa6', '#ffffff'],
    chant: 'Beach brought the towels. Reckon Bush are throwing one in.' },
};

/** Two regulars on the sideline. Their record comes from the saved match sheets. */
export const REP_COACHES = {
  bush: { name: 'Wal “Spud” Parry', welcome: 'You bring the towels. I’ll get the fire going.' },
  beach: { name: 'Ray “Buckets” Costa', welcome: 'First one to the beach gets the good end of the hotplate.' },
} as const;

export const repLabel = (side: RepSide) => `${REP_TEAMS[side].mark} ${REP_TEAMS[side].name}`;
export const REP_FIXTURE = `${REP_TEAMS.bush.name} v ${REP_TEAMS.beach.name}`;

export interface RepPick {
  playerId: string;
  clubId: string;
  side: RepSide;
  rating: number;
}

export interface RepCall {
  week: number;
  status: 'called';
  named: RepPick[];
}

export interface RepBooking {
  week: number;
  status: 'confirmed';
  named: RepPick[];
  travellers: RepPick[];
  /** Named players ruled out by fitness or cover, separate from the one refusal. */
  withdrawn: string[];
  /** Club cover at answer or departure. Later signings cannot retroactively free a place. */
  cover?: { held: string[]; fit: string[]; unavailable: string[]; injured?: string[]; released: string[] }[];
  keep?: string;
  /** Embedded for export and retry. It never occupies the club fixture’s live slot. */
  live?: LiveMatchRecord;
  /** Weeks of injury that waived the refusal when the watched teams left. */
  keptInjury?: number;
  /** Final score and lines, held without awards until the club interval settles. */
  pending?: RepReceipt;
}

/** A snapshot, independent of today's club, name and roster. */
export interface RepLine extends RepPick {
  name: string;
  played: boolean;
  tries: number;
  tackles: number;
  injury: number;
  xp?: number;
  welcomed?: true;
}

export interface RepReceipt {
  week: number;
  status: 'played';
  bush: number;
  beach: number;
  players: RepLine[];
  payment: number;
  refusal?: { playerId: string; name: string; cost: number };
}

export type RepGame = RepCall | RepBooking | RepReceipt | { week: number; status: 'cancelled' };

export type RepJob = 'title' | 'ladder' | 'retained';

export interface RepSeries {
  season: number;
  hashVersion: number;
  tier: FinanceTier;
  clubs: string[];
  support?: RepSide;
  /** Earned at annual entry. A missing field on an older series never grants a job. */
  job?: RepJob;
  /** Appended on the way into a rep week. A receipt replaces the booking in place. */
  games: RepGame[];
}
