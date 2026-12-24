// src/ui/renewalReview.ts — "Keep Toby Stampton?": pick a new deal of one, two or
// three seasons, with the signing-on fee and what it leaves in the bank. Shared by
// the Contracts sheet and the player page's Deal tab. The numbers come from
// systems/contracts.ts; this file only renders them.
import { careerActionClock } from '../core/season';
import { getState, type Player } from '../core/state';
import { overallRating, positionLabel } from '../data/player';
import { commitment, contractActionView, publishedCap, RENEWAL_LENGTHS, type RenewalLength } from '../systems/cap';
import { canTakeBackRenewal, renewalQuote, renewalRefusal, renewEarly, takeBackRenewal, withoutRenewal, type RenewalReceipt } from '../systems/contracts';
import { swingText } from '../systems/renewalReasons';
import { signingFee } from '../systems/freeagency';
import { fmtMoney } from '../utils/money';
import { button, el } from './dom';

/** Deals signed this week, so either screen can still change one. Each checks itself against the career before use. */
const receipts = new Map<string, RenewalReceipt>();
export function openReceipt(playerId: string): RenewalReceipt | undefined {
  const receipt = receipts.get(playerId);
  if (receipt && canTakeBackRenewal(getState(), receipt)) return receipt;
  receipts.delete(playerId);
  return undefined;
}

export const seasonsWord = (n: number): string => `${n} season${n === 1 ? '' : 's'}`;

/** True while his deal is over and the club is choosing its next season: keep him or he leaves. */
export function dealIsOver(player: Player): boolean {
  const state = getState();
  const deal = contractActionView(state, player).deal;
  return !!deal && deal.endSeason < careerActionClock(state).season;
}

