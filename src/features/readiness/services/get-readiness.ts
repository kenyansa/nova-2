import readinessJson from '../data/readiness.json';
import skillsJson from '../data/skills.json';
import { buildReadiness } from '../lib/build-readiness';
import type { Readiness } from '../types';
import { readinessResponseSchema, skillCatalogueSchema } from './readiness-schema';

/**
 * The boundary with the readiness service.
 * To use a real API, replace the JSON imports with `fetch`. Nothing else changes.
 */
export async function getReadiness(): Promise<Readiness> {
  const response = readinessResponseSchema.parse(readinessJson);
  const catalogue = skillCatalogueSchema.parse(skillsJson);

  return buildReadiness(response, catalogue);
}
