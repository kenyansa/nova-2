import { expect, test } from '@playwright/test';

test('the app opens and moves between pages without a connection', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));

  await context.setOffline(true);
  await page.goto('/skills/academics');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Academics');

  await page.goto('/');
  await page.getByRole('link', { name: 'My plan' }).filter({ visible: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('My plan');
  await page.getByRole('radio', { name: 'Academics' }).check({ force: true });
  await expect(page.getByRole('checkbox')).toHaveCount(1);
});
