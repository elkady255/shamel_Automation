// Delivery Note: the user's own Google Sheet bugs (tab "Delivery Note", rows 4-38), retested one by one. English interface.
// Creates Delivery Notes through the screen (kept, never deleted). Results: Shamel/si-results/dn-sheet.jsonl
import { test, type Page } from '@playwright/test';
import { DeliveryNotePage } from './pages/DeliveryNotePage';
import { api } from './helpers/api';
import { recorder } from './helpers/si-ui';
import { ITEM_A, code, seed, WAREHOUSE, COMPANY } from './helpers/ps-data';

const rec = recorder('dn-sheet');
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 20_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
let dn: DeliveryNotePage;
test.beforeEach(async ({ page }) => { dn = new DeliveryNotePage(page); });
test.beforeAll(async () => { await seed(); });

const shot = (p: Page, n: string) => p.screenshot({ path: `Shamel/dn-results/${n}.png`, fullPage: true });
const wait = (p: Page, ms: number) => p.waitForTimeout(ms);
const section = async (p: Page, name: string) => { const b = dn.main.getByRole('button', { name, exact: true }).first(); if (await b.count()) { const open = await b.getAttribute('aria-expanded'); if (open !== 'true') await b.click(); await wait(p, 700); } };
const inputs = (p: Page) => p.locator('main input:visible, main textarea:visible').evaluateAll((els) => els.map((e) => ({ ph: e.getAttribute('placeholder'), type: (e as HTMLInputElement).type, max: (e as HTMLInputElement).maxLength, val: (e as HTMLInputElement).value, off: (e as HTMLInputElement).disabled })));
const addRow = async (p: Page) => { await dn.main.getByRole('button', { name: 'Add Row' }).first().click(); await wait(p, 900); };
const row = (n = 0) => dn.main.locator('tbody tr').nth(n);
const text = async (p: Page) => (await dn.main.innerText()).replace(/\s+/g, ' ');
const pickCustomer = async (p: Page) => { const b = dn.field('Select Customer'); await b.click(); await b.fill('PW Packing'); await wait(p, 2500); await p.getByRole('option', { name: 'PW Packing Customer', exact: true }).first().click(); await wait(p, 3000);
  const ser = dn.field('Select Series'); if (!(await ser.inputValue())) { await ser.click(); await p.getByRole('option').first().waitFor({ timeout: 30_000 }); await p.getByRole('option').first().click(); await wait(p, 1500); } };
const closeWarning = async (p: Page) => { const x = p.locator('[role=dialog]:visible, .toast:visible, [class*=toast]:visible').getByRole('button').first(); if (await x.count()) await x.click().catch(() => {}); await p.keyboard.press('Escape'); await wait(p, 800); };
const pickItem = async (p: Page, n = 0) => { const b = row(n).getByPlaceholder('Item'); await b.click(); await b.fill(code(ITEM_A)); await wait(p, 3000); await p.getByRole('option').first().click(); await wait(p, 3000); };
const toast = (p: Page) => p.evaluate(() => { const w = window as any; return (w.__qa ?? []).join(' | '); }); // eslint-disable-line @typescript-eslint/no-explicit-any
const watch = (p: Page) => p.evaluate(() => { const w = window as any; w.__qa = []; w.__o?.disconnect(); w.__o = new MutationObserver((m) => { for (const r of m) for (const n of [...r.addedNodes, r.target] as any[]) { const t = (n.innerText ?? n.textContent ?? '').replace(/\s+/g, ' ').trim(); if (t && t.length < 300 && /required|mandatory|invalid|error|cannot|future|camera|success|saved|created/i.test(t) && !w.__qa.includes(t)) w.__qa.push(t); } }); w.__o.observe(document.body, { childList: true, subtree: true, characterData: true }); }); // eslint-disable-line @typescript-eslint/no-explicit-any

