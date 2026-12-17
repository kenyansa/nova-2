import type { Skill } from '@/features/readiness/types';
import type { Activity } from '../types';

/**
 * Estimates the overall score at the next check-in if the completed activities
 * add their points. The real score only changes when the readiness service says so.
 */
export function estimateScore(
  skills: readonly Skill[],
  activities: readonly Activity[],
  completedIds: ReadonlySet<string>,
): number {
  if (skills.length === 0) {
    return 0;
  }

  const total = skills.reduce((sum, skill) => {
    const gained = activities
      .filter(({ id, skillId }) => skillId === skill.id && completedIds.has(id))
      .reduce((points, activity) => points + activity.points, 0);

    return sum + Math.min(100, skill.score + gained);
  }, 0);

  return Math.round(total / skills.length);
}
