/* English / Arabic.
   English text lives in the HTML. Arabic lives in AR below, keyed by data-i18n.
   Strings that only JavaScript shows (map, lab, topology, terminal) have both languages here.
   To change a word: find its key in the HTML (data-i18n="...") and edit it here. */

(() => {
  "use strict";

  const AR = {
    /* ---- shared ---- */
    skip: "تخطَّ إلى المحتوى",
    brandLabel: "معاذ علاء الدين X، الصفحة الرئيسية",
    brandName: "معاذ علاء الدين",
    navLabel: "القائمة الرئيسية",
    navWork: "أعمالي",
    navField: "العمل الميداني",
    navRoute: "المسار",
    navWriteups: "المدونة",
    navContact: "تواصل",
    viewGithub: "شاهده على GitHub",
    footName: "معاذ علاء الدين X، القاهرة",
    ctfLabel: "وجدت الـ flag؟",
    ctfSubmit: "إرسال",
    coTitle: "تواصل معي",

    /* ---- home ---- */
    docTitleHome: "معاذ علاء الدين X | مختبِر اختراق",
    heroName: "معاذ علاء الدين",
    mainRole: "مختبِر اختراق",
    tagline: "فضوليّ لأعرف كيف تعمل الأشياء، وكيف تتعطّل.",
    welcome: "مرحباً، أنت الآن في المساحة الشخصية لـ",
    phTitle: "فلسفتي",
    phText: "جمل أرجع إليها دائماً.",
    q1s: "شعاري",
    q1n: "أجرّب كل مجال يبدو مثيراً، وأتعمّق في واحد. وهذا الواحد بالنسبة لي هو اختبار الاختراق.",
    q2s: "بروس شناير",
    q2n: "لا توجد أداة أو شهادة تنهي المهمة. الأمان شيء تستمر في فعله.",
    q3s: "شعار Kali Linux",
    q3n: "معظم الثغرات تُكتشف بالمراقبة والقراءة بانتباه، لا بإحداث الضجيج.",
    ctaReport: "شاهد تقرير اختبار الاختراق",
    ctaTerminal: "افتح الـ Terminal",
    fieldsTitle: "المجالات التي خطوت فيها",
    fieldsText: "أنا معاذ، طالب علوم حاسب في الجامعة العربية المفتوحة بالقاهرة. اختبار الاختراق هو اتجاهي الأساسي، والشبكات هي نقطة البداية. والباقي خطوات أجرّب فيها مجالات جديدة لأرى كيف ترتبط ببعضها.",
    scanHint: "اختر مجالًا، أو مرّر المؤشر على الخريطة.",
    ptTitle: "طريقتان للدخول إلى أي حساب، حتى حساب المدير",
    ptP1: "مشروعي النهائي في مسار اختبار الاختراق من Tips Hindawi: اختبار black-box لبوابة المرضى NileCare، نفّذته يدويًا باستخدام Burp Suite وأدوات المطوّر في المتصفح، وفق OWASP Testing Guide.",
    ptP2: "أكّدت خمس ثغرات بإثباتات عملية (PoC). اثنتان منها حرجة، وكل واحدة منهما وحدها تكفي للاستيلاء على أي حساب.",
    ptPdf: "اقرأ التقرير كاملًا (PDF)",
    ptP3: "بعد التسليم، واصلت على نفس المختبر ووثّقت 11 ثغرة إضافية، 4 منها حرجة، في شرح منفصل.",
    ptMore: "الثغرات الـ 11 الإضافية",
    ptFine: "تم الاختبار على بيئة تدريب مصرّح بها. لم يُمسّ أي نظام حقيقي أو بيانات مرضى حقيقية.",
    ptTap: "اضغط على أي ثغرة لترى أين كان الخطأ.",
    f1t: "كشف رمز إعادة تعيين كلمة المرور",
    f1s: "خلل في المصادقة، استيلاء على الحساب",
    f1d: "رمز إعادة التعيين كان يرجع داخل استجابة HTTP بدل أن يُرسل بالبريد. أي شخص كان يستطيع تغيير كلمة مرور أي حساب، بما فيه حساب المدير.",
    f2t: "Stored XSS (سكربت مخزَّن)",
    f2s: "تجاوز فلتر القائمة السوداء",
    f2d: "الفلتر كان يحذف الوسوم المحظورة مرة واحدة فقط، فمرّ payload بوسوم متداخلة ونفّذ JavaScript مخزّنًا في لوحة التحكم. يمكنك تجربة نسخة منه في المختبر بالأسفل.",
    f3t: "التلاعب بالخصم والسعر",
    f3s: "خلل في منطق العمل",
    f3d: "عند حجز تحليل طبي، كان الخادم يثق بقيمة الخصم القادمة من المتصفح. تغيير هذا الطلب كان يغيّر السعر.",
    f4t: "Clickjacking",
    f4s: "غياب الحماية من التضمين داخل إطار",
    f4d: "كان يمكن تحميل البوابة داخل إطار في موقع آخر. ترويسة واحدة، X-Frame-Options أو CSP frame-ancestors، تغلق هذا النوع من الهجمات بالكامل.",
    f5t: "حقل تاريخ بلا قيود",
    f5s: "تحقق غير كافٍ من المدخلات",
    f5d: "حقل التاريخ كان يقبل أي قيمة دون أي تحقق من جهة الخادم.",
    sevCritical: "حرجة",
    sevHigh: "عالية",
    sevMedium: "متوسطة",
    sevLow: "منخفضة",
    labTitle: "جرّب F-02 بنفسك",
    labP1: "نسخة مصغّرة من الفلتر الذي تجاوزته. يحذف بعض الكلمات الخطرة من مدخلاتك، لكن في مرور واحد فقط. هدفك: أن تُمرّر وسم صورة فيه event handler.",
    labSafe: "لا شيء مما تكتبه هنا يُنفَّذ. النتيجة تُفحص كنص وتُعرض لك.",
    labLabel: "الـ payload الخاص بك",
    labRun: "مرّره عبر الفلتر",
    labHintBtn: "تلميح",
    labAnswerBtn: "اعرض الحل",
    labOutLabel: "ما يتبقى بعد الفلتر",
    labPopTitle: "XSS: الـ payload نجا من الفلتر",
    labPopText: "في البوابة الحقيقية، هنا بالضبط نُفِّذ JavaScript مخزّن في لوحة التحكم. هنا مجرد نص، فلم يُنفَّذ شيء.",
    labHint: "الفلتر يحذف الكلمة مرة واحدة ولا يعيد الفحص. ماذا لو كان حذفها يكوّن الكلمة نفسها من جديد؟",
    replay: "إعادة",
    demoNote: "تم الطلب عبر خادم المتجر. الخادم لا يخزّن العناوين حاليًا، لذلك يكرر الـ agent العنوان ويطلب من العميل تأكيده مع المتجر.",
    demoCaption: "توضيح لكيف تتحول رسالة واحدة إلى عدة tool calls. فيديو العرض فيه محادثة حقيقية.",
    agTitle: "Agent مبيعات لا يعرف إلا سلّتك",
    agP1: "مشروع تخرّجي في تدريب CodeMZ لتطوير Python و AI Agents، وناقشته بتقدير نهائي 100/100. يراسل العملاء رقم واتساب بالعربي أو الإنجليزي، فيبحث الـ agent عن المنتجات، ويملأ السلة، ويُتمّ الشراء، ويتتبع الطلبات ويلغيها، عن طريق 10 أدوات على خادم متجر مبني بـ FastAPI و SQLite، باستخدام Gemini tool calling.",
    agP2: "لأنه ينفّذ أفعالًا حقيقية، بنيته حول ما يمكن أن يسوء:",
    agN1: "<strong>الهوية تأتي من الكود، لا من النموذج.</strong> لا تستطيع رسالة أن تجعله يقرأ سلة عميل آخر أو يعدّلها.",
    agN2: "<strong>التحقق من الملكية.</strong> تتبّع الطلب وإلغاؤه وحذف المنتجات، كلها تتأكد أن الطلب يخص من يسأل.",
    agN3: "<strong>لا أرقام مخترعة.</strong> لا يذكر سعرًا أو مخزونًا أو حالة طلب إلا إذا أرجعتها أداة.",
    agN5: "<strong>قواعد العمل في الخادم.</strong> التحقق من المخزون، ومن أن السلة ليست فارغة، وإرجاع المخزون عند الإلغاء، كلها يفرضها الـ API ولا تُترك للنموذج.",
    agN4: "<strong>Prompt injection.</strong> نصوص المنتجات من قاعدة البيانات تُعامل كبيانات. هذا يقلل الخطر، لكنه لا يلغيه.",
    agVideo: "شاهد فيديو العرض",
    fwTitle: "شبكات عملت عليها بدوام كامل",
    fwText: "قبل الأمن السيبراني، عملت بدوام كامل في الـ IT والشبكات في فروع مطاعم. اضغط على أي جهاز لترى ما فعلته فيه، أو أعد تشغيل عطل تتبّعته.",
    topoLabel: "شبكة فرع، بشكل مبسّط",
    topoReplay: "أعد تشغيل العطل",
    topoNote: "رسم مبسّط لنوع الفروع التي عملت عليها، وليس خريطة دقيقة لموقع بعينه.",
    photosLabel: "صور من العمل الميداني",
    fwPhotos: "صور التقطتها أثناء العمل في 2024. تفاصيل الوظيفة، ومشكلتان حللتهما فيها، في صفحة الـ IT والشبكات.",
    c1t: "تشخيص عطل أوقف شبكة الفرع بالكامل",
    c1s: "الإنترنت متوقف، ونظام الكاشير منقطع، والسبب لم يكن حيث توقّع أحد.",
    c2t: "بناء البنية الشبكية لمطعم",
    c2s: "كابلات وكاميرات مراقبة وعناوين IP لأنواع كثيرة من الأجهزة.",
    rtTitle: "المسار حتى الآن",
    rtText: "كل محطة مكان تعلّمت فيه شيئًا. بعضها بقيت فيه، وبعضها مررت به.",
    h1w: "من سبتمبر 2023 إلى يوليو 2027",
    h1t: "بكالوريوس الأمن السيبراني <span>في الجامعة العربية المفتوحة و The Open University</span>",
    h1p: "حيث وجد الفضول اتجاهه.",
    h2w: "من يوليو إلى سبتمبر 2024 · عمل حر بدوام كامل",
    h2t: "فني IT وشبكات <span>في الموقع</span>",
    h2p: "ركّبت أنظمة كاميرات مراقبة وضبطتها مع ربطها بالشبكة بالكامل، وشاركت في تمديد الكابلات المنظمة وترتيب الرفوف، وضبطت الـ switches والراوترات، وحللت مشكلات الاتصال تحت إشراف فني أول.",
    h3w: "من سبتمبر 2024 إلى يناير 2025 · دوام كامل",
    h3t: "أخصائي IT مبتدئ <span>في كرم الشام</span>",
    h3p: "دعم فني لأجهزة الكمبيوتر والطابعات وكاميرات المراقبة وأجهزة الشبكة في حوالي 15 فرعًا، وتجهيز فروع جديدة من الصفر، بما فيها الكابلات وضبط الـ switches.",
    hFw: "من يوليو إلى سبتمبر 2026 · عن بُعد",
    hFt: "متدرّب AI <span>في FlyRank AI</span>",
    hFp: "استخدمت هندسة الـ prompts وأتمتة الذكاء الاصطناعي لتسريع البحث والتوثيق ومهام الدعم المتكررة. وأنهيت مسار AI Fluency.",
    h4w: "من سبتمبر إلى نوفمبر 2026",
    h4t: "متدرّب اختبار اختراق <span>في Tips Hindawi</span>",
    h4p: "مختبرات موجّهة في HTTP والجلسات و Burp Suite و XSS و CSRF وثغرات المصادقة ومنطق العمل و IDOR والـ APIs، مع الاستطلاع باستخدام Nmap و Wireshark. المشروع النهائي: اختبار NileCare، بخمس ثغرات في التقرير و11 بعده.",
    h5w: "من سبتمبر إلى ديسمبر 2026",
    h5t: "متدرّب تطوير Python و AI Agents <span>في CodeMZ</span>",
    h5p: "تخرّجت بتقدير نهائي 100/100 بعد مناقشة agent المبيعات على واتساب كمشروع تخرّج.",
    tkTitle: "ثلاث مهام من تدريب CodeAlpha",
    tkText: "مشاريع أصغر من تدريب أمن سيبراني لمدة شهر. لكل واحد منها الكود والاختبارات وتقرير قصير على GitHub.",
    tk1t: "أداة Network Sniffer",
    tk1p: "تلتقط الترافيك الحي على Windows أو تقرأ ملف .pcap، وتفك Ethernet و IPv4 و TCP و UDP و ICMP بـ parsers مكتوبة يدوياً. في الالتقاط الحي كان طلب HTTP مقروءاً بالكامل، بينما HTTPS لا. وتفرّق كذلك بين checksum offloading والتلف الحقيقي.",
    tk2t: "تدريب التوعية بالتصيّد",
    tk2p: "صفحة تفاعلية بدلاً من الشرائح: إيميل نموذجي تشرح كل علامة خطر فيه نفسها، وثلاث هجمات حقيقية، واختبار من 10 إيميلات منها ثلاثة سليمة عن قصد.",
    tk3t: "مراجعة أمنية للكود",
    tk3p: "تطبيق Python فيه تسع ثغرات مزروعة، من SQL injection إلى path traversal. وجد Bandit سبعاً منها، ووجد الباقي reviewer مبني على AST مع المراجعة اليدوية. وبعد الإصلاح لم يتبقَّ أي finding بخطورة عالية أو متوسطة.",
    tkTry: "جرّبها",
    hCw: "من نوفمبر إلى ديسمبر 2026 · عن بُعد",
    hCt: "متدرّب أمن سيبراني <span>في CodeAlpha</span>",
    hCp: "بنيت أداة sniffer تلتقط الترافيك الحي، وصفحة تدريب للتوعية بالتصيّد، ومراجعة أمنية لكود تطبيق Python.",
    h6w: "الآن",
    h6t: "أذاكر لـ CEH، وأعمل كمرشد",
    h6p: "أعمل على شهادة CEH وثلاثة كورسات في اختبار الاختراق. ومرشد CCNA في SecX منذ يوليو 2026، أُعدّ اختبارات وجلسات مراجعة في عناوين IP والـ subnetting والـ switching والـ routing. المحطة القادمة: مشروع تخرّج في اختبار الاختراق بأسلوب الـ red team.",
    ceTitle: "الشهادات",
    ceSec: "الأمن السيبراني",
    ceNet: "الشبكات",
    ceAi: "الذكاء الاصطناعي والتطوير",
    verify: "تحقّق",
    ceCodemz: "CodeMZ، ديسمبر 2026. التقدير النهائي 100/100",
    ceEdrak: "Edrak For AI، نوفمبر 2026. 90 ساعة تعلّم",
    ceLlm: "FirstShip Campus Club، الجامعة العربية المفتوحة. سبتمبر 2026",
    wuOpen: "افتح المدونة",
    ipTitle: "قيد التنفيذ",
    ipText: "ما أعمل عليه الآن.",
    ipCert: "شهادة",
    ipCourse: "كورس",
    ipStudying: "أذاكر لها الآن",
    ipInProgress: "جارٍ",
    wuTitle: "الشروحات",
    wuText: "ثغرات أجدها ومختبرات أخترقها، مشروحة خطوة بخطوة.",
    wuEmpty: "لا يوجد شيء هنا بعد. عندما أجد ثغرة ويتم إصلاحها والإفصاح عنها، سيُنشر شرحها هنا أولًا.",
    coText: "متاح لفرص التدريب والوظائف المبتدئة في اختبار الاختراق والشبكات والـ IT. البريد الإلكتروني هو أسرع طريقة للوصول إليّ.",

    /* ---- IT & networking page ---- */
    docTitleCases: "الـ IT والشبكات | معاذ علاء الدين X",
    backHome: "العودة إلى الصفحة الرئيسية",
    csTitle: "عملي في الـ IT والشبكات",
    csText: "من يوليو 2024 إلى يناير 2025 عملت في الـ IT والشبكات: أولًا كفني ميداني بعمل حر، ثم بدوام كامل كأخصائي IT مبتدئ في كرم الشام. هنا الوظيفتان، ومشكلتان حللتهما أثناء العمل.",
    roleKarT: "أخصائي IT مبتدئ",
    roleKarM: "كرم الشام · دوام كامل في الموقع · من سبتمبر 2024 إلى يناير 2025",
    roleKarP: "دعم فني كامل لأجهزة الكمبيوتر والطابعات وكاميرات المراقبة وأجهزة الشبكة في حوالي 15 فرعًا. حللت مشكلات الإنترنت والشبكة المحلية والبرامج بأقل وقت توقف، وساعدت في تجهيز فرعين جديدين من الصفر، بما فيها الكابلات وضبط الـ switches.",
    roleFieldT: "فني IT وشبكات",
    roleFieldM: "عمل حر بدوام كامل في الموقع · من يوليو إلى سبتمبر 2024",
    roleFieldP: "ركّبت أنظمة كاميرات مراقبة وضبطتها مع ربطها بالشبكة بالكامل، وشاركت في تمديد الكابلات المنظمة وترتيب الرفوف، وضبطت الـ switches والراوترات، وحللت مشكلات الاتصال تحت إشراف فني أول.",
    probTitle: "مشكلتان من العمل",
    cs1Title: "عطل أوقف شبكة الفرع بالكامل",
    csProblem: "المشكلة",
    csDid: "ما فعلته",
    csResult: "النتيجة",
    csSkills: "<strong>المهارات:</strong>",
    cs1Problem: "توقفت شبكة أحد فروع المطعم. الإنترنت غير متاح، ونظام الكاشير لا يصل إلى الأجهزة التي يحتاجها. السبب لم يكن واضحًا: قد يكون مزوّد الخدمة، أو الراوتر، أو الخادم، أو الكابلات، أو أحد الأجهزة المتصلة.",
    traceLabel: "خمسة أماكن محتملة للعطل",
    traceRun: "تتبّع العطل",
    sIsp: "مزوّد الخدمة",
    sRouter: "الراوتر",
    sServer: "الخادم الرئيسي",
    sCabling: "كابلات الرف",
    sDevices: "الأجهزة المتصلة",
    cs1Did: "فحصت نقاط العطل المحتملة واحدة تلو الأخرى بدل افتراض أن المشكلة من مزوّد الخدمة. قضيت حوالي ساعتين في فحص الرف والكابلات والتوصيلات بين الراوتر والأجهزة، ووجدت أن كابل بيانات كان موصّلًا بجهاز البصمة بالخطأ. نزعته، وأعدت تشغيل الخادم الرئيسي والراوتر.",
    cs1Result: "ما بدا كعطل في الإنترنت أو في الأجهزة كان توصيلة واحدة خاطئة. الوصول إليه تطلّب فحص كل شيء بالترتيب، وعدم التوقف عند أول تفسير محتمل.",
    cs1Skills: "تشخيص أعطال الشبكة المحلية، وعزل العطل، والتوصيلات الفعلية، وإعادة تشغيل الراوتر والخادم.",
    cs1Cap: "الراوتر الذي تعاملت معه في هذا العطل، أكتوبر 2024.",
    cs2Title: "تجهيز شبكة فرع",
    cs2Problem: "الفرع فيه أنواع كثيرة من الأجهزة: أنظمة نقاط بيع، وطابعات، وكاميرات، وأجهزة بصمة، وخوادم. كلها يجب أن تُوصّل بشكل صحيح وأن يسهل التعرف عليها لاحقًا.",
    cs2Did: "مددت الكابلات ونظّمتها، وحدّدت بداية ونهاية كل توصيلة، وضبطت كل كاميرا مراقبة على حدة لعنوان IP الصحيح وزاوية التغطية المناسبة.",
    cs2Result: "وقت عملي متكرر مع بنية حقيقية: كيف تعتمد الكابلات والأجهزة وإعدادات IP والأشخاص الذين يستخدمونها على بعضها.",
    cs2Skills: "تنظيم الكابلات وتمييزها، وضبط كاميرات IP، وتجهيز جهاز DVR.",
    cs2Cap: "تركيب جهاز DVR وكاميرا، سبتمبر 2024.",
    csContact: "متاح لفرص التدريب والوظائف المبتدئة في اختبار الاختراق والشبكات والـ IT.",

    /* ---- blog page ---- */
    docTitleBlog: "المدونة | معاذ علاء الدين X",
    blTitle: "الشروحات",
    blText: "ثغرات أجدها، ومختبرات أخترقها، وملاحظات مما أتعلمه. مشروحة خطوة بخطوة.",
    blWhat: "ما سينشر هنا",
    blW1: "<strong>شروحات Bug bounty.</strong> فقط بعد إصلاح الثغرة والسماح بالإفصاح عنها.",
    blW2: "<strong>حلول مختبرات و CTF.</strong> الطريق كاملًا، بما فيه المحاولات التي فشلت.",
    blW3: "<strong>ملاحظات.</strong> اختبار الاختراق والشبكات وكل ما أخطو فيه بعد ذلك.",
    backBlog: "كل الشروحات"
  };

  /* strings used only from JavaScript */
  const JS = {
    en: {
      langBtnLabel: "اقرأ الموقع بالعربي",
      rotator: ["Cybersecurity", "Networking", "AI agents", "Machine learning", "Linux", "and whatever comes to mind next"],
      st_focus: "main direction", st_worked: "worked in", st_built: "built with", st_using: "using", st_paused: "visited, paused", st_next: "next",
      fd_pentest_l: "Pentesting", fd_pentest_t: "Web app testing with Burp Suite and recon with Nmap and Wireshark. My final project was a black-box test of a patient portal: five findings in the report, 11 more after it. Studying for CEH now.", fd_pentest_a: "See the pentest report",
      fd_network_l: "Networking", fd_network_t: "Where I started: paid field work in restaurant branches on cabling, IP cameras, servers and switches. Completed the three CCNA courses.", fd_network_a: "See the network diagram",
      fd_web_l: "Web apps", fd_web_t: "What I test, and what I've started to build: the FastAPI store backend behind my WhatsApp agent.", fd_web_a: "See the agent",
      fd_linux_l: "Linux", fd_linux_t: "Part of my toolkit for security labs.",
      fd_python_l: "Python", fd_python_t: "The language behind my agent's tools and logic. Still getting better at it, one real project at a time.", fd_python_a: "See the agent",
      fd_agents_l: "AI agents", fd_agents_t: "An autonomous WhatsApp sales agent using Gemini tool calling, built for my CodeMZ capstone.", fd_agents_a: "See the agent",
      fd_soc_l: "SOC", fd_soc_t: "Started SOC Tier 1 training and paused before the hands-on labs. It's on my list to come back to.",
      fd_ml_l: "Machine learning", fd_ml_t: "Learning how LLMs work under the hood: tokens, embeddings, attention. Took an LLM Engineering Bootcamp.",
      lab_empty: "Type a payload first.",
      lab_blocked: "Blocked. The filter caught it. Try again.",
      lab_partial: "Close. An image tag got through, but there's no event handler left to run anything.",
      lab_handler: "Close. The event handler survived, but the image tag didn't.",
      lab_pwned: "It got through: an image tag with an event handler.",
      lab_other: "It got through, with a tag or handler the blacklist forgot. That's the other weakness of blacklists.",
      tp_replay_title: "Replaying the outage",
      tp_isp: "ISP line", tp_router: "Router", tp_switch: "Switch", tp_server: "Main server", tp_pos: "Cashier (POS)", tp_printer: "Printers", tp_finger: "Fingerprint device", tp_dvr: "DVR", tp_cam1: "IP camera", tp_cam2: "IP camera",
      tpi_isp: "The internet line. During the outage it looked like the ISP was down, so that's what everyone suspected first. It wasn't the cause.",
      tpi_router: "Restarted once the real cause was found and removed. A photo of this router is in the case study.",
      tpi_switch: "Where every device in the branch connects. I ran and organised the cabling, marking the start and end point of each connection.",
      tpi_server: "Restarted after the faulty cable was removed, which brought the branch back.",
      tpi_pos: "Lost access to the devices it needed during the outage. That's how the problem showed up for the staff.",
      tpi_printer: "One of many device types that had to be connected correctly and stay easy to identify later.",
      tpi_finger: "The cause. A data cable connected to the fingerprint attendance device by mistake took the network down. Removing it fixed everything.",
      tpi_dvr: "Recorder for the CCTV system. I set it up during the camera installs.",
      tpi_cam: "Configured one by one for the right IP address and physical coverage.",
      tp_tag: "Tap a device", tp_intro_t: "Pick a device", tp_intro_p: "Each box is a device I worked with. Hit \"Replay the outage\" to watch the fault I traced.",
      tp_fault: "the cause", tp_checked: "checked",
      tp_outage_1: "Outage: the cashier can't reach anything. Packets are getting lost.",
      tp_outage_2: "Checking the usual suspects: ISP, router, server, cabling...",
      tp_outage_3: "Found it: a cable on the fingerprint device. Removed it, restarted the server and router.",
      tp_outage_4: "Back up. Traffic is flowing again.",
      ctf_ok: "You found it. Send me a screenshot at moazalaax@gmail.com and tell me how you got there.",
      ctf_no: "Not this one. Keep looking.",
      ctf_format: "Flags look like X{...}",
      trace_found: "Found it: a data cable was wrongly connected to the fingerprint attendance device.",
      trace_cause: "the cause", trace_checked: "checked", trace_again: "Run it again", trace_run: "Trace the fault",
      post_ar: "Arabic", post_en: "English"
    },
    ar: {
      langBtnLabel: "Read the site in English",
      rotator: ["الأمن السيبراني", "الشبكات", "AI agents", "تعلّم الآلة", "Linux", "وكل ما يخطر في بالي بعد ذلك"],
      st_focus: "الاتجاه الأساسي", st_worked: "عملت فيه", st_built: "بنيت به", st_using: "أستخدمه", st_paused: "جرّبته وتوقفت", st_next: "القادم",
      fd_pentest_l: "اختبار الاختراق", fd_pentest_t: "اختبار تطبيقات الويب باستخدام Burp Suite، والاستطلاع باستخدام Nmap و Wireshark. مشروعي النهائي كان اختبار black-box لبوابة مرضى: خمس ثغرات في التقرير و11 بعده. وأذاكر لـ CEH الآن.", fd_pentest_a: "شاهد تقرير الاختبار",
      fd_network_l: "الشبكات", fd_network_t: "نقطة البداية: عمل ميداني مدفوع في فروع مطاعم على الكابلات وكاميرات IP والخوادم والـ switches. وأنهيت كورسات CCNA الثلاثة.", fd_network_a: "شاهد رسم الشبكة",
      fd_web_l: "تطبيقات الويب", fd_web_t: "ما أختبره، وما بدأت أبنيه: خادم المتجر المبني بـ FastAPI خلف agent الواتساب.", fd_web_a: "شاهد الـ agent",
      fd_linux_l: "Linux", fd_linux_t: "جزء من أدواتي في مختبرات الأمن.",
      fd_python_l: "Python", fd_python_t: "اللغة التي كتبت بها أدوات الـ agent ومنطقه. وما زلت أتحسن فيها، مشروعًا حقيقيًا بعد آخر.", fd_python_a: "شاهد الـ agent",
      fd_agents_l: "AI agents", fd_agents_t: "Agent مبيعات مستقل على واتساب يستخدم Gemini tool calling، بنيته كمشروع تخرّج في CodeMZ.", fd_agents_a: "شاهد الـ agent",
      fd_soc_l: "SOC", fd_soc_t: "بدأت تدريب SOC Tier 1 وتوقفت قبل المختبرات العملية. سأعود إليه لاحقًا.",
      fd_ml_l: "تعلّم الآلة", fd_ml_t: "أتعلم كيف تعمل نماذج اللغة من الداخل: الـ tokens والـ embeddings والـ attention. وحضرت LLM Engineering Bootcamp.",
      lab_empty: "اكتب payload أولًا.",
      lab_blocked: "تم الحظر. الفلتر أمسكه. حاول مرة أخرى.",
      lab_partial: "اقتربت. وسم الصورة مرّ، لكن لم يبقَ event handler ليشغّل شيئًا.",
      lab_handler: "اقتربت. الـ event handler نجا، لكن وسم الصورة لم ينجُ.",
      lab_pwned: "نجح: وسم صورة فيه event handler مرّ من الفلتر.",
      lab_other: "نجح، بوسم أو event handler نسيته القائمة السوداء. وهذه نقطة الضعف الأخرى في القوائم السوداء.",
      tp_replay_title: "إعادة تشغيل العطل",
      tp_isp: "خط الإنترنت", tp_router: "الراوتر", tp_switch: "Switch", tp_server: "الخادم الرئيسي", tp_pos: "الكاشير (POS)", tp_printer: "الطابعات", tp_finger: "جهاز البصمة", tp_dvr: "DVR", tp_cam1: "كاميرا IP", tp_cam2: "كاميرا IP",
      tpi_isp: "خط الإنترنت. أثناء العطل بدا وكأن مزوّد الخدمة متوقف، فكان أول ما شك فيه الجميع. لكنه لم يكن السبب.",
      tpi_router: "أُعيد تشغيله بعد العثور على السبب الحقيقي وإزالته. صورته موجودة في دراسة الحالة.",
      tpi_switch: "هنا تتصل كل أجهزة الفرع. مددت الكابلات ونظّمتها، وحدّدت بداية ونهاية كل توصيلة.",
      tpi_server: "أُعيد تشغيله بعد نزع الكابل الخاطئ، فعاد الفرع للعمل.",
      tpi_pos: "فقد الوصول إلى الأجهزة التي يحتاجها أثناء العطل. وهكذا ظهرت المشكلة للموظفين.",
      tpi_printer: "واحد من أنواع كثيرة من الأجهزة كان يجب توصيلها بشكل صحيح وأن يسهل التعرف عليها لاحقًا.",
      tpi_finger: "السبب. كابل بيانات موصّل بجهاز البصمة بالخطأ أوقف الشبكة. نزعه أصلح كل شيء.",
      tpi_dvr: "جهاز التسجيل لنظام كاميرات المراقبة. جهّزته أثناء تركيب الكاميرات.",
      tpi_cam: "ضبطت كل كاميرا على حدة لعنوان IP الصحيح وزاوية التغطية المناسبة.",
      tp_tag: "اضغط على جهاز", tp_intro_t: "اختر جهازًا", tp_intro_p: "كل مربع جهاز عملت عليه. اضغط \"أعد تشغيل العطل\" لترى العطل الذي تتبّعته.",
      tp_fault: "السبب", tp_checked: "تم فحصه",
      tp_outage_1: "عطل: الكاشير لا يصل إلى أي شيء، والحزم تضيع.",
      tp_outage_2: "فحص المشتبه بهم المعتادين: مزوّد الخدمة، الراوتر، الخادم، الكابلات...",
      tp_outage_3: "وجدته: كابل على جهاز البصمة. نزعته، وأعدت تشغيل الخادم والراوتر.",
      tp_outage_4: "عادت الشبكة. البيانات تمر من جديد.",
      ctf_ok: "وجدتها! أرسل لي لقطة شاشة على moazalaax@gmail.com وأخبرني كيف وصلت.",
      ctf_no: "ليست هذه. واصل البحث.",
      ctf_format: "الـ flag يكون بالشكل X{...}",
      trace_found: "وجدته: كابل بيانات كان موصّلًا بجهاز البصمة بالخطأ.",
      trace_cause: "السبب", trace_checked: "تم فحصه", trace_again: "أعد التتبّع", trace_run: "تتبّع العطل",
      post_ar: "بالعربي", post_en: "بالإنجليزي"
    }
  };

  const store = {
    get() { try { return localStorage.getItem("lang"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem("lang", v); } catch (e) {} }
  };

  const root = document.documentElement;
  /* Blog posts are written in one language, so their pages lock it (data-lock-lang on <html>). */
  const locked = root.hasAttribute("data-lock-lang");
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = locked ? (root.lang === "ar" ? "ar" : "en")
    : (fromUrl === "ar" || fromUrl === "en") ? fromUrl : (store.get() === "ar" ? "ar" : "en");

  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  function t(key) {
    const v = JS[lang][key];
    return v !== undefined ? v : (JS.en[key] !== undefined ? JS.en[key] : key);
  }

  function apply() {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const k = el.dataset.i18n;
      el.innerHTML = (lang === "ar" && AR[k] !== undefined) ? AR[k] : el.dataset.en;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      el.dataset.i18nAttr.split(";").forEach(pair => {
        const [attr, k] = pair.split(":");
        const store = "en" + attr.replace(/[^a-z]/gi, "");
        if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr) || "";
        el.setAttribute(attr, (lang === "ar" && AR[k] !== undefined) ? AR[k] : el.dataset[store]);
      });
    });
    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.innerHTML = lang === "ar" ? "EN" : '<span class="ar-glyph">ع</span>';
      btn.setAttribute("aria-label", t("langBtnLabel"));
    }
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  function setLang(next) {
    if (locked) return;
    lang = next;
    store.set(lang);
    apply();
  }

  window.I18N = { t, get lang() { return lang; }, setLang, apply };

  document.addEventListener("DOMContentLoaded", () => {
    apply();
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));
  });
})();
