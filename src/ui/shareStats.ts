// src/ui/shareStats.ts — asking before play stats are sent, and the switch to change it (#455).
//
// The question comes once, over the title, and only on a build and page that could send them
// (analytics/index.ts canAskToShare). Its two answers look the same on purpose: neither is
// the one we steer to, and there is no way past it that counts as a yes.

import { setShareStats, shareStatsState } from '../analytics';
import { setBackLayer } from './back';
import { button, closeModal, el, openModal } from './dom';
import { privacyHref } from './privacyLink';

/** Ask, and resolve once the dialog has gone, answered or not. */
export function askToShareStats(): Promise<void> {
  return new Promise((resolve) => {
    const answer = (on: boolean) => () => { setShareStats(on); closeModal(); };
    const outline = { class: 'nrl-btn-outline' };
    const card = el('div', { attrs: { 'data-share-ask': '' } },
      el('h2', { text: 'Share your play stats?' }),
      el('p', { text: 'They show us which bits of the game get played and what breaks, so we can fix it. No names, no email and nothing from your save.' }),
      el('p', { text: 'The game plays the same either way. Change your mind any time in Settings.' }),
      el('p', { class: 'nrl-share-more' },
        el('a', { text: 'What gets sent', attrs: { href: privacyHref(), target: '_blank', rel: 'noopener noreferrer' } })),
      el('div', { class: 'nrl-share-answers' },
        button('No thanks', answer(false), outline),
        button('Share stats', answer(true), outline)));
    const backdrop = openModal(card, { class: 'nrl-share-ask', dismissible: false, onRemove: resolve });
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-label', 'Share your play stats?');
    setBackLayer(backdrop, () => { /* Back is not an answer. */ });
  });
}

/** The Settings switch, or null on a build that never sends stats. */
export function shareStatsRow(): { row: HTMLElement; sync: () => void } | null {
  if (shareStatsState() === 'none') return null;
  const box = el('input', { class: 'nrl-switch', attrs: { type: 'checkbox', 'aria-label': 'Share play stats' } });
  const hint = el('small');
  const sync = (): void => {
    const state = shareStatsState();
    box.checked = state === 'on';
    box.disabled = state === 'browser-off';
    hint.textContent = state === 'browser-off' ? 'Off: your browser asks sites not to track you.'
      : 'How you play and what breaks. No names or saves. Switched on mid-career, it starts next time you open the game.';
  };
  box.addEventListener('change', () => { setShareStats(box.checked); sync(); });
  sync();
  return {
    row: el('label', { class: 'nrl-audio-row nrl-settings-toggle nrl-share-toggle' },
      box, el('span', { class: 'nrl-settings-text' }, el('b', { text: 'Share play stats' }), hint)),
    sync,
  };
}