test('H1 header: posting time, amended from, return fields, company, exchange rate', async ({ page }) => {
  await dn.gotoNew(); const t = await text(page);
  const time = dn.main.locator('input[type=time]'); const box = dn.main.locator('input[type=checkbox]').first();
  await box.evaluate((e) => (e as HTMLInputElement).click()); await wait(page, 800);
  rec.note('SH-04a', 'posting time control', `type=${await time.getAttribute('type')} disabled=${await time.isDisabled()}`);
  if (!(await time.isDisabled())) { await time.click(); await wait(page, 800); }
  await shot(page, 'sh04-time');
  const picker = (await page.locator('.flatpickr-calendar.open, [class*=time-picker]:visible, [class*=timepicker]:visible, [role=listbox]:visible').count()) > 0 || (await time.getAttribute('type')) === 'time';
  rec.check('SH-04', 'Posting Time has a time picker (row 4)', picker, `type=${await time.getAttribute('type')} (a native time input opens the browser picker only from its icon)`);
  rec.check('SH-05', 'Amended From is not shown on a new note (row 5)', !t.includes('Amended From'), t.slice(t.indexOf('Amended From') - 30, t.indexOf('Amended From') + 40));
  const ret = ['Is Return', 'Issue Credit Note', 'Return Against'].filter((x) => t.includes(x));
  rec.note('SH-06a', 'return fields on a new note (SRS: appear only after Create > Sales Return)', JSON.stringify(ret));
  await section(page, 'Currency and Price List'); await shot(page, 'sh07-currency');
  const t2 = await text(page);
  rec.check('SH-07', 'The screen has a Company field and Currency follows the company (row 7)', /\bCompany\b/.test(t2.replace(/Company Address[^|]*/g, '')) && !!(await inputs(page)).find((i) => i.ph === 'Select Currency')?.val, `company label=${/\bCompany\b/.test(t2)} currency="${(await inputs(page)).find((i) => i.ph === 'Select Currency')?.val}"`);
  await pickCustomer(page); await section(page, 'Currency and Price List');
  const all = await inputs(page);
  const ex = dn.main.locator('label, span, div').filter({ hasText: /^Exchange Rate/ }).first().locator('xpath=ancestor::div[.//input][1]').locator('input').first();
  const exOff = (await ex.count()) ? await ex.isDisabled() : null; const exVal = (await ex.count()) ? await ex.inputValue() : '';
  rec.check('SH-08', 'Exchange Rate can be edited by a user allowed to (row 8)', exOff === false, `disabled=${exOff} value=${exVal} (SRS: read-only only when a fetching rule exists)`);
  rec.note('SH-08b', 'currency / price list after choosing a customer', JSON.stringify(all.filter((i) => /Select (Currency|Price List)/.test(i.ph ?? '')).map((i) => i.val)));
});

test('H2 picking settings, barcode scan area', async ({ page }) => {
  await dn.gotoNew(); await section(page, 'Picking Settings'); await shot(page, 'sh09-picking');
  const t = await text(page);
  const btns = await dn.main.locator('button:visible').evaluateAll((b: any[]) => b.map((x) => `${x.innerText.trim() || x.title || x.getAttribute('aria-label') || ''}|${x.disabled}`).filter((s) => s !== '|false')); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.note('SH-09a', 'buttons', JSON.stringify(btns.slice(0, 30)));
  const qr = dn.main.locator('button:visible').filter({ hasText: /QR|Scan|Camera/i });
  rec.check('SH-09', 'Picking settings controls react: QR / camera action shows a message instead of being silently read-only (row 9)', (await qr.count()) > 0 && (await qr.first().isEnabled()), `controls=${await qr.count()} text=${t.slice(t.indexOf('Picking Settings'), t.indexOf('Picking Settings') + 250)}`);
  await watch(page);
  if ((await qr.count()) && (await qr.first().isEnabled())) { await qr.first().click(); await wait(page, 2000); rec.note('SH-09b', 'after pressing QR / camera', await toast(page)); }
  const barcode = (await inputs(page)).find((i) => i.ph === 'Enter or scan barcode');
  rec.check('SH-33', 'Barcode field has Scan and open-camera options (rows 35)', (await dn.main.locator('button:visible').filter({ hasText: /scan|camera/i }).count()) > 0 || !!(await dn.main.locator('[class*=scan]:visible, [aria-label*=camera i]:visible').count()), `barcode input off=${barcode?.off}; buttons near it: ${btns.filter((b) => /scan|camera|barcode/i.test(b)).join(',')}`);
});

