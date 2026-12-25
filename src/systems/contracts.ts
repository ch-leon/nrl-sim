import { awaitingCampReplay } from './parkedLeagueFixture';
import { careerActionClock } from '../core/season';
// src/systems/contracts.ts — contract warnings, early renewal and selling (GitHub #40).
// Pure TypeScript, no Phaser. Warnings are derived from the weekly decrement in
// economy.tickContracts (a contract passes each threshold exactly once), so no
// extra state is needed.

import { getState, setState, stateInstallation, type GameState, type Player } from '../core/state';
import { bus } from '../core/events';
import { earnMoney } from '../data/club';
import { activeSalary, commitment, publishedCap, renewalAsk, renewedAgreement, contractActionView, normaliseContractForAction, reconcileProtection, type RenewalLength, type SignedDeal } from './cap';
import { renewalFeeQuote } from '../data/financeRules';
import { bookPlayerMovement } from './playerCareer';
import { marketWage, overallRating } from '../data/player';
import { BOARD, CONTRACTS, MORALE, difficultyMultipliers } from '../config';
import { fmtMoney } from '../utils/money';
import { REP_BASELINE, REP_MAX } from './league';
import { feeReasons, feeSwing, type FeeReason } from './renewalReasons';
import { bidRenewalRefusal } from './starBid';
import type { SignResult } from './freeagency';
import { hasStaff, WELFARE_RENEWAL_CUT } from './staff';
import { confirmPlayerSale, type SaleOffer } from './playerTransfers';

/** Warning text when `weeks` is a warning threshold, else null. */
export function warnForWeeks(name: string, weeks: number): string | null {
  if (!CONTRACTS.WARN_WEEKS.includes(weeks)) return null;
  return `${name}'s contract expires in ${weeks} week${weeks === 1 ? '' : 's'}.`;
}

/** The warning remains a route to Contracts, even before its Office tile opens. */
export function notifyContractWarning(text: string): void {
  bus.emit('ui:notify', {
    text, kind: 'info',
    action: { label: 'Contracts', screen: 'contracts', run: () => bus.emit('ui:openScreen', { id: 'contracts' }) },
  });
}

/** Market wage for a player's overall: data/player.ts owns it (#146); kept here for existing imports. */
export { marketWage };

/** The club a renewal is priced for (N6, #167): its reputation and the season, and its staff (N14.5). */
export type RenewalClub = Pick<GameState, 'reputation' | 'season'> & Partial<Pick<GameState, 'staff'>>;

/**
 * What a club's standing adds to a renewal ask: +RENEW_REP_PREMIUM at reputation
 * REP_MAX, nothing at REP_BASELINE and below, and RENEW_SEASON_INFLATION for
 * every season after the first. A famous club's players know what they are
 * worth to it, and wages creep up as the seasons pass.
 */
export function clubWageFactor(club: RenewalClub): number {
  const standing = Math.max(0, Math.min(1, (club.reputation - REP_BASELINE) / (REP_MAX - REP_BASELINE)));
  const seasons = Math.max(0, club.season - 1);
  return (1 + standing * CONTRACTS.RENEW_REP_PREMIUM) * (1 + seasons * CONTRACTS.RENEW_SEASON_INFLATION);
}

/**
 * Base weekly wage a player asks for to renew: market wage for their overall,
 * moved ±RENEW_MORALE_SWING by morale (neutral morale = market, unhappy = dearer),
 * times the club's clubWageFactor. This is the legacy unscaled wage quote.
 * League renewals use renewalAsk from cap.ts.
 */
export function renewalWage(p: Player, club: RenewalClub): number {
  const t = Math.max(-1, Math.min(1, (MORALE.NEUTRAL - p.morale) / MORALE.NEUTRAL));
  // A Welfare Manager (N14.5) takes a tenth off the ask.
  const welfare = hasStaff(club, 'welfare') ? 1 - WELFARE_RENEWAL_CUT : 1;
  return Math.round(marketWage(p) * (1 + t * CONTRACTS.RENEW_MORALE_SWING) * clubWageFactor(club) * welfare);
}

