import { test } from '@playwright/test';
test.use({ viewport: { width: 1500, height: 2300 }, actionTimeout: 15_000 });
test('pi sections', async ({ page }) => {
  test.setTimeout(300_000); const w = (ms: number) => page.waitForTimeout(ms); const main = page.getByRole('main');
  await page.goto('about:blank'); await page.goto('/desk/shamel#/accounting/purchase-invoices/new', { timeout: 100_000 }); await w(9000);
  for (const s of ['العملة وقائمة الأسعار', 'الضرائب والرسوم', 'الإجماليات', 'الخصم الإضافي']) { await main.getByRole('button', { name: s, exact: true }).first().click().catch(() => {}); await w(1000); }
  await main.getByRole('button', { name: 'إضافة صنف' }).first().click(); await w(1500);
  console.log('SECTIONS', JSON.stringify(await main.locator('h3:visible, h4:visible, [class*=section-title]:visible, button[aria-expanded]:visible').allInnerTexts()));
  console.log('INPUTS', JSON.stringify(await main.locator('input:visible, textarea:visible').evaluateAll((e: any[]) => e.map((i) => `${i.placeholder}|${i.value}|${i.disabled ? 'OFF' : 'on'}`)))); // eslint-disable-line
  console.log('TH', JSON.stringify((await main.locator('thead th:visible').allInnerTexts()).map((s) => s.trim())));
  console.log('LABELS', JSON.stringify((await main.locator('label:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean)));
  await page.screenshot({ path: 'Shamel/pi-results/sys-add-sections.png', fullPage: true });
  await main.getByRole('button', { name: 'إضافة أصناف من', exact: true }).first().click(); await w(1200);
  console.log('ADDFROM', JSON.stringify((await page.locator('[role=menu]:visible, [class*=dropdown-menu]:visible, [class*=action-dropdown]:visible').allInnerTexts()).map((x) => x.replace(/\s+/g, ' '))));
});
