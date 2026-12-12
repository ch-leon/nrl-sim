// The review is ephemeral. The same frozen side and opportunity forecast that
// drive Swap also decide whether this particular advance needs the coach.
import type { GameState } from '../../core/state';
import { miniMissionView } from './view';

export function miniMissionRisk(s: GameState, bulk: boolean) {
  const run = s.miniMissions?.active;
  if ((run?.terms.kind !== 'unhappyTalk' && run?.terms.kind !== 'rivalUnsettled') || s.cardWeek || s.sacked || s.competitions?.leagueCareer?.phase !== 'active') return;
  const v = miniMissionView(s,run);
  if (!v.irreversible && !(bulk && v.spendsSpare)) return;
  const {runKey} = run.terms;
  const today = v.dates[0];
  const subject = v.subject!;
  const where = subject.starting ? `starting at ${subject.position}` : subject.position === 'bench' ? 'on the bench' : 'out of the side';
  const consequence = v.irreversible
    ? run.terms.kind === 'rivalUnsettled' ? 'The mission ends. He stays signed but misses out on full fit and the stat gains.'
      : `The breakthrough ends at ${v.earned}/${v.target}. No ability or potential boost.`
    : 'This uses the last spare game. He must start every game left.';
  const key = JSON.stringify([runKey, today.competitionId, today.fixtureId, s.week, s.lineup, v.selectionKey,
    v.earned, v.remaining, v.irreversible]);
  return { source:s, key, runKey, title:v.title, irreversible:v.irreversible,
    text:`${subject.name} is ${where}. ${consequence}`, fix:v.instruction };
}

export type MiniMissionRisk = NonNullable<ReturnType<typeof miniMissionRisk>>;
