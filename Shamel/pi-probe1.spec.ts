// Read only: Purchase Invoice list screen
import { test } from '@playwright/test';
import fs from 'fs';
test.use({ viewport: { width: 1500, height: 1000 }, actionTimeout: 15_000 });
test('pi list', async ({ page }) => {
  test.setTimeout(300_000); const w = (ms: number) => page.waitForTimeout(ms); const dir = 'Shamel/pi-results';
  page.on('response', async (r) => { const u = r.url(); if (/assets\/shamel\/.*(PurchaseInvoice|purchaseInvoice)\w*.*\.js/.test(u)) { fs.writeFileSync(`${dir}/${u.split('/').pop()!.split('?')[0]}`, await r.text().catch(() => '')); console.log('ASSET', u.split('/').pop()); } else if (/api\/method\/.*purchase_invoice/.test(u) && r.request().method() === 'GET') console.log('API', decodeURIComponent(u.split('/api/method/')[1]).slice(0, 160)); });
  await page.goto('about:blank'); await page.goto('/desk/shamel#/accounting/payment-entries', { timeout: 100_000 }); await w(8000);
  const side = page.locator('aside:visible, nav:visible').first();
  await side.getByText('فواتير الشراء', { exact: true }).first().click(); await w(9000);
  console.log('URL', page.url());
  console.log('TH', JSON.stringify(await page.getByRole('main').locator('thead th:visible').allInnerTexts()));
  console.log('BTN', JSON.stringify((await page.getByRole('main').locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean)));
  console.log('ROW', JSON.stringify((await page.getByRole('main').locator('tbody tr').first().allInnerTexts())));
  console.log('STATUSES', JSON.stringify([...new Set((await page.getByRole('main').locator('tbody tr td:nth-child(4), tbody tr td:nth-child(5), tbody tr td:nth-child(6)').allInnerTexts()).map((s) => s.trim()))]));
  console.log('TEXT', (await page.getByRole('main').innerText()).replace(/\s+/g, ' ').slice(0, 600));
  await page.screenshot({ path: `${dir}/sys-list.png` });
});
