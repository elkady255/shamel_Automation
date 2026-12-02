// Can Account Type / Balance must be be set back to Empty once chosen? (QA-COA account only)
import { test } from '@playwright/test';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';
const rec = recorder('coa-g-clear');
test.use({ viewport: { width: 1500, height: 1400 }, actionTimeout: 20_000 });
test('G01 return a dropdown to empty', async ({ page }) => {
  test.setTimeout(300_000);
  const acc = c.data().bulka;
  await c.api.call('frappe.client.set_value', { doctype: 'Account', name: acc, fieldname: { account_type: 'Cash', balance_must_be: 'Credit' } });
  for (const [id, label, field] of [['G01-1', 'نوع الحساب', 'account_type'], ['G01-2', 'يجب أن يكون الرصيد', 'balance_must_be']] as const) {
    await c.open(page, acc); await c.wait(1500);
    const i = c.drop(page, label); await i.click(); await c.wait(1500);
    const options = (await page.locator('.cs-option:visible').allInnerTexts()).map((s) => s.trim());
    await page.screenshot({ path: `Shamel/coa-results/${id}-open.png` });
    await i.fill(''); await i.press('Tab'); await c.u.main(page).locator('h2').first().click({ force: true }); await c.wait(1500);
    const shown = await i.inputValue(); const clear = await i.locator('xpath=ancestor::div[2]').locator('[class*=clear]:visible').count();
    const s = await c.save(page); const now = (await c.get(acc))[field];
    rec.check(id, `${label}: the user can set it back to Empty and save`, !now, `options=${options.length} [${options.slice(0, 4)}] clearIcon=${clear} shownAfterDelete="${shown}" stored="${now}" ${c.show(s)}`);
    await page.screenshot({ path: `Shamel/coa-results/${id}.png` });
  }
});
