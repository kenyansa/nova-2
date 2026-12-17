import type { Skill } from '@/features/readiness/types';
import type { Activity } from '../types';

/**
 * Puts the most useful activities first: those for the lowest skill,
 * then for the lowest topic within that skill.
 */
export function recommendActivities(
  activities: readonly Activity[],
  skills: readonly Skill[],
): Activity[] {
  const skillScores = new Map(skills.map(({ id, score }) => [id, score]));
  const topicScores = new Map(
    skills.flatMap(({ topics }) => topics.map(({ id, score }) => [id, score] as const)),
  );

  return activities
    .filter(({ skillId }) => skillScores.has(skillId))
    .toSorted(
      (a, b) =>
        (skillScores.get(a.skillId) ?? 0) - (skillScores.get(b.skillId) ?? 0) ||
        a.skillId.localeCompare(b.skillId) ||
        (topicScores.get(a.topicId) ?? 100) - (topicScores.get(b.topicId) ?? 100),
    );
}
