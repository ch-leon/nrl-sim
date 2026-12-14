import { advance, END, ledger, type Game } from '../domain/game';
import { resetRace } from '../events/playback';
import { names } from './controls';

// Re-evaluate the same three draws without a call. A call can improve the odds
// without changing a single star. Only credit it for a difference it made.
export function report(g: Game): string {
  const hero = names[g.hero];
  if (!g.call)
    return ledger(g).stars >= 2
      ? hero + ' took the cup on the standing plan.'
      : 'Silverwind beat our standing plan.';
  const baseline = advance(resetRace(g), END);
  const second = g.wins[1] !== baseline.wins[1];
  const last = g.wins[2] !== baseline.wins[2];
  const shine = g.call === 'shine';
  if (second && last)
    return shine
      ? 'Shine now traded the last star for the second.'
      : 'Saving magic traded the second star for the last.';
  if (second)
    return shine
      ? 'Shine now won ' + hero + ' the second star.'
      : 'Saving magic cost ' + hero + ' the second star.';
  if (last)
    return shine
      ? 'Spending early cost ' + hero + ' the last star.'
      : 'Saving magic won ' + hero + ' the last star.';
  return 'The standing plan would have earned the same stars.';
}