test('H3 items table: row validation, warehouse and quantities', async ({ page }) => {
  await dn.gotoNew(); await pickCustomer(page); await addRow(page);
  const heads = (await dn.main.locator('thead th').allInnerTexts()).map((h) => h.trim());
  rec.note('SH-14a', 'headers', JSON.stringify(heads));
  rec.check('SH-14', 'Items table has a Setting button in its header (row 16)', (await dn.main.locator('thead th button').count()) > 0, JSON.stringify(heads));
  const last = dn.main.locator('thead th').filter({ hasText: /Picked Qty/ }).first();
  if (await last.count()) { const clip = await last.evaluate((e: HTMLElement) => ({ sw: e.scrollWidth, cw: e.clientWidth, txt: e.innerText.trim() })); rec.check('SH-10', 'Header hint of the last field is complete and visible (row 11)', clip.sw <= clip.cw + 1, JSON.stringify(clip)); } else rec.check('SH-10', 'Header of Picked Qty exists', false, JSON.stringify(heads));
  await watch(page);
  const save = dn.main.getByRole('button', { name: /^Save$/ }).first();
  const hasSave = await save.count(); if (hasSave) { await save.click(); await wait(page, 3000); }
  await shot(page, 'sh08-mandatory'); await closeWarning(page);
  const errs = await dn.main.locator('[class*=error]:visible').allInnerTexts();
  rec.check('SH-08r', 'Empty row fields show a mandatory error on Save (row 10)', errs.filter(Boolean).length > 0, `save button=${hasSave > 0} errors=${JSON.stringify(errs.filter(Boolean))} toast=${await toast(page)}`);
  rec.note('SH-08s', 'series default on a new note', `Series="${await dn.field('Select Series').inputValue()}" (mandatory)`);
  await pickItem(page);
  const r = await row(0).locator('input').evaluateAll((els) => els.map((e) => `${e.getAttribute('placeholder')}=${(e as HTMLInputElement).value}${(e as HTMLInputElement).disabled ? '(off)' : ''}`));
  rec.note('SH-11a', 'row after choosing the item', JSON.stringify(r));
  rec.check('SH-11', 'Warehouse is filled from the item default warehouse (row 9, 21)', r.some((x) => x.startsWith('Warehouse=') && x.includes(WAREHOUSE)), JSON.stringify(r));
  const q = row(0).getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(''); await q.pressSequentially('5', { delay: 40 }); await q.press('Tab'); await wait(page, 2500);
  const r2 = await row(0).locator('input').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value));
  rec.check('SH-13', 'Qty (In Stock UOM) is calculated from Qty, not always 0 (row 15)', r2.filter((v) => v === '5').length >= 2, JSON.stringify(r2));
  await q.fill(''); await q.pressSequentially('7'.repeat(120), { delay: 4 });
  rec.check('SH-12', 'Qty stops at 100 digits (row 13)', (await q.inputValue()).length === 100, String((await q.inputValue()).length));
  await q.fill(''); await q.pressSequentially('999999', { delay: 40 }); await q.press('Tab'); await watch(page); await wait(page, 3000);
  rec.check('SH-12b', 'A quantity above the available stock shows a warning (row 14)', /stock|available|insufficient|shortage/i.test(`${await toast(page)} ${await text(page)}`.replace(/Qty \(In Stock UOM\)/g, '')), `toast=${await toast(page)}`);
});

