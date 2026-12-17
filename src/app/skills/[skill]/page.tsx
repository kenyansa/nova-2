import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Panel } from '@/components/ui/panel';
import { ActivityList } from '@/features/plan/components/activity-list';
import { recommendActivities } from '@/features/plan/lib/recommend-activities';
import { getActivities } from '@/features/plan/services/get-activities';
import { SkillHeader } from '@/features/readiness/components/skill-header';
import { SkillSwitcher } from '@/features/readiness/components/skill-switcher';
import { TermHistory } from '@/features/readiness/components/term-history';
import { TopicList } from '@/features/readiness/components/topic-list';
import { describeChange } from '@/features/readiness/lib/describe-change';
import { getSkillNames } from '@/features/readiness/lib/get-skill-names';
import { getHighlights, getSkillRole } from '@/features/readiness/lib/rank-skills';
import { getRoleTone } from '@/features/readiness/lib/role-style';
import { fromSkillSlug, toSkillSlug } from '@/features/readiness/lib/skill-slug';
import { getReadiness } from '@/features/readiness/services/get-readiness';
import { SKILL_IDS } from '@/features/readiness/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return SKILL_IDS.map((id) => ({ skill: toSkillSlug(id) }));
}

async function getSkillPageData(slug: string) {
  const readiness = await getReadiness();
  const id = fromSkillSlug(slug);
  const skill = readiness.skills.find((item) => item.id === id);

  if (!skill) {
    notFound();
  }

  return { readiness, skill };
}

export async function generateMetadata({
  params,
}: PageProps<'/skills/[skill]'>): Promise<Metadata> {
  const { skill } = await getSkillPageData((await params).skill);

  return { title: skill.name };
}

export default async function SkillPage({ params }: PageProps<'/skills/[skill]'>) {
  const { readiness, skill } = await getSkillPageData((await params).skill);
  const { skills, previousTerm } = readiness;

  const role = getSkillRole(skill.id, getHighlights(skills));
  const tone = getRoleTone(role);
  const activities = recommendActivities(await getActivities(), [skill]);

  return (
    <>
      <Link
        href="/"
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-neutral-ink hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to your readiness
      </Link>

      <SkillHeader skill={skill} role={role} />

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        <Panel aria-labelledby="topics-heading">
          <h2 id="topics-heading" className="text-xl font-extrabold tracking-tight text-navy">
            What makes up your score
          </h2>
          <p className="mt-1 mb-6 text-sm text-ink-soft">
            Your score is the average of these {skill.topics.length} topics.
          </p>
          <TopicList topics={skill.topics} tone={tone} />
        </Panel>

        <Panel aria-labelledby="history-heading">
          <h2 id="history-heading" className="text-xl font-extrabold tracking-tight text-navy">
            Your progress
          </h2>
          <p className="mt-1 mb-4 text-sm text-ink-soft">
            {describeChange(skill.change, previousTerm)}
          </p>
          <TermHistory history={skill.history} tone={tone} />
        </Panel>
      </div>

      <section aria-labelledby="steps-heading" className="mt-10">
        <h2 id="steps-heading" className="text-xl font-extrabold tracking-tight text-navy">
          Steps to grow this area
        </h2>
        <p className="mt-1 mb-5 text-sm text-ink-soft">{skill.whyItMatters}</p>
        <ActivityList activities={activities} skillNames={getSkillNames(skills)} />
      </section>

      <SkillSwitcher skills={skills} currentId={skill.id} />
    </>
  );
}
