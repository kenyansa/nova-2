import { describe, expect, it } from 'vitest';
import { buildSkill } from '@/test/build-skill';
import { getHighlights, getSkillRole, sortSkills } from './rank-skills';

const academics = buildSkill({ score: 80 });
const career = buildSkill({ id: 'career_skills', score: 60 });
const entrepreneurship = buildSkill({ id: 'entrepreneurship', score: 50 });
const skills = [academics, entrepreneurship, career];

describe('sortSkills', () => {
  it('sorts both ways without changing the original', () => {
    expect(sortSkills(skills, 'focus')).toEqual([entrepreneurship, career, academics]);
    expect(sortSkills(skills, 'strongest')).toEqual([academics, career, entrepreneurship]);
    expect(skills).toEqual([academics, entrepreneurship, career]);
  });
});

describe('getHighlights', () => {
  it('finds the strongest and focus skills', () => {
    const highlights = getHighlights(skills);

    expect(getSkillRole('academics', highlights)).toBe('strongest');
    expect(getSkillRole('entrepreneurship', highlights)).toBe('focus');
    expect(getSkillRole('career_skills', highlights)).toBeNull();
  });

  it('has no highlights when every score is equal', () => {
    expect(getHighlights(skills.map((skill) => ({ ...skill, score: 60 })))).toBeNull();
    expect(getHighlights([])).toBeNull();
  });
});
