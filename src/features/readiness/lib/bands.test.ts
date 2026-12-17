import { describe, expect, it } from 'vitest';
import { BANDS, getBand } from './bands';

describe('getBand', () => {
  it.each([
    [0, 'starting'],
    [39, 'starting'],
    [40, 'building'],
    [59, 'building'],
    [60, 'on_track'],
    [79, 'on_track'],
    [80, 'strong'],
    [100, 'strong'],
  ])('puts %i in the %s band', (score, expected) => {
    expect(getBand(score).id).toBe(expected);
  });

  it('rejects a negative score', () => {
    expect(() => getBand(-1)).toThrow(RangeError);
  });

  it('covers 0 to 100 with no gaps', () => {
    expect(BANDS[0]?.min).toBe(0);
    expect(BANDS.at(-1)?.max).toBe(100);

    BANDS.slice(1).forEach((band, index) => {
      expect(band.min).toBe((BANDS[index]?.max ?? NaN) + 1);
    });
  });
});
