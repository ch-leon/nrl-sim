// A targeted redraw is a single-slot use of the existing weekly reroll.
// Preview the availability of each constraint without revealing the draw.
import { bus } from '../core/events';
import { getActiveSlot, saveIfChanged } from '../core/save';
import { careerActionClock } from '../core/season';
import { getState, setState, stateInstallation, type CardOffer, type GameState, type OfferedCard } from '../core/state';
import { CARD_WEEK, type PlayerCardDef } from '../data/cards';
import { deckCards, deckVersion } from '../data/rogueliteDeck';
import { fmtMoney } from '../utils/money';
import { activeCard, drawOffer, pickBlocked, REROLL_REASON, rerollCost, rerollReceipt } from './cardWeek';
import { bookPlayerMovement } from './playerCareer';
import { validSpecialistRecruit } from './rogueliteSpecialists';
import { SCOUT_HISTORY_ID, SCOUT_TRIAL_MATCHES, scoutFixture, scoutTrialOn } from './scoutTrial';

export type ScoutFilter = 'position' | 'rarity';
export interface ScoutPreview {
  name: string;
  position: string;
  rarity: string;
  fee: number;
  nextFee: number;
  cashLeft: number;
  problems: Record<ScoutFilter, string | null>;
}

function recruit(state: GameState, offer: CardOffer, index: number) {
  const card = offer.cards[index];
  if (!offer.scoutFixtureId || !scoutTrialOn(state) || offer.kind !== 'match' || offer.season !== 1 || offer.fromClubId
    || !offer.grant || offer.grant > SCOUT_TRIAL_MATCHES || offer.keptCardIds.length >= CARD_WEEK.PICKS.match.keep
    || !state.cardWeek!.offers.includes(offer) || scoutFixture(state, offer.week) !== offer.scoutFixtureId
    || card?.kind !== 'player' || card.staffSource || card.fromClubId || card.player.clubHistory
    || card.player.id !== card.player.catalogueId || !validSpecialistRecruit(card.cardId, card.player, card.salary)
    || state.cardWeek!.hand.some(h => h.cardId === card.cardId) || activeCard(state, card.cardId)
    || state.playerPopulation.catalogue?.admittedIds.includes(card.player.id)) return;
  const def = deckCards(deckVersion(state), 'match').find(d => d.id === card.cardId);
  return def?.kind === 'player' && def.position === card.player.position ? { def, card } : undefined;
}

export function canScout(state: GameState, offer: CardOffer, index: number): boolean {
  return !!recruit(state, offer, index);
}

function replacement(state: GameState, offer: CardOffer, original: PlayerCardDef, filter: ScoutFilter) {
  const cw = state.cardWeek!;
  const booked = new Set([...offer.keptCardIds, ...cw.hand.map(h => h.cardId),
    ...cw.offers.flatMap(o => o.cards.map(c => c.cardId))]);
  const excluded = deckCards(deckVersion(state), 'match').filter(def => def.kind !== 'player'
    || booked.has(def.id) || activeCard(state, def.id)
    || (filter === 'position' ? def.position !== original.position : def.tier !== original.tier));
  // Draw with the same affordability as a full reroll. All waiting people,
  // including the surrendered face, remain reserved through this draw.
  const paid = { ...state, money: state.money - rerollCost(state) };
  const draw = drawOffer(paid, 'match', cw.offers, { size: 1, exclude: excluded.map(d => d.id) });
  const card = draw.offer?.cards[0];
  return card?.kind === 'player' ? { card, rng: draw.rng } : undefined;
}

interface Owner {
  state: GameState;
  installation: number;
  slot: number;
  offer: CardOffer;
  index: number;
  original: OfferedCard;
}
const pending = new WeakMap<ScoutPreview, Owner>();

/** The pick screen can acknowledge a grant after rendering it. The card itself
 * must still be the exact one from that screen, even across identical seeds. */
export function previewScout(displayed: CardOffer, index: number): ScoutPreview | undefined {
  const state = getState();
  const offer = state.cardWeek?.offers.find(o => o.grant === displayed.grant);
  if (!offer || offer.cards[index] !== displayed.cards[index]) return;
  const chosen = recruit(state, offer, index);
  if (!chosen) return;
  const { def, card } = chosen;
  const fee = rerollCost(state);
  const blocked = pickBlocked(state) ?? (state.money < fee ? 'The club cannot afford this redraw.' : null);
  const problem = (filter: ScoutFilter) => blocked ?? (replacement(state, offer, def, filter)
    ? null : filter === 'position' ? 'No other eligible recruit at this position.' : 'No other eligible recruit at this rarity.');
  const preview: ScoutPreview = {
    name: card.player.name, position: def.position, rarity: def.tier[0]!.toUpperCase() + def.tier.slice(1),
    fee, nextFee: fee + CARD_WEEK.REROLL_STEP, cashLeft: state.money - fee,
    problems: { position: problem('position'), rarity: problem('rarity') },
  };
  pending.set(preview, { state, slot: getActiveSlot(), installation: stateInstallation(), offer, index, original: card });
  return preview;
}

export function cancelScout(preview: ScoutPreview): void {
  pending.delete(preview);
}

export function confirmScout(preview: ScoutPreview, filter: ScoutFilter):
  { ok: true; outcome: string } | { ok: false; reason: string } {
  const state = getState();
  const owner = pending.get(preview);
  const stale = { ok: false, reason: 'That pick changed. Check the current cards.' } as const;
  if (!owner || owner.state !== state || owner.slot !== getActiveSlot() || owner.installation !== stateInstallation()
    || (filter !== 'position' && filter !== 'rarity')) return stale;
  const { offer, index } = owner;
  const chosen = recruit(state, offer, index);
  const fee = rerollCost(state);
  if (!chosen || chosen.card !== owner.original || preview.fee !== fee || preview.cashLeft !== state.money - fee) return stale;
  const problem = pickBlocked(state) ?? preview.problems[filter];
  if (problem || state.money < fee) return { ok: false, reason: problem ?? 'The club cannot afford this redraw.' };
  const draw = replacement(state, offer, chosen.def, filter);
  if (!draw) return { ok: false, reason: 'No other eligible recruit. Nothing was spent.' };
  const cw = state.cardWeek!;
  const cards = offer.cards.map((card, i) => i === index ? draw.card : card);
  const stamp = careerActionClock(state);
  const result: GameState = {
    ...bookPlayerMovement(state, -fee, 'events', stamp),
    roguelite: { ...state.roguelite!, scoutUsed: true },
    cardWeek: {
      ...cw, rng: draw.rng, rerolls: rerollReceipt(state),
      history: [...cw.history, { cardId: SCOUT_HISTORY_ID, season: state.season, week: state.week, action: 'reroll' }],
      offers: cw.offers.map(o => o === offer ? { ...o, cards } : o),
    },
  };
  // Do not install or publish the debit until the active slot verifies the bytes.
  pending.delete(preview);
  if (!saveIfChanged(result, true)) return { ok: false, reason: 'Could not save. The card, club cash and redraw are still yours.' };
  setState({ cardWeek: result.cardWeek!, roguelite: result.roguelite!, money: result.money, finance: result.finance });
  bus.emit('money:changed', { delta: -fee, reason: REROLL_REASON, balance: result.money, booked: true, stamp });
  return { ok: true, outcome: `Scouted ${draw.card.player.name} for ${fmtMoney(fee)}. Choose whether to keep him.` };
}
