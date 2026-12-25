import { el } from './dom';
import { fitRead, type Plan, type PlanEdge } from './matchupRead';
import { PRESET_LABEL } from '../match/league/presets';
import type { RosterEntry } from '../sim/events';

const EDGE_LABEL = { good: 'Good', risky: 'Risky' } as const;

/** `edge`: how the plan sits against this week's opponent, where the screen knows them. */
export function renderPlanFit(button: HTMLButtonElement, roster: readonly RosterEntry[], plan: Plan, edge: PlanEdge = null): void {
  const read = fitRead(roster, plan);
  button.setAttribute('data-fit', plan);
  button.setAttribute('aria-label', `${PRESET_LABEL[plan]}, ${read.stars}, ${read.reason}${edge ? `, ${EDGE_LABEL[edge]} against them` : ''}`);
  button.replaceChildren(el('span', { text: PRESET_LABEL[plan] }), el('span', { class: 'nrl-fit-stars', text: read.stars }), el('span', { class: 'nrl-fit-reason', text: read.reason }),
    ...(edge ? [el('span', { class: 'nrl-fit-edge', text: `${edge === 'good' ? '▲' : '▼'} ${EDGE_LABEL[edge]}`, attrs: { 'data-plan-edge': edge } })] : []));
}
export const PLAN_FIT_CSS = `
/* Its own buttons only: a recruit card has a data-fit line too, which stopped wrapping once Lineup had been open. */
.nrl-btn[data-fit] { display: flex; flex-direction: column; gap: 0; justify-content: center; line-height: 1.15; white-space: nowrap; min-width: 0; }
.nrl-fit-stars { display: block; font-size: 0.75rem; color: var(--nrl-accent); letter-spacing: 0; }
.nrl-btn[data-fit][aria-pressed="true"] .nrl-fit-stars { color: inherit; }
.nrl-fit-reason { display: block; max-width: 100%; font-family: var(--nrl-f-body); font-size: 0.6875rem; letter-spacing: 0; font-weight: 400; text-transform: none; }
/* Words and an arrow as well as the colour. The pressed button's own ink wins, as the stars' does. */
.nrl-fit-edge { display: block; font-family: var(--nrl-f-body); font-size: 0.6875rem; font-weight: 700; letter-spacing: 0; text-transform: none; }
.nrl-fit-edge[data-plan-edge="good"] { color: var(--nrl-pos); }
.nrl-fit-edge[data-plan-edge="risky"] { color: var(--nrl-neg); }
.nrl-btn[data-fit][aria-pressed="true"] .nrl-fit-edge { color: inherit; }
.nrl-lineup-plan .nrl-seg:has(> [data-fit]) { align-items: stretch; }
/* Short phones have room for three lines, and taller ones too at Larger text: the mark takes the name's, which the label still reads out. */
@media (max-height: 380px) { .nrl-lineup-plan [data-fit]:has(.nrl-fit-edge) .nrl-fit-reason { display: none; } }
@media (max-height: 440px) { [data-text-size="larger"] .nrl-lineup-plan [data-fit]:has(.nrl-fit-edge) .nrl-fit-reason { display: none; } }
/* Long player names can need a second line in the narrow half-time attack row, and on MATCHDAY ▸ Game plan (#1377). */
.nrl-mo-plan .nrl-fit-reason, .nrl-lineup-plan .nrl-fit-reason { white-space: normal; overflow-wrap: anywhere; }
.nrl-lineup-plan .nrl-seg > .nrl-btn[data-fit], .nrl-mo-plan .nrl-seg > .nrl-btn[data-fit] { height: auto; min-height: 54px; padding: 4px 2px; }
`;
