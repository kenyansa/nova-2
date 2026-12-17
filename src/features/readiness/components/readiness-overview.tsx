import type { ReactNode } from 'react';
import { HexagonMeter } from '@/components/ui/hexagon-meter';
import { describeChange } from '../lib/describe-change';
import type { Readiness } from '../types';

type ReadinessOverviewProps = {
  readiness: Readiness;
  /** The recommended next step. */
  children: ReactNode;
};

/** The first thing a learner sees: the score, what it means, and what to do next. */
export function ReadinessOverview({ readiness, children }: ReadinessOverviewProps) {
  const { learner, score, band, change, term, previousTerm } = readiness;

  return (
    <section
      aria-labelledby="overview-heading"
      className="-mx-4 bg-navy px-5 py-8 text-white sm:mx-0 sm:mt-6 sm:rounded-panel sm:p-8 lg:p-10"
    >
      <div className="grid items-center gap-7 sm:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr_19rem] lg:gap-10">
        <HexagonMeter score={score} className="mx-auto w-44 sm:w-full" />

        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-on-navy-soft">
            Hi {learner.firstName}, here is your {term} readiness
          </p>
          <h1
            id="overview-heading"
            className="mt-2 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl"
          >
            {band.headline}
          </h1>
          <p className="mt-3 leading-relaxed text-on-navy-soft">{band.overallMeaning}</p>
          <p className="mt-4 font-bold">{describeChange(change, previousTerm)}</p>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">{children}</div>
      </div>
    </section>
  );
}
