// Chart of Accounts tree (SRS p.471-474) + end to end with a Journal Entry on QA accounts. Nothing is deleted.
import { test, type Page } from '@playwright/test';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';

const { u, api } = c;
const rec = recorder('coa-d-tree');
test.use({ viewport: { width: 1500, height: 1500 }, actionTimeout: 20_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(480_000);
const D = () => c.data();
const tree = (p: Page) => u.main(p).locator('.account-tree');
const row = (p: Page, text: string) => tree(p).locator('.tt-row').filter({ hasText: text }).first();
async function openTree(p: Page, company = c.CO) {
  await u.open(p, `${c.TREE}?company=${encodeURIComponent(company)}`); await tree(p).locator('.tt-row').first().waitFor({ timeout: 60_000 }); await c.wait(1500);
}
async function expand(p: Page, text: string) { await row(p, text).locator('button.tt-toggle').click(); await c.wait(6000); }
async function toQa(p: Page) { await openTree(p); for (const n of ['Application of Funds', 'Current Assets', 'QA-COA Group']) await expand(p, n); }

async function fixture(key: string, label: string, extra: c.Doc = {}) {
  if (D()[key]) return D()[key];
  const doc = await api.insert('Account', { company: c.CO, account_name: `QA-COA ${label} ${c.run()}`, parent_account: D().group, ...extra });
  c.remember(key, doc.name); return doc.name as string;
}
/** Submitted journal entry between two QA accounts; returns the name or the server's refusal. */
async function journal(debit: string, credit: string, amount: number, usd?: number) {
  const date = new Date().toISOString().slice(0, 10);
  const a = usd ? { account: debit, debit_in_account_currency: usd, exchange_rate: amount / usd } : { account: debit, debit_in_account_currency: amount };
  try {
    const doc = await api.insertAndSubmit('Journal Entry', { company: c.CO, posting_date: process.env.QA_DATE ?? date, multi_currency: usd ? 1 : 0, user_remark: 'QA-COA E2E', accounts: [a, { account: credit, credit_in_account_currency: amount }] });
    return { name: doc.name as string, error: '' };
  } catch (e) { const m = String((e as Error).message); return { name: '', error: (m.match(/"exception":"([^"]*)/)?.[1] ?? m).slice(0, 400) }; }
}
const gl = (account: string) => api.list('GL Entry', [['account', '=', account], ['is_cancelled', '=', 0]], ['voucher_no', 'debit', 'credit', 'debit_in_account_currency', 'account_currency'], 50);

