'use client';

import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button-link';
import { useCompletedActivities } from '../hooks/use-completed-activities';
import { getActivityHref } from '../lib/activity-href';
import type { Activity } from '../types';

type NextStepCalloutProps = {
  /** In recommended order. The first one not yet done is shown. */
  activities: readonly Activity[];
  skillNames: Record<string, string>;
};

export function NextStepCallout({ activities, skillNames }: NextStepCalloutProps) {
  const { completedIds } = useCompletedActivities();
  const next = activities.find(({ id }) => !completedIds.has(id));

  return (
    <div className="rounded-xl bg-navy-deep p-5">
      <h2 className="text-sm font-bold text-sun">Your next step</h2>
      {next ? (
        <>
          <p className="mt-2 text-lg leading-snug font-bold">{next.title}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-on-navy-soft">
            {next.minutes} minutes to build your {skillNames[next.skillId]?.toLowerCase()}.
          </p>
          <ButtonLink href={getActivityHref(next.id)} variant="sun" className="mt-4 w-full">
            See how to do it
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </>
      ) : (
        <>
          <p className="mt-2 text-lg leading-snug font-bold">You’ve done every step</p>
          <p className="mt-1.5 text-sm leading-relaxed text-on-navy-soft">
            Great work. Your score updates at your next check-in.
          </p>
          <ButtonLink href="/plan" variant="sun" className="mt-4 w-full">
            Look back at your plan
          </ButtonLink>
        </>
      )}
    </div>
  );
}
