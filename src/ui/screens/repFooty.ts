import './repFooty.css';
import { rivalCoachCard, repRecordBook } from './repRecords';
import { repBoard, trophy } from './repReport';
import { sameRepRules, startRepLive } from '../../systems/repLive';
import { repJobLine, selectReps } from './repSelection';
import { kitFromColors } from '../../art/match/kit';
import { portraitDataUrl } from '../../art/portrait';
import { bus } from '../../core/events';
import { getState, type GameState } from '../../core/state';
import { positionLabel } from '../../data/player';
import { REP_FIXTURE, REP_RULES, REP_SIDES, REP_TEAMS, REP_TITLE, repLabel, type RepGame, type RepSeries, type RepSide } from '../../data/repFooty';
import { confirmRepCall } from '../../systems/repCommit';
import { currentRepGame, currentRepSeries, repAdvanceProblem } from '../../systems/repDuty';
import { hotplateHistory, repTally } from '../../systems/repHonours';
import { clubWithoutReps } from '../../systems/repRecords';
import { repPlayerLine, repScore, repSeriesLine } from '../../systems/repStories';
import { fmtMoney } from '../../utils/money';
import { button, closeModal, el, openModal } from '../dom';
import { engraving, repDate, repPlayer, repPreview, supporterLine } from '../repView';

export function sideBadge(side: RepSide) {
  return el('span', { class: 'rep-side', text: repLabel(side), attrs: { 'data-rep-side': side } });
}

function playLive(state: GameState) {
  const result = startRepLive(state);
  if (!result.ok) {
    closeModal();
    bus.emit('ui:notify', { kind: 'info', text: result.message });
    return;
  }
  bus.emit('rep:started', result.session);
}

export function repEventRow(state: GameState): HTMLElement[] {
  const series = currentRepSeries(state);
  if (!series) return [];
  const game = currentRepGame(state);
  const call = repAdvanceProblem(state);
  const parked = game?.status === 'confirmed' && game.live;
  const action = button(parked ? 'Resume match' : call ? 'Answer call' : 'View series', () => openRepFooty(), { class: call ? 'nrl-btn-primary' : 'nrl-btn-outline' });
  action.setAttribute('data-rep-open', '');
  action.setAttribute('aria-haspopup', 'dialog');
  const date = parked ? 'Match in progress' : call ? 'The selectors are waiting'
    : game?.status === 'confirmed' ? (game.pending ? repScore(game.pending) : 'Team named · This week') : repDate(series);
  return [el('section', { class: 'nrl-opportunity rep-event', attrs: { 'data-rep-event': '' } },
    el('h3', { text: REP_FIXTURE }), el('p', { text: `${repSeriesLine(series)} · ${date}` }),
    el('p', { class: 'rep-job', text: repJobLine(state, series) }), action)];
}

export function repHistory(state: GameState) {
  return hotplateHistory(state).reverse().map(row => {
    const review = button('Results', () => openRepFooty(row.season), { class: 'nrl-btn-outline' });
    review.setAttribute('data-rep-results', String(row.season));
    review.setAttribute('aria-label', `Season ${row.season} rep results`);
    return el('article', { class: 'nrl-history-trophy rep-engraving', attrs: { 'data-hotplate': String(row.season) } },
      trophy(), el('div', {}, el('strong', { text: `${REP_TITLE} · Season ${row.season}` }),
        el('p', { text: `${repLabel('bush')} ${row.bush}–${row.beach} ${repLabel('beach')} · ${engraving(row)}` })), review);
  });
}

type ClubGame = ReturnType<typeof clubWithoutReps>[number];

function clubRecord(games: ClubGame[]) {
  const count = (result: ClubGame['result'], one: string, many: string) => {
    const n = games.filter(g => g.result === result).length;
    return n ? `${n} ${n === 1 ? one : many}` : '';
  };
  const record = [count('W', 'win', 'wins'), count('D', 'draw', 'draws'), count('L', 'loss', 'losses')].filter(Boolean);
  return el('div', { class: 'rep-club-record', attrs: { 'data-rep-club-record': '' } },
    el('strong', { text: 'Club record without them' }), el('span', { text: record.join(' · ') }));
}

