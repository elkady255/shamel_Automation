// Probe: is "Budget Against" on the Add Budget screen? (nothing saved)
import { test } from '@playwright/test';
import fs from 'fs';
import * as u from './helpers/pe-ui';

test.use({ viewport: { width: 1500, height: 1700 }, actionTimeout: 20_000 });

test('budget against', async ({ page }) => {
  test.setTimeout(240_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  fs.mkdirSync('Shamel/budget-results', { recursive: true });
  page.on('response', async (r) => {
    const url = r.url(); const body = await r.text().catch(() => '');
    if (/assets\/shamel\/.*budget.*\.js/i.test(url)) { fs.writeFileSync(`Shamel/budget-results/${url.split('/').pop()!.split('?')[0]}`, body); console.log('ASSET', url.split('/').pop()); }
    else if (/api\/method\/.*budget/i.test(url)) console.log('API', r.status(), decodeURIComponent(url.split('/api/method/')[1]).slice(0, 220), '=>', body.slice(0, 900));
  });
  await u.open(page, '/desk/shamel#/accounting/payment-entries');
  await page.getByText('الميزانيات', { exact: true }).first().click(); await w(7000);
  console.log('LIST', page.url(), JSON.stringify(await u.main(page).locator('thead th:visible').allInnerTexts()));
  console.log('ROWS', (await u.main(page).locator('tbody tr').allInnerTexts()).slice(0, 4).map((s) => s.replace(/\s+/g, ' ')));
  await page.screenshot({ path: 'Shamel/budget-results/list.png', fullPage: true });
  await u.main(page).locator('button:visible').filter({ hasText: /إضافة/ }).first().click(); await w(9000);
  const dump = async (tag: string) => {
    console.log(tag, page.url());
    console.log(tag, 'FIELDS', JSON.stringify(await u.fields(page)));
    console.log(tag, 'LABELS', JSON.stringify(await u.main(page).locator('label:visible').allInnerTexts()));
    console.log(tag, 'BUTTONS', JSON.stringify((await u.main(page).locator('button:visible').allInnerTexts()).filter(Boolean)));
  };
  await dump('ADD'); await page.screenshot({ path: 'Shamel/budget-results/add.png', fullPage: true });
  console.log('ADD HIDDEN', JSON.stringify(await u.main(page).locator('label:not(:visible)').allTextContents()));
  const tabs = u.main(page).locator('[role=tab]:visible, [class*=tab] button:visible');
  for (let i = 1; i < (await tabs.count()); i++) { await tabs.nth(i).click().catch(() => {}); await w(2000); await dump('TAB' + i); }
  await u.open(page, '/desk/shamel#/accounting/budgets').catch((e) => console.log('list2', e.message.slice(0, 100)));
  const link = u.main(page).locator('tbody tr').first().locator('td').nth(1);
  await link.locator('span, a').first().click().catch(() => link.click()); await w(8000);
  await dump('DETAILS'); await page.screenshot({ path: 'Shamel/budget-results/details.png', fullPage: true });
});
