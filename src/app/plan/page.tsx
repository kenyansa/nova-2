import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { PlanView } from '@/features/plan/components/plan-view';
import { recommendActivities } from '@/features/plan/lib/recommend-activities';
import { getActivities } from '@/features/plan/services/get-activities';
import { getSkillNames } from '@/features/readiness/lib/get-skill-names';
import { getReadiness } from '@/features/readiness/services/get-readiness';

export const metadata: Metadata = { title: 'My plan' };

export default async function PlanPage() {
  const [{ score, skills }, activities] = await Promise.all([getReadiness(), getActivities()]);

  return (
    <>
      <PageHeader title="My plan">
        Small steps, starting with the ones that will help you most. Open a step to see how to do
        it, and mark it when you finish.
      </PageHeader>
      <PlanView
        score={score}
        skills={skills}
        activities={recommendActivities(activities, skills)}
        skillNames={getSkillNames(skills)}
      />
    </>
  );
}
