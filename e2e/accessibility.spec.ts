import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = ['/', '/skills/entrepreneurship', '/plan', '/how-it-works', '/missing'];

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const path of PAGES) {
  test(`${path} has no axe violations and does not scroll sideways`, async ({ page }) => {
    await page.goto(path);

    // Open everything, so hidden content is checked too.
    // Opened buttons stop matching, so always take the first one left.
    const closedButtons = page.locator('main button[aria-expanded="false"]');
    for (let left = await closedButtons.count(); left > 0; left -= 1) {
      await closedButtons.first().click();
    }
    for (const summary of await page.locator('main summary').all()) {
      await summary.click();
    }

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}
