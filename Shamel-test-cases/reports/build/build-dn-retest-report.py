# Builds the bilingual Delivery Note retest report (2026-12-02). Run from the repo root.
import base64
import pymupdf

_je = open('Shamel-test-cases/reports/build/build-je-report.py', encoding='utf-8').read()
CSS = _je[_je.index('<style>'):_je.index('</style>') + 8].replace('%%', '%')
SCRIPT = _je[_je.index('<script>'):_je.index('</script>') + 9]
ROOT = 'Shamel/dn-results/'


def shot(path, box=None, width=1000):
    pix = pymupdf.Pixmap(ROOT + path)
    doc = pymupdf.open(); page = doc.new_page(width=pix.width, height=pix.height); page.insert_image(page.rect, pixmap=pix)
    out = page.get_pixmap(clip=pymupdf.Rect(*box) if box else None, matrix=pymupdf.Matrix(0.8, 0.8))
    return 'data:image/png;base64,' + base64.b64encode(out.tobytes('png')).decode()


def t(en, ar):
    return '<span class="en">%s</span><span class="ar">%s</span>' % (en, ar)


F, O, P, N = 'Fixed', 'Still open', 'Partly fixed', 'Not tested'
AR = {F: 'تم الإصلاح', O: 'ما زال موجودًا', P: 'إصلاح جزئي', N: 'لم يُختبر'}

