import type { GameState } from '../../core/state';
import { positionLabel } from '../../data/player';
import { REP_RULES, repLabel, type RepPick, type RepSeries, type RepSide } from '../../data/repFooty';
import { autoPick } from '../../systems/lineup';
import { coachedTeams } from '../../systems/repCoach';
import { repPool } from '../../systems/repFooty';
import { hotplateHistory } from '../../systems/repHonours';
import { button, el } from '../dom';
import { repPreview } from '../repView';

export function repJobLine(state: GameState, series: RepSeries): string {
  const last = hotplateHistory(state).find(row => row.season === series.season);
  if (series.job && last) return last.winner && last.winner === series.support
    ? 'You won the series. The job’s yours next year.' : 'Job up for grabs. Finish top or win a grand final in a later season to earn it back.';
  const reason = series.job === 'ladder' ? 'Minor premiers' : series.job === 'title' ? 'Premiers' : 'Series winners';
  return series.job ? `${reason} last year. You’re the rep coach. Win the series to keep the job.`
    : 'Finish top or win the grand final to coach your side next year.';
}

type Draft = NonNullable<ReturnType<typeof repPreview>>;

/** One reversible edit at a time. Nothing is saved until the selectors’ call is confirmed. */
export function selectReps(state: GameState, side: RepSide, draft: Draft, body: HTMLElement, footer: HTMLElement,
  update: (ids?: string[]) => void, back: () => void) {
  const pool = repPool(state);
  const selected = draft.team.filter(p => p.side === side);
  const byId = new Map(selected.map(p => [p.playerId, p]));
  const starters = autoPick(selected.map(p => pool.players.get(p.playerId)!));
  const club = (id: string) => id === state.clubId ? 'Your club' : state.league.clubs.find(c => c.id === id)!.name;
  const sent = (id: string) => draft.team.filter(p => p.clubId === id).length;
  const keep = draft.answer.keep;
  const baseline = repPreview(state, side, keep)!.team;
  const reset = button('Auto-pick', () => update(), { class: 'nrl-btn-outline' });
  reset.setAttribute('data-rep-auto', '');
  const done = button('Back to call', back, { class: 'nrl-btn-primary' });
  done.setAttribute('data-rep-done', '');
  const description = (pick: RepPick, action: HTMLElement, why?: string) => {
    const p = pool.players.get(pick.playerId)!;
    const quota = pool.limits.get(pick.clubId)!;
    return el('article', { class: 'rep-option', attrs: { 'data-rep-option': pick.playerId } },
      el('div', {}, el('strong', { text: p.name }),
        el('p', { text: `${positionLabel(p.position)} · Rated ${Math.round(pick.rating)} · ${club(pick.clubId)} (${sent(pick.clubId)}/${quota})` }),
        ...(why ? [el('p', { class: 'rep-limit', text: why })] : [])), action);
  };
  function renderTeam(scroll = 0) {
    body.replaceChildren(el('p', { class:'rep-intro', text: 'Swap a player to see the options. Club counts include both teams. The selectors sort positions and bench spots.' }));
    for (const [label, ids] of [['Starting nine', starters.starters], ['Bench', starters.bench]] as const) {
      body.append(el('h3', { text: label }));
      for (const id of ids) {
        if (!id) continue;
        const p = byId.get(id)!;
        const locked = draft.picks.find(q => q.playerId === id && !q.extra);
        const swap = button(locked ? 'Call' : 'Swap', () => locked ? back() : alternatives(p), { class:'nrl-btn-outline' });
        swap.setAttribute(locked ? 'data-rep-keep-in-call' : 'data-rep-swap', id);
        swap.setAttribute('aria-label', `${locked ? 'Review' : 'Swap'} ${pool.players.get(id)!.name}`);
        body.append(description(p, swap, locked ? 'Use Keep home on the call to leave him out.' : undefined));
      }
    }
    footer.replaceChildren(el('strong', { text: `${repLabel(side)} · ${selected.length} picked` }), reset, done);
    body.scrollTop = scroll;
    body.focus();
  }
  function alternatives(out: RepPick) {
    const top = body.scrollTop;
    const old = pool.players.get(out.playerId)!;
    const cancel = button('Cancel swap', () => renderTeam(top), { class:'nrl-btn-outline' });
    cancel.setAttribute('data-rep-cancel-swap', '');
    const label = el('strong', { text: `Replace ${old.name} · ${positionLabel(old.position)}` });
    footer.replaceChildren(label, cancel);
    const choices = pool.candidates.filter(p => p.side === side && !byId.has(p.playerId) && p.playerId !== keep);
    const filter = el('select', { attrs: { 'data-rep-club': '', 'aria-label': 'Filter replacements by club' } },
      el('option', { text: 'All clubs', attrs: { value: '' } }),
      ...Array.from(new Set(choices.map(p => p.clubId)), id =>
        el('option', { text: club(id), attrs: { value: id } })));
    const rows = el('div', { class: 'rep-options' });
    const render = () => {
      const allowed = choices.filter(p => !filter.value || p.clubId === filter.value);
      const options = allowed.map(p => {
        const ids = selected.map(q => q === out ? p.playerId : q.playerId);
        const result = coachedTeams(state, side, baseline, ids, keep, pool);
        const swap = button(result.ok ? 'Pick' : 'Full', () => { if (result.ok) update(ids); }, { class:'nrl-btn-primary' });
        swap.setAttribute('data-rep-add', p.playerId);
        swap.setAttribute('aria-label', `Pick ${pool.players.get(p.playerId)!.name}`);
        swap.disabled = !result.ok;
        return { playable: result.ok, row: description(p, swap, result.ok ? undefined : result.message) };
      });
      rows.replaceChildren(...options.sort((a, b) => Number(b.playable) - Number(a.playable)).map(o => o.row));
      if (!options.length) rows.append(el('p', { text:'Nobody else can take this spot.' }));
    };
    filter.addEventListener('change', render);
    body.replaceChildren(el('div', { class: 'rep-filter' }, filter, el('p', { class:'rep-intro',
      text: `Up to ${REP_RULES.maxAway} per club. Leave ${REP_RULES.minimumLeft} fit. A swap can change the other team’s cover.` })), rows);
    render();
    body.scrollTop = 0;
    filter.focus();
  }
  renderTeam();
}
