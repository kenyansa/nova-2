import type { SkillRole } from '../lib/rank-skills';
import type { Skill } from '../types';
import { RoleTag } from './role-tag';
import { SkillBadge } from './skill-badge';

type SkillHeaderProps = {
  skill: Skill;
  role: SkillRole;
};

export function SkillHeader({ skill, role }: SkillHeaderProps) {
  return (
    <header className="pt-3 pb-8">
      <div className="flex items-center gap-4">
        <SkillBadge id={skill.id} role={role} size="lg" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {skill.name}
          </h1>
          <RoleTag role={role} />
        </div>
      </div>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{skill.description}</p>
      <div className="mt-6 flex items-center gap-5">
        <p className="shrink-0 text-5xl leading-none font-extrabold tracking-tight text-navy tabular-nums">
          {skill.score}
          <span className="mt-1.5 block text-xs font-semibold tracking-normal text-ink-soft">
            out of 100
          </span>
        </p>
        <p className="max-w-lg border-l border-line pl-5 leading-relaxed">
          <strong className="block text-navy">{skill.band.label}</strong>
          {skill.band.skillMeaning}
        </p>
      </div>
    </header>
  );
}
