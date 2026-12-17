/**
 * Colour has one meaning across the app:
 * strength is the strongest area, focus is the area to work on next,
 * and neutral is everything else.
 */
export type Tone = 'strength' | 'focus' | 'neutral';

export const toneFill: Record<Tone, string> = {
  strength: 'bg-strength',
  focus: 'bg-focus',
  neutral: 'bg-neutral',
};

export const toneSoft: Record<Tone, string> = {
  strength: 'bg-strength-soft text-strength-ink',
  focus: 'bg-focus-soft text-focus-ink',
  neutral: 'bg-neutral-soft text-neutral-ink',
};
