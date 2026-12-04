# Prism Boost — السجل الموحّد للمراجعتين التربويتين المستقلتين

**الأساس:** commit `39fd888` (لم يتغيّر المحتوى بعده قبل هذه المرحلة) · **الفرع:** `feature/prism-impact` · **لم يُدمج ولم يُنشر.**

## 1. الملفات المستلمة (5 من 5)

| المراجعة | الملف | المحتوى | الحالة |
|---|---|---|---|
| Work | Prism_Boost_Final_Report_1.md | ملخص المراجعة والأولويات | استُلم وقُرئ |
| Work | Prism_Boost_Activity_Register_1.html | سجل 594 نشاطًا؛ كل تصحيح مباشر مربوط بمعرّف C | استُلم وقُرئ؛ 594 معرّفًا و203 مرجع C مطابقة للرسالة |
| Work | Prism_Boost_Message_for_Claude_2.md | 6 تغييرات عرض + 203 بندًا (C001–C203، 356 حقلًا) | استُلم وقُرئ |
| Dot | Prism_Boost_Claude_Brief.txt | 362 بندًا (PB-001–PB-362): 4 عاجل، 6 جوهرية، 187 لازم، 165 تحسين | استُلم وقُرئ |
| Dot | Prism_Boost_Independent_Audit.xlsx | الملخص، سجل 594 نشاطًا بـ15 معيارًا، التصحيحات (362)، الجلسات (108)، المصادر، المقارنة | استُلم وقُرئ؛ كل نشاط عليه ملاحظة يحيل إلى بند PB موجود |

## 2. منهج التوحيد

- طُبّق كل بند على نسخة الأساس، وفُحص في سياقه: السؤال، والمفتاح، والخيارات، والتلميحات، والنص المشترك، والعلاج.
- **204 بندًا من Dot** تمسّ الحقول نفسها التي عدّلتها Work. اعتُمدت في كل حالة صيغة واحدة:
  - الأصح تربويًا ولغويًا.
  - وعند التكافؤ: الأقرب إلى المحتوى الأصلي.
  - وفي المراسلات: الصيغة التي تحفظ فواصل الأسطر.
- لم يُطبَّق أي بند آليًا دون فحص.
- عُدّلت البنود التي تُنشئ إجابة ثانية صحيحة أو مشتتًا غير موجود أو تناقضًا مع النص، وذُكر السبب لكل منها.
- **التعديلات التابعة** التي فرضها الجمع بين المراجعتين مذكورة صراحةً (المصدر «دمج»).

**الحصيلة:**

| المصدر | القرار | العدد |
|---|---|---|
| Dot | اعتُمدت صيغة Work | 43 |
| Dot | مرفوض | 1 |
| Dot | مقبول | 145 |
| Dot | مقبول (بدل صيغة Work) | 150 |
| Dot | مقبول (مطابق لـ Work) | 7 |
| Dot | مقبول (واجهة) | 7 |
| Dot | مقبول بتعديل | 9 |
| Work | مستبدل بمراجعة Dot | 13 |
| Work | مقبول | 174 |
| Work | مقبول (مطابق لـ Dot) | 2 |
| Work | مقبول بتعديل | 4 |
| Work | مقبول جزئيًا | 10 |
| دمج | تعديل تابع | 1 |

## 3. بنود الواجهة والمحرك

| المرجع | البند | القرار | التنفيذ |
|---|---|---|---|
| Work 1 · Dot PB-011 | فواصل الأسطر في النماذج والرسائل | مقبول | `white-space: pre-line` على `.model` و`.example .en` و`.bank.lines .chip` و`.built.lines .chip` و`.answer-key li`. نماذج الرسائل مكتوبة بأسطر مستقلة، ويفرض ذلك اختبار دائم. |
| Work 2 · Dot PB-005 | تفريغ العلاج يبقى مخفيًا حتى الإجابة، ووضع القراءة | مقبول (موحّد) | `passageEl(item.recovery.passage, true)` ثم `RP.reveal()` بعد الإجابة. زر «الصوت لا يعمل؟ اقرأ النص للتدرّب.» قبل الإجابة، ويفتح تلقائيًا عند غياب الصوت البريطاني أو فشله. الجلسة المنجزة بالقراءة تظهر «أكملت التدرّب بالبديل النصي — تدرّب بمساعدة النص»، ولا تُمنح إتقانًا مستقلًا (mastered تصبح supported). |
| Work 3 · Dot PB-005 | تفضيل en-GB والبديل النصي | مقبول | اختيار صوت en-GB فقط؛ إن لم يوجد أو فشل التوليد تظهر «الصوت البريطاني غير متاح على هذا الجهاز؛ يمكنك التدرّب باستخدام النص.» مع النص. |
| Dot PB-007 | الحوار بصوت واحد | مقبول | كل دور يُنطق في جملة مستقلة، مع تبديل صوتين بريطانيين إن وُجدا، أو خفض طبقة المتحدث الثاني. لا تُنطق علامة الشرطة. نسخة القراءة تكتب «المتحدث الأول:» و«المتحدث الثاني:». |
| Work 4 · Dot PB-002 | إشعار البيانات الخيالية | مقبول (صيغة Dot الأشمل) | «استخدم أسماءً وتفاصيلَ خيالية، ولا تذكر اسمك الحقيقي أو عنوانك أو رقم هاتفك أو أي معلومات شخصية.» قبل كل خانة كتابة ونشاط تحدث. |
| Work 4 | عرض النموذج قبل الإنهاء | مقبول | «اطّلع على النموذج قبل الإنهاء (اختياري)» في الكتابة، وتبقى المقارنة الذاتية أساس التقييم. |
| Dot PB-002 | التدقيق الإملائي | مقبول | `spellcheck=false` و`autocorrect/autocapitalize=off`، وصيغة «لا يحفظ Prism Boost ما تكتبه، ولا يرسله إلى خادم للتطبيق.» المطلوب من المدرسة: ضبط أدوات الكتابة الخارجية في أجهزتها. |
| Dot PB-001 · Work 4 | الميكروفون والتعرّف على الكلام | مقبول (Dot)؛ ويُستبدل به إبقاء Work للإشعار | أُزيل التعرّف على الكلام وزر الميكروفون ولوحة الموافقة من نسخة الطلاب. يظهر بدلها: «تدرّب بصوتك، ثم راجع قائمة التحقق. لا يحتاج هذا النشاط إلى الميكروفون.» عُدّلت نصائح الأنشطة والوثائق تبعًا لذلك. |
| Work 5 | نص الوعد العام | مقبول | النص المعتمد حرفيًا في خريطة المسار، ورسالة «العب» مقيّدة بالأسئلة ذات الإجابة المحددة. |
| Dot PB-006 | «أكملت المسار كله!» دون استيفاء المعيار | مقبول | العنوان والبطاقة فقط عند إتقان الجلسات الست أو مراجعتها ذاتيًا. إن استُنفدت المحاولات: «جرّبت جميع الجلسات. يمكنك العودة للتدرّب من جديد.» |
| Dot PB-012 | قائمة التحقق تُقفل مع رسالة «عُد إلى الباقي» | مقبول | «راجعتَ n من m بنود. يمكنك التدرّب مجددًا لمراجعة البنود المتبقية.» |
| Work 6 | الوثائق | مقبول | signature-review وfinal-release: «المراسلات الودّية فقط: التحية، متن الرسالة، وخاتمة ودّية». خريطة المحتوى مطابقة (432 + 162). حُدّثت فقرات الميكروفون. |

## 4. ملاحظات الدمج

- **التحقق المستقل بعد الدمج:**
  - 482 قرارًا على مستوى الحقل و6 استبدالات كاملة طوبقت مع المحتوى النهائي، دون أي اختلاف.
  - إعادة تطبيق القرارات على الأساس تعيد المحتوى المعتمد حرفيًا.
  - صُحّح وصف ثلاثة بنود في السجل:
    - C062: حلّت محله صيغة Dot.
    - C177 وC178: يطابقان Dot.
  - لم يتغيّر المحتوى بهذا التصحيح.

- **C058:** قصدت Work النشاط العلاجي (سببها: «العلاج يعيد مهارة تمييز الاعتذار بدل اختبار الشكر»)، لكن موضعه في رسالتها كان النشاط الأساسي. طُبّق على العلاج، وبقي النشاط الأساسي سليمًا كما في Dot (PB-340).
- **حقل متداخل:** أثناء التطبيق كُتب حقل متداخل جديد (passage.audioText في g9-liste-s3-3) مفتاحًا حرفيًا فيه نقطة. صُحّح، وأُضيف اختبار دائم يمنع المفاتيح المنقوطة.
- **فحص الاقتباسات:** فُحص كل اقتباس إنجليزي في الشروح والتلميحات مقابل نصه المسموع أو المقروء بعد الدمج. صُحّح تعارض واحد (F-g9-liste-s2-2/recovery). المتبقي تعريفان سليمان: «in total» و«Join us… Together…».

## 5. سجل بنود المحتوى

