# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cust-add.spec.ts >> F8 customer form opened from a Lead (not saved)
- Location: Shamel\cust-add.spec.ts:255:7

# Error details

```
Error: F8-3 Lead: Organization fetched and read-only {"shown":true,"locked":false,"value":""}

expect(received).toBeTruthy()

Received: false
```

```
Error: F8-4 Lead: Closing Date is read-only and fetched from the lead {"shown":true,"locked":false,"value":""}

expect(received).toBeTruthy()

Received: false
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
        - generic [ref=e80]:
          - button "إدارة العملاء" [expanded] [ref=e81] [cursor=pointer]
          - generic [ref=e89]:
            - button "العملاء المحتملون" [ref=e90] [cursor=pointer]
            - button "مصادر العملاء المحتملين" [ref=e92] [cursor=pointer]
            - button "المؤسسات" [ref=e94] [cursor=pointer]
            - button "الفرص" [ref=e96] [cursor=pointer]
            - button "أسباب فقدان الفرص" [ref=e98] [cursor=pointer]
            - button "مسارات المبيعات" [ref=e100] [cursor=pointer]
            - button "الإعدادات" [ref=e102] [cursor=pointer]
        - button "البيع" [ref=e105] [cursor=pointer]
        - button "نقطة البيع" [ref=e115] [cursor=pointer]
        - button "الشراء" [ref=e124] [cursor=pointer]
        - generic [ref=e132]:
          - button "الحسابات" [expanded] [ref=e133] [cursor=pointer]
          - generic [ref=e141]:
            - button "الحسابات" [ref=e142] [cursor=pointer]
            - button "فئات الضرائب" [ref=e144] [cursor=pointer]
            - button "قوالب ضرائب الأصناف" [ref=e146] [cursor=pointer]
            - button "طرق الدفع" [ref=e148] [cursor=pointer]
            - button "قوالب شروط الدفع" [ref=e150] [cursor=pointer]
            - button "شروط الدفع" [ref=e152] [cursor=pointer]
            - button "البنوك" [ref=e154] [cursor=pointer]
            - button "الحسابات البنكية" [ref=e156] [cursor=pointer]
            - button "أنواع الحسابات البنكية" [ref=e158] [cursor=pointer]
            - button "تسوية الدفعات" [ref=e160] [cursor=pointer]
            - button "قيود الدفع" [ref=e162] [cursor=pointer]
            - button "قيود اليومية" [ref=e164] [cursor=pointer]
            - button "العملات" [ref=e166] [cursor=pointer]
            - button "السنوات المالية" [ref=e168] [cursor=pointer]
            - button "مراكز التكلفة" [ref=e170] [cursor=pointer]
            - button "عمليات صرف العملات" [ref=e172] [cursor=pointer]
            - button "الدفاتر المالية" [ref=e174] [cursor=pointer]
            - button "الميزانيات" [ref=e176] [cursor=pointer]
            - button "تخصيصات مراكز التكلفة" [ref=e178] [cursor=pointer]
            - button "الفترات المحاسبية" [ref=e180] [cursor=pointer]
            - button "دليل الحسابات" [ref=e182] [cursor=pointer]
            - button "إلغاء تسوية الدفعات" [ref=e184] [cursor=pointer]
            - button "إعادة تقييم أسعار الصرف" [ref=e186] [cursor=pointer]
            - button "سندات إقفال الفترات" [ref=e188] [cursor=pointer]
            - button "فئات حجز الضرائب" [ref=e190] [cursor=pointer]
            - button "مجموعات حجز الضرائب" [ref=e192] [cursor=pointer]
            - button "فواتير المبيعات" [ref=e194] [cursor=pointer]
            - button "فواتير الشراء" [ref=e196] [cursor=pointer]
            - button "العملاء" [ref=e198] [cursor=pointer]
            - button "الإعدادات" [ref=e200] [cursor=pointer]
      - button "تسجيل الخروج" [ref=e203] [cursor=pointer]
    - main [ref=e208]:
      - generic [ref=e209]:
        - heading "مرحباً Administrator !" [level=1] [ref=e210]
        - generic [ref=e211]:
          - generic [ref=e213] [cursor=pointer]:
            - paragraph [ref=e215]: AN
            - generic [ref=e216]:
              - generic [ref=e217]: Administrator
              - generic [ref=e218]: admin@example.com
          - generic [ref=e219]:
            - button "73 إشعارات غير مقروءة" [ref=e220] [cursor=pointer]
            - generic: "73"
          - combobox "ابحث عن الصفحات والأنواع..." [ref=e222]
      - generic [ref=e224]:
        - generic [ref=e226]:
          - button "رجوع" [ref=e227] [cursor=pointer]
          - heading "إضافة عميل" [level=2] [ref=e230]
        - generic [ref=e231]:
          - generic [ref=e233]:
            - generic [ref=e234]:
              - button "المعلومات الأساسية" [expanded] [ref=e236] [cursor=pointer]
              - generic [ref=e242]:
                - generic [ref=e243]:
                  - generic [ref=e244]: السلسلة*
                  - generic [ref=e246]:
                    - combobox "اختيار" [ref=e247]: CU-.YYYY.-
                    - button "Show popup" [ref=e248] [cursor=pointer]
                - generic [ref=e251]:
                  - generic [ref=e252]: اسم العميل*
                  - textbox "أدخل اسم العميل" [ref=e253]: ahmed hatem
                - generic [ref=e254]:
                  - generic [ref=e255]: مجموعة العملاء*
                  - generic [ref=e257]:
                    - combobox "ابحث واختر" [ref=e258]: Individual
                    - button "Show popup" [ref=e259] [cursor=pointer]
                - generic [ref=e262]:
                  - generic [ref=e263]: مصدر العميل*
                  - generic [ref=e264]: Cold
                - generic [ref=e265]:
                  - generic [ref=e266]: الكيان*
                  - generic [ref=e267]: مؤسسة
                - generic [ref=e268]:
                  - generic [ref=e269]: المؤسسة*
                  - generic [ref=e271]:
                    - combobox "ابحث واختر" [ref=e272]
                    - button "Show popup" [ref=e273] [cursor=pointer]
                - generic [ref=e276]:
                  - generic [ref=e277]: تاريخ الإغلاق*
                  - textbox "اختر التاريخ" [ref=e280] [cursor=pointer]
                - generic [ref=e281]:
                  - generic [ref=e282]: المنطقة الجغرافية
                  - generic [ref=e284]:
                    - combobox "ابحث واختر" [ref=e285]: KSA
                    - button "Show popup" [ref=e286] [cursor=pointer]
                - generic [ref=e289]:
                  - generic [ref=e290]: الجنس*
                  - generic [ref=e292]:
                    - combobox "اختيار" [ref=e293]: ذكر
                    - button "Show popup" [ref=e294] [cursor=pointer]
                - generic [ref=e297]:
                  - generic [ref=e298]: مدير الحساب
                  - generic [ref=e300]:
                    - combobox "ابحث واختر" [ref=e301]
                    - button "Show popup" [ref=e302] [cursor=pointer]
                - generic [ref=e305]:
                  - generic [ref=e306]: شريحة السوق
                  - generic [ref=e308]:
                    - combobox "ابحث واختر" [ref=e309]
                    - button "Show popup" [ref=e310] [cursor=pointer]
                - generic [ref=e313]:
                  - generic [ref=e314]: القطاع
                  - generic [ref=e316]:
                    - combobox "ابحث واختر" [ref=e317]
                    - button "Show popup" [ref=e318] [cursor=pointer]
                - generic [ref=e321]:
                  - generic [ref=e322]: الموقع الإلكتروني
                  - textbox "https://www.example.com" [ref=e323]
                - generic [ref=e324]:
                  - generic [ref=e325]: تفاصيل إضافية
                  - textbox "أدخل تفاصيل إضافية" [ref=e326]
            - generic [ref=e327]:
              - button "معلومات المنشأ" [expanded] [ref=e329] [cursor=pointer]
              - generic [ref=e336]:
                - generic [ref=e337]: الشركة*
                - generic [ref=e339]:
                  - combobox "ابحث واختر" [ref=e340]: Sadaa - صدي
                  - button "Show popup" [ref=e341] [cursor=pointer]
            - generic [ref=e344]:
              - button "أرقام الموردين" [expanded] [ref=e346] [cursor=pointer]
              - generic [ref=e352]:
                - generic [ref=e353]:
                  - heading "سجل أرقام الموردين" [level=4] [ref=e354]
                  - button "إضافة رقم" [ref=e355] [cursor=pointer]
                - generic [ref=e361]:
                  - generic [ref=e367]: لا توجد أرقام موردين حتى الآن
                  - generic [ref=e368]: أضف الرقم الذي يستخدمه هذا العميل لكل شركة من شركاتك.
          - button "حفظ" [disabled] [ref=e371]
  - contentinfo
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
      |                                                       ^ Error: F8-4 Lead: Closing Date is read-only and fetched from the lead {"shown":true,"locked":false,"value":""}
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