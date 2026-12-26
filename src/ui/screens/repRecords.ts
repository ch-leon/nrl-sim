import './repRecords.css';
import { repCoachDataUrl } from '../../art/repCoach';
import type { GameState } from '../../core/state';
import { REP_SIDES, REP_TITLE, repLabel, type RepSeries, type RepSide } from '../../data/repFooty';
import { repRecords, repRival } from '../../systems/repRecords';
import { repScore } from '../../systems/repStories';
import { button, el } from '../dom';

export function rivalCoachCard(state: GameState, series: RepSeries, support?: RepSide) {
  const rival = repRival(state, series, support);
  if (!rival) return [];
  const { side, name, record, memory, quote } = rival;
  const heading = el('div', { class: 'rep-rival-name' },
    el('strong', { text: name }), el('span', { class: 'rep-side', text: repLabel(side) + ' coach', attrs: { 'data-rep-side': side } }));
  const copy = el('div', {}, heading, el('p', { text: `“${quote}”` }));
  if (memory) copy.append(el('p', { class: 'rep-memory',
    text: `${memory.coached ? 'Last meeting' : 'Last result'} · S${memory.season} W${memory.game.week} · ${repScore(memory.game)}` }));
  if (record.wins + record.losses + record.draws)
    copy.append(el('p', { class: 'rep-memory', text: `You as coach · ${record.wins}W ${record.draws}D ${record.losses}L` }));
  return [el('aside', { class: 'rep-rival', attrs: { 'data-rep-rival': side } },
    el('img', { attrs: { src: repCoachDataUrl(side, memory?.margin), width: '60', height: '65', alt: '' } }), copy)];
}

type Scope = 'all' | RepSide;
type Best = ReturnType<typeof repRecords>['all']['games'];

function leaderRow(label: string, record: Best) {
  if (!record) return el('p', { class: 'rep-no-tries', text: 'No tries yet.' });
  const { value, joint } = record;
  const first = joint[0]!;
  const top = el('summary', {}, el('span', { text: label }), el('b', { text: String(value) }),
    el('span', { text: joint.length > 1 ? `${joint.length} joint leaders` : first.name }));
  const leaders = el('div', { class: 'rep-leaders' });
  for (const p of joint) leaders.append(el('span', {}, el('span', { class: 'rep-side', text: repLabel(p.side),
    attrs: { 'data-rep-side': p.side } }), ' ', p.name));
  return el('details', { attrs: { 'data-rep-leaders': label } }, top, leaders);
}

/** The series drawer can be looking at an older engraving. Show only the
 * leaders through that season there. History has the full career. */
export function repRecordBook(state: GameState, through = state.season) {
  const bests = repRecords(state, through);
  if (!bests.all.games) return [];
  const rows = el('div', { attrs: { 'aria-live': 'polite' } });
  const sides: Scope[] = ['all', ...REP_SIDES];
  const tabs = sides.map(side => {
    const tab = button(side === 'all' ? 'Both' : repLabel(side), () => select(side), { class: 'nrl-btn-outline' });
    tab.setAttribute('data-rep-record-side', side);
    return tab;
  });
  function select(side: Scope) {
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(sides[i] === side)));
    const group = bests[side];
    rows.replaceChildren(...(group.games ? [leaderRow('Most games', group.games), leaderRow('Most tries', group.tries)]
      : [el('p', { text: 'No appearances yet.' })]));
  }
  select('all');
  return [el('section', { class: 'rep-book', attrs: { 'data-rep-records': String(through) } },
    el('div', { class: 'rep-book-head' }, el('h3', { text: `${REP_TITLE} · Records to S${through}` }),
      el('div', { class: 'rep-book-sides', attrs: { role: 'group', 'aria-label': 'Rep records by side' } }, ...tabs)), rows)];
}
