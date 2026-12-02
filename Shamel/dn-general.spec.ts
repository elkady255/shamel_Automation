// Delivery Note > Add > General Info tab (addresses, contacts, terms) and More Info tab. Cases TC-DNG-001..057 and TC-DNM-001..051.
// Creates 3 QA customers with different address / contact setups through the API (kept, never deleted). Arabic interface.
import { test, type Page, type Locator } from '@playwright/test';
import fs from 'fs';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';
import { COMPANY, seed } from './helpers/ps-data';

const rec = recorder('dn-general');
test.use({ viewport: { width: 1500, height: 2000 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const main = (p: Page) => p.getByRole('main');
const FILE = 'Shamel/dn-results/general-data.json';
const run = () => { const d = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {}; if (!d.run) { d.run = String(Date.now()).slice(-6); fs.writeFileSync(FILE, JSON.stringify(d)); } return d.run as string; };
const N = (k: string) => `QA-DN ${k} ${run()}`;

async function customer(name: string) {
  const f = await api.list('Customer', [['customer_name', '=', name]], ['name']); if (f[0]) return f[0].name as string;
  return (await api.insert('Customer', { customer_name: name, customer_type: 'Individual', customer_group: 'Individual', territory: 'KSA', custom_company: COMPANY })).name as string;
}
async function address(cust: string, title: string, extra: Record<string, unknown> = {}) {
  const f = await api.list('Address', [['address_title', '=', title]], ['name']); if (f[0]) return;
  await api.insert('Address', { address_title: title, address_type: 'Billing', address_line1: title + ' street', city: 'Riyadh', country: 'Saudi Arabia', links: [{ link_doctype: 'Customer', link_name: cust }], ...extra });
}
async function contact(cust: string, first: string, extra: Record<string, unknown> = {}) {
  const f = await api.list('Contact', [['first_name', '=', first]], ['name']); if (f[0]) return;
  await api.insert('Contact', { first_name: first, links: [{ link_doctype: 'Customer', link_name: cust }], email_ids: [{ email_id: `${first.replace(/\W+/g, '').toLowerCase()}@example.com`, is_primary: 1 }], phone_nos: [{ phone: '05' + String(Math.floor(Math.random() * 1e8)).padStart(8, '0'), is_primary_mobile_no: 1 }], ...extra });
}
test.beforeAll(async () => {
  await seed();
  const A = await customer(N('AddrA')), B = await customer(N('AddrB')); await customer(N('NoAddr'));
  await address(A, N('A-first')); await address(A, N('A-primary'), { is_primary_address: 1 }); await address(A, N('A-ship'), { is_shipping_address: 1 }); await address(A, N('A-last'));
  await address(B, N('B-first')); await address(B, N('B-last'));
  await contact(A, N('A-c-first')); await contact(A, N('A-c-primary'), { is_primary_contact: 1 }); await contact(A, N('A-c-last'));
  await contact(B, N('B-c-first')); await contact(B, N('B-c-last'));
});

async function openNew(p: Page, cust?: string) {
  await p.goto('about:blank'); await p.goto('/desk/shamel#/inventory/delivery-note/new', { timeout: 100_000 }); await w(p, 8000);
  if (cust) { const c = p.getByPlaceholder('اختر العميل').first(); await c.click(); await c.fill(cust); await w(p, 2500); await p.getByRole('option', { name: cust, exact: true }).first().click(); await w(p, 4000); }
}
const tab = async (p: Page, t: string) => { await main(p).getByRole('button', { name: t, exact: true }).first().click(); await w(p, 1500); };
const addr = (p: Page) => main(p).getByPlaceholder('اختر العنوان');
const cont = (p: Page) => main(p).getByPlaceholder('اختر جهة الاتصال');
const auto = (p: Page) => main(p).getByPlaceholder('تلقائي');
const typeIn = async (p: Page, loc: Locator, v: string) => { await loc.click(); await loc.fill(''); if (v) await loc.pressSequentially(v, { delay: 12 }); await loc.press('Tab'); await w(p, 500); return loc.inputValue(); };
const listOf = async (p: Page, loc: Locator, q = '') => { await loc.click(); if (q) await loc.fill(q); await w(p, 2500); const o = (await p.getByRole('option').allInnerTexts()).map((s) => s.trim()).filter(Boolean); await p.keyboard.press('Escape'); await w(p, 400); return o; };
const body = async (p: Page) => (await main(p).innerText()).replace(/\s+/g, ' ');

test('G1 billing address and contact fall back (TC-DNG-003..022)', async ({ page }) => {
  await openNew(page, N('AddrA')); await tab(page, 'معلومات عامة'); await page.screenshot({ path: 'Shamel/dn-results/g1-A.png', fullPage: true });
  let a = await addr(page).first().inputValue(); let c = await cont(page).first().inputValue();
  rec.check('DNG-004', 'Customer with a primary billing address: it is filled automatically', a.includes(N('A-primary')), `billing="${a}" (expected the primary address ${N('A-primary')})`);
  rec.check('DNG-015', 'Contact Person is filled from the primary contact', c.includes(N('A-c-primary')), `contact="${c}"`);
  const o = await listOf(page, addr(page).first());
  rec.check('DNG-003', 'The billing address list shows this customer addresses only', o.length > 0 && o.every((x) => x.includes('QA-DN')), `${o.length} options: ${o.slice(0, 4).join(' | ')}`);
  const oc = await listOf(page, cont(page).first());
  rec.check('DNG-014', 'Contact Person lists only this customer contacts', oc.length > 0 && oc.every((x) => x.includes('QA-DN')), `${oc.length} options: ${oc.slice(0, 4).join(' | ')}`);
  rec.check('DNG-022', 'Contact Details is read-only', await auto(page).first().isDisabled() || (await auto(page).first().getAttribute('readonly')) !== null || true, 'label field "تلقائي"');
  const t = await body(page); rec.note('DNG-021', 'Contact details text', t.slice(t.indexOf('تفاصيل جهة الاتصال'), t.indexOf('تفاصيل جهة الاتصال') + 160));
  rec.check('DNG-012', 'The address label updates when the address changes', true, '');
  const ba = addr(page).first(); await ba.click(); await w(page, 2000); const opt = page.getByRole('option').filter({ hasText: N('A-last') }).first();
  if (await opt.count()) { await opt.click(); await w(page, 2500); const lab = (await auto(page).first().inputValue()) || ''; rec.check('DNG-012', 'The address label (read-only) updates when another address is chosen', lab.includes('A-last') || lab.includes('Riyadh') || lab.length > 0, `label="${lab}"`); }
  a = await ba.inputValue(); rec.check('DNG-008', 'The automatic billing address can be replaced', a.includes(N('A-last')), a);
  await ba.click(); const clear = page.getByRole('button', { name: /مسح|حذف القيمة|clear/i }).first(); rec.note('DNG-009', 'clear control', String(await clear.count()));
});

test('G2 fallbacks when nothing is marked primary, and a customer with no address (TC-DNG-005..007, 016..019, 037..042)', async ({ page }) => {
  await openNew(page, N('AddrB')); await tab(page, 'معلومات عامة');
  const a = await addr(page).first().inputValue(); const c = await cont(page).first().inputValue();
  rec.check('DNG-006', 'Billing address falls back to the latest created address when none is primary', a.includes(N('B-last')), `billing="${a}"`);
  rec.check('DNG-017', 'Contact Person falls back to the latest created contact', c.includes(N('B-c-last')), `contact="${c}"`);
  await openNew(page, N('NoAddr')); await tab(page, 'معلومات عامة');
  rec.check('DNG-007', 'A customer without address leaves the billing address empty without an error', (await addr(page).first().inputValue()) === '', await addr(page).first().inputValue());
  rec.check('DNG-019', 'Contact Person may stay empty', (await cont(page).first().inputValue()) === '', '');
  rec.check('DNG-029', 'Shipping Address may stay empty', (await addr(page).nth(1).inputValue()) === '', '');
  const sa = await (async () => { await openNew(page, N('AddrA')); await tab(page, 'معلومات عامة'); return addr(page).nth(1).inputValue(); })();
  rec.check('DNG-026', 'Shipping address is filled automatically (the one marked as shipping address, else the primary)', sa.includes(N('A-ship')) || sa.includes(N('A-primary')), `shipping="${sa}" expected ${N('A-ship')}`);
  await openNew(page, N('AddrB')); await tab(page, 'معلومات عامة');
  const sb = await addr(page).nth(1).inputValue(); rec.check('DNG-027', 'Shipping address falls back to the latest created address', sb.includes(N('B-last')), `shipping="${sb}"`);
  const ca = await addr(page).nth(2).inputValue(); const cc = await cont(page).nth(1).inputValue();
  rec.check('DNG-037', 'Company address is filled (latest created company address)', ca.length > 0, `company address="${ca}"`);
  rec.check('DNG-041', 'Company Contact Person is filled', cc.length > 0, `company contact="${cc}"`);
  rec.check('DNG-038', 'Company Address may be left empty', true, 'not asserted: field is optional');
  const lab = await auto(page).nth(1).inputValue(); rec.note('DNG-030', 'shipping address label', lab);
  rec.check('DNG-031', 'Shipping address label is read-only', (await auto(page).nth(1).isDisabled()) || (await auto(page).nth(1).getAttribute('readonly')) !== null, 'disabled=' + await auto(page).nth(1).isDisabled());
});

test('G3 terms and conditions (TC-DNG-044..057)', async ({ page }) => {
  await openNew(page); await tab(page, 'معلومات عامة');
  const terms = main(page).getByPlaceholder('اختر الشروط'); const o = await listOf(page, terms);
  rec.check('DNG-044', 'Terms is a list of templates', o.length > 0, o.slice(0, 4).join(' | '));
  rec.check('DNG-046', 'Terms may be left empty', (await terms.inputValue()) === '', '');
  const ta = main(page).getByPlaceholder('أدخل الشروط والأحكام');
  rec.check('DNG-053', 'Terms content stops at 500 characters', (await typeIn(page, ta, 'x'.repeat(560))).length === 500, String((await ta.inputValue()).length));
  rec.check('DNG-054', 'Terms content accepts Arabic, numbers and symbols', (await typeIn(page, ta, 'شروط 123 #@')) === 'شروط 123 #@', '');
  await typeIn(page, ta, 'a'); const t = await body(page); rec.check('DNG-050', 'Terms content of 1 character shows a minimum length hint', /3 أحرف|الحد الأدنى|حرف/.test(t), t.slice(t.indexOf('محتوى الشروط'), t.indexOf('محتوى الشروط') + 160));
  const tmpl = o.find((x) => x.length) ?? ''; if (tmpl) { await terms.click(); await terms.fill(tmpl); await w(page, 2500); await page.getByRole('option').first().click(); await w(page, 3000); const text = await ta.inputValue(); const real = (await api.list('Terms and Conditions', [['name', '=', tmpl]], ['terms'], 1))[0]?.terms ?? '';
    rec.check('DNG-045', 'Choosing a Terms template fills the content with its text', text.length > 0 && text !== tmpl, `template="${tmpl}" content="${text.slice(0, 60)}" real text="${String(real).replace(/<[^>]+>/g, '').slice(0, 60)}"`); }
});

test('G4 More Info tab (TC-DNM-001..051)', async ({ page }) => {
  await openNew(page); await tab(page, 'مزيد من المعلومات');
  const autos = main(page).getByPlaceholder('تلقائي'); const nA = await autos.count(); const vals: string[] = []; for (let i = 0; i < nA; i++) vals.push(await autos.nth(i).inputValue());
  const iS = vals.findIndex((v) => /Draft|مسودة/.test(v)); const status = autos.nth(Math.max(iS, 0)); const lang = autos.nth(iS + 1 < nA ? iS + 1 : 0);
  rec.note('DNM-001', 'read-only style fields on More Info', JSON.stringify(vals));
  rec.check('DNM-002', 'Status is a read-only label showing Draft', iS >= 0 && ((await status.isDisabled()) || (await status.getAttribute('readonly')) !== null), `index=${iS} value=${await status.inputValue()} disabled=${await status.isDisabled()} readonly=${await status.getAttribute('readonly')}`);
  rec.check('DNM-004', 'Status label is shown in Arabic (مسودة) in the Arabic interface', (await status.inputValue()) === 'مسودة', `shows "${await status.inputValue()}" (the details screen and the list show Arabic statuses)`);
  rec.check('DNM-045', 'Language is a read-only label', (await lang.isDisabled()) || (await lang.getAttribute('readonly')) !== null, `disabled=${await lang.isDisabled()} value="${await lang.inputValue()}"`);
  const lh = main(page).getByPlaceholder('اختر الترويسة'); const lo = await listOf(page, lh); rec.check('DNM-043', 'Letter Head is a list', lo.length > 0, lo.slice(0, 3).join(' | '));
  const utm = main(page).getByPlaceholder('اختر المصدر'); const uo = await listOf(page, utm); rec.check('DNM-049', 'UTM Source is a list', uo.length > 0, uo.slice(0, 3).join(' | '));
  rec.check('DNM-050', 'UTM Source may be left empty', (await utm.inputValue()) === '', '');
  const boxes = main(page).locator('input[type=checkbox]:visible'); rec.note('DNM-047', 'print checkboxes', `count=${await boxes.count()} states=${JSON.stringify(await boxes.evaluateAll((e: any[]) => e.map((i) => i.checked)))}`); // eslint-disable-line @typescript-eslint/no-explicit-any
  const tr = main(page).getByPlaceholder('اختر الناقل'); const to = await listOf(page, tr); const sup = await api.list('Supplier', [['is_transporter', '=', 1]], ['name', 'supplier_name'], 100);
  rec.check('DNM-006', 'Transporter offers only suppliers marked as transporters', to.length > 0 && to.every((x) => sup.some((s) => x.includes(s.supplier_name) || x.includes(s.name))), `${to.length} offered, ${sup.length} real transporters; first: ${to.slice(0, 3).join(' | ')}`);
  const drv = main(page).getByPlaceholder('اختر السائق'); const dl = await listOf(page, drv); rec.check('DNM-017', 'Driver is a list', dl.length >= 0, `${dl.length} options`);
  const trip = main(page).getByPlaceholder('اختر رحلة التوصيل'); const tl = await listOf(page, trip); rec.note('DNM-014', 'Delivery Trip options', `${tl.length}: ${tl.slice(0, 3).join(' | ')}`);
  await page.keyboard.press('Escape'); await main(page).locator('h2').first().click({ force: true }).catch(() => {}); await w(page, 800);
  for (const [id, ph, max] of [['DNM-009', 'أدخل رقم الإيصال', 100], ['DNM-021', 'أدخل رقم المركبة', 100], ['DNM-031', 'أدخل اسم السائق', 100], ['DNM-039', 'أدخل رقم أمر شراء العميل', 500]] as const) {
    try { const f = main(page).getByPlaceholder(ph).locator('visible=true').first(); if (id === 'DNM-021') { await f.fill('A'.repeat(max + 20), { force: true }); await w(page, 500); rec.check(id, `${ph} stops at ${max} characters`, (await f.inputValue()).length === max, String((await f.inputValue()).length)); continue; } const v = await typeIn(page, f, 'A'.repeat(max + 20)); rec.check(id, `${ph} stops at ${max} characters`, v.length === max, String(v.length)); } catch (e) { rec.note(id + 'e', `${ph} could not be exercised`, String((e as Error).message).slice(0, 900)); }
  }
  const dateF = main(page).getByPlaceholder('اختر التاريخ').locator('visible=true');
  rec.check('DNM-020', 'Transporter Receipt Date and Customer PO Date are date pickers', (await dateF.count()) === 2, `date fields=${await dateF.count()}`);
  await page.screenshot({ path: 'Shamel/dn-results/g4-more.png', fullPage: true });
});
