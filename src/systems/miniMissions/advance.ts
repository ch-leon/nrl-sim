// The review is ephemeral. The same frozen side and opportunity forecast that
// drive Swap also decide whether this particular advance needs the coach.
import type { GameState } from '../../core/state';
import { automaticSpendWarning } from './headroom';
import { miniMissionSelectionView } from './selection';
import { miniMissionView } from './view';

export function miniMissionRisk(s: GameState, bulk: boolean) {
  const run = s.miniMissions?.active;
  if ((run?.terms.kind !== 'unhappyTalk' && run?.terms.kind !== 'rivalUnsettled') || s.cardWeek || s.sacked || s.competitions?.leagueCareer?.phase !== 'active') return;
  const selection = miniMissionSelectionView(s,run);
  const lineup = selection.irreversible || bulk && selection.spendsSpare;
  const spending = automaticSpendWarning(s,selection);
  if (!lineup && !spending) return;
  const v = miniMissionView(s,run,selection);
  const {runKey,kind} = run.terms;
  const today = v.dates[0];
  const subject = v.subject!;
  const where = subject.starting ? `starting at ${subject.position}` : subject.position === 'bench' ? 'on the bench' : 'out of the side';
  const recruit = v.people[0];
  const who = subject.id === recruit.id ? 'He' : recruit.name;
  const consequence = v.irreversible
    ? kind === 'rivalUnsettled' ? `Mission ends. ${who} stays signed without full fit or the stat gains.`
      : `The breakthrough ends at ${v.earned}/${v.target}. No ability or potential boost.`
    : `This uses the last spare game. ${who} must start every game left.`;
  const instruction = v.stage === 'beside' ? `First step only · ${v.instruction}`
    : spending && v.stage === 'prop' ? 'Start him at prop' : v.instruction;
  const points = spending && (lineup ? `${spending.label} · ${spending.changes}.`
    : `${spending.label} this week · ${recruit.name}’s ${spending.changes}.`);
  const text = [lineup && `${subject.name} is ${where}. ${consequence}`, points].filter(Boolean).join(' ');
  const fix = [lineup && instruction, spending && (lineup ? 'Settings → Spend points myself' : 'Turn on Spend points myself in Settings.')].filter(Boolean).join(' · ');
  const key = JSON.stringify([runKey, today?.competitionId, today?.fixtureId, s.week, s.lineup, v.selectionKey,
    v.earned, v.remaining, v.irreversible, lineup, spending]);
  return { source:s, key, runKey, title:v.title, irreversible:v.irreversible, lineup, text, fix };
}

export type MiniMissionRisk = NonNullable<ReturnType<typeof miniMissionRisk>>;