/** What the player asks, as paid per week (difficulty-scaled). */
export function renewalWeeklyCost(state: GameState, p: Player): number {
  return Math.round(renewalWage(p, state) * difficultyMultipliers(state.settings.difficulty).wages);
}

/** Upfront fee for renewing early: RENEW_FEE_WEEKS × the (scaled) new weekly wage. */
export function renewalFee(state: GameState, p: Player): number {
  return CONTRACTS.RENEW_FEE_WEEKS * renewalWeeklyCost(state, p);
}

/** Transfer fee: overall² × SELL_PER_OVERALL_SQ, scaled by age. */
export function transferFee(p: Player): number {
  const o = overallRating(p);
  const ageMult = p.age <= 22 ? 1.3 : p.age <= 27 ? 1 : p.age <= 30 ? 0.75 : p.age <= 33 ? 0.5 : 0.3;
  return Math.round(o * o * CONTRACTS.SELL_PER_OVERALL_SQ * ageMult);
}

/** The ledger reasons of the board loan (N14.3): on the board's line, so the books still sum. */
export const BOARD_LOAN = 'board loan';
export const BOARD_LOAN_REPAID = 'board loan repaid';

/** How much more the board will advance this season. */
export function boardLoanRoom(state: Pick<GameState, 'boardLoan'>): number {
  return Math.max(0, BOARD.LOAN_CAP - state.boardLoan.owed);
}

/**
 * New borrowing is retired (#557). Nothing is advanced and nothing is owed.
 * A balance already on the books can still be repaid.
 */
export function takeBoardLoan(_amount: number): boolean {
  return false;
}

/** At the rollover, after the prize and before the board's verdict: the season's loan is repaid in full. */
export function repayBoardLoan(): number {
  if (awaitingCampReplay(getState())) return 0;
  const owed = getState().boardLoan.owed;
  if (owed <= 0) return 0;
  earnMoney(-owed, BOARD_LOAN_REPAID);
  setState({ boardLoan: { owed: 0 } });
  return owed;
}

/** The board does not lend for a signing-on fee. */
export function renewsOnLoan(_state: GameState, _p: Player): boolean {
  return false;
}

/** The terms on the table for a new deal of `seasons`: his pay, the fee today, and the seasons it covers. */
export interface RenewalQuote { seasons: RenewalLength; salary: number; fee: number; startSeason: number; endSeason: number; why: string;
  /** The fee before his own reasons, and those reasons. Together they make `swing`, which has limits. */
  usualFee: number; reasons: FeeReason[]; swing: number }
export function renewalQuote(state: GameState, p: Player, seasons: RenewalLength = 1): RenewalQuote {
  p = contractActionView(state, p);
  const season = careerActionClock(state).season;
  const { salary, why } = renewalAsk(p, hasStaff(state, 'welfare'));
  const startSeason = p.deal && p.deal.endSeason >= season ? p.deal.endSeason + 1 : season;
  const reasons = feeReasons(state, p);
  const swing = feeSwing(reasons);
  return { seasons, salary, fee: renewalFeeQuote(salary, seasons, swing), usualFee: renewalFeeQuote(salary, seasons), reasons, swing, startSeason, endSeason: startSeason + seasons - 1, why };
}

/**
 * Why a renewal of `seasons` cannot be signed, or null when it can. A renewal is
 * a new promise: only in the last season of the current deal, only when the cap
 * can hold the new salary in every season it covers, and only when the bank
 * holds the signing-on fee.
 */
