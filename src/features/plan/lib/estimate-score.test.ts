import { describe, expect, it } from 'vitest';
import { getReadiness } from '@/features/readiness/services/get-readiness';
import { buildSkill } from '@/test/build-skill';
import { getActivities } from '../services/get-activities';
import { estimateScore } from './estimate-score';

describe('estimateScore', () => {
  it('matches the current score when nothing is done', async () => {
    const { skills, score } = await getReadiness();

    expect(estimateScore(skills, await getActivities(), new Set())).toBe(score);
  });

  it('adds points to the right skill and averages again', async () => {
    const { skills } = await getReadiness();
    const done = new Set(['pitch-in-60-seconds', 'ask-five-people']);

    // Entrepreneurship goes from 50 to 58, so the average goes from 65 to 67.
    expect(estimateScore(skills, await getActivities(), done)).toBe(67);
  });

  it('never takes a skill past 100', async () => {
    const skills = [buildSkill({ score: 99 })];

    expect(estimateScore(skills, await getActivities(), new Set(['timed-past-paper']))).toBe(100);
  });

  it('ignores ids it does not know', async () => {
    const { skills, score } = await getReadiness();

    expect(estimateScore(skills, await getActivities(), new Set(['gone']))).toBe(score);
  });
});
