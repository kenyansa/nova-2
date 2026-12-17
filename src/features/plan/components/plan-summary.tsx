import { HexagonMeter } from '@/components/ui/hexagon-meter';

type PlanSummaryProps = {
  score: number;
  estimate: number;
  doneCount: number;
  totalCount: number;
};

/** Shows how completed steps could move the score, without changing the score itself. */
export function PlanSummary({ score, estimate, doneCount, totalCount }: PlanSummaryProps) {
  return (
    <section
      aria-labelledby="plan-summary-heading"
      className="flex items-center gap-5 rounded-panel bg-navy p-5 text-white sm:p-7 lg:sticky lg:top-24 lg:flex-col lg:items-stretch"
    >
      <HexagonMeter
        score={score}
        estimate={estimate}
        className="w-28 shrink-0 lg:mx-auto lg:w-48 max-lg:[&_p]:scale-75"
      />
      <div role="status">
        <h2 id="plan-summary-heading" className="text-lg leading-snug font-extrabold">
          {doneCount} of {totalCount} steps done
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-on-navy-soft">
          {estimate > score ? (
            <>
              At your next check-in, your readiness could go from {score} to about{' '}
              <strong className="text-white">{estimate}</strong>. This is an estimate.
            </>
          ) : (
            'Mark a step as done to see how it could move your readiness.'
          )}
        </p>
      </div>
    </section>
  );
}
