/** First save format that can hold executable competition cap rewards. */
export const COMPETITION_CAP_REWARD_SAVE_VERSION = 49;

/** First save format that can hold a settled League title prize. */
export const LEAGUE_TITLE_PRIZE_SAVE_VERSION = 50;

/** First save format with roguelite setup and a saved opening pack. */
export const ROGUELITE_OPENING_SAVE_VERSION = 51;

/**
 * First save format that holds the club loop's currency balances (#963). 52 is
 * claimed by open pull request #956; whichever lands second points its migration
 * step at the version before it.
 */
export const CLUB_LOOP_SAVE_VERSION = 53;

/** First save with the personal derby camp and its earned library card. */
export const MICK_DERBY_SAVE_VERSION = 54;
