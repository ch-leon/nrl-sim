// Catalogue boundary for new, unpinned AU Roguelite careers (#1290).
// Old saves, shared starts and ordinary Card Week still see the original
// arrays, in their original order. A version is a release, not an unlock.
import type { GameState } from '../core/state';
import { CARDS, DECREES, cardDefById, type CardDef } from './cards';
import { OPENING_CARD_DEFS } from './roguelite';
import { ROGUELITE_SETS, type DeckSource } from './rogueliteSets';

type DeckContext = Pick<GameState, 'roguelite' | 'pack'>;
export const LATEST_DECK_VERSION = Math.max(0, ...ROGUELITE_SETS.map(set => set.version));

export function validDeckVersion(value: unknown): value is number {
  return value === 0 || ROGUELITE_SETS.some(set => set.version === value);
}

export function hasVersionedDeck(state: DeckContext): boolean {
  const career = state.roguelite;
  return !!career && !!career.opening && !career.mick && (state.pack ?? 'au') === 'au'
    && (career.startingClub === 'local' || career.startingClub === 'academy')
    && validDeckVersion(career.deckVersion);
}

export function deckVersion(state: DeckContext): number {
  return hasVersionedDeck(state) ? state.roguelite!.deckVersion! : 0;
}

const additions = new Map(ROGUELITE_SETS.flatMap(set =>
  set.cards.map(card => [card.id, { card, version: set.version, sources: set.sources }] as const)));

export function deckCardById(version: number, id: string): CardDef | undefined {
  const added = additions.get(id);
  if (!added) return cardDefById(id);
  return version >= added.version && validDeckVersion(version) ? added.card : undefined;
}

export function cardFor(state: DeckContext, id: string): CardDef | undefined {
  return deckCardById(deckVersion(state), id);
}

const originals: Record<DeckSource, readonly CardDef[]> = {
  founding: OPENING_CARD_DEFS,
  library: OPENING_CARD_DEFS,
  match: CARDS.filter(card => card.weight > 0),
  decree: DECREES,
};

export function deckCards(version: number, source: DeckSource): readonly CardDef[] {
  if (!version || !validDeckVersion(version)) return originals[source];
  return originals[source].concat(ROGUELITE_SETS.flatMap(set =>
    set.version <= version && set.sources.includes(source) ? set.cards : []));
}

/** Check an expansion ID without rejecting historical or dynamic base cards. */
export function expansionAllowed(version: number, id: string, source?: DeckSource): boolean {
  const entry = additions.get(id);
  return !entry || (validDeckVersion(version) && version >= entry.version && (!source || entry.sources.includes(source)));
}

export function openingIdFor(version: number, id: string, library = false): boolean {
  const entry = additions.get(id);
  return entry ? expansionAllowed(version, id, library ? 'library' : 'founding')
    : OPENING_CARD_DEFS.some(def => def.id === id);
}
