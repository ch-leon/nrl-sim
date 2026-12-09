// The lane choreographs a saved result. Its clock never advances the contest.
import type { ChallengeClash, ChallengeDefenceCall } from '../data/individualChallengeRules';
import type { ContactPlayer } from '../match/core/snapshot';
import { contactVariant, type ContactAnimation, type ContactKind } from '../match/view/contactAnimation';
import type { PlayerPicture } from '../match/view/playerPicture';

export const LANE_MARKER = 141;
export const CLASH_DURATION = 2550;
const START_X = 32;
const RUN_Y = 88;
const FINISH_X = 182;
const RUN_UP = { power: 750, angle: 910, controlled: 840 } as const;
const HIT_X = { shoot: 96, track: 110, wrap: 123 } as const;
const DEFENDER_X = { shoot: 170, track: 161, wrap: 147 } as const;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (start: number, end: number, t: number) => start + (end - start) * t;
const ease = (t: number) => { const p = clamp(t); return p * p * (3 - 2 * p); };
const stride = (distance: number, cycle: number) => Math.floor(Math.abs(distance) * 6 / cycle) % 6;

type ClashPicture = Pick<ChallengeClash, 'attack' | 'defence' | 'score' | 'role' | 'attackerId' | 'defenderId'>;
interface AthleteFrame { x: number; y: number; picture: PlayerPicture }
export interface LaneBurst {
  kind: 'step' | 'wrap' | 'hit';
  x: number;
  y: number;
  age: number;
}
export interface LaneFrame {
  carrier: AthleteFrame;
  defender: AthleteFrame;
  contact: ContactAnimation | null;
  burst: LaneBurst | undefined;
  settled?: boolean;
}

export function waitingFrame(carrier: string, defender: string, defence: ChallengeDefenceCall = 'track'): LaneFrame {
  return {
    carrier: { x: START_X, y: RUN_Y, picture: { who: carrier, action: 'carry', frame: 0, strideFrame: -1, possession: true, facing: 'side', left: false } },
    defender: { x: DEFENDER_X[defence], y: RUN_Y, picture: { who: defender, action: 'guard', frame: 0, strideFrame: -1, possession: false, facing: 'side', left: true } },
    contact: null,
    burst: undefined,
  };
}

function contactFrame(saved: ClashPicture, kind: ContactKind, age: number, reduced: boolean): ContactAnimation {
  const carrier: ContactPlayer = { side: saved.role === 'carry' ? 'home' : 'away', slot: 0, who: saved.attackerId };
  const defender: ContactPlayer = { side: saved.role === 'carry' ? 'away' : 'home', slot: 0, who: saved.defenderId };
  const approach = saved.defence === 'track' ? 'side' : 'front';
  // Land two quick poses, hold the shoulder briefly, then follow the recoil.
  const time = reduced || kind === 'wrap' ? age : Math.max(0, age - Math.min(55, Math.max(0, age - 72)));
  const tick = Math.floor(Math.min(time, saved.score === 1 ? 515 : 385) / 38);
  const resolveAt = kind !== 'wrap' ? 0 : 4;
  const resolvedTick = saved.score === 1 || tick < resolveAt ? null : resolveAt;
  return {
    contact: { startedTick: 0, carrier, defenders: [defender] },
    joined: [{ player: defender, tick: 0 }], kind, approach, variant: contactVariant(kind, approach),
    resolvedTick, phaseTick: resolvedTick ?? 0, tick,
    phase: resolvedTick === null ? 'contact' : kind === 'break' ? 'escape' : 'ground',
    holder: carrier,
  };
}

