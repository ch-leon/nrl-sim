// src/match/balance/setPlays.ts — how set plays end and what they gain (#1813):
// the sim's own count of endings, and each launch set beside ordinary plays off
// the same restart, on the same tackle, from the same 10 m of field. Some plays
// only run near the line, so a plain average would flatter or punish them.
// It only looks: nothing here reads a random number or changes the sim.
import type { Side, SimEvent } from '../core/snapshot';
import { FIELD_LENGTH } from '../core/field';
import { PLAY_ENDINGS, livePlay, type LivePlayId, type PlayTally } from '../league/plays';
import { PLAYERS } from '../league/roles';
import type { Stat } from './stats';
import type { TickView } from './watch';

/** The strip of field a launch is matched on, metres. */
const BAND_M = 10;

/** What a launch gained, and ordinary plays from the same spots by its own side and the other. */
export interface Compared<T> {
  play: T;
  own: T;
  other: T;
}

export interface SetPlayRow extends PlayTally {
  /** Launches the comparison is over: those from a spot both sides also ran ordinary plays from. */
  compared: number;
  /** Metres a play. Absent for a kick play, and where nothing compares. */
  metres?: Compared<Stat>;
  /** The share that ended in a try before the next tackle or loss of the ball. */
  tries?: Compared<number>;
}

export interface SetPlayStats {
  matches: number;
  home: Partial<Record<LivePlayId, SetPlayRow>>;
  away: Partial<Record<LivePlayId, SetPlayRow>>;
}

/** Plays from one spot: how many and how many scored; and of those not kicked away, their metres. */
interface Sample {
  plays: number;
  tries: number;
  runs: number;
  sum: number;
  squares: number;
}
type Spots = Map<string, Sample>;

interface OpenPlay {
  /** The side as written, and the sim's end it is playing at. */
  side: Side;
  simSide: Side;
  id: LivePlayId | null;
  spot: string;
  dir: number;
  from: number;
  last: number;
  kicked: boolean;
}

const flipSide = (s: Side): Side => (s === 'home' ? 'away' : 'home');
const RESTARTS: Readonly<Record<string, string>> = { ruck: 'ptb', 'set-piece': 'tap', scrum: 'scrum' };
/** The play is over, whoever has it. */
const ENDS: ReadonlySet<string> = new Set([
  'tackle', 'big-hit', 'held-up', 'try', 'intercept', 'strip', 'handover', 'penalty', 'scrum', 'touch', 'on-full', 'dead-ball',
  'kickoff', 'drop-out', 'drop-goal', 'half-time', 'full-time',
]);
/** The side with the ball losing it; the other side spilling a kick does not end the play. */
const LOSSES: ReadonlySet<string> = new Set(['error', 'drop', 'loose']);

const mean = (s: Sample): number => s.sum / s.runs;
/** Squared standard error of a spot's mean metres. */
const meanVar = (s: Sample): number => (s.runs > 1 ? Math.max(0, s.squares - s.sum ** 2 / s.runs) / (s.runs - 1) / s.runs : 0);

export class SetPlayWatch {
  private readonly launches: Record<Side, Map<LivePlayId, Spots>> = { home: new Map(), away: new Map() };
  private readonly ordinary: Record<Side, Spots> = { home: new Map(), away: new Map() };
  private readonly tallies: Record<Side, Partial<Record<LivePlayId, PlayTally>>> = { home: {}, away: {} };
  private matches = 0;
  private open: OpenPlay | null = null;
  private prevPhase = '';

  /** One tick, after the step: its events, the view, the tackles made in the set and which way the side with the ball runs. `flip`: the sheets are swapped. */
  tick(events: readonly SimEvent[], view: TickView, tackles: number, dir: number, flip: boolean): void {
    this.follow(events, view);
    const restart = RESTARTS[this.prevPhase];
    if (view.phase === 'play' && restart) {
      this.close();
      const launch = events.find(e => e.kind === 'set-play' || e.kind === 'signature-play');
      const x = view.x();
      const toGo = dir > 0 ? FIELD_LENGTH - x : x;
      this.open = {
        side: flip ? flipSide(view.attacking) : view.attacking, simSide: view.attacking,
        // A special the coach called reads `posts-charge:coach`; a card's play keeps its level (`block-play:II`).
        id: launch ? launch.detail!.replace(/:coach$/, '') as LivePlayId : null,
        spot: `${restart}|${tackles}|${Math.floor(toGo / BAND_M)}`, dir, from: x, last: x, kicked: false,
      };
    }
    this.prevPhase = view.phase;
  }

