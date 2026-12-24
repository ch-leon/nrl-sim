// The season calendar's lines between matches, and where old players are now (#578).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { __setStorage, __unlockSaves, setActiveSlot } from '../../src/core/save';
import { getState, setState, type GameState } from '../../src/core/state';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { closeClubSpell } from '../../src/systems/playerCareer';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { formerPlayers } from '../../src/systems/formerPlayers';
import { leagueSeasonView } from '../../src/systems/leagueSeasonView';
import { seasonCalendarNotes } from '../../src/systems/seasonCalendar';
import { closeModal, closeScreen } from '../../src/ui/dom';
import { openFixturesScreen, openNextMatch } from '../../src/ui/screens/fixtures';
import { openHistoryScreen } from '../../src/ui/screens/history';
import { enterOpenCup, leagueCareer, playSlot } from '../helpers/clubLoopCareer';
import { stubDocument, type StubNode } from '../ui/stubDom';

beforeEach(() => {
  bus.clear(); clearTickHooks(); clearSeasonHooks(); clearHeldWeek(); setActiveSlot(1); __unlockSaves();
  const bytes = new Map<string, string>();
  __setStorage({ getItem: k => bytes.get(k) ?? null, setItem: (k, v) => { bytes.set(k, v); }, removeItem: k => { bytes.delete(k); } });
});
afterEach(() => { closeModal(); closeScreen(); bus.clear(); clearTickHooks(); clearSeasonHooks(); clearHeldWeek(); __setStorage(null); vi.unstubAllGlobals(); });

const notes = (s: GameState = getState()) => seasonCalendarNotes(s, leagueSeasonView(s)!);
const lines = (s?: GameState) => notes(s).map(n => `${n.slot} ${n.title}: ${n.detail}`);
const node = (el: HTMLElement) => el as unknown as StubNode;

/** Sell the first squad player a rival can take, at `fee`. */
function sell(fee = 1000) {
  const s = getState();
  for (const p of s.squad) for (const c of s.league.clubs) {
    if (c.id === s.clubId || !c.squad) continue;
    const sale = transferBetweenClubs(s, s.clubId, c.id, p.id, fee);
    if (sale.ok) { setState(sale.state); return { player: p, buyer: c }; }
  }
  throw Error('No rival could buy anyone');
}

describe('season calendar notes', () => {
  it('fills the year from Week 1 with rests, entries, cup dates and finals, and changes nothing', async () => {
    await leagueCareer(42);
    const before = JSON.stringify(getState());
    expect(lines()).toEqual([
      '2 Rest week: No match',
      '3 Rest week: No match',
      '4 Skills Camp entry: Player away Week 5',
      "5 Big Mick's Break the Line entry: Player away Week 6",
      '6 Open Cup entry: Free · closes this week',
      '7 Open Cup round 1: If you enter',
      '10 Open Cup round 2: If you enter',
      "13 Open Cup quarter-final: If you enter",
      "13 Mick's Invitational entry: Win Big Mick's Break the Line first",
      '16 Open Cup semi-final: If you enter',
      '19 Open Cup final: If you enter',
      '24 Semi Final: Top 4',
      '25 Grand Final: If you win through',
    ]);
    expect(JSON.stringify(getState())).toBe(before);
    // Every week of the year is on the list once the matches are.
    const view = leagueSeasonView(getState())!;
    const weeks = new Set([...notes().map(n => n.slot), ...view.fixtures.filter(f => f.fixture.homeId === view.clubId || f.fixture.awayId === view.clubId).map(f => f.slot)]);
    expect(weeks.size).toBe(view.calendar.slots.length);
  });

  it('keeps cup dates while the club is in it, and frees them once it is out or never entered', async () => {
    await leagueCareer(42); // seed 42 has an opening bye
    enterOpenCup();
    expect(lines()).toContain('7 Open Cup round 1: Draw to come');
    playSlot();
    expect(lines()).toContain('7 Open Cup round 1: Bye');
    expect(lines()).toContain('19 Open Cup final: If you get through');
    const out = structuredClone(getState());
    const cup = out.competitions!.instances.find(i => i.id === out.competitions!.openCupEntry!.current.instanceId)!;
    cup.entrantIds = cup.entrantIds.filter(id => id !== out.clubId);
    expect(lines(out)).toContain('19 No match: Free week');
    const declined = structuredClone(getState());
    declined.competitions!.openCupEntry!.current.choice = 'decline';
    expect(lines(declined)).toContain('10 No match: Free week');
  });

  it('stops offering finals the club missed, and says nothing between seasons or after the sack', async () => {
    await leagueCareer(42);
    const s = structuredClone(getState());
    s.week = 24;
    const own = leagueSeasonView(s)!.instance;
    const finals = own.definition.stages.find(stage => stage.kind === 'knockout')!;
    const rivals = own.entrantIds.filter(id => id !== s.clubId);
    for (const f of own.fixtures) f.status = 'completed';
    own.fixtures = own.fixtures.filter(f => f.stageId !== finals.id);
    own.fixtures.push({ ...own.fixtures[0]!, id: 'semi', stageId: finals.id, round: 1, slot: 24, homeId: rivals[0]!, awayId: rivals[1]!, status: 'scheduled' });
    expect(lines(s)).toEqual(['24 No match: Free week', '25 No match: Free week']);
    expect(notes({ ...s, sacked: { season: 1, reason: 'Board decision' } })).toEqual([]);
    s.competitions!.leagueCareer!.phase = 'next-season-choice';
    expect(notes(s)).toEqual([]);
  });

  it('draws the notes among the matches in week order', async () => {
    await leagueCareer(42);
    stubDocument(); vi.stubGlobal('requestAnimationFrame', () => 1); vi.stubGlobal('cancelAnimationFrame', () => {});
    const screen = node(openFixturesScreen());
    const slots = screen.querySelectorAll('[data-slot]').map(n => Number(n.getAttribute('data-slot')));
    expect(slots).toEqual([...slots].sort((a, b) => a - b));
    expect(new Set(slots).size).toBe(25);
  });
});

