import { z } from 'zod';
import { SKILL_IDS } from '../types';

const score = z.number().min(0).max(100);

export const readinessResponseSchema = z.object({
  learner: z.object({
    id: z.string().min(1),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    grade: z.number().int().min(7).max(12),
  }),
  checkIns: z
    .array(
      z.object({
        term: z.string().min(1),
        scores: z.record(z.enum(SKILL_IDS), score),
      }),
    )
    .min(1),
  topicScores: z.record(z.string(), score),
});

export const skillCatalogueSchema = z.array(
  z.object({
    id: z.enum(SKILL_IDS),
    name: z.string().min(1),
    description: z.string().min(1),
    whyItMatters: z.string().min(1),
    topics: z.array(z.object({ id: z.string().min(1), name: z.string().min(1) })).min(1),
  }),
);

export type ReadinessResponse = z.infer<typeof readinessResponseSchema>;
export type SkillCatalogue = z.infer<typeof skillCatalogueSchema>;
