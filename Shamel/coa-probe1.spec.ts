// Probe 1: Chart of Accounts tree + Account list/add screens (read only, nothing saved)
import { test } from '@playwright/test';
import fs from 'fs';
import * as u from './helpers/pe-ui';

test.use({ viewport: { width: 1500, height: 1700 }, actionTimeout: 20_000 });

test('coa explore', async ({ page }) => {
  test.setTimeout(300_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  const dir = 'Shamel/coa-results';
  fs.mkdirSync(dir, { recursive: true });
  page.on('response', async (r) => {
    const url = r.url(); const body = await r.text().catch(() => '');
    if (/assets\/shamel\/.*(account|chart|tree)\w*(view|view-|[-.]).*\.js/i.test(url)) { fs.writeFileSync(`${dir}/${url.split('/').pop()!.split('?')[0]}`, body); console.log('ASSET', url.split('/').pop()); }
    else if (/api\/method\/.*(account|chart|tree)/i.test(url) && !/payment_entr/.test(url)) console.log('API', r.status(), decodeURIComponent(url.split('/api/method/')[1]).slice(0, 220), '=>', body.slice(0, 700));
  });
  const dump = async (tag: string) => {
    console.log(tag, page.url());
    console.log(tag, 'FIELDS', JSON.stringify(await u.fields(page).catch((e) => e.message)));
    console.log(tag, 'LABELS', JSON.stringify(await u.main(page).locator('label:visible').allInnerTexts()));
    console.log(tag, 'BUTTONS', JSON.stringify((await u.main(page).locator('button:visible').allInnerTexts()).filter(Boolean)));
    console.log(tag, 'TEXT', (await u.main(page).innerText()).replace(/\s*\n\s*/g, ' | ').slice(0, 2500));
    await page.screenshot({ path: `${dir}/${tag}.png`, fullPage: true });
  };
  await u.open(page, '/desk/shamel#/accounting/payment-entries');
  void ('NAV', JSON.stringify((await page.locator('aside:visible, nav:visible').allInnerTexts()).map((s) => s.replace(/\s*\n\s*/g, ' | '))));
  for (const [tag, text] of [['tree', 'دليل الحسابات'], ['list', 'الحسابات']]) {
    await u.open(page, '/desk/shamel#/accounting/payment-entries');
    const side = page.locator('aside:visible, nav:visible').first();
    const item = tag === 'list' ? side.getByText(text, { exact: true }).last() : side.getByText(text, { exact: true }).first();
    if (!(await item.isVisible().catch(() => false))) { console.log(tag, 'no sidebar item', text); continue; }
    await item.click(); await w(8000);
    await dump(tag);
  }
});
