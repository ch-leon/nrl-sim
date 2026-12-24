// Scripted coaches for BIFF (#1803): a few ways to play, at human-like speed, against any rival.
// Used by scripts/biff-styles.ts for the win-rate table and by the test that holds its shape.
import { attack, chargeTime, createFight, step, tellFor, type Fight, type Move, type Profile } from '../../src/match/biff/fight';
import { makeRng } from '../../src/utils/rng';

export const STYLES = ['mash', 'mashTug', 'tugHeavy', 'read', 'learner'] as const;
export type Style = (typeof STYLES)[number];

/** How a coach's hands and eyes behave. Seconds. */
const HUMAN = {
  tap: [.13, .22], // between mashed presses
  react: [.24, .36], // from the call to a decision
  miss: .2, // calls not acted on at all
  slowReact: [.32, .5], // the same two for a first-time coach
  slowMiss: .5,
  counter: [.16, .3], // from "Open!" to the punch
  timing: .07, // spread of a timed block or lean, either way
  lead: .1, // aims to block this long before contact
  jabGap: [.7, 1.3], // between a reader's own jabs when nothing is coming
  jabStamina: 75, // and the least stamina he jabs with
  tugGap: [.3, .6], // from a tug to starting a heavy, and back
  overHold: [.15, .4], // how much too long a heavy is held
} as const;

const FRAME = 1 / 60;

export function playFight(style: Style, mine: Profile, rival: Profile, seed: number): 'win' | 'draw' | 'loss' {
  const { next } = makeRng(seed);
  const between = ([lo, hi]: readonly [number, number]): number => lo + (hi - lo) * next();
  const f: Fight = createFight(mine, rival);
  const { you, cpu } = f;
  let now = 0, press = between(HUMAN.react), heavyAt = -1, tugged = false;
  let seen: object | null = null, guardAt = -1, leanAt = -1, dropAt = -1, punchAt = -1;
  while (!f.result) {
    now += FRAME;
    if (you.stun) { you.charging = false; heavyAt = -1; }
    if (heavyAt >= 0 && now >= heavyAt) { you.charging = false; heavyAt = -1; attack(you, 'heavy'); }
    if (style === 'mash' || style === 'mashTug') {
      if (now >= press) {
        press = now + between(HUMAN.tap);
        attack(you, style === 'mashTug' && !you.tugCooldown && next() < .4 ? 'tug' : 'jab');
      }
    } else if (style === 'tugHeavy') {
      if (now >= press && heavyAt < 0 && !you.action && !you.stun) {
        if (tugged) {
          you.charging = true;
          you.chargeAge = 0;
          heavyAt = now + chargeTime + between(HUMAN.overHold);
          tugged = false;
        } else tugged = you.stamina >= 51 && attack(you, 'tug');
        press = now + between(HUMAN.tugGap);
      }
    } else {
      const cue = cpu.action && !cpu.action.landed ? cpu.action : null;
      if (cue && cue !== seen) {
        seen = cue;
        if (next() >= (style === 'learner' ? HUMAN.slowMiss : HUMAN.miss)) {
          // He has learnt this rival's usual rhythm, not the length of this one swing.
          const due = now + usualWind(f, cue.kind) + (next() + next() - 1) * HUMAN.timing;
          const ready = now + between(style === 'learner' ? HUMAN.slowReact : HUMAN.react);
          if (cue.kind === 'heavy') { leanAt = Math.max(ready, due - .2); dropAt = leanAt + .3; }
          else if (cue.kind !== 'tug') { guardAt = Math.max(ready, due - HUMAN.lead); dropAt = guardAt + .35; }
        }
      }
      if (guardAt >= 0 && now >= guardAt) { you.guard = true; guardAt = -1; }
      if (leanAt >= 0 && now >= leanAt) { you.move = -1; leanAt = -1; }
      if (dropAt >= 0 && now >= dropAt) { you.guard = false; you.move = 0; dropAt = -1; }
      if (you.counter > 0 && punchAt < 0) punchAt = now + between(HUMAN.counter);
      if (punchAt >= 0 && now >= punchAt) {
        you.guard = false; you.move = 0; dropAt = -1; punchAt = -1;
        attack(you, 'jab');
      }
      // With nothing coming, he throws the odd jab so he isn't only waiting.
      if (now >= press && !cpu.action && !you.counter && !you.guard && !you.move && you.stamina > HUMAN.jabStamina) {
        press = now + between(HUMAN.jabGap);
        attack(you, 'jab');
      }
    }
    step(f, FRAME, next);
  }
  return f.result;
}

function usualWind({ cpu }: Fight, kind: Move): number {
  const base = { jab: .145, heavy: .32, tug: .18 }[kind] / cpu.profile.speed;
  return base + tellFor(cpu.profile, kind);
}
