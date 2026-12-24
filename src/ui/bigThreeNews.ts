// The Big Three's summer, told before the season starts (#1871): how each club's rating
// moved, who it signed and, after a title, what it is aiming for. It opens when the
// league is confirmed, and again on Continue until Week 1 is played. Nothing is saved here.
import { getState, type GameState } from '../core/state';
import type { BigThreeReport } from '../data/leagueEntryReceipt';
import { bigThreeNews } from '../systems/bigThreeChase';
import { button, closeModal, el, hintScroll, openModal } from './dom';
import { positionLabel } from './screens/player';
import './bigThreeNews.css';

function clubRow(state: GameState, report: BigThreeReport): HTMLElement {
  const { strength, level, signed } = report;
  const name = state.league.clubs.find(c => c.id === report.clubId)?.name ?? report.clubId;
  const moved = strength.from === strength.to ? String(strength.to) : `${strength.from} → ${strength.to}`;
  const who = signed.length ? `Signed ${signed.map(p => `${p.name} (${positionLabel(p.position)}, ${p.rating})`).join(', ')}.` : 'Signed nobody.';
  const aim = level.to > level.from ? ` Aiming for ${level.to}, up from ${level.from}.` : '';
  return el('li', { attrs: { 'data-big3-club': report.clubId, ...(strength.to > strength.from ? { 'data-up': '' } : {}) } },
    el('h3', { text: name }),
    el('span', { class: 'nrl-big3-rating', text: moved, attrs: {
      'aria-label': strength.from === strength.to ? `Rated ${strength.to}` : `Rating ${strength.from} to ${strength.to}` } }),
    el('p', { class: 'nrl-big3-signed', text: `${who}${aim}` }));
}

export function bigThreeNewsEl(state: GameState, news: NonNullable<ReturnType<typeof bigThreeNews>>): HTMLElement {
  return el('div', { class: 'nrl-big3-body' },
    el('p', { class: 'nrl-big3-kicker', text: `Season ${state.season} · The Big Three` }),
    el('h2', { text: news.chasing ? 'They’re coming for you' : 'What the big clubs did over summer' }),
    el('p', { class: 'nrl-big3-why', text: news.chasing
      ? 'You won the title and they’re filthy about it. They’ve trained the house down and they’re aiming higher this season.'
      : 'Same three clubs to knock off. Here’s who they brought in.' }),
    el('ul', {}, ...news.reports.map(r => clubRow(state, r))));
}

/** Open the card if there is news, and resolve once it is closed. */
export function showBigThreeNews(holdBackdrop?: () => () => void): Promise<void> {
  const state = getState();
  const news = bigThreeNews(state);
  if (!news) return Promise.resolve();
  return new Promise(resolve => {
    const release = holdBackdrop?.();
    const go = button('Bring it on', closeModal, { class: 'nrl-btn-primary' });
    go.setAttribute('data-big3-close', '');
    const body = bigThreeNewsEl(state, news);
    const stopHint = hintScroll(body);
    openModal(el('div', { class: 'nrl-big3', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'The Big Three', 'data-big3-news': '' } },
      body, el('div', { class: 'nrl-big3-actions' }, go)),
    { class: 'nrl-big3-modal', initialFocus: go, closeOnEscape: true, onRemove: () => { stopHint(); release?.(); resolve(); } });
  });
}
