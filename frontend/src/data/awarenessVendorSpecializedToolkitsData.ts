/**
 * Cyber Security Awareness & Vendor Risk Assessment (TPRM) Specialized Toolkits Dataset
 * 
 * Includes:
 * 1. Cyber Security Awareness Plan Toolkit (CYBER-AWARENESS-PLAN)
 * 2. Vendor Risk Assessment Toolkit (VENDOR-RISK-ASSESSMENT)
 * 
 * Compliant with NCA ECC-1:2024, SAMA Cybersecurity & TPRM Frameworks, ISO 27001 / ISO 27036, PDPL, and NIST SP 800-161.
 */

export interface AwarenessVendorSubControl {
  id: string;
  code: string;
  title: string;
  domain: string;
  subDomain: string;
  standardClause: string;
  priority: "حرجة 🔥" | "عالية ⚠️" | "متوسطة ⚙️" | "منخفضة ✓";
  targetAudienceOrTier: string; // e.g. "كافة الموظفين", "القيادة العليا", "المطورون", "Tier 1 - حرج", "Tier 2 - عالي"
  frequency: "مستمر / فوري" | "شهري" | "ربع سنوي" | "نصف سنوي" | "سنوي";
  complianceStatus: "مكتمل ومحقق ✓" | "قيد التنفيذ والمتابعة ⚙️" | "متأخر وبانتظار الإجراء ✗";
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  description: string;
  requiredEvidence: string[];
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface AwarenessVendorDeliverable {
  id: string;
  title: string;
  type: "matrix" | "policy" | "report" | "register";
  extension: "xlsx" | "docx";
  filename: string;
  description: string;
  badge: string;
}

export interface AwarenessVendorPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keyActivities: string[];
  standardsReference: string;
  iconName: string;
}

export interface AwarenessVendorPhase {
  phaseNumber: number;
  title: string;
  duration: string;
  focus: string;
  tasks: string[];
  deliverables: string[];
}

export interface AwarenessVendorToolkitDetail {
  id: string;
  code: string;
  nameArabic: string;
  nameEnglish: string;
  category: "cyber_awareness" | "vendor_risk";
  tagline: string;
  description: string;
  version: string;
  scope: string;
  icon: string;
  primaryStandard: string;
  subControls: AwarenessVendorSubControl[];
  pillars: AwarenessVendorPillar[];
  roadmapPhases: AwarenessVendorPhase[];
  officialDeliverables: AwarenessVendorDeliverable[];
}

