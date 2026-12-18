// Specials 4/6 (#1583): gear lends a trait. The rule is pure club code; the sheet it
// builds carries the trait, so the match reads a trait and never gear.
import { beforeEach, describe, expect, it } from 'vitest';
import { getState, setState, type GameState, type Player } from '../../src/core/state';
import { gearDef, GEAR, lendEffectText, type GearId } from '../../src/data/gear';
import type { TraitInstance } from '../../src/data/traits';
import { sheetSpecials } from '../../src/match/league/specials';
import { applyGear, grantGear, lendTraitLevel, lentTraits, previewGear, traitsWithGear, wornGear } from '../../src/systems/gear';
import { autoPick, resolveLineup } from '../../src/systems/lineup';
import { playerMatchSheet } from '../../src/systems/playerMatchSheet';
import { leagueCareer, playSlot } from '../helpers/clubLoopCareer';
import { setCareerNamespace } from '../../src/core/storage/local';
import { installCupTestHooks } from '../helpers/openCupCareer';
import type { TeamSheet } from '../../src/sim/events';

installCupTestHooks();
beforeEach(() => setCareerNamespace(null));

const BOOT = { trait: 'bigBoot', level: 2 } as const;

describe('the lend rule', () => {
  it.each([
    [0, 2, 2], // no trait of his own: the gear's level
    [1, 2, 2], // his own I: one above is II, the same as the gear's
    [2, 2, 3], // his own II: one level above is III
    [3, 2, 3], // already III: stays III, never above
    [1, 3, 3], // gear III beats his I + 1
    [2, 1, 3], // a low item never lowers him
    [0, 3, 3],
  ] as const)('own %i, gear %i gives level %i', (own, gear, expected) => {
    expect(lendTraitLevel(own, gear)).toBe(expected);
  });

  it('never goes above III, whatever the inputs', () => {
    for (const own of [0, 1, 2, 3] as const) for (const gear of [1, 2, 3] as const)
      expect(lendTraitLevel(own, gear)).toBeLessThanOrEqual(3);
  });

  it('adds the trait when he has none and raises it in place when he has it', () => {
    const jets: TraitInstance = { id: 'jets', level: 1 };
    expect(lentTraits([jets], BOOT)).toEqual([jets, { id: 'bigBoot', level: 2 }]);
    expect(lentTraits([jets, { id: 'bigBoot', level: 2 }], BOOT)).toEqual([jets, { id: 'bigBoot', level: 3 }]);
    expect(lentTraits([{ id: 'bigBoot', level: 3 }], BOOT)).toEqual([{ id: 'bigBoot', level: 3 }]);
  });

  it('does not touch the list it is given', () => {
    const own: TraitInstance[] = [{ id: 'bigBoot', level: 1 }];
    const before = JSON.stringify(own);
    lentTraits(own, BOOT);
    expect(JSON.stringify(own)).toBe(before);
  });
});

describe("Kev's Last Pair", () => {
  it('is a Rare pair of boots that lends Big Boot II, handed out by his session', () => {
    const boots = gearDef('kevsLastPair');
    expect(boots).toMatchObject({ name: "Kev's Last Pair", kind: 'boots', source: 'kevSession', lend: BOOT });
    expect(boots.effect).toBe(lendEffectText(BOOT));
    expect(boots.effect).toMatch(/^Lends the wearer Big Boot II/);
    expect(GEAR.filter(g => g.lend).map(g => g.id)).toEqual(['kevsLastPair']);
  });
});

function put(gearId: GearId, playerId: string | null): void {
  const state = grantGear(getState(), gearId, gearDef(gearId).source).state;
  const result = previewGear(state, gearId, playerId);
  if (!result.ok) throw Error(result.message);
  setState({ clubLoop: applyGear(state, result.preview).clubLoop });
}

function setTraits(id: string, traits: TraitInstance[]): void {
  setState({ squad: getState().squad.map((p: Player) => p.id === id ? { ...p, traits } : p) });
}

function sheetOf(state: GameState = getState()): TeamSheet {
  const picked = resolveLineup(state.lineup ?? autoPick(state.squad), state.squad, new Set());
  return playerMatchSheet(state, picked, new Set());
}

const everyone = (sheet: TeamSheet) => [...(sheet.roster ?? []), ...(sheet.bench ?? [])];

/** The sheet with the wearer's traits taken out, so two sheets can be compared whole. */
function withoutTraits(sheet: TeamSheet, id: string): unknown {
  const strip = (list: TeamSheet['roster']) => list?.map(p => {
    if (p.id !== id) return p;
    const { traits: _t, ...rest } = p;
    return rest;
  });
  return { ...sheet, roster: strip(sheet.roster), bench: strip(sheet.bench) };
}

