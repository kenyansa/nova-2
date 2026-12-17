import type { SkillId } from '@/features/readiness/types';

export const ACTIVITY_FORMATS = ['online', 'coach', 'in_person'] as const;

export type ActivityFormat = (typeof ACTIVITY_FORMATS)[number];

export type Activity = {
  id: string;
  skillId: SkillId;
  topicId: string;
  title: string;
  format: ActivityFormat;
  minutes: number;
  /** Estimated points this adds to its skill at the next check-in. */
  points: number;
  steps: string[];
};
