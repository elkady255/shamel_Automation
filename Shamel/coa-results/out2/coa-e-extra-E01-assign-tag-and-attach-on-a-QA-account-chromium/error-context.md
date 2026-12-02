# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: coa-e-extra.spec.ts >> E01 assign, tag and attach on a QA account
- Location: Shamel\coa-e-extra.spec.ts:17:5

# Error details

```
Error: E01-1 Assign saves the assignment ["Administrator"]

expect(received).toBeTruthy()

Received: false
```

```
Error: E01-2 A tag is added to the account null

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - banner
  - generic [ref=f2e4]:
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
            - generic [ref=f2e211]:
              - button "رجوع" [ref=f2e212] [cursor=pointer]
              - generic [ref=f2e215]:
                - heading "تفاصيل الحساب" [level=2] [ref=f2e216]
                - generic [ref=f2e217]: مفعل
            - generic [ref=f2e218]:
              - generic "Administrator" [ref=f2e221]: A
              - generic [ref=f2e223]:
                - button "تعيين إلى" [ref=f2e224] [cursor=pointer]
                - button "الوسوم" [ref=f2e228] [cursor=pointer]
                - button "المرفقات" [ref=f2e233] [cursor=pointer]
                - button "طباعة" [ref=f2e237] [cursor=pointer]
                - button "مشاركة" [ref=f2e241] [cursor=pointer]
                - button "السجلات" [ref=f2e245] [cursor=pointer]
                - button "حذف" [ref=f2e252] [cursor=pointer]
          - generic [ref=f2e256]:
            - button "عرض" [ref=f2e258] [cursor=pointer]
            - button "الإجراءات" [ref=f2e262] [cursor=pointer]
          - generic [ref=f2e265]:
            - generic [ref=f2e267]:
              - generic [ref=f2e268]:
                - generic [ref=f2e269]: اسم الحساب
                - generic [ref=f2e270]: "QA-COA Cash E1130 #1/أ"
              - generic [ref=f2e271]:
                - generic [ref=f2e272]: رقم الحساب
                - generic [ref=f2e273]: 981130-01
              - generic [ref=f2e276]:
                - generic [ref=f2e277]: حساب رئيسي
                - generic [ref=f2e278]:
                  - checkbox [ref=f2e279]
                  - generic [ref=f2e280] [cursor=pointer]
              - generic [ref=f2e281]:
                - generic [ref=f2e282]: العملة
                - generic [ref=f2e284]:
                  - combobox "ابحث واختر" [ref=f2e285]: ريال سعودي (SAR)
                  - button "Show popup" [ref=f2e286] [cursor=pointer]
              - generic [ref=f2e289]:
                - generic [ref=f2e290]: الشركة
                - generic [ref=f2e291]: _EGS Test Co
              - generic [ref=f2e292]:
                - generic [ref=f2e293]: نوع الجذر
                - generic [ref=f2e294]: الأصول
              - generic [ref=f2e295]:
                - generic [ref=f2e296]: نوع التقرير
                - generic [ref=f2e297]: الميزانية العمومية
              - generic [ref=f2e298]:
                - generic [ref=f2e299]: الحساب الأب*
                - generic [ref=f2e301]:
                  - combobox "ابحث واختر" [ref=f2e302]: 981130 - QA-COA Group E1130 - EGST
                  - button "Show popup" [ref=f2e303] [cursor=pointer]
              - generic [ref=f2e306]:
                - generic [ref=f2e307]: نوع الحساب
                - generic [ref=f2e309]:
                  - combobox "اختيار" [ref=f2e310]: نقدية
                  - button "Show popup" [ref=f2e311] [cursor=pointer]
              - generic [ref=f2e314]:
                - generic [ref=f2e315]: مجمد
                - generic [ref=f2e317]:
                  - combobox "اكتب أو اختر" [disabled] [ref=f2e318]: لا
                  - button "Show popup" [disabled] [ref=f2e319] [cursor=pointer]
                - generic [ref=f2e322]: لا يغيّر هذا الحقل إلا الدور المسموح له بتعديل قيود الحسابات المجمدة في إعدادات الشركة.
              - generic [ref=f2e323]:
                - generic [ref=f2e324]: يجب أن يكون الرصيد
                - generic [ref=f2e326]:
                  - combobox "اختيار" [ref=f2e327]: مدين
                  - button "Show popup" [ref=f2e328] [cursor=pointer]
              - generic [ref=f2e333]:
                - generic [ref=f2e334]: معطل
                - generic [ref=f2e335]:
                  - checkbox [ref=f2e336]
                  - generic [ref=f2e337] [cursor=pointer]
            - generic [ref=f2e339]:
              - button "إلغاء" [ref=f2e340] [cursor=pointer]
              - button "حفظ" [disabled] [ref=f2e341]
    - generic [ref=f2e344]:
      - generic [ref=f2e345]:
        - button [ref=f2e346] [cursor=pointer]
        - generic [ref=f2e350]:
          - heading "المرفقات" [level=3] [ref=f2e351]
          - paragraph [ref=f2e352]: 1 مرفق
      - generic [ref=f2e353]:
        - generic [ref=f2e354]:
          - heading "رفع ملف جديد" [level=4] [ref=f2e355]
          - generic [ref=f2e356]:
            - paragraph [ref=f2e361]: اسحب وأفلت الملفات هنا أو انقر على إحدى الطرق
            - generic [ref=f2e362]:
              - generic [ref=f2e363]:
                - button [ref=f2e364] [cursor=pointer]
                - generic [ref=f2e368]: من الجهاز
              - generic [ref=f2e369]:
                - button [ref=f2e370] [cursor=pointer]
                - generic [ref=f2e375]: المكتبة
              - generic [ref=f2e376]:
                - button [ref=f2e377] [cursor=pointer]
                - generic [ref=f2e381]: رابط
              - generic [ref=f2e382]:
                - button [ref=f2e383] [cursor=pointer]
                - generic [ref=f2e387]: الكاميرا
        - generic [ref=f2e388]:
          - heading "الملفات المرفقة (1)" [level=4] [ref=f2e389]
          - generic [ref=f2e391]:
            - generic "انقر للعرض" [ref=f2e392] [cursor=pointer]
            - generic [ref=f2e397]:
              - generic [ref=f2e398]: qa-coa-attach.txt
              - generic [ref=f2e399]:
                - text: 0.02 KB
                - generic [ref=f2e400]: خاص
            - generic [ref=f2e401]:
              - button "تنزيل" [ref=f2e402] [cursor=pointer]
              - button "حذف" [ref=f2e404] [cursor=pointer]
      - button "رفع الملف" [disabled] [ref=f2e407]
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
      |                                                       ^ Error: E01-2 A tag is added to the account null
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