# (id, source, status, title_en, title_ar, evidence_en, evidence_ar)
ROWS = [
    # ---- from the first report (BUG-69..90)
    ('BUG-69', 'Report', O, 'List action bar is not tied to the status', 'أزرار القائمة لا تتبع حالة المستند',
     'Draft, To Bill and Cancelled all show Delete and Close; Cancel and Deliver never appear.', 'المسودة وبانتظار الفوترة والملغي كلها تعرض حذف وإغلاق، وزرا الإلغاء والتسليم لا يظهران أبدًا.'),
    ('BUG-70', 'Report', O, 'Close in the list does nothing', 'زر الإغلاق في القائمة لا يعمل',
     'The note stays Draft; no request and no dialog.', 'يبقى المستند مسودة بدون أي طلب أو نافذة.'),
    ('BUG-71', 'Report', O, 'List has no Date column', 'القائمة بدون عمود التاريخ', 'Columns: ID, Title, Status, % Amount Billed, % Returned, Grand Total.', 'الأعمدة: المعرّف، العنوان، الحالة، النسب، الإجمالي.'),
    ('BUG-72', 'Report', O, 'List Edit offers only Title', 'التعديل من القائمة يعرض «العنوان» فقط', 'The Field list has one option.', 'قائمة الحقل فيها اختيار واحد.'),
    ('BUG-73', 'Report', O, 'Edit > Update on Submitted / Cancelled shows no proper message', 'تحديث مستند معتمد أو ملغي بدون رسالة واضحة', 'Submitted: none. Cancelled: only “Failed to save”.', 'المعتمد: لا رسالة. الملغي: «Failed to save» فقط.'),
    ('BUG-74', 'Report', O, 'No Save button on a Draft or after Submit For Picking (picking chain blocked)', 'لا يوجد زر حفظ في المسودة أو بعد «إرسال للانتقاء»',
     'Details of a Draft: no Save. Picked Qty saved through the API resets the status to Draft, so Picked, Finish Picking and Deliver are unreachable from the screen.', 'تفاصيل المسودة بدون حفظ، وحفظ الكمية المنتقاة عبر الـ API يرجّع الحالة مسودة، فلا يمكن الوصول لمنتقى وإنهاء الانتقاء والتسليم.'),
    ('BUG-75', 'Report', O, 'A Closed note cannot be reopened', 'لا يمكن إعادة فتح مستند مغلق', 'No Reopen action.', 'لا يوجد إجراء إعادة فتح.'),
    ('BUG-76', 'Report', O, 'Amend does not open the amended Draft', 'التعديل (Amend) لا يفتح النسخة الجديدة', 'The screen stays on the Cancelled note after Amend.', 'الشاشة تبقى على المستند الملغي بعد الضغط.'),
    ('BUG-77', 'Report', O, 'Details has no Create menu', 'لا توجد قائمة «إنشاء» في التفاصيل', 'Only Update Item Location and Get Items From Sales Order are offered; no Shipment, Quality Inspection, Packing Slip, Sales Return, Delivery Trip or Sales Invoice.', 'المتاح تحديث موقع الصنف وجلب الأصناف من أمر البيع فقط.'),
    ('BUG-78', 'Report', P, 'No error for an empty Customer or Series', 'لا رسالة عند ترك العميل أو السلسلة فارغين', 'Series now shows “Series is required” when Save is pressed; nothing appears when leaving the field (the SRS asks for a message when the field is left empty).', 'السلسلة تعرض «مطلوبة» عند الحفظ، لكن لا شيء يظهر عند الخروج من الحقل فارغًا.'),
    ('BUG-79', 'Report', O, 'Amended From is shown on a new note', 'حقل «معدل من» ظاهر في مستند جديد', '“Amended From: None” is displayed.', 'يظهر «معدل من: None».'),
    ('BUG-80', 'Report', P, 'Currency and Price List are empty', 'العملة وقائمة الأسعار فارغتان', 'Currency (SAR) and Exchange Rate (1) are now filled. Price List is still empty (SRS: Standard Selling), and it blocks Save (see S-28).', 'العملة وسعر الصرف أصبحا يتعبّآن، وقائمة الأسعار ما زالت فارغة وتمنع الحفظ.'),
    ('BUG-81', 'Report', F, 'Item list offers non-stock items', 'قائمة الأصناف تعرض أصنافًا غير مخزنية', 'First page (20 items): none is a non-stock item.', 'أول صفحة (20 صنف) بدون أي صنف غير مخزني.'),
    ('BUG-82', 'Report', F, 'Qty does not stop at 100 characters', 'الكمية لا تتوقف عند 100', '120 typed digits are cut to 100.', '120 رقم يُقطع عند 100.'),
    ('BUG-83', 'Report', O, 'No “No.” numbering column in the items table', 'لا يوجد عمود الترقيم', 'Headers: Item, Warehouse, Qty, Qty (In Stock UOM), Picked Qty.', 'الأعمدة بدون «م».'),
    ('BUG-84', 'Report', F, 'Items table has no Setting control', 'لا يوجد زر إعدادات في جدول الأصناف', 'A button now exists in the header.', 'ظهر زر في رأس الجدول.'),
    ('BUG-85', 'Report', O, 'Address and contact are not fetched with the customer', 'العنوان وجهة الاتصال لا يُجلبان مع العميل', 'Billing, shipping and company address stay empty after choosing the customer.', 'تبقى حقول العناوين فارغة.'),
    ('BUG-86', 'Report', O, 'Address lists are not limited to the customer', 'قوائم العناوين غير مقصورة على العميل', 'The customer address list still mixes other companies’ addresses.', 'القائمة ما زالت تخلط عناوين غير تابعة للعميل.'),
    ('BUG-87', 'Report', O, 'Terms template name is put in the content field', 'اسم قالب الشروط يظهر بدل نصه', 'The content does not show the template text.', 'المحتوى لا يعرض نص القالب.'),
    ('BUG-88', 'Report', O, 'Transporter lists non-transporters', 'قائمة الناقل فيها موردون غير ناقلين', '18 options, including suppliers that are not transporters.', '18 اختيار منهم موردون غير ناقلين.'),
    ('BUG-89', 'Report', P, 'Status and Language labels on More Info are editable', 'حقلا الحالة واللغة في المعلومات الإضافية قابلان للتعديل', 'Both are now read-only (readonly attribute), but Status shows the English word Draft in the Arabic interface while the list and details show Arabic statuses.', 'الحقلان أصبحا للقراءة فقط، لكن الحالة تظهر Draft بالإنجليزية في الواجهة العربية بينما القايمة والتفاصيل تعرض الحالة بالعربي.'),
    ('BUG-90', 'Report', P, 'Consider Rejected Warehouses missing from Currency and Price List', 'خيار المستودعات المرفوضة غير موجود في قسم العملة', 'The checkbox now appears under Picking Settings, not under Currency and Price List.', 'الخيار موجود الآن تحت إعدادات الانتقاء وليس تحت العملة.'),
    # ---- from the Google Sheet, new items only
    ('S-04', 'Sheet row 4', N, 'Posting Time picker does not open', 'منتقي الوقت لا يفتح', 'The control is a native browser time input with a clock icon. Its pop-up is outside the page, so automation cannot see it. Please check by hand.', 'الحقل عنصر وقت من المتصفح بأيقونة ساعة، ونافذته خارج الصفحة فلا تظهر للأتمتة. يحتاج فحصًا يدويًا.'),
    ('S-06', 'Sheet rows 6, 33', N, 'Is Return / Issue Credit Note / Return Against fields', 'حقول مرتجع / إشعار دائن / مرتجع مقابل', 'Hidden on a new note, which matches the SRS (they appear after Create > Sales Return). Cannot be checked because there is no Create menu (BUG-77).', 'مخفية في المستند الجديد وهذا مطابق للـ SRS، ولا يمكن فحص ظهورها لأن قائمة «إنشاء» غير موجودة.'),
    ('S-07', 'Sheet row 7', F, 'Company field decides the currency', 'حقل الشركة يحدد العملة', 'Company is shown and filled; Currency shows SAR.', 'الشركة ظاهرة ومعبأة والعملة SAR.'),
    ('S-08', 'Sheet row 8', F, 'Exchange Rate is always disabled', 'سعر الصرف دائمًا مقفول', 'Exchange rate is editable and shows 1.', 'سعر الصرف قابل للتعديل ويعرض 1.'),
    ('S-09', 'Sheet rows 9, 35', O, 'Picking settings and barcode have no QR / camera action or message', 'إعدادات الانتقاء والباركود بدون إجراء QR أو كاميرا', 'Picking Settings has only Scan Barcode (disabled) and checkboxes; no camera or QR control and no message. The Scan Barcode result is not conclusive and needs a manual look.', 'إعدادات الانتقاء فيها زر Scan Barcode مقفول وخيارات فقط، بدون كاميرا أو QR أو رسالة. يحتاج مراجعة يدوية.'),
    ('S-10', 'Sheet row 10', F, 'Empty row fields are not marked as required', 'حقول الصف الفارغة بدون تنبيه', 'Save shows “Row 1: Item is required • Warehouse is required • Qty is required”.', 'الحفظ يعرض رسالة الحقول المطلوبة للصف.'),
    ('S-11', 'Sheet rows 9, 21', F, 'Warehouse is not filled from the item', 'المستودع لا يتعبأ من الصنف', 'Choosing the item fills “Stores - E”; the field is disabled.', 'اختيار الصنف يعبّي المستودع تلقائيًا والحقل مقفول.'),
    ('S-12', 'Sheet row 11', F, 'Hint of the last header field is cut', 'عنوان آخر عمود مقطوع', 'The header text is not clipped.', 'نص العنوان غير مقطوع.'),
    ('S-14', 'Sheet row 14', N, 'Warning for a quantity above the available stock', 'تحذير عند كمية أكبر من المتاح', 'No warning was seen after typing 999999, but the check cannot prove it; Available Qty shows “-”.', 'لم يظهر تحذير بعد كتابة 999999، لكن الفحص غير قاطع.'),
    ('S-15', 'Sheet row 15', F, 'Qty in stock UOM is always 0', 'الكمية بوحدة المخزون دائمًا 0', 'Typing 5 gives 5 in Qty (In Stock UOM).', 'كتابة 5 تعرض 5.'),
    ('S-17', 'Sheet row 17', F, 'Item list shows only the last chosen item after a delete', 'قائمة الأصناف تعرض آخر صنف فقط بعد الحذف', 'After deleting a row, a new row lists all items (20 on the first page).', 'بعد حذف صف تظهر كل الأصناف (20 في أول صفحة).'),
    ('S-18a', 'Sheet row 18', O, 'Edit Row: Item Group is empty', 'تعديل الصف: مجموعة الصنف فاضية', 'Item Group shows “-” for an item whose group is “Services”.', 'مجموعة الصنف تعرض «-» بينما مجموعة الصنف «Services».'),
    ('S-18b', 'Sheet row 18', F, 'Edit Row item list offers non-stock items', 'قائمة صنف نافذة التعديل تعرض غير المخزني', 'None of the offered items is a non-stock item.', 'لا يوجد صنف غير مخزني في القائمة.'),
    ('S-20', 'Sheet row 20', F, 'Customer Item Code and Brand Name are empty', 'كود صنف العميل والعلامة التجارية فاضيان', 'An item with customer code CUST-REF-1 and a brand shows both in Edit Row.', 'يظهران في نافذة التعديل.'),
    ('S-23', 'Sheet row 23', P, 'Item totals are not fetched', 'إجماليات الأصناف لا تُجلب', 'Total Net Weight is fetched (8). Total, Net Total and their company-currency fields stay empty until a Price List is chosen; with one chosen, the server calculates 20.', 'الوزن الصافي يُجلب، وباقي الإجماليات تبقى فاضية حتى اختيار قائمة الأسعار.'),
    ('S-24', 'Sheet row 24', F, 'Shipping Rule list is empty', 'قائمة قواعد الشحن فاضية', 'The list shows rules.', 'القائمة تعرض القواعد.'),
    ('S-25', 'Sheet row 25', F, 'Total Taxes and Charges fields are above the table', 'حقلا إجمالي الضرائب فوق الجدول', 'They are now below the Sales Taxes and Charges table.', 'أصبحا تحت جدول الضرائب.'),
    ('S-27', 'Sheet row 27', F, 'Tax table: Account list hangs', 'جدول الضرائب: قائمة الحساب تعلّق', 'The list opens at once. Note: it offers group accounts (Assets, Fixed Assets) and unrelated accounts, not only tax accounts.', 'القائمة تفتح، لكنها تعرض حسابات رئيسية وغير ضريبية.'),
    ('S-28', 'Sheet row 28', O, 'Tax table: choosing the account fills no Rate or Amount', 'اختيار الحساب لا يملأ النسبة والمبلغ', 'After choosing an account, Tax Rate stays 0 and the amounts stay empty.', 'بعد اختيار الحساب تبقى النسبة 0 والمبالغ فاضية.'),
    ('S-29', 'Sheet row 29', P, 'Tax table buttons have no action', 'أزرار صف الضريبة بدون إجراء', 'Add Tax and Edit work. Delete shows no confirmation and did not remove the row.', 'الإضافة والتعديل تعملان، والحذف بدون تأكيد ولم يحذف الصف.'),
    ('S-30', 'Sheet row 30', O, 'A complete note cannot be saved', 'لا تتم الإضافة رغم إدخال كل البيانات', 'Customer, Company, Series, item, warehouse and Qty entered: Save shows “Please complete all required fields…” with no field marked. Cause: Price List is empty and its section is collapsed. After choosing “Standard Selling” the note saves (MAT-DN-2026-00743).', 'مع إدخال العميل والشركة والسلسلة والصنف والمستودع والكمية يظهر تحذير عام بدون تحديد الحقل. السبب أن قائمة الأسعار فاضية وقسمها مغلق، وبعد اختيارها يتم الحفظ.'),
    ('S-31', 'Sheet row 31', F, 'List search keeps only the first typed character', 'بحث القائمة يحتفظ بأول حرف فقط', 'Typing “MAT-DN-2026” keeps all characters.', 'كتابة «MAT-DN-2026» تحتفظ بكل الأحرف.'),
    ('S-34', 'Sheet row 38', F, 'Future delivery date', 'تاريخ تسليم في المستقبل', 'Save is refused with “Date cannot be in the future”. The calendar still lets the user pick a future day.', 'الحفظ مرفوض برسالة «Date cannot be in the future» رغم أن التقويم يسمح باختيار يوم مستقبلي.'),
    ('S-22', 'Sheet row 22', P, 'Mixed Arabic / English page', 'الصفحة مختلطة عربي وإنجليزي', 'In the Arabic interface the Add screen opened from an item (Details tab, taxes and totals sections, picking settings) is fully Arabic. The other tabs and the list were not reviewed.', 'في الواجهة العربية شاشة الإضافة المفتوحة من الصنف (تبويب التفاصيل والضرائب وإعدادات الانتقاء) عربية بالكامل. باقي التبويبات والقايمة لم تُراجع.'),
    ('S-32', 'Sheet row 32', O, 'Page title says “Delivery Order” instead of “Delivery Notice”', 'اسم الصفحة «إذن تسليم» بدل «إشعار تسليم»', 'The title is “إضافة إذن تسليم” and the item Create menu says “إذن التسليم”.', 'العنوان «إضافة إذن تسليم» وقائمة إنشاء في الصنف تقول «إذن التسليم».'),
    ('S-36', 'Sheet rows 36, 37', O, 'Delivery note created from inside an item', 'إنشاء إشعار تسليم من داخل الصنف', 'Item > Create > Delivery Note opens Add with the item row, but the Warehouse is empty although the item has a default warehouse (it is filled when the item is chosen on the Add screen). No supplier field appears on the screen, so the supplier auto-fill in the sheet could not be checked. The time field shows 10:59 AM with no seconds, so no overlap was seen.', 'من الصنف > إنشاء > إذن التسليم تفتح الإضافة بسطر الصنف لكن المستودع فاضي رغم أن للصنف مستودعًا افتراضيًا (يتعبأ لو اختير الصنف من شاشة الإضافة). لا يوجد حقل مورد في الشاشة فلم يمكن فحص تعبئته، ولم يظهر تداخل أيقونة الوقت مع الثواني.'),
    ('S-37', 'Sheet row 37', O, 'Barcode area has no scan / open-camera option (opened from an item)', 'خانة الباركود بدون خيار المسح وفتح الكاميرا (من الصنف)', 'In Picking Settings only a disabled “Scan Barcode” button exists; no camera or scan control.', 'في إعدادات الانتقاء زر «مسح الباركود» مقفول فقط بدون خيار كاميرا أو مسح.'),
]

