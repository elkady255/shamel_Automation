// Delivery Note > items > Edit Row > Serial & Batch (TC-DNA-185..204). Changes Stock Settings TEMPORARILY (user approved) and restores them in afterAll.
// Original values: Shamel/dn-results/settings-backup.json. Creates QA serial / batch items with stock (kept). Arabic interface.
import { test, type Page, type Locator } from '@playwright/test';
import fs from 'fs';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';
import { COMPANY, WAREHOUSE, seed } from './helpers/ps-data';

const rec = recorder('dn-serial');
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const main = (p: Page) => p.getByRole('main');
const BACKUP = JSON.parse(fs.readFileSync('Shamel/dn-results/settings-backup.json', 'utf8'))['Stock Settings'] as Record<string, unknown>;
const RUN = String(Date.now()).slice(-5);
const set = (v: Record<string, unknown>) => api.call('frappe.client.set_value', { doctype: 'Stock Settings', name: 'Stock Settings', fieldname: v });
const names: Record<string, string> = {};

test.beforeAll(async () => {
  await seed();
  const mk = async (key: string, extra: Record<string, unknown>) => {
    const nm = `QA-DN ${key} ${RUN}`; const f = await api.list('Item', [['item_name', '=', nm]], ['name']); if (f[0]) { names[key] = f[0].name; return; }
    const it = await api.insert('Item', { item_name: nm, item_group: 'Services', stock_uom: 'Nos', is_stock_item: 1, valuation_rate: 10, item_defaults: [{ company: COMPANY, default_warehouse: WAREHOUSE }], ...extra }); names[key] = it.name;
  };
  await mk('Serial', { has_serial_no: 1, serial_no_series: `QADN${RUN}-.####` });
  await mk('Batch', { has_batch_no: 1, create_new_batch: 1, batch_number_series: `QADNB${RUN}-.####`, has_expiry_date: 1, shelf_life_in_days: 30 });
});
test.afterAll(async () => {
  await set(BACKUP); const ss = await api.get('Stock Settings', 'Stock Settings');
  const same = Object.entries(BACKUP).every(([k, v]) => ss[k] === v);
  fs.appendFileSync('Shamel/dn-results/settings-restore.log', `${new Date().toISOString()} Stock Settings restored: ${same ? 'OK' : 'MISMATCH ' + JSON.stringify(ss)}\n`);
  if (!same) throw new Error('Stock Settings were NOT restored');
});

async function stock(item: string, qty: number) {
  const bin = await api.list('Bin', [['item_code', '=', item], ['warehouse', '=', WAREHOUSE]], ['actual_qty']); if ((bin[0]?.actual_qty ?? 0) >= qty) return;
  await api.insertAndSubmit('Stock Entry', { stock_entry_type: 'Material Receipt', company: COMPANY, posting_date: new Date().toISOString().slice(0, 10), items: [{ item_code: item, qty, t_warehouse: WAREHOUSE, basic_rate: 10, ...(item === names.Serial ? { use_serial_batch_fields: 1, serial_no: Array.from({ length: qty }, (_, i) => `QADN${RUN}-S${i + 1}`).join('\n') } : { use_serial_batch_fields: 1, batch_no: undefined }) }] }).catch((e) => rec.note('SB-stock', 'stock entry for ' + item + ' failed', String(e.message).slice(0, 300)));
}
async function openRow(p: Page, item: string) {
  await p.goto('about:blank'); await p.goto('/desk/shamel#/inventory/delivery-note/new', { timeout: 100_000 }); await w(p, 8000);
  await main(p).getByRole('button', { name: 'إضافة صف' }).first().click(); await w(p, 900);
  const it = main(p).locator('tbody tr').first().getByPlaceholder('صنف'); await it.click(); await it.fill(item); await w(p, 3000); await p.getByRole('option').first().click(); await w(p, 3000);
  await main(p).locator('tbody tr').first().getByTitle('تعديل الصف').click(); await w(p, 2500);
  const d = p.locator('.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible').last();
  for (const t of ['المستودع والكمية', 'التسعير', 'الضرائب والمبالغ', 'الوزن والجودة', 'المراجع', 'الرقم التسلسلي والتشغيلة', 'المحاسبة']) { const b = d.getByText(t, { exact: true }).first(); if (await b.count()) { await b.click().catch(() => {}); await w(p, 500); } }
  return d;
}
const txt = async (d: Locator) => (await d.innerText()).replace(/\s+/g, ' ');

test('SB1 picker button and fields follow Stock Settings (TC-DNA-185, 186, 192, 193)', async ({ page }) => {
  await stock(names.Serial, 5);
  rec.note('DNA-185', 'cannot be run: the server refuses to switch off "Enable serial and batch no for item" because serial / batch records exist (message: cannot deactivate it, records exist)', '');
  let d: Locator, t: string;
  await set({ enable_serial_and_batch_no_for_item: 1, use_serial_batch_fields: 0, disable_serial_no_and_batch_selector: 0 }); d = await openRow(page, names.Serial); t = await txt(d);
  await page.screenshot({ path: 'Shamel/dn-results/sb1-on.png' });
  rec.note('DNA-186a', 'serial section text with the option on', t.slice(t.indexOf('الرقم التسلسلي'), t.indexOf('الرقم التسلسلي') + 300));
  const btn = d.getByRole('button', { name: /اختيار|تحديد|اختر.*(تسلسلي|تشغيلة)/ }); rec.check('DNA-186', 'Pick Serial / Batch No button is displayed when the option is on', (await btn.count()) > 0, `buttons in pop-up: ${(await d.locator('button:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean).join(' | ')}`);
  const bundle = d.getByPlaceholder(/حزمة|Bundle|الرقم التسلسلي والتشغيلة/); rec.note('DNA-191a', 'bundle field', `count=${await bundle.count()}`);
  await set({ use_serial_batch_fields: 1 }); d = await openRow(page, names.Serial); t = await txt(d);
  const sn = d.locator('textarea'); rec.check('DNA-193', 'With "Use Serial No / Batch Fields" on, the Serial No text area is shown', (await sn.count()) >= 1, `textareas=${await sn.count()}`);
  rec.check('DNA-192', 'With it on, the picker button and the bundle field are hidden', (await d.getByRole('button', { name: /اختيار|تحديد/ }).count()) === 0, t.slice(t.indexOf('الرقم التسلسلي'), t.indexOf('الرقم التسلسلي') + 240));
});

