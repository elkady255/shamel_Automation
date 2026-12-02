# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dn-general.spec.ts >> G4 More Info tab (TC-DNM-001..051)
- Location: Shamel\dn-general.spec.ts:104:5

# Error details

```
Error: DNM-004 Status label is shown in Arabic (مسودة) in the Arabic interface shows "Draft" (the details screen and the list show Arabic statuses)

expect(received).toBeTruthy()

Received: false
```

```
Error: DNM-006 Transporter offers only suppliers marked as transporters 18 offered, 0 real transporters; first: 1 | 5 | ahmed ebrahim

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - banner
    - generic [ref=e4]:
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
                  - heading "الحالة" [level=3] [ref=e226]
                  - generic [ref=e228]:
                    - generic [ref=e229]: الحالة
                    - textbox "تلقائي" [ref=e230]: Draft
                - generic [ref=e232]:
                  - heading "بيانات الناقل" [level=3] [ref=e233]
                  - generic [ref=e234]:
                    - generic [ref=e235]:
                      - generic [ref=e236]: الناقل
                      - generic [ref=e238]:
                        - combobox "اختر الناقل" [ref=e239]
                        - button "Show popup" [ref=e240] [cursor=pointer]
                    - generic [ref=e243]:
                      - generic [ref=e244]: رقم إيصال الناقل
                      - textbox "أدخل رقم الإيصال" [ref=e245]: AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
                    - generic [ref=e246]:
                      - generic [ref=e247]: رحلة التوصيل
                      - generic [ref=e249]:
                        - combobox "اختر رحلة التوصيل" [ref=e250]
                        - button "Show popup" [ref=e251] [cursor=pointer]
                    - generic [ref=e254]:
                      - generic [ref=e255]: السائق
                      - generic [ref=e257]:
                        - combobox "اختر السائق" [ref=e258]
                        - button "Show popup" [ref=e259] [cursor=pointer]
                    - generic [ref=e262]:
                      - generic [ref=e263]: تاريخ إيصال الناقل
                      - textbox "اختر التاريخ" [ref=e266] [cursor=pointer]
                    - generic [ref=e267]:
                      - generic [ref=e268]: رقم المركبة
                      - textbox "أدخل رقم المركبة" [ref=e269]: AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
                    - generic [ref=e270]:
                      - generic [ref=e271]: اسم السائق
                      - textbox "أدخل اسم السائق" [ref=e272]: AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
                - generic [ref=e274]:
                  - heading "تفاصيل أمر شراء العميل" [level=3] [ref=e275]
                  - generic [ref=e277]:
                    - generic [ref=e278]: تاريخ أمر شراء العميل
                    - textbox "اختر التاريخ" [ref=e281] [cursor=pointer]
                  - generic [ref=e282]:
                    - generic [ref=e283]: رقم أمر شراء العميل
                    - textbox "أدخل رقم أمر شراء العميل" [ref=e284]: AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
                    - generic [ref=e285]: 500/500
                - generic [ref=e287]:
                  - heading "إعدادات الطباعة" [level=3] [ref=e288]
                  - generic [ref=e289]:
                    - generic [ref=e290]:
                      - generic [ref=e291]: رأس الصفحة
                      - generic [ref=e293]:
                        - combobox "اختر الترويسة" [expanded] [active] [ref=e294]
                        - button "Show popup" [expanded] [ref=e295] [cursor=pointer]
                    - generic [ref=e298]:
                      - generic [ref=e299]: اللغة
                      - textbox "تلقائي" [ref=e300]
                    - generic [ref=e302]:
                      - generic [ref=e303]: الطباعة بدون المبلغ
                      - generic [ref=e304]:
                        - checkbox [ref=e305]
                        - generic [ref=e306] [cursor=pointer]
                    - generic [ref=e308]:
                      - generic [ref=e309]: تجميع الأصناف المتشابهة
                      - generic [ref=e310]:
                        - checkbox [ref=e311]
                        - generic [ref=e312] [cursor=pointer]
                - generic [ref=e314]:
                  - heading "تحليلات UTM" [level=3] [ref=e315]
                  - generic [ref=e317]:
                    - generic [ref=e318]: المصدر
                    - generic [ref=e320]:
                      - combobox "اختر المصدر" [ref=e321]
                      - button "Show popup" [ref=e322] [cursor=pointer]
              - generic [ref=e327]:
                - button "إلغاء" [ref=e328] [cursor=pointer]
                - button "حفظ" [ref=e329] [cursor=pointer]
      - listbox [ref=e330]:
        - option "Basma" [ref=e331] [cursor=pointer]
        - option "Fadaa" [ref=e332] [cursor=pointer]
        - option "Infugram" [ref=e333] [cursor=pointer]
        - option "Mardoud" [ref=e334] [cursor=pointer]
        - option "Mashourr" [ref=e335] [cursor=pointer]
        - option "Rawnaq" [ref=e336] [cursor=pointer]
        - option "Rihal" [ref=e337] [cursor=pointer]
        - option "Sada" [ref=e338] [cursor=pointer]
        - option "Sahm" [ref=e339] [cursor=pointer]
        - option "Shark" [ref=e340] [cursor=pointer]
        - option "Sumoue" [ref=e341] [cursor=pointer]
        - option "Tak" [ref=e342] [cursor=pointer]
        - option "Talab" [ref=e343] [cursor=pointer]
        - option "Tatheer gulf" [ref=e344] [cursor=pointer]
        - option "Test" [ref=e345] [cursor=pointer]
        - option "tests" [ref=e346] [cursor=pointer]
        - option "Transition" [ref=e347] [cursor=pointer]
        - option "Warrqa" [ref=e348] [cursor=pointer]
        - option "Youlious" [ref=e349] [cursor=pointer]
        - option "Zakham" [ref=e350] [cursor=pointer]
        - generic [ref=e351]: إضافة جديد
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
      |                                                       ^ Error: DNM-006 Transporter offers only suppliers marked as transporters 18 offered, 0 real transporters; first: 1 | 5 | ahmed ebrahim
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