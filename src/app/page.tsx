import { MoreSteps } from '@/features/plan/components/more-steps';
import { NextStepCallout } from '@/features/plan/components/next-step-callout';
import { recommendActivities } from '@/features/plan/lib/recommend-activities';
import { getActivities } from '@/features/plan/services/get-activities';
import { InsightPanel } from '@/features/readiness/components/insight-panel';
import { ReadinessOverview } from '@/features/readiness/components/readiness-overview';
import { SkillBreakdown } from '@/features/readiness/components/skill-breakdown';
import { getInsight } from '@/features/readiness/lib/get-insight';
import { getSkillNames } from '@/features/readiness/lib/get-skill-names';
import { getReadiness } from '@/features/readiness/services/get-readiness';

export default async function HomePage() {
  const [readiness, allActivities] = await Promise.all([getReadiness(), getActivities()]);
  const { skills } = readiness;

  const insight = getInsight(skills);
  const activities = recommendActivities(allActivities, skills);
  const skillNames = getSkillNames(skills);

  return (
    <>
      <ReadinessOverview readiness={readiness}>
        <NextStepCallout activities={activities} skillNames={skillNames} />
      </ReadinessOverview>

      {/* On phones the insight comes before the breakdown, and further steps come last. */}
      <div className="mt-5 grid items-start gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1fr_22rem] lg:grid-rows-[auto_1fr]">
        {insight && (
          <div className="lg:col-start-2">
            <InsightPanel insight={insight} />
          </div>
        )}
        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <SkillBreakdown skills={skills} />
        </div>
        <div className="lg:col-start-2">
          <MoreSteps activities={activities} skillNames={skillNames} />
        </div>
      </div>
    </>
  );
}
