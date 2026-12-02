# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dn-editrow.spec.ts >> R5 change and delete the item of an added row (sheet row 19)
- Location: Shamel\dn-editrow.spec.ts:84:5

# Error details

```
Error: ER-19 The item of a row can be changed from the popup and the table follows locked=false ["صنف=PW-PS-ITEM-A","المستودع=Stores - E","0=2","تلقائي=2","0="]

expect(received).toBeTruthy()

Received: false
```

```
Error: ER-20 A selected row can be deleted delete button=0 rows left=1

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
                        - combobox "اختر العميل" [ref=e238]
                        - button "Show popup" [ref=e239] [cursor=pointer]
                    - generic [ref=e242]:
                      - generic [ref=e243]: شركة *
                      - generic [ref=e245]:
                        - combobox "اختر الشركة" [ref=e246]: Ahmed Ebrahim CO.
                        - button "Show popup" [ref=e247] [cursor=pointer]
                    - generic [ref=e250]:
                      - generic [ref=e251]: السلسلة *
                      - generic [ref=e253]:
                        - combobox "اختر السلسلة" [ref=e254]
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
                      - textbox [disabled] [ref=e272]: 11:10
                    - generic [ref=e273]:
                      - generic [ref=e274]: معدل من
                      - generic [ref=e275]: بلا
              - button "العملة وقائمة الأسعار" [ref=e280] [cursor=pointer]
              - button "إعدادات الانتقاء" [ref=e288] [cursor=pointer]
              - generic [ref=e294]:
                - generic [ref=e295]:
                  - heading "أصناف إذن التسليم" [level=3] [ref=e296]
                  - button "إضافة صف" [ref=e297] [cursor=pointer]
                - table [ref=e303]:
                  - rowgroup [ref=e304]:
                    - row [ref=e305]:
                      - columnheader [ref=e306]:
                        - generic [ref=e307] [cursor=pointer]
                      - columnheader "صنف" [ref=e310]:
                        - generic [ref=e311]: صنف *
                      - columnheader "المستودع" [ref=e312]:
                        - generic [ref=e313]: المستودع *
                      - columnheader "الكمية" [ref=e314]:
                        - generic [ref=e315]: الكمية *
                      - columnheader "الكمية (بوحدة قياس المخزون)" [ref=e316]
                      - columnheader "الكمية المنتقاة (بوحدة قياس المخزون)" [ref=e317]
                      - columnheader [ref=e318]:
                        - button "إعدادات الجدول" [ref=e319] [cursor=pointer]
                  - rowgroup [ref=e324]:
                    - row [ref=e325]:
                      - cell [ref=e326]:
                        - generic [ref=e327] [cursor=pointer]
                      - cell [ref=e330]:
                        - generic [ref=e332]:
                          - combobox "صنف" [ref=e333]: PW-PS-ITEM-A
                          - button "Show popup" [ref=e334] [cursor=pointer]
                      - cell [ref=e337]:
                        - generic [ref=e339]:
                          - combobox "المستودع" [disabled] [ref=e340]: Stores - E
                          - button "Show popup" [disabled] [ref=e341] [cursor=pointer]
                      - cell [ref=e344]:
                        - textbox "0" [ref=e345]: "2"
                      - cell [ref=e346]:
                        - textbox "تلقائي" [ref=e347]: "2"
                      - cell [ref=e348]:
                        - textbox "0" [disabled] [ref=e349]
                      - cell [ref=e350]:
                        - generic [ref=e351]:
                          - button "تعديل الصف" [ref=e352] [cursor=pointer]
                          - button "حذف" [ref=e357] [cursor=pointer]
                - generic [ref=e362]:
                  - generic [ref=e363]: الكمية الإجمالية
                  - textbox "تلقائي" [ref=e364]: "2"
              - button "إجماليات الأصناف" [ref=e368] [cursor=pointer]
              - generic [ref=e374]:
                - button "الضرائب والرسوم" [expanded] [ref=e376] [cursor=pointer]
                - generic [ref=e381]:
                  - generic [ref=e382]:
                    - generic [ref=e383]:
                      - generic [ref=e384]: فئة الضريبة
                      - generic [ref=e386]:
                        - combobox "اختر فئة الضريبة" [ref=e387]
                        - button "Show popup" [ref=e388] [cursor=pointer]
                    - generic [ref=e391]:
                      - generic [ref=e392]: قاعدة الشحن
                      - generic [ref=e394]:
                        - combobox "اختر قاعدة الشحن" [ref=e395]
                        - button "Show popup" [ref=e396] [cursor=pointer]
                    - generic [ref=e399]:
                      - generic [ref=e400]: مصطلح التجارة الدولية
                      - generic [ref=e402]:
                        - combobox "اختر مصطلح التجارة الدولية" [ref=e403]
                        - button "Show popup" [ref=e404] [cursor=pointer]
                  - generic [ref=e407]:
                    - generic [ref=e408]:
                      - heading "الضرائب والرسوم على المبيعات" [level=3] [ref=e409]
                      - button "إضافة ضريبة" [ref=e410] [cursor=pointer]
                    - generic [ref=e417]:
                      - generic [ref=e423]: لم تتم إضافة ضرائب بعد
                      - generic [ref=e424]: أضف ضرائب إلى إذن التسليم هذا.
                    - generic [ref=e425]:
                      - generic [ref=e426]:
                        - generic [ref=e427]: إجمالي الضرائب والرسوم (بعملة الشركة)
                        - textbox "تلقائي" [ref=e428]
                      - generic [ref=e429]:
                        - generic [ref=e430]: إجمالي الضرائب والرسوم (بالعملة)
                        - textbox "تلقائي" [ref=e431]
              - generic [ref=e433]:
                - generic [ref=e434]:
                  - heading "الإجماليات (العملة)" [level=3] [ref=e436]
                  - generic [ref=e437]:
                    - generic [ref=e438]:
                      - generic [ref=e439]: الإجمالي الكلي (العملة)
                      - textbox "تلقائي" [ref=e440]
                    - generic [ref=e441]:
                      - generic [ref=e442]: تسوية التقريب (العملة)
                      - textbox "تلقائي" [ref=e443]
                    - generic [ref=e444]:
                      - generic [ref=e445]: الإجمالي بعد التقريب (العملة)
                      - textbox "تلقائي" [ref=e446]
                - generic [ref=e447]:
                  - heading "الإجماليات (العملة الأساسية للشركة)" [level=3] [ref=e449]
                  - generic [ref=e450]:
                    - generic [ref=e451]:
                      - generic [ref=e452]: الإجمالي الكلي (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e453]
                    - generic [ref=e454]:
                      - generic [ref=e455]: تسوية التقريب (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e456]
                    - generic [ref=e457]:
                      - generic [ref=e458]: الإجمالي بعد التقريب (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e459]
                - generic [ref=e460]:
                  - heading "الخصم الإضافي" [level=3] [ref=e462]
                  - generic [ref=e463]:
                    - generic [ref=e464]:
                      - generic [ref=e465]: تطبيق الخصم الإضافي على
                      - generic [ref=e467]:
                        - combobox "اختيار" [ref=e468]
                        - button "Show popup" [ref=e469] [cursor=pointer]
                    - generic [ref=e472]:
                      - generic [ref=e473]: نسبة الخصم الإضافي
                      - textbox "0" [ref=e474]
                    - generic [ref=e475]:
                      - generic [ref=e476]: مبلغ الخصم الإضافي (العملة الأساسية للشركة)
                      - textbox "تلقائي" [ref=e477]
                    - generic [ref=e478]:
                      - generic [ref=e479]: مبلغ الخصم الإضافي (العملة)
                      - textbox "0" [ref=e480]
            - generic [ref=e483]:
              - button "إلغاء" [ref=e484] [cursor=pointer]
              - button "حفظ" [ref=e485] [cursor=pointer]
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
      |                                                       ^ Error: ER-20 A selected row can be deleted delete button=0 rows left=1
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