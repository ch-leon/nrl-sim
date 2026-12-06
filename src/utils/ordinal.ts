// src/utils/ordinal.ts — how the game writes a place or a count as an ordinal:
// "1st", "2nd", "3rd", "4th", "11th", "12th", "13th", "21st", "111th". The one
// copy, in utils/ so systems/, match/ and ui/ all import it. Don't write a suffix
// table (or a `${n}st` template) anywhere else: tests/ordinalGuard.test.ts fails
// the build on it. Pure.

/** `n` with its English ordinal suffix. Teens take "th" ("11th", not "11st"); a minus sign is kept ("-1st"). */
export function ordinal(n: number): string {
  const abs = Math.abs(n);
  const tens = abs % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  switch (abs % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}
