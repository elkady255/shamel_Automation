// Account list actions (SRS p.3-4). Only QA-COA rows are ever selected; nothing is deleted.
import { test, type Page } from '@playwright/test';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';

const { u, api } = c;
const rec = recorder('coa-c-list');
test.use({ viewport: { width: 1500, height: 1300 }, actionTimeout: 20_000, acceptDownloads: true });
test.describe.configure({ mode: 'default' });
test.setTimeout(400_000);

const rows = (p: Page) => u.main(p).locator('tbody tr');
/** Opens the list filtered on a text (search box searches by ID). */
async function list(p: Page, q: string) {
  await u.open(p, c.LIST);
  const box = u.main(p).locator('input[placeholder="البحث باستخدام ID"]');
  await box.fill(q); await box.press('Enter'); await c.wait(7000);
}
/** Ticks the row of a QA account. */
async function tick(p: Page, text: string) {
  if (!/QA-COA/.test(text)) throw new Error('only QA rows may be selected');
  await rows(p).filter({ hasText: text }).first().locator('input[type=checkbox]').click({ force: true }); await c.wait(900);
}
const bar = (p: Page, cls: string) => u.main(p).locator(`button.${cls}:visible`).first();
const key = () => c.run();

test('C01 search, selection and action bar', async ({ page }) => {
  await list(page, `QA-COA Offset ${key()}`);
  rec.check('C01-1', 'Search by ID finds the account', (await rows(page).filter({ hasText: `QA-COA Offset ${key()}` }).count()) === 1, (await rows(page).allInnerTexts()).join(' | '));
  await list(page, 'QA-COA');
  const n = await rows(page).count();
  await tick(page, `QA-COA Offset ${key()}`);
  const names = ['تعديل', 'تصدير', 'اسناد', 'إلغاء الإسناد', 'إضافة وسوم', 'طباعة', 'حذف'];
  const text = await c.body(page);
  rec.check('C01-2', 'Action bar shows Edit, Export, Assign, Clear assignment, Add tags, Print, Delete', names.every((x) => text.includes(x)), text.slice(-200));
  await tick(page, `QA-COA Offset ${key()}`);
  rec.check('C01-3', 'Action bar disappears when nothing is selected', (await bar(page, 'tc-edit-btn').count()) === 0, '');
  const all = await rows(page).allInnerTexts();
  if (!all.every((r) => r.includes('QA-COA'))) { rec.note('C01-4', 'header selection skipped: the page shows non QA rows', all.join(' | ')); return; }
  await u.main(page).locator('thead input[type=checkbox]').first().click({ force: true }); await c.wait(1200);
  const checked = await rows(page).locator('input[type=checkbox]:checked').count();
  rec.check('C01-4', 'Header checkbox selects all rows of the page', checked === n, `${checked}/${n}`);
  const number = await rows(page).filter({ hasText: `QA-COA Offset ${key()}` }).first().locator('td').last().innerText().catch(() => 'row not shown');
  rec.note('C01-5', 'number cell of an account without number', JSON.stringify(number));
});

test('C02 bulk Edit pop-up', async ({ page }) => {
  await list(page, 'QA-COA Mover'); await tick(page, `QA-COA Mover ${key()}`);
  await bar(page, 'tc-edit-btn').click(); await c.wait(3000);
  const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible').last();
  const t = (await m.innerText()).replace(/\s+/g, ' ');
  rec.check('C02-1', 'Edit opens a pop-up with Field (and an Update button)', t.includes('الحقل') && t.includes('تحديث'), t);
  let s = await c.capture(page, () => m.getByRole('button', { name: 'تحديث' }).click({ force: true }), 3000);
  rec.check('C02-2', 'Field is mandatory', s.calls === 0 && (await m.isVisible()), `${s.msg}`);
  const field = m.locator('input:visible').first(); await field.click(); await c.wait(1500);
  const fields = (await page.locator('.cs-option:visible').allInnerTexts()).map((x) => x.trim());
  rec.note('C02-3', 'editable fields', fields.join(' ، '));
  rec.check('C02-3', 'Company cannot be bulk edited', !fields.includes('الشركة'), fields.join(' ، '));
  rec.check('C02-4', 'Hidden fields (Account Category, Tax Rate) are not offered', !fields.some((f) => /فئة الحساب|معدل|نسبة الضريبة/.test(f)), fields.join(' ، '));
  rec.check('C02-5', 'Only fields of the Account screen are offered', !fields.includes('تضمين في الإجمالي'), fields.join(' ، '));
  const pick = async (name: string) => { await field.click(); await field.fill(''); await c.wait(900); await page.locator('.cs-option:visible').filter({ hasText: new RegExp('^\\s*' + name + '\\s*$') }).first().click(); await c.wait(2500); };
  const shape = async () => m.evaluate((e: any) => `${e.innerText.replace(/\s+/g, ' ')} :: ${[...e.querySelectorAll('input, textarea, select')].map((i: any) => i.type).join(',')}`); // eslint-disable-line @typescript-eslint/no-explicit-any
  const shapes: Record<string, string> = {};
  for (const f of fields) { await pick(f).catch(() => {}); shapes[f] = await shape(); await page.screenshot({ path: `Shamel/coa-results/c02-${fields.indexOf(f)}.png` }); }
  rec.note('C02-6', 'value control per field', JSON.stringify(shapes));
  rec.check('C02-6', 'Value control changes with the chosen field', new Set(Object.values(shapes).map((v) => v.split(' :: ')[1])).size > 1, JSON.stringify(Object.values(shapes).map((v) => v.split(' :: ')[1])));
  await pick('الحساب الأب'); s = await c.capture(page, () => m.getByRole('button', { name: 'تحديث' }).click({ force: true }), 3000);
  rec.check('C02-7', 'A mandatory field (Parent Account) cannot be saved empty', s.calls === 0 || s.status >= 400, c.show(s));
  await c.closeAll(page);
});