/** An inline review, like the sale's: the surrounding screen keeps its back route. */
export function renewalReview(playerId: string, actions: { onClose(): void; onSigned(): void; onLetGo?(): void; face?: HTMLElement }): HTMLElement {
  ensureRenewalStyles();
  const panel = el('section', { class: 'nrl-renewal', attrs: { 'data-renewal-review': playerId, 'aria-label': 'New deal' } });
  let picked: RenewalLength | null = null;
  let done = false;
  const finish = (next: () => void): void => { if (done) return; done = true; next(); };

  const render = (notice = ''): void => {
    const receipt = openReceipt(playerId);
    // Changing a deal prices it as if the first one was never signed, fee back and all.
    const state = receipt ? withoutRenewal(getState(), receipt) : getState();
    const player = state.squad.find(p => p.id === playerId);
    if (!player) { finish(actions.onClose); return; }
    const over = dealIsOver(player);
    const refusals = RENEWAL_LENGTHS.map(n => renewalRefusal(state, player, n));
    const open = RENEWAL_LENGTHS.filter((_, i) => !refusals[i]);
    if (picked === null || !open.includes(picked)) picked = receipt && open.includes(receipt.seasons) ? receipt.seasons : open[0] ?? null;
    const first = renewalQuote(state, player, 1);
    const cap = publishedCap(state.capAccount);
    const used = commitment(state.squad, first.startSeason);

    const head = el('div', { class: 'nrl-renewal-head' }, ...(actions.face ? [actions.face] : []),
      el('div', { class: 'nrl-renewal-who' },
        el('h3', { text: receipt ? `Change ${player.name}'s deal?` : `Keep ${player.name}?` }),
        el('div', { text: `${positionLabel(player.position)} · age ${player.age} · rated ${Math.round(overallRating(player))} · wants ${fmtMoney(first.salary)} a season` })));
    const pots = el('div', { class: 'nrl-renewal-pots' },
      el('span', {}, 'Cash ', el('b', { text: fmtMoney(state.money) })),
      el('span', {}, `Season ${first.startSeason} cap `, el('b', { text: fmtMoney(used) }), ` of ${fmtMoney(cap)}`));
    // Why his fee is what it is: each reason with what it adds or takes off.
    const reasons = first.reasons;
    const why = el('div', { class: 'nrl-renewal-why', attrs: { 'data-renewal-why': '' } },
      ...(reasons.length === 0 ? [el('span', { text: 'Wants the usual fee.' })] : [
        el('b', { text: first.swing === 0 ? 'Usual fee' : `${Math.abs(Math.round(first.swing * 100))}% ${first.swing < 0 ? 'off' : 'on top of'} the usual fee` }),
        ...reasons.map(r => el('span', { class: r.pct < 0 ? 'nrl-renewal-less' : 'nrl-renewal-more' }, `${r.text} `, el('b', { text: swingText(r.pct) })))]));
    const choices = el('div', { class: 'nrl-renewal-choices', attrs: { role: 'group', 'aria-label': 'How long' } },
      ...RENEWAL_LENGTHS.map((n, i) => {
        const quote = renewalQuote(state, player, n);
        const refusal = refusals[i];
        const choice = el('button', { class: 'nrl-renewal-choice', attrs: {
          type: 'button', 'data-renewal-length': String(n), 'aria-pressed': String(picked === n), title: refusal?.message ?? '',
        } },
        el('strong', { text: seasonsWord(n) }),
        el('span', { class: 'nrl-renewal-fee' }, el('small', { text: 'Pay now ' }), fmtMoney(quote.fee)),
        el('span', { class: refusal ? 'nrl-attn' : '', text: !refusal ? `Leaves ${fmtMoney(state.money - quote.fee)}`
          : refusal.reason === 'insufficient-funds' ? 'Not enough cash' : refusal.reason === 'over-cap' ? 'Over the salary cap' : refusal.message }),
        el('span', { text: n === 1 ? 'Decide again next season.' : `Pay locked until season ${quote.endSeason}, even if he fades.` })) as HTMLButtonElement;
        choice.disabled = !!refusal;
        choice.addEventListener('click', () => {
          picked = n; render();
          panel.querySelector<HTMLButtonElement>(`[data-renewal-length="${n}"]`)?.focus();
        });
        return choice;
      }));
    const letGo = `${over ? 'Let him go and you keep the cash.' : 'You can still decide until the season ends.'} A new player this good costs about ${fmtMoney(signingFee(state, { ...player, junior: false }))} to sign.`;
    const body = el('div', { class: 'nrl-renewal-body' }, why, choices, pots,
      el('p', { text: notice || letGo, attrs: notice ? { role: 'alert' } : {} }));

    const cancel = button(over && actions.onLetGo ? 'Let him go' : 'Take deal back', () => finish(() => {
      if (receipt) { takeBackRenewal(receipt); receipts.delete(playerId); }
      if (over && actions.onLetGo) actions.onLetGo();
      else actions.onClose();
    }), { class: 'nrl-btn-outline' });
    cancel.setAttribute('data-renewal-leave', '');
    const back = button('◂ Back', () => finish(actions.onClose), { class: 'nrl-back' });
    back.setAttribute('data-renewal-cancel', '');
    const length = picked;
    const confirm = button(length ? `Keep for ${seasonsWord(length)} · ${fmtMoney(renewalQuote(state, player, length).fee)}` : "Can't sign him", () => {
      if (done || !length) return;
      const live = getState();
      // The same length again is no change: nothing is paid twice.
      if (receipt && receipt.seasons === length) { finish(actions.onSigned); return; }
      if (receipt) {
        const undone = takeBackRenewal(receipt);
        if (!undone.ok) { render(undone.message); return; }
        receipts.delete(playerId);
      } else if (live !== state) { render('The numbers changed. Check them and sign again.'); return; }
      const result = renewEarly(getState(), playerId, length);
      if (!result.ok || !result.receipt) { render(result.message ?? 'Not possible.'); return; }
      receipts.set(playerId, result.receipt);
      finish(actions.onSigned);
    }, { class: 'nrl-btn-primary' });
    confirm.disabled = !length;
    confirm.setAttribute('data-renewal-confirm', '');
    const footer = el('div', { class: 'nrl-renewal-actions' }, back, ...((over && actions.onLetGo) || receipt ? [cancel] : []), confirm);
    panel.replaceChildren(head, body, footer);
  };
  render();
  return panel;
}

export function ensureRenewalStyles(): void {
  if (document.getElementById('nrl-renewal-styles')) return;
  const style = document.createElement('style'); style.id = 'nrl-renewal-styles';
  style.textContent = RENEWAL_CSS;
  document.head.appendChild(style);
}

