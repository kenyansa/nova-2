import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { getReadiness } from '../services/get-readiness';
import { SkillBreakdown } from './skill-breakdown';

async function setup() {
  const { skills } = await getReadiness();
  render(<SkillBreakdown skills={skills} />);

  return userEvent.setup();
}

const getNames = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);

describe('SkillBreakdown', () => {
  it('starts with the area to focus on, and labels both ends', async () => {
    await setup();

    expect(getNames()[0]).toContain('EntrepreneurshipFocus next');
    expect(getNames()[3]).toContain('AcademicsStrongest');
  });

  it('reorders when the learner asks for strongest first', async () => {
    const user = await setup();

    await user.click(screen.getByRole('radio', { name: 'Strongest first' }));

    expect(getNames()[0]).toContain('Academics');
    expect(getNames()[3]).toContain('Entrepreneurship');
  });

  it('shows the topics behind a score when a skill is opened', async () => {
    const user = await setup();
    const button = screen.getByRole('button', { name: /career skills/i });

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: /career skills/i })).not.toBeInTheDocument();

    await user.click(button);

    expect(button).toHaveAttribute('aria-expanded', 'true');
    const row = within(button.closest('li')!);
    expect(row.getByText('CV and applications')).toBeVisible();
    expect(row.getByRole('link', { name: /see more about career skills/i })).toHaveAttribute(
      'href',
      '/skills/career-skills',
    );
  });
});
