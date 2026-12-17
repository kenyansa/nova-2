import type { Tone } from '@/components/ui/tone';
import type { SkillRole } from './rank-skills';

export function getRoleTone(role: SkillRole): Tone {
  if (role === 'strongest') return 'strength';
  if (role === 'focus') return 'focus';
  return 'neutral';
}

export function getRoleLabel(role: SkillRole): string | null {
  if (role === 'strongest') return 'Strongest';
  if (role === 'focus') return 'Focus next';
  return null;
}
