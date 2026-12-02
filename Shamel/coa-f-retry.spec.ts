// Retries: tags, export, bulk edit, header selection, rename with history, "Not saved" mark after creating.
import { test, type Page } from '@playwright/test';
import fs from 'fs';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';

const { u, api } = c;
const rec = recorder('coa-f-retry');
test.use({ viewport: { width: 1500, height: 1400 }, actionTimeout: 20_000, acceptDownloads: true });
test.describe.configure({ mode: 'default' });
test.setTimeout(400_000);
const D = () => c.data();
async function list(p: Page, q: string) {
  await u.open(p, c.LIST);
  const box = u.main(p).locator('input[placeholder="البحث باستخدام ID"]'); await box.fill(q); await box.press('Enter'); await c.wait(9000);
}
const rows = (p: Page) => u.main(p).locator('tbody tr');
const tick = async (p: Page, text: string) => { if (!/QA-COA/.test(text)) throw new Error('QA only'); await rows(p).filter({ hasText: text }).first().locator('input[type=checkbox]').click({ force: true }); await c.wait(900); };
async function fixture(key: string, label: string) {
  if (D()[key]) return D()[key];
  const doc = await api.insert('Account', { company: c.CO, account_name: `QA-COA ${label} ${c.run()}`, parent_account: D().group });
  c.remember(key, doc.name); return doc.name as string;
}

test('F01 tag from the details toolbar', async ({ page }) => {
  const acc = D().cash; const calls: string[] = [];
  page.on('response', async (r) => { if (/tag/i.test(r.url()) && r.request().method() !== 'GET') calls.push(`${r.status()} ${r.url().split('/api/')[1]} ${(await r.text().catch(() => '')).slice(0, 200)}`); });
  await c.open(page, acc); await u.main(page).locator('button.cd-tool-btn[title="الوسوم"]').click(); await c.wait(3000);
  const input = page.locator('input[placeholder*="اسم الوسم"]'); await input.click(); await input.pressSequentially('qa-coa'); await c.wait(800);
  await input.locator('xpath=ancestor::div[.//button][1]').locator('button').filter({ hasText: 'إضافة' }).first().click(); await c.wait(10_000);
  await page.screenshot({ path: 'Shamel/coa-results/f01-tag.png' });
  const x = (await api.list('Account', [['name', '=', acc]], ['_user_tags']))[0];
  rec.check('F01-1', 'A tag is added to the account', String(x._user_tags).includes('qa-coa'), `${x._user_tags} ${JSON.stringify(calls)}`);
});

test('F02 export the selected account', async ({ page }) => {
  await list(page, D().offset); await tick(page, 'QA-COA Offset');
  await u.main(page).locator('button.tc-export-btn:visible').click(); await c.wait(3000);
  await page.getByText('تحديد الكل', { exact: true }).filter({ visible: true }).last().click(); await c.wait(800);
  const dl = page.waitForEvent('download', { timeout: 40_000 }).catch(() => null);
  await page.locator('button:visible').filter({ hasText: /^\s*تصدير\s*$/ }).last().click();
  const d = await dl; let content = '';
  if (d) { const p = 'Shamel/coa-results/export.csv'; await d.saveAs(p); content = fs.readFileSync(p, 'utf8'); }
  await c.wait(2000);
  rec.check('F02-1', 'Export downloads a file with the selected account and the list columns', !!d && content.includes('QA-COA Offset') && content.split('\n').filter((l) => l.trim()).length === 2, `${d?.suggestedFilename()} :: ${content.slice(0, 300)}`);
});

test('F03 header selection and bulk edit of two accounts', async ({ page }) => {
  const a = await fixture('bulka', 'Bulk A'), b = await fixture('bulkb', 'Bulk B');
  await list(page, 'QA-COA Bulk');
  const all = await rows(page).allInnerTexts();
  if (!(all.length === 2 && all.every((r) => r.includes('QA-COA Bulk')))) throw new Error('unexpected rows ' + all.join(' | '));
  await u.main(page).locator('thead input[type=checkbox]').first().click({ force: true }); await c.wait(1200);
  rec.check('F03-1', 'Header checkbox selects all rows of the page', (await rows(page).locator('input[type=checkbox]:checked').count()) === 2, '');
  await u.main(page).locator('button.tc-edit-btn:visible').click(); await c.wait(3000);
  const field = page.getByText('الحقل', { exact: false }).locator('xpath=ancestor::div[.//input][1]').locator('input:visible').last();
  await field.click(); await c.wait(1500);
  await page.locator('.cs-option:visible').filter({ hasText: 'يجب أن يكون الرصيد' }).first().click(); await c.wait(3000);
  await page.screenshot({ path: 'Shamel/coa-results/f03-edit.png' });
  await page.getByText('اختر قيمة', { exact: true }).click(); await c.wait(1500);
  await page.screenshot({ path: 'Shamel/coa-results/f03-values.png' });
  rec.note('F03-v', 'values offered', (await page.locator('.select-dropdown:visible, .select-options:visible, ul:visible').allInnerTexts()).join(' | ').slice(-300));
  await page.getByText('دائن', { exact: true }).filter({ visible: true }).last().click(); await c.wait(1500);
  const s = await c.capture(page, () => page.locator('button:visible').filter({ hasText: /^\s*تحديث\s*$/ }).last().click(), 6000);
  const [x, y] = [await c.get(a), await c.get(b)];
  rec.check('F03-2', 'Bulk edit updates every selected account', x.balance_must_be === 'Credit' && y.balance_must_be === 'Credit', `${c.show(s)} ${x.balance_must_be}/${y.balance_must_be}`);
  rec.check('F03-3', 'Success message is shown', /بنجاح/.test(s.msg), s.msg);
});

test('F04 rename an account that has transactions', async ({ page }) => {
  const acc = D().free; const gl = (n: string) => api.list('GL Entry', [['account', '=', n], ['is_cancelled', '=', 0]], ['name'], 50);
  const before = (await gl(acc)).length, newName = `QA-COA Free Renamed ${c.run()}`;
  await c.open(page, acc); await u.main(page).getByRole('button', { name: 'الإجراءات' }).first().click(); await c.wait(1200);
  await page.getByText('تحديث اسم ورقم الحساب', { exact: true }).filter({ visible: true }).last().click(); await c.wait(2000);
  await page.locator('.acc-rename input').first().fill(newName);
  const r = await c.capture(page, () => page.locator('.acc-rename-confirm:visible').click(), 10_000);
  const now = await api.list('Account', [['company', '=', c.CO], ['account_name', '=', newName]]);
  const moved = now[0] ? (await gl(now[0].name)).length : 0; if (now[0]) c.remember('free', now[0].name);
  rec.check('F04-1', 'Renaming an account with transactions keeps its ledger entries on the new name', now.length === 1 && moved === before && before > 0, `${before} -> ${moved} ${c.show(r)}`);
});

test('F05 the screen right after creating an account', async ({ page }) => {
  const name = `QA-COA After Save ${c.run()}`;
  if ((await c.find(name)).length) return;
  await c.fill(page, { name, parent: `QA-COA Group ${c.run()}` }); await c.save(page); await c.wait(8000);
  await page.screenshot({ path: 'Shamel/coa-results/f05-after-create.png' });
  const t = await c.body(page);
  rec.check('F05-1', 'After creating, the details screen is not marked "Not saved"', !t.includes('غير محفوظ') && (await page.getByText('تغييرات غير محفوظة').filter({ visible: true }).count()) === 0, t.slice(0, 200));
});
