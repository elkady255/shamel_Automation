// Read only: Add Purchase Invoice screen, all tabs (nothing saved)
import { test } from '@playwright/test';
import * as u from './helpers/pe-ui';
test.use({ viewport: { width: 1500, height: 2100 }, actionTimeout: 15_000 });
test('pi add', async ({ page }) => {
  test.setTimeout(300_000); const w = (ms: number) => page.waitForTimeout(ms); const dir = 'Shamel/pi-results'; const main = page.getByRole('main');
  await page.goto('about:blank'); await page.goto('/desk/shamel#/accounting/purchase-invoices/new', { timeout: 100_000 }); await w(9000);
  console.log('URL', page.url());
  const dump = async (tag: string) => { console.log(tag, 'LABELS', JSON.stringify((await main.locator('label:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim()))); console.log(tag, 'BTN', JSON.stringify((await main.locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean))); console.log(tag, 'TITLES', JSON.stringify(await main.locator('h2:visible, h3:visible, h4:visible').allInnerTexts())); console.log(tag, 'FIELDS', JSON.stringify(await u.fields(page).catch(() => ({})))); };
  void 0;
  console.log('TOOLBAR', JSON.stringify(await page.locator('button[title], .cd-tool-btn').evaluateAll((b: any[]) => b.map((x) => x.title).filter(Boolean)))); // eslint-disable-line
  for (const [k, n] of [['general', 'المعلومات العامة'], ['more', 'المعلومات الاضافية']] as const) {
    const b = main.getByRole('button', { name: n, exact: true }).first(); if (!(await b.count())) { console.log('NO TAB', n, JSON.stringify((await main.getByRole('button').allInnerTexts()).slice(0, 14))); continue; }
    await b.click(); await w(2500); await dump(k.toUpperCase()); await page.screenshot({ path: `${dir}/sys-add-${k}.png`, fullPage: true });
  }
});