export function renewalRefusal(state: GameState, p: Player, seasons: RenewalLength = 1): { reason: string; message: string } | null {
  p = contractActionView(state, p);
  const clock = careerActionClock(state);
  if (p.deal?.renewal) {
    return {
      reason: 'already-renewed',
      message: `A new deal is already signed from season ${p.deal.renewal.startSeason}. Nothing was charged.`,
    };
  }
  if (p.deal && clock.season < p.deal.endSeason) {
    return {
      reason: 'not-final-season',
      message: `He can sign a new deal in season ${p.deal.endSeason}, the last season of this one.`,
    };
  }
  const bid = bidRenewalRefusal(state, p.id);
  if (bid) return bid;
  const quote = renewalQuote(state, p, seasons);
  const cap = publishedCap(state.capAccount);
  for (let season = quote.startSeason; season <= quote.endSeason; season++) {
    const used = commitment(state.squad, season) - activeSalary(p, season);
    if (used + quote.salary > cap) return {
      reason: 'over-cap',
      message: `Not enough salary-cap room. In season ${season} he costs ${fmtMoney(quote.salary)} and ${fmtMoney(Math.max(0, cap - used))} is free.`,
    };
  }
  if (state.money < quote.fee) return {
    reason: 'insufficient-funds',
    message: `Not enough cash. His signing-on fee is ${fmtMoney(quote.fee)}.`,
  };
  return null;
}

/** What a renewal changed, so the coach can change their mind before the club moves on. */
export interface RenewalReceipt {
  playerId: string;
  fee: number;
  seasons: RenewalLength;
  /** The new promise exactly as signed. Any later change to it voids the receipt. */
  signed: SignedDeal;
  before: Pick<Player, 'deal' | 'contractWeeks' | 'emergencyDealEndSeason' | 'emergencyForPlayerId'>;
  clockKey: string;
  installation: number;
}

const receiptClock = (state: GameState): string => {
  const clock = careerActionClock(state);
  return `${state.season}:${state.week}:${clock.season}:${clock.week}`;
};

/**
 * Sign a new deal of one to three seasons at his ability now, and pay the
 * signing-on fee. It starts the season after the current promise and does not
 * change this deal's salary or the weeks left on it. Both the fee and the deal
 * happen, or neither. A second call in the same season changes nothing.
 * Reasons: 'not-found', 'already-renewed', 'not-final-season', 'over-cap', 'insufficient-funds',
 * or a rival's bid for him: 'bid-open', 'bid-refused', 'signed-elsewhere'.
 */
export function renewEarly(state: GameState, playerId: string, seasons: RenewalLength = 1): SignResult & { receipt?: RenewalReceipt } {
  if (awaitingCampReplay(getState())) return {ok:false,reason:'match-active',message:'Resume the saved match before changing contracts.'};
  const p = state.squad.find((x) => x.id === playerId);
  if (!p) return { ok: false, reason: 'not-found', message: 'Player not found.' };
  const blocked = renewalRefusal(state, p, seasons);
  if (blocked) return { ok: false, reason: blocked.reason, message: blocked.message };
  const quote = renewalQuote(state, p, seasons);
  const clock = careerActionClock(state);
  const view = contractActionView(state, p);
  const deal = renewedAgreement(view.deal, clock.season, quote.salary, seasons);
  const signed = normaliseContractForAction({ ...view, deal }, clock);
  const squad = state.squad.map((x) => x.id === playerId ? signed : x);
  const next = bookPlayerMovement(state, -quote.fee, 'contracts', clock);
  setState({ squad, money: next.money, finance: next.finance,
    ...(clock.structural ? { capAccount: reconcileProtection(squad, state.capAccount, clock.season) } : {}) });
  bus.emit('money:changed', { delta: -quote.fee, reason: `renew:${playerId}`, balance: next.money, booked: true, stamp: { season: clock.season, week: clock.week } });
  const run = seasons === 1 ? `for season ${quote.startSeason}` : `for seasons ${quote.startSeason} to ${quote.endSeason}`;
  const text = `${p.name} signs ${run} at ${fmtMoney(quote.salary)} a season. Signing-on fee ${fmtMoney(quote.fee)}.`;
  bus.emit('ui:notify', { text, kind: 'success' });
  const { deal: was, contractWeeks, emergencyDealEndSeason, emergencyForPlayerId } = p;
  return { ok: true, receipt: { playerId, fee: quote.fee, seasons, signed: signed.deal!, clockKey: receiptClock(state), installation: stateInstallation(),
    before: { contractWeeks, ...(was ? { deal: was } : {}), ...(emergencyDealEndSeason !== undefined ? { emergencyDealEndSeason } : {}),
      ...(emergencyForPlayerId !== undefined ? { emergencyForPlayerId } : {}) } } };
}

