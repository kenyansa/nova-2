'use client';

import Link from 'next/link';
import { ButtonLink } from '@/components/ui/button-link';
import { Panel } from '@/components/ui/panel';
import { useCompletedActivities } from '../hooks/use-completed-activities';
import { getActivityHref } from '../lib/activity-href';
import type { Activity } from '../types';

const VISIBLE_STEPS = 3;

type MoreStepsProps = {
  /** In recommended order. */
  activities: readonly Activity[];
  skillNames: Record<string, string>;
};

/** What comes after the main next step, which the overview already shows. */
export function MoreSteps({ activities, skillNames }: MoreStepsProps) {
  const { completedIds } = useCompletedActivities();
  const steps = activities.filter(({ id }) => !completedIds.has(id)).slice(1, VISIBLE_STEPS + 1);

  if (steps.length === 0) {
    return null;
  }

  return (
    <Panel aria-labelledby="more-steps-heading">
      <h2 id="more-steps-heading" className="text-xl font-extrabold tracking-tight text-navy">
        After that
      </h2>
      <ul className="mt-2 divide-y divide-line">
        {steps.map(({ id, title, minutes, skillId }) => (
          <li key={id}>
            <Link href={getActivityHref(id)} className="group block rounded-lg py-3.5">
              <span className="block font-semibold text-navy group-hover:underline">{title}</span>
              <span className="mt-0.5 block text-sm text-ink-soft">
                {skillNames[skillId]}, {minutes} minutes
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href="/plan" variant="outline" className="mt-3 w-full">
        See my full plan
      </ButtonLink>
    </Panel>
  );
}
