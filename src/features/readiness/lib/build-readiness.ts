import type { ReadinessResponse, SkillCatalogue } from '../services/readiness-schema';
import { SKILL_IDS, type Readiness, type Skill, type SkillScores } from '../types';
import { getBand } from './bands';

/** The plain average of the skill scores, rounded to a whole number. */
export function getOverallScore(scores: SkillScores): number {
  const total = SKILL_IDS.reduce((sum, id) => sum + scores[id], 0);

  return Math.round(total / SKILL_IDS.length);
}

/** Turns the raw service response into what the screens show. */
export function buildReadiness(
  { learner, checkIns, topicScores }: ReadinessResponse,
  catalogue: SkillCatalogue,
): Readiness {
  const current = checkIns.at(-1);
  const previous = checkIns.at(-2);

  if (!current) {
    throw new Error('Readiness needs at least one check-in');
  }

  const skills = catalogue.map((entry): Skill => {
    const score = current.scores[entry.id];

    return {
      ...entry,
      score,
      band: getBand(score),
      change: previous ? score - previous.scores[entry.id] : null,
      topics: entry.topics.map((topic) => {
        const topicScore = topicScores[topic.id];

        if (topicScore === undefined) {
          throw new Error(`No score for topic "${topic.id}"`);
        }

        return { ...topic, score: topicScore };
      }),
      history: checkIns.map(({ term, scores }) => ({ term, score: scores[entry.id] })),
    };
  });

  const score = getOverallScore(current.scores);

  return {
    learner,
    term: current.term,
    previousTerm: previous?.term ?? null,
    score,
    band: getBand(score),
    change: previous ? score - getOverallScore(previous.scores) : null,
    skills,
  };
}
