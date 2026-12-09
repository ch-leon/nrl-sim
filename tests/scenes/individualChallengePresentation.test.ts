import { describe, expect, it } from 'vitest';
import { CLASH_DURATION, LANE_MARKER, clashFrame } from '../../src/scenes/individualChallengePresentation';

const clash = { attackerId: 'runner', defenderId: 'mick', attack: 'power', defence: 'shoot', role: 'carry', score: 0 } as const;

describe('Big Mick clash presentation', () => {
  it('loads the shoulder and sends a runner who is stopped back short of the marker', () => {
    const windup = clashFrame(clash, 640);
    const hit = clashFrame(clash, 730);
    const finish = clashFrame(clash, CLASH_DURATION);
    expect(windup.carrier.picture.movement).toBe('shoulder');
    expect(windup.contact).toBeNull();
    expect(hit.contact?.variant).toBe('stop');
    expect(hit.burst?.kind).toBe('hit');
    expect(hit.settled).toBeFalsy();
    expect(finish.carrier.x).toBeLessThan(hit.carrier.x);
    expect(finish.carrier.x).toBeLessThan(LANE_MARKER);
    expect(finish.settled).toBe(true);
  });

  it('keeps the hold on the marker and shows the away athlete carrying in a defensive turn', () => {
    const saved = { ...clash, attack: 'controlled', defence: 'wrap', role: 'defend', score: 1 } as const;
    const finish = clashFrame(saved, CLASH_DURATION);
    expect(finish.carrier.x).toBe(LANE_MARKER);
    expect(finish.contact?.kind).toBe('wrap');
    expect(finish.contact?.holder).toMatchObject({ side: 'away', who: 'runner' });
    expect(finish.settled).toBe(true);
  });

  it('sells a clean step in two directions and leaves room between the runner and defender', () => {
    const saved = { ...clash, attack: 'angle', defence: 'track', score: 2 } as const;
    const set = clashFrame(saved, 0);
    const plant = clashFrame(saved, 550);
    const pass = clashFrame(saved, 950);
    const finish = clashFrame(saved, CLASH_DURATION);
    expect(plant.carrier.y).toBeLessThan(set.carrier.y);
    expect(plant.burst?.kind).toBe('step');
    expect(pass.carrier.y).toBeGreaterThan(pass.defender.y + 15);
    expect(pass.contact).toBeNull();
    expect(finish.carrier.x).toBeGreaterThan(LANE_MARKER);
    expect(finish.settled).toBe(true);
  });

  it('sends a shoulder bump through contact and settles only once the runner is clear', () => {
    const saved = { ...clash, score: 2 } as const;
    const hit = clashFrame(saved, 730);
    expect(hit.contact?.variant).toBe('bump');
    expect(hit.settled).toBeFalsy();
    const finish = clashFrame(saved, CLASH_DURATION);
    expect(finish.carrier.x).toBeGreaterThan(LANE_MARKER);
    expect(finish.defender.picture.action).toBe('down');
    expect(finish.settled).toBe(true);
    expect(clashFrame(saved, CLASH_DURATION, true)).toEqual(finish);
  });

  it('shows the extended fend as the runner breaks a planted wrap', () => {
    const saved = { ...clash, attack: 'controlled', defence: 'wrap', score: 2 } as const;
    const fend = clashFrame(saved, 900);
    expect(fend.carrier.picture.action).toBe('fend');
    expect(fend.defender.picture.action).toBe('tackled');
    expect(fend.contact).toBeNull();
    expect(clashFrame(saved, CLASH_DURATION).carrier.x).toBeGreaterThan(LANE_MARKER);
  });
});
