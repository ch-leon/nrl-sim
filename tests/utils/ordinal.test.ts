import { describe, expect, it } from 'vitest';
import { ordinal } from '../../src/utils/ordinal';

describe('ordinal', () => {
  it('suffixes places the English way', () => {
    expect([1, 2, 3, 4, 11, 12, 13, 14, 16, 21, 22, 23, 101, 111, 112, 113, 121].map(ordinal))
      .toEqual(['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '14th', '16th', '21st', '22nd', '23rd', '101st', '111th', '112th', '113th', '121st']);
  });

  it('writes 0 as "0th" and keeps a minus sign', () => {
    expect(ordinal(0)).toBe('0th');
    expect([-1, -2, -3, -11, -21].map(ordinal)).toEqual(['-1st', '-2nd', '-3rd', '-11th', '-21st']);
  });
});
