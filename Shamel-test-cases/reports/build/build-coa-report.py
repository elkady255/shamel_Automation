# Builds the bilingual Chart of Accounts (tree) report and appends the executed cases to the SRS markdown.
# Run from the repo root: python Shamel-test-cases/reports/build/build-coa-report.py
import base64
import json
import re

import pymupdf

ROOT = 'Shamel/coa-results/'
# the page style and language switch are shared with the Journal Entry report
_je = open('Shamel-test-cases/reports/build/build-je-report.py', encoding='utf-8').read()
CSS = _je[_je.index('<style>'):_je.index('</style>') + 8].replace('%%', '%')
SCRIPT = _je[_je.index('<script>'):_je.index('</script>') + 9]


def crop(path, box):
    pix = pymupdf.Pixmap(ROOT + path)
    doc = pymupdf.open()
    page = doc.new_page(width=pix.width, height=pix.height)
    page.insert_image(page.rect, pixmap=pix)
    out = page.get_pixmap(clip=pymupdf.Rect(*box))
    return 'data:image/png;base64,' + base64.b64encode(out.tobytes('png')).decode()


def t(en, ar):
    return '<span class="en">%s</span><span class="ar">%s</span>' % (en, ar)


# id -> bug
CASES = {
    'D01-1': '', 'D01-3': '', 'D01-4': 'COA-05', 'D01-6': 'COA-04', 'D01-7': 'COA-06', 'D01-8': 'COA-06', 'D01-9': '', 'D01-10': '',
    'D01-11': 'COA-01', 'D01-12': 'COA-01', 'D01-13': '', 'D02-1': '', 'D02-2': '', 'D02-3': 'COA-03', 'D02-4': 'COA-02', 'D02-5': 'COA-02',
    'D02-6': '', 'D02-7': '', 'D02-9': '', 'D03-4': 'COA-01', 'D03-5': 'COA-01', 'D03-6': 'COA-01', 'D03-7': 'COA-01', 'D07-5': '',
    'B02-4': '', 'B02-5': '', 'B10-1': '', 'B10-2': '', 'B10-3': 'COA-07', 'B10-4': 'COA-07',
}
res = {}
for batch in ('coa-b-details', 'coa-d-tree'):
    for line in open('Shamel/si-results/%s.jsonl' % batch, encoding='utf-8'):
        j = json.loads(line)
        if j['ok'] is not None and j['id'] in CASES:
            res[j['id']] = j
missing = [i for i in CASES if i not in res]
assert not missing, missing
wrong = [i for i, b in CASES.items() if bool(b) == res[i]['ok']]
assert not wrong, 'result and bug mapping disagree: %s' % wrong
total, passed = len(res), sum(1 for r in res.values() if r['ok'])

SHOT1 = crop('d01-tree.png', (26, 190, 1204, 1060))
SHOT2 = crop('d03-tree.png', (36, 750, 1204, 1050))
SHOT3 = crop('root-details.png', (26, 120, 1204, 460))

