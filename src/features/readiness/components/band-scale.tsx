import { cn } from '@/lib/cn';
import { BANDS, getBand } from '../lib/bands';

/** All the bands, with the learner's own one marked. */
export function BandScale({ score }: { score: number }) {
  const current = getBand(score);

  return (
    <ol className="grid gap-2 sm:grid-cols-4">
      {BANDS.map((band) => {
        const isCurrent = band.id === current.id;

        return (
          <li
            key={band.id}
            aria-current={isCurrent ? 'true' : undefined}
            className={cn(
              'rounded-xl border p-4',
              isCurrent ? 'border-navy bg-navy text-white' : 'border-line bg-surface',
            )}
          >
            <p className="flex items-baseline justify-between gap-2 sm:block">
              <span className="font-bold sm:block">{band.label}</span>
              <span
                className={cn(
                  'text-sm font-medium tabular-nums',
                  isCurrent ? 'text-on-navy-soft' : 'text-ink-soft',
                )}
              >
                {band.min} to {band.max}
              </span>
            </p>
            {isCurrent && <p className="mt-2 text-sm font-bold text-sun">You are here: {score}</p>}
          </li>
        );
      })}
    </ol>
  );
}
