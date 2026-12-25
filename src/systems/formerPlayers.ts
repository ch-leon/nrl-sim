// Where the club's old players are now (#578): read from the live rosters and each player's
// own club spells, so a rename, a second sale or a release never loses him.
import type { GameState, Player, RivalClub } from '../core/state';
import type { ClubSpell, PlayerCareerHistory } from '../data/playerCareer';

export interface FormerPlayer {
  player: Player;
  /** His club today, or undefined for a free agent. */
  club: RivalClub | undefined;
  /** His last finished spell with us. */
  left: ClubSpell & { end: NonNullable<ClubSpell['end']> };
  /** What his next club paid us, when it was a sale. */
  fee?: number;
}

type FormerState = Pick<GameState, 'clubId' | 'league' | 'freeAgents'>;

/** His last finished spell at `clubId`, with what the next club paid when he was sold. */
export function lastSpell(person: { clubHistory?: PlayerCareerHistory }, clubId: string): (FormerPlayer['left'] & { fee?: number }) | undefined {
  const spells = person.clubHistory?.spells ?? [];
  for (let i = spells.length - 1; i >= 0; i--) {
    const { end, ...spell } = spells[i]!;
    if (spell.clubId !== clubId || !end) continue;
    const fee = spell.departure === 'transfer' ? spells[i + 1]?.transferFee : undefined;
    return { ...spell, end, ...(fee === undefined ? {} : { fee }) };
  }
  return;
}

function former(player: Player, clubId: string, club: RivalClub | undefined): FormerPlayer[] {
  const spell = lastSpell(player, clubId);
  if (!spell) return [];
  const { fee, ...left } = spell;
  return [{ player, club, left, ...(fee === undefined ? {} : { fee }) }];
}

/** Old players still in the game, the latest to leave first. */
export function formerPlayers(state: FormerState): FormerPlayer[] {
  return [
    ...state.league.clubs.filter(c => c.id !== state.clubId).flatMap(c => (c.squad ?? []).flatMap(p => former(p, state.clubId, c))),
    ...state.freeAgents.flatMap(p => former(p, state.clubId, undefined)),
  ].sort((a, b) => b.left.end.season - a.left.end.season || b.left.end.week - a.left.end.week || a.player.name.localeCompare(b.player.name));
}
