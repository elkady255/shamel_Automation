# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dn-so.spec.ts >> SO2 Get Items (TC-DNA-306..310)
- Location: Shamel\dn-so.spec.ts:44:5

# Error details

```
Error: DNA-306b The customer of the order fills the Customer field customer field="" order customer="CU-2026-00001"

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e2]:
    - banner
    - generic [ref=f1e6]:
      - complementary [ref=f1e7]:
        - generic [ref=f1e8]:
          - img "شعار القائمة الجانبية" [ref=f1e9] [cursor=pointer]
          - img "الشعار" [ref=f1e11]
        - navigation [ref=f1e12]:
          - button "نظرة عامة" [ref=f1e13] [cursor=pointer]
          - button "تقارير" [ref=f1e18] [cursor=pointer]
          - button "البيانات الأساسية" [ref=f1e29] [cursor=pointer]
          - button "البيانات" [ref=f1e38] [cursor=pointer]
          - generic [ref=f1e49]:
            - button "المخزون" [expanded] [ref=f1e50] [cursor=pointer]
            - generic [ref=f1e62]:
              - button "مجموعات الأصناف" [ref=f1e63] [cursor=pointer]
              - button "الشركات المصنعة للأصناف" [ref=f1e65] [cursor=pointer]
              - button "اصناف الاطراف" [ref=f1e67] [cursor=pointer]
              - button "البيانات الأساسية للمخزون" [ref=f1e69] [cursor=pointer]
              - button "الأرقام التسلسلية والتشغيلات" [ref=f1e74] [cursor=pointer]
              - button "حركات المخزون" [ref=f1e79] [cursor=pointer]
              - button "رحلة التوصيل" [ref=f1e84] [cursor=pointer]
              - button "حزم المنتجات" [ref=f1e86] [cursor=pointer]
              - button "قواعد الشحن" [ref=f1e88] [cursor=pointer]
              - button "حجز المخزون" [ref=f1e90] [cursor=pointer]
              - button "قائمة التعبئة" [ref=f1e92] [cursor=pointer]
              - button "شحنة" [ref=f1e94] [cursor=pointer]
              - button "إذن التسليم" [ref=f1e96] [cursor=pointer]
              - button "فحوصات الجودة" [ref=f1e98] [cursor=pointer]
              - button "إذن استلام" [ref=f1e103] [cursor=pointer]
              - button "قيد مخزني" [ref=f1e105] [cursor=pointer]
              - button "نوع القيد المخزني" [ref=f1e107] [cursor=pointer]
              - button "حركة دفتر المخزون" [ref=f1e109] [cursor=pointer]
              - button "وحدة التخزين" [ref=f1e111] [cursor=pointer]
              - button "إعادة تقييم الأصناف" [ref=f1e113] [cursor=pointer]
              - button "مستند تكلفة الوصول" [ref=f1e115] [cursor=pointer]
              - button "تسوية المخزون" [ref=f1e117] [cursor=pointer]
              - button "الإعدادات" [ref=f1e119] [cursor=pointer]
          - button "الأصول" [ref=f1e122] [cursor=pointer]
          - button "زاتكا" [ref=f1e131] [cursor=pointer]
          - button "إدارة العملاء" [ref=f1e141] [cursor=pointer]
          - button "البيع" [ref=f1e150] [cursor=pointer]
          - button "نقطة البيع" [ref=f1e160] [cursor=pointer]
          - button "الشراء" [ref=f1e169] [cursor=pointer]
          - button "الحسابات" [ref=f1e178] [cursor=pointer]
        - button "تسجيل الخروج" [ref=f1e187] [cursor=pointer]
      - main [ref=f1e192]:
        - generic [ref=f1e193]:
          - heading "مرحباً Administrator !" [level=1] [ref=f1e194]
          - generic [ref=f1e195]:
            - generic [ref=f1e197] [cursor=pointer]:
              - paragraph [ref=f1e199]: AN
              - generic [ref=f1e200]:
                - generic [ref=f1e201]: Administrator
                - generic [ref=f1e202]: admin@example.com
            - generic [ref=f1e203]:
              - button "72 إشعارات غير مقروءة" [ref=f1e204] [cursor=pointer]
              - generic: "72"
            - combobox "ابحث عن الصفحات والأنواع..." [ref=f1e206]
        - generic [ref=f1e208]:
          - generic [ref=f1e210]:
            - button "رجوع" [ref=f1e211] [cursor=pointer]
            - heading "إضافة إذن تسليم" [level=2] [ref=f1e214]
          - generic [ref=f1e215]:
            - button "تحديث موقع الصنف" [ref=f1e216] [cursor=pointer]
            - button "جلب الأصناف من أمر البيع" [active] [ref=f1e217] [cursor=pointer]
          - generic [ref=f1e218]:
            - generic [ref=f1e219]:
              - button "التفاصيل" [ref=f1e220] [cursor=pointer]
              - button "معلومات عامة" [ref=f1e221] [cursor=pointer]
              - button "مزيد من المعلومات" [ref=f1e222] [cursor=pointer]
            - generic [ref=f1e224]:
              - generic [ref=f1e225]:
                - button "المعلومات الأساسية" [expanded] [ref=f1e227] [cursor=pointer]
                - generic [ref=f1e232]:
                  - generic [ref=f1e233]:
                    - generic [ref=f1e234]:
                      - generic [ref=f1e235]: العميل *
                      - generic [ref=f1e237]:
                        - combobox "اختر العميل" [ref=f1e238]
                        - button "Show popup" [ref=f1e239] [cursor=pointer]
                    - generic [ref=f1e242]:
                      - generic [ref=f1e243]: شركة *
                      - generic [ref=f1e245]:
                        - combobox "اختر الشركة" [ref=f1e246]: Ahmed Ebrahim CO.
                        - button "Show popup" [ref=f1e247] [cursor=pointer]
                    - generic [ref=f1e250]:
                      - generic [ref=f1e251]: السلسلة *
                      - generic [ref=f1e253]:
                        - combobox "اختر السلسلة" [ref=f1e254]
                        - button "Show popup" [ref=f1e255] [cursor=pointer]
                    - generic [ref=f1e259]:
                      - generic [ref=f1e260]: تعديل تاريخ ووقت الترحيل
                      - generic [ref=f1e261]:
                        - checkbox [ref=f1e262]
                        - generic [ref=f1e263] [cursor=pointer]
                  - generic [ref=f1e264]:
                    - generic [ref=f1e265]:
                      - generic [ref=f1e266]: التاريخ
                      - generic [ref=f1e267]: 2026-12-02
                    - generic [ref=f1e269]:
                      - generic [ref=f1e270]: وقت الترحيل
                      - textbox [disabled] [ref=f1e272]: 11:47
                    - generic [ref=f1e273]:
                      - generic [ref=f1e274]: معدل من
                      - generic [ref=f1e275]: بلا
              - button "العملة وقائمة الأسعار" [ref=f1e280] [cursor=pointer]
              - button "إعدادات الانتقاء" [ref=f1e288] [cursor=pointer]
              - generic [ref=f1e294]:
                - generic [ref=f1e295]:
                  - heading "أصناف إذن التسليم" [level=3] [ref=f1e296]
                  - button "إضافة صف" [ref=f1e297] [cursor=pointer]
                - table [ref=f1e303]:
                  - rowgroup [ref=f1e304]:
                    - row [ref=f1e305]:
                      - columnheader [ref=f1e306]:
                        - generic [ref=f1e307] [cursor=pointer]
                      - columnheader "صنف" [ref=f1e308]:
                        - generic [ref=f1e309]: صنف *
                      - columnheader "المستودع" [ref=f1e310]:
                        - generic [ref=f1e311]: المستودع *
                      - columnheader "الكمية" [ref=f1e312]:
                        - generic [ref=f1e313]: الكمية *
                      - columnheader "الكمية (بوحدة قياس المخزون)" [ref=f1e314]
                      - columnheader "الكمية المنتقاة (بوحدة قياس المخزون)" [ref=f1e315]
                      - columnheader [ref=f1e316]:
                        - button "إعدادات الجدول" [ref=f1e317] [cursor=pointer]
                  - rowgroup [ref=f1e322]:
                    - row [ref=f1e323]:
                      - cell [ref=f1e324]:
                        - generic [ref=f1e325] [cursor=pointer]
                      - cell [ref=f1e326]:
                        - generic [ref=f1e328]:
                          - combobox "صنف" [ref=f1e329]: IND182210
                          - button "Show popup" [ref=f1e330] [cursor=pointer]
                      - cell [ref=f1e333]:
                        - generic [ref=f1e335]:
                          - combobox "المستودع" [disabled] [ref=f1e336]: Stores - E
                          - button "Show popup" [disabled] [ref=f1e337] [cursor=pointer]
                      - cell [ref=f1e340]:
                        - textbox "0" [ref=f1e341]: "1"
                      - cell [ref=f1e342]:
                        - textbox "تلقائي" [ref=f1e343]
                      - cell [ref=f1e344]:
                        - textbox "0" [disabled] [ref=f1e345]
                      - cell [ref=f1e346]:
                        - generic [ref=f1e347]:
                          - button "تعديل الصف" [ref=f1e348] [cursor=pointer]
                          - button "حذف" [ref=f1e353] [cursor=pointer]
                - generic [ref=f1e358]:
                  - generic [ref=f1e359]: الكمية الإجمالية
                  - textbox "تلقائي" [ref=f1e360]: "1"
              - button "إجماليات الأصناف" [ref=f1e364] [cursor=pointer]
              - generic [ref=f1e370]:
                - button "الضرائب والرسوم" [expanded] [ref=f1e372] [cursor=pointer]
                - generic [ref=f1e377]:
                  - generic [ref=f1e378]:
                    - generic [ref=f1e379]:
                      - generic [ref=f1e380]: فئة الضريبة
                      - generic [ref=f1e382]:
                        - combobox "اختر فئة الضريبة" [ref=f1e383]
                        - button "Show popup" [ref=f1e384] [cursor=pointer]
                    - generic [ref=f1e387]:
                      - generic [ref=f1e388]: قاعدة الشحن
                      - generic [ref=f1e390]:
                        - combobox "اختر قاعدة الشحن" [ref=f1e391]
                        - button "Show popup" [ref=f1e392] [cursor=pointer]
                    - generic [ref=f1e395]:
                      - generic [ref=f1e396]: مصطلح التجارة الدولية
                      - generic [ref=f1e398]:
                        - combobox "اختر مصطلح التجارة الدولية" [ref=f1e399]
                        - button "Show popup" [ref=f1e400] [cursor=pointer]
                  - generic [ref=f1e403]:
                    - generic [ref=f1e404]:
                      - heading "الضرائب والرسوم على المبيعات" [level=3] [ref=f1e405]
                      - button "إضافة ضريبة" [ref=f1e406] [cursor=pointer]
                    - generic [ref=f1e413]:
                      - generic [ref=f1e419]: لم تتم إضافة ضرائب بعد
                      - generic [ref=f1e420]: أضف ضرائب إلى إذن التسليم هذا.
                    - generic [ref=f1e421]:
                      - generic [ref=f1e422]:
                        - generic [ref=f1e423]: إجمالي الضرائب والرسوم (بعملة الشركة)
                        - textbox "تلقائي" [ref=f1e424]
                      - generic [ref=f1e425]:
                        - generic [ref=f1e426]: إجمالي الضرائب والرسوم (بالعملة)
                        - textbox "تلقائي" [ref=f1e427]
              - generic [ref=f1e429]:
                - generic [ref=f1e430]:
                  - heading "الإجماليات (العملة)" [level=3] [ref=f1e432]
                  - generic [ref=f1e433]:
                    - generic [ref=f1e434]:
                      - generic [ref=f1e435]: الإجمالي الكلي (العملة)
                      - textbox "تلقائي" [ref=f1e436]
                    - generic [ref=f1e437]:
                      - generic [ref=f1e438]: تسوية التقريب (العملة)
                      - textbox "تلقائي" [ref=f1e439]
                    - generic [ref=f1e440]:
                      - generic [ref=f1e441]: الإجمالي بعد التقريب (العملة)
                      - textbox "تلقائي" [ref=f1e442]
                - generic [ref=f1e443]:
                  - heading "الإجماليات (العملة الأساسية للشركة)" [level=3] [ref=f1e445]
                  - generic [ref=f1e446]:
                    - generic [ref=f1e447]:
                      - generic [ref=f1e448]: الإجمالي الكلي (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=f1e449]
                    - generic [ref=f1e450]:
                      - generic [ref=f1e451]: تسوية التقريب (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=f1e452]
                    - generic [ref=f1e453]:
                      - generic [ref=f1e454]: الإجمالي بعد التقريب (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=f1e455]
                - generic [ref=f1e456]:
                  - heading "الخصم الإضافي" [level=3] [ref=f1e458]
                  - generic [ref=f1e459]:
                    - generic [ref=f1e460]:
                      - generic [ref=f1e461]: تطبيق الخصم الإضافي على
                      - generic [ref=f1e463]:
                        - combobox "اختيار" [ref=f1e464]
                        - button "Show popup" [ref=f1e465] [cursor=pointer]
                    - generic [ref=f1e468]:
                      - generic [ref=f1e469]: نسبة الخصم الإضافي
                      - textbox "0" [ref=f1e470]
                    - generic [ref=f1e471]:
                      - generic [ref=f1e472]: مبلغ الخصم الإضافي (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=f1e473]
                    - generic [ref=f1e474]:
                      - generic [ref=f1e475]: مبلغ الخصم الإضافي (العملة)
                      - textbox "0" [ref=f1e476]
            - generic [ref=f1e479]:
              - button "إلغاء" [ref=f1e480] [cursor=pointer]
              - button "حفظ" [ref=f1e481] [cursor=pointer]
    - contentinfo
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
      |                                                       ^ Error: DNA-306b The customer of the order fills the Customer field customer field="" order customer="CU-2026-00001"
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