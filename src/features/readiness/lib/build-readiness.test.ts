import { describe, expect, it } from 'vitest';
import { getReadiness } from '../services/get-readiness';
import { buildReadiness, getOverallScore } from './build-readiness';

const scores = { academics: 80, career_skills: 60, life_skills: 70, entrepreneurship: 50 };

const response = {
  learner: { id: '1', firstName: 'Amani', lastName: 'Kariuki', grade: 11 },
  checkIns: [{ term: 'Term 1', scores }],
  topicScores: { subject_grades: 80 },
};

const catalogue = [
  {
    id: 'academics' as const,
    name: 'Academics',
    description: 'Description',
    whyItMatters: 'Reason',
    topics: [{ id: 'subject_grades', name: 'Subject grades' }],
  },
];

describe('getOverallScore', () => {
  it('averages the skill scores from the brief', () => {
    expect(getOverallScore(scores)).toBe(65);
  });

  it('rounds to a whole number', () => {
    expect(getOverallScore({ ...scores, academics: 83 })).toBe(66);
  });
});

describe('buildReadiness', () => {
  it('has no change to report on the first check-in', () => {
    const readiness = buildReadiness(response, catalogue);

    expect(readiness.change).toBeNull();
    expect(readiness.previousTerm).toBeNull();
    expect(readiness.skills[0]?.change).toBeNull();
  });

  it('reports change against the previous check-in', () => {
    const earlier = { term: 'Term 0', scores: { ...scores, academics: 72 } };
    const readiness = buildReadiness(
      { ...response, checkIns: [earlier, ...response.checkIns] },
      catalogue,
    );

    expect(readiness.change).toBe(2);
    expect(readiness.skills[0]?.change).toBe(8);
  });

  it('fails loudly when a topic has no score', () => {
    expect(() => buildReadiness({ ...response, topicScores: {} }, catalogue)).toThrow(
      /subject_grades/,
    );
  });
});

describe('the mock data', () => {
  it('passes validation, with topic scores that average to each skill score', async () => {
    const { skills, score } = await getReadiness();

    expect(score).toBe(65);

    for (const skill of skills) {
      const total = skill.topics.reduce((sum, topic) => sum + topic.score, 0);
      expect(Math.round(total / skill.topics.length), skill.name).toBe(skill.score);
    }
  });
});
