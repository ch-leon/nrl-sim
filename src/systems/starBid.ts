// A Big Three club bids for one of the club's stars (#1872, docs/specs/career-competitions.md).
// At most one a season, after a strong year in the top league, for a player whose deal is up:
// sell him now, match the pay with a new deal, or say no and risk losing him when it ends.
// The terms are fixed when the bid is made and the answer's one roll is made and saved with the
// answer, so a reload changes neither. No Phaser.
import { SQUAD_CAP, SQUAD_MIN, STAR_BID as B, ON_FIELD } from '../config';
import { bigThreeOf } from '../content/career/bigThree';
import { careerActionClock, elapsedInterval, type CareerActionClock } from '../core/season';
import type { Events } from '../core/events';
import type { GameState, PendingEvent, Player, RefusedBid, RivalClub } from '../core/state';
import { signingFeeQuote } from '../data/financeRules';
import { STAR_BID_CARD } from '../data/events';
import { overallRating, positionLabel } from '../data/player';
import { fmtMoney } from '../utils/money';
import type { Rng } from '../utils/rng';
import { activeSalary, capRoomFor, commitment, commitPlayer, contractActionView, publishedCap, reconcileProtection, releaseTerms, renewalAsk, renewedAgreement, salaryDemand } from './cap';
import { clubReservations } from './playerAvailability';
import { closeClubSpell, openClubSpell, reconcileShortlist } from './playerCareer';
import { projectTransfer, transferBetweenClubs, type SaleTransition } from './playerTransfers';
import { feeReasons, feeSwing } from './renewalReasons';
import { hashString, RIVAL_COVER, RIVAL_POSITION_MIN, withDerivedStrength } from './rivals';
import { hasStaff } from './staff';

export type BidAnswer = 'sellToBidder' | 'matchBid' | 'refuseBid';
export const BID_ANSWERS: readonly BidAnswer[] = ['sellToBidder', 'matchBid', 'refuseBid'];
const clubName = (state: Pick<GameState, 'league'>, id: string): string => state.league.clubs.find(c => c.id === id)?.name ?? id;

/** Last season went well enough to be noticed: a title, a grand final or a top-two finish in the top league. */
export function strongYear(state: GameState): boolean {
  const divisions = state.competitions?.world?.divisions;
  const row = state.history.find(h => h.season === state.season - 1);
  if (!divisions || !row?.league || row.league.leagueId !== divisions[divisions.length - 1]?.id) return false;
  const final = row.league.final;
  return row.premiership || row.ladderPosition <= B.TOP || final?.homeId === state.clubId || final?.awayId === state.clubId;
}

/** The Big Three, in an order that changes by season, so the same club doesn't call every year. */
function bidders(state: GameState): RivalClub[] {
  const ids = bigThreeOf(state.competitions?.world);
  return state.league.clubs.filter(c => ids.has(c.id) && c.id !== state.clubId && !!c.squad)
    .sort((a, b) => hashString(`bid:${state.season}:${a.id}`) - hashString(`bid:${state.season}:${b.id}`) || a.id.localeCompare(b.id));
}

/** The bidder without its weakest spare man, paid out to the market, or null when it can spare nobody. */
function cutOne(state: GameState, clubId: string, target: Player): GameState | null {
  const club = state.league.clubs.find(c => c.id === clubId)!;
  const squad = club.squad!;
  if (squad.length < SQUAD_MIN + RIVAL_COVER) return null; // his replacement keeps the squad at its size, never under a full side and cover
  const { season, week, duration } = careerActionClock(state);
  const left = (p: Player): number => squad.filter(o => o.id !== p.id && o.position === p.position).length + Number(p.position === target.position);
  const spare = squad.filter(p => left(p) >= RIVAL_POSITION_MIN && activeSalary(p, season) > 0 && (p.emergencyDealEndSeason ?? 0) < season)
    .sort((a, b) => overallRating(a) - overallRating(b) || a.id.localeCompare(b.id))[0];
  if (!spare) return null;
  const { payout } = releaseTerms(spare, season, week, duration);
  if ((club.cash ?? 0) < payout) return null;
  const kept = squad.filter(p => p.id !== spare.id);
  const { deal: _deal, ...bare } = closeClubSpell(spare, { season, week }, 'release');
  return { ...state, freeAgents: [...state.freeAgents, { ...bare, injuredWeeks: 0, contractWeeks: 0 }],
    league: { ...state.league, clubs: state.league.clubs.map(c => c.id !== clubId ? c : withDerivedStrength({
      ...c, squad: kept, cash: c.cash! - payout, capAccount: reconcileProtection(kept, c.capAccount!, season) })) } };
}