counts = {k: sum(1 for r in ROWS if r[2] == k) for k in (F, O, P, N)}
bug_rows = [r for r in ROWS if r[0].startswith('BUG')]
bcounts = {k: sum(1 for r in bug_rows if r[2] == k) for k in (F, O, P, N)}
CLS = {F: 'ok', O: 'bad', P: 'mid', N: 'low'}

SH1 = shot('sh30-save.png', (300, 20, 1500, 1500))
SH2 = shot('sh22-taxes.png', (300, 1280, 1500, 1900))


def table(rows):
    out = ''
    for (i, src, st, ten, tar, een, ear) in rows:
        out += '<tr class="%s"><td><code>%s</code><br><small>%s</small></td><td><b class="st %s">%s</b></td><td>%s<div class="ev">%s</div></td></tr>' % (
            CLS[st], i, src, CLS[st], t(st, AR[st]), t(ten, tar), t(een, ear))
    return out


html = '''<title>Delivery Note Retest</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=IBM+Plex+Mono:wght@500&display=swap">
''' + CSS + '''<style>
.st{white-space:nowrap}.st.ok{color:var(--accent)}.st.bad{color:var(--bad)}.st.mid{color:var(--med)}.st.low{color:var(--mute)}
.ev{color:var(--mute);font-size:13px;margin-top:4px}small{color:var(--mute)}td{min-width:0;overflow-wrap:anywhere}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 14px}.card b{font:500 24px var(--mono);display:block}
</style>
<main id="doc" dir="ltr">
<div class="top"><div><h1>%s</h1><p class="meta">%s</p></div><button id="lang" type="button">العربية</button></div>
<section class="verdict"><div class="cards">%s</div><p>%s</p></section>
<section><h2>%s</h2><p>%s</p><div class="shot"><img alt="Save blocked with no field marked" src="%s"></div></section>
<section><h2>%s</h2><div class="wrap"><table><thead><tr><th>%s</th><th>%s</th><th>%s</th></tr></thead><tbody>%s</tbody></table></div></section>
<section><h2>%s</h2><ul>%s</ul></section>
<section><h2>%s</h2><ul>%s</ul></section>
</main>
''' % (
    t('Delivery Note retest report', 'تقرير إعادة اختبار إشعار التسليم'),
    t('test.hr.azzrk.com · Inventory › Delivery Note · retest of the 22 reported defects (BUG-69..90) and the Google Sheet items · English interface · 2 December 2026', 'test.hr.azzrk.com · المخزون › إشعار التسليم · إعادة اختبار 22 مشكلة سابقة (BUG-69..90) وبنود الشيت · الواجهة بالإنجليزية · 2 ديسمبر 2026'),
    ''.join('<div class="card"><b class="st %s">%d</b>%s</div>' % (CLS[k], counts[k], t(k, AR[k])) for k in (F, P, O, N)),
    t('Of the 22 earlier defects: %d fixed, %d partly fixed, %d still open. Most of the picking, list-action and Create-menu defects are untouched, so the delivery workflow still cannot be completed from the screen. The sheet items are in the same table (IDs starting with S-).' % (bcounts[F], bcounts[P], bcounts[O]),
      'من المشاكل الـ 22 السابقة: %d تم إصلاحها، %d جزئيًا، و%d ما زالت موجودة. أغلب مشاكل الانتقاء وأزرار القائمة وقائمة إنشاء لم تُلمس، فدورة التسليم ما زالت لا تكتمل من الشاشة. بنود الشيت في نفس الجدول (المعرّفات التي تبدأ بـ S-).' % (bcounts[F], bcounts[P], bcounts[O])),
    t('Most important finding: why a complete note cannot be saved', 'أهم نتيجة: لماذا لا يُحفظ مستند مكتمل'),
    t('Price List is mandatory but it opens empty, sits in a collapsed section, and the warning does not say which field is wrong. Choosing “Standard Selling” lets the note save. Fixing BUG-80 (default Standard Selling) and marking the missing field would close this.',
      'قائمة الأسعار إلزامية لكنها تفتح فاضية داخل قسم مغلق، والتحذير لا يحدد الحقل. اختيار «Standard Selling» يسمح بالحفظ. إصلاح BUG-80 (القيمة الافتراضية) وتمييز الحقل الناقص يحل المشكلة.'),
    SH1,
    t('Status of every item', 'حالة كل بند'), t('Item', 'البند'), t('Result', 'النتيجة'), t('What was seen', 'ما شوهد'), table(ROWS),
    t('Not covered yet', 'لم يُغطَّ بعد'),
    ''.join('<li>%s</li>' % t(a, b) for a, b in [
        ('Flows behind the missing Create menu, Save and Reopen (picking, Finish Picking, Deliver with stock effects, Return, Sales Invoice, Packing Slip, Shipment, Quality Inspection, Delivery Trip).', 'الدورات التي تعتمد على قائمة إنشاء والحفظ وإعادة الفتح (الانتقاء والتسليم وأثره على المخزون والمرتجع والفاتورة وغيرها).'),
        ('The Arabic interface, the comparison against the design file, serial / batch items and taxes with real tax accounts.', 'الواجهة العربية، والمقارنة بملف التصميم، والأصناف ذات السيريال والدفعات، والضرائب بحسابات ضريبة حقيقية.')]),
    t('Test data and rerun', 'بيانات الاختبار وإعادة التشغيل'),
    ''.join('<li>%s</li>' % t(a, b) for a, b in [
        ('Delivery notes created by the tests were kept (none deleted), for example MAT-DN-2026-00743 and 00746. The Administrator language was switched to English for the run and restored to Arabic.', 'إشعارات التسليم التي أنشأتها الاختبارات تُركت بدون حذف (مثل 00743 و00746). لغة Administrator اتغيرت للإنجليزية أثناء الاختبار ورجعت عربي.'),
        ('Rerun: npx playwright test srs-delivery-note-list srs-delivery-note-add srs-delivery-note-tabs srs-delivery-note-workflow dn-sheet --project=chromium --workers=1', 'إعادة التشغيل: <bdi dir="ltr">npx playwright test srs-delivery-note-list srs-delivery-note-add srs-delivery-note-tabs srs-delivery-note-workflow dn-sheet --project=chromium --workers=1</bdi>')])
) + SCRIPT + '\n'

