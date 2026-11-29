import { describe, expect, it } from 'vitest';
import { unlockedCalls, unlockLevel, type CoachCall } from '../../../src/match/league/calls';
import { anchoredTrayCells, trayRows, trayWithLocked, TRAY_CAP, TRAY_CAP_WITH_PLAYS } from '../../../src/ui/screens/matchOverlay';

const ATTACK: CoachCall[] = ['hit-up', 'shift-left', 'shift-right', 'offload'];
const DEFENCE: CoachCall[] = ['hold', 'rush', 'gang-tackle'];
const legal = (calls: CoachCall[]) => calls.map(call => ({ call, why: null }));

describe('coach tray anchors (#624)', () => {
  it.each([2, 3] as const)('keeps retained attack and defence calls anchored across phases at %i columns', (columns) => {
    for (const [attacking, before, after] of [
      [true, ATTACK, [...ATTACK, 'kick-early', 'fresh-legs'] as CoachCall[]],
      [false, DEFENCE, [...DEFENCE, 'fresh-legs'] as CoachCall[]],
    ] as const) {
      const old = anchoredTrayCells(trayRows(legal(before), attacking), columns, false)!;
      const next = anchoredTrayCells(trayRows(legal(after), attacking), columns, false)!;
      expect(next).toEqual(expect.arrayContaining(old));
      for (let i = 1; i < next.length; i++) {
        const a = next[i - 1]!, b = next[i]!;
        expect(a.fromBottom > b.fromBottom || (a.fromBottom === b.fromBottom && a.col < b.col)).toBe(true);
      }
    }
  });

  it('keeps rookie Hold above the locked defence moves on a two-column tray', () => {
    const hints = legal(['rush', 'gang-tackle']).map(b => ({ ...b, locked: 1 }));
    const shown = (choices: CoachCall[], locks = hints) =>
      anchoredTrayCells(trayWithLocked(trayRows(legal(choices), false), locks).rows, 2, false, true)!;
    const initial = shown(['hold']);
    expect(initial.map(c => c.row.id)).toEqual(['hold', 'rush', 'gang-tackle']);
    expect(initial[1]!.row.buttons[0]!.locked).toBe(1);
    expect(initial[2]!.row.buttons[0]!.locked).toBe(1);
    expect(shown(['hold', 'fresh-legs']).map(c => c.row.id)).toEqual(['hold', 'fresh-legs', 'rush', 'gang-tackle']);
    expect(shown(['hold', 'fresh-legs'])[0]).toEqual(initial[0]);
    expect(shown(['hold'], [])[0]).toEqual(initial[0]);
  });

  it('does not displace priority calls to keep the shift pair when plays leave only three tiles', () => {
    const legacy = trayRows(legal(ATTACK), true, TRAY_CAP_WITH_PLAYS);
    const early = anchoredTrayCells(legacy, 3, true)!;
    expect(early.map(c => c.row.id)).toEqual(['hit-up', 'shift']);
    expect(early[1]?.row.buttons.map(b => b.call)).toEqual(['shift-left', 'shift-right']);

    const later = trayRows(legal([...ATTACK, 'kick-early']), true, TRAY_CAP_WITH_PLAYS);
    const cells = anchoredTrayCells(later, 3, true)!;
    expect(cells).toContainEqual(early[0]);
    expect(cells.map(c => c.row.id)).toEqual(['hit-up', 'kick-early', 'offload']);
    expect(cells.every(c => c.fromBottom === 1)).toBe(true);
  });

  it('packs all reachable three-tile attack selections without a Shift/Offload clash', () => {
    const transient: CoachCall[] = ['kick-early', 'run-it', 'fresh-legs', 'grubber', 'bomb', 'field-goal', 'forty-twenty'];
    for (const office of [0, 1, 2, 3]) {
      const unlocked = unlockedCalls(office);
      for (const stable of [[], ATTACK.slice(0, 3), ATTACK]) {
        // A stable call blocked by role/used-set gating blocks all of them; Offload alone can
        // disappear on the last tackle. Test even the impossible combinations of temporary
        // choices around that gate, as long as no restart/penalty interrupts the set.
        for (let mask = 0; mask < (1 << transient.length); mask++) {
          const on = [...stable, ...transient.filter((_, i) => mask & (1 << i))];
          const usable = trayRows(legal(on.filter(c => unlocked.includes(c))), true, TRAY_CAP_WITH_PLAYS);
          const locked = legal(on.filter(c => !unlocked.includes(c))).map(b => ({ ...b, locked: unlockLevel(b.call) }));
          const { rows } = trayWithLocked(usable, locked, TRAY_CAP_WITH_PLAYS);
          if (!rows.length) continue;
          expect(anchoredTrayCells(rows, 3, true)).not.toBeNull();
          expect(rows.some(r => r.id === 'shift') && rows.some(r => r.id === 'offload')).toBe(false);
        }
      }
    }
  });

  it('leaves a kick-off or penalty interruption in its existing urgency layout', () => {
    for (const pair of [['kickoff-short', 'kickoff-long'], ['take-two', 'tap-go']] as const) {
      const rows = trayRows(legal([...ATTACK, ...pair]), true, TRAY_CAP);
      expect(anchoredTrayCells(rows, 3, false)).toBeNull();
    }
  });
});