export const AWARENESS_VENDOR_SPECIALIZED_TOOLKITS: AwarenessVendorToolkitDetail[] = [
  // =========================================================================
  // TOOLKIT 1: Cyber Security Awareness Plan Toolkit (CYBER-AWARENESS-PLAN)
  // =========================================================================
  {
    id: "CYBER-AWARENESS-PLAN",
    code: "CYBER-AWARE",
    nameArabic: "خطة وبرنامج التوعية المؤسسية بالأمن السيبراني",
    nameEnglish: "Cyber Security Awareness & Human Risk Management Toolkit",
    category: "cyber_awareness",
    tagline: "بناء ثقافة سيبرانية مرنة، إدارة الخطر البشري، ومحاكاة التصيد المتقدمة",
    description: "حقيبة شاملة لبناء وتنفيذ وإدارة استراتيجية التوعية بالأمن السيبراني، وتصميم حملات محاكاة التصيد الاحتيالي، وقياس مؤشر المخاطر السلوكية للموظفين وفق ضوابط الهيئة الوطنية للأمن السيبراني NCA والبنك المركزي والمعايير الدولية ISO 27001.",
    version: "NCA ECC 1-5 / SAMA / ISO 27001:2022 / NIST 800-50",
    scope: "كافة منسوبي المنشأة والقيادة العليا والمقاولين والفرق التقنية الحساسة",
    icon: "Lightbulb",
    primaryStandard: "NCA ECC-1:2024 (الضابط 1-5 التوعية والتدريب)",
    pillars: [
      {
        number: "01",
        title: "استراتيجية التوعية وروزنامة الحملات السنوية",
        subtitle: "Annual Campaign Matrix & Multichannel Delivery",
        description: "تخطيط موضوعات التوعية على مدار 12 شهراً عبر قنوات متعددة تشمل البريد التفاعلي، الشاشات، والرسائل التوعوية المركزة.",
        keyActivities: [
          "تحديد الموضوعات الشهرية (الهندسة الاجتماعية، كلمات المرور، الواي فاي العام، الخصوصية)",
          "توزيع المحتوى عبر قنوات متنوعة وجذابة لضمان أعلى معدلات وصول",
          "مواءمة الخطة السنوية مع أحداث الأمن السيبراني الوطنية والشهر العالمي للتوعية"
        ],
        standardsReference: "NCA ECC-1:2024 1-5-1 / ISO 27001 Clause 7.3",
        iconName: "Calendar"
      },
      {
        number: "02",
        title: "محاكاة التصيد الاحتيالي واختبارات السلوك",
        subtitle: "Phishing Simulation & Social Engineering Drills",
        description: "تنفيذ سيناريوهات محاكاة دورية غير معلنة لقياس مدى استجابة الموظفين لرسائل البريد المشبوهة وحملات التصيد الهاتفي.",
        keyActivities: [
          "إطلاق اختبارات تصيد دورية شهرية بسيناريوهات متدرجة الصعوبة",
          "تتبع معدلات النقر (Click Rate) ومعدلات إدخال البيانات الحساسة (Compromise Rate)",
          "تقديم تدريب فوري تصحيحي (Just-in-Time Micro Training) لمن يقع في الاختبار"
        ],
        standardsReference: "NCA ECC-1:2024 1-5-3 / SAMA Cyber Awareness",
        iconName: "Target"
      },
      {
        number: "03",
        title: "التوعية الموجهة للأدوار الحساسة والقيادة",
        subtitle: "Role-Based Training (Execs, Devs, Finance)",
        description: "تصميم برامج توعوية متخصصة ومكثفة تستهدف القيادة العليا (Executive Whaling)، والمطورين (Secure Code)، والإدارات المالية (BEC Fraud).",
        keyActivities: [
          "توعية مجلس الإدارة والإدارة التنفيذية بمخاطر انتحال الشخصية والتصيد الموجه VIP",
          "تدريب متخصص لمطوري البرمجيات على معايير OWASP Top 10 والبرمجة الآمنة",
          "برامج متقدمة للمحاسبة والمالية للتحقق من طلبات التحويل البنكي وتغيير الحسابات"
        ],
        standardsReference: "NCA ECC-1:2024 1-5-2 / NIST SP 800-50",
        iconName: "Award"
      },
      {
        number: "04",
        title: "حماية العمل عن بعد والأجهزة المحمولة",
        subtitle: "Remote Work, BYOD & Physical Security",
        description: "ترسيخ ضوابط الاستخدام المقبول والتعامل الآمن مع الأجهزة في بيئات العمل المرنة والسفر واستخدام شبكات الاتصال العامة.",
        keyActivities: [
          "توعية الموظفين بسياسات العمل عن بعد واستخدام VPN المشفر",
          "إجراءات حماية الشاشات والوثائق الحساسة (Clean Desk & Screen Policy)",
          "محاذير استخدام وحدات التخزين الخارجية والاتصال بشبكات Wi-Fi المفتوحة"
        ],
        standardsReference: "NCA ECC-1:2024 2-10 / ISO 27001 Annex A.6.7",
        iconName: "ShieldCheck"
      },
      {
        number: "05",
        title: "ثقافة الإبلاغ الفوري وسفراء الأمن",
        subtitle: "Instant Reporting & Security Champions Network",
        description: "تحفيز الموظفين ليكونوا خط الدفاع الأول من خلال زر الإبلاغ الفوري وتكريم السلوكيات الأمنية النموذجية وبناء شبكة سفراء الأمن.",
        keyActivities: [
          "تفعيل زر الإبلاغ السريع عن الرسائل المشبوهة بنقرة واحدة (Report Phish Button)",
          "تأسيس شبكة سفراء الأمن السيبراني (Security Champions) في كل إدارة",
          "نظام حوافز وجوائز للموظفين الأكثر التزاماً وإبلاغاً عن التهديدات الحقيقية"
        ],
        standardsReference: "NCA ECC-1:2024 1-5-4 / SAMA Framework",
        iconName: "Zap"
      },
      {
        number: "06",
        title: "مؤشر الخطر البشري ولوحة قياس النضج",
        subtitle: "Human Risk Index (HRI) & Metrics Dashboard",
        description: "رصد وتحليل مؤشرات السلوك الأمني ومعدلات النضج الثقافي وتقديم تقارير دورية للإدارة العليا ولجنة المخاطر.",
        keyActivities: [
          "حساب مؤشر الخطر البشري (HRI) لكل إدارة وقطاع وتحديد الإدارات ذات الخطورة العالية",
          "قياس معدل الإبلاغ عن التصيد (Reporting Rate) مقابل معدل النقر (Click Rate)",
          "تقارير ربع سنوية لمجلس الإدارة حول تطور الوعي السيبراني وعائد الاستثمار التوعوي"
        ],
        standardsReference: "NCA ECC-1:2024 1-1-4 / ISO 27001 Clause 9.1",
        iconName: "TrendingUp"
      }
    ],
    roadmapPhases: [
      {
        phaseNumber: 1,
        title: "التقييم الأولي وتحديد خط الأساس للوعي",
        duration: "الأسابيع 1 - 4",
        focus: "قياس مستوى الوعي الحالي وإطلاق أول حملة محاكاة لقياس خط الأساس المعرفي للموظفين.",
        tasks: [
          "توزيع استبيان قياس الثقافة السيبرانية الشامل لكافة منسوبي المنشأة",
          "إطلاق اختبار تصيد احتيالي أولي لتحديد نسبة النقر الأساسية (Baseline Click Rate)",
          "حصر الفئات المستهدفة وتصنيفها حسب درجات الحساسية الوظيفية (عام، مالي، تقني، قيادي)"
        ],
        deliverables: [
          "تقرير خط الأساس للثقافة والمخاطر السيبرانية",
          "سجل تصنيف الموظفين حسب النطاق والخطورة"
        ]
      },
      {
        phaseNumber: 2,
        title: "اعتماد الخطة وتصميم المحتوى التفاعلي",
        duration: "الأسابيع 5 - 8",
        focus: "صياغة الخطة السنوية وتجهيز المواد التوعوية المتعددة والرسائل الإرشادية.",
        tasks: [
          "اعتماد روزنامة التوعية السنوية من لجنة أمن المعلومات والإدارة العليا",
          "تصميم الحقائب التوعوية المصغرة (Micro-learning) ومقاطع الفيديو التفاعلية",
          "تثبيت وتكامل زر الإبلاغ عن التصيد في برنامج البريد الإلكتروني المؤسسي"
        ],
        deliverables: [
          "خطة التوعية بالأمن السيبراني السنوية المعتمدة",
          "حقائب المحتوى التوعوي الرقمي المتعدد"
        ]
      },
      {
        phaseNumber: 3,
        title: "إطلاق الحملات والتدريب الموجه وسفراء الأمن",
        duration: "الأسابيع 9 - 16",
        focus: "تنفيذ التدريب المتخصص للإدارات الحساسة وبناء شبكة سفراء الأمن في القطاعات.",
        tasks: [
          "تنفيذ جلسات توعوية متقدمة للإدارة المالية حول احتيال البريد التجاري (BEC)",
          "إطلاق برنامج البرمجة الآمنة واختبارات الكود للمطورين وفرق التقنية",
          "تشكيل وتدريب شبكة سفراء الأمن السيبراني لنشر الثقافة داخل الإدارات"
        ],
        deliverables: [
          "سجل حضور واجتياز الدورات التخصصية للأدوار الحساسة",
          "ميثاق شبكة سفراء الأمن السيبراني"
        ]
      },
      {
        phaseNumber: 4,
        title: "المحاكاة المستمرة وقياس مؤشر الخطر البشري",
        duration: "الأسابيع 17 - 24",
        focus: "إجراء محاكاة تصيد دورية متقدمة وحساب مؤشر الخطر البشري ورفع التقارير للمجلس.",
        tasks: [
          "جدولة حملات تصيد شهرية متغيرة السيناريوهات وتتبع منحنى انخفاض النقر",
          "تطبيق التدريب التصحيحي التلقائي لمن أخفق في الاختبارات التوعوية",
          "إصدار لوحة مؤشرات الأداء KRI/KPI وتقديم التقرير السنوي للجنة المراجعة"
        ],
        deliverables: [
          "تقرير تحليل مؤشر الخطر البشري واتجاهات السلوك",
          "التقرير السنري لنضج الثقافة السيبرانية"
        ]
      }
    ],
    officialDeliverables: [
      {
        id: "DELIV-CYBER-AWARE-1",
        title: "مصفوفة وخطة روزنامة التوعية السنوية ومؤشرات الأداء",
        type: "matrix",
        extension: "xlsx",
        filename: "CyberSecurity-Awareness-Master-Plan-2026.xlsx",
        description: "مصفوفة جدولية شاملة لروزنامة الحملات الشهرية، وقنوات التوزيع، والفئات المستهدفة، ومؤشرات الأداء KPI ومعدلات الإنجاز.",
        badge: "خطة تشغيلية معتمدة"
      },
      {
        id: "DELIV-CYBER-AWARE-2",
        title: "الدليل التنفيذي لسياسة وبرامج التوعية بالأمن السيبراني",
        type: "policy",
        extension: "docx",
        filename: "CyberSecurity-Awareness-Policy-Framework.docx",
        description: "وثيقة سياسة وإجراءات التوعية والتدريب السيبراني متوافقة بالكامل مع متطلبات ضوابط الهيئة الوطنية للأمن السيبراني NCA ECC ومعيار ISO 27001.",
        badge: "سياسة إلزامية"
      },
      {
        id: "DELIV-CYBER-AWARE-3",
        title: "سجل نتائج اختبارات التصيد ومصفوفة قياس الخطر البشري",
        type: "register",
        extension: "xlsx",
        filename: "Phishing-Simulation-Human-Risk-Register.xlsx",
        description: "سجل متقدم لتحليل نتائج حملات محاكاة التصيد، ونسب النقر، وسرعة الإبلاغ، وتصنيف درجات خطورة الإدارات والأفراد.",
        badge: "سجل تحليلي كمي"
      },
      {
        id: "DELIV-CYBER-AWARE-4",
        title: "تقرير نضج الثقافة السيبرانية السنوي لمجلس الإدارة",
        type: "report",
        extension: "docx",
        filename: "Annual-Cyber-Culture-Maturity-Board-Report.docx",
        description: "تقرير تنفيذي استراتيجي موجه للإدارة العليا ولجنة المراجعة يلخص تطور مؤشرات الوعي وانخفاض الخطر البشري والعائد من الاستثمار.",
        badge: "تقرير قيادي"
      }
    ],
    subControls: [
      {
        id: "AWARE-CTRL-01",
        code: "AWARE.STRAT.01",
        title: "اعتماد استراتيجية وسياسة التوعية السنوية بالأمن السيبراني",
        domain: "الحوكمة والاستراتيجية",
        subDomain: "السياسات والاعتماد",
        standardClause: "NCA ECC-1:2024 1-5-1",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "كافة منسوبي المنشأة",
        frequency: "سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "وضع وتوثيق استراتيجية سنوية للتوعية السيبرانية معتمدة من لجنة أمن المعلومات تحدد الأهداف، الفئات المستهدفة، والموازنة التقديرية.",
        requiredEvidence: ["وثيقة استراتيجية التوعية المعتمدة", "محضر اعتماد لجنة أمن المعلومات"],
        remediationPlan: "تحديث الاستراتيجية لمواءمة التهديدات المستجدة كالذكاء الاصطناعي التوليدي",
        responsibleRole: "مدير أمن المعلومات CISO ومسؤول التوعية",
        slaDays: 30
      },
      {
        id: "AWARE-CTRL-02",
        code: "AWARE.ONBOARD.02",
        title: "إلزامية التدريب التوعوي السيبراني للموظفين الجدد والمقاولين",
        domain: "التأهيل والانضمام",
        subDomain: "تدريب الموظفين الجدد",
        standardClause: "NCA ECC-1:2024 1-5-2",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "الموظفون الجدد والمقاولون",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "إلزام كل موظف أو مقاول جديد بإتمام حقيبة التوعية السيبرانية واجتياز الاختبار بحد أدنى 80% قبل منحه صلاحيات الدخول للأنظمة.",
        requiredEvidence: ["سجل اجتياز الموظفين الجدد بنظام LMS", "نموذج توقيع سياسة الاستخدام المقبول"],
        remediationPlan: "أتمتة ربط تفعيل حساب البريد باجتياز اختبار التوعية بنجاح",
        responsibleRole: "قسم الموارد البشرية وفريق أمن المعلومات",
        slaDays: 5
      },
      {
        id: "AWARE-CTRL-03",
        code: "AWARE.PHISH.03",
        title: "تنفيذ حملات محاكاة التصيد الاحتيالي الدورية (Phishing Simulation)",
        domain: "المحاكاة والاختبارات",
        subDomain: "الهندسة الاجتماعية",
        standardClause: "NCA ECC-1:2024 1-5-3",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "كافة الموظفين والإدارات",
        frequency: "شهري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "إطلاق سيناريوهات تصيد احتيالي تجريبية غير معلنة شهرياً تحاكي التهديدات الواقعية لقياس استجابة وسلوكيات الموظفين.",
        requiredEvidence: ["تقارير أداة محاكاة التصيد الشهرية", "تحليل معدلات النقر والتفاعل"],
        remediationPlan: "تنويع سيناريوهات التصيد لتشمل انتحال منصات التخزين والمكافآت والرسائل العاجلة",
        responsibleRole: "أخصائي التوعية ومهندس الأمن السيبراني",
        slaDays: 30
      },
      {
        id: "AWARE-CTRL-04",
        code: "AWARE.REPORT.04",
        title: "تفعيل زر الإبلاغ السريع عن الرسائل المشبوهة بنقرة واحدة",
        domain: "الاستجابة والإبلاغ",
        subDomain: "أدوات التمكين",
        standardClause: "NCA ECC-1:2024 1-5-4",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "كافة مستخدمي البريد الإلكتروني",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "نشر زر الإبلاغ الفوري (Report Phishing Add-in) في تطبيق البريد الإلكتروني مع إرسال الرسائل فوراً لمركز العمليات الأمنية SOC لتحليلها.",
        requiredEvidence: ["تقرير تكامل أداة الإبلاغ في Outlook", "سجل التذاكر المحللة في SOC"],
        remediationPlan: "تحسين سرعة إشعار الموظف بنتائج تحليل الرسالة المشبوهة لتعزيز التفاعل الإيجابي",
        responsibleRole: "فريق البنية التحتية ومركز العمليات SOC",
        slaDays: 7
      },
      {
        id: "AWARE-CTRL-05",
        code: "AWARE.EXEC.05",
        title: "برنامج التوعية المتقدم للقيادة التنفيذية ومجلس الإدارة (Whaling Protection)",
        domain: "التوعية التخصصية",
        subDomain: "القيادة العليا",
        standardClause: "SAMA Cyber Awareness / ISO 27001",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "القيادة العليا والمجلس (VIPs)",
        frequency: "نصف سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "جلسات توعوية مخصصة لأعضاء المجلس والرؤساء التنفيذيين حول مخاطر الهندسة الاجتماعية الموجهة، وتأمين الحسابات الشخصية، وتزييف الأصوات بالذكاء الاصطناعي (Deepfakes).",
        requiredEvidence: ["محتوى العرض التقديمي للقيادة", "سجل حضور أعضاء المجلس"],
        remediationPlan: "إجراء محاكاة تصيد هاتفي (Vishing) مخصصة لسكرتارية ومساعدي القيادات",
        responsibleRole: "رئيس قطاع أمن المعلومات CISO",
        slaDays: 60
      },
      {
        id: "AWARE-CTRL-06",
        code: "AWARE.FIN.06",
        title: "توعية الإدارة المالية والمشتريات باحتيال البريد التجاري (BEC)",
        domain: "التوعية التخصصية",
        subDomain: "القطاع المالي والمشتريات",
        standardClause: "SAMA Counter-Fraud / NCA",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "المالية، الخزينة، والمشتريات",
        frequency: "ربع سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "تدريب مكثف على بروتوكولات التحقق الصوتي المستقل من طلبات تعديل الحسابات البنكية للموردين ومواجهة هجمات اختراق البريد الإلكتروني للشركاء.",
        requiredEvidence: ["دليل إجراءات التحقق المالي الثنائي", "سجل التدريب الربع سنوي للمالية"],
        remediationPlan: "تطبيق إجراء التوقيع الثنائي عبر قناة اتصال خارج النطاق (Out-of-band Verification)",
        responsibleRole: "المدير المالي CFO ومسؤول الالتزام",
        slaDays: 14
      },
      {
        id: "AWARE-CTRL-07",
        code: "AWARE.DEV.07",
        title: "تدريب المطورين وفرق البرمجيات على معايير OWASP والبرمجة الآمنة",
        domain: "التوعية التخصصية",
        subDomain: "التطوير والتقنية",
        standardClause: "NCA ECC-1:2024 2-8-2 / ISO 27001 A.8.28",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "مهندسو البرمجيات وفرق DevOps",
        frequency: "نصف سنوي",
        complianceStatus: "قيد التنفيذ والمتابعة ⚙️",
        maturityLevel: 3,
        description: "تدريب تقني متقدم لمطوري التطبيقات على تجنب ثغرات حقن الأوامر SQLi وهجمات XSS وإدارة التبعيات البرمجية مفتوحة المصدر.",
        requiredEvidence: ["شهادات اجتياز مسار Secure Coding", "تقارير فحص الكود الساكن SAST"],
        remediationPlan: "دمج اختبارات الأمان في خطوط النشر الآلي CI/CD وجدولة دورة تدريبية عملية",
        responsibleRole: "رئيس قسم التطوير ومهندس أمن التطبيقات AppSec",
        slaDays: 45
      },
      {
        id: "AWARE-CTRL-08",
        code: "AWARE.CHAMP.08",
        title: "برنامج سفراء الأمن السيبراني (Cybersecurity Champions Network)",
        domain: "الثقافة والتمكين",
        subDomain: "سفراء الأمن",
        standardClause: "NIST SP 800-50 / Best Practices",
        priority: "متوسطة ⚙️",
        targetAudienceOrTier: "ممثلو الإدارات التشغيلية",
        frequency: "شهري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "تعيين وتدريب ممثل أمني في كل إدارة تشغيلية ليكون نقطة وصل لنشر السلوكيات الآمنة وتصعيد التحديات الأمنية الخاصة بكل قطاع.",
        requiredEvidence: ["قائمة سفراء الأمن المعتمدة", "محاضر الاجتماعات التنسيقية الشهرية"],
        remediationPlan: "تخصيص مكافآت سنوية لأفضل سفير أمن يساهم في خفض المخاطر بإدارته",
        responsibleRole: "مسؤول التوعية وثقافة الأمن",
        slaDays: 30
      },
      {
        id: "AWARE-CTRL-09",
        code: "AWARE.REMOTE.09",
        title: "التوعية بمخاطر العمل عن بعد واستخدام الشبكات العامة",
        domain: "بيئة العمل المرنة",
        subDomain: "العمل عن بعد وBYOD",
        standardClause: "NCA ECC-1:2024 2-10-1",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "الموظفون العاملون عن بعد والمسافرون",
        frequency: "ربع سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "إرشادات وتوجيهات أمنية حول استخدام الشبكات الافتراضية الخاصة VPN، تجنب شاشات التلصص (Shoulder Surfing)، ومخاطر استخدام أجهزة الشحن العامة.",
        requiredEvidence: ["دليل العمل الآمن عن بعد", "سجلات تفعيل مرشحات الخصوصية للشاشات"],
        remediationPlan: "إرسال تذكيرات أمنية دورية عند رصد تسجيل دخول من مواقع جغرافية خارجية",
        responsibleRole: "فريق أمن الشبكات والتوعية",
        slaDays: 20
      },
      {
        id: "AWARE-CTRL-10",
        code: "AWARE.PDPL.10",
        title: "التوعية بضوابط نظام حماية البيانات الشخصية السعودي (PDPL)",
        domain: "الخصوصية والامتثال",
        subDomain: "حماية البيانات الشخصية",
        standardClause: "SDAIA PDPL / NDMO",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "خدمة العملاء، المبيعات، والموارد البشرية",
        frequency: "ربع سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "تدريب العاملين على مبادئ جمع ومعالجة البيانات الشخصية، وحقوق أصحاب البيانات، وتجنب تسريب أرقام الهويات وبيانات الاتصال.",
        requiredEvidence: ["المادة التدريبية لنظام PDPL", "سجلات اجتياز موظفي خدمة العملاء"],
        remediationPlan: "إجراء تدقيق ميداني على سرية مستندات الموارد البشرية ومسارات التخلص منها",
        responsibleRole: "مسؤول حماية البيانات DPO والالتزام",
        slaDays: 15
      },
      {
        id: "AWARE-CTRL-11",
        code: "AWARE.JUSTINTIME.11",
        title: "التدريب التوعوي الفوري للموظفين المخفقين في المحاكاة (Just-in-Time Learning)",
        domain: "المعالجة والتصحيح",
        subDomain: "التدريب العلاجي",
        standardClause: "NCA ECC-1:2024 1-5-3",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "الموظفون المخفقون في اختبارات التصيد",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "توجيه الموظف الذي ينقر على رابط تصيد تجريبي تلقائياً إلى شاشة تفاعلية قصيرة مدتها دقيقتان تشرح العلامات التحذيرية التي فاتته في الرسالة.",
        requiredEvidence: ["سجل إتمام التدريب العلاجي التلقائي", "معدل تحسن الموظفين في الاختبارات اللاحقة"],
        remediationPlan: "إلزام الموظف المتكرر إخفاقه (3 مرات) بجلسة تدريب شخصية مع فريق الأمن",
        responsibleRole: "أخصائي التوعية الأمنية",
        slaDays: 3
      },
      {
        id: "AWARE-CTRL-12",
        code: "AWARE.METRICS.12",
        title: "حساب مؤشر الخطر البشري (HRI) ورفع تقارير الأداء للجنة المراجعة",
        domain: "القياس والتقارير",
        subDomain: "لوحة المؤشرات",
        standardClause: "NCA ECC-1:2024 1-1-4 / ISO 27001 9.1",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "الإدارة التنفيذية ولجنة المراجعة",
        frequency: "ربع سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "قياس مؤشر الخطر البشري الإجمالي عبر دمج نتائج التصيد، إتمام التدريب، والإبلاغ عن الحوادث لتقديم تقرير نضج الثقافة للمجلس.",
        requiredEvidence: ["لوحة مؤشرات HRI الرقمية", "العرض الربع سنوي المقدم للجنة المراجعة"],
        remediationPlan: "تطوير نموذج التنبؤ السلوكي القائم على الذكاء الاصطناعي لتوقع الثغرات البشرية",
        responsibleRole: "مدير أمن المعلومات CISO ومسؤول الحوكمة",
        slaDays: 30
      }
    ]
  },

  // =========================================================================
  // TOOLKIT 2: Vendor Risk Assessment Toolkit (VENDOR-RISK-ASSESSMENT)
  // =========================================================================
  {
    id: "VENDOR-RISK-ASSESSMENT",
    code: "VENDOR-RISK",
    nameArabic: "منظومة تقييم وإدارة مخاطر الموردين والأطراف الثالثة",
    nameEnglish: "Vendor Risk Assessment & TPRM Toolkit",
    category: "vendor_risk",
    tagline: "تصنيف الموردين، تقييم سلاسل الإمداد، الفحص الأمني، والامتثال التعاقدي",
    description: "إطار عمل تنفيذي شامل لإدارة دورة حياة مخاطر الأطراف الخارجية (TPRM)، وتصنيف الموردين وفق الحرجية والأثر التشغيلي، وتقييم الضوابط الأمنية والتعاقدية وفق معايير البنك المركزي SAMA والهيئة الوطنية NCA والأنظمة الدولية ISO 27036 وNIST 800-161.",
    version: "SAMA TPRM / NCA ECC 2-6 / ISO 27036 / NIST SP 800-161",
    scope: "كافة الموردين ومقدمي الخدمات السحابية والاستشاريين والمتعهدين والشركاء",
    icon: "ShieldAlert",
    primaryStandard: "NCA ECC Clause 2-6 (الأطراف الخارجية) / SAMA Third-Party Framework",
    pillars: [
      {
        number: "01",
        title: "حصر الموردين وتصنيف الحرجية وسلاسل الإمداد",
        subtitle: "Vendor Discovery, Inventory & Tiering (Tiers 1-4)",
        description: "بناء سجل موحد لكافة الموردين وتصنيفهم بناءً على نوع البيانات المتاحة، الوصول للشبكة، والأثر المالي والتشغيلي.",
        keyActivities: [
          "حصر شامل لكافة عقود الموردين ومزودي الخدمات التقنية والسحابية",
          "تصنيف الموردين إلى 4 مستويات: Tier 1 حرج، Tier 2 عالي، Tier 3 متوسط، Tier 4 منخفض",
          "تحديد الموردين الحرجين الخاضعين لمتطلبات الفحص الأمني المشدد"
        ],
        standardsReference: "NCA ECC 2-6-1 / SAMA Third-Party Framework",
        iconName: "Boxes"
      },
      {
        number: "02",
        title: "استبيان الفحص الأمني المسبق (Security Due Diligence)",
        subtitle: "Pre-Contract Cyber Due Diligence & CAIQ Assessment",
        description: "إجراء تدقيق أمني وتقني على المورد قبل توقيع العقد للتحقق من ضوابطه ومعايير الأمان وشهادات الامتثال الدولية لديه.",
        keyActivities: [
          "إلزام الموردين بتعبئة استبيان الفحص الأمني الموسع (Security Questionnaire)",
          "التحقق من الشهادات والاعتمادات (ISO 27001, SOC 2 Type II, PCI-DSS, NCA)",
          "تقييم الأثر المالي والسمعي والتشغيلي في حال تعثر المورد أو اختراقه"
        ],
        standardsReference: "NCA ECC 2-6-2 / ISO 27036-2 Clause 6",
        iconName: "FileCheck"
      },
      {
        number: "03",
        title: "صياغة الملاحق والاشتراطات التعاقدية السيبرانية",
        subtitle: "Cybersecurity & Data Privacy Contractual Clauses",
        description: "إدراج شروط أمن المعلومات الإلزامية في عقود التوريد بما في ذلك الإخطار بالحوادث خلال 24 ساعة وحق التدقيق.",
        keyActivities: [
          "صياغة ملحق أمن المعلومات الإلزامي (Security Schedule) في كافة العقود",
          "إلزام المورد بالإبلاغ عن أي حادث أو اختراق خلال 24 ساعة كحد أقصى",
          "تضمين بند حق المنشأة والجهات التنظيمية في التدقيق الميداني (Right to Audit)"
        ],
        standardsReference: "NCA ECC 2-6-3 / SDAIA PDPL Article 29",
        iconName: "FileText"
      },
      {
        number: "04",
        title: "إدارة الوصول المميز والمنافذ التقنية للموردين",
        subtitle: "Vendor Access Control, PAM & Network Isolation",
        description: "التحكم الصارم في وصول الموردين للأنظمة الداخلية عبر بوابات وصول آمنة وتفعيل المصادقة المتعددة MFA والتسجيل المرئي للجلسات.",
        keyActivities: [
          "حظر الوصول المباشر الدائم وقصر الوصول على جلسات مؤقتة (Just-in-Time Access)",
          "إلزامية المصادقة متعددة العوامل MFA لكافة اتصالات الموردين عن بعد",
          "تسجيل وتدقيق كافة الأنشطة المنفذة عبر أدوات إدارة الوصول المميز PAM"
        ],
        standardsReference: "NCA ECC 2-6-4 / SAMA CSF 3.2",
        iconName: "Lock"
      },
      {
        number: "05",
        title: "التدقيق السنوي والمراقبة المستمرة للموردين",
        subtitle: "Continuous Risk Monitoring, SOC 2 & Periodic Audits",
        description: "متابعة أداء الموردين الأمني دورياً عبر الفحص الميداني، ومراجعة تجديد الشهادات، ومراقبة مؤشرات التهديدات الخارجية.",
        keyActivities: [
          "جدولة عمليات تدقيق ميدانية سنوية للموردين الحرجين (Tier 1)",
          "مراجعة تقارير SOC 2 Type II السنوية ومتابعة معالجة أي ملاحظات واردة فيها",
          "استخدام أدوات التقييم الخارجي (Security Ratings) لرصد الثغرات المكتشفة"
        ],
        standardsReference: "NCA ECC 2-6-5 / ISO 27001 Clause 9.2",
        iconName: "Activity"
      },
      {
        number: "06",
        title: "إجراءات إنهاء التعاقد والاسترداد ومحو البيانات",
        subtitle: "Secure Offboarding, Data Sanitization & Exit Strategy",
        description: "ضمان إلغاء كافة الصلاحيات واسترداد أو إتلاف البيانات والوثائق المشتركة عند انتهاء أو فسخ العقد بصورة موثقة.",
        keyActivities: [
          "إلغاء فوري لكافة حسابات المورد وصلاحيات الدخول للشبكة فور انتهاء العقد",
          "استلام شهادة إتلاف ومحو البيانات الموثقة (Certificate of Data Sanitization)",
          "تفعيل خطة الخروج والبديل التشغيلي لضمان استمرارية الأعمال دون انقطاع"
        ],
        standardsReference: "NCA ECC 2-6-6 / SDAIA PDPL Article 18",
        iconName: "Workflow"
      }
    ],
    roadmapPhases: [
      {
        phaseNumber: 1,
        title: "حصر الموردين وتصنيف المخاطر الملازمة",
        duration: "الأسابيع 1 - 4",
        focus: "بناء سجل الموردين الشامل وتقسيمهم لمستويات الحرجية Tier 1 إلى Tier 4 وتحديد الأولويات.",
        tasks: [
          "جمع بيانات الموردين من قطاعات المشتريات، التقنية، والمالية في قاعدة بيانات موحدة",
          "تطبيق مصفوفة تصنيف الحرجية الملازمة (Inherent Risk Scoring Matrix)",
          "تحديد قائمة الموردين الحرجين ومزودي الخدمات السحابية الخاضعين للفحص الفوري"
        ],
        deliverables: [
          "سجل الموردين الموحد مع تصنيف الحرجية Tiers",
          "مصفوفة معايير تصنيف المخاطر الملازمة"
        ]
      },
      {
        phaseNumber: 2,
        title: "إطلاق استبيانات الفحص والتدقيق الأمني المسبق",
        duration: "الأسابيع 5 - 10",
        focus: "تقييم الموردين الحرجين عبر استبيانات الفحص ومراجعة شهادات SOC 2 وISO.",
        tasks: [
          "إرسال استبيانات الفحص الأمني الموسعة لكافة موردي الفئتين الأولى والثانية",
          "مراجعة وتحليل الأدلة وشهادات ISO 27001 وتقارير SOC 2 المستلمة",
          "تحديد فجوات الموردين وإصدار خطط المعالجة التعاقدية (CAP) الملزمة"
        ],
        deliverables: [
          "تقارير تقييم المخاطر الفردية للموردين الحرجين",
          "سجل فجوات الموردين ومصفوفة خطط المعالجة"
        ]
      },
      {
        phaseNumber: 3,
        title: "تحديث الملاحق التعاقدية وضبط الوصول التقني",
        duration: "الأسابيع 11 - 16",
        focus: "دمج الملحق السيبراني في كافة العقود وتفعيل عزل شبكات الموردين وأدوات PAM.",
        tasks: [
          "مراجعة الشؤون القانونية واعتماد الملحق السيبراني والخصوصية في كافة نماذج العقود",
          "تطبيق بوابات الوصول الآمن وتفعيل المصادقة المتعددة MFA لجلسات الموردين",
          "ربط وصول الموردين بأنظمة التسجيل والمراقبة اللحظية في مركز SOC"
        ],
        deliverables: [
          "الملحق السيبراني المعتمد لعقود المشتريات والتوريد",
          "سياسة وضوابط الوصول التقني للأطراف الثالثة"
        ]
      },
      {
        phaseNumber: 4,
        title: "المراقبة المستمرة والتدقيق السنوي وإجراءات الخروج",
        duration: "الأسابيع 17 - 24",
        focus: "تأسيس برنامج المراجعة السنوية المنتظمة وتحديث سجل المخاطر للجنة المراجعة.",
        tasks: [
          "تنفيذ التدقيق الميداني السنوي للموردين الرئيسيين ومزودي البنية التحتية",
          "أتمتة تنبيهات انتهاء صلاحية شهادات الامتثال وتراخيص الموردين",
          "اختبار إجراءات الاسترداد ومحو البيانات وخطة الخروج من المورد (Exit Strategy)"
        ],
        deliverables: [
          "تقرير التدقيق السنوي الشامل لمخاطر الموردين",
          "إجراءات ونماذج الإلغاء الآمن ومحو البيانات"
        ]
      }
    ],
    officialDeliverables: [
      {
        id: "DELIV-VENDOR-RISK-1",
        title: "سجل ومصفوفة تقييم مخاطر الموردين واستبيان الضوابط",
        type: "matrix",
        extension: "xlsx",
        filename: "Vendor-Risk-Assessment-Register-2026.xlsx",
        description: "مصفوفة متكاملة لحصر الموردين، حساب درجات المخاطر الملازمة والمتبقية، وتوثيق استبيان الفحص الأمني وتصنيفات Tiers.",
        badge: "سجل ومصفوفة رقمية"
      },
      {
        id: "DELIV-VENDOR-RISK-2",
        title: "ملحق الشروط والضوابط السيبرانية الإلزامية لعقود الموردين",
        type: "policy",
        extension: "docx",
        filename: "Third-Party-Cybersecurity-Contract-Schedule.docx",
        description: "الملحق القانوني والتقني الإلزامي المعتمد للإدراج في عقود الموردين ومتعهدي الخدمات لضمان الالتزام بضوابط الهيئة الوطنية وسدايا والبنك المركزي.",
        badge: "ملحق تعاقدي ملزم"
      },
      {
        id: "DELIV-VENDOR-RISK-3",
        title: "مصفوفة تدقيق ومتابعة تقارير الامتثال وشهادات SOC",
        type: "register",
        extension: "xlsx",
        filename: "Vendor-Compliance-SOC2-Audit-Tracker.xlsx",
        description: "سجل متابعة صلاحية شهادات ISO 27001، وتقارير SOC 1/2، واختبارات الاختراق VAPT، وحالة معالجة الملاحظات الرقابية.",
        badge: "سجل رقابي"
      },
      {
        id: "DELIV-VENDOR-RISK-4",
        title: "خطة وإجراءات إنهاء التعاقد والاسترداد الآمن للبيانات",
        type: "report",
        extension: "docx",
        filename: "Vendor-Offboarding-Data-Sanitization-Procedure.docx",
        description: "دليل إجراءات ونماذج توثيق إتلاف البيانات، إلغاء الصلاحيات، وإخلاء طرف الموردين وفق معايير الخصوصية والأمن الوطني.",
        badge: "دليل إجرائي رسمي"
      }
    ],
    subControls: [
      {
        id: "VENDOR-CTRL-01",
        code: "TPRM.TIER.01",
        title: "تصنيف الموردين والأطراف الخارجية حسب مستوى الحرجية (Vendor Tiering)",
        domain: "الحصر والتصنيف",
        subDomain: "سجل الموردين والحرجية",
        standardClause: "NCA ECC-1:2024 2-6-1 / SAMA TPRM",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "Tier 1 - حرج & Tier 2 - عالي",
        frequency: "ربع سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "تصنيف كافة الموردين إلى مستويات محددة (Tiers 1-4) استناداً إلى حساسية البيانات المعالجة، والوصول للشبكة، والتأثير على استمرارية الأعمال.",
        requiredEvidence: ["سجل الموردين المعتمد مع مستويات Tiers", "نموذج احتساب الحرجية الملازمة"],
        remediationPlan: "مراجعة تصنيف الموردين تلقائياً عند تجديد العقود أو تعديل نطاق الخدمات",
        responsibleRole: "مدير المشتريات ومسؤول مخاطر الطرف الثالث TPRM",
        slaDays: 14
      },
      {
        id: "VENDOR-CTRL-02",
        code: "TPRM.DILIGENCE.02",
        title: "الفحص الأمني والتقني المسبق قبل التعاقد (Security Due Diligence)",
        domain: "التقييم والفحص",
        subDomain: "الفحص المسبق والاعتمادات",
        standardClause: "NCA ECC-1:2024 2-6-2 / ISO 27036",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "كافة الموردين الجدد (Tiers 1-3)",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "إجراء تقييم أمني شامل لضوابط المورد وفحص شهادات الامتثال (ISO 27001 / SOC 2) قبل إبرام العقد للتأكد من أهليته الفنية.",
        requiredEvidence: ["استبيان الفحص الأمني المكتمل للمورد", "نسخ شهادات الامتثال الدولية المعتمدة"],
        remediationPlan: "تطبيق الفحص التقني الخارجي المبرمج لقياس مؤشر الأمان الرقمي للمورد",
        responsibleRole: "فريق أمن المعلومات والتقييم الفني",
        slaDays: 21
      },
      {
        id: "VENDOR-CTRL-03",
        code: "TPRM.CLAUSE.03",
        title: "إدراج الملحق السيبراني واشتراطات الخصوصية في العقود (Contractual Security Clauses)",
        domain: "الحوكمة والتعاقد",
        subDomain: "الشروط التعاقدية الإلزامية",
        standardClause: "NCA ECC-1:2024 2-6-3 / PDPL Art. 29",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "كافة العقود والاتفاقيات",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "إلزام الموردين بملحق أمني يتضمن: سرية البيانات، الامتثال لنظام PDPL، عدم التعاقد من الباطن إلا بموافقة، والإخطار بالحوادث.",
        requiredEvidence: ["نماذج العقود الموقعة المحتوية على الملحق السيبراني", "موافقة الإدارة القانونية"],
        remediationPlan: "تدقيق 100% من العقود القائمة لتحديث الملاحق الأمنية الناقصة",
        responsibleRole: "الإدارة القانونية وإدارة المشتريات",
        slaDays: 10
      },
      {
        id: "VENDOR-CTRL-04",
        code: "TPRM.INCIDENT.04",
        title: "إلزامية الإبلاغ الفوري عن الحوادث والاختراقات خلال 24 ساعة",
        domain: "إدارة الحوادث المشتركة",
        subDomain: "الإخطار بالثغرات والحوادث",
        standardClause: "NCA ECC-1:2024 2-6-3 / SAMA CSF",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "Tier 1 - حرج & Tier 2 - عالي",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "إلزام المورد تعاقدياً وإجرائياً بإشعار المنشأة كتابياً خلال 24 ساعة من رصد أي حادث سيبراني أو تسريب بيانات قد يؤثر على خدمات المنشأة.",
        requiredEvidence: ["بروتوكول تصعيد الحوادث المعتمد مع المورد", "سجل اختبار قنوات الاتصال الطارئة"],
        remediationPlan: "إجراء محاكاة سنوية لاختبار سرعة استجابة وإبلاغ الموردين الحرجين",
        responsibleRole: "مركز العمليات الأمنية SOC وفريق الاستجابة للحوادث",
        slaDays: 1
      },
      {
        id: "VENDOR-CTRL-05",
        code: "TPRM.AUDIT.05",
        title: "حق التدقيق الدوري والتفتيش الميداني (Right to Audit)",
        domain: "الرقابة والمراجعة",
        subDomain: "التدقيق الميداني والمستندي",
        standardClause: "NCA ECC-1:2024 2-6-5 / SAMA TPRM",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "Tier 1 - الموردون الحرجون",
        frequency: "سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "ممارسة حق المنشأة وفريق التدقيق في إجراء مراجعات ميدانية وفحص بيئة المورد وأنظمته أو مراجعة تقارير مدققي الطرف الثالث المستقلين SOC 2.",
        requiredEvidence: ["تقارير التدقيق السنوي على الموردين الحرجين", "تقارير SOC 2 Type II المدققة"],
        remediationPlan: "جدولة عمليات التدقيق الميداني السنوية للموردين المستضيفين لبيانات حساسة",
        responsibleRole: "إدارة التدقيق الداخلي وفريق أمن المعلومات",
        slaDays: 45
      },
      {
        id: "VENDOR-CTRL-06",
        code: "TPRM.PAM.06",
        title: "تقييد والتحكم في الوصول المميز للموردين (Vendor Privileged Access & PAM)",
        domain: "أمن الوصول التقني",
        subDomain: "إدارة حسابات الموردين",
        standardClause: "NCA ECC-1:2024 2-6-4 / SAMA CSF",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "كافة موردي الدعم الفني والتقنية",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "حظر فتح المنافذ الدائمة للموردين، وقصر الوصول على طلبات مسبقة وموافقات محددة بوقت مع فرض المصادقة المتعددة وتسجيل الجلسة عبر PAM.",
        requiredEvidence: ["سجلات جلسات PAM المسجلة للموردين", "سياسة الوصول المؤقت Just-in-Time"],
        remediationPlan: "أتمتة إنهاء جلسة المورد تلقائياً فور انتهاء مدة الصيانة المعتمدة",
        responsibleRole: "مهندس أمن الهوية PAM وفريق البنية التحتية",
        slaDays: 7
      },
      {
        id: "VENDOR-CTRL-07",
        code: "TPRM.CLOUD.07",
        title: "تقييم مقدمي الخدمات السحابية ومكان استضافة البيانات (Cloud & Data Residency)",
        domain: "الحوسبة السحابية",
        subDomain: "سيادة وتخزين البيانات",
        standardClause: "NCA CCC / SDAIA Data Residency Rules",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "مزودو الخدمات السحابية (CSPs)",
        frequency: "نصف سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "التحقق من حصول مزود السحابة على تصنيف هيئة الاتصالات والفضاء والتقنية CST واشتراط بقاء وتخزين البيانات الحساسة داخل النطاق الجغرافي للمملكة.",
        requiredEvidence: ["شهادة اعتماد مزود السحابة من CST", "وثيقة التواجد الجغرافي لخوادم البيانات في المملكة"],
        remediationPlan: "مراجعة عقود الخدمات السحابية للتأكد من عدم وجود نسخ احتياطية خارج المملكة",
        responsibleRole: "رئيس البنية السحابية ومسؤول الامتثال التنظيمي",
        slaDays: 30
      },
      {
        id: "VENDOR-CTRL-08",
        code: "TPRM.SUBCONTRACT.08",
        title: "حوكمة وتقييد التعاقد من الباطن (Subcontractor & 4th-Party Governance)",
        domain: "سلاسل الإمداد",
        subDomain: "الأطراف الرابعة وسلاسل التوريد",
        standardClause: "NIST SP 800-161 / SAMA TPRM",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "Tier 1 & Tier 2",
        frequency: "ربع سنوي",
        complianceStatus: "قيد التنفيذ والمتابعة ⚙️",
        maturityLevel: 3,
        description: "اشتراط الحصول على موافقة خطية مسبقة قبل قيام المورد بإسناد أي جزء من الأعمال لأطراف من الباطن وإلزام الطرف الرابع بنفس المعايير الأمنية.",
        requiredEvidence: ["سجل حصر مقاولي الباطن المعتمدين", "تعهدات الموردين الخطية بالامتثال"],
        remediationPlan: "إلزام الموردين بتحديث سجل أطراف الباطن دورياً كل 6 أشهر",
        responsibleRole: "إدارة المشتريات ومسؤول مخاطر سلاسل الإمداد",
        slaDays: 30
      },
      {
        id: "VENDOR-CTRL-09",
        code: "TPRM.BCP.09",
        title: "تقييم خطط استمرارية الأعمال والتعافي لدى الموردين الحرجين (Vendor BCP/DR)",
        domain: "المرونة والاستمرارية",
        subDomain: "استمرارية أعمال الطرف الثالث",
        standardClause: "ISO 22301 / NCA ECC 2-6",
        priority: "عالية ⚠️",
        targetAudienceOrTier: "Tier 1 - الموردون الحرجون",
        frequency: "سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "مراجعة نتائج اختبارات خطط التعافي من الكوارث (DRP) واستمرارية الأعمال لدى الموردين الحرجين لضمان الوفاء بأهداف RTO وRPO المنصوص عليها.",
        requiredEvidence: ["ملخص نتائج اختبارات BCP السنوية للمورد", "اتفاقيات مستوى الخدمة SLA المعتمدة"],
        remediationPlan: "إدراج اختبارات مشتركة لاستمرارية الخدمة مع الموردين الأساسيين سنوياً",
        responsibleRole: "مسؤول استمرارية الأعمال BCM ومدير المشتريات",
        slaDays: 45
      },
      {
        id: "VENDOR-CTRL-10",
        code: "TPRM.OFFBOARD.10",
        title: "إجراءات إنهاء التعاقد الآمن واسترداد ومحو البيانات (Secure Offboarding & Sanitization)",
        domain: "إنهاء التعاقد والخروج",
        subDomain: "استرداد الأصول ومحو البيانات",
        standardClause: "NCA ECC-1:2024 2-6-6 / PDPL Art. 18",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "كافة الموردين المنتهية عقودهم",
        frequency: "مستمر / فوري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "إلغاء فوري لكافة حسابات ومفاتيح وصول المورد فور انتهاء العقد، واسترداد كافة الأصول، وإلزام المورد بتقديم شهادة إتلاف ومحو البيانات الموثقة.",
        requiredEvidence: ["نموذج إخلاء طرف المورد المعتمد", "شهادة محو البيانات وإتلاف النسخ الموقعة"],
        remediationPlan: "أتمتة إغلاق حسابات الموردين في الدليل النشط Active Directory بناءً على تاريخ نهاية العقد",
        responsibleRole: "قسم المشتريات وفريق أمن وتقنية المعلومات",
        slaDays: 5
      },
      {
        id: "VENDOR-CTRL-11",
        code: "TPRM.SLA.11",
        title: "المراقبة اللحظية للأداء ومؤشرات مستوى الخدمة (SLA & Security Performance)",
        domain: "مراقبة الأداء",
        subDomain: "مؤشرات الخدمة والأمان",
        standardClause: "ISO 20000 / SAMA TPRM",
        priority: "متوسطة ⚙️",
        targetAudienceOrTier: "Tier 1 & Tier 2",
        frequency: "شهري",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 4,
        description: "متابعة أداء الموردين شهرياً مقارنة باتفاقيات مستوى الخدمة وتطبيق الجزاءات التعاقدية في حال تكرار القصور الأمني أو التأخير في حل الأعطال.",
        requiredEvidence: ["تقارير أداء الموردين ومؤشرات SLA الشهرية", "سجل احتساب الغرامات والخصومات"],
        remediationPlan: "ربط تقارير أداء الموردين بلوحة قيادة موحدة لإدارة المشتريات واللجنة التنفيذية",
        responsibleRole: "مدير علاقات الموردين وقسم المشتريات",
        slaDays: 15
      },
      {
        id: "VENDOR-CTRL-12",
        code: "TPRM.REPORT.12",
        title: "لوحة مؤشرات مخاطر الموردين وتقارير لجنة المخاطر والمراجعة",
        domain: "التقارير والحوكمة",
        subDomain: "تقارير اللجان القيادية",
        standardClause: "NCA ECC-1:2024 1-1-4 / SAMA Governance",
        priority: "حرجة 🔥",
        targetAudienceOrTier: "مجلس الإدارة ولجنة المخاطر",
        frequency: "ربع سنوي",
        complianceStatus: "مكتمل ومحقق ✓",
        maturityLevel: 5,
        description: "إصدار تقرير ربع سنوي شامل للجنة المخاطر يوضح توزيع الموردين حسب الحرجية، حالة الامتثال للفحص الأمني، والموردين مرتفعي الخطورة.",
        requiredEvidence: ["تقرير مخاطر الموردين الربع سنوي المعتمد", "عرض لجنة المخاطر والمراجعة"],
        remediationPlan: "تطوير لوحة متابعة فورية لمراقبة التهديدات السيبرانية لسلاسل الإمداد العالمية",
        responsibleRole: "مدير إدارة المخاطر CRO ومسؤول TPRM",
        slaDays: 30
      }
    ]
  }
];
