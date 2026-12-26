// Translate the selectors' travellers into an ordinary Nines match sheet.
import { ON_FIELD } from '../config';
import type { TeamSheet } from '../sim/events';
import type { Player } from '../core/state';
import { REP_TEAMS, type RepSide } from '../data/repFooty';
import { autoPick, resolveLineup } from '../systems/lineup';
import { BENCH, DEFAULT_ROTATION } from './league/bench';
import { DEFAULT_TACTICS } from './league/presets';
import { NINES } from './league/rules';
import { teamSheetFromSquad } from './league/sheets';

export const repTeamSize = ON_FIELD + BENCH.size;
export const repHalfMinutes = () => NINES.halfMinutes;

/** Match the fresh Nines defaults on the frozen sheet. Changes made by
 * the coach after kick-off belong to the recorded inputs instead. */
export function validRepStart(sheet: TeamSheet): boolean {
  return sheet.rotation === DEFAULT_ROTATION && sheet.tactics?.attack === DEFAULT_TACTICS.attack
    && sheet.tactics.defence === DEFAULT_TACTICS.defence && sheet.roster?.length === ON_FIELD
    && sheet.roster.every(p => p.startingEnergy === 1)
    && !sheet.bench?.some(p => p.startingEnergy !== undefined);
}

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
