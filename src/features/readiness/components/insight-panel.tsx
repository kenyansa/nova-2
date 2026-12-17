import { ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { Panel } from '@/components/ui/panel';
import type { Insight } from '../lib/get-insight';
import { getSkillHref } from '../lib/skill-href';
import type { Skill } from '../types';
import { SkillBadge } from './skill-badge';

type HighlightLinkProps = {
  skill: Skill;
  role: 'strongest' | 'focus';
  label: string;
};

function HighlightLink({ skill, role, label }: HighlightLinkProps) {
  return (
    <li>
      <Link
        href={getSkillHref(skill.id)}
        className="group flex items-center gap-3 rounded-xl py-2.5"
      >
        <SkillBadge id={skill.id} role={role} />
        <span className="flex-1 text-sm text-ink-soft">
          {label}
          <span className="block text-base font-bold text-navy">{skill.name}</span>
        </span>
        <ArrowRight
          className="size-5 text-ink-soft transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}

export function InsightPanel({ insight }: { insight: Insight }) {
  const { message, highlights, mostImproved } = insight;

  return (
    <Panel aria-labelledby="insight-heading">
      <h2 id="insight-heading" className="text-xl font-extrabold tracking-tight text-navy">
        What your scores tell you
      </h2>
      <p className="mt-3 leading-relaxed">{message}</p>

      {highlights && (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          <HighlightLink skill={highlights.strongest} role="strongest" label="Strongest area" />
          <HighlightLink skill={highlights.focus} role="focus" label="Most room to grow" />
        </ul>
      )}

      {mostImproved && (
        <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-ink-soft">
          <TrendingUp className="mt-0.5 size-5 shrink-0 text-strength" aria-hidden="true" />
          <span>
            <strong className="text-ink">{mostImproved.name}</strong> grew the most this term, up{' '}
            {mostImproved.change} points. Your effort is showing.
          </span>
        </p>
      )}
    </Panel>
  );
}
