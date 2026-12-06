import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bus } from '../../../src/core/events';
import { createNewGame, getState, setState } from '../../../src/core/state';
import { STAFF_APPOINTMENT_PRICES, staffWage } from '../../../src/systems/staff';
import { closeScreen } from '../../../src/ui/dom';
import { openStaffScreen } from '../../../src/ui/screens/board';
import { fmtMoney } from '../../../src/utils/money';
import { stubDocument, type StubNode } from '../stubDom';

beforeEach(() => {
  bus.clear();
  stubDocument();
  createNewGame('Staff FC', 7);
});

afterEach(() => {
  closeScreen();
  bus.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('Staff cards', () => {
  it('shows the wage and fee before hire, and only rolls the name from the bar', () => {
    const fee = STAFF_APPOINTMENT_PRICES.analyst;
    const wage = staffWage(getState(), 'analyst');
    setState({ money: fee });
    const screen = openStaffScreen() as unknown as StubNode;
    const analyst = () => screen.querySelector('[data-staff-card="analyst"]')!;

    expect(analyst().textContent).toContain(`${fmtMoney(wage)}/wk`);
    expect(analyst().textContent).not.toContain('appointed');
    expect(screen.querySelector('[data-staff-action]')).toBeNull();
    const rngSeed = getState().rngSeed;
    analyst().click();
    expect(analyst().attrs['aria-pressed']).toBe('true');
    expect(getState().rngSeed).toBe(rngSeed);
    expect(getState().staff).toHaveLength(0);

    const action = screen.querySelector('[data-staff-action="analyst"]')!;
    expect(action.textContent).toBe(`Hire · ${fmtMoney(fee)}`);
    action.click();
    const member = getState().staff[0]!;
    expect(member.wage).toBe(wage);
    expect(getState().money).toBe(0);
    expect(analyst().textContent).toContain(`${member.name} · appointed`);
    expect(screen.querySelector('[data-staff-action="analyst"]')!.textContent).toBe('Release');
  });

  it('shows why a hire is blocked and keeps the Board tab separate', () => {
    setState({ money: 0, boardPatience: 2 });
    const screen = openStaffScreen() as unknown as StubNode;
    const analyst = screen.querySelector('[data-staff-card="analyst"]')!;
    analyst.click();
    expect(analyst.attrs['aria-disabled']).toBe('true');
    expect(screen.querySelector('[data-staff-action="analyst"]')!.disabled).toBe(true);
    expect(screen.querySelector('.nrl-shop-reason')!.textContent).toBe('Not enough cash');

    screen.querySelector('[data-seg="board"]')!.click();
    expect(screen.querySelector('.nrl-staff-col')!.hidden).toBe(true);
    const board = screen.querySelector('.nrl-staff-board')!;
    expect(board.hidden).toBe(false);
    expect(board.querySelector('[aria-label="Board patience 2 of 5"]')).not.toBeNull();
  });
});
