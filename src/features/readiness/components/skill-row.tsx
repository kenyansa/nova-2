'use client';

import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useId, useState } from 'react';
import { ScoreBar } from '@/components/ui/score-bar';
import { cn } from '@/lib/cn';
import type { SkillRole } from '../lib/rank-skills';
import { getRoleTone } from '../lib/role-style';
import { getSkillHref } from '../lib/skill-href';
import type { Skill } from '../types';
import { RoleTag } from './role-tag';
import { SkillBadge } from './skill-badge';
import { TopicList } from './topic-list';

type SkillRowProps = {
  skill: Skill;
  role: SkillRole;
};

/** One skill on the shared scale. Expands to show what is behind the score. */
export function SkillRow({ skill, role }: SkillRowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();
  const tone = getRoleTone(role);

  return (
    <li style={{ viewTransitionName: `skill-${skill.id}` }} className="bg-surface">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={detailsId}
          onClick={() => setIsOpen((open) => !open)}
          className="group flex w-full items-center gap-3 rounded-xl py-4 text-left sm:gap-4"
        >
          <SkillBadge id={skill.id} role={role} />
          <span className="min-w-0 flex-1">
            <span className="flex items-end justify-between gap-3">
              <span>
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-bold text-navy group-hover:underline">{skill.name}</span>
                  <RoleTag role={role} />
                </span>
                <span className="mt-0.5 block text-sm font-medium text-ink-soft">
                  {skill.band.label}
                </span>
              </span>
              <span className="text-2xl leading-none font-extrabold text-navy tabular-nums">
                {skill.score}
              </span>
            </span>
            <span className="mt-2.5 block">
              <ScoreBar score={skill.score} tone={tone} />
            </span>
          </span>
          <ChevronDown
            className={cn('size-5 shrink-0 text-ink-soft transition-transform', {
              'rotate-180': isOpen,
            })}
            aria-hidden="true"
          />
        </button>
      </h3>

      <div id={detailsId} hidden={!isOpen} className="pb-6 sm:pl-16">
        <p className="mb-5 text-sm leading-relaxed text-ink-soft">{skill.band.skillMeaning}</p>
        <TopicList topics={skill.topics} tone={tone} />
        <Link
          href={getSkillHref(skill.id)}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-neutral-ink hover:underline"
        >
          See more about {skill.name.toLowerCase()}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}
