// Probe 2: tree behaviour, Add Account and Account details screens (read only, nothing saved)
import { test } from '@playwright/test';
import fs from 'fs';
import * as u from './helpers/pe-ui';

test.use({ viewport: { width: 1500, height: 1700 }, actionTimeout: 20_000 });

test('coa screens', async ({ page }) => {
  test.setTimeout(400_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  const dir = 'Shamel/coa-results';
  page.on('response', async (r) => {
    const url = r.url(); const body = await r.text().catch(() => '');
    if (/assets\/shamel\/.*Account\w*-.{8}\.js/.test(url)) { fs.writeFileSync(`${dir}/${url.split('/').pop()!.split('?')[0]}`, body); console.log('ASSET', url.split('/').pop()); }
    else if (/api\/method\/.*master_data\.account\./.test(url)) console.log('API', r.status(), decodeURIComponent(url.split('master_data.account.')[1]).slice(0, 200), '=>', body.slice(0, 1100));
  });
  const dump = async (tag: string) => {
    console.log(tag, page.url());
    console.log(tag, 'FIELDS', JSON.stringify(await u.fields(page).catch((e) => e.message)));
    console.log(tag, 'BUTTONS', JSON.stringify((await u.main(page).locator('button:visible').allInnerTexts()).filter(Boolean)));
    console.log(tag, 'TEXT', (await u.main(page).innerText()).replace(/\s*\n\s*/g, ' | ').slice(0, 2000));
    await page.screenshot({ path: `${dir}/${tag}.png`, fullPage: true });
  };
  await u.open(page, '/desk/shamel#/accounting/accounts/tree'); await w(4000);
  const tree = u.main(page).locator('.account-tree');
  await u.main(page).locator('.tt-toggle').first().click(); await w(3000);
  await u.main(page).locator('.tt-toggle').nth(1).click(); await w(3000);
  await dump('tree-open');
  await tree.locator('.cs-select, .custom-select-input, .select-head, input').first().click(); await w(2500);
  console.log('COMPANY OPTIONS', JSON.stringify((await page.locator('.cs-option:visible, [role=option]:visible').allInnerTexts()).slice(0, 40)));
  await page.keyboard.press('Escape'); await u.main(page).locator('h3').first().click(); await w(1000);
  await u.main(page).locator('.tt-name').first().click(); await w(7000); await dump('root-details');
  const menus = async (tag: string) => {
    for (const t of ['عرض', 'إجراءات', 'الإجراءات']) {
      const b = u.main(page).locator('button:visible').filter({ hasText: new RegExp(`^\s*${t}\s*$`) }).first();
      if (await b.isVisible().catch(() => false)) {
        await b.click(); await w(1500);
        console.log(tag, 'MENU', t, JSON.stringify((await page.locator('[role=menu]:visible, [role=menuitem]:visible, [class*=dropdown]:visible li:visible, [class*=dropdown-menu]:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' '))));
        await page.screenshot({ path: `${dir}/${tag}-${t}.png` });
        await b.click().catch(() => {}); await w(800);
      }
    }
  };
  await menus('root');
  await u.open(page, '/desk/shamel#/accounting/accounts/new'); await w(5000); await dump('add');
  await u.open(page, '/desk/shamel#/accounting/accounts/' + encodeURIComponent('QA-PE Adv Received - AIG')); await w(5000); await dump('ledger-details'); await menus('ledger');
});
