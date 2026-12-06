import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StubNode, stubDocument } from './stubDom';
import { createNewGame, getState, setState } from '../../src/core/state';
import { bus } from '../../src/core/events';
import { RECRUIT_VIEW_KEY } from '../../src/core/storageKeys';
import { POSITION_GROUPS, overallRating, playerCardTier } from '../../src/data/player';
import { salaryDemand } from '../../src/systems/cap';
import { signingFee } from '../../src/systems/freeagency';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { commitUndo, currentOffer, undoNow } from '../../src/systems/undo';
import { fmtMoney } from '../../src/ui/hud';
import { recruitShortlist } from '../../src/ui/recruitShortlist';
import { openRecruitScreen } from '../../src/ui/screens/recruit';

const slot = vi.hoisted(() => ({ screen: null as unknown, close: null as (() => void) | null }));
vi.mock('../../src/ui/dom', async (original) => ({
  ...await original<typeof import('../../src/ui/dom')>(),
  ensureStyles: () => {},
  openScreen: (screen: unknown, close: () => void) => { slot.close?.(); slot.screen = screen; slot.close = close; },
}));
const screen = () => slot.screen as StubNode;
const rows = () => screen().querySelectorAll('[data-row-player]');
const poolSwitch = () => screen().querySelector('[data-recruit-pool-switch]')!;
const poolAction = () => screen().querySelector('[data-recruit-pool-action]')!.textContent;
const view = () => screen().querySelector('[data-recruit-view]')!.textContent;
const position = (id: string) => screen().querySelector(`[data-recruit-group="${id}"]`)!;
const action = (row: StubNode) => row.all().find((n) => n.className.includes('nrl-row-action'))!;
const layout = (id: 'cards' | 'list') => screen().querySelector(`[data-recruit-layout="${id}"]`)!;
const cards = () => screen().querySelectorAll('[data-recruit-card]');
const cardBar = () => screen().querySelector('.nrl-recruit-signbar')!;
const cardSign = () => cardBar().querySelector('.nrl-btn-primary')!;

async function installLeagueCareer(): Promise<void> {
  const s = await prepareLeagueCareer({ clubName: 'Test Club', seed: 1 });
  const preview = previewLeagueEntry(s, s.competitions!.world!.profile.startingDivisionId);
  if (!preview.ok) throw new Error(preview.message);
  const accepted = acceptLeagueEntry(s, preview.preview);
  if (!accepted.ok) throw new Error(accepted.message);
  setState(accepted.state);
}