import json as _json
def _latest(batch):
    m = {}
    try:
        for l in open('Shamel/si-results/%s.jsonl' % batch, encoding='utf-8'):
            j = _json.loads(l); m[j['id']] = j
    except FileNotFoundError:
        pass
    return m
# checks whose first result was wrong or meaningless are overridden / dropped
OVERRIDE = {'ER-13': (True, 'Pricing shows Price List Rate (currency and company), Margin Type, Margin Rate, Rate With Margin, Discount %, Discount Amount, Distributed Discount, Rate, Amount.'),
            'DNA-251': (True, 'Tax pop-up has "Tax included in basic rate".'), 'DNA-252': (True, 'Tax pop-up has "Included in paid amount".'), 'DNA-258': (True, 'Tax pop-up has "Do not recompute tax".'),
            'DNA-255': (True, 'Tax pop-up has Project and Cost Center lists.')}
DROP = {'DNA-186a', 'P1-0', 'P1-1', 'DNG-012', 'DNG-022', 'DNG-038', 'DNM-017', 'DNG-008', 'DNG-009', 'T3-0', 'DNA-218', 'DNA-230', 'ER-23', 'ER-19', 'ER-20', 'PRICE-1'}
BLOCKED = {'DNA-229', 'DNA-273', 'DNA-274', 'DNA-279'}
AREAS = [('Edit Row pop-up', 'نافذة تعديل الصف', 'dn-editrow'), ('Items table, taxes table, totals, discount', 'جدول الأصناف والضرائب والإجماليات والخصم', 'dn-tables'),
         ('General Info and More Info tabs', 'تبويبا المعلومات العامة والمزيد من المعلومات', 'dn-general'), ('Get Items From Sales Order pop-up', 'نافذة جلب الأصناف من أمر البيع', 'dn-so'), ('Serial and batch (settings changed temporarily and restored)', 'السيريال والدفعة (الإعدادات اتغيرت مؤقتًا ورجعت)', 'dn-serial'), ('Currency and exchange rate (setting changed temporarily and restored)', 'العملة وسعر الصرف (الإعداد اتغير مؤقتًا ورجع)', 'dn-fx'), ('Permissions and closed period', 'الصلاحيات والفترة المقفولة', 'dn-perm')]


