import { toneFill, type Tone } from '@/components/ui/tone';
import { cn } from '@/lib/cn';
import type { TermScore } from '../types';

type TermHistoryProps = {
  history: readonly TermScore[];
  tone?: Tone;
};

/** One column per term. Only the current term is coloured. */
export function TermHistory({ history, tone = 'neutral' }: TermHistoryProps) {
  return (
    <ol className="flex h-48 gap-4 sm:gap-8">
      {history.map(({ term, score }, index) => {
        const isCurrent = index === history.length - 1;

        return (
          <li key={term} className="flex flex-1 flex-col items-center gap-2">
            <span className="order-last text-sm font-medium text-ink-soft">
              {term}
              <span className="sr-only">: </span>
            </span>
            <span className="flex w-full flex-1 flex-col items-center justify-end border-b border-line">
              <span
                className={cn(
                  'mb-1.5 font-bold tabular-nums',
                  isCurrent ? 'text-navy' : 'text-ink-soft',
                )}
              >
                {score}
              </span>
              {/* The column area is 8rem tall, so the number always fits above it. */}
              <span
                aria-hidden="true"
                className={cn('w-10 rounded-t-sm', isCurrent ? toneFill[tone] : 'bg-on-navy-soft')}
                style={{ height: `${(score / 100) * 8}rem` }}
              />
            </span>
          </li>
        );
      })}
    </ol>
  );
}
