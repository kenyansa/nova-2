import type { Skill, SkillId } from '../types';

export type SkillOrder = 'focus' | 'strongest';

/** Returns a new list. Skills with equal scores keep their original order. */
export function sortSkills(skills: readonly Skill[], order: SkillOrder): Skill[] {
  return skills.toSorted((a, b) => (order === 'focus' ? a.score - b.score : b.score - a.score));
}

export type Highlights = {
  strongest: Skill;
  focus: Skill;
};

/** The highest and lowest skills, or null when no skill stands out. */
export function getHighlights(skills: readonly Skill[]): Highlights | null {
  const strongest = sortSkills(skills, 'strongest')[0];
  const focus = sortSkills(skills, 'focus')[0];

  if (!strongest || !focus || strongest.score === focus.score) {
    return null;
  }

  return { strongest, focus };
}

export type SkillRole = 'strongest' | 'focus' | null;

export function getSkillRole(id: SkillId, highlights: Highlights | null): SkillRole {
  if (id === highlights?.strongest.id) return 'strongest';
  if (id === highlights?.focus.id) return 'focus';
  return null;
}
