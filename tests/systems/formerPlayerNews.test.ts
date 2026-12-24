// News about old players, read from what the career recorded (#578).
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bus, type Events } from '../../src/core/events';
import { __setStorage, __unlockSaves, setActiveSlot } from '../../src/core/save';
import { getState, setState, type GameState, type Player } from '../../src/core/state';
import { advanceWeek, clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { formerPlayerNews, oldBoyTryStory } from '../../src/systems/formerPlayerNews';
import { archiveRetirees, closeClubSpell, openClubSpell } from '../../src/systems/playerCareer';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { previewLeagueEntry } from '../../src/systems/leagueEntry';
import { confirmLeagueEntry } from '../../src/systems/leagueEntryCommit';
import type { MatchEvent } from '../../src/sim/events';
import { leagueCareer, playSlot } from '../helpers/clubLoopCareer';

beforeEach(async () => {
  bus.clear(); clearTickHooks(); clearSeasonHooks(); clearHeldWeek(); setActiveSlot(1); __unlockSaves();
  const bytes = new Map<string, string>();
  __setStorage({ getItem: k => bytes.get(k) ?? null, setItem: (k, v) => { bytes.set(k, v); }, removeItem: k => { bytes.delete(k); } });
  await leagueCareer(42);
});
afterEach(() => { bus.clear(); clearTickHooks(); clearSeasonHooks(); clearHeldWeek(); __setStorage(null); });

/** Sell one of ours to `to`, or to the first club that can take him. */
function sell(s: GameState, to?: string): { state: GameState; player: Player; buyer: string } {
  for (const p of s.squad) for (const c of s.league.clubs) {
    if (c.id === s.clubId || !c.squad || (to && c.id !== to)) continue;
    const sale = transferBetweenClubs(s, s.clubId, c.id, p.id, 1000);
    if (sale.ok) return { state: sale.state, player: p, buyer: c.id };
  }
  throw Error('Nobody could buy');
}
const clubName = (s: GameState, id: string) => s.league.clubs.find(c => c.id === id)!.name;
const release = (s: GameState): { state: GameState; player: Player } => {
  const player = s.squad[0]!;
  const { deal: _deal, ...left } = closeClubSpell(player, s, 'release');
  return { player, state: { ...s, squad: s.squad.slice(1), freeAgents: [...s.freeAgents, left] } };
};

describe('a try against his old club', () => {
  const at = (teamId: string, p: Player): MatchEvent => ({ kind: 'try', teamId, playerId: p.id, player: p.name, minute: 5 }) as unknown as MatchEvent;

  it('names him, his tries and how he left, once', () => {
    const { state, player, buyer } = sell(getState());
    const roster = [player].map(p => ({ id: p.id, name: p.name, position: p.position }));
    const sheet = { clubId: buyer, roster } as never;
    expect(oldBoyTryStory(state, sheet, [at(buyer, player), at(buyer, player)])).toEqual({ kind: 'info', quiet: true,
      text: `It had to be him. ${player.name} scored 2 tries for ${clubName(state, buyer)} against his old club. You sold him in Season 1.` });
    expect(oldBoyTryStory(state, sheet, [at(buyer, player)])!.text).toContain('scored a try for');
    expect(oldBoyTryStory({ ...state, week: 3 }, sheet, [at(buyer, player)])!.text).toMatch(/^Of course he did\. /);
  });

  it('says nothing when he did not score, or the scorer never played for us', () => {
    const { state, player, buyer } = sell(getState());
    const other = state.league.clubs.find(c => c.id === buyer)!.squad!.find(p => p.id !== player.id)!;
    const roster = [player, other].map(p => ({ id: p.id, name: p.name, position: p.position }));
    expect(oldBoyTryStory(state, { clubId: buyer, roster } as never, [])).toBeUndefined();
    expect(oldBoyTryStory(state, { clubId: buyer, roster } as never, [at(buyer, other)])).toBeUndefined();
    expect(oldBoyTryStory(state, { clubId: buyer, roster } as never, [at(state.clubId, player)])).toBeUndefined();
  });
});

describe('news from elsewhere', () => {
  it('has nothing to say in a week when nothing happened to anyone', () => {
    const { state } = sell(getState());
    expect(formerPlayerNews(state, { ...state, week: state.week + 1 })).toBeUndefined();
    // The sale itself has its own notice.
    expect(formerPlayerNews(getState(), state)).toBeUndefined();
  });

  it('reports a released player finding a club', () => {
    const { state: before, player } = release(getState());
    const club = before.league.clubs.find(c => c.id !== before.clubId && c.squad)!;
    const signed = openClubSpell(before.freeAgents.slice(-1)[0]!, club.id, before, 'signing');
    const after = { ...before, freeAgents: before.freeAgents.slice(0, -1),
      league: { ...before.league, clubs: before.league.clubs.map(c => c.id === club.id ? { ...c, squad: [...c.squad!, signed] } : c) } };
    expect(formerPlayerNews(before, after)!.text).toBe(`${player.name} has found a new home at ${club.name}. You let him go in Season 1.`);
  });

  it('reports a retirement after he left, not one of our own', () => {
    const { state: before, player } = release(getState());
    const old = { ...before.freeAgents.slice(-1)[0]!, age: 36, career: { games: 12, tries: 3, tackles: 0, lineBreaks: 0 } };
    const after = archiveRetirees({ ...before, freeAgents: before.freeAgents.slice(0, -1) }, [old], before);
    expect(formerPlayerNews(before, after)!.text).toBe(`${player.name} has hung up the boots at 36. He played 12 games for you.`);
    const own = getState();
    const retired = archiveRetirees({ ...own, squad: own.squad.slice(1) }, [own.squad[0]!], own);
    expect(formerPlayerNews(own, retired)).toBeUndefined();
  });
});

it('tells a title won with old players once, at the season close, and not again next season', () => {
  const slots = getState().competitions!.calendar!.slots.length;
  while (getState().week < slots) playSlot();
  // An old player at each finalist of our own league, so whoever wins has some.
  const own = getState().competitions!.instances.find(i => i.entrantIds.includes('player') && i.definition.format.kind === 'league')!;
  const final = own.fixtures.find(f => f.slot === slots)!;
  const rivals = [final.homeId, final.awayId].filter(id => id !== 'player');
  const news: Events['ui:notify'][] = [];
  bus.on('ui:notify', n => { if (/won the .* with/.test(n.text)) news.push(n); });
  for (const id of rivals) setState(sell(getState(), id).state);
  playSlot();
  const s = getState();
  expect(s.history).toHaveLength(1);
  const champion = s.history[0]!.league!.championId!;
  expect(rivals).toContain(champion);
  expect(news.map(n => n.text)).toEqual([expect.stringMatching(new RegExp(`^.+ won the Local League with ${clubName(s, champion)}\\. You sold him in Season 1\\.$`))]);
  expect(news[0]!.quiet).toBe(true);
  expect(s.history[0]!.league).not.toHaveProperty('titleSquad');
  // The next season starts without telling it again.
  const preview = previewLeagueEntry(s, s.competitions!.leagueCareer!.accepted!.leagueId);
  if (!preview.ok) throw Error(preview.message);
  const entered = confirmLeagueEntry(preview.preview);
  if (!entered.ok) throw Error(entered.message);
  advanceWeek();
  expect(news).toHaveLength(1);
}, 60_000);
