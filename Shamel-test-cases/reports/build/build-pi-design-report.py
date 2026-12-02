# Builds the bilingual Purchase Invoice design-vs-system report (2026-12-02). Run from the repo root.
import base64

import pymupdf

_je = open('Shamel-test-cases/reports/build/build-je-report.py', encoding='utf-8').read()
CSS = _je[_je.index('<style>'):_je.index('</style>') + 8].replace('%%', '%')
SCRIPT = _je[_je.index('<script>'):_je.index('</script>') + 9]
D = 'Shamel-test-cases/design/purchase-invoice/'
S = 'Shamel/pi-results/'


def crop(path, box=None, scale=0.55):
    pix = pymupdf.Pixmap(path)
    doc = pymupdf.open(); page = doc.new_page(width=pix.width, height=pix.height); page.insert_image(page.rect, pixmap=pix)
    clip = pymupdf.Rect(*box) if box else None
    out = page.get_pixmap(clip=clip, matrix=pymupdf.Matrix(scale, scale))
    return 'data:image/png;base64,' + base64.b64encode(out.tobytes('png')).decode()


def t(en, ar):
    return '<span class="en">%s</span><span class="ar">%s</span>' % (en, ar)


# (id, area, severity, title en, title ar, detail en, detail ar, design image, design box, system image, system box)
DIFFS = [
    ('PI-D01', 'List', 'Low', 'Column and search wording', 'تسمية العمود والبحث',
     'Design: first column "ID" and search "البحث باستخدام الـID". System: "رقم الفاتورة" and "البحث برقم الفاتورة".', 'التصميم: عمود «ID» وبحث «البحث باستخدام الـID». السيستم: «رقم الفاتورة» و«البحث برقم الفاتورة».',
     'f-list.png', (100, 230, 1530, 420), 'sys-list.png', (40, 270, 1200, 470)),
    ('PI-D02', 'List', 'Medium', 'Purchase Invoices sits under Accounts, not under Purchase', 'فواتير الشراء موجودة تحت «الحسابات» وليس «الشراء»',
     'Design: the Purchase group lists Supplier Management, RFQ, Supplier Quotation, Purchase Orders, Purchase Invoices and Purchase Taxes. System: the screen opens at /accounting/purchase-invoices and its menu item is inside the Accounts group.', 'التصميم: مجموعة «الشراء» فيها فواتير الشراء. السيستم: الشاشة على مسار /accounting وعنصر القائمة داخل «الحسابات».',
     'f-list.png', (1565, 360, 1810, 620), 'sys-list.png', (1225, 10, 1490, 990)),
    ('PI-D03', 'List', 'Low', 'Bulk action bar wording', 'تسميات شريط الإجراءات',
     'Design: "محدد 2", "إسناد إلي", "إضافة وسم". System: "المحدد 2", "اسناد", "إضافة وسوم" (the Assign label also lacks the hamza).', 'التصميم: «محدد»، «إسناد إلي»، «إضافة وسم». السيستم: «المحدد»، «اسناد»، «إضافة وسوم».',
     'f-list-sel.png', (360, 915, 1275, 990), 'sys-list-sel.png', (145, 985, 1095, 1062)),
    ('PI-D04', 'List', 'Low', 'Date and currency formats', 'شكل التاريخ والعملة',
     'Design: dates 28/09/2026 and amounts "12,500 ر.س". System: dates 14-11-2026 and amounts "1,500.00 ريال سعودي". The details screen shows dates as 07/06/2025 while the Add screen shows 02-12-2026, so the system itself is inconsistent.', 'التصميم: 28/09/2026 و«ر.س». السيستم: 14-11-2026 و«ريال سعودي»، وشاشة التفاصيل بشكل 07/06/2025 بينما الإضافة 02-12-2026 (عدم اتساق).',
     'f-list.png', (110, 420, 1525, 520), 'sys-list.png', (60, 470, 1181, 560)),
    ('PI-D05', 'List', 'Low', 'Cancelled status spelling', 'كتابة حالة الإلغاء',
     'Design status chip "ملغي". System status "ملغى".', 'التصميم «ملغي» والسيستم «ملغى».',
     'f-list.png', (1040, 530, 1160, 570), 'sys-det-cancelled.png', (0, 0, 1500, 280)),
    ('PI-A01', 'Add', 'Medium', 'The Add screen has no toolbar and no extra action buttons', 'شاشة الإضافة بدون أيقونات الأدوات وأزرار الإجراءات',
     'Design shows, on the Add screen, the delete / share / print / attach / tag / assign icons, the avatar group, and the buttons "إضافة أصناف من", "عرض" and "إنشاء فحص جودة". System shows only "إضافة أصناف من". On the draft details screen the icons exist but "إنشاء فحص جودة" is still missing.', 'التصميم يعرض في الإضافة أيقونات الحذف والمشاركة والطباعة والمرفقات والوسوم والإسناد ومجموعة الصور وأزرار «عرض» و«إنشاء فحص جودة». السيستم يعرض «إضافة أصناف من» فقط، و«إنشاء فحص جودة» غير موجود حتى في تفاصيل المسودة.',
     'f-add-details.png', (60, 140, 1590, 275), 'sys-add-details.png', (30, 100, 1210, 240)),
    ('PI-A02', 'Add', 'Medium', 'Fields of the design that the system does not show', 'حقول في التصميم غير ظاهرة في السيستم',
     'Design shows "مدفوعة", "مرتجع مقابل فاتورة شراء", "تحديث المبلغ المفوتر في إيصال الشراء" and "مُعدّل من" on the Add form. System shows them only in the cases the SRS gives (return: "Return Against" and the billed-amount update; amended: "Amended From"). "Is Paid" is marked Hidden in the SRS, so the system hides it while the design shows it. Needs a BA decision: follow the design or the SRS.', 'التصميم يعرض «مدفوعة» و«مرتجع مقابل فاتورة شراء» و«تحديث المبلغ المفوتر في إيصال الشراء» و«مُعدّل من» في الإضافة. السيستم يعرضها في الحالات التي يحددها الـ SRS فقط، و«مدفوعة» مخفي في الـ SRS. محتاج قرار الـ BA: التصميم أم الـ SRS.',
     'f-add-details.png', (90, 730, 1565, 975), 'sys-add-details.png', (50, 770, 1190, 1060)),
    ('PI-A03', 'Add', 'Low', 'Required marks and time format of the posting fields', 'علامات الإلزام وشكل وقت الترحيل',
     'Design marks "وقت الترحيل" and "تاريخ الاستحقاق" with a red star and shows the time as "02:30 PM". The SRS says both are optional, and the system shows no star (it follows the SRS). The system time is 24-hour with seconds ("13:07:45") and the details screen shows "20:13:08".', 'التصميم يعلّم «وقت الترحيل» و«تاريخ الاستحقاق» بنجمة ويعرض الوقت «02:30 PM». الـ SRS يقول اختياريين والسيستم بدون نجمة. وقت السيستم 24 ساعة بالثواني.',
     'f-add-details.png', (90, 640, 1565, 725), 'sys-add-details.png', (50, 655, 1190, 750)),
    ('PI-A04', 'Add', 'Medium', 'Two sections of the design are missing', 'قسمان في التصميم غير موجودين',
     'Design sections after Basic Information: Currency and Price List, Items, Taxes and Charges, Totals, Additional Discount, "حساب الضرائب والرسوم" and "قواعد التسعير" (all collapsed). System has the first five only: "حساب الضرائب والرسوم" and "قواعد التسعير" are absent. Items is open by default in the system and collapsed in the design.', 'أقسام التصميم: العملة، الأصناف، الضرائب، الإجماليات، الخصم الإضافي، «حساب الضرائب والرسوم»، «قواعد التسعير». السيستم فيه الخمسة الأولى فقط، وقسم الأصناف مفتوح افتراضيًا بينما هو مغلق في التصميم.',
     'f-add-details.png', (90, 1090, 1565, 1670), 'sys-add-sections.png', None),
    ('PI-G01', 'Add - General Info', 'Medium', 'Advance payments: "include allocated only" toggle is missing', 'الدفعات المقدمة: مفتاح «تضمين الدفعات المخصصة فقط» غير موجود',
     'Design has two toggles: "تخصيص الدفعات المقدمة تلقائيًا (FIFO)" and "تضمين الدفعات المخصصة فقط". System has only the FIFO toggle.', 'التصميم فيه مفتاحان (FIFO) و«تضمين الدفعات المخصصة فقط»، والسيستم فيه مفتاح FIFO فقط.',
     'f-add-general.png', (70, 450, 1550, 505), 'sys-add-general.png', None),
    ('PI-M01', 'Add - More Info', 'Low', 'Print language shows English', 'لغة الطباعة تظهر English',
     'Design shows the print language as "العربية". On a new invoice the system shows "English".', 'التصميم يعرض لغة الطباعة «العربية» والسيستم يعرض «English» في الفاتورة الجديدة.',
     'f-add-more.png', (70, 730, 1560, 880), 'sys-add-more.png', None),
    ('PI-T01', 'Details', 'Low', 'Extra "عرض" menu and missing "إنشاء فحص جودة"', 'قائمة «عرض» زيادة وغياب «إنشاء فحص جودة»',
     'Design details toolbar: "إنشاء" and "الحالة" only. System adds a "عرض" menu (General Ledger) on every status, and a draft has no "إنشاء فحص جودة" button.', 'التصميم: «إنشاء» و«الحالة» فقط. السيستم يضيف قائمة «عرض» (دفتر الأستاذ) في كل الحالات.',
     'f-det-submitted.png', (45, 150, 560, 265), 'sys-det-submitted.png', (0, 0, 1500, 330)),
    ('PI-R01', 'Related records', 'Low', 'Group names and creator', 'أسماء المجموعات والمنشئ',
     'Design groups: أمر الشراء, إيصال استلام المشتريات, الأصل, سند التكلفة الإضافية, قيد الدفع, القيد اليومي, فاتورة المشتريات, التكرار التلقائي. System: أمر الشراء, إيصال الاستلام, الأصل, مستند تكلفة الوصول, سند الدفع, قيد اليومية, فاتورة الشراء, التكرار التلقائي. The "By" column shows "Administrator None" instead of the user name.', 'أسماء المجموعات مختلفة في خمس مجموعات، وعمود «بواسطة» يعرض «Administrator None».',
     'f-related.png', (65, 380, 1550, 1210), 'sys-related.png', (0, 150, 1500, 900)),
]

