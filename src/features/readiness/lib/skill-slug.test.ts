import { describe, expect, it } from 'vitest';
import { SKILL_IDS } from '../types';
import { fromSkillSlug, toSkillSlug } from './skill-slug';

describe('skill slugs', () => {
  it('uses hyphens in URLs', () => {
    expect(toSkillSlug('career_skills')).toBe('career-skills');
  });

  it.each(SKILL_IDS)('converts %s both ways', (id) => {
    expect(fromSkillSlug(toSkillSlug(id))).toBe(id);
  });

  it('does not recognise unknown slugs', () => {
    expect(fromSkillSlug('cooking')).toBeUndefined();
  });
});
