// Account details (SRS p.10-13 + Is Group / Currency / Parent rules p.5-7). Changes QA-COA accounts only; nothing is deleted.
import { test, type Page } from '@playwright/test';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';

const { u, api } = c;
const rec = recorder('coa-b-details');
test.use({ viewport: { width: 1500, height: 1400 }, actionTimeout: 20_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(480_000);
const D = () => c.data();
const GROUP = () => D().group, CASH = () => D().cash;
/** QA ledger / group under the QA group, created once through the API as a fixture. */
async function fixture(key: string, label: string, extra: c.Doc = {}) {
  if (D()[key]) return D()[key];
  const doc = await api.insert('Account', { company: c.CO, account_name: `QA-COA ${label} ${c.run()}`, parent_account: GROUP(), ...extra });
  c.remember(key, doc.name); return doc.name as string;
}
const menu = async (p: Page, name: string) => {
  await u.main(p).getByRole('button', { name }).first().click(); await c.wait(1200);
  return (await p.locator('.cd-action-dropdown:visible, [class*=action-dropdown]:visible, [class*=dropdown-menu]:visible').allInnerTexts()).join(' | ').replace(/\s*\n\s*/g, ' | ');
};
const item = (p: Page, text: string) => p.getByText(text, { exact: true }).filter({ visible: true }).last();
const tool = (p: Page, title: string) => u.main(p).locator(`button.cd-tool-btn[title="${title}"], button.cd-tool-btn[aria-label="${title}"]`).first();
const confirmText = async (p: Page) => (await p.locator('.shamel-confirm-dialog:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' ');

test('B01 view details and edit', async ({ page }) => {
  await u.open(page, c.LIST);
  const first = u.main(page).locator('tbody tr').first(); const id = (await first.locator('td').nth(1).innerText()).trim();
  await first.locator('td').nth(1).locator('a, span, button').first().click(); await c.wait(7000);
  rec.check('B01-1', 'Clicking an ID opens that account', decodeURIComponent(page.url()).includes(id), page.url());
  await c.open(page, CASH()); await c.wait(1500);
  const x = await u.fields(page); const doc = await c.get(CASH()); const all = await c.body(page);
  rec.check('B01-2', 'Details show the saved data', x['اسم الحساب'] === doc.account_name && x['رقم الحساب'] === doc.account_number && x['الشركة'] === doc.company && x['الحساب الأب'] === doc.parent_account && /نقد/.test(x['نوع الحساب']) && /مدين/.test(x['يجب أن يكون الرصيد']) && /SAR/.test(x['العملة']), JSON.stringify(x));
  rec.check('B01-3', 'Company is read-only', (await c.drop(page, 'الشركة').count()) === 0, '');
  rec.check('B01-4', 'Disabled switch is shown and off', (await c.visible(page, 'معطل') || all.includes('معطل')) && !(await c.isOn(page, 'معطل')), '');
  rec.check('B01-5', 'Frozen is shown after saving', all.includes('مجمد'), '');
  rec.check('B01-6', 'Frozen can be edited (Yes / No)', await c.drop(page, 'مجمد').isEnabled(), `can_freeze=false: company has no "frozen entries" role. ${all.slice(all.indexOf('مجمد'), all.indexOf('مجمد') + 150)}`);
  rec.check('B01-7', 'A freshly opened account is not marked "Not saved"', !all.includes('غير محفوظ'), all.slice(0, 200));
  rec.check('B01-8', 'Save is inactive before any change', /disabled/.test((await c.saveButton(page).getAttribute('class')) ?? ''), '');
  rec.check('B01-9', 'Hidden: Account Category / Tax Rate / Merge not shown', !/فئة الحساب|معدل الضريبة|دمج/.test(all), '');
  await c.select(page, 'يجب أن يكون الرصيد', 'دائن'); const s = await c.save(page); await c.wait(2000);
  rec.check('B01-10', 'Editing a field and saving updates the account', (await c.get(CASH())).balance_must_be === 'Credit' && /بنجاح/.test(s.msg), c.show(s));
  const after = await c.body(page);
  rec.check('B01-11', 'After saving the "Not saved" mark disappears', !after.includes('غير محفوظ'), after.slice(0, 200));
  await page.screenshot({ path: 'Shamel/coa-results/b01-after-save.png' });
  await c.open(page, CASH()); await c.wait(1500);
  rec.check('B01-12', 'The change persists after reload', /دائن/.test((await u.fields(page))['يجب أن يكون الرصيد']), '');
  await c.select(page, 'يجب أن يكون الرصيد', 'مدين'); await c.save(page);
});

test('B02 View menu: General Ledger and Chart of Accounts', async ({ page }) => {
  await c.open(page, CASH()); let m = await menu(page, 'عرض');
  rec.check('B02-1', 'View lists General Ledger and Chart of Accounts', m.includes('دفتر الأستاذ العام') && m.includes('دليل الحسابات'), m);
  await item(page, 'دفتر الأستاذ العام').click(); await c.wait(4000);
  const t = await c.dialogText(page);
  rec.check('B02-2', 'General Ledger opens the General Ledger screen', /general|ledger/i.test(page.url()), `${page.url()} ${t}`);
  await page.screenshot({ path: 'Shamel/coa-results/b02-gl.png' }); await c.closeAll(page);
  await c.open(page, GROUP()); m = await menu(page, 'عرض');
  rec.check('B02-3', 'Group account: General Ledger is not offered', !m.includes('دفتر الأستاذ العام') && m.includes('دليل الحسابات'), m);
  await c.open(page, CASH()); await menu(page, 'عرض'); await item(page, 'دليل الحسابات').click(); await c.wait(15_000);
  rec.check('B02-4', 'Chart of Accounts opens the tree', /accounts\/tree/.test(page.url()), page.url());
  const hi = await u.main(page).locator('.tt-row.is-highlighted').allInnerTexts();
  rec.check('B02-5', 'The opened account is visible and highlighted in the tree', hi.join().includes('QA-COA Cash'), JSON.stringify(hi));
  await page.screenshot({ path: 'Shamel/coa-results/b02-tree.png', fullPage: true });
});

test('B03 Actions menu and toolbar content', async ({ page }) => {
  await c.open(page, CASH()); const m = await menu(page, 'الإجراءات');
  rec.check('B03-1', 'Actions has Update Account Name and Number', m.includes('تحديث اسم ورقم الحساب'), m);
  rec.check('B03-2', 'Hidden: Merge Accounts is not offered', !/دمج/.test(m), m);
  const titles = await u.main(page).locator('button.cd-tool-btn').evaluateAll((b: any[]) => b.map((x) => x.title)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.check('B03-3', 'Assign, Attachment, Tags, Share, Print, Delete are available', ['تعيين إلى', 'المرفقات', 'الوسوم', 'مشاركة', 'طباعة', 'حذف'].every((x) => titles.includes(x)), JSON.stringify(titles));
});

test('B04 update name and number pop-up', async ({ page }) => {
  const acc = await fixture('rename2', 'Rename Two', { account_number: `96${c.run().replace(/\D/g, '')}` });
  const before = await c.get(acc);
  const openDlg = async () => { await menu(page, 'الإجراءات'); await item(page, 'تحديث اسم ورقم الحساب').click(); await c.wait(2000); };
  await c.open(page, acc); await openDlg();
  const dlg = page.locator('.acc-rename').first(); const name = dlg.locator('input').nth(0), num = dlg.locator('input').nth(1);
  const update = page.locator('.acc-rename-confirm:visible');
  rec.check('B04-1', 'Pop-up is pre-filled and has an Update button', (await name.inputValue()) === before.account_name && (await num.inputValue()) === before.account_number && (await update.count()) === 1, `${await name.inputValue()} / ${await num.inputValue()}`);
  const attempt = async () => { const s = await c.capture(page, () => update.click(), 2500); const e = (await dlg.locator('.cd-error').allInnerTexts().catch(() => [])).join('; '); return { s, e }; };
  await name.fill(''); let r = await attempt();
  rec.check('B04-2', 'Empty name shows an error', !!r.e && r.s.calls === 0, r.e);
  await name.fill('A'); r = await attempt();
  rec.check('B04-3', '1 character name shows a minimum length error', !!r.e && r.s.calls === 0, r.e);
  await name.fill(''); await name.pressSequentially('N'.repeat(101));
  rec.check('B04-4', 'Name stops at 100 characters', (await name.inputValue()).length === 100, String((await name.inputValue()).length));
  await name.fill(before.account_name); await num.fill(''); await num.pressSequentially('ab12');
  rec.check('B04-5', 'Letters are not accepted in the number', (await num.inputValue()) === '12', await num.inputValue());
  await num.fill('1'); r = await attempt();
  rec.check('B04-6', '1 character number shows a minimum length error', !!r.e && r.s.calls === 0, r.e);
  await num.fill(''); await num.pressSequentially('9'.repeat(101));
  rec.check('B04-7', 'Number stops at 100 characters', (await num.inputValue()).length === 100, String((await num.inputValue()).length));
  const dup = (await c.get(CASH())).account_number; await num.fill(dup); r = await attempt();
  rec.check('B04-8', 'A number used by another account is rejected with a message', (await c.get(acc)).account_number === before.account_number && /مستخدم/.test(r.s.msg), c.show(r.s));
  await c.closeAll(page); await c.open(page, acc); await openDlg();
  await name.fill('QA-COA changed but cancelled'); await page.locator('.acc-rename-cancel:visible').click(); await c.wait(2000);
  rec.check('B04-9', 'Cancel keeps the account unchanged', (await c.get(acc)).account_name === before.account_name, '');
  await openDlg(); const n2 = `QA-COA Renamed2 ${c.run()} #2`; await name.fill(n2);
  r = await attempt(); await c.wait(5000);
  const same = await api.list('Account', [['company', '=', c.CO], ['account_name', '=', n2]], ['name', 'account_number']);
  rec.check('B04-10', 'Changing only the name (same number) works', same.length === 1 && same[0].account_number === before.account_number, `${c.show(r.s)} ${JSON.stringify(same)}`);
  rec.check('B04-11', 'Details show the new ID and name', decodeURIComponent(page.url()).includes('Renamed') && (await c.body(page)).includes(n2), page.url());
  if (!same[0]) return; c.remember('rename2', same[0].name);
  await c.open(page, same[0].name); await openDlg(); await num.fill(''); r = await attempt(); await c.wait(5000);
  const cleared = await api.list('Account', [['company', '=', c.CO], ['account_name', '=', n2]], ['name', 'account_number']);
  rec.check('B04-12', 'The number can be removed (optional)', cleared.length === 1 && !cleared[0].account_number, `${c.show(r.s)} ${JSON.stringify(cleared)}`);
  c.remember('rename2', cleared[0].name);
  await c.open(page); await c.choose(page, 'الشركة', c.CO);
  const found = await c.offered(page, 'الحساب الأب', 'QA-COA');
  rec.note('B04-13', 'parent options for QA-COA', JSON.stringify(found));
});

test('B05 convert between group and ledger', async ({ page }) => {
  await c.open(page, CASH()); await c.flip(page); let t = await c.dialogText(page);
  rec.check('B05-1', 'Ledger with an Account Type cannot become a group (message shown)', !(await c.isOn(page)) && t.length > 0, t);
  rec.note('B05-1b', 'message', t); await c.closeAll(page);
  const conv = await fixture('conv', 'Convert');
  await c.open(page, conv); await c.flip(page);
  rec.check('B05-2', 'Ledger without type and entries can become a group', await c.isOn(page), await c.dialogText(page));
  rec.check('B05-3', 'Currency is hidden once it is a group', !(await u.labels(page)).includes('العملة'), '');
  let s = await c.save(page);
  rec.check('B05-4', 'Conversion to group is saved', (await c.get(conv)).is_group === 1, c.show(s));
  await fixture('child', 'Child', { parent_account: conv });
  await c.open(page, conv); await c.flip(page); t = await c.dialogText(page);
  rec.check('B05-5', 'A group with a child cannot become a ledger (message shown)', (await c.isOn(page)) && t.length > 0, t);
  rec.note('B05-5b', 'message', t); await c.closeAll(page);
  await c.open(page, GROUP()); await c.flip(page); t = await c.dialogText(page);
  rec.check('B05-6', 'A group with several children cannot become a ledger', (await c.isOn(page)) && t.length > 0, t); await c.closeAll(page);
  const empty = await fixture('emptygroup', 'Empty Group', { is_group: 1 });
  await c.open(page, empty); await c.flip(page);
  rec.check('B05-7', 'A group without children can become a ledger; Currency is shown', !(await c.isOn(page)) && (await u.labels(page)).includes('العملة'), await c.dialogText(page));
  s = await c.save(page);
  rec.check('B05-8', 'Conversion to ledger is saved', (await c.get(empty)).is_group === 0, c.show(s));
  await c.open(page, empty); await c.flip(page); s = await c.save(page);
  rec.check('B05-9', 'It can be converted back to group and persists', (await c.get(empty)).is_group === 1, c.show(s));
  // SRS: a group has no account type
  await c.open(page, empty); await c.select(page, 'نوع الحساب', 'نقدية').catch(() => ''); s = await c.save(page);
  const g = await c.get(empty);
  rec.note('B05-10', 'account type chosen on a group account', `stored type=${g.account_type} is_group=${g.is_group} ${c.show(s)}`);
});

test('B06 parent account on details', async ({ page }) => {
  const mover = await fixture('mover', 'Mover');
  await c.open(page, mover);
  await c.choose(page, 'الحساب الأب', 'Current Liabilities', 'Current Liabilities - EGST'); await c.wait(1000);
  let x = await u.fields(page);
  rec.check('B06-1', 'Choosing a parent under another root refreshes Root Type', /التزام|الخصوم|المطلوبات/.test(x['نوع الجذر']), JSON.stringify(x));
  let s = await c.save(page); let d = await c.get(mover);
  rec.check('B06-2', 'The account moves under the new parent with its root and report type', d.parent_account === 'Current Liabilities - EGST' && d.root_type === 'Liability', `${c.show(s)} ${d.parent_account} ${d.root_type}`);
  const conv = D().conv, child = D().child;
  await c.open(page, conv); const self = await c.offered(page, 'الحساب الأب', 'QA-COA Convert');
  rec.check('B06-3', 'The account itself is not offered as its own parent', !self.some((o) => o.includes('QA-COA Convert')), JSON.stringify(self));
  const sub = await fixture('subgroup', 'Sub Group', { parent_account: conv, is_group: 1 });
  await c.open(page, conv); const own = await c.offered(page, 'الحساب الأب', 'QA-COA Sub');
  if (own.some((o) => o.includes('Sub Group'))) {
    await c.choose(page, 'الحساب الأب', 'QA-COA Sub'); s = await c.save(page); d = await c.get(conv);
    rec.check('B06-4', 'Choosing a child as parent is rejected', d.parent_account !== sub && s.msg.length > 0, c.show(s));
    rec.note('B06-4b', 'child offered as parent', JSON.stringify(own));
  } else rec.check('B06-4', 'A child is not offered as parent', true, JSON.stringify(own));
});

test('B07 disabled', async ({ page }) => {
  const acc = await fixture('disabled', 'Disable');
  await c.open(page, acc); await c.flip(page, 'معطل'); let s = await c.save(page);
  rec.check('B07-1', 'Disabled can be ticked and saved', (await c.get(acc)).disabled === 1, c.show(s));
  rec.check('B07-2', 'Status becomes Disabled on the details screen', await u.main(page).locator('.selling-status-badge', { hasText: 'معطل' }).count() > 0, '');
  await u.open(page, c.LIST); const row = u.main(page).locator('tbody tr').filter({ hasText: 'QA-COA Disable' }).first();
  rec.check('B07-3', 'Status is Disabled in the list', (await row.innerText().catch(() => '')).includes('معطل'), await row.innerText().catch(() => 'row not on first page'));
  await u.open(page, '/desk/shamel#/accounting/journal-entries/new'); await c.wait(1500);
  await u.main(page).getByRole('button', { name: 'إضافة صف' }).click(); await c.wait(1500);
  const cell = u.main(page).locator('table:visible tbody tr').first().locator('input:visible').first();
  const search = async (q: string) => { await cell.click(); await cell.fill(q); await c.wait(5000); const o = (await page.locator('.cs-option:visible').allInnerTexts()).map((v) => v.replace(/\s+/g, ' ')); return o; };
  const on = await search('QA-COA Cash'); const off = await search('QA-COA Disable');
  rec.check('B07-4', 'An enabled QA account is offered in a new Journal Entry', on.some((o) => o.includes('QA-COA Cash')), JSON.stringify(on));
  rec.check('B07-5', 'A disabled account is not offered in a new Journal Entry', !off.some((o) => o.includes('QA-COA Disable')), JSON.stringify(off));
  await c.open(page, acc); await c.flip(page, 'معطل'); s = await c.save(page);
  rec.check('B07-6', 'Unticking Disabled enables the account again', (await c.get(acc)).disabled === 0, c.show(s));
});

test('B08 toolbar actions on a QA account', async ({ page }) => {
  await c.open(page, CASH());
  for (const [id, title] of [['B08-1', 'تعيين إلى'], ['B08-2', 'الوسوم'], ['B08-3', 'المرفقات'], ['B08-4', 'مشاركة'], ['B08-5', 'السجلات'], ['B08-6', 'طباعة']] as const) {
    const popup = page.waitForEvent('popup', { timeout: 8000 }).catch(() => null);
    await c.watch(page); await tool(page, title).click(); await c.wait(5000);
    const w = await popup;
    const opened = (await c.dialogText(page)) || (await page.locator('[class*=drawer]:visible, [class*=popover]:visible, [class*=panel]:visible, [class*=modal]:visible').allInnerTexts()).join(' ').replace(/\s+/g, ' ');
    await page.screenshot({ path: `Shamel/coa-results/${id}.png` });
    rec.note(id, title, `popup=${w?.url() ?? ''} url=${page.url().slice(-60)} ${await c.flashed(page)} :: ${opened.slice(0, 600)}`);
    await w?.close(); await page.keyboard.press('Escape'); await c.closeAll(page); await c.open(page, CASH());
  }
});

test('B09 delete: confirmation, cancel and linked group', async ({ page }) => {
  await c.open(page, D().conv); await tool(page, 'حذف').click(); await c.wait(2000);
  let t = await confirmText(page) || await c.dialogText(page);
  rec.check('B09-1', 'Delete asks for confirmation', t.length > 0, t);
  await c.closeAll(page);
  rec.check('B09-2', 'Cancelling the confirmation keeps the account', (await c.find(`QA-COA Convert ${c.run()}`)).length === 1, '');
  await tool(page, 'حذف').click(); await c.wait(2000);
  const s = await c.capture(page, () => page.locator('.shamel-btn-confirm:visible').last().click(), 5000);
  await page.screenshot({ path: 'Shamel/coa-results/b09-linked.png' });
  rec.check('B09-3', 'A group with children is not deleted', (await c.find(`QA-COA Convert ${c.run()}`)).length === 1, c.show(s));
  rec.check('B09-4', 'A message explains why', s.msg.length > 0, s.msg);
  const links = await c.dialog(page).locator('a').evaluateAll((a: any[]) => a.map((x) => `${x.innerText} -> ${x.getAttribute('href')}`)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.check('B09-5', 'Linked records are shown as links', links.length > 0, `links=${JSON.stringify(links)} msg=${s.msg}`);
});

test('B10 predefined root account (read only, nothing is saved or deleted)', async ({ page }) => {
  const root = '1000 - Assets - الأصول - E'; const before = await c.get(root);
  await c.open(page, root); await c.wait(1500); const all = await c.body(page);
  rec.check('B10-1', 'Root account opens read-only with a notice', all.includes('لا يمكن تعديله') && (await u.main(page).locator('.selling-card input.cd-input').count()) === 0, all.slice(0, 200));
  rec.check('B10-2', 'Root account switches are disabled', (await c.groupSwitch(page).locator('input').isDisabled()) && (await c.groupSwitch(page, 'معطل').locator('input').isDisabled()), '');
  rec.check('B10-3', 'Delete is not displayed for a root account', (await tool(page, 'حذف').count()) === 0, 'delete icon shown in the toolbar (not pressed)');
  const m = await menu(page, 'الإجراءات').catch(() => '');
  rec.check('B10-4', 'Editing actions are not offered for a root account', !m.includes('تحديث اسم ورقم الحساب'), m);
  if (m.includes('تحديث اسم ورقم الحساب')) {
    await item(page, 'تحديث اسم ورقم الحساب').click(); await c.wait(2000);
    rec.note('B10-5', 'root rename pop-up (closed without Update)', await c.dialogText(page));
    await page.locator('.acc-rename-cancel:visible').click().catch(() => {});
  }
  rec.check('B10-6', 'The root account is unchanged', (await c.get(root)).modified === before.modified, '');
});