SRS_OK = [
    ('Company, Series and Supplier are mandatory (star shown); Supplier Name and Tax ID are read-only and filled from the supplier.', 'الشركة والسلسلة والمورد إلزاميين، واسم المورد والرقم الضريبي للقراءة فقط.'),
    ('Posting Date and Time are read-only until "Edit posting date and time" is switched on; the default is today and the current time.', 'تاريخ ووقت الترحيل للقراءة فقط حتى تفعيل «تعديل تاريخ ووقت الترحيل».'),
    ('"Update outstanding for self" is on by default; "Is Paid" is hidden; return fields appear only on return invoices (verified on a return).', '«تحديث المبلغ المستحق» مفعل افتراضيًا، و«مدفوعة» مخفي، وحقول المرتجع تظهر في الفاتورة المرتجعة فقط.'),
    ('Currency defaults to the company currency (SAR) with rate 1; Price List defaults to Standard Buying.', 'العملة افتراضيًا SAR وسعر الصرف 1 وقائمة الأسعار Standard Buying.'),
    ('List columns match the design exactly (checkbox, invoice, supplier, invoice status, debit status, refund status, posting date, due date, supplier invoice no., grand total) with coloured chips; the filter, saved filters, create filter, sort, refresh and "..." buttons exist.', 'أعمدة القايمة مطابقة للتصميم تمامًا مع شرائح الألوان، وأزرار الفلاتر والترتيب والتحديث موجودة.'),
    ('Details: Create menu (Receipt, Payment, Return / Debit Note), Status menu, a counter on the Related Records tab, Cancel on a submitted invoice, Amend on a cancelled one, Delete only for draft and cancelled invoices (SRS).', 'التفاصيل: قائمة إنشاء وقائمة الحالة وعدّاد السجلات المرتبطة، والإلغاء للمعتمدة والنسخة للتعديل للملغاة، والحذف للمسودة والملغاة فقط.'),
    ('The three tabs and their names match the design: التفاصيل, المعلومات العامة, المعلومات الاضافية; General Info has Advance Payments, Address and Contact, Payment Terms, Terms and Conditions; More Info has Status, Accounting Details and Print Settings.', 'التبويبات الثلاثة وأسماؤها مطابقة للتصميم بأقسامها.'),
]
NOT_DONE = [
    ('Pop-ups of the design (filters, Edit Row, tax and discount pop-ups, hold / release, return) and the empty state were not compared: the files contain about 40 pop-up frames and only the main screens were opened.', 'نوافذ التصميم (الفلاتر وتعديل الصف والضرائب والخصم والتعليق والمرتجع) والحالة الفارغة لم تُقارن: الملف فيه حوالي 40 إطارًا للنوافذ وتم فتح الشاشات الرئيسية فقط.'),
    ('The items table columns of the Add screen: the design shows the section collapsed, so no column list exists to compare.', 'أعمدة جدول الأصناف: التصميم يعرض القسم مغلقًا فلا توجد أعمدة للمقارنة.'),
    ('Behaviour of the SRS (calculations, validations, hold, return, payment) is outside this report: it compares screens with the design and checks the SRS field rules listed above.', 'سلوك الـ SRS (الحسابات والتحقق والتعليق والمرتجع والدفع) خارج هذا التقرير؛ وهو يقارن الشاشات بالتصميم ويتحقق من قواعد حقول الـ SRS المذكورة.'),
]

