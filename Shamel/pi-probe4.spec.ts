// Creates one QA draft and one submitted (unpaid) Purchase Invoice through the API (kept), then captures their screens
import { test } from '@playwright/test';
import { api } from './helpers/api';
import { ITEM_A, code, seed, COMPANY } from './helpers/ps-data';
import * as u from './helpers/pe-ui';
test.use({ viewport: { width: 1500, height: 2100 }, actionTimeout: 15_000 });
test('pi draft and submitted', async ({ page }) => {
  test.setTimeout(420_000); await seed(); const w = (ms: number) => page.waitForTimeout(ms); const main = page.getByRole('main');
  const supp = (await api.list('Supplier', [['supplier_name', 'like', 'QA-PE Supp%']], ['name'], 1))[0]?.name; console.log('SUPP', supp);
  const exp = (await api.list('Account', [['company', '=', COMPANY], ['root_type', '=', 'Expense'], ['is_group', '=', 0]], ['name'], 1))[0]?.name; console.log('EXP', exp);
  const base = { supplier: supp, buying_price_list: 'Standard Buying - SAR', currency: 'SAR', company: COMPANY, posting_date: new Date().toISOString().slice(0, 10), bill_no: 'QA-PI-DESIGN', items: [{ item_code: code(ITEM_A), qty: 2, rate: 50, expense_account: exp, cost_center: '101 - Main X - E' }] };
  const d = await api.insert('Purchase Invoice', base).catch((e) => { console.log('DRAFTERR', String(e.message).slice(0, 300)); return null; });
  const s = await api.insertAndSubmit('Purchase Invoice', { ...base, bill_no: 'QA-PI-DESIGN-2' }).catch((e) => { console.log('SUBERR', String(e.message).slice(0, 300)); return null; });
  for (const [tag, doc] of [['draft', d], ['submitted', s]] as const) {
    if (!doc) continue; await page.goto('about:blank'); await page.goto(`/desk/shamel#/accounting/purchase-invoices/${encodeURIComponent(doc.name)}`, { timeout: 100_000 }); await w(9000);
    console.log(tag.toUpperCase(), doc.name, 'BTN', JSON.stringify((await main.locator('button:visible').allInnerTexts()).map((x) => x.trim()).filter(Boolean)));
    console.log(tag.toUpperCase(), 'ICONS', JSON.stringify(await page.locator('button[title]:visible').evaluateAll((b: any[]) => b.map((x) => x.title)))); // eslint-disable-line
    console.log(tag.toUpperCase(), 'CHIP', JSON.stringify(await main.locator('[class*=badge]:visible, [class*=chip]:visible').allInnerTexts()));
    await page.screenshot({ path: `Shamel/pi-results/sys-det-${tag}.png`, fullPage: true });
    for (const t of ['الإنشاء', 'إنشاء', 'عرض']) { const b = main.getByRole('button', { name: t, exact: true }).first(); if (await b.count()) { await b.click(); await w(1200); console.log(tag.toUpperCase(), 'MENU', t, JSON.stringify((await page.locator('[role=menu]:visible, [class*=dropdown-menu]:visible, [class*=action-dropdown]:visible').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ')))); await page.keyboard.press('Escape'); await main.locator('h2').first().click({ force: true }).catch(() => {}); await w(500); } }
  }
  void u;
});
