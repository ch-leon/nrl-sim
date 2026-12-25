import { careerActionClock } from '../../core/season';
// src/ui/screens/contracts.ts — Contracts screen (GitHub #40, part of #49), under
// Finance (its "contracts end … VIEW ▸" tile). A sheet in the SuperCOOKED
// look: "◂ FINANCE", a summary line, and one Recruit-style row a player (face, name,
// stars, time left, cap a season), soonest to end first, with keep / release / sell. The numbers come from systems/contracts.ts;
// this file only renders them. Opened with deals already over (the end of a season), it is "Who stays?":
// best players first, each kept for a signing-on fee or let go. KEEP opens renewalReview.ts.
//
// No yellow on this screen: it is a list of 20-odd equal choices, and a yellow
// KEEP on every row would be a column of primaries. KEEP is the plain
// secondary button; RELEASE uses two taps and SELL opens a separate offer review.

import { bus } from '../../core/events';
import { getState, type Player } from '../../core/state';
import { overallRating, playerStars } from '../../data/player';
import { DEFAULT_PLAYER_COLORS } from '../../config';
import { kitFromColors } from '../../art/match/kit';
import { portraitDataUrl } from '../../art/portrait';
import { POSITION_SHORT } from '../../systems/lineup';
import { PLAYER_ID } from '../../systems/fixtures';
import { ensurePartsStyles, starsEl } from '../parts';
import { releasePlayer } from '../../systems/freeagency';
import { activeSalary, commitment, publishedCap, releaseTerms } from '../../systems/cap';
import { promiseWords, startsPromise } from '../../systems/miniMissions/promises';
import { contractRows, renewalQuote, renewalRefusal } from '../../systems/contracts';
import { bidRenewalRefusal } from '../../systems/starBid';
import { quotePlayerSale } from '../../systems/playerTransfers';
import { saleConfirmation } from '../saleConfirmation';
import { dealIsOver, ensureRenewalStyles, openReceipt, renewalReview, seasonsWord } from '../renewalReview';
import { fmtMoneyShort } from '../../utils/money';
import { ARMED_CLASS, armGuard, armedTap, el, button, openScreen, screenHead, backButton, keepScroll } from '../dom';
import { EXPIRY_WINDOW_WEEKS, ensureFinanceStyles, fmtMoney, openFinanceScreen } from './finance';

/** Why a Renew is off, short enough for the row's second line (the long reason stays in the button's title). */
function whyRenewOff(blocked: { reason: string; message: string }): string {
  if (blocked.reason === 'not-final-season') return 'Renew in his last season';
  if (blocked.reason === 'over-cap') return 'Over the cap';
  if (blocked.reason === 'insufficient-funds') return 'Not enough cash';
  if (blocked.reason === 'bid-open') return 'Answer the bid first';
  if (blocked.reason === 'bid-refused') return 'Decides at season end';
  if (blocked.reason === 'signed-elsewhere') return blocked.message.split('. ')[0]!; // he has signed with the club that bid
  return blocked.message;
}

const REASONS: Record<string, string> = {
  'insufficient-funds': 'Not enough cash.',
  'over-cap': 'Not enough salary-cap room.',
  'not-found': 'Player not found.',
  'no-buyer': 'No club has bought him. Nothing was changed.',
};

function act(result: { ok: boolean; reason?: string; message?: string }): void {
  if (!result.ok) bus.emit('ui:notify', { text: result.message ?? REASONS[result.reason ?? ''] ?? 'Not possible.', kind: 'info' });
}

/** Short money for a button: $900, $12k, $12.5k, $2m (the labels are written in caps so the k stays small). */
const fmtShort = (n: number): string => fmtMoneyShort(n, { places: 1 });

/**
 * The action waiting for its second tap (N14, #263): the player page's two-tap
 * guard instead of a `window.confirm`, which a phone shows as a browser dialog.
 * `release:<id>`; a tap anywhere else, or four seconds, clears it (#612).
 */
