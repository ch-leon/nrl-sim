import { afterEach, describe, expect, it, vi } from 'vitest';
import { getState, loadState, type GameState } from '../../src/core/state';
import { shownStats } from '../../src/data/player';
import type { RepCall, RepReceipt } from '../../src/data/repFooty';
import { repPool } from '../../src/systems/repFooty';
import { clubWithoutReps } from '../../src/systems/repRecords';
import { ownLeague } from '../../src/systems/sponsorFixture';
import { currentRepGame, repDuty } from '../../src/systems/repDuty';
import { welcomeReps } from '../../src/systems/repHonours';
import { answerRepCall, departForReps, settleReps } from '../../src/systems/repSeries';
import { repCommentary, repNews, repWeekLines } from '../../src/systems/repStories';
import { closeModal } from '../../src/ui/dom';
import { CLUB_PAGES, guidePageForCareer } from '../../src/ui/guide/pages';
import { repDate, repPreview, repProfile } from '../../src/ui/repView';
import { openRepFooty, repEventRow, repHistory } from '../../src/ui/screens/repFooty';
import { clone, installCupTestHooks } from '../helpers/openCupCareer';
import { repWeek } from '../helpers/repCareer';
import { stubDocument, type StubNode } from './stubDom';

vi.mock('../../src/art/repCoach', () => ({ repCoachDataUrl: () => 'coach.png' }));
vi.mock('../../src/art/portrait', () => ({ portraitDataUrl: () => 'rep.png' }));
installCupTestHooks();
afterEach(closeModal);
const node = (el: HTMLElement | null) => el as unknown as StubNode;
let week: GameState;
function call() {
  week ??= clone(repWeek());
  loadState(clone(week));
  return getState();
}

