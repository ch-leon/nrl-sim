// Translate the selectors' travellers into an ordinary Nines match sheet.
import { ON_FIELD } from '../config';
import type { TeamSheet } from '../sim/events';
import type { Player } from '../core/state';
import { REP_TEAMS, type RepSide } from '../data/repFooty';
import { autoPick, resolveLineup } from '../systems/lineup';
import { BENCH } from './league/bench';
import { teamSheetFromSquad } from './league/sheets';

export const repTeamSize = ON_FIELD + BENCH.size;

/** The engine only names interchanges for sides with explicit starting legs.
 * State the normal fresh start (1) so a replacement counts even without a touch.
 * Preserve any existing energy. This runs on fresh sheets before kick-off. */
export function trackInterchanges(sheet: TeamSheet): TeamSheet {
  for (const entry of sheet.roster ?? []) entry.startingEnergy ??= 1;
  return sheet;
}

export function repSheet(side: RepSide, squad: Player[]) {
  if (squad.length < ON_FIELD || squad.length > repTeamSize) throw new Error('Invalid rep team');
  const team = REP_TEAMS[side];
  return trackInterchanges(teamSheetFromSquad(squad, side, team.name, team.colors, resolveLineup(autoPick(squad), squad)));
}
