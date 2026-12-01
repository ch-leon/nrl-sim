import type { OfferedCard } from '../core/state';
import { CARDS } from './cards';

export const OPENING_PACK_SIZE = 8;
export const OPENING_LIBRARY_PICKS = 3;
export const OPENING_CARD_DEFS = CARDS.filter(def =>
  def.kind === 'player' || def.kind === 'staff' || def.kind === 'blueprint' || def.kind === 'trait'
  || def.kind === 'training' || def.kind === 'cash' || def.kind === 'capBoost');
const OPENING_CARD_IDS = new Set(OPENING_CARD_DEFS.map(def => def.id));

export const isOpeningCardId = (id: string): boolean => OPENING_CARD_IDS.has(id);

export interface RogueliteOpening {
  pack: OfferedCard[];
  library: OfferedCard[];
  picks: string[];
  confirmed: boolean;
  /** Once confirmed, the cards that can still be played or moved to the hand. */
  remaining: string[];
}

export interface RogueliteCareer {
  opening: RogueliteOpening;
  mick?: import('./mickDerby').MickBranch;
  /** The first durable season close earns the founding pack's definition IDs. */
  libraryEarned?: true;
}
