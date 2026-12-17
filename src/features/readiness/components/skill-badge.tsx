import { toneSoft } from '@/components/ui/tone';
import { cn } from '@/lib/cn';
import type { SkillRole } from '../lib/rank-skills';
import { getRoleTone } from '../lib/role-style';
import { SKILL_ICONS } from '../lib/skill-icons';
import type { SkillId } from '../types';

type SkillBadgeProps = {
  id: SkillId;
  role?: SkillRole;
  size?: 'md' | 'lg';
};

export function SkillBadge({ id, role = null, size = 'md' }: SkillBadgeProps) {
  const Icon = SKILL_ICONS[id];

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center hexagon',
        toneSoft[getRoleTone(role)],
        size === 'md' ? 'size-12' : 'size-16',
      )}
    >
      <Icon className={size === 'md' ? 'size-5' : 'size-7'} />
    </span>
  );
}
