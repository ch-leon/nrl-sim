import { roster, type Game } from './fair';

const OPENING_PURSE = 12;
const YEAR = 1;
const EVENT = 'brackenford-star-joust';

export function isSettled(g: Game) {
  return g.stage === 'result' || g.stage === 'winter' || g.stage === 'spring';
}

// No mutable purse. Replaying the receipt or loading a later season never reapplies a transaction.
export function ledger(g: Game) {
  const entered = g.stage !== 'gate' && g.stage !== 'courier' && g.stage !== 'entry';
  const settled = isSettled(g);
  const entry = entered ? 4 : 0;
  const stable = entered ? 4 : 0;
  const delivery = settled && g.errand === 'deliver' ? 5 : 0;
  const stars = g.wins.filter(Boolean).length;
  const prize = settled ? 3 * stars : 0;
  const bonus = settled && stars >= 2 ? 3 : 0;
  return { balance: OPENING_PURSE - entry - stable + delivery + prize + bonus, stars, prize, bonus, delivery, entry, stable };
}

// Snapshot the completed first fair. Display name, colours and frame count never identify a house.
export function receipt(g: Game) {
  if (!isSettled(g)) throw new Error('Fair not settled');
  const houseId = 'house-' + g.generation;
  const { spare, mount, lesson, invitation } = roster(g);
  const amounts = Object.freeze(ledger(g));
  return Object.freeze({
    id: houseId + '/' + YEAR + '/' + EVENT, houseId, year: YEAR, event: EVENT, rulesVersion: 1,
    opening: OPENING_PURSE, ledger: amounts, hero: g.hero, mount, plan: g.plan,
    wins: Object.freeze([...g.wins]), cup: amounts.stars >= 2,
    spare, assignment: g.errand, returns: Object.freeze([g.hero, spare, 'Bramble'] as const),
    lesson, pupil: lesson ? 'pip' : null, sapling: g.errand === 'deliver', invitation,
  });
}

export type Receipt = ReturnType<typeof receipt>;
