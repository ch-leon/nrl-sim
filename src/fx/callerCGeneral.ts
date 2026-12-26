import { SET_TACKLES } from '../config';
import type { Side, Snapshot } from '../match/core/snapshot';
import { CLOSE_LATE_MINUTES, CLOSE_MARGIN, variantIndex } from '../match/view/commentary';
import type { CallerCue } from './callerC';

export type CallerRoutine = 'last' | 'short' | 'bomb' | 'intercept' | 'held' | 'scrum' | 'scrum-joke';
export type CallerLine = CallerCue & { scrumJoke?: true };
type Picture = Pick<Snapshot, 'clock' | 'score' | 'tick' | 'events'>;

/** Use the live ticker keys. A handling error and the scrum it causes get one call. */
export function callerRoutine(key: string, cue?: CallerLine): CallerRoutine | undefined {
  switch (key) {
    case 'caller:last': return 'last';
    case 'caller:short': return 'short';
    case 'kick:bomb': return 'bomb';
    case 'intercept': return 'intercept';
    case 'held-up': return 'held';
    case 'scrum:knock-on': return cue?.scrumJoke ? 'scrum-joke' : 'scrum';
    default: return undefined;
  }
}

export function callerInterruption(kind: string): boolean {
  return kind === 'injury' || kind === 'penalty' || kind === 'sin-bin' || kind === 'scuffle' || kind === 'coach-call';
}

export function takesLead(side: Side | undefined, before: Snapshot['score'], after: Snapshot['score']): boolean {
  if (!side || !before || !after || before.home + before.away === 0) return false;
  const other = side === 'home' ? 'away' : 'home';
  return before[side] <= before[other] && after[side] > after[other];
}

/** The joke budget follows match events, even on a silent seek. Only the audio layer reads real time. */
export class CallerCGeneral {
  private readonly used = new Set<'payoff' | 'scrum'>();
  private lastHalf = 0;

  constructor(private readonly seed: number, private readonly halfMinutes: number) {}

  private lastTackleHalf = 0;
  private shortPassHalf = 0;

  /** One opportunity per call per half, including play rebuilt silently on resume. */
  action({ phase, clock, tick, ball, events }: Snapshot, tackles: number) {
    if (!clock || clock.siren || clock.finished || clock.half > 2 || events.some(e => callerInterruption(e.kind))) return;
    if (phase?.kind === 'ruck' && phase.since === tick && tackles === SET_TACKLES - 1
      && this.lastTackleHalf !== clock.half) {
      this.lastTackleHalf = clock.half;
      return 'caller:last';
    }
    const pass = ball.flight;
    if (this.shortPassHalf === clock.half || pass?.via !== 'pass' || pass.startedTick !== tick
      || !pass.source || !pass.receiver || pass.source.player.side !== pass.receiver.side) return;
    const distance = Math.hypot(pass.to.x - pass.from.x, pass.to.y - pass.from.y);
    if (distance >= 1 && distance <= 4) {
      this.shortPassHalf = clock.half;
      return 'caller:short';
    }
    return;
  }

  choose(key: string, picture: Picture, cue?: CallerCue, trial?: 'straight' | 'cheeky'): CallerLine | undefined {
    const scrum = key === 'scrum:knock-on';
    if (!scrum && (!cue?.payoff || cue.milestone || cue.story)) return cue;
    const { clock, score, tick, events } = picture;
    const joke = scrum ? 'scrum' : 'payoff';
    if (!clock || !score || clock.half > 2 || clock.half === this.lastHalf || this.used.has(joke)
      || (2 * this.halfMinutes - clock.minute <= CLOSE_LATE_MINUTES && Math.abs(score.home - score.away) <= CLOSE_MARGIN)
      || events.some(e => callerInterruption(e.kind))) return;
    if (scrum && (trial === 'straight' || (!trial && variantIndex(3, this.seed, key, tick, 0) !== 0))) return;
    this.lastHalf = clock.half;
    this.used.add(joke);
    return scrum ? { scrumJoke: true } : cue;
  }
}
