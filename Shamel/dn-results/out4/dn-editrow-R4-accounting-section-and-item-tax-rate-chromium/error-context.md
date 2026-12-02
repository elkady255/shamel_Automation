# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dn-editrow.spec.ts >> R4 accounting section and item tax rate
- Location: Shamel\dn-editrow.spec.ts:74:5

# Error details

```
Error: ER-17 Item Tax Rate placeholder is translated in the Arabic interface Enter Item Tax Rate

expect(received).toBeTruthy()

Received: false
```

```
Error: ER-18 Item Tax Rate accepts numbers only x7y

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic:
      - generic:
        - generic [aria-hidden]:
          - generic:
            - complementary:
              - navigation:
                - button:
                  - generic: نظرة عامة
                - generic:
                  - button:
                    - generic: تقارير
                - generic:
                  - button:
                    - generic: البيانات الأساسية
                - generic:
                  - button:
                    - generic: البيانات
                - generic:
                  - button [expanded]:
                    - generic: المخزون
                  - generic:
                    - generic:
                      - button:
                        - generic: مجموعات الأصناف
                      - button:
                        - generic: الشركات المصنعة للأصناف
                      - button:
                        - generic: اصناف الاطراف
                      - button:
                        - generic: البيانات الأساسية للمخزون
                      - button:
                        - generic: الأرقام التسلسلية والتشغيلات
                      - button:
                        - generic: حركات المخزون
                      - button:
                        - generic: رحلة التوصيل
                      - button:
                        - generic: حزم المنتجات
                      - button:
                        - generic: قواعد الشحن
                      - button:
                        - generic: حجز المخزون
                      - button:
                        - generic: قائمة التعبئة
                      - button:
                        - generic: شحنة
                      - button:
                        - generic: إذن التسليم
                      - button:
                        - generic: فحوصات الجودة
                      - button:
                        - generic: إذن استلام
                      - button:
                        - generic: قيد مخزني
                      - button:
                        - generic: نوع القيد المخزني
                      - button:
                        - generic: حركة دفتر المخزون
                      - button:
                        - generic: وحدة التخزين
                      - button:
                        - generic: إعادة تقييم الأصناف
                      - button:
                        - generic: مستند تكلفة الوصول
                      - button:
                        - generic: تسوية المخزون
                      - button:
                        - generic: الإعدادات
                - generic:
                  - button:
                    - generic: الأصول
                - generic:
                  - button:
                    - generic: زاتكا
                - generic:
                  - button:
                    - generic: إدارة العملاء
                - generic:
                  - button:
                    - generic: البيع
                - generic:
                  - button:
                    - generic: نقطة البيع
                - generic:
                  - button:
                    - generic: الشراء
                - generic:
                  - button:
                    - generic: الحسابات
              - generic:
                - button:
                  - generic: تسجيل الخروج
            - main:
              - generic:
                - heading [level=1]: مرحباً Administrator !
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - paragraph: AN
                      - generic:
                        - generic: Administrator
                        - generic: admin@example.com
                  - generic:
                    - button
                    - generic: "72"
                  - generic:
                    - combobox
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - button
                      - heading [level=2]: إضافة إذن تسليم
                  - generic:
                    - button: تحديث موقع الصنف
                    - button: جلب الأصناف من أمر البيع
                  - generic:
                    - generic:
                      - button: التفاصيل
                      - button: معلومات عامة
                      - button: مزيد من المعلومات
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - button [expanded]:
                              - generic: المعلومات الأساسية
                          - generic:
                            - generic:
                              - generic:
                                - generic: العميل *
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: شركة *
                                - generic:
                                  - generic:
                                    - combobox: Ahmed Ebrahim CO.
                                    - button
                              - generic:
                                - generic: السلسلة *
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic:
                                  - generic: تعديل تاريخ ووقت الترحيل
                                  - generic:
                                    - checkbox
                            - generic:
                              - generic:
                                - generic: التاريخ
                                - generic: 2026-12-02
                              - generic:
                                - generic: وقت الترحيل
                                - generic:
                                  - textbox [disabled]: 11:09
                              - generic:
                                - generic: معدل من
                                - generic: بلا
                        - generic:
                          - generic:
                            - button:
                              - generic: العملة وقائمة الأسعار
                        - generic:
                          - generic:
                            - button:
                              - generic: إعدادات الانتقاء
                        - generic:
                          - generic:
                            - heading [level=3]: أصناف إذن التسليم
                            - button:
                              - generic: إضافة صف
                          - generic:
                            - generic:
                              - table:
                                - rowgroup:
                                  - row:
                                    - columnheader
                                    - columnheader:
                                      - generic: صنف *
                                    - columnheader:
                                      - generic: المستودع *
                                    - columnheader:
                                      - generic: الكمية *
                                    - columnheader: الكمية (بوحدة قياس المخزون)
                                    - columnheader: الكمية المنتقاة (بوحدة قياس المخزون)
                                    - columnheader:
                                      - button
                                - rowgroup:
                                  - row:
                                    - cell
                                    - cell:
                                      - generic:
                                        - generic:
                                          - combobox: PW-PS-ITEM-A
                                          - button
                                    - cell:
                                      - generic:
                                        - generic:
                                          - combobox [disabled]: Stores - E
                                          - button [disabled]
                                    - cell:
                                      - textbox:
                                        - /placeholder: "0"
                                    - cell:
                                      - textbox:
                                        - /placeholder: تلقائي
                                    - cell:
                                      - textbox [disabled]:
                                        - /placeholder: "0"
                                    - cell:
                                      - generic:
                                        - button
                                        - button
                          - generic:
                            - generic:
                              - generic: الكمية الإجمالية
                              - textbox:
                                - /placeholder: تلقائي
                                - text: "0"
                        - generic:
                          - generic:
                            - button:
                              - generic: إجماليات الأصناف
                        - generic:
                          - generic:
                            - button [expanded]:
                              - generic: الضرائب والرسوم
                          - generic:
                            - generic:
                              - generic:
                                - generic: فئة الضريبة
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: قاعدة الشحن
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: مصطلح التجارة الدولية
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                            - generic:
                              - generic:
                                - heading [level=3]: الضرائب والرسوم على المبيعات
                                - button:
                                  - generic: إضافة ضريبة
                              - generic:
                                - generic:
                                  - generic:
                                    - generic:
                                      - generic: لم تتم إضافة ضرائب بعد
                                      - generic: أضف ضرائب إلى إذن التسليم هذا.
                              - generic:
                                - generic:
                                  - generic: إجمالي الضرائب والرسوم (بعملة الشركة)
                                  - textbox:
                                    - /placeholder: تلقائي
                                - generic:
                                  - generic: إجمالي الضرائب والرسوم (بالعملة)
                                  - textbox:
                                    - /placeholder: تلقائي
                        - generic:
                          - generic:
                            - generic:
                              - heading [level=3]: الإجماليات (العملة)
                            - generic:
                              - generic:
                                - generic: الإجمالي الكلي (العملة)
                                - textbox:
                                  - /placeholder: تلقائي
                              - generic:
                                - generic: تسوية التقريب (العملة)
                                - textbox:
                                  - /placeholder: تلقائي
                              - generic:
                                - generic: الإجمالي بعد التقريب (العملة)
                                - textbox:
                                  - /placeholder: تلقائي
                          - generic:
                            - generic:
                              - heading [level=3]: الإجماليات (العملة الأساسية للشركة)
                            - generic:
                              - generic:
                                - generic: الإجمالي الكلي (العملة الأساسية للشركة)
                                - textbox:
                                  - /placeholder: تلقائي
                              - generic:
                                - generic: تسوية التقريب (العملة الأساسية للشركة)
                                - textbox:
                                  - /placeholder: تلقائي
                              - generic:
                                - generic: الإجمالي بعد التقريب (العملة الأساسية للشركة)
                                - textbox:
                                  - /placeholder: تلقائي
                          - generic:
                            - generic:
                              - heading [level=3]: الخصم الإضافي
                            - generic:
                              - generic:
                                - generic: تطبيق الخصم الإضافي على
                                - generic:
                                  - generic:
                                    - combobox
                                    - button
                              - generic:
                                - generic: نسبة الخصم الإضافي
                                - textbox:
                                  - /placeholder: "0"
                              - generic:
                                - generic: مبلغ الخصم الإضافي (العملة الأساسية للشركة)
                                - textbox:
                                  - /placeholder: تلقائي
                              - generic:
                                - generic: مبلغ الخصم الإضافي (العملة)
                                - textbox:
                                  - /placeholder: "0"
                    - generic:
                      - generic:
                        - button: إلغاء
                        - button: حفظ
        - dialog [ref=e2]:
          - generic [ref=e3]:
            - heading "تعديل الصف" [level=2] [ref=e4]
            - paragraph [ref=e5]: تعديل الصف
            - button "إغلاق" [ref=e6] [cursor=pointer]
          - generic [ref=e11]:
            - generic [ref=e12]:
              - button "معلومات الصنف" [expanded] [ref=e14] [cursor=pointer]
              - generic [ref=e20]:
                - generic [ref=e21]:
                  - generic [ref=e22]: صورة الصنف
                  - generic [ref=e23]: لا توجد صورة
                - generic [ref=e30]:
                  - generic [ref=e31]:
                    - generic [ref=e32]:
                      - generic [ref=e33]: صنف *
                      - generic [ref=e35]:
                        - combobox "اختر الصنف" [ref=e36]: PW-PS-ITEM-A
                        - button "Show popup" [ref=e37] [cursor=pointer]
                    - generic [ref=e40]:
                      - generic [ref=e41]: مجموعة الأصناف
                      - generic [ref=e42]: "-"
                    - generic [ref=e44]:
                      - generic [ref=e45]: اسم الصنف
                      - generic [ref=e46]: PW-PS-ITEM-A
                  - generic [ref=e48]:
                    - generic [ref=e49]:
                      - generic [ref=e50]: كود صنف العميل
                      - generic [ref=e51]: "-"
                    - generic [ref=e53]:
                      - generic [ref=e54]: اسم العلامة التجارية
                      - generic [ref=e55]: "-"
                  - generic [ref=e57]:
                    - generic [ref=e58]: الوصف
                    - textbox "أدخل الوصف" [ref=e59]
                    - generic [ref=e60]: 0/500
            - generic [ref=e61]:
              - button "المستودع والكمية" [expanded] [ref=e63] [cursor=pointer]
              - generic [ref=e69]:
                - generic [ref=e70]:
                  - generic [ref=e71]: المستودع *
                  - generic [ref=e73]:
                    - combobox "اختر المستودع" [disabled] [ref=e74]: Stores - E
                    - button "Show popup" [disabled] [ref=e75] [cursor=pointer]
                  - generic [ref=e78]: يتم تحديد المستودع تلقائيًا
                - generic [ref=e79]:
                  - generic [ref=e80]: الكمية *
                  - textbox [ref=e82]
                - generic [ref=e83]:
                  - generic [ref=e84]: وحدة القياس
                  - generic [ref=e86]:
                    - combobox "اختر وحدة القياس" [ref=e87]: Nos
                    - button "Show popup" [ref=e88] [cursor=pointer]
                - generic [ref=e91]:
                  - generic [ref=e92]: الكمية (بوحدة قياس المخزون)
                  - generic [ref=e93]: "-"
                - generic [ref=e95]:
                  - generic [ref=e96]: وحدة قياس المخزون
                  - generic [ref=e97]: Nos
                - generic [ref=e99]:
                  - generic [ref=e100]: عامل تحويل وحدة القياس
                  - generic [ref=e101]: "1"
                - generic [ref=e103]:
                  - generic [ref=e104]: الكمية المنتقاة (بوحدة قياس المخزون)
                  - textbox [ref=e106]
                - generic [ref=e107]:
                  - generic [ref=e108]: الكمية المرتجعة (بوحدة قياس المخزون)
                  - generic [ref=e109]: "-"
                - generic [ref=e111]:
                  - generic [ref=e112]: الكمية المحجوزة في المخزون (بوحدة قياس المخزون)
                  - generic [ref=e113]: "-"
                - generic [ref=e115]:
                  - generic [ref=e116]: الكمية المسلمة
                  - generic [ref=e117]: "-"
                - generic [ref=e119]:
                  - generic [ref=e120]: الكمية المتاحة (المستودع)
                  - generic [ref=e121]: "1227"
                - generic [ref=e123]:
                  - generic [ref=e124]: الكمية المتاحة (الشركة)
                  - generic [ref=e125]: "1230"
                - generic [ref=e127]:
                  - generic [ref=e128]: الكمية المتاحة للتشغيلة في المخزن المصدر
                  - generic [ref=e129]: "-"
                - generic [ref=e131]:
                  - generic [ref=e132]: الكمية المعبأة
                  - generic [ref=e133]: "-"
            - generic [ref=e135]:
              - button "التسعير" [expanded] [ref=e137] [cursor=pointer]
              - generic [ref=e143]:
                - generic [ref=e144]:
                  - generic [ref=e145]: سعر قائمة الأسعار (العملة)
                  - generic [ref=e146]: "10"
                - generic [ref=e148]:
                  - generic [ref=e149]: سعر قائمة الأسعار (بعملة الشركة)
                  - generic [ref=e150]: "-"
                - generic [ref=e152]:
                  - generic [ref=e153]: نوع الهامش
                  - generic [ref=e155]:
                    - combobox "اختر نوع الهامش" [ref=e156]
                    - button "Show popup" [ref=e157] [cursor=pointer]
                - generic [ref=e160]:
                  - generic [ref=e161]: معدل/مبلغ الهامش
                  - textbox [ref=e163]
                - generic [ref=e164]:
                  - generic [ref=e165]: السعر مع الهامش
                  - generic [ref=e166]: "-"
                - generic [ref=e168]:
                  - generic [ref=e169]: الخصم (%) على سعر قائمة الأسعار مع الهامش
                  - generic [ref=e170]: "-"
                - generic [ref=e172]:
                  - generic [ref=e173]: مبلغ الخصم
                  - generic [ref=e174]: "-"
                - generic [ref=e176]:
                  - generic [ref=e177]: مبلغ الخصم الموزع
                  - generic [ref=e178]: "-"
                - generic [ref=e180]:
                  - generic [ref=e181]: السعر مع الهامش (بعملة الشركة)
                  - generic [ref=e182]: "-"
                - generic [ref=e184]:
                  - generic [ref=e185]: السعر
                  - generic [ref=e186]: "-"
                - generic [ref=e188]:
                  - generic [ref=e189]: المبلغ
                  - textbox "تلقائي" [ref=e191]
                - generic [ref=e192]:
                  - generic [ref=e193]: السعر (بعملة الشركة)
                  - generic [ref=e194]: "-"
                - generic [ref=e196]:
                  - generic [ref=e197]: المبلغ (بعملة الشركة)
                  - generic [ref=e198]: "-"
            - generic [ref=e200]:
              - button "الضرائب والمبالغ" [expanded] [ref=e202] [cursor=pointer]
              - generic [ref=e208]:
                - generic [ref=e209]:
                  - generic [ref=e210]: قواعد التسعير
                  - generic [ref=e211]: "-"
                - generic [ref=e213]:
                  - generic [ref=e214]: سعر وحدة قياس المخزون
                  - generic [ref=e215]: "-"
                - generic [ref=e217]: منح العمولة
                - generic [ref=e222]:
                  - generic [ref=e223]: صافي السعر
                  - generic [ref=e224]: "-"
                - generic [ref=e226]:
                  - generic [ref=e227]: صافي المبلغ
                  - generic [ref=e228]: "-"
                - generic [ref=e230]:
                  - generic [ref=e231]: قالب ضريبة الصنف
                  - generic [ref=e232]: "-"
                - generic [ref=e234]:
                  - generic [ref=e235]: صافي السعر (بعملة الشركة)
                  - generic [ref=e236]: "-"
                - generic [ref=e238]:
                  - generic [ref=e239]: صافي المبلغ (بعملة الشركة)
                  - generic [ref=e240]: "-"
                - generic [ref=e242]:
                  - generic [ref=e243]: المبلغ المفوتر
                  - generic [ref=e244]: "-"
                - generic [ref=e246]:
                  - generic [ref=e247]: سعر الوارد
                  - generic [ref=e248]: "-"
            - generic [ref=e250]:
              - button "الوزن والجودة" [expanded] [ref=e252] [cursor=pointer]
              - generic [ref=e258]:
                - generic [ref=e259]:
                  - generic [ref=e260]: الوزن لكل وحدة
                  - generic [ref=e261]: "2"
                - generic [ref=e263]:
                  - generic [ref=e264]: وحدة قياس الوزن
                  - generic [ref=e265]: Kg
                - generic [ref=e267]:
                  - generic [ref=e268]: الوزن الإجمالي
                  - generic [ref=e269]: "2"
                - generic [ref=e271]:
                  - generic [ref=e272]: فحوصات الجودة
                  - generic [ref=e273]: "-"
                - generic [ref=e276]:
                  - generic [ref=e277]: السماح بتقييم صفري
                  - generic [ref=e278]:
                    - checkbox [ref=e279]
                    - generic [ref=e280] [cursor=pointer]
            - generic [ref=e281]:
              - button "المراجع" [expanded] [ref=e283] [cursor=pointer]
              - generic [ref=e289]:
                - generic [ref=e290]:
                  - generic [ref=e291]: مقابل أمر البيع
                  - generic [ref=e292]: "-"
                - generic [ref=e294]:
                  - generic [ref=e295]: مقابل صنف أمر البيع
                  - generic [ref=e296]: "-"
                - generic [ref=e298]:
                  - generic [ref=e299]: مقابل فاتورة البيع
                  - generic [ref=e300]: "-"
                - generic [ref=e302]:
                  - generic [ref=e303]: مقابل صنف فاتورة البيع
                  - generic [ref=e304]: "-"
                - generic [ref=e306]:
                  - generic [ref=e307]: مقابل صنف إذن التسليم
                  - generic [ref=e308]: "-"
            - generic [ref=e310]:
              - button "الرقم التسلسلي والتشغيلة" [expanded] [ref=e312] [cursor=pointer]
              - generic [ref=e318]:
                - button "اختيار الرقم التسلسلي/رقم التشغيلة" [ref=e320]
                - generic [ref=e321]:
                  - generic [ref=e322]: حزمة الرقم التسلسلي والتشغيلة
                  - generic [ref=e324]:
                    - combobox "اختيار الحزمة" [ref=e325]
                    - button "Show popup" [ref=e326] [cursor=pointer]
                - generic [ref=e330]:
                  - generic [ref=e331]: استخدام حقول الرقم التسلسلي/التشغيلة
                  - generic [ref=e332]:
                    - checkbox [checked]
                    - generic [ref=e333] [cursor=pointer]
                - generic [ref=e334]:
                  - generic [ref=e335]: الرقم التسلسلي
                  - textbox "أدخل الأرقام التسلسلية" [ref=e336]
                  - generic [ref=e337]: 0/500
                - generic [ref=e338]:
                  - generic [ref=e339]: رقم التشغيلة
                  - generic [ref=e341]:
                    - combobox "اختر التشغيلة" [ref=e342]
                    - button "Show popup" [ref=e343] [cursor=pointer]
            - generic [ref=e346]:
              - button "المحاسبة" [expanded] [ref=e348] [cursor=pointer]
              - generic [ref=e354]:
                - generic [ref=e355]:
                  - generic [ref=e356]: حساب المصروفات
                  - generic [ref=e358]:
                    - combobox "اختر الحساب" [ref=e359]
                    - button "Show popup" [ref=e360] [cursor=pointer]
                - generic [ref=e363]:
                  - generic [ref=e364]: معدل ضريبة الصنف
                  - textbox "Enter Item Tax Rate" [ref=e366]: x7y
                - generic [ref=e367]:
                  - generic [ref=e368]: مركز التكلفة
                  - generic [ref=e370]:
                    - combobox "اختر مركز التكلفة" [expanded] [active] [ref=e371]
                    - button "Show popup" [expanded] [ref=e372] [cursor=pointer]
                - generic [ref=e375]:
                  - generic [ref=e376]: المشروع
                  - generic [ref=e378]:
                    - combobox "اختر المشروع" [ref=e379]
                    - button "Show popup" [ref=e380] [cursor=pointer]
          - generic [ref=e384]:
            - button "حفظ" [ref=e385] [cursor=pointer]
            - button "إلغاء" [ref=e386] [cursor=pointer]
        - listbox [ref=e387]:
          - option "_EGS Test Co - EGST" [ref=e388] [cursor=pointer]
          - option "_ZATCA Invoice Test Co - ZITC" [ref=e389] [cursor=pointer]
          - option "101 - Main X - E" [ref=e390] [cursor=pointer]
          - option "1665654411 - Main-test - AMG" [ref=e391] [cursor=pointer]
          - option "Ahmed Ebrahim CO. - A - E" [ref=e392] [cursor=pointer]
          - option "Alarrab - العراب - Alarrab" [ref=e393] [cursor=pointer]
          - option "Ather - أثر - Ather" [ref=e394] [cursor=pointer]
          - option "Awayed - عوايد - Awayed" [ref=e395] [cursor=pointer]
          - option "Azzrk - أزرق - Azzrk" [ref=e396] [cursor=pointer]
          - option "Azzrk Influencer Group - AIG" [ref=e397] [cursor=pointer]
          - option "Azzrk Marketing Group - AMG" [ref=e398] [cursor=pointer]
          - option "Basma - بصمة - Basma" [ref=e399] [cursor=pointer]
          - option "Callva - كولفا - Callva" [ref=e400] [cursor=pointer]
          - option "Cold Azzrk - أزرق كولد - ColdAzz" [ref=e401] [cursor=pointer]
          - option "Danah - دانه - Danah" [ref=e402] [cursor=pointer]
          - option "Darb - درب - Darb" [ref=e403] [cursor=pointer]
          - option "Fadaa - فضاء - F" [ref=e404] [cursor=pointer]
          - option "Fazaa - فزعة - Fazaa" [ref=e405] [cursor=pointer]
          - option "Ghanaem - غنائم - Ghanaem" [ref=e406] [cursor=pointer]
          - option "Infugram - إنفوجرام - Infugram" [ref=e407] [cursor=pointer]
          - option "Infugram JOR - انفوجرام الاردن - Infugram JOR" [ref=e408] [cursor=pointer]
          - option "Khatwa - خطوة - Khatwa" [ref=e409] [cursor=pointer]
          - option "kllaket - كلاكيت - kllaket" [ref=e410] [cursor=pointer]
          - option "Knoz - كنوز - Knoz" [ref=e411] [cursor=pointer]
          - option "Kon Kuwait - كون الكويت - Kon KW" [ref=e412] [cursor=pointer]
          - option "Madar Solutions - مدار - Madar" [ref=e413] [cursor=pointer]
          - option "Main - AIG" [ref=e414] [cursor=pointer]
          - option "Main - Alarrab" [ref=e415] [cursor=pointer]
          - option "Main - Ather" [ref=e416] [cursor=pointer]
          - option "Main - Awayed" [ref=e417] [cursor=pointer]
          - option "Main - Azzrk" [ref=e418] [cursor=pointer]
          - option "Main - Basma" [ref=e419] [cursor=pointer]
          - option "Main - Callva" [ref=e420] [cursor=pointer]
          - option "Main - ColdAzz" [ref=e421] [cursor=pointer]
          - option "Main - Danah" [ref=e422] [cursor=pointer]
          - option "Main - Darb" [ref=e423] [cursor=pointer]
          - option "Main - EGST" [ref=e424] [cursor=pointer]
          - option "Main - F" [ref=e425] [cursor=pointer]
          - option "Main - Fazaa" [ref=e426] [cursor=pointer]
          - option "Main - Ghanaem" [ref=e427] [cursor=pointer]
          - option "Main - Infugram" [ref=e428] [cursor=pointer]
          - option "Main - Infugram JOR" [ref=e429] [cursor=pointer]
          - option "Main - Khatwa" [ref=e430] [cursor=pointer]
          - option "Main - kllaket" [ref=e431] [cursor=pointer]
          - option "Main - Knoz" [ref=e432] [cursor=pointer]
          - option "Main - Kon" [ref=e433] [cursor=pointer]
          - option "Main - Kon KW" [ref=e434] [cursor=pointer]
          - option "Main - M" [ref=e435] [cursor=pointer]
          - option "Main - Madar" [ref=e436] [cursor=pointer]
          - option "Main - Mardoud" [ref=e437] [cursor=pointer]
          - option "Main - Mersal" [ref=e438] [cursor=pointer]
          - option "Main - Naqodk" [ref=e439] [cursor=pointer]
          - option "Main - One Million" [ref=e440] [cursor=pointer]
          - option "Main - Phlog" [ref=e441] [cursor=pointer]
          - option "Main - Rawnaq" [ref=e442] [cursor=pointer]
          - option "Main - Revenue X" [ref=e443] [cursor=pointer]
          - option "Main - Rihal" [ref=e444] [cursor=pointer]
          - option "Main - Roaya" [ref=e445] [cursor=pointer]
          - option "Main - s" [ref=e446] [cursor=pointer]
          - option "Main - Sada" [ref=e447] [cursor=pointer]
          - option "Main - Sahm" [ref=e448] [cursor=pointer]
          - option "Main - Sallamat" [ref=e449] [cursor=pointer]
          - option "Main - Sanad" [ref=e450] [cursor=pointer]
          - option "Main - Shara" [ref=e451] [cursor=pointer]
          - option "Main - Shark" [ref=e452] [cursor=pointer]
          - option "Main - Sirrah" [ref=e453] [cursor=pointer]
          - option "Main - Sumoue" [ref=e454] [cursor=pointer]
          - option "Main - T" [ref=e455] [cursor=pointer]
          - option "Main - Taif" [ref=e456] [cursor=pointer]
          - option "Main - Tak" [ref=e457] [cursor=pointer]
          - option "Main - Talaa" [ref=e458] [cursor=pointer]
          - option "Main - Talaaie" [ref=e459] [cursor=pointer]
          - option "Main - Talab" [ref=e460] [cursor=pointer]
          - option "Main - TBE" [ref=e461] [cursor=pointer]
          - option "Main - Tg" [ref=e462] [cursor=pointer]
          - option "Main - Theme" [ref=e463] [cursor=pointer]
          - option "Main - Toollify" [ref=e464] [cursor=pointer]
          - option "Main - Trujena" [ref=e465] [cursor=pointer]
          - option "Main - Vision" [ref=e466] [cursor=pointer]
          - option "Main - Warrqa" [ref=e467] [cursor=pointer]
          - option "Main - Zad" [ref=e468] [cursor=pointer]
          - option "Main - Zakham" [ref=e469] [cursor=pointer]
          - option "Main - ZITC" [ref=e470] [cursor=pointer]
          - option "Main - Zyla" [ref=e471] [cursor=pointer]
          - option "Mardoud - مردود - Mardoud" [ref=e472] [cursor=pointer]
          - option "Mashourr - M" [ref=e473] [cursor=pointer]
          - option "Mersal - مرسال - Mersal" [ref=e474] [cursor=pointer]
          - option "no name - E" [ref=e475] [cursor=pointer]
          - option "One Million - ون مليون - One Million" [ref=e476] [cursor=pointer]
          - option "Phlog - فلوج - Phlog" [ref=e477] [cursor=pointer]
          - option "Rawnaq - رونق - Rawnaq" [ref=e478] [cursor=pointer]
          - option "Revenue X - ريفينيو اكس - Revenue X" [ref=e479] [cursor=pointer]
          - option "Rihal - رحال - Rihal" [ref=e480] [cursor=pointer]
          - option "Roaya - رؤية - Roaya" [ref=e481] [cursor=pointer]
          - option "Sada - صدى - Sada" [ref=e482] [cursor=pointer]
          - option "Sahm - سهم - Sahm" [ref=e483] [cursor=pointer]
          - option "Sallamat - سلامات - Sallamat" [ref=e484] [cursor=pointer]
          - option "Sanad - سند - Sanad" [ref=e485] [cursor=pointer]
          - option "shamel - s" [ref=e486] [cursor=pointer]
          - option "Shara - شارة - Shara" [ref=e487] [cursor=pointer]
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
      |                                                       ^ Error: ER-18 Item Tax Rate accepts numbers only x7y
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