beforeEach(() => {
  bus.clear(); commitUndo(); stubDocument(); createNewGame('Test Club', 1);
  // The real DOM supplies an event to both the action and stop-propagation listeners.
  const add = StubNode.prototype.addEventListener;
  vi.spyOn(StubNode.prototype, 'addEventListener').mockImplementation(function (this: StubNode, event, fn) {
    add.call(this, event, () => (fn as (e: unknown) => void)({ target: this, stopPropagation() {} }));
  });
});
afterEach(() => { slot.close?.(); slot.close = null; vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('Recruit screen', () => {
  it('opens on four rows with one badge, then Show all restores main order and sort menu; reopening resets', () => {
    openRecruitScreen();
    expect(view()).toBe('Shortlist');
    expect(position('all').textContent).toBe('All 4');
    expect(rows()).toHaveLength(4);
    expect(screen().querySelectorAll('[data-coach-pick]')).toHaveLength(1);
    expect(screen().querySelector('[data-sort-menu]')!.style.display).toBe('none');
    const more = screen().querySelector('[data-recruit-pool-switch]')!;
    expect(poolAction()).toBe(`Show all ${getState().freeAgents.length}`);
    more.click();
    expect(view()).toBe('All free agents');
    expect(position('all').textContent).toBe(`All ${getState().freeAgents.length}`);
    expect(rows().map((r) => r.attrs['data-row-player'])).toEqual([...getState().freeAgents]
      .sort((a, b) => overallRating(b) - overallRating(a)).map((p) => p.id));
    expect(screen().querySelector('[data-sort-menu]')!.style.display).toBe('');
    expect(poolSwitch()).toBe(more);
    expect(poolAction()).toBe('Show shortlist');
    more.click();
    expect(view()).toBe('Shortlist');
    expect(rows()).toHaveLength(4);

    more.click();
    openRecruitScreen();
    expect(view()).toBe('Shortlist');
    expect(rows()).toHaveLength(4);
  });

  it('filters the current view and keeps the selected position when switching pools', () => {
    openRecruitScreen();
    const s = getState();
    const halves = s.freeAgents.filter((p) => POSITION_GROUPS[p.position] === 'halves');
    const shortlisted = recruitShortlist(s).ids.filter((id) => halves.some((p) => p.id === id));
    const ids = () => rows().map((r) => r.attrs['data-row-player']);
    expect(halves.length).toBeGreaterThan(shortlisted.length);

    position('halves').click();
    expect(view()).toBe('Shortlist');
    expect(position('halves').textContent).toBe(`Halves ${shortlisted.length}`);
    expect(ids()).toEqual(shortlisted);
    expect(poolAction()).toBe(`Show all ${halves.length}`);

    poolSwitch().click();
    expect(view()).toBe('All free agents');
    expect(position('halves').attrs['aria-pressed']).toBe('true');
    expect(position('halves').textContent).toBe(`Halves ${halves.length}`);
    expect(new Set(ids())).toEqual(new Set(halves.map((p) => p.id)));

    poolSwitch().click();
    expect(ids()).toEqual(shortlisted);
    expect(position('halves').attrs['aria-pressed']).toBe('true');
  });
  it.each([false, true])('signs and undoes through the same live path (full view: %s)', (full) => {
    openRecruitScreen();
    if (full) screen().querySelector('[data-recruit-pool-switch]')!.click();
    const s = getState();
    const id = recruitShortlist(s).pickId!;
    const p = s.freeAgents.find((p) => p.id === id)!;
    const notify = vi.fn(); const off = bus.on('ui:notify', notify);
    action(rows().find((r) => r.attrs['data-row-player'] === id)!).click();
    expect(getState().money).toBe(s.money - signingFee(s, p));
    expect(getState().squad.some((p) => p.id === id)).toBe(true);
    expect(rows().some((r) => r.attrs['data-row-player'] === id)).toBe(false);
    expect(currentOffer()?.kind).toBe('sign');
    expect(notify.mock.calls.some(([e]) => e.action?.label === 'Undo')).toBe(true);
    expect(undoNow()).toBe(true);
    expect(getState().money).toBe(s.money);
    expect(getState().freeAgents).toEqual(s.freeAgents);
    expect(rows().some((r) => r.attrs['data-row-player'] === id)).toBe(true);
    off();
  });
  it.each([false, true])('marks and explains the reach fee (League career: %s)', async (league) => {
    if (league) await installLeagueCareer();
    const pool = getState().freeAgents.slice(0, 5).map((p, i) => ({ ...p, junior: true, wage: i === 0 ? 300 : 20,
      stats: { speed: i === 0 ? 90 : 40, strength: 40, stamina: 40, handling: 40, kicking: 40, footyIQ: 40 } }));
    const fee = signingFee(getState(), pool[0]!);
    setState({ money: Math.floor(fee / 1.2), freeAgents: pool }); openRecruitScreen();
    const reach = rows().find((r) => r.attrs['data-row-player'] === pool[0]!.id)!;
    expect(reach.children[4]!.style.color).toBe('var(--nrl-alert)');
    const note = reach.querySelector('.nrl-recruit-reach')!;
    expect(note.textContent).toBe(league
      ? `Fee ${fmtMoney(fee)} · ${fmtMoney(fee - getState().money)} more needed`
      : `Fee ${fmtMoney(fee)}: more cash needed`);
    if (league) expect(note.words()).not.toMatch(/weeks? away|weekly income/i);
    expect(screen().querySelectorAll('[data-coach-pick]')).toHaveLength(1);
    expect(rows().filter((r) => r.children[4]!.style.color === 'var(--nrl-alert)')).toHaveLength(1);
  });
  it('writes a bank in debt the way the dock does: the minus before the dollar (#600)', () => {
    setState({ money: -84448 }); openRecruitScreen();
    const sub = screen().querySelector('.nrl-screen-sub')!;
    expect(sub.textContent).toMatch(/ · bank -\$84,448$/);
    expect(sub.textContent).toContain(`bank ${fmtMoney(getState().money)}`);
    expect((sub as unknown as { title: string }).title).toContain('Bank -$84,448.');
    setState({ money: 84448 });
    expect(sub.textContent).toMatch(/ · bank \$84,448$/);
  });
  it('skips shortlisting below five and keeps the full view after a signing', () => {
    setState({ freeAgents: getState().freeAgents.slice(0, 4) }); openRecruitScreen();
    expect(rows()).toHaveLength(4);
    expect(view()).toBe('All free agents');
    expect(poolSwitch().disabled).toBe(true);
    expect(screen().querySelector('[data-sort-menu]')!.style.display).toBe('');
    createNewGame('Test Club', 1); openRecruitScreen();
    screen().querySelector('[data-recruit-pool-switch]')!.click();
    action(rows().find((r) => !action(r).disabled)!).click();
    expect(rows()).toHaveLength(getState().freeAgents.length);
  });
});

it('Show all counts and displays all scouted people without exposing undiscovered unsigned players', () => {
  const s = getState();
  setState({ playerPopulation: { ...s.playerPopulation, shortlistIds: s.freeAgents.slice(0, 6).map(p => p.id) } });
  openRecruitScreen();
  const more = screen().querySelector('[data-recruit-pool-switch]')!;
  expect(poolAction()).toBe('Show all 6');
  more.click();
  expect(new Set(rows().map(r => r.attrs['data-row-player']))).toEqual(new Set(s.freeAgents.slice(0, 6).map(p => p.id)));
  expect(getState().freeAgents).toBe(s.freeAgents);
});

it('describes discovery timing and the actual pool count when pinned prospects exceed twelve', () => {
  const s = getState();
  const prospect = { ...s.freeAgents[0]!, id: 'academy-extra', junior: true };
  setState({ week: 4, freeAgents: [...s.freeAgents, prospect] });
  openRecruitScreen();
  const sub = screen().querySelector('.nrl-screen-sub')!;
  expect(sub.textContent).toContain('13 in pool');
  expect(sub.textContent).toContain('next discovery after this week');
  expect((sub as unknown as { title: string }).title).toContain('13 free agents');
  expect(screen().textContent).not.toMatch(/new players|pool of 12/i);
  expect((sub as unknown as { title: string }).title).not.toMatch(/new players|pool of 12/i);
});

it('an empty discovery list does not promise player births on refresh', () => {
  const s = getState();
  setState({ freeAgents: [], playerPopulation: { ...s.playerPopulation, shortlistIds: [] } });
  openRecruitScreen();
  expect(screen().querySelector('.nrl-screen-empty')!.textContent).toBe('No free agents available. Discovery refreshes in 4 weeks.');
  expect(screen().querySelector('.nrl-screen-sub')!.textContent).toContain('0 in pool · next discovery in 4 weeks');
  expect(screen().textContent).not.toMatch(/new players|players arrive/i);
});

it('ties League discovery to next season’s league choice in the summary, tooltip and empty state', async () => {
  await installLeagueCareer();
  setState({ week: 4 });
  openRecruitScreen();
  const sub = screen().querySelector('.nrl-recruit-sub')! as StubNode & { title: string };
  const detail = 'New players arrive when you choose next season’s league.';
  expect(rows().length).toBeGreaterThan(0);
  expect(sub.textContent).toContain('new at league choice');
  expect(sub.title).toContain(detail);

  const { playerPopulation } = getState();
  setState({ freeAgents: [], playerPopulation: { ...playerPopulation, shortlistIds: [] } });
  expect(sub.textContent).toContain('0 in pool · new at league choice');
  expect(sub.title).toContain(detail);
  expect(screen().querySelector('.nrl-screen-empty')!.textContent).toBe(`No free agents available. ${detail}`);
});

describe('Recruit Cards', () => {
  beforeEach(() => {
    Object.assign(document, { createElementNS: (_namespace: string, tag: string) => new StubNode(tag) });
  });

  it('defaults to List, remembers the layout, and keeps the same filtered pool when switching', () => {
    const values = new Map([[RECRUIT_VIEW_KEY, 'unknown']]);
    vi.stubGlobal('localStorage', { getItem: (key: string) => values.get(key), setItem: (key: string, value: string) => values.set(key, value) });
    openRecruitScreen();
    expect(layout('list').attrs['aria-pressed']).toBe('true');
    poolSwitch().click();
    position('halves').click();
    const expected = rows().map((r) => r.attrs['data-row-player']);
    layout('cards').click();
    expect(cards().map((c) => c.attrs['data-recruit-card'])).toEqual(expected);
    expect(rows()).toHaveLength(0);
    expect(values.get(RECRUIT_VIEW_KEY)).toBe('cards');
    openRecruitScreen();
    expect(layout('cards').attrs['aria-pressed']).toBe('true');
    expect(view()).toBe('Shortlist');
    layout('list').click();
    openRecruitScreen();
    expect(layout('list').attrs['aria-pressed']).toBe('true');
    expect(rows().length).toBeGreaterThan(0);
  });

  it('shows the player tier, fee and cap, and signs and undoes through the existing offer', () => {
    setState({ facilities: [...getState().facilities, { id: 'scouts-office', defId: 'scoutOffice', level: 1, x: 0, y: 0 }] });
    openRecruitScreen();
    layout('cards').click();
    const before = getState();
    const pick = recruitShortlist(before).pickId!;
    const player = before.freeAgents.find((p) => p.id === pick)!;
    const fee = signingFee(before, player);
    const card = cards().find((c) => c.attrs['data-recruit-card'] === pick)!;
    expect(card.attrs['data-tier']).toBe(playerCardTier(overallRating(player)).tier);
    expect(card.querySelector('[data-coach-pick]')?.textContent).toBe("Coach's pick");
    expect(cardBar().hidden).toBe(true);
    card.click();
    expect(card.attrs['aria-pressed']).toBe('true');
    expect(cardBar().textContent).toContain(player.name);
    expect(cardBar().textContent).toContain(`Fee ${fmtMoney(fee)} (Scout Office −10%)`);
    expect(card.querySelector('.nrl-loop-was')?.attrs['aria-label']).toBe(`Usually ${fmtMoney(signingFee({ facilities: [] }, player))}`);
    expect(cardBar().textContent).toContain(`${fmtMoney(salaryDemand(player))} a season on the cap`);
    expect(cardSign().querySelector('[data-price-form="long"]')?.textContent).toBe(fmtMoney(fee));
    expect(getState().money).toBe(before.money);
    cardSign().click();
    expect(getState().money).toBe(before.money - fee);
    expect(getState().squad.some((p) => p.id === pick)).toBe(true);
    expect(cardBar().hidden).toBe(true);
    expect(cards().some((c) => c.attrs['data-recruit-card'] === pick)).toBe(false);
    expect(currentOffer()?.kind).toBe('sign');
    expect(undoNow()).toBe(true);
    expect(getState().money).toBe(before.money);
    expect(cards().some((c) => c.attrs['data-recruit-card'] === pick)).toBe(true);
  });

  it('keeps a refused card selectable and recomputes its Sign action when cash changes', () => {
    const money = getState().money;
    openRecruitScreen();
    poolSwitch().click();
    const affordableId = rows().find((row) => !action(row).disabled)!.attrs['data-row-player'];
    setState({ money: 0 });
    const row = rows().find((r) => r.attrs['data-row-player'] === affordableId)!;
    const refusal = action(row).textContent;
    expect(refusal).toMatch(/^NEED \$/);
    layout('cards').click();
    const card = cards().find((c) => c.attrs['data-recruit-card'] === affordableId)!;
    expect(card.attrs['aria-disabled']).toBe('true');
    expect(card.querySelector('.nrl-cardpart-reason')?.textContent).toBe(refusal);
    card.click();
    expect(card.attrs['aria-pressed']).toBe('true');
    expect(cardSign().disabled).toBe(true);
    expect(cardSign().textContent).toBe(refusal);
    expect(cardBar().querySelector('.nrl-btn-outline')?.textContent).toBe('Player page');
    setState({ money });
    expect(cardSign().disabled).toBe(false);
    expect(cards().find((c) => c.attrs['data-recruit-card'] === affordableId)?.attrs['aria-pressed']).toBe('true');
  });
});