/** Sell him to the bidder. A club at its cap lets up to `MAX_CUTS` of its weakest men go to fit him. */
export function sellToBidder(state: GameState, clubId: string, playerId: string, fee: number, move: typeof transferBetweenClubs = transferBetweenClubs): SaleTransition {
  const target = state.squad.find(p => p.id === playerId);
  let from = state;
  for (let cuts = 0; ; cuts++) {
    const sale = move(from, state.clubId, clubId, playerId, fee);
    if (sale.ok) return cuts ? { ...sale, state: reconcileShortlist(sale.state) } : sale;
    const next = target && cuts < B.MAX_CUTS && (sale.reason === 'over-cap' || sale.reason === 'squad-full') ? cutOne(from, clubId, target) : null;
    if (!next) return sale;
    from = next;
  }
}

/** The first week of the season a bid can land. By then a player kept this season can be sold again (saleHeldUntil). */
function firstWeek(state: GameState): number {
  const half = Math.floor(careerActionClock(state).duration / 2) + 1;
  return half + hashString(`bid:${state.competitions!.leagueCareer!.scheduleSeed}:${state.season}`) % B.WEEKS;
}

/** The club's best few whose deals end this season with nothing signed after them. A longer deal keeps the big clubs away. */
function targets(state: GameState): Player[] {
  const away = new Set(clubReservations(state).map(r => r.playerId));
  return state.squad.filter(p => !p.junior && !p.departed)
    .sort((a, b) => overallRating(b) - overallRating(a) || a.id.localeCompare(b.id)).slice(0, B.BEST)
    .filter(p => {
      const { deal, clubHistory } = contractActionView(state, p);
      const joined = clubHistory?.spells[clubHistory.spells.length - 1]?.start.season;
      return !!deal && deal.endSeason === state.season && !deal.renewal && (p.emergencyDealEndSeason ?? 0) < state.season
        && joined !== undefined && joined < state.season && p.age <= B.MAX_AGE && p.injuredWeeks <= 0 && !away.has(p.id);
    })
    // Not always the best man: the order changes by season, and never on a reload.
    .sort((a, b) => hashString(`bid:${state.season}:${a.id}`) - hashString(`bid:${state.season}:${b.id}`));
}

/** The chance he walks after a no: his own reasons to stay or go, the ones that move his signing-on fee. */
export function walkChance(state: GameState, p: Player): number {
  return Math.round(100 * Math.max(B.RISK_MIN, Math.min(B.RISK_MAX, B.RISK + feeSwing(feeReasons(state, p))))) / 100;
}

const lower = (s: string): string => s.charAt(0).toLowerCase() + s.slice(1);

/** This week's bid, if one is due and a Big Three club can really pay for him. Rolls nothing. */
export function starBidDue(state: GameState): PendingEvent | null {
  const deck = state.eventDeck;
  if (state.competitions?.leagueCareer?.phase !== 'active' || deck.drawnSeason?.[STAR_BID_CARD.id] === state.season || !strongYear(state)) return null;
  const first = firstWeek(state);
  if (state.week < first || state.week >= first + B.WEEKS) return null;
  for (const p of targets(state)) {
    const fee = Math.round(salaryDemand(p) * B.FEE / 1000) * 1000;
    const club = bidders(state).find(c => {
      const nine = c.squad!.map(overallRating).sort((a, b) => b - a)[ON_FIELD - 1] ?? 0;
      return overallRating(p) > nine && sellToBidder(state, c.id, p.id, fee, projectTransfer).ok;
    });
    if (!club) continue;
    const salary = Math.round(renewalAsk(contractActionView(state, p), hasStaff(state, 'welfare')).salary * (1 + B.RAISE) / 100) * 100;
    const reasons = feeReasons(state, p).slice(0, 3).map(r => lower(r.text));
    return { id: `${STAR_BID_CARD.id}-s${state.season}w${state.week}`, cardId: STAR_BID_CARD.id, season: state.season, week: state.week,
      expiresAt: elapsedInterval(state) + B.ANSWER_WEEKS, subjectId: p.id, subjectName: p.name, rivalId: club.id, fee,
      vars: { rival: club.name, ovr: String(Math.round(overallRating(p))), position: positionLabel(p.position).toLowerCase(), fee: fmtMoney(fee),
        salary: String(salary), pay: fmtMoney(salary), until: String(state.season + B.SEASONS), chance: String(walkChance(state, p)),
        mind: reasons.length ? ` On his mind: ${reasons.join(', ')}.` : '' } };
  }
  return null;
}

