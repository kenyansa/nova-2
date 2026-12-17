import { describe, expect, it } from 'vitest';
import { getReadiness } from '@/features/readiness/services/get-readiness';
import { buildSkill } from '@/test/build-skill';
import { getActivities } from '../services/get-activities';
import { recommendActivities } from './recommend-activities';

describe('recommendActivities', () => {
  it('starts with the weakest topic in the focus skill', async () => {
    const { skills } = await getReadiness();
    const [first, second] = recommendActivities(await getActivities(), skills);

    expect(first?.id).toBe('pitch-in-60-seconds');
    expect(second?.id).toBe('ask-five-people');
  });

  it('follows the scores when they change', async () => {
    const activities = await getActivities();
    const skills = [buildSkill({ score: 20 }), buildSkill({ id: 'entrepreneurship', score: 90 })];

    expect(recommendActivities(activities, skills)[0]?.skillId).toBe('academics');
  });
});

describe('the mock activities', () => {
  it('only point to topics that exist, and cover every skill', async () => {
    const { skills } = await getReadiness();
    const activities = await getActivities();

    for (const { id, skillId, topicId } of activities) {
      const topics = skills.find((skill) => skill.id === skillId)?.topics ?? [];
      expect(
        topics.map((topic) => topic.id),
        id,
      ).toContain(topicId);
    }

    expect(new Set(activities.map(({ skillId }) => skillId)).size).toBe(skills.length);
    expect(new Set(activities.map(({ id }) => id)).size).toBe(activities.length);
  });
});
