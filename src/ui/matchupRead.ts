// Readouts only: fixed team sheets and events; no sim state or saved fields.
import { COUNTER_MATRIX as MATRIX } from '../match/view/counterRead';
import { derivedRatings, styleFit } from '../match/league/fit';
import { ATTACK_PRESETS, BACKS, PACK, PRESET_LABEL, type AttackPreset, type DefencePreset, type TeamTactics } from '../match/league/presets';
import type { MatchEvent, RosterEntry } from '../sim/events';

export type Plan = AttackPreset | DefencePreset;
/** Equal half-point bands across fit's 0–1.5 range; neutral fit 1 earns two. */
export function fitStars(fit: number): number {
  return Math.max(0, Math.min(3, Math.floor(fit * 2)));
}
export function fitRead(roster: readonly RosterEntry[], plan: Plan): { stars: string; reason: string } {
  const fit = styleFit(roster)[plan];
  const roles = plan === 'grind' || plan === 'compressed' ? PACK
    : plan === 'expansive' || plan === 'slide' ? BACKS : null;
  const rating = (p: RosterEntry): number => {
    const r = derivedRatings(p);
    const s = p.stats;
    switch (plan) {
      case 'grind': return (r.carry + r.offload) / 2;
      case 'compressed': return r.contactD;
      case 'slide': return r.edgeD;
      case 'expansive': return ((s?.speed ?? 60) * 2 + r.footwork) / 3;
      case 'kick-chase': return (s?.kicking ?? 60) + (p.traits?.some(t => t.id === 'bigBoot') ? 8 : 0);
      case 'rush': return ((s?.stamina ?? 60) + r.contactD) / 2;
      case 'all-out': return (r.offload + r.footwork + (s?.stamina ?? 60)) / 3;
      default: return s ? Object.values(s).reduce((a, b) => a + b, 0) / 6 : 60;
    }
  };
  const best = roster.filter(p => !roles || roles.includes(p.position)).map(p => ({ p, n: rating(p) })).sort((a,b) => b.n - a.n)[0];
  return { stars: '★'.repeat(fitStars(fit)) + '☆'.repeat(3 - fitStars(fit)),
    reason: best ? `${best.p.name.split(' ').slice(-1)[0]} ${Math.round(best.n)}` : 'No players' };
}

/** Matrix direction, qualified by both starting fits; never promises a win. */
export function matchupRead(yours: readonly RosterEntry[], theirs: readonly RosterEntry[], you: TeamTactics, them: TeamTactics): string {
  const a = styleFit(yours)[you.attack], d = styleFit(theirs)[them.defence];
  const cell = MATRIX[you.attack][them.defence];
  const read = cell === 0 || a === 0 || d === 0 ? 'even' : cell > 0 ? 'has room' : 'countered';
  const fit = a > d + 0.1 ? 'You fit better.' : d > a + 0.1 ? 'They fit better.' : 'Fits are close.';
  return `${PRESET_LABEL[you.attack]} v ${PRESET_LABEL[them.defence]}: ${read}. ${fit}`;
}
/** How a plan of ours sits against the plan they'll run: the matrix's direction, or null when it's even or either side can't play its plan. */
export type PlanEdge = 'good' | 'risky' | null;
export function planEdge(yours: readonly RosterEntry[], theirs: readonly RosterEntry[], plan: Plan, them: TeamTactics): PlanEdge {
  const attacking = (ATTACK_PRESETS as readonly Plan[]).includes(plan);
  // The matrix is written from the attack's side, so our defence reads it the other way round.
  const cell = attacking ? MATRIX[plan as AttackPreset][them.defence] : -MATRIX[them.attack][plan as DefencePreset];
  const theirPlan = attacking ? them.defence : them.attack;
  if (!cell || styleFit(yours)[plan] === 0 || styleFit(theirs)[theirPlan] === 0) return null;
  return cell > 0 ? 'good' : 'risky';
}
/** The attacks with room against their defence, the one our nine plays best first. */
export function attacksThatSuit(yours: readonly RosterEntry[], theirs: readonly RosterEntry[], them: TeamTactics): AttackPreset[] {
  const fit = styleFit(yours);
  return ATTACK_PRESETS.filter(p => planEdge(yours, theirs, p, them) === 'good').sort((a, b) => fit[b] - fit[a]);
}
/** What to change our attack to, or null when nothing suits or the coach has already picked one that does. */
export function attackAdvice(yours: readonly RosterEntry[], theirs: readonly RosterEntry[], you: TeamTactics, them: TeamTactics): string | null {
  const suits = attacksThatSuit(yours, theirs, them);
  if (!suits.length || suits.includes(you.attack)) return null;
  return `defend ${PRESET_LABEL[them.defence]}. ${suits.map(p => PRESET_LABEL[p]).join(' or ')} should suit us.`;
}
export function counterRead(yours: readonly RosterEntry[], defence: DefencePreset): string {
  return `Try ${ATTACK_PRESETS.filter(p => MATRIX[p][defence] > 0).map(p => `${PRESET_LABEL[p]} ${fitRead(yours, p).stars}`).join(' or ')}.`;
}

/** Half-time guide counts, not a prediction: more breaks/kicks and fewer errors.
 * Targets are deliberately simple style expectations, displayed with the counts. */
export function halfTimeNumbers(events: readonly MatchEvent[], teamId: string, attack: AttackPreset): { label: string; count: number; target: number; arrow: string }[] {
  const own = events.filter(e => e.teamId === teamId);
  return [
    { label: 'Breaks', kind: 'break', target: attack === 'expansive' || attack === 'all-out' ? 3 : 2, fewer: false },
    { label: 'Kicks', kind: 'kick', target: attack === 'kick-chase' ? 6 : 3, fewer: false },
    { label: 'Errors', kind: 'error', target: attack === 'all-out' ? 3 : 2, fewer: true },
  ].map(({ label, kind, target, fewer }) => {
    const count = own.filter(e => e.kind === kind).length;
    return { label, count, target, arrow: count === target ? '→' : (fewer ? count < target : count > target) ? '↑' : '↓' };
  });
}
