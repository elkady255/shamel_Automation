# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: coa-c-list.spec.ts >> C03 bulk edit of two accounts
- Location: Shamel\coa-c-list.spec.ts:72:5

# Error details

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('main').locator('tbody tr').filter({ hasText: 'QA-COA Mover E1130' }).first().locator('input[type=checkbox]')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner
  - generic [ref=e6]:
    - complementary [ref=e7]:
      - generic [ref=e8]:
        - img "شعار القائمة الجانبية" [ref=e9] [cursor=pointer]
        - img "الشعار" [ref=e11]
      - navigation [ref=e12]:
        - button "نظرة عامة" [ref=e13] [cursor=pointer]
        - button "تقارير" [ref=e18] [cursor=pointer]
        - button "البيانات الأساسية" [ref=e29] [cursor=pointer]
        - button "البيانات" [ref=e38] [cursor=pointer]
        - button "المخزون" [ref=e50] [cursor=pointer]
        - button "الأصول" [ref=e62] [cursor=pointer]
        - button "زاتكا" [ref=e71] [cursor=pointer]
        - button "إدارة العملاء" [ref=e81] [cursor=pointer]
        - button "البيع" [ref=e90] [cursor=pointer]
        - button "نقطة البيع" [ref=e100] [cursor=pointer]
        - button "الشراء" [ref=e109] [cursor=pointer]
        - generic [ref=e117]:
          - button "الحسابات" [expanded] [ref=e118] [cursor=pointer]
          - generic [ref=e126]:
            - button "الحسابات" [ref=e127] [cursor=pointer]
            - button "فئات الضرائب" [ref=e129] [cursor=pointer]
            - button "قوالب ضرائب الأصناف" [ref=e131] [cursor=pointer]
            - button "طرق الدفع" [ref=e133] [cursor=pointer]
            - button "قوالب شروط الدفع" [ref=e135] [cursor=pointer]
            - button "شروط الدفع" [ref=e137] [cursor=pointer]
            - button "البنوك" [ref=e139] [cursor=pointer]
            - button "الحسابات البنكية" [ref=e141] [cursor=pointer]
            - button "أنواع الحسابات البنكية" [ref=e143] [cursor=pointer]
            - button "تسوية الدفعات" [ref=e145] [cursor=pointer]
            - button "قيود الدفع" [ref=e147] [cursor=pointer]
            - button "قيود اليومية" [ref=e149] [cursor=pointer]
            - button "العملات" [ref=e151] [cursor=pointer]
            - button "السنوات المالية" [ref=e153] [cursor=pointer]
            - button "مراكز التكلفة" [ref=e155] [cursor=pointer]
            - button "عمليات صرف العملات" [ref=e157] [cursor=pointer]
            - button "الدفاتر المالية" [ref=e159] [cursor=pointer]
            - button "الميزانيات" [ref=e161] [cursor=pointer]
            - button "تخصيصات مراكز التكلفة" [ref=e163] [cursor=pointer]
            - button "الفترات المحاسبية" [ref=e165] [cursor=pointer]
            - button "دليل الحسابات" [ref=e167] [cursor=pointer]
            - button "إلغاء تسوية الدفعات" [ref=e169] [cursor=pointer]
            - button "إعادة تقييم أسعار الصرف" [ref=e171] [cursor=pointer]
            - button "سندات إقفال الفترات" [ref=e173] [cursor=pointer]
            - button "فئات حجز الضرائب" [ref=e175] [cursor=pointer]
            - button "مجموعات حجز الضرائب" [ref=e177] [cursor=pointer]
            - button "فواتير المبيعات" [ref=e179] [cursor=pointer]
            - button "فواتير الشراء" [ref=e181] [cursor=pointer]
            - button "العملاء" [ref=e183] [cursor=pointer]
            - button "الإعدادات" [ref=e185] [cursor=pointer]
      - button "تسجيل الخروج" [ref=e188] [cursor=pointer]
    - main [ref=e193]:
      - generic [ref=e194]:
        - heading "مرحباً Administrator !" [level=1] [ref=e195]
        - generic [ref=e196]:
          - generic [ref=e198] [cursor=pointer]:
            - paragraph [ref=e200]: AN
            - generic [ref=e201]:
              - generic [ref=e202]: Administrator
              - generic [ref=e203]: admin@example.com
          - generic [ref=e204]:
            - button "73 إشعارات غير مقروءة" [ref=e205] [cursor=pointer]
            - generic: "73"
          - combobox "ابحث عن الصفحات والأنواع..." [ref=e207]
      - generic [ref=e209]:
        - generic [ref=e210]:
          - button "رجوع" [ref=e211] [cursor=pointer]
          - heading "الحسابات" [level=2] [ref=e214]
        - generic [ref=e216]:
          - generic [ref=e217]:
            - generic [ref=e218]:
              - heading "سجل الحسابات" [level=2] [ref=e219]
              - button [ref=e220] [cursor=pointer]
            - generic [ref=e224]:
              - searchbox "البحث باستخدام ID" [active] [ref=e226]: QA-COA
              - generic [ref=e227]:
                - paragraph [ref=e235] [cursor=pointer]: كل الفلاتر
                - paragraph [ref=e245] [cursor=pointer]: الفلاتر المحفوظه
                - paragraph [ref=e254] [cursor=pointer]: إنشاء فلتر
                - generic [ref=e259] [cursor=pointer]:
                  - button "اتجاه الترتيب" [ref=e260]
                  - button "آخر التحديثات" [ref=e264]
                - generic [ref=e269]:
                  - generic [ref=e271] [cursor=pointer]
                  - generic [ref=e277] [cursor=pointer]
          - table [ref=e282]:
            - rowgroup [ref=e283]:
              - row [ref=e284]:
                - columnheader [ref=e285]:
                  - checkbox [ref=e286] [cursor=pointer]
                - columnheader "رقم المعرف" [ref=e287]
                - columnheader "الحالة" [ref=e288]
                - columnheader "اسم الحساب" [ref=e289]
                - columnheader "رقم الحساب" [ref=e290]
            - rowgroup [ref=e291]:
              - row [ref=e292]:
                - cell [ref=e293] [cursor=pointer]:
                  - checkbox [ref=e294]
                - cell "QA-COA Free Side E1130 - EGST" [ref=e295] [cursor=pointer]
                - cell "مفعل" [ref=e296] [cursor=pointer]
                - cell "QA-COA Free Side E1130" [ref=e298] [cursor=pointer]
                - cell [ref=e299] [cursor=pointer]
              - row [ref=e300]:
                - cell [ref=e301] [cursor=pointer]:
                  - checkbox [ref=e302]
                - cell "QA-COA Must Credit E1130 - EGST" [ref=e303] [cursor=pointer]
                - cell "مفعل" [ref=e304] [cursor=pointer]
                - cell "QA-COA Must Credit E1130" [ref=e306] [cursor=pointer]
                - cell [ref=e307] [cursor=pointer]
              - row [ref=e308]:
                - cell [ref=e309] [cursor=pointer]:
                  - checkbox [ref=e310]
                - cell "QA-COA Must Debit E1130 - EGST" [ref=e311] [cursor=pointer]
                - cell "مفعل" [ref=e312] [cursor=pointer]
                - cell "QA-COA Must Debit E1130" [ref=e314] [cursor=pointer]
                - cell [ref=e315] [cursor=pointer]
              - row [ref=e316]:
                - cell [ref=e317] [cursor=pointer]:
                  - checkbox [ref=e318]
                - cell "QA-COA Counter E1130 - EGST" [ref=e319] [cursor=pointer]
                - cell "مفعل" [ref=e320] [cursor=pointer]
                - cell "QA-COA Counter E1130" [ref=e322] [cursor=pointer]
                - cell [ref=e323] [cursor=pointer]
              - row [ref=e324]:
                - cell [ref=e325] [cursor=pointer]:
                  - checkbox [ref=e326]
                - cell "QA-COA Currency Free E1130 - EGST" [ref=e327] [cursor=pointer]
                - cell "مفعل" [ref=e328] [cursor=pointer]
                - cell "QA-COA Currency Free E1130" [ref=e330] [cursor=pointer]
                - cell [ref=e331] [cursor=pointer]
              - row [ref=e332]:
                - cell [ref=e333] [cursor=pointer]:
                  - checkbox [ref=e334]
                - cell "QA-COA Sub Group E1130 - EGST" [ref=e335] [cursor=pointer]
                - cell "مفعل" [ref=e336] [cursor=pointer]
                - cell "QA-COA Sub Group E1130" [ref=e338] [cursor=pointer]
                - cell [ref=e339] [cursor=pointer]
              - row [ref=e340]:
                - cell [ref=e341] [cursor=pointer]:
                  - checkbox [ref=e342]
                - cell "QA-COA Empty Group E1130 - EGST" [ref=e343] [cursor=pointer]
                - cell "مفعل" [ref=e344] [cursor=pointer]
                - cell "QA-COA Empty Group E1130" [ref=e346] [cursor=pointer]
                - cell [ref=e347] [cursor=pointer]
              - row [ref=e348]:
                - cell [ref=e349] [cursor=pointer]:
                  - checkbox [ref=e350]
                - cell "QA-COA Child E1130 - EGST" [ref=e351] [cursor=pointer]
                - cell "مفعل" [ref=e352] [cursor=pointer]
                - cell "QA-COA Child E1130" [ref=e354] [cursor=pointer]
                - cell [ref=e355] [cursor=pointer]
              - row [ref=e356]:
                - cell [ref=e357] [cursor=pointer]:
                  - checkbox [ref=e358]
                - cell "QA-COA Convert E1130 - EGST" [ref=e359] [cursor=pointer]
                - cell "مفعل" [ref=e360] [cursor=pointer]
                - cell "QA-COA Convert E1130" [ref=e362] [cursor=pointer]
                - cell [ref=e363] [cursor=pointer]
              - row [ref=e364]:
                - cell [ref=e365] [cursor=pointer]:
                  - checkbox [ref=e366]
                - 'cell "QA-COA Renamed2 E1130 #2 - EGST" [ref=e367] [cursor=pointer]'
                - cell "مفعل" [ref=e368] [cursor=pointer]
                - 'cell "QA-COA Renamed2 E1130 #2" [ref=e370] [cursor=pointer]'
                - cell [ref=e371] [cursor=pointer]
          - generic [ref=e372]:
            - generic [ref=e373]:
              - generic [ref=e374]: عرض
              - generic [ref=e375]: "10"
              - generic [ref=e382]: من 130
            - navigation [ref=e383]:
              - generic [ref=e384]:
                - button "First Page" [disabled] [ref=e385] [cursor=pointer]
                - button "Previous Page" [disabled] [ref=e391] [cursor=pointer]
                - button "Page 1" [ref=e394] [cursor=pointer]: "1"
                - button "Page 2" [ref=e395] [cursor=pointer]: "2"
                - button "Page 3" [ref=e396] [cursor=pointer]: "3"
                - button "Page 4" [ref=e397] [cursor=pointer]: "4"
                - button "Page 5" [ref=e398] [cursor=pointer]: "5"
                - generic [ref=e399]: …
                - button "Page 13" [ref=e400] [cursor=pointer]: "13"
                - button "Next Page" [ref=e401] [cursor=pointer]
                - button "Last Page" [ref=e405] [cursor=pointer]
  - contentinfo