def _rows(batch):
    out = ''
    for i, j in _latest(batch).items():
        if j['ok'] is None or i in DROP:
            continue
        ok, det = j['ok'], j['detail']
        if i in OVERRIDE:
            ok, det = OVERRIDE[i]
        tag = 'ok' if ok else 'bad'
        res = ('Passed', 'نجح') if ok else ('Failed', 'فشل')
        if i in BLOCKED and not ok:
            tag, res = 'low', ('Blocked', 'متوقف')
            det = 'Cannot be judged: the row rate is not fetched from the price list (PRICE-1), so totals stay empty. ' + det
        det = det.replace('<', '&lt;')
        out += '<tr><td><code>%s</code></td><td><b class="st %s">%s</b></td><td>%s<div class="ev">%s</div></td></tr>' % (i, tag, t(*res), j['text'].replace('<', '&lt;'), det[:260])
    return out


ROUND2 = ''.join('<h3>%s</h3><div class="wrap"><table><thead><tr><th>ID</th><th>%s</th><th>%s</th></tr></thead><tbody>%s</tbody></table></div>' % (t(a, b), t('Result', 'النتيجة'), t('Check and evidence', 'الفحص والدليل'), _rows(c)) for a, b, c in AREAS)

DESIGN = [
    ('Page title', 'The design file itself says "إضافة إذن تسليم", the same as the system. The Google Sheet asks for "إشعار التسليم". The BA must decide which wording is right.', 'ملف التصميم نفسه يقول «إضافة إذن تسليم» وهو نفس السيستم، والشيت يطلب «إشعار التسليم». القرار للـ BA.'),
    ('Sections', 'Design: Basic Information, Currency and Pricing, Picking Settings (إعدادات التجهيز), Items, Item Totals, Taxes and Charges, all collapsed. System: "العملة وقائمة الأسعار" and "إعدادات الانتقاء" (different wording) and Basic Information is open by default.', 'التصميم: الأقسام مغلقة وبأسماء «العملة والتسعير» و«إعدادات التجهيز». السيستم: «العملة وقائمة الأسعار» و«إعدادات الانتقاء» والمعلومات الأساسية مفتوحة.'),
    ('Tabs', 'Design: التفاصيل / المعلومات العامة / معلومات إضافية. System: التفاصيل / معلومات عامة / مزيد من المعلومات.', 'التصميم: «المعلومات العامة» و«معلومات إضافية». السيستم: «معلومات عامة» و«مزيد من المعلومات».'),
    ('Sales order button', 'Design: "إضافة من أمر البيع". System: "جلب الأصناف من أمر البيع".', 'التصميم «إضافة من أمر البيع» والسيستم «جلب الأصناف من أمر البيع».'),
    ('Page toolbar on Add', 'The design shows a toolbar on the Add screen (delete, share, print, attach, tag, assign, avatar group) and an "unsaved" chip beside the title. The system shows none of them on Add; its unsaved chip is at the top of the page.', 'التصميم يعرض أيقونات (حذف، مشاركة، طباعة، مرفقات، وسم، تعيين) وعلامة «غير محفوظة» بجوار العنوان في الإضافة. السيستم لا يعرضها في الإضافة.'),
    ('Items table columns', 'Design: Item, Warehouse (المخزن), Qty, Qty (stock UOM), Prepared Qty (الكمية المجهزة), with Edit Row and Delete icons and a gear. System: المستودع and الكمية المنتقاة instead; icons and gear are present.', 'التصميم: «المخزن» و«الكمية المجهزة». السيستم: «المستودع» و«الكمية المنتقاة».'),
    ('Totals blocks', 'Design: Final Total, Rounding Difference, Total After Rounding, in currency and in company currency. System: Grand Total, Rounding Adjustment, Rounded Total (different wording, same structure).', 'التصميم: «الإجمالي النهائي، فرق التقريب، الإجمالي بعد التقريب». السيستم: «الإجمالي الكلي، تسوية التقريب، الإجمالي بعد التقريب».'),
    ('Additional discount', 'Design marks "Apply discount on", "Additional discount %" and "Additional discount amount (currency)" as mandatory (red star). The system shows no star on them.', 'التصميم يعلّم «تطبيق الخصم على» و«النسبة» و«القيمة بالعملة» بنجمة إلزامي. السيستم بدون نجمة.'),
]
DESIGN += [
    ('List screen', 'Design: title "أذون التسليم" and sub-title "سجل أذون التسليم"; button "إضافة إذن تسليم"; search "البحث باستخدام الـID"; "كل الفلاتر", "الفلاتر المحفوظة", "إنشاء فلتر"; sort "آخر تحديث" with direction icon; refresh and "..." buttons; columns ID, الحالة (colored chips), التاريخ, الإجمالي, and two percentage columns. System: same buttons and filters, but the sort has no refresh / "..." icons, columns are ID, العنوان (Title), الحالة, "% Amount Billed" (English), "% تم إرجاعه", الإجمالي الكلي; there is no Date column and no colored status chips (plain text).', 'القايمة: التصميم فيه تاريخ وشرائح ألوان للحالة وزرا تحديث و«...». السيستم: بدون عمود التاريخ، وعمود «العنوان» زيادة، وعنوان «% Amount Billed» بالإنجليزي، والحالة نص عادي بدون ألوان.'),
    ('Details screen (draft / cancelled)', 'Design: toolbar (delete, share, print, attach, tag, assign, avatars), a "إنشاء" (Create) drop-down, tabs التفاصيل / المعلومات العامة / معلومات إضافية / السجلات المرتبطة with a count badge, status chip beside the title, and ONE bottom button: "اعتماد" for a draft and "إنشاء نسخة للتعديل" for a cancelled note. System: toolbar icons exist, but there is no Create menu, no count badge and no status chip beside the title; a draft shows "إغلاق / إلغاء / تقديم للانتقاء" and no Save or "اعتماد"; the cancelled note shows "إلغاء / إنشاء نسخة للتعديل".', 'التفاصيل: التصميم فيه قائمة «إنشاء» وعدّاد على تبويب السجلات وشريحة الحالة وزر واحد (اعتماد/نسخة للتعديل). السيستم: بدون قائمة إنشاء ولا عدّاد ولا شريحة، والمسودة أزرارها إغلاق/إلغاء/تقديم للانتقاء بدون حفظ أو اعتماد.'),
    ('Related records tab', 'Design: ten collapsible groups (sales invoices, packing slip, delivery trip, sales order, shipment, quality inspection, material request, purchase order, purchase receipt, stock entry), each a table of ID, creation date, created by. System: only the groups that have records are shown (checked on a note with a Packing Slip); the table headers are English ("Creation Date", "By") and the creator shows "Administrator None"; an empty note shows a "no related records" message.', 'السجلات المرتبطة: التصميم عشر مجموعات بجداول (المعرف، تاريخ الإنشاء، بواسطة). السيستم يعرض المجموعات التي لها سجلات فقط، وعناوين الجدول بالإنجليزي والمنشئ «Administrator None».'),
    ('General Info tab', 'Same three blocks and field order as the design (billing address, shipping address, company address, then Terms). Wording differs: design "عنوان إرسال الفاتورة / اسم عنوان الفاتورة / عنوان الشركة / بيانات جهة الاتصال" against system "عنوان الفاتورة / اسم عنوان العميل / عنوان المنشأة / تفاصيل جهة الاتصال"; design shipping block has a "تفاصيل" label, the system repeats "عنوان الشحن".', 'المعلومات العامة: نفس الكتل والترتيب، والفرق في التسمية (اسم عنوان الفاتورة/اسم عنوان العميل، عنوان الشركة/عنوان المنشأة، بيانات/تفاصيل جهة الاتصال) وتسمية كتلة الشحن.'),
    ('More Info tab', 'Design: Status shown as a colored chip; block "معلومات شركة النقل" with "شركة النقل", "رقم بوليصة الشحن", "تاريخ إصدار بوليصة الشحن" marked mandatory (red star), driver, delivery trip, vehicle number, driver name; then customer PO data. System: Status is plain text "Draft"; labels "الناقل", "رقم إيصال الناقل", "تاريخ إيصال الناقل" (no mandatory star); the other fields match.', 'المزيد من المعلومات: التصميم الحالة بشريحة ملونة وتاريخ إصدار البوليصة إلزامي بنجمة وتسميات «شركة النقل/رقم بوليصة الشحن». السيستم الحالة نص «Draft» والتسميات «الناقل/رقم إيصال الناقل» بدون نجمة.'),
]
DES_HTML = ''.join('<tr><td><b>%s</b></td><td>%s</td></tr>' % (a, t(b, c)) for a, b, c in DESIGN)