describe('old players', () => {
  it('finds a sold player at his club, renamed or not, and opens his page there', async () => {
    await leagueCareer(42);
    expect(formerPlayers(getState())).toEqual([]);
    const { player, buyer } = sell(4321);
    const s = getState();
    setState({ league: { ...s.league, clubs: s.league.clubs.map(c => c.id === buyer.id ? { ...c, name: 'Renamed Rovers' } : c) } });
    expect(formerPlayers(getState())).toMatchObject([{ player: { id: player.id }, club: { id: buyer.id }, left: { departure: 'transfer', end: { season: 1, week: 1 } }, fee: 4321 }]);
    stubDocument();
    const screen = node(openHistoryScreen());
    screen.querySelector('[data-seg="players"]')!.click();
    const row = screen.querySelector(`[data-former-player="${player.id}"]`)!;
    expect(row.words()).toContain('Renamed Rovers'); expect(row.words()).toContain('Sold Season 1, Week 1 · $4,321');
    row.click();
    expect(node(document.body).querySelector(`[data-player-page="${player.id}"]`)!.words()).toContain('Former players');
    expect(node(document.body).querySelector(`[data-player-page="${player.id}"]`)!.words()).toContain('Renamed Rovers');
  });

  it('lists a released player as a free agent and drops one who has come back', async () => {
    await leagueCareer(42);
    const s = getState();
    const gone = closeClubSpell(s.squad[0]!, s, 'release');
    const released = { clubId: s.clubId, league: s.league, freeAgents: [...s.freeAgents, gone] };
    expect(formerPlayers(released)).toMatchObject([{ player: { id: gone.id }, club: undefined, left: { departure: 'release' } }]);
    expect(formerPlayers({ ...released, freeAgents: s.freeAgents })).toEqual([]);
  });

  it('drops a free agent from the open list once he is signed from his page', async () => {
    await leagueCareer(42);
    const s = getState();
    const gone = closeClubSpell(s.squad[0]!, s, 'release');
    delete gone.deal;
    setState({ squad: s.squad.slice(1), freeAgents: [...s.freeAgents, gone], money: 10_000_000 });
    stubDocument();
    const screen = node(openHistoryScreen());
    screen.querySelector('[data-seg="players"]')!.click();
    screen.querySelector(`[data-former-player="${gone.id}"]`)!.click();
    const page = node(document.body).querySelector(`[data-player-page="${gone.id}"]`)!;
    page.querySelector('[data-player-tab="deal"]')!.click();
    page.querySelector('[data-player-action="sign"]')!.click();
    expect(getState().squad.some(p => p.id === gone.id)).toBe(true);
    expect(node(document.body).querySelector(`[data-player-page="${gone.id}"]`)).toBeNull();
    expect(screen.querySelector(`[data-former-player="${gone.id}"]`)).toBeNull();
    expect(screen.words()).toContain('Still playing · 0');
  });

  it('names an old player in the preview when he is at the next opponent', async () => {
    await leagueCareer(42);
    const { player, buyer } = sell();
    const s = structuredClone(getState());
    const next = leagueSeasonView(s)!.next!.fixture;
    const opponent = next.homeId === s.clubId ? next.awayId : next.homeId;
    if (opponent !== buyer.id) {
      const from = s.league.clubs.find(c => c.id === buyer.id)!; const to = s.league.clubs.find(c => c.id === opponent)!;
      to.squad!.push(from.squad!.splice(from.squad!.findIndex(p => p.id === player.id), 1)[0]!);
    }
    stubDocument();
    expect(node(openNextMatch(s)).querySelector('[data-preview-line="Old faces"]')!.words()).toContain(`${player.name} (left Season 1)`);
    expect(node(openNextMatch({ ...s, league: { ...s.league, clubs: s.league.clubs.map(c => ({ ...c, squad: c.squad?.filter(p => p.id !== player.id) ?? [] })) } }))
      .querySelector('[data-preview-line="Old faces"]')).toBeNull();
  });
});
