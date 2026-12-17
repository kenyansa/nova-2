import { z } from 'zod';
import { SKILL_IDS } from '@/features/readiness/types';
import activitiesJson from '../data/activities.json';
import { ACTIVITY_FORMATS, type Activity } from '../types';

const activitiesSchema = z.array(
  z.object({
    id: z.string().min(1),
    skillId: z.enum(SKILL_IDS),
    topicId: z.string().min(1),
    title: z.string().min(1),
    format: z.enum(ACTIVITY_FORMATS),
    minutes: z.number().int().positive(),
    points: z.number().int().positive(),
    steps: z.array(z.string().min(1)).min(1),
  }),
);

/** The boundary with the activities service. Replace the JSON import with `fetch` to go live. */
export async function getActivities(): Promise<Activity[]> {
  return activitiesSchema.parse(activitiesJson);
}