| المرجع | المصدر | النشاط | الحقول | القرار | السبب |
|---|---|---|---|---|---|
| C001 | Work | `g7-gramm-s1-1` | hint, explain | مقبول | حصر القاعدة في الحاضر والفعل be. |
| C002 | Work | `g7-gramm-s1-3` | optionHints.is | مقبول | ضمير I مفرد أيضًا؛ الصيغة للمفرد الغائب. |
| C003 | Work | `g7-gramm-s2-2` | optionHints.are | مقبول | استبدال التعبير العامي في التلميح بالفصحى. |
| C004 | Work | `g7/grammar@grow-1` | lesson.en, lesson.ar, lesson.more | مقبول | قاعدة تهجئة -o تحتاج أمثلة محددة، مع توضيح السياق. |
| C005 | Work | `g7-gramm-s3-4` | prompt | مقبول | تحديد النسق المقبول آليًا لأن عبارة الزمن قابلة للتقديم أيضًا. |
| C006 | Work | `g7-gramm-s4-3` | tokens, explain | مقبول | مثال مدرسي محافظ ومحايد يحقق هدف القاعدة نفسه. |
| C007 | Work | `g7-gramm-s6-2` | optionHints.wait | مقبول | التلميح يستبعد الصيغة في هذا السياق بدل إطلاق حكم على المضارع البسيط. |
| C008 | Work | `g7-gramm-s6-4` | prompt | مقبول | تحديد موقع عبارة الزمن في سؤال ذي ترتيب ثابت. |
| C009 | Work | `g8/grammar@start-1` | lesson.ar | مقبول | توضيح شرط الحرف الساكن قبل y في الدرس العربي. |
| C010 | Work | `g8-gramm-s1-2/recovery` | prompt, explain | مقبول | كلا الخيارين carried وcarries يصلح دون قرينة زمنية. |
| C011 | Work | `g8-gramm-s1-4` | hint, explain | مقبول | حصر القاعدة في النمط مع استثناء w وx وy. |
| C012 | Work | `g8/grammar@grow-2` | lesson.en, lesson.ar, lesson.more | مقبول | some مقبولة في بعض الأسئلة، خصوصًا العرض والطلب. |
| C013 | Work | `g8-gramm-s4-2` | explain | مقبول | تدقيق التعميم في الشرح. |
| C014 | Work | `g8-gramm-s4-2/recovery` | prompt, options, explain | مستبدل بمراجعة Dot | اعتُمدت صيغة Dot (PB-084/085) الأقرب إلى الأصل. |
| C015 | Work | `g8/grammar@rise-1` | lesson.en, lesson.ar, lesson.example | مقبول | أضف توقعًا مبنيًا على دليل حاضر قبل قياسه. |
| C016 | Work | `g8-gramm-s6-3` | options, explain | مقبول | النموذج الأكثر شيوعًا في الإنجليزية البريطانية. |
| C017 | Work | `g9-gramm-s1-2` | explain | مقبول | تمييز نطق الأصل من الماضي والتصريف الثالث. |
| C018 | Work | `g9-gramm-s1-3` | tokens | مقبول | استخدام الاسم الرسمي الكامل للمعلم القطري. |
| C019 | Work | `g9/grammar@start-2` | lesson.example | مقبول | إزالة التقادم الزمني عن تكافؤ for وsince في المثال. |
| C020 | Work | `g9/grammar@grow-1` | lesson.ar | مقبول | التطابق بين الصيغة الإنجليزية والعربية. |
| C021 | Work | `g9-gramm-s3-3` | explain | مقبول | الشرح الحالي يصف الخيار الصحيح بأنه مبني للمعلوم، وترتيب الخيارات يتغير عند العرض. |
| C022 | Work | `g9-gramm-s4-4` | hint | مقبول | مصطلح عربي أدق عند تحويل المبني للمعلوم إلى المجهول. |
| C023 | Work | `g9/grammar@rise-1` | lesson.more | مقبول | لا تعمّم الحظر على كل استعمالات if. |
| C024 | Work | `g9-gramm-s5-2` | optionHints.will rain | مقبول | التلميح مرتبط بالتركيب المطلوب. |
| C025 | Work | `g9-gramm-s5-4` | fix, explain | مقبول | تصحيح واضح في الحقل المعروض للطالب. |
| C026 | Work | `g9/grammar@rise-2` | lesson.en, lesson.ar, lesson.more | مقبول | where للظرف المكاني وقد يأتي which بعد اسم مكان بحسب دوره. |
| C027 | Work | `g7-liste-s1-1` | hint | مقبول | الجملة الأولى تحية، والتلميح الحالي يكشف الدقائق. |
| C028 | Work | `g7-liste-s1-4` | explain | مقبول | الاقتباس الحالي معاد الصياغة مع أنه منسوب حرفيًا. |
| C029 | Work | `g7-liste-s4-4` | passage.audioText | مقبول | إسناد Mine إلى المتحدث المسمّى في السؤال. |
| C030 | Work | `g7-liste-s5-1` | hint, explain | مقبول | السبب قبل so في النص، والشرح ينسب اقتباسًا غير حرفي. |
| C031 | Work | `g7-liste-s5-2` | explain | مقبول | مطابقة الشرح للمسموع. |
| C032 | Work | `g7-liste-s6-2` | hint | مقبول | where من السؤال ولا تُنطق في الإعلان. |
| C033 | Work | `g7-liste-s6-4` | prompt, options, explain | مقبول | الساعة 9:30 مقبولة أيضًا عندما يُسأل عن الوصول عمومًا. |
| C034 | Work | `g8-liste-s1-3` | prompt, hint, explain | مقبول | موعد وجوب إعادة الكتاب لا يثبت عدم إعادته مبكرًا. |
| C035 | Work | `g8/listening@start-2` | lesson.example | مقبول | الريّ كل يوم تعميم زائد؛ استبدال الإجراء بتعليمات محددة في النص والناتج. |
| C036 | Work | `g8-liste-s2-4` | passage.audioText, answer, explain | مقبول | الترتيب يشمل تغطية البذرة، ويتجنب وصفًا عامًا لتواتر الري. |
| C037 | Work | `g8-liste-s3-2` | explain | مقبول | تصحيح الاقتباس المنسوب للمتسوق. |
| C038 | Work | `g8/listening@grow-2` | lesson.example, passage.audioText | مقبول جزئيًا | وضوح الترتيب الزمني في النموذج والمقطع. — لم يُطبَّق: passage.audioText (المقطع الأصلي سليم؛ اعتُمدت صيغة Dot المطابقة له (PB-100–102). قُبل تعديل المثال.) |
| C039 | Work | `g8-liste-s4-1` | explain | مستبدل بمراجعة Dot | اعتُمد شرح Dot المطابق للمقطع الأصلي (PB-100). |
| C040 | Work | `g8-liste-s4-2` | prompt, explain | مستبدل بمراجعة Dot | اعتُمدت صيغة Dot (PB-101/102). |
| C041 | Work | `g8-liste-s4-3` | hint | مقبول | instead ليست العلامة المباشرة لنوع ما يُحضر. |
| C042 | Work | `g8-liste-s5-1` | prompt, explain | مقبول | تمييز وقت الشعور وتصحيح الاقتباس. |
| C043 | Work | `g8-liste-s5-2` | hint | مقبول | العبارة في التلميح غير موجودة في المصدر. |
| C044 | Work | `g8-liste-s5-4` | passage.audioText, prompt | مقبول | عرِّف المتحدث وتجنب الإيحاء بأن الموقف الإيجابي سلبي بالكامل. |
| C045 | Work | `g8-liste-s6-1` | icons | مقبول | 👘 يرمز إلى كيمونو ياباني في سياق متحف تراث محلي. |
| C046 | Work | `g8-liste-s6-4` | passage.audioText, prompt, explain | مقبول جزئيًا | مصطلح متاحف قطر الرسمي، وحذف مدة حبس النفس غير اللازمة. — لم يُطبَّق: prompt (بقي السؤال الأصلي سليمًا مع مقطع Dot المعتمد (PB-107).) |
| C047 | Work | `g9/listening@start-1` | passage.audioText | مستبدل بمراجعة Dot | اعتُمد مقطع Dot (PB-004) الذي يبقي سؤال «من المتحدث الثاني؟» صالحًا. |
| C048 | Work | `g9-liste-s1-1` | explain | مستبدل بمراجعة Dot | اعتُمد شرح Dot المطابق (PB-149). |
| C049 | Work | `g9-liste-s1-2` | prompt, hint, explain | مستبدل بمراجعة Dot | اعتُمدت صيغة Dot (PB-151/152) ويبقى السؤال الأصلي. |
| C050 | Work | `g9-liste-s1-3/recovery` | passage.audioText, prompt, options, explain | مقبول | مطابقة العلاج مع استخراج حاجة المتحدث في مثال جديد. |
| C051 | Work | `g9-liste-s2-2/recovery` | prompt, options, answer, explain | مقبول | العلاج يتدرّب على التفصيلة الداعمة مثل السؤال الأصلي. |
| C052 | Work | `g9-liste-s2-4` | passage.audioText | مقبول | إزالة مقدار ثابت غير ضروري لفهم الفكرة العامة. |
| C053 | Work | `g9-liste-s3-3` | prompt, passage.audioText, items, explain | مقبول | تحويل المهمة إلى استماع بمقطع خاص، وإزالة ادعاء غير ثابت عن تردد القطارات. |
| C054 | Work | `g9-liste-s3-3/recovery` | passage.audioText, explain | مقبول بتعديل | قُبل «about» وأُبقي الرقم بالأرقام لأن النص يظهر بعد الإجابة. |
| C055 | Work | `g9-liste-s3-4` | options.0 | مقبول | الخيار الخاطئ يجب أن يكون قولًا ورد في المقطع. |
| C056 | Work | `g9-liste-s4-4` | passage.audioText | مقبول | تقديم الوصفة بوصفها طريقة واحدة من طرق التحضير. |
| C057 | Work | `g9-liste-s6-2` | explain | مقبول | مطابقة العبارة المقتبسة للتسجيل المقترح. |
| C058 | Work | `g9-liste-s6-3` | passage.audioText, prompt, options, explain | مقبول بتعديل | قصدت المراجعة النشاط العلاجي (سببها: «العلاج يعيد مهارة تمييز الاعتذار بدل اختبار الشكر.») لكن موضعها في رسالتها كان النشاط الأساسي؛ طُبّق على العلاج، وبقي النشاط الأساسي سليمًا. |
| C059 | Work | `g7-compr-s1-2` | explain | مقبول | مطابقة عبارة الدليل مع النص الكامل. |
| C060 | Work | `g7-compr-s1-4` | explain | مقبول | القول المنسوب للنص لا يطابقه حرفيًا. |
| C061 | Work | `g7-compr-s2-2` | prompt, explain | مقبول | لم يُعد القلم للمالك مباشرة؛ الدليل يدعم الاستنتاج دون ادعاء القطع. |
| C062 | Work | `g7-compr-s2-2/recovery` | passage.text, options.1 | مستبدل بمراجعة Dot | حلّت محله PB-017 وPB-018: صيغة Dot تزيل التباس his وهي أقرب إلى الأصل (he carried them to the man's car). |
| C063 | Work | `g7-compr-s2-4` | prompt | مقبول | المفتاح إعادة صياغة، فاسأل عن التصرف بدل الاقتباس. |
| C064 | Work | `g7-compr-s3-2/recovery` | passage.text, explain | مقبول | تعميم غرق القدم في الرمال غير لازم لفكرة التكيّف. |
| C065 | Work | `g7-compr-s5-3` | hint | مقبول | عبارة التلميح غير موجودة في النص. |
| C066 | Work | `g7-compr-s5-3/recovery` | passage.text, prompt, explain | مقبول | الفوز بعد التدريب لا يثبت وحده سبب الفوز. |
| C067 | Work | `g7-compr-s6-1` | prompt, explain | مقبول | الشعور استنتاج مرجّح. |
| C068 | Work | `g8/comprehension@start-1` | lesson.ar, passage.text | مقبول | لغة عربية طبيعية وإعلان أوضح في الوقت والإذن. |
| C069 | Work | `g8-compr-s1-2` | options.0, explain | مقبول | مواءمة الخيارات مع قيد الإذن المدرسي. |
| C070 | Work | `g8-compr-s1-3` | prompt, explain | مقبول | ذكر ولي الأمر كما في الإعلان المصحح. |
| C071 | Work | `g8-compr-s1-3/recovery` | options.0 | مقبول | توحيد نوع البدائل. |
| C072 | Work | `g8-compr-s2-2/recovery` | prompt, options.2, explain | مستبدل بمراجعة Dot | اعتُمدت صيغة Dot (PB-070/071) التي تبقي سؤال العلاج الأصلي. |
| C073 | Work | `g8/comprehension@grow-1` | lesson.example, passage.text | مقبول | جمع الورق لإعادة التدوير وحده لا يثبت أن المدرسة استخدمت ورقًا جديدًا أقل. |
| C074 | Work | `g8-compr-s3-3/recovery` | passage.text, options.0 | مقبول | أضف زمن نمو الأشجار حتى يظهر المسار السببي. |
| C075 | Work | `g8-compr-s4-2` | explain | مقبول | التقاط الصور وحده قرينة ضعيفة؛ أضف وصفًا قريبًا من الكلمة. |
| C076 | Work | `g8/comprehension@grow-2` | lesson.ar, passage.text | مقبول | تقوية القرينة السياقية للكلمتين spectacular وreluctant. |
| C077 | Work | `g8-compr-s4-3` | explain | مقبول | تحديث الشرح ليستشهد بالفعل بالقرينة. |
| C078 | Work | `g8-compr-s5-3` | prompt, explain | مقبول | النص لا يذكر تسليم المشروع؛ قِس الفعل الذي ورد. |
| C079 | Work | `g8/comprehension@rise-2` | lesson.more | مقبول | الأرقام والتواريخ يمكن التحقق منها وقد تكون خاطئة، ولا تكفي وحدها. |
| C080 | Work | `g8-compr-s6-3/recovery` | passage.text, explain | مقبول | المسافة الرسمية للماراثون. |
| C081 | Work | `g9/comprehension@start-1` | lesson.en, lesson.ar | مقبول | النص المعروض بلا عنوان؛ قد تظهر الفكرة بعد الجملة الأولى أو قبل الأخيرة. |
| C082 | Work | `g9-compr-s1-2/recovery` | prompt, passage.text, options, explain | مقبول | العلاج الحالي يسأل عن غرض تفصيلي؛ التمرين العلاجي الجديد يقيس الفكرة العامة. |
| C083 | Work | `g9-compr-s1-4` | explain | مقبول | تمييز دليل فائدة المجتمع ودليل فائدة المتطوّع. |
| C084 | Work | `g9/comprehension@start-2` | lesson.more | مقبول | النص المعروض قائمة مواعيد دون أعمدة. |
| C085 | Work | `g9-compr-s3-2` | options, explain | مقبول | خياران من خارج النص يتعارضان مع سؤال الاستدلال منه. |
| C086 | Work | `g9-compr-s3-4` | passage.text, hint, explain | مقبول | تثبيت معلومة المها وإزالة مدة تحمل العطش المطلقة. |
| C087 | Work | `g9/comprehension@grow-2` | lesson.en, lesson.ar, lesson.more | مقبول | this يمكن أن تشير إلى فعل أو فكرة، وهو ما يقيسه النشاط العلاجي. |
| C088 | Work | `g9-compr-s5-2/recovery` | passage.text, prompt, options, explain | مستبدل بمراجعة Dot | اعتُمدت صيغة Dot (PB-140) التي تبقي سؤال العلاج الأصلي. |
| C089 | Work | `g9-compr-s6-2/recovery` | options.0, explain | مقبول | عدم تحويل تتابع التدريب والفوز إلى سببية مؤكدة. |
| C090 | Work | `g9-compr-s6-4` | options.0 | مقبول | صياغة الملخص بحيث يشمل حضانة صغار الأسماك تحديدًا. |
| C091 | Work | `g7-vocab-s1-1` | options, icons | مقبول بتعديل | قُبل rubber؛ حُذفت الأيقونات غير الدقيقة بدل تركها فارغة (يتفق مع Dot PB-040). |
| C092 | Work | `g7-vocab-s1-2` | pairs.0.0, explain | مقبول | اعتماد لفظ الصف البريطاني والتعريف بالدبوس. |
| C093 | Work | `g7-vocab-s1-2/recovery` | explain | مقبول | staple هي التسمية الدقيقة. |
| C094 | Work | `g7-vocab-s2-2` | explain | مقبول | سياق ترتيب منطقي دون ادعاء أنه الترتيب الممكن الوحيد للجميع. |
| C095 | Work | `g7-vocab-s3-1` | prompt, hint, explain | مقبول | الحلاوة وحدها لا تميّز الفاكهة علميًا. |
| C096 | Work | `g7-vocab-s3-3` | prompt, hint, explain, icons | مقبول بتعديل | حُذفت الأيقونات (يتفق مع Dot PB-046). |
| C097 | Work | `g7-vocab-s3-3/recovery` | prompt, options, explain | مستبدل بمراجعة Dot | اعتُمدت صيغة Dot (PB-047/252) الأقرب إلى الأصل. |
| C098 | Work | `g7-vocab-s3-4` | prompt, explain | مقبول | dinner قد يكون وجبة منتصف اليوم في الاستعمال البريطاني، فحدد السياق. |
| C099 | Work | `g7-vocab-s6-2` | hint, explain | مقبول | make a mistake تلازم ثابت لا يفيد صنع منتج. |
| C100 | Work | `g8-vocab-s1-3` | prompt, hint, explain | مقبول | الراكب يُعرّف بدوره لا بمن دفع ثمن تذكرته. |
| C101 | Work | `g8-vocab-s2-4` | prompt, explain | مقبول | حصر الادعاء في بعض أنواع السلاحف البحرية. |
| C102 | Work | `g8/vocabulary@grow-1` | lesson.en, lesson.ar, lesson.more | مقبول | الدقة في شرح -ing؛ قد يصف شخصًا يسبّب الشعور. |
| C103 | Work | `g8-vocab-s3-1` | explain | مقبول | عدم تعميم -ing على الأشياء وحدها. |
| C104 | Work | `g8-vocab-s3-3` | prompt, explain | مقبول | السؤال استنتاجي؛ ابتسامة وعناق لا يثبتان شعورًا وحيدًا. |
| C105 | Work | `g8-vocab-s4-4` | explain | مقبول | الظرف نموذجي هنا، وكثيرًا ما ينتهي بـ -ly دون تعميم. |
| C106 | Work | `g8/vocabulary@rise-1` | lesson.ar | مقبول | تعبير نحوي أدق عربيًا. |
| C107 | Work | `g8-vocab-s6-3` | explain | مقبول | الغواص يجمع المحار بحثًا عن اللؤلؤ دون ضمان وجوده في كل محارة. |
| C108 | Work | `g8-vocab-s6-3/recovery` | prompt, options, explain | مقبول | المهمة الأصلية تقيس المصطلح التراثي نفسه، فاستبقِ التدريب على معنى الغوص. |
| C109 | Work | `g9-vocab-s2-3` | categories, hint, explain | مقبول | -ful لا يعني حرفيًا «مليء بـ» في كل مركّب. |
| C110 | Work | `g9-vocab-s2-4` | prompt, options, answer, hint, explain | مستبدل بمراجعة Dot | المراجعتان عالجتا المشكلة نفسها؛ اعتُمد نشاط Dot (PB-176) لأنه كامل ولا يحتاج مشتتًا مخترعًا مثل developful. |
| C111 | Work | `g7/writing-prompt@start-1` | lesson.en, lesson.ar | مقبول | السياق جملة خبرية بسيطة والقاعدة ليست لكل أنواع الجمل. |
| C112 | Work | `g7-writi-s2-4` | model, checklist | مقبول | الطلب اسم خيالي والنموذج بلا اسم، وقائمة التحقق لا تغطي الطول. |
| C113 | Work | `g7/writing-prompt@grow-1` | lesson.en, lesson.ar | مقبول | and تجمع أفكارًا متصلة ولا يلزم تماثلها. |
| C114 | Work | `g7-writi-s3-1` | prompt, optionHints.and | مقبول | and يمكن أن تربط جملتين متعارضتين؛ اطلب أداة التصريح بالتعارض. |
| C115 | Work | `g7-writi-s4-1` | hint, explain | مقبول | جملة because التابعة يمكن أن تبدأ جملة كاملة إن أعقبتها جملة رئيسة. |
| C116 | Work | `g7/writing-prompt@rise-1` | lesson.more | مقبول | الفاصلة بعد then ليست شرطًا مطلقًا؛ وتجنّب توقيت فجر ثابت في نموذج مستقل. |
| C117 | Work | `g7-writi-s5-4` | model | مقبول | صلاة الفجر مرتبطة بوقتها المتغيّر. |
| C118 | Work | `g7-writi-s6-1` | options, explain | مقبول | حصر مادة المراسلات في الأسلوب الودّي، بما في ذلك البدائل. |
| C119 | Work | `g7-writi-s6-2/recovery` | options, explain | مقبول | تمييز أجزاء رسالة ودّية واحدة دون عبارات رسمية. |
| C120 | Work | `g7-writi-s6-3` | checklist | مقبول | الدعوة في صيغة سؤال وتحتاج علامة استفهام. |
| C121 | Work | `g7-writi-s6-4` | prompt, model, checklist | مقبول | أضف مكان الحدث واضبط الشروط المطلوبة وعلامات الترقيم. |
| C122 | Work | `g8/writing-prompt@start-2` | lesson.more | مقبول | however يمكن أن يقع في مواضع مختلفة، وهنا تدرّب على موضعه الأول. |
| C123 | Work | `g8-writi-s2-4` | prompt, model | مقبول | النموذج لا يفي بمعيار المقارنتين؛ اذكر المعيار في الطلب أيضًا. |
| C124 | Work | `g8-writi-s4-2` | options.2 | مقبول | تحديد المقصود بالفرشاة. |
| C125 | Work | `g8-writi-s5-2/recovery` | prompt, explain | مقبول | حصر أولوية العمل داخل مجموعة خطوات الغرس. |
| C126 | Work | `g8-writi-s5-4` | prompt, model | مقبول | النموذج لا يحقق معيار السلامة ولا يذكر تقشير الموز. |
| C127 | Work | `g8-writi-s6-1` | options, explain | مقبول | تقتصر الخيارات على وظائف المراسلة الودّية. |
| C128 | Work | `g8-writi-s6-2/recovery` | options, explain | مقبول | حذف عبارات المراسلة الرسمية من البدائل. |
| C129 | Work | `g8-writi-s6-3` | model, checklist | مقبول | اطلب سؤالًا واحدًا، ونموذج من سطرين وعلامتي ترقيم مناسبتين. |
| C130 | Work | `g8-writi-s6-4` | prompt, model, checklist | مقبول | نموذج الرسالة بأسطر مستقلة، وتغطية عدد الجمل في التقييم. |
| C131 | Work | `g9/writing-prompt@start-2` | lesson.ar | مقبول | صِغ الاستخدام المستهدف لـ however دون تعميم على كل مواضع الكلمة. |
| C132 | Work | `g9-writi-s2-2` | optionHints.Although | مقبول | صياغة عربية واضحة للتلميح الخاص بـ Although. |
| C133 | Work | `g9-writi-s4-2` | prompt, categories, items, hint, explain | مستبدل بمراجعة Dot | المراجعتان عالجتا المشكلة نفسها؛ اعتُمد نشاط Dot الكامل (PB-183) مع علاجه. |
| C134 | Work | `g9-writi-s4-2/recovery` | options, explain | مستبدل بمراجعة Dot | مستبدل بمراجعة Dot: ضمن PB-183. |
| C135 | Work | `g9-writi-s4-3` | model, checklist | مقبول جزئيًا | تحديد مكان فعلي وتصحيح معيار علامة السؤال. — لم يُطبَّق: checklist (PB-184.) |
| C136 | Work | `g9-writi-s4-4` | prompt, model, checklist | مقبول | مطابقة عدد الجمل والزمان والمكان وحقول التقييم. |
| C137 | Work | `g9-writi-s5-2` | prompt | مقبول | الحكم على أهمية تفصيلة يحتاج النص أو موضوعًا معلومًا. |
| C138 | Work | `g9-writi-s5-4` | model | مقبول | أضف مثالًا حقيقيًا حتى يتسق النموذج مع القائمة. |
| C139 | Work | `g9/writing-prompt@rise-2` | lesson.example | مقبول | تشجير الساحة هو المقصود عوض الزراعة داخل الصف. |
| C140 | Work | `g9-writi-s6-3` | checklist | مقبول جزئيًا | النموذج يقفل بعلامة تعجب، والقائمة تطلب نقطة. — لم يُطبَّق: checklist (PB-191.) |
| C141 | Work | `g9-writi-s6-4` | prompt, model, checklist | مقبول جزئيًا | اذكر أسبابًا صريحة في الكتابة الإقناعية وأضف الشرط إلى المطلوب. — لم يُطبَّق: checklist (PB-360.) |
| C142 | Work | `g7-speak-s1-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C143 | Work | `g7-speak-s2-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C144 | Work | `g7-speak-s3-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C145 | Work | `g7-speak-s4-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C146 | Work | `g7-speak-s5-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C147 | Work | `g7-speak-s6-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C148 | Work | `g8-speak-s1-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C149 | Work | `g8-speak-s2-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C150 | Work | `g8-speak-s3-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C151 | Work | `g8-speak-s4-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C152 | Work | `g8-speak-s5-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C153 | Work | `g8-speak-s6-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C154 | Work | `g9-speak-s1-4` | checklist | مقبول جزئيًا | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. — لم يُطبَّق: checklist (اعتُمد تعديل Dot للبند غير المرتبط فقط (PB-160).) |
| C155 | Work | `g9-speak-s2-4` | checklist | مقبول | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. |
| C156 | Work | `g9-speak-s3-4` | checklist | مقبول جزئيًا | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. — لم يُطبَّق: checklist (PB-166.) |
| C157 | Work | `g9-speak-s4-4` | checklist | مقبول جزئيًا | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. — لم يُطبَّق: checklist (PB-168.) |
| C158 | Work | `g9-speak-s5-4` | checklist | مقبول جزئيًا | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. — لم يُطبَّق: checklist (PB-170.) |
| C159 | Work | `g9-speak-s6-4` | checklist | مقبول جزئيًا | معيار التقييم الذاتي مرتبط بالمطلوب المحدد بدل مطالبة عامة بسبب أو مثال. — لم يُطبَّق: checklist (PB-173.) |
| C160 | Work | `g7-speak-s1-2` | tips | مقبول | الإشعار يميّز التطبيق من معالجة المتصفح الصوتية. |
| C161 | Work | `g7-speak-s1-4` | prompt, tips | مقبول | توحيد المتطلب بين الطلب والتلميح والنموذج، وتعديل إشعار الخصوصية. |
| C162 | Work | `g7-speak-s2-2` | model | مقبول | عدم الإيحاء بوقت ثابت لصلاة الفجر. |
| C163 | Work | `g7-speak-s5-3` | model | مقبول | النموذج يلتزم حرفيًا باستبدال الفراغ في القالب. |
| C164 | Work | `g8-speak-s1-1` | explain | مقبول | السياق هو ما يتطلب إجابة بالماضي؛ did وحدها لا تقرر كل أنواع الردّ. |
| C165 | Work | `g8-speak-s2-4` | model | مقبول | صياغة سبب متصل بالمقترح وبتأثير الشجر بعد نموّه. |
| C166 | Work | `g8-speak-s3-4` | model | مقبول | النموذج ينفّذ طلب الاسم الخيالي. |
| C167 | Work | `g8-speak-s5-1` | explain | مقبول | السهر سبب محتمل للتعب وليس تشخيصًا أو حلًا مضمونًا. |
| C168 | Work | `g9-speak-s1-4` | prompt, model | مقبول | توحيد نطاق السؤال والنموذج ودعم الرأي بسببين متعلقين بالدروس. |
| C169 | Work | `g9-speak-s2-4` | model | مقبول | صياغة طبيعية تربط الإقرار بالرأي المخالف. |
| C170 | Work | `g9-speak-s3-2` | model | مقبول | ليس كل ما في القمامة قابلًا للتدوير؛ حدّد المادة. |
| C171 | Work | `g9-speak-s5-4` | prompt, model | مقبول | مثال قابل للتمثيل دون تعليمات ماء ساخن، وبأربع خطوات منسجمة مع التقييم. |
| C172 | Work | `g9/speaking@rise-2` | lesson.ar | مقبول | العربي يفرض سؤالًا بينما الأسلوب المستهدف يقبل افتتاحية Imagine. |
| C173 | Work | `g7/writing-prompt@rise-2` | lesson.example | مقبول | تعليم التنسيق الفعلي للتحية والمتن والختام والاسم. |
| C174 | Work | `g8/writing-prompt@rise-2` | lesson.example | مقبول | تعليم التنسيق الفعلي للتحية والمتن والختام والاسم. |
| C175 | Work | `g9/writing-prompt@grow-2` | lesson.example | مقبول | تعليم التنسيق الفعلي للتحية والمتن والختام والاسم. |
| C176 | Work | `g9/vocabulary@rise-2` | lesson.example | مقبول | إظهار تنسيق البريد الودّي في النموذج. |
| C177 | Work | `g7-writi-s6-2` | answer.3 | مقبول (مطابق لـ Dot) | تقديم الاسم بعد التحية الختامية في سطر منفصل. — قائمة الإجابة الكاملة في PB-261 تتضمن القيمة نفسها. |
| C178 | Work | `g8-writi-s6-2` | answer.3 | مقبول (مطابق لـ Dot) | تقديم الاسم بعد التحية الختامية في سطر منفصل. — قائمة الإجابة الكاملة في PB-130 تتضمن القيمة نفسها. |
| C179 | Work | `g7/speaking` | learn.0.en, learn.0.ar | مقبول | التعلّم بدون توفر صوت صالح على الجهاز. |
| C180 | Work | `g7-speak-s1-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C181 | Work | `g7-speak-s2-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C182 | Work | `g7-speak-s3-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C183 | Work | `g7-speak-s4-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C184 | Work | `g7-speak-s5-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C185 | Work | `g7-speak-s6-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C186 | Work | `g8/speaking` | learn.0.en, learn.0.ar | مقبول | التعلّم بدون توفر صوت صالح على الجهاز. |
| C187 | Work | `g8-speak-s1-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C188 | Work | `g8-speak-s2-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C189 | Work | `g8-speak-s3-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C190 | Work | `g8-speak-s4-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C191 | Work | `g8-speak-s5-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C192 | Work | `g8-speak-s6-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C193 | Work | `g9/speaking` | learn.0.en, learn.0.ar | مقبول | التعلّم بدون توفر صوت صالح على الجهاز. |
| C194 | Work | `g9-speak-s1-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C195 | Work | `g9-speak-s2-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C196 | Work | `g9-speak-s3-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C197 | Work | `g9-speak-s4-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C198 | Work | `g9-speak-s5-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C199 | Work | `g9-speak-s6-2` | prompt, checklist | مقبول | إتاحة التكرار بالقراءة عندما يتعذر التوليد الصوتي. |
| C200 | Work | `g9/listening@grow-1` | lesson.en, lesson.ar, lesson.more | مقبول | التاريخ والرقم قرينتان لإمكان الفحص وليسا إثباتًا. |
| C201 | Work | `g9-compr-s4-4` | passage.text, explain | مقبول | سرعة الطيران رقم غير مطلوب لاختبار إحالة الضمير. |
| C202 | Work | `g9-vocab-s1-2` | optionHints.unagree, optionHints.reagree | مقبول | النشاط يُقصي الكلمات المصطنعة في هذا السياق دون أحكام معجمية مطلقة. |
| C203 | Work | `g9-vocab-s5-2` | explain | مقبول | تحسين معايير التحقق بدل الاكتفاء باسم الكاتب والتاريخ. |
| PB-003 | Dot | `g9-liste-s6-2` | passage.audioText | مقبول | Do not imply a nearby area is safe despite a dangerous current. |
| PB-004 | Dot | `g9/listening#start-1` | passage.audioText | مقبول (بدل صيغة Work) | صيغة Dot تجعل المتحدث الثاني صيدليًا صراحةً، فيبقى سؤال «من المتحدث الثاني؟» الأصلي صالحًا، مع حذف تعليمات الجرعة. |
| PB-008 | Dot | `g8-gramm-s1-2/recovery` | prompt, explain | مقبول (بدل صيغة Work) | الصيغتان متقاربتان؛ اعتُمد شرح Dot لأنه يذكر قاعدة y→ied صراحةً. |
| PB-009 | Dot | `g8-liste-s1-3` | prompt, answer, hint, explain | مقبول (بدل صيغة Work) | عبارة صحيحة مباشرة مطابقة للمسموع (next week) بدل نفي غير مثبت؛ أقرب إلى مهارة التقاط التفصيل. |
| PB-010 | Dot | `g8-vocab-s1-4` | icons | مقبول | نشاط Master يختبر معنى single؛ السهم أحادي الاتجاه يعطي المعنى مباشرةً، ويستطيع الطالب اختيار الرمز من دون إظهار فهم المصطلح. |
| PB-013 | Dot | `g7-compr-s1-3/recovery` | answer | مقبول | The aunt grows lemons. |
| PB-014 | Dot | `g7-compr-s1-3/recovery` | explain | مقبول | Explain the matching reading clue for the revised key. |
| PB-015 | Dot | `g7-compr-s1-3/recovery` | options | مقبول | Use three interchangeable objects; retain the current passage. |
| PB-016 | Dot | `g7-compr-s1-3/recovery` | prompt | مقبول | The parent targets the object of grows but the original recovery asks where. |
| PB-017 | Dot | `g7-compr-s2-2/recovery` | options | مقبول (بدل صيغة Work) | أقرب إلى الأصل مع إزالة التباس his. |
| PB-018 | Dot | `g7-compr-s2-2/recovery` | passage.text | مقبول (بدل صيغة Work) | أقرب إلى الأصل مع إزالة التباس his. |
| PB-019 | Dot | `g7-compr-s3-2/recovery` | passage.text | اعتُمدت صيغة Work | صيغة Work أبسط لطالب الصف السابع وتعالج المشكلة نفسها. |
| PB-020 | Dot | `g7-compr-s4-4` | prompt | مقبول | The sequence includes dinner and a before-bed activity, not only afternoon. |
| PB-021 | Dot | `g7-compr-s5-3` | hint | اعتُمدت صيغة Work | تلميح Work أوضح. |
| PB-022 | Dot | `g7/grammar#grow-1` | lesson.more | اعتُمدت صيغة Work | متكافئتان؛ صيغة Work أوضح. |
| PB-023 | Dot | `g7-liste-s4-4` | passage.audioText | مقبول (مطابق لـ Work) | Connect the first-person recording to the person named in the question. |
| PB-024 | Dot | `g7-liste-s5-1` | hint | اعتُمدت صيغة Work | متكافئتان؛ تلميح Work أوضح. |
| PB-025 | Dot | `g7-liste-s5-3/recovery` | answer | مقبول | Noora takes her coat in the unchanged audio. |
| PB-026 | Dot | `g7-liste-s5-3/recovery` | explain | مقبول | Explanation addresses the revised key. |
| PB-027 | Dot | `g7-liste-s5-3/recovery` | options | مقبول | Retain the same spoken text and switch to three object choices. |
| PB-028 | Dot | `g7-liste-s5-3/recovery` | prompt | مقبول | The parent assesses the object Omar takes, while the recovery tests a reason. Restore target alignment. |
| PB-029 | Dot | `g7-liste-s6-4` | prompt | اعتُمدت صيغة Work | صيغة Work تطابق كلمة welcome المسموعة. |
| PB-030 | Dot | `g7-speak-s1-2` | tips | مقبول بتعديل | أُزيل التعرّف على الكلام من نسخة الطلاب (PB-001)، فعُدّل إشعار الخصوصية تبعًا لذلك. |
| PB-031 | Dot | `g7-speak-s1-4` | tips | مقبول بتعديل | أُزيل التعرّف على الكلام من نسخة الطلاب (PB-001)، فعُدّل إشعار الخصوصية تبعًا لذلك. |
| PB-032 | Dot | `g7-speak-s2-2` | model | مقبول (بدل صيغة Work) | نموذج طبيعي لا يحدد وقتًا ثابتًا للفجر. |
| PB-033 | Dot | `g7-speak-s2-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب بكل بنودها. |
| PB-034 | Dot | `g7-speak-s3-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب بكل بنودها. |
| PB-035 | Dot | `g7-speak-s5-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب بكل بنودها. |
| PB-036 | Dot | `g7-speak-s6-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب وتشمل حماية الخصوصية. |
| PB-037 | Dot | `g7-speak-s6-4` | prompt | مقبول | Prefer a fictional layout in tasks where voice may go to a browser provider. |
| PB-038 | Dot | `g7/speaking#pack` | learn.1.ar | مقبول | Align the bilingual privacy statement with the optional browser speech service. |
| PB-039 | Dot | `g7/speaking#pack` | learn.1.en | مقبول | Pack-wide instruction currently invites learners to share real personal details. |
| PB-040 | Dot | `g7-vocab-s1-1` | icons | مقبول (بدل صيغة Work) | اتفقت المراجعتان على عدم دقة الأيقونات؛ حُذف الحقل بدل ترك أيقونات فارغة. |
| PB-041 | Dot | `g7-vocab-s1-3/recovery` | answer | مقبول | The word under remediation is sharpener. |
| PB-042 | Dot | `g7-vocab-s1-3/recovery` | explain | مقبول | Explain the key target. |
| PB-043 | Dot | `g7-vocab-s1-3/recovery` | options | مقبول | Use plausible classroom items and key sharpener. |
| PB-044 | Dot | `g7-vocab-s1-3/recovery` | prompt | مقبول | Recovery should revisit the unfamiliar word tested by the parent rather than a different classroom tool. |
| PB-045 | Dot | `g7-vocab-s3-3` | explain | مقبول (بدل صيغة Work) | شرح أوضح للخيارات الثلاثة. |
| PB-046 | Dot | `g7-vocab-s3-3` | icons | مقبول (بدل صيغة Work) | اتفقت المراجعتان؛ حُذف الحقل بدل ترك أيقونة فارغة. |
| PB-047 | Dot | `g7-vocab-s3-3/recovery` | explain | مقبول (بدل صيغة Work) | يبقي سؤال العلاج الأصلي مع شرح متحفّظ صحيًا. |
| PB-048 | Dot | `g7-vocab-s4-2/recovery` | explain | مقبول | Make feedback address the retained learning target. |
| PB-049 | Dot | `g7-vocab-s4-2/recovery` | options | مقبول | Retain index zero for the target adjective. |
| PB-050 | Dot | `g7-vocab-s4-2/recovery` | prompt | مقبول | Parent assesses generous; recovery currently shifts to patient. |
| PB-051 | Dot | `g7-writi-s3-1` | optionHints.and | مقبول (بدل صيغة Work) | تلميح أدق: and ممكنة نحويًا لكن but توضّح التضاد. |
| PB-052 | Dot | `g7-writi-s3-1` | prompt | اعتُمدت صيغة Work | صيغة Work تضع الفاصلة قبل but كما هو معتاد. |
| PB-053 | Dot | `g7-writi-s4-1` | explain | اعتُمدت صيغة Work | شرح Work يذكر جواز تقديم جملة because. |
| PB-054 | Dot | `g7-writi-s4-2` | prompt | مقبول | The option and can form a grammatical coordination; make the intended reason explicit. |
| PB-055 | Dot | `g7-writi-s5-4` | model | اعتُمدت صيغة Work | نموذج Dot يكرر with my family مرتين. |
| PB-056 | Dot | `g7-writi-s6-1` | explain | اعتُمدت صيغة Work | خيارات Work أوضح وظيفيًا ومطابقة لشرحها. |
| PB-057 | Dot | `g7-writi-s6-1` | options | اعتُمدت صيغة Work | خيارات Work أوضح وظيفيًا. |
| PB-058 | Dot | `g7-writi-s6-2/recovery` | options | اعتُمدت صيغة Work | متكافئتان؛ خيارات Work مطابقة لشرحها. |
| PB-059 | Dot | `g7-writi-s6-3` | checklist | مقبول (بدل صيغة Work) | تضيف بند عدم كتابة عنوان حقيقي، متسقًا مع الطلب المعدّل. |
| PB-060 | Dot | `g7-writi-s6-3` | prompt | مقبول | Explain the required time in the prompt and protect against real addresses. |
| PB-061 | Dot | `g7-writi-s6-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق أشمل لمطلوب النشاط. |
| PB-062 | Dot | `g7-writi-s6-4` | model | اعتُمدت صيغة Work | نموذج Work يحفظ فواصل الأسطر المطلوبة. |
| PB-063 | Dot | `g7-writi-s6-4` | prompt | اعتُمدت صيغة Work | متكافئتان. |
| PB-064 | Dot | `g7/writing-prompt#grow-1` | lesson.ar | مقبول (بدل صيغة Work) | أبسط لطالب الصف السابع. |
| PB-065 | Dot | `g7/writing-prompt#grow-1` | lesson.en | مقبول (بدل صيغة Work) | أبسط لطالب الصف السابع. |
| PB-066 | Dot | `g7/writing-prompt#grow-2` | lesson.more | مقبول | A standalone because-clause can answer a Why? question naturally; specify the complete-statement context. |
| PB-067 | Dot | `g7/writing-prompt#rise-2` | lesson.example | اعتُمدت صيغة Work | مثال Work يحفظ فواصل الأسطر. |
| PB-068 | Dot | `g7/writing-prompt#start-1` | lesson.ar | مقبول (بدل صيغة Work) | إضافة «في الإنجليزية» تمنع تعميم القاعدة على العربية. |
| PB-069 | Dot | `g7/writing-prompt#start-1` | lesson.en | مقبول (بدل صيغة Work) | مطابق لمقترح Work. |
| PB-070 | Dot | `g8-compr-s2-2/recovery` | options | مقبول (بدل صيغة Work) | يعيد العلاج إلى سؤال الجملة المفتاحية الأصلي مع نص سليم؛ أقرب إلى الأصل من تغيير المهارة. |
| PB-071 | Dot | `g8-compr-s2-2/recovery` | passage.text | مقبول | يرتب قائمة سليمة بدل وصل جمل مستقلة بفواصل، ويضبط العموم الصحي. |
| PB-072 | Dot | `g8-compr-s4-3` | hint | مقبول | العبارتان but وat first تظهران بترتيب عكسي عن التلميح الحالي. |
| PB-073 | Dot | `g8-compr-s5-1` | explain | مقبول | النص لا يضم حرفيًا الجملة She noticed a mistake كاملة. |
| PB-074 | Dot | `g8-compr-s5-3` | explain | اعتُمدت صيغة Work | متكافئتان؛ صيغة Work أبسط. |
| PB-075 | Dot | `g8-compr-s5-3` | prompt | اعتُمدت صيغة Work | متكافئتان؛ صيغة Work أبسط. |
| PB-076 | Dot | `g8-compr-s6-3/recovery` | passage.text | مقبول (بدل صيغة Work) | صياغة مرجعية للمسافة الرسمية. |
| PB-077 | Dot | `g8/comprehension#grow-1` | passage.text | اعتُمدت صيغة Work | نص Work متسق مع مثال الدرس المعدّل. |
| PB-078 | Dot | `g8/comprehension#rise-2` | lesson.more | مقبول (بدل صيغة Work) | أوجز وأدق. |
| PB-079 | Dot | `g8-gramm-s1-4` | explain | مقبول (بدل صيغة Work) | الشرح مقيد بالأفعال المستهدفة دون قاعدة عامة لها استثناءات. |
| PB-080 | Dot | `g8-gramm-s1-4` | hint | مقبول (بدل صيغة Work) | تلميح مباشر. |
| PB-081 | Dot | `g8-gramm-s2-1` | optionHints.goed | مقبول | ضمير «ماضيها» و«لا تأخذ» غير واضحين؛ يبيّن القاعدة والاستثناء. |
| PB-082 | Dot | `g8-gramm-s3-1` | optionHints.largest | مقبول | التفضيل يُستخدم عادة في مجموعة ولا يحتاج المبتدئ قاعدة استبعادية بعدد الأعضاء. |
| PB-083 | Dot | `g8-gramm-s4-2` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-084 | Dot | `g8-gramm-s4-2/recovery` | explain | مقبول (بدل صيغة Work) | يبقي سؤال العلاج الأصلي ويزيل some الملتبسة في السؤال. |
| PB-085 | Dot | `g8-gramm-s4-2/recovery` | options | مقبول (بدل صيغة Work) | يزيل some الممكنة في الأسئلة، فتبقى إجابة واحدة. |
| PB-086 | Dot | `g8-gramm-s4-4` | explain | مقبول | يحافظ على البدائل السليمة دون جعلها نص الإصلاح. |
| PB-087 | Dot | `g8-gramm-s4-4` | fix | مقبول | الفاصل المائل قد يعرض النص حرفيًا؛ اعرض إصلاحًا واحدًا، مع إبقاء بديل صالح في الشرح. |
| PB-088 | Dot | `g8-gramm-s6-2` | hint | مقبول | يربط المنع بالدليل الجديد. |
| PB-089 | Dot | `g8-gramm-s6-2` | prompt | مقبول | إنه خطر قد يفيد النصيحة أو المنع، واللافتة تثبت المنع وتربط mustn't بالمعنى المقصود. |
| PB-090 | Dot | `g8-gramm-s6-2/recovery` | prompt | مقبول | السياق يقرر المنع صراحةً بدل الاعتماد على توقع قاعدة المؤسسة. |
| PB-091 | Dot | `g8/grammar#grow-2` | lesson.ar | مقبول (بدل صيغة Work) | يضيف استعمال some في العرض والطلب بدقة. |
| PB-092 | Dot | `g8/grammar#grow-2` | lesson.en | مقبول (بدل صيغة Work) | يضيف استعمال some في العرض والطلب بدقة. |
| PB-093 | Dot | `g8/grammar#rise-1` | lesson.ar | مقبول (بدل صيغة Work) | أدق. |
| PB-094 | Dot | `g8/grammar#rise-1` | lesson.en | مقبول (بدل صيغة Work) | أدق. |
| PB-095 | Dot | `g8-liste-s1-2/recovery` | explain | مقبول | التغذية الحالية شذرة ولا تشرح إشارة الاستماع المستهدفة. |
| PB-096 | Dot | `g8-liste-s2-4` | answer | مقبول (بدل صيغة Work) | إرشاد ريّ أصح نباتيًا من «كل يوم». |
| PB-097 | Dot | `g8-liste-s2-4` | explain | مقبول (بدل صيغة Work) | متسق مع النص. |
| PB-098 | Dot | `g8-liste-s2-4` | passage.audioText | مقبول (بدل صيغة Work) | إرشاد ريّ أصح نباتيًا. |
| PB-099 | Dot | `g8-liste-s3-3` | explain | مقبول | المقابل هو in total لا اسم مفرد بلا أداة. |
| PB-100 | Dot | `g8-liste-s4-1` | explain | مقبول (بدل صيغة Work) | يبقي المقطع الأصلي السليم ويطابق الشرح له. |
| PB-101 | Dot | `g8-liste-s4-2` | explain | مقبول (بدل صيغة Work) | مطابق للمقطع الأصلي. |
| PB-102 | Dot | `g8-liste-s4-2` | prompt | مقبول (بدل صيغة Work) | أبسط. |
| PB-103 | Dot | `g8-liste-s5-1` | explain | اعتُمدت صيغة Work | شرح Work يطابق السؤال المعدّل (at first). |
| PB-104 | Dot | `g8-liste-s5-2` | hint | اعتُمدت صيغة Work | متكافئتان. |
| PB-105 | Dot | `g8-liste-s6-1` | icons | مقبول (بدل صيغة Work) | 👘 و👕 لا تمثلان ملابس تراثية قطرية؛ حُذف الحقل. |
| PB-106 | Dot | `g8-liste-s6-4` | explain | مقبول (بدل صيغة Work) | يطابق المقطع المعتمد. |
| PB-107 | Dot | `g8-liste-s6-4` | passage.audioText | مقبول (بدل صيغة Work) | يحذف ادعاء حبس النفس ويضبط اسم الفطام. |
| PB-108 | Dot | `g8-speak-s1-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب. |
| PB-109 | Dot | `g8-speak-s2-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب. |
| PB-110 | Dot | `g8-speak-s3-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب وتطلب اسمًا خياليًا. |
| PB-111 | Dot | `g8-speak-s3-4` | model | اعتُمدت صيغة Work | متكافئتان. |
| PB-112 | Dot | `g8-speak-s4-1` | explain | مقبول | توضيح الكتابة الضرورية لأن الصفة ليست hoter. |
| PB-113 | Dot | `g8-speak-s5-1` | explain | مقبول (بدل صيغة Work) | شرح متحفّظ وواضح. |
| PB-114 | Dot | `g8-speak-s5-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب. |
| PB-115 | Dot | `g8-speak-s6-4` | checklist | مقبول (بدل صيغة Work) | قائمة تحقق مرتبطة بالمطلوب. |
| PB-116 | Dot | `g8-vocab-s2-4` | prompt | مقبول (بدل صيغة Work) | مثال محدد صحيح علميًا (السلحفاة صقرية المنقار مهددة بالانقراض). |
| PB-117 | Dot | `g8-vocab-s3-2` | optionHints.tire | مقبول | اختلاط مرجع التذكير والتأنيث في «فعل وليست صفة». |
| PB-118 | Dot | `g8/vocabulary#grow-1` | lesson.ar | مقبول (بدل صيغة Work) | أدق مع مثال الزوج. |
| PB-119 | Dot | `g8/vocabulary#grow-1` | lesson.en | مقبول (بدل صيغة Work) | أدق مع مثال الزوج. |
| PB-120 | Dot | `g8-writi-s1-4` | model | مقبول | النموذج يجب أن ينتهي بشعور الكاتب طبقًا لقائمة المراجعة، لا بحكم عام فقط. |
| PB-121 | Dot | `g8-writi-s2-4` | model | مقبول (بدل صيغة Work) | نموذج يحقق شروط الطلب. |
| PB-122 | Dot | `g8-writi-s2-4` | prompt | مقبول (بدل صيغة Work) | يسمح بمكان خيالي. |
| PB-123 | Dot | `g8-writi-s5-3` | checklist | مقبول | القائمة الأصلية تقول إن الفعل هو أول كلمة رغم سبق First/Then، وتضيف حماية الخصوصية. |
| PB-124 | Dot | `g8-writi-s5-3` | model | مقبول | بديل لا يشجّع إدخال بيانات اعتماد في نشاط. |
| PB-125 | Dot | `g8-writi-s5-3` | prompt | مقبول | يمنع احتمال كتابة تفاصيل حساب حقيقية في الإجابة المفتوحة. |
| PB-126 | Dot | `g8-writi-s5-4` | model | مقبول (بدل صيغة Work) | نموذج آمن أقرب إلى الأصل. |
| PB-127 | Dot | `g8-writi-s5-4` | prompt | مقبول (بدل صيغة Work) | أوضح. |
| PB-128 | Dot | `g8-writi-s6-1` | explain | مقبول (بدل صيغة Work) | مشتتات مختلفة الوظيفة بوضوح. |
| PB-129 | Dot | `g8-writi-s6-1` | options | مقبول (بدل صيغة Work) | مشتتات مختلفة الوظيفة بوضوح. |
| PB-130 | Dot | `g8-writi-s6-2` | answer | مقبول (بدل صيغة Work) | يثبت ترتيب الرسالة كاملًا مع الاسم في سطر مستقل. |
| PB-131 | Dot | `g8-writi-s6-2/recovery` | options | اعتُمدت صيغة Work | خيارات Work مطابقة لشرحها. |
| PB-132 | Dot | `g8-writi-s6-3` | checklist | مقبول (بدل صيغة Work) | قائمة تطابق النموذج ذا السطرين. |
| PB-133 | Dot | `g8-writi-s6-3` | model | اعتُمدت صيغة Work | نموذج Work سطران كما تطلب القائمة، وسؤال عن عطلة نهاية الأسبوع. |
| PB-134 | Dot | `g8-writi-s6-4` | checklist | مقبول (بدل صيغة Work) | قائمة أوضح. |
| PB-135 | Dot | `g8-writi-s6-4` | model | اعتُمدت صيغة Work | نموذج Work يحفظ فواصل الأسطر. |
| PB-136 | Dot | `g8-writi-s6-4` | prompt | مقبول (بدل صيغة Work) | يحدد جمل المتن صراحةً. |
| PB-137 | Dot | `g8/writing-prompt#rise-2` | lesson.example | اعتُمدت صيغة Work | مثال Work يحفظ فواصل الأسطر. |
| PB-138 | Dot | `g8/writing-prompt#start-2` | lesson.more | اعتُمدت صيغة Work | شرح Work يتضمن مثالًا. |
| PB-139 | Dot | `g9-compr-s1-4` | explain | اعتُمدت صيغة Work | متكافئتان. |
| PB-140 | Dot | `g9-compr-s5-2/recovery` | passage.text | مقبول (بدل صيغة Work) | يبقي سؤال العلاج الأصلي (ما يتفق عليه النصان) بنص يدعمه فعلًا. |
| PB-141 | Dot | `g9/comprehension#grow-2` | lesson.ar | مقبول (بدل صيغة Work) | أدق. |
| PB-142 | Dot | `g9/comprehension#grow-2` | lesson.en | مقبول (بدل صيغة Work) | أدق. |
| PB-143 | Dot | `g9-gramm-s1-2` | explain | مقبول (بدل صيغة Work) | شرح النطق أوضح. |
| PB-144 | Dot | `g9-gramm-s3-3` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-145 | Dot | `g9-gramm-s4-4` | hint | مقبول (بدل صيغة Work) | أعم وأدق. |
| PB-146 | Dot | `g9/grammar#grow-1` | lesson.ar | مقبول (بدل صيغة Work) | أوضح. |
| PB-147 | Dot | `g9/grammar#rise-2` | lesson.ar | مقبول (بدل صيغة Work) | يعالج which مع الأماكن بدقة. |
| PB-148 | Dot | `g9/grammar#rise-2` | lesson.en | مقبول (بدل صيغة Work) | يعالج which مع الأماكن بدقة. |
| PB-149 | Dot | `g9-liste-s1-1` | explain | مقبول (بدل صيغة Work) | مطابق للمقطع المعتمد (PB-004). |
| PB-150 | Dot | `g9-liste-s1-1` | hint | مقبول | Align hint to revised audio. |
| PB-151 | Dot | `g9-liste-s1-2` | explain | مقبول (بدل صيغة Work) | مطابق للمقطع المعتمد. |
| PB-152 | Dot | `g9-liste-s1-2` | hint | مقبول (بدل صيغة Work) | مطابق للمقطع المعتمد. |
| PB-153 | Dot | `g9-liste-s1-3` | explain | مقبول | Align quotation to revised audio. |
| PB-154 | Dot | `g9-liste-s2-3/recovery` | whole item | مقبول | Original tests recall in a main-idea session and models phone-charging advice for no learning benefit. |
| PB-155 | Dot | `g9-liste-s3-3` | explain | اعتُمدت صيغة Work | اعتُمد نشاط Work بمقطع مستقل يمكن التحقق من حقائقه؛ بند Dot يضيف تردد قطارات غير ثابت. |
| PB-156 | Dot | `g9-liste-s3-3` | items.2.0 | اعتُمدت صيغة Work | اعتُمد نشاط Work (انظر PB-155). |
| PB-157 | Dot | `g9-liste-s3-4` | options.0 | مقبول (مطابق لـ Work) | Match the actual review wording; the distractor remains opinion. |
| PB-158 | Dot | `g9/listening#grow-1` | lesson.ar | مقبول (بدل صيغة Work) | يعرّف الحقيقة والادعاء بدقة. |
| PB-159 | Dot | `g9/listening#grow-1` | lesson.en | مقبول (بدل صيغة Work) | يعرّف الحقيقة والادعاء بدقة. |
| PB-160 | Dot | `g9-speak-s1-4` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط؛ أقرب إلى الأصل. |
| PB-161 | Dot | `g9-speak-s1-4` | model | مقبول (بدل صيغة Work) | أوضح. |
| PB-162 | Dot | `g9-speak-s1-4` | prompt | مقبول (بدل صيغة Work) | أوضح. |
| PB-163 | Dot | `g9-speak-s2-3` | choices | مقبول | Provide reasons that fit the supplied opinion. |
| PB-164 | Dot | `g9-speak-s2-3` | prompt | مقبول | Give the pronoun it and the agreement a clear context. |
| PB-165 | Dot | `g9-speak-s3-2` | model | مقبول (بدل صيغة Work) | أدق. |
| PB-166 | Dot | `g9-speak-s3-4` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-167 | Dot | `g9-speak-s3-4` | prompt | مقبول | Avoid requiring local personal details in an optional browser speech-recognition task. |
| PB-168 | Dot | `g9-speak-s4-4` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-169 | Dot | `g9-speak-s4-4` | prompt | مقبول | Allow fiction and match the model’s two-step plan. |
| PB-170 | Dot | `g9-speak-s5-4` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-171 | Dot | `g9-speak-s5-4` | model | مقبول (بدل صيغة Work) | نموذج قابل للتنفيذ داخل الصف. |
| PB-172 | Dot | `g9-speak-s5-4` | prompt | مقبول (بدل صيغة Work) | أمثلة آمنة. |
| PB-173 | Dot | `g9-speak-s6-4` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-174 | Dot | `g9/speaking#pack` | learn.1 | مقبول | Read the optional speech-recognition notice and discourage identifiable details without restricting a learner to real-life disclosure. |
| PB-175 | Dot | `g9/speaking#rise-2` | lesson.ar | مقبول (بدل صيغة Work) | أوضح. |
| PB-176 | Dot | `g9-vocab-s2-4` | whole objective item except id | مقبول | Master activity tests -ing, not any suffix taught; new item transfers -tion to a novel word. |
| PB-177 | Dot | `g9-vocab-s4-3/recovery` | whole item | مقبول | Target the same collocation that prompted recovery, not ‘make progress’. |
| PB-178 | Dot | `g9-vocab-s5-3` | explain | مقبول | These measures reduce risk, not guarantee safety. |
| PB-179 | Dot | `g9-vocab-s5-3` | items.2.0 | مقبول | Model seeking help from a trusted adult, matching the recovery. |
| PB-180 | Dot | `g9-vocab-s6-3/recovery` | whole item | مقبول | Practise Thank you for with a different noun, rather than writing to + verb. |
| PB-181 | Dot | `g9-writi-s2-4` | prompt | مقبول | Allow fiction and avoid demanding a real personal disclosure. |
| PB-182 | Dot | `g9-writi-s3-3` | prompt | مقبول | Current prompt omits reason, while the checklist and model require one. |
| PB-183 | Dot | `g9-writi-s4-2` | whole objective item except id | مقبول | The current item teaches formal letter phrases and the recovery repeats them; preserve the sorting and recovery interactions but use friendly phrases only. |
| PB-184 | Dot | `g9-writi-s4-3` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-185 | Dot | `g9-writi-s4-3` | model | مقبول (بدل صيغة Work) | «with me» توضّح الدعوة. |
| PB-186 | Dot | `g9-writi-s4-4` | checklist | مقبول (بدل صيغة Work) | قائمة أشمل. |
| PB-187 | Dot | `g9-writi-s4-4` | model | اعتُمدت صيغة Work | نموذج Work يحفظ فواصل الأسطر. |
| PB-188 | Dot | `g9-writi-s4-4` | prompt | مقبول (بدل صيغة Work) | أوضح. |
| PB-189 | Dot | `g9-writi-s5-2` | prompt | مقبول (بدل صيغة Work) | يقدّم النص المطلوب تلخيصه داخل السؤال. |
| PB-190 | Dot | `g9-writi-s5-4` | model | مقبول (بدل صيغة Work) | أبسط. |
| PB-191 | Dot | `g9-writi-s6-3` | checklist.2 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-192 | Dot | `g9/writing-prompt#grow-1` | lesson.example | مقبول | The model omits the stated result component. |
| PB-193 | Dot | `g9/writing-prompt#grow-2` | lesson.example | اعتُمدت صيغة Work | مثال Work مختلف عن نموذج النشاط ويحفظ فواصل الأسطر. |
| PB-194 | Dot | `g9/writing-prompt#pack` | learn.1 | مقبول | Full stops are not the only appropriate punctuation, and stated task lengths need modelling. |
| PB-195 | Dot | `g9/writing-prompt#rise-2` | lesson.example | مقبول (بدل صيغة Work) | أقرب إلى الأصل مع ضبط الادعاء البيئي. |
| PB-196 | Dot | `g9/writing-prompt#start-1` | lesson.example | مقبول | The worked example does not model its stated example component. |
| PB-197 | Dot | `g9/writing-prompt#start-2` | lesson.ar | مقبول (بدل صيغة Work) | أوضح. |
| PB-198 | Dot | `g7-compr-s1-2` | explain | مقبول (بدل صيغة Work) | الاقتباس حرفي من النص. |
| PB-199 | Dot | `g7-compr-s1-4` | explain | مقبول (بدل صيغة Work) | الاقتباس حرفي من النص. |
| PB-200 | Dot | `g7-compr-s2-4` | prompt | مقبول (بدل صيغة Work) | أبسط. |
| PB-201 | Dot | `g7-compr-s5-3` | prompt | مقبول | Match the passage's explicit timing. |
| PB-202 | Dot | `g7-compr-s6-4` | options | مقبول | The evidence supports hospital or clinic, not necessarily hospital alone; exact option aligns with the feedback. |
| PB-203 | Dot | `g7/comprehension#grow-1` | passage.text | مقبول | The keyed first answer explicitly says school library; establish it in the text. |
| PB-204 | Dot | `g7/comprehension#start-1` | lesson.ar | مقبول | Replace dialect-sounding تفصيلة and make the parallels explicit. |
| PB-205 | Dot | `g7-gramm-s1-1` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-206 | Dot | `g7-gramm-s1-1` | hint | مقبول (بدل صيغة Work) | أوضح. |
| PB-207 | Dot | `g7-gramm-s1-3` | optionHints.is | مقبول (بدل صيغة Work) | أوضح. |
| PB-208 | Dot | `g7-gramm-s2-2` | optionHints.are | مقبول (بدل صيغة Work) | ترقيم أدق. |
| PB-209 | Dot | `g7-gramm-s3-2` | hint | مقبول | do → does example need not establish a universal spelling rule for all -o verbs. |
| PB-210 | Dot | `g7-gramm-s3-4` | prompt | اعتُمدت صيغة Work | متكافئتان. |
| PB-211 | Dot | `g7-gramm-s4-1` | optionHints.Are | مقبول | تجنب إسنادًا عربيًا ملتبسًا وأبقِ القاعدة مرتبطة بهذا التركيب. |
| PB-212 | Dot | `g7-gramm-s4-3` | explain | مقبول (بدل صيغة Work) | أبسط. |
| PB-213 | Dot | `g7-gramm-s4-3` | tokens | مقبول (بدل صيغة Work) | أبسط مع بقاء الخطأ المستهدف. |
| PB-214 | Dot | `g7-gramm-s4-4` | explain | مقبول | Provides a new example, as required by the project's feedback field guidance. |
| PB-215 | Dot | `g7-gramm-s5-3` | optionHints | مقبول بتعديل | «some orange» ممكنة لغويًا (orange اسم غير معدود)، فتصير إجابة ثانية؛ استُبدل بها two. |
| PB-216 | Dot | `g7-gramm-s5-3` | options | مقبول بتعديل | «some orange» ممكنة لغويًا؛ two مشتت خاطئ بوضوح. |
| PB-217 | Dot | `g7-gramm-s5-4` | * | مقبول | Optional coordinated replacement for the previous field suggestion: jointly test the target pair without changing the ID or activity count. |
| PB-218 | Dot | `g7-gramm-s6-2` | recovery.options | مقبول | Present simple plural cook makes a more pedagogic contrast than the off-focus agreement error cooks. |
| PB-219 | Dot | `g7-gramm-s6-4` | prompt | اعتُمدت صيغة Work | متكافئتان. |
| PB-220 | Dot | `g7/grammar#grow-1` | lesson.ar | مقبول (بدل صيغة Work) | أبسط وأدق. |
| PB-221 | Dot | `g7/grammar#grow-1` | lesson.en | مقبول (بدل صيغة Work) | أبسط وأدق. |
| PB-222 | Dot | `g7/grammar#rise-1` | lesson.ar | مقبول | The Arabic lesson omitted the a half of the a/an contrast already present in English. |
| PB-223 | Dot | `g7/grammar#rise-1` | lesson.en | مقبول | The common mass-noun use (there is water) is omitted. |
| PB-224 | Dot | `g7/grammar#start-1` | lesson.ar | مقبول | The wording ‘المفرد’ versus first person is overbroad, and it should directly include they and we. |
| PB-225 | Dot | `g7-liste-s1-1` | hint | مقبول (بدل صيغة Work) | يدرّب على تمييز fifteen/fifty المستهدف. |
| PB-226 | Dot | `g7-liste-s1-2/recovery` | explain | مقبول | Stress in -teen words can shift in connected speech; don't promise fixed stress in every context. |
| PB-227 | Dot | `g7-liste-s1-3` | explain | مقبول | Use accurate indirect speech instead of presenting modified punctuation as an exact quotation. |
| PB-228 | Dot | `g7-liste-s1-4` | explain | اعتُمدت صيغة Work | متكافئتان. |
| PB-229 | Dot | `g7-liste-s2-4` | hint | مقبول | The second sentence rules out the drawer but the third identifies the location. |
| PB-230 | Dot | `g7-liste-s3-3` | hint | مقبول | Fusha regimen with استمع إلى, and identifies the target detail. |
| PB-231 | Dot | `g7-liste-s4-4` | hint | مقبول | Not an ordering-of-colours task; distinguish base colour and marking colour. |
| PB-232 | Dot | `g7-liste-s5-1` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-233 | Dot | `g7-liste-s5-2` | explain | اعتُمدت صيغة Work | اقتباس Work حرفي من المقطع. |
| PB-234 | Dot | `g7-liste-s5-4` | explain | مقبول | Preserve what the audio says without presenting edited text as a quotation. |
| PB-235 | Dot | `g7-liste-s6-2` | hint | مقبول (بدل صيغة Work) | يطابق العبارة المسموعة on the school field. |
| PB-236 | Dot | `g7/listening#rise-2` | lesson.ar | مقبول | A clear Fusha rendering with parallel interrogatives. |
| PB-237 | Dot | `g7/listening#start-1` | lesson.more | مقبول | Distinguish citation-form stress from variable stress in connected speech. |
| PB-238 | Dot | `g7-speak-s1-1` | hint | مقبول | Replace ماذا نرد with a clear Fusha question. |
| PB-239 | Dot | `g7-speak-s1-2` | checklist | مقبول بتعديل | جُمعت دقة Dot مع إتاحة القراءة عند تعذّر الصوت (Work C180). |
| PB-240 | Dot | `g7-speak-s1-4` | prompt | مقبول (بدل صيغة Work) | أوضح. |
| PB-241 | Dot | `g7-speak-s4-4` | checklist | مقبول (بدل صيغة Work) | قائمة مرتبطة بالمطلوب. |
| PB-242 | Dot | `g7-speak-s5-2` | model | مقبول | Retain form and change the broad judgement about all fast food to an age-appropriate preference. |
| PB-243 | Dot | `g7-speak-s5-3` | model | مقبول (مطابق لـ Work) | Model is for swapping the blank only, so retain the full fixed sentence frame. |
| PB-244 | Dot | `g7-speak-s6-2` | checklist | مقبول بتعديل | جُمعت دقة Dot مع إتاحة القراءة عند تعذّر الصوت (Work C185). |
| PB-245 | Dot | `g7/speaking#rise-2` | session.ar | مقبول | ‘إعطاء اتجاهات’ is a literal phrasing; use idiomatic Fusha. |
| PB-246 | Dot | `g7-vocab-s1-2/recovery` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-247 | Dot | `g7-vocab-s1-4` | prompt | مقبول | The untethered categories aren't exclusive in real life. |
| PB-248 | Dot | `g7-vocab-s2-2` | explain | مقبول (بدل صيغة Work) | أبسط. |
| PB-249 | Dot | `g7-vocab-s3-1` | hint | مقبول (بدل صيغة Work) | أوضح. |
| PB-250 | Dot | `g7-vocab-s3-3` | hint | مقبول (بدل صيغة Work) | أوضح. |
| PB-251 | Dot | `g7-vocab-s3-3` | prompt | مقبول (مطابق لـ Work) | Nutrition ranking depends on products and quantities; a factual target suits the vocabulary task. |
| PB-252 | Dot | `g7-vocab-s3-3/recovery` | prompt | مقبول (بدل صيغة Work) | يبقي فكرة العلاج الأصلية بصياغة متحفّظة صحيًا. |
| PB-253 | Dot | `g7-vocab-s3-4` | prompt | اعتُمدت صيغة Work | صيغة Work تعالج التباس dinner. |
| PB-254 | Dot | `g7-vocab-s5-4` | prompt | مقبول | Nurses or medicines can also be encountered at airports; clarify the usual association rather than an impossibility. |
| PB-255 | Dot | `g7-vocab-s6-2` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-256 | Dot | `g7-vocab-s6-2` | hint | مقبول (بدل صيغة Work) | أوضح. |
| PB-257 | Dot | `g7-writi-s1-2/recovery` | explain | مقبول | Clarify the complete-statement focus rather than claiming all sentences end with a full stop. |
| PB-258 | Dot | `g7-writi-s2-4` | checklist | مقبول (بدل صيغة Work) | قائمة أشمل تشمل الاسم الخيالي. |
| PB-259 | Dot | `g7-writi-s2-4` | model | اعتُمدت صيغة Work | متكافئتان. |
| PB-260 | Dot | `g7-writi-s4-2/recovery` | prompt | مقبول | Uses the newly explicit purpose of the primary activity. |
| PB-261 | Dot | `g7-writi-s6-2` | answer | مقبول (بدل صيغة Work) | يثبت ترتيب الرسالة كاملًا مع الاسم في سطر مستقل. |
| PB-262 | Dot | `g7-writi-s6-4` | tips | مقبول | Scaffold time, venue and the privacy constraint. |
| PB-263 | Dot | `g7/writing-prompt#pack` | learn.1.ar | مقبول | Align with the more accurate English guidance. |
| PB-264 | Dot | `g7/writing-prompt#pack` | learn.1.en | مقبول | Full stops alone are not suitable for invitation questions. |
| PB-265 | Dot | `g7/writing-prompt#rise-1` | lesson.more | اعتُمدت صيغة Work | متكافئتان؛ كلتاهما صحيحة. |
| PB-266 | Dot | `g7/writing-prompt#rise-2` | lesson.ar | مقبول | Avoid circular use of رسالة for greeting + whole note and its message body. |
| PB-267 | Dot | `g8-compr-s1-2` | explain | مقبول (بدل صيغة Work) | مطابق للإعلان المعتمد. |
| PB-268 | Dot | `g8-compr-s1-3` | explain | مقبول (بدل صيغة Work) | مطابق للإعلان المعتمد. |
| PB-269 | Dot | `g8-compr-s1-3` | prompt | مقبول (مطابق لـ Work) | مطابقة للمصدر المعدّل والتعبير شامل لولي الأمر. |
| PB-270 | Dot | `g8-compr-s2-3/recovery` | options | مقبول | تطابق مع النص المحرر؛ المفتاح يبقى 0. |
| PB-271 | Dot | `g8-compr-s2-3/recovery` | passage.text | مقبول | تقييد أثر الماء بالشرب الكافي وتجنب تبسيط آلية التبريد. |
| PB-272 | Dot | `g8-compr-s6-2/recovery` | options | مقبول | اتساق مع النص المعدل. |
| PB-273 | Dot | `g8-compr-s6-2/recovery` | passage.text | مقبول | المقابل البريطاني الأفصح في السياق. |
| PB-274 | Dot | `g8/comprehension#grow-2` | lesson.ar | اعتُمدت صيغة Work | صيغة Work تتجنب «خمّن» وتوضح مصدر القرينة. |
| PB-275 | Dot | `g8/comprehension#rise-1` | lesson.more | مقبول | إملاء علامات الترقيم والأحرف الكبيرة في النموذج التعليمي. |
| PB-276 | Dot | `g8/comprehension#start-1` | lesson.ar | مقبول (بدل صيغة Work) | عربية أوضح. |
| PB-277 | Dot | `g8/comprehension#start-1` | passage.text | مقبول (بدل صيغة Work) | إعلان أوضح بالأسلوب البريطاني للوقت. |
| PB-278 | Dot | `g8-gramm-s2-1` | hint | مقبول | اتساق المصطلح. |
| PB-279 | Dot | `g8-gramm-s2-4` | hint | مقبول | اتساق المصطلح. |
| PB-280 | Dot | `g8-gramm-s3-4` | explain | مقبول | استيفاء نموذج مستقل في التغذية. |
| PB-281 | Dot | `g8-gramm-s6-3` | explain | اعتُمدت صيغة Work | متكافئتان. |
| PB-282 | Dot | `g8-gramm-s6-3` | options | اعتُمدت صيغة Work | مشتت Dot «You mustn't sleep» غير طبيعي. |
| PB-283 | Dot | `g8/grammar#start-2` | session.ar | مقبول | غير المنتظمة مصطلح تطبيقي واضح وألطف من الشاذة. |
| PB-284 | Dot | `g8-liste-s1-4` | hint | مقبول | التلميح الحالي لا يوجّه إلى قرائن زمنية محددة. |
| PB-285 | Dot | `g8-liste-s4-4` | explain | مقبول | التغذية الحالية تجمع عبارتين غير متجاورتين داخل اقتباس واحد؛ وتُوحِّد المصطلح البريطاني. |
| PB-286 | Dot | `g8-liste-s4-4` | options | مقبول | اتساق مع التسجيل المعدل. |
| PB-287 | Dot | `g8-liste-s4-4` | passage.audioText | مقبول | shopping centre هو الاختيار البريطاني الأوضح؛ يناظر تعديل option/explain. |
| PB-288 | Dot | `g8-liste-s5-4` | hint | مقبول | I think غير موجودة في النص المستهدف. |
| PB-289 | Dot | `g8-liste-s5-4` | prompt | مقبول (مطابق لـ Work) | يوجه السؤال إلى الجواب الإيجابي المحدد دون مزاحمة رأيه في صغر موقف السيارات. |
| PB-290 | Dot | `g8/listening#grow-1` | lesson.ar | مقبول | صياغة إرشاد فصيحة أكثر شيوعًا. |
| PB-291 | Dot | `g8/listening#rise-1` | lesson.ar | مقبول | توافق الدرسين العربي والإنجليزي. |
| PB-292 | Dot | `g8/listening#rise-1` | lesson.en | مقبول | المهام مبنية على الكلمات لا على مقارنة نبرات مقصودة؛ لا يدعي النموذج تدريب النبرة نفسها. |
| PB-293 | Dot | `g8/listening#start-2` | passage.audioText | مقبول | يقدم دعمًا عند استعمال السكين دون تغيير جملة التحذير أو المفاتيح. |
| PB-294 | Dot | `g8-speak-s1-1` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-295 | Dot | `g8-speak-s1-3` | choices | مقبول | اختيار بريطاني واضح. |
| PB-296 | Dot | `g8-speak-s2-4` | model | مقبول (بدل صيغة Work) | أدق. |
| PB-297 | Dot | `g8-speak-s4-4` | model | مقبول | المقارنة فرصة لوصف تجربة شخصية لا تعميم درجة الحرارة لكل ساحل وصحراء. |
| PB-298 | Dot | `g8/speaking#rise-1` | lesson.example | مقبول | صياغة طبيعية في السياق المقصود بالنصيحة. |
| PB-299 | Dot | `g8-vocab-s1-3` | hint | مقبول (بدل صيغة Work) | أوضح. |
| PB-300 | Dot | `g8-vocab-s1-3` | prompt | مقبول (بدل صيغة Work) | أوضح. |
| PB-301 | Dot | `g8-vocab-s3-3/recovery` | prompt | مقبول بتعديل | قُبل توضيح السياق مع تبسيط الجملة لطالب الصف الثامن. |
| PB-302 | Dot | `g8-vocab-s4-4` | explain | مقبول (بدل صيغة Work) | يصحح تعميم -ly. |
| PB-303 | Dot | `g8-vocab-s5-3` | hint | مقبول | التلميح يسأل عن الجدة مع أن المطلوب اختيار الفعل المركب. |
| PB-304 | Dot | `g8-vocab-s6-3` | explain | مقبول (بدل صيغة Work) | أدق علميًا. |
| PB-305 | Dot | `g8/vocabulary#rise-1` | lesson.ar | مقبول (بدل صيغة Work) | أدق نحويًا. |
| PB-306 | Dot | `g8/vocabulary#start-1` | lesson.ar | مقبول | يميّز الأفعال من الأسماء ويحدد معنى platform في سياق القطار. |
| PB-307 | Dot | `g8-writi-s1-2` | hint | مقبول | توحيد المصطلح وإيضاح المقصود. |
| PB-308 | Dot | `g8-writi-s2-2` | prompt | مقبول بتعديل | قُبل تجنب مقارنة مدينة حقيقية؛ «tidy buses» غير طبيعية فاستُبدل بها سياق الحدائق. |
| PB-309 | Dot | `g8-writi-s2-3` | model | مقبول | يوحّد كتابة المركب على الشكل البريطاني المعجمي. |
| PB-310 | Dot | `g8-writi-s3-1` | optionHints.because | مقبول | صياغة نحوية وترقيم واضحان. |
| PB-311 | Dot | `g8-writi-s3-4` | model | مقبول | يوحّد الزمن في الحكاية دون تغيير الروابط. |
| PB-312 | Dot | `g8/writing-prompt#grow-2` | lesson.ar | مقبول | حصر القاعدة في بنية التدريب. |
| PB-313 | Dot | `g8/writing-prompt#grow-2` | lesson.en | مقبول | هذه بنية تدريبية وليست شرطًا لازماً لكل فقرة. |
| PB-314 | Dot | `g9-compr-s1-2` | prompt | مرفوض | الخيارات الحالية أسباب لا عبارات من الجملة الأولى؛ تغيير السؤال وحده يجعله سهلًا ومضللًا، والسؤال الأصلي سليم. |
| PB-315 | Dot | `g9-compr-s1-3` | explain | مقبول | Connect the textual evidence with the club’s reading goal. |
| PB-316 | Dot | `g9-compr-s1-3` | hint | مقبول | Align hint and explanation with lesson rather than merely retrieving a frequency. |
| PB-317 | Dot | `g9-compr-s1-3` | options | مقبول | Align with revised focus and retain keyed index 2. |
| PB-318 | Dot | `g9-compr-s1-3` | prompt | مقبول | Current item assesses scanning a frequency, not gist. The adjacent option, hint and explanation changes complete the rewrite. |
| PB-319 | Dot | `g9-compr-s2-3` | hint | مقبول | Supports scanning without supplying the two target figures. |
| PB-320 | Dot | `g9-compr-s3-4` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-321 | Dot | `g9-compr-s3-4` | passage.text | مقبول (بدل صيغة Work) | أقرب إلى الأصل مع معلومات صحيحة. |
| PB-322 | Dot | `g9-compr-s4-3` | explain | مقبول | Retain a correct answer while reinforcing the session’s pronoun objective. |
| PB-323 | Dot | `g9-compr-s4-4` | passage.text | اعتُمدت صيغة Work | نص Work متسق مع شرحه؛ نص Dot يترك الشرح الأصلي غير مطابق. |
| PB-324 | Dot | `g9-compr-s6-1` | options.2 | مقبول | Use clearer and more natural learner English. |
| PB-325 | Dot | `g9-compr-s6-4` | options.0 | مقبول (بدل صيغة Work) | أدق. |
| PB-326 | Dot | `g9/comprehension#pack` | learn.0 | مقبول | Main ideas and inferences need not come from a single explicit sentence. |
| PB-327 | Dot | `g9/comprehension#start-1` | lesson.ar | مقبول (بدل صيغة Work) | أوضح. |
| PB-328 | Dot | `g9/comprehension#start-1` | lesson.en | مقبول (بدل صيغة Work) | أوضح. |
| PB-329 | Dot | `g9-gramm-s5-2` | optionHints.will rain | مقبول (مطابق لـ Work) | Avoid categorical generalisation about other constructions. |
| PB-330 | Dot | `g9-gramm-s5-4` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-331 | Dot | `g9-gramm-s6-4` | prompt | مقبول | Only word tiles are presented, not two original ideas. |
| PB-332 | Dot | `g9/grammar#rise-1` | lesson.more | مقبول (بدل صيغة Work) | أوضح. |
| PB-333 | Dot | `g9/grammar#rise-2` | lesson.more | مقبول (بدل صيغة Work) | أوضح. |
| PB-334 | Dot | `g9/grammar#start-2` | lesson.example | مقبول (بدل صيغة Work) | أمثلة أوضح لـ for/since. |
| PB-335 | Dot | `g9-liste-s2-2/recovery` | passage.audioText | مقبول | Avoid a guaranteed health outcome from one fixed duration. |
| PB-336 | Dot | `g9-liste-s2-4` | passage.audioText | اعتُمدت صيغة Work | متكافئتان. |
| PB-337 | Dot | `g9-liste-s3-1` | prompt | مقبول | Mark unnamed stadium figures as an illustrative scenario rather than imply verified factual reporting. |
| PB-338 | Dot | `g9-liste-s4-4` | passage.audioText | مقبول (بدل صيغة Work) | أقرب إلى الأصل (المبني للمجهول) مع «طريقة واحدة». |
| PB-339 | Dot | `g9-liste-s6-2` | explain | مقبول (بدل صيغة Work) | أوضح. |
| PB-340 | Dot | `g9-liste-s6-3` | explain | مقبول (بدل صيغة Work) | يبقي نشاط الاعتذار الأصلي (القلم) سليمًا؛ وطُبّق مقترح Work C058 على العلاج كما قصدت مراجعته. |
| PB-341 | Dot | `g9-liste-s6-4` | explain | مقبول | Match the transcript wording. |
| PB-342 | Dot | `g9/listening#start-2` | lesson.ar | مقبول | Use consistently natural formal Arabic. |
| PB-343 | Dot | `g9-speak-s1-3` | checklist.0 | مقبول | The interaction offers a controlled word bank. |
| PB-344 | Dot | `g9-speak-s2-4` | model | مقبول (بدل صيغة Work) | أوضح. |
| PB-345 | Dot | `g9-speak-s3-3` | choices.0 | مقبول | Keep selection and revised model aligned. |
| PB-346 | Dot | `g9-speak-s3-3` | model | مقبول | Use natural classroom British English; align first choice to ‘switch off the lights when we leave’. |
| PB-347 | Dot | `g9-speak-s4-2` | model | مقبول | Model the taught going-to goal and will step. |
| PB-348 | Dot | `g9-vocab-s1-2` | optionHints.unagree | مقبول (بدل صيغة Work) | أوضح. |
| PB-349 | Dot | `g9-vocab-s2-1` | prompt | مقبول | Remove out-of-context blanket judgement and use British torch. |
| PB-350 | Dot | `g9-vocab-s3-2/recovery` | prompt | مقبول | Make brief observation explicit to reduce likelihood of watch context. |
| PB-351 | Dot | `g9-vocab-s3-3/recovery` | prompt | مقبول | Clarity without a medicine implication; change keyed option to ‘reduced’ unchanged, and align feedback if needed. |
| PB-352 | Dot | `g9-vocab-s4-1` | explain | مقبول | Include tense cue for keyed form. |
| PB-353 | Dot | `g9-vocab-s5-2` | explain | مقبول (بدل صيغة Work) | أوجز. |
| PB-354 | Dot | `g9/vocabulary#rise-2` | lesson.example | اعتُمدت صيغة Work | مثال Work يحفظ فواصل الأسطر. |
| PB-355 | Dot | `g9-writi-s1-3` | checklist.2 | مقبول | Model and task call for a single sentence. |
| PB-356 | Dot | `g9-writi-s2-2` | optionHints.Although | مقبول (بدل صيغة Work) | أوضح. |
| PB-357 | Dot | `g9-writi-s2-4` | model | مقبول | Model supervised swimming without changing the language objective. |
| PB-358 | Dot | `g9-writi-s3-1` | explain | مقبول | Hot summer weather is context, not necessarily the problem. |
| PB-359 | Dot | `g9-writi-s4-3` | tips.1 | مقبول بتعديل | الأقواس [event] تُدرج حرفيًا في خانة الكتابة عند الضغط؛ استُبدلت بالنقاط المعتادة في البدايات. |
| PB-360 | Dot | `g9-writi-s6-4` | checklist.1 | مقبول (بدل صيغة Work) | تعديل البند غير المرتبط فقط. |
| PB-361 | Dot | `g9-writi-s6-4` | model | مقبول (بدل صيغة Work) | نموذج يحقق «سببين لكل إجراء». |
| PB-362 | Dot | `g9-writi-s6-4` | prompt | مقبول (بدل صيغة Work) | أوضح. |
| F-g9-liste-s2-2/recovery | دمج | `g9-liste-s2-2/recovery` | explain | تعديل تابع | تعديل تابع: نص العلاج المعتمد من Dot (PB-335) يقول may help you sleep better، فطوبق اقتباس شرح Work (C051). |
