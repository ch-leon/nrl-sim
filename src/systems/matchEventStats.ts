import type { StatTally } from '../core/state';
import type { MatchEvent, RosterEntry, TeamSheet } from '../sim/events';

export type MatchSide = Pick<TeamSheet, 'clubId' | 'roster' | 'bench'>;

export const emptyTally = (): StatTally => ({ games: 0, tries: 0, tackles: 0, lineBreaks: 0 });

/** Resolve legacy names on the frozen side, including the bench. An explicit ID is authoritative. */
export function matchActors(sheet: MatchSide): (event: Pick<MatchEvent, 'teamId' | 'playerId' | 'player'>) => RosterEntry | undefined {
  const byId = new Map<string, RosterEntry>();
  const byName = new Map<string, RosterEntry | undefined>();
  for (const player of [...(sheet.roster ?? []), ...(sheet.bench ?? [])]) {
    if (player.id !== undefined) byId.set(player.id, player);
    byName.set(player.name, byName.has(player.name) ? undefined : player);
  }
  return event => {
    if (event.teamId !== sheet.clubId) return undefined;
    if (event.playerId !== undefined) return byId.get(event.playerId);
    return event.player === undefined ? undefined : byName.get(event.player);
  };
}

/** Per-ID tallies for one team's events. Appearances are awarded separately. */
export function foldEvents(events: readonly MatchEvent[], sheet: MatchSide): Map<string, StatTally> {
  const actor = matchActors(sheet);
  const out = new Map<string, StatTally>();
  for (const e of events) {
    const id = actor(e)?.id;
    if (id === undefined) continue;
    const t = out.get(id) ?? emptyTally();
    if (e.kind === 'try') t.tries++;
    else if (e.kind === 'tackle' || e.kind === 'big-hit') t.tackles++;
    else if (e.kind === 'break') t.lineBreaks++;
    else if (e.kind === 'sin-bin') t.sinBins = (t.sinBins ?? 0) + 1; // #71
    else continue;
    out.set(id, t);
  }
  return out;
}
