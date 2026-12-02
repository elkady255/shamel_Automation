// Read only: Purchase Invoice details screens for several statuses (nothing saved)
import { test } from '@playwright/test';
import { api } from './helpers/api';
test.use({ viewport: { width: 1500, height: 2100 }, actionTimeout: 15_000 });
test('pi details', async ({ page }) => {
  test.setTimeout(420_000); const w = (ms: number) => page.waitForTimeout(ms); const dir = 'Shamel/pi-results'; const main = page.getByRole('main');
  const pick = async (f: unknown[]) => (await api.list('Purchase Invoice', f, ['name', 'status', 'docstatus', 'is_return', 'amended_from'], 3));
  const sets: [string, unknown[]][] = [['draft', [['docstatus', '=', 0]]], ['submitted', [['docstatus', '=', 1], ['status', '=', 'Unpaid']]], ['paid', [['docstatus', '=', 1], ['status', '=', 'Paid']]], ['cancelled', [['docstatus', '=', 2]]], ['return', [['is_return', '=', 1], ['docstatus', '=', 1]]]];
  for (const [tag, f] of sets) {
    const r = await pick(f); if (!r[0]) { console.log(tag, 'NONE'); continue; }
    await page.goto('about:blank'); await page.goto(`/desk/shamel#/accounting/purchase-invoices/${encodeURIComponent(r[0].name)}`, { timeout: 100_000 }); await w(9000);
    console.log(tag.toUpperCase(), r[0].name, r[0].status, 'BTN', JSON.stringify((await main.locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean)));
    console.log(tag.toUpperCase(), 'TITLE', JSON.stringify(await main.locator('h2:visible').allInnerTexts()), 'CHIP', JSON.stringify(await main.locator('[class*=badge]:visible, [class*=chip]:visible').allInnerTexts()));
    console.log(tag.toUpperCase(), 'ICONS', JSON.stringify(await page.locator('button[title]:visible').evaluateAll((b: any[]) => b.map((x) => x.title)))); // eslint-disable-line
    console.log(tag.toUpperCase(), 'FIELDS', JSON.stringify(await (await import('./helpers/pe-ui')).fields(page)).slice(0, 1200));
    await page.screenshot({ path: `${dir}/sys-det-${tag}.png`, fullPage: true });
    if (tag === 'submitted') { const t = main.getByRole('button', { name: /السجلات المرتبطة/ }).first(); if (await t.count()) { await t.click(); await w(4000); console.log('RELATED', (await main.innerText()).replace(/\s+/g, ' ').slice(0, 700)); await page.screenshot({ path: `${dir}/sys-related.png`, fullPage: true }); } }
  }
});
