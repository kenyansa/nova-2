'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import { ChoiceGroup } from '@/components/ui/choice-group';
import { Panel } from '@/components/ui/panel';
import { getHighlights, getSkillRole, sortSkills, type SkillOrder } from '../lib/rank-skills';
import type { Skill } from '../types';
import { SkillRow } from './skill-row';

const ORDER_OPTIONS = [
  { value: 'focus', label: 'Focus first' },
  { value: 'strongest', label: 'Strongest first' },
] as const;

export function SkillBreakdown({ skills }: { skills: readonly Skill[] }) {
  // Kept apart so the control responds at once, while the rows wait for their animation.
  const [order, setOrder] = useState<SkillOrder>('focus');
  const [rowOrder, setRowOrder] = useState<SkillOrder>(order);
  const highlights = getHighlights(skills);

  function changeOrder(nextOrder: SkillOrder) {
    setOrder(nextOrder);

    // Rows slide to their new place where the browser supports it, and jump where it does not.
    if (typeof document.startViewTransition !== 'function') {
      setRowOrder(nextOrder);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => setRowOrder(nextOrder));
    });
  }

  return (
    <Panel aria-labelledby="skills-heading">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div>
          <h2 id="skills-heading" className="text-xl font-extrabold tracking-tight text-navy">
            Your skill areas
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Each bar runs from 0 to 100. Open one to see what is behind it.
          </p>
        </div>
        <ChoiceGroup
          legend="Order skill areas by"
          options={ORDER_OPTIONS}
          value={order}
          onChange={changeOrder}
        />
      </div>

      <ul className="mt-4 divide-y divide-line">
        {sortSkills(skills, rowOrder).map((skill) => (
          <SkillRow key={skill.id} skill={skill} role={getSkillRole(skill.id, highlights)} />
        ))}
      </ul>
    </Panel>
  );
}
