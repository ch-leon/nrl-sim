// Observe Card Week calls from launch through the receiver's first carry.
// Only the match recorder and presentation consume these facts.
import type { BallState } from '../../core/ball';
import type { Side } from '../../core/snapshot';
import { hasWingFinish, traitLevel } from '../../../data/traits';
import { cardWeekPlayLine, type CardWeekPlay, type PlayParticipant } from '../cardWeekPlay';
import { PROP } from '../roles';
import { LiveCalls } from './calls';
import type { Player } from './types';

type Stage =
  | { kind: 'waiting' }
  | { kind: 'flight'; ball: BallState }
  | { kind: 'loose' }
  | { kind: 'carry'; startX: number; lastX: number };

interface Attempt {
  side: Side;
  dir: number;
  play: CardWeekPlay;
  stage: Stage;
}
const participant = ({ key, name, slot }: Player): PlayParticipant => ({ key, name, slot });

export abstract class LivePairingRecords extends LiveCalls {
  private readonly attempts: Attempt[] = [];

  protected recordCutOutLaunch(id: string, passer: Player, wing: Player, edge: 'left' | 'right'): void {
    if (!this.cardWeekPairings[passer.side] || id.split(':')[0] !== 'cut-out-winger') return;
    this.attempts.push({ side: passer.side, dir: this.dir, stage: { kind: 'waiting' },
      play: { play: 'cut-out-winger', passer: participant(passer), target: participant(wing), edge,
        matched: traitLevel(passer.traits, 'playmaker') > 0 && hasWingFinish(wing.traits),
        outcome: 'no-release', turnover: false } });
  }

  /** A botched script is distinct from a good read that cannot be released. */
  protected recordCutOutStop(passer: Player, reason: 'breakdown' | 'out-of-range' | 'unavailable'): void {
    const a = this.attempts.find(a => a.play.play === 'cut-out-winger' && a.stage.kind === 'waiting'
      && a.side === passer.side && a.play.passer.key === passer.key);
    if (!a) return;
    if (reason === 'breakdown') a.play.outcome = 'breakdown';
    else a.play.noReleaseReason = reason;
  }

  protected recordPropCarry(p: Player): void {
    if (p.slot !== PROP || !this.cardWeekPairings[p.side] || this.playCall() !== 'offload') return;
    if (this.attempts.some(a => a.play.play === 'offload' && a.stage.kind === 'waiting' && a.play.passer.key === p.key && a.side === p.side)) return;
    this.attempts.push({ side: p.side, dir: this.dir, stage: { kind: 'waiting' },
      play: { play: 'offload', passer: participant(p), matched: false, outcome: 'no-release', turnover: false } });
  }

  protected recordOffloadRelease(passer: Player, target: Player, preferred: boolean): void {
    this.recordPairRelease('offload', passer, target, preferred);
  }

  protected recordWingRelease(passer: Player, target: Player): void {
    this.recordPairRelease('cut-out-winger', passer, target,
      traitLevel(passer.traits, 'playmaker') > 0 && hasWingFinish(target.traits));
  }

  private recordPairRelease(play: CardWeekPlay['play'], passer: Player, target: Player, matched: boolean): void {
    const a = this.attempts.find(a => a.play.play === play && a.stage.kind === 'waiting' && a.side === passer.side && a.play.passer.key === passer.key);
    if (!a) return;
    a.play.target = participant(target);
    a.play.matched = matched;
    a.stage = { kind: 'flight', ball: this.ball };
  }

  protected recordPairCatch(ball: BallState, receiver: Player): void {
    const a = this.attempts.find(a => a.stage.kind === 'flight' && a.stage.ball === ball);
    if (!a) return;
    a.play.receiver = participant(receiver);
    if (receiver.side !== a.side) {
      this.finishPair(a, 'intercept', true);
    } else {
      a.play.matched &&= receiver.key === a.play.target?.key;
      a.stage = { kind: 'carry', startX: receiver.body.pos.x, lastX: receiver.body.pos.x };
    }
  }

  protected recordPairSpill(ball: BallState, receiver: Player): void {
    const a = this.attempts.find(a => a.stage.kind === 'flight' && a.stage.ball === ball);
    if (!a) return;
    a.play.spilledBy = participant(receiver);
    this.finishPair(a, 'spill', this.attacking !== a.side);
  }

  private finishPair(a: Attempt, outcome: CardWeekPlay['outcome'], turnover: boolean): void {
    this.attempts.splice(this.attempts.indexOf(a), 1);
    const play = { ...a.play, outcome, turnover };
    this.events.push({ tick: this.tick, kind: 'card-week-play', side: a.side, slot: play.passer.slot,
      player: play.passer.name, text: cardWeekPlayLine(play), cardWeekPlay: play });
  }

  protected resolvePairings(): void {
    if (!this.attempts.length) return;
    const holder = this.holder();
    const carrying = this.phase.kind === 'play' || this.phase.kind === 'tackle';
    for (const a of [...this.attempts]) {
      const lost = this.attacking !== a.side;
      const stage = a.stage;
      if (this.events.some(e => e.recalled)) {
        this.finishPair(a, 'recalled', lost);
        continue;
      }
      switch (stage.kind) {
        case 'waiting': {
          const eligible = a.play.play === 'cut-out-winger' ? this.scripted?.id.startsWith('cut-out-winger')
            : holder?.key === a.play.passer.key && this.playCall() === 'offload';
          if (!eligible || lost || this.finished || (a.play.play === 'offload' && !carrying)) {
            if (a.play.play === 'cut-out-winger' && a.play.outcome === 'no-release' && !a.play.noReleaseReason) {
              const tackled = this.phase.kind === 'tackle' && this.players[this.phase.carrier]?.key === a.play.passer.key;
              a.play.noReleaseReason = tackled ? 'tackled' : 'interrupted';
            }
            this.finishPair(a, a.play.outcome, lost);
          }
          break;
        }
        case 'flight':
          if (this.ball === stage.ball && !this.finished) break;
          a.stage = { kind: 'loose' };
          // A missed pass may bounce and be regathered several ticks later.
          if (holder || lost || this.phase.kind !== 'play' || this.finished) this.finishPair(a, 'incomplete', lost);
          break;
        case 'loose':
          if (holder || lost || this.phase.kind !== 'play' || this.finished) this.finishPair(a, 'incomplete', lost);
          break;
        case 'carry': {
          const receiver = this.at(a.side, a.play.receiver!.slot);
          if (receiver.key === a.play.receiver!.key) stage.lastX = receiver.body.pos.x;
          if (holder === receiver && receiver.key === a.play.receiver!.key && carrying && !lost && !this.finished) break;
          a.play.metres = Math.round((stage.lastX - stage.startX) * a.dir) || 0;
          this.finishPair(a, 'carry', lost);
          break;
        }
      }
    }
  }
}
