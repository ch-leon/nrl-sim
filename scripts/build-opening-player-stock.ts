/** Materialise once at authoring time. Keep v1 players unchanged after release. */
import { writeFileSync } from 'node:fs';
import type { CanonicalPlayer, OpeningCohort } from '../src/content/career/playerCatalogue';
import { AU_PACK } from '../src/content/au';
import { AU_CAREER_PROFILE } from '../src/content/career/au';
import { BIG_THREE_SQUAD_SIZE, bigThreeForProfile } from '../src/content/career/bigThree';
import type { Player, PlayerStats, Position } from '../src/core/state';
import { generatePlayerAround, overallRating, POSITIONS, shownStats } from '../src/data/player';
import { finnMarlowV1 } from '../src/content/career/finnMarlow.v1';
import { ACADEMY_SQUAD } from '../src/data/roguelite';
import { LINEUP_SLOTS } from '../src/systems/lineup';
import { createCeilings } from '../src/systems/potential';
import { RIVAL_DEPTH_GAP, RIVAL_SQUAD_SIZE } from '../src/systems/rivals';
import { makeRng } from '../src/utils/rng';

const rng = makeRng(0x1175f007);
const players: CanonicalPlayer[] = [];
const regulars: Record<string, string> = {};
const counts = new Map<OpeningCohort, number>();
const preferredNames = [
  'Nev Turnstile', 'Bazza Backchat', 'Glen Gazebo', 'Clive Cramp', 'Ronnie Rattlegun', 'Bruce Backpedal',
  'Terry Two-Touch', 'Murray Muzzell', 'Wes Wobble', 'Pat Pothole', 'Des Deadleg', 'Cam Cutback',
  'Trent Tinnies', 'Gus Gutteridge', 'Len Longneck', 'Ned Kneebone', 'Ray Ruckus', 'Col Sandbag',
  'Beau Breadknife', 'Eddie Esky', 'Mick Mudflap', 'Alfie Airball', 'Ken Kettledrum', 'Dale Docket',
];
const taken = new Set([...preferredNames, 'Mick Barrow', 'Merv Clatterbuck', 'Darryl Halfstep', 'Kel Paddock', 'John Sampson', 'Finn Marlow', 'Clancy Tacklebox', 'Reg Tie-Up']);

function signedProfile(source: Player, id: string, cohort: OpeningCohort, name: string, ceilings = createCeilings({ ...source, id })): CanonicalPlayer {
  const stats = { ...source.stats };
  const maximums = { ...stats, ...ceilings };
  return { id, cohort, name, age: source.age, position: source.position, stats, ceilings: maximums,
    injuryRisk: source.injuryRisk, traits: source.traits };
}

function generateProfile(cohort: OpeningCohort, position: Position, target: number, options: { age?: number; name?: string; tolerance?: number } = {}): CanonicalPlayer {
  const number = (counts.get(cohort) ?? 0) + 1;
  counts.set(cohort, number);
  const id = `v1-${cohort}-${String(number).padStart(3, '0')}`;
  const tolerance = options.tolerance ?? 2.75;
  let source: Player;
  do {
    source = generatePlayerAround(rng, target, { position, ...(options.age === undefined ? {} : { age: options.age }), names: AU_PACK.names });
  } while (Math.abs(overallRating(source) - target) > tolerance || (!options.name && taken.has(source.name)));
  const name = options.name ?? source.name;
  taken.add(name);
  // A generated half can be a better kicker than ball handler or vice versa.
  if (shownStats(position).includes('kicking')) {
    const delta = rng.int(-5, 5);
    source.stats = { ...source.stats, kicking: Math.max(1, Math.min(100, source.stats.kicking + delta)),
      handling: Math.max(1, Math.min(100, source.stats.handling - delta)) };
  }
  const profile = signedProfile(source, id, cohort, name);
  players.push(profile);
  return profile;
}

function authored(cohort: OpeningCohort, name: string, position: Position, age: number, stats: PlayerStats, ceilingOverrides: Partial<PlayerStats> = {}): void {
  const id = `v1-${cohort}-${name.toLowerCase().replaceAll(' ', '-')}`;
  const source = { ...generatePlayerAround(rng, 50, { position, age, names: AU_PACK.names }), stats, traits: [] };
  players.push(signedProfile(source, id, cohort, name, { ...createCeilings({ ...source, id }), ...ceilingOverrides }));
}

authored('captain', 'Mick Barrow', 'prop', 28, { speed: 37, strength: 52, stamina: 46, handling: 21, kicking: 13, footyIQ: 33 });
authored('premier', 'Merv Clatterbuck', 'prop', 25, { speed: 55, strength: 88, stamina: 38, handling: 19, kicking: 12, footyIQ: 63 }, { stamina: 42 });
authored('premier', 'Darryl Halfstep', 'winger', 23, { speed: 85, strength: 57, stamina: 21, handling: 39, kicking: 14, footyIQ: 63 }, { handling: 43 });
authored('premier', 'Kel Paddock', 'halfback', 26, { speed: 52, strength: 21, stamina: 19, handling: 67, kicking: 84, footyIQ: 41 }, { footyIQ: 45 });
authored('later', 'John Sampson', 'centre', 24, { speed: 87, strength: 82, stamina: 23, handling: 90, kicking: 18, footyIQ: 77 });

