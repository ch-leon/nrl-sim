import { getState } from '../../core/state';
import { repLabel, REP_TITLE, type RepSide } from '../../data/repFooty';
import type { MatchResult } from '../../sim/events';
import { currentRepGame, currentRepSeries } from '../../systems/repDuty';
import type { RepLiveSession } from '../../systems/repLive';
import { repPlayerLine, repSeriesLine } from '../../systems/repStories';
import { button, el, mount } from '../dom';

export function trophy() {
  return el('span', { class: 'rep-plate', attrs: { 'aria-hidden': 'true' } }, el('i'));
}

export function repBoard(scores: Record<RepSide, number>, label: string) {
  const team = (side: RepSide) => el('div', { class: 'rep-score-team', attrs: { 'data-rep-side': side } },
    el('span', { text: repLabel(side) }), el('b', { text: String(scores[side]) }));
  return el('div', { class: 'rep-score', attrs: { 'aria-label': label } }, team('bush'), trophy(), team('beach'));
}

/** Full time is saved before the way back to the club appears. A failed save
 * can retry this same result without another kick-off. */
export function repFullTime(session: RepLiveSession, result: MatchResult, leave: () => void) {
  const card = el('div', { class: 'nrl-mo-sheet-card rep-report' });
  const sheet = el('div', { class: 'nrl-mo-sheet', attrs: { role: 'dialog', 'aria-modal': 'true',
    'aria-label': 'Rep full time', 'data-rep-report': '' } }, card);
  function save() {
    const written = session.finish(result);
    const actions = el('div', { class: 'nrl-mo-sheet-actions' });
    card.replaceChildren(el('div', { class: 'nrl-mo-sheet-head', text: `${REP_TITLE} · Full time` }),
      repBoard({ bush: result.homeScore, beach: result.awayScore }, 'Full time'));
    if (!written.ok) {
      card.append(el('div', { text: written.message, attrs: { role: 'alert' } }));
      actions.append(button('Retry save', save, { class: 'nrl-btn-primary' }),
        button('Leave at last save', leave, { class: 'nrl-btn-outline' }));
    } else {
      const state = getState();
      const game = currentRepGame(state);
      const receipt = game?.status === 'confirmed' && game.pending;
      card.append(el('strong', { text: repSeriesLine(currentRepSeries(state)!) }));
      const ours = receipt ? receipt.players.filter(p => p.clubId === state.clubId) : [];
      if (ours.length) {
        // A long player line can wrap. Keep the score and the way back to the club in view.
        card.append(el('div', { class: 'rep-report-lines', attrs: { role: 'region', tabindex: '0', 'aria-label': 'Your players at full time' } },
          ...ours.map(p => el('div', { class: 'nrl-mo-sheet-line', text: repPlayerLine(p) }))));
      }
      card.append(el('div', { class: 'nrl-mo-sheet-line', text: ours.length
        ? 'Score saved. Your reps return after the club game.' : 'Score saved. Back to the club for Saturday.' }));
      const back = button('Back to Club ▸', leave, { class: 'nrl-btn-primary' });
      back.setAttribute('data-rep-return', '');
      actions.append(back);
    }
    card.append(actions);
    actions.querySelector('button')?.focus({ preventScroll: true });
  }
  mount(sheet);
  save();
  return sheet;
}
