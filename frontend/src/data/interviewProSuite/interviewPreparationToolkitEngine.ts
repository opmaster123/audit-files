// src/services/interviewPreparationToolkitEngine.ts
// Patent-Grade Job Interview Preparation & Strategic Market Intelligence Engine (12 Tools & Deep Research Suite)

export interface InterviewPrepTool {
  id: string;
  toolNumber: number;
  nameAr: string;
  nameEn: string;
  category: "فهم الوظيفة والسوق" | "استخبارات الشركة والمنافسين" | "فهم فريق المقابلة" | "محاكاة الذكاء الاصطناعي وتدريب الصوت" | "التفاوض المالي والرواتب";
  badge: string;
  url: string;
  taglineAr: string;
  descriptionAr: string;
  howToUseSteps: string[];
  keyAuditApplicationAr: string;
  samplePromptOrScenarioAr?: string;
  colorScheme: string;
}

export interface CVMissingKeyword {
  keyword: string;
  category: "مهارة فنية" | "معيار رقابي" | "أداة برمجية" | "مهارة قيادية";
  importance: "حرج" | "مرتفع" | "متوسط";
  starRecommendationAr: string;
}

export interface CVMatchResult {
  matchScorePercentage: number;
  matchedKeywords: string[];
  missingKeywords: CVMissingKeyword[];
  readinessVerdict: string;
  customTalkingPoints: string[];
}

export interface SalaryBenchmarkItem {
  roleId: string;
  roleTitleAr: string;
  roleTitleEn: string;
  experienceYears: string;
  sectorNameAr: string;
  percentile25thSAR: number;
  median50thSAR: number;
  percentile75thSAR: number;
  percentile90thSAR: number;
  housingAllowanceSAR: number;
  transportAllowanceSAR: number;
  annualBonusMonths: number;
  negotiationTipsAr: string[];
}

export interface YoodliSpeechAnalysisResult {
  wordCount: number;
  estimatedSpeechSeconds: number;
  speechPaceWpm: number;
  clarityScore: number; // 0-100
  fillerWordsDetected: { word: string; count: number }[];
  totalFillerWordsCount: number;
  evidenceAndMetricsScore: number; // 0-100
  starFrameworkDetected: {
    situation: boolean;
    task: boolean;
    action: boolean;
    result: boolean;
  };
  coachRecommendationsAr: string[];
}

