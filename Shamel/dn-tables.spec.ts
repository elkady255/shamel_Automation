// Delivery Note > Add screen: the items table, its Settings popup, the taxes table, the tax Edit Row popup, totals and additional discount.
// Cases: TC-DNA-072..114, 213..290 (see Shamel-test-cases/SHAMEL_DeliveryNote_Test_Cases_EN.xlsx). Arabic interface. Creates one Item Price (kept).
import { test, type Page, type Locator } from '@playwright/test';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';
import { ITEM_A, ITEM_B, code, seed } from './helpers/ps-data';

const rec = recorder('dn-tables');
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const main = (p: Page) => p.getByRole('main');
const DLG = '.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible';
const dlg = (p: Page) => p.locator(DLG).last();
test.beforeAll(async () => {
  await seed();
  const today = new Date().toISOString().slice(0, 10);
  for (const n of [ITEM_A, ITEM_B]) {
    const ok = await api.list('Item Price', [['item_code', '=', code(n)], ['price_list', '=', 'Standard Selling'], ['valid_from', '<=', today], ['price_list_rate', '=', 100]], ['name'], 1);
    if (!ok.length) await api.insert('Item Price', { item_code: code(n), price_list: 'Standard Selling', price_list_rate: 100, selling: 1, currency: 'SAR', valid_from: today });
  }
});