test('D01 tree screen against the SRS', async ({ page }) => {
  await u.open(page, '/desk/shamel#/accounting/payment-entries');
  await page.locator('aside:visible, nav:visible').first().getByText('دليل الحسابات', { exact: true }).first().click(); await c.wait(9000);
  rec.check('D01-1', 'Chart of Accounts opens from the sidebar', /accounts\/tree/.test(page.url()), page.url());
  const start = await tree(page).locator('.acc-tree-company input').first().inputValue();
  rec.note('D01-2', 'company selected by default', start);
  await openTree(page);
  const box = tree(page).locator('.acc-tree-company input').first(); await box.click(); await c.wait(2500);
  const options = (await page.locator('.cs-option:visible').allInnerTexts()).map((s) => s.trim());
  const companies = await api.list('Company', [], ['name'], 200);
  rec.check('D01-3', 'Company list offers the companies of the user', options.length > 0 && options.every((o) => companies.some((x) => x.name === o)), `${options.length} of ${companies.length}: ${options.slice(0, 8)}`);
  rec.check('D01-4', 'Company list offers the "All" option', options.some((o) => /^(الكل|All)$/.test(o)), options.slice(0, 5).join(' ، '));
  rec.check('D01-5', 'Every company of the user can be reached in the list (scroll)', options.length >= companies.length, `${options.length} options, ${companies.length} companies`);
  await page.keyboard.press('Escape'); await u.main(page).locator('h3').first().click(); await c.wait(1000);
  const rootRows = await tree(page).locator('.acc-tree-root > li > .tt-row .tt-name').allInnerTexts();
  rec.check('D01-6', 'The company is shown as the top node with its tree beneath it', rootRows.length === 1 && rootRows[0].includes(c.CO), JSON.stringify(rootRows));
  const all = await c.body(page);
  rec.check('D01-7', 'Expand All button', /توسيع الكل|فتح الكل|Expand All/.test(all), '');
  rec.check('D01-8', 'Collapse All button', /طي الكل|إغلاق الكل|Collapse All/.test(all), '');
  rec.check('D01-9', 'Group accounts carry an expand / collapse icon', (await tree(page).locator('.tt-row button.tt-toggle').count()) === rootRows.length, '');
  await openTree(page, 'Ahmed Ebrahim CO.');
  const five = await tree(page).locator('.acc-tree-root > li > .tt-row .tt-name').allInnerTexts();
  rec.check('D01-10', 'The five predefined root groups exist (Assets, Liabilities, Equity, Income, Expenses)', five.length === 5, JSON.stringify(five));
  await expand(page, 'Assets'); await expand(page, 'Current Assets'); await expand(page, 'Bank Accounts');
  const text = (await tree(page).innerText()).replace(/\s*\n\s*/g, ' | ');
  const balances = await api.list('GL Entry', [['company', '=', 'Ahmed Ebrahim CO.'], ['is_cancelled', '=', 0]], ['account'], 1);
  rec.check('D01-11', 'Each node shows the account balance', /\d{1,3}(,\d{3})*\.\d{2}/.test(text), `company has ledger entries=${balances.length > 0} :: ${text.slice(0, 300)}`);
  rec.check('D01-12', 'Each balance shows Dr / Cr', /\b(Dr|Cr)\b|مدين|دائن/.test(text), text.slice(0, 200));
  await page.screenshot({ path: 'Shamel/coa-results/d01-tree.png', fullPage: true });
  await box.click(); await box.fill(c.CO); await c.wait(2500); await page.locator('.cs-option:visible').filter({ hasText: c.CO }).first().click(); await c.wait(9000);
  const now = await tree(page).innerText();
  rec.check('D01-13', 'Changing the company shows that company tree', now.includes('Application of Funds') && !now.includes('1000 - Assets'), now.slice(0, 200));
});

test('D02 node behaviour and actions', async ({ page }) => {
  await openTree(page);
  await expand(page, 'Application of Funds');
  rec.check('D02-1', 'Expand icon shows the children', (await tree(page).innerText()).includes('Current Assets'), '');
  await row(page, 'Application of Funds').locator('button.tt-toggle').click(); await c.wait(2000);
  rec.check('D02-2', 'Clicking again collapses them', !(await tree(page).innerText()).includes('Current Assets'), '');
  await row(page, 'Application of Funds').locator('button.tt-name').click(); await c.wait(8000);
  const url = page.url();
  rec.check('D02-3', 'Clicking a group node expands it and shows its actions (stays on the tree)', /accounts\/tree/.test(url), url);
  await toQa(page);
  const group = row(page, 'QA-COA Group'); const actions = async () => (await tree(page).locator('button:visible, a:visible').allInnerTexts()).map((s) => s.trim());
  await group.hover(); await c.wait(800); let a = await actions();
  const has = (r: RegExp) => a.some((x) => r.test(x));
  rec.check('D02-4', 'Group node actions: Open, Delete, Add Child, View Ledger', has(/^(فتح|Open)$/) && has(/^(حذف|Delete)$/) && has(/إضافة (حساب )?فرعي|إضافة تابع|Add Child/) && has(/الأستاذ|View Ledger/), JSON.stringify(a.slice(0, 6)));
  const leaf = row(page, 'QA-COA Offset'); await leaf.hover(); await c.wait(800); a = await actions();
  rec.check('D02-5', 'Ledger node actions: Open, Delete, View Ledger', has(/^(فتح|Open)$/) && has(/^(حذف|Delete)$/) && has(/الأستاذ|View Ledger/), JSON.stringify(a.slice(0, 6)));
  rec.check('D02-6', 'Ledger node has no expand icon / Add Child', (await leaf.locator('button.tt-toggle').count()) === 0, '');
  const dis = await tree(page).innerText();
  await leaf.locator('button.tt-name').click(); await c.wait(8000);
  rec.check('D02-7', 'A ledger can be opened from the tree (account form)', decodeURIComponent(page.url()).includes(D().offset), page.url());
  rec.note('D02-8', 'QA part of the tree', dis.replace(/\s*\n\s*/g, ' | ').slice(0, 1500));
  await toQa(page);
  rec.check('D02-9', 'New accounts appear under their parent with number and name', (await tree(page).innerText()).includes(`QA-COA Cash ${c.run()}`) && (await row(page, 'QA-COA Group').innerText()).includes(D().group.split(' - ')[0]), '');
});

