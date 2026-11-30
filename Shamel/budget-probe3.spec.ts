// Probe: does choosing Project switch the fields, and is an empty Budget Against reported? (form is incomplete, nothing can be saved)
import { test } from '@playwright/test';
import * as u from './helpers/pe-ui';
test.use({ viewport: { width: 1500, height: 900 }, actionTimeout: 15_000 });
test('project and empty', async ({ page }) => {
  test.setTimeout(150_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  let sent = false; page.on('request', (r) => { if (/create_budget|save_budget/.test(r.url())) sent = true; });
  await u.open(page, '/desk/shamel#/accounting/budgets/new');
  const box = u.input(page, 'موازنة على أساس');
  await box.click(); await w(1500); await page.locator('.cs-option:visible').filter({ hasText: 'المشروع' }).first().click(); await w(5000);
  console.log('AFTER PROJECT', JSON.stringify(await u.labels(page)));
  await page.screenshot({ path: 'Shamel/budget-results/project.png' });
  await box.click(); await box.fill(''); await u.main(page).locator('h1,h2,h3').first().click(); await w(2000);
  console.log('EMPTY', JSON.stringify(await box.inputValue()));
  await u.main(page).getByRole('button', { name: 'حفظ' }).first().click(); await w(4000);
  console.log('ERRORS', JSON.stringify(await u.inlineErrors(page)), 'sent', sent, await u.modalText(page));
  await page.screenshot({ path: 'Shamel/budget-results/empty.png' });
});