/** True while the coach can still take a renewal back: same club, same week, and the deal is as it was signed. */
export function canTakeBackRenewal(state: GameState, receipt: RenewalReceipt): boolean {
  const p = state.squad.find(x => x.id === receipt.playerId);
  return !!p && receipt.installation === stateInstallation() && receipt.clockKey === receiptClock(state)
    && !awaitingCampReplay(state) && JSON.stringify(p.deal) === JSON.stringify(receipt.signed);
}

/** The career as it would be without that renewal: his old terms and the whole fee return together. Pure. */
export function withoutRenewal(state: GameState, receipt: RenewalReceipt): GameState {
  const squad = state.squad.map(p => {
    if (p.id !== receipt.playerId) return p;
    const { deal: _deal, emergencyDealEndSeason: _end, emergencyForPlayerId: _vacancy, ...rest } = p;
    return { ...rest, ...receipt.before };
  });
  return { ...bookPlayerMovement(state, receipt.fee, 'contracts', careerActionClock(state)), squad };
}

/** Take a renewal back in the week it was signed. */
export function takeBackRenewal(receipt: RenewalReceipt): SignResult {
  const state = getState();
  if (!canTakeBackRenewal(state, receipt)) return { ok: false, reason: 'stale', message: 'That deal is locked in now.' };
  const clock = careerActionClock(state);
  const next = withoutRenewal(state, receipt);
  setState({ squad: next.squad, money: next.money, finance: next.finance });
  bus.emit('money:changed', { delta: receipt.fee, reason: `renew:${receipt.playerId}`, balance: next.money, booked: true, stamp: { season: clock.season, week: clock.week } });
  return { ok: true };
}

/** Selling requires the exact reviewed offer; old callers cannot bypass confirmation. */
export function sellPlayer(state: GameState, playerId: string, offer?: SaleOffer): SignResult {
  if (!state.squad.some(p => p.id === playerId)) return { ok: false, reason: 'not-found', message: 'Player not found.' };
  if (!offer || offer.playerId !== playerId) return { ok: false, reason: 'no-buyer', message: 'Review and confirm a funded club offer first. Nothing was changed.' };
  return confirmPlayerSale(offer);
}

/** Squad contracts sorted by weeks remaining (soonest first), then name. */
export function contractRows(state: GameState): Player[] {
  return state.squad.map(p => contractActionView(state, p)).sort((a, b) => a.contractWeeks - b.contractWeeks || a.name.localeCompare(b.name));
}

/**
 * The Squad tab's red dot (#369): a squad contract ending within this many
 * weeks. Finance and the Contracts screen look further ahead (finance.ts
 * EXPIRY_WINDOW_WEEKS); this is the one that needs dealing with now.
 */
export const CONTRACT_DOT_WEEKS = 4;

/** Squad players whose contracts end within `weeks` (juniors and departed players aside), soonest first. Pure. */
export function contractsEndingSoon(state: Pick<GameState, 'squad'> & Partial<Pick<GameState, 'season' | 'week' | 'competitions'>>, weeks = CONTRACT_DOT_WEEKS): Player[] {
  const clock = state.season !== undefined && state.week !== undefined
    ? careerActionClock({ season: state.season, week: state.week, ...(state.competitions ? { competitions: state.competitions } : {}) }) : undefined;
  return state.squad.map(p => clock ? normaliseContractForAction(p, clock) : p)
    .filter((p) => !p.departed && !p.junior && !p.deal?.renewal && p.contractWeeks <= weeks)
    .sort((a, b) => a.contractWeeks - b.contractWeeks || a.name.localeCompare(b.name));
}

/** What the dot reads out: "Squad — 2 contracts end within 4 weeks". */
export function endingSoonLabel(count: number, weeks = CONTRACT_DOT_WEEKS): string {
  return `Squad — ${count} contract${count === 1 ? ' ends' : 's end'} within ${weeks} weeks`;
}

/** A Squad row's tag (#369): "ends in 3 wk". */
export function endsInTag(p: Pick<Player, 'contractWeeks'>): string {
  return `ends in ${p.contractWeeks} wk`;
}
