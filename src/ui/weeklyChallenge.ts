import { bus } from '../core/events';
import { getActiveSlot } from '../core/save';
import { getState, stateInstallation, type GameState } from '../core/state';
import { comparableWeek, validWeeklyCareer, weeklyCode } from '../data/weeklyChallenge';
import { OPENING_GAMES, openingRecord, openingRecordText } from '../systems/perfectStart';
import { weeklyComparison } from '../systems/weeklyChallenge';
import { button, closeModal, el, openModal } from './dom';
import './weeklyChallenge.css';

/** A local preview. Only a second, deliberate tap can write the clipboard. */
function previewWeekly(opener: HTMLButtonElement): void {
  if (!opener.isConnected) return;
  const text = weeklyComparison(getState());
  if (!text) return;
  const slot = getActiveSlot();
  const installation = stateInstallation();
  const current = () => installation === stateInstallation() && slot === getActiveSlot()
    && weeklyComparison(getState()) === text;
  const preview = el('textarea', { attrs: { 'aria-label': 'Weekly result', readonly: '', rows: '4', 'data-weekly-preview': '' } });
  preview.value = text;
  const status = el('p', { attrs: { role: 'status' } });
  const copy = button('Copy result', async () => {
    if (!preview.isConnected || !current()) return;
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied. Share it wherever you like.';
    } catch {
      preview.focus();
      preview.select?.();
      status.textContent = 'Copy the selected text to share your result.';
    }
  }, { class: 'nrl-btn-primary' });
  copy.setAttribute('data-weekly-copy', '');
  const cancel = button('Cancel', () => { if (preview.isConnected) closeModal(); });
  const content = el('div', { class: 'nrl-ask', attrs: { role: 'dialog', 'aria-label': 'Weekly result preview' } },
    el('h2', { text: 'Your first five' }), el('p', { class: 'nrl-decisions-note', text: 'Only the text below will be copied.' }),
    preview, status, el('div', { class: 'nrl-decisions-actions' }, cancel, copy));
  let off: (() => void) | undefined;
  openModal(content, { class: 'nrl-weekly-result', onRemove: () => { off?.(); if (opener.isConnected) opener.focus(); } });
  off = bus.on('state:changed', () => { if (!current()) closeModal(); });
  cancel.focus();
}

export function weeklyClubCard(state: GameState): HTMLElement | undefined {
  const challenge = state.roguelite?.weeklyChallenge;
  if (!challenge || state.season !== 1 || !state.roguelite?.opening.confirmed || !validWeeklyCareer(state)) return;
  const card = el('div', { class: 'nrl-home-events', attrs: { 'data-weekly-challenge': '' } },
    el('span', { class: 'nrl-home-events-title', text: `Weekly · ${weeklyCode(challenge)}` }));
  const record = openingRecord(state);
  const detail = !comparableWeek(state) ? 'Different rules or catalogue. You can keep playing, but comparison is unavailable.'
    : !record ? 'Opening results unavailable.'
    : `League games ${record.played}/${OPENING_GAMES} · ${openingRecordText(record)}`;
  card.append(el('span', { class: 'nrl-home-events-detail', text: detail }));
  if (record?.played === OPENING_GAMES) {
    const preview = button('Preview result & signings', () => previewWeekly(preview));
    preview.setAttribute('data-weekly-view', '');
    card.append(preview);
  }
  return card;
}
