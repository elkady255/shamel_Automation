# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dn-sheet.spec.ts >> H9 future posting date
- Location: Shamel\dn-sheet.spec.ts:229:5

# Error details

```
Error: SH-34 A future posting date is rejected with a message and not saved (row 38) date= saved=true url=MAT-DN-2026-00745 dialog="" toast=Delivery Note saved successfully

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
        - img "Sidebar logo" [ref=e9] [cursor=pointer]
        - img "Logo" [ref=e11]
      - navigation [ref=e12]:
        - button "Overview" [ref=e13] [cursor=pointer]
        - button "Reports" [ref=e18] [cursor=pointer]
        - button "Masters" [ref=e29] [cursor=pointer]
        - button "Data" [ref=e38] [cursor=pointer]
        - generic [ref=e49]:
          - button "Inventory" [expanded] [ref=e50] [cursor=pointer]
          - generic [ref=e62]:
            - button "Item Groups" [ref=e63] [cursor=pointer]
            - button "Item Manufacturers" [ref=e65] [cursor=pointer]
            - button "Party Items" [ref=e67] [cursor=pointer]
            - button "Inventory Masters" [ref=e69] [cursor=pointer]
            - button "Serialized & Batch" [ref=e74] [cursor=pointer]
            - button "Inventory Transactions" [ref=e79] [cursor=pointer]
            - button "Delivery Trip" [ref=e84] [cursor=pointer]
            - button "Product Bundles" [ref=e86] [cursor=pointer]
            - button "Shipping Rules" [ref=e88] [cursor=pointer]
            - button "Stock Reservation" [ref=e90] [cursor=pointer]
            - button "Packing Slip" [ref=e92] [cursor=pointer]
            - button "Shipment" [ref=e94] [cursor=pointer]
            - button "Delivery Note" [ref=e96] [cursor=pointer]
            - button "Quality Inspection" [ref=e98] [cursor=pointer]
            - button "Purchase Receipt" [ref=e103] [cursor=pointer]
            - button "Stock Entry" [ref=e105] [cursor=pointer]
            - button "Stock Entry Type" [ref=e107] [cursor=pointer]
            - button "Stock Ledger Entry" [ref=e109] [cursor=pointer]
            - button "Bin" [ref=e111] [cursor=pointer]
            - button "Repost Item Valuation" [ref=e113] [cursor=pointer]
            - button "Landed Cost Voucher" [ref=e115] [cursor=pointer]
            - button "Stock Reconciliation" [ref=e117] [cursor=pointer]
            - button "Settings" [ref=e119] [cursor=pointer]
        - button "Assets" [ref=e122] [cursor=pointer]
        - button "ZATCA" [ref=e131] [cursor=pointer]
        - button "CRM" [ref=e141] [cursor=pointer]
        - button "Selling" [ref=e150] [cursor=pointer]
        - button "Point of Sale" [ref=e160] [cursor=pointer]
        - button "Buying" [ref=e169] [cursor=pointer]
        - button "Accounting" [ref=e178] [cursor=pointer]
      - button "Logout" [ref=e187] [cursor=pointer]
    - main [ref=e192]:
      - generic [ref=e193]:
        - heading "Welcome Administrator !" [level=1] [ref=e194]
        - generic [ref=e195]:
          - generic [ref=e197] [cursor=pointer]:
            - paragraph [ref=e199]: AN
            - generic [ref=e200]:
              - generic [ref=e201]: Administrator
              - generic [ref=e202]: admin@example.com
          - generic [ref=e203]:
            - button "72 unread notifications" [ref=e204] [cursor=pointer]
            - generic: "72"
          - combobox "Search pages & doctypes..." [ref=e206]
      - generic [ref=e208]:
        - generic [ref=e209]:
          - generic [ref=e210]:
            - button "Back" [ref=e211] [cursor=pointer]
            - heading "Delivery Note Details" [level=2] [ref=e214]
          - generic [ref=e216]:
            - button "Assign To" [ref=e217] [cursor=pointer]
            - button "Tags" [ref=e221] [cursor=pointer]
            - button "Attachments" [ref=e226] [cursor=pointer]
            - button "Print" [ref=e230] [cursor=pointer]
            - button "Share" [ref=e234] [cursor=pointer]
            - button "Logs" [ref=e238] [cursor=pointer]
            - button "Delete" [ref=e245] [cursor=pointer]
        - generic [ref=e249]:
          - button "Update Item Location" [ref=e250] [cursor=pointer]
          - button "Get Items From Sales Order" [ref=e251] [cursor=pointer]
        - generic [ref=e252]:
          - generic [ref=e253]:
            - button "Details" [ref=e254] [cursor=pointer]
            - button "General Info" [ref=e255] [cursor=pointer]
            - button "More Info" [ref=e256] [cursor=pointer]
            - button "Connections" [ref=e257] [cursor=pointer]
          - generic [ref=e259]:
            - generic [ref=e260]:
              - button "Basic Information" [expanded] [ref=e262] [cursor=pointer]
              - generic [ref=e267]:
                - generic [ref=e268]:
                  - generic [ref=e269]:
                    - generic [ref=e270]: Customer *
                    - generic [ref=e272]:
                      - combobox "Select Customer" [ref=e273]: PW Packing Customer
                      - button "Show popup" [ref=e274] [cursor=pointer]
                  - generic [ref=e277]:
                    - generic [ref=e278]: Company *
                    - generic [ref=e280]:
                      - combobox "Select Company" [ref=e281]
                      - button "Show popup" [ref=e282] [cursor=pointer]
                  - generic [ref=e285]:
                    - generic [ref=e286]: Series *
                    - generic [ref=e288]:
                      - combobox "Select Series" [ref=e289]: MAT-DN-.YYYY.-
                      - button "Show popup" [ref=e290] [cursor=pointer]
                  - generic [ref=e294]:
                    - generic [ref=e295]: Edit Posting Date And Time
                    - generic [ref=e296]:
                      - checkbox [ref=e297]
                      - generic [ref=e298] [cursor=pointer]
                - generic [ref=e299]:
                  - generic [ref=e300]:
                    - generic [ref=e301]: Date
                    - generic [ref=e302]: 2026-12-02
                  - generic [ref=e304]:
                    - generic [ref=e305]: Posting Time
                    - textbox [disabled] [ref=e307]: 10:50
                  - generic [ref=e308]:
                    - generic [ref=e309]: Amended From
                    - generic [ref=e310]: None
            - button "Currency and Price List" [ref=e315] [cursor=pointer]
            - button "Picking Settings" [ref=e323] [cursor=pointer]
            - generic [ref=e329]:
              - generic [ref=e330]:
                - heading "Delivery Note Items" [level=3] [ref=e331]
                - button "Add Row" [ref=e332] [cursor=pointer]
              - table [ref=e338]:
                - rowgroup [ref=e339]:
                  - row [ref=e340]:
                    - columnheader [ref=e341]:
                      - generic [ref=e342] [cursor=pointer]
                    - columnheader "Item" [ref=e343]:
                      - generic [ref=e344]: Item *
                    - columnheader "Warehouse" [ref=e345]:
                      - generic [ref=e346]: Warehouse *
                    - columnheader "Qty" [ref=e347]:
                      - generic [ref=e348]: Qty *
                    - columnheader "Qty (In Stock UOM)" [ref=e349]
                    - columnheader "Picked Qty (In Stock UOM)" [ref=e350]
                    - columnheader [ref=e351]:
                      - button "Table Settings" [ref=e352] [cursor=pointer]
                - rowgroup [ref=e357]:
                  - row [ref=e358]:
                    - cell [ref=e359]:
                      - generic [ref=e360] [cursor=pointer]
                    - cell [ref=e361]:
                      - generic [ref=e363]:
                        - combobox "Item" [ref=e364]: STO-ITEM-2026-00074
                        - button "Show popup" [ref=e365] [cursor=pointer]
                    - cell [ref=e368]:
                      - generic [ref=e370]:
                        - combobox "Warehouse" [disabled] [ref=e371]: Stores - E
                        - button "Show popup" [disabled] [ref=e372] [cursor=pointer]
                    - cell [ref=e375]:
                      - textbox "0" [ref=e376]: "1"
                    - cell [ref=e377]:
                      - textbox "Auto-generated" [ref=e378]
                    - cell [ref=e379]:
                      - textbox "0" [disabled] [ref=e380]
                    - cell [ref=e381]:
                      - generic [ref=e382]:
                        - button "Edit Row" [ref=e383] [cursor=pointer]
                        - button "Delete" [ref=e388] [cursor=pointer]
              - generic [ref=e393]:
                - generic [ref=e394]: Total Quantity
                - textbox "Auto-generated" [ref=e395]: "1"
            - button "Item Totals" [ref=e399] [cursor=pointer]
            - generic [ref=e405]:
              - button "Taxes and Charges" [expanded] [ref=e407] [cursor=pointer]
              - generic [ref=e412]:
                - generic [ref=e413]:
                  - generic [ref=e414]:
                    - generic [ref=e415]: Tax Category
                    - generic [ref=e417]:
                      - combobox "Select Tax Category" [ref=e418]
                      - button "Show popup" [ref=e419] [cursor=pointer]
                  - generic [ref=e422]:
                    - generic [ref=e423]: Shipping Rule
                    - generic [ref=e425]:
                      - combobox "Select Shipping Rule" [ref=e426]
                      - button "Show popup" [ref=e427] [cursor=pointer]
                  - generic [ref=e430]:
                    - generic [ref=e431]: Incoterm
                    - generic [ref=e433]:
                      - combobox "Select Incoterm" [ref=e434]
                      - button "Show popup" [ref=e435] [cursor=pointer]
                - generic [ref=e438]:
                  - generic [ref=e439]:
                    - heading "Sales Taxes and Charges" [level=3] [ref=e440]
                    - button "Add Tax" [ref=e441] [cursor=pointer]
                  - generic [ref=e448]:
                    - generic [ref=e454]: No taxes added
                    - generic [ref=e455]: Add taxes to this delivery note.
                  - generic [ref=e456]:
                    - generic [ref=e457]:
                      - generic [ref=e458]: Total Taxes and Charges (Company Currency)
                      - textbox "Auto-generated" [ref=e459]: "0"
                    - generic [ref=e460]:
                      - generic [ref=e461]: Total Taxes and Charges (Currency)
                      - textbox "Auto-generated" [ref=e462]: "0"
            - generic [ref=e464]:
              - generic [ref=e465]:
                - heading "Totals (Currency)" [level=3] [ref=e467]
                - generic [ref=e468]:
                  - generic [ref=e469]:
                    - generic [ref=e470]: Grand Total (Currency)
                    - textbox "Auto-generated" [ref=e471]: "10"
                  - generic [ref=e472]:
                    - generic [ref=e473]: Rounding Adjustment (Currency)
                    - textbox "Auto-generated" [ref=e474]: "0"
                  - generic [ref=e475]:
                    - generic [ref=e476]: Rounded Total (Currency)
                    - textbox "Auto-generated" [ref=e477]: "0"
              - generic [ref=e478]:
                - heading "Totals (Company Currency)" [level=3] [ref=e480]
                - generic [ref=e481]:
                  - generic [ref=e482]:
                    - generic [ref=e483]: Grand Total (Company Currency)
                    - textbox "Auto-generated" [ref=e484]: "10"
                  - generic [ref=e485]:
                    - generic [ref=e486]: Rounding Adjustment (Company Currency)
                    - textbox "Auto-generated" [ref=e487]: "0"
                  - generic [ref=e488]:
                    - generic [ref=e489]: Rounded Total (Company Currency)
                    - textbox "Auto-generated" [ref=e490]: "0"
              - generic [ref=e491]:
                - heading "Additional Discount" [level=3] [ref=e493]
                - generic [ref=e494]:
                  - generic [ref=e495]:
                    - generic [ref=e496]: Apply Additional Discount On
                    - generic [ref=e498]:
                      - combobox "Select" [ref=e499]
                      - button "Show popup" [ref=e500] [cursor=pointer]
                  - generic [ref=e503]:
                    - generic [ref=e504]: Additional Discount Percentage
                    - textbox "0" [ref=e505]
                  - generic [ref=e506]:
                    - generic [ref=e507]: Additional Discount Amount (Company Currency)
                    - textbox "Auto-generated" [ref=e508]: "0"
                  - generic [ref=e509]:
                    - generic [ref=e510]: Additional Discount Amount (Currency)
                    - textbox "0" [ref=e511]
          - generic [ref=e514]:
            - button "Close" [ref=e515] [cursor=pointer]
            - button "Cancel" [ref=e516] [cursor=pointer]
            - button "Submit For Picking" [ref=e517] [cursor=pointer]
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
      |                                                       ^ Error: SH-34 A future posting date is rejected with a message and not saved (row 38) date= saved=true url=MAT-DN-2026-00745 dialog="" toast=Delivery Note saved successfully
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