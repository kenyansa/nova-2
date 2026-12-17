import type { Skill } from '../types';
import { getHighlights, sortSkills, type Highlights } from './rank-skills';

/** Skills this close together count as balanced. */
const BALANCED_SPREAD = 10;

/** The score where a skill counts as strong. */
const STRONG_SCORE = 80;

export type Insight = {
  kind: 'all_strong' | 'balanced' | 'focus';
  message: string;
  highlights: Highlights | null;
  /** The skill that grew most since the last check-in, if any grew. */
  mostImproved: Skill | null;
};

function getMostImproved(skills: readonly Skill[]): Skill | null {
  const best = skills.toSorted((a, b) => (b.change ?? 0) - (a.change ?? 0))[0];

  return best?.change && best.change > 0 ? best : null;
}

/** Simple client-side rules that turn scores into one clear message. */
export function getInsight(skills: readonly Skill[]): Insight | null {
  const highest = sortSkills(skills, 'strongest')[0];
  const lowest = sortSkills(skills, 'focus')[0];

  if (!highest || !lowest) {
    return null;
  }

  const highlights = getHighlights(skills);
  const mostImproved = getMostImproved(skills);

  if (lowest.score >= STRONG_SCORE) {
    return {
      kind: 'all_strong',
      message: 'You’re strong in every area. Keep your habits going, and help a friend grow too.',
      highlights,
      mostImproved,
    };
  }

  if (highest.score - lowest.score <= BALANCED_SPREAD) {
    return {
      kind: 'balanced',
      message:
        'You’re building across all your areas. Steady practice in each one will strengthen your progress.',
      highlights,
      mostImproved,
    };
  }

  return {
    kind: 'focus',
    message: `You’re strongest in ${highest.name.toLowerCase()}. Focus next on ${lowest.name.toLowerCase()}, where you have the most room to grow.`,
    highlights,
    mostImproved,
  };
}
