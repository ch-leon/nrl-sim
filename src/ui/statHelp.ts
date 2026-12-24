// src/ui/statHelp.ts — what each shown stat does for the job a man plays (#546), for the player page.
// Every line says what the live match reads today, so a rule that moves takes its line with it:
// the plan ratings (match/league/fit.ts), the contact, step and pass odds (contest.ts), the wrestle
// (wrestle.ts), legs and sprints (fatigue.ts, gas.ts), kicks (goals.ts, kickoff.ts, lastTackle.ts),
// ball-watching (lapse.ts), the fullback's dive (cornerCover.ts), scrums (scrum.ts), set plays
// (plays.ts) and the captain's call (penalties.ts). No line names the footy IQ stat: the content pack does,
// on the page. The plans are named in words, as the club shell takes no new imports from the league code
// (ARCHITECTURE.md §1.3); tests/ui/statHelp.test.ts holds them to PRESET_LABEL and the plan ratings. Pure.

import type { PlayerStats, Position } from '../core/state';
import { POSITION_GROUPS, shownStats, type PositionGroup } from '../data/player';

type StatLines = Partial<Record<keyof PlayerStats, string>>;

const BY_GROUP: Readonly<Record<PositionGroup, StatLines>> = {
  'outside-backs': {
    speed: 'Pace to make a break, chase a kick and run a man down. Drives Expansive, Kick-chase and Slide.',
    handling: 'Holds passes and high balls, and helps him step a defender. Helps Expansive.',
    strength: 'Busts tackles with the ball, makes them without it, and wins more of the wrestle.',
    footyIQ: 'Reads the edge in defence. With Speed, it drives Slide. If it’s low, he gets caught ball-watching.',
  },
  halves: {
    handling: 'Holds passes, throws more of them and sells a better dummy. Helps Expansive.',
    kicking: 'Straighter shots at goal. The better boot gets more of the last-tackle kicks, and your best one drives Kick-chase.',
    footyIQ: 'Runs the attack. With Handling, it sells the dummy and helps Expansive.',
    speed: 'Pace to run into a gap, step a defender and get across in defence.',
  },
  hooker: {
    handling: 'Holds passes, and helps him step a defender when he runs it himself.',
    footyIQ: 'Defends the middle. With Strength, it drives Compressed and helps Rush. It helps a little in the wrestle and the scrum.',
    stamina: 'Keeps his legs under him late in the half, and gives him longer sprints. Helps Rush and All-out.',
    strength: 'Makes tackles in the middle, wins the wrestle and shoves in the scrum. Drives Tight and Compressed.',
  },
  forwards: {
    strength: 'Bends the line, makes his tackles, wins the wrestle and shoves in the scrum. Drives Tight and Compressed.',
    stamina: 'Keeps his legs under him late in the half, and more fight in the tackle. Helps Rush and All-out.',
    speed: 'Hits the line faster, so he’s harder to stop. Helps Tight a little.',
    footyIQ: 'Holds up in contact. With Strength, it drives Compressed and helps Rush. If it’s low, he gets caught ball-watching.',
  },
};

/** Where one position's job differs from the rest of its group. */
const BY_POSITION: Partial<Record<Position, StatLines>> = {
  fullback: {
    footyIQ: 'Sweeps at the back. With Strength, it helps him stop a man diving for the corner. With Speed, it drives Slide.',
  },
  halfback: {
    kicking: 'Straighter shots at goal and deeper kick-offs. The better boot gets more of the last-tackle kicks, and your best one drives Kick-chase.',
  },
};

/** Said of the IQ stat whatever his job: the set plays' minimums and the captain's call. */
const IQ_FOR_ALL = 'Each set play needs a minimum from the men in it. A smart captain takes the points on a slimmer chance.';

/** What `key` does for a man in `position`, or null for a stat his page doesn't show. */
export function statHelp(position: Position, key: keyof PlayerStats): string | null {
  if (!shownStats(position).includes(key)) return null;
  const line = BY_POSITION[position]?.[key] ?? BY_GROUP[POSITION_GROUPS[position]][key]!;
  return key === 'footyIQ' ? `${line} ${IQ_FOR_ALL}` : line;
}