```

# Test source

```ts
  1   | // Account list actions (SRS p.3-4). Only QA-COA rows are ever selected; nothing is deleted.
  2   | import { test, type Page } from '@playwright/test';
  3   | import * as c from './helpers/coa-ui';
  4   | import { recorder } from './helpers/si-ui';
  5   | 
  6   | const { u, api } = c;
  7   | const rec = recorder('coa-c-list');
  8   | test.use({ viewport: { width: 1500, height: 1300 }, actionTimeout: 20_000, acceptDownloads: true });
  9   | test.describe.configure({ mode: 'default' });
  10  | test.setTimeout(400_000);
  11  | 
  12  | const rows = (p: Page) => u.main(p).locator('tbody tr');
  13  | /** Opens the list filtered on a text (search box searches by ID). */
  14  | async function list(p: Page, q: string) {
  15  |   await u.open(p, c.LIST);
  16  |   const box = u.main(p).locator('input[placeholder="البحث باستخدام ID"]');
  17  |   await box.fill(q); await box.press('Enter'); await c.wait(7000);
  18  | }
  19  | /** Ticks the row of a QA account. */
  20  | async function tick(p: Page, text: string) {
  21  |   if (!/QA-COA/.test(text)) throw new Error('only QA rows may be selected');
> 22  |   await rows(p).filter({ hasText: text }).first().locator('input[type=checkbox]').click({ force: true }); await c.wait(900);
      |                                                                                   ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
  23  | }
  24  | const bar = (p: Page, cls: string) => u.main(p).locator(`button.${cls}:visible`).first();
  25  | const key = () => c.run();
  26  | 
  27  | test('C01 search, selection and action bar', async ({ page }) => {
  28  |   await list(page, `QA-COA Offset ${key()}`);
  29  |   rec.check('C01-1', 'Search by ID finds the account', (await rows(page).filter({ hasText: `QA-COA Offset ${key()}` }).count()) === 1, (await rows(page).allInnerTexts()).join(' | '));
  30  |   await list(page, 'QA-COA');
  31  |   const n = await rows(page).count();
  32  |   await tick(page, `QA-COA Offset ${key()}`);
  33  |   const names = ['تعديل', 'تصدير', 'اسناد', 'إلغاء الإسناد', 'إضافة وسوم', 'طباعة', 'حذف'];
  34  |   const text = await c.body(page);
  35  |   rec.check('C01-2', 'Action bar shows Edit, Export, Assign, Clear assignment, Add tags, Print, Delete', names.every((x) => text.includes(x)), text.slice(-200));
  36  |   await tick(page, `QA-COA Offset ${key()}`);
  37  |   rec.check('C01-3', 'Action bar disappears when nothing is selected', (await bar(page, 'tc-edit-btn').count()) === 0, '');
  38  |   const all = await rows(page).allInnerTexts();
  39  |   if (!all.every((r) => r.includes('QA-COA'))) { rec.note('C01-4', 'header selection skipped: the page shows non QA rows', all.join(' | ')); return; }
  40  |   await u.main(page).locator('thead input[type=checkbox]').first().click({ force: true }); await c.wait(1200);
  41  |   const checked = await rows(page).locator('input[type=checkbox]:checked').count();
  42  |   rec.check('C01-4', 'Header checkbox selects all rows of the page', checked === n, `${checked}/${n}`);
  43  |   const number = await rows(page).filter({ hasText: `QA-COA Offset ${key()}` }).first().locator('td').last().innerText().catch(() => 'row not shown');
  44  |   rec.note('C01-5', 'number cell of an account without number', JSON.stringify(number));
  45  | });
  46  | 
  47  | test('C02 bulk Edit pop-up', async ({ page }) => {
  48  |   await list(page, 'QA-COA Mover'); await tick(page, `QA-COA Mover ${key()}`);
  49  |   await bar(page, 'tc-edit-btn').click(); await c.wait(3000);
  50  |   const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible').last();
  51  |   const t = (await m.innerText()).replace(/\s+/g, ' ');
  52  |   rec.check('C02-1', 'Edit opens a pop-up with Field (and an Update button)', t.includes('الحقل') && t.includes('تحديث'), t);
  53  |   let s = await c.capture(page, () => m.getByRole('button', { name: 'تحديث' }).click({ force: true }), 3000);
  54  |   rec.check('C02-2', 'Field is mandatory', s.calls === 0 && (await m.isVisible()), `${s.msg}`);
  55  |   const field = m.locator('input:visible').first(); await field.click(); await c.wait(1500);
  56  |   const fields = (await page.locator('.cs-option:visible').allInnerTexts()).map((x) => x.trim());
  57  |   rec.note('C02-3', 'editable fields', fields.join(' ، '));
  58  |   rec.check('C02-3', 'Company cannot be bulk edited', !fields.includes('الشركة'), fields.join(' ، '));
  59  |   rec.check('C02-4', 'Hidden fields (Account Category, Tax Rate) are not offered', !fields.some((f) => /فئة الحساب|معدل|نسبة الضريبة/.test(f)), fields.join(' ، '));
  60  |   rec.check('C02-5', 'Only fields of the Account screen are offered', !fields.includes('تضمين في الإجمالي'), fields.join(' ، '));
  61  |   const pick = async (name: string) => { await field.click(); await field.fill(''); await c.wait(900); await page.locator('.cs-option:visible').filter({ hasText: new RegExp('^\\s*' + name + '\\s*$') }).first().click(); await c.wait(2500); };
  62  |   const shape = async () => m.evaluate((e: any) => `${e.innerText.replace(/\s+/g, ' ')} :: ${[...e.querySelectorAll('input, textarea, select')].map((i: any) => i.type).join(',')}`); // eslint-disable-line @typescript-eslint/no-explicit-any
  63  |   const shapes: Record<string, string> = {};
  64  |   for (const f of fields) { await pick(f).catch(() => {}); shapes[f] = await shape(); await page.screenshot({ path: `Shamel/coa-results/c02-${fields.indexOf(f)}.png` }); }
  65  |   rec.note('C02-6', 'value control per field', JSON.stringify(shapes));
  66  |   rec.check('C02-6', 'Value control changes with the chosen field', new Set(Object.values(shapes).map((v) => v.split(' :: ')[1])).size > 1, JSON.stringify(Object.values(shapes).map((v) => v.split(' :: ')[1])));
  67  |   await pick('الحساب الأب'); s = await c.capture(page, () => m.getByRole('button', { name: 'تحديث' }).click({ force: true }), 3000);
  68  |   rec.check('C02-7', 'A mandatory field (Parent Account) cannot be saved empty', s.calls === 0 || s.status >= 400, c.show(s));
  69  |   await c.closeAll(page);
  70  | });
  71  | 
  72  | test('C03 bulk edit of two accounts', async ({ page }) => {
  73  |   await list(page, 'QA-COA');
  74  |   const a = c.data().mover, b = c.data().emptygroup;
  75  |   await tick(page, `QA-COA Mover ${key()}`); await tick(page, `QA-COA Empty Group ${key()}`);
  76  |   await bar(page, 'tc-edit-btn').click(); await c.wait(3000);
  77  |   const m = page.locator('.base-modal:visible, .modal.show, [role=dialog]:visible').last();
  78  |   const field = m.locator('input:visible').first(); await field.click(); await c.wait(1200);
  79  |   await page.locator('.cs-option:visible').filter({ hasText: 'يجب أن يكون الرصيد' }).first().click(); await c.wait(2500);
  80  |   await m.locator('input:visible').nth(1).click(); await c.wait(1200);
  81  |   await page.locator('.cs-option:visible').filter({ hasText: 'دائن' }).first().click(); await c.wait(1200);
  82  |   const s = await c.capture(page, () => m.getByRole('button', { name: 'تحديث' }).click({ force: true }), 6000);
  83  |   const [x, y] = [await c.get(a), await c.get(b)];
  84  |   rec.check('C03-1', 'Bulk edit updates every selected account', x.balance_must_be === 'Credit' && y.balance_must_be === 'Credit', `${c.show(s)} ${x.balance_must_be}/${y.balance_must_be}`);
  85  |   rec.check('C03-2', 'Success message is shown', /بنجاح|تم/.test(s.msg), s.msg);
  86  | });
  87  | 
  88  | test('C04 export, assign, tags, print', async ({ page }) => {
  89  |   const acc = c.data().offset;
  90  |   const select = async () => { await list(page, `QA-COA Offset ${key()}`); await tick(page, `QA-COA Offset ${key()}`); };
  91  |   const snap = async (id: string, cls: string) => {
  92  |     await select();
  93  |     const dl = page.waitForEvent('download', { timeout: 15_000 }).catch(() => null);
  94  |     const popup = page.waitForEvent('popup', { timeout: 10_000 }).catch(() => null);
  95  |     await c.watch(page); await bar(page, cls).click(); await c.wait(4000);
  96  |     const [d, w] = [await dl, await popup];
  97  |     const t = await c.dialogText(page); await page.screenshot({ path: `Shamel/coa-results/${id}.png` });
  98  |     rec.note(id, cls, `download=${d?.suggestedFilename() ?? ''} popup=${w?.url().slice(0, 150) ?? ''} ${await c.flashed(page)} :: ${t.slice(0, 700)}`);
  99  |     return { d, w, t };
  100 |   };
  101 |   const e = await snap('C04-1', 'tc-export-btn'); rec.check('C04-1', 'Export produces a file or opens export options', !!e.d || e.t.length > 0, e.t);
  102 |   const a = await snap('C04-2', 'assign-modal-icon'); rec.check('C04-2', 'Assign opens the assignment pop-up', a.t.length > 0, a.t);
  103 |   const g = await snap('C04-4', 'tc-tags-btn'); rec.check('C04-4', 'Add tags opens a pop-up', g.t.length > 0, g.t);
  104 |   const p = await snap('C04-6', 'print'); rec.check('C04-6', 'Print opens a print view', !!p.w || !!p.d || p.t.length > 0, `${p.w?.url()} ${p.t}`);
  105 |   const cl = await snap('C04-3', 'clear-assign-btn'); rec.note('C04-3b', 'clear assignment', cl.t);
  106 |   rec.note('C04-7', 'assign/tags stored', JSON.stringify(await api.list('Account', [['name', '=', acc]], ['_assign', '_user_tags'])));
  107 | });
  108 | 
  109 | test('C05 delete from the list: cancel, and a linked account', async ({ page }) => {
  110 |   await list(page, `QA-COA Convert ${key()}`); await tick(page, `QA-COA Convert ${key()}`);
  111 |   await bar(page, 'tc-btn--danger').click(); await c.wait(2500);
  112 |   const t = await c.dialogText(page);
  113 |   rec.check('C05-1', 'Delete asks for confirmation', t.length > 0, t);
  114 |   await c.closeAll(page);
  115 |   rec.check('C05-2', 'Cancel keeps the account', (await c.find(`QA-COA Convert ${key()}`)).length === 1, '');
  116 |   if ((await api.list('Account', [['parent_account', '=', c.data().conv]])).length === 0) { rec.note('C05-3', 'skipped: the account has no child', ''); return; }
  117 |   if (!(await bar(page, 'tc-btn--danger').count())) await tick(page, `QA-COA Convert ${key()}`);
  118 |   await bar(page, 'tc-btn--danger').click(); await c.wait(2500);
  119 |   const s = await c.capture(page, () => page.locator('.shamel-btn-confirm:visible, .base-modal:visible button:has-text("حذف"), .base-modal:visible button:has-text("نعم")').last().click(), 5000);
  120 |   await page.screenshot({ path: 'Shamel/coa-results/c05-linked.png' });
  121 |   rec.check('C05-3', 'A linked account (group with child) is not deleted', (await c.find(`QA-COA Convert ${key()}`)).length === 1, c.show(s));
  122 |   rec.check('C05-4', 'A message explains why', s.msg.length > 0, s.msg);
```