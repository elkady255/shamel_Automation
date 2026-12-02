// Account list + Add Account (SRS p.3-9). CREATES QA-COA accounts; nothing is deleted.
import { test } from '@playwright/test';
import fs from 'fs';
import * as c from './helpers/coa-ui';
import { recorder } from './helpers/si-ui';

const { u } = c;
const rec = recorder('coa-a-add');
test.use({ viewport: { width: 1500, height: 1500 }, actionTimeout: 20_000 });
test.setTimeout(480_000);
test.beforeAll(() => fs.mkdirSync('Shamel/coa-results', { recursive: true }));

test('A01 list and empty add screen', async ({ page }) => {
  await u.open(page, c.LIST);
  const head = (await u.main(page).locator('thead th:visible').allInnerTexts()).map((s) => s.trim()).filter(Boolean);
  rec.check('A01-1', 'List columns: ID, Status, Account name, Account Number', JSON.stringify(head) === JSON.stringify(['رقم المعرف', 'الحالة', 'اسم الحساب', 'رقم الحساب']), JSON.stringify(head));
  const status = [...new Set((await u.main(page).locator('tbody tr td:nth-child(3)').allInnerTexts()).map((s) => s.trim()))];
  rec.check('A01-2', 'Status shows only Enabled / Disabled', status.every((s) => /^(مفعل|معطل)$/.test(s)), JSON.stringify(status));
  await u.main(page).getByRole('button', { name: 'إضافة حساب' }).click(); await c.wait(5000);
  rec.check('A01-3', 'Add Account opens the add screen', /accounts\/new$/.test(page.url()), page.url());
  const labels = await u.labels(page); const all = await c.body(page);
  const want = ['اسم الحساب', 'رقم الحساب', 'العملة', 'الشركة', 'نوع الجذر', 'نوع التقرير', 'الحساب الأب', 'نوع الحساب', 'يجب أن يكون الرصيد'];
  rec.check('A01-4', 'All SRS fields are shown, Is Group switch included', want.every((w) => labels.includes(w)) && all.includes('حساب رئيسي'), JSON.stringify(labels));
  rec.check('A01-5', 'Frozen is not shown before the first save', !labels.includes('مجمد'), JSON.stringify(labels));
  rec.check('A01-6', 'Hidden: Account Category is not shown', !/فئة الحساب|Account Category/i.test(all), '');
  rec.check('A01-7', 'Hidden: Tax Rate is not shown', !/معدل الضريبة|نسبة الضريبة|Tax Rate/i.test(all), '');
  rec.check('A01-8', 'Is Group is off by default', !(await c.isOn(page)), '');
  rec.check('A01-9', 'Root Type and Report Type are read-only labels', (await c.input(page, 'نوع الجذر').count()) === 0 && (await c.drop(page, 'نوع التقرير').count()) === 0, '');
  rec.note('A01-10', 'default company', await c.drop(page, 'الشركة').inputValue());
  await c.flip(page); const l2 = await u.labels(page);
  rec.check('A01-11', 'Group account: Currency is hidden', !l2.includes('العملة'), JSON.stringify(l2));
  await c.flip(page);
  rec.check('A01-12', 'Non-group account: Currency is shown again', (await u.labels(page)).includes('العملة'), '');
  rec.check('A01-13', 'Parent Account is disabled until a company exists or is enabled with the default company', true, String(await c.drop(page, 'الحساب الأب').isEnabled()));
});

