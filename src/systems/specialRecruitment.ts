import type { GameState, OfferedCard, Player } from '../core/state';
import { selectSpecialRecruitV1, type SpecialRecruitSource } from '../content/career/specialRecruitProfiles.v1';
import { hasFixedRecruitIntake, reservedCardRecruits } from './playerCareer';

/** The offer, hand and opening pack are the reservation record. Only the
 * transaction that installs the player moves the key to admittedIds. */
export function specialRecruitDraw(state: GameState, waiting: readonly OfferedCard[] = []) {
  const career = state.competitions?.leagueCareer;
  if (!career || !hasFixedRecruitIntake(state)) return (sample: Player) => sample;
  const unavailable = new Set(state.playerPopulation.catalogue?.admittedIds);
  const names = new Set([...state.squad, ...state.freeAgents, ...state.league.clubs.flatMap(club => club.squad ?? [])].map(p => p.name));
  for (const card of [...reservedCardRecruits(state), ...waiting]) {
    if ((card.kind === 'player' || card.kind === 'dilemma') && !card.fromClubId && card.player.catalogueId) {
      unavailable.add(card.player.catalogueId);
      names.add(card.player.name);
    }
  }
  return (sample: Player, source: SpecialRecruitSource, target: number, floor?: number): Player => {
    const player = selectSpecialRecruitV1(sample, source, target, career.scheduleSeed, unavailable, names, floor);
    unavailable.add(player.catalogueId);
    names.add(player.name);
    return player;
  };
}
