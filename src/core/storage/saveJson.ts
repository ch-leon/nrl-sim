// src/core/storage/saveJson.ts: the JSON text a career is stored as.
//
// Safari's engine (every iPhone browser and the iOS app) gives localStorage about 5.2M
// bytes and keeps a string at one byte a character only while all of it is Latin-1. One
// curly apostrophe or emoji in a name makes it two bytes for the whole save, which halves
// how many seasons fit. So text with such a character is stored as plain ASCII, with the
// JSON escape (\u2019) in place of the character: JSON.parse reads the same value back.

const PAST_LATIN1 = /[^\u0000-\u00ff]/;
const PAST_ASCII = /[^\u0000-\u007f]/g;

/** JSON.stringify for storage. The bytes are JSON.stringify's own unless a character needs escaping. */
export function saveJson(value: unknown): string {
  const text = JSON.stringify(value);
  if (!PAST_LATIN1.test(text)) return text;
  const ascii = text.replace(PAST_ASCII, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
  // Safari's replace() returns a two-byte string even when every character left is ASCII.
  // Decoding the bytes makes a new one-byte string.
  return new TextDecoder().decode(new TextEncoder().encode(ascii));
}
