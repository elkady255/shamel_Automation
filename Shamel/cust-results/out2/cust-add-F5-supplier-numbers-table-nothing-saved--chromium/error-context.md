# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cust-add.spec.ts >> F5 supplier numbers table (nothing saved)
- Location: Shamel\cust-add.spec.ts:120:5

# Error details

```
Error: F5-9 Settings pop-up: column width, add/remove columns, Update and Reset to default تعديل الأعمدة تعديل الأعمدة اسم الحقل عرض العمود الشركة رقم المورد إضافة/إزالة حقول إلغاء إعادة تعيين إلى الافتراضي حفظ

expect(received).toBeTruthy()

Received: false
```

```
Error: F5-10 Column width accepts numbers only, at most 3 characters (default 3) default=3 typed=abc12345 shown=12345

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic:
      - generic:
        - generic [aria-hidden]:
          - generic:
            - complementary:
              - navigation:
                - button:
                  - generic: نظرة عامة
                - generic:
                  - button:
                    - generic: تقارير
                - generic:
                  - button:
                    - generic: البيانات الأساسية
                - generic:
                  - button:
                    - generic: البيانات
                - generic:
                  - button:
                    - generic: المخزون
                - generic:
                  - button:
                    - generic: الأصول
                - generic:
                  - button:
                    - generic: زاتكا
                - generic:
                  - button:
                    - generic: إدارة العملاء
                - generic:
                  - button:
                    - generic: البيع
                - generic:
                  - button:
                    - generic: نقطة البيع
                - generic:
                  - button:
                    - generic: الشراء
                - generic:
                  - button [expanded]:
                    - generic: الحسابات
                  - generic:
                    - button:
                      - generic: الحسابات
                    - button:
                      - generic: فئات الضرائب
                    - button:
                      - generic: قوالب ضرائب الأصناف
                    - button:
                      - generic: طرق الدفع
                    - button:
                      - generic: قوالب شروط الدفع
                    - button:
                      - generic: شروط الدفع
                    - button:
                      - generic: البنوك
                    - button:
                      - generic: الحسابات البنكية
                    - button:
                      - generic: أنواع الحسابات البنكية
                    - button:
                      - generic: تسوية الدفعات
                    - button:
                      - generic: قيود الدفع
                    - button:
                      - generic: قيود اليومية
                    - button:
                      - generic: العملات
                    - button:
                      - generic: السنوات المالية
                    - button:
                      - generic: مراكز التكلفة
                    - button:
                      - generic: عمليات صرف العملات
                    - button:
                      - generic: الدفاتر المالية
                    - button:
                      - generic: الميزانيات
                    - button:
                      - generic: تخصيصات مراكز التكلفة
                    - button:
                      - generic: الفترات المحاسبية
                    - button:
                      - generic: دليل الحسابات
                    - button:
                      - generic: إلغاء تسوية الدفعات
                    - button:
                      - generic: إعادة تقييم أسعار الصرف
                    - button:
                      - generic: سندات إقفال الفترات
                    - button:
                      - generic: فئات حجز الضرائب
                    - button:
                      - generic: مجموعات حجز الضرائب
                    - button:
                      - generic: فواتير المبيعات
                    - button:
                      - generic: فواتير الشراء
                    - button:
                      - generic: العملاء
                    - button:
                      - generic: الإعدادات
              - generic:
                - button:
                  - generic: تسجيل الخروج
            - main:
              - generic:
                - heading [level=1]: مرحباً Administrator !
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - paragraph: AN
                      - generic:
                        - generic: Administrator
                        - generic: admin@example.com
                  - generic:
                    - button
                    - generic: "73"
                  - generic:
                    - combobox
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - button
                      - heading [level=2]: إضافة عميل
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - button [expanded]:
                              - generic: المعلومات الأساسية
                          - generic:
                            - generic:
                              - generic:
                                - generic: السلسلة*
                                - generic:
                                  - generic:
                                    - combobox: CU-.YYYY.-
                                    - button
                              - generic:
                                - generic: اسم العميل*
                                - textbox:
                                  - /placeholder: أدخل اسم العميل
                                - generic: هذا الحقل مطلوب
                              - generic:
                                - generic: مجموعة العملاء*
                                - generic:
                                  - generic:
                                    - combobox: Individual
                                    - button
                              - generic:
                                - generic: مصدر العميل*
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                                - generic: هذا الحقل مطلوب
                              - generic:
                                - generic: الكيان*
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                                - generic: هذا الحقل مطلوب
                              - generic:
                                - generic: تاريخ الإغلاق*
                                - generic:
                                  - generic:
                                    - textbox:
                                      - /placeholder: اختر التاريخ
                                - generic: هذا الحقل مطلوب
                              - generic:
                                - generic: المنطقة الجغرافية
                                - generic:
                                  - generic:
                                    - combobox: KSA
                                    - button
                              - generic:
                                - generic: الجنس*
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                                - generic: هذا الحقل مطلوب
                              - generic:
                                - generic: مدير الحساب
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: شريحة السوق
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: القطاع
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: الموقع الإلكتروني
                                - textbox:
                                  - /placeholder: https://www.example.com
                              - generic:
                                - generic: تفاصيل إضافية
                                - textbox:
                                  - /placeholder: أدخل تفاصيل إضافية
                        - generic:
                          - generic:
                            - button [expanded]:
                              - generic: معلومات المنشأ
                          - generic:
                            - generic:
                              - generic:
                                - generic: الشركة*
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                                - generic: هذا الحقل مطلوب
                        - generic:
                          - generic:
                            - button [expanded]:
                              - generic: أرقام الموردين
                          - generic:
                            - generic:
                              - generic:
                                - heading [level=4]: سجل أرقام الموردين
                                - button:
                                  - generic: إضافة رقم
                              - generic:
                                - table:
                                  - rowgroup:
                                    - row:
                                      - columnheader
                                      - columnheader: م
                                      - columnheader: الشركة
                                      - columnheader: رقم المورد
                                      - columnheader:
                                        - button
                                  - rowgroup:
                                    - row:
                                      - cell
                                      - cell: "1"
                                      - cell:
                                        - generic:
                                          - generic:
                                            - combobox
                                            - button
                                      - cell:
                                        - textbox:
                                          - /placeholder: أدخل رقم المورد
                                      - cell:
                                        - generic:
                                          - button
                                          - button
                    - generic:
                      - generic:
                        - button:
                          - generic: حفظ
        - dialog [ref=e2]:
          - generic [ref=e3]:
            - heading "تعديل الأعمدة" [level=2] [ref=e4]
            - paragraph [ref=e5]: تعديل الأعمدة
            - button "إغلاق" [ref=e6] [cursor=pointer]
          - generic [ref=e11]:
            - generic [ref=e13]:
              - generic [ref=e14]: اسم الحقل
              - generic [ref=e15]: عرض العمود
            - generic [ref=e16]:
              - generic [ref=e17]:
                - generic [ref=e26]: الشركة
                - textbox "عرض العمود" [active] [ref=e27]: "12345"
                - button "إزالة الحقل" [ref=e28] [cursor=pointer]
              - generic [ref=e31]:
                - generic [ref=e40]: رقم المورد
                - textbox "عرض العمود" [ref=e41]: "3"
                - button "إزالة الحقل" [ref=e42] [cursor=pointer]
            - button [ref=e45] [cursor=pointer]
          - generic [ref=e49]:
            - button "إلغاء" [ref=e50] [cursor=pointer]
            - button "إعادة تعيين إلى الافتراضي" [ref=e51] [cursor=pointer]
            - button "حفظ" [ref=e52] [cursor=pointer]
  - status:
    - generic: تغييرات غير محفوظة
```

