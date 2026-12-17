import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/page-header';
import { ButtonLink } from '@/components/ui/button-link';
import { Panel } from '@/components/ui/panel';
import { BandScale } from '@/features/readiness/components/band-scale';
import { getReadiness } from '@/features/readiness/services/get-readiness';

export const metadata: Metadata = { title: 'How it works' };

const HEADING = 'text-xl font-extrabold tracking-tight text-navy';

export default async function HowItWorksPage() {
  const { score, skills } = await getReadiness();

  return (
    <>
      <PageHeader title="How your score works">
        Your readiness score shows how prepared you are for university, work and life after school.
        Here is where it comes from.
      </PageHeader>

      {/* On wide screens the two short panels sit side by side, above the scale. */}
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        <Panel aria-labelledby="sum-heading">
          <h2 id="sum-heading" className={HEADING}>
            It is the average of your skill areas
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">
            Every area counts the same, so growing any one of them lifts your score.
          </p>
          <dl className="mt-5">
            {skills.map(({ id, name, score: skillScore }) => (
              <div key={id} className="flex justify-between gap-4 border-b border-line py-2.5">
                <dt>{name}</dt>
                <dd className="font-bold tabular-nums">{skillScore}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-3 text-lg font-extrabold text-navy">
              <dt>Average, your readiness</dt>
              <dd className="tabular-nums">{score}</dd>
            </div>
          </dl>
        </Panel>

        <Panel aria-labelledby="bands-heading" className="lg:order-last lg:col-span-2">
          <h2 id="bands-heading" className={HEADING}>
            What the numbers mean
          </h2>
          <p className="mt-2 mb-5 leading-relaxed text-ink-soft">
            The same four stages are used for your overall score and for each skill area.
          </p>
          <BandScale score={score} />
        </Panel>

        <Panel aria-labelledby="limits-heading">
          <h2 id="limits-heading" className={HEADING}>
            What it does not mean
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-neutral">
            <li>It is not an exam mark, and it does not decide where you can study.</li>
            <li>It is not a comparison with other learners. It only looks at your own progress.</li>
            <li>It is not fixed. It updates at each term check-in as you learn and practise.</li>
          </ul>
          <ButtonLink href="/plan" className="mt-6">
            See what to do next
          </ButtonLink>
        </Panel>
      </div>
    </>
  );
}