let armed: string | null = null;
/** Calls off the armed button's wait (dom.ts armGuard), and puts that button back as it was. */
let stopWait: (() => void) | null = null;
/** When the armed button was armed, so a quick double tap does not take both steps (#617). */
let armedAt = 0;
let atRest: (() => void) | null = null;

/**
 * Arm `key`, or nothing. Disarming on its own (the wait ran out, a tap landed
 * elsewhere) rewrites the one button in place: no row is rebuilt under that tap,
 * and nothing moves (F3 below).
 */
function arm(key: string | null): void {
  armed = key;
  armedAt = performance.now();
  stopWait?.();
  stopWait = key ? armGuard(() => { armed = null; stopWait = null; atRest?.(); }) : null;
}

/** A tap on a guarded action: the first arms it (the label asks again), the second does it. */
export function guardTap(current: string | null, key: string): { armed: string | null; run: boolean } {
  return current === key ? { armed: null, run: true } : { armed: key, run: false };
}

/**
 * F3 (#350): the rows hold still while the screen is open. The order is the one
 * the screen opened with (players who arrive since go after it, in expiry order);
 * a renewed row stays where it was, and a released or sold player leaves his row
 * behind, so the next tap never lands on a different player.
 */
export interface GoneRow { text: string; done: string }
export type HeldRow = { kind: 'player'; player: Player } | ({ kind: 'gone'; id: string } & GoneRow);

export function heldRows(order: readonly string[], rows: readonly Player[], gone: ReadonlyMap<string, GoneRow>): HeldRow[] {
  const byId = new Map(rows.map((p) => [p.id, p]));
  const out: HeldRow[] = [];
  for (const id of order) {
    const p = byId.get(id);
    if (p) out.push({ kind: 'player', player: p });
    else if (gone.has(id)) out.push({ kind: 'gone', id, ...gone.get(id)! });
  }
  const known = new Set(order);
  for (const p of rows) if (!known.has(p.id)) out.push({ kind: 'player', player: p });
  return out;
}

/** A button with its price on a second line. */
function priced(label: string, price: string, onClick: () => void): HTMLButtonElement {
  const b = button(label, onClick);
  b.classList.add('nrl-contract-priced');
  b.append(el('small', { text: price }));
  return b;
}

/** "24 players · 3 end within 8 wks · wages $14,200/wk". */
export function contractsSummary(players: readonly Pick<Player, 'contractWeeks' | 'deal'>[], season = 1): string {
  const soon = players.filter((p) => !p.deal?.renewal && p.contractWeeks <= EXPIRY_WINDOW_WEEKS).length;
  const cap = players.reduce((total, p) => {
    const deal = p.deal;
    if (!deal) return total;
    if (season >= deal.startSeason && season <= deal.endSeason) return total + deal.salary;
    const next = deal.renewal;
    if (next && season >= next.startSeason && season <= next.endSeason) return total + next.salary;
    return total;
  }, 0);
  return `${players.length} ${players.length === 1 ? 'player' : 'players'} · ${soon} end within ${EXPIRY_WINDOW_WEEKS} wks · cap ${fmtMoney(cap)} this season`;
}

/** The season the club is signing for: the coming one while the coach chooses it, else the season after this. */
function signingSeason(players: readonly Player[]): number {
  const { season } = careerActionClock(getState());
  return players.some(dealIsOver) ? season : season + 1;
}

/** This visit's order, the players the coach has let go, and departures; reset when the screen opens. */
let order: string[] = [];
const letGo = new Set<string>();
/** Opened with deals already over: the end-of-season "Who stays?". It holds for the visit. */
let whoStays = false;
const gone = new Map<string, GoneRow>();

/** He told the club he is going, after it turned down a bid for him. There is nothing left to decide. */
const signedElsewhere = (id: string): boolean => bidRenewalRefusal(getState(), id)?.reason === 'signed-elsewhere';