function gameDetails(state: GameState, week: number, g?: RepGame, club?: ClubGame) {
  const pending = g?.status === 'confirmed' && g.pending;
  if (pending) g = pending;
  const box = el('article', { class: 'rep-game', attrs: { 'data-rep-game': String(week) } });
  const title = g?.status === 'played' ? repScore(g) : !g ? 'Still to come'
    : g.status === 'called' ? 'Answer the call' : g.status === 'cancelled' ? 'Called off' : 'This week';
  box.append(el('strong', { text: `Week ${week} · ${title}` }));
  if (g?.status === 'played') {
    const ours = g.players.filter(p => p.clubId === state.clubId);
    for (const p of ours) box.append(el('p', { class: 'rep-stat' }, sideBadge(p.side), ' ', repPlayerLine(p)));
    if (g.refusal) box.append(el('p', { text: `${g.refusal.name} stayed home · −${g.refusal.cost} morale` }));
    if (pending) box.append(el('p', { text: 'Score saved. Your reps return after the club game.' }));
    else if (g.payment) box.append(el('p', { class: 'rep-green', text: `Club payment +${fmtMoney(g.payment)}` }));
    if (!ours.length && !g.refusal) box.append(el('p', { text: 'None of your blokes went.' }));
    if (club) {
      const verb = club.result === 'W' ? 'Won' : club.result === 'D' ? 'Drew' : 'Lost';
      box.append(el('p', { class: 'rep-club-score', attrs: { 'data-rep-club-score': String(week) },
        text: `Club game · ${verb} ${club.pointsFor}–${club.pointsAgainst} with ${ours.length} away` }));
    }
    const teams = el('details', {}, el('summary', { text: 'Both team sheets' }));
    for (const side of REP_SIDES) {
      teams.append(sideBadge(side), ...g.players.filter(p => p.side === side).map(p => el('p', { text: repPlayerLine(p) })));
    }
    box.append(teams);
  } else if (g?.status === 'confirmed' || g?.status === 'called') {
    const picks = g.status === 'called' ? g.named : g.travellers;
    for (const p of picks.filter(p => p.clubId === state.clubId))
      box.append(el('p', {}, sideBadge(p.side), ' ', repPlayer(state, p).name));
    if (!picks.some(p => p.clubId === state.clubId)) box.append(el('p', { text: 'Your whole squad stays home.' }));
    if (g.status === 'confirmed' && g.keep) {
      const name = state.squad.find(p => p.id === g.keep)?.name;
      if (name) box.append(el('p', { text: `${name} stays home.` }));
    }
  }
  return box;
}

/** One modal reached from Play Week, the inbox or SEASON ▸ Events. */
export function openRepFooty(season?: number): HTMLElement | null {
  const state = getState();
  const series = state.competitions?.repFooty?.find(s => s.season === (season ?? state.season));
  return series ? seriesDialog(state, series) : null;
}

