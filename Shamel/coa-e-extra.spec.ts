// Follow-up checks: toolbar actions, switch state after a refused conversion, disabled account in the Journal Entry screen.
import { test, type Page } from '@playwright/test';
import fs from 'fs';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';

const { u, f, api } = c;
const rec = recorder('coa-e-extra');
test.use({ viewport: { width: 1500, height: 1400 }, actionTimeout: 20_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(400_000);
const D = () => c.data();
const tool = (p: Page, title: string) => u.main(p).locator(`button.cd-tool-btn[title="${title}"]`).first();
const modal = (p: Page) => p.locator('.base-modal:visible, .modal.show, [role=dialog]:visible, [class*=modal-content]:visible, [class*=modal-container]:visible').last();
const anyButton = (p: Page, name: string) => p.locator('button:visible').filter({ hasText: new RegExp('^\\s*\\+?\\s*' + name + '\\s*$') }).last();

test('E01 assign, tag and attach on a QA account', async ({ page }) => {
  const acc = D().cash;
  const meta = async () => (await api.list('Account', [['name', '=', acc]], ['_assign', '_user_tags']))[0];
  await c.open(page, acc); await tool(page, 'تعيين إلى').click(); await c.wait(3000);
  await page.getByText('تعيين لي', { exact: true }).click(); await c.wait(2000);
  await anyButton(page, 'اسناد').click(); await c.wait(8000);
  rec.check('E01-1', 'Assign saves the assignment', /@/.test(String((await meta())._assign)), String((await meta())._assign));
  await c.open(page, acc); await tool(page, 'الوسوم').click(); await c.wait(3000);
  await page.locator('input[placeholder*="اسم الوسم"]').fill('qa-coa'); await c.wait(500);
  await anyButton(page, 'إضافة').click(); await c.wait(8000);
  rec.check('E01-2', 'A tag is added to the account', String((await meta())._user_tags).includes('qa-coa'), String((await meta())._user_tags));
  await c.open(page, acc); await tool(page, 'المرفقات').click(); await c.wait(3000);
  fs.writeFileSync('Shamel/coa-results/qa-coa-attach.txt', 'QA-COA attachment test\n');
  const chooser = page.waitForEvent('filechooser', { timeout: 10_000 }).catch(() => null);
  await page.getByText('من الجهاز', { exact: true }).click(); const ch = await chooser;
  if (ch) await ch.setFiles('Shamel/coa-results/qa-coa-attach.txt'); else await page.locator('input[type=file]').first().setInputFiles('Shamel/coa-results/qa-coa-attach.txt');
  await c.wait(2500); await anyButton(page, 'رفع الملف').click().catch(() => {}); await c.wait(9000);
  const files = await api.list('File', [['attached_to_doctype', '=', 'Account'], ['attached_to_name', '=', acc]], ['file_name']);
  rec.check('E01-3', 'A file is attached to the account', files.length > 0, JSON.stringify(files));
});

test('E02 switch state after a refused conversion', async ({ page }) => {
  const acc = D().cash;
  await c.open(page, acc); const before = await c.isOn(page); await c.flip(page); await c.closeAll(page);
  const shown = await c.isOn(page); const labels = await u.labels(page);
  await page.screenshot({ path: 'Shamel/coa-results/e02-switch.png' });
  rec.check('E02-1', 'After a refused conversion the Is Group switch returns to its old position', shown === before, `before=${before} shown=${shown} currency shown=${labels.includes('العملة')} save=${await c.saveButton(page).getAttribute('class')}`);
  rec.check('E02-2', 'Nothing changed on the server', (await c.get(acc)).is_group === 0, '');
});

test('E03 disabled account in a Journal Entry of the same company', async ({ page }) => {
  const acc = D().disabled;
  const search = async () => {
    await u.open(page, '/desk/shamel#/accounting/journal-entries/new'); await c.wait(1500);
    await f.search(page, 'الشركة', '_EGS'); await c.wait(2000);
    await u.main(page).getByRole('button', { name: 'إضافة صف' }).click(); await c.wait(1500);
    const cell = u.main(page).locator('table:visible tbody tr').first().locator('input:visible').first();
    const find = async (q: string) => { await cell.click(); await cell.fill(q); await c.wait(8000); return (await page.locator('.cs-option:visible').allInnerTexts()).map((v) => v.replace(/\s+/g, ' ')); };
    return { on: await find('QA-COA Offset'), off: await find('QA-COA Disable') };
  };
  await c.open(page, acc); if (!(await c.isOn(page, 'معطل'))) { await c.flip(page, 'معطل'); await c.save(page); }
  const r = await search();
  rec.check('E03-1', 'An enabled account of the company is offered', r.on.some((o) => o.includes('QA-COA Offset')), JSON.stringify(r.on));
  rec.check('E03-2', 'A disabled account is not offered', !r.off.some((o) => o.includes('QA-COA Disable')), JSON.stringify(r.off));
  await c.open(page, acc); if (await c.isOn(page, 'معطل')) { await c.flip(page, 'معطل'); await c.save(page); }
  rec.check('E03-3', 'Enabled again at the end', (await c.get(acc)).disabled === 0, '');
});
