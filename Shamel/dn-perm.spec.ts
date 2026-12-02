// Delivery Note permissions (TC-DNL-055) and closed accounting period (TC-DNA-019). Creates a QA user with a limited role and a closed Accounting Period on the TEST company only. Kept, never deleted.
import { test, type Page } from '@playwright/test';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';

const rec = recorder('dn-perm');
test.use({ viewport: { width: 1500, height: 1500 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const EMAIL = 'qa.dn.limited@example.com'; const PWD = 'QaDn#Limited2026';

test('P1 a user without Delivery Note permission (TC-DNL-055)', async ({ browser }) => {
  const exists = (await api.list('User', [['name', '=', EMAIL]], ['name']))[0];
  if (!exists) await api.insert('User', { email: EMAIL, first_name: 'QA DN Limited', send_welcome_email: 0, enabled: 1, new_password: PWD, user_type: 'System User', roles: [{ role: 'Employee' }] });
  const roles = (await api.get('User', EMAIL)).roles.map((r: { role: string }) => r.role); rec.note('P1-0', 'roles of the QA user', roles.join(', '));
  const perm = await api.list('DocPerm', [['parent', '=', 'Delivery Note'], ['role', 'in', roles]], ['role', 'read', 'write', 'create'], 20); rec.note('P1-1', 'Delivery Note permissions of those roles', JSON.stringify(perm));
  const ctx = await browser.newContext({ baseURL: process.env.BASE_URL, viewport: { width: 1500, height: 1500 } });
  const login = await ctx.request.post('/api/method/login', { form: { usr: EMAIL, pwd: PWD } }); rec.check('P1-2', 'The QA user can log in', login.ok(), `status=${login.status()}`);
  const page = await ctx.newPage();
  const calls: string[] = []; page.on('response', async (r) => { if (/delivery_note/.test(r.url()) && r.request().method() === 'GET') calls.push(`${r.status()} ${r.url().split('.').pop()?.slice(0, 40)}`); });
  await page.goto('/desk/shamel#/inventory/delivery-note', { timeout: 100_000 }); await w(page, 9000);
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' '); await page.screenshot({ path: 'Shamel/dn-results/perm-list.png' });
  const rows = await page.locator('tbody tr').count();
  rec.check('DNL-055', 'A user without permission cannot see the Delivery Note list', rows === 0, `rows visible=${rows}; calls=${JSON.stringify(calls.slice(0, 3))}; page: ${body.slice(0, 220)}`);
  const menu = (await page.locator('aside, nav').allInnerTexts()).join(' ').replace(/\s+/g, ' ');
  rec.check('DNL-055b', 'The Delivery Note menu item is not shown to that user', !/إذن التسليم|Delivery Note/.test(menu), menu.slice(0, 200));
  const direct = await ctx.request.get('/api/method/shamel.api.routes.inventory.transactions.delivery_note.get_delivery_notes?page=1&page_size=5');
  rec.check('DNL-055c', 'The server refuses the list API for that user', direct.status() === 403 || direct.status() === 401 || !(await direct.text()).includes('MAT-DN'), `status=${direct.status()} ${(await direct.text()).slice(0, 160)}`);
  await ctx.close();
});

test('P2 posting date inside a closed accounting period (TC-DNA-019)', async () => {
  const co = '_EGS Test Co';
  const per = await api.list('Accounting Period', [['company', '=', co], ['period_name', '=', 'QA-DN closed Jan 2026']], ['name']);
  if (!per[0]) await api.insert('Accounting Period', { period_name: 'QA-DN closed Jan 2026', company: co, start_date: '2026-01-01', end_date: '2026-01-31', closed_documents: [{ document_type: 'Delivery Note', closed: 1 }] }).catch((e) => rec.note('P2-0', 'could not create the period', String(e.message).slice(0, 300)));
  const wh = (await api.list('Warehouse', [['company', '=', co], ['is_group', '=', 0]], ['name'], 1))[0]?.name; const cust = (await api.list('Customer', [], ['name'], 1))[0]?.name;
  const item = (await api.list('Item', [['is_stock_item', '=', 1]], ['name'], 1))[0]?.name;
  let msg = ''; let saved = false;
  try { await api.insert('Delivery Note', { customer: cust, company: co, posting_date: '2026-01-15', set_warehouse: wh, items: [{ item_code: item, qty: 1, warehouse: wh }] }); saved = true; } catch (e) { msg = String((e as Error).message).slice(0, 300); }
  rec.check('DNA-019', 'A Delivery Note dated inside a closed accounting period is refused with a message (checked through the API; the screen was not used)', !saved && msg.length > 0, `saved=${saved} ${msg}`);
});
