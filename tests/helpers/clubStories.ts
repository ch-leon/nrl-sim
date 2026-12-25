import { getState, setState } from '../../src/core/state';

/** Decision cards added after the seeded scenarios were written: the twins (#1890). */
export const CLUB_STORIES = ['twinTrial'] as const;

/** Keep the club stories out of this career's weekly draw, so a seeded scenario or an older pin
 *  gets the draws it was written around. Clear the cooldowns to deal them. */
export function restClubStories(): void {
  const { eventDeck } = getState();
  setState({ eventDeck: { ...eventDeck, cooldowns: { ...eventDeck.cooldowns,
    ...Object.fromEntries(CLUB_STORIES.map(id => [id, 9_999])) } } });
}

/** Put them back in the deck. */
export function dealClubStories(): void {
  const { eventDeck } = getState();
  const cooldowns = { ...eventDeck.cooldowns };
  for (const id of CLUB_STORIES) delete cooldowns[id];
  setState({ eventDeck: { ...eventDeck, cooldowns } });
}
