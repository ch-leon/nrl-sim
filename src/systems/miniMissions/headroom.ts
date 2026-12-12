// Both personal points and paid drills show the consequence before spending.
// Use the same per-stat room for the invitation, forecast and settlement.
import type { GameState, Player, PlayerStats } from '../../core/state';
import { MINI_MISSIONS } from '../../data/miniMissions';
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
  const before = availableGain(p,stat,promised);
  const revised = availableGain({...p,stats:{...p.stats,[stat]:after}},stat,promised);
  if (revised >= before) return;
  const label = stat[0].toUpperCase() + stat.slice(1);
  return `${MINI_MISSIONS[t.kind].title} · ${p.name}’s ${label} bonus drops from +${+before.toFixed(2)} → +${+revised.toFixed(2)}.`;
}