test('C03 bulk edit of two accounts', async ({ page }) => {
  await list(page, 'QA-COA');
  const a = c.data().mover, b = c.data().emptygroup;
  await tick(page, `QA-COA Mover ${key()}`); await tick(page, `QA-COA Empty Group ${key()}`);
  await bar(page, 'tc-edit-btn').click(); await c.wait(3000);
  const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible').last();
  const field = m.locator('input:visible').first(); await field.click(); await c.wait(1200);
  await page.locator('.cs-option:visible').filter({ hasText: 'يجب أن يكون الرصيد' }).first().click(); await c.wait(2500);
  await m.locator('input:visible').nth(1).click(); await c.wait(1200);
  await page.locator('.cs-option:visible').filter({ hasText: 'دائن' }).first().click(); await c.wait(1200);
  const s = await c.capture(page, () => m.getByRole('button', { name: 'تحديث' }).click({ force: true }), 6000);
  const [x, y] = [await c.get(a), await c.get(b)];
  rec.check('C03-1', 'Bulk edit updates every selected account', x.balance_must_be === 'Credit' && y.balance_must_be === 'Credit', `${c.show(s)} ${x.balance_must_be}/${y.balance_must_be}`);
  rec.check('C03-2', 'Success message is shown', /بنجاح|تم/.test(s.msg), s.msg);
});

test('C04 export, assign, tags, print', async ({ page }) => {
  const acc = c.data().offset;
  const select = async () => { await list(page, `QA-COA Offset ${key()}`); await tick(page, `QA-COA Offset ${key()}`); };
  const snap = async (id: string, cls: string) => {
    await select();
    const dl = page.waitForEvent('download', { timeout: 15_000 }).catch(() => null);
    const popup = page.waitForEvent('popup', { timeout: 10_000 }).catch(() => null);
    await c.watch(page); await bar(page, cls).click(); await c.wait(4000);
    const [d, w] = [await dl, await popup];
    const t = await c.dialogText(page); await page.screenshot({ path: `Shamel/coa-results/${id}.png` });
    rec.note(id, cls, `download=${d?.suggestedFilename() ?? ''} popup=${w?.url().slice(0, 150) ?? ''} ${await c.flashed(page)} :: ${t.slice(0, 700)}`);
    return { d, w, t };
  };
  const e = await snap('C04-1', 'tc-export-btn'); rec.check('C04-1', 'Export produces a file or opens export options', !!e.d || e.t.length > 0, e.t);
  const a = await snap('C04-2', 'assign-modal-icon'); rec.check('C04-2', 'Assign opens the assignment pop-up', a.t.length > 0, a.t);
  const g = await snap('C04-4', 'tc-tags-btn'); rec.check('C04-4', 'Add tags opens a pop-up', g.t.length > 0, g.t);
  const p = await snap('C04-6', 'print'); rec.check('C04-6', 'Print opens a print view', !!p.w || !!p.d || p.t.length > 0, `${p.w?.url()} ${p.t}`);
  const cl = await snap('C04-3', 'clear-assign-btn'); rec.note('C04-3b', 'clear assignment', cl.t);
  rec.note('C04-7', 'assign/tags stored', JSON.stringify(await api.list('Account', [['name', '=', acc]], ['_assign', '_user_tags'])));
});

test('C05 delete from the list: cancel, and a linked account', async ({ page }) => {
  await list(page, `QA-COA Convert ${key()}`); await tick(page, `QA-COA Convert ${key()}`);
  await bar(page, 'tc-btn--danger').click(); await c.wait(2500);
  const t = await c.dialogText(page);
  rec.check('C05-1', 'Delete asks for confirmation', t.length > 0, t);
  await c.closeAll(page);
  rec.check('C05-2', 'Cancel keeps the account', (await c.find(`QA-COA Convert ${key()}`)).length === 1, '');
  if ((await api.list('Account', [['parent_account', '=', c.data().conv]])).length === 0) { rec.note('C05-3', 'skipped: the account has no child', ''); return; }
  if (!(await bar(page, 'tc-btn--danger').count())) await tick(page, `QA-COA Convert ${key()}`);
  await bar(page, 'tc-btn--danger').click(); await c.wait(2500);
  const s = await c.capture(page, () => page.locator('.shamel-btn-confirm:visible, .base-modal:visible button:has-text("حذف"), .base-modal:visible button:has-text("نعم")').last().click(), 5000);
  await page.screenshot({ path: 'Shamel/coa-results/c05-linked.png' });
  rec.check('C05-3', 'A linked account (group with child) is not deleted', (await c.find(`QA-COA Convert ${key()}`)).length === 1, c.show(s));
  rec.check('C05-4', 'A message explains why', s.msg.length > 0, s.msg);
  const links = await c.dialog(page).locator('a').evaluateAll((x: any[]) => x.map((l) => l.innerText)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.check('C05-5', 'Linked records are shown as links', links.length > 0, `links=${JSON.stringify(links)}`);
});