BUGS = [
    ('COA-01', 'High', 'عالية', 'No account balance, no Dr / Cr, no second currency', 'لا يظهر رصيد الحساب ولا مدين/دائن ولا العملة الثانية', 'p. 472',
     ['Open Chart of Accounts and choose a company that has ledger entries.', 'Expand the tree down to an account with entries (for example _EGS Test Co, QA-COA Group E1130, after a 500 debit and a USD 100 entry).'],
     ['افتح دليل الحسابات واختر شركة عليها قيود.', 'افتح الشجرة حتى حساب عليه قيود (مثلًا _EGS Test Co ثم QA-COA Group E1130 بعد قيد مدين 500 وقيد 100 دولار).'],
     'Every node shows its balance with Dr or Cr. A group shows the total of its ledgers. A foreign currency account shows both currencies with their codes.',
     'كل حساب يعرض رصيده مع مدين أو دائن، والحساب الرئيسي يعرض مجموع الفرعية، وحساب العملة الأجنبية يعرض العملتين بكوديهما.',
     'Only the number and name are shown. The tree service (get_account_tree) returns name, number, is_group, root_type and disabled, with no balance or currency.',
     'يظهر الرقم والاسم فقط. خدمة الشجرة (get_account_tree) تُرجع الاسم والرقم ونوع الحساب والجذر وحالة التعطيل، بدون رصيد أو عملة.', SHOT2),
    ('COA-02', 'High', 'عالية', 'Node actions are missing: Open, Delete, Add Child, View Ledger', 'أزرار الحساب غير موجودة: فتح، حذف، إضافة فرعي، عرض دفتر الأستاذ', 'p. 472-473',
     ['Select or hover a group account, then a ledger account, in the tree.'], ['حدّد أو مرّر على حساب رئيسي ثم حساب فرعي في الشجرة.'],
     'Group: Open, Delete, Add Child, View Ledger. Ledger: Open, Delete, View Ledger.', 'الحساب الرئيسي: فتح، حذف، إضافة فرعي، دفتر الأستاذ. الحساب الفرعي: فتح، حذف، دفتر الأستاذ.',
     'No action bar at all. Only the expand arrow and the name link exist, so a child account cannot be added and the ledger cannot be viewed from the tree. Note: the General Ledger screen is not built yet (the account details screen answers “this screen has not been built yet”).',
     'لا يوجد أي شريط أزرار. الموجود سهم الفتح ورابط الاسم فقط، فلا يمكن إضافة حساب فرعي أو عرض دفتر الأستاذ من الشجرة. ملاحظة: شاشة دفتر الأستاذ العام لم تُنشأ بعد (شاشة تفاصيل الحساب ترد «هذه الشاشة لم تُنشأ بعد»).', ''),
    ('COA-03', 'Medium', 'متوسطة', 'Clicking a group name leaves the tree instead of expanding it', 'الضغط على اسم الحساب الرئيسي يخرج من الشجرة بدلًا من فتحه', 'p. 472',
     ['Click the name of a group account.'], ['اضغط على اسم حساب رئيسي.'],
     'The group expands or collapses in place and its actions appear.', 'يُفتح أو يُغلق الحساب في مكانه وتظهر أزراره.',
     'The Account Details screen opens. Only the small arrow expands the group.', 'تُفتح شاشة تفاصيل الحساب. السهم الصغير فقط هو الذي يفتح الحساب.', ''),
    ('COA-04', 'Medium', 'متوسطة', 'No company root node, so no root-level Add Child or company ledger', 'لا توجد عقدة للشركة، ولا إضافة حساب على مستوى الجذر ولا دفتر أستاذ الشركة', 'p. 471',
     ['Open the tree of any company.'], ['افتح شجرة أي شركة.'],
     'The company is the top node. Clicking it shows the tree and the actions Add Child (new root group with Root Type) and View Ledger.',
     'الشركة هي العقدة الأولى، والضغط عليها يعرض الشجرة وزري إضافة فرعي (مجموعة جذرية مع نوع الجذر) ودفتر الأستاذ.',
     'The root accounts start directly under the company field. There is no company node and neither action.', 'تبدأ الحسابات الجذرية مباشرة تحت حقل الشركة، بدون عقدة للشركة وبدون الزرين.', SHOT1),
    ('COA-05', 'Medium', 'متوسطة', 'The company list has no “All” option', 'قائمة الشركات لا تحتوي على خيار «الكل»', 'p. 471',
     ['Open the Company list on the tree screen.'], ['افتح قائمة الشركة في شاشة الشجرة.'],
     '“All” shows one root node per company, each with its own tree.', 'خيار «الكل» يعرض عقدة لكل شركة ومعها شجرتها.', 'Only single companies are offered.', 'تظهر الشركات منفردة فقط.', ''),
    ('COA-06', 'Medium', 'متوسطة', 'Expand All and Collapse All are missing', 'زرا «توسيع الكل» و«طي الكل» غير موجودين', 'p. 474',
     ['Open the tree screen.'], ['افتح شاشة الشجرة.'], 'Two fixed page actions: Expand All and Collapse All.', 'زران ثابتان: توسيع الكل وطي الكل.',
     'Only “Back to list” is available; groups are opened one by one.', 'الموجود «العودة للقائمة» فقط، والحسابات تُفتح واحدًا واحدًا.', ''),
    ('COA-07', 'Medium', 'متوسطة', 'A predefined root account still offers Delete and rename', 'الحساب الجذري ما زال يعرض الحذف وتغيير الاسم', 'p. 473',
     ['Open the root account 1000 - Assets from the tree.', 'Look at the toolbar and the Actions menu.'], ['افتح الحساب الجذري 1000 - الأصول من الشجرة.', 'انظر إلى شريط الأيقونات وقائمة الإجراءات.'],
     'The form is read-only; Delete is not displayed and editing is not permitted.', 'الشاشة للقراءة فقط، وزر الحذف لا يظهر والتعديل غير مسموح.',
     'The form is read-only, but the Delete icon is shown and Actions opens “Update Account Name and Number”. Neither was submitted on the real account, so the server response was not checked.',
     'الشاشة للقراءة فقط، لكن أيقونة الحذف ظاهرة، و«الإجراءات» تفتح «تحديث اسم ورقم الحساب». لم يتم تنفيذ أي منهما على الحساب الحقيقي، فلم يُختبر رد السيرفر.', SHOT3),
]