function seriesDialog(state: GameState, series: RepSeries) {
  const game = series.season === state.season ? currentRepGame(state) : undefined;
  let support = series.support;
  let keep: string | undefined;
  let selection: string[] | undefined;
  let picking = false;
  let call = game?.status === 'called';
  const body = el('div', { class: 'rep-body', attrs: { role: 'region', tabindex: '0', 'aria-label': 'Rep footy details' } });
  const footer = el('footer');
  const title = el('h2', { attrs: { id: 'rep-title' } });
  const dismiss = button('Close', closeModal, { class: 'nrl-btn-outline' });
  const view = button('', () => { call = !call; render(); body.scrollTop = 0; body.focus(); }, { class: 'nrl-btn-outline' });
  view.setAttribute('data-rep-view', '');
  const header = el('header', {}, trophy(), title, ...(game?.status === 'called' ? [view] : []), dismiss);
  const dialog = el('div', { class: 'rep-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': title.id, 'data-rep-dialog': '' } },
    header, body, footer);
  function redraw(attr: string) {
    const top = body.scrollTop;
    render();
    body.scrollTop = top;
    body.querySelector<HTMLElement>(`[${attr}]`)?.focus({ preventScroll: true });
  }
  function renderCall() {
    const draft = repPreview(state, support, keep, selection)!;
    if (picking && support && series.job) {
      title.textContent = `Pick ${repLabel(support)}`;
      view.hidden = true;
      selectReps(state, support, draft, body, footer, ids => {
        selection = ids;
        render();
      }, () => { picking = false; render(); body.scrollTop = 0; body.focus(); });
      return;
    }
    view.hidden = false;
    const { picks, payment, sent, cost, opponent, opposition, cancelled } = draft;
    title.textContent = 'The selectors have rung';
    view.textContent = 'Series';
    if (!series.support) {
      const sides = REP_SIDES.map(side => {
        const choose = button(repLabel(side), () => {
          if (support !== side) selection = undefined;
          support = side;
          redraw(`data-support="${side}"`);
        });
        choose.setAttribute('data-support', side);
        choose.setAttribute('data-rep-side', side);
        choose.setAttribute('aria-pressed', String(support === side));
        return choose;
      });
      body.append(el('div', { class: 'rep-support' }, el('div', {}, el('strong', { text: 'Who do you back?' }),
        el('p', { text: 'Your side for life.' })), ...sides));
    }
    if (series.job) {
      const size = draft.team.filter(p => p.side === support).length;
      const edit = button(!support ? 'Pick a side first' : selection ? 'Edit team' : `Pick your ${size}`, () => {
        picking = true; render();
      }, { class:'nrl-btn-primary' });
      edit.disabled = !support || cancelled;
      edit.setAttribute('data-rep-select', '');
      body.append(el('section', { class:'rep-appointment', attrs:{ 'data-rep-job': series.job } },
        el('div', {}, el('strong', { text: 'The big job' }), el('p', { text: repJobLine(state, series) }),
          ...(selection && (!series.support || picks.length) ? [el('p', { class: 'rep-limit',
            text: 'Changing your refusal or your side resets your picks.' })] : [])), edit));
    }
    body.append(el('p', { class: 'rep-intro', text: !picks.length ? `Week ${state.week} · Your whole club stays home. You still pick the rep team.` : `Week ${state.week} · Keep one bloke at most. Travellers miss Saturday and get ${REP_RULES.baseXp} base XP and +${REP_RULES.morale} morale.` }));
    for (const [i, p] of picks.entries()) {
      const held = keep === p.playerId;
      const toggle = button(held ? 'Let him go' : 'Keep home', () => {
        selection = undefined;
        keep = held ? undefined : p.playerId;
        redraw(`data-rep-pick="${i}"`);
      }, { class: held ? 'nrl-btn-primary' : 'nrl-btn-outline' });
      toggle.setAttribute('data-rep-pick', String(i));
      toggle.setAttribute('aria-pressed', String(held));
      toggle.setAttribute('aria-label', `${toggle.textContent} · ${p.player.name}`);
      const kit = kitFromColors(REP_TEAMS[p.side].colors, p.side);
      body.append(el('article', { class: 'rep-pick', attrs: { 'data-rep-player': p.playerId, 'data-kept': String(held) } },
        el('img', { attrs: { src: portraitDataUrl(p.player, kit), alt: '', width: '48', height: '52' } }),
        el('div', { class: 'rep-name' }, el('strong', { text: p.player.name }),
          el('p', {}, sideBadge(p.side), ` ${positionLabel(p.player.position)} · Rated ${Math.round(p.rating)}`),
          el('p', { class: 'rep-cover', text: p.reason })),
        p.extra ? el('strong', { class: 'rep-green', text: 'Your pick' }) : el('div', { class: 'rep-answer' }, toggle,
          el('small', { text: held ? (cost ? `−${cost} morale` : 'No cost') : p.cost ? `Keep · −${p.cost} morale` : 'No cost' }))));
    }
    if (opponent) body.append(el('p', { class: 'rep-opponent', attrs: { 'data-rep-opposition': '' },
      text: `${opponent.name} lose ${opposition.length}${opposition.length ? ' · ' + opposition.map(p => p.name).join(', ') : ''}` }));
    body.append(...rivalCoachCard(state, series, support));
    const notice = el('div', { class: 'rep-total', attrs: { role: 'status', 'data-rep-payment': '' } },
      el('strong', { text: cancelled ? 'Match off · no cost' : !sent ? 'Your whole squad stays home' : `${sent} away · +${fmtMoney(payment)}` }),
      el('p', { text: !support ? 'Pick your side above.' : cancelled ? 'Both sides need nine.' :
        keep ? `${picks.find(p => p.playerId === keep)!.player.name} · ${cost ? `−${cost} morale` : 'No cost'}` : sent ? 'Let everyone go' : series.job ? `You coach ${repLabel(support)}` : 'No penalty' }));
    function answer(watch: boolean) {
      if (!support) return;
      const result = confirmRepCall(state, draft.answer);
      if (!result.ok) { notice.textContent = result.message; return; }
      if (watch && !cancelled) { playLive(result.state); return; }
      closeModal();
      bus.emit('ui:notify', { kind: 'info', text: cancelled ? 'Rep game called off. Everyone stays home.' :
        !sent ? 'Call answered. Your whole squad stays home.' : `Call answered. ${sent} away on rep duty. Check your lineup before Saturday.` });
    }
    const confirm = button(cancelled ? 'Confirm' : 'Confirm only', () => answer(false),
      { class: series.job && !cancelled ? 'nrl-btn-outline' : 'nrl-btn-primary' });
    confirm.disabled = !support;
    confirm.setAttribute('data-rep-confirm', '');
    footer.append(notice, confirm);
    if (!cancelled) {
      const live = button(series.job ? 'Confirm & coach' : 'Confirm & watch', () => answer(true),
        { class: series.job ? 'nrl-btn-primary' : 'nrl-btn-outline' });
      live.disabled = !support;
      live.setAttribute('data-rep-confirm-live', '');
      footer.append(live);
      body.append(el('p', { class: 'rep-intro', text: 'Confirm only to watch later in Season ▸ Events or let Play Week run the rep game.' }));
    }
  }
  function render() {
    body.replaceChildren();
    footer.replaceChildren();
    if (call) { renderCall(); return; }
    title.textContent = `${REP_TITLE} · Season ${series.season}`;
    view.textContent = 'Answer call';
    const saturdays = clubWithoutReps(state, series);
    const closed = hotplateHistory(state).find(row => row.season === series.season);
    const date = closed ? engraving(closed) : game ? `Game ${series.games.length} this week` : repDate(series);
    body.append(repBoard(repTally(series, true), repSeriesLine(series)), el('p', { class: 'rep-caption', text: `${date} · ${supporterLine(support)}` }),
      el('p', { class: 'rep-job', text: repJobLine(state, series) }), ...rivalCoachCard(state, series, support),
      el('h3', { text: 'Your blokes' }), ...(saturdays.length ? [clubRecord(saturdays)] : []),
      ...REP_RULES.weeks.map(w => gameDetails(state, w, series.games.find(g => g.week === w), saturdays.find(f => f.slot === w))),
      ...repRecordBook(state, series.season));
    footer.append(el('p', { text: support ? `You back ${repLabel(support)}` : 'Three games. One barbecue plate.' }),
      el('strong', { text: repSeriesLine(series) }));
    if (game?.status === 'confirmed' && !game.pending) {
      const restart = game.live && !sameRepRules(game.live);
      if (restart) footer.replaceChildren(el('p', { text: 'The match rules changed. Restart from kick-off with the same teams.' }));
      const live = button(restart ? 'Restart match' : game.live ? 'Resume match' : series.job ? 'Coach live' : 'Watch live',
        () => playLive(state), { class: 'nrl-btn-primary' });
      live.setAttribute('data-rep-live', '');
      footer.append(live);
    }
  }
  render();
  return openModal(dialog, { class: 'rep-modal', cut: true, initialFocus: dismiss });
}
