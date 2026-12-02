import { describe, expect, it } from 'vitest';
import { FIELD_LENGTH } from '../../../src/match/core/field';
import { CornerScrumMatch } from '../../../src/match/lab/cornerScrum';
import { labHash, parseLabHash } from '../../../src/match/lab/controller';
import { labSheet } from '../../../src/match/lab/sheets';
import type { SimEvent } from '../../../src/match/core/snapshot';

const teams = { home: 'rival-reapers', away: 'rival-crocs' };
function replay(seed: number) {
  const sim = new CornerScrumMatch(labSheet(teams.home), labSheet(teams.away), seed);
  const events: SimEvent[] = [];
  const errorSpot = sim.snapshot().ball;
  let feedSpot;
  while (!events.some(e => e.kind === 'scrum-win') && sim.tick < 500) {
    sim.step();
    events.push(...sim.tickEvents);
    if (sim.tickEvents.some(e => e.kind === 'scrum-feed')) feedSpot = sim.snapshot().ball.flight?.to;
  }
  return { errorSpot, feedSpot, events };
}

describe('corner scrum phone fixture', () => {
  it('preserves the situation when a tick or a share link is reopened', () => {
    const params = parseLabHash('#lab?scrum=corner&seed=3&tick=10', teams);
    expect(params.scrum).toBe('corner');
    expect(parseLabHash(labHash(params), teams)).toEqual(params);
  });

  it('starts with the carrier, goes straight out and clamps both lines before the home feed', () => {
    const { errorSpot, feedSpot, events } = replay(1);
    expect(errorSpot).toMatchObject({ x: FIELD_LENGTH - 3, y: 2, holder: { side: 'away' } });
    expect(events.filter(e => ['error', 'advantage', 'scrum', 'scrum-feed'].includes(e.kind)).map(e => [e.kind, e.side]))
      .toEqual([['error', 'away'], ['advantage', 'home'], ['scrum', 'home'], ['scrum-feed', 'home']]);
    expect(feedSpot).toEqual({ x: FIELD_LENGTH - 10, y: 10 });
  });

  it('replays the long ball towards the open winger and a steal into immediate counterattack', () => {
    for (const [seed, result] of [[2, 'retained'], [1, 'steal']] as const) {
      const sim = new CornerScrumMatch(labSheet(teams.home), labSheet(teams.away), seed);
      const beforeBallOut: string[] = [];
      let out = 0;
      let wing = false;
      while (sim.tick < (out ? out + 60 : 500)) {
        sim.step();
        if (sim.tickEvents.some(e => e.kind === 'advantage' && e.side === 'home')) beforeBallOut.push('advantage');
        const offer = sim.scrumOffer;
        if (offer?.side === 'home' && offer.plays.includes('long-ball') && !beforeBallOut.includes('The long ball offered'))
          beforeBallOut.push('The long ball offered');
        if (sim.tickEvents.some(e => e.kind === 'scrum-feed' && e.side === 'home')) beforeBallOut.push('feed');
        const win = sim.tickEvents.find(e => e.kind === 'scrum-win');
        const ball = sim.snapshot().ball;
        if (win) {
          out = sim.tick;
          expect(beforeBallOut).toEqual(['advantage', 'The long ball offered', 'feed']);
          expect(win.detail).toBe(result);
          expect(sim.phaseKind).toBe('play');
          const move = sim.tickEvents.find(e => e.kind === 'set-play');
          if (result === 'retained') expect(move?.detail).toBe('long-ball');
          else {
            expect(move).toBeUndefined();
            expect(ball.holder?.side ?? ball.flight?.source?.player.side).toBe('away');
          }
        }
        if (out && ball.flight?.via === 'pass' && ball.flight.receiver?.side === 'home' && ball.flight.receiver.slot === 2) wing = true;
      }
      expect(out).toBeGreaterThan(0);
      if (result === 'retained') expect(wing).toBe(true);
    }
  });
});
