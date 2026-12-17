import Link from 'next/link';
import { getSkillHref } from '../lib/skill-href';
import type { Skill, SkillId } from '../types';

type SkillSwitcherProps = {
  skills: readonly Skill[];
  currentId: SkillId;
};

/** Moves between skills without going back to the home page. */
export function SkillSwitcher({ skills, currentId }: SkillSwitcherProps) {
  return (
    <nav aria-label="Other skill areas" className="mt-10 border-t border-line pt-6">
      <p className="text-sm font-semibold text-ink-soft">Look at another area</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {skills
          .filter(({ id }) => id !== currentId)
          .map(({ id, name, score }) => (
            <li key={id}>
              <Link
                href={getSkillHref(id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-bold text-navy transition-colors hover:border-navy"
              >
                {name}
                <span className="font-semibold text-ink-soft tabular-nums">{score}</span>
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
