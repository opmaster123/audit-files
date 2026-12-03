// =========================================================================
// GRC MIND PLATFORM MASTER DATASET (11 DOMAINS & 44 SPECIALIZED TOOLKITS)
// Compliant with Saudi National & International Frameworks:
// NCA ECC, NCA DCC, NCA OTCC, NCA AICC, SAMA CSF, PDPL, NDMO, ISO, Aramco
// =========================================================================

export interface GRCToolkitItem {
  id: string;
  code: string;
  domainId: string;
  domainName: string;
  title: string;
  titleEn: string;
  authority: string;
  framework: string;
  sector: "حكومي وبنية حساسة" | "مصرفي ومالي" | "شركات كبرى وتقنية" | "صناعي وطاقة" | "شامل لكافة القطاعات";
  extension: "docx" | "xlsx";
  filename: string;
  deliverablesCount: number;
  maturityTier: "أساسي (Tier 1)" | "متقدم (Tier 2)" | "ريادي (Tier 3)";
  description: string;
  keyFeatures: string[];
  implementationSteps: string[];
  checklistItems: {
    id: string;
    requirement: string;
    guidance: string;
    status: "مكتمل ✓" | "قيد التنفيذ ⚙" | "غير مكتمل ✗";
  }[];
  previewHeaders: string[];
  previewRows: string[][];
  fullDocumentText?: string;
  powerBiMetrics?: {
    kpi: string;
    target: string;
    current: string;
    status: "healthy" | "warning" | "critical";
  }[];
}

export interface GRCDomain {
  id: string;
  numberArabic: string;
  title: string;
  titleEn: string;
  iconName: string;
  colorTheme: string;
  description: string;
  toolsCount: number;
}

export const GRC_MIND_DOMAINS: GRCDomain[] = [
  {
    id: "DOM-01",
    numberArabic: "أولاً",
    title: "الأمن السيبراني والضوابط الوطنية",
    titleEn: "National Cybersecurity & National Controls",
    iconName: "ShieldAlert",
    colorTheme: "purple",
    description: "الضوابط الأساسية الصادرة عن الهيئة الوطنية للأمن السيبراني (NCA) للبيانات، الأنظمة التشغيلية، والذكاء الاصطناعي.",
    toolsCount: 6
  },
  {
    id: "DOM-02",
    numberArabic: "ثانياً",
    title: "القطاعات المتخصصة (المصارف وأرامكو)",
    titleEn: "Specialized Sectors (SAMA & Aramco)",
    iconName: "Building2",
    colorTheme: "blue",
    description: "أطر الأمن السيبراني واستمرارية الأعمال للبنك المركزي السعودي (SAMA) ومعايير الأمن السيبراني لموردي أرامكو (CCC).",
    toolsCount: 7
  },
  {
    id: "DOM-03",
    numberArabic: "ثالثاً",
    title: "إدارة المخاطر المؤسسية والسيبرانية",
    titleEn: "Enterprise & Cyber Risk Management",
    iconName: "Scale",
    colorTheme: "amber",
    description: "إدارة المخاطر المؤسسية والسيبرانية وفق معايير ISO 31000 و ISO 27005 ومخاطر الذكاء الاصطناعي ISO 23894.",
    toolsCount: 4
  },
  {
    id: "DOM-04",
    numberArabic: "رابعاً",
    title: "الخصوصية وحماية البيانات الشخصية",
    titleEn: "Privacy & Data Protection (PDPL / GDPR)",
    iconName: "Lock",
    colorTheme: "emerald",
    description: "نظام حماية البيانات الشخصية السعودي (PDPL) ولائحته التنفيذية، ونقل البيانات خارج الحدود والتوافق مع GDPR.",
    toolsCount: 4
  },
  {
    id: "DOM-05",
    numberArabic: "خامساً",
    title: "حوكمة البيانات والجودة الوطنية",
    titleEn: "Data Governance & Quality (NDMO / ISO 8000)",
    iconName: "Database",
    colorTheme: "cyan",
    description: "المواصفات القياسية لمكتب إدارة البيانات الوطنية (NDMO) وإدارة جودة البيانات وفق معايير ISO 8000.",
    toolsCount: 3
  },
  {
    id: "DOM-06",
    numberArabic: "سادساً",
    title: "استمرارية الأعمال والتعافي من الكوارث",
    titleEn: "Business Continuity Management (ISO 22301)",
    iconName: "Activity",
    colorTheme: "rose",
    description: "منظومة إدارة استمرارية الأعمال الشاملة، تحليل الأثر على الأعمال BIA، وخطط التعافي من الكوارث DRP.",
    toolsCount: 1
  },
  {
    id: "DOM-07",
    numberArabic: "سابعاً",
    title: "إدارة الأصول وخدمات تقنية المعلومات",
    titleEn: "Asset & IT Service Management (ISO 55001 / ISO 20000)",
    iconName: "Layers",
    colorTheme: "indigo",
    description: "حوكمة وإدارة الأصول المؤسسية والتقنية وجودة خدمات تكنولوجيا المعلومات وإدارة اتفاقيات مستوى الخدمة (SLA).",
    toolsCount: 3
  },
  {
    id: "DOM-08",
    numberArabic: "ثامناً",
    title: "أنظمة الإدارة المتكاملة والحوكمة الشاملة",
    titleEn: "Integrated Management Systems & Multi-Frameworks",
    iconName: "Wrench",
    colorTheme: "teal",
    description: "عائلة مواصفات ISO 27000، نظام إدارة الذكاء الاصطناعي ISO 42001، ومحركات المطابقة الخماسية الموحدة.",
    toolsCount: 5
  },
  {
    id: "DOM-09",
    numberArabic: "تاسعاً",
    title: "إدارة مهام GRC والتدقيق الداخلي",
    titleEn: "GRC Task Management & Internal Audit",
    iconName: "FileCheck",
    colorTheme: "slate",
    description: "أدوات التشغيل اليومية لفرق الحوكمة، سجل تتبع المهام السيبرانية، وبرنامج التدقيق الداخلي ومؤشرات الأداء.",
    toolsCount: 5
  },
  {
    id: "DOM-10",
    numberArabic: "عاشراً",
    title: "التوعية السيبرانية ومخاطر سلاسل الإمداد",
    titleEn: "Cyber Awareness & Third-Party Risk (TPRM)",
    iconName: "Globe",
    colorTheme: "amber",
    description: "خطط وبرامج التوعية السلوكية بالأمن السيبراني وتقييم مخاطر الموردين والأطراف الخارجية وسلاسل الإمداد.",
    toolsCount: 2
  },
  {
    id: "DOM-11",
    numberArabic: "حادي عشر",
    title: "لوحات Power BI والذكاء التحليلي الرقابي",
    titleEn: "Power BI Dashboards & GRC Intelligence",
    iconName: "Target",
    colorTheme: "purple",
    description: "لوحات تحليلات تفاعلية متقدمة لمكافحة الاحتيال، حوكمة البيانات المصرفية، ومراكز القيادة التنفيذية الحية.",
    toolsCount: 4
  }
];

