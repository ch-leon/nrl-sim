import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { StubNode, stubDocument } from './stubDom';
import { createNewGame, getState, type PlayerStats, type Position } from '../../src/core/state';
import { initLeague } from '../../src/systems/fixtures';
import { bus } from '../../src/core/events';
import { POSITIONS, shownStats } from '../../src/data/player';
import { styleFit } from '../../src/match/league/fit';
import { PRESET_LABEL, type AttackPreset, type DefencePreset } from '../../src/match/league/presets';
import { ROLES } from '../../src/match/league/roles';
import { statHelp } from '../../src/ui/statHelp';
import { openPlayerPage } from '../../src/ui/screens/player';

vi.mock('../../src/art/portrait', async original => ({ ...await original<typeof import('../../src/art/portrait')>(), portraitDataUrl: () => '' }));
const slot = vi.hoisted(() => ({ modal: null as unknown }));
vi.mock('../../src/ui/dom', async original => ({
  ...await original<typeof import('../../src/ui/dom')>(),
  ensureStyles: () => {},
  openModal: (content: unknown) => { slot.modal = content; return content; },
}));
beforeEach(() => {
  bus.clear(); stubDocument(); createNewGame('Help Test', 546); initLeague(getState());
  Object.assign(document, { createElementNS: (_ns: string, tag: string) => new StubNode(tag) });
});
afterEach(() => { vi.unstubAllGlobals(); });

const KEYS: readonly (keyof PlayerStats)[] = ['speed', 'strength', 'stamina', 'handling', 'kicking', 'footyIQ'];

it('has a line for each shown stat in every position, and none for a hidden one', () => {
  for (const position of POSITIONS) for (const key of KEYS) {
    const text = statHelp(position, key);
    if (!shownStats(position).includes(key)) expect(text).toBeNull();
    else {
      expect(text, `${position} ${key}`).toBeTruthy();
      // The stat's name differs by content pack (Rugby IQ in the UK), so the page adds it.
      expect(text).not.toMatch(/IQ|footy|rugby/i);
    }
  }
});

it('says what footy IQ means for each job, with the set plays and the captain for everyone', () => {
  const iq = (p: Position) => statHelp(p, 'footyIQ')!;
  expect(iq('halfback')).toMatch(/Runs the attack.*Handling.*Expansive/);
  expect(iq('winger')).toMatch(/edge in defence.*Speed.*Slide/);
  expect(iq('fullback')).toMatch(/Sweeps at the back.*Slide/);
  expect(iq('hooker')).toMatch(/middle.*Strength.*wrestle/);
  expect(iq('prop')).toMatch(/contact.*Strength.*Compressed.*Rush/);
  for (const p of POSITIONS) expect(iq(p)).toMatch(/set play needs a minimum.*captain/);
});

it('names a plan only when the stat moves that plan in the match engine', () => {
  const nine = (raise?: { position: Position; key: keyof PlayerStats }) => styleFit(ROLES.map(({ name }) => {
    const stats = { speed: 60, strength: 60, stamina: 60, handling: 60, kicking: 60, footyIQ: 60 };
    if (raise?.position === name) stats[raise.key] = 80;
    return { position: name, stats };
  }));
  const flat = nine();
  // Every plan's current name turns up somewhere, so renaming one fails here (Balanced leans on no one stat).
  const all = POSITIONS.flatMap(p => shownStats(p).map(k => statHelp(p, k)!)).join(' ');
  for (const label of Object.values(PRESET_LABEL)) if (label !== PRESET_LABEL.balanced) expect(all).toContain(label);
  // Nobody starts at lock in the nine; he shares the forwards' lines.
  for (const position of POSITIONS.filter(p => p !== 'lock')) for (const key of shownStats(position)) {
    const fit = nine({ position, key });
    for (const [id, label] of Object.entries(PRESET_LABEL) as [AttackPreset | DefencePreset, string][]) {
      if (statHelp(position, key)!.includes(label)) expect(fit[id], `${position} ${key} → ${label}`).toBeGreaterThan(flat[id]);
    }
  }
});

it('opens a stat’s help under the tiles, swaps it for another and shuts it again', () => {
  const p = getState().squad.find(q => q.position === 'hooker')!;
  openPlayerPage(p, { kind: 'squad' });
  const root = slot.modal as StubNode;
  const text = () => root.querySelector('[data-stat-help-text]')?.textContent;
  const tap = (key: string) => root.querySelector(`[data-stat-help="${key}"]`)!.click();
  expect(root.querySelector('[data-stat-help-prompt]')!.textContent).toBe('Tap a stat to see what it does for a hooker.');
  expect(text()).toBeUndefined();
  tap('stamina');
  expect(text()).toBe(`Stamina for a hooker: ${statHelp('hooker', 'stamina')}`);
  expect(root.querySelector('[data-stat-help="stamina"]')!.attrs['aria-expanded']).toBe('true');
  tap('footyIQ');
  expect(text()).toMatch(/^Footy IQ for a hooker: /);
  tap('footyIQ');
  expect(text()).toBeUndefined();
});