// ---------------------------------------------------------------------------
// 1. THE 12 PREPARATION TOOLS DIRECTORY & STRATEGY GUIDE
// ---------------------------------------------------------------------------
export const INTERVIEW_PREP_TOOLS_DB: InterviewPrepTool[] = [
  {
    id: "tool-tanqeeb",
    toolNumber: 1,
    nameAr: "تنقيب (Tanqeeb)",
    nameEn: "Tanqeeb Market Job Intelligence",
    category: "فهم الوظيفة والسوق",
    badge: "فهم نمط السوق 🇸🇦",
    url: "https://www.tanqeeb.com/ar",
    taglineAr: "افهم متطلبات الوظيفة من السوق نفسه واكتشف النمط المتكرر (Pattern)",
    descriptionAr: "ارجع للـ Job Description، وابحث عن وظائف مشابهة بنفس المسمى في كبرى الشركات السعودية والخليجية. قارن المهارات المتكررة، المسؤوليات، مستوى الخبرة، الأدوات المطلوبة (مثل SAP، PowerBI، ACL)، والمسميات القريبة لبناء فهم شامل قبل التحضير.",
    howToUseSteps: [
      "ابحث باسم المسمى الوظيفي المستهدف في تنقيب (مثل: Senior Internal Auditor أو Compliance Specialist).",
      "حلل ما لا يقل عن 5 إعلانات وظائف لشركات كبرى لمعرفة المهارات المشتركة.",
      "اكتشف معايير التقييم الخفية التي تبحث عنها الشركات قبل صياغة إجاباتك."
    ],
    keyAuditApplicationAr: "معرفة المتطلبات التنظيمية الدقيقة المطلوبة في السوق السعودي مثل خبرة معايير IIA 2024 ونظام حماية البيانات PDPL ولوائح هيئة السوق المالية CMA.",
    colorScheme: "from-blue-600 to-emerald-700"
  },
  {
    id: "tool-chatgpt",
    toolNumber: 2,
    nameAr: "شات جي بي تي (ChatGPT AI Coach)",
    nameEn: "ChatGPT Behavioral & Technical Mock Prep",
    category: "محاكاة الذكاء الاصطناعي وتدريب الصوت",
    badge: "الذكاء الاصطناعي التفاعلي 🤖",
    url: "https://chatgpt.com/",
    taglineAr: "محاكاة المقابلات السلوكية والتقنية وصياغة الإجابات بأسلوب STAR",
    descriptionAr: "استخدم الذكاء الاصطناعي كمحاور افتراضي يحاكي مدير التدقيق (CAE) أو رئيس لجنة المراجعة. زوده بالـ JD واطلب منه توليد أسئلة سيناريوهات معقدة، ثم قدم إجاباتك واطلب تقييمها ونقدها بدقة وفق أسلوب STAR (Situation, Task, Action, Result).",
    howToUseSteps: [
      "انسخ الوصف الوظيفي (JD) واطلب من النموذج: 'تصرف كرئيس لجنة مراجعة واسألني 5 أسئلة استقصائية حول مراجعة دورة المشتريات'.",
      "اكتب إجابتك واطلب تحسينها بلغة مهنية قوية مدعومة بالأدلة والأرقام.",
      "تدرب على الأسئلة السلوكية الشائعة: التعامل مع ضغوط الإدارة، تضارب المصالح، وتجاوز الصلاحيات."
    ],
    keyAuditApplicationAr: "صياغة مواقف مهنية حقيقية تثبت الشك المهني والالتزام الأخلاقي دون الظهور كـ 'صائد أخطاء' بل كشريك استراتيجي للقيمة.",
    colorScheme: "from-emerald-600 to-teal-700"
  },
  {
    id: "tool-jobscan",
    toolNumber: 3,
    nameAr: "جوب سكان (Jobscan)",
    nameEn: "Jobscan Keyword & Evidence Matcher",
    category: "فهم الوظيفة والسوق",
    badge: "اكتشاف لغة الوظيفة 🎯",
    url: "https://www.jobscan.co/",
    taglineAr: "اكتشف لغة الوظيفة وقارن سيرتك الذاتية مع الـ JD لتحضير الأدلة (Evidence)",
    descriptionAr: "قارن الـ CV بالـ JD واكتشف المهارات والـ Keywords التي يركز عليها الدور. حتى لو وصلت بالفعل لمرحلة المقابلة، هذا التحليل يحدد بدقة النقاط التي يجب أن تجهز عليها Evidence وأمثلة ملموسة في حديثك.",
    howToUseSteps: [
      "قارن نص سيرتك الذاتية مع الوصف الوظيفي لاستخراج الكلمات المفتاحية الأكثر تكراراً.",
      "حدد الفجوات والمهارات التي لم تذكرها في سيرتك لتعويضها شفهياً أثناء المقابلة.",
      "جهز لكل كلمة مفتاحية رئيسية قصة نجاح موجزة تحتوي على أرقام ووفورات مالية."
    ],
    keyAuditApplicationAr: "التأكد من جاهزية أدلة فحص الـ 5C (Condition, Criteria, Cause, Consequence, Corrective Action) ومطابقتها لمتطلبات المنشأة.",
    colorScheme: "from-amber-600 to-orange-700"
  },
  {
    id: "tool-company-site",
    toolNumber: 4,
    nameAr: "موقع الشركة الرسمي (Official Website)",
    nameEn: "Company Deep-Dive: Annual Reports & Strategy",
    category: "استخبارات الشركة والمنافسين",
    badge: "أبعد من About Us 🏢",
    url: "https://www.google.com",
    taglineAr: "لا تقف عند صفحة About Us.. تعمق في التقارير السنوية والقوائم المالية",
    descriptionAr: "اقرأ التقرير السنوي الأخير (Annual Report)، تقرير مجلس الإدارة، تقرير لجنة المراجعة، الحوكمة، والقوائم المالية المدققة. افهم استراتيجية النمو والمخاطر الجوهرية التي أعلنت عنها الشركة للمساهمين.",
    howToUseSteps: [
      "حمل تقرير لجنة المراجعة والحوكمة للعام الماضي لمعرفة أهم التحديات التي واجهتهم.",
      "ابحث عن قسم 'عوامل المخاطر' (Risk Factors) في القوائم المالية.",
      "اربط إجاباتك في المقابلة بأهداف الشركة المعلنة في رؤية 2030 أو التوسع الإقليمي."
    ],
    keyAuditApplicationAr: "إظهار فهمك لبيئة الرقابة الداخلية للشركة ومحفظة استثماراتها وتقديم اقتراحات تخدم استراتيجيتهم المعتمدة.",
    colorScheme: "from-sky-600 to-blue-700"
  },
  {
    id: "tool-linkedin",
    toolNumber: 5,
    nameAr: "لينكد إن (LinkedIn)",
    nameEn: "LinkedIn Team & Hiring Manager Mapping",
    category: "فهم فريق المقابلة",
    badge: "اعرف مين داخل تقابله 👥",
    url: "https://www.linkedin.com/",
    taglineAr: "حلل خلفيات الفريق، المدير المحتمل، والـ Hiring Manager",
    descriptionAr: "ابحث عن الأشخاص الذين يشغلون المنصب حالياً أو سابقاً، وخلفيات أعضاء الفريق، ومدير الإدارة المحتمل. انظر لخبراتهم السابقة (Big4، بنوك، جهات حكومية) لفهم ثقافة الفريق ونوع المهارات التي يقدرونها.",
    howToUseSteps: [
      "ابحث عن اسم الشركة ثم فلتر بقسم المراجعة الداخلية أو الامتثال.",
      "تعرف على خلفيات المحاورين: هل يميلون للتدقيق التقني، المالي، أم التحقيق في الاحتيال؟",
      "صمم أمثلتك لتخاطب اهتماماتهم المهنية ومصطلحاتهم المفضلة."
    ],
    keyAuditApplicationAr: "توقع نوع الأسئلة بناءً على تخصص المدير (مثلاً: مدير قادم من Big4 سيركز على منهجية IIA وأوراق العمل، بينما مدير قادم من بنك سيركز على SAMA و COSO).",
    colorScheme: "from-blue-700 to-cyan-800"
  },
  {
    id: "tool-glassdoor",
    toolNumber: 6,
    nameAr: "جلاس دور (Glassdoor)",
    nameEn: "Glassdoor Interview Experiences & Difficulty",
    category: "فهم فريق المقابلة",
    badge: "تجارب من دخلوا قبلك ⭐",
    url: "https://www.glassdoor.com/Interview/index.htm",
    taglineAr: "راجع تجارب المقابلات السابقة ومستوى الصعوبة ونوع التفكير المطلوب",
    descriptionAr: "ابحث باسم الشركة + المسمى الوظيفي. راجع تجارب المقابلات (Interview Reviews)، الأسئلة التقنية والسلوكية التي طرحت، تصنيف صعوبة المقابلة، والمدة الزمنية المعتادة بين المراحل.",
    howToUseSteps: [
      "ادخل على قسم 'Interviews' في بروفايل الشركة وابحث بكلمة 'Auditor' أو 'Audit'.",
      "اقرأ الأسئلة الواقعية التي طُرحت على المرشحين السابقين.",
      "افهم ما إذا كانت الشركة تفضل دراسات الحالة (Case Studies) أو العروض التقديمية في المقابلة النهائية."
    ],
    keyAuditApplicationAr: "تجنب المفاجآت والاستعداد المسبق لاختبارات الذكاء أو الحالات العملية (Case Scenarios) في التدقيق.",
    colorScheme: "from-emerald-500 to-green-700"
  },
  {
    id: "tool-crunchbase",
    toolNumber: 7,
    nameAr: "كرانش بيس (Crunchbase)",
    nameEn: "Crunchbase Funding, M&A & Expansion Tracks",
    category: "استخبارات الشركة والمنافسين",
    badge: "مسار التوسع والتمويل 🚀",
    url: "https://www.crunchbase.com/",
    taglineAr: "افهم أين تتحرك الشركة واستثماراتها وجولات التمويل (خصوصاً للـ Scale-ups)",
    descriptionAr: "إذا كانت المنشأة شركة ناشئة أو في مرحلة نمو متسارع (Scale-up)، كرانش بيس يوضح لك جولات التمويل الأخيرة، المستثمرين، الاستحواذات، وخطط التوسع الجغرافي لفهم سبب فتح الوظيفة والفرص الرقابية المصاحبة.",
    howToUseSteps: [
      "ابحث عن الشركة واعرف إجمالي التمويل وأحدث جولة (Series A/B/C).",
      "اربط التوظيف بمسار التوسع: مثلاً دخول سوق جديد يستلزم بناء ضوابط وامتثال محلي فوري.",
      "اطرح في المقابلة أسئلة استباقية عن كيفية حوكمة العمليات أثناء النمو السريع."
    ],
    keyAuditApplicationAr: "بناء ضوابط الرقابة على التوسع السريع ومخاطر حرق السيولة النقدية (Cash Burn Risk).",
    colorScheme: "from-purple-600 to-emerald-800"
  },
  {
    id: "tool-the-org",
    toolNumber: 8,
    nameAr: "ذا أورج (The Org)",
    nameEn: "The Org Structure & Reporting Lines",
    category: "استخبارات الشركة والمنافسين",
    badge: "الهيكل التنظيمي المباشر 📊",
    url: "https://theorg.com/",
    taglineAr: "افهم مكان الدور في الهيكل التنظيمي ومن هم أصحاب المصلحة (Stakeholders)",
    descriptionAr: "اطلع على الهيكل الإداري للشركة (Org Chart). اعرف لمن ترفع الإدارة؟ وما هو حجم الفريق؟ ومن هم أصحاب المصلحة المشتركون (CFO, CISO, Legal, Risk Committee) لفهم نطاق الصلاحيات والتأثير.",
    howToUseSteps: [
      "ابحث عن الهيكل الإداري للشركة لتحديد رئيس القسم ومديره المباشر.",
      "افهم التبعية المزدوجة (Dual-Reporting): خط وظيفي للجنة المراجعة وخط إداري للرئيس التنفيذي.",
      "تحدث في المقابلة بثقة عن كيفية التنسيق مع الإدارات المتقاطعة."
    ],
    keyAuditApplicationAr: "إثبات فهمك لمبدأ الاستقلالية التنظيمية وفق المعيار الدولي IIA 2024 رقم 7.1.",
    colorScheme: "from-teal-600 to-cyan-700"
  },
  {
    id: "tool-similarweb",
    toolNumber: 9,
    nameAr: "سيميلار ويب (Similarweb)",
    nameEn: "Similarweb Traffic, Growth & Digital Hypotheses",
    category: "استخبارات الشركة والمنافسين",
    badge: "فرضيات النمو الرقمي 📈",
    url: "https://www.similarweb.com/",
    taglineAr: "ادخل المقابلة بفرضيات نمو وأرقام حقيقية عن المنصة والعمليات الرقمية",
    descriptionAr: "لو كانت الوظيفة في شركة تقنية، تجارة إلكترونية، أو منصة رقمية، سيميلار ويب يعطيك حركة الزيارات، مصادر الترافيك، والأسواق الأكثر نشاطاً لتدخل بفرضيات فحص وتدقيق رقمي مبنية على بيانات حية.",
    howToUseSteps: [
      "حلل ترافيك موقع وتطبيق المنشأة ومعدلات الارتداد والنمو الشهري.",
      "ابنِ فرضيات لتدقيق بوابات الدفع الإلكتروني وحماية بيانات العملاء وحملات النمو.",
      "ناقش كيف تدعم المراجعة الداخلية موثوقية البنية الرقمية دون تعطيل تجربة العميل."
    ],
    keyAuditApplicationAr: "فحص مخاطر الاحتيال الإلكتروني في التجارة الإلكترونية ومطابقة مبيعات بوابات الدفع مع حسابات البنوك.",
    colorScheme: "from-rose-600 to-pink-700"
  },
  {
    id: "tool-owler",
    toolNumber: 10,
    nameAr: "أولر (Owler)",
    nameEn: "Owler Competitive Intelligence & Market Rivals",
    category: "استخبارات الشركة والمنافسين",
    badge: "فهم المنافسين والسوق ⚔️",
    url: "https://www.owler.com/",
    taglineAr: "افهم المنافسة وأخبار السوق.. فالسؤال الذكي يبدأ من معرفة من ينافس الشركة",
    descriptionAr: "اكتشف المنافسين المباشرين وغير المباشرين للشركة، تقديرات الإيرادات، وآخر الأخبار الرقابية والتشغيلية في القطاع. هذا يجعلك مستعداً لأي سؤال مقارنة أو دراسة للمخاطر التنافسية.",
    howToUseSteps: [
      "ابحث عن المنافسين الثلاثة الأوائل للشركة في السوق السعودي والإقليمي.",
      "حلل كيف تتعامل الشركات المنافسة مع التغييرات التشريعية مثل الفوترة الإلكترونية أو الـ PDPL.",
      "اطرح رؤى مقارنة (Benchmarking) تعكس إلمامك بالسوق بأكمله."
    ],
    keyAuditApplicationAr: "بناء مصفوفات المقارنة المعيارية (Industry Benchmarking) لكفاءة الضوابط ونسب الامتثال.",
    colorScheme: "from-emerald-600 to-violet-700"
  },
  {
    id: "tool-yoodli",
    toolNumber: 11,
    nameAr: "يودلي (Yoodli AI Speech Coach)",
    nameEn: "Yoodli AI Speech & Delivery Coach",
    category: "محاكاة الذكاء الاصطناعي وتدريب الصوت",
    badge: "تدريب الصوت والإلقاء 🎙️",
    url: "https://yoodli.ai/",
    taglineAr: "اختبر إجاباتك قبل المقابلة الحقيقية: راجع الكلمات الزائدة ووضوح الفكرة",
    descriptionAr: "سجل إجاباتك ودع الذكاء الاصطناعي يحلل نبرة صوتك، سرعتك في الكلام، الكلمات الزائدة (Filler Words مثل: 'اممم'، 'يعني')، ومدى وضوح رسالتك وهل إجابتك مدعومة بأدلة ملموسة أم كلام عام.",
    howToUseSteps: [
      "سجل إجابة لسؤال: 'حدثني عن موقف اكتشفت فيه مخالفة مالية أو ثغرة أمنية وكيف عالجتها'.",
      "راجع تقرير يودلي عن سرعة الحديث ومعدل الكلمات الزائدة.",
      "تأكد أن إجابتك لا تتجاوز دقيقتين مع تركيز 70% من الوقت على الإجراء والنتيجة (Action & Result)."
    ],
    keyAuditApplicationAr: "إتقان الإلقاء المقنع والدبلوماسي أمام أعضاء لجان المراجعة وكبار التنفيذيين دون تردد.",
    colorScheme: "from-teal-500 to-emerald-700"
  },
  {
    id: "tool-levels-fyi",
    toolNumber: 12,
    nameAr: "مقارنة الرواتب (Levels.fyi & Comparably)",
    nameEn: "Levels.fyi & Comparably Compensation Bands",
    category: "التفاوض المالي والرواتب",
    badge: "تفاوض الرواتب بالسوق 💰",
    url: "https://www.levels.fyi/",
    taglineAr: "ادخل التفاوض وأنت عارف السوق قبل أن تُسأل: What are your salary expectations?",
    descriptionAr: "حلل حزم الرواتب والبدلات والمكافآت السنوية لوظائف المراجعة والمخاطر في الشركات الكبرى والبنوك والشركات المساهمة لتحدد نطاقك السعري بثقة وتفاوض باحترافية.",
    howToUseSteps: [
      "ابحث عن سلم الرواتب للمسمى الوظيفي في السعودية والشرق الأوسط (Levels.fyi و Comparably).",
      "احسب الحزمة الإجمالية: الراتب الأساسي + بدل السكن (25%) + بدل النقل (10%) + البونص السنوي.",
      "حدد نطاقاً تفاوضياً مرناً (مثلاً: 28,000 - 35,000 ر.س) مبنياً على القيمة المضافة التي تقدمها."
    ],
    keyAuditApplicationAr: "معرفة سلم رواتب مراجعي الحسابات المعتمدين وحاملي شهادات CIA و CISA و CFE في السوق السعودي.",
    colorScheme: "from-emerald-600 to-green-800"
  }
];

