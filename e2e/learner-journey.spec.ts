import { expect, test } from '@playwright/test';

test('a learner goes from their score to a finished step', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'You’re on track for life after school',
  );
  await expect(page.getByText('out of 100')).toBeVisible();
  await expect(page.getByText(/Focus next on entrepreneurship/)).toBeVisible();

  // The next step opens in the plan, ready to read.
  await page.getByRole('link', { name: 'See how to do it' }).click();
  await expect(page).toHaveURL('/plan#pitch-in-60-seconds');
  await expect(page.getByText('Pick one problem you notice')).toBeVisible();

  await page.getByRole('checkbox', { name: /Pitch an idea/ }).check({ force: true });
  await expect(page.getByRole('status')).toContainText('from 65 to about 66');

  // The choice survives a reload, and the home page moves on to the next step.
  await page.reload();
  await expect(page.getByRole('checkbox', { name: /Pitch an idea/ })).toBeChecked();
  await page.goto('/');
  await expect(page.getByText('Your next step').locator('..')).toContainText(
    'Test an idea with five people',
  );
});

test('a learner can find out why a skill has its score', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('radio', { name: 'Strongest first' }).check({ force: true });
  await expect(page.getByRole('heading', { level: 3 }).first()).toContainText('Academics');

  await page.getByRole('button', { name: /Career skills/ }).click();
  await page.getByRole('link', { name: 'See more about career skills' }).click();

  await expect(page).toHaveURL('/skills/career-skills');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Career skills');
  await expect(page.getByText('Up 8 points since Term 2')).toBeVisible();
});

test('an unknown skill shows a helpful page', async ({ page }) => {
  const response = await page.goto('/skills/cooking');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Go to your readiness' })).toBeVisible();
});
