// Delivery Note > Add > items table > "Edit Row" popup: values, limits, lists, Save / Cancel, effect on the table. Arabic interface.
import { test, type Page, type Locator } from '@playwright/test';
import { recorder } from './helpers/si-ui';
import { ITEM_A, ITEM_B, code, seed } from './helpers/ps-data';

const rec = recorder('dn-editrow');
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const TABS = ['المستودع والكمية', 'التسعير', 'الضرائب والمبالغ', 'الوزن والجودة', 'المراجع', 'الرقم التسلسلي والتشغيلة', 'المحاسبة'];
test.beforeAll(async () => { await seed(); });

const main = (p: Page) => p.getByRole('main');
async function openRow(p: Page, item = ITEM_A, qty = '') {
  await p.goto('about:blank'); await p.goto('/desk/shamel#/inventory/delivery-note/new', { timeout: 100_000 }); await w(p, 8000);
  await main(p).getByRole('button', { name: 'إضافة صف' }).first().click(); await w(p, 900);
  const it = main(p).locator('tbody tr').first().getByPlaceholder('صنف'); await it.click(); await it.fill(code(item)); await w(p, 3000); await p.getByRole('option').first().click(); await w(p, 3000);
  if (qty) { const q = main(p).locator('tbody tr').first().getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(qty); await q.press('Tab'); await w(p, 1500); }
  await main(p).locator('tbody tr').first().getByTitle('تعديل الصف').click(); await w(p, 2500);
  const dlg = p.locator('.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible').last();
  for (const t of TABS) { const b = dlg.getByText(t, { exact: true }).first(); if (await b.count()) { await b.click().catch(() => {}); await w(p, 500); } }
  return dlg;
}
const field = (dlg: Locator, label: string) => dlg.locator('label').filter({ hasText: label }).first().locator('xpath=ancestor::div[.//input or .//textarea][1]').locator('input, textarea').first();
const byPh = (dlg: Locator, ph: string) => dlg.locator(`input[placeholder="${ph}"]`).first();
const rowVals = (p: Page) => main(p).locator('tbody tr').first().locator('input').evaluateAll((e: any[]) => e.map((i) => i.placeholder + '=' + i.value)); // eslint-disable-line @typescript-eslint/no-explicit-any
const type = async (p: Page, loc: Locator, v: string) => { await loc.click(); await loc.fill(''); if (v) await loc.pressSequentially(v, { delay: 15 }); await loc.press('Tab'); await w(p, 600); return loc.inputValue(); };
const options = async (p: Page, loc: Locator, q = '') => { await loc.click(); if (q) await loc.fill(q); await w(p, 2500); const o = (await p.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter(Boolean); await p.keyboard.press('Escape'); await w(p, 500); return o; };

test('R1 quantity, UOM and picked qty inside the popup', async ({ page }) => {
  const dlg = await openRow(page); await page.screenshot({ path: 'Shamel/dn-results/er1.png' });
  const qty = field(dlg, 'الكمية *');
  rec.check('ER-01', 'Qty in the popup accepts numbers only', (await type(page, qty, 'ab12.5x')) === '12.5', await qty.inputValue());
  rec.check('ER-02', 'Qty in the popup stops at 100 characters', (await type(page, qty, '7'.repeat(120))).length === 100, String((await qty.inputValue()).length));
  await type(page, qty, '6');
  const u = await options(page, byPh(dlg, 'اختر وحدة القياس'));
  rec.note('ER-03a', 'UOM options', u.join(' | '));
  rec.check('ER-03', 'UOM is a list with the item UOMs', u.length >= 1, u.join(' | '));
  const picked = field(dlg, 'الكمية المنتقاة');
  rec.check('ER-04', 'Picked Qty is read-only before picking starts', (await picked.isDisabled()) || (await picked.getAttribute('readonly')) !== null, `disabled=${await picked.isDisabled()}`);
  const wh = byPh(dlg, 'اختر المستودع');
  rec.check('ER-05', 'Warehouse is read-only and filled from the item', (await wh.isDisabled()) && (await wh.inputValue()) === 'Stores - E', await wh.inputValue());
  await dlg.getByRole('button', { name: 'حفظ', exact: true }).click(); await w(page, 2500);
  const rv = await rowVals(page);
  rec.check('ER-06', 'Save in the popup writes the Qty to the table row', rv.filter((x) => x.endsWith('=6')).length >= 1, JSON.stringify(rv));
  rec.check('ER-07', 'Qty (In Stock UOM) follows the popup Qty', rv.filter((x) => x.endsWith('=6')).length >= 2, JSON.stringify(rv));
});

test('R2 Cancel discards, reopening shows saved values', async ({ page }) => {
  const dlg = await openRow(page, ITEM_A, '3'); const qty = field(dlg, 'الكمية *');
  rec.check('ER-08', 'The popup shows the Qty already typed in the table (3)', (await qty.inputValue()) === '3', `popup shows "${await qty.inputValue()}"`);
  await type(page, qty, '9'); await dlg.getByRole('button', { name: 'إلغاء', exact: true }).click(); await w(page, 1500);
  const rv = await rowVals(page);
  rec.check('ER-09', 'Cancel in the popup keeps the old Qty (3)', rv.some((x) => x.endsWith('=3')) && !rv.some((x) => x.endsWith('=9')), JSON.stringify(rv));
  await main(page).locator('tbody tr').first().getByTitle('تعديل الصف').click(); await w(page, 2000);
  const d2 = page.locator('.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible').last();
  rec.check('ER-10', 'Reopening the popup shows the table value, not the cancelled one', (await field(d2, 'الكمية *').inputValue()) === '3', await field(d2, 'الكمية *').inputValue());
});

test('R3 pricing section', async ({ page }) => {
  const dlg = await openRow(page, ITEM_A, '2');
  const o = await options(page, byPh(dlg, 'اختر نوع الهامش'));
  rec.note('ER-11a', 'margin types', o.join(' | ')); rec.check('ER-11', 'Margin Type offers Percentage and Amount', o.length >= 2, o.join(' | '));
  const rate = field(dlg, 'معدل/مبلغ الهامش');
  rec.check('ER-12', 'Margin rate accepts numbers only', /^[0-9.]*$/.test(await type(page, rate, 'a5b')), await rate.inputValue());
  const labels = (await dlg.locator('label:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim());
  rec.note('ER-13a', 'labels visible in the popup', labels.join(' | '));
  const want = ['سعر قائمة الأسعار', 'الخصم (%)', 'مبلغ الخصم', 'السعر', 'المبلغ'];
  const missing = want.filter((e) => !labels.some((l) => l.includes(e)));
  rec.check('ER-13', 'Pricing shows Price List Rate, Discount %, Discount Amount, Rate and Amount', missing.length === 0, `missing: ${missing.join(', ')}`);
});

test('R4 accounting section and item tax rate', async ({ page }) => {
  const dlg = await openRow(page);
  for (const [id, ph, name] of [['ER-14', 'اختر الحساب', 'Expense Account'], ['ER-15', 'اختر مركز التكلفة', 'Cost Center'], ['ER-16', 'اختر المشروع', 'Project']] as const) {
    const o = await options(page, byPh(dlg, ph)); rec.check(id, `${name} list opens and offers values`, o.length > 0 && o.some((x) => x !== 'إضافة جديد'), o.slice(0, 4).join(' | '));
  }
  const tr = byPh(dlg, 'Enter Item Tax Rate').or(dlg.locator('input[placeholder*="Tax Rate"]')).first();
  rec.check('ER-17', 'Item Tax Rate placeholder is translated in the Arabic interface', !/Enter Item Tax Rate/.test((await tr.getAttribute('placeholder')) ?? ''), (await tr.getAttribute('placeholder')) ?? '');
  rec.check('ER-18', 'Item Tax Rate accepts numbers only', /^[0-9.]*$/.test(await type(page, tr, 'x7y')), await tr.inputValue());
});

test('R5 change and delete the item of an added row (sheet row 19)', async ({ page }) => {
  const dlg = await openRow(page, ITEM_A, '2');
  const item = dlg.locator('input').first(); const locked = await item.isDisabled();
  rec.note('ER-19a', 'item control in the popup', `disabled=${locked} value=${await item.inputValue()}`);
  let changed = false;
  if (!locked) { await item.click(); await item.fill(code(ITEM_B)); await w(page, 3000); const o = page.getByRole('option').first(); if (await o.count()) { await o.click(); await w(page, 2500); changed = true; } }
  await dlg.getByRole('button', { name: 'حفظ', exact: true }).click(); await w(page, 2500);
  const rv = await rowVals(page);
  rec.check('ER-19', 'The item of a row can be changed from the popup and the table follows', changed && rv.some((x) => x.includes(code(ITEM_B))), `locked=${locked} ${JSON.stringify(rv)}`);
  await main(page).locator('tbody tr').first().locator('.sr-checkbox').first().click(); await w(page, 800);
  const del = main(page).getByRole('button').filter({ hasText: /حذف/ }).first(); const hasDel = await del.count();
  if (hasDel) { await del.click(); await w(page, 1500); if (await page.locator('.shamel-btn-confirm:visible').count()) { await page.locator('.shamel-btn-confirm:visible').click(); await w(page, 1500); } }
  const left = await main(page).locator('tbody tr').count();
  rec.check('ER-20', 'A selected row can be deleted', hasDel > 0 && left === 0, `delete button=${hasDel} rows left=${left}`);
  rec.note('ER-20a', 'buttons after selecting a row', (await main(page).locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean).join(' | '));
});

test('R6 Item Information read-only fields and description', async ({ page }) => {
  const dlg = await openRow(page); const t = (await dlg.innerText()).replace(/\s+/g, ' ');
  rec.check('ER-21', 'Item Group shows the item group (Services)', /مجموعة الأصناف\s*Services/.test(t), t.slice(t.indexOf('مجموعة الأصناف'), t.indexOf('مجموعة الأصناف') + 40));
  const desc = dlg.locator('textarea').first(); await desc.fill('d'.repeat(560));
  rec.check('ER-22', 'Description stops at 500 and shows the counter', (await desc.inputValue()).length === 500 && /500\/500/.test(await dlg.innerText()), String((await desc.inputValue()).length));
  rec.check('ER-23', 'Item Name, Item Group, Customer Item Code and Brand Name are shown', ['اسم الصنف', 'مجموعة الأصناف', 'كود صنف العميل', 'اسم العلامة التجارية'].every((l) => t.includes(l)), t.slice(0, 200));
});