  private follow(events: readonly SimEvent[], view: TickView): void {
    const p = this.open;
    if (!p) return;
    const holder: Side | null = view.holder < 0 ? null : view.holder < PLAYERS ? 'home' : 'away';
    let over = holder !== null && holder !== p.simSide;
    let scored = false;
    for (const e of events) {
      if (e.kind === 'kick' && e.side === p.simSide) p.kicked = true;
      if (e.kind === 'try' && e.side === p.simSide) scored = true;
      if (ENDS.has(e.kind) || (LOSSES.has(e.kind) && e.side === p.simSide)) over = true;
    }
    // The ball's last spot in his side's hands: a tackle, a loss or a kick stops the metres there.
    if (holder === p.simSide && !p.kicked) p.last = view.x();
    if (over || (view.phase !== 'play' && view.phase !== 'tackle')) this.close(scored);
  }

  private close(scored = false): void {
    const p = this.open;
    if (!p) return;
    this.open = null;
    let spots = this.ordinary[p.side];
    if (p.id) {
      const plays = this.launches[p.side];
      spots = plays.get(p.id) ?? new Map<string, Sample>();
      plays.set(p.id, spots);
    }
    const s = spots.get(p.spot) ?? { plays: 0, tries: 0, runs: 0, sum: 0, squares: 0 };
    spots.set(p.spot, s);
    s.plays++;
    if (scored) s.tries++;
    if (p.kicked) return;
    const metres = (p.last - p.from) * p.dir;
    s.runs++;
    s.sum += metres;
    s.squares += metres ** 2;
  }

  /** Full time: the sim's own count of its plays, by the side as written. */
  finish(run: Readonly<Record<Side, Partial<Record<LivePlayId, PlayTally>>>>, flip: boolean): void {
    this.close();
    this.prevPhase = '';
    this.matches++;
    for (const side of ['home', 'away'] as const) {
      const into = this.tallies[flip ? flipSide(side) : side];
      for (const [key, tally] of Object.entries(run[side])) {
        const id = key as LivePlayId;
        const sum = into[id] ??= { launched: 0, cameOff: 0, brokeDown: 0, intercepted: 0, tackledFirst: 0, fellApart: 0 };
        sum.launched += tally.launched;
        for (const how of PLAY_ENDINGS) sum[how] += tally[how];
      }
    }
  }

  result(): SetPlayStats {
    const rows = (side: Side): Partial<Record<LivePlayId, SetPlayRow>> => Object.fromEntries(
      Object.entries(this.tallies[side]).map(([id, tally]) => [id, { ...tally, ...this.compare(side, id as LivePlayId) }]));
    return { matches: this.matches, home: rows('home'), away: rows('away') };
  }

  /** The play against ordinary plays, each spot weighted by how often the play ran from it. */
  private compare(side: Side, id: LivePlayId): Pick<SetPlayRow, 'compared' | 'metres' | 'tries'> {
    const own = this.ordinary[side];
    const other = this.ordinary[flipSide(side)];
    const spots = [...this.launches[side].get(id) ?? []].filter(([spot]) => own.get(spot)?.runs && other.get(spot)?.runs);
    const compared = spots.reduce((n, [, s]) => n + s.plays, 0);
    if (compared === 0) return { compared };
    const runs = spots.reduce((n, [, s]) => n + s.runs, 0);
    const against = (from: Spots): Stat => ({
      mean: spots.reduce((a, [spot, s]) => a + s.runs * mean(from.get(spot)!), 0) / runs,
      se: Math.sqrt(spots.reduce((a, [spot, s]) => a + s.runs ** 2 * meanVar(from.get(spot)!), 0)) / runs,
    });
    const sum = spots.reduce((a, [, s]) => a + s.sum, 0);
    const squares = spots.reduce((a, [, s]) => a + s.squares, 0);
    const pooled: Sample = { plays: compared, tries: 0, runs, sum, squares };
    const tryRate = (from: Spots): number => spots.reduce((a, [spot, s]) => a + s.plays * from.get(spot)!.tries / from.get(spot)!.plays, 0) / compared;
    return {
      compared,
      ...(livePlay(id).kick || runs === 0 ? {} : { metres: { play: { mean: sum / runs, se: Math.sqrt(meanVar(pooled)) }, own: against(own), other: against(other) } }),
      tries: { play: spots.reduce((a, [, s]) => a + s.tries, 0) / compared, own: tryRate(own), other: tryRate(other) },
    };
  }
}
