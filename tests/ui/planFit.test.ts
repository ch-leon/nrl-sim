import { describe, expect, it } from 'vitest';
import { PLAN_FIT_CSS } from '../../src/ui/planFit';

describe('the plan buttons\' styles', () => {
  // Every screen's styles stay on the page once it has been open. A bare [data-fit] also caught the
  // recruit cards' fit line, which stopped wrapping and was cut after a visit to Lineup.
  it('only reach plan buttons', () => {
    const selectors = PLAN_FIT_CSS.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\{[^}]*\}/g, ',').split(',').map((s) => s.trim()).filter(Boolean);
    expect(selectors.filter((s) => s.startsWith('[data-fit]'))).toEqual([]);
    expect(selectors.some((s) => s.startsWith('.nrl-btn[data-fit]'))).toBe(true);
  });
});