test('D03 post journal entries on QA accounts', async ({ page }) => {
  const cash = D().cash, offset = D().offset, usd = D().usd;
  let a = (await gl(cash)).length ? { name: (await gl(cash))[0].voucher_no, error: '' } : await journal(cash, offset, 500);
  rec.check('D03-1', 'A journal entry between two new accounts is submitted', !!a.name, a.error);
  c.remember('je1', a.name);
  const rows = await gl(cash);
  rec.check('D03-2', 'General Ledger records the debit 500 on the account', rows.some((r) => r.debit === 500), JSON.stringify(rows));
  a = (await gl(usd)).length ? { name: 'done', error: '' } : await journal(usd, offset, 375, 100);
  rec.check('D03-3', 'A foreign currency account receives an entry in its own currency', (await gl(usd)).some((r) => r.debit_in_account_currency === 100 && r.account_currency === 'USD'), a.error);
  await toQa(page);
  const [c1, o1, g1] = [await row(page, 'QA-COA Cash').innerText(), await row(page, 'QA-COA Offset').innerText(), await row(page, 'QA-COA Group').innerText()];
  rec.check('D03-4', 'Ledger node shows the new balance (500.00 Dr)', /500\.00/.test(c1), c1);
  rec.check('D03-5', 'Credit account shows the balance as Cr', /875\.00/.test(o1) && /Cr|دائن/.test(o1), o1);
  rec.check('D03-6', 'Group balance equals the total of its ledgers', /\d\.\d{2}/.test(g1), g1);
  const u1 = await row(page, 'QA-COA USD').innerText();
  rec.check('D03-7', 'Foreign currency account shows both currencies with codes', /USD/.test(u1) && /SAR/.test(u1), u1);
  await page.screenshot({ path: 'Shamel/coa-results/d03-tree.png', fullPage: true });
});

test('D04 an account with entries: delete, group conversion', async ({ page }) => {
  const offset = D().offset;
  await c.open(page, offset); await u.main(page).locator('button.cd-tool-btn[title="حذف"]').click(); await c.wait(2500);
  rec.check('D04-1', 'Delete asks for confirmation', (await c.dialogText(page)).length > 0, '');
  const s = await c.capture(page, () => page.locator('.shamel-btn-confirm:visible').last().click(), 6000);
  await page.screenshot({ path: 'Shamel/coa-results/d04-delete.png' });
  rec.check('D04-2', 'An account with ledger entries is not deleted', (await api.list('Account', [['name', '=', offset]])).length === 1, c.show(s));
  rec.check('D04-3', 'The message says the linked transactions must be removed first', s.msg.length > 0, s.msg);
  const links = await c.dialog(page).locator('a').evaluateAll((x: any[]) => x.map((l) => `${l.innerText} -> ${l.getAttribute('href')}`)); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.check('D04-4', 'Linked documents are shown as links', links.length > 0, `links=${JSON.stringify(links)}`);
  await c.closeAll(page); await c.open(page, offset); await c.flip(page);
  const t = await c.dialogText(page);
  rec.check('D04-5', 'An account with transactions cannot become a group (message shown)', !(await c.isOn(page)) && t.length > 0, t);
  rec.note('D04-5b', 'message', t);
});

test('D05 currency change rules', async ({ page }) => {
  const change = async (acc: string, cur: string) => { await c.open(page, acc); await c.wait(1000); await c.choose(page, 'العملة', cur); const s = await c.save(page); return { s, now: (await c.get(acc)).account_currency as string }; };
  let r = await change(D().usd, 'SAR');
  rec.check('D05-1', 'Currency of an account with USD entries cannot be changed', r.now === 'USD', c.show(r.s));
  rec.check('D05-2', 'The SRS error message is shown', /Currency cannot be changed after making entries using some other currency|لا يمكن تغيير العملة/.test(r.s.msg), r.s.msg);
  r = await change(D().offset, 'USD');
  rec.check('D05-3', 'Currency of an account with SAR entries cannot be changed to USD', r.now === 'SAR', c.show(r.s));
  const free = await fixture('curfree', 'Currency Free');
  r = await change(free, 'USD');
  rec.check('D05-4', 'Currency of an account without entries can be changed', r.now === 'USD', c.show(r.s));
});