function render(sub: HTMLElement, tbody: HTMLElement, saleHost: HTMLElement): void {
  const s = getState();
  const season = whoStays ? careerActionClock(s).season : signingSeason(s.squad);
  const cap = `season ${season} cap ${fmtMoney(commitment(s.squad, season))} of ${fmtMoney(publishedCap(s.capAccount))}`;
  const undecided = s.squad.filter(p => dealIsOver(p) && !letGo.has(p.id) && !signedElsewhere(p.id)).length;
  sub.textContent = whoStays
    ? `${undecided} to decide · ${cap}`
    : `${contractsSummary(contractRows(s), careerActionClock(s).season)} · ${cap}`;
  const rows: HTMLElement[] = [];
  const rerender = (): void => render(sub, tbody, saleHost);
  atRest = null;
  const kit = kitFromColors(s.league.clubs.find((c) => c.id === PLAYER_ID)?.colors ?? DEFAULT_PLAYER_COLORS, PLAYER_ID);
  for (const row of heldRows(order, contractRows(s), gone)) {
    if (row.kind === 'gone') {
      const done = button(row.done, () => {});
      done.disabled = true;
      const held = el('tr', { class: 'nrl-contract-gone', attrs: { 'data-contract-gone': row.id } },
        el('td', { class: 'nrl-contract-info', text: row.text, attrs: { colspan: '5' } }),
        el('td', {}, el('div', { class: 'nrl-contract-actions' }, done)));
      rows.push(held);
      continue;
    }
    const p = row.player;
    const weeks = p.contractWeeks;
    const quote = renewalQuote(s, p);
    const receipt = openReceipt(p.id);
    const over = dealIsOver(p);
    const queued = p.deal?.renewal;
    const changed = p.deal && quote.salary !== p.deal.salary ? ` ${quote.why}.` : '';
    const blocked = renewalRefusal(s, p);
    const meta = queued
      ? `age ${p.age} · new deal from season ${queued.startSeason} at ${fmtMoney(queued.salary)}/season`
      : blocked
        ? `age ${p.age} · ${blocked.message}`
        : `age ${p.age} · morale ${p.morale} · wants ${fmtMoney(quote.salary)}/season from season ${quote.startSeason}, from ${fmtMoney(quote.fee)} to sign.${changed}`;
    // A Renew that is off says why in amber, on a line that stays when the others fold away (§3.2).
    const metaLine = blocked && !queued && !receipt
      ? el('span', { class: 'nrl-contract-meta nrl-contract-why', text: whyRenewOff(blocked), attrs: { 'data-contract-why': p.id } })
      : el('span', { class: 'nrl-contract-meta', text: meta });
    // The promise he remembers (#1777) takes the line a shut Renew would use for its reason.
    const promise = !blocked && !receipt && startsPromise(s, p.id);
    const said = promise && promiseWords(promise);
    const who = el('td', { class: 'nrl-contract-info', attrs: { title: said ? `${said.line} ${meta}` : meta } }, el('div', { class: 'nrl-contract-id' },
      el('img', { class: 'nrl-contract-face', attrs: { src: portraitDataUrl(p, kit), alt: '', width: '28', height: '32' } }),
      el('div', { class: 'nrl-contract-who' },
        el('span', { class: 'nrl-contract-name', text: p.name }),
        metaLine,
        ...(promise && said ? [el('span', { class: 'nrl-contract-promise', text: said.short, attrs: { 'data-contract-promise': promise.outcome } })] : []),
        el('span', { class: 'nrl-contract-sub' },
          el('span', { class: 'nrl-contract-pos', text: p.position }),
          starsEl(playerStars(p), { size: 11, class: 'nrl-contract-stars' })))));

    let renew: HTMLButtonElement;
    const openDeal = (): void => {
      arm(null);
      const scroller = tbody.parentElement?.parentElement;
      const scrolled = scroller?.scrollTop ?? 0;
      const close = (): void => {
        saleHost.replaceChildren(); rerender();
        if (scroller) scroller.scrollTop = scrolled; // the list was hidden: back to the row he is on
        const mine = (attr: string): HTMLButtonElement | undefined =>
          Array.from(tbody.querySelectorAll<HTMLButtonElement>(`[${attr}]`)).find(b => b.getAttribute(attr) === p.id && !b.disabled);
        (mine('data-contract-renew') ?? mine('data-contract-change'))?.focus({ preventScroll: true });
      };
      saleHost.replaceChildren(renewalReview(p.id, {
        face: el('img', { attrs: { src: portraitDataUrl(p, kit), alt: '', width: '35', height: '40' } }),
        onClose: close,
        onSigned: () => { letGo.delete(p.id); close(); },
        onLetGo: () => { letGo.add(p.id); close(); },
      }));
      saleHost.querySelector<HTMLButtonElement>('[data-renewal-cancel]')?.focus();
    };
    if (receipt) {
      // Two short lines, like the prices beside it, so the row keeps its height at Larger text (F3).
      renew = priced('✓ KEPT', seasonsWord(receipt.seasons), () => {});
      renew.disabled = true;
      renew.classList.add('nrl-contract-kept');
      renew.title = `Signed this week for ${seasonsWord(receipt.seasons)}. Fee ${fmtMoney(receipt.fee)}.`;
    } else if (queued) {
      renew = button('SIGNED', () => {});
      renew.disabled = true;
      renew.title = `His new deal starts in season ${queued.startSeason} at ${fmtMoney(queued.salary)} a season.`;
    } else if (blocked?.reason === 'signed-elsewhere') {
      renew = priced('LEAVING', 'signed', () => {});
      renew.disabled = true;
      renew.title = blocked.message;
    } else if (letGo.has(p.id)) {
      renew = priced('LEAVING', 'no fee', () => {});
      renew.disabled = true;
      renew.title = 'He leaves when the new season starts.';
    } else if (blocked) {
      renew = button('KEEP', () => {});
      renew.disabled = true;
      renew.title = blocked.message;
    } else {
      renew = priced('KEEP', `from ${fmtShort(quote.fee)}`, openDeal);
      renew.title = `Pick 1, 2 or 3 seasons. ${fmtMoney(quote.salary)} a season from season ${quote.startSeason}, from ${fmtMoney(quote.fee)} to sign.${changed}`;
    }
    renew.setAttribute('data-contract-renew', p.id);
    const terms = releaseTerms(p, careerActionClock(s).season, careerActionClock(s).week, careerActionClock(s).duration);
    const releaseArmed = armed === `release:${p.id}`;
    const releaseLabel = `RELEASE ${fmtShort(terms.payout)}`;
    const release = button(releaseArmed ? 'REALLY RELEASE?' : releaseLabel, () => {
      const g = guardTap(armed, `release:${p.id}`);
      if (g.run && !armedTap(performance.now() - armedAt)) return; // the tap that armed it, twice
      arm(g.armed);
      if (g.run) {
        const res = releasePlayer(getState(), p.id);
        if (res.ok) {
          const expired = getState().freeAgents.find(x => x.id === p.id)?.clubHistory?.spells.slice(-1)[0]?.departure === 'expiry';
          gone.set(p.id, { text: `${p.name} · ${expired ? 'contract expired' : 'released'}`, done: expired ? 'EXPIRED ✓' : 'RELEASED ✓' });
        }
        act(res);
      }
      rerender();
    }, { class: releaseArmed ? `nrl-btn-danger ${ARMED_CLASS}` : 'nrl-btn-danger' });
    const nextFreed = terms.nextCapFreed > 0 ? ` and ${fmtMoney(terms.nextCapFreed)} next season` : '';
    release.title = `Two taps: pays ${fmtMoney(terms.payout)} and frees ${fmtMoney(terms.capFreed)} of this season's cap${nextFreed}. The signing fee is not refunded.`;
    const offer = quotePlayerSale(s, p.id);
    const sell = button(offer.ok ? `SELL +${fmtShort(offer.offer.fee)}` : offer.reason === 'just-kept' ? 'SELL LATER' : 'NO BUYER', () => {
      arm(null);
      saleHost?.replaceChildren(saleConfirmation(p.id, {
        back: backButton(returnTo.label, returnTo.run),
        onCancel: () => {
          saleHost.replaceChildren();
          Array.from(tbody.querySelectorAll<HTMLButtonElement>('[data-contract-sell]')).find(b => b.getAttribute('data-contract-sell') === p.id)?.focus();
        },
        onSold: (accepted) => {
          const buyer = getState().league.clubs.find(c => c.id === accepted.buyerId);
          gone.set(p.id, { text: `${p.name} · sold to ${buyer?.name ?? accepted.buyerId}`, done: 'SOLD ✓' });
          saleHost?.replaceChildren(); rerender();
        },
      }));
      saleHost?.querySelector<HTMLButtonElement>('[data-sale-cancel]')?.focus();
    }, { class: 'nrl-btn-danger' });
    sell.setAttribute('data-contract-sell', p.id);
    sell.title = offer.ok ? 'Review the buying club, fee and existing contract before confirming.' : offer.message;
    const change = (): HTMLButtonElement => {
      const b = button('CHANGE', () => { if (receipt) openDeal(); else { letGo.delete(p.id); rerender(); } });
      b.setAttribute('data-contract-change', p.id);
      return b;
    };
    const leave = (): HTMLButtonElement => {
      const b = button('LET GO', () => { arm(null); letGo.add(p.id); rerender(); });
      b.setAttribute('data-contract-let-go', p.id);
      b.title = 'He leaves when the new season starts. You keep the cash.';
      return b;
    };
    if (releaseArmed) atRest = () => { release.classList.remove(ARMED_CLASS); release.textContent = releaseLabel; };

    rows.push(el('tr', { attrs: { 'data-contract': p.id } },
      who,
      el('td', { class: 'nrl-contract-code', text: POSITION_SHORT[p.position], attrs: { title: p.position } }),
      el('td', { class: 'nrl-contract-rating', attrs: { title: `Overall ${Math.round(overallRating(p))}` } },
        starsEl(playerStars(p), { size: 12 }),
        el('span', { class: 'nrl-num nrl-contract-ovr', text: String(Math.round(overallRating(p))) })),
      endsCell(weeks, queued?.endSeason ?? p.deal?.endSeason, !queued),
      over
        ? el('td', { class: 'nrl-num', text: fmtMoney(quote.salary), attrs: { title: 'What he wants a season. It is not on the cap until he signs.' } })
        : el('td', { class: 'nrl-num', text: fmtMoney(careerActionClock(s).structural ? activeSalary(p, careerActionClock(s).season) : p.deal?.salary ?? 0), attrs: { title: 'Annual salary on the cap' } }),
      el('td', {}, el('div', { class: 'nrl-contract-actions' }, renew,
        // Signed this week: the coach can still change their mind. A deal that is over has nothing to release or sell.
        ...(receipt || letGo.has(p.id) ? [change()] : over ? signedElsewhere(p.id) ? [] : [leave()] : [release, sell]))),
    ));
  }
  const scroller = tbody.parentElement?.parentElement;
  if (scroller) keepScroll(scroller, () => tbody.replaceChildren(...rows));
  else tbody.replaceChildren(...rows);
}

