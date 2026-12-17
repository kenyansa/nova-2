import { cn } from '@/lib/cn';

const HEXAGON_PATH = 'M100 14 L174.5 57 L174.5 143 L100 186 L25.5 143 L25.5 57 Z';

type HexagonMeterProps = {
  score: number;
  /** Draws a lighter section beyond the score, up to this value. */
  estimate?: number;
  className?: string;
};

/**
 * The overall score as a hexagon that fills clockwise from the top.
 * Designed for navy surfaces.
 */
export function HexagonMeter({ score, estimate, className }: HexagonMeterProps) {
  return (
    <div className={cn('relative aspect-square', className)}>
      <svg viewBox="0 0 200 200" className="size-full" aria-hidden="true">
        <g fill="none" strokeWidth="15" strokeLinejoin="round">
          <path d={HEXAGON_PATH} className="stroke-navy-line" />
          {estimate !== undefined && estimate > score && (
            <path
              d={HEXAGON_PATH}
              pathLength="100"
              strokeDasharray={`${estimate} 100`}
              className="stroke-white transition-[stroke-dasharray] duration-500"
            />
          )}
          <path
            d={HEXAGON_PATH}
            pathLength="100"
            strokeDasharray={`${score} 100`}
            className="animate-fill-hexagon stroke-sun"
          />
        </g>
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="text-5xl leading-none font-extrabold tracking-tight tabular-nums">
          {score}
        </span>
        <span className="mt-1 text-xs font-semibold text-on-navy-soft">out of 100</span>
      </p>
    </div>
  );
}
