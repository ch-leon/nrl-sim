import { SET_TACKLES } from '../config';
import { FIELD_LENGTH } from '../match/core/field';
import type { Side, SimEvent, Snapshot } from '../match/core/snapshot';
import { CLOSE_LATE_MINUTES, CLOSE_MARGIN, variantIndex } from '../match/view/commentary';
import type { CallerCue } from './callerC';

// The award is authoritative. A loose ball, advantage or a choice of kick isn't a whistle.
export const awardClips = ['scrum', 'forward', 'strip', 'handover', 'penalty', 'offside', 'high', 'recall', 'knock-play-on', 'forward-play-on'] as const;
type AwardClip = typeof awardClips[number];

export function awardClip(key: string): AwardClip | undefined {
  switch (key) {
    case 'scrum:knock-on': return 'scrum';
    case 'scrum:forward-pass': return 'forward';
    case 'play-on:knock-on':
    case 'zero:knock-on': return 'knock-play-on';
    case 'play-on:forward-pass':
    case 'zero:forward-pass': return 'forward-play-on';
    case 'strip': return 'strip';
    case 'handover': return 'handover';
    case 'penalty:recalled': return 'recall';
    case 'penalty:offside': return 'offside';
    case 'penalty:high': return 'high';
    case 'penalty:scuffle':
    case 'penalty': return 'penalty';
    default: return undefined;
  }
}

export function awardCaption(key: string, actor?: Side, coach?: Side): string | undefined {
  if (!actor || !coach) return;
  // The scrum feeder and successful tackler receive the ball. The offender and held runner lose it.
  const ours = actor === coach;
  switch (awardClip(key)) {
    case 'scrum': return 'Knock-on · ' + (ours ? 'Your feed' : 'Their feed');
    case 'forward': return 'Forward pass · ' + (ours ? 'Your feed' : 'Their feed');
    case 'knock-play-on':
    case 'forward-play-on': {
      const reason = key.endsWith(':knock-on') ? 'Knock-on' : 'Forward pass';
      return reason + (ours ? ' · Your ball' : ' · Their ball') + (key.startsWith('zero:') ? ' · Tackle zero' : ' · Play on');
    }
    case 'strip': return 'One-on-one strip · ' + (ours ? 'Your ball' : 'Their ball');
    case 'handover': return 'Held on the last · ' + (ours ? 'Their ball' : 'Your ball');
    case 'high':
    case 'offside':
    case 'recall':
    case 'penalty': {
      const reason = key === 'penalty:high' ? 'High tackle' : key === 'penalty:offside' ? 'Offside'
        : key === 'penalty:recalled' ? 'No advantage' : key === 'penalty:scuffle' ? 'Scuffle' : '';
      return (reason ? reason + ' · ' : '') + (ours ? 'Penalty to them' : 'Penalty to you');
    }
    default: return undefined;
  }
}

export type CallerRoutine = AwardClip | 'two' | 'twenty' | 'last' | 'short' | 'bomb' | 'intercept' | 'held' | 'scrum-joke';
export type CallerLine = CallerCue & { scrumJoke?: string; award?: string };
const scrumCaptions = [
  'That’s going straight in the group chat.',
  'Someone’s buttered the footy.',
  'Straight through the breadbasket!',
] as const;
type Picture = Pick<Snapshot, 'clock' | 'score' | 'tick' | 'events'>;

/** Use the live ticker keys. A handling error and the scrum it causes get one call. */
export function callerRoutine(key: string, cue?: CallerLine): CallerRoutine | undefined {
  switch (key) {
    case 'caller:two': return 'two';
    case 'caller:twenty': return 'twenty';
    case 'caller:last': return 'last';
    case 'caller:short': return 'short';
    case 'kick:bomb': return 'bomb';
    case 'intercept': return 'intercept';
    case 'held-up': return 'held';
    case 'scrum:knock-on': return cue?.scrumJoke ? 'scrum-joke' : 'scrum';
    default: return awardClip(key);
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

// Nines starts with the home side attacking towards increasing x and swaps ends at half time.
function direction(side: Side, half: number) {
  return (side === 'home') === (half === 1) ? 1 : -1;
}

/** Only called for clean breaks. A chaser behind the runner is not a defender left to beat. */
export function oneToBeat(event: Pick<SimEvent, 'side' | 'slot'>, { clock, players }: Pick<Snapshot, 'clock' | 'players'>): boolean {
  if (!clock || clock.half > 2 || !event.side) return false;
  const carrier = players.find(p => p.side === event.side && p.slot === event.slot);
  if (!carrier || carrier.binned || carrier.absent) return false;
  const dir = direction(event.side, clock.half);
  return players.filter(p => p.side !== event.side && !p.binned && !p.absent && (p.x - carrier.x) * dir > 0).length === 1;
}

/** The joke budget follows match events, even on a silent seek. Only the audio layer reads real time. */
export class CallerCGeneral {
  private readonly used = new Set<'payoff' | 'scrum'>();
  private lastHalf = 0;

  constructor(private readonly seed: number, private readonly halfMinutes: number) {}

  private handling: { side: Side; cause: 'knock-on' | 'forward-pass' } | undefined;

  /** Tackle zero replaces the cause in the settlement event. Rebuild it on silent seeks too. */
  eventKey({ kind, side, detail }: SimEvent, key: string): string {
    if (kind === 'advantage' && side && (detail === 'knock-on' || detail === 'forward-pass')) {
      this.handling = { side, cause: detail };
    } else if (kind === 'advantage-over') {
      const prior = this.handling;
      this.handling = undefined;
      if (detail === 'knock-on' || detail === 'forward-pass') return 'play-on:' + detail;
      if (detail === 'tackle-zero' && prior && prior.side === side) return 'zero:' + prior.cause;
    } else if (kind === 'scrum' || kind === 'penalty' || kind === 'try' || kind === 'half-time') {
      this.handling = undefined;
    }
    return key;
  }

  private twoHalf = 0;
  private twentyHalf = 0;
  private lastTackleHalf = 0;
  private shortPassHalf = 0;

  /** One opportunity per call per half, including play rebuilt silently on resume. */
  action({ phase, clock, tick, ball, events, attacking }: Snapshot, tackles: number) {
    if (!clock || clock.siren || clock.finished || clock.half > 2 || events.some(e => callerInterruption(e.kind))) return;
    if (phase?.kind === 'ruck' && phase.since === tick && tackles < SET_TACKLES) {
      if (tackles === SET_TACKLES - 1) {
        if (this.lastTackleHalf === clock.half) return;
        this.lastTackleHalf = clock.half;
        return 'caller:last';
      }
      if (attacking && this.twentyHalf !== clock.half) {
        const out = direction(attacking, clock.half) === 1 ? FIELD_LENGTH - ball.x : ball.x;
        if (Math.abs(out - 20) <= 1) {
          this.twentyHalf = clock.half;
          return 'caller:twenty';
        }
      }
      // Leave the opening exchanges clear for a pass or break.
      if (tackles === 2 && clock.seconds >= 30 && this.twoHalf !== clock.half) {
        this.twoHalf = clock.half;
        return 'caller:two';
      }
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
    if (!scrum) return cue;
    const index = variantIndex(scrumCaptions.length, this.seed, 'scrum-caption', tick, 0);
    return { scrumJoke: scrumCaptions[index]! };
  }
}