/**
 * When the deal ends (§6, "Ends season n"): its last season, "S2", or a queued renewal's. Inside
 * the expiry window the weeks are what count, so a deal about to end keeps "3 wks", in amber. A
 * player with no deal on record keeps the weeks. The title has both.
 */
function endsCell(weeks: number, endSeason: number | undefined, canLapse: boolean): HTMLElement {
  const left = `${weeks} wk${weeks === 1 ? '' : 's'}`;
  const soon = canLapse && weeks <= EXPIRY_WINDOW_WEEKS;
  const text = soon || endSeason === undefined ? left : `S${endSeason}`;
  const title = endSeason === undefined ? `${weeks} weeks left` : `Ends season ${endSeason} · ${weeks} weeks left on this deal`;
  return el('td', { class: `nrl-num${soon ? ' nrl-contract-soon' : ''}`, text, attrs: { title } });
}

/** Where the sheet's back button goes: Finance, or the screen that sent the coach here. */
export interface ContractsReturn { label: string; run: () => void }
const FINANCE_RETURN: ContractsReturn = { label: 'Finance', run: () => openFinanceScreen() };
let returnTo: ContractsReturn = FINANCE_RETURN;

/** Open the Contracts sheet (lights Finance, which holds it). Re-renders on state changes until closed. */
export function openContractsScreen(back: ContractsReturn = FINANCE_RETURN): HTMLElement {
  returnTo = back;
  ensureFinanceStyles();
  ensureContractsStyles();
  ensureRenewalStyles();
  arm(null);
  letGo.clear();
  whoStays = getState().squad.some(dealIsOver);
  // At the end of the season the best players come first: they are the ones to decide on.
  const rows = contractRows(getState());
  order = (whoStays ? [...rows].sort((a, b) => a.contractWeeks - b.contractWeeks || overallRating(b) - overallRating(a)) : rows).map((p) => p.id);
  gone.clear();
  const saleHost = el('div', { class: 'nrl-contracts-sale' });
  const sub = el('span', { class: 'nrl-screen-sub' });
  const tbody = el('tbody');
  const table = el('table', { class: 'nrl-table nrl-contracts-table' },
    el('colgroup', {}, el('col'), el('col', { attrs: { style: 'width:44px' } }), el('col', { class: 'nrl-contracts-col-rating' }),
      el('col', { attrs: { style: 'width:64px' } }), el('col', { attrs: { style: 'width:76px' } }), el('col', { class: 'nrl-contracts-col-actions' })),
    el('thead', {}, el('tr', {},
      el('th', { text: 'Player' }), el('th', { text: 'Pos' }), el('th', { text: 'Rating' }),
      el('th', { class: 'nrl-num', text: 'Ends' }), el('th', { class: 'nrl-num', text: whoStays ? 'Pay' : 'Cap' }), el('th'))),
    tbody);
  render(sub, tbody, saleHost);
  const sheet = el('div', { class: 'nrl-screen nrl-finance-sheet nrl-contracts' },
    screenHead(whoStays ? 'Who stays?' : 'Contracts', { lead: [backButton(back.label, back.run)], sub }),
    saleHost,
    el('div', { class: 'nrl-contracts-scroll' }, table));
  const off = bus.on('state:changed', () => {
    if (sheet.isConnected) render(sub, tbody, saleHost);
  });
  return openScreen(sheet, () => { off(); arm(null); }, 'contracts');
}

