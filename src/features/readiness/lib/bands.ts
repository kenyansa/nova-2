export type BandId = 'starting' | 'building' | 'on_track' | 'strong';

export type Band = {
  id: BandId;
  label: string;
  min: number;
  max: number;
  /** Headline for the overall score. */
  headline: string;
  /** What the overall score means. */
  overallMeaning: string;
  /** What the score means for one skill. */
  skillMeaning: string;
};

/** One scale for the overall score and every skill, so learners only learn it once. */
export const BANDS: readonly Band[] = [
  {
    id: 'starting',
    label: 'Starting out',
    min: 0,
    max: 39,
    headline: 'You’re at the start of your journey',
    overallMeaning:
      'Most areas are still new to you, and that is fine. Small, regular steps will move your score quickly from here.',
    skillMeaning: 'This area is still new to you. One small step is enough to get going.',
  },
  {
    id: 'building',
    label: 'Building',
    min: 40,
    max: 59,
    headline: 'You’re building your foundations',
    overallMeaning:
      'You have made a real start on life after school. Regular practice in one or two areas will make the biggest difference.',
    skillMeaning: 'You have the basics. Practice will turn them into something you can rely on.',
  },
  {
    id: 'on_track',
    label: 'On track',
    min: 60,
    max: 79,
    headline: 'You’re on track for life after school',
    overallMeaning:
      'You have solid foundations for university and beyond. Growing one or two areas will help you feel fully ready.',
    skillMeaning: 'You are doing well here. A few focused steps will make this a strength.',
  },
  {
    id: 'strong',
    label: 'Strong',
    min: 80,
    max: 100,
    headline: 'You’re ready for life after school',
    overallMeaning:
      'You are strong across the areas that matter. Keep your habits going and try something that stretches you.',
    skillMeaning: 'This is a real strength. Keep it up, and use it to help you in other areas.',
  },
];

export function getBand(score: number): Band {
  const band = BANDS.findLast(({ min }) => score >= min);

  if (!band) {
    throw new RangeError(`Score must be 0 or more, received ${score}`);
  }

  return band;
}
