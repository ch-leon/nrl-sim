import { saveIfChanged } from '../../core/save';
import { getState, setState, stateInstallation } from '../../core/state';
import { MICK_CARD } from '../../data/mickDerby';
import { OPENING_LIBRARY_PICKS } from '../../data/roguelite';
import { openingCardView } from '../../systems/cardWeek';
import { cardAction, cardFacts, cardProblem, ensureCardStyles } from '../cardWeek';
import { closeScreen, el, openModal } from '../dom';

export function openRogueliteOpening(onContinue: () => HTMLElement): HTMLElement {
  ensureCardStyles();
  const installation = stateInstallation();
  const content = el('div', { class: 'nrl-cards-content', attrs: { 'data-roguelite-opening': '' } });
  let error = '';

  function update(cardId?: string): void {
    if (stateInstallation() !== installation) return;
    const state = getState();
    const career = state.roguelite;
    const opening = career?.opening;
    if (!career || !opening || opening.confirmed) return;
    if (cardId === MICK_CARD && state.squad.some(p => p.id === career.mick?.participantId)) return;
    const picks = !cardId ? opening.picks : opening.picks.includes(cardId)
      ? opening.picks.filter(id => id !== cardId) : [...opening.picks, cardId];
    if (picks.length > OPENING_LIBRARY_PICKS || !picks.every(id => opening.library.some(card => card.cardId === id))) return;
    const roguelite = { ...career, opening: { ...opening, picks, confirmed: !cardId,
      remaining: cardId ? [] : [...opening.pack.map(card => card.cardId), ...picks] } };
    if (!saveIfChanged({ ...state, roguelite }, true)) {
      error = 'The opening setup could not be saved. Check your storage and try again.';
      render();
      return;
    }
    setState({ roguelite });
    error = '';
    if (cardId) render(cardId);
    else { closeScreen(); onContinue(); }
  }

  function render(focus?: string): void {
    const state = getState();
    const opening = state.roguelite!.opening;
    content.replaceChildren(el('h2', { text: 'Your opening pack' }));
    if (error) content.append(cardProblem(error));
    content.append(el('p', { text: 'All cards in this pack are yours to play or move into your hand from Cards.' }));
    const draw = el('div', { class: 'nrl-cards-hand' });
    opening.pack.forEach((card, index) => {
      const face = openingCardView(state, card, index);
      const box = cardFacts(face);
      box.setAttribute('data-opening-pack-card', card.cardId);
      if (face.refusal) box.append(cardProblem(face.refusal));
      draw.append(box);
    });
    content.append(draw, el('h3', { text: 'Bring cards from your library' }));
    content.append(el('p', { text: opening.library.length
      ? `${opening.picks.length} of ${OPENING_LIBRARY_PICKS} picked`
      : 'No additional cards are available. Finish a season to collect your opening discoveries.' }));
    const library = el('div', { class: 'nrl-cards-hand' });
    let nextFocus: HTMLElement | undefined;
    opening.library.forEach((card, index) => {
      const face = openingCardView(state, card, index);
      const box = cardFacts(face);
      const picked = opening.picks.includes(card.cardId);
      const pick = cardAction(picked ? 'Remove pick' : 'Bring card', () => update(card.cardId),
        card.cardId === MICK_CARD && state.squad.some(p => p.id === state.roguelite?.mick?.participantId) ? 'Finn Marlow is already in your squad.' :
        !picked && opening.picks.length >= OPENING_LIBRARY_PICKS ? 'Remove a pick to bring a different card.' : null);
      pick.setAttribute('data-opening-library-card', card.cardId);
      pick.setAttribute('aria-pressed', String(picked));
      if (card.cardId === focus) nextFocus = pick;
      if (face.refusal) box.append(cardProblem(face.refusal));
      box.append(pick);
      library.append(box);
    });
    const done = cardAction('Confirm opening cards', () => update(), null, true);
    done.setAttribute('data-opening-confirm', '');
    content.append(library, done);
    nextFocus?.focus();
  }

  render();
  return openModal(content, { screen: true, key: 'roguelite-opening', class: 'nrl-cards-screen', closeButton: false });
}
