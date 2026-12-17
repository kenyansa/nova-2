import type { Skill } from '../types';

/** Skill names by id, for components that only need the label. */
export function getSkillNames(skills: readonly Skill[]): Record<string, string> {
  return Object.fromEntries(skills.map(({ id, name }) => [id, name]));
}