describe('the coach’s sheet', () => {
  let wearer: string;
  beforeEach(async () => {
    await leagueCareer();
    while (getState().week < 4) playSlot();
    wearer = getState().lineup.starters[0]!;
    setTraits(wearer, [{ id: 'jets', level: 1 }]);
  });

  it('differs only by the lent trait once the boots are worn in', () => {
    const bare = sheetOf();
    put('kevsLastPair', wearer);
    expect(wornGear(getState(), wearer)?.wornIn).toBe(false);
    // The wearing-in week: the sheet is exactly as it was.
    expect(sheetOf()).toEqual(bare);
    playSlot();
    expect(wornGear(getState(), wearer)?.wornIn).toBe(true);
    const booted = sheetOf();
    const mine = everyone(booted).find(p => p.id === wearer)!;
    expect(mine.traits).toEqual([{ id: 'jets', level: 1 }, { id: 'bigBoot', level: 2 }]);
    // Everything else, on the sheet as a whole, is the same sheet with his traits left out.
    expect(withoutTraits(booted, wearer)).toEqual(withoutTraits(sheetOf(unworn()), wearer));
    for (const p of everyone(booted)) if (p.id !== wearer)
      expect(p.traits).toEqual(everyone(bare).find(q => q.id === p.id)!.traits);
  });

  it('opens a special for a lent level II trait with no gear knowledge in the specials code', () => {
    // The tray derives specials from the sheet's traits alone. Big Boot's special ('The big one') is slice 3
    // (#1582), so prove the mechanism with a trait whose special is already on main: Jets II opens Flat chat.
    const entry = (traits: TraitInstance[]) => [{ key: 'winger', traits }];
    expect(sheetSpecials(entry([{ id: 'jets', level: 1 }]))).toEqual([]);
    expect(sheetSpecials(entry(lentTraits([{ id: 'jets', level: 1 }], { trait: 'jets', level: 2 }))).map(s => s.id)).toEqual(['flat-chat']);
  });

  it('raises his own Big Boot one level, and stops at III', () => {
    setTraits(wearer, [{ id: 'bigBoot', level: 1 }]);
    put('kevsLastPair', wearer);
    playSlot();
    expect(everyone(sheetOf()).find(p => p.id === wearer)!.traits).toEqual([{ id: 'bigBoot', level: 2 }]);
    setTraits(wearer, [{ id: 'bigBoot', level: 2 }]);
    expect(everyone(sheetOf()).find(p => p.id === wearer)!.traits).toEqual([{ id: 'bigBoot', level: 3 }]);
    setTraits(wearer, [{ id: 'bigBoot', level: 3 }]);
    expect(everyone(sheetOf()).find(p => p.id === wearer)!.traits).toEqual([{ id: 'bigBoot', level: 3 }]);
  });

  it('removes the trait from the next sheet when the boots come off', () => {
    put('kevsLastPair', wearer);
    playSlot();
    expect(everyone(sheetOf()).find(p => p.id === wearer)!.traits).toContainEqual({ id: 'bigBoot', level: 2 });
    put('kevsLastPair', null);
    expect(everyone(sheetOf()).find(p => p.id === wearer)!.traits).toEqual([{ id: 'jets', level: 1 }]);
  });

  it('lends only to the wearer, and only on the coach’s side', () => {
    const other = getState().lineup.starters[1]!;
    setTraits(other, []);
    put('kevsLastPair', wearer);
    playSlot();
    const sheet = sheetOf();
    expect(everyone(sheet).find(p => p.id === other)!.traits).toBeUndefined();
    expect(everyone(sheet).filter(p => p.traits?.some(t => t.id === 'bigBoot')).map(p => p.id)).toEqual([wearer]);
  });

  it('shows the player page the lent trait with the item that lends it', () => {
    const player = () => getState().squad.find(p => p.id === wearer)!;
    expect(traitsWithGear(getState(), player()).map(t => t.lentBy)).toEqual([null]);
    put('kevsLastPair', wearer);
    // Still wearing in: nothing lent yet, so nothing marked.
    expect(traitsWithGear(getState(), player()).map(t => t.lentBy)).toEqual([null]);
    playSlot();
    expect(traitsWithGear(getState(), player())).toEqual([
      { trait: { id: 'jets', level: 1 }, lentBy: null },
      { trait: { id: 'bigBoot', level: 2 }, lentBy: 'kevsLastPair' },
    ]);
    expect(player().traits).toEqual([{ id: 'jets', level: 1 }]);
  });
});

/** The same career with the boots on their peg. */
function unworn(): GameState {
  const s = getState();
  return { ...s, clubLoop: { ...s.clubLoop, gear: { ...s.clubLoop.gear, worn: {} } } };
}

describe('a match where nothing lends', () => {
  it('builds the same sheet with every non-lending item worn in, on nine different players', async () => {
    await leagueCareer();
    while (getState().week < 4) playSlot();
    const bare = sheetOf();
    const others = GEAR.filter(g => !g.lend);
    expect(others).toHaveLength(9);
    others.forEach((g, i) => put(g.id, getState().lineup.starters[i]!));
    playSlot();
    for (const g of others) expect(wornGear(getState(), getState().clubLoop.gear.worn[g.id]!.playerId)).toMatchObject({ wornIn: true, item: { id: g.id } });
    // Same lineup, same squad, only the clock moved: no lend means not one byte of difference on the sheet.
    expect(sheetOf()).toEqual(bare);
  });
});

describe('what a lend says', () => {
  it('names the trait and level, and the special only when the catalogue has one', () => {
    expect(lendEffectText({ trait: 'jets', level: 2 })).toBe('Lends the wearer Jets II, which opens Flat chat.');
    expect(lendEffectText({ trait: 'jets', level: 1 })).toBe('Lends the wearer Jets I.');
  });
});
