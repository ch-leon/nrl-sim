import { SET_TACKLES } from '../../../config';
import type { Side } from '../../core/snapshot';
import type { Vec } from '../../core/vec';
import { ERROR_ADVANTAGE } from '../errorAdvantage';
import type { ScrumCause } from '../scrum';
import { LiveClock } from './clock';
import { other, type Player } from './types';

interface HandlingAdvantage {
  side: Side;
  since: number;
  mark: Vec;
  cause: ScrumCause;
  looseUntil: number;
  collected: { x: number; tick: number } | null;
}

export abstract class LiveErrorAdvantage extends LiveClock {
  protected errorAdvantage: HandlingAdvantage | null = null;

  protected beginErrorAdvantage(offender: Player, mark: Vec, cause: ScrumCause): void {
    const side = other(offender.side);
    const landing = this.ball.kind === 'flight' ? this.ball.t0 + this.ball.ticks : this.tick;
    this.errorAdvantage = { side, since: this.tick, mark: { ...mark }, cause, looseUntil: landing + ERROR_ADVANTAGE.looseTicks, collected: null };
    this.looseFor = null;
    this.events.push({ tick: this.tick, kind: 'advantage', side, detail: cause, text: `Advantage to ${this.names[side]} after the ${cause}` });
  }

  protected recallErrorAdvantage(): boolean {
    const a = this.errorAdvantage;
    if (!a) return false;
    this.errorAdvantage = null;
    const first = this.events.length;
    this.startScrum(a.side, a.mark, a.cause);
    this.markCalledBack(a.since, first);
    return true;
  }

  /** Return true if the offender was first to the ball. A second clean catch means the defence used its possession. */
  protected collectErrorBall(player: Player): boolean {
    const a = this.errorAdvantage;
    if (!a) return false;
    if (player.side !== a.side) return this.recallErrorAdvantage();
    if (a.collected) this.takeErrorAdvantage(player);
    else a.collected = { x: player.body.pos.x, tick: this.tick };
    return false;
  }

  protected takeErrorAdvantage(player: Player, tackleZero = false): void {
    const a = this.errorAdvantage;
    if (!a?.collected || a.side !== player.side) return;
    this.errorAdvantage = null;
    this.emit('advantage-over', tackleZero ? `Tackle zero — ${this.names[a.side]} have all ${SET_TACKLES} tackles`
      : `Advantage over — play on, ${this.names[a.side]}`, player);
    this.events[this.events.length - 1]!.detail = tackleZero ? 'tackle-zero' : a.cause;
  }

  protected takeErrorTackleZero(carrier: Player): boolean {
    if (!this.errorAdvantage?.collected || this.errorAdvantage.side !== carrier.side) return false;
    this.takeErrorAdvantage(carrier, true);
    return true;
  }

  protected stepErrorAdvantage(): void {
    const a = this.errorAdvantage;
    if (!a) return;
    if (this.phase.kind !== 'play' && this.phase.kind !== 'tackle') {
      this.errorAdvantage = null; // a penalty, whistle or score has settled play
      return;
    }
    if (!a.collected) {
      if (this.tick >= a.looseUntil) this.recallErrorAdvantage();
      return;
    }
    // A tackle already under way keeps its count through the wrestle. A second pass is settled at the catch.
    const h = this.holder();
    if (this.phase.kind !== 'play' || h?.side !== a.side) return;
    const gained = (h.body.pos.x - a.collected.x) * this.dirOf(a.side);
    if (gained >= ERROR_ADVANTAGE.gainM || this.tick - a.collected.tick >= ERROR_ADVANTAGE.possessionTicks) this.takeErrorAdvantage(h);
  }
}
