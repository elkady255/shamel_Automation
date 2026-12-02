# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dn-tables.spec.ts >> T4 tax row Edit popup (TC-DNA-238..259)
- Location: Shamel\dn-tables.spec.ts:136:5

# Error details

```
Error: DNA-251 مضمنة exists in the pop-up إعدادات الضريبة التوزيع المحاسبي المشروع مركز التكلفة تفاصيل الضريبة القيم بالعملة الأساسية للشركة إلغاء تعديل

expect(received).toBeTruthy()

Received: false
```

```
Error: DNA-253 قالب ضريبة الصنف exists in the pop-up إعدادات الضريبة التوزيع المحاسبي المشروع مركز التكلفة تفاصيل الضريبة القيم بالعملة الأساسية للشركة إلغاء تعديل

expect(received).toBeTruthy()

Received: false
```

```
Error: DNA-254 ضريبة الاستقطاع exists in the pop-up إعدادات الضريبة التوزيع المحاسبي المشروع مركز التكلفة تفاصيل الضريبة القيم بالعملة الأساسية للشركة إلغاء تعديل

expect(received).toBeTruthy()

Received: false
```

```
Error: DNA-258 إعادة حساب exists in the pop-up إعدادات الضريبة التوزيع المحاسبي المشروع مركز التكلفة تفاصيل الضريبة القيم بالعملة الأساسية للشركة إلغاء تعديل

expect(received).toBeTruthy()

Received: false
```

