import type { GameState } from '../core/state';
import { gearDef, GEAR_SOURCE_TEXT, type GearDef, type GearId, type GearSource } from '../data/gear';
import { clubLoopOn } from '../systems/clubLoop';
import type { GearPreview } from '../systems/gear';

// Keep these marked until the gear rewards in #1013 and #1014 are connected.
const pendingSources: readonly GearSource[] = ['showAndTell', 'sportsStoreSponsor', 'physioClinicSponsor'];

export function gearSourceText(item: GearDef): string {
  return `${GEAR_SOURCE_TEXT[item.source]}${pendingSources.includes(item.source) ? ' · Not yet' : ''}`;
}

export function gearPrizeText(state: GameState, id: GearId, condition: string): string | null {
  if (!clubLoopOn(state) || state.clubLoop.gear.owned.some(item => item.gearId === id)) return null;
  const item = gearDef(id);
  return `${condition} to earn ${item.name}. ${item.effect}`;
}

export function gearReviewCopy(preview: GearPreview): { current: string | null; moves: string[] } {
  const { player, wearer } = preview;
  const name = (id: string | undefined): string => {
    if (player && player.id === id) return player.name;
    if (wearer && wearer.id === id) return wearer.name;
    return 'Kit bag';
  };
  return {
    current: player ? `${player.name} wears ${preview.current?.item.name ?? 'no gear'} now.` : null,
    moves: preview.moves.map(move =>
      `${move.item.name} · ${name(move.from?.playerId)} → ${name(move.to?.playerId)}. ${move.worksAfter ? 'Works from next week.' : 'Off straight away.'}`),
  };
}
