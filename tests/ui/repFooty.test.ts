import { afterEach, describe, expect, it, vi } from 'vitest';
import { getState, loadState, type GameState } from '../../src/core/state';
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
