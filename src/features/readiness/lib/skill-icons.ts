import { BookOpen, BriefcaseBusiness, Compass, Lightbulb, type LucideIcon } from 'lucide-react';
import type { SkillId } from '../types';

export const SKILL_ICONS: Record<SkillId, LucideIcon> = {
  academics: BookOpen,
  career_skills: BriefcaseBusiness,
  life_skills: Compass,
  entrepreneurship: Lightbulb,
};
