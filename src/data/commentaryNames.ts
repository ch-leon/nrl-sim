import recorded from './recordedCommentaryNames.json';

// Save stable keys, never typed text or a path to audio. A missing key means Automatic.
export const commentaryNicknames = {
  ...recorded,
  rocket: 'Rocket', chook: 'Chook', 'big-red': 'Big Red',
} as const;
export type CommentaryNickname = keyof typeof commentaryNicknames;
export type CommentaryName = CommentaryNickname | 'none';
export function isCommentaryName(value: unknown): value is CommentaryName {
  return value === 'none' || (typeof value === 'string' && Object.prototype.hasOwnProperty.call(commentaryNicknames, value));
}

const automatic = new Map<string, CommentaryNickname>([
  ['Finn Marlow', 'marlow'], ['Mick Barrow', 'barrow'], ['John Sampson', 'sampson'],
]);

/** The match still checks both sheets for collisions before using a pronunciation. */
export function spokenName(name: string, choice?: CommentaryName): CommentaryNickname | undefined {
  if (choice === undefined) return automatic.get(name);
  return choice !== 'none' && isCommentaryName(choice) ? choice : undefined;
}
