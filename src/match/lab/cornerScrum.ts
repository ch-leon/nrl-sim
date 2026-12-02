import type { TeamSheet } from '../../sim/events';
import { FIELD_LENGTH } from '../core/field';
import { LiveSim, type LiveOptions } from '../league/live';
import { formationTarget, ROLES } from '../league/roles';

/** One reproducible error. From the bounce onwards the referee, the pack and the halves run the match. */
export class CornerScrumMatch extends LiveSim {
  constructor(home: TeamSheet, away: TeamSheet, seed: number, opts: LiveOptions = {}) {
    super({ ...home, plays: ['long-ball'] }, away, seed, opts);
    this.phase = { kind: 'play' };
    this.attacking = this.lastTouch = 'away';
    this.dir = this.dirOf('away');
    this.mark = { x: this.dir < 0 ? FIELD_LENGTH - 3 : 3, y: 2 };
    for (const p of this.players) {
      p.target = formationTarget(ROLES[p.slot]!, this.mark, this.dir, p.side === this.attacking);
      p.body.pos = { ...p.target };
    }
    const carrier = this.at('away', 1);
    carrier.body.pos = { ...this.mark };
    this.ball = { kind: 'held', by: this.indexOf(carrier) };
  }

  protected override stepPlay(): void {
    if (this.tick !== 1) { super.stepPlay(); return; }
    const carrier = this.at('away', 1);
    this.emit('error', `${carrier.name} knocks on into touch`, carrier);
    this.events[this.events.length - 1]!.detail = 'knock-on';
    this.react(carrier, 'error');
    this.bounce(this.mark, { x: this.dir * 0.2, y: -1 }, 4, 10);
    this.knockedOn(carrier, this.mark);
  }
}
