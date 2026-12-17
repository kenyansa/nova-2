'use client';

import { useState } from 'react';
import { ChoiceGroup } from '@/components/ui/choice-group';
import type { Skill, SkillId } from '@/features/readiness/types';
import { useCompletedActivities } from '../hooks/use-completed-activities';
import { estimateScore } from '../lib/estimate-score';
import type { Activity } from '../types';
import { ActivityList } from './activity-list';
import { PlanSummary } from './plan-summary';

type PlanViewProps = {
  score: number;
  skills: readonly Skill[];
  /** In recommended order. */
  activities: readonly Activity[];
  skillNames: Record<string, string>;
};

export function PlanView({ score, skills, activities, skillNames }: PlanViewProps) {
  const [filter, setFilter] = useState<SkillId | 'all'>('all');
  const { completedIds } = useCompletedActivities();

  const visible = activities.filter(({ skillId }) => filter === 'all' || skillId === filter);
  const doneCount = activities.filter(({ id }) => completedIds.has(id)).length;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[19rem_1fr] lg:gap-8">
      <PlanSummary
        score={score}
        estimate={estimateScore(skills, activities, completedIds)}
        doneCount={doneCount}
        totalCount={activities.length}
      />

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="sr-only">
          Steps
        </h2>
        <div className="mb-5">
          <ChoiceGroup
            legend="Show steps for"
            variant="chips"
            options={[
              { value: 'all', label: 'All' },
              ...skills.map(({ id, name }) => ({ value: id, label: name })),
            ]}
            value={filter}
            onChange={setFilter}
          />
        </div>
        <ActivityList activities={visible} skillNames={skillNames} />
      </section>
    </div>
  );
}
