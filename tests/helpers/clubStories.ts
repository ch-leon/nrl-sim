import { getState, setState } from '../../src/core/state';

/** The first club stories (#942) and the twins (#1890). */
export const CLUB_STORIES = ['bestMan', 'cursedJersey', 'luckyBoots', 'seatNumberOne', 'muralMixUp', 'pieTrial',
  'fenceSigns', 'borrowedBoots', 'everybodysTipping', 'twinTrial'] as const;

/** Keep the club stories out of this career's weekly draw, so a seeded scenario or an older pin
 *  gets the draws it was written around. Clear the cooldowns to deal them. */
export function restClubStories(): void {
  const { eventDeck } = getState();
  setState({ eventDeck: { ...eventDeck, cooldowns: { ...eventDeck.cooldowns,
    ...Object.fromEntries(CLUB_STORIES.map(id => [id, 9_999])) } } });
}

/** Put one back in the deck. */
export function dealClubStory(id: typeof CLUB_STORIES[number]): void {
  const { eventDeck } = getState();
  const { [id]: _rested, ...cooldowns } = eventDeck.cooldowns;
  setState({ eventDeck: { ...eventDeck, cooldowns } });
}