// ---------------------------------------------------------------------------
// 2. SAUDI INTERNAL AUDIT SALARY BENCHMARK DATASET
// ---------------------------------------------------------------------------
export const SAUDI_AUDIT_SALARY_BENCHMARKS: SalaryBenchmarkItem[] = [
  {
    roleId: "cae",
    roleTitleAr: "رئيس تنفيذي للمراجعة الداخلية (Chief Audit Executive - CAE)",
    roleTitleEn: "Chief Audit Executive (CAE)",
    experienceYears: "12-18+ سنة",
    sectorNameAr: "البنوك والشركات المساهمة الكبرى (CMA / SAMA)",
    percentile25thSAR: 55000,
    median50thSAR: 75000,
    percentile75thSAR: 95000,
    percentile90thSAR: 130000,
    housingAllowanceSAR: 18750,
    transportAllowanceSAR: 4000,
    annualBonusMonths: 3.5,
    negotiationTipsAr: [
      "ركز في التفاوض على قيمة الحزمة الإجمالية (Total Comp) شاملة مكافأة لجنة المراجعة السنوية.",
      "أبرز رخصتك المهنية (CIA, SOCPA, CISA) وخبرتك في التعامل المباشر مع مجالس الإدارة.",
      "فاوض على تأمين طبي تنفيذي VIP وسيارة وبدل تعليم الأبناء."
    ]
  },
  {
    roleId: "audit-manager",
    roleTitleAr: "مدير مراجعة داخلية (Internal Audit Manager)",
    roleTitleEn: "Internal Audit Manager",
    experienceYears: "8-12 سنة",
    sectorNameAr: "قطاع الطاقة، الاتصالات والجهات السيادية",
    percentile25thSAR: 32000,
    median50thSAR: 42000,
    percentile75thSAR: 52000,
    percentile90thSAR: 65000,
    housingAllowanceSAR: 10500,
    transportAllowanceSAR: 2500,
    annualBonusMonths: 2.5,
    negotiationTipsAr: [
      "استند لخبرتك في قيادة فرق المراجعة الميدانية وتنفيذ خطة التدقيق المبنية على المخاطر.",
      "أبرز قصص نجاح وفورات مالية حققتها تقاريرك في تحسين دورات المشتريات والمخازن.",
      "فاوض على الترقية السنوية وساعات التدريب المهني المستمر (CPE) المغطاة."
    ]
  },
  {
    roleId: "senior-auditor",
    roleTitleAr: "مراجع داخلي أول (Senior Internal Auditor)",
    roleTitleEn: "Senior Internal Auditor",
    experienceYears: "4-7 سنوات",
    sectorNameAr: "القطاع التجاري والصناعي والخدمي",
    percentile25thSAR: 18000,
    median50thSAR: 24000,
    percentile75thSAR: 30000,
    percentile90thSAR: 36000,
    housingAllowanceSAR: 6000,
    transportAllowanceSAR: 1500,
    annualBonusMonths: 2.0,
    negotiationTipsAr: [
      "أظهر إتقانك لأدوات تحليل البيانات (ACL, PowerBI, SQL) وكتابة أوراق العمل 5C.",
      "بين قدرتك على العمل المستقل وإدارة مهمة فحص كاملة من التخطيط حتى مسودة التقرير.",
      "حدد نطاق الراتب بناءً على متوسط السوق + 20% بدل انتقال."
    ]
  },
  {
    roleId: "it-fraud-auditor",
    roleTitleAr: "أخصائي مراجعة أمن المعلومات والاحتيال (IT & Fraud Auditor)",
    roleTitleEn: "IT & Fraud Audit Specialist",
    experienceYears: "3-6 سنوات",
    sectorNameAr: "التقنية المالية (FinTech) والتجارة الإلكترونية",
    percentile25thSAR: 20000,
    median50thSAR: 27000,
    percentile75thSAR: 34000,
    percentile90thSAR: 42000,
    housingAllowanceSAR: 6750,
    transportAllowanceSAR: 1500,
    annualBonusMonths: 2.5,
    negotiationTipsAr: [
      "المهارات التقنية النادرة في أمن الأنظمة (CISA, CFE, ISO 27001) تمنحك قوة تفاوضية عالية.",
      "أبرز فهمك لضوابط NCA وضوابط البنك المركزي لمكافحة الاحتيال المالي.",
      "فاوض على بدلات العمل عن بعد والدورات التخصصية المتقدمة في الأمن السيبراني."
    ]
  }
];

