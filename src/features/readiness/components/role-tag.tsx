import { Tag } from '@/components/ui/tag';
import type { SkillRole } from '../lib/rank-skills';
import { getRoleLabel, getRoleTone } from '../lib/role-style';

/** Marks the strongest skill and the one to focus on. Shows nothing for the rest. */
export function RoleTag({ role }: { role: SkillRole }) {
  const label = getRoleLabel(role);

  return label ? <Tag tone={getRoleTone(role)}>{label}</Tag> : null;
}
