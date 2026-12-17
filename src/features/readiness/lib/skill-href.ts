import type { Route } from 'next';
import type { SkillId } from '../types';
import { toSkillSlug } from './skill-slug';

export function getSkillHref(id: SkillId): Route {
  return `/skills/${toSkillSlug(id)}` as Route;
}
