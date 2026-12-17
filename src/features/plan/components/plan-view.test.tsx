import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { getSkillNames } from '@/features/readiness/lib/get-skill-names';
import { getReadiness } from '@/features/readiness/services/get-readiness';
import { recommendActivities } from '../lib/recommend-activities';
import { getActivities } from '../services/get-activities';
import { PlanView } from './plan-view';

async function setup() {
  const { skills, score } = await getReadiness();

  render(
    <PlanView
      score={score}
      skills={skills}
      activities={recommendActivities(await getActivities(), skills)}
      skillNames={getSkillNames(skills)}
    />,
  );

  return userEvent.setup();
}

describe('PlanView', () => {
  it('updates the count and the estimate when a step is done, and undoes both', async () => {
    const user = await setup();
    const checkbox = screen.getByRole('checkbox', { name: /pitch an idea/i });

    expect(screen.getByRole('status')).toHaveTextContent('0 of 8 steps done');

    await user.click(checkbox);
    expect(screen.getByRole('status')).toHaveTextContent('1 of 8 steps done');
    expect(screen.getByRole('status')).toHaveTextContent('from 65 to about 66');

    await user.click(checkbox);
    expect(screen.getByRole('status')).toHaveTextContent('0 of 8 steps done');
  });

  it('shows only the chosen skill, and keeps the count for the whole plan', async () => {
    const user = await setup();

    await user.click(screen.getByRole('radio', { name: 'Career skills' }));

    expect(screen.getAllByRole('checkbox')).toHaveLength(3);
    expect(screen.getByRole('status')).toHaveTextContent('0 of 8 steps done');
  });
});
