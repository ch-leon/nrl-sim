// Translate the selectors' travellers into an ordinary Nines match sheet.
import { ON_FIELD } from '../config';
import type { Player } from '../core/state';
import { REP_TEAMS, type RepSide } from '../data/repFooty';
import { autoPick, resolveLineup } from '../systems/lineup';
import { BENCH } from './league/bench';
import { teamSheetFromSquad } from './league/sheets';

export const repTeamSize = ON_FIELD + BENCH.size;

export function repSheet(side: RepSide, squad: Player[]) {
  if (squad.length < ON_FIELD || squad.length > repTeamSize) throw new Error('Invalid rep team');
  const team = REP_TEAMS[side];
  return teamSheetFromSquad(squad, side, team.name, team.colors, resolveLineup(autoPick(squad), squad));
}