WORKS = [
    ('The screen opens from the sidebar, and changing the company shows that company’s tree.', 'الشاشة تفتح من القائمة الجانبية، وتغيير الشركة يعرض شجرتها.'),
    ('The five root groups exist. The arrow expands and collapses a group; ledger accounts have no arrow.', 'المجموعات الجذرية الخمس موجودة. السهم يفتح ويغلق الحساب الرئيسي، والحسابات الفرعية بدون سهم.'),
    ('New accounts appear under their parent with number and name, and disabled accounts are marked.', 'الحسابات الجديدة تظهر تحت الأب برقمها واسمها، والحسابات المعطلة عليها علامة.'),
    ('“Chart of Accounts” from an account’s details opens the tree with that account expanded and highlighted.', '«دليل الحسابات» من تفاصيل الحساب يفتح الشجرة على الحساب مفتوحًا ومظللًا.'),
    ('Journal entries between new accounts, including a USD entry, post correctly to the ledger (checked in the database).', 'قيود اليومية بين الحسابات الجديدة، ومنها قيد بالدولار، تُرحّل بشكل صحيح (تم التحقق من قاعدة البيانات).'),
]

QUESTIONS = [
    ('1. The SRS shows a folder icon on group accounts. The screen shows an arrow and a “Group” badge instead. Is that accepted?', '1. الـ SRS يعرض أيقونة مجلد للحساب الرئيسي، والشاشة تعرض سهمًا وشارة «حساب رئيسي». هل هذا مقبول؟'),
    ('2. Adding an account under the parent company Ahmed Ebrahim CO. creates a copy in every subsidiary (54 companies) with no notice on the screen. This is not in the SRS. Should the user be told or asked to confirm?', '2. إضافة حساب تحت الشركة الأم Ahmed Ebrahim CO. تنشئ نسخة في كل الشركات التابعة (54 شركة) بدون أي تنبيه، وهذا غير مذكور في الـ SRS. هل يجب تنبيه المستخدم أو طلب تأكيد؟'),
]

NOT_TESTED = [
    ('Everything that depends on the missing buttons: Add Child dialogs, delete and View Ledger from the tree, and group descendant ledgers.', 'كل ما يعتمد على الأزرار غير الموجودة: نوافذ إضافة فرعي، والحذف ودفتر الأستاذ من الشجرة.'),
    ('Company permissions with a user other than Administrator, and the English interface.', 'صلاحيات الشركات بمستخدم غير Administrator، والواجهة الإنجليزية.'),
    ('The Account list, add and details screens are outside this report.', 'شاشات قائمة الحسابات وإضافتها وتفاصيلها خارج هذا التقرير.'),
]

DATA = [
    ('_EGS Test Co', 'QA-COA accounts under 981130 - QA-COA Group E1130; journal entries between them (remark QA-COA E2E)'),
    ('_ZATCA Invoice Test Co', 'QA-COA Cross E1130'),
    ('Ahmed Ebrahim CO. and subsidiaries', '108 accounts: QA-COA Group 006455 and QA-COA Offset 006455 in 54 companies (no entries on them)'),
]


def li(items):
    return ''.join('<li>%s</li>' % t(a, b) for a, b in items)


