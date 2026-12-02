import { test } from '@playwright/test';
test.use({ viewport: { width: 1500, height: 1100 }, actionTimeout: 15_000 });
test('pi list selection', async ({ page }) => {
  test.setTimeout(200_000); const w = (ms: number) => page.waitForTimeout(ms); const main = page.getByRole('main');
  await page.goto('about:blank'); await page.goto('/desk/shamel#/accounting/purchase-invoices', { timeout: 100_000 }); await w(9000);
  await main.locator('tbody tr').nth(1).locator('input[type=checkbox]').click({ force: true }); await w(1200); await main.locator('tbody tr').nth(2).locator('input[type=checkbox]').click({ force: true }); await w(1500);
  console.log('BAR', JSON.stringify((await main.locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean)), 'TITLES', JSON.stringify(await main.locator('button.tc-btn:visible').evaluateAll((b: any[]) => b.map((x) => x.className.split(' ').pop() + ':' + (x.title || x.innerText.trim()))))); // eslint-disable-line
  await page.screenshot({ path: 'Shamel/pi-results/sys-list-sel.png' });
  await main.getByText('كل الفلاتر', { exact: true }).first().click(); await w(1500); console.log('FILTER', (await page.locator('[role=dialog]:visible, [class*=popover]:visible, [class*=filter]:visible').allInnerTexts()).join(' | ').replace(/\s+/g, ' ').slice(0, 400));
});
