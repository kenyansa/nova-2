/** Puts a change in score into words, such as "Up 5 points since Term 2". */
export function describeChange(change: number | null, since: string | null): string {
  if (change === null || since === null) {
    return 'This is your first check-in';
  }

  if (change === 0) {
    return `No change since ${since}`;
  }

  const size = Math.abs(change);

  return `${change > 0 ? 'Up' : 'Down'} ${size} ${size === 1 ? 'point' : 'points'} since ${since}`;
}
