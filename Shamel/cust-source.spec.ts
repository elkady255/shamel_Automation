// Customer "Source" field (Accounting SRS, Add Customer): from Lead, from Opportunity, and manual. Creates QA records only.
import { test, type Page } from '@playwright/test';
import fs from 'fs';
import * as c from './helpers/cust-ui';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';

const { u } = c;
const rec = recorder('cust-source');
const FILE = 'Shamel/cust-results/data.json';
const D = (): Record<string, string> => JSON.parse(fs.readFileSync(FILE, 'utf8'));
const remember = (k: string, v: string) => fs.writeFileSync(FILE, JSON.stringify({ ...D(), [k]: v }, null, 1));
test.use({ viewport: { width: 1500, height: 1700 }, actionTimeout: 20_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(480_000);

const PRE = ['وسائل التواصل الاجتماعي', 'زيارة المتجر', 'إحالة'];
const customers = (name: string) => api.list('Customer', [['customer_name', '=', name]], ['name', 'customer_name', 'custom_lead_source', 'custom_source', 'lead_name', 'custom_shamel_opportunity', 'custom_entity']);
const body = async (p: Page) => (await u.main(p).innerText()).replace(/\s+/g, ' ');
/** Fills what is still empty and editable on the full Add Customer form, then saves. */
async function save(p: Page) {
  const date = c.box(p, 'تاريخ الإغلاق').locator('input:visible').first();
  if ((await date.count()) && !(await date.inputValue())) {
    await date.click({ force: true }); await c.wait(900);
    await p.locator('.flatpickr-calendar.open .flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)').filter({ hasText: /^28$/ }).first().click(); await c.wait(800);
  }
  const entity = c.box(p, 'الكيان').locator('input:visible').first();
  if ((await entity.count()) && !(await entity.inputValue())) await c.choose(p, 'الكيان', '', 'فرد');
  const company = c.box(p, 'الشركة').locator('input:visible').first();
  if ((await company.count()) && !(await company.inputValue())) await c.choose(p, 'الشركة', 'Ahmed', 'Ahmed Ebrahim CO.');
  const gender = c.box(p, 'الجنس').locator('input:visible').first();
  if ((await gender.count()) && !(await gender.inputValue())) { await gender.click(); await c.wait(2000); await p.locator('.cs-option:visible').first().click(); await c.wait(1000); }
  const hits: string[] = []; let sent = '';
  const h = async (r: import('@playwright/test').Response) => { const q = r.request(); if (q.method() !== 'GET' && /customer/i.test(r.url())) { sent = decodeURIComponent((q.postData() ?? '').replace(/\+/g, ' ')).slice(0, 700); hits.push(`${r.status()} ${(await r.text().catch(() => '')).slice(0, 400)}`); } };
  p.on('response', h);
  await u.main(p).locator('button:visible').filter({ hasText: /^\s*حفظ\s*$/ }).last().click(); await c.wait(25_000);
  p.off('response', h);
  return `${hits.join(' ## ')} | sent=${sent} | errors=${(await u.inlineErrors(p).catch(() => [])).join('; ')}`;
}
async function createFrom(p: Page, route: string) {
  await u.open(p, route); await c.wait(4000);
  await u.main(p).locator('button:visible').filter({ hasText: /^\s*إنشاء\s*$/ }).first().click(); await c.wait(1500);
  await p.locator('button:visible, a:visible, li:visible').filter({ hasText: /^\s*(العميل|عميل)\s*$/ }).last().click(); await c.wait(12_000);
}

test('S1 customer from a Lead', async ({ page }) => {
  const d = D(); const name = `QA-SRC Lead ${d.run}`;
  await createFrom(page, `/desk/shamel#/lead_details/${d.lead}`);
  const s = await c.source(page);
  rec.check('S1-1', 'From a Lead: Source is read-only', !s.editable, JSON.stringify([s.control, s.value]));
  rec.check('S1-2', 'From a Lead: Source is fetched from the Lead (Store Visit)', s.value.includes('زيارة المتجر'), s.value);
  await page.screenshot({ path: 'Shamel/cust-results/s1-form.png', fullPage: true });
  if ((await customers(name)).length === 0) { const r = await save(page); rec.note('S1-save', 'save', r); }
  const x = await customers(name);
  rec.check('S1-3', 'The saved customer stores the Lead source', x.length === 1 && x[0].custom_lead_source === 'Store Visit', JSON.stringify(x));
  if (!x[0]) return; remember('fromLead', x[0].name);
  await u.open(page, `/desk/shamel#/customer_details/${encodeURIComponent(x[0].name)}`); await c.wait(5000);
  const after = await c.source(page);
  rec.check('S1-4', 'Details of a customer created from a Lead: Source stays read-only', !after.editable && after.value.includes('زيارة المتجر'), JSON.stringify([after.control, after.value, after.options.length]));
  await page.screenshot({ path: 'Shamel/cust-results/s1-details.png', fullPage: true });
});

test('S2 customer from an Opportunity', async ({ page }) => {
  const d = D();
  if (!d.opp) {
    const base = await api.get('Shamel Opportunity', 'SHAM-OPP-2026-00010');
    // its source differs from the lead's, to show which record the screen reads
    const o = await api.insert('Shamel Opportunity', { naming_series: base.naming_series, opportunity_from: 'Shamel Lead', party_name: d.lead, title: `QA-SRC Opp ${d.run}`, custom_opportunity_description: 'QA source check', source: 'Referred', opportunity_type: base.opportunity_type, custom_pipeline: base.custom_pipeline, sales_stage: base.sales_stage, probability: 50, expected_closing: '2026-12-31', opportunity_amount: 100, currency: 'SAR', conversion_rate: 1, company: base.company, status: 'Open' });
    remember('opp', o.name);
  }
  const opp = await api.get('Shamel Opportunity', D().opp);
  rec.note('S2-0', 'opportunity', JSON.stringify({ name: opp.name, source: opp.source, party: opp.party_name, customer_name: opp.customer_name }));
  await createFrom(page, `/desk/shamel#/opportunity_details/${opp.name}`);
  rec.note('S2-url', 'url', page.url());
  rec.note('S2-fields', 'form', JSON.stringify(await u.fields(page)));
  const s = await c.source(page); const text = await body(page);
  await page.screenshot({ path: 'Shamel/cust-results/s2-form.png', fullPage: true });
  rec.check('S2-1', 'From an Opportunity: Source is read-only', !s.editable, JSON.stringify([s.control, s.value, s.disabled, s.options]));
  rec.check('S2-2', 'From an Opportunity: Source is fetched from the Opportunity (Referred)', s.value.includes('إحالة'), `${s.value} :: ${text.slice(0, 200)}`);
  const nameBox = c.box(page, 'اسم العميل').locator('input:visible').first();
  const shown = (await nameBox.count()) ? await nameBox.inputValue() : '';
  const name = shown || `QA-SRC Opp Customer ${d.run}`; const final = name === `QA-SRC Lead ${d.run}` || !shown ? `QA-SRC Opp Customer ${d.run}` : name;
  if ((await nameBox.count()) && (await customers(final)).length === 0) { await nameBox.fill(final); await c.wait(500); }
  if ((await customers(final)).length === 0) {
    if (s.editable && !s.value) rec.note('S2-man', 'source left empty and editable', '');
    const r = await save(page); rec.note('S2-save', 'save', r);
  }
  const x = await customers(final);
  rec.check('S2-3', 'The saved customer stores the Opportunity source', x.length === 1 && x[0].custom_lead_source === 'Referred', JSON.stringify(x));
  if (x[0]) {
    remember('fromOpp', x[0].name);
    await u.open(page, `/desk/shamel#/customer_details/${encodeURIComponent(x[0].name)}`); await c.wait(5000);
    const after = await c.source(page);
    rec.check('S2-4', 'Details of a customer created from an Opportunity: Source is read-only', !after.editable, JSON.stringify([after.control, after.value, after.options.length]));
  }
});

test('S3 manual customer: full form', async ({ page }) => {
  const d = D(); const name = `QA-SRC Manual ${d.run}`;
  await u.open(page, '/desk/shamel#/customers/new'); await c.wait(5000);
  const s = await c.source(page);
  rec.check('S3-1', 'Manual: Source is editable and empty', s.editable && !s.value, JSON.stringify([s.control, s.value]));
  rec.check('S3-2', 'Manual: the list contains Social Media, Store Visit and Referred', PRE.every((p) => s.options.includes(p)), s.options.join(' ، '));
  rec.check('S3-3', 'Manual: the list offers only the predefined values', s.options.length === 3, s.options.join(' ، '));
  const input = c.box(page, 'مصدر العميل').locator('input:visible').first();
  const search = async (q: string) => { await input.click(); await input.fill(q); await c.wait(2500); const o = (await page.locator('.cs-option:visible').allInnerTexts()).map((v) => v.trim()); return o; };
  const ar = await search('زيارة'); const en = await search('Store'); const no = await search('zzqq');
  rec.check('S3-4', 'Manual: search filters the list (Arabic and English)', ar.join() === 'زيارة المتجر' && en.join() === 'زيارة المتجر' && no.length === 0, JSON.stringify({ ar, en, no }));
  await input.fill('zzqq'); await input.press('Tab'); await c.wait(1500);
  rec.check('S3-5', 'Manual: free text that is not in the list is not accepted', (await input.inputValue()) !== 'zzqq', await input.inputValue());
  await u.open(page, '/desk/shamel#/customers/new'); await c.wait(5000);
  await c.box(page, 'اسم العميل').locator('input:visible').first().fill(name);
  const posts: string[] = []; page.on('request', (q) => { if (q.method() !== 'GET' && /customer/i.test(q.url())) posts.push(q.url()); });
  await u.main(page).locator('button:visible').filter({ hasText: /^\s*حفظ\s*$/ }).last().click(); await c.wait(5000);
  const errors = await u.inlineErrors(page);
  rec.check('S3-6', 'Manual: empty Source shows an error and nothing is saved', errors.some((e) => e.startsWith('مصدر العميل')) && posts.length === 0, errors.join('; '));
  await page.screenshot({ path: 'Shamel/cust-results/s3-empty.png', fullPage: true });
  await input.click(); await c.wait(1500); await page.locator('.cs-option:visible').filter({ hasText: PRE[0] }).first().click(); await c.wait(1000);
  await input.click(); await c.wait(1500); await page.locator('.cs-option:visible').filter({ hasText: PRE[2] }).first().click(); await c.wait(1000);
  rec.check('S3-7', 'Manual: single selection (a second choice replaces the first)', (await input.inputValue()) === PRE[2], await input.inputValue());
  await input.click(); await c.wait(1500); await page.locator('.cs-option:visible').filter({ hasText: PRE[0] }).first().click(); await c.wait(1000);
  if ((await customers(name)).length === 0) { const r = await save(page); rec.note('S3-save', 'save', r); }
  const x = await customers(name);
  rec.check('S3-8', 'Manual: the chosen source is saved', x.length === 1 && x[0].custom_lead_source === 'Social Media', JSON.stringify(x));
  if (x[0]) {
    remember('manual', x[0].name);
    await u.open(page, `/desk/shamel#/customer_details/${encodeURIComponent(x[0].name)}`); await c.wait(5000);
    const after = await c.source(page);
    rec.check('S3-9', 'Details of a manual customer: Source is editable', after.editable, JSON.stringify([after.control, after.value, after.options.length]));
  }
});

test('S4 manual customer: pop-up from the list', async ({ page }) => {
  await u.open(page, '/desk/shamel#/customers'); await c.wait(4000);
  await u.main(page).locator('button:visible').filter({ hasText: /إضافة عميل/ }).first().click(); await c.wait(6000);
  const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible, [class*=modal]:visible').filter({ has: page.locator('input') }).last();
  const input = m.locator('label').filter({ hasText: 'مصدر العميل' }).first().locator('xpath=ancestor::div[.//input][1]').locator('input').first();
  await input.click(); await c.wait(3000);
  const add = page.getByText('إضافة جديد', { exact: true }).filter({ visible: true });
  const has = (await add.count()) > 0;
  rec.check('S4-1', 'Pop-up: the list does not offer creating new sources (predefined values)', !has, `"Add new" shown=${has}`);
  if (has) { await add.first().click(); await c.wait(3000); rec.note('S4-2', 'what Add new opens (closed without saving)', (await page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible, [class*=modal]:visible').allInnerTexts()).join(' || ').replace(/\s+/g, ' ').slice(0, 500) + ' url=' + page.url()); await page.screenshot({ path: 'Shamel/cust-results/s4-addnew.png' }); }
});

test('S5 manual customer: save from the pop-up', async ({ page }) => {
  const name = `QA-SRC Popup ${D().run}`;
  await u.open(page, '/desk/shamel#/customers'); await c.wait(4000);
  await u.main(page).locator('button:visible').filter({ hasText: /إضافة عميل/ }).first().click(); await c.wait(6000);
  const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible, [class*=modal]:visible').filter({ has: page.locator('input') }).last();
  const input = (label: string) => m.locator('label').filter({ hasText: label }).first().locator('xpath=ancestor::div[.//input][1]').locator('input').first();
  const pick = async (label: string, option: string, query = '') => { const i = input(label); await i.click(); await c.wait(800); if (query) await i.fill(query); await c.wait(3000); await page.locator('.cs-option:visible').filter({ hasText: option }).first().click(); await c.wait(1000); };
  await input('اسم العميل').fill(name);
  await pick('مجموعة العملاء', 'Individual', 'Individual'); await pick('مصدر العميل', 'إحالة'); await pick('الكيان', 'فرد');
  await m.locator('input[placeholder="اختر التاريخ"], .flatpickr-input, [placeholder="اختر التاريخ"]').filter({ visible: true }).first().click({ force: true }); await c.wait(900);
  await page.locator('.flatpickr-calendar.open .flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)').filter({ hasText: /^28$/ }).first().click(); await c.wait(800);
  await pick('الشركة', 'Ahmed Ebrahim CO.', 'Ahmed');
  const hits: string[] = []; page.on('response', async (r) => { if (r.request().method() !== 'GET' && /customer/i.test(r.url())) hits.push(`${r.status()} ${(await r.text().catch(() => '')).slice(0, 300)}`); });
  if ((await customers(name)).length === 0) { await m.locator('button').filter({ hasText: /^\s*حفظ\s*$/ }).last().click(); await c.wait(25_000); }
  const x = await customers(name);
  await page.screenshot({ path: 'Shamel/cust-results/s5-popup-save.png' });
  rec.check('S5-1', 'Pop-up: the customer is saved with the chosen source', x.length === 1 && x[0].custom_lead_source === 'Referred', `${JSON.stringify(x)} ${hits.join(' ## ')} ${(await m.innerText().catch(() => '')).replace(/\s+/g, ' ')}`);
});