players.push(finnMarlowV1);
authored('preset', 'Clancy Tacklebox', 'halfback', 26,
  { speed: 46, strength: 22, stamina: 19, handling: 51, kicking: 50, footyIQ: 53 });
authored('preset', 'Reg Tie-Up', 'prop', 32,
  { speed: 28, strength: 34, stamina: 25, handling: 17, kicking: 12, footyIQ: 33 });

const bigThree = bigThreeForProfile(AU_CAREER_PROFILE.id)!;
const tiers = ['local', 'championship', 'premier'] as const;
let regularIndex = 0;
for (const division of AU_CAREER_PROFILE.divisions) {
  const cohort = tiers[division.rank]!;
  for (const entrant of division.entrants) {
    const { clubId, strength } = entrant;
    if (clubId === 'player') continue;
    const regularPosition = POSITIONS[regularIndex % POSITIONS.length]!;
    const regular = generateProfile(cohort, regularPosition, strength - 1, { name: preferredNames[regularIndex++]! });
    regulars[clubId] = regular.id;
    for (const position of POSITIONS) {
      if (regularPosition !== position) generateProfile(cohort, position, strength - 1);
      generateProfile(cohort, position, strength - RIVAL_DEPTH_GAP);
    }
    if (Object.prototype.hasOwnProperty.call(bigThree, clubId)) continue;
    for (let index = BIG_THREE_SQUAD_SIZE; index < RIVAL_SQUAD_SIZE; index++) {
      generateProfile(cohort, POSITIONS[(regularIndex * 2 + index) % POSITIONS.length]!, strength - 1);
    }
  }
  // Give each position additional heads at nearby clubs and both squad levels.
  const rivals = division.entrants.filter(club => club.clubId !== 'player');
  for (const [clubIndex, entrant] of rivals.entries()) {
    for (let index = 0; index < 3; index++) {
      const position = POSITIONS[(regularIndex + clubIndex * 3 + index * 3) % POSITIONS.length]!;
      generateProfile(cohort, position, entrant.strength - (index === 1 ? RIVAL_DEPTH_GAP : 1));
    }
  }
}

for (const position of POSITIONS) {
  for (const target of [37, 41, 45]) {
    generateProfile('local', position, target);
    generateProfile('local', position, target);
  }
  if (!['prop', 'lock'].includes(position)) {
    for (const target of [78, 80, 81]) generateProfile('standout', position, target, { tolerance: 0.75 });
  }
  // The old ordinary market can draw every position across its rating curve.
  for (const target of [34, 39, 43, 47, 49, 51, 53, 55, 57, 60, 64, 69]) {
    generateProfile('market', position, target, { tolerance: 1.5 });
  }
}

for (const offset of [-4, 0, 4]) {
  for (const [index, position] of LINEUP_SLOTS.entries()) {
    const junior = ACADEMY_SQUAD.juniors.find(p => p.position === position && (position !== 'centre' || index === 3));
    generateProfile('academy', position, (junior?.target ?? ACADEMY_SQUAD.starters.target) + offset,
      { age: junior?.age ?? rng.int(...ACADEMY_SQUAD.starters.ages) });
    generateProfile('academy', position, (junior?.target ?? ACADEMY_SQUAD.starters.target) + offset,
      { age: junior?.age ?? rng.int(...ACADEMY_SQUAD.starters.ages) });
  }
  for (const position of ACADEMY_SQUAD.reserves.positions) {
    generateProfile('academy', position, ACADEMY_SQUAD.reserves.target + offset, { age: rng.int(...ACADEMY_SQUAD.reserves.ages) });
  }
}

// Reserve ages and the difficulty-specific rating bands make these eight
// roles the tightest Academy slots. Give each role a second candidate.
for (const offset of [-4, 0, 4]) {
  for (const position of ACADEMY_SQUAD.reserves.positions) {
    generateProfile('academy', position, ACADEMY_SQUAD.reserves.target + offset, { age: rng.int(...ACADEMY_SQUAD.reserves.ages) });
  }
}

const namedEntries = { [finnMarlowV1.id]: 'finnMarlowV1', 'v1-later-john-sampson': 'johnSampsonV1' };
const entryLines = players.map(player => `    ${namedEntries[player.id] ?? JSON.stringify(player)},`).join('\n');
const output = `// Materialised by scripts/build-opening-player-stock.ts. Frozen opening edition. Add new cohorts in separate files.\nimport type { CanonicalPlayer } from './playerCatalogue';\nimport { finnMarlowV1 } from './finnMarlow.v1';\nimport { johnSampsonV1 } from './johnSampson.v1';\n\nexport const openingPlayersV1 = {\n  regulars: ${JSON.stringify(regulars, null, 2).replaceAll('\n', '\n  ')},\n  players: [\n${entryLines}\n  ] satisfies readonly CanonicalPlayer[],\n};\n`;
writeFileSync(new URL('../src/content/career/players.v1.ts', import.meta.url), output, { flag: 'wx' });
console.log(Object.fromEntries(counts), `total ${players.length}`);