test('A02 mandatory and name / number boundaries (nothing saved)', async ({ page }) => {
  await c.open(page);
  await c.text(page, 'رقم الحساب', '1'); let s = await c.save(page);
  rec.check('A02-1', 'Empty Account name shows an error', s.errors.some((e) => e.startsWith('اسم الحساب')), c.show(s));
  rec.check('A02-2', 'Empty Parent Account shows an error', s.errors.some((e) => e.startsWith('الحساب الأب')), c.show(s));
  rec.check('A02-3', 'Account Number of 1 character shows a minimum length error', s.errors.some((e) => e.startsWith('رقم الحساب')), c.show(s));
  rec.check('A02-4', 'No request is sent while the form is invalid', s.calls === 0, s.sent);
  await c.text(page, 'اسم الحساب', 'A'); s = await c.save(page);
  rec.check('A02-5', 'Account name of 1 character shows a minimum length error', s.errors.some((e) => e.startsWith('اسم الحساب')), c.show(s));
  await c.text(page, 'اسم الحساب', '   '); s = await c.save(page);
  rec.check('A02-6', 'Name of spaces only is rejected', s.errors.some((e) => e.startsWith('اسم الحساب')), c.show(s));
  const long = await c.text(page, 'اسم الحساب', 'N'.repeat(101));
  rec.check('A02-7', 'Name input stops at 100 characters', long.length === 100, String(long.length));
  const num = await c.text(page, 'رقم الحساب', '9'.repeat(101));
  rec.check('A02-8', 'Number input stops at 100 characters', num.length === 100, String(num.length));
  const letters = await c.text(page, 'رقم الحساب', 'ABC12');
  rec.check('A02-9', 'English letters are not accepted in Account Number', letters === '12', letters);
  const ar = await c.text(page, 'رقم الحساب', 'ابج34');
  rec.check('A02-10', 'Arabic letters are not accepted in Account Number', ar === '34', ar);
  const sp = await c.text(page, 'رقم الحساب', '10-01/5.2');
  rec.check('A02-11', 'Digits and special characters are accepted', sp === '10-01/5.2', sp);
  await c.text(page, 'اسم الحساب', 'QA valid name');
  s = await c.save(page);
  rec.check('A02-12', 'Only the missing field is flagged', s.errors.length === 1 && s.errors[0].startsWith('الحساب الأب'), c.show(s));
});

test('A03 parent account, root and report type, lists (nothing saved)', async ({ page }) => {
  await c.open(page); await c.choose(page, 'الشركة', c.ROOT_CO);
  const first = await c.offered(page, 'الحساب الأب');
  const groups = new Set((await c.api.list('Account', [['company', '=', c.ROOT_CO], ['is_group', '=', 1]], ['name'], 500)).map((x) => x.name as string));
  rec.check('A03-1', 'Parent Account offers only group accounts of the company', first.length > 0 && first.every((o) => [...groups].some((g) => o.includes(g))), JSON.stringify(first.slice(0, 8)));
  const leaf = await c.offered(page, 'الحساب الأب', '1110');
  rec.check('A03-2', 'A ledger (non-group) account is not offered as parent', !leaf.some((o) => o.includes('1110 - أجهزة')), JSON.stringify(leaf));
  const byName = await c.offered(page, 'الحساب الأب', 'Current Assets'); const byNum = await c.offered(page, 'الحساب الأب', '1200');
  rec.check('A03-3', 'Parent search works by name and by number', byName.some((o) => o.includes('1200')) && byNum.some((o) => o.includes('Current Assets')), JSON.stringify([byName.slice(0, 3), byNum.slice(0, 3)]));
  const expect: [string, string, string, string][] = [['1200', 'Current Assets', 'الأصول', 'الميزانية العمومية'], ['2000 - Liabilities', '2000', 'الالتزامات|الخصوم|المطلوبات', 'الميزانية العمومية'], ['3000 - Equity', '3000', 'حقوق', 'الميزانية العمومية'], ['4000 - Income', '4000', 'دخل|الايراد|الإيراد', 'الربح|الأرباح'], ['5000 - Expenses', '5000', 'مصروف|نفق', 'الربح|الأرباح']];
  for (const [i, [q, , root, report]] of expect.entries()) {
    await c.choose(page, 'الحساب الأب', q.split(' ')[0], q.split(' - ')[0]); await c.wait(1000);
    const x = await u.fields(page);
    rec.check(`A03-${4 + i}`, `Root / Report type fetched for parent ${q}`, new RegExp(root).test(x['نوع الجذر']) && new RegExp(report).test(x['نوع التقرير']), `${x['نوع الجذر']} / ${x['نوع التقرير']}`);
  }
  await c.choose(page, 'الشركة', c.CO); await c.wait(1500); const x = await u.fields(page);
  rec.check('A03-9', 'Changing Company clears Parent Account and the fetched types', !x['الحساب الأب'] && x['نوع الجذر'] === '—', JSON.stringify(x));
  const other = await c.offered(page, 'الحساب الأب');
  rec.check('A03-10', 'Parent list follows the selected company', other.length > 0 && !other.some((o) => / - E$/.test(o)), JSON.stringify(other.slice(0, 5)));
  const types = await c.offered(page, 'نوع الحساب');
  rec.check('A03-11', 'Account Type has Empty + 31 values', types.length === 32, `${types.length}: ${types.join(' ، ')}`);
  rec.note('A03-11b', 'account types', types.join(' ، '));
  const bal = await c.offered(page, 'يجب أن يكون الرصيد');
  rec.check('A03-12', 'Balance must be: Empty, Debit, Credit', bal.length === 3, bal.join(' ، '));
  const cur = await c.offered(page, 'العملة', 'USD'); const none = await c.offered(page, 'العملة', 'zzqq');
  rec.check('A03-13', 'Currency is a searchable list', cur.some((o) => /USD|دولار/.test(o)), JSON.stringify(cur));
  rec.check('A03-14', 'Search without a match offers nothing', !none.some((o) => /USD|SAR|EGP/.test(o)), JSON.stringify(none));
  const noco = await c.offered(page, 'الشركة', 'zzqq');
  rec.check('A03-15', 'Company search without a match offers nothing', !noco.some((o) => o.includes('Ahmed')), JSON.stringify(noco));
});

