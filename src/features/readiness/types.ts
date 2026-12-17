import type { Band } from './lib/bands';

/** Matches the keys in the readiness service response. */
export const SKILL_IDS = ['academics', 'career_skills', 'life_skills', 'entrepreneurship'] as const;

export type SkillId = (typeof SKILL_IDS)[number];

export type SkillScores = Record<SkillId, number>;

export type Learner = {
  id: string;
  firstName: string;
  lastName: string;
  grade: number;
};

export type Topic = {
  id: string;
  name: string;
  score: number;
};

export type TermScore = {
  term: string;
  score: number;
};

export type Skill = {
  id: SkillId;
  name: string;
  description: string;
  whyItMatters: string;
  score: number;
  band: Band;
  /** Points gained or lost since the previous check-in. Null on the first one. */
  change: number | null;
  topics: Topic[];
  /** Oldest first. The last entry is the current score. */
  history: TermScore[];
};

/** Everything the screens need, worked out from the service response. */
export type Readiness = {
  learner: Learner;
  term: string;
  previousTerm: string | null;
  score: number;
  band: Band;
  change: number | null;
  skills: Skill[];
};
