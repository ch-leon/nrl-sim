import type { Snapshot } from '../match/core/snapshot';
import { NINES } from '../match/league/rules';
import { CLOSE_LATE_MINUTES, CLOSE_MARGIN, variantIndex } from '../match/view/commentary';
import type { CallerCue } from './callerC';

export type CallerRoutine = 'bomb' | 'intercept' | 'held' | 'scrum' | 'scrum-joke';
export type CallerLine = CallerCue & { scrumJoke?: true };
type Picture = Pick<Snapshot, 'clock' | 'score' | 'tick' | 'events'>;

/** Use the live ticker keys. A handling error and the scrum it causes get one call. */
export function callerRoutine(key: string, cue?: CallerLine): CallerRoutine | undefined {
  switch (key) {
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

/** The joke budget follows match events, even on a silent seek. Only the audio layer reads real time. */
export class CallerCGeneral {
  private readonly used = new Set<'payoff' | 'scrum'>();
  private lastHalf = 0;

  constructor(private readonly seed: number) {}

  choose(key: string, picture: Picture, cue?: CallerCue, trial?: 'straight' | 'cheeky'): CallerLine | undefined {
    const scrum = key === 'scrum:knock-on';
    if (!scrum && (!cue?.payoff || cue.milestone || cue.story)) return cue;
    const { clock, score, tick, events } = picture;
    const joke = scrum ? 'scrum' : 'payoff';
    if (!clock || !score || clock.half > 2 || clock.half === this.lastHalf || this.used.has(joke)
      || (2 * NINES.halfMinutes - clock.minute <= CLOSE_LATE_MINUTES && Math.abs(score.home - score.away) <= CLOSE_MARGIN)
      || events.some(e => callerInterruption(e.kind))) return;
    if (scrum && (trial === 'straight' || (!trial && variantIndex(3, this.seed, key, tick, 0) !== 0))) return;
    this.lastHalf = clock.half;
    this.used.add(joke);
    return scrum ? { scrumJoke: true } : cue;
  }
}