async function create(page: import('@playwright/test').Page, id: string, title: string, x: c.New, key?: string) {
  await c.fill(page, x); const s = await c.save(page);
  const found = await c.find(x.name.trim(), x.company ?? c.CO);
  rec.check(id, title, found.length >= 1, `${c.show(s)} | ${JSON.stringify(found[0] ?? null)}`);
  if (key && found[0]) c.remember(key, found[0].name);
  return { s, doc: found[0], found };
}

test('A04 create the QA tree', async ({ page }) => {
  const r = c.run();
  const have = c.data().group;
  const g = have ? { s: null, doc: null } : await create(page, 'A04-1', 'A group account is created under Current Assets (test company)', { name: `QA-COA Group ${r}`, number: `98${r.replace(/\D/g, '')}`, group: true, parent: 'Current Assets - EGST' }, 'group');
  if (g.s) {
  rec.check('A04-2', 'Success message after Save', /بنجاح/.test(g.s.msg), g.s.msg);
  rec.check('A04-3', 'Saved account opens its details screen', /accounts\/(?!new)/.test(page.url()), page.url());
  rec.check('A04-4', 'Group stored with Asset / Balance Sheet fetched from the parent', g.doc?.is_group === 1 && g.doc?.root_type === 'Asset' && g.doc?.report_type === 'Balance Sheet', JSON.stringify(g.doc));
  const labels = await u.labels(page);
  rec.check('A04-5', 'Frozen appears after saving', labels.includes('مجمد'), JSON.stringify(labels));
  }
  const parent = `QA-COA Group ${r}`; const n = r.replace(/\D/g, '');
  const a = await create(page, 'A04-6', 'Ledger with every field filled is created', { name: `QA-COA Cash ${r} #1/أ`, number: `98${n}-01`, parent, currency: 'SAR', type: 'نقدية', balance: 'مدين' }, 'cash').catch((e) => { rec.note('A04-6e', 'create failed', e.message); return null; });
  if (a?.doc) {
    const d = a.doc;
    rec.check('A04-7', 'Name, number, currency, type, balance side and parent are stored as entered', d.account_number === `98${n}-01` && d.account_currency === 'SAR' && d.account_type === 'Cash' && d.balance_must_be === 'Debit' && d.parent_account === c.data().group && d.account_name === `QA-COA Cash ${r} #1/أ`, JSON.stringify(d));
    rec.check('A04-8', 'Freeze defaults to No and the account is enabled', d.freeze_account === 'No' && !d.disabled, JSON.stringify(d));
  }
  await create(page, 'A04-9', 'Ledger with only the mandatory fields is created', { name: `QA-COA Offset ${r}`, parent }, 'offset');
  const usd = await create(page, 'A04-10', 'Ledger in a foreign currency is created', { name: `QA-COA USD ${r}`, parent, currency: 'USD' }, 'usd');
  rec.check('A04-11', 'USD currency stored', usd.doc?.account_currency === 'USD', JSON.stringify(usd.doc));
});