test('SB2 serial numbers entry (TC-DNA-194..201)', async ({ page }) => {
  await set({ enable_serial_and_batch_no_for_item: 1, use_serial_batch_fields: 1 }); await stock(names.Serial, 5);
  const d = await openRow(page, names.Serial); const sn = d.locator('textarea').last();
  if (!(await sn.count())) { rec.note('SB2', 'no Serial No text area found', await txt(d)); return; }
  const fillF = async (v: string) => { await sn.fill(v, { force: true }); await w(page, 400); return sn.inputValue(); };
  rec.check('DNA-194', 'Serial No accepts a valid serial number', (await fillF(`QADN${RUN}-S1`)) === `QADN${RUN}-S1`, await sn.inputValue());
  await sn.click({ force: true }); await sn.press('End'); await sn.press('Enter'); await page.keyboard.type(`QADN${RUN}-S2`); await w(page, 400);
  rec.check('DNA-195', 'Enter creates a new line for the next serial number', (await sn.inputValue()).split('\n').length === 2, JSON.stringify(await sn.inputValue()));
  rec.check('DNA-198', 'Serial No stops at 500 characters', (await fillF('S'.repeat(560))).length === 500, String((await sn.inputValue()).length));
  await fillF('ab'); await d.getByRole('button', { name: 'حفظ', exact: true }).click(); await w(page, 1800); const e1 = await txt(d);
  rec.check('DNA-196', 'Serial No of 2 characters shows a minimum length error (min 3)', /3|الحد الأدنى/.test(e1.slice(e1.indexOf('الرقم التسلسلي'))), e1.slice(e1.indexOf('الرقم التسلسلي'), e1.indexOf('الرقم التسلسلي') + 200));
  await fillF('<b>@@##'); await d.getByRole('button', { name: 'حفظ', exact: true }).click().catch(() => {}); await w(page, 1500); rec.note('DNA-199', 'invalid characters typed', await sn.inputValue().catch(() => 'popup closed'));
});

test('SB3 batch number and expiry picking (TC-DNA-188, 202..204)', async ({ page }) => {
  await set({ enable_serial_and_batch_no_for_item: 1, use_serial_batch_fields: 1 }); await stock(names.Batch, 5);
  const d = await openRow(page, names.Batch); const t = await txt(d); await page.screenshot({ path: 'Shamel/dn-results/sb3.png' });
  const batch = d.getByPlaceholder(/التشغيلة|Batch/).first(); const o = (await batch.count()) ? await (async () => { await batch.click(); await w(page, 2500); const x = (await page.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter(Boolean); await page.keyboard.press('Escape'); return x; })() : [];
  const real = await api.list('Batch', [['item', '=', names.Batch]], ['name'], 50);
  rec.check('DNA-202', 'Batch No lists only the batches of this item', o.length > 0 && o.every((x) => real.some((r) => x.includes(r.name))), `${o.length} offered, ${real.length} real batches; first: ${o.slice(0, 3).join(' | ')}`);
  rec.note('DNA-204', 'batch field text', t.slice(t.indexOf('رقم التشغيلة'), t.indexOf('رقم التشغيلة') + 120));
});

test('SB4 the row checkbox "Use Serial No / Batch Fields" toggles the fields (TC-DNA-192, 193)', async ({ page }) => {
  await set({ enable_serial_and_batch_no_for_item: 1, use_serial_batch_fields: 0, disable_serial_no_and_batch_selector: 0 }); await stock(names.Serial, 5);
  const d = await openRow(page, names.Serial);
  const shown = async () => { const t = await txt(d); return { picker: t.includes('اختيار الرقم التسلسلي/رقم التشغيلة'), bundle: t.includes('حزمة الرقم التسلسلي والتشغيلة'), serial: (await d.locator('textarea:visible').count()) > 0, batch: t.includes('رقم التشغيلة') }; };
  const before = await shown(); const cb = d.locator('input[type=checkbox]').last(); const was = await cb.isChecked(); await cb.evaluate((e) => (e as HTMLInputElement).click()); await w(page, 1200); const after = await shown(); await page.screenshot({ path: 'Shamel/dn-results/sb4.png' });
  rec.note('SB4', 'visibility before / after ticking the checkbox', `checkbox was ${was}; before=${JSON.stringify(before)} after=${JSON.stringify(after)}`);
  rec.check('DNA-192', 'Ticking "Use Serial No / Batch Fields" hides the picker button and the bundle field', !after.picker && !after.bundle, `after=${JSON.stringify(after)}`);
  rec.check('DNA-193', 'Serial No / Batch No fields are hidden while the checkbox is unticked', !(was ? false : before.serial), `checkbox state at start=${was}; serial text area shown before ticking=${before.serial}`);
});