bug_html = ''
for (bid, sev, sev_ar, en, ar, page, s_en, s_ar, exp, exp_ar, act, act_ar, shot) in BUGS:
    bug_html += '''<article class="bug %s"><header><code>%s</code><span class="sev">%s</span><span class="pg">SRS %s</span></header>
<h3>%s</h3><ol class="en">%s</ol><ol class="ar">%s</ol>
<dl><dt>%s</dt><dd>%s</dd><dt>%s</dt><dd>%s</dd></dl>%s</article>''' % (
        sev.lower(), bid, t(sev, sev_ar), page, t(en, ar), ''.join('<li>%s</li>' % x for x in s_en), ''.join('<li>%s</li>' % x for x in s_ar),
        t('Expected', 'المتوقع'), t(exp, exp_ar), t('Actual', 'الفعلي'), t(act, act_ar),
        '<div class="shot"><img alt="Screenshot of the defect" src="%s"></div>' % shot if shot else '')

head = '''<title>Chart of Accounts QA</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=IBM+Plex+Mono:wght@500&display=swap">
'''
body = '''
<main id="doc" dir="ltr">
<div class="top"><div><h1>%s</h1><p class="meta">%s</p></div><button id="lang" type="button">العربية</button></div>
<section class="verdict"><div class="score">%d / %d%s <b>· %d</b></div><p>%s</p></section>
<section><h2>%s</h2>%s</section>
<section><h2>%s</h2><ul>%s</ul></section>
<section><h2>%s</h2><ul>%s</ul></section>
<section><h2>%s</h2><ul>%s</ul></section>
<section><h2>%s</h2><div class="wrap"><table class="data"><tbody>%s</tbody></table></div></section>
</main>
''' % (
    t('Chart of Accounts test report', 'تقرير اختبار دليل الحسابات'),
    t('test.hr.azzrk.com · /accounting/accounts/tree · compared with the Accounting SRS V1.0, pages 471-474 · 30 November 2026', 'test.hr.azzrk.com · ‎/accounting/accounts/tree · مقارنة بـ SRS الحسابات V1.0 صفحات 471-474 · 30 نوفمبر 2026'),
    passed, total, t(' passed', ' نجحت'), total - passed,
    t('The tree displays and expands correctly, but it is only a viewer. Balances, account actions, the company node, the “All” option and Expand / Collapse All are not there. Seven defects: two high and five medium.',
      'الشجرة تُعرض وتُفتح بشكل صحيح، لكنها للعرض فقط. الأرصدة، وأزرار الحساب، وعقدة الشركة، وخيار «الكل»، وتوسيع وطي الكل غير موجودة. سبع مشاكل: اثنتان عاليتان وخمس متوسطة.'),
    t('Defects', 'المشاكل'), bug_html,
    t('What works', 'ما يعمل'), li(WORKS),
    t('Questions for the BA and DEV', 'أسئلة لمحلل الأعمال والمطورين'), li(QUESTIONS),
    t('Not tested', 'لم يُختبر'), li(NOT_TESTED),
    t('Test data left on the system', 'بيانات الاختبار المتروكة على السيستم'), ''.join('<tr><td>%s</td><td>%s</td></tr>' % x for x in DATA))
html = head + CSS + body + SCRIPT + '\n'
open('Shamel-test-cases/reports/chart-of-accounts-bug-report.html', 'w', encoding='utf-8').write(html)

# executed cases appended to the SRS extract
MARK = '<!-- TEST CASES -->'
md = 'Shamel-test-cases/SRS-modules/SRS-Accounting-Chart-of-Accounts.md'
rows = ''.join('| COA-TC-%s | %s | %s | %s |\n' % (i, re.sub(r'\s+', ' ', res[i]['text']).replace('|', '/'), 'Passed' if res[i]['ok'] else 'FAILED', b) for i, b in CASES.items())
text = open(md, encoding='utf-8').read().split(MARK)[0].rstrip()
text += '\n\n%s\n\n# Test cases - Chart of Accounts tree (executed 2026-11-30 on test.hr.azzrk.com)\n\n> %d cases: %d passed, %d failed. Specs: `Shamel/coa-d-tree.spec.ts` (D), `Shamel/coa-b-details.spec.ts` (B02, B10).\n\n| ID | Test case (expected behaviour) | Result | Bug |\n|---|---|---|---|\n%s' % (MARK, total, passed, total - passed, rows)
open(md, 'w', encoding='utf-8').write(text)
print(total, passed, len(html), '%%' in CSS)