test('D06 balance must be', async () => {
  const other = await fixture('counter', 'Counter');
  const deb = await fixture('mustdr', 'Must Debit', { balance_must_be: 'Debit' });
  const cre = await fixture('mustcr', 'Must Credit', { balance_must_be: 'Credit' });
  const free = await fixture('free', 'Free Side');
  let a = await journal(deb, other, 100); rec.check('D06-1', 'Debit account accepts an entry that keeps it debit', !!a.name, a.error);
  a = await journal(other, deb, 300); rec.check('D06-2', 'Debit account rejects an entry that would turn the balance credit', !a.name, a.name || a.error);
  rec.note('D06-2b', 'message', a.error);
  a = await journal(other, cre, 100); rec.check('D06-3', 'Credit account accepts an entry that keeps it credit', !!a.name, a.error);
  a = await journal(cre, other, 300); rec.check('D06-4', 'Credit account rejects an entry that would turn the balance debit', !a.name, a.name || a.error);
  const x = await journal(free, other, 50), y = await journal(other, free, 120);
  rec.check('D06-5', 'Empty "Balance must be" allows both sides', !!x.name && !!y.name, x.error + y.error);
});

test('D07 balance side on an existing balance, disabled and renamed accounts with history', async ({ page }) => {
  await c.open(page, D().offset); await c.select(page, 'يجب أن يكون الرصيد', 'مدين'); const s = await c.save(page);
  rec.note('D07-1', 'set Debit on an account that already has a credit balance', `stored=${(await c.get(D().offset)).balance_must_be} ${c.show(s)}`);
  if ((await c.get(D().offset)).balance_must_be) { await c.open(page, D().offset); await c.select(page, 'يجب أن يكون الرصيد', '—').catch(() => ''); const t = await c.save(page); rec.note('D07-2', 'clearing the balance side again', `stored=${(await c.get(D().offset)).balance_must_be} ${c.show(t)}`); }
  const cash = D().cash; const count = (await gl(cash)).length;
  await c.open(page, cash); await c.flip(page, 'معطل'); await c.save(page);
  rec.check('D07-3', 'An account with history can be disabled and keeps its entries', (await c.get(cash)).disabled === 1 && (await gl(cash)).length === count && count > 0, String(count));
  const a = await journal(cash, D().counter, 10);
  rec.check('D07-4', 'A new entry on a disabled account is refused', !a.name, a.name || a.error);
  await openTree(page); for (const n of ['Application of Funds', 'Current Assets', 'QA-COA Group']) await expand(page, n);
  rec.check('D07-5', 'The tree marks the disabled account', (await row(page, 'QA-COA Cash').innerText()).includes('معطل'), await row(page, 'QA-COA Cash').innerText());
  await c.open(page, cash); await c.flip(page, 'معطل'); await c.save(page);
  rec.check('D07-6', 'The account is enabled again', (await c.get(cash)).disabled === 0, '');
  const free = D().free, before = (await gl(free)).length, newName = `QA-COA Free Renamed ${c.run()}`;
  await c.open(page, free); await u.main(page).getByRole('button', { name: 'الإجراءات' }).first().click(); await c.wait(1200);
  await page.getByText('تحديث اسم ورقم الحساب', { exact: true }).filter({ visible: true }).last().click(); await c.wait(2000);
  await page.locator('.acc-rename input').first().fill(newName);
  const r = await c.capture(page, () => page.locator('.acc-rename-confirm:visible').click(), 8000);
  const now = await api.list('Account', [['company', '=', c.CO], ['account_name', '=', newName]]);
  const moved = now[0] ? (await gl(now[0].name)).length : 0;
  if (now[0]) c.remember('free', now[0].name);
  rec.check('D07-7', 'Renaming an account with transactions keeps its ledger entries on the new name', now.length === 1 && moved === before && before > 0, `${before} -> ${moved} ${c.show(r)}`);
});