describe('Bush v Beach on the phone', () => {
  it('previews actual Saturday changes and the same opposition as the booking, without touching the saved call', () => {
    const state = call();
    const before = JSON.stringify(state);
    const release = repPreview(state)!;
    expect(release.picks.length).toBeGreaterThanOrEqual(2);
    expect(release.sent).toBe(release.picks.length);
    expect(release.payment).toBe(release.sent * 2000);
    expect(release.picks.some(p => /covers|onto the bench/.test(p.reason))).toBe(true);
    const keep = release.picks[0]!.playerId;
    const draft = repPreview(state, 'beach', keep)!;
    expect(draft).toMatchObject({ sent: release.sent - 1, payment: release.payment - 2000, cost: 10 });
    expect(draft.picks[0]!.reason).toBe('Stays home');
    const booked = answerRepCall(state, draft.answer);
    if (!booked.ok) throw Error(booked.message);
    expect(new Set(draft.opposition.map(p => p.id))).toEqual(repDuty(booked.state)?.get(draft.opponent!.id) ?? new Set());
    expect(JSON.stringify(state)).toBe(before);
    state.squad.find(p => p.id === keep)!.injuredWeeks = 8;
    expect(repPreview(state, 'beach', keep)!.cost).toBe(0);
  });

  it('shows whole ratings in the call, the team and its available swaps without rounding the stored picks', () => {
    const state = call();
    const game = currentRepGame(state) as RepCall;
    const pick = game.named.find(p => p.clubId === state.clubId)!;
    pick.rating = 79.52500000000002;
    state.competitions!.repFooty![0]!.job = 'title';
    const pool = repPool(state);
    const next = pool.candidates.find(p => p.side === pick.side && !game.named.some(q => q.playerId === p.playerId))!;
    const player = pool.players.get(next.playerId)!;
    for (const stat of shownStats(player.position)) player.stats[stat] = 60.150000000000006;
    const saved = JSON.stringify(state);

    stubDocument();
    const modal = node(openRepFooty());
    const find = (s: string) => modal.querySelector(s)!;
    expect(find(`[data-rep-player="${pick.playerId}"]`).words()).toMatch(/Rated 80(?![.\d])/);
    find(`[data-support="${pick.side}"]`).click();
    find('[data-rep-select]').click();
    expect(find(`[data-rep-option="${pick.playerId}"]`).words()).toContain('Rated 80 ·');
    find('[data-rep-swap]').click();
    expect(find(`[data-rep-option="${next.playerId}"]`).words()).toContain('Rated 60 ·');
    expect(JSON.stringify(state)).toBe(saved);
  });

  it('requires a side, lets one refusal replace another, and keeps the draft when checking the series', () => {
    const state = call();
    stubDocument();
    const card = node(repEventRow(state)[0]!);
    expect(card.words()).toContain('Answer call');
    const modal = node(openRepFooty());
    const find = (s: string) => modal.querySelector(s)!;
    expect(find('[data-rep-confirm]').disabled).toBe(true);
    expect(modal.querySelector('[data-rep-rival]')).toBeFalsy();
    find('[data-support="beach"]').click();
    expect(find('[data-rep-rival]').attrs['data-rep-rival']).toBe('bush');
    find('[data-rep-pick="0"]').click();
    find('[data-rep-pick="1"]').click();
    const kept = find('[data-kept="true"]').attrs['data-rep-player'];
    expect(modal.querySelectorAll('[data-kept="true"]')).toHaveLength(1);
    expect(find('[data-rep-payment]').words()).toContain('−10 morale');
    expect(find('[data-rep-opposition]').words()).toContain(repPreview(state)!.opponent!.name);
    find('[data-rep-view]').click();
    expect(modal.querySelectorAll('[data-rep-game]')).toHaveLength(3);
    find('[data-rep-view]').click();
    expect(find('[data-rep-pick="1"]').attrs['aria-pressed']).toBe('true');
    find('[data-rep-confirm]').click();
    expect(currentRepGame(getState())).toMatchObject({ status: 'confirmed', keep: kept });
    expect(node(repEventRow(getState())[0]!).words()).toContain('View series');
  });

  it('names only travellers in first-call news and separates honours from next-appearance commentary', () => {
    const state = call();
    const draft = repPreview(state)!;
    const kept = draft.picks[0]!.playerId;
    const answered = answerRepCall(state, { ...draft.answer, keep: kept });
    if (!answered.ok) throw Error(answered.message);
    const { state: before, result } = departForReps(answered.state);
    const after = { ...settleReps(before, result!), week: 10 };
    const own = result!.players.filter(p => p.clubId === state.clubId);
    const firsts = repNews(before, after).filter(n => n.id);
    expect(firsts.map(n => n.id)).toEqual(own.map(p => 'rep-first-' + p.playerId));
    expect(repProfile(after, kept)?.badge).toContain('Yet to get');
    const player = own[0]!;
    expect(repProfile(after, player.playerId)).toMatchObject({ badge: 'First call · S2 W9', side: player.side });
    const report = repWeekLines(after, 2, 9).join(' ');
    expect(report).toContain('Series');
    expect(report).toContain(player.name);
    expect(report).toContain('stayed home · −10 morale');
    expect(repWeekLines(after, 2, 10)).toEqual([]);
    const ids = [player.playerId];
    expect(repCommentary(after, ids)).toEqual({ [player.playerId]: player.name });
    expect(repCommentary(welcomeReps(after, new Set(ids)), ids)).toBeUndefined();
    expect(repDate(after.competitions!.repFooty![0]!)).toContain('Week 12');
    const series = after.competitions!.repFooty![0]!;
    series.games.push({ week: 12, status: 'cancelled' }, { week: 15, status: 'cancelled' });
    loadState({ ...after, season: 3, squad: after.squad.filter(p => p.id !== player.playerId) });
    stubDocument();
    expect(node(repHistory(getState())[0]!).words()).toContain('Season 2');
    expect(node(openRepFooty(2)).words()).toContain(player.name);
  });

  it('shows only Saturday results with actual absences, including an unused reserve and a draw', () => {
    const s = call();
    const series = s.competitions!.repFooty![0]!;
    const league = ownLeague(s)!;
    const g = currentRepGame(s) as RepCall;
    const pick = g.named.find(p => p.clubId === s.clubId)!;
    const away = { ...pick, played: false, tries: 0, tackles: 0, name: 'Ben', injury: 0 };
    const dated = (week: number, us: number, them: number, home: boolean): RepReceipt => {
      const f = league.fixtures.find(f => f.slot === week && [f.homeId, f.awayId].includes(s.clubId))!;
      if ((f.homeId === s.clubId) !== home) [f.homeId, f.awayId] = [f.awayId, f.homeId];
      f.status = 'completed';
      f.result = { homeScore: home ? us : them, awayScore: home ? them : us, decider: us === them ? 'draw' : 'score' };
      return { week, status: 'played', bush: 4, beach: 2, payment: 2000, players: [away] };
    };
    series.support = 'bush';
    series.games = [dated(9, 12, 8, true), dated(12, 8, 16, false), dated(15, 6, 6, false)];
    s.week = 16;
    stubDocument();
    const modal = node(openRepFooty());
    expect(modal.querySelector('[data-rep-club-record]')!.words()).toContain('1 win · 1 draw · 1 loss');
    expect(modal.querySelector('[data-rep-club-score="9"]')!.words()).toContain('Won 12–8 with 1 away');
    expect(modal.querySelector('[data-rep-club-score="12"]')!.words()).toContain('Lost 8–16 with 1 away');
    expect(modal.querySelector('[data-rep-club-score="15"]')!.words()).toContain('Drew 6–6 with 1 away');

    const archive = { ...s, season: 3, history: [...s.history, { season: 2, ladderPosition: 2, premiership: false,
      league: { ...s.history[0]!.league!, instanceId: league.id } }] };
    const record = clubWithoutReps(archive, series);
    expect(record.map(c => c.result)).toEqual(['W', 'L', 'D']);
    const f = league.fixtures.find(f => f.slot === 9 && f.homeId === s.clubId)!;
    f.result!.decider = 'forfeit';
    expect(clubWithoutReps(archive, series)).toHaveLength(2);
    const second = series.games[1] as RepReceipt;
    second.players = [];
    const third = series.games[2] as RepReceipt;
    series.games[2] = { week: 15, status: 'confirmed', named: [], travellers: [], withdrawn: [], pending: third };
    expect(clubWithoutReps(archive, series)).toEqual([]);
    series.games[2] = { week: 15, status: 'cancelled' };
    expect(clubWithoutReps(archive, series)).toEqual([]);
    series.games[2] = third;
    s.competitions!.instances = s.competitions!.instances.filter(i => i.id !== league.id);
    expect(clubWithoutReps(archive, series)).toEqual([]);
  });

  it('keeps the supporter out of the coaching chair when every club player withdraws', () => {
    const s = call();
    const ours = (currentRepGame(s) as RepCall).named.filter(p => p.clubId === s.clubId);
    for (const p of s.squad) if (ours.some(q => q.playerId === p.id)) p.injuredWeeks = 4;
    stubDocument();
    const modal = node(openRepFooty());
    modal.querySelector('[data-support="beach"]')!.click();
    const notice = modal.querySelector('[data-rep-payment]')!.words();
    expect(notice).toContain('Your whole squad stays home');
    expect(notice).toContain('No penalty');
    expect(notice).not.toContain('You coach');
  });

  it('keeps the guide and player lines out of an ordinary career', () => {
    const state = call();
    const page = CLUB_PAGES.find(p => p.id === 'events')!;
    const guide = () => JSON.stringify(guidePageForCareer(page, state));
    expect(guide()).toContain('10, then 20, then 30');
    expect(guide()).toContain('at least 13 fit');
    delete state.competitions!.repFooty;
    expect(guide()).not.toContain('Hotplate');
    expect(repProfile(state, state.squad[0]!.id)).toBeUndefined();
    expect(repEventRow(state)).toEqual([]);
    expect(openRepFooty()).toBeNull();
  });
});
