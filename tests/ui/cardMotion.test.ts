import { afterEach, describe, expect, it, vi } from 'vitest';
import { animateCardUi } from '../../src/ui/cardMotion';
import { CARD_MOTION } from '../../src/ui/tokens';

afterEach(() => vi.unstubAllGlobals());

describe('Card Week motion', () => {
  const travel = [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }];

  it('keeps the take curve and flight time after the lift', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const animate = vi.fn(() => ({ id: '' }));
    const node = { animate } as unknown as HTMLElement;

    expect(animateCardUi(node, 'card-into-hand', travel, CARD_MOTION.take, {
      delay: CARD_MOTION.lift, easing: CARD_MOTION.takeCurve,
    }).id).toBe('card-into-hand');
    expect(animate).toHaveBeenCalledWith(travel, {
      delay: 120, duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'none',
    });
  });

  it('uses only opacity for a reduced-motion entrance and exit', () => {
    const media = vi.fn(() => ({ matches: true }));
    vi.stubGlobal('matchMedia', media);
    const animate = vi.fn(() => ({ id: '' }));
    const node = { animate } as unknown as HTMLElement;
    const exit = [{ opacity: 1 }, { opacity: 0 }];

    animateCardUi(node, 'card-deal', travel, CARD_MOTION.deal);
    animateCardUi(node, 'card-onto-player', travel, CARD_MOTION.play, { fade: exit });

    expect(media).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
    expect(animate).toHaveBeenNthCalledWith(1, [{ opacity: 0 }, { opacity: 1 }], expect.objectContaining({ duration: 180 }));
    expect(animate).toHaveBeenNthCalledWith(2, exit, expect.objectContaining({ duration: 180 }));
  });
});
