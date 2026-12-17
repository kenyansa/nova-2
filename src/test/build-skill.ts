import { getBand } from '@/features/readiness/lib/bands';
import type { Skill } from '@/features/readiness/types';

/** A valid skill for tests. Pass only what the test cares about. */
export function buildSkill({ score = 60, ...overrides }: Partial<Skill> = {}): Skill {
  return {
    id: 'academics',
    name: 'Academics',
    description: 'Description',
    whyItMatters: 'Reason',
    score,
    band: getBand(score),
    change: null,
    topics: [],
    history: [{ term: 'Term 1', score }],
    ...overrides,
  };
}