COV = [('List (TC-DNL)', 55, 46, 'Edit-field validation, bulk statuses, permissions'), ('Add - Details (TC-DNA)', 310, 206, 'Serial / batch, scanning, exchange rate, settings-dependent cases'),
       ('Add - Picking workflow (TC-DNW)', 39, 32, 'Blocked by BUG-74 (no Save)'), ('Add - General Info (TC-DNG)', 57, 50, 'Few address / contact cases'),
       ('Add - More Info (TC-DNM)', 51, 50, 'Letter Head print behaviour'), ('Details screen (TC-DND)', 76, 30, 'Create-menu flows blocked by BUG-77')]
COV_HTML = ''.join('<tr><td>%s</td><td class="n">%d</td><td class="n">%d</td><td>%s</td></tr>' % x for x in COV)

REC = [
    ('Serial / batch: the row checkbox "Use Serial No / Batch Fields" does not hide or show anything; the picker button, the bundle field, the Serial No and Batch No fields are always all visible.', 'السيريال والدفعة: علامة «استخدام حقول الرقم التسلسلي/التشغيلة» لا تخفي ولا تظهر شيئًا، فزر الاختيار وحقل الحزمة وحقلا السيريال والتشغيلة ظاهرين دايمًا.'),
    ('Exchange rate with the setting "Prompt user to add exchange rate": for a currency without a stored rate the rate stays empty and no prompt or message appears. With "Use API" the message explaining that the rate was not found is shown.', 'سعر الصرف مع إعداد «اطلب من المستخدم إضافة سعر»: لعملة بدون سعر مخزن يبقى السعر فاضيًا بدون أي طلب أو رسالة. ومع «استخدم الـ API» تظهر رسالة عدم وجود السعر.'),
    ('Permission case TC-DNL-055 could not be run: a second user cannot log in because the server has no outgoing email account (error 501 OutgoingEmailError at login). Settings for the QA user qa.dn.limited@example.com were created and kept. Needs either an email account on the test server or a test user the team provides.', 'حالة الصلاحيات TC-DNL-055 ما اتنفذتش: مستخدم ثاني لا يقدر يسجل الدخول لأن السيرفر بدون حساب بريد صادر (خطأ 501 عند الدخول). تم إنشاء مستخدم QA وتركه. المطلوب حساب بريد على السيرفر أو مستخدم اختبار من الفريق.'),
    ('Closed accounting period: a Delivery Note dated inside a closed period for the test company is refused by the server (checked through the API; the screen was not used).', 'الفترة المحاسبية المقفولة: السيرفر يرفض إشعار تسليم بتاريخ داخل فترة مقفولة للشركة التجريبية (اتفحص عبر الـ API ولم تُستخدم الشاشة).'),
    ('BUG-74 still present: a Draft has no Save button even after an edit; the screen shows "unsaved changes" but offers no way to save.', 'BUG-74 ما زال موجودًا: المسودة بدون زر حفظ حتى بعد التعديل، وتظهر «تغييرات غير محفوظة» بدون طريقة للحفظ.'),
    ('BUG-85 confirmed: a customer with a primary address, a shipping address and a primary contact gets none of them filled in General Info. Same for the company address and contact.', 'تأكيد BUG-85: عميل له عنوان رئيسي وعنوان شحن وجهة اتصال رئيسية ولا شيء منها يتعبأ في المعلومات العامة، وكذلك عنوان الشركة وجهة اتصالها.'),
    ('BUG-86 confirmed and wider: the address list returns 90 mixed addresses and the contact list 20 unrelated contacts, not only the customer\'s.', 'تأكيد BUG-86 وأوسع: قايمة العناوين 90 عنوانًا مختلطًا وقايمة جهات الاتصال 20 جهة غير تابعة للعميل.'),
    ('BUG-87 confirmed: choosing a Terms template puts its name in the content, not its text.', 'تأكيد BUG-87: اختيار قالب الشروط يضع اسمه في المحتوى بدل نصه.'),
    ('BUG-88 confirmed: the Transporter list offers 18 suppliers and none of them is marked as a transporter in the system.', 'تأكيد BUG-88: قايمة الناقل 18 موردًا وكلهم غير معلّمين كناقلين في السيستم.'),
    ('After "Get Items From Sales Order" the Customer field stays empty although the order has a customer.', 'بعد «جلب الأصناف من أمر البيع» يبقى حقل العميل فاضيًا رغم أن لأمر البيع عميلًا.'),
]
EXTRA = ('<section><h2>%s</h2><p>%s</p><div class="wrap"><table><thead><tr><th>%s</th><th class="n">%s</th><th class="n">%s</th><th>%s</th></tr></thead><tbody>%s</tbody></table></div></section>' % (
    t('Test case coverage', 'تغطية الـ test cases'),
    t('588 cases in the sheet. 414 are now run against the screen (70%). The other 174 are listed with the reason. The user decided: picking / Create cycles wait for the fixes of BUG-74 and BUG-77; drag and drop, the time picker and the camera are checked by hand. The permission case could not be run (see below).', 'الشيت فيه 588 حالة. تم تنفيذ 414 منها على الشاشة (70%). الـ 174 الباقية أسبابها: دورات الانتقاء وإنشاء تنتظر إصلاح BUG-74 وBUG-77، والسحب والإفلات ومنتقي الوقت والكاميرا بتفحص يدويًا، وحالة الصلاحيات ما اتنفذتش (التفاصيل تحت).'),
    t('Area', 'الجزء'), t('Cases', 'الحالات'), t('Run', 'نُفذت'), t('Not run: reason', 'لم تُنفذ: السبب'), COV_HTML)
    + '<section><h2>%s</h2><p>%s</p>%s</section>' % (t('Round 2 results: tables, popups and tabs', 'نتائج الجولة الثانية: الجداول والنوافذ والتبويبات'),
    t('PRICE-1: the row rate is sent to the server as 0 even with a valid Item Price (100, valid from today) in the chosen Price List, so item totals, tax amounts and discount amounts all stay empty. This blocks the totals checks.', 'PRICE-1: سعر السطر يُرسل للسيرفر 0 حتى مع وجود سعر صنف صالح (100 من النهارده) في قائمة الأسعار المختارة، فتبقى الإجماليات ومبالغ الضرائب والخصم فاضية، وده يوقف فحوص الإجماليات.'), ROUND2)
    + '<section><h2>%s</h2><div class="wrap"><table><tbody>%s</tbody></table></div></section>' % (t('Screens compared with the design file (all frames of the file received; done once)', 'مقارنة الشاشات بملف التصميم (كل إطارات الملف المستلم؛ تمت مرة واحدة)'), DES_HTML)
    + '<section><h2>%s</h2><ul>%s</ul></section>' % (t('Re-checks of earlier defects with controlled data', 'إعادة فحص باجات سابقة ببيانات مضبوطة'), ''.join('<li>%s</li>' % t(a, b) for a, b in REC)))
html = html.replace('</main>', EXTRA + '</main>', 1)

open('Shamel-test-cases/reports/delivery-note-retest-report.html', 'w', encoding='utf-8').write(html)
print(counts, bcounts, len(html))
