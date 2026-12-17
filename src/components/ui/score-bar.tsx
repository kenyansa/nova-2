import { cn } from '@/lib/cn';
import { toneFill, type Tone } from './tone';

type ScoreBarProps = {
  score: number;
  tone?: Tone;
  size?: 'sm' | 'md';
};

/**
 * A bar on a fixed 0–100 scale, so bars can be compared with each other.
 * Hidden from assistive technology: always show the number as text beside it.
 */
export function ScoreBar({ score, tone = 'neutral', size = 'md' }: ScoreBarProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('w-full overflow-hidden rounded-full bg-track', size === 'md' ? 'h-3' : 'h-2')}
    >
      <div
        className={cn(
          'h-full origin-left animate-fill-bar rounded-l-full rounded-r-sm',
          toneFill[tone],
        )}
        style={{ width: `${score}%` }}
      />
    </div>
  );
}