export const GRC_MIND_44_TOOLKITS: GRCToolkitItem[] = [
  // ==========================================
  // DOMAIN 1: CYBERSECURITY & NATIONAL CONTROLS (6 Tools)
  // ==========================================
  {
    id: "TOOL-01",
    code: "NCA-ECC-2024",
    domainId: "DOM-01",
    domainName: "الأمن السيبراني والضوابط الوطنية",
    title: "NCA ECC-2024 Toolkit (الضوابط الأساسية للأمن السيبراني)",
    titleEn: "NCA Essential Cybersecurity Controls Toolkit 2024",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    framework: "NCA ECC-1:2024",
    sector: "حكومي وبنية حساسة",
    extension: "xlsx",
    filename: "NCA_ECC_2024_Comprehensive_Compliance_Toolkit.xlsx",
    deliverablesCount: 18,
    maturityTier: "أساسي (Tier 1)",
    description: "حقيبة شاملة تتضمن كافة الضوابط الأساسية (114 ضابطاً فرعياً) موزعة على 5 مكونات رئيسية، مع مصفوفة التقييم الذاتي، تحديد الأدلة الرقمية، ومؤشرات الالتزام الوطني.",
    keyFeatures: [
      "تغطية كاملة لـ 5 مجالات رئيسية و 29 ضابطاً أساسياً و 114 ضابطاً فرعياً",
      "محرك حساب درجات الامتثال الموزونة ومستوى النضج السيبراني",
      "نماذج سياسات أمن المعلومات وحوكمة الهوية وإدارة الوصول المميز PAM",
      "قوالب جاهزة لرفع التقارير المعتمدة عبر منصة حصين"
    ],
    implementationSteps: [
      "حصر نطاق الأصول والبنية التحتية والأنظمة الحساسة",
      "إجراء التقييم الذاتي وتحديد حالة الامتثال لكل ضابط فرعي",
      "توثيق الأدلة الثبوتية والشواهد الرقمية المعتمدة",
      "إعداد خطة المعالجة التصحيحية (CAP) وتكليف مسؤولي المعالجة",
      "توليد تقرير الامتثال النهائي المعتمد لرفعه للجهة الوطنية"
    ],
    checklistItems: [
      { id: "ECC-CHK-01", requirement: "تحديد واعتماد استراتيجية وسياسات الأمن السيبراني من قبل مجلس الإدارة", guidance: "ECC-1-1-1", status: "مكتمل ✓" },
      { id: "ECC-CHK-02", requirement: "تأسيس إدارة مستقلة للأمن السيبراني تتبع رأس الهرم الإداري مباشرة", guidance: "ECC-1-2-1", status: "مكتمل ✓" },
      { id: "ECC-CHK-03", requirement: "تطبيق المصادقة متعددة العوامل (MFA) لجميع عمليات الوصول عن بعد والمميز", guidance: "ECC-2-3-2", status: "مكتمل ✓" },
      { id: "ECC-CHK-04", requirement: "إجراء اختبارات الاختراق وفحص الثغرات الدورية ومعالجة الثغرات الحرجة", guidance: "ECC-3-1-1", status: "قيد التنفيذ ⚙" }
    ],
    previewHeaders: ["رمز الضابط", "المجال الرئيسي", "نص الضابط الرقابي", "حالة الامتثال", "مستوى النضج", "الأدلة الثبوتية", "مسؤول المعالجة"],
    previewRows: [
      ["ECC-1-1-1", "حوكمة الأمن السيبراني", "تحديد استراتيجية الأمن السيبراني ومواءمتها مع أهداف المنظمة", "ممتثل بالكامل ✓", "المستوى 4", "استراتيجية معتمدة ومحضر مجلس", "مدير الأمن السيبراني CISO"],
      ["ECC-1-2-1", "حوكمة الأمن السيبراني", "إنشاء إدارة متخصصة ومستقلة للأمن السيبراني", "ممتثل بالكامل ✓", "المستوى 5", "الهيكل التنظيمي المعتمد وقرار التعيين", "الرئيس التنفيذي CEO"],
      ["ECC-2-1-1", "تعزيز الأمن السيبراني", "تطبيق سياسات حماية البيانات وتصنيف الأصول المعلوماتية", "ممتثل جزئياً ⚙", "المستوى 3", "سياسة التصنيف وسجل الأصول", "أخصائي حوكمة البيانات"],
      ["ECC-3-1-1", "صمود الأمن السيبراني", "وضع خطة الاستجابة للحوادث السيبرانية وإجراء المحاكاة الدورية", "ممتثل بالكامل ✓", "المستوى 4", "خطة الاستجابة وسجل التمارين السيبرانية", "فريق SOC & الاستجابة"]
    ],
    fullDocumentText: `وثيقة الضوابط الأساسية للأمن السيبراني NCA ECC-2024
وفق المعايير التنظيمية للهيئة الوطنية للأمن السيبراني بالمملكة العربية السعودية

1. الهدف والنطاق:
تعتبر هذه الحقيبة الأداة الإلزامية لحصر وتقييم مستوى الالتزام بضوابط NCA ECC لجميع الجهات الحكومية والشركات الحيوية والخاصة التابعة.

2. المكونات الرئيسية الخمسة:
- حوكمة الأمن السيبراني (Cybersecurity Governance)
- تعزيز الأمن السيبراني (Cybersecurity Defense)
- صمود الأمن السيبراني (Cybersecurity Resilience)
- الأمن السيبراني المتعلق بالأطراف الخارجية وسلاسل الإمداد (Third-Party Cybersecurity)
- الأمن السيبراني للأنظمة التشغيلية والتقنيات السحابية (Cloud & OT Security)

3. منهجية القياس والتحقق:
يتم التحقق من كل ضابط عبر ثلاثة مستويات: وجود السياسة المكتوبة، التطبيق الفعلي، وسلامة الأدلة الثبوتية.`
  },
  {
    id: "TOOL-02",
    code: "NCA-DCC-1",
    domainId: "DOM-01",
    domainName: "الأمن السيبراني والضوابط الوطنية",
    title: "NCA DCC-1 Data Cybersecurity Toolkit",
    titleEn: "NCA Data Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    framework: "NCA DCC-1:2022",
    sector: "حكومي وبنية حساسة",
    extension: "xlsx",
    filename: "NCA_DCC_1_Data_Cybersecurity_Controls_Toolkit.xlsx",
    deliverablesCount: 12,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة ضوابط الأمن السيبراني للبيانات؛ تغطي دورة حياة البيانات من الإنشاء والتخزين إلى المعالجة والنقل والتخلص الآمن والتشفير المعتمد.",
    keyFeatures: [
      "إجراءات التشفير المتوافق مع الخوارزميات الوطنية المعتمدة",
      "سياسات منع تسريب البيانات (DLP) والرقابة على النقل السحابي",
      "مصفوفة تصنيف حساسية البيانات وقواعد الصلاحيات المطبقة",
      "قوالب الفحص الدوري لأمان قواعد البيانات والمخازن المشتركة"
    ],
    implementationSteps: [
      "جرد مخازن وقواعد البيانات المصنفة على مستوى المنظمة",
      "تطبيق خوارزميات التشفير أثناء التخزين (Data at Rest) والنقل (In Transit)",
      "تفعيل سياسات DLP لمنع إرسال البيانات السرية خارج الشبكة المؤسسية",
      "التدقيق الدوري على أذونات الوصول والنسخ المتماثل"
    ],
    checklistItems: [
      { id: "DCC-CHK-01", requirement: "تطبيق التشفير القوي AES-256 للبيانات السرية والحرجة في حالة السكون", guidance: "DCC-2-1", status: "مكتمل ✓" },
      { id: "DCC-CHK-02", requirement: "تفعيل أنظمة مراقبة ومنع تسريب البيانات DLP على منافذ البريد والإنترنت", guidance: "DCC-2-4", status: "قيد التنفيذ ⚙" },
      { id: "DCC-CHK-03", requirement: "التخلص الآمن المعتمد من وسائط التخزين وفق المعايير الوطنية", guidance: "DCC-3-2", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز الضابط", "المرحلة في دورة البيانات", "المتطلب التقني", "حالة التوافق", "آلية التشفير / الحماية", "المراجع الداخلي"],
    previewRows: [
      ["DCC-1-1", "التصنيف والترميز", "وضع وسوم رقمية إلزامية على كافة الملفات وقواعد البيانات", "ممتثل بالكامل ✓", "Automated Tagging / MIP", "أخصائي حوكمة البيانات"],
      ["DCC-2-1", "التخزين والحفظ", "تشفير قواعد البيانات الحساسة وخوادم الملفات", "ممتثل بالكامل ✓", "AES-256 Bit Encryption", "مهندس البنية التحتية"],
      ["DCC-2-3", "النقل والتداول", "إلزامية استخدام قنوات TLS 1.3 لنقل البيانات عبر الشبكات", "ممتثل بالكامل ✓", "Secure TLS / VPN Tunnels", "مسؤول أمن الشبكات"]
    ]
  },
  {
    id: "TOOL-03",
    code: "NCA-OTCC",
    domainId: "DOM-01",
    domainName: "الأمن السيبراني والضوابط الوطنية",
    title: "NCA OTCC Operational Technology Toolkit",
    titleEn: "NCA Operational Technology Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    framework: "NCA OTCC-1:2022",
    sector: "صناعي وطاقة",
    extension: "xlsx",
    filename: "NCA_OTCC_Operational_Technology_Security_Toolkit.xlsx",
    deliverablesCount: 14,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة متخصصة لحماية أنظمة التحكم الصناعي (ICS/SCADA)، محطات التوزيع، البنى الصناعية الحساسة، وعزل شبكات OT عن شبكات IT المؤسسية.",
    keyFeatures: [
      "تطبيق نموذج Purdue Model لتجزئة وعزل شبكات التحكم الصناعي",
      "سياسات إدارة الوصول عن بعد الآمن لمهندسي وموردي أنظمة SCADA",
      "إجراءات الترقيع الأمني وإدارة الثغرات في بيئات التشغيل الحية بدون انقطاع",
      "مصفوفة مراقبة الحوادث والإنذار المبكر لحساسات ووحدات PLC"
    ],
    implementationSteps: [
      "تحديد وتوثيق خريطة أصول وشبكات تقنية العمليات OT",
      "إنشاء منطقة معزولة DMZ بين شبكة المؤسسة وشبكة التحكم",
      "منع أي اتصال مباشر بالإنترنت لأجهزة PLC و RTU",
      "تنفيذ اختبارات المرونة والاستجابة للطوارئ الصناعية"
    ],
    checklistItems: [
      { id: "OTCC-CHK-01", requirement: "تجزئة شبكة OT عبر جدران نارية متخصصة ومنع الاتصال المباشر بشبكة IT", guidance: "OTCC-2-1", status: "مكتمل ✓" },
      { id: "OTCC-CHK-02", requirement: "حظر استخدام وسائط التخزين القابلة للإزالة USB دون فحص أمني مسبق", guidance: "OTCC-2-5", status: "مكتمل ✓" },
      { id: "OTCC-CHK-03", requirement: "المراقبة المستمرة لحركة المرور الصناعية وكشف الشذوذ البروتوكولي", guidance: "OTCC-3-2", status: "قيد التنفيذ ⚙" }
    ],
    previewHeaders: ["الضابط", "مستوى الشبكة (Purdue)", "الأصل الصناعي", "نوع الرقابة", "حالة التحصين", "الموقع الميداني"],
    previewRows: [
      ["OTCC-1-1", "Level 3 - Operations", "خوادم SCADA Master", "عزل وتشفير القنوات", "ممتثل ✓", "غرفة التحكم المركزية"],
      ["OTCC-2-1", "Level 2 - Control", "وحدات تحكم PLC / RTU", "تعطيل المنافذ غير المستخدمة", "ممتثل ✓", "المصنع 1 / محطة الضخ"],
      ["OTCC-3-4", "Level 3.5 - DMZ", "بوابة الوصول الآمن", "MFA مع جلسة مراقبة مسجلة", "ممتثل ✓", "مركز البيانات الصناعي"]
    ]
  },
  {
    id: "TOOL-04",
    code: "NCA-AICC",
    domainId: "DOM-01",
    domainName: "الأمن السيبراني والضوابط الوطنية",
    title: "NCA AICC AI Cybersecurity Toolkit",
    titleEn: "NCA Artificial Intelligence Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    framework: "NCA AICC-1:2024",
    sector: "شركات كبرى وتقنية",
    extension: "docx",
    filename: "NCA_AICC_AI_Cybersecurity_Controls_Governance_Toolkit.docx",
    deliverablesCount: 10,
    maturityTier: "ريادي (Tier 3)",
    description: "حقيبة رائدة مخصصة لحوكمة وأمان تطبيقات ونماذج الذكاء الاصطناعي (AI/ML)، وحماية خطوط تدريب النماذج ومقاومة هجمات التسميم والعدائية.",
    keyFeatures: [
      "ضوابط أمان دورة حياة تطوير نماذج الذكاء الاصطناعي (MLOps Security)",
      "حماية البيانات التدريبية من التسميم والتلاعب بالاستدلال (Data Poisoning / Prompt Injection)",
      "سياسات الخصوصية وتجريد الهوية في مجموعات التدريب الضخمة",
      "أطر التحقق من نزاهة وموثوقية مخرجات النماذج الذكية"
    ],
    implementationSteps: [
      "حصر كافة نماذج الذكاء الاصطناعي وواجهات LLM المستخدمة في المنظمة",
      "تطبيق ضوابط فحص المدخلات لمنع هجمات حقن الأوامر (Prompt Injection)",
      "تأمين بيئات تدريب وتخزين النماذج والأوزان ضد الوصول غير المصرح",
      "إجراء اختبارات Red Teaming لاختبار متانة الذكاء الاصطناعي"
    ],
    checklistItems: [
      { id: "AICC-CHK-01", requirement: "تأمين مخازن بيانات التدريب والتحقق من سلامة المصادر عبر التوقيع الرقمي", guidance: "AICC-2-1", status: "مكتمل ✓" },
      { id: "AICC-CHK-02", requirement: "فحص وتطهير المدخلات والمخرجات لنماذج LLM ضد الهجمات التخريبية", guidance: "AICC-2-4", status: "مكتمل ✓" },
      { id: "AICC-CHK-03", requirement: "حظر استخدام بيانات حساسة أو سرية في النماذج التوليدية العامة", guidance: "AICC-1-3", status: "مكتمل ✓" }
    ],
    previewHeaders: ["مجال الحوكمة الذكية", "المتطلب الرقابي", "المخاطر المستهدفة", "آلية الحماية المعتمدة", "المسؤول الفني"],
    previewRows: [
      ["أمان التدريب", "التحقق من نزاهة بيانات تدريب النموذج", "Data Poisoning / Manipulation", "التوقيع التشفيري وسجلات النزاهة", "رئيس علماء البيانات"],
      ["أمان التشغيل", "حماية واجهات API ونماذج LLM التوليدية", "Prompt Injection & Jailbreak", "WAF مخصص للذكاء الاصطناعي وفلترة المدخلات", "مهندس أمن البرمجيات"],
      ["الخصوصية الذكية", "منع استنتاج البيانات الشخصية من النماذج", "Model Inversion & Leakage", "تقنيات التعتيم والخصوصية التفاضلية", "مسؤول حماية البيانات DPO"]
    ]
  },
  {
    id: "TOOL-05",
    code: "NCA-TCC-1",
    domainId: "DOM-01",
    domainName: "الأمن السيبراني والضوابط الوطنية",
    title: "NCA TCC-1 Telecom Cybersecurity Toolkit",
    titleEn: "NCA Telecommunications Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    framework: "NCA TCC-1:2023",
    sector: "حكومي وبنية حساسة",
    extension: "xlsx",
    filename: "NCA_TCC_1_Telecom_Cybersecurity_Controls_Toolkit.xlsx",
    deliverablesCount: 11,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة متخصصة لقطاع الاتصالات والشبكات الناقلة؛ لحماية البنية التحتية لشبكات 5G ومراكز التبديل والكوابل البحرية وإشارات SS7/Diameter.",
    keyFeatures: [
      "ضوابط أمان النواة الشبكية لتقنيات 5G Core و NFV",
      "حماية قنوات الربط البيني الدولي ومنع التجسس والاحتيال الهاتفي",
      "معايير الصمود والتعافي للكوابل البحرية ومحطات الإنزال الوطنية",
      "مصفوفة التوافق مع اشتراطات هيئة الاتصالات والفضاء والتقنية (CST)"
    ],
    implementationSteps: [
      "تحديد النطاق السيادي لشبكات الاتصالات والأصول التابعة",
      "تطبيق جدران الحماية المخصصة لبروتوكولات الإشارة SS7 / Diameter / GTP",
      "عزل شبكات الإدارة التشغيلية (OAM) عن حركة المشتركين",
      "إجراء مناورات انقطاع الخدمة والتعافي السيبراني"
    ],
    checklistItems: [
      { id: "TCC-CHK-01", requirement: "تأمين قنوات الإشارة للربط البيني الدولي وحجب الرسائل الاحتيالية", guidance: "TCC-2-2", status: "مكتمل ✓" },
      { id: "TCC-CHK-02", requirement: "عزل وتشفير شبكات الإدارة والتحكم O&M لجميع أبراج الاتصالات", guidance: "TCC-2-8", status: "مكتمل ✓" }
    ],
    previewHeaders: ["الضابط", "المكون الشبكي", "المعيار التقني", "حالة التحقق", "التدقيق الميداني"],
    previewRows: [
      ["TCC-1-1", "5G Core Network", "تشفير بروتوكول N32 وتأمين SEPP", "ممتثل بالكامل ✓", "فحص دوري لشهادات PKI"],
      ["TCC-2-3", "Signaling Firewalls", "حجب هجمات تتبع الموقع وتزوير الهوية", "ممتثل بالكامل ✓", "سجلات SOC المركزية"]
    ]
  },
  {
    id: "TOOL-06",
    code: "NCA-GAP-UNIFIED",
    domainId: "DOM-01",
    domainName: "الأمن السيبراني والضوابط الوطنية",
    title: "Unified GAP Assessment NCA-DCC-OTCC-ISO-SAMA",
    titleEn: "Unified National Multi-Framework GAP Assessment Engine",
    authority: "الهيئات الوطنية والدولية المشتركة",
    framework: "Unified Matrix (NCA + SAMA + ISO + PDPL)",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Unified_National_GAP_Assessment_Engine_Master.xlsx",
    deliverablesCount: 22,
    maturityTier: "ريادي (Tier 3)",
    description: "محرك تقييم الفجوات الموحد الذي يسمح بتقييم ضابط واحد وتطبيقه تلقائياً على 5 أطر رقابية مختلفة في آن واحد، وتوليد خطة معالجة متكاملة.",
    keyFeatures: [
      "مطابقة متزامنة لأكثر من 350 ضابطاً مشتركاً بنقرة واحدة",
      "تحديد الفجوات الحرجة وحساب تكلفة وجهد المعالجة التقديرية",
      "توليد مصفوفة المسؤوليات والمواعيد الزمنية (RACI & Timeline)",
      "تصدير تقارير الفجوة الموجهة لمجلس الإدارة ولجنة المراجعة"
    ],
    implementationSteps: [
      "اختيار الأطر الرقابية المطلوب تقييمها بالتزامن",
      "إدخال درجات التقييم للأدلة المشتركة",
      "معاينة الفجوات المتقاطعة وتحديد أولويات المعالجة",
      "تصدير خطة العمل التنفيذية المعتمدة"
    ],
    checklistItems: [
      { id: "GAP-CHK-01", requirement: "اكتمال تقييم الضوابط المتقاطعة لحوكمة أمن المعلومات والأصول", guidance: "Cross-Mapping", status: "مكتمل ✓" },
      { id: "GAP-CHK-02", requirement: "اعتماد خطة المعالجة التصحيحية من لجنة المخاطر والرقابة", guidance: "CAP Approval", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز الفجوة", "الضوابط المتأثرة (NCA/SAMA/ISO)", "وصف الفجوة الرقابية", "الأولوية", "الإجراء التصحيحي", "الموعد المستهدف"],
    previewRows: [
      ["GAP-01", "NCA ECC 2-3 | SAMA CSF 3.2 | ISO A.9.4", "غياب التوثيق الآلي لمراجعة حسابات الامتياز PAM", "حرجة", "نشر وتفعيل حل CyberArk وتوثيق التقارير أسبوعياً", "2026-10-15"],
      ["GAP-02", "PDPL Art 12 | NDMO DG 4.1 | NCA DCC 2.1", "عدم وجود سجل مركزي لتدفقات البيانات عبر الحدود", "عالية", "استكمال سجل الأنشطة وإبرام الاتفاقيات المعيارية", "2026-11-01"]
    ]
  },

  // ==========================================
  // DOMAIN 2: SPECIALIZED SECTORS (SAMA & ARAMCO) (7 Tools)
  // ==========================================
  {
    id: "TOOL-07",
    code: "SAMA-CSF",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "SAMA CSF Toolkit (إطار الأمن السيبراني للبنك المركزي)",
    titleEn: "SAMA Cyber Security Framework Toolkit",
    authority: "البنك المركزي السعودي (SAMA)",
    framework: "SAMA CSF v1.0",
    sector: "مصرفي ومالي",
    extension: "xlsx",
    filename: "SAMA_Cyber_Security_Framework_Compliance_Toolkit.xlsx",
    deliverablesCount: 16,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة التوافق الشاملة مع إطار الأمن السيبراني للبنوك والمؤسسات المالية وشركات التقنية المالية والتأمين المرخصة من ساما.",
    keyFeatures: [
      "مصفوفة نضج تغطي 4 مستويات نضج إلزامية للقطاع المالي",
      "حوكمة أمن الخدمات المصرفية المفتوحة (Open Banking Security)",
      "قوالب جاهزة لتقارير الامتثال السنوية ومراجعات الطرف الثالث",
      "إجراءات حماية غرف المعاملات وسويفت SWIFT CSP Compliance"
    ],
    implementationSteps: [
      "تقييم مستوى النضج الحالي لكل نطاق من نطاقات ساما الأربعة",
      "إجراء اختبارات الامتثال لضوابط SWIFT وربط الدفع الإلكتروني",
      "توثيق الشواهد الرقابية والسياسات المالية",
      "إعداد التقرير الدوري لرفعه للبنك المركزي"
    ],
    checklistItems: [
      { id: "SAMA-CHK-01", requirement: "فصل المهام الصارم والرقابة الثنائية على التحويلات والعمليات الحساسة", guidance: "SAMA-CSF-2.1", status: "مكتمل ✓" },
      { id: "SAMA-CHK-02", requirement: "التوافق التام مع ضوابط حماية مراسلات سويفت SWIFT CSCF", guidance: "SAMA-CSF-3.4", status: "مكتمل ✓" }
    ],
    previewHeaders: ["نطاق SAMA", "المجال الفرعي", "المتطلب المالي", "مستوى النضج المحقق", "الأثر الرقابي", "حالة المراجعة"],
    previewRows: [
      ["القيادة والحوكمة", "استراتيجية الأمن المالي", "موافقة مجلس الإدارة ولجنة المخاطر", "Level 4 (Managed)", "إلزامي لكافة البنوك", "معتمد ✓"],
      ["الدفاع والرقابة", "حماية الشبكات المصرفية", "تشفير المعاملات المالية المتبادلة", "Level 4 (Managed)", "مستوفى لمتطلبات مدى وفيزا", "معتمد ✓"]
    ]
  },
  {
    id: "TOOL-08",
    code: "SAMA-BCM",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "SAMA BCM Toolkit (إطار استمرارية الأعمال المالي)",
    titleEn: "SAMA Business Continuity Management Toolkit",
    authority: "البنك المركزي السعودي (SAMA)",
    framework: "SAMA BCM Framework",
    sector: "مصرفي ومالي",
    extension: "docx",
    filename: "SAMA_BCM_Business_Continuity_Banking_Toolkit.docx",
    deliverablesCount: 13,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة استمرارية الأعمال المصرفية؛ متخصصة في الحفاظ على العمليات المالية الحيوية، أجهزة الصراف الآلي، والمدفوعات اللحظية أثناء الأزمات.",
    keyFeatures: [
      "تحديد مؤشرات RTO و RPO الحرجة لخدمات التحويل والمدفوعات (أقل من ساعة)",
      "إجراءات تشغيل مراكز البيانات البديلة المتزامنة (Active-Active DC)",
      "خطط الاتصال بالأزمات مع ساما وشركاء الدفع والمساهمين",
      "تمارين المحاكاة السنوية لسيناريوهات انقطاع التيار والسيولة"
    ],
    implementationSteps: [
      "إجراء دراسة الأثر المصرفي BIA للخدمات النقدية والتحويلات",
      "اختبار نقل العمليات الحية للمركز البديل DR Site",
      "توثيق نتائج التمارين ومحاضر الاجتماعات لساما",
      "تحديث اتفاقيات الدعم الفني الحرج 24/7"
    ],
    checklistItems: [
      { id: "SBCM-CHK-01", requirement: "إجراء اختبار التحويل الفعلي للعمليات إلى الموقع البديل مرتين سنوياً", guidance: "SAMA BCM 4.1", status: "مكتمل ✓" },
      { id: "SBCM-CHK-02", requirement: "تحقيق زمن تعافي RTO أقل من ساعتين للأنظمة المصرفية الأساسية Core Banking", guidance: "SAMA BCM 3.2", status: "مكتمل ✓" }
    ],
    previewHeaders: ["الخدمة المصرفية", "الحد الأقصى للتوقف MTPD", "الهدف الزمني للتعافي RTO", "نقطة التعافي RPO", "الموقع البديل"],
    previewRows: [
      ["نظام المدفوعات الفورية (سريع)", "15 دقيقة", "5 دقائق", "صفر (Zero Data Loss)", "مركز بيانات الرياض 2 البديل"],
      ["الخدمات المصرفية للأفراد (Online)", "ساعة واحدة", "30 دقيقة", "أقل من دقيقة", "السحابة المصرفية الوطنية المعزولة"]
    ]
  },
  {
    id: "TOOL-09",
    code: "SAMA-VAPT",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "SAMA VAPT Toolkit (إطار فحص الثغرات واختبار الاختراق)",
    titleEn: "SAMA Vulnerability Assessment & Penetration Testing Toolkit",
    authority: "البنك المركزي السعودي (SAMA)",
    framework: "SAMA Cyber Threat-Led Penetration Testing (TLPT)",
    sector: "مصرفي ومالي",
    extension: "xlsx",
    filename: "SAMA_VAPT_Security_Testing_Framework_Toolkit.xlsx",
    deliverablesCount: 11,
    maturityTier: "ريادي (Tier 3)",
    description: "حقيبة تنفيذ وإدارة اختبارات الاختراق المستندة على استخبارات التهديدات المالية (TLPT/Red Teaming) وفحص الثغرات الدورية للتطبيقات المصرفية.",
    keyFeatures: [
      "منهجية Red Teaming لمحاكاة الهجمات السيبرانية المعقدة ضد البنوك",
      "مصفوفة معالجة الثغرات وفق تصنيف CVSS v3.1 مع مدد زمنية ملزمة",
      "قوالب تقارير الفحص الأمني لتطبيقات الجوال المصرفية وواجهات API",
      "نماذج إبراء الذمة والاتفاقيات الخاصة بفرق الاختبار الأخلاقي المستقلة"
    ],
    implementationSteps: [
      "تحديد سيناريوهات التهديد المصرفي الواقعية واختيار الأصول الحرجة",
      "تنفيذ اختبارات White/Black Box والتطبيقات المصرفية",
      "إصدار تقرير الفحص الأولي وتحديد الثغرات الحرجة والعالية",
      "إجراء الفحص التأكيدي Re-test بعد إغلاق الثغرات من المطورين",
      "رفع التقرير النهائي للبنك المركزي"
    ],
    checklistItems: [
      { id: "VAPT-CHK-01", requirement: "إجراء اختبار اختراق شامل بواسطة جهة مستقلة معتمدة سنوياً على الأقل", guidance: "SAMA VAPT 2.1", status: "مكتمل ✓" },
      { id: "VAPT-CHK-02", requirement: "إغلاق ومعالجة الثغرات الحرجة خلال مدة لا تتجاوز 72 ساعة من اكتشافها", guidance: "SAMA SLA", status: "مكتمل ✓" }
    ],
    previewHeaders: ["معرف الثغرة", "اسم الثغرة والموقع", "درجة الخطورة (CVSS)", "الأثر المالي / التشغيلي", "حالة المعالجة", "مهلة الإغلاق"],
    previewRows: [
      ["VULN-BNK-01", "Broken Object Level Auth (BOLA) في API التحويل", "9.8 (حرج)", "إمكانية تنفيذ عمليات تحويل غير مصرحة", "تم الإغلاق والتحقق ✓", "تم خلال 24 ساعة"],
      ["VULN-BNK-02", "Weak Cipher Suites على بوابة الدفع", "5.4 (متوسط)", "إمكانية فك التشفير الجزئي لحزم البيانات", "قيد التحديث ⚙", "2026-09-30"]
    ]
  },
  {
    id: "TOOL-10",
    code: "SAMA-UNIFIED",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "SAMA CSF + BCM + VAPT Unified Toolkit",
    titleEn: "SAMA Unified Banking Governance Master Toolkit",
    authority: "البنك المركزي السعودي (SAMA)",
    framework: "SAMA Banking Integrated Framework",
    sector: "مصرفي ومالي",
    extension: "xlsx",
    filename: "SAMA_CSF_BCM_VAPT_Unified_Banking_Master.xlsx",
    deliverablesCount: 20,
    maturityTier: "ريادي (Tier 3)",
    description: "الحقيبة المصرفية الموحدة التي تدمج الأمن السيبراني واستمرارية الأعمال وفحص الثغرات في نموذج عمل وتشغيل موحد للبنوك والمؤسسات المالية.",
    keyFeatures: [
      "لوحة تحكم تنفيذية تجمع جاهزية الأمن المالي والصمود العملياتي",
      "ربط نتائج فحص الثغرات مع خطط استمرارية الأعمال وسجل المخاطر",
      "سجل موحد لمتطلبات ساما الرقابية مع تتبع مواعيد التقديم",
      "مصفوفة الحوكمة المتقاطعة للجان المراجعة والمخاطر والتقنية"
    ],
    implementationSteps: [
      "مواءمة أدلة العمل المشتركة بين فرق الأمن السيبراني و BCM و IT",
      "إجراء المراجعة المتقاطعة ربع السنوية",
      "توليد مؤشرات الأداء KRI الموحدة للإدارة العليا"
    ],
    checklistItems: [
      { id: "SUNIF-CHK-01", requirement: "تكامل خطة الاستجابة للحوادث مع خطة استمرارية الأعمال المصرفية", guidance: "Unified SAMA", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المجال المشترك", "متطلب الأمن CSF", "متطلب الاستمرارية BCM", "متطلب الفحص VAPT", "حالة التوافق الشامل"],
    previewRows: [
      ["إدارة الوصول والصلاحيات", "MFA & Privileged Access", "صلاحيات طوارئ Emergency Access", "اختبار اختراق بوابات الدخول", "ممتثل بالكامل ✓"],
      ["حماية الخدمات السحابية", "تشفير وحوكمة السحابة", "استمرارية وتكرار السحابة Multi-Region", "فحص تكوينات السحابة CSPM", "ممتثل بالكامل ✓"]
    ]
  },
  {
    id: "TOOL-11",
    code: "NCA-SAMA-UNIFIED",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "NCA ECC + SAMA CSF Unified Toolkit",
    titleEn: "NCA ECC & SAMA CSF Dual Compliance Toolkit",
    authority: "NCA & SAMA المشتركة",
    framework: "Dual Compliance Matrix",
    sector: "مصرفي ومالي",
    extension: "xlsx",
    filename: "NCA_ECC_SAMA_CSF_Dual_Compliance_Matrix.xlsx",
    deliverablesCount: 15,
    maturityTier: "متقدم (Tier 2)",
    description: "أداة المطابقة الثنائية التي توحد متطلبات الهيئة الوطنية للأمن السيبراني وبنك ساما لتفادي الازدواجية الرقابية في القطاع المالي السعودي.",
    keyFeatures: [
      "ربط مباشر لـ 114 ضابطاً من NCA مع ضوابط SAMA الموازية",
      "نموذج فحص موحد يغطي متطلبات الجهتين في تدقيق واحد",
      "توليد تقريرين منفصلين بصيغتي NCA و SAMA من نفس المدخلات"
    ],
    implementationSteps: [
      "تعبئة بيانات التدقيق الداخلي لمرة واحدة",
      "الاطلاع على تقرير المطابقة المشتركة والفروقات التخصصية",
      "تصدير النماذج المعتمدة لكل جهة تنظيمية"
    ],
    checklistItems: [
      { id: "NS-CHK-01", requirement: "استيفاء متطلبات الإبلاغ عن الحوادث لـ NCA و SAMA في التوقيت النظامي", guidance: "Dual Reporting", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المجال", "مرجع NCA ECC", "مرجع SAMA CSF", "الضابط المشترك", "الأدلة المشتركة المقبولة", "حالة الامتثال"],
    previewRows: [
      ["سياسة الأمن", "ECC-1-1-1", "SAMA-1.1.1", "اعتماد سياسة أمن المعلومات السنوية", "محضر اعتماد المجلس + وثيقة السياسة", "ممتثل بالكامل ✓"],
      ["إدارة الأصول", "ECC-2-1-2", "SAMA-2.2.3", "جرد وتصنيف الأصول الحساسة دورياً", "سجل الأصول المعتمد مع توقيع CISO", "ممتثل بالكامل ✓"]
    ]
  },
  {
    id: "TOOL-12",
    code: "SAMA-PDPL-UNIFIED",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "SAMA CSF + PDPL Unified Toolkit",
    titleEn: "Banking Privacy & Cybersecurity Dual Governance Toolkit",
    authority: "SAMA & SDAIA",
    framework: "Banking Privacy & Security Framework",
    sector: "مصرفي ومالي",
    extension: "docx",
    filename: "SAMA_PDPL_Banking_Privacy_Compliance_Toolkit.docx",
    deliverablesCount: 12,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة التوافق المشترك بين إطار الأمن المصرفي ونظام حماية البيانات الشخصية لحماية بيانات العملاء المصرفيين وسريتهم الائتمانية.",
    keyFeatures: [
      "إجراءات إخفاء الهوية والتشفير على سجلات الحسابات والمعاملات الائتمانية",
      "قوالب معالجة طلبات أصحاب البيانات المصرفية (حق الوصول، التصحيح، الاعتراض)",
      "ضوابط مشاركة البيانات المالية مع شركات التقنية المالية (FinTech) وسداد"
    ],
    implementationSteps: [
      "تصنيف البيانات المالية والائتمانية وفق متطلبات PDPL وساما",
      "تطبيق آليات الحصول على الموافقة الصريحة للعملاء",
      "مراجعة اتفاقيات معالجة البيانات مع الوسطاء الماليين"
    ],
    checklistItems: [
      { id: "SPDPL-CHK-01", requirement: "تشفير وحجب أرقام الهوية والبطاقات المصرفية في شاشات الموظفين والتقارير", guidance: "Data Masking", status: "مكتمل ✓" }
    ],
    previewHeaders: ["نوع البيانات المصرفية", "التصنيف النظامي", "أساس المعالجة", "متطلب الأمان والتشفير", "سياسة الاحتفاظ والتلف"],
    previewRows: [
      ["بيانات الحسابات والتحويلات", "سرية وحساسة", "تنفيذ العقد والالتزام النظامي", "تشفير كامل مع تسجيل عمليات الاستعلام", "10 سنوات وفق نظام البنوك"],
      ["البيانات البيومترية (بصمة الوجه)", "عالية الحساسية", "موافقة صريحة للتحقق", "تخزين محلي مشفر بقوالب مشوهة", "حذف فوري عند انتهاء الغرض"]
    ]
  },
  {
    id: "TOOL-13",
    code: "ARAMCO-CCC",
    domainId: "DOM-02",
    domainName: "القطاعات المتخصصة (المصارف وأرامكو)",
    title: "Aramco CCC/SACS Readiness Toolkit",
    titleEn: "Saudi Aramco Cybersecurity Compliance Certificate (CCC/SACS) Toolkit",
    authority: "شركة أرامكو السعودية",
    framework: "Aramco SACS-002 & CCC Third Party",
    sector: "صناعي وطاقة",
    extension: "xlsx",
    filename: "Aramco_CCC_SACS_Supplier_Readiness_Toolkit.xlsx",
    deliverablesCount: 14,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة الجاهزية للحصول على شهادة الامتثال للأمن السيبراني لشركة أرامكو السعودية (CCC) وتأهيل الموردين والمقاولين لبرنامج SACS-002.",
    keyFeatures: [
      "مصفوفة التحقق الذاتي لكافة ضوابط شهادات أرامكو (CCC و CCC+)",
      "قوالب جاهزة لسياسات الموردين وإدارة الهويات والاتصال الشبكي الآمن بأرامكو",
      "إرشادات اجتياز تدقيق الشركات المعتمدة من أرامكو (Authorized Audit Firms)",
      "سجل إدارة المخاطر السيبرانية المخصص للمشاريع المشتركة مع أرامكو"
    ],
    implementationSteps: [
      "تحديد نوع الشهادة المطلوبة (CCC العامة أو CCC+ للاتصال المباشر)",
      "فحص وتطبيق الضوابط الإلزامية وتجهيز الأدلة الإثباتية",
      "إجراء المراجعة الداخلية المسبقة (Pre-Audit)",
      "استقبال المدقق المعتمد والحصول على الشهادة والتجديد السنوي"
    ],
    checklistItems: [
      { id: "CCC-CHK-01", requirement: "تطبيق جدار حماية معتمد وتحديث مضادات الفيروسات لجميع أجهزة المشروع", guidance: "Aramco SACS-002", status: "مكتمل ✓" },
      { id: "CCC-CHK-02", requirement: "إجراء تدريب التوعية السيبرانية لجميع موظفي المقاول العاملين مع أرامكو", guidance: "Aramco Requirement", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز متطلب أرامكو", "وصف الضابط الإلزامي", "نوع الشهادة المستهدفة", "حالة الجاهزية", "الدليل الإثباتي المطلوب"],
    previewRows: [
      ["SACS-01-SEC", "سياسة أمن المعلومات المكتوبة والموقعة سنوياً", "CCC & CCC+", "جاهز للتدقيق ✓", "وثيقة السياسة وسجل توقيع الموظفين"],
      ["SACS-04-NET", "عزل شبكة أجهزة أرامكو عن شبكة الزوار والإنترنت", "CCC+ (Direct Connection)", "جاهز للتدقيق ✓", "رسم تخطيطي Network Diagram وإعدادات VLAN"]
    ]
  },

  // ==========================================
  // DOMAIN 3: RISK MANAGEMENT (4 Tools)
  // ==========================================
  {
    id: "TOOL-14",
    code: "ISO-31000",
    domainId: "DOM-03",
    domainName: "إدارة المخاطر المؤسسية والسيبرانية",
    title: "ISO 31000 Risk Management Toolkit",
    titleEn: "ISO 31000 Enterprise Risk Management Framework Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO 31000:2018",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "ISO_31000_Enterprise_Risk_Management_Master_Toolkit.xlsx",
    deliverablesCount: 15,
    maturityTier: "أساسي (Tier 1)",
    description: "حقيبة شاملة لتأسيس وتفعيل إطار إدارة المخاطر المؤسسية (ERM) المتكامل، متضمنة مصفوفات تقييم الاحتمالية والأثر، وشهية المخاطر المعتمدة.",
    keyFeatures: [
      "مصفوفة تقييم المخاطر الديناميكية 5x5 مع حساب المخاطر الكامنة والمتبقية",
      "وثيقة بيان شهية المخاطر وسقوف التحمل (Risk Appetite Statement)",
      "قوالب خطط معالجة المخاطر ومتابعة خطط العمل (Risk Treatment Plans)",
      "تقارير المخاطر المؤسسية الموجهة للجنة المخاطر بمجلس الإدارة"
    ],
    implementationSteps: [
      "تحديد السياق المؤسسي وأهداف المنظمة الاستراتيجية",
      "حصر وتحديد المخاطر عبر جلسات العمل التشغيلية والمقابلات التقييمية",
      "تحليل وتقييم المخاطر وتصنيفها في خريطة المخاطر الحرارية Heatmap",
      "وضع وتنفيذ استراتيجيات المعالجة (تخفيف، نقل، تجنب، قبول)",
      "المراقبة المستمرة ومراجعة فعالية الضوابط الرقابية"
    ],
    checklistItems: [
      { id: "R31-CHK-01", requirement: "اعتماد سياسة ودليل إدارة المخاطر المؤسسية من مجلس الإدارة", guidance: "ISO 31000 Clause 5", status: "مكتمل ✓" },
      { id: "R31-CHK-02", requirement: "تحديث سجل المخاطر المؤسسي بشكل ربع سنوي وإبلاغ لجنة المخاطر", guidance: "ISO 31000 Clause 6", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز الخطر", "فئة الخطر", "وصف الخطر المحتمل", "الاحتمالية (1-5)", "الأثر (1-5)", "الدرجة الكامنة", "خطة المعالجة", "الدرجة المتبقية"],
    previewRows: [
      ["RSK-STR-01", "استراتيجي", "تعثر تنفيذ خطة التحول الرقمي نتيجة نقص الكفاءات", "4", "4", "16 (عالي)", "إبرام شراكات استراتيجية وبرامج استقطاب متقدمة", "6 (منخفض)"],
      ["RSK-OPS-03", "تشغيلي", "انقطاع خدمات السحابة الرئيسية وتأثر العمليات", "3", "5", "15 (عالي)", "اعتماد بنية سحابية متعددة المناطق Multi-Region", "5 (منخفض)"]
    ]
  },
  {
    id: "TOOL-15",
    code: "ISO-27005",
    domainId: "DOM-03",
    domainName: "إدارة المخاطر المؤسسية والسيبرانية",
    title: "ISO 27005 Cyber Risk Toolkit",
    titleEn: "ISO/IEC 27005 Information Security & Cyber Risk Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO/IEC 27005:2022",
    sector: "شركات كبرى وتقنية",
    extension: "xlsx",
    filename: "ISO_27005_Cybersecurity_Risk_Assessment_Toolkit.xlsx",
    deliverablesCount: 13,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة متخصصة في تقييم وإدارة مخاطر أمن المعلومات والأمن السيبراني، مبنية على تحليل الأصول، التهديدات، ونقاط الضعف واستخدام FAIR.",
    keyFeatures: [
      "مصفوفة ربط الأصول المعلوماتية مع مكتبة التهديدات ونقاط الضعف (Threat-Vuln Pairs)",
      "تقييم المخاطر السيبرانية المعتمد على السيناريوهات والقياس الكمي والنوعي",
      "قوالب تقرير تقييم المخاطر السيبرانية (CRAR) وخطط معالجة المخاطر RTP",
      "تحديد متطلبات الضوابط التصحيحية التابعة لملحق ISO 27001 Annex A"
    ],
    implementationSteps: [
      "تحديد الأصول المعلوماتية ومالكي الأصول",
      "تقييم التهديدات السيبرانية ونقاط الضعف الحالية",
      "احتساب احتمالية استغلال الثغرات والأثر المالي والسمعي",
      "اختيار وتطبيق الضوابط الرقابية من ISO 27002 لخفض الخطر المتبقي"
    ],
    checklistItems: [
      { id: "R27-CHK-01", requirement: "إجراء تقييم المخاطر السيبرانية السنوي قبل اعتماد الميزانية الأمنية", guidance: "ISO 27005", status: "مكتمل ✓" }
    ],
    previewHeaders: ["معرف الخطر السيبراني", "الأصل المستهدف", "التهديد الأمني", "نقطة الضعف", "الأثر المقدر (SAR)", "الضابط المقترح Annex A"],
    previewRows: [
      ["CYB-RSK-01", "قاعدة بيانات العملاء", "هجوم فدية وتشفير البيانات Ransomware", "ثغرة غير مرقعة في خادم الويب", "12,500,000 ريال", "A.8.8 إدارة الثغرات الفنية + A.8.13 النسخ الاحتياطي"],
      ["CYB-RSK-02", "بوابة الموظفين السحابية", "سرقة بيانات الاعتماد والتصيد الاحتيالي", "عدم تفعيل المفاتيح المادية FIDO2", "3,200,000 ريال", "A.5.17 معلومات المصادقة + A.8.5 المصادقة الآمنة"]
    ]
  },
  {
    id: "TOOL-16",
    code: "ISO-23894",
    domainId: "DOM-03",
    domainName: "إدارة المخاطر المؤسسية والسيبرانية",
    title: "ISO 23894 AI Risk Management Toolkit",
    titleEn: "ISO/IEC 23894 Artificial Intelligence Risk Management Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO/IEC 23894:2023",
    sector: "شركات كبرى وتقنية",
    extension: "docx",
    filename: "ISO_23894_AI_Risk_Management_Enterprise_Toolkit.docx",
    deliverablesCount: 11,
    maturityTier: "ريادي (Tier 3)",
    description: "حقيبة رائدة مخصصة لإدارة وتقييم مخاطر أنظمة الذكاء الاصطناعي المؤسسية، وتغطية مخاطر الانحياز، الهلوسة، الشفافية، والمسؤولية القانونية.",
    keyFeatures: [
      "مصفوفة تقييم مخاطر تحيز النماذج وخوارزميات اتخاذ القرار (AI Bias & Fairness)",
      "إجراءات التحقق من أمان وموثوقية مخرجات النماذج الذكية وتقليل الهلوسة",
      "أطر الحوكمة الأخلاقية للذكاء الاصطناعي متوافقة مع ميثاق سدايا للأخلاقيات",
      "سجل مخاطر دورة حياة النموذج من الفكرة إلى الإيقاف عن العمل"
    ],
    implementationSteps: [
      "تصنيف مستويات خطورة أنظمة الذكاء الاصطناعي (حرج، عالي، محدود، منخفض)",
      "تقييم جودة بيانات التدريب ومصادرها ومستويات التنوع",
      "اختبار مخرجات النموذج للتحقق من خلوها من الانحياز والهلوسة",
      "وضع ضوابط الرقابة البشرية في الحلقة (Human-in-the-Loop)"
    ],
    checklistItems: [
      { id: "RAI-CHK-01", requirement: "توثيق إجراءات الفحص والتدقيق المستمر لمخرجات النماذج الذكية التوليدية", guidance: "ISO 23894", status: "مكتمل ✓" }
    ],
    previewHeaders: ["نظام الذكاء الاصطناعي", "مستوى الخطر", "طبيعة الخطر الذكي", "الضابط الرقابي المعتمد", "المسؤول عن الرقابة البشرية"],
    previewRows: [
      ["محرك التقييم الائتماني الآلي", "عالي الخطورة", "احتمالية الانحياز ضد فئات معينة", "اختبارات التوازن الإحصائي والعدالة الحسابية", "لجنة المخاطر الائتمانية والرقابة"],
      ["المساعد الافتراضي للموظفين LLM", "متوسط الخطورة", "هلوسة وتقديم معلومات غير دقيقة", "تقييد الاستجابة بقاعدة المعرفة الداخلية RAG", "مدير المحتوى والمعرفة المؤسسية"]
    ]
  },
  {
    id: "TOOL-17",
    code: "RISK-REG-ENT",
    domainId: "DOM-03",
    domainName: "إدارة المخاطر المؤسسية والسيبرانية",
    title: "Cybersecurity Risk Register Enterprise",
    titleEn: "Enterprise Cybersecurity Risk Register & Heatmap Engine",
    authority: "أفضل ممارسات الحوكمة وإدارة المخاطر",
    framework: "Enterprise GRC Standard",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Enterprise_Cybersecurity_Risk_Register_Master.xlsx",
    deliverablesCount: 16,
    maturityTier: "متقدم (Tier 2)",
    description: "سجل المخاطر السيبرانية المؤسسي الشامل؛ يتضمن 50 سيناريو خطر سيبراني مسبق الإعداد، مع مؤشرات KRI، ومصفوفات التصعيد التلقائي.",
    keyFeatures: [
      "توليد تلقائي لخريطة المخاطر الحرارية Heatmap مع الرسوم البيانية",
      "تتبع مؤشرات المخاطر الرئيسية (KRIs) مع تنبيهات عند تجاوز الحدود",
      "تخصيص كامل لمعادلات احتساب الخطر المالي وفق معيار FAIR",
      "سجل التدقيق لمتابعة كافة التغييرات والتحديثات على تقييم المخاطر"
    ],
    implementationSteps: [
      "مراجعة وتعديل سيناريوهات المخاطر الـ 50 حسب طبيعة نشاط المنظمة",
      "تحديد المسؤول عن كل خطر (Risk Owner) ومراجعته",
      "ربط المخاطر بالضوابط الرقابية المعمول بها",
      "تصدير التقارير الدورية للجنة الإدارة التنفيذية"
    ],
    checklistItems: [
      { id: "REG-CHK-01", requirement: "اكتمال تعيين ملاك لجميع المخاطر المسجلة في السجل المؤسسي", guidance: "Risk Ownership", status: "مكتمل ✓" }
    ],
    previewHeaders: ["معرف الخطر", "السيناريو السيبراني", "المالك", "الخطر الكامن", "الضوابط الحالية", "الخطر المتبقي", "مؤشر KRI المرتبط"],
    previewRows: [
      ["ENT-CYB-01", "هجوم حجب الخدمة الموزعة DDoS على الموقع التجاري", "مدير البنية التحتية", "15 (عالي)", "حماية Cloudflare و WAF الموزع", "4 (منخفض)", "عدد هجمات DDoS الشهرية"],
      ["ENT-CYB-02", "تسريب بيانات الموظفين عبر البريد الإلكتروني", "مدير الأمن السيبراني", "12 (متوسط)", "تشفير البريد و DLP و MFA", "3 (منخفض)", "عدد محاولات تسريب الملفات المحظورة"]
    ]
  },

  // ==========================================
  // DOMAIN 4: PRIVACY & DATA PROTECTION (4 Tools)
  // ==========================================
  {
    id: "TOOL-18",
    code: "PDPL-MAIN",
    domainId: "DOM-04",
    domainName: "الخصوصية وحماية البيانات الشخصية",
    title: "PDPL Toolkit (حقيبة التوافق مع نظام حماية البيانات الشخصية)",
    titleEn: "Saudi Personal Data Protection Law (PDPL) Master Toolkit",
    authority: "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا SDAIA)",
    framework: "Saudi PDPL & Executive Regulations",
    sector: "شامل لكافة القطاعات",
    extension: "docx",
    filename: "Saudi_PDPL_Personal_Data_Protection_Master_Toolkit.docx",
    deliverablesCount: 16,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة الشاملة للامتثال لنظام حماية البيانات الشخصية السعودي ولائحته التنفيذية، متضمنة سياسات الخصوصية، سجل أنشطة المعالجة (RoPA)، ونماذج DPIA.",
    keyFeatures: [
      "سجل أنشطة المعالجة (Record of Processing Activities - RoPA) كامل",
      "نموذج تقييم الأثر على حماية البيانات الشخصية (DPIA Template)",
      "قوالب إشعارات الخصوصية ونماذج جمع الموافقة الصريحة للمستخدمين",
      "إجراءات الاستجابة لحوادث تسريب البيانات الشخصية وإشعار سدايا خلال 72 ساعة"
    ],
    implementationSteps: [
      "إجراء حصر ورسم خرائط تدفق البيانات الشخصية في كافة إدارات المنظمة",
      "إنشاء وتحديث سجل أنشطة المعالجة RoPA",
      "صياغة ونشر إشعار الخصوصية المعتمد على كافة القنوات الرقمية",
      "تعيين وتأهيل مسؤول حماية البيانات الشخصية (DPO)",
      "تدريب الموظفين وتفعيل مسارات استقبال طلبات أصحاب البيانات"
    ],
    checklistItems: [
      { id: "PDPL-CHK-01", requirement: "نشر إشعار خصوصية واضح وسهل الوصول يوضح الأغراض وحقوق أصحاب البيانات", guidance: "PDPL Art 12", status: "مكتمل ✓" },
      { id: "PDPL-CHK-02", requirement: "إنشاء سجل أنشطة المعالجة RoPA وتحديثه دورياً", guidance: "PDPL Regulations", status: "مكتمل ✓" },
      { id: "PDPL-CHK-03", requirement: "وضع آلية معتمدة لاستقبال وتنفيذ طلبات أصحاب البيانات خلال 30 يوماً", guidance: "PDPL Art 4", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المادة النظامية", "المتطلب التنظيمي", "إجراء الامتثال المعتمد", "الأداة المطبقة", "حالة التطبيق"],
    previewRows: [
      ["المادة 4", "حقوق صاحب البيانات الشخصية (الوصول، التصحيح، الإتلاف)", "بوابة خدمة ذاتية للعملاء لتقديم الطلبات", "نظام تذاكر الخصوصية DSR", "ممتثل بالكامل ✓"],
      ["المادة 12", "إشعار الخصوصية وتحديد الأغراض المشروعة", "نشر سياسة الخصوصية باللغتين العربية والإنجليزية", "إشعار الخصوصية بالموقع والتطبيق", "ممتثل بالكامل ✓"],
      ["المادة 22", "تقييم الأثر على حماية البيانات الشخصية DPIA", "إلزامية DPIA قبل إطلاق أي خدمة تقنية جديدة", "نموذج DPIA المعتمد من سدايا", "ممتثل بالكامل ✓"]
    ]
  },
  {
    id: "TOOL-19",
    code: "PDPL-TRANSFER",
    domainId: "DOM-04",
    domainName: "الخصوصية وحماية البيانات الشخصية",
    title: "PDPL Cross-Border Transfer Toolkit",
    titleEn: "PDPL Cross-Border Personal Data Transfer Toolkit",
    authority: "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا SDAIA)",
    framework: "PDPL Transfer Regulations",
    sector: "شركات كبرى وتقنية",
    extension: "docx",
    filename: "PDPL_Cross_Border_Data_Transfer_Compliance_Toolkit.docx",
    deliverablesCount: 10,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة متخصصة لحوكمة وإجراءات نقل ومشاركة البيانات الشخصية خارج الحدود الجغرافية للمملكة وفق الشروط والضمانات المناسبة المعتمدة من سدايا.",
    keyFeatures: [
      "نماذج البنود التعاقدية المعيارية (Standard Contractual Clauses - SCCs)",
      "قوالب تقييم مستوى الحماية في الدول المستلمة للبيانات (Transfer Impact Assessment - TIA)",
      "إجراءات طلب الاستثناء والموافقة من الجهة المختصة لحالات النقل الحساسة",
      "سجل تدفقات البيانات العابرة للحدود والخدمات السحابية الدولية"
    ],
    implementationSteps: [
      "جرد كافة الخدمات السحابية والأنظمة التي تعالج بيانات خارج المملكة",
      "التحقق من توافر إحدى آليات النقل النظامية (قرار الملاءمة أو الضمانات المناسبة)",
      "إبرام الملحق التعاقدي المعياري لحماية البيانات مع كافة الموردين الأجانب",
      "إجراء تقييم أثر النقل TIA وتوثيق مستوى الأمان والتشريعات الأجنبية"
    ],
    checklistItems: [
      { id: "TRANS-CHK-01", requirement: "توقيع البنود التعاقدية المعيارية SCCs مع كافة مزودي الخدمات السحابية الدولية", guidance: "Transfer Reg Art 5", status: "مكتمل ✓" }
    ],
    previewHeaders: ["الدولة المستلمة", "طبيعة البيانات المنقولة", "الخدمة السحابية", "الآلية النظامية المعتمدة", "تقييم TIA", "الموافقة النظامية"],
    previewRows: [
      ["أيرلندا (الاتحاد الأوروبي)", "بيانات سجلات العملاء والبريد", "خوادم Microsoft 365 Enterprise", "البنود التعاقدية المعيارية SCCs", "منخفض المخاطر (مستوفى) ✓", "معتمد داخلياً"],
      ["الولايات المتحدة الأمريكية", "بيانات التحليلات وتجربة المستخدم", "Google Analytics 4 (Masked)", "إخفاء وتشفير معرفات الهوية", "متوسط (مستوفى بعد التعمية) ✓", "معتمد داخلياً"]
    ]
  },
  {
    id: "TOOL-20",
    code: "PDPL-NCA-UNIFIED",
    domainId: "DOM-04",
    domainName: "الخصوصية وحماية البيانات الشخصية",
    title: "PDPL + NCA ECC + NCA DCC Unified",
    titleEn: "National Privacy & Data Cybersecurity Unified Compliance Toolkit",
    authority: "SDAIA & NCA",
    framework: "National Privacy & Cyber Matrix",
    sector: "حكومي وبنية حساسة",
    extension: "xlsx",
    filename: "PDPL_NCA_ECC_DCC_Unified_National_Matrix.xlsx",
    deliverablesCount: 14,
    maturityTier: "متقدم (Tier 2)",
    description: "الحقيبة الموحدة التي تجمع متطلبات حماية البيانات الشخصية (سدايا) مع ضوابط الأمن السيبراني للبيانات (NCA) في إطار عمل وطني متناسق.",
    keyFeatures: [
      "مصفوفة التقاطع بين اشتراطات الخصوصية واشتراطات الأمن السيبراني",
      "خطة موحدة للاستجابة لحوادث اختراق البيانات وإشعار كل من NCA وسدايا",
      "إجراءات التشفير وإدارة المفاتيح التي تلبي معايير كلا الهيئتين"
    ],
    implementationSteps: [
      "تحديد العمليات المشتركة بين فريقي حماية البيانات والأمن السيبراني",
      "تنفيذ التقييم المشترك وتوثيق الضوابط التقنية والتنظيمية",
      "تفعيل قنوات الإبلاغ المشترك عند وقوع الحوادث"
    ],
    checklistItems: [
      { id: "PDU-CHK-01", requirement: "تطابق سياسات الأمن السيبراني للبيانات مع لوائح حماية البيانات الشخصية", guidance: "National Matrix", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المتطلب المشترك", "مرجع سدايا PDPL", "مرجع الهيئة NCA ECC/DCC", "الضابط التقني المنفذ", "حالة التكامل"],
    previewRows: [
      ["الإبلاغ عن تسريب البيانات", "المادة 24 (سدايا 72 ساعة)", "ECC-3-2 (الهيئة الوطنية)", "منصة موحدة للاستجابة للحوادث السيبرانية", "متكامل ومختبر ✓"],
      ["تشفير البيانات الشخصية", "اللائحة التنفيذية (المادة 19)", "DCC-2-1 (ضوابط تشفير البيانات)", "تشفير AES-256 مع إدارة مركزية للمفاتيح HSM", "ممتثل بالكامل ✓"]
    ]
  },
  {
    id: "TOOL-21",
    code: "GDPR-PDPL-NDMO",
    domainId: "DOM-04",
    domainName: "الخصوصية وحماية البيانات الشخصية",
    title: "GDPR + PDPL + NDMO Compliance Toolkit",
    titleEn: "Global & National Privacy Master Framework (GDPR / PDPL / NDMO)",
    authority: "الهيئات الدولية والوطنية",
    framework: "International Privacy Harmonization",
    sector: "شركات كبرى وتقنية",
    extension: "xlsx",
    filename: "GDPR_PDPL_NDMO_Global_Privacy_Harmonization_Toolkit.xlsx",
    deliverablesCount: 15,
    maturityTier: "ريادي (Tier 3)",
    description: "حقيبة المواءمة الثلاثية للشركات الدولية العاملة في المملكة؛ تجمع متطلبات اللائحة العامة الأوروبية GDPR والنظام السعودي PDPL ومعايير NDMO.",
    keyFeatures: [
      "مقارنة شاملة بين GDPR و PDPL و NDMO مع تحديد الفروقات الجوهرية",
      "سجل أنشطة معالجة عالمي متعدد العملات واللغات والاختصاصات القضائية",
      "حوكمة دور مسؤول حماية البيانات DPO وإدارة الصلاحيات الرقابية العالمية"
    ],
    implementationSteps: [
      "تحديد النطاق القضائي وتطبيق أعلى المعايير حمايةً",
      "مواءمة وثائق الخصوصية والعقود مع الأنظمة الثلاثة",
      "تفعيل الرقابة المستمرة على حركة البيانات الدولية"
    ],
    checklistItems: [
      { id: "GPN-CHK-01", requirement: "استيفاء متطلبات التوافق العالمي للشركات متعددة الجنسيات", guidance: "Harmonization", status: "مكتمل ✓" }
    ],
    previewHeaders: ["الموضوع الرقابي", "معيار الاتحاد الأوروبي GDPR", "المعيار السعودي PDPL", "معيار البيانات الوطنية NDMO", "الممارسة المعتمدة"],
    previewRows: [
      ["مهلة إشعار التسريب", "72 ساعة للسلطة المختصة", "72 ساعة لسدايا", "إشعار فوري لمكتب البيانات الوطني", "إشعار موحد خلال 24-48 ساعة للجميع"],
      ["الأساس النظامي للمعالجة", "6 أسس نظامية (منها المصلحة المشروعة)", "الموافقة كأصل مع حالات محددة للاستثناء", "الامتثال لاختصاصات الكيان الحكومي", "توثيق الأساس النظامي الأدق لكل عملية معالجة"]
    ]
  },

  // ==========================================
  // DOMAIN 5: DATA GOVERNANCE & QUALITY (3 Tools)
  // ==========================================
  {
    id: "TOOL-22",
    code: "NDMO-GOV",
    domainId: "DOM-05",
    domainName: "حوكمة البيانات والجودة الوطنية",
    title: "NDMO Data Governance Toolkit",
    titleEn: "National Data Management Office (NDMO) Governance Toolkit",
    authority: "مكتب إدارة البيانات الوطنية (NDMO)",
    framework: "NDMO Data Management Standards",
    sector: "حكومي وبنية حساسة",
    extension: "xlsx",
    filename: "NDMO_National_Data_Governance_Master_Toolkit.xlsx",
    deliverablesCount: 15,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة الرسمية لتطبيق معايير وسياسات مكتب إدارة البيانات الوطنية (NDMO) عبر نطاقاتها الـ 15 ومستويات النضج المؤسسي المعتمدة.",
    keyFeatures: [
      "مصفوفة تقييم نضج إدارة البيانات الوطنية لـ 15 نطاقاً رئيسياً",
      "هيكل حوكمة مكتب إدارة البيانات (Data Management Office - DMO)",
      "قوالب سياسات فهرسة البيانات، وتصنيف البيانات، ومشاركة البيانات المفتوحة",
      "سجل الأصول والبيانات المرجعية والميتاداتا الوطنية (Metadata Catalog)"
    ],
    implementationSteps: [
      "إنشاء مكتب إدارة البيانات المؤسسي وتعيين مشرفي البيانات (Data Stewards)",
      "إجراء التقييم الذاتي لنضج البيانات وتحديد الفجوات",
      "تطبيق سياسات التصنيف وحفظ البيانات والمشاركة",
      "بناء ونشر قاموس ومسرد البيانات المؤسسي (Business Glossary)"
    ],
    checklistItems: [
      { id: "NDMO-CHK-01", requirement: "تأسيس مكتب إدارة البيانات واعتماد ميثاقه وصلاحياته رسمياً", guidance: "NDMO Domain 1", status: "مكتمل ✓" },
      { id: "NDMO-CHK-02", requirement: "تطبيق مستويات تصنيف البيانات الوطنية الأربعة (سري للغاية، سري، مقيد، عام)", guidance: "NDMO Domain 3", status: "مكتمل ✓" }
    ],
    previewHeaders: ["نطاق NDMO", "المعيار الوطني", "مستوى النضج الحالي", "المستندات الإثباتية", "حالة الاعتماد الوطني"],
    previewRows: [
      ["حوكمة البيانات", "إنشاء مكتب DMO وتعيين المشرفين", "المستوى 4 (Managed)", "قرار تشكيل المكتب والميثاق المعتمد", "معتمد ✓"],
      ["فهرسة البيانات والبيانات الوصفية", "بناء قاموس البيانات الموحد Metadata", "المستوى 3 (Defined)", "منصة الكتالوج الرقمي وقاموس المصطلحات", "قيد المراجعة ⚙"],
      ["جودة البيانات", "تطبيق مقاييس دقة واكتمال السجلات", "المستوى 4 (Managed)", "لوحة مؤشرات جودة البيانات ربع السنوية", "معتمد ✓"]
    ]
  },
  {
    id: "TOOL-23",
    code: "ISO-8000",
    domainId: "DOM-05",
    domainName: "حوكمة البيانات والجودة الوطنية",
    title: "ISO 8000 Data Quality Toolkit",
    titleEn: "ISO 8000 Master Data Quality Management Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO 8000-61:2016",
    sector: "شركات كبرى وتقنية",
    extension: "xlsx",
    filename: "ISO_8000_Data_Quality_Framework_Toolkit.xlsx",
    deliverablesCount: 12,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة إدارة وقياس جودة البيانات الرئيسية (Master Data Quality) وفق معيار ISO 8000، لتطهير وتدقيق ومعايرة قواعد البيانات الضخمة.",
    keyFeatures: [
      "محرك قياس أبعاد جودة البيانات الستة (الدقة، الاكتمال، التناسق، الحداثة، الصلاحية، التفرد)",
      "قوالب خطط تنظيف وتصحيح البيانات (Data Cleansing & Remediation)",
      "مؤشرات جودة البيانات الرئيسية (Data Quality KPIs & Scorecards)",
      "إجراءات التحقق الآلي من جودة البيانات عند الإدخال"
    ],
    implementationSteps: [
      "تحديد قواعد البيانات الرئيسية المستهدفة (العملاء، المنتجات، المعاملات)",
      "تنفيذ فحص جودة البيانات الآلي وقياس الأبعاد الستة",
      "إنشاء تقرير فجوات الجودة وتكليف المشرفين بالتنظيف",
      "تطبيق قواعد التحقق المسبق لمنع تكرار الأخطاء"
    ],
    checklistItems: [
      { id: "Q80-CHK-01", requirement: "تحقيق نسبة اكتمال ودقة تتجاوز 98% في سجلات البيانات الرئيسية", guidance: "ISO 8000", status: "مكتمل ✓" }
    ],
    previewHeaders: ["أصل البيانات", "بُعد الجودة", "المعيار المستهدف", "النسبة المحققة", "سجلات معيبة", "إجراء التصحيح"],
    previewRows: [
      ["سجل العملاء الرئيسي", "الاكتمال (Completeness)", "100% لأرقام الهوية والاتصال", "99.4%", "120 سجلاً", "تحديث آلي عبر الربط مع يقين"],
      ["دليل المنتجات والخدمات", "التفرد وعدم التكرار", "100% فريد بدون ازدواج", "98.9%", "45 سجلاً", "دمج السجلات المكررة وإيقاف القديم"]
    ]
  },
  {
    id: "TOOL-24",
    code: "NDMO-ISO-UNIFIED",
    domainId: "DOM-05",
    domainName: "حوكمة البيانات والجودة الوطنية",
    title: "ISO 9001 + ISO 8000 + PDPL + NDMO Unified",
    titleEn: "Total Quality & Data Governance Unified Framework",
    authority: "ISO & SDAIA & NDMO",
    framework: "Total Data Quality Architecture",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Total_Data_Quality_Governance_Unified_Architecture.xlsx",
    deliverablesCount: 16,
    maturityTier: "ريادي (Tier 3)",
    description: "الحقيبة الشاملة التي تدمج إدارة الجودة الشاملة (ISO 9001) وجودة البيانات (ISO 8000) مع حوكمة البيانات الوطنية (NDMO) وحماية الخصوصية (PDPL).",
    keyFeatures: [
      "مصفوفة العمليات الموحدة لضمان الجودة والامتثال النظامي للبيانات",
      "إدارة دورة حياة البيانات من منظور الجودة والخصوصية والأمان",
      "لوحة مؤشرات موحدة تجمع رضاء المستفيدين وجودة السجلات وامتثال الخصوصية"
    ],
    implementationSteps: [
      "توحيد لجان الجودة وحوكمة البيانات في المنظمة",
      "تنفيذ عمليات التدقيق المتكامل السنوي",
      "ربط مؤشرات أداء المشرفين بنظافة ودقة وأمان البيانات"
    ],
    checklistItems: [
      { id: "TQD-CHK-01", requirement: "اعتماد منهجية موحدة لإدارة الجودة وحوكمة البيانات والخصوصية", guidance: "Unified Q&D", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المجال", "ISO 9001", "ISO 8000", "NDMO", "PDPL", "حالة المواءمة"],
    previewRows: [
      ["إدارة السجلات والوثائق", "بند 7.5 ضبط المعلومات", "بند 61 سلامة البيانات", "نطاق إدارة البيانات والوثائق", "المادة 20 حفظ السجلات", "ممتثل بالكامل ✓"],
      ["التحسين المستمر", "بند 10 التحسين والتدقيق", "بند 63 معالجة الفجوات", "نطاق مراقبة النضج والامتثال", "مراجعة DPIA الدورية", "ممتثل بالكامل ✓"]
    ]
  },

  // ==========================================
  // DOMAIN 6: BUSINESS CONTINUITY (1 Tool)
  // ==========================================
  {
    id: "TOOL-25",
    code: "ISO-22301",
    domainId: "DOM-06",
    domainName: "استمرارية الأعمال والتعافي من الكوارث",
    title: "ISO 22301 BCM Toolkit (حقيبة استمرارية الأعمال الشاملة)",
    titleEn: "ISO 22301 Business Continuity Management System (BCMS) Master Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO 22301:2019",
    sector: "شامل لكافة القطاعات",
    extension: "docx",
    filename: "ISO_22301_Business_Continuity_Management_Master_Toolkit.docx",
    deliverablesCount: 18,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة المرجعية المتكاملة لإنشاء وتشغيل نظام إدارة استمرارية الأعمال (BCMS)؛ تغطي دراسات BIA، خطط BCP، خطط التعافي التقني DRP، وإدارة الأزمات.",
    keyFeatures: [
      "نماذج تحليل الأثر على الأعمال المتقدمة (Business Impact Analysis - BIA)",
      "قوالب خطط استمرارية الأعمال التشغيلية للإدارات (Departmental BCPs)",
      "خطط التعافي من الكوارث التقنية (Disaster Recovery Plans - DRP) واختبارات RTO/RPO",
      "دليل إدارة الأزمات والاتصال في الطوارئ (Crisis Management & Emergency Comms)"
    ],
    implementationSteps: [
      "تحديد العمليات والأنشطة الحرجة وتحديد فترات التوقف المقبولة (MTPD / RTO)",
      "إجراء تقييم المخاطر التشغيلية والبيئية والتقنية المحيطة",
      "صياغة واعتماد استراتيجيات وخطط الاستمرارية والتعافي",
      "تنفيذ تمارين المحاكاة الميدانية واختبارات الإخلاء والتشغيل البديل",
      "المراجعة السنوية وتحديث الخطط بناءً على نتائج التمارين"
    ],
    checklistItems: [
      { id: "B22-CHK-01", requirement: "إجراء واعتماد دراسة الأثر على الأعمال BIA وتحديثها سنوياً", guidance: "ISO 22301 Clause 8.2", status: "مكتمل ✓" },
      { id: "B22-CHK-02", requirement: "تنفيذ اختبار محاكاة لخطط استمرارية الأعمال والتعافي مرة واحدة على الأقل سنوياً", guidance: "ISO 22301 Clause 8.5", status: "مكتمل ✓" },
      { id: "B22-CHK-03", requirement: "توفير موقع بديل للعمليات مع بنية تحتية جاهزة ومختبرة", guidance: "ISO 22301 Clause 8.4", status: "مكتمل ✓" }
    ],
    previewHeaders: ["العملية الحرجة", "الإدارة المسؤولة", "أقصى مدة توقف MTPD", "الهدف الزمني للتعافي RTO", "الاستراتيجية البديلة", "تاريخ آخر تمرين"],
    previewRows: [
      ["تشغيل مركز الاتصال وخدمة العملاء", "خدمة العملاء والعمليات", "4 ساعات", "ساعتان", "تفعيل العمل عن بعد ونقل المكالمات للمركز الرديف", "2026-08-15 (ناجح ✓)"],
      ["معالجة أوامر الشراء والمستودعات", "سلسلة الإمداد واللوجستيات", "12 ساعة", "6 ساعات", "استخدام النظام اليدوي الاحتياطي وتفعيل المستودع البديل", "2026-06-20 (ناجح ✓)"],
      ["الفوترة والأنظمة المالية المركزية", "الإدارة المالية والمحاسبة", "8 ساعات", "4 ساعات", "استرجاع النسخ الاحتياطية السحابية المشفرة", "2026-09-01 (ناجح ✓)"]
    ],
    fullDocumentText: `نظام إدارة استمرارية الأعمال المؤسسي ISO 22301:2019
دليل التخطيط والتشغيل والاستجابة للأزمات المؤسسية

المادة 1: الغرض والأهداف
ضمان قدرة المنظمة على مواصلة تقديم خدماتها الأساسية والحفاظ على سلامة منسوبيها وأصولها أثناء وبعد وقوع الكوارث أو الانقطاعات الجوهرية.

المادة 2: هيكل قيادة الأزمات (Crisis Command Team)
- رئيس فريق إدارة الأزمات: الرئيس التنفيذي
- قائد استمرارية الأعمال: مدير إدارة استمرارية الأعمال
- المتحدث الرسمي للأزمات: مدير الاتصال المؤسسي
- قائد الاستجابة التقنية: الرئيس التنفيذي للتقنية / CISO

المادة 3: مستويات إعلان الطوارئ:
المستوى 1 (حادث محلي يمكن احتواؤه دون انقطاع)
المستوى 2 (انقطاع جزئي يتطلب تفعيل خطط BCP الفرعية)
المستوى 3 (كارثة كبرى تتطلب تفعيل الموقع البديل ونقل العمليات بالكامل)`
  },

  // ==========================================
  // DOMAIN 7: ASSET & SERVICE MANAGEMENT (3 Tools)
  // ==========================================
  {
    id: "TOOL-26",
    code: "ISO-55001",
    domainId: "DOM-07",
    domainName: "إدارة الأصول وخدمات تقنية المعلومات",
    title: "ISO 55001 Asset Management Toolkit",
    titleEn: "ISO 55001 Strategic Asset Management System Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO 55001:2014",
    sector: "صناعي وطاقة",
    extension: "xlsx",
    filename: "ISO_55001_Enterprise_Asset_Management_Toolkit.xlsx",
    deliverablesCount: 13,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة نظام إدارة الأصول المؤسسية الشامل (SAMP)؛ لحوكمة الأصول المادية والتقنية طوال دورة حياتها من الاستحواذ والصيانة حتى الإهلاك والتخلص.",
    keyFeatures: [
      "خطة إدارة الأصول الاستراتيجية (Strategic Asset Management Plan - SAMP)",
      "مصفوفة تقييم الحالة الحرجة للأصول وتكلفة دورة الحياة الكلية (LCC)",
      "خطط الصيانة الوقائية والتنبؤية وإدارة مخاطر تعطل الأصول الحيوية",
      "إجراءات التقييم المالي والجرد الدوري والامتثال لمعايير IFRS"
    ],
    implementationSteps: [
      "بناء سجل الأصول الشامل وتصنيفها وربطها بمراكز التكلفة",
      "تحديد استراتيجيات الصيانة وقطع الغيار الحرجة",
      "حساب مؤشرات توافر الأصول وكفاءتها (OEE / MTBF)",
      "إجراء التدقيق الميداني السنوي لمطابقة الأصول المادية بالدفاتر"
    ],
    checklistItems: [
      { id: "A55-CHK-01", requirement: "اعتماد خطة إدارة الأصول الاستراتيجية SAMP من الإدارة العليا", guidance: "ISO 55001 Clause 4.3", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز الأصل", "فئة الأصل", "الوصف والموقع", "القيمة الدفترية (ريال)", "مستوى الحرجية", "حالة الأصل", "خطة الصيانة"],
    previewRows: [
      ["AST-SRV-01", "أصول تقنية", "مصفوفة التخزين المركزية SAN Storage", "2,400,000", "حرج جداً (Tier 1)", "ممتازة (محدثة)", "صيانة دورية 24/7 مع الشركة المصنعة"],
      ["AST-GEN-04", "أصول كهروميكانيكية", "مولد الديزل الاحتياطي لمراكز البيانات", "850,000", "حرج (Tier 1)", "جاهز للعمل", "اختبار تشغيل أسبوعي تحت الحمل"]
    ]
  },
  {
    id: "TOOL-27",
    code: "ISO-20000",
    domainId: "DOM-07",
    domainName: "إدارة الأصول وخدمات تقنية المعلومات",
    title: "ISO 20000 ITSM Toolkit",
    titleEn: "ISO/IEC 20000-1 IT Service Management (ITSM) Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO/IEC 20000-1:2018",
    sector: "شركات كبرى وتقنية",
    extension: "docx",
    filename: "ISO_20000_IT_Service_Management_Toolkit.docx",
    deliverablesCount: 14,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة نظام إدارة خدمات تقنية المعلومات (ITSM) المعتمدة؛ تغطي إدارة الحوادث، إدارة المشاكل، إدارة التغيير، وكتالوج الخدمات واتفاقيات SLA.",
    keyFeatures: [
      "دليل كتالوج خدمات تقنية المعلومات (IT Service Catalog)",
      "قوالب اتفاقيات مستوى الخدمة ومستوى التشغيل (SLA & OLA Templates)",
      "إجراءات إدارة التغيير (Change Management) ولجنة CAB",
      "مصفوفة إدارة الحوادث وحل المشاكل الجذرية (Incident & Problem Management - RCA)"
    ],
    implementationSteps: [
      "توثيق وتعريف كافة الخدمات التقنية المقدمة للمستفيدين الداخليين والخارجيين",
      "تحديد مؤشرات اتفاقية مستوى الخدمة SLA وأزمنة الاستجابة والحل",
      "تأسيس لجنة مراجعة واعتماد التغييرات CAB",
      "تنفيذ استبيانات رضاء المستفيدين الدورية"
    ],
    checklistItems: [
      { id: "S20-CHK-01", requirement: "توثيق واعتماد كتالوج خدمات تقنية المعلومات ونشره للمستفيدين", guidance: "ISO 20000 Clause 8.2", status: "مكتمل ✓" }
    ],
    previewHeaders: ["الخدمة التقنية", "الفئة", "مستوى الخدمة SLA المستهدف", "مستوى الإتاحة Availability", "مالك الخدمة", "أولوية الدعم"],
    previewRows: [
      ["خدمة البريد الإلكتروني السحابي", "بنية أساسية", "استجابة 15 دقيقة / حل 2 ساعة", "99.95%", "فريق هندسة الأنظمة", "حرجة"],
      ["نظام إدارة الموارد المؤسسية ERP", "تطبيقات أعمال", "استجابة 30 دقيقة / حل 4 ساعات", "99.9%", "فريق تطبيقات الأعمال", "عالية جداً"]
    ]
  },
  {
    id: "TOOL-28",
    code: "ASSET-INV-REG",
    domainId: "DOM-07",
    domainName: "إدارة الأصول وخدمات تقنية المعلومات",
    title: "Asset Inventory Register Enterprise",
    titleEn: "Enterprise Hardware & Software Asset Inventory Master",
    authority: "أفضل ممارسات الحوكمة والرقابة",
    framework: "IT Asset Management (ITAM)",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Enterprise_ITAM_Hardware_Software_Asset_Master.xlsx",
    deliverablesCount: 15,
    maturityTier: "أساسي (Tier 1)",
    description: "سجل جرد وإدارة الأصول التقنية الشامل؛ يغطي الأجهزة، الخوادم، التراخيص البرمجية، الأصول السحابية، وشهادات الأمان مع التتبع التلقائي للانتهاء.",
    keyFeatures: [
      "تتبع دورة حياة الأجهزة والضمان وتاريخ انتهاء الدعم الفني (EOL / EOS)",
      "إدارة تراخيص البرمجيات (Software License Compliance) ومنع الهدر",
      "تنبيهات تلقائية قبل 90 و 60 و 30 يوماً من انتهاء شهادات SSL والتراخيص",
      "ربط الأصول بمالك الأصل ومستوى تصنيف البيانات المخزنة عليها"
    ],
    implementationSteps: [
      "تنفيذ المسح الشبكي الآلي لاكتشاف الأجهزة والبرمجيات",
      "تحديث بيانات الملاك ومواقع الأصول",
      "مراجعة التراخيص وإلغاء الاشتراكات غير المستخدمة",
      "تصدير تقرير الجرد للأمن السيبراني والتدقيق الداخلي"
    ],
    checklistItems: [
      { id: "ITAM-CHK-01", requirement: "تحديث سجل الأصول التقنية ومطابقته آلياً شهرياً", guidance: "ITAM Best Practice", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز الأصل", "نوع الأصل", "اسم المنتج والمواصفات", "الموقع / السحابة", "المالك الفني", "تاريخ انتهاء الترخيص / الضمان", "حالة الامتثال"],
    previewRows: [
      ["HW-SRV-102", "خادم فيزيائي", "Dell PowerEdge R750 128GB RAM", "مركز بيانات الرياض - Rack 04", "م. خالد الشمري", "2027-12-31", "سارٍ وممتثل ✓"],
      ["SW-LIC-044", "ترخيص برمجي", "Oracle Database Enterprise 19c (16 Cores)", "بيئة الإنتاج الأساسية", "م. أحمد الغامدي", "2026-11-15 (متبقي 55 يوماً)", "يتطلب تجديد التجديد ⚙"]
    ]
  },

  // ==========================================
  // DOMAIN 8: INTEGRATED MANAGEMENT SYSTEMS (5 Tools)
  // ==========================================
  {
    id: "TOOL-29",
    code: "ISO-27001",
    domainId: "DOM-08",
    domainName: "أنظمة الإدارة المتكاملة والحوكمة الشاملة",
    title: "ISO 27001 ISMS Toolkit",
    titleEn: "ISO/IEC 27001:2022 Information Security Management System (ISMS) Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO/IEC 27001:2022",
    sector: "شامل لكافة القطاعات",
    extension: "docx",
    filename: "ISO_27001_2022_ISMS_Complete_Implementation_Toolkit.docx",
    deliverablesCount: 24,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة الشاملة لتطبيق والحصول على شهادة ISO 27001:2022؛ تشمل بيان التطبيق (SoA) بكامل ضوابط الملحق الـ 93، والسياسات الإلزامية ودليل التدقيق.",
    keyFeatures: [
      "وثيقة بيان التطبيق (Statement of Applicability - SoA) محدثة لإصدار 2022 (93 ضابطاً)",
      "كافة السياسات الإلزامية الـ 20 المعتمدة (سياسة الأمان، التحكم في الوصول، التشفير)",
      "قوالب التدقيق الداخلي ومراجعة الإدارة العليا (Management Review Meeting - MRM)",
      "إجراءات معالجة حالات عدم المطابقة والتحسين المستمر (CAPA)"
    ],
    implementationSteps: [
      "تحديد سياق المنظمة وتحديد نطاق تطبيق نظام ISMS",
      "إجراء تقييم المخاطر وتحديد الضوابط المطبقة في وثيقة SoA",
      "صياغة واعتماد ونشر السياسات وإجراءات العمل الإلزامية",
      "تنفيذ التدقيق الداخلي المستقل لمطابقة كافة البنود من 4 إلى 10",
      "عقد اجتماع مراجعة الإدارة العليا وتجهيز المنظمة للتدقيق الخارجي (Stage 1 & Stage 2)"
    ],
    checklistItems: [
      { id: "I27-CHK-01", requirement: "اعتماد وثيقة بيان التطبيق SoA المتضمنة 93 ضابطاً من ملحق ISO 27001:2022", guidance: "ISO 27001 Clause 6.1.3", status: "مكتمل ✓" },
      { id: "I27-CHK-02", requirement: "إجراء التدقيق الداخلي المستقل لنظام إدارة أمن المعلومات سنوياً", guidance: "ISO 27001 Clause 9.2", status: "مكتمل ✓" },
      { id: "I27-CHK-03", requirement: "توثيق محضر اجتماع مراجعة الإدارة العليا وقرارات التحسين", guidance: "ISO 27001 Clause 9.3", status: "مكتمل ✓" }
    ],
    previewHeaders: ["البند / الضابط", "المجال في Annex A", "عنوان المتطلب الرقابي", "حالة التطبيق في SoA", "الدليل والسياسة المرجعية", "المسؤول المباشر"],
    previewRows: [
      ["A.5.1", "الضوابط التنظيمية (Organizational)", "سياسات أمن المعلومات ومراجعتها دورياً", "مطبق ومضمن بالكامل ✓", "وثيقة السياسة العامة للأمن السيبراني v3.0", "مدير أمن المعلومات CISO"],
      ["A.5.7", "الضوابط التنظيمية (Organizational)", "استخبارات التهديدات Threat Intelligence", "مطبق ومضمن بالكامل ✓", "اشتراك منصة Threat Feed وسجلات التحليل", "فريق SOC والتحليل"],
      ["A.8.9", "الضوابط التقنية (Technological)", "إدارة التكوين Configuration Management", "مطبق ومضمن بالكامل ✓", "معايير Baseline Hardening المعتمدة", "مهندسو البنية التحتية"]
    ],
    fullDocumentText: `نظام إدارة أمن المعلومات ISO/IEC 27001:2022
بيان التطبيق وسياسة أمن المعلومات المؤسسية الشاملة

1. الالتزام القيادي (Leadership & Commitment):
يلتزم مجلس الإدارة والإدارة التنفيذية بتوفير الموارد المالية والبشرية والتقنية اللازمة لتطبيق وصيانة وتحسين نظام إدارة أمن المعلومات ISMS بما يحقق حماية سرية وسلامة وتوافر الأصول المعلوماتية.

2. نطاق الشهادة (Scope of Certification):
يشمل نطاق تطبيق النظام كافة البنى التحتية ومراكز البيانات وتطبيقات الأعمال الرقمية والمقرات الرئيسية وكافة العمليات التشغيلية التابعة.

3. وثيقة بيان التطبيق (Statement of Applicability):
تم تقييم كافة الضوابط الـ 93 الواردة في الملحق Annex A وفق المجالات الأربعة (تنظيمية، أشخاص، مادية، تقنية).`
  },
  {
    id: "TOOL-30",
    code: "ISO-27000-FAMILY",
    domainId: "DOM-08",
    domainName: "أنظمة الإدارة المتكاملة والحوكمة الشاملة",
    title: "ISO 27000 Family Unified Toolkit",
    titleEn: "ISO 27000 Extended Family Toolkit (27002 / 27017 / 27018 / 27701)",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO 27000 Suite",
    sector: "شركات كبرى وتقنية",
    extension: "xlsx",
    filename: "ISO_27000_Extended_Family_Unified_Master_Toolkit.xlsx",
    deliverablesCount: 18,
    maturityTier: "متقدم (Tier 2)",
    description: "الحقيبة الموحدة لعائلة معايير الآيزو الممتدة؛ تجمع ضوابط 27002 الإرشادية، وأمان السحابة 27017، وخصوصية السحابة 27018، ونظام الخصوصية 27701 (PIMS).",
    keyFeatures: [
      "مصفوفة تكامل الضوابط السحابية لمزودي ومستخدمي السحابة (Cloud CSP & Customer)",
      "نظام إدارة معلومات الخصوصية ISO 27701 المدمج مع ISMS",
      "أدلة التطبيق الإرشادي لأحدث ضوابط ISO 27002:2022 المحدثة",
      "قوالب تدقيق واختبار أمان البيئات السحابية المشتركة (AWS / Azure / GCP)"
    ],
    implementationSteps: [
      "توسيع نطاق نظام ISMS ليشمل الخصوصية PIMS والسحابة",
      "تطبيق ضوابط حماية البيانات الشخصية في البيئات السحابية PII",
      "إجراء التدقيق المتكامل لشهادات 27001 و 27701 و 27017 في زيارة واحدة"
    ],
    checklistItems: [
      { id: "IFAM-CHK-01", requirement: "تطبيق ضوابط عزل وإدارة البيانات السحابية وفق معيار ISO 27017", guidance: "ISO 27017", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المعيار", "الضابط الإضافي", "النطاق المستهدف", "المتطلب التخصصي", "حالة التطبيق"],
    previewRows: [
      ["ISO 27017", "CLD.6.3.1", "أمان السحابة", "عزل بيئات العملاء السحابية Shared Responsibility", "ممتثل بالكامل ✓"],
      ["ISO 27018", "Clause 5.2", "خصوصية السحابة", "حظر استخدام بيانات العملاء السحابية لأغراض التسويق دون موافقة", "ممتثل بالكامل ✓"],
      ["ISO 27701", "PIMS 6.3", "نظام الخصوصية", "تعيين مسؤول حماية البيانات DPO وتحديد حقوق الأفراد", "ممتثل بالكامل ✓"]
    ]
  },
  {
    id: "TOOL-31",
    code: "ISO-42001",
    domainId: "DOM-08",
    domainName: "أنظمة الإدارة المتكاملة والحوكمة الشاملة",
    title: "ISO 42001 AI Management Toolkit",
    titleEn: "ISO/IEC 42001:2023 Artificial Intelligence Management System (AIMS) Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO)",
    framework: "ISO/IEC 42001:2023",
    sector: "شركات كبرى وتقنية",
    extension: "docx",
    filename: "ISO_42001_AI_Management_System_AIMS_Toolkit.docx",
    deliverablesCount: 16,
    maturityTier: "ريادي (Tier 3)",
    description: "أول حقيبة متكاملة لتأسيس نظام إدارة الذكاء الاصطناعي المؤسسي (AIMS) والحصول على شهادة ISO 42001 العالمية؛ لضمان التطوير المسؤول والأخلاقي للذكاء الاصطناعي.",
    keyFeatures: [
      "دليل نظام إدارة الذكاء الاصطناعي (AIMS Manual & Governance Framework)",
      "بيان التطبيق لضوابط الذكاء الاصطناعي (AIMS Statement of Applicability - 38 ضابطاً)",
      "إجراءات تقييم الأثر للذكاء الاصطناعي على المجتمع والأفراد (AI Impact Assessment)",
      "سياسات التطوير والاستخدام المسؤول لنماذج الذكاء الاصطناعي التوليدي LLMs"
    ],
    implementationSteps: [
      "تحديد سياق المنظمة وأصحاب المصلحة في استخدام وتطوير الذكاء الاصطناعي",
      "إجراء تقييم مخاطر وأثر أنظمة الذكاء الاصطناعي (AI Risk & Impact Assessment)",
      "تطبيق ضوابط الملحق Annex A (إدارة البيانات، نزاهة النماذج، الشفافية)",
      "تنفيذ التدقيق الداخلي لنظام AIMS وعقد مراجعة الإدارة العليا"
    ],
    checklistItems: [
      { id: "A42-CHK-01", requirement: "اعتماد سياسة حوكمة واستخدام الذكاء الاصطناعي المؤسسية", guidance: "ISO 42001 Clause 5.2", status: "مكتمل ✓" },
      { id: "A42-CHK-02", requirement: "توثيق تقييم الأثر والمخاطر لكافة النماذج الذكية العاملة في الإنتاج", guidance: "ISO 42001 Clause 6.1.2", status: "مكتمل ✓" }
    ],
    previewHeaders: ["بند ISO 42001", "ضابط الملحق Annex A", "المجال الرقابي للذكاء الاصطناعي", "الإجراء المطبق", "حالة النضج"],
    previewRows: [
      ["البند 6.1", "A.5 إدارة البيانات", "جودة وملاءمة بيانات تدريب النماذج الذكية", "فحص التنوع وتطهير البيانات من التحيز", "مكتمل وموثق ✓"],
      ["البند 8.2", "A.7 شفافية الأنظمة", "قابلية تفسير قرارات الذكاء الاصطناعي (Explainable AI)", "توفير مذكرات التفسير الفني للمستخدمين", "مكتمل وموثق ✓"],
      ["البند 8.4", "A.9 أمان النماذج", "حماية النماذج من الهجمات التخريبية واستخراج الأوزان", "تشفير ملفات النماذج وتقييد الوصول لـ API", "مكتمل وموثق ✓"]
    ]
  },
  {
    id: "TOOL-32",
    code: "UNIFIED-5-FRAMEWORKS",
    domainId: "DOM-08",
    domainName: "أنظمة الإدارة المتكاملة والحوكمة الشاملة",
    title: "Unified 5-Framework Compliance Toolkit",
    titleEn: "Enterprise 5-Framework Compliance Master (NCA + SAMA + ISO + PDPL + NDMO)",
    authority: "الهيئات الوطنية والدولية الخمس",
    framework: "Enterprise Quintuple Harmonization Engine",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Enterprise_5_Framework_Quintuple_Compliance_Master.xlsx",
    deliverablesCount: 25,
    maturityTier: "ريادي (Tier 3)",
    description: "الحقيبة الشاملة الكبرى التي توحد وتدمج 5 أطر تنظيمية رئيسية في منصة رقابية موحدة: NCA ECC و SAMA CSF و ISO 27001 و PDPL و NDMO.",
    keyFeatures: [
      "مصفوفة المطابقة الخماسية الكاملة (5-in-1 Master Mapping Matrix)",
      "تقليص جهود التدقيق والتوثيق بنسبة تفوق 65% عبر الأدلة المشتركة",
      "توليد تقارير الامتثال التنفيذي المخصصة لكل جهة تنظيمية بنقرة واحدة",
      "لوحة قيادة مركزية لمتابعة الامتثال الوطني والدولي المتزامن"
    ],
    implementationSteps: [
      "إدخال البيانات الرقابية لمرة واحدة في قاعدة البيانات الموحدة",
      "تشغيل محرك المطابقة المتقاطعة واحتساب نسب التوافق لكل إطار",
      "معالجة الفجوات المشتركة بأولوية موحدة",
      "تصدير التقارير الرسمية لـ NCA و SAMA وسدايا وجهة اعتماد ISO"
    ],
    checklistItems: [
      { id: "Q5-CHK-01", requirement: "اكتمال الربط المتقاطع للأدلة الثبوتية لكافة الأطر الخمسة", guidance: "Quintuple Engine", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المجال المشترك", "NCA ECC", "SAMA CSF", "ISO 27001", "PDPL", "NDMO", "نسبة الامتثال المشتركة"],
    previewRows: [
      ["حوكمة الأمن والسياسات", "ECC-1-1", "SAMA-1.1", "A.5.1", "المادة 12", "نطاق 1", "98% (ممتثل بالكامل ✓)"],
      ["إدارة الوصول والصلاحيات", "ECC-2-3", "SAMA-2.3", "A.8.2", "المادة 19", "نطاق 4", "94% (ممتثل بالكامل ✓)"],
      ["الاستجابة للحوادث", "ECC-3-1", "SAMA-3.3", "A.5.24", "المادة 24", "نطاق 9", "96% (ممتثل بالكامل ✓)"]
    ]
  },
  {
    id: "TOOL-33",
    code: "NCA-AICC-ISO42001",
    domainId: "DOM-08",
    domainName: "أنظمة الإدارة المتكاملة والحوكمة الشاملة",
    title: "NCA ECC + AICC + DCC + ISO 42001 Unified",
    titleEn: "Advanced Digital & AI Governance Integration Toolkit",
    authority: "NCA & ISO",
    framework: "National Cyber & AI Integration",
    sector: "شركات كبرى وتقنية",
    extension: "xlsx",
    filename: "National_Cyber_AI_Integration_Toolkit_Master.xlsx",
    deliverablesCount: 16,
    maturityTier: "ريادي (Tier 3)",
    description: "حقيبة الحوكمة الرقمية المستقبلية التي تدمج ضوابط الأمن السيبراني وضوابط البيانات الوطنية مع حوكمة الذكاء الاصطناعي المتقدمة.",
    keyFeatures: [
      "مصفوفة حوكمة خوارزميات الذكاء الاصطناعي وأمن البيانات السحابية",
      "إجراءات المراقبة المستمرة لأداء ونزاهة الأنظمة الذكية",
      "قوالب الجاهزية للتحول الرقمي الآمن للجهات الحكومية والشركات التقنية"
    ],
    implementationSteps: [
      "مواءمة ضوابط الذكاء الاصطناعي الوطنية والدولية",
      "إجراء التقييم الأمني للأنظمة الخوارزمية",
      "تحديث خطط الدفاع السيبراني لتشمل تهديدات الذكاء الاصطناعي"
    ],
    checklistItems: [
      { id: "AIINT-CHK-01", requirement: "تكامل حوكمة الأمن السيبراني مع حوكمة الذكاء الاصطناعي المؤسسي", guidance: "Cyber-AI Suite", status: "مكتمل ✓" }
    ],
    previewHeaders: ["النظام الرقمي", "ضابط NCA ECC", "ضابط NCA AICC", "معيار ISO 42001", "حالة التحصين"],
    previewRows: [
      ["منصة المحادثة الذكية الموجهة للعملاء", "ECC-2-7 (أمن التطبيقات)", "AICC-2-4 (حماية واجهات LLM)", "A.8.2 (تقييم الأثر والأمان)", "محصن وممتثل بالكامل ✓"],
      ["خوارزمية كشف الاحتيال الذكية", "ECC-2-1 (حماية البيانات)", "AICC-2-1 (نزاهة البيانات)", "A.5.3 (جودة بيانات التدريب)", "محصن وممتثل بالكامل ✓"]
    ]
  },

  // ==========================================
  // DOMAIN 9: GRC TASK & AUDIT MANAGEMENT (5 Tools)
  // ==========================================
  {
    id: "TOOL-34",
    code: "GRC-TEAM-EN",
    domainId: "DOM-09",
    domainName: "إدارة مهام GRC والتدقيق الداخلي",
    title: "GRC Team Toolkit (English Operations Guide)",
    titleEn: "Enterprise GRC Team Operational Playbook & RACI Toolkit",
    authority: "GRC Best Practice Standard",
    framework: "GRC Capability Model (OCEG)",
    sector: "شامل لكافة القطاعات",
    extension: "docx",
    filename: "Enterprise_GRC_Team_Operational_Playbook_English.docx",
    deliverablesCount: 14,
    maturityTier: "أساسي (Tier 1)",
    description: "A comprehensive English operational playbook for GRC teams, including daily standard operating procedures (SOPs), RACI matrices, compliance calendars, and executive reporting cadences.",
    keyFeatures: [
      "Complete GRC Operating Model & Multi-tiered Governance Charter",
      "Departmental RACI Responsibility Matrices for Compliance, Risk, and Audit",
      "Standard Operating Procedures (SOPs) for Policy Lifecycles and Exception Management",
      "Annual Regulatory Filing Calendar with Automated Milestones"
    ],
    implementationSteps: [
      "Define GRC team organizational roles and reporting hierarchy",
      "Deploy departmental RACI matrices across all business units",
      "Establish quarterly compliance review milestones and escalation paths",
      "Standardize audit artifact repository and evidence gathering workflows"
    ],
    checklistItems: [
      { id: "GRC-EN-01", requirement: "Approve and publish GRC Operating Playbook and RACI Matrix", guidance: "OCEG Standards", status: "مكتمل ✓" },
      { id: "GRC-EN-02", requirement: "Standardize policy exception management and board escalation workflows", guidance: "GRC Governance", status: "مكتمل ✓" }
    ],
    previewHeaders: ["Operational Domain", "Standard Operating Procedure (SOP)", "RACI Accountability", "Filing Cadence", "Target Output"],
    previewRows: [
      ["Policy Governance", "SOP-GRC-001: Annual Policy Review & Board Approval", "Accountable: GRC Director | Consulted: Legal", "Annual (Q3)", "Board-Approved Policy Compendium"],
      ["Regulatory Compliance", "SOP-GRC-004: Regulatory Inquiries & Exam Readiness", "Accountable: Compliance Lead | Responsible: IT/Ops", "Ad-hoc / Monthly", "Audit Response Dossier & Remediation Log"],
      ["Risk Management", "SOP-GRC-007: Enterprise Risk Register Recalibration", "Accountable: Head of Risk | Consulted: Business Heads", "Quarterly", "Executive Risk Dashboard & Heatmap"]
    ]
  },
  {
    id: "TOOL-35",
    code: "GRC-TASK-AR",
    domainId: "DOM-09",
    domainName: "إدارة مهام GRC والتدقيق الداخلي",
    title: "GRC Task Management Toolkit (الحقيبة العربية الشاملة)",
    titleEn: "Arabic GRC Task Management & Operations Toolkit",
    authority: "منظومة أدوات الحوكمة السعودية",
    framework: "Saudi GRC Task Framework",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Saudi_GRC_Task_Management_Operations_Master.xlsx",
    deliverablesCount: 16,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة العربية المتكاملة لإدارة المهام والعمليات اليومية لفرق الحوكمة والمخاطر والالتزام؛ متضمنة قوالب التكليف وتتبع الإنجاز ومؤشرات الإنتاجية.",
    keyFeatures: [
      "سجل إدارة المهام اليومية لفرق GRC مصنف حسب الأطر والأنظمة",
      "متابعة طاقة أعضاء الفريق والمهام المتأخرة والمنجزة (Capacity Utilization)",
      "مصفوفة تصعيد المهام الحرجة للإدارة العليا ولجنة المراجعة",
      "توليد تقارير الإنجاز الأسبوعية والشهرية التلقائية"
    ],
    implementationSteps: [
      "توزيع المهام السنوية على أعضاء فريق الحوكمة والامتثال",
      "تحديث حالة الإنجاز ونسب التقدم أسبوعياً",
      "مراجعة المعوقات والمهام المتأخرة في الاجتماع الأسبوعي",
      "تصدير تقرير الإنتاجية للإدارة التنفيذية"
    ],
    checklistItems: [
      { id: "TSK-AR-01", requirement: "تحديث سجل المهام الرقابية أسبوعياً وإغلاق المهام المكتملة", guidance: "Task Operations", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز المهمة", "عنوان المهمة الرقابية", "الإطار المرجعي", "المسؤول", "الأولوية", "الموعد المستهدف", "نسبة الإنجاز", "الحالة"],
    previewRows: [
      ["TSK-GRC-101", "تحديث سياسة حماية البيانات ورفعها لمجلس الإدارة", "PDPL / سدايا", "أ. سارة العتيبي", "عالية", "2026-09-28", "90%", "بانتظار المراجعة ⚙"],
      ["TSK-GRC-102", "مراجعة تقييم مخاطر سلاسل الإمداد للمورد السحابي", "NCA ECC", "د. عبدالمجيد الدوسري", "عالية جداً", "2026-09-30", "75%", "قيد التنفيذ ⚙"],
      ["TSK-GRC-103", "إجراء اختبار استرجاع النسخ الاحتياطية DRP", "ISO 22301", "م. خالد الشمري", "عالية", "2026-10-05", "100%", "مكتملة وموثقة ✓"]
    ]
  },
  {
    id: "TOOL-36",
    code: "CYBER-TRACKER-ENT",
    domainId: "DOM-09",
    domainName: "إدارة مهام GRC والتدقيق الداخلي",
    title: "Cyber Security Task Tracker Enterprise",
    titleEn: "Enterprise Cybersecurity Remediation & Task Tracker",
    authority: "الهيئة الوطنية للأمن السيبراني والمؤسسات",
    framework: "Cyber Operations Tracker",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Enterprise_Cybersecurity_Remediation_Task_Tracker.xlsx",
    deliverablesCount: 15,
    maturityTier: "متقدم (Tier 2)",
    description: "متتبع العمليات والمهام السيبرانية المؤسسي الشامل؛ مخصص لتتبع معالجة ملاحظات التدقيق، خطط CAP، إغلاق ثغرات VAPT، ومشاريع التحصين.",
    keyFeatures: [
      "تتبع خطط المعالجة التصحيحية (CAP Tracker) مع مدد زمنية ملزمة ومؤشرات SLA",
      "ربط الملاحظات بالضوابط الوطنية والدولية المسؤولة عنها",
      "حساب مؤشر سرعة معالجة الثغرات والمهام السيبرانية (Mean Time to Remediate - MTTR)",
      "تقارير جاهزة للعرض على لجان الأمن السيبراني والمخاطر"
    ],
    implementationSteps: [
      "تسجيل كافة ملاحظات التدقيق الداخلي والخارجي وفحوصات VAPT",
      "تحديد المسؤول عن المعالجة وخطة العمل والميزانية المطلوبة",
      "متابعة إغلاق الشواهد والتحقق الفني المستقل قبل الإغلاق",
      "تصدير التقرير الشهري للرئيس التنفيذي CISO"
    ],
    checklistItems: [
      { id: "CYT-CHK-01", requirement: "إغلاق كافة الملاحظات عالية الخطورة خلال المدة المحددة في خطة CAP", guidance: "CAP SLA", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز الملاحظة", "المصدر الرقابي", "وصف الملاحظة السيبرانية", "مستوى الخطر", "خطة العمل التصحيحية", "المسؤول", "حالة الإغلاق"],
    previewRows: [
      ["CAP-CYB-01", "تدقيق NCA الخارجي", "عدم اكتمال تسجيل ومراقبة حسابات الامتياز PAM", "حرج", "تفعيل حل CyberArk وتطبيق المراقبة المركزية", "فريق البنية والأمن", "مكتمل ومغلق ✓"],
      ["CAP-CYB-02", "فحص VAPT الداخلي", "ثغرة XSS في بوابة الموظفين الداخلية", "متوسط", "تحديث حزم البرمجيات وتطبيق WAF Rule", "فريق تطوير البرمجيات", "مكتمل ومغلق ✓"]
    ]
  },
  {
    id: "TOOL-37",
    code: "INTERNAL-AUDIT-PROG",
    domainId: "DOM-09",
    domainName: "إدارة مهام GRC والتدقيق الداخلي",
    title: "Internal Audit Programme & Workpapers",
    titleEn: "Internal Audit Programme, Charters & Workpapers Master",
    authority: "المعهد الدولي للمراجعين الداخليين (IIA) وهيئة السوق المالية",
    framework: "IIA Standards & Saudi Corporate Governance",
    sector: "شامل لكافة القطاعات",
    extension: "docx",
    filename: "Internal_Audit_Programme_Workpapers_Charter_Master.docx",
    deliverablesCount: 18,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة المتكاملة لإدارة المراجعة والتدقيق الداخلي؛ تشمل ميثاق المراجعة الداخلية، الخطة السنوية المبنية على المخاطر، أوراق العمل الميدانية، ونماذج التقارير.",
    keyFeatures: [
      "ميثاق إدارة المراجعة الداخلية المعتمد من لجنة المراجعة (Audit Charter)",
      "منهجية الخطة السنوية للمراجعة المبنية على تقييم المخاطر (Risk-Based Audit Plan)",
      "قوالب أوراق العمل الميدانية واختبارات الضوابط الرقابية (Audit Workpapers)",
      "هيكل التقرير النهائي للمراجعة الداخلية مع مصفوفة النتائج والتوصيات (Finding Matrix)"
    ],
    implementationSteps: [
      "اعتماد ميثاق المراجعة الداخلية من لجنة المراجعة ومجلس الإدارة",
      "إعداد خطة المراجعة السنوية وفق أولويات المخاطر المؤسسية",
      "تنفيذ مهام التدقيق الميداني وتوثيق أوراق العمل والشواهد",
      "مناقشة المسودة مع الإدارة التنفيذية وإصدار التقرير النهائي للجنة المراجعة",
      "متابعة تنفيذ خطط المعالجة ربع سنوياً"
    ],
    checklistItems: [
      { id: "AUD-CHK-01", requirement: "اعتماد خطة المراجعة الداخلية السنوية من لجنة المراجعة قبل بدء السنة المالية", guidance: "IIA Standard 2010", status: "مكتمل ✓" },
      { id: "AUD-CHK-02", requirement: "التحقق من استقلالية المراجعين الداخليين والتبعية المباشرة للجنة المراجعة", guidance: "IIA Standard 1110", status: "مكتمل ✓" }
    ],
    previewHeaders: ["مهمة المراجعة", "نطاق الفحص الرقابي", "منهجية العمل", "فترة الفحص", "المراجع المسؤول", "حالة التقرير"],
    previewRows: [
      ["مراجعة المشتريات والتعاقدات", "التأكد من مطابقة مصفوفة DOA ونظام المنافسات", "فحص عينات عشوائية واختبار الضوابط", "Q1 2026", "مراجع داخلي أول", "معتمد من لجنة المراجعة ✓"],
      ["مراجعة الأمن السيبراني و IT", "التحقق من ضوابط NCA ECC والنسخ الاحتياطي", "فحص فني واختبار تكوينات الأنظمة", "Q2 2026", "مراجع تقنية معلومات CISA", "معتمد من لجنة المراجعة ✓"],
      ["مراجعة إدارة الخزينة والسيولة", "التحقق من اعتمادات التحويلات ومطابقة البنوك", "مطابقة شاشات البنوك والتوقيع المزدوج", "Q3 2026", "مراجع مالي أول", "قيد التنفيذ والمراجعة ⚙"]
    ],
    fullDocumentText: `ميثاق إدارة المراجعة الداخلية (Internal Audit Charter)
وفق المعايير الدولية الصادرة عن معهد المراجعين الداخليين (IIA) ولائحة حوكمة الشركات

1. الغرض والرسالة:
تقديم خدمات تأكيدية واستشارية موضوعية ومستقلة تهدف إلى تعزيز وحماية القيمة المؤسسية وتحسين العمليات ومساعدة المنظمة في تحقيق أهدافها من خلال تقييم فاعلية عمليات الحوكمة وإدارة المخاطر والرقابة الداخلية.

2. التبعية والاستقلالية:
- تتبع إدارة المراجعة الداخلية وظيفياً لجنة المراجعة المنبثقة عن مجلس الإدارة.
- تتبع إدارياً الرئيس التنفيذي في الشؤون الإدارية اليومية فقط دون أي تدخل في نطاق التدقيق.

3. الصلاحيات الكاملة:
يمنح منسوبو المراجعة الداخلية صلاحية الوصول الكامل وغير المقيد لكافة السجلات والمستندات والممتلكات والموظفين في كافة إدارات المنظمة لتنفيذ مهامهم الرقابية.`
  },
  {
    id: "TOOL-38",
    code: "KPI-KRI-DASH",
    domainId: "DOM-09",
    domainName: "إدارة مهام GRC والتدقيق الداخلي",
    title: "KPI-KRI Governance Dashboard",
    titleEn: "Executive KPI-KRI Metrics & Balanced Scorecard Toolkit",
    authority: "أفضل ممارسات القيادة والحوكمة",
    framework: "Balanced Governance Scorecard",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Executive_KPI_KRI_Governance_Scorecard_Master.xlsx",
    deliverablesCount: 16,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة مؤشرات الأداء الرئيسية (KPIs) ومؤشرات المخاطر الرئيسية (KRIs) لمجلس الإدارة والإدارة التنفيذية؛ مع معادلات القياس الأوتوماتيكية وبطاقات الأداء المتوازن.",
    keyFeatures: [
      "مجموعة متكاملة من 35 مؤشر KPI/KRI تغطي الحوكمة، المخاطر، الامتثال، والأمن",
      "بطاقة الأداء المتوازن للحوكمة (Balanced Governance Scorecard)",
      "نظام إشارات المرور التحذيرية (Traffic Light System RAG) للمؤشرات الحرجة",
      "توليد رسوم بيانية تفاعلية جاهزة للإدراج في تقارير مجلس الإدارة"
    ],
    implementationSteps: [
      "اختيار واعتماد المؤشرات الاستراتيجية مع مجلس الإدارة",
      "تحديد المستهدفات وسقوف التسامح والإنذار المبكر لكل مؤشر",
      "ربط مصادر البيانات لتحديث المؤشرات شهرياً",
      "استعراض لوحة المؤشرات في اجتماعات لجنة المراجعة والمخاطر"
    ],
    checklistItems: [
      { id: "KK-CHK-01", requirement: "تحديث مؤشرات KPI و KRI شهرياً وعرضها في التقرير التنفيذي", guidance: "Governance Metrics", status: "مكتمل ✓" }
    ],
    previewHeaders: ["رمز المؤشر", "اسم المؤشر الرقابي", "النوع", "المستهدف السنوي", "القيمة المحققة الحالية", "مستوى الإنذار", "الاتجاه"],
    previewRows: [
      ["KPI-GOV-01", "نسبة الامتثال للوائح CMA ونظام الشركات", "KPI أداء", "100%", "98.5%", "أخضر (ممتثل)", "تصاعدي ↑"],
      ["KRI-SEC-03", "عدد الثغرات الحرجة غير المعالجة > 30 يوماً", "KRI خطر", "صفر ثغرات", "صفر ثغرات", "أخضر (آمن)", "مستقر ↔"],
      ["KPI-AUD-02", "نسبة إغلاق ملاحظات المراجعة الداخلية بالموعد", "KPI أداء", "90%", "92.4%", "أخضر (متميز)", "تصاعدي ↑"],
      ["KRI-PRV-01", "عدد الشكاوى أو البلاغات المتعلقة بخصوصية البيانات", "KRI خطر", "أقل من 3 شكاوى", "شكوى واحدة (تم حلها)", "أخضر (آمن)", "مستقر ↔"]
    ]
  },

  // ==========================================
  // DOMAIN 10: AWARENESS & VENDOR RISK (2 Tools)
  // ==========================================
  {
    id: "TOOL-39",
    code: "CYBER-AWARE-PLAN",
    domainId: "DOM-10",
    domainName: "التوعية السيبرانية ومخاطر سلاسل الإمداد",
    title: "Cyber Security Awareness Plan Toolkit",
    titleEn: "Annual Cyber Awareness Program, Phishing Simulation & Behavior Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA) وسدايا",
    framework: "NCA ECC Awareness & NIST 800-50",
    sector: "شامل لكافة القطاعات",
    extension: "docx",
    filename: "Annual_Cybersecurity_Awareness_Plan_Campaigns_Master.docx",
    deliverablesCount: 15,
    maturityTier: "أساسي (Tier 1)",
    description: "الحقيبة الشاملة لتخطيط وتنفيذ برنامج التوعية السنوي بالأمن السيبراني وحماية البيانات الشخصية؛ تشمل حملات التصيد الاحتيالي، قياس الثقافة السلوكية، والمواد التدريبية.",
    keyFeatures: [
      "الخطة التوعوية السنوية لـ 12 شهراً مقسمة حسب المواضيع والجمهور المستهدف",
      "دليل محاكاة هجمات التصيد الاحتيالي (Phishing Simulation Campaigns)",
      "مصفوفة قياس مؤشرات التغيير السلوكي والثقافة الأمنية (Security Culture Index)",
      "قوالب رسائل توعوية وبوسترات ومحتوى الجلسات التدريبية والمختبرات العملية"
    ],
    implementationSteps: [
      "تحديد الفئات المستهدفة (مجلس الإدارة، القيادات، الماليين، التقنيين، كافة الموظفين)",
      "إطلاق حملات المحاكاة الدورية وقياس نسبة النقر والإبلاغ",
      "تقديم تدريب مكثف وتأهيلي للموظفين الأكثر عرضة للاستهداف",
      "توليد تقرير نضج الثقافة السيبرانية للإدارة العليا"
    ],
    checklistItems: [
      { id: "AWR-CHK-01", requirement: "إلزامية إكمال تدريب التوعية السيبرانية السنوي لكافة الموظفين الجدد والحاليين", guidance: "ECC-1-4-1", status: "مكتمل ✓" },
      { id: "AWR-CHK-02", requirement: "تنفيذ حملة محاكاة التصيد الاحتيالي ربع سنوية وقياس نسب الاستجابة", guidance: "Phishing Metric", status: "مكتمل ✓" }
    ],
    previewHeaders: ["الشهر / الربع", "الموضوع التوعوي", "الفئة المستهدفة", "القناة المستخدمة", "المؤشر المستهدف"],
    previewRows: [
      ["الربع الأول (Q1)", "الهندسة الاجتماعية والتصيد الاحتيالي Phishing", "كافة الموظفين والقياديين", "محاكاة تصيد + جلسة تفاعلية", "خفض نسبة النقر إلى أقل من 5%"],
      ["الربع الثاني (Q2)", "حماية البيانات الشخصية والسرية المصرفية PDPL", "موظفو خدمة العملاء والمالية والمبيعات", "فيديوهات قصيرة + اختبار معرفي", "اجتياز 95% من الموظفين للاختبار"],
      ["الربع الثالث (Q3)", "أمان العمل عن بعد واستخدام الأجهزة الشخصية BYOD", "كافة الموظفين المتنقلين", "انفوجرافيك تفاعلي وبوسترات مكتبية", "التزام 100% بتفعيل MFA والبرامج المعتمدة"]
    ]
  },
  {
    id: "TOOL-40",
    code: "VENDOR-RISK-ASSESS",
    domainId: "DOM-10",
    domainName: "التوعية السيبرانية ومخاطر سلاسل الإمداد",
    title: "Vendor Risk Assessment Toolkit",
    titleEn: "Third-Party Risk Management (TPRM) & Supply Chain Security Toolkit",
    authority: "NCA ECC & SAMA & ISO 27036",
    framework: "TPRM Enterprise Framework",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "Third_Party_Vendor_Risk_Assessment_TPRM_Master.xlsx",
    deliverablesCount: 16,
    maturityTier: "متقدم (Tier 2)",
    description: "حقيبة تقييم وإدارة مخاطر الأطراف الخارجية وسلاسل الإمداد (TPRM)؛ تتضمن استبيانات التقييم الأمني للموردين، تصنيف المخاطر، وملاحق حماية البيانات DPA.",
    keyFeatures: [
      "استبيان التقييم الأمني والرقابي للموردين (Vendor Security Questionnaire - VSQ)",
      "مصفوفة تصنيف الموردين حسب مستوى الحرجية وحجم الوصول للبيانات (Tier 1 to Tier 4)",
      "ملحق حماية البيانات والاتفاقية الأمنية الإلزامية في العقود (DPA & Security Schedule)",
      "سجل التدقيق والمراجعة الدورية للموردين وسلاسل الإمداد الحيوية"
    ],
    implementationSteps: [
      "حصر وتصنيف كافة الموردين والمتعاقدين حسب درجة الحرجية",
      "إرسال وفحص استبيانات التقييم الأمني وطلب الشهادات الثبوتية (ISO/NCA)",
      "تضمين الشروط الأمنية وملحق الخصوصية DPA في العقود قبل التوقيع",
      "إجراء التقييم الأمني السنوي المستمر ومراجعة تقارير SOC 2"
    ],
    checklistItems: [
      { id: "TPRM-CHK-01", requirement: "إجراء التقييم الأمني المسبق لجميع الموردين التقنيين والسحابيين قبل الترسية", guidance: "ECC-4-1", status: "مكتمل ✓" },
      { id: "TPRM-CHK-02", requirement: "إدراج شروط الأمن السيبراني وحماية البيانات وحق التدقيق في كافة العقود", guidance: "SAMA / PDPL", status: "مكتمل ✓" }
    ],
    previewHeaders: ["اسم المورد / الشريك", "نوع الخدمة", "مستوى الحرجية", "نتيجة التقييم الأمني", "ملحق DPA", "موعد المراجعة القادمة", "حالة الاعتماد"],
    previewRows: [
      ["شركة السحابة الوطنية للبيانات", "مزود بنية تحتية سحابية", "حرج جداً (Tier 1)", "95% (تصنيف A+)", "موقع ومكتمل ✓", "2026-11-15", "معتمد رسمياً ✓"],
      ["مؤسسة الحلول البرمجية الذكية", "تطوير وصيانة تطبيقات", "عالي (Tier 2)", "88% (تصنيف A)", "موقع ومكتمل ✓", "2026-12-01", "معتمد رسمياً ✓"],
      ["شركة النقل والتوزيع اللوجستي", "خدمات شحن وتوصيل", "متوسط (Tier 3)", "82% (تصنيف B+)", "موقع ومكتمل ✓", "2027-02-10", "معتمد رسمياً ✓"]
    ]
  },

  // ==========================================
  // DOMAIN 11: POWER BI & GRC INTELLIGENCE (4 Tools)
  // ==========================================
  {
    id: "TOOL-41",
    code: "POWERBI-FRAUD",
    domainId: "DOM-11",
    domainName: "لوحات Power BI والذكاء التحليلي الرقابي",
    title: "GP Dashboard Fraud Management",
    titleEn: "Power BI Governance & Fraud Risk Management Analytics Dashboard",
    authority: "جمعية فاحصي الاحتيال المعتمدين (ACFE) والبنك المركزي",
    framework: "Fraud Risk Management Guide & COSO",
    sector: "مصرفي ومالي",
    extension: "xlsx",
    filename: "PowerBI_Fraud_Management_Analytics_Dashboard_Master.xlsx",
    deliverablesCount: 12,
    maturityTier: "ريادي (Tier 3)",
    description: "لوحة تحليلات Power BI متقدمة لمراقبة ومكافحة الاحتيال المالي، وتحليل الشذوذ في المعاملات، وتتبع مؤشرات الإنذار المبكر وبلاغات التجاوزات.",
    keyFeatures: [
      "مصفوفة كشف الأنماط المشبوهة والمعاملات غير الاعتيادية آلياً",
      "لوحات تفاعلية لمتابعة حالات الاحتيال وسرعة الاستجابة والاسترداد المالي",
      "ربط مؤشرات الاحتيال مع مصفوفة الصلاحيات (DOA) وسجل تعارض المصالح",
      "تصدير التقارير الرقابية الموجهة للجنة المراجعة وهيئة الرقابة ومكافحة الفساد"
    ],
    implementationSteps: [
      "ربط مصادر البيانات المالية ومحركات الدفع بلوحة التحليلات",
      "تفعيل خوارزميات كشف الشذوذ (Anomaly Detection Rules)",
      "متابعة التنبيهات وإحالة الحالات المشبوهة لفريق التحقيق المستقل",
      "إصدار التقرير التحليلي ربع السنوي للجنة المراجعة"
    ],
    checklistItems: [
      { id: "PBF-CHK-01", requirement: "المراقبة اللحظية للعمليات التي تتجاوز حدود الصلاحيات المعتمدة", guidance: "Fraud Control", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المؤشر التحليلي", "الحد الآمن", "القيمة اللحظية", "العمليات المشبوهة المكتشفة", "حالة التحقيق", "مستوى الخطر"],
    previewRows: [
      ["معاملات خارج أوقات العمل الرسمية", "< 10 عمليات", "3 عمليات", "عملية شراء واحدة قيد الفحص", "قيد التحقيق ⚙", "متوسط"],
      ["محاولات تجاوز حدود الصلاحيات DOA", "صفر محاولات", "صفر محاولات", "لا توجد تجاوزات", "سليم وآمن ✓", "منخفض"],
      ["تطابق الحسابات البنكية للموردين والموظفين", "صفر تطابق", "صفر تطابق", "فحص دوري شهري", "سليم وآمن ✓", "منخفض"]
    ],
    powerBiMetrics: [
      { kpi: "مؤشر كشف المعاملات الشاذة", target: "100%", current: "99.2%", status: "healthy" },
      { kpi: "زمن الاستجابة للبلاغات والإنذارات", target: "< 4 ساعات", current: "2.1 ساعة", status: "healthy" },
      { kpi: "نسبة الاسترداد المالي للخسائر", target: "> 85%", current: "94.0%", status: "healthy" }
    ]
  },
  {
    id: "TOOL-42",
    code: "POWERBI-DATA-GOV",
    domainId: "DOM-11",
    domainName: "لوحات Power BI والذكاء التحليلي الرقابي",
    title: "منصة حوكمة البيانات التفاعلية (PDPL + NDMO)",
    titleEn: "Power BI Data Governance & Privacy Intelligence Platform",
    authority: "سدايا ومكتب إدارة البيانات الوطنية",
    framework: "PDPL & NDMO Business Intelligence",
    sector: "حكومي وبنية حساسة",
    extension: "xlsx",
    filename: "PowerBI_Data_Governance_Privacy_Analytics_Platform.xlsx",
    deliverablesCount: 14,
    maturityTier: "ريادي (Tier 3)",
    description: "لوحة ذكاء أعمال Power BI لمراقبة حوكمة وجودة وأمان البيانات الوطنية وامتثال الخصوصية لحظياً؛ مع مؤشرات نضج البيانات وطلبات أصحاب البيانات.",
    keyFeatures: [
      "مؤشرات حية لنضج إدارة البيانات الوطنية عبر نطاقات NDMO الـ 15",
      "لوحة متابعة طلبات أصحاب البيانات الشخصية (DSR Tracker) وزمن الإنجاز",
      "خرائط تفاعلية لحركة البيانات الحساسة وتدفقات النقل السحابي الدولي",
      "مؤشرات جودة البيانات الستة مع مقارنة تاريخية للتحسن"
    ],
    implementationSteps: [
      "تغذية لوحة Power BI ببيانات سجل RoPA وطلبات الخصوصية وفحوصات الجودة",
      "متابعة مؤشرات الأداء الحية واكتشاف أي تأخير في معالجة الطلبات",
      "مشاركة اللوحة مع مشرفي البيانات ومسؤولي حماية البيانات"
    ],
    checklistItems: [
      { id: "PBDG-CHK-01", requirement: "تكامل لوحة تحليلات البيانات مع منصات سدايا والأنظمة التشغيلية", guidance: "BI Integration", status: "مكتمل ✓" }
    ],
    previewHeaders: ["نطاق البيانات", "مؤشر النضج (1-5)", "نسبة اكتمال الفهرسة", "طلبات الخصوصية المنجزة", "مستوى جودة البيانات", "حالة الامتثال"],
    previewRows: [
      ["بيانات العملاء والمستفيدين", "4.2 (Managed)", "100%", "98% (خلال 7 أيام)", "99.1% دقة واكتمال", "ممتثل بالكامل ✓"],
      ["بيانات الموارد البشرية والموظفين", "4.0 (Managed)", "100%", "100% (خلال 3 أيام)", "99.8% دقة واكتمال", "ممتثل بالكامل ✓"],
      ["بيانات المشتريات والموردين", "3.8 (Defined)", "95%", "100%", "97.5% دقة واكتمال", "ممتثل بالكامل ✓"]
    ],
    powerBiMetrics: [
      { kpi: "متوسط زمن إنجاز طلبات الخصوصية", target: "< 15 يوماً", current: "4.8 أيام", status: "healthy" },
      { kpi: "نسبة فهرسة الأصول وميتاداتا البيانات", target: "100%", current: "98.5%", status: "healthy" },
      { kpi: "مؤشر جودة البيانات الوطني الشامل", target: "> 95%", current: "98.8%", status: "healthy" }
    ]
  },
  {
    id: "TOOL-43",
    code: "POWERBI-BANK-CYBER",
    domainId: "DOM-11",
    domainName: "لوحات Power BI والذكاء التحليلي الرقابي",
    title: "منصة حوكمة الأمن السيبراني المصرفي (SAMA CSF + VAPT + BCM)",
    titleEn: "Power BI Banking Cybersecurity & Resilience Command Dashboard",
    authority: "البنك المركزي السعودي (SAMA)",
    framework: "SAMA Banking Integrated Analytics",
    sector: "مصرفي ومالي",
    extension: "xlsx",
    filename: "PowerBI_Banking_Cybersecurity_Resilience_Command_Master.xlsx",
    deliverablesCount: 16,
    maturityTier: "ريادي (Tier 3)",
    description: "مركز قيادة Power BI المالي الشامل؛ يجمع حالة الأمن السيبراني للبنوك، نتائج اختبارات الاختراق المستمرة، وجاهزية استمرارية الأعمال المصرفية.",
    keyFeatures: [
      "مؤشرات حية لمستوى نضج البنك وفق أطر ساما الأربعة",
      "تتبع فوري لمعالجة ثغرات VAPT والالتزام بالمدد المحددة من ساما",
      "لوحة جاهزية الموقع البديل (DR Site Readiness) ومؤشرات RTO/RPO الحية",
      "مصفوفة أمان قنوات سويفت والخدمات المصرفية المفتوحة"
    ],
    implementationSteps: [
      "ربط مؤشرات الأمان المصرفي وأنظمة الرقابة المركزية بلوحة القيادة",
      "تحديث مؤشرات التهديدات المالية والاستجابة ربع السنوية",
      "تقديم لوحة المؤشرات للجنة المخاطر والرقابة بمجلس الإدارة وللبنك المركزي"
    ],
    checklistItems: [
      { id: "PBBC-CHK-01", requirement: "تحديث لوحة مؤشرات الأمن المصرفي بشكل فوري وآلي", guidance: "SAMA Dashboard", status: "مكتمل ✓" }
    ],
    previewHeaders: ["النظام المصرفي", "مستوى نضج SAMA", "الثغرات المفتوحة", "جاهزية التعافي DR", "حالة الامتثال", "التقييم العام"],
    previewRows: [
      ["النظام المصرفي الأساسي Core Banking", "Level 4 (Managed)", "صفر ثغرات حرجة", "مختبر وجاهز 100%", "ممتثل لـ SAMA ✓", "ممتاز (A+)"],
      ["بوابة المدفوعات والربط مع مدى", "Level 4 (Managed)", "صفر ثغرات حرجة", "مختبر وجاهز 100%", "ممتثل لـ SAMA ✓", "ممتاز (A+)"],
      ["تطبيقات الهاتف المصرفية Mobile App", "Level 4 (Managed)", "صفر ثغرات حرجة", "مستضاف بسحابة مؤمنة", "ممتثل لـ SAMA ✓", "ممتاز (A+)"]
    ],
    powerBiMetrics: [
      { kpi: "نسبة التوافق مع ضوابط SAMA CSF", target: "100%", current: "99.4%", status: "healthy" },
      { kpi: "زمن معالجة الثغرات الحرجة MTTR", target: "< 72 ساعة", current: "22 ساعة", status: "healthy" },
      { kpi: "جاهزية استمرارية الأعمال المصرفية", target: "100%", current: "100%", status: "healthy" }
    ]
  },
  {
    id: "TOOL-44",
    code: "POWERBI-EXEC-GRC",
    domainId: "DOM-11",
    domainName: "لوحات Power BI والذكاء التحليلي الرقابي",
    title: "Executive Command Center GRC Live Dashboard",
    titleEn: "Executive GRC Command Center & Decision Support Analytics",
    authority: "مجلس الإدارة والهيئات الوطنية",
    framework: "National GRC Executive Command",
    sector: "شامل لكافة القطاعات",
    extension: "xlsx",
    filename: "PowerBI_Executive_GRC_Command_Center_Live.xlsx",
    deliverablesCount: 20,
    maturityTier: "ريادي (Tier 3)",
    description: "قمرة القيادة التنفيذية العليا الموحدة (Executive Command Center)؛ تجمع كافة مؤشرات الأداء والمخاطر والامتثال عبر الـ 11 مجالاً والـ 44 أداة.",
    keyFeatures: [
      "مؤشر الامتثال الوطني الشامل (National Compliance Index) عبر كافة الأنظمة",
      "خريطة التهديدات والمخاطر الحرجة الموحدة (Live Threat & Risk Radar)",
      "تتبع الميزانيات والعائد على الاستثمار في الحوكمة والأمن (GRC ROI)",
      "تصدير تقرير مجلس الإدارة السنوي الإلزامي بنقرة واحدة بصيغة PDF / PPT"
    ],
    implementationSteps: [
      "تجميع كافة مخرجات الأدوات الـ 44 في قمرة القيادة التنفيذية",
      "تخصيص لوحة العرض لأعضاء مجلس الإدارة واللجان المنبثقة",
      "تفعيل التنبيهات اللحظية للأحداث الرقابية الجوهرية"
    ],
    checklistItems: [
      { id: "PBEX-CHK-01", requirement: "اعتماد لوحة القيادة التنفيذية كمنصة رسمية لتقارير مجلس الإدارة", guidance: "Board Reporting", status: "مكتمل ✓" }
    ],
    previewHeaders: ["المجال التنفيذي", "المعيار الرقابي", "نسبة الإنجاز والامتثال", "حالة الخطر المتبقي", "توصية القيادة", "الموعد القادم"],
    previewRows: [
      ["الأمن السيبراني الوطني", "NCA ECC / DCC / OTCC", "98.2%", "منخفض ومحمي", "مواصلة تعزيز الأمن السحابي والـ AI", "اجتماع الربع القادم"],
      ["حوكمة وحماية البيانات", "PDPL / NDMO", "99.0%", "منخفض وممتثل", "استكمال توسعة تصنيف البيانات", "اجتماع الربع القادم"],
      ["الامتثال المالي والشركات", "CMA / SAMA / الشركات", "100%", "منخفض وممتثل", "اعتماد ميثاق اللجان المحدث", "اجتماع الربع القادم"]
    ],
    powerBiMetrics: [
      { kpi: "مؤشر الامتثال الوطني الموحد", target: "> 95%", current: "98.7%", status: "healthy" },
      { kpi: "مؤشر صمود واستمرارية الأعمال", target: "> 98%", current: "99.5%", status: "healthy" },
      { kpi: "مؤشر نضج الحوكمة المؤسسية", target: "المستوى 4", current: "المستوى 4.6", status: "healthy" }
    ]
  }
];