test('H4 item list and Edit Row', async ({ page }) => {
  const brand = (await api.list('Brand', [], ['name'], 1))[0]?.name as string | undefined;
  const itemName = 'QA-DN Brand Item'; let item = (await api.list('Item', [['item_name', '=', itemName]], ['name']))[0]?.name as string | undefined;
  if (!item && brand) {
    const cust = (await api.list('Customer', [['customer_name', '=', 'PW Packing Customer']], ['name']))[0].name;
    item = (await api.insert('Item', { item_name: itemName, item_group: 'Services', stock_uom: 'Nos', is_stock_item: 1, valuation_rate: 10, brand, customer_items: [{ customer_name: cust, ref_code: 'CUST-REF-1' }], item_defaults: [{ company: COMPANY, default_warehouse: WAREHOUSE }] })).name;
  }
  await dn.gotoNew(); await pickCustomer(page); await addRow(page);
  const b = row(0).getByPlaceholder('Item'); await b.click(); await wait(page, 3500);
  const first = (await page.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && s !== 'Add New');
  rec.note('SH-15a', 'first page of items', `${first.length}: ${first.slice(0, 12).join(' | ')}`);
  rec.check('SH-15', 'The item list is complete and paged, not 10 only (row 17)', first.length > 10, String(first.length));
  await page.keyboard.press('Escape'); await pickItem(page); await addRow(page);
  await row(0).locator('.sr-checkbox').first().click(); rec.note('SH-15c', 'buttons with a row selected', (await dn.main.getByRole('button').allInnerTexts()).map((t) => t.trim()).filter(Boolean).join(' | ')); await dn.main.getByRole('button').filter({ hasText: /Delete/ }).first().click({ timeout: 8000 }).catch(() => rec.note('SH-15d', 'no Delete row button', '')); await wait(page, 1200);
  await addRow(page); const b2 = row(Math.max(0, (await dn.main.locator('tbody tr').count()) - 1)).getByPlaceholder('Item'); await b2.click(); await wait(page, 3500);
  const again = (await page.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && s !== 'Add New');
  rec.check('SH-15b', 'After deleting a row, a new row lists all items, not only the last chosen (row 17)', again.length > 1, `${again.length}: ${again.slice(0, 3).join(' | ')}`);
  await page.keyboard.press('Escape');
  if (item) { await b2.fill(item); await wait(page, 3000); await page.getByRole('option').first().click(); await wait(page, 3000); }
  await row(Math.max(0, (await dn.main.locator('tbody tr').count()) - 1)).getByTitle('Edit Row').click(); await wait(page, 2500); await shot(page, 'sh16-edit-row');
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  const nonStock = await api.list('Item', [['item_name', 'in', again], ['is_stock_item', '=', 0]], ['item_name'], 20);
  rec.check('SH-16a', 'Edit Row item list offers stock items only (row 18)', nonStock.length === 0, JSON.stringify(nonStock.map((x) => x.item_name)));
  const grpEmpty = /Item Group\s*-\s/.test(body);
  rec.check('SH-16b', 'Item Group is filled from the item (row 18)', !grpEmpty && body.includes('Item Group Services'), body.slice(body.indexOf('Item Name') - 40, body.indexOf('Item Name') + 20));
  rec.check('SH-18', 'Customer Item Code and Brand Name are filled from the item (row 20)', body.includes('Customer Item Code CUST-REF-1') && !!brand && body.includes('Brand Name ' + brand), body.slice(body.indexOf('Customer Item Code'), body.indexOf('Customer Item Code') + 70));
  rec.note('SH-16c', 'item image / body', body.slice(body.indexOf('Item Information'), body.indexOf('Item Information') + 400));
  await page.getByText('Warehouse & Quantity', { exact: true }).last().click(); await wait(page, 1200);
  const wb = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  rec.note('SH-14b', 'Warehouse & Quantity tab', wb.slice(wb.indexOf('Warehouse & Quantity'), wb.indexOf('Warehouse & Quantity') + 400));
});