// ---------------------------------------------------------------------------
// 3. YOODLI SPEECH & ANSWER ANALYZER ENGINE
// ---------------------------------------------------------------------------
export function analyzeSpeechWithYoodliEngine(text: string): YoodliSpeechAnalysisResult {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const estimatedSpeechSeconds = Math.round((wordCount / 130) * 60); // Average 130 wpm in Arabic
  const speechPaceWpm = 130;

  // Arabic and English common filler words
  const fillerList = ["اممم", "يعني", "نوعاً ما", "تقريباً", "زي ما تقول", "في الحقيقة", "basically", "actually", "you know", "like", "sort of"];
  const fillerWordsDetected: { word: string; count: number }[] = [];
  let totalFillerCount = 0;

  fillerList.forEach(fw => {
    const regex = new RegExp(`\\b${fw}\\b`, "gi");
    const matches = text.match(regex);
    if (matches && matches.length > 0) {
      fillerWordsDetected.push({ word: fw, count: matches.length });
      totalFillerCount += matches.length;
    }
  });

  // Check STAR Framework elements
  const hasSituation = /(عندما|في شركة|خلال مشروع|واجهنا|كان هناك|سياق|situation)/i.test(text);
  const hasTask = /(مهمتي|مسؤوليتي|الهدف|كان المطلوب|task|goal)/i.test(text);
  const hasAction = /(قمت بـ|فحصت|راجعت|استخرجت|طورت|طبقت|action|analyzed|designed)/i.test(text);
  const hasResult = /(النتيجة|وفرنا|انخفض|حققنا|تم إغلاق|أثمر ذلك|result|saved|reduced)/i.test(text);

  // Evidence & concrete numbers check (digits, percentages, currencies)
  const numbersCount = (text.match(/\d+|(\d+%)|(\d+\s*ريال)|(\d+\s*ألف)|(\d+\s*مليون)/g) || []).length;
  const evidenceAndMetricsScore = Math.min(100, numbersCount * 25 + (hasResult ? 30 : 0));

  let clarityScore = 85;
  if (totalFillerCount > 3) clarityScore -= 15;
  if (wordCount < 40) clarityScore -= 20;
  if (wordCount > 300) clarityScore -= 15;
  clarityScore = Math.max(40, clarityScore);

  const coachRecommendationsAr: string[] = [];
  if (totalFillerCount > 2) {
    coachRecommendationsAr.push(`تم رصد ${totalFillerCount} كلمات زائدة (Fillers). استخدم فترات الصمت الهادئة بدلاً من 'اممم' أو 'يعني'.`);
  }
  if (!hasResult) {
    coachRecommendationsAr.push("إجابتك تنقصها النتيجة الملموسة (Result). اذكر أرقاماً واضحة عن الأثر المالي أو التشغيلي.");
  }
  if (wordCount < 50) {
    coachRecommendationsAr.push("الإجابة موجزة جداً؛ زودها بتفاصيل الإجراء العملي (Action) الذي اتخذته وفق المعايير.");
  }
  if (wordCount > 220) {
    coachRecommendationsAr.push("الإجابة طويلة قد تفقد تركيز المقابل؛ اختصر المقدمة وركز 70% من وقتك على النتيجة والأدلة.");
  }
  if (coachRecommendationsAr.length === 0) {
    coachRecommendationsAr.push("إجابة نموذجية ومترابطة وفق أسلوب STAR مع أدلة رقمية واضحة ولغة واثقة!");
  }

  return {
    wordCount,
    estimatedSpeechSeconds,
    speechPaceWpm,
    clarityScore,
    fillerWordsDetected,
    totalFillerWordsCount: totalFillerCount,
    evidenceAndMetricsScore,
    starFrameworkDetected: {
      situation: hasSituation,
      task: hasTask,
      action: hasAction,
      result: hasResult
    },
    coachRecommendationsAr
  };
}

