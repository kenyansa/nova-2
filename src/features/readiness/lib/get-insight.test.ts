import { describe, expect, it } from 'vitest';
import { buildSkill } from '@/test/build-skill';
import { getInsight } from './get-insight';

const withScores = (academics: number, entrepreneurship: number) => [
  buildSkill({ score: academics }),
  buildSkill({ id: 'entrepreneurship', name: 'Entrepreneurship', score: entrepreneurship }),
];

describe('getInsight', () => {
  it('returns nothing when there are no skills', () => {
    expect(getInsight([])).toBeNull();
  });

  it('names the strongest skill and the one to focus on', () => {
    const insight = getInsight(withScores(80, 50));

    expect(insight?.kind).toBe('focus');
    expect(insight?.message).toContain('strongest in academics');
    expect(insight?.message).toContain('Focus next on entrepreneurship');
  });

  it('treats skills within 10 points as balanced', () => {
    expect(getInsight(withScores(60, 50))?.kind).toBe('balanced');
    expect(getInsight(withScores(61, 50))?.kind).toBe('focus');
  });

  it('does not push a focus area when everything is strong', () => {
    expect(getInsight(withScores(98, 80))?.kind).toBe('all_strong');
  });

  it('finds the skill that improved most', () => {
    const [academics, entrepreneurship] = withScores(80, 50);
    const insight = getInsight([
      { ...academics!, change: 4 },
      { ...entrepreneurship!, change: 8 },
    ]);

    expect(insight?.mostImproved?.id).toBe('entrepreneurship');
  });

  it('does not celebrate an improvement that did not happen', () => {
    const skills = withScores(80, 50).map((skill) => ({ ...skill, change: -2 }));

    expect(getInsight(skills)?.mostImproved).toBeNull();
  });
});
