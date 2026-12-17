import { SKILL_IDS, type SkillId } from '../types';

/** `career_skills` in data becomes `career-skills` in URLs. */
export function toSkillSlug(id: SkillId): string {
  return id.replaceAll('_', '-');
}

export function fromSkillSlug(slug: string): SkillId | undefined {
  return SKILL_IDS.find((id) => toSkillSlug(id) === slug);
}