// ---------------------------------------------------------------------------
// 4. JOBSCAN CV VS JD KEYWORD & EVIDENCE MATCHER
// ---------------------------------------------------------------------------
export function matchCvWithJobDescription(cvText: string, jdText: string): CVMatchResult {
  const auditKeywords = [
    { kw: "معايير IIA 2024", cat: "معيار رقابي" as const, imp: "حرج" as const, rec: "أبرز شهادة الـ CIA ومعرفتك بالمعايير العالمية الجديدة التي بدأ سريانها." },
    { kw: "إطار COSO", cat: "معيار رقابي" as const, imp: "حرج" as const, rec: "تحدث عن تقييم البيئة الرقابية ومبادئ الـ 17 في إطار كوسو للرقابة الداخلية." },
    { kw: "أوراق عمل 5C", cat: "مهارة فنية" as const, imp: "حرج" as const, rec: "جهز مثالاً لملاحظة متكاملة (Condition, Criteria, Cause, Consequence, Action)." },
    { kw: "نظام حماية البيانات PDPL", cat: "معيار رقابي" as const, imp: "مرتفع" as const, rec: "اذكر تدقيق ضوابط سدايا والامتثال لسرية البيانات الشخصية في المنشأة." },
    { kw: "فصل المهام SOD", cat: "مهارة فنية" as const, imp: "حرج" as const, rec: "اشرح كيف فحصت مصفوفة الصلاحيات في ERP لمنع تعارض الصلاحيات." },
    { kw: "تحليل البيانات ACL / PowerBI", cat: "أداة برمجية" as const, imp: "مرتفع" as const, rec: "بين كيف تستخرج العينات الشاملة بدلاً من العينات العشوائية التقليدية." },
    { kw: "لجنة المراجعة والرفع المباشر", cat: "مهارة قيادية" as const, imp: "حرج" as const, rec: "تحدث عن دبلوماسية عرض الملاحظات على مجلس الإدارة ولجنة المراجعة." },
    { kw: "ضوابط الأمن السيبراني NCA", cat: "معيار رقابي" as const, imp: "مرتفع" as const, rec: "أبرز التعاون مع الـ CISO لفحص الضوابط الأساسية ECC-1." }
  ];

  const matched: string[] = [];
  const missing: CVMissingKeyword[] = [];

  auditKeywords.forEach(item => {
    const inJd = jdText.toLowerCase().includes(item.kw.toLowerCase()) || jdText.length < 30; // default check
    const inCv = cvText.toLowerCase().includes(item.kw.toLowerCase());

    if (inCv) {
      matched.push(item.kw);
    } else if (inJd) {
      missing.push({
        keyword: item.kw,
        category: item.cat,
        importance: item.imp,
        starRecommendationAr: item.rec
      });
    }
  });

  const totalKeywords = matched.length + missing.length;
  const matchScorePercentage = totalKeywords > 0 ? Math.round((matched.length / totalKeywords) * 100) : 75;

  let readinessVerdict = "جاهزية ممتازة: لديك تغطية قوية للكلمات المفتاحية الأساسية.";
  if (matchScorePercentage < 60) {
    readinessVerdict = "بحاجة للتعزيز: هناك مصطلحات رقابية جوهرية في الـ JD لم تبرزها في سيرتك؛ جهز أمثلة شفهية عنها في المقابلة.";
  }

  const customTalkingPoints = [
    `ركز على إبراز خبرتك في (${matched.slice(0, 3).join("، ")}) كنقاط قوة مثبتة.`,
    missing.length > 0 ? `عوض نقص (${missing[0].keyword}) بذكر تدريبك الذاتي أو مشاريعك المشابهة وفق منهجية STAR.` : "لديك توافق استثنائي مع متطلبات الوظيفة!"
  ];

  return {
    matchScorePercentage,
    matchedKeywords: matched,
    missingKeywords: missing,
    readinessVerdict,
    customTalkingPoints
  };
}
