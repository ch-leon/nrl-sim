import type { GameState } from '../core/state';
import { gearDef, GEAR_SOURCE_TEXT, lendEffectText, type GearDef, type GearId } from '../data/gear';
import { ROMAN, TRAITS } from '../data/traits';
import { clubLoopOn } from '../systems/clubLoop';
import type { GearPreview } from '../systems/gear';

// Every source hands its item out: the sponsors since #1014, Show and Tell since #1013.
export function gearSourceText(item: GearDef): string {
  return GEAR_SOURCE_TEXT[item.source];
}

export function gearPrizeText(state: GameState, id: GearId, condition: string): string | null {
  if (!clubLoopOn(state) || state.clubLoop.gear.owned.some(item => item.gearId === id)) return null;
  const item = gearDef(id);
  return `${condition} to earn ${item.name}. ${item.effect}`;
}

/** The trait chip a lent trait wears on the Lineup: "Big Boot II" (the name, then its level). */
export function lentTraitText(trait: { id: keyof typeof TRAITS; level: 1 | 2 | 3 }): string {
  return `${TRAITS[trait.id].name} ${ROMAN[trait.level]}`;
}

/**
 * What putting `item` on a man does to his next match, for the change-gear preview: the trait it
 * lends, the special that opens, and that it waits a week. Null for gear that lends nothing.
 */
export function gearLendReviewLine(item: GearDef, wearerName: string): string | null {
  return item.lend
    ? `${lendEffectText(item.lend).replace('the wearer', wearerName)} From his first match after it wears in.`
    : null;
}

export function gearReviewCopy(preview: GearPreview): { current: string | null; moves: string[]; lend?: string } {
  const { player, wearer } = preview;
  const name = (id: string | undefined): string => {
    if (player && player.id === id) return player.name;
    if (wearer && wearer.id === id) return wearer.name;
    return 'Kit bag';
  };
  const lending = player && preview.moves.find(move => move.item.id === preview.item.id && move.to?.playerId === player.id);
  return {
    ...(lending && gearLendReviewLine(preview.item, player!.name) ? { lend: gearLendReviewLine(preview.item, player!.name)! } : {}),
    current: player ? `${player.name} wears ${preview.current?.item.name ?? 'no gear'} now.` : null,
    moves: preview.moves.map(move =>
      `${move.item.name} · ${name(move.from?.playerId)} → ${name(move.to?.playerId)}. ${move.worksAfter ? 'Works from next week.' : 'Off straight away.'}`),
  };
}
