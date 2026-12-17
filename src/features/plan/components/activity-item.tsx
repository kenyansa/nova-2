'use client';

import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { FORMAT_LABELS } from '../lib/activity-format';
import type { Activity } from '../types';

type ActivityItemProps = {
  activity: Activity;
  skillName: string;
  isDone: boolean;
  onToggle: (id: string) => void;
};

export function ActivityItem({ activity, skillName, isDone, onToggle }: ActivityItemProps) {
  const { id, title, format, minutes, points, steps } = activity;

  return (
    <li className="flex items-start gap-2 rounded-panel border border-line bg-surface p-3 sm:p-4">
      <label className="relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full has-focus-visible:outline-3 has-focus-visible:outline-neutral">
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggle(id)}
          aria-label={`Mark “${title}” as done`}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-full border-2 border-ink-soft text-transparent transition-colors peer-checked:border-strength peer-checked:bg-strength peer-checked:text-white"
        >
          <Check className="size-4" strokeWidth={3.5} />
        </span>
      </label>

      <details id={id} className="group min-w-0 flex-1">
        <summary className="flex min-h-11 list-none items-start justify-between gap-3 rounded-lg py-1.5 [&::-webkit-details-marker]:hidden">
          <span>
            <span
              className={cn('block leading-snug font-bold', isDone ? 'text-ink-soft' : 'text-navy')}
            >
              {title}
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
              {skillName}, {minutes} minutes
            </span>
          </span>
          <ChevronDown
            className="mt-0.5 size-5 shrink-0 text-ink-soft transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>

        <div className="pt-3 pb-2">
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed marker:font-bold marker:text-neutral-ink">
            {steps.map((step) => (
              <li key={step} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-soft">
            {FORMAT_LABELS[format]}. Could add about {points} points to your{' '}
            {skillName.toLowerCase()} score.
          </p>
        </div>
      </details>
    </li>
  );
}