```
Error: DNA-255 Cost Center and Project lists exist 

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
          - generic [ref=e49]:
            - button "المخزون" [expanded] [ref=e50] [cursor=pointer]
            - generic [ref=e62]:
              - button "مجموعات الأصناف" [ref=e63] [cursor=pointer]
              - button "الشركات المصنعة للأصناف" [ref=e65] [cursor=pointer]
              - button "اصناف الاطراف" [ref=e67] [cursor=pointer]
              - button "البيانات الأساسية للمخزون" [ref=e69] [cursor=pointer]
              - button "الأرقام التسلسلية والتشغيلات" [ref=e74] [cursor=pointer]
              - button "حركات المخزون" [ref=e79] [cursor=pointer]
              - button "رحلة التوصيل" [ref=e84] [cursor=pointer]
              - button "حزم المنتجات" [ref=e86] [cursor=pointer]
              - button "قواعد الشحن" [ref=e88] [cursor=pointer]
              - button "حجز المخزون" [ref=e90] [cursor=pointer]
              - button "قائمة التعبئة" [ref=e92] [cursor=pointer]
              - button "شحنة" [ref=e94] [cursor=pointer]
              - button "إذن التسليم" [ref=e96] [cursor=pointer]
              - button "فحوصات الجودة" [ref=e98] [cursor=pointer]
              - button "إذن استلام" [ref=e103] [cursor=pointer]
              - button "قيد مخزني" [ref=e105] [cursor=pointer]
              - button "نوع القيد المخزني" [ref=e107] [cursor=pointer]
              - button "حركة دفتر المخزون" [ref=e109] [cursor=pointer]
              - button "وحدة التخزين" [ref=e111] [cursor=pointer]
              - button "إعادة تقييم الأصناف" [ref=e113] [cursor=pointer]
              - button "مستند تكلفة الوصول" [ref=e115] [cursor=pointer]
              - button "تسوية المخزون" [ref=e117] [cursor=pointer]
              - button "الإعدادات" [ref=e119] [cursor=pointer]
          - button "الأصول" [ref=e122] [cursor=pointer]
          - button "زاتكا" [ref=e131] [cursor=pointer]
          - button "إدارة العملاء" [ref=e141] [cursor=pointer]
          - button "البيع" [ref=e150] [cursor=pointer]
          - button "نقطة البيع" [ref=e160] [cursor=pointer]
          - button "الشراء" [ref=e169] [cursor=pointer]
          - button "الحسابات" [ref=e178] [cursor=pointer]
        - button "تسجيل الخروج" [ref=e187] [cursor=pointer]
      - main [ref=e192]:
        - generic [ref=e193]:
          - heading "مرحباً Administrator !" [level=1] [ref=e194]
          - generic [ref=e195]:
            - generic [ref=e197] [cursor=pointer]:
              - paragraph [ref=e199]: AN
              - generic [ref=e200]:
                - generic [ref=e201]: Administrator
                - generic [ref=e202]: admin@example.com
            - generic [ref=e203]:
              - button "72 إشعارات غير مقروءة" [ref=e204] [cursor=pointer]
              - generic: "72"
            - combobox "ابحث عن الصفحات والأنواع..." [ref=e206]
        - generic [ref=e208]:
          - generic [ref=e210]:
            - button "رجوع" [ref=e211] [cursor=pointer]
            - heading "إضافة إذن تسليم" [level=2] [ref=e214]
          - generic [ref=e215]:
            - button "تحديث موقع الصنف" [ref=e216] [cursor=pointer]
            - button "جلب الأصناف من أمر البيع" [ref=e217] [cursor=pointer]
          - generic [ref=e218]:
            - generic [ref=e219]:
              - button "التفاصيل" [ref=e220] [cursor=pointer]
              - button "معلومات عامة" [ref=e221] [cursor=pointer]
              - button "مزيد من المعلومات" [ref=e222] [cursor=pointer]
            - generic [ref=e224]:
              - generic [ref=e225]:
                - button "المعلومات الأساسية" [expanded] [ref=e227] [cursor=pointer]
                - generic [ref=e232]:
                  - generic [ref=e233]:
                    - generic [ref=e234]:
                      - generic [ref=e235]: العميل *
                      - generic [ref=e237]:
                        - combobox "اختر العميل" [ref=e238]: PW Packing Customer
                        - button "Show popup" [ref=e239] [cursor=pointer]
                    - generic [ref=e242]:
                      - generic [ref=e243]: شركة *
                      - generic [ref=e245]:
                        - combobox "اختر الشركة" [ref=e246]: Ahmed Ebrahim CO.
                        - button "Show popup" [ref=e247] [cursor=pointer]
                    - generic [ref=e250]:
                      - generic [ref=e251]: السلسلة *
                      - generic [ref=e253]:
                        - combobox "اختر السلسلة" [ref=e254]: MAT-DN-.YYYY.-
                        - button "Show popup" [ref=e255] [cursor=pointer]
                    - generic [ref=e259]:
                      - generic [ref=e260]: تعديل تاريخ ووقت الترحيل
                      - generic [ref=e261]:
                        - checkbox [ref=e262]
                        - generic [ref=e263] [cursor=pointer]
                  - generic [ref=e264]:
                    - generic [ref=e265]:
                      - generic [ref=e266]: التاريخ
                      - generic [ref=e267]: 2026-12-02
                    - generic [ref=e269]:
                      - generic [ref=e270]: وقت الترحيل
                      - textbox [disabled] [ref=e272]: 11:28
                    - generic [ref=e273]:
                      - generic [ref=e274]: معدل من
                      - generic [ref=e275]: بلا
              - generic [ref=e278]:
                - button "العملة وقائمة الأسعار" [expanded] [ref=e280] [cursor=pointer]
                - generic [ref=e286]:
                  - generic [ref=e287]:
                    - generic [ref=e288]: العملة *
                    - generic [ref=e290]:
                      - combobox "اختر العملة" [ref=e291]: SAR
                      - button "Show popup" [ref=e292] [cursor=pointer]
                  - generic [ref=e295]:
                    - generic [ref=e296]: سعر الصرف
                    - textbox "أدخل سعر الصرف" [ref=e297]: "1"
                  - generic [ref=e298]:
                    - generic [ref=e299]: قائمة الأسعار *
                    - generic [ref=e301]:
                      - combobox "اختر قائمة الأسعار" [ref=e302]: Standard Selling
                      - button "Show popup" [ref=e303] [cursor=pointer]
                  - generic [ref=e306]:
                    - generic [ref=e307]: عملة قائمة الأسعار
                    - textbox "تلقائي" [ref=e308]: SAR
                  - generic [ref=e309]:
                    - generic [ref=e310]: سعر صرف قائمة الأسعار
                    - textbox "تلقائي" [ref=e311]: "1"
                  - generic [ref=e313]:
                    - generic [ref=e314]: تجاهل قاعدة التسعير
                    - generic [ref=e315]:
                      - checkbox [ref=e316]
                      - generic [ref=e317] [cursor=pointer]
              - button "إعدادات الانتقاء" [ref=e321] [cursor=pointer]
              - generic [ref=e327]:
                - generic [ref=e328]:
                  - heading "أصناف إذن التسليم" [level=3] [ref=e329]
                  - button "إضافة صف" [ref=e330] [cursor=pointer]
                - table [ref=e336]:
                  - rowgroup [ref=e337]:
                    - row [ref=e338]:
                      - columnheader [ref=e339]:
                        - generic [ref=e340] [cursor=pointer]
                      - columnheader "صنف" [ref=e341]:
                        - generic [ref=e342]: صنف *
                      - columnheader "المستودع" [ref=e343]:
                        - generic [ref=e344]: المستودع *
                      - columnheader "الكمية" [ref=e345]:
                        - generic [ref=e346]: الكمية *
                      - columnheader "الكمية (بوحدة قياس المخزون)" [ref=e347]
                      - columnheader "الكمية المنتقاة (بوحدة قياس المخزون)" [ref=e348]
                      - columnheader [ref=e349]:
                        - button "إعدادات الجدول" [ref=e350] [cursor=pointer]
                  - rowgroup [ref=e355]:
                    - row [ref=e356]:
                      - cell [ref=e357]:
                        - generic [ref=e358] [cursor=pointer]
                      - cell [ref=e359]:
                        - generic [ref=e361]:
                          - combobox "صنف" [ref=e362]: PW-PS-ITEM-A
                          - button "Show popup" [ref=e363] [cursor=pointer]
                      - cell [ref=e366]:
                        - generic [ref=e368]:
                          - combobox "المستودع" [disabled] [ref=e369]: Stores - E
                          - button "Show popup" [disabled] [ref=e370] [cursor=pointer]
                      - cell [ref=e373]:
                        - textbox "0" [ref=e374]: "2"
                      - cell [ref=e375]:
                        - textbox "تلقائي" [ref=e376]: "2"
                      - cell [ref=e377]:
                        - textbox "0" [disabled] [ref=e378]
                      - cell [ref=e379]:
                        - generic [ref=e380]:
                          - button "تعديل الصف" [ref=e381] [cursor=pointer]
                          - button "حذف" [ref=e386] [cursor=pointer]
                - generic [ref=e391]:
                  - generic [ref=e392]: الكمية الإجمالية
                  - textbox "تلقائي" [ref=e393]: "2"
              - button "إجماليات الأصناف" [ref=e397] [cursor=pointer]
              - generic [ref=e403]:
                - button "الضرائب والرسوم" [expanded] [ref=e405] [cursor=pointer]
                - generic [ref=e410]:
                  - generic [ref=e411]:
                    - generic [ref=e412]:
                      - generic [ref=e413]: فئة الضريبة
                      - generic [ref=e415]:
                        - combobox "اختر فئة الضريبة" [ref=e416]
                        - button "Show popup" [ref=e417] [cursor=pointer]
                    - generic [ref=e420]:
                      - generic [ref=e421]: قاعدة الشحن
                      - generic [ref=e423]:
                        - combobox "اختر قاعدة الشحن" [ref=e424]
                        - button "Show popup" [ref=e425] [cursor=pointer]
                    - generic [ref=e428]:
                      - generic [ref=e429]: مصطلح التجارة الدولية
                      - generic [ref=e431]:
                        - combobox "اختر مصطلح التجارة الدولية" [ref=e432]
                        - button "Show popup" [ref=e433] [cursor=pointer]
                  - generic [ref=e436]:
                    - generic [ref=e437]:
                      - heading "الضرائب والرسوم على المبيعات" [level=3] [ref=e438]
                      - button "إضافة ضريبة" [ref=e439] [cursor=pointer]
                    - generic [ref=e446]:
                      - generic [ref=e452]: لم تتم إضافة ضرائب بعد
                      - generic [ref=e453]: أضف ضرائب إلى إذن التسليم هذا.
                    - generic [ref=e454]:
                      - generic [ref=e455]:
                        - generic [ref=e456]: إجمالي الضرائب والرسوم (بعملة الشركة)
                        - textbox "تلقائي" [ref=e457]
                      - generic [ref=e458]:
                        - generic [ref=e459]: إجمالي الضرائب والرسوم (بالعملة)
                        - textbox "تلقائي" [ref=e460]
              - generic [ref=e462]:
                - generic [ref=e463]:
                  - heading "الإجماليات (العملة)" [level=3] [ref=e465]
                  - generic [ref=e466]:
                    - generic [ref=e467]:
                      - generic [ref=e468]: الإجمالي الكلي (العملة)
                      - textbox "تلقائي" [ref=e469]
                    - generic [ref=e470]:
                      - generic [ref=e471]: تسوية التقريب (العملة)
                      - textbox "تلقائي" [ref=e472]
                    - generic [ref=e473]:
                      - generic [ref=e474]: الإجمالي بعد التقريب (العملة)
                      - textbox "تلقائي" [ref=e475]
                - generic [ref=e476]:
                  - heading "الإجماليات (العملة الأساسية للشركة)" [level=3] [ref=e478]
                  - generic [ref=e479]:
                    - generic [ref=e480]:
                      - generic [ref=e481]: الإجمالي الكلي (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e482]
                    - generic [ref=e483]:
                      - generic [ref=e484]: تسوية التقريب (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e485]
                    - generic [ref=e486]:
                      - generic [ref=e487]: الإجمالي بعد التقريب (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e488]
                - generic [ref=e489]:
                  - heading "الخصم الإضافي" [level=3] [ref=e491]
                  - generic [ref=e492]:
                    - generic [ref=e493]:
                      - generic [ref=e494]: تطبيق الخصم الإضافي على
                      - generic [ref=e496]:
                        - combobox "اختيار" [ref=e497]
                        - button "Show popup" [ref=e498] [cursor=pointer]
                    - generic [ref=e501]:
                      - generic [ref=e502]: نسبة الخصم الإضافي
                      - textbox "0" [ref=e503]
                    - generic [ref=e504]:
                      - generic [ref=e505]: مبلغ الخصم الإضافي (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e506]
                    - generic [ref=e507]:
                      - generic [ref=e508]: مبلغ الخصم الإضافي (العملة)
                      - textbox "0" [ref=e509]
            - generic [ref=e512]:
              - button "إلغاء" [ref=e513] [cursor=pointer]
              - button "حفظ" [ref=e514] [cursor=pointer]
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
      |                                                       ^ Error: DNA-255 Cost Center and Project lists exist 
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