# Test source

```ts
  47  | }
  48  | export async function options(p: Page, label: string, query = '') {
  49  |   const f = box(p, label).locator('input').first();
  50  |   await f.click(); if (query) await f.fill(query); await wait(p, 1600);
  51  |   const opts = (await p.locator('.cs-option:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim());
  52  |   await p.keyboard.press('Escape'); await main(p).click({ position: { x: 5, y: 5 }, force: true }).catch(() => {});
  53  |   return opts;
  54  | }
  55  | export async function setText(p: Page, label: string, v: string) {
  56  |   const f = box(p, label).locator('input,textarea').first();
  57  |   await f.fill(v); await f.press('Tab'); await wait(p, 600); return f.inputValue();
  58  | }
  59  | export async function value(p: Page, label: string) {
  60  |   const b = box(p, label);
  61  |   const inp = b.locator('input:not([type=hidden]),textarea').first();
  62  |   if (await inp.count()) return inp.inputValue();
  63  |   const ro = b.locator('.cd-readonly,.status-chip,.selected-value').first();
  64  |   if (await ro.count()) return (await ro.innerText()).replace(/\s+/g, ' ').trim();
  65  |   return (await b.innerText()).replace(/\s+/g, ' ').trim();
  66  | }
  67  | export async function pickDate(p: Page, label: string, day: string) {
  68  |   const f = box(p, label).locator('input:visible').first();
  69  |   await f.click({ force: true }); await wait(p, 700);
  70  |   await p.locator('.flatpickr-calendar.open .flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)').filter({ hasText: new RegExp('^' + day + '$') }).first().click();
  71  |   await wait(p, 700); return f.inputValue();
  72  | }
  73  | export async function toggle(p: Page, label: string) {
  74  |   const r = main(p).locator('.toggle-row').filter({ hasText: label }).first();
  75  |   await r.locator('.is-switch-slider').click(); await wait(p, 700);
  76  |   return r.locator('input[type=checkbox]').isChecked();
  77  | }
  78  | export async function toggleState(p: Page, label: string) {
  79  |   const r = main(p).locator('.toggle-row').filter({ hasText: label }).first();
  80  |   if (!(await r.count())) return 'missing';
  81  |   const c = r.locator('input[type=checkbox]');
  82  |   return (await c.isChecked() ? 'on' : 'off') + ((await c.isDisabled()) ? ' disabled' : '');
  83  | }
  84  | 
  85  | export async function addItem(p: Page, code: string, qty: string | null, rate: string | null) {
  86  |   await press(main(p).getByRole('button', { name: 'إضافة صنف', exact: true })); await wait(p, 1800);
  87  |   const rows = main(p).locator('table.si-table tbody tr, table tbody tr');
  88  |   const row = rows.first();
  89  |   const ic = row.getByPlaceholder('ابحث واختر').first(); await ic.click(); await ic.fill(code); await wait(p, 1800);
  90  |   await press(p.locator('.cs-option:visible').first()); await wait(p, 2500);
  91  |   if (qty !== null) { const q = row.locator('input[type=number]').first(); await q.fill(qty); await q.press('Tab'); await wait(p, 900); }
  92  |   if (rate !== null) { const r = row.locator('input[type=number]').nth(1); await r.fill(rate); await r.press('Tab'); await wait(p, 1200); }
  93  |   return row;
  94  | }
  95  | export async function fillBasic(p: Page, opts: { customer?: string; item?: string; qty?: string; rate?: string } = {}) {
  96  |   await combo(p, 'شركة', 'Ahmed').catch(() => {});
  97  |   await combo(p, 'العميل', opts.customer ?? 'PW Test');
  98  |   return addItem(p, opts.item ?? 'IND182210', opts.qty ?? '1', opts.rate ?? '10500');
  99  | }
  100 | 
  101 | /** Everything the screen currently shows as a message (modal, toast, inline error). */
  102 | export async function messages(p: Page) {
  103 |   return p.evaluate(() => {
  104 |     const out: string[] = [];
  105 |     const vis = (e: Element) => (e as HTMLElement).offsetParent !== null || getComputedStyle(e as HTMLElement).position === 'fixed';
  106 |     for (const m of document.querySelectorAll('.modal.show,.base-modal,[role=dialog]')) if (vis(m)) out.push('MODAL: ' + (m as HTMLElement).innerText.replace(/\s+/g, ' ').slice(0, 500));
  107 |     const txt = (e: Element) => (typeof (e as HTMLElement).innerText === 'string' ? (e as HTMLElement).innerText : '').replace(/\s+/g, ' ').trim();
  108 |     for (const t of document.querySelectorAll('[role=alert],.alert,.desk-alert,[class*=toast],[class*=Toastify],[class*=snack],[class*=notif]:not(button)')) if (vis(t) && txt(t)) out.push('TOAST: ' + txt(t).slice(0, 300));
  109 |     for (const e of document.querySelectorAll('[class*=error],[class*=invalid],[class*=danger]')) if (vis(e) && e.children.length === 0 && txt(e)) out.push('ERR: ' + txt(e).slice(0, 200));
  110 |     return out;
  111 |   });
  112 | }
  113 | export async function closeModal(p: Page) {
  114 |   for (let i = 0; i < 3; i++) {
  115 |     const x = p.locator('.modal.show .btn-modal-close');
  116 |     if (await x.count()) { await press(x.first()).catch(() => {}); await wait(p, 600); continue; }
  117 |     const b = p.locator('.base-modal:visible button').filter({ hasText: /إغلاق|حسنًا|حسنا|موافق|إلغاء|OK/ }).first();
  118 |     if (await b.count()) { await press(b).catch(() => {}); await wait(p, 600); continue; }
  119 |     break;
  120 |   }
  121 | }
  122 | export async function save(p: Page, waitMs = 9000) {
  123 |   await press(main(p).getByRole('button', { name: 'حفظ', exact: true }));
  124 |   await wait(p, waitMs);
  125 |   return { msgs: await messages(p), url: p.url() };
  126 | }
  127 | export const docName = (url: string) => (url.match(/sales-invoices\/([^/?#]+)/) || [])[1] || '';
  128 | export const isNew = (url: string) => /\/new$/.test(url);
  129 | 
  130 | /** Reads a summary value (label then value) from the financial summary / totals. */
  131 | export async function summary(p: Page, label: string) {
  132 |   return (await value(p, label)).replace(/\s+/g, ' ').trim();
  133 | }
  134 | export const num = (s: string) => Number(String(s).replace(/[^\d.\-]/g, '')) || 0;
  135 | 
  136 | // ---- results recording -------------------------------------------------
  137 | const RES_DIR = 'C:/Playwright_Automation/Shamel/si-results';
  138 | export function recorder(batch: string) {
  139 |   fs.mkdirSync(RES_DIR, { recursive: true });
  140 |   const file = `${RES_DIR}/${batch}.jsonl`;
  141 |   return {
  142 |     reset() { fs.writeFileSync(file, ''); },
  143 |     /** check(id, text, ok, detail, knownBug) - soft assertion; a known bug only adds an annotation */
  144 |     check(id: string, text: string, ok: boolean, detail = '', known = '') {
  145 |       fs.appendFileSync(file, JSON.stringify({ id, text, ok, detail: String(detail).slice(0, 400), known }) + '\n');
  146 |       if (known && !ok) test.info().annotations.push({ type: 'known-bug', description: `${id} ${known}` });
> 147 |       else expect.soft(ok, `${id} ${text} ${detail}`).toBeTruthy();
      |                                                       ^ Error: F5-10 Column width accepts numbers only, at most 3 characters (default 3) default=3 typed=abc12345 shown=12345
  148 |     },
  149 |     note(id: string, text: string, detail = '') { fs.appendFileSync(file, JSON.stringify({ id, text, ok: null, detail: String(detail).slice(0, 6000) }) + '\n'); },
  150 |   };
  151 | }
  152 | 
  153 | /** label -> value for every visible field of the current tab (duplicate labels get a #n suffix). */
  154 | export async function snapshot(p: Page): Promise<Record<string, string>> {
  155 |   const arr: [string, string][] = await p.evaluate(() => {
  156 |     const root = document.querySelector('main') as HTMLElement; const out: [string, string][] = [];
  157 |     const vis = (e: Element) => (e as HTMLElement).offsetParent !== null;
  158 |     const t = (e: Element | null) => (e ? ((e as HTMLElement).innerText || '').replace(/\s+/g, ' ').trim() : '');
  159 |     for (const lab of [...root.querySelectorAll('label, .toggle-row-label')].filter(vis)) {
  160 |       const txt = t(lab).replace(/\s*\*$/, ''); if (!txt) continue;
  161 |       let box: HTMLElement | null = lab as HTMLElement;
  162 |       for (let i = 0; i < 4 && box; i++) { if (box !== lab && box.querySelector('input,textarea,.cd-readonly,.status-chip,.selected-value,.is-switch')) break; box = box.parentElement; }
  163 |       if (!box) continue;
  164 |       let val = '';
  165 |       const sw = box.querySelector('input[type=checkbox]') as HTMLInputElement | null;
  166 |       const inp = box.querySelector('input:not([type=hidden]):not([type=checkbox]),textarea') as HTMLInputElement | null;
  167 |       if (box.querySelector('.is-switch') && sw) val = sw.checked ? 'on' : 'off';
  168 |       else if (inp) val = inp.value || '';
  169 |       else if (box.querySelector('.cd-readonly')) val = t(box.querySelector('.cd-readonly'));
  170 |       else if (box.querySelector('.status-chip')) val = t(box.querySelector('.status-chip'));
  171 |       else if (box.querySelector('.selected-value')) { val = t(box.querySelector('.selected-value')); if (val === 'ابحث واختر') val = ''; }
  172 |       out.push([txt, val]);
  173 |     }
  174 |     return out;
  175 |   });
  176 |   const m: Record<string, string> = {}; const seen: Record<string, number> = {};
  177 |   for (const [k, v] of arr) { seen[k] = (seen[k] || 0) + 1; m[seen[k] > 1 ? `${k}#${seen[k]}` : k] = v; }
  178 |   return m;
  179 | }
  180 | export function diffSnap(a: Record<string, string>, b: Record<string, string>, ignore: RegExp = /حالة|الحالة|إنشاؤه|^—$|إشعار|وقت/) {
  181 |   const out: string[] = [];
  182 |   for (const k of Object.keys(a)) { if (ignore.test(k)) continue; const va = (a[k] || '').trim(), vb = (b[k] ?? '<missing>').trim(); if (va && va !== vb && !vb.includes(va) && !va.includes(vb) && !ignore.test(va)) out.push(`${k}: "${va}" -> "${vb}"`); }
  183 |   return out;
  184 | }
  185 | 
  186 | /** Creates, saves and submits a small invoice from the screen (confirms the shortage dialog); returns its ID. */
  187 | export async function submittedInvoice(p: Page, rate = '3000') {
  188 |   await openNew(p); await combo(p, 'شركة', 'Ahmed'); await combo(p, 'العميل', 'PW Test');
  189 |   await addItem(p, 'IND182210', '1', null); await wait(p, 4000);
  190 |   const r1 = main(p).locator('table.si-table tbody tr').first().locator('input[type=number]').nth(1); await r1.fill(rate); await r1.press('Tab'); await wait(p, 1200);
  191 |   const s = await save(p, 10000); if (isNew(s.url)) throw new Error('save failed ' + JSON.stringify(s.msgs));
  192 |   const name = docName(s.url); await wait(p, 2500);
  193 |   await press(main(p).getByRole('button', { name: 'اعتماد', exact: true })); await wait(p, 4000);
  194 |   const ok = p.locator('.modal.show .btn-modal-primary, .base-modal:visible button').filter({ hasText: /إرسال|نعم|تأكيد/ }).first();
  195 |   if (await ok.count()) { await press(ok); await wait(p, 7000); }
  196 |   return name;
  197 | }
  198 | export async function cancelInvoice(p: Page, name: string) {
  199 |   await openDoc(p, name);
  200 |   await press(main(p).getByRole('button', { name: 'إلغاء المستند', exact: true }).first()); await wait(p, 3000);
  201 |   const ok = p.locator('.modal.show .btn-modal-primary, .base-modal:visible button').filter({ hasText: /نعم|تأكيد|إلغاء المستند|إرسال/ }).first();
  202 |   if (await ok.count()) { await press(ok); await wait(p, 6000); }
  203 | }
  204 | 
```