export function clashFrame(saved: ClashPicture, elapsedMs: number, reduced = false): LaneFrame {
  const ms = Math.max(0, Math.min(CLASH_DURATION, elapsedMs));
  const hitAt = RUN_UP[saved.attack] + (saved.defence === 'shoot' ? -60 : 0);
  const age = ms - hitAt;
  const run = clamp(ms / hitAt);
  const impactX = HIT_X[saved.defence];
  const cut = saved.attack === 'angle';
  const cleanStep = cut && saved.score === 2;
  const { carrier, defender } = waitingFrame(saved.attackerId, saved.defenderId, saved.defence);
  const carryPicture = carrier.picture;
  const defendPicture = defender.picture;

  // The angler slows over the plant and bursts across the other lane. On a
  // clean step the defender commits to the feint and the two never collide.
  const travel = cut ? run * .66 + .34 * ease((run - .63) / .37)
    : saved.attack === 'power' ? .18 * run + .82 * run ** 1.65 : run;
  const cutY = (t: number) => RUN_Y - 15 * ease(t / .52) + (cleanStep ? 29 : 20) * ease((t - .57) / .39);
  carrier.x = mix(START_X, impactX, travel);
  carrier.y = cut ? cutY(run) : RUN_Y;
  const defenderStart = defender.x;
  const defenderTravel = saved.defence === 'shoot' ? clamp((run - .15) / .85) ** 1.5
    : saved.defence === 'wrap' ? ease((run - .47) / .45) : run;
  defender.x = mix(defenderStart, impactX + 16, defenderTravel);
  defender.y = cleanStep ? mix(RUN_Y, RUN_Y - 12, ease((run - .28) / .6))
    : saved.defence === 'track' ? mix(RUN_Y + 6 * Math.sin(run * Math.PI), carrier.y, ease(run))
    : mix(RUN_Y, carrier.y, ease((run - .48) / .52));
  const carryStride = stride(carrier.x - START_X, saved.attack === 'controlled' ? 21 : 29);
  const defendStride = stride(defenderStart - defender.x, 24);
  const carryMove = cut && run >= .44 && run < .89 ? run < .62 ? 'cutBack' : 'cutForward'
    : saved.attack === 'power' && run >= .78 ? 'shoulder' : run > .86 ? 'drive' : undefined;
  carrier.picture = {
    ...carryPicture, frame: carryStride,
    strideFrame: ms === 0 ? -1 : saved.attack === 'controlled' ? carryStride + 6 : carryStride,
    ...(carryMove ? { movement: carryMove } : {}),
  };
  const set = saved.defence === 'wrap';
  const defendMove = saved.defence === 'shoot' ? run >= .78 ? 'shoulder' : 'drive'
    : set ? 'brake' : cut && run >= .32 ? 'shuffleBack' : undefined;
  defender.picture = {
    ...defendPicture, action: set || run < .15 || run >= .85 ? 'guard' : 'run',
    frame: run >= .85 ? 1 : defendStride,
    strideFrame: run <= .15 || (set && (run < .47 || run >= .92)) ? -1 : defendStride,
    ...(defendMove ? { movement: defendMove } : {}),
  };
  const plantAt = hitAt * .59;
  const plantAge = ms - plantAt;
  const plant = cut && plantAge >= 0 && plantAge < 220
    ? { kind: 'step' as const, x: mix(START_X, impactX, .59 * .66), y: cutY(.59), age: plantAge }
    : undefined;
  if (age < 0) return { carrier, defender, contact: null, burst: plant };

  if (cleanStep) {
    carrier.x = mix(impactX, FINISH_X, 1 - (1 - clamp(age / 620)) ** 1.65);
    carrier.y = mix(cutY(1), RUN_Y + 3, ease(age / 570));
    const gait = stride(carrier.x - START_X, 27);
    carrier.picture = { ...carryPicture, frame: gait, strideFrame: age < 620 ? gait : -1,
      ...(age < 165 ? { movement: 'drive' } : {}) };
    defender.x = impactX + 16 - 21 * ease(age / 235);
    defender.y = RUN_Y - 12 + 2 * ease(age / 280);
    defender.picture = {
      ...defendPicture, action: age < 240 ? 'tackle' : 'handsOnHips',
      frame: Math.min(5, Math.floor(age / 45)), left: age < 300,
    };
    return { carrier, defender, contact: null, burst: undefined, settled: age >= 540 };
  }

  const heavy = saved.attack === 'power' || saved.defence === 'shoot';
  const burst = age < 300
    ? { kind: heavy ? 'hit' as const : 'wrap' as const, x: impactX + 9, y: carrier.y, age }
    : undefined;
  if (saved.score === 2) {
    const releaseAt = 370;
    const fend = saved.attack === 'controlled';
    const exitX = impactX + 16;
    carrier.x = age < releaseAt ? mix(impactX, exitX, ease(age / releaseAt))
      : mix(exitX, FINISH_X, 1 - (1 - clamp((age - releaseAt) / 590)) ** 1.55);
    carrier.y = mix(carrier.y, RUN_Y + 2, ease(age / 490));
    defender.x = impactX + 16 + 13 * ease(age / 275);
    defender.y += (fend ? -8 : 5) * ease(age / 300);
    if (!fend && age < releaseAt) return { carrier, defender, contact: contactFrame(saved, 'break', age, reduced), burst };
    const gait = stride(carrier.x - START_X, 26);
    const armOut = fend && age < 200;
    carrier.picture = { ...carryPicture, frame: armOut ? Math.min(5, 2 + Math.floor(age / 48)) : gait, strideFrame: age < 960 ? gait : -1,
      action: armOut ? 'fend' : 'carry',
      ...(age < 575 ? { movement: 'drive' } : {}) };
    defender.picture = fend && age < 230
      ? { ...defendPicture, action: 'tackled', frame: Math.floor(age / 45) }
      : { ...defendPicture, action: 'down', frame: 2, left: false };
    return { carrier, defender, contact: null, burst, settled: age >= 810 };
  }

  const stopped = saved.score === 0 && saved.defence === 'shoot';
  const finish = saved.score === 1 ? LANE_MARKER : impactX + (stopped ? -12 : 5);
  const drive = ease((age - (stopped ? 35 : 0)) / (stopped ? 250 : 505));
  carrier.x = mix(impactX, finish, drive);
  defender.x = carrier.x + 16;
  const contact = contactFrame(saved, stopped ? 'dominant' : 'wrap', age, reduced);
  return { carrier, defender, contact, burst, settled: age >= (stopped ? 420 : 570) };
}
