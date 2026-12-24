import { getState, setState } from '../../src/core/state';

/** The first club stories (#942). */
export const CLUB_STORIES = ['twinTrial', 'bestMan', 'cursedJersey', 'luckyBoots', 'seatNumberOne', 'muralMixUp', 'pieTrial',
  'fenceSigns', 'borrowedBoots', 'everybodysTipping'] as const;

/** Keep the club stories out of this career's weekly draw, so a seeded scenario or an older pin
 *  gets the draws it was written around. Clear the cooldowns to deal them. */
export function restClubStories(): void {
  const { eventDeck } = getState();
  setState({ eventDeck: { ...eventDeck, cooldowns: { ...eventDeck.cooldowns,
    ...Object.fromEntries(CLUB_STORIES.map(id => [id, 9_999])) } } });
}
