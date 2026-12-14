import { type Game, advance, call, OPEN, CLOSE, END } from '../domain/game';

// Project an absolute timestamp into the broadcast. Rounding each frame's
// delta would shorten the coaching window differently at 30, 60 and 120 Hz.
export class FairClock {
  private origin = 0;
  private pace = 1;
  private turn = 1;

  sync(elapsed: number, now: number, pace: number, slow: boolean) {
    this.pace = pace;
    this.turn = slow ? 2 : 1;
    const before = Math.min(elapsed, OPEN);
    const during = Math.max(0, Math.min(elapsed, CLOSE) - OPEN);
    const after = Math.max(0, elapsed - CLOSE);
    this.origin = now - (before + after) / pace - during * this.turn;
  }

  read(now: number) {
    const real = Math.max(0, now - this.origin);
    const approach = OPEN / this.pace;
    const window = (CLOSE - OPEN) * this.turn;
    const time =
      real < approach
        ? real * this.pace
        : real < approach + window
          ? OPEN + (real - approach) / this.turn
          : CLOSE + (real - approach - window) * this.pace;
    return Math.min(END, Math.floor(time));
  }
}

export function resetRace(result: Game): Game {
  return { ...result, stage: 'live', elapsed: 0, call: null, callAt: null, wins: [] };
}

export function playTo(g: Game, at: number, replay: Game | null): Game {
  if (replay && replay.call && replay.callAt !== null && !g.call && at >= replay.callAt) {
    g = call(advance(g, replay.callAt), replay.call);
  }
  return advance(g, at);
}
