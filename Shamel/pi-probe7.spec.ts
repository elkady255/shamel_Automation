import { test } from '@playwright/test';
test.use({ viewport: { width: 1500, height: 1400 }, actionTimeout: 15_000 });
test('pi related', async ({ page }) => {
  test.setTimeout(200_000); const w = (ms: number) => page.waitForTimeout(ms); const main = page.getByRole('main');
  await page.goto('about:blank'); await page.goto('/desk/shamel#/accounting/purchase-invoices/ACC-PINV-2026-00010', { timeout: 100_000 }); await w(9000);
  await main.getByRole('button', { name: /السجلات المرتبطة/ }).first().click(); await w(4000);
  console.log('REL', (await main.innerText()).replace(/\s+/g, ' ').slice(0, 900)); await page.screenshot({ path: 'Shamel/pi-results/sys-related.png' });
});