SEV = {'Medium': 'متوسطة', 'Low': 'منخفضة'}
html_diffs = ''
for (i, area, sev, te, ta, de, da, di, db, si, sb) in DIFFS:
    html_diffs += '''<article class="bug %s"><header><code>%s</code><span class="sev">%s</span><span class="pg">%s</span></header><h3>%s</h3><p>%s</p>
<div class="pair"><figure><figcaption>%s</figcaption><img alt="design" src="%s"></figure><figure><figcaption>%s</figcaption><img alt="system" src="%s"></figure></div></article>''' % (
        sev.lower(), i, t(sev, SEV[sev]), area, t(te, ta), t(de, da), t('Design', 'التصميم'), crop(D + di, db), t('System', 'السيستم'), crop(S + si, sb, 0.45))

n_med = sum(1 for d in DIFFS if d[2] == 'Medium'); n_low = len(DIFFS) - n_med
html = '''<title>Purchase Invoice Design Review</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=IBM+Plex+Mono:wght@500&display=swap">
''' + CSS + '''<style>.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}figure{margin:0;min-width:0}figcaption{color:var(--mute);font-size:13px;margin-bottom:4px}.pair img{width:100%%;border:1px solid var(--line);border-radius:6px}@media(max-width:700px){.pair{grid-template-columns:1fr}}</style>
<main id="doc" dir="ltr">
<div class="top"><div><h1>%s</h1><p class="meta">%s</p></div><button id="lang" type="button">العربية</button></div>
<section class="verdict"><div class="score">%d <b>· %d</b></div><p>%s</p></section>
<section><h2>%s</h2>%s</section>
<section><h2>%s</h2><ul>%s</ul></section>
<section><h2>%s</h2><ul>%s</ul></section>
</main>
''' % (
    t('Purchase Invoice: design compared with the system', 'فواتير الشراء: مقارنة التصميم بالسيستم'),
    t('test.hr.azzrk.com · /accounting/purchase-invoices · design file "فواتير الشراء" and Accounting SRS pages 188-258 · Arabic interface · 2 December 2026', 'test.hr.azzrk.com · ‎/accounting/purchase-invoices · ملف تصميم «فواتير الشراء» و SRS الحسابات صفحات 188-258 · الواجهة بالعربية · 2 ديسمبر 2026'),
    len(DIFFS), 0,
    t('%d differences found between the design and the system: %d medium and %d low. The screens are close: the list matches the design column for column. The main gaps are the missing toolbar on Add, two missing sections, the missing "include allocated only" toggle, fields that the design shows but the SRS hides, and the menu location. Three points need a BA decision because the design and the SRS disagree.' % (len(DIFFS), n_med, n_low),
      'تم العثور على %d اختلافًا بين التصميم والسيستم: %d متوسطة و%d منخفضة. الشاشات قريبة جدًا (القايمة مطابقة عمودًا بعمود). أهم الفجوات: غياب شريط الأدوات في الإضافة، وقسمان ناقصان، ومفتاح ناقص في الدفعات المقدمة، وحقول يعرضها التصميم ويخفيها الـ SRS، ومكان القائمة. ثلاث نقاط تحتاج قرار الـ BA لأن التصميم يخالف الـ SRS.' % (len(DIFFS), n_med, n_low)),
    t('Differences (one screenshot pair each)', 'الاختلافات (لقطة لكل اختلاف)'), html_diffs,
    t('What matches', 'ما هو مطابق'), ''.join('<li>%s</li>' % t(a, b) for a, b in SRS_OK),
    t('Not covered', 'لم يُغطَّ'), ''.join('<li>%s</li>' % t(a, b) for a, b in NOT_DONE)) + SCRIPT + '\n'
open('Shamel-test-cases/reports/purchase-invoice-design-report.html', 'w', encoding='utf-8').write(html)
print(len(DIFFS), n_med, n_low, len(html))
