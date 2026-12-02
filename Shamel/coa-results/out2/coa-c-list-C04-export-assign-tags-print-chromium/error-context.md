# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: coa-c-list.spec.ts >> C04 export, assign, tags, print
- Location: Shamel\coa-c-list.spec.ts:88:5

# Error details

```
Error: C04-1 Export produces a file or opens export options 

expect(received).toBeTruthy()

Received: false
```

```
Error: C04-2 Assign opens the assignment pop-up 

expect(received).toBeTruthy()

Received: false
```

```
Error: C04-4 Add tags opens a pop-up 

expect(received).toBeTruthy()

Received: false
```

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('main').locator('button.clear-assign-btn:visible').first()
    - locator resolved to <button disabled data-v-221df88b="" title="إلغاء الإسناد" data-action="clear-assign" class="tc-btn clear-assign-btn">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    38 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=f4e2]:
  - banner
  - generic [ref=f4e6]:
    - complementary [ref=f4e7]:
      - generic [ref=f4e8]:
        - img "شعار القائمة الجانبية" [ref=f4e9] [cursor=pointer]
        - img "الشعار" [ref=f4e11]
      - navigation [ref=f4e12]:
        - button "نظرة عامة" [ref=f4e13] [cursor=pointer]
        - button "تقارير" [ref=f4e18] [cursor=pointer]
        - button "البيانات الأساسية" [ref=f4e29] [cursor=pointer]
        - button "البيانات" [ref=f4e38] [cursor=pointer]
        - button "المخزون" [ref=f4e50] [cursor=pointer]
        - button "الأصول" [ref=f4e62] [cursor=pointer]
        - button "زاتكا" [ref=f4e71] [cursor=pointer]
        - button "إدارة العملاء" [ref=f4e81] [cursor=pointer]
        - button "البيع" [ref=f4e90] [cursor=pointer]
        - button "نقطة البيع" [ref=f4e100] [cursor=pointer]
        - button "الشراء" [ref=f4e109] [cursor=pointer]
        - generic [ref=f4e117]:
          - button "الحسابات" [expanded] [ref=f4e118] [cursor=pointer]
          - generic [ref=f4e126]:
            - button "الحسابات" [ref=f4e127] [cursor=pointer]
            - button "فئات الضرائب" [ref=f4e129] [cursor=pointer]
            - button "قوالب ضرائب الأصناف" [ref=f4e131] [cursor=pointer]
            - button "طرق الدفع" [ref=f4e133] [cursor=pointer]
            - button "قوالب شروط الدفع" [ref=f4e135] [cursor=pointer]
            - button "شروط الدفع" [ref=f4e137] [cursor=pointer]
            - button "البنوك" [ref=f4e139] [cursor=pointer]
            - button "الحسابات البنكية" [ref=f4e141] [cursor=pointer]
            - button "أنواع الحسابات البنكية" [ref=f4e143] [cursor=pointer]
            - button "تسوية الدفعات" [ref=f4e145] [cursor=pointer]
            - button "قيود الدفع" [ref=f4e147] [cursor=pointer]
            - button "قيود اليومية" [ref=f4e149] [cursor=pointer]
            - button "العملات" [ref=f4e151] [cursor=pointer]
            - button "السنوات المالية" [ref=f4e153] [cursor=pointer]
            - button "مراكز التكلفة" [ref=f4e155] [cursor=pointer]
            - button "عمليات صرف العملات" [ref=f4e157] [cursor=pointer]
            - button "الدفاتر المالية" [ref=f4e159] [cursor=pointer]
            - button "الميزانيات" [ref=f4e161] [cursor=pointer]
            - button "تخصيصات مراكز التكلفة" [ref=f4e163] [cursor=pointer]
            - button "الفترات المحاسبية" [ref=f4e165] [cursor=pointer]
            - button "دليل الحسابات" [ref=f4e167] [cursor=pointer]
            - button "إلغاء تسوية الدفعات" [ref=f4e169] [cursor=pointer]
            - button "إعادة تقييم أسعار الصرف" [ref=f4e171] [cursor=pointer]
            - button "سندات إقفال الفترات" [ref=f4e173] [cursor=pointer]
            - button "فئات حجز الضرائب" [ref=f4e175] [cursor=pointer]
            - button "مجموعات حجز الضرائب" [ref=f4e177] [cursor=pointer]
            - button "فواتير المبيعات" [ref=f4e179] [cursor=pointer]
            - button "فواتير الشراء" [ref=f4e181] [cursor=pointer]
            - button "العملاء" [ref=f4e183] [cursor=pointer]
            - button "الإعدادات" [ref=f4e185] [cursor=pointer]
      - button "تسجيل الخروج" [ref=f4e188] [cursor=pointer]
    - main [ref=f4e193]:
      - generic [ref=f4e194]:
        - heading "مرحباً Administrator !" [level=1] [ref=f4e195]
        - generic [ref=f4e196]:
          - generic [ref=f4e198] [cursor=pointer]:
            - paragraph [ref=f4e200]: AN
            - generic [ref=f4e201]:
              - generic [ref=f4e202]: Administrator
              - generic [ref=f4e203]: admin@example.com
          - generic [ref=f4e204]:
            - button "73 إشعارات غير مقروءة" [ref=f4e205] [cursor=pointer]
            - generic: "73"
          - combobox "ابحث عن الصفحات والأنواع..." [ref=f4e207]
      - generic [ref=f4e209]:
        - generic [ref=f4e210]:
          - button "رجوع" [ref=f4e211] [cursor=pointer]
          - heading "الحسابات" [level=2] [ref=f4e214]
        - generic [ref=f4e216]:
          - generic [ref=f4e217]:
            - generic [ref=f4e218]:
              - heading "سجل الحسابات" [level=2] [ref=f4e219]
              - button [ref=f4e220] [cursor=pointer]
            - generic [ref=f4e224]:
              - searchbox "البحث باستخدام ID" [ref=f4e226]: QA-COA Offset E1130
              - generic [ref=f4e227]:
                - paragraph [ref=f4e235] [cursor=pointer]: كل الفلاتر
                - paragraph [ref=f4e245] [cursor=pointer]: الفلاتر المحفوظه
                - paragraph [ref=f4e254] [cursor=pointer]: إنشاء فلتر
                - generic [ref=f4e259] [cursor=pointer]:
                  - button "اتجاه الترتيب" [ref=f4e260]
                  - button "آخر التحديثات" [ref=f4e264]
                - generic [ref=f4e269]:
                  - generic [ref=f4e271] [cursor=pointer]
                  - generic [ref=f4e277] [cursor=pointer]
          - table [ref=f4e282]:
            - rowgroup [ref=f4e283]:
              - row [ref=f4e284]:
                - columnheader [ref=f4e285]:
                  - checkbox [checked] [ref=f4e286] [cursor=pointer]
                - columnheader "رقم المعرف" [ref=f4e287]
                - columnheader "الحالة" [ref=f4e288]
                - columnheader "اسم الحساب" [ref=f4e289]
                - columnheader "رقم الحساب" [ref=f4e290]
            - rowgroup [ref=f4e291]:
              - row [ref=f4e292]:
                - cell [ref=f4e293] [cursor=pointer]:
                  - checkbox [checked] [active] [ref=f4e294]
                - cell "QA-COA Offset E1130 - EGST" [ref=f4e295] [cursor=pointer]
                - cell "مفعل" [ref=f4e296] [cursor=pointer]
                - cell "QA-COA Offset E1130" [ref=f4e298] [cursor=pointer]
                - cell [ref=f4e299] [cursor=pointer]
          - generic [ref=f4e300]:
            - generic [ref=f4e301]:
              - generic [ref=f4e302]: عرض
              - generic [ref=f4e303]: "10"
              - generic [ref=f4e310]: من 1
            - navigation [ref=f4e311]:
              - generic [ref=f4e312]:
                - button "First Page" [disabled] [ref=f4e313] [cursor=pointer]
                - button "Previous Page" [disabled] [ref=f4e319] [cursor=pointer]
                - button "Page 1" [ref=f4e322] [cursor=pointer]: "1"
                - button "Next Page" [disabled] [ref=f4e323] [cursor=pointer]
                - button "Last Page" [disabled] [ref=f4e327] [cursor=pointer]
          - generic [ref=f4e335]:
            - generic [ref=f4e336]:
              - generic "تحديد الكل" [ref=f4e337]:
                - generic [ref=f4e338]: "1"
                - generic [ref=f4e339]: المحدد
              - button "تحديد الكل" [ref=f4e340] [cursor=pointer]
            - generic [ref=f4e347]:
              - button "تعديل" [ref=f4e348] [cursor=pointer]
              - button "تصدير" [ref=f4e354] [cursor=pointer]
            - generic [ref=f4e359]:
              - button "اسناد" [ref=f4e360] [cursor=pointer]
              - button "إلغاء الإسناد" [disabled] [ref=f4e365]
            - generic [ref=f4e372]:
              - button "إضافة وسوم" [ref=f4e373] [cursor=pointer]
              - button "طباعة" [ref=f4e379] [cursor=pointer]
            - button "حذف" [ref=f4e385] [cursor=pointer]
            - button "إغلاق" [ref=f4e391] [cursor=pointer]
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
  22  |   await rows(p).filter({ hasText: text }).first().locator('input[type=checkbox]').click({ force: true }); await c.wait(900);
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
> 95  |     await c.watch(page); await bar(page, cls).click(); await c.wait(4000);
      |                                               ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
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
  123 |   const links = await c.dialog(page).locator('a').evaluateAll((x: any[]) => x.map((l) => l.innerText)); // eslint-disable-line @typescript-eslint/no-explicit-any
  124 |   rec.check('C05-5', 'Linked records are shown as links', links.length > 0, `links=${JSON.stringify(links)}`);
  125 | });
  126 | 
```