export const RENEWAL_CSS = `
.nrl-renewal { display: flex; flex-direction: column; flex: 1 1 0; min-width: 0; min-height: 0; gap: 8px; }
.nrl-renewal-head { display: flex; align-items: center; gap: 10px; flex: 0 0 auto; font-size: 0.75rem; color: var(--nrl-text-2); }
.nrl-renewal-head img { flex: 0 0 auto; }
.nrl-renewal-who { min-width: 0; overflow-wrap: anywhere; line-height: 1.25; }
.nrl-renewal .nrl-renewal-head h3 { margin: 0; font-family: var(--nrl-f-body); font-size: 1rem; font-weight: 700; letter-spacing: 0; text-transform: none; line-height: 1.2; color: var(--nrl-text); }
.nrl-renewal-body { display: flex; flex-direction: column; gap: 8px; flex: 1 1 0; min-height: 0; overflow: auto; overscroll-behavior: contain; font-size: 0.75rem; color: var(--nrl-text-2); }
.nrl-renewal-body p { margin: 0; line-height: 1.3; }
.nrl-renewal-pots { display: flex; flex-wrap: wrap; gap: 4px 8px; }
.nrl-renewal-pots > span { flex: 1 1 auto; padding: 5px 10px; border-radius: 8px; background: var(--nrl-raised); }
.nrl-renewal-pots b { color: var(--nrl-pos); font-size: 0.875rem; }
.nrl-renewal-why { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; flex: 0 0 auto; }
.nrl-renewal-why > b { color: var(--nrl-text); margin-right: 2px; }
.nrl-renewal-why > span { padding: 2px 8px; border-radius: 999px; background: var(--nrl-raised); }
.nrl-renewal-less b { color: var(--nrl-pos); }
.nrl-renewal-more b { color: var(--nrl-neg); }
.nrl-renewal-choices { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; flex: 0 0 auto; }
.nrl-renewal-choice { display: flex; flex-direction: column; gap: 2px; min-width: 0; min-height: 44px; padding: 8px 10px; text-align: left; overflow-wrap: anywhere;
  border: 2px solid transparent; border-radius: 10px; background: var(--nrl-raised); color: var(--nrl-text-2); font: inherit; line-height: 1.3; cursor: pointer; }
.nrl-renewal-choice strong { font-family: var(--nrl-f-label); font-size: 1rem; font-weight: 600; text-transform: uppercase; color: var(--nrl-text); }
.nrl-renewal-fee { font-size: 1.0625rem; font-weight: 700; color: var(--nrl-text); }
.nrl-renewal-fee small { font-size: 0.6875rem; font-weight: 400; color: var(--nrl-text-2); }
.nrl-renewal-choice[aria-pressed="true"] { border-color: var(--nrl-accent); }
.nrl-renewal-choice:disabled { opacity: 0.75; cursor: default; }
.nrl-renewal-choice .nrl-attn { color: var(--nrl-neg); }
.nrl-renewal-actions { display: flex; gap: 8px; flex: 0 0 auto; }
.nrl-renewal-actions .nrl-btn { min-height: 44px; white-space: normal; }
.nrl-renewal-actions .nrl-btn-primary { flex: 1 1 auto; }
/* A new deal is a decision: like a sale's review, it sits above ordinary toasts and below dialogs. */
.nrl-screen-region:has(.nrl-renewal) { z-index: 61; }
.nrl-contracts-sale:empty { display: none; }
.nrl-contracts-sale { display: flex; flex-direction: column; flex: 1 1 0; min-height: 0; overflow: hidden; }
.nrl-contracts:has(.nrl-renewal) > .nrl-screen-head, .nrl-contracts:has(.nrl-renewal) > .nrl-hint { display: none; }
.nrl-contracts-sale:not(:empty) + .nrl-contracts-scroll { display: none; }
.nrl-player.nrl-player-renewal { display: flex; flex-direction: column; }
@media (max-width: 499px) { .nrl-renewal-choices { grid-template-columns: minmax(0, 1fr); } }
@media (max-height: 340px) {
  .nrl-renewal, .nrl-renewal-body { gap: 4px; }
  .nrl-renewal-choice { padding: 4px 8px; gap: 0; }
}
`;
