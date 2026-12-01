import { describe, expect, it } from 'vitest';
import type { SimEvent } from '../../../src/match/core/snapshot';
import { measureDraftPlays, prepareDraftTrial, type DraftTrial } from '../../../src/match/balance/cardWeekDraft';
import { hasWingFinish, traitLevel } from '../../../src/data/traits';
import { KICKER, PROP, ROLES } from '../../../src/match/league/roles';
import type { CardWeekPlay } from '../../../src/match/league/cardWeekPlay';

describe('Card Week draft trial', () => {
  it.each(['cut-out-winger', 'offload'] as const)('replays one legal offer for all three %s branches', async play => {
    const [common, alternative, absent] = await Promise.all((['common', 'higher-rated', 'partner-absent'] as const)
      .map(pick => prepareDraftTrial({ play, pick })));
    expect(alternative.info.drawRng).toBe(common.info.drawRng);
    expect(alternative.info.overall).toBeGreaterThan(common.info.overall);
    expect(common.sheet.cardWeekPairings).toBe(true);
    expect(common.info.lineup).toContain(common.info.name);
    expect(alternative.info.lineup).toContain(alternative.info.name);
    expect(common.info.lineup).toContain(common.info.partner);
    expect(alternative.info.lineup).toContain(common.info.partner);
    expect(absent.info.lineup).toContain(common.info.name);
    if (play === 'cut-out-winger') {
      expect(traitLevel(common.sheet.roster![KICKER]!.traits, 'playmaker')).toBeGreaterThan(0);
      expect(traitLevel(alternative.sheet.roster![KICKER]!.traits, 'playmaker')).toBe(0);
      expect(absent.sheet.roster!.filter((_, i) => ROLES[i]!.name === 'winger')
        .every(p => !hasWingFinish(p.traits))).toBe(true);
    } else {
      expect(traitLevel(common.sheet.roster![PROP]!.traits, 'offloadKing')).toBeGreaterThan(0);
      expect(traitLevel(absent.sheet.roster![PROP]!.traits, 'offloadKing')).toBe(0);
    }
    expect([...absent.info.lineup, ...absent.sheet.bench!.map(p => p.name)]).not.toContain(common.info.partner);
  });

  it('includes failures in the denominator and credits only metres gained by the actual receiver', () => {
    const trial: DraftTrial = { play: 'offload', pick: 'common' };
    const prop = { name: 'Prop', key: 'p', slot: 7 };
    const fb = { name: 'Fullback', key: 'f', slot: 0 };
    const other = { name: 'Hooker', key: 'h', slot: 6 };
    const event = (fields: Partial<CardWeekPlay>): SimEvent => ({
      tick: 20, kind: 'card-week-play', side: 'home', text: 'resolved',
      cardWeekPlay: { play: 'offload', passer: prop, matched: false, outcome: 'no-release', turnover: false, ...fields },
    });
    const samples = [event({}), event({ outcome: 'spill', target: fb, turnover: true }),
      event({ outcome: 'carry', receiver: other, metres: 9 }),
      event({ outcome: 'carry', receiver: fb, metres: -2 })];
    expect(measureDraftPlays([...samples, { ...samples[0]!, side: 'away' }], trial, 7))
      .toMatchObject({ opportunities: 4, catches: 2, allMetres: 7, fullbackMetres: -2, fallbackCatches: 1,
        noRelease: 1, turnovers: 1, spills: 1 });
  });
});
