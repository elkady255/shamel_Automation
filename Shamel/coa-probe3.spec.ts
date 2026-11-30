// Probe 3: details menus / toolbar, General Ledger action, list action bar and bulk Edit (nothing saved)
import { test } from '@playwright/test';
import * as u from './helpers/pe-ui';

test.use({ viewport: { width: 1500, height: 1300 }, actionTimeout: 15_000 });

test('coa menus', async ({ page }) => {
  test.setTimeout(400_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  const dir = 'Shamel/coa-results';
  const text = async (tag: string) => { console.log(tag, page.url()); console.log(tag, (await u.main(page).innerText()).replace(/\s*\n\s*/g, ' | ').slice(0, 900)); await page.screenshot({ path: `${dir}/${tag}.png` }); };
  const buttons = (tag: string) => u.main(page).locator('button:visible, a:visible').evaluateAll((bs: any[]) => bs.map((b) => `${b.innerText.trim()}[${b.title || b.getAttribute('aria-label') || ''}|${b.className}]`)).then((x) => console.log(tag, JSON.stringify(x)));
  const route = '/desk/shamel#/accounting/accounts/' + encodeURIComponent('QA-PE Adv Received - AIG');
  await u.open(page, route);
  await buttons('DETAIL BTNS');
  for (const name of ['عرض', 'الإجراءات']) {
    await u.main(page).getByRole('button', { name }).first().click(); await w(1500);
    console.log('MENU', name, JSON.stringify((await page.locator('.cd-action-dropdown, [class*=action-menu]:visible, [class*=dropdown]:visible').allInnerTexts()).map((s) => s.replace(/\s*\n\s*/g, ' | ').trim()).filter(Boolean)));
    await page.screenshot({ path: `${dir}/menu-${name}.png` });
    await u.main(page).locator('h2').first().click(); await w(800);
  }
  await u.main(page).getByRole('button', { name: 'عرض' }).first().click(); await w(1000);
  await page.getByText('دفتر الأستاذ العام', { exact: false }).filter({ visible: true }).last().click().catch((e) => console.log('GL', e.message.slice(0, 200))); await w(5000);
  await text('gl-click'); console.log('DIALOG', JSON.stringify(await page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible').allInnerTexts()));

  await u.open(page, '/desk/shamel#/accounting/accounts');
  await buttons('LIST BTNS');
  await u.main(page).locator('tbody tr input[type=checkbox]').first().click({ force: true }); await w(2000);
  await text('list-selected'); await buttons('SELECTED BTNS');
  const more = u.main(page).locator('button:visible').filter({ hasText: /إجراءات|الإجراءات/ }).first();
  if (await more.count()) { await more.click(); await w(1500); console.log('BULK MENU', JSON.stringify((await page.locator('[class*=dropdown]:visible, [role=menu]:visible').allInnerTexts()).map((s) => s.replace(/\s*\n\s*/g, ' | ')))); await page.screenshot({ path: `${dir}/bulk-menu.png` }); }
  const edit = page.getByText('تعديل', { exact: true }).filter({ visible: true }).first();
  if (await edit.count()) {
    await edit.click(); await w(4000); const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible').last();
    console.log('EDIT', (await m.innerText().catch(() => 'no dialog')).replace(/\s*\n\s*/g, ' | '));
    await m.locator('input:visible, .select-head:visible').first().click().catch(() => {}); await w(2000);
    console.log('EDIT FIELDS', JSON.stringify(await page.locator('.cs-option:visible, [role=option]:visible, .select-option:visible').allInnerTexts()));
    await page.screenshot({ path: `${dir}/bulk-edit.png` });
  }
});