/** The bid still stands: he is here, his deal is as it was, and it is the same season. */
export function starBidStands(state: GameState, event: PendingEvent): boolean {
  const p = state.squad.find(o => o.id === event.subjectId);
  return !!p && !p.deal?.renewal && event.season === state.season && state.competitions?.leagueCareer?.phase === 'active'
    && state.league.clubs.some(c => c.id === event.rivalId);
}

/** Why an answer can't be given today, or undefined. Saying no is always open. */
export function bidAnswerProblem(state: GameState, event: PendingEvent, answer: BidAnswer): string | undefined {
  const p = state.squad.find(o => o.id === event.subjectId);
  if (!p || !event.rivalId || event.fee === undefined) return 'The bid is off. He is no longer at the club.';
  if (answer === 'sellToBidder') {
    const sale = sellToBidder(state, event.rivalId, p.id, event.fee);
    return sale.ok ? undefined : sale.message;
  }
  if (answer === 'matchBid') {
    const salary = Number(event.vars?.salary);
    const cap = publishedCap(state.capAccount);
    for (let season = state.season + 1; season <= Number(event.vars?.until); season++) {
      const free = cap - commitment(state.squad, season);
      if (salary > free) return `Not enough cap room. Season ${season} has ${fmtMoney(Math.max(0, free))} free.`;
    }
  }
  return undefined;
}

/** What an answer brings and costs, in this bid's own terms, for its button. */
export function bidAnswerTerms(state: GameState, event: PendingEvent, answer: BidAnswer): { sure: string; risks: string[]; gain?: number } {
  const { salary, until, chance } = event.vars ?? {};
  if (answer === 'sellToBidder') return { sure: 'he goes today', risks: [], gain: event.fee ?? 0 };
  if (answer === 'matchBid') {
    const now = state.squad.find(p => p.id === event.subjectId)?.deal?.salary ?? 0;
    return { sure: `${fmtMoney(Number(salary))} a season to the end of season ${until}. He's on ${fmtMoney(now)} now`, risks: [] };
  }
  return { sure: 'he plays out the season', risks: [`${Math.round(Number(chance) * 100)}% risk: he then leaves for nothing`] };
}

/** Carry out an answer. Only a no rolls, once, on the deck's own saved dice. */
export function answerBid(state: GameState, answer: BidAnswer, event: { subjectId?: string | undefined; rivalId?: string | undefined; fee?: number | undefined; vars?: Record<string, string> | undefined }, rng: Rng):
  { ok: true; state: GameState; notices: Events['ui:notify'][] } | { ok: false; message: string } {
  const p = state.squad.find(o => o.id === event.subjectId);
  if (!p || !event.rivalId || event.fee === undefined) return { ok: false, message: 'he is no longer at the club' };
  if (answer === 'sellToBidder') return sellToBidder(state, event.rivalId, p.id, event.fee);
  if (answer === 'matchBid') {
    const view = contractActionView(state, p);
    const deal = renewedAgreement(view.deal, state.season, Number(event.vars?.salary), B.SEASONS);
    const squad = state.squad.map(o => o.id === p.id ? { ...view, deal } : o);
    return { ok: true, notices: [], state: { ...state, squad, capAccount: reconcileProtection(squad, state.capAccount, state.season) } };
  }
  const bid: RefusedBid = { season: state.season, playerId: p.id, clubId: event.rivalId, fee: event.fee, leaves: rng.next() < Number(event.vars?.chance) };
  return { ok: true, notices: [], state: { ...state, eventDeck: { ...state.eventDeck, refusedBid: bid } } };
}

