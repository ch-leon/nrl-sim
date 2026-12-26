// The Hotplate, part 1. Only the seasonal series will opt a career in.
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
export const REP_TEAMS: Record<RepSide, { name: string; colors: [string, string] }> = {
  bush: { name: 'Bush', colors: ['#ad561d', '#fff2ce'] },
  beach: { name: 'Beach', colors: ['#107fa6', '#ffffff'] },
};