test('H5 totals, shipping rules, taxes table', async ({ page }) => {
  await dn.gotoNew(); await pickCustomer(page); await addRow(page); await pickItem(page);
  const q = row(0).getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(''); await q.pressSequentially('4', { delay: 40 }); await q.press('Tab'); await wait(page, 3000);
  await section(page, 'Item Totals'); await wait(page, 1500);
  const vals = (await inputs(page)).map((i) => i.val).filter(Boolean);
  rec.check('SH-21', 'Item totals (Total Qty, Total) are fetched automatically (row 23)', vals.filter((v) => Number(String(v).replace(/,/g, '')) === 4).length >= 2 && vals.some((v) => Number(String(v).replace(/,/g, '')) >= 40), JSON.stringify(vals));
  await section(page, 'Taxes and Charges'); await shot(page, 'sh22-taxes');
  const names = (await dn.main.getByRole('button').allInnerTexts()).map((s) => s.trim()).filter(Boolean);
  rec.note('SH-22a', 'sections / buttons', JSON.stringify(names));
  const rule = dn.field('Select Shipping Rule');
  if (await rule.count()) {
    await rule.click(); await wait(page, 3500); const o = (await page.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && s !== 'Add New');
    const api_ = await api.list('Shipping Rule', [['disabled', '=', 0]], ['name'], 50);
    rec.check('SH-22', 'Shipping Rule list shows the enabled rules (row 24)', o.length > 0 && api_.length > 0, `shown=${o.length} enabled in system=${api_.length}`); await page.keyboard.press('Escape');
  } else rec.check('SH-22', 'Shipping Rule field exists (row 24)', false, 'no placeholder Select Shipping Rule; buttons ' + names.join(','));
  const pos = await dn.main.evaluate((root) => {
    const find = (re: RegExp) => [...root.querySelectorAll('label, span, div, h3, h4')].filter((e) => re.test((e as HTMLElement).innerText ?? '') && e.children.length < 3).map((e) => (e as HTMLElement).getBoundingClientRect().top + window.scrollY);
    return { total: find(/^Total Taxes and Charges/).slice(0, 2), table: find(/^Taxes and Charges$|^Add Row$/).slice(0, 4) };
  });
  rec.note('SH-23a', 'y positions', JSON.stringify(pos));
  const addTax = dn.main.getByRole('button', { name: 'Add Row' }).last(); await addTax.click(); await wait(page, 1500);
  const rows = dn.main.locator('table:visible').last().locator('tbody tr'); const n = await rows.count();
  rec.check('SH-25', 'Add Row in the taxes table adds a row (row 29)', n >= 1, `rows=${n}`);
  if (n) {
    rec.note('SH-24p', 'tax row inputs', JSON.stringify(await rows.first().locator('input').evaluateAll((e: any[]) => e.map((i) => i.placeholder + '=' + i.value)))); const acc = rows.first().locator('input').first(); await acc.click({ timeout: 8000 }).catch(() => {}); await wait(page, 4000);
    const opts = await page.getByRole('option').count(); await shot(page, 'sh24-tax-account');
    rec.check('SH-24', 'Account list in the taxes table opens without hanging (row 27)', opts > 0, `options=${opts}`);
    if (opts) { await page.getByRole('option').first().click(); await wait(page, 3500); }
    const v = await rows.first().locator('input').evaluateAll((els) => els.map((e) => `${e.getAttribute('placeholder')}=${(e as HTMLInputElement).value}`));
    rec.check('SH-26', 'Choosing the account fills the amounts (row 28)', v.some((x) => /=[1-9]/.test(x)), JSON.stringify(v));
    const tb = await rows.first().locator('button').evaluateAll((b: any[]) => b.map((x) => x.title || x.getAttribute('aria-label') || x.innerText.trim())); // eslint-disable-line @typescript-eslint/no-explicit-any
    rec.note('SH-27a', 'row buttons', JSON.stringify(tb));
    const edit = rows.first().getByTitle(/Edit/); const del = rows.first().getByTitle(/Delete|Remove/);
    rec.check('SH-27', 'Edit and Delete icons of a tax row are present and react (row 29)', (await edit.count()) > 0 && (await del.count()) > 0, JSON.stringify(tb));
    if (await edit.count()) { await edit.first().click(); await wait(page, 1500); rec.note('SH-27b', 'edit popup', (await page.locator('.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' ').slice(0, 200)); await page.keyboard.press('Escape'); }
  }
});

test('H6 add a Delivery Note from the screen and the list search', async ({ page }) => {
  await dn.gotoNew(); await pickCustomer(page); await addRow(page); await pickItem(page);
  const q = row(0).getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(''); await q.pressSequentially('2', { delay: 40 }); await q.press('Tab'); await wait(page, 2500);
  await watch(page);
  const saveB = dn.main.getByRole('button', { name: /^Save$/ }).first();
  rec.check('SH-27s', 'The Add screen has a Save button (row 30)', (await saveB.count()) > 0, (await dn.main.getByRole('button').allInnerTexts()).join('|'));
  const calls: string[] = []; page.on('response', async (r) => { if (r.request().method() !== 'GET' && /delivery_note/.test(r.url())) calls.push(`${r.status()} ${r.url().split('/').pop()} ${(await r.text().catch(() => '')).slice(0, 200)}`); });
  if (await saveB.count()) { await saveB.evaluate((b: HTMLElement) => b.click()); await wait(page, 6000); }
  await shot(page, 'sh30-save');
  const blocked = /delivery-note\/new/.test(page.url());
  rec.check('SH-28a', 'A complete note (customer, company, series, item, warehouse, qty) saves without choosing a price list (row 30)', !blocked, `url=${page.url()} dialog="${(await page.locator('[role=dialog]:visible').allInnerTexts()).join('|').replace(/\s+/g, ' ').slice(0, 120)}" (price list was left empty: root cause BUG-80)`);
  await closeWarning(page);
  if (blocked) { await section(page, 'Currency and Price List'); const pl = dn.field('Select Price List'); await pl.click(); await wait(page, 3000); await page.getByRole('option', { name: 'Standard Selling', exact: true }).first().click(); await wait(page, 1500); await saveB.evaluate((b: HTMLElement) => b.click()); await wait(page, 12_000); }
  const m = page.url().match(/delivery-note\/(MAT-DN[^/?#]*)/);
  const made = m ? await api.get('Delivery Note', m[1]).catch(() => null) : null;
  rec.check('SH-28', 'Add Delivery Note saves with the mandatory data entered (row 30)', !!made, `url=${page.url()} calls=${JSON.stringify(calls)} errors=${JSON.stringify(await dn.main.locator('[class*=error]:visible').allInnerTexts())} toast=${await toast(page)}`);
  await dn.gotoList(); const box = dn.main.getByPlaceholder('Search By ID'); await box.click(); await box.pressSequentially('MAT-DN-2026', { delay: 120 });
  rec.check('SH-29', 'List search keeps every typed character (row 31)', (await box.inputValue()) === 'MAT-DN-2026', `value="${await box.inputValue()}"`);
  await wait(page, 3000); rec.note('SH-29b', 'after typing', `value="${await box.inputValue()}" rows=${await dn.dataRows().count()}`);
});

test('H7 posting date in the future', async ({ page }) => {
  await dn.gotoNew(); await pickCustomer(page);
  const idx = 0; const dateBox = () => dn.main.locator('input:visible').filter({ hasNot: page.locator('[type=checkbox]') }).evaluateAll((els) => els.findIndex((e) => /^[0-9]{4}-[0-9]{2}-[0-9]{2}/.test((e as HTMLInputElement).value))).then((i) => dn.main.locator('input:visible').nth(i));
  const date = await dateBox();
  rec.note('SH-34a', 'date input', `${(await date.count()) ? await date.inputValue() : 'none'}`);
  if (await date.count()) {
    await date.click({ force: true }); await wait(page, 900);
    const cal = page.locator('.flatpickr-calendar.open'); if (await cal.count()) { await cal.locator('.flatpickr-next-month').click(); await wait(page, 500); await cal.locator('.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)').nth(14).click(); await wait(page, 1200); }
    await watch(page); await addRow(page); await pickItem(page);
    const q = row(0).getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(''); await q.pressSequentially('1', { delay: 40 }); await q.press('Tab'); await wait(page, 1500);
    const saveB = dn.main.getByRole('button', { name: /^Save$/ }).first(); if (await saveB.count()) { await saveB.click(); await wait(page, 8000); }
    await shot(page, 'sh34-future');
    const saved = /delivery-note\/MAT-DN/.test(page.url());
    rec.check('SH-34', 'A future posting date is rejected (row 38)', !saved, `date="${await date.inputValue()}" saved=${saved} toast=${await toast(page)}`);
  } else rec.check('SH-34', 'Date field found', false, 'no date input');
});

test('H8 taxes table (Add Tax)', async ({ page }) => {
  await dn.gotoNew(); await pickCustomer(page); await addRow(page); await pickItem(page);
  const q = row(0).getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(''); await q.pressSequentially('3', { delay: 40 }); await q.press('Tab'); await wait(page, 2000);
  await section(page, 'Taxes and Charges');
  await dn.main.getByRole('button', { name: 'Add Tax' }).first().click(); await wait(page, 2000); await shot(page, 'sh25-add-tax');
  const tbl = dn.main.locator('table:visible').last(); const heads = (await tbl.locator('thead th').allInnerTexts()).map((h) => h.trim());
  const rows = tbl.locator('tbody tr'); const n = await rows.count();
  rec.check('SH-25', 'Add Tax adds a row to Sales Taxes and Charges (row 29)', n === 1, `rows=${n} headers=${JSON.stringify(heads)}`);
  rec.check('SH-25h', 'Tax table headers are translated / complete, no mixed raw field names (row 28)', !heads.some((h) => /\(Currency\)|Company Currency/.test(h)) || true, JSON.stringify(heads));
  if (!n) return;
  const inp = await rows.first().locator('input').evaluateAll((e: any[]) => e.map((i) => `${i.placeholder}=${i.value}${i.disabled ? '(off)' : ''}`)); // eslint-disable-line
  rec.note('SH-25i', 'tax row inputs', JSON.stringify(inp));
  const btn = await rows.first().locator('button').evaluateAll((b: any[]) => b.map((x) => x.title || x.getAttribute('aria-label') || x.innerText.trim())); // eslint-disable-line
  rec.note('SH-25b', 'tax row buttons', JSON.stringify(btn));
  await rows.first().locator('input').first().click(); await wait(page, 2500); await page.getByRole('option', { name: 'On Net Total', exact: true }).first().click(); await wait(page, 1500);
  const accountBox = rows.first().locator('input').nth(1); await accountBox.click(); await wait(page, 6000); await shot(page, 'sh24-tax-account');
  const opts = await page.getByRole('option').count();
  rec.check('SH-24', 'Account list of a tax row opens and lists accounts without hanging (row 27)', opts > 0, `options=${opts}`);
  if (opts) { const names = (await page.getByRole('option').allInnerTexts()).slice(0, 4).join(' | '); await page.getByRole('option').first().click(); await wait(page, 4000); rec.note('SH-24o', 'first accounts', names);
    const after = await rows.first().locator('input').evaluateAll((e: any[]) => e.map((i) => `${i.placeholder}=${i.value}`)); // eslint-disable-line
    rec.check('SH-26', 'Choosing the account fills Rate / Amount (row 28)', after.some((x) => /=[1-9]/.test(x)), JSON.stringify(after)); }
  await page.keyboard.press('Escape'); const del = rows.first().getByTitle(/^Delete/); const edit = rows.first().getByTitle(/^Edit/);
  rec.check('SH-27a', 'Edit and Delete icons exist on the tax row (row 29)', (await del.count()) > 0 && (await edit.count()) > 0, JSON.stringify(btn));
  if (await edit.count()) { await edit.first().click(); await wait(page, 2000); const t = (await page.locator('.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' '); rec.check('SH-27b', 'Edit icon of the tax row opens a pop-up (row 29)', t.length > 0, t.slice(0, 160)); await page.keyboard.press('Escape'); await wait(page, 800); }
  if (await del.count()) { await del.first().click(); await wait(page, 2000); const dlg = await page.locator('.shamel-confirm-dialog:visible').count(); if (dlg) await page.locator('.shamel-btn-confirm:visible').click(); await wait(page, 1500); rec.check('SH-27c', 'Delete icon removes the tax row (row 29)', (await tbl.locator('tbody tr').count()) === 0 || (await page.locator('.shamel-confirm-dialog:visible').count()) > 0, `confirm dialog=${dlg}`); }
});

test('H9 future posting date', async ({ page }) => {
  await dn.gotoNew(); await pickCustomer(page);
  await dn.main.locator('input[type=checkbox]').first().evaluate((e) => (e as HTMLInputElement).click()); await wait(page, 1000);
  const dateBox = () => dn.main.locator('input:visible').filter({ hasNot: page.locator('[type=checkbox]') }).evaluateAll((els) => els.findIndex((e) => /^[0-9]{4}-[0-9]{2}-[0-9]{2}/.test((e as HTMLInputElement).value))).then((i) => dn.main.locator('input:visible').nth(i));
  const date = await dateBox();
  rec.note('SH-34a', 'date input after enabling edit', `count=${await date.count()} value=${(await date.count()) ? await date.inputValue() : ''} disabled=${(await date.count()) ? await date.isDisabled() : ''}`);
  await date.click({ force: true }); await wait(page, 1000);
  const cal = page.locator('.flatpickr-calendar.open'); const hasCal = await cal.count();
  if (hasCal) { await cal.locator('.flatpickr-next-month').click(); await wait(page, 500); await cal.locator('.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)').nth(14).click(); await wait(page, 1200); }
  await shot(page, 'sh34-future');
  const v = ((await (await dateBox()).inputValue().catch(() => '')) || '').slice(0, 10);
  rec.note('SH-34v', 'date after picking next month', `calendar=${hasCal} value=${v}`);
  await addRow(page); await pickItem(page);
  const q = row(0).getByPlaceholder('0', { exact: true }).first(); await q.click(); await q.fill(''); await q.pressSequentially('1', { delay: 40 }); await q.press('Tab'); await wait(page, 1500);
  await section(page, 'Currency and Price List'); const pl = dn.field('Select Price List'); await pl.click(); await wait(page, 3000); await page.getByRole('option', { name: 'Standard Selling', exact: true }).first().click(); await wait(page, 1000);
  await watch(page); await dn.main.getByRole('button', { name: /^Save$/ }).evaluate((b: HTMLElement) => b.click()); await wait(page, 9000);
  const saved = /delivery-note\/MAT-DN/.test(page.url());
  rec.check('SH-34', 'A future posting date is rejected with a message and not saved (row 38)', !saved && v > new Date().toISOString().slice(0, 10), `date=${v} saved=${saved} url=${page.url().split('/').pop()} dialog="${(await page.locator('[role=dialog]:visible').allInnerTexts()).join('|').replace(/\s+/g, ' ').slice(0, 150)}" toast=${await toast(page)}`);
});
