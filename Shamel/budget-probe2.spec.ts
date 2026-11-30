// Probe: options of the Budget Against field and what follows each one (nothing saved).
import { test } from '@playwright/test';
import * as u from './helpers/pe-ui';
test.use({ viewport: { width: 1500, height: 1300 }, actionTimeout: 15_000 });
test('options', async ({ page }) => {
  test.setTimeout(150_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  await u.open(page, '/desk/shamel#/accounting/budgets/new');
  const box = u.input(page, 'موازنة على أساس');
  const read = async () => { await box.click(); await w(1500); const o = (await page.locator('.cs-option:visible').allInnerTexts()).map((s) => s.trim()); return o; };
  console.log('ATTR', await box.evaluate((e: any) => `readonly=${e.readOnly} value=${e.value}`)); // eslint-disable-line @typescript-eslint/no-explicit-any
  const options = await read(); console.log('OPTIONS', JSON.stringify(options)); await page.screenshot({ path: 'Shamel/budget-results/options.png' });
  await page.locator('.cs-option:visible').filter({ hasText: /مشروع/ }).first().click(); await w(2500);
  console.log('PROJECT LABELS', JSON.stringify(await u.labels(page)), (await u.fields(page))['موازنة على أساس']);
  await box.click(); await box.fill(''); await box.press('Tab'); await w(1500);
  console.log('CLEARED VALUE', JSON.stringify(await box.inputValue()), JSON.stringify(await u.labels(page)));
});
