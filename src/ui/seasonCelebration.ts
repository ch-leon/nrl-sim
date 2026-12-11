import { bus } from '../core/events';
import { advanceInProgress } from '../core/advance';
import { getState, stateInstallation } from '../core/state';
import { gearDef } from '../data/gear';
import { animateCardUi, cardMotionAvailable } from './cardMotion';
import { gearIcon } from './clubLoop';
import { button, closeModal, el, openModal } from './dom';
import { whenNoMatch } from './updatePrompt';
import './seasonCelebration.css';

/** Receipts use the same short reveal in the match and on the grounds. */
export function revealSeasonMoment(node: HTMLElement): void {
  if (!cardMotionAvailable()) return;
  animateCardUi(node, 'season-receipt', [
    { opacity: 0, transform: 'translateY(12px) scale(.98)' },
    { opacity: 1, transform: 'none' },
  ], 330);
  const burst = node.querySelector<HTMLElement>('[data-season-confetti]');
  if (burst && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animateCardUi(burst, 'season-confetti', [
      { opacity: 0, transform: 'scale(.5) translateY(20px)' },
      { opacity: 1, offset: .24 },
      { opacity: 0, transform: 'scale(1.18) translateY(34px)' },
    ], 960);
  }
}

/** The honour and its reward are published after League settlement. */
export function initMinorPremiershipCelebration(): () => void {
  return bus.on('season:minorPremier', ({ season, league, leader, unlockedLaces }) => {
    if (advanceInProgress()) return; // Batch timing and soak probes do not stop on presentation.
    const installation = stateInstallation();
    whenNoMatch(() => {
      if (installation !== stateInstallation() || getState().sacked || getState().season !== season) return;
      const item = gearDef('goldLaces');
      const keepGoing = button('Back to club', closeModal, { class: 'nrl-btn-primary' });
      const card = el('section', { class: 'nrl-season-moment nrl-minor-premiership',
        attrs: { 'data-minor-premiership': '', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'nrl-minor-premiership-title' } },
      el('div', { class: 'nrl-season-confetti', attrs: { 'data-season-confetti': '', 'aria-hidden': 'true' } }),
      el('p', { class: 'nrl-season-moment-kicker', text: `${league} · Season ${season}` }),
      el('h2', { text: 'Minor premiers!', attrs: { id: 'nrl-minor-premiership-title' } }),
      el('p', { text: `First on the regular-season ladder · ${leader.wins}W ${leader.losses}L ${leader.draws}D` }),
      ...(unlockedLaces ? [el('div', { class: 'nrl-season-unlock', attrs: { 'data-minor-reward': 'goldLaces' } },
        gearIcon(item.id), el('div', {}, el('strong', { text: `${item.name} unlocked` }),
          el('p', { text: item.effect }), el('p', { class: 'nrl-season-moment-kicker', text: 'In Squad → Kit Bag' })))]
        : [el('p', { text: 'Minor Premiership Shield earned in History.' })]),
      keepGoing);
      openModal(card, { class: 'nrl-minor-modal', cut: true });
      revealSeasonMoment(card);
      keepGoing.focus({ preventScroll: true });
    });
  });
}
