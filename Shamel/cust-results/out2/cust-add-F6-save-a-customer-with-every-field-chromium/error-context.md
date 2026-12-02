# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cust-add.spec.ts >> F6 save a customer with every field
- Location: Shamel\cust-add.spec.ts:156:5

# Error details

```
Error: F6-1 Saving all fields succeeds and opens the customer calls=1 http=200 errors=[]   https://test.hr.azzrk.com/desk/shamel#/customers/new

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - banner
  - generic [ref=f2e6]:
    - complementary [ref=f2e7]:
      - generic [ref=f2e8]:
        - img "شعار القائمة الجانبية" [ref=f2e9] [cursor=pointer]
        - img "الشعار" [ref=f2e11]
      - navigation [ref=f2e12]:
        - button "نظرة عامة" [ref=f2e13] [cursor=pointer]
        - button "تقارير" [ref=f2e18] [cursor=pointer]
        - button "البيانات الأساسية" [ref=f2e29] [cursor=pointer]
        - button "البيانات" [ref=f2e38] [cursor=pointer]
        - button "المخزون" [ref=f2e50] [cursor=pointer]
        - button "الأصول" [ref=f2e62] [cursor=pointer]
        - button "زاتكا" [ref=f2e71] [cursor=pointer]
        - button "إدارة العملاء" [ref=f2e81] [cursor=pointer]
        - button "البيع" [ref=f2e90] [cursor=pointer]
        - button "نقطة البيع" [ref=f2e100] [cursor=pointer]
        - button "الشراء" [ref=f2e109] [cursor=pointer]
        - generic [ref=f2e117]:
          - button "الحسابات" [expanded] [ref=f2e118] [cursor=pointer]
          - generic [ref=f2e126]:
            - button "الحسابات" [ref=f2e127] [cursor=pointer]
            - button "فئات الضرائب" [ref=f2e129] [cursor=pointer]
            - button "قوالب ضرائب الأصناف" [ref=f2e131] [cursor=pointer]
            - button "طرق الدفع" [ref=f2e133] [cursor=pointer]
            - button "قوالب شروط الدفع" [ref=f2e135] [cursor=pointer]
            - button "شروط الدفع" [ref=f2e137] [cursor=pointer]
            - button "البنوك" [ref=f2e139] [cursor=pointer]
            - button "الحسابات البنكية" [ref=f2e141] [cursor=pointer]
            - button "أنواع الحسابات البنكية" [ref=f2e143] [cursor=pointer]
            - button "تسوية الدفعات" [ref=f2e145] [cursor=pointer]
            - button "قيود الدفع" [ref=f2e147] [cursor=pointer]
            - button "قيود اليومية" [ref=f2e149] [cursor=pointer]
            - button "العملات" [ref=f2e151] [cursor=pointer]
            - button "السنوات المالية" [ref=f2e153] [cursor=pointer]
            - button "مراكز التكلفة" [ref=f2e155] [cursor=pointer]
            - button "عمليات صرف العملات" [ref=f2e157] [cursor=pointer]
            - button "الدفاتر المالية" [ref=f2e159] [cursor=pointer]
            - button "الميزانيات" [ref=f2e161] [cursor=pointer]
            - button "تخصيصات مراكز التكلفة" [ref=f2e163] [cursor=pointer]
            - button "الفترات المحاسبية" [ref=f2e165] [cursor=pointer]
            - button "دليل الحسابات" [ref=f2e167] [cursor=pointer]
            - button "إلغاء تسوية الدفعات" [ref=f2e169] [cursor=pointer]
            - button "إعادة تقييم أسعار الصرف" [ref=f2e171] [cursor=pointer]
            - button "سندات إقفال الفترات" [ref=f2e173] [cursor=pointer]
            - button "فئات حجز الضرائب" [ref=f2e175] [cursor=pointer]
            - button "مجموعات حجز الضرائب" [ref=f2e177] [cursor=pointer]
            - button "فواتير المبيعات" [ref=f2e179] [cursor=pointer]
            - button "فواتير الشراء" [ref=f2e181] [cursor=pointer]
            - button "العملاء" [ref=f2e183] [cursor=pointer]
            - button "الإعدادات" [ref=f2e185] [cursor=pointer]
      - button "تسجيل الخروج" [ref=f2e188] [cursor=pointer]
    - main [ref=f2e193]:
      - generic [ref=f2e194]:
        - heading "مرحباً Administrator !" [level=1] [ref=f2e195]
        - generic [ref=f2e196]:
          - generic [ref=f2e198] [cursor=pointer]:
            - paragraph [ref=f2e200]: AN
            - generic [ref=f2e201]:
              - generic [ref=f2e202]: Administrator
              - generic [ref=f2e203]: admin@example.com
          - generic [ref=f2e204]:
            - button "73 إشعارات غير مقروءة" [ref=f2e205] [cursor=pointer]
            - generic: "73"
          - combobox "ابحث عن الصفحات والأنواع..." [ref=f2e207]
      - generic [ref=f2e209]:
        - generic [ref=f2e210]:
          - button "رجوع" [ref=f2e211] [cursor=pointer]
          - heading "العملاء" [level=2] [ref=f2e214]
        - generic [ref=f2e216]:
          - generic [ref=f2e217]:
            - generic [ref=f2e218]:
              - heading "العملاء" [level=2] [ref=f2e219]
              - button [ref=f2e220] [cursor=pointer]
            - generic [ref=f2e224]:
              - searchbox "البحث باستخدام ID" [ref=f2e226]
              - generic [ref=f2e227]:
                - paragraph [ref=f2e235] [cursor=pointer]: كل الفلاتر
                - paragraph [ref=f2e245] [cursor=pointer]: الفلاتر المحفوظه
                - paragraph [ref=f2e254] [cursor=pointer]: إنشاء فلتر
                - generic [ref=f2e259] [cursor=pointer]:
                  - button "اتجاه الترتيب" [ref=f2e260]
                  - button "آخر التحديثات" [ref=f2e264]
                - generic [ref=f2e269]:
                  - generic [ref=f2e271] [cursor=pointer]
                  - generic [ref=f2e277] [cursor=pointer]
          - table [ref=f2e282]:
            - rowgroup [ref=f2e283]:
              - row [ref=f2e284]:
                - columnheader [ref=f2e285]:
                  - checkbox [ref=f2e286] [cursor=pointer]
                - columnheader "رقم المعرف" [ref=f2e287]
                - columnheader "الاسم" [ref=f2e288]
                - columnheader "الكيان" [ref=f2e289]
                - columnheader "النطاق" [ref=f2e290]
                - columnheader "آخر شراء" [ref=f2e291]
                - columnheader "مجموعة العملاء" [ref=f2e292]
            - rowgroup [ref=f2e293]:
              - row [ref=f2e294]:
                - cell [ref=f2e295] [cursor=pointer]:
                  - checkbox [ref=f2e296]
                - 'cell "QA-CUS Full 9483575 #1" [ref=f2e297] [cursor=pointer]'
                - 'cell "QA-CUS Full 9483575 #1" [ref=f2e298] [cursor=pointer]'
                - cell "مؤسسة" [ref=f2e299] [cursor=pointer]
                - cell "KSA" [ref=f2e300] [cursor=pointer]
                - cell [ref=f2e301] [cursor=pointer]
                - cell "Individual" [ref=f2e302] [cursor=pointer]
              - row [ref=f2e303]:
                - cell [ref=f2e304] [cursor=pointer]:
                  - checkbox [ref=f2e305]
                - cell "عميل جديد تيست" [ref=f2e306] [cursor=pointer]
                - cell "عميل جديد" [ref=f2e307] [cursor=pointer]
                - cell "فرد" [ref=f2e308] [cursor=pointer]
                - cell "Egypt" [ref=f2e309] [cursor=pointer]
                - cell [ref=f2e310] [cursor=pointer]
                - cell "Individual" [ref=f2e311] [cursor=pointer]
              - row [ref=f2e312]:
                - cell [ref=f2e313] [cursor=pointer]:
                  - checkbox [ref=f2e314]
                - cell "QA-CUS Popup 9483575" [ref=f2e315] [cursor=pointer]
                - cell "QA-CUS Popup 9483575" [ref=f2e316] [cursor=pointer]
                - cell "فرد" [ref=f2e317] [cursor=pointer]
                - cell "KSA" [ref=f2e318] [cursor=pointer]
                - cell [ref=f2e319] [cursor=pointer]
                - cell "Individual" [ref=f2e320] [cursor=pointer]
              - row [ref=f2e321]:
                - cell [ref=f2e322] [cursor=pointer]:
                  - checkbox [ref=f2e323]
                - cell "QA-SRC Popup 9483575" [ref=f2e324] [cursor=pointer]
                - cell "QA-SRC Popup 9483575" [ref=f2e325] [cursor=pointer]
                - cell "فرد" [ref=f2e326] [cursor=pointer]
                - cell "KSA" [ref=f2e327] [cursor=pointer]
                - cell [ref=f2e328] [cursor=pointer]
                - cell "Individual" [ref=f2e329] [cursor=pointer]
              - row [ref=f2e330]:
                - cell [ref=f2e331] [cursor=pointer]:
                  - checkbox [ref=f2e332]
                - cell "QA-SRC Manual 9483575" [ref=f2e333] [cursor=pointer]
                - cell "QA-SRC Manual 9483575" [ref=f2e334] [cursor=pointer]
                - cell "فرد" [ref=f2e335] [cursor=pointer]
                - cell "KSA" [ref=f2e336] [cursor=pointer]
                - cell [ref=f2e337] [cursor=pointer]
                - cell "Individual" [ref=f2e338] [cursor=pointer]
              - row [ref=f2e339]:
                - cell [ref=f2e340] [cursor=pointer]:
                  - checkbox [ref=f2e341]
                - cell "QA-SRC Opp Customer 9483575" [ref=f2e342] [cursor=pointer]
                - cell "QA-SRC Opp Customer 9483575" [ref=f2e343] [cursor=pointer]
                - cell "فرد" [ref=f2e344] [cursor=pointer]
                - cell "KSA" [ref=f2e345] [cursor=pointer]
                - cell [ref=f2e346] [cursor=pointer]
                - cell "Individual" [ref=f2e347] [cursor=pointer]
              - row [ref=f2e348]:
                - cell [ref=f2e349] [cursor=pointer]:
                  - checkbox [ref=f2e350]
                - cell "QA-SRC Lead 9483575" [ref=f2e351] [cursor=pointer]
                - cell "QA-SRC Lead 9483575" [ref=f2e352] [cursor=pointer]
                - cell "فرد" [ref=f2e353] [cursor=pointer]
                - cell "KSA" [ref=f2e354] [cursor=pointer]
                - cell [ref=f2e355] [cursor=pointer]
                - cell "Individual" [ref=f2e356] [cursor=pointer]
              - row [ref=f2e357]:
                - cell [ref=f2e358] [cursor=pointer]:
                  - checkbox [ref=f2e359]
                - cell "QA-PE Cust 11261152" [ref=f2e360] [cursor=pointer]
                - cell "QA-PE Cust 11261152" [ref=f2e361] [cursor=pointer]
                - cell "فرد" [ref=f2e362] [cursor=pointer]
                - cell "KSA" [ref=f2e363] [cursor=pointer]
                - cell "23-11-2026" [ref=f2e364] [cursor=pointer]
                - cell "Individual" [ref=f2e365] [cursor=pointer]
              - row [ref=f2e366]:
                - cell [ref=f2e367] [cursor=pointer]:
                  - checkbox [ref=f2e368]
                - cell "QA-PE Cust USD 11261152" [ref=f2e369] [cursor=pointer]
                - cell "QA-PE Cust USD 11261152" [ref=f2e370] [cursor=pointer]
                - cell "فرد" [ref=f2e371] [cursor=pointer]
                - cell "KSA" [ref=f2e372] [cursor=pointer]
                - cell "19-11-2026" [ref=f2e373] [cursor=pointer]
                - cell "Individual" [ref=f2e374] [cursor=pointer]
              - row [ref=f2e375]:
                - cell [ref=f2e376] [cursor=pointer]:
                  - checkbox [ref=f2e377]
                - cell "QA-PE Cust" [ref=f2e378] [cursor=pointer]
                - cell "QA-PE Cust" [ref=f2e379] [cursor=pointer]
                - cell "فرد" [ref=f2e380] [cursor=pointer]
                - cell "KSA" [ref=f2e381] [cursor=pointer]
                - cell "22-11-2026" [ref=f2e382] [cursor=pointer]
                - cell "Individual" [ref=f2e383] [cursor=pointer]
          - generic [ref=f2e384]:
            - generic [ref=f2e385]:
              - generic [ref=f2e386]: عرض
              - generic [ref=f2e387]: "10"
              - generic [ref=f2e394]: من 6496
            - navigation [ref=f2e395]:
              - generic [ref=f2e396]:
                - button "First Page" [disabled] [ref=f2e397] [cursor=pointer]
                - button "Previous Page" [disabled] [ref=f2e403] [cursor=pointer]
                - button "Page 1" [ref=f2e406] [cursor=pointer]: "1"
                - button "Page 2" [ref=f2e407] [cursor=pointer]: "2"
                - button "Page 3" [ref=f2e408] [cursor=pointer]: "3"
                - button "Page 4" [ref=f2e409] [cursor=pointer]: "4"
                - button "Page 5" [ref=f2e410] [cursor=pointer]: "5"
                - generic [ref=f2e411]: …
                - button "Page 650" [ref=f2e412] [cursor=pointer]: "650"
                - button "Next Page" [ref=f2e413] [cursor=pointer]
                - button "Last Page" [ref=f2e417] [cursor=pointer]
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
      |                                                       ^ Error: F6-1 Saving all fields succeeds and opens the customer calls=1 http=200 errors=[]   https://test.hr.azzrk.com/desk/shamel#/customers/new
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