// ── Styling ─────────────────────────────────────────────────────────────────
// The Recruit row look over finance.ts's table: a face, a 14px name and a muted line, stars, the
// rule between rows in --nrl-button, the column heads small. Loaded after FINANCE_CSS, so these win.

const CONTRACTS_STYLE_ID = 'nrl-contracts-styles';

function ensureContractsStyles(): void {
  ensurePartsStyles();
  if (document.getElementById(CONTRACTS_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = CONTRACTS_STYLE_ID;
  style.textContent = CONTRACTS_CSS;
  document.head.appendChild(style);
}

const STACKED_ROWS = `  .nrl-contracts-table :is(colgroup, thead th:last-child) { display: none; }
  .nrl-contracts-table :is(thead, tbody) { display: block; }
  .nrl-contracts-table thead { position: sticky; top: 0; z-index: 1; }
  .nrl-contracts-table tr { display: grid; grid-template-columns: minmax(0, 1fr) 4rem 5rem; align-items: center; }
  .nrl-contracts-table th { position: static; }
  .nrl-contracts-table td { height: auto; padding-block: 4px; }
  .nrl-contracts-table td.nrl-contract-info { max-width: none; width: auto; }
  .nrl-contracts-table td:last-child { grid-column: 1 / -1; border-top: 0; }
  .nrl-contracts-table .nrl-contract-gone .nrl-contract-info { grid-column: 1 / -1; }
  .nrl-contract-actions .nrl-btn { flex: 1 1 0; min-height: 44px; padding: 0 4px; white-space: normal; }
`;

export const CONTRACTS_CSS = `
.nrl-contracts-table th { font-size: 0.6875rem; padding: 2px 6px; }
.nrl-contracts-table td { border-top-color: var(--nrl-button); }
.nrl-contracts-table th.nrl-num, .nrl-contracts-table td.nrl-num { font-size: 0.75rem; }
.nrl-contracts-table .nrl-contracts-col-rating { width: 6.25rem; }
.nrl-contract-code { font-family: var(--nrl-f-label); font-size: 0.9375rem; font-weight: 600; }
/* The stars sit in their own column; the narrowest sheets fold them under the name instead. */
.nrl-contract-sub { display: none; }
.nrl-contract-id { display: flex; align-items: center; gap: 8px; min-width: 0; }
.nrl-contract-face { flex: 0 0 auto; width: 28px; height: 32px; border-radius: 6px; background: var(--nrl-raised); image-rendering: auto; }
.nrl-contract-id > .nrl-contract-who { flex: 1 1 auto; }
.nrl-contract-name { font-size: 0.875rem; }
.nrl-contract-rating { white-space: nowrap; }
.nrl-contract-rating > .nrl-stars { vertical-align: middle; }
.nrl-contract-ovr { margin-left: 6px; color: var(--nrl-text-2); }
/* A Renew that is off: the reason in amber, never grey, and kept when the other line folds away. */
.nrl-contract-meta.nrl-contract-why { color: var(--nrl-neg); font-weight: 600; }
/* What he says about a promised run of starts (#1777): short, and kept on the narrow sheets. */
.nrl-contract-promise { font-size: 0.6875rem; line-height: 1.2; white-space: normal; color: var(--nrl-text); }
/* A price under the label, and the two answers at the end of a season. */
.nrl-contract-actions .nrl-contract-priced { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.1; }
.nrl-contract-priced small { font-family: var(--nrl-f-body); font-size: 0.6875rem; font-weight: 500; letter-spacing: 0; text-transform: none; white-space: nowrap; }
.nrl-contract-actions .nrl-btn.nrl-contract-kept:disabled { background: var(--nrl-pos); color: var(--nrl-ink); opacity: 1; }
@container (max-width: 47.5rem) {
  /* finance.ts's narrow padding again: the head above is later in the page, and a taller sticky
     head covered the middle of a SELL scrolled to the top of a 568×320 Larger sheet. */
  .nrl-contracts-table th { padding: 0 4px; }
  .nrl-contracts-table .nrl-contracts-col-rating { width: 4.5rem; }
  .nrl-contract-ovr { display: none; }
  .nrl-contract-meta.nrl-contract-why { display: block; }
  .nrl-contract-face { width: 24px; height: 28px; }
  .nrl-contract-id { gap: 6px; }
}
@container (max-width: 38rem) {
  .nrl-contracts-table .nrl-contracts-col-rating { width: 0 !important; }
  .nrl-contracts-table tr:not(.nrl-contract-gone) > :is(th, td):nth-child(3) { display: none; }
  .nrl-contract-sub { display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
  .nrl-contract-sub > .nrl-contract-pos { display: block; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .nrl-contract-sub > .nrl-stars { flex: 0 0 auto; }
  .nrl-contracts-table .nrl-contract-name { white-space: normal; line-height: 1.15; }
}
@media (max-height: 340px) {
  .nrl-contracts .nrl-screen-head { margin-bottom: 0; }
  .nrl-contracts-table th { padding-block: 0; line-height: 1.05; }
}
/* On upright sheets, and at 568px and 667px at Larger, where names were cut: the player's details above a full-width row of actions. */
@media (max-width: 560px) {
${STACKED_ROWS}}
@container (max-width: 27rem) {
${STACKED_ROWS}}
`;
