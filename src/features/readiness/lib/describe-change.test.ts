import { describe, expect, it } from 'vitest';
import { describeChange } from './describe-change';

describe('describeChange', () => {
  it.each([
    [5, 'Up 5 points since Term 2'],
    [1, 'Up 1 point since Term 2'],
    [0, 'No change since Term 2'],
    [-3, 'Down 3 points since Term 2'],
  ])('describes a change of %i', (change, expected) => {
    expect(describeChange(change, 'Term 2')).toBe(expected);
  });

  it('handles the first check-in', () => {
    expect(describeChange(null, null)).toBe('This is your first check-in');
  });
});