/** The bid the club turned down this season, while he is still here. */
export function refusedBid(state: Pick<GameState, 'eventDeck' | 'squad' | 'season'>): { bid: RefusedBid; player: Player } | undefined {
  const bid = state.eventDeck?.refusedBid;
  const player = bid?.season === state.season ? state.squad.find(p => p.id === bid.playerId) : undefined;
  return bid && player ? { bid, player } : undefined;
}

/** Why he won't sign a new deal because of a bid, or null: it is unanswered, he is thinking it over, or he has agreed to go. */
export function bidRenewalRefusal(state: GameState, playerId: string): { reason: 'bid-open' | 'bid-refused' | 'signed-elsewhere'; message: string } | null {
  const open = state.eventDeck?.pending.find(e => e.cardId === STAR_BID_CARD.id && e.subjectId === playerId && starBidStands(state, e));
  if (open) return { reason: 'bid-open', message: `Answer ${clubName(state, open.rivalId!)}'s bid for him first.` };
  const refused = refusedBid(state);
  if (refused?.player.id !== playerId) return null;
  const name = clubName(state, refused.bid.clubId);
  if (state.competitions?.leagueCareer?.phase === 'active') return { reason: 'bid-refused', message: `He is still thinking about ${name}. He won't sign anything until the season ends.` };
  return refused.bid.leaves ? { reason: 'signed-elsewhere', message: `He has signed with ${name}. He leaves when the new season starts.` } : null;
}

/** Why he went, for the card about it: his own reasons when he has any. */
export function bidLeavingWhy(state: GameState, player: Player): string {
  const against = feeReasons(state, player).filter(r => r.pct > 0).map(r => lower(r.text));
  return against.length ? `On his mind: ${against.slice(0, 2).join(' and ')}.` : 'He had no complaints. They just offered more.';
}

/** What he decided, told once the season has closed. */
export function bidVerdict(state: GameState): Events['ui:notify'] | undefined {
  const refused = refusedBid(state);
  if (!refused) return;
  const { bid, player } = refused;
  const name = clubName(state, bid.clubId);
  return bid.leaves
    ? { text: `${player.name} is off to ${name}. You said no to ${fmtMoney(bid.fee)} for him, and he ran his deal down.`, kind: 'danger' }
    : { text: `${player.name} knocked ${name} back. Offer him a new deal before the season starts and he stays.`, kind: 'success' };
}

/**
 * The new season: a player who agreed to go joins the club that bid, ahead of its own
 * recruiting, or another of the Big Three if it can no longer pay for him. If none can, he is
 * on the open market. `state` has just had its ended deals run out, so he is unsigned in it.
 */
export function settleRefusedBid(closed: GameState, state: GameState, clock: CareerActionClock): { state: GameState; notices: Events['ui:notify'][] } {
  const { refusedBid: _settled, ...eventDeck } = state.eventDeck;
  const refused = refusedBid(closed);
  const player = refused?.bid.leaves ? state.freeAgents.find(p => p.id === refused.player.id) : undefined;
  const next = state.eventDeck.refusedBid ? { ...state, eventDeck } : state;
  if (!refused || !player) return { state: next, notices: [] };
  const salary = salaryDemand(player);
  const fee = signingFeeQuote(salary, false);
  const club = bidders(state).sort((a, b) => Number(b.id === refused.bid.clubId) - Number(a.id === refused.bid.clubId))
    .find(c => (c.cash ?? 0) >= fee && c.squad!.length < SQUAD_CAP && capRoomFor(c.squad!, c.capAccount!, clock.season, salary));
  if (!club) return { state: next, notices: [{ text: `${player.name}'s move fell through. He is on the open market.`, kind: 'info' }] };
  const date = { season: clock.season, week: 1 };
  const signed = openClubSpell(commitPlayer({ ...player, morale: 50, departed: false, joinedSeason: clock.season }, clock.season, 1), club.id, date, 'signing');
  return {
    state: { ...next, freeAgents: next.freeAgents.filter(p => p.id !== player.id), league: { ...next.league, clubs: next.league.clubs.map(c =>
      c.id !== club.id ? c : withDerivedStrength({ ...c, squad: [...c.squad!, signed], cash: c.cash! - fee })) } },
    notices: [{ text: `${player.name} has joined ${club.name}. His deal with you ran out.`, kind: 'info' }],
  };
}