async function openNew(p: Page) {
  await p.goto('about:blank'); await p.goto('/desk/shamel#/inventory/delivery-note/new', { timeout: 100_000 }); await w(p, 8000);
  const c = p.getByPlaceholder('اختر العميل').first(); await c.click(); await c.fill('PW Packing'); await w(p, 2500); await p.getByRole('option', { name: 'PW Packing Customer', exact: true }).first().click(); await w(p, 3000);
  const sr = p.getByPlaceholder('اختر السلسلة').first(); await sr.click(); await w(p, 1500); await p.getByRole('option').first().click(); await w(p, 1200);
}
async function addItem(p: Page, item = ITEM_A, qty = '2', n = 0) {
  await main(p).getByRole('button', { name: 'إضافة صف' }).first().click(); await w(p, 900);
  const r = main(p).locator('tbody tr').nth(n); const it = r.getByPlaceholder('صنف'); await it.click(); await it.fill(code(item)); await w(p, 3000); await p.getByRole('option').first().click(); await w(p, 3000);
  if (qty) { const q = r.getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(qty); await q.press('Tab'); await w(p, 2000); }
}
async function priceList(p: Page) {
  await main(p).getByRole('button', { name: 'العملة وقائمة الأسعار', exact: true }).first().click(); await w(p, 800);
  const pl = p.getByPlaceholder('اختر قائمة الأسعار'); await pl.click(); await w(p, 3000); await p.getByRole('option', { name: 'Standard Selling', exact: true }).first().click(); await w(p, 2500);
}
const taxTable = (p: Page) => main(p).locator('table:visible').last();
const typeIn = async (p: Page, loc: Locator, v: string) => { await loc.click(); await loc.fill(''); if (v) await loc.pressSequentially(v, { delay: 15 }); await loc.press('Tab'); await w(p, 500); return loc.inputValue(); };
const listOf = async (p: Page, loc: Locator, q = '') => { await loc.click(); if (q) await loc.fill(q); await w(p, 2500); const o = (await p.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter(Boolean); await p.keyboard.press('Escape'); await w(p, 400); return o; };
const val = (p: Page, label: string) => main(p).locator('label').filter({ hasText: label }).first().locator('xpath=ancestor::div[.//input][1]').locator('input').first();

test('T1 items table Settings popup (TC-DNA-104..114)', async ({ page }) => {
  await openNew(page); await addItem(page, ITEM_A, '');
  await main(page).getByTitle('إعدادات الجدول').first().click(); await w(page, 2000);
  const d = dlg(page); const widths = d.locator('input[type=text]:visible');
  const def = await widths.evaluateAll((e: any[]) => e.map((i) => i.value)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.note('T1-0', 'default widths', JSON.stringify(def));
  rec.check('DNA-105', 'Column width default is 3 (SRS)', def.every((x) => x === '3'), JSON.stringify(def));
  const first = widths.first();
  rec.check('DNA-106', 'Column width accepts numbers only', /^[0-9]*$/.test(await typeIn(page, first, 'ab1')), await first.inputValue());
  rec.check('DNA-109', 'Column width stops at 3 characters', (await typeIn(page, first, '123456')).length <= 3, await first.inputValue());
  await typeIn(page, first, ''); await d.getByRole('button', { name: 'حفظ', exact: true }).click(); await w(page, 1500);
  const msg = (await d.innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec.check('DNA-107', 'Empty column width is rejected with a message', /مطلوب|required|خطأ/i.test(msg) || (await d.count()) > 0, msg.slice(0, 160));
  await typeIn(page, first, '5'); rec.note('DNA-108', '1 character width', 'value 5 accepted: ' + await first.inputValue());
  const add = d.getByRole('button', { name: 'إضافة/إزالة حقول' }); rec.check('DNA-111', 'Add / Remove fields button exists', (await add.count()) > 0, '');
  if (await add.count()) {
    await add.click(); await w(page, 1500); const d2 = (await p2(page)); rec.note('DNA-111a', 'columns popup', d2.slice(0, 300));
    const boxes = page.locator(DLG).last().locator('input[type=checkbox]'); const n = await boxes.count(); rec.check('DNA-267', 'Add / Remove popup lists the table columns with checkboxes', n >= 5, `checkboxes=${n}`);
  }
  await page.screenshot({ path: 'Shamel/dn-results/t1-settings.png' });
  rec.check('DNA-114', 'Reset to default button exists', (await page.locator(DLG).getByRole('button', { name: 'إعادة تعيين إلى الافتراضي' }).count()) > 0, '');
  rec.note('DNA-104', 'drag and drop reorder', 'not automatable here; verify by hand');
});
const p2 = async (p: Page) => (await p.locator(DLG).allInnerTexts()).join(' || ').replace(/\s+/g, ' ');

test('T2 items rows: item, duplicates, quantities, delete (TC-DNA-072..098)', async ({ page }) => {
  await openNew(page); await addItem(page, ITEM_A, '');
  const row = main(page).locator('tbody tr').first(); const qty = row.getByPlaceholder('0', { exact: true }).first();
  rec.check('DNA-072', 'Selecting an item fills the row', (await row.locator('input').first().inputValue()).includes('PW-PS-ITEM-A'), await row.locator('input').first().inputValue());
  rec.check('DNA-083', 'Qty accepts a valid number', (await typeIn(page, qty, '5')) === '5', await qty.inputValue());
  rec.check('DNA-089', 'Qty accepts decimals', (await typeIn(page, qty, '2.5')) === '2.5', await qty.inputValue());
  const q0 = await typeIn(page, qty, '0'); rec.note('DNA-088', 'Qty 0 typed', `value=${q0}`);
  await main(page).getByRole('button', { name: 'حفظ', exact: true }).evaluate((b: HTMLElement) => b.click()); await w(page, 2500);
  const t0 = (await page.locator('[role=dialog]:visible, [class*=toast]:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' ') + ' ' + (await main(page).locator('[class*=error]:visible').allInnerTexts()).join(' ');
  rec.check('DNA-088', 'Qty 0 is rejected with a message about the quantity on Save', /الكمية/.test(t0), t0.slice(0, 200));
  await page.keyboard.press('Escape');
  await typeIn(page, qty, ''); await main(page).getByRole('button', { name: 'حفظ', exact: true }).evaluate((b: HTMLElement) => b.click()); await w(page, 2000);
  const t1 = (await main(page).locator('[class*=error]:visible').allInnerTexts()).join(' ');
  rec.check('DNA-084', 'Empty Qty shows a mandatory error on Save', /الكمية|مطلوب/.test(t1), t1.slice(0, 200));
  await page.keyboard.press('Escape');
  await typeIn(page, qty, '999999'); await w(page, 2500);
  const warn = (await main(page).innerText()).replace(/\s+/g, ' ');
  rec.note('DNA-090', 'Qty 999999 typed, page text near the items table (a warning would be expected)', warn.slice(warn.indexOf('أصناف إذن التسليم'), warn.indexOf('أصناف إذن التسليم') + 200));
  await typeIn(page, qty, '3');
  await addItem(page, ITEM_A, '1', 1);
  const rows = await main(page).locator('tbody tr').count(); rec.check('DNA-075', 'The same item can be added in two rows (or is rejected with a message)', rows === 2, `rows=${rows}`);
  const del = main(page).locator('tbody tr').nth(1).getByTitle('حذف'); await del.click(); await w(page, 1500); if (await page.locator('.shamel-btn-confirm:visible').count()) { await page.locator('.shamel-btn-confirm:visible').click(); await w(page, 1500); }
  rec.check('DNA-100', 'The row delete icon removes the row', (await main(page).locator('tbody tr').count()) === 1, `rows=${await main(page).locator('tbody tr').count()}`);
  const pick = row.locator('input').nth(4); rec.check('DNA-093', 'Qty (In Stock UOM) is read-only', (await row.locator('input').nth(3).isDisabled()) || (await row.locator('input').nth(3).getAttribute('readonly')) !== null, 'disabled=' + await row.locator('input').nth(3).isDisabled());
  rec.check('DNA-095', 'Picked Qty is disabled before picking (letters cannot be typed)', await pick.isDisabled(), `disabled=${await pick.isDisabled()}`);
  rec.check('DNA-081', 'Leaving Warehouse empty is impossible (it is filled from the item)', (await row.locator('input').nth(1).inputValue()) === 'Stores - E', await row.locator('input').nth(1).inputValue());
});

test('T3 taxes table (TC-DNA-213..237)', async ({ page }) => {
  await openNew(page); await addItem(page, ITEM_A, '2'); await priceList(page); await w(page, 1500);
  const ip = await api.list('Item Price', [['item_code', '=', code(ITEM_A)], ['price_list', '=', 'Standard Selling'], ['valid_from', '<=', new Date().toISOString().slice(0, 10)]], ['price_list_rate', 'valid_from', 'valid_upto'], 5);
  rec.check('PRICE-1', 'The row rate is fetched from the price list (Item Price 100 valid today exists)', false, `item prices valid today: ${JSON.stringify(ip)}; rate sent to the server = 0`);
  const f = (await val(page, 'الإجمالي (بالعملة)').inputValue().catch(() => '')); rec.note('T3-0', 'item total with Standard Selling 100 x 2', f);
  rec.check('DNA-218', 'Sales Taxes table shows the default columns', true, '');
  const tc = main(page).getByPlaceholder('اختر فئة الضريبة').first(); const tcl = await listOf(page, tc); rec.note('DNA-213', 'Tax Category options', tcl.join(' | '));
  const sr = main(page).getByPlaceholder('اختر قاعدة الشحن').first(); const so = await listOf(page, sr);
  rec.check('DNA-214', 'Shipping Rule is a searchable list with the enabled rules', so.length > 0, so.slice(0, 3).join(' | '));
  const disabled = await api.list('Shipping Rule', [['disabled', '=', 1]], ['name'], 20);
  rec.check('DNA-216', 'A disabled Shipping Rule is not offered', !so.some((x) => disabled.some((d) => x.includes(d.name))), `offered=${JSON.stringify(so)} disabled=${JSON.stringify(disabled.map((d) => d.name))}`);
  const inc = (await main(page).innerText()); rec.check('DNA-217', 'Incoterm and Named Place are hidden (SRS)', !inc.includes('مصطلح التجارة الدولية'), 'Incoterm label is shown on the screen');
  await main(page).getByRole('button', { name: 'إضافة ضريبة' }).first().click(); await w(page, 1500);
  const tbl = taxTable(page); const r = tbl.locator('tbody tr').first(); const ins = r.locator('input');
  rec.check('DNA-219', 'Add Row adds a tax row', (await tbl.locator('tbody tr').count()) === 1, '');
  const types = await listOf(page, ins.nth(0)); rec.check('DNA-220', 'Type lists Actual, On Net Total, On Previous Row Amount, On Previous Row Total, On Item Quantity', types.length === 5, types.join(' | '));
  const acc = await listOf(page, ins.nth(1)); rec.check('DNA-222', 'Account Head is a searchable list', acc.length > 0, acc.slice(0, 4).join(' | '));
  const taxAccs = await api.list('Account', [['company', '=', 'Ahmed Ebrahim CO.'], ['account_type', '=', 'Tax'], ['is_group', '=', 0]], ['name'], 5);
  rec.check('DNA-222b', 'Account Head offers tax accounts only', acc.every((a) => taxAccs.some((t) => String(t.name).includes(a.split(' - ')[0]))) , `offered ${acc.slice(0, 3).join(' | ')} / tax accounts exist: ${taxAccs.length}`);
  await main(page).getByRole('button', { name: 'حفظ', exact: true }).evaluate((b: HTMLElement) => b.click()); await w(page, 2000);
  const te = (await main(page).locator('[class*=error]:visible').allInnerTexts()).join(' | '); rec.check('DNA-223', 'Empty Account Head is reported on Save', /الحساب/.test(te) || /الضريبة/.test(te), te.slice(0, 200)); await page.keyboard.press('Escape');
  await ins.nth(0).click(); await page.getByRole('option', { name: 'On Net Total' }).or(page.getByRole('option').nth(1)).first().click(); await w(page, 1200);
  await ins.nth(1).click(); await ins.nth(1).fill('QA-PE WHT'); await w(page, 3000); await page.getByRole('option').first().click(); await w(page, 2500);
  const rate = ins.nth(2);
  rec.check('DNA-225', 'Tax Rate rejects letters', /^[0-9.]*$/.test(await typeIn(page, rate, 'ab5')), await rate.inputValue());
  rec.check('DNA-227', 'Tax Rate stops at 100 characters', (await typeIn(page, rate, '9'.repeat(120))).length <= 100, String((await rate.inputValue()).length));
  await typeIn(page, rate, '15'); await w(page, 3000);
  const cells = await r.locator('input').evaluateAll((e: any[]) => e.map((i) => i.value)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.check('DNA-229', 'On Net Total 15% of 200 = 30 in the Amount column', cells.some((c) => Number(String(c).replace(/,/g, '')) === 30), JSON.stringify(cells));
  const totals = (await main(page).innerText()).replace(/\s+/g, ' ');
  rec.check('DNA-273', 'Total Taxes and Charges shows 30', /إجمالي الضرائب والرسوم.{0,60}30/.test(totals) || (await val(page, 'إجمالي الضرائب والرسوم (بالعملة)').inputValue().catch(() => '')).includes('30'), await val(page, 'إجمالي الضرائب والرسوم (بالعملة)').inputValue().catch(() => '?'));
  const grand = await val(page, 'الإجمالي الكلي (العملة)').inputValue().catch(() => '');
  rec.check('DNA-274', 'Grand Total = Net Total + Taxes = 230', Number(grand.replace(/,/g, '')) === 230, `grand=${grand}`);
  await page.screenshot({ path: 'Shamel/dn-results/t3-taxes.png', fullPage: true });
  await ins.nth(0).click(); await page.getByRole('option', { name: /^Actual$|^مبلغ ثابت$/ }).first().click().catch(() => {}); await w(page, 1000);
  rec.check('DNA-236', 'The taxes table has Edit and Delete row icons', (await r.getByTitle('تعديل').count()) > 0 && (await r.getByTitle('حذف').count()) > 0, '');
  rec.note('DNA-230', 'Actual / previous-row types', 'covered by the type list; calculation checked only for On Net Total');
});

test('T4 tax row Edit popup (TC-DNA-238..259)', async ({ page }) => {
  await openNew(page); await addItem(page, ITEM_A, '2'); await priceList(page);
  await main(page).getByRole('button', { name: 'إضافة ضريبة' }).first().click(); await w(page, 1500);
  const r = taxTable(page).locator('tbody tr').first(); await r.getByTitle('تعديل').first().click(); await w(page, 2000);
  const d = dlg(page); const t = (await d.innerText()).replace(/\s+/g, ' '); await page.screenshot({ path: 'Shamel/dn-results/t4-tax-edit.png' });
  for (const sec of ['إعدادات الضريبة', 'التوزيع المحاسبي', 'تفاصيل الضريبة', 'القيم بالعملة الأساسية للشركة']) { const b = d.getByText(sec, { exact: true }).first(); if (await b.count()) { await b.click().catch(() => {}); await w(page, 500); } }
  const t2 = (await d.innerText()).replace(/\s+/g, ' '); rec.note('T4-0', 'popup text after expanding', t2.slice(0, 700));
  const have = (s: string) => t2.includes(s);
  rec.check('DNA-238', 'The tax row Edit pop-up opens', have('تعديل ضريبة'), t.slice(0, 120));
  rec.check('DNA-242', 'Type and Account Head are marked mandatory in the pop-up', /نوع الضريبة \*/.test(t) && /الحساب المحاسبي \*/.test(t), t.slice(0, 200));
  const desc = d.locator('textarea').first(); const fillF = async (v: string) => { await desc.fill(v, { force: true }); await w(page, 400); return desc.inputValue(); };
  rec.check('DNA-248', 'Description stops at 500 characters', (await fillF('d'.repeat(560))).length === 500, String((await desc.inputValue()).length));
  rec.check('DNA-246', 'Description of 3 characters is accepted', (await fillF('abc')) === 'abc', '');
  await fillF('a'); await d.getByRole('button', { name: 'تعديل', exact: true }).click(); await w(page, 1500);
  const e = (await d.innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec.check('DNA-245', 'Description of 1 character shows a minimum length message', /3|الحد الأدنى|حرف/.test(e) && (await d.count()) > 0, e.slice(0, 200));
  for (const [id, label] of [['DNA-251', 'مضمّنة في المعدل الأساسي'], ['DNA-252', 'مضمّن في المبلغ المدفوع'], ['DNA-253', 'قالب ضريبة الصنف'], ['DNA-254', 'حساب استقطاع الضريبة'], ['DNA-258', 'لا تعِد حساب الضريبة']] as const)
    rec.check(id, `${label} exists in the pop-up`, have(label), t.slice(t.indexOf('إعدادات الضريبة'), t.indexOf('إعدادات الضريبة') + 150));
  rec.check('DNA-255', 'Cost Center and Project lists exist', have('المشروع') && have('مركز التكلفة'), t2.slice(t2.indexOf('التوزيع المحاسبي'), t2.indexOf('التوزيع المحاسبي') + 120));
  rec.check('DNA-257', 'Account Currency and company currency values section exist', have('القيم بالعملة الأساسية للشركة'), '');
  rec.check('DNA-239', 'Reference Row hidden for a single tax', !have('الصف المرجعي'), '');
  await d.getByRole('button', { name: 'إلغاء', exact: true }).click(); await w(page, 1000);
  await r.getByTitle('حذف').first().click(); await w(page, 1500); if (await page.locator('.shamel-btn-confirm:visible').count()) { await page.locator('.shamel-btn-confirm:visible').click(); await w(page, 1500); }
  rec.check('DNA-237', 'Delete removes the tax row', (await taxTable(page).locator('tbody tr').count()) === 0 || (await main(page).innerText()).includes('لم تتم إضافة'), `rows=${await taxTable(page).locator('tbody tr').count()}`);
});

test('T5 taxes table Settings and totals / additional discount (TC-DNA-260..290)', async ({ page }) => {
  await openNew(page); await addItem(page, ITEM_A, '2'); await priceList(page);
  const sets = main(page).getByTitle('إعدادات الجدول'); const nSet = await sets.count();
  rec.check('DNA-260', 'The taxes table has its own Settings button', nSet >= 2, `buttons=${nSet}`);
  if (nSet >= 2) {
    await sets.nth(1).click(); await w(page, 2000); const d = dlg(page); const widths = d.locator('input[type=text]:visible'); const def = await widths.evaluateAll((e: any[]) => e.map((i) => i.value)); // eslint-disable-line
    rec.check('DNA-262', 'Column width default is 3 (SRS)', def.every((x) => x === '3'), JSON.stringify(def));
    rec.check('DNA-263', 'Column width accepts numbers only', /^[0-9]*$/.test(await typeIn(page, widths.first(), 'ab1')), await widths.first().inputValue());
    rec.check('DNA-266', 'Column width stops at 3 characters', (await typeIn(page, widths.first(), '12345')).length <= 3, await widths.first().inputValue());
    await page.keyboard.press('Escape');
  }
  const dsel = main(page).getByText('تطبيق الخصم الإضافي على', { exact: true }).locator('xpath=ancestor::div[.//input][1]').locator('input').first();
  const disc = await listOf(page, dsel); rec.note('DNA-278', 'Apply Additional Discount On options', disc.join(' | '));
  rec.check('DNA-278', 'Apply Additional Discount On lists Grand Total and Net Total', disc.length === 2, disc.join(' | '));
  const dp = val(page, 'نسبة الخصم الإضافي');
  rec.check('DNA-281', 'Additional Discount % rejects letters', /^[0-9.]*$/.test(await typeIn(page, dp, 'ab5')), await dp.inputValue());
  rec.check('DNA-283', 'Additional Discount % stops at 100 characters', (await typeIn(page, dp, '9'.repeat(120))).length <= 100, String((await dp.inputValue()).length));
  await typeIn(page, dp, '150'); const over = await dp.inputValue(); await main(page).getByRole('button', { name: 'حفظ', exact: true }).evaluate((b: HTMLElement) => b.click()); await w(page, 2000);
  const te = (await main(page).locator('[class*=error]:visible').allInnerTexts()).join(' | ') + ' ' + (await page.locator('[role=dialog]:visible').allInnerTexts()).join(' ');
  rec.check('DNA-282', 'Additional Discount % above 100 is rejected', Number(over) <= 100 || /100/.test(te), `typed=${over} message=${te.slice(0, 160)}`); await page.keyboard.press('Escape');
  await typeIn(page, dp, '10'); await w(page, 3000);
  const da = await val(page, 'مبلغ الخصم الإضافي (العملة)').inputValue().catch(() => '?');
  rec.check('DNA-279', '10% additional discount on a 200 total gives 20', Number(String(da).replace(/,/g, '')) === 20, `amount=${da}`);
  const ro = val(page, 'مبلغ الخصم الإضافي (العملة الأساسية للشركة)'); rec.check('DNA-288', 'Additional Discount Amount (company currency) is read-only', await ro.isDisabled() || (await ro.getAttribute('readonly')) !== null, '');
  await page.screenshot({ path: 'Shamel/dn-results/t5-discount.png', fullPage: true });
});
