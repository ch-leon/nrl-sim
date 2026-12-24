// The Big Three's summer card (#1871, docs/specs/career-competitions.md).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { GameState } from '../../src/core/state';
import type { BigThreeReport } from '../../src/data/leagueEntryReceipt';
import { closeModal } from '../../src/ui/dom';
import { bigThreeNewsEl } from '../../src/ui/bigThreeNews';
import { stubDocument } from './stubDom';

beforeEach(() => { stubDocument(); });
afterEach(() => { closeModal(); vi.unstubAllGlobals(); });

const state = { season: 5, league: { clubs: [{ id: 'reapers', name: 'Redcliffe Reapers' }, { id: 'wolves', name: 'Woolloomooloo Wolves' }] } } as unknown as GameState;
const reports: BigThreeReport[] = [
  { clubId: 'reapers', level: { from: 78, to: 80 }, strength: { from: 77, to: 80 }, signed: [{ playerId: 'p1', name: 'Dane Okafor', position: 'prop', rating: 64 }] },
  { clubId: 'wolves', level: { from: 76, to: 78 }, strength: { from: 76, to: 76 }, signed: [] },
];

describe('the Big Three card', () => {
  it('names each rating move, signing and new aim after a title', () => {
    const text = bigThreeNewsEl(state, { reports, chasing: true }).textContent!;
    expect(text).toContain('They’re coming for you');
    expect(text).toMatch(/Redcliffe Reapers77 → 80Signed Dane Okafor \(Prop, 64\)\. Aiming for 80, up from 78\./);
    expect(text).toMatch(/Woolloomooloo Wolves76Signed nobody\. Aiming for 78, up from 76\./);
  });

  it('is plain news in a season nobody was lifted', () => {
    const text = bigThreeNewsEl(state, { reports: reports.map(r => ({ ...r, level: { from: 78, to: 78 } })), chasing: false }).textContent!;
    expect(text).toContain('What the big clubs did over summer');
    expect(text).not.toContain('Aiming');
  });
});
