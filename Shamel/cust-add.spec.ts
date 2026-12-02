// Add Customer vs Accounting SRS pages 26-39 (pop-up + full form). Creates QA records only; nothing is deleted.
import { test, type Page } from '@playwright/test';
import fs from 'fs';
import * as c from './helpers/cust-ui';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';

const { u } = c;
const rec = recorder('cust-add');
const FILE = 'Shamel/cust-results/data.json';
const D = (): Record<string, string> => JSON.parse(fs.readFileSync(FILE, 'utf8'));
const remember = (k: string, v: string) => fs.writeFileSync(FILE, JSON.stringify({ ...D(), [k]: v }, null, 1));
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 20_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(480_000);

const NEW = '/desk/shamel#/customers/new';
const shot = (p: Page, n: string) => p.screenshot({ path: `Shamel/cust-results/${n}.png`, fullPage: true });
const input = (p: Page, label: string) => c.box(p, label).locator('input:visible, textarea:visible').first();
const has = async (p: Page, label: string) => (await u.main(p).locator('label:visible').filter({ hasText: new RegExp('^\\s*' + u.esc(label) + '\\s*\\*?\\s*$') }).count()) > 0;
const type = async (p: Page, label: string, v: string) => { const i = input(p, label); await i.click(); await i.fill(''); if (v) await i.pressSequentially(v); await i.press('Tab'); await c.wait(300); return i.inputValue(); };
const opts = async (p: Page, label: string, q = '') => { const i = input(p, label); await i.click(); await c.wait(600); if (q) await i.fill(q); await c.wait(3500); const o = (await p.locator('.cs-option:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim()); await p.keyboard.press('Escape'); await u.main(p).locator('h1,h2').first().click({ force: true }).catch(() => {}); await c.wait(700); return o; };
const pick = async (p: Page, label: string, option: string, q = '') => { const i = input(p, label); await i.click(); await c.wait(600); if (q) await i.fill(q); await c.wait(3000); await p.locator('.cs-option:visible').filter({ hasText: option }).first().click({ timeout: 30_000 }); await c.wait(900); };
const day = async (p: Page, target: import('@playwright/test').Locator, n = 28) => { await target.click({ force: true }); await c.wait(900); await p.locator('.flatpickr-calendar.open .flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)').filter({ hasText: new RegExp('^' + n + '$') }).first().click(); await c.wait(700); };
const errors = (p: Page) => u.inlineErrors(p);
const saveBtn = (p: Page) => u.main(p).locator('button:visible').filter({ hasText: /^\s*حفظ\s*$/ }).last();
/** Presses Save and reports requests and what the screen shows. */
async function save(p: Page, button = saveBtn(p), waitMs = 6000) {
  const hits: { status: number; body: string; sent: string }[] = []; const pending = new Set<unknown>();
  const q = (r: import('@playwright/test').Request) => { if (r.method() !== 'GET' && /customer/i.test(r.url())) pending.add(r); };
  const h = async (r: import('@playwright/test').Response) => { const rq = r.request(); if (rq.method() !== 'GET' && /customer/i.test(r.url())) { hits.push({ status: r.status(), body: (await r.text().catch(() => '')).slice(0, 500), sent: decodeURIComponent((rq.postData() ?? '').replace(/\+/g, ' ')).slice(0, 900) }); pending.delete(rq); } };
  p.on('request', q); p.on('response', h); await button.click(); await c.wait(waitMs);
  for (let i = 0; i < 60 && pending.size; i++) await c.wait(1000);
  await c.wait(1500); p.off('request', q); p.off('response', h);
  const dialogs = (await p.locator('.base-modal:visible .base-modal-body, .modal.show, .shamel-confirm-dialog:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' ');
  const e = await errors(p).catch(() => [] as string[]);
  return { calls: hits.length, status: hits.at(-1)?.status ?? 0, body: hits.at(-1)?.body ?? '', sent: hits.at(-1)?.sent ?? '', errors: e, dialogs };
}
const show = (s: Awaited<ReturnType<typeof save>>) => `calls=${s.calls} http=${s.status} errors=[${s.errors.join('; ')}] ${s.status >= 400 ? s.body.slice(0, 250) : ''} ${s.dialogs.slice(0, 200)}`;
const find = (name: string) => api.list('Customer', [['customer_name', '=', name]], ['name'], 5);
async function fillBasic(p: Page, name: string) {
  await type(p, 'اسم العميل', name); await pick(p, 'مصدر العميل', 'إحالة'); await pick(p, 'الكيان', 'فرد'); await day(p, input(p, 'تاريخ الإغلاق'));
  await pick(p, 'الجنس', 'ذكر'); await pick(p, 'الشركة', 'Ahmed Ebrahim CO.', 'Ahmed');
}

test('F1 full form: fields and mandatory marks', async ({ page }) => {
  await u.open(page, NEW); await c.wait(4000);
  const labels = (await u.main(page).locator('label:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim());
  const want = ['السلسلة*', 'اسم العميل*', 'مجموعة العملاء*', 'مصدر العميل*', 'الكيان*', 'تاريخ الإغلاق*', 'المنطقة الجغرافية', 'الجنس*', 'مدير الحساب', 'شريحة السوق', 'القطاع', 'الموقع الإلكتروني', 'تفاصيل إضافية', 'الشركة*'];
  const got = labels.map((s) => s.replace(/ \*/, '*'));
  rec.check('F1-1', 'All SRS fields exist in the SRS order', JSON.stringify(got) === JSON.stringify(want), got.join(' ، '));
  rec.check('F1-2', 'Organization is hidden until Entity = Organization', !(await has(page, 'المؤسسة')), '');
  const t = (await u.main(page).innerText()).replace(/\s+/g, ' ');
  rec.check('F1-3', 'Created By / Creation Date are hidden before the first save', !/أنشئ بواسطة|تاريخ الإنشاء|تم الإنشاء/.test(t), '');
  rec.check('F1-4', 'Last Purchase is hidden for a new customer', !t.includes('آخر عملية شراء'), '');
  rec.check('F1-5', 'Supplier Numbers section exists', t.includes('أرقام الموردين'), '');
  rec.note('F1-6', 'defaults on open', JSON.stringify(await u.fields(page)));
  rec.check('F1-7', 'Company is filled automatically from the user company', !!(await input(page, 'الشركة').inputValue()), `value="${await input(page, 'الشركة').inputValue()}" (Administrator has no Employee record)`);
  await shot(page, 'f1-form');
});

test('F2 empty save and name boundaries (nothing saved)', async ({ page }) => {
  await u.open(page, NEW); await c.wait(4000);
  rec.note('F2-0', 'save button on an untouched form', String(await saveBtn(page).getAttribute('class')));
  await type(page, 'تفاصيل إضافية', 'abc'); await type(page, 'تفاصيل إضافية', '');
  let s = await save(page);
  for (const [i, f] of ['اسم العميل', 'مصدر العميل', 'الكيان', 'تاريخ الإغلاق', 'الجنس', 'الشركة'].entries()) rec.check(`F2-${i + 1}`, `Empty ${f} shows an error`, s.errors.some((e) => e.startsWith(f)), s.errors.join('; '));
  rec.check('F2-7', 'Nothing is sent while the form is invalid', s.calls === 0, show(s));
  await shot(page, 'f2-empty');
  for (const f of ['السلسلة', 'مجموعة العملاء']) { const i = input(page, f); await i.click(); await i.fill(''); await i.press('Tab'); await c.wait(500); }
  rec.note('F2-8', 'series / group after deleting the text', `${await input(page, 'السلسلة').inputValue()} / ${await input(page, 'مجموعة العملاء').inputValue()}`);
  await type(page, 'اسم العميل', 'A'); s = await save(page);
  rec.check('F2-9', 'Name of 1 character shows a minimum length error', s.errors.some((e) => e.startsWith('اسم العميل')), s.errors.join('; '));
  await type(page, 'اسم العميل', '    '); s = await save(page);
  rec.check('F2-10', 'Name of spaces only is rejected', s.errors.some((e) => e.startsWith('اسم العميل')), s.errors.join('; '));
  const long = await type(page, 'اسم العميل', 'N'.repeat(101));
  rec.check('F2-11', 'Name stops at 100 characters', long.length === 100, String(long.length));
  await type(page, 'اسم العميل', 'Ab'); s = await save(page);
  rec.check('F2-12', 'Name of 2 characters passes the length rule', !s.errors.some((e) => e.startsWith('اسم العميل')), s.errors.join('; '));
});

test('F3 website and additional details (nothing saved)', async ({ page }) => {
  await u.open(page, NEW); await c.wait(4000);
  const err = async (label: string, v: string) => { const typed = await type(page, label, v); const s = await save(page); return { typed, e: s.errors.find((x) => x.startsWith(label)) ?? '' }; };
  let r = await err('الموقع الإلكتروني', 'a'); rec.check('F3-1', 'Website of 1 character shows an error', !!r.e, r.e);
  r = await err('الموقع الإلكتروني', 'notaurl'); rec.check('F3-2', 'Website without a valid URL format shows an error', !!r.e, r.e);
  r = await err('الموقع الإلكتروني', 'my site.com'); rec.check('F3-3', 'Website with spaces shows an error', !!r.e, r.e);
  r = await err('الموقع الإلكتروني', 'ftp://site.com'); rec.check('F3-4', 'Website with a non web scheme shows an error', !!r.e, r.e);
  r = await err('الموقع الإلكتروني', '...'); rec.check('F3-5', 'Website made of dots only shows an error', !!r.e, `typed=${r.typed} error=${r.e}`);
  r = await err('الموقع الإلكتروني', 'https://www.example.com/a?x=1'); rec.check('F3-6', 'A valid URL is accepted', !r.e, r.e);
  r = await err('الموقع الإلكتروني', 'https://' + 'a'.repeat(100) + '.com'); rec.check('F3-7', 'Website stops at 100 characters', r.typed.length === 100, String(r.typed.length));
  r = await err('تفاصيل إضافية', 'x'); rec.check('F3-8', 'Additional Details of 1 character shows an error', !!r.e, r.e);
  r = await err('تفاصيل إضافية', 'ab 12 #@ تفاصيل'); rec.check('F3-9', 'Additional Details accepts letters, numbers and symbols', !r.e, r.e);
  r = await err('تفاصيل إضافية', 'd'.repeat(101)); rec.check('F3-10', 'Additional Details stops at 100 characters', r.typed.length === 100, String(r.typed.length));
  r = await err('الموقع الإلكتروني', ''); rec.check('F3-11', 'Website and Additional Details are optional', !r.e, r.e);
});

test('F4 dropdowns', async ({ page }) => {
  await u.open(page, NEW); await c.wait(4000);
  const entity = await opts(page, 'الكيان');
  rec.check('F4-1', 'Entity offers Empty, Person, Organization', entity.length === 3 && entity.includes('فرد'), entity.join(' ، '));
  const gender = await opts(page, 'الجنس');
  rec.check('F4-2', 'Gender offers Male and Female only', gender.length === 2, gender.join(' ، '));
  await pick(page, 'الكيان', 'مؤسسة');
  rec.check('F4-3', 'Entity = Organization shows the Organization field (mandatory)', await has(page, 'المؤسسة'), '');
  const s = await save(page);
  rec.check('F4-4', 'Empty Organization shows an error', s.errors.some((e) => e.startsWith('المؤسسة')), s.errors.join('; '));
  rec.note('F4-5', 'organizations', (await opts(page, 'المؤسسة')).join(' ، '));
  await pick(page, 'الكيان', 'فرد');
  rec.check('F4-6', 'Entity = Person hides the Organization field', !(await has(page, 'المؤسسة')), '');
  const checks: [string, string, string][] = [['F4-7', 'مجموعة العملاء', 'Indiv'], ['F4-8', 'المنطقة الجغرافية', 'KSA'], ['F4-9', 'مدير الحساب', 'HR-EMP-0'], ['F4-10', 'الشركة', 'Ahmed']];
  for (const [id, label, q] of checks) { const o = await opts(page, label, q); const none = await opts(page, label, 'zzqqxx'); rec.check(id, `${label} is a searchable list`, o.length > 0 && o.some((x) => x.toLowerCase().includes(q.toLowerCase())) && none.length === 0, `${o.slice(0, 3)} | noMatch=${none.slice(0, 3)}`); }
  for (const [id, label] of [['F4-11', 'شريحة السوق'], ['F4-12', 'القطاع']] as const) { const o = await opts(page, label); const none = await opts(page, label, 'zzqqxx'); rec.check(id, `${label} is a searchable list`, o.length > 0 && none.length === 0, `${o.slice(0, 5)} | noMatch=${none}`); }
  const all = await opts(page, 'مدير الحساب'); rec.note('F4-13', 'account manager option format', all.slice(0, 3).join(' | '));
  const addNew = [] as string[];
  for (const label of ['مجموعة العملاء', 'المنطقة الجغرافية', 'مدير الحساب', 'شريحة السوق', 'القطاع', 'الشركة']) { const i = input(page, label); await i.click(); await c.wait(2000); if (await page.getByText('إضافة جديد', { exact: true }).filter({ visible: true }).count()) addNew.push(label); await page.keyboard.press('Escape'); await u.main(page).locator('h1,h2').first().click({ force: true }).catch(() => {}); await c.wait(600); }
  rec.note('F4-14', 'lists with Add New', addNew.join(' ، '));
});

test('F5 supplier numbers table (nothing saved)', async ({ page }) => {
  await u.open(page, NEW); await c.wait(4000);
  await u.main(page).locator('button:visible').filter({ hasText: 'إضافة رقم' }).first().click(); await c.wait(2000);
  const table = u.main(page).locator('table:visible').first();
  const head = (await table.locator('thead th').allInnerTexts()).map((s) => s.trim());
  rec.check('F5-1', 'Add Row adds a row; columns Checkbox, No., Company, Supplier Number', (await table.locator('tbody tr').count()) === 1 && ['الشركة', 'رقم المورد'].every((x) => head.join().includes(x)) && (await table.locator('thead .sr-checkbox').count()) === 1, JSON.stringify(head));
  const num = table.locator('tbody tr input[type=text]:visible, tbody tr input.cd-input:visible').last();
  await num.fill('7'); let s = await save(page);
  const text = async () => (await u.main(page).innerText()).replace(/\s+/g, ' ');
  rec.check('F5-2', 'Supplier Number of 1 character shows an error', /2|حرفين|الأدنى/.test((await table.innerText()).replace(/\s+/g, ' ').split('7').pop() ?? '') || (await table.locator('[class*=error]').count()) > 0, await table.innerText());
  await num.fill(''); await num.pressSequentially('S'.repeat(101));
  rec.check('F5-3', 'Supplier Number stops at 100 characters', (await num.inputValue()).length === 100, String((await num.inputValue()).length));
  await num.fill('AB-12 #م');
  rec.check('F5-4', 'Supplier Number accepts letters, numbers and symbols', (await num.inputValue()) === 'AB-12 #م', await num.inputValue());
  const icons = await u.main(page).locator('button:visible').evaluateAll((b: any[]) => b.map((x) => x.title || x.getAttribute('aria-label') || '').filter(Boolean)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.check('F5-5', 'Table has Edit Row and Settings icons', icons.some((x) => /تعديل/.test(x)) && icons.some((x) => /إعداد|الأعمدة/.test(x)), JSON.stringify(icons));
  await table.locator('tbody .sr-checkbox').first().click({ force: true }); await c.wait(1200);
  rec.check('F5-6', 'Selecting a row shows Delete row', /حذف/.test(await text()) || (await u.main(page).locator('button[title*="حذف"]:visible').count()) > 0, '');
  await u.main(page).locator('button:visible').filter({ hasText: /حذف/ }).or(u.main(page).locator('button[title*="حذف"]:visible')).first().click(); await c.wait(1500);
  if (await page.locator('.shamel-btn-confirm:visible').count()) { await page.locator('.shamel-btn-confirm:visible').click(); await c.wait(1500); }
  rec.check('F5-7', 'Delete row removes the selected row', (await text()).includes('لا توجد أرقام موردين'), '');
  await u.main(page).locator('button:visible').filter({ hasText: 'إضافة رقم' }).first().click(); await c.wait(1500);
  await u.main(page).locator('button[title*="تعديل"]:visible').first().click(); await c.wait(2000);
  const modal = page.locator('.qr-dialog:visible, .base-modal:visible, [role=dialog]:visible').last();
  const mt = (await modal.innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec.check('F5-8', 'Edit Row opens a pop-up with the table fields', mt.includes('الشركة') && mt.includes('رقم المورد'), mt);
  await page.keyboard.press('Escape'); await modal.locator('button:has-text("إلغاء"), .qr-close, .base-modal-close').first().click({ timeout: 5000 }).catch(() => {}); await c.wait(1200);
  await u.main(page).locator('button[title*="إعداد"]:visible, button[title*="الأعمدة"]:visible').first().click(); await c.wait(2500);
  const st = (await modal.innerText().catch(() => '')).replace(/\s+/g, ' ');
  await shot(page, 'f5-settings');
  rec.check('F5-9', 'Settings pop-up: column width, add/remove columns, Update and Reset to default', /إضافة|إزالة|الأعمدة/.test(st) && /تحديث/.test(st) && /الافتراضي/.test(st), st);
  const w = modal.locator('input:not([type=checkbox]):visible').first();
  if (await w.count()) { const def = await w.inputValue(); await w.fill(''); await w.pressSequentially('abc12345'); const v = await w.inputValue(); rec.check('F5-10', 'Column width accepts numbers only, at most 3 characters (default 3)', /^\d{0,3}$/.test(v) && def === '3', `default=${def} typed=abc12345 shown=${v}`); }
  rec.note('F5-11', 'width inputs', JSON.stringify(await modal.locator('input:not([type=checkbox]):visible').evaluateAll((i: any[]) => i.map((x) => x.value)))); // eslint-disable-line @typescript-eslint/no-explicit-any
});

test('F6 save a customer with every field', async ({ page }) => {
  const name = `QA-CUS Full ${D().run} #1`;
  if ((await find(name)).length === 0) {
    await u.open(page, NEW); await c.wait(4000);
    await type(page, 'اسم العميل', name); await pick(page, 'مجموعة العملاء', 'Individual', 'Individual'); await pick(page, 'مصدر العميل', 'زيارة المتجر');
    await pick(page, 'الكيان', 'مؤسسة'); await pick(page, 'المؤسسة', 'test'); await day(page, input(page, 'تاريخ الإغلاق'));
    await pick(page, 'المنطقة الجغرافية', 'KSA', 'KSA'); await pick(page, 'الجنس', 'أنثى').catch(() => pick(page, 'الجنس', 'انثى'));
    for (const l of ['مدير الحساب', 'شريحة السوق', 'القطاع']) { const i = input(page, l); await i.click(); await c.wait(3500); await page.locator('.cs-option:visible').first().click(); await c.wait(900); }
    await type(page, 'الموقع الإلكتروني', 'https://www.example.com'); await type(page, 'تفاصيل إضافية', 'QA add customer check');
    await pick(page, 'الشركة', 'Ahmed Ebrahim CO.', 'Ahmed');
    await u.main(page).locator('button:visible').filter({ hasText: 'إضافة رقم' }).first().click(); await c.wait(1500);
    const row = u.main(page).locator('table:visible tbody tr').first();
    const co = row.locator('input:not([type=checkbox]):visible').first(); await co.click(); await co.fill('Ahmed'); await c.wait(3000); await page.locator('.cs-option:visible').filter({ hasText: 'Ahmed Ebrahim CO.' }).first().click(); await c.wait(900);
    await row.locator('input:not([type=checkbox]):visible').nth(1).fill('SUP-12345');
    await shot(page, 'f6-filled');
    const s = await save(page, saveBtn(page), 10_000);
    rec.note('F6-0', 'save', `${show(s)} sent=${s.sent}`);
    await c.wait(5000);
    rec.check('F6-1', 'Saving all fields succeeds and opens the customer', s.status === 200 && /customer_details\/(?!new)/.test(page.url()), `${show(s)} ${page.url()}`);
  }
  const [x] = await find(name);
  rec.check('F6-2', 'The customer is saved', !!x, JSON.stringify(x));
  if (!x) return; remember('full', x.name);
  const d = await api.get('Customer', x.name);
  const stored = { group: d.customer_group, source: d.custom_lead_source, entity: d.custom_entity, org: d.custom_organization, closing: d.custom_closing_date, territory: d.territory, gender: d.gender, manager: d.account_manager ?? d.custom_account_manager, segment: d.market_segment, industry: d.industry, website: d.website, details: d.customer_details, company: d.custom_company, suppliers: (d.supplier_numbers ?? []).map((r: Record<string, string>) => [r.company, r.supplier_number]) };
  rec.note('F6-3', 'stored', JSON.stringify(stored));
  rec.check('F6-4', 'Every entered value is stored', stored.source === 'Store Visit' && stored.entity === 'Organization' && !!stored.org && String(stored.closing).endsWith('-28') && stored.territory === 'KSA' && stored.gender === 'Female' && !!stored.manager && !!stored.segment && !!stored.industry && stored.website === 'https://www.example.com' && stored.details === 'QA add customer check' && stored.company === 'Ahmed Ebrahim CO.' && JSON.stringify(stored.suppliers) === JSON.stringify([['Ahmed Ebrahim CO.', 'SUP-12345']]), JSON.stringify(stored));
  const todo = await api.list('ToDo', [['reference_type', '=', 'Customer'], ['reference_name', '=', x.name]], ['allocated_to', 'status']);
  const a = (await api.list('Customer', [['name', '=', x.name]], ['_assign', 'owner']))[0];
  rec.check('F6-5', 'The customer is assigned to the user who created it', String(a._assign).includes(a.owner as string), `owner=${a.owner} _assign=${a._assign} todo=${JSON.stringify(todo)}`);
  await u.open(page, `/desk/shamel#/customer_details/${encodeURIComponent(x.name)}`); await c.wait(6000);
  const t = (await u.main(page).innerText()).replace(/\s+/g, ' ');
  await shot(page, 'f6-details');
  rec.check('F6-6', 'Created By (user ID + name) and Creation Date appear after save', /أنشئ بواسطة|تم الإنشاء بواسطة|أنشأه/.test(t) && t.includes('Administrator'), t.slice(t.indexOf('معلومات المنشأ'), t.indexOf('معلومات المنشأ') + 250));
  const link = u.main(page).locator('a.cdf-link').filter({ hasText: 'Administrator' }).first();
  rec.check('F6-7', 'Created By is clickable and opens User Details', (await link.count()) > 0 && /user/i.test((await link.getAttribute('href')) ?? ''), (await link.getAttribute('href').catch(() => '')) ?? '');
  await u.open(page, '/desk/shamel#/customers'); await c.wait(5000);
  const row = u.main(page).locator('tbody tr').filter({ hasText: name }).first();
  rec.check('F6-8', 'The new customer appears in the Customer List', (await row.count()) === 1, await row.innerText().catch(() => ''));
});

test('F7 pop-up: fields, name rules, save, open full form', async ({ page }) => {
  const popup = async () => { await u.open(page, '/desk/shamel#/customers'); await c.wait(4000); await u.main(page).locator('button:visible').filter({ hasText: /إضافة عميل/ }).first().click(); await c.wait(6000); return page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible, [class*=modal]:visible').filter({ has: page.locator('input') }).last(); };
  let m = await popup();
  const labels = (await m.locator('label:visible').allInnerTexts()).map((s) => s.replace(/\*/g, '').trim());
  rec.check('F7-1', 'Pop-up fields: Series, Name, Group, Source, Entity, Closing Date, Account Manager, Company', JSON.stringify(labels) === JSON.stringify(['السلسلة', 'اسم العميل', 'مجموعة العملاء', 'مصدر العميل', 'الكيان', 'تاريخ الإغلاق', 'مدير الحساب', 'الشركة']), labels.join(' ، '));
  rec.note('F7-2', 'pop-up defaults', JSON.stringify(await m.locator('input').evaluateAll((i: any[]) => i.map((x) => x.value)))); // eslint-disable-line @typescript-eslint/no-explicit-any
  const field = (label: string) => m.locator('label').filter({ hasText: label }).first().locator('xpath=ancestor::div[.//input][1]');
  const inp = (label: string) => field(label).locator('input').first();
  const choose = async (label: string, option: string, q = '') => { await inp(label).click(); await c.wait(600); if (q) await inp(label).fill(q); await c.wait(3000); await page.locator('.cs-option:visible').filter({ hasText: option }).first().click(); await c.wait(900); };
  const fillRest = async () => { await choose('مجموعة العملاء', 'Individual', 'Individual'); await choose('مصدر العميل', 'إحالة'); await choose('الكيان', 'فرد'); await day(page, m.locator('input[placeholder="اختر التاريخ"], .flatpickr-input, [placeholder="اختر التاريخ"]').filter({ visible: true }).first()); await choose('الشركة', 'Ahmed Ebrahim CO.', 'Ahmed'); };
  await choose('الكيان', 'مؤسسة');
  rec.check('F7-3', 'Pop-up: Organization appears for Entity = Organization', (await m.locator('label:visible').filter({ hasText: 'المؤسسة' }).count()) > 0, '');
  await choose('الكيان', 'فرد');
  rec.check('F7-4', 'Pop-up: Organization hidden for Person', (await m.locator('label:visible').filter({ hasText: 'المؤسسة' }).count()) === 0, '');
  await fillRest();
  let s = await save(page, m.locator('button').filter({ hasText: /^\s*حفظ\s*$/ }).last(), 8000);
  let mt = (await m.innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec.check('F7-5', 'Pop-up: empty Customer Name shows an error under the field', /اسم العميل\*? هذا الحقل مطلوب/.test(mt), `${show(s)} :: ${mt}`);
  await shot(page, 'f7-empty-name');
  const one = 'Z';
  const before = (await find(one)).length;
  m = await popup(); await inp('اسم العميل').fill(one); await fillRest();
  s = await save(page, m.locator('button').filter({ hasText: /^\s*حفظ\s*$/ }).last(), 12_000);
  const after = await find(one); mt = (await m.innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec.check('F7-6', 'Pop-up: a 1 character name is rejected (minimum 2)', after.length === before, `customers named "Z": ${before} -> ${after.length} ${JSON.stringify(after)} ${show(s)} :: ${mt}`);
  await shot(page, 'f7-one-char');
  m = await popup(); await inp('اسم العميل').pressSequentially('P'.repeat(101));
  rec.check('F7-7', 'Pop-up: name stops at 100 characters', (await inp('اسم العميل').inputValue()).length === 100, '');
  const name = `QA-CUS Popup ${D().run}`;
  if ((await find(name)).length === 0) {
    await inp('اسم العميل').fill(name); await fillRest();
    s = await save(page, m.locator('button').filter({ hasText: /^\s*حفظ\s*$/ }).last(), 12_000);
  }
  const [x] = await find(name);
  rec.check('F7-8', 'Pop-up: a complete customer is saved', !!x, show(s));
  if (x) { const d = await api.get('Customer', x.name); const a = (await api.list('Customer', [['name', '=', x.name]], ['_assign']))[0]; rec.check('F7-9', 'Pop-up customer is assigned to the creator', String(a._assign).includes(d.owner), `_assign=${a._assign}`); rec.note('F7-10', 'popup stored', JSON.stringify({ gender: d.gender, territory: d.territory, group: d.customer_group, company: d.custom_company })); }
  m = await popup(); await inp('اسم العميل').fill('QA-CUS carried'); await fillRest(); await choose('مدير الحساب', 'HR-EMP', 'HR-EMP');
  const had = await m.locator('input').evaluateAll((i: any[]) => i.map((v) => v.value)); // eslint-disable-line @typescript-eslint/no-explicit-any
  await m.locator('button').filter({ hasText: 'النموذج الكامل' }).click(); await c.wait(8000);
  const full = await Promise.all(['السلسلة', 'اسم العميل', 'مجموعة العملاء', 'مصدر العميل', 'الكيان', 'تاريخ الإغلاق', 'مدير الحساب', 'الشركة'].map((l) => input(page, l).inputValue()));
  rec.check('F7-11', 'Open full form goes to Add Customer and keeps the typed data', /customers\/new|customer_details\/new/.test(page.url()) && full.every((v) => !!v), `popup=${had.join(' ، ')} full=${full.join(' ، ')}`);
});

async function createFrom(p: Page, route: string) {
  await u.open(p, route); await c.wait(4000);
  await u.main(p).locator('button:visible').filter({ hasText: /^\s*إنشاء\s*$/ }).first().click(); await c.wait(1500);
  await p.locator('button:visible, a:visible, li:visible').filter({ hasText: /^\s*(العميل|عميل)\s*$/ }).last().click(); await c.wait(12_000);
}
/** shown value and whether the field is locked */
async function state(p: Page, label: string) {
  if (!(await has(p, label))) return { shown: false, locked: false, value: '' };
  const b = c.box(p, label); const ro = b.locator('.cdf-readonly');
  if (await ro.count()) return { shown: true, locked: true, value: (await ro.first().innerText()).trim() };
  const i = b.locator('input:visible').first(); return { shown: true, locked: await i.isDisabled(), value: await i.inputValue() };
}

/** Existing records, opened only: nothing is saved. */
for (const [id, kind, route, closing] of [['F8', 'Lead', '/desk/shamel#/lead_details/04nrrjr1is', ''], ['F9', 'Opportunity', '/desk/shamel#/opportunity_details/SHAM-OPP-2026-00011', '2026-12-31']] as const) {
  test(`${id} customer form opened from a ${kind} (not saved)`, async ({ page }) => {
    await createFrom(page, route);
    const all: Record<string, Awaited<ReturnType<typeof state>>> = {};
    for (const l of ['اسم العميل', 'مصدر العميل', 'الكيان', 'المؤسسة', 'تاريخ الإغلاق', 'الجنس', 'الشركة']) all[l] = await state(page, l);
    rec.note(`${id}-0`, 'form', `${page.url()} ${JSON.stringify(all)}`); await shot(page, `${id}-form`);
    rec.check(`${id}-1`, `${kind}: Customer Name fetched and editable`, !!all['اسم العميل'].value && !all['اسم العميل'].locked, JSON.stringify(all['اسم العميل']));
    rec.check(`${id}-2`, `${kind}: Entity fetched and read-only`, all['الكيان'].locked && all['الكيان'].value.length > 1, JSON.stringify(all['الكيان']));
    if (kind === 'Lead') {
      rec.check(`${id}-3`, 'Lead: Organization fetched and read-only', all['المؤسسة'].shown && all['المؤسسة'].locked && all['المؤسسة'].value.includes('tttttt'), JSON.stringify(all['المؤسسة']));
      rec.check(`${id}-4`, 'Lead: Closing Date is read-only and fetched from the lead', all['تاريخ الإغلاق'].locked, JSON.stringify(all['تاريخ الإغلاق']));
    } else rec.check(`${id}-4`, 'Opportunity: Closing Date fetched from the expected closing date and read-only', all['تاريخ الإغلاق'].locked && all['تاريخ الإغلاق'].value.includes(closing), JSON.stringify(all['تاريخ الإغلاق']));
    rec.check(`${id}-5`, `${kind}: Gender fetched from the Lead`, /ذكر|Male/.test(all['الجنس'].value), JSON.stringify(all['الجنس']));
  });
}

test('F10 Last Purchase on a customer with submitted invoices (read only)', async ({ page }) => {
  const cust = 'QA-PE Cust 11261152';
  const inv = await api.list('Sales Invoice', [['customer', '=', cust], ['docstatus', '=', 1]], ['name', 'posting_date', 'is_return'], 100);
  const latest = inv.map((i) => String(i.posting_date)).sort().at(-1) ?? '';
  await u.open(page, `/desk/shamel#/customer_details/${encodeURIComponent(cust)}`); await c.wait(6000);
  const b = u.main(page).locator('.cdf-field').filter({ hasText: 'آخر عملية شراء' }).first();
  const t = (await b.innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec.check('F10-1', 'Last Purchase is shown, read-only, with the latest submitted invoice date', t.includes(latest) && (await b.locator('input').count()) === 0, `latest=${latest} shown="${t}" invoices=${inv.length}`);
});
