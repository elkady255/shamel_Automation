// Delivery Note > "Get Items From Sales Order" pop-up (TC-DNA-296..310). Arabic interface. Creates no data (reads existing sales orders).
import { test, type Page, type Locator } from '@playwright/test';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';

const rec = recorder('dn-so');
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const main = (p: Page) => p.getByRole('main');
const DLG = '.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible';
const dlg = (p: Page) => p.locator(DLG).last();
async function open(p: Page) {
  await p.goto('about:blank'); await p.goto('/desk/shamel#/inventory/delivery-note/new', { timeout: 100_000 }); await w(p, 8000);
  await main(p).getByRole('button', { name: 'جلب الأصناف من أمر البيع' }).click(); await w(p, 3000);
}
const names = async (p: Page) => (await dlg(p).locator('tbody tr').allInnerTexts()).map((s) => (s.match(/SAL-ORD-[\w-]+/) ?? [''])[0]).filter(Boolean);
const typeIn = async (p: Page, l: Locator, v: string) => { await l.click(); await l.fill(''); if (v) await l.pressSequentially(v, { delay: 12 }); await w(p, 2500); };

test('SO1 pop-up content, search and filters (TC-DNA-296..305)', async ({ page }) => {
  await open(page); const d = dlg(page); await page.screenshot({ path: 'Shamel/dn-results/so-popup.png' });
  const head = (await d.locator('thead th').allInnerTexts()).map((s) => s.trim()).filter(Boolean);
  rec.check('DNA-297', 'The pop-up lists open Sales Orders with Name, Customer and Delivery Date', ['الاسم', 'العميل', 'تاريخ التسليم'].every((h) => head.includes(h)), JSON.stringify(head));
  const all = await names(page); rec.note('DNA-297b', 'rows shown', String(all.length));
  const search = d.getByPlaceholder('ابحث بالاسم');
  await typeIn(page, search, all[0] ?? 'SAL-ORD'); const r1 = await names(page);
  rec.check('DNA-298', 'Search by the full name returns that order', r1.length >= 1 && r1.includes(all[0]), JSON.stringify(r1.slice(0, 3)));
  await typeIn(page, search, (all[0] ?? 'SAL-ORD-2026').slice(0, 12)); const r2 = await names(page);
  rec.check('DNA-299', 'Search by part of the name returns the matching orders', r2.length >= 1 && r2.every((n) => n.includes((all[0] ?? '').slice(0, 12))), `${r2.length} rows`);
  await typeIn(page, search, 'x'.repeat(120)); rec.check('DNA-300', 'Search stops at 100 characters', (await search.inputValue()).length === 100, String((await search.inputValue()).length));
  await typeIn(page, search, 'NO-SUCH-ORDER-XYZ'); rec.check('DNA-301', 'A search with no match shows no rows', (await names(page)).length === 0, JSON.stringify(await names(page)));
  await typeIn(page, search, '');
  const cust = d.getByPlaceholder('اختر العميل'); await cust.click(); await w(page, 2500);
  const co = (await page.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter(Boolean); rec.note('DNA-302a', 'customer options', co.slice(0, 4).join(' | '));
  const pick = co.find((c) => /PW Test Customer/.test(c)) ?? co[0];
  if (pick) { await page.getByRole('option', { name: pick, exact: true }).first().click(); await w(page, 2500); const rows = await d.locator('tbody tr').allInnerTexts(); rec.check('DNA-302', 'Filter by Customer keeps only that customer orders', rows.length > 0 && rows.every((r) => r.includes(pick)), `${rows.length} rows for ${pick}`); }
  const date = d.getByPlaceholder('اختر التاريخ'); rec.check('DNA-303', 'A Delivery Date filter exists', (await date.count()) > 0, '');
  const link = d.locator('tbody tr').first().locator('a, [class*=link]').first();
  rec.check('DNA-305', 'The order name is a link to the Sales Order details', (await link.count()) > 0, `links in first row=${await link.count()}`);
  rec.note('DNA-296', 'pop-up buttons', (await d.locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean).join(' | '));
});

test('SO2 Get Items (TC-DNA-306..310)', async ({ page }) => {
  await open(page); const d = dlg(page);
  const confirm = d.getByRole('button', { name: /جلب|إضافة|تأكيد/ }).last(); rec.note('DNA-309a', 'confirm button', `count=${await confirm.count()} text=${await confirm.count() ? await confirm.innerText() : ''}`);
  const first = d.locator('tbody tr').first(); const so = (await first.innerText()).match(/SAL-ORD-[\w-]+/)?.[0] ?? '';
  const itemsOf = async (n: string) => (await api.get('Sales Order', n)).items as { item_code: string; qty: number; delivered_qty: number }[];
  rec.check('DNA-309', 'Get Items without selecting an order is not possible (button disabled)', (await confirm.count()) > 0 && !(await confirm.isEnabled()), `enabled=${await confirm.isEnabled()}`);
  await open(page); const d2 = dlg(page);
  const row = d2.locator('tbody tr').filter({ hasText: so }).first(); const cb = row.locator('.sr-checkbox, input[type=checkbox]').first(); await cb.click({ force: true }).catch(() => row.click()); await w(page, 800);
  const c2 = d2.getByRole('button', { name: /جلب|إضافة|تأكيد/ }).last(); if (await c2.count()) { await c2.click(); await w(page, 5000); }
  const added = await main(page).locator('tbody tr').count(); const items = so ? await itemsOf(so) : [];
  rec.check('DNA-306', 'Get Items adds the order items to the items table', so !== '' && added === items.length && added > 0, `order=${so} items in order=${items.length} rows added=${added}`);
  const cust = (await page.getByPlaceholder('اختر العميل').first().inputValue()); const soc = so ? (await api.get('Sales Order', so)).customer : '';
  rec.check('DNA-306b', 'The customer of the order fills the Customer field', !!cust && cust.includes(String(soc)), `customer field="${cust}" order customer="${soc}"`);
  await page.screenshot({ path: 'Shamel/dn-results/so-after.png', fullPage: true });
  const delivered = items.filter((i) => i.delivered_qty > 0); rec.note('DNA-310', 'delivered quantities', `${delivered.length} items already delivered in ${so}`);
});
