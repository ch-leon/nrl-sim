// Personal points, paid drills and automatic spending show the consequence first.
// Use the same per-stat room for the invitation, forecast and settlement.
import type { GameState, Player, PlayerStats } from '../../core/state';
import { MINI_MISSIONS } from '../../data/miniMissions';
import { isChampionsSeries } from '../../data/championsSeries';
import { currentCalendarFixtures } from '../competitionCalendar';
import { isFieldable } from '../lineup';
import { awardAppearanceXp, spendsPointsMyself, xpBonusFacilities } from '../training';
import type { MiniMissionSelection } from './selection';
import { miniMissionVariant } from './variants';

export function availableGain(p: Pick<Player,'stats' | 'ceilings'>, stat: keyof PlayerStats, promised: number) {
  const value = p.stats[stat];
  return Math.min(promised, Math.max(0,(p.ceilings?.[stat] ?? value) - value));
}

export function missionSpendWarning(s: GameState, p: Player, stat: keyof PlayerStats, after: number) {
  const t = s.miniMissions?.active?.terms;
  if (!t || p.id !== t.people[0]?.id) return;
  const promised = miniMissionVariant(t.kind)?.statGains?.[stat];
  if (!promised) return;
  const change = gainChange(p,stat,promised,after);
  if (!change) return;
  return `${MINI_MISSIONS[t.kind].title} · ${p.name}’s ${change.label} bonus drops from ${change.amounts}.`;
}

function gainChange(p: Player, stat: keyof PlayerStats, promised: number, after: number) {
  const before = availableGain(p,stat,promised);
  const revised = availableGain({...p,stats:{...p.stats,[stat]:after}},stat,promised);
  if (revised >= before) return;
  const label = stat[0].toUpperCase() + stat.slice(1);
  return {label, amounts:`+${+before.toFixed(2)} → +${+revised.toFixed(2)}`};
}

// A walkover and the Series decider award no match XP.
function appearanceXpDue(s: GameState) {
  const match = currentCalendarFixtures(s).find(({fixture:f}) => f.homeId === s.clubId || f.awayId === s.clubId);
  if (!match || isChampionsSeries(match.instance) && match.fixture.round === 3) return false;
  const {homeId,awayId} = match.fixture;
  const rival = s.league.clubs.find(c => c.id === (homeId === s.clubId ? awayId : homeId));
  return !!rival?.squad && rival.squad.filter(isFieldable).length >= match.instance.definition.lineup.minSquad;
}

// Use the same post-training squad as the line-up projection, including
// on byes. Match XP also applies on dates when the lesson itself is paused.
export function automaticSpendWarning(s: GameState, selection: MiniMissionSelection) {
  const t = s.miniMissions.active?.terms;
  const gains = t && miniMissionVariant(t.kind)?.statGains;
  if (!t || !gains || spendsPointsMyself(s)) return;
  const p = s.squad.find(player => player.id === t.people[0]?.id);
  if (!p) return;
  const trained = selection.squad.find(player => player.id === p.id)!;
  const starter = selection.starters.includes(p.id);
  const after = (starter || selection.bench.includes(p.id)) && appearanceXpDue(s)
    ? awardAppearanceXp(trained,starter,xpBonusFacilities(s),s.training.focus,false) : trained;
  const changes = (Object.keys(gains) as (keyof PlayerStats)[]).flatMap(stat => {
    const change = gainChange(p,stat,gains[stat]!,after.stats[stat]);
    return change ? [`${change.label} bonus ${change.amounts}`] : [];
  });
  return changes.join(' · ');
}