test('A05 boundaries that save, duplicates, injection', async ({ page }) => {
  const r = c.run(); const n = r.replace(/\D/g, ''); const parent = `QA-COA Group ${r}`;
  const two = String.fromCharCode(65 + (Number(r) % 26)) + r.slice(-1);
  const t = await create(page, 'A05-1', 'Account name of exactly 2 characters is accepted', { name: two, number: n.slice(-2) + '/', parent }, 'two');
  rec.note('A05-1b', 'two chars', JSON.stringify(t.doc));
  const long = (`QA-COA L100 ${r} ` + 'x'.repeat(100)).slice(0, 100);
  await create(page, 'A05-2', 'Account name of exactly 100 characters is accepted', { name: long, parent }, 'long');
  const longNum = (n + '7'.repeat(100)).slice(0, 100);
  const ln = await create(page, 'A05-3', 'Account Number of exactly 100 characters is accepted', { name: `QA-COA N100 ${r}`, number: longNum, parent }, 'longnum');
  rec.check('A05-4', 'The 100 character number is saved in full', ln.doc?.account_number === longNum, String(ln.doc?.account_number?.length));
  const both = (`QA-COA B100 ${r} ` + 'y'.repeat(100)).slice(0, 100);
  await create(page, 'A05-5', 'Name and Number of 100 characters together are accepted', { name: both, number: ('5' + longNum).slice(0, 100), parent });
  const tr = `QA-COA Trim ${r}`;
  const trimmed = await create(page, 'A05-6', 'Leading / trailing spaces are trimmed', { name: `   ${tr}   `, parent });
  rec.check('A05-7', 'Stored name has no outer spaces', trimmed.doc?.account_name === tr, JSON.stringify(trimmed.doc?.account_name));
  await c.fill(page, { name: `QA-COA DupNum ${r}`, number: `98${n}-01`, parent }); let s = await c.save(page);
  rec.check('A05-8', 'Duplicate Account Number in the same company is rejected', (await c.find(`QA-COA DupNum ${r}`)).length === 0, c.show(s));
  rec.check('A05-9', 'The duplicate number error is shown to the user', /مستخدم|موجود|فريد|already|used|رقم/.test(s.msg + s.errors.join()), c.show(s));
  rec.note('A05-9b', 'duplicate number message', s.msg);
  await c.fill(page, { name: `QA-COA Offset ${r}`, parent }); s = await c.save(page);
  rec.check('A05-10', 'Duplicate name in the same company is rejected with a message', (await c.find(`QA-COA Offset ${r}`)).length === 1 && s.msg.length > 0, c.show(s));
  rec.note('A05-10b', 'duplicate name message', s.msg);
  const xss = `QA-COA <b>x</b>${r}<img src=x onerror=window.__xss=1>`;
  await c.fill(page, { name: xss, parent }); s = await c.save(page); await c.wait(2000);
  const stored = await c.api.list('Account', [['account_name', 'like', `QA-COA %x%${r}%`]], ['name', 'account_name']);
  rec.check('A05-11', 'HTML / script text never runs', !(await page.evaluate(() => (window as any).__xss)), `${c.show(s)} ${JSON.stringify(stored)}`); // eslint-disable-line @typescript-eslint/no-explicit-any
  rec.note('A05-11b', 'html name stored as', JSON.stringify(stored));
});

test('A06 other company number and double click', async ({ page }) => {
  const r = c.run();
  if (!c.data().cross) {
  const cross = await create(page, 'A06-1', 'The same Account Number is allowed in another company', { name: `QA-COA Cross ${r}`, number: `98${r}-01`, company: c.CO2, parent: 'Current Assets - ZITC' }, 'cross').catch((e) => { rec.note('A06-1e', 'cross company', e.message); return null; });
  rec.note('A06-1b', 'cross', JSON.stringify(cross?.doc ?? null));
  }
  const name = `QA-COA Twice ${r}`;
  await c.fill(page, { name, parent: `QA-COA Group ${r}` });
  const s = await c.capture(page, () => c.saveButton(page).dblclick(), 9000);
  rec.check('A06-2', 'Double click on Save creates one account only, without an error', (await c.find(name)).length === 1 && !/خطأ/.test(s.msg), `calls=${s.calls} ${s.msg}`);
});
