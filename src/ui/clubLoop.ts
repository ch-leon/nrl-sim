// src/ui/clubLoop.ts — the club loop's currencies on screen (#965,
// docs/specs/club-loop-stage-1.md): each one's label and icon, a balance, and a
// price. Drills spend Electrolytes and Smarts, so the bank beside them shows those
// two; Stage 2's Supporters screen shows Snags (#987). The icons are drawn in code
// like the rest of the art: an energy drink can, a light bulb and a sausage in bread.
import type { ClubCurrency } from '../data/facility';
import { CURRENCY_LABEL } from '../systems/drills';
import { el } from './dom';

/** The currencies drills spend, shown in the bank beside them. Snags show on the Supporters screen. */
export const SHOWN_CURRENCIES = ['electrolytes', 'smarts'] as const satisfies readonly ClubCurrency[];
export type ShownCurrency = typeof SHOWN_CURRENCIES[number];
/** Every club loop currency, each with its icon. */
export const LOOP_CURRENCIES = ['electrolytes', 'smarts', 'snags'] as const satisfies readonly ClubCurrency[];

// 8×10 pixel grids: 'o' outline, 'b' body, 'h' highlight, 's' stripe (the sausage
// on Snags), 'm' mustard.
const ICON_GRID: Readonly<Record<ClubCurrency, readonly string[]>> = {
  electrolytes: [
    '..oooo..',
    '.ohhhho.',
    '.obbbbo.',
    '.obbsbo.',
    '.obssbo.',
    '.osssso.',
    '.obssbo.',
    '.obsbbo.',
    '.obbbbo.',
    '..oooo..',
  ],
  smarts: [
    '..oooo..',
    '.obhhbo.',
    'obhbbbbo',
    'obbbbbbo',
    'obbbbbbo',
    '.obbbbo.',
    '..obbo..',
    '..osso..',
    '..osso..',
    '...oo...',
  ],
  // A sausage in a folded slice of white bread, mustard across it.
  snags: [
    '........',
    '........',
    '.oooooo.',
    'obhhhhbo',
    'osssssso',
    'osmsmsso',
    'osssssso',
    'obbbbbbo',
    '.oooooo.',
    '........',
  ],
};
const ICON_FILL: Readonly<Record<ClubCurrency, Readonly<Record<string, string>>>> = {
  electrolytes: { o: '#0b1220', b: '#14c38e', h: '#c8f7e6', s: '#ffd23f' },
  smarts: { o: '#0b1220', b: '#ffd23f', h: '#fff6c8', s: '#9aa6bd' },
  snags: { o: '#0b1220', b: '#f1d9a8', h: '#fff4dc', s: '#b5532f', m: '#ffd23f' },
};

/** The currency's pixel icon as inline SVG markup, built once from its grid. */
const ICON_SVG: Readonly<Record<ClubCurrency, string>> = Object.fromEntries(LOOP_CURRENCIES.map(c => [c,
  `<svg viewBox="0 0 8 10" shape-rendering="crispEdges" aria-hidden="true">${ICON_GRID[c].flatMap((row, y) => [...row].flatMap((cell, x) =>
    ICON_FILL[c][cell] ? [`<rect x="${x}" y="${y}" width="1" height="1" fill="${ICON_FILL[c][cell]}"/>`] : [])).join('')}</svg>`])) as Record<ClubCurrency, string>;

/** The currency's pixel icon, decorative (its label always sits beside it). */
export function currencyIcon(currency: ClubCurrency): HTMLElement {
  return el('span', { class: `nrl-loop-icon nrl-loop-icon-${currency}`, html: ICON_SVG[currency], attrs: { 'aria-hidden': 'true' } });
}

/** "12 Electrolytes" with its icon, for a balance, a price or a week's production. */
export function currencyAmount(currency: ClubCurrency, amount: number, opts: { suffix?: string; attr?: string } = {}): HTMLElement {
  return el('span', { class: 'nrl-loop-amount', attrs: { 'data-currency': currency, ...(opts.attr ? { [opts.attr]: '' } : {}) } },
    currencyIcon(currency),
    el('span', { class: 'nrl-num', text: String(amount) }),
    el('span', { class: 'nrl-loop-label', text: ` ${CURRENCY_LABEL[currency]}${opts.suffix ?? ''}` }));
}

/** The two balances side by side. */
export function balanceRow(balance: Readonly<Record<ClubCurrency, number>>): HTMLElement {
  return el('span', { class: 'nrl-loop-balance', attrs: { 'data-loop-balance': '' } },
    ...SHOWN_CURRENCIES.map(c => currencyAmount(c, balance[c])));
}

const LOOP_STYLE_ID = 'nrl-loop-styles';
export function ensureLoopStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(LOOP_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = LOOP_STYLE_ID;
  style.textContent = LOOP_CSS;
  document.head.appendChild(style);
}

export const LOOP_CSS = `
.nrl-loop-icon { display: inline-flex; width: 0.8em; height: 1em; flex: 0 0 auto; vertical-align: -0.15em; }
.nrl-loop-icon svg { width: 100%; height: 100%; display: block; }
.nrl-loop-amount { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
.nrl-loop-balance { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; }
/* Squad's ⋯: Drills across the tray, the bank beside it. */
.nrl-squad-more-tray > .nrl-btn.nrl-squad-drills { grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 10px; white-space: normal; }
.nrl-squad-drills .nrl-loop-balance, .nrl-squad-drills .nrl-squad-missions-note { font-family: var(--nrl-f-body); font-size: 0.75rem; font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--nrl-text-2); }
`;
