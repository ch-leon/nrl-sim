import { bus } from '../../core/events';
import { getState } from '../../core/state';
import { CARD_WEEK } from '../../data/cards';
import { cardHandView, discardHeldCard, pickBlocked, playChosenCard } from '../../systems/cardWeek';
import { cardAction, cardFacts, cardProblem, cardTargetRows, cardTargets, cardWeekFaceView, ensureCardStyles, handCountText } from '../cardWeek';
import { miniCard, priceBadge } from '../cards';
import { button, closeModal, el, hintScroll, openModal } from '../dom';

export function openCardHand(): void {
  if (!getState().cardWeek) return;
  ensureCardStyles();
  const heading = el('h2', { text: 'Hand', attrs: { id: 'nrl-card-hand-title', tabindex: '-1' } });
  const close = button('✕', closeModal, { class: 'nrl-screen-x' });
  close.setAttribute('aria-label', 'Close');
  const scroll = el('div', { class: 'nrl-pick-scroll' });
  const choices = el('div', { class: 'nrl-card-hand-choices', attrs: { 'aria-label': 'Cards in hand', role: 'group' } });
  const bar = el('footer', { class: 'nrl-pick-bar' });
  const screen = el('section', {
    class: 'nrl-card-pick nrl-card-hand-open',
    attrs: { 'data-card-hand-open': '', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': heading.id },
  }, el('header', { class: 'nrl-card-head' }, heading, close), scroll, choices, bar);

  let selected = 0;
  let targeting = false;
  let problem = '';
  let outcome = '';

  const render = (): void => {
    const state = getState();
    const hand = cardHandView(state);
    const face = hand.find(card => card.index === selected) ?? hand[0];
    selected = face?.index ?? 0;
    scroll.replaceChildren();
    choices.replaceChildren();
    choices.hidden = !face || (targeting && !!face.targets && !face.refusal);
    bar.replaceChildren();
    if (outcome) scroll.append(el('p', { class: 'nrl-card-outcome', text: outcome, attrs: { role: 'status' } }));
    if (problem) scroll.append(el('p', { class: 'nrl-card-problem', text: problem, attrs: { role: 'alert' } }));
    if (!face) {
      scroll.append(el('p', { text: 'Take cards to keep them here.' }));
      bar.append(el('p', { class: 'nrl-pick-counts', text: handCountText(state) }));
      return;
    }

    const apply = (action: 'play' | 'discard', targetId?: string): void => {
      targeting = false;
      const result = action === 'play' ? playChosenCard('hand', face.index, targetId) : discardHeldCard(face.index);
      problem = result.ok ? '' : result.reason;
      outcome = result.ok ? result.outcome : '';
      scroll.scrollTop = 0;
      render();
      heading.focus({ preventScroll: true });
    };

    const large = cardFacts(face);
    const detail = el('div', { class: 'nrl-card-hand-detail', attrs: { 'data-hand-card': face.cardId } }, large);
    scroll.append(detail);
    if (targeting && face.targets && !face.refusal) {
      const targets = cardTargets(state, face, id => apply('play', id), () => {
        targeting = false;
        render();
        bar.querySelector<HTMLElement>('[data-hand-play]')?.focus();
      });
      detail.append(targets);
      hintScroll(targets.querySelector<HTMLElement>('.nrl-card-targets')!);
    } else {
      const rows = cardTargetRows(state, face);
      detail.append(el('div', { class: 'nrl-card-hand-context' },
        el('p', { class: 'nrl-card-hint', text: face.hint }),
        ...(rows.length ? [
          el('h3', { text: 'Who it suits' }),
          el('ul', {}, ...rows.slice(0, 4).map(row => el('li', {}, el('bdi', { text: row.name }), row.label ? ` · ${row.label}` : ''))),
        ] : [])));
      for (const card of hand) {
        const mini = miniCard(cardWeekFaceView(card, null), { selected: card.index === selected, onSelect: () => {
          selected = card.index;
          problem = '';
          outcome = '';
          render();
          scroll.scrollTop = 0;
          choices.querySelector<HTMLElement>(`[data-hand-select="${selected}"]`)?.focus({ preventScroll: true });
        } });
        mini.setAttribute('data-hand-select', String(card.index));
        choices.append(mini);
      }
      for (let i = hand.length; i < CARD_WEEK.HAND_CAP; i++) {
        choices.append(el('span', { class: 'nrl-card-hand-slot', attrs: { 'aria-hidden': 'true' } }));
      }
    }

    const blocked = pickBlocked(state);
    const play = cardAction('Play', () => {
      if (!face.targets) { apply('play'); return; }
      targeting = true;
      render();
      scroll.querySelector<HTMLElement>('[data-card-target]')?.focus();
    }, face.refusal, true);
    play.setAttribute('data-hand-play', String(face.index));
    const discard = cardAction('Discard', () => apply('discard'), blocked);
    discard.setAttribute('data-hand-discard', String(face.index));
    const reason = face.refusal ?? blocked;
    bar.append(el('div', { class: 'nrl-pick-bar-row' },
      el('span', { class: 'nrl-pick-counts', text: handCountText(state) }),
      ...(!targeting || !face.targets || !!face.refusal
        ? [el('div', { class: 'nrl-pick-actions' }, priceBadge({ kind: 'cash', amount: face.price }, 'long'), discard, play)]
        : [])),
    ...(reason ? [cardProblem(reason)] : []));
  };

  screen.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    closeModal();
  });
  const unsubscribe = bus.on('state:changed', render);
  openModal(screen, { fullScreen: true, onRemove: unsubscribe });
  render();
  heading.focus();
}
