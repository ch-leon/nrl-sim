import { describe, expect, it } from 'vitest';
import { choose, next, start, call, advance, fixtureSeed, END, OPEN, type Call } from '../domain/game';
import { report } from '../view/report';

function final(seed: number, move: Call | null) {
  const a = next(next(start(seed)));
  const t = advance(next(choose(a, { ...a, hero: 'cael' })), OPEN);
  return advance(move ? call(t, move) : t, END);
}
describe('What the call changed', () => {
  it('credits a call only for a star it actually changed', () => {
    expect(report(final(fixtureSeed(), 'shine'))).toContain('won Cael the second star');
    expect(report(final(1531669, 'shine'))).toContain('cost Cael the last star');
    expect(report(final(893395, 'save'))).toContain('cost Cael the second star');
  });
  it('distinguishes a missed chance from a damaging call', () => {
    expect(report(final(fixtureSeed(), 'save'))).toContain('same stars');
    expect(report(final(fixtureSeed(), null))).toContain('Silverwind');
  });
  it('does not change the completed game or reveal the rolls', () => {
    const g = final(fixtureSeed(), 'shine');
    const before = JSON.stringify(g);
    expect(report(g)).not.toMatch(/\d|%/);
    expect(JSON.stringify(g)).toBe(before);
  });
});
