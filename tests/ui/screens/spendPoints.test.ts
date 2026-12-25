// tests/ui/screens/spendPoints.test.ts — SQUAD ▸ Stat points on the stand-in DOM: one tap a
// point across the squad, rows that hold their place, Undo, and Auto-spend rest by the focus.
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { bus } from '../../../src/core/events';
import { createNewGame, getState, setState, type Player, type PlayerStats } from '../../../src/core/state';
import { shownStats } from '../../../src/data/player';
import { spendByFocus } from '../../../src/systems/training';
import { closeModal, closeScreen } from '../../../src/ui/dom';
import { openSpendPointsScreen } from '../../../src/ui/screens/spendPoints';
import { StubNode, stubDocument } from '../stubDom';

const body = (): StubNode => document.body as unknown as StubNode;
const q = (selector: string): StubNode | null => body().querySelector(selector);
const rows = (): (string | null)[] => body().querySelectorAll('[data-spend-row]').map((n) => n.getAttribute('data-spend-row'));
const at = (i: number): Player => getState().squad[i]!;
const byId = (id: string): Player => getState().squad.find((p) => p.id === id)!;
const cell = (p: Player, key: keyof PlayerStats): StubNode => q(`[data-spend-to="${p.id}:${key}"]`)!;

/** Bank points for the first players in the squad, each with room in all four stats. */
function bank(...points: number[]): void {
  setState({ squad: getState().squad.map((p, i) => ({
    ...p, unspentPoints: points[i] ?? 0,
    ceilings: { ...p.ceilings, ...Object.fromEntries(shownStats(p.position).map((k) => [k, p.stats[k] + 5])) },
  })) });
}

beforeEach(() => {
  stubDocument();
  vi.stubGlobal('HTMLElement', StubNode);
  vi.stubGlobal('requestAnimationFrame', () => 1);
  vi.stubGlobal('cancelAnimationFrame', () => {});
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  createNewGame('Points', 539);
});
afterEach(() => {
  closeModal();
  closeScreen();
  bus.clear();
  vi.unstubAllGlobals();
});

it('spends one point a tap across the squad, and every row holds its place', () => {
  bank(1, 2);
  openSpendPointsScreen();
  const order = rows();
  expect([...order].sort()).toEqual([at(0).id, at(1).id].sort());
  expect(q('[data-spend-summary]')!.textContent).toBe('3 points to spend');

  const first = at(0);
  const key = shownStats(first.position)[1]!;
  cell(first, key).click();
  expect(byId(first.id).stats[key]).toBe(first.stats[key] + 1);
  expect(byId(first.id).unspentPoints).toBe(0);
  expect(cell(first, key).disabled).toBe(true);
  expect(rows()).toEqual(order);
  expect(q('[data-spend-summary]')!.textContent).toBe('2 points to spend');
});

it('undoes spends one at a time, newest first', () => {
  bank(0, 2);
  openSpendPointsScreen();
  const p = at(1);
  const [a, b] = shownStats(p.position);
  cell(p, a!).click();
  cell(p, b!).click();
  q('[data-spend-undo]')!.click();
  expect(byId(p.id)).toMatchObject({ unspentPoints: 1, stats: { [a!]: p.stats[a!] + 1, [b!]: p.stats[b!] } });
  q('[data-spend-undo]')!.click();
  expect(byId(p.id)).toEqual(p);
  expect(q('[data-spend-undo]')!.disabled).toBe(true);
});

it('will not undo over a change made elsewhere', () => {
  bank(1);
  openSpendPointsScreen();
  const p = at(0);
  const key = shownStats(p.position)[0]!;
  cell(p, key).click();
  setState({ squad: getState().squad.map((s) => (s.id === p.id ? { ...s, name: 'New Name' } : s)) });
  q('[data-spend-undo]')!.click();
  expect(byId(p.id)).toMatchObject({ name: 'New Name', unspentPoints: 0, stats: { [key]: p.stats[key] + 1 } });
  expect(q('[data-spend-undo]')!.disabled).toBe(true);
});

it('auto-spends the rest by the training focus, and one Undo takes it all back', () => {
  bank(1, 2, 1);
  openSpendPointsScreen();
  const before = getState().squad;
  const focus = getState().training?.focus ?? 'balanced';
  q('[data-spend-rest]')!.click();
  expect(getState().squad.slice(0, 3)).toEqual(before.slice(0, 3).map((p) => spendByFocus(p, focus)));
  expect(q('[data-spend-summary]')!.textContent).toBe('All points spent');
  expect(q('[data-spend-rest]')!.disabled).toBe(true);
  q('[data-spend-undo]')!.click();
  expect(getState().squad).toEqual(before);
});

it('shuts a stat at its ceiling, and says so when nobody has a point', () => {
  bank(1);
  const p = at(0);
  const key = shownStats(p.position)[0]!;
  setState({ squad: getState().squad.map((s) => (s.id === p.id ? { ...s, ceilings: { ...s.ceilings, [key]: s.stats[key] } } : s)) });
  openSpendPointsScreen();
  expect(cell(p, key).disabled).toBe(true);
  expect(cell(p, key).words()).toContain('Max');
  closeScreen();
  bank();
  openSpendPointsScreen();
  expect(body().words()).toContain('No players have stat points to spend.');
});

it('goes back to the screen it was opened from', () => {
  bank(1);
  const open = vi.fn();
  openSpendPointsScreen({ label: 'Lineup', open });
  expect(q('[data-back]')!.words()).toContain('Lineup');
  q('[data-back]')!.click();
  // Not the click event: Lineup's opener would read it as a mission to edit, and draw nothing.
  expect(open).toHaveBeenCalledExactlyOnceWith();
});

it('opens the player page from his name, ready to spend there', () => {
  bank(1);
  openSpendPointsScreen();
  q(`[data-spend-player="${at(0).id}"]`)!.click();
  expect(q(`[data-player-page="${at(0).id}"]`)!.querySelector('[data-spend-stat]')).toBeTruthy();
});

it('stays on the row he is on when Safari would send the redrawn list to its top', () => {
  bank(2, 2, 2);
  openSpendPointsScreen();
  const list = q('.nrl-spend-list')! as StubNode & { scrollTop: number };
  const replace = list.replaceChildren.bind(list);
  list.replaceChildren = (...nodes: Parameters<typeof replace>) => { replace(...nodes); list.scrollTop = 0; };
  const p = at(1);
  for (const tap of [() => cell(p, shownStats(p.position)[0]!), () => q('[data-spend-undo]')!, () => q('[data-spend-rest]')!]) {
    list.scrollTop = 120;
    tap().click();
    expect(list.scrollTop).toBe(120);
  }
});
