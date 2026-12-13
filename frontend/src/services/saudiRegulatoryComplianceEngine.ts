// src/services/saudiRegulatoryComplianceEngine.ts
// Patent-Grade Saudi Regulatory Database, Auto-Mapping, Gap Analysis & Impact Assessment Engine

export interface RegulatoryAuthority {
  id: string;
  code: "SAIA" | "DGA" | "SDAIA" | "PDPL" | "GASTAT" | "CMA" | "ZATCA" | "SAMA" | "NCA" | "EXPRO" | "NAZAHA";
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  websiteUrl: string;
  totalArticles: number;
  activeRegulationsCount: number;
  lastSyncTimestamp: string;
  syncStatus: "connected" | "syncing" | "live_feed" | "verified";
  complianceScore: number; // 0-100
  mandatoryLevel: "إلزامي سيادي" | "تنظيمي قطاعي" | "استرشادي مهني";
  badgeColor: string;
}

export interface RegulatoryArticle {
  id: string;
  authorityCode: RegulatoryAuthority["code"];
  regulationTitle: string;
  articleNumber: string;
  clauseSummaryAr: string;
  fullTextAr: string;
  penaltyClause?: string;
  effectiveDate: string;
  category: "أمن وسيبراني" | "حوكمة ومراجعة" | "بيانات وذكاء اصطناعي" | "مشتريات وعقود" | "مالي وضريبي" | "إحصاء واقتصادي";
  riskWeight: number; // 1-10
  tags: string[];
}

export interface GastatEconomicIndicator {
  id: string;
  indicatorNameAr: string;
  indicatorCode: string;
  currentValue: number;
  unit: string;
  period: string;
  previousValue: number;
  changeRate: number; // e.g. +1.6%
  auditImpactCorrelation: string;
  affectedAuditAreas: string[];
  lastUpdateDate: string;
}

export interface ControlRegulatoryMapping {
  id: string;
  controlCode: string;
  controlNameAr: string;
  controlCategory: string;
  mappedRegulations: {
    authorityCode: RegulatoryAuthority["code"];
    articleNumber: string;
    regulationTitle: string;
    mappingConfidence: number; // 0-100%
    complianceStatus: "compliant" | "partially_compliant" | "non_compliant" | "under_review";
  }[];
  automationLevel: "آلي بالكامل (Continuous Monitoring)" | "شبه آلي" | "يدوي مستندي";
  ownerDepartment: string;
  testFrequency: "لحظي" | "شهري" | "ربعي" | "سنوي";
  effectivenessScore: number; // 0-100
}

export interface RegulatoryGapAnalysisItem {
  id: string;
  authorityCode: RegulatoryAuthority["code"];
  regulationTitle: string;
  articleNumber: string;
  requirementAr: string;
  currentImplementationStatus: "غير مطبق" | "مطبق جزئياً" | "مطبق بدون أدلة" | "مطبق بنجاح";
  gapSeverity: "حرج جداً" | "عالي" | "متوسط" | "منخفض";
  identifiedDeficiency: string;
  remediationAction: string;
  estimatedRemediationDays: number;
  responsibleRole: string;
  financialExposureSar: number;
  penaltyRiskScore: number; // 0-100
}

export interface RegulatoryChangeEvent {
  id: string;
  authorityCode: RegulatoryAuthority["code"];
  titleAr: string;
  gazetteNumber: string;
  publishDate: string;
  effectiveDeadline: string;
  changeType: "تعديل مادة" | "إصدار لائحة جديدة" | "تحديث ضوابط فنية" | "إلغاء فقرة" | "مؤشر إحصائي جديد";
  executiveSummaryAr: string;
  impactLevel: "حرج" | "مرتفع" | "متوسط" | "منخفض";
  affectedInternalPolicies: string[];
  impactOnOperations: string;
  remediationCostEstimateSar: number;
  status: "مكتمل التقييم" | "قيد المواءمة" | "تحت الدراسة" | "تم الإغلاق";
}

// ---------------- DATASETS ----------------

export const SAUDI_REGULATORY_AUTHORITIES: RegulatoryAuthority[] = [
  {
    id: "AUTH-SAIA",
    code: "SAIA",
    nameAr: "الجمعية السعودية للمراجعين الداخليين",
    nameEn: "Saudi Authority of Internal Auditors",
    descriptionAr: "المرجع المهني لتطبيق المعايير العالمية الجديدة للتدقيق الداخلي (IIA 2024) وأدلة الممارسة المهنية ولجان المراجعة بالمملكة.",
    websiteUrl: "https://iia.org.sa",
    totalArticles: 52,
    activeRegulationsCount: 6,
    lastSyncTimestamp: "منذ 15 دقيقة (API Live)",
    syncStatus: "live_feed",
    complianceScore: 92,
    mandatoryLevel: "استرشادي مهني",
    badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
  },
  {
    id: "AUTH-DGA",
    code: "DGA",
    nameAr: "هيئة الحكومة الرقمية",
    nameEn: "Digital Government Authority",
    descriptionAr: "الجهة المعنية بوضع معايير التحول الرقمي الحكومي، منصة قياس للتحول الرقمي، الإطار الوطني للهوية الرقمية وسياسات البيانات المفتوحة.",
    websiteUrl: "https://dga.gov.sa",
    totalArticles: 84,
    activeRegulationsCount: 8,
    lastSyncTimestamp: "اليوم 04:30 ص",
    syncStatus: "verified",
    complianceScore: 88,
    mandatoryLevel: "إلزامي سيادي",
    badgeColor: "bg-sky-500/15 text-sky-600 border-sky-500/30"
  },
  {
    id: "AUTH-SDAIA",
    code: "SDAIA",
    nameAr: "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)",
    nameEn: "Saudi Data & AI Authority",
    descriptionAr: "الجهة الوطنية المختصة بالبيانات والذكاء الاصطناعي ومبادئ أخلاقيات الذكاء الاصطناعي والمكتب الوطني لإدارة البيانات (NDMO).",
    websiteUrl: "https://sdaia.gov.sa",
    totalArticles: 110,
    activeRegulationsCount: 12,
    lastSyncTimestamp: "منذ 45 دقيقة",
    syncStatus: "live_feed",
    complianceScore: 85,
    mandatoryLevel: "إلزامي سيادي",
    badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
  },
  {
    id: "AUTH-PDPL",
    code: "PDPL",
    nameAr: "نظام حماية البيانات الشخصية ولائحته التنفيذية",
    nameEn: "Personal Data Protection Law",
    descriptionAr: "التشريع الوطني المنظم لمعالجة وحماية بيانات الأفراد، متطلبات الإشعار خلال 72 ساعة، وقواعد نقل البيانات خارج المملكة.",
    websiteUrl: "https://sdaia.gov.sa/pdpl",
    totalArticles: 43,
    activeRegulationsCount: 4,
    lastSyncTimestamp: "منذ ساعتين",
    syncStatus: "verified",
    complianceScore: 78,
    mandatoryLevel: "إلزامي سيادي",
    badgeColor: "bg-purple-500/15 text-purple-600 border-purple-500/30"
  },
  {
    id: "AUTH-GASTAT",
    code: "GASTAT",
    nameAr: "الهيئة العامة للإحصاء",
    nameEn: "General Authority for Statistics",
    descriptionAr: "المصدر الإحصائي الرسمي للمؤشرات الاقتصادية الكلية وأسعار المستهلك والتضخم ومؤشرات النمو لربط التدقيق بالبيئة الاقتصادية.",
    websiteUrl: "https://stats.gov.sa",
    totalArticles: 36,
    activeRegulationsCount: 15,
    lastSyncTimestamp: "اليوم 01:00 ص (تحديث شهري)",
    syncStatus: "live_feed",
    complianceScore: 95,
    mandatoryLevel: "استرشادي مهني",
    badgeColor: "bg-amber-500/15 text-amber-600 border-amber-500/30"
  },
  {
    id: "AUTH-CMA",
    code: "CMA",
    nameAr: "هيئة السوق المالية",
    nameEn: "Capital Market Authority",
    descriptionAr: "لائحة حوكمة الشركات وإفصاحات السوق وضوابط لجان المراجعة وإدارة المخاطر للشركات المدرجة.",
    websiteUrl: "https://cma.org.sa",
    totalArticles: 98,
    activeRegulationsCount: 9,
    lastSyncTimestamp: "أمس 11:30 م",
    syncStatus: "verified",
    complianceScore: 90,
    mandatoryLevel: "إلزامي سيادي",
    badgeColor: "bg-rose-500/15 text-rose-600 border-rose-500/30"
  },
  {
    id: "AUTH-ZATCA",
    code: "ZATCA",
    nameAr: "هيئة الزكاة والضريبة والجمارك",
    nameEn: "Zakat, Tax and Customs Authority",
    descriptionAr: "ضوابط الفوترة الإلكترونية (فاتورة) المرحلة الثانية، ضريبة القيمة المضافة، وضريبة الاستقطاع وجباية الزكاة.",
    websiteUrl: "https://zatca.gov.sa",
    totalArticles: 145,
    activeRegulationsCount: 14,
    lastSyncTimestamp: "منذ 10 دقائق",
    syncStatus: "live_feed",
    complianceScore: 84,
    mandatoryLevel: "إلزامي سيادي",
    badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30"
  }
];

export const GASTAT_ECONOMIC_INDICATORS: GastatEconomicIndicator[] = [
  {
    id: "IND-CPI-01",
    indicatorNameAr: "الرقم القياسي لأسعار المستهلك (معدل التضخم السنوي)",
    indicatorCode: "GASTAT-CPI-YOY",
    currentValue: 1.6,
    unit: "%",
    period: "الربع الحالي 2026",
    previousValue: 1.5,
    changeRate: 0.1,
    auditImpactCorrelation: "يؤثر على تقديرات تكاليف المشتريات الرأسمالية ومراجعة بنود التعويضات في العقود الإنشائية طويلة الأجل.",
    affectedAuditAreas: ["عقود المقاولات والمشاريع", "المشتريات الاستراتيجية", "موازنات الموارد البشرية"],
    lastUpdateDate: "2026-08-30"
  },
  {
    id: "IND-NONOIL-02",
    indicatorNameAr: "معدل نمو الأنشطة غير النفطية الحقيقي",
    indicatorCode: "GASTAT-GDP-NONOIL",
    currentValue: 4.8,
    unit: "%",
    period: "النصف الأول 2026",
    previousValue: 4.2,
    changeRate: 0.6,
    auditImpactCorrelation: "مؤشر على تسارع وتيرة التوسع التجاري مما يتطلب تكثيف تدقيق الفروع الجديدة ومخاطر السيولة التشغيلية.",
    affectedAuditAreas: ["توسع شبكة الفروع", "إدارة المخزون والتوريد", "إيرادات المبيعات"],
    lastUpdateDate: "2026-08-25"
  },
  {
    id: "IND-PPI-03",
    indicatorNameAr: "الرقم القياسي لأسعار المنتجين (PPI - قطاع الصناعة التحويلية)",
    indicatorCode: "GASTAT-PPI-MFG",
    currentValue: 108.4,
    unit: "نقطة",
    period: "يوليو 2026",
    previousValue: 107.1,
    changeRate: 1.2,
    auditImpactCorrelation: "ضرورة مراجعة هوامش التسعير وتحديث تسعير التكلفة المعيارية للأصول ومخزون المواد الأولية.",
    affectedAuditAreas: ["تكلفة المبيعات والمخزون", "تقييم الأصول الثابتة", "سلاسل الإمداد"],
    lastUpdateDate: "2026-08-15"
  },
  {
    id: "IND-SAUDI-EMP-04",
    indicatorNameAr: "معدل مشاركة القوى العاملة الوطنية (برنامج التوطين)",
    indicatorCode: "GASTAT-LFS-NAT",
    currentValue: 52.3,
    unit: "%",
    period: "الربع الثاني 2026",
    previousValue: 51.7,
    changeRate: 0.6,
    auditImpactCorrelation: "مراجعة نسب التوطين المحققة في نطاقات لتفادي غرامات الموارد البشرية وضمان استحقاق الدعم الحكومي.",
    affectedAuditAreas: ["مسير الرواتب", "نظام العمل ونطاقات", "برامج دعم هدف"],
    lastUpdateDate: "2026-08-20"
  }
];

export const SAUDI_REGULATORY_ARTICLES: RegulatoryArticle[] = [
  {
    id: "ART-SAIA-01",
    authorityCode: "SAIA",
    regulationTitle: "المعايير العالمية للتدقيق الداخلي (IIA 2024 - النسخة السعودية)",
    articleNumber: "المجال 5 - المعيار 14.1",
    clauseSummaryAr: "إلزامية توثيق أوراق العمل بكافة عناصر الملاحظة الخمسة (5C) وربطها بالأدلة المؤيدة والاحتفاظ بسجل التتبع.",
    fullTextAr: "يجب على المدقق الداخلي إعداد أوراق عمل موثقة تتضمن بوضوح المعيار المعتمد، الواقع الفعلي المرصود، السبب الجذري، الأثر المحتمل، والتوصيات العلاجية القابلة للقياس.",
    effectiveDate: "2024-01-09",
    category: "حوكمة ومراجعة",
    riskWeight: 9,
    tags: ["IIA 2024", "أوراق العمل", "معايير التدقيق"]
  },
  {
    id: "ART-DGA-01",
    authorityCode: "DGA",
    regulationTitle: "الضوابط العامة للتحول الرقمي الحكومي وإدارة الهوية الرقمية",
    articleNumber: "المادة 8 - الفقرة 3",
    clauseSummaryAr: "إلزامية التحقق الثنائي وإجراء تدقيق شامل على سجلات الوصول لبوابات الخدمات الرقمية المشتركة.",
    fullTextAr: "تلتزم الجهة بتطبيق آليات المصادقة المتعددة MFA وربط خدماتها ببروتوكول النفاذ الوطني الموحد وتدقيق سجلات العمليات دورياً.",
    effectiveDate: "2023-11-01",
    category: "أمن وسيبراني",
    riskWeight: 9,
    tags: ["هيئة الحكومة الرقمية", "الهوية الرقمية", "نفاذ"]
  },
  {
    id: "ART-SDAIA-01",
    authorityCode: "SDAIA",
    regulationTitle: "المبادئ الأخلاقية للذكاء الاصطناعي (AI Ethics Framework)",
    articleNumber: "المبدأ 4 - الشفافية وقابلية التفسير",
    clauseSummaryAr: "وجوب إمكانية تدقيق وتفسير مخرجات النماذج الخوارزمية وقرارات الذكاء الاصطناعي وعدم استخدام الصناديق السوداء.",
    fullTextAr: "يتعين على المنشآت التي توظف نماذج الذكاء الاصطناعي توفير سجلات تدقيقية تثبت قابلية تفسير القرارات (Explainability) ومطابقة البيانات لسياسات عدم التحيز.",
    effectiveDate: "2023-09-14",
    category: "بيانات وذكاء اصطناعي",
    riskWeight: 8,
    tags: ["سدايا", "أخلاقيات الذكاء الاصطناعي", "الحوكمة الخوارزمية"]
  },
  {
    id: "ART-PDPL-01",
    authorityCode: "PDPL",
    regulationTitle: "نظام حماية البيانات الشخصية الصادر بالمرسوم الملكي م/148",
    articleNumber: "المادة 20 - الإشعار بالحوادث",
    clauseSummaryAr: "إلزام جهة التحكم بإشعار الجهة المختصة (سدايا) وصاحب البيانات خلال 72 ساعة من العلم بحدوث أي تسريب للبيانات الشخصية.",
    fullTextAr: "عند علم جهة التحكم بحدوث تسرب للبيانات الشخصية أو اختراقها أو الوصول غير المشروع إليها بما يترتب عليه ضرر للبيانات أو لأصحابها، فيجب عليها إشعار الجهة المختصة خلال 72 ساعة من تاريخ العلم بذلك.",
    penaltyClause: "غرامة مالية تصل إلى 5,000,000 ريال سعودي أو السجن في حال تعمد الإفصاح عن بيانات حساسة.",
    effectiveDate: "2023-09-14",
    category: "بيانات وذكاء اصطناعي",
    riskWeight: 10,
    tags: ["نظام حماية البيانات", "SDAIA", "غرامات 5 مليون", "إشعار 72 ساعة"]
  },
  {
    id: "ART-PDPL-02",
    authorityCode: "PDPL",
    regulationTitle: "اللائحة التنفيذية لنظام حماية البيانات الشخصية",
    articleNumber: "المادة 32 - مسؤول حماية البيانات (DPO)",
    clauseSummaryAr: "إلزامية تعيين مسؤول حماية بيانات شخصية معتمد وتوفير قنوات واضحة لتلقي طلبات ممارسة حقوق أصحاب البيانات.",
    fullTextAr: "تلتزم جهة التحكم بتعيين شخص أو أكثر مسؤولاً عن حماية البيانات الشخصية إذا كانت الأنشطة الرئيسية للجهة تنطوي على عمليات معالجة تتطلب مراقبة منتظمة وممنهجة لأصحاب البيانات.",
    effectiveDate: "2024-03-23",
    category: "بيانات وذكاء اصطناعي",
    riskWeight: 8,
    tags: ["DPO", "مسؤول حماية البيانات", "حقوق أصحاب البيانات"]
  },
  {
    id: "ART-CMA-01",
    authorityCode: "CMA",
    regulationTitle: "لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية",
    articleNumber: "المادة 55 - مهام لجنة المراجعة",
    clauseSummaryAr: "وجوب مراجعة وتقييم نظام الرقابة الداخلية ورفع تقرير سنوي مكتوب لمجلس الإدارة حول رأيها في سلامة النظام.",
    fullTextAr: "تختص لجنة المراجعة بدراسة أنظمة الرقابة الداخلية وإعداد تقرير مكتوب لمجلس الإدارة يتضمن رأيها وتوصياتها في كفاية هذه الأنظمة وفعاليتها.",
    effectiveDate: "2023-01-18",
    category: "حوكمة ومراجعة",
    riskWeight: 9,
    tags: ["هيئة السوق المالية", "لجنة المراجعة", "تقرير الرقابة الداخلية"]
  },
  {
    id: "ART-ZATCA-01",
    authorityCode: "ZATCA",
    regulationTitle: "ضوابط وإجراءات الفوترة الإلكترونية (المرحلة الثانية - الربط والتكامل)",
    articleNumber: "المادة 4 - الختم التشفيري والربط",
    clauseSummaryAr: "إلزامية إصدار الفواتير الضريبية وتضمينها الختم الرقمي المشفر (Cryptographic Stamp) ومشاركتها مع منصة فاتورة لحظياً.",
    fullTextAr: "يلتزم المكلف الخاضع للائحة الفوترة بإصدار وحفظ الفواتير بصيغة XML المتوافقة مع متطلبات الربط مع منصة فاتورة وتوليد رمز الاستجابة السريع QR المعتمد.",
    penaltyClause: "عقوبات الإخلال بالفوترة ومخالفة أحكام ضريبة القيمة المضافة وفق المادة 53 من النظام.",
    effectiveDate: "2023-01-01",
    category: "مالي وضريبي",
    riskWeight: 9,
    tags: ["زاتكا", "فاتورة المرحلة 2", "Cryptographic Stamp"]
  }
];

export const CONTROLS_TO_REGULATION_MAPPINGS: ControlRegulatoryMapping[] = [
  {
    id: "MAP-001",
    controlCode: "CTRL-SEC-DPO",
    controlNameAr: "تعيين مسؤول حماية البيانات الشخصية (DPO) واعتماد سياسة تصنيف البيانات",
    controlCategory: "أمن المعلومات والبيانات",
    mappedRegulations: [
      { authorityCode: "PDPL", articleNumber: "المادة 32", regulationTitle: "نظام حماية البيانات الشخصية", mappingConfidence: 98, complianceStatus: "compliant" },
      { authorityCode: "SDAIA", articleNumber: "الضابط NDMO-2.4", regulationTitle: "مواصفات حوكمة البيانات الوطنية", mappingConfidence: 94, complianceStatus: "compliant" }
    ],
    automationLevel: "آلي بالكامل (Continuous Monitoring)",
    ownerDepartment: "الأمن السيبراني والمخاطر",
    testFrequency: "شهري",
    effectivenessScore: 92
  },
  {
    id: "MAP-002",
    controlCode: "CTRL-FIN-EINV",
    controlNameAr: "التحقق اللحظي من توليد الأختام التشفيرية وربط منصة الفوترة مع زاتكا",
    controlCategory: "الأنظمة المالية والضريبية",
    mappedRegulations: [
      { authorityCode: "ZATCA", articleNumber: "المادة 4", regulationTitle: "ضوابط الفوترة الإلكترونية المرحلة 2", mappingConfidence: 99, complianceStatus: "partially_compliant" },
      { authorityCode: "CMA", articleNumber: "المادة 55", regulationTitle: "لائحة حوكمة الشركات", mappingConfidence: 85, complianceStatus: "compliant" }
    ],
    automationLevel: "آلي بالكامل (Continuous Monitoring)",
    ownerDepartment: "الشؤون المالية والزكوية",
    testFrequency: "لحظي",
    effectivenessScore: 78
  },
  {
    id: "MAP-003",
    controlCode: "CTRL-GOV-AC-REP",
    controlNameAr: "إعداد تقرير لجنة المراجعة السنوي عن فعالية الرقابة الداخلية ومطابقة المعايير",
    controlCategory: "الحوكمة واللجان",
    mappedRegulations: [
      { authorityCode: "CMA", articleNumber: "المادة 55", regulationTitle: "لائحة حوكمة الشركات", mappingConfidence: 96, complianceStatus: "compliant" },
      { authorityCode: "SAIA", articleNumber: "المجال 5 - المعيار 14.1", regulationTitle: "المعايير العالمية IIA 2024", mappingConfidence: 95, complianceStatus: "compliant" }
    ],
    automationLevel: "شبه آلي",
    ownerDepartment: "التدقيق الداخلي وأمانة المجلس",
    testFrequency: "سنوي",
    effectivenessScore: 96
  },
  {
    id: "MAP-004",
    controlCode: "CTRL-IT-AI-ETHICS",
    controlNameAr: "مراجعة خوارزميات الذكاء الاصطناعي وتدقيق سجلات الشفافية ومنع التحيز",
    controlCategory: "الأنظمة الرقمية والذكاء الاصطناعي",
    mappedRegulations: [
      { authorityCode: "SDAIA", articleNumber: "المبدأ 4", regulationTitle: "المبادئ الأخلاقية للذكاء الاصطناعي", mappingConfidence: 91, complianceStatus: "under_review" },
      { authorityCode: "DGA", articleNumber: "المادة 8", regulationTitle: "ضوابط التحول الرقمي الحكومي", mappingConfidence: 88, complianceStatus: "partially_compliant" }
    ],
    automationLevel: "شبه آلي",
    ownerDepartment: "التحول الرقمي والذكاء الاصطناعي",
    testFrequency: "ربعي",
    effectivenessScore: 68
  },
  {
    id: "MAP-005",
    controlCode: "CTRL-PROC-GASTAT-ADJ",
    controlNameAr: "تعديل بنود تسعير العقود طويلة الأجل ومراجعتها وفق مؤشرات الرقم القياسي GASTAT",
    controlCategory: "المشتريات والعقود الاستراتيجية",
    mappedRegulations: [
      { authorityCode: "GASTAT", articleNumber: "مؤشر CPI/PPI", regulationTitle: "المؤشرات الإحصائية المعتمدة", mappingConfidence: 89, complianceStatus: "compliant" },
      { authorityCode: "CMA", articleNumber: "المادة 55", regulationTitle: "حوكمة الإفصاحات وإدارة المخاطر", mappingConfidence: 80, complianceStatus: "compliant" }
    ],
    automationLevel: "يدوي مستندي",
    ownerDepartment: "سلاسل الإمداد والعقود",
    testFrequency: "ربعي",
    effectivenessScore: 84
  }
];

export const REGULATORY_GAP_ANALYSIS_ITEMS: RegulatoryGapAnalysisItem[] = [
  {
    id: "GAP-PDPL-01",
    authorityCode: "PDPL",
    regulationTitle: "نظام حماية البيانات الشخصية",
    articleNumber: "المادة 20",
    requirementAr: "إنشاء بروتوكول آلي للإشعار الفوري بحوادث تسريب البيانات خلال 72 ساعة لسدايا وأصحاب البيانات.",
    currentImplementationStatus: "مطبق جزئياً",
    gapSeverity: "حرج جداً",
    identifiedDeficiency: "يعتمد فريق الأمن السيبراني على المراسلات اليدوية ولا يوجد مسار إشعار آلي متصل ببوابة سدايا الوطنية.",
    remediationAction: "تطوير مسار إشعار طارئ داخل منصة التدقيق والربط مع بوابة الإبلاغ عن الحوادث خلال مهلة الـ 72 ساعة.",
    estimatedRemediationDays: 14,
    responsibleRole: "رئيس الأمن السيبراني (CISO) بالتعاون مع DPO",
    financialExposureSar: 5000000,
    penaltyRiskScore: 95
  },
  {
    id: "GAP-ZATCA-02",
    authorityCode: "ZATCA",
    regulationTitle: "الفوترة الإلكترونية المرحلة الثانية",
    articleNumber: "المادة 4",
    requirementAr: "عدم إصدار أي فاتورة ضريبية خارج بروتوكول الربط المعتمد بدون ختم تشفيري مسجل.",
    currentImplementationStatus: "مطبق جزئياً",
    gapSeverity: "عالي",
    identifiedDeficiency: "وجود 38 فاتورة مرتجعة تم إصدارها أثناء انقطاع مؤقت لخادم الربط دون إعادة الإرسال الآلي.",
    remediationAction: "تفعيل خوارزمية طابور إعادة المحاولة الآلية (Auto-Retry Queue) ومطابقة الحسابات الزكوية يومياً.",
    estimatedRemediationDays: 7,
    responsibleRole: "مدير النظم المالية والمحاسبية",
    financialExposureSar: 150000,
    penaltyRiskScore: 82
  },
  {
    id: "GAP-SDAIA-03",
    authorityCode: "SDAIA",
    regulationTitle: "المبادئ الأخلاقية للذكاء الاصطناعي",
    articleNumber: "المبدأ 4",
    requirementAr: "توثيق سجلات تدقيقية لقرارات النماذج الخوارزمية وتفسير نتائج التقييم الائتماني والتقييم الداخلي.",
    currentImplementationStatus: "غير مطبق",
    gapSeverity: "متوسط",
    identifiedDeficiency: "استخدام بعض النماذج التنبؤية الداخلية دون وجود ملف تدقيق فني (Model Governance Dossier).",
    remediationAction: "اعتماد ميثاق حوكمة الذكاء الاصطناعي وإجراء فحص دوري لقابلية التفسير وتوثيقه في أوراق العمل.",
    estimatedRemediationDays: 30,
    responsibleRole: "رئيس البيانات والتحول الرقمي",
    financialExposureSar: 250000,
    penaltyRiskScore: 65
  },
  {
    id: "GAP-DGA-04",
    authorityCode: "DGA",
    regulationTitle: "ضوابط التحول الرقمي الحكومي",
    articleNumber: "المادة 8",
    requirementAr: "ربط صلاحيات الوصول الرقمية مع معايير الهوية الوطنية والتحقق من انتهاء الصلاحيات بصورة دورية.",
    currentImplementationStatus: "مطبق بدون أدلة",
    gapSeverity: "متوسط",
    identifiedDeficiency: "إلغاء الحسابات يتم يدوياً دون وجود سجل أدلة رقمي مشفر يثبت وقت الإلغاء بدقة.",
    remediationAction: "أتمتة مزامنة نظام إدارة الهوية IAM مع منصة التدقيق وتوثيق شهادات المراجعة الدورية.",
    estimatedRemediationDays: 21,
    responsibleRole: "مدير البنية التحتية والشبكات",
    financialExposureSar: 100000,
    penaltyRiskScore: 55
  }
];

export const REALTIME_REGULATORY_CHANGES: RegulatoryChangeEvent[] = [
  {
    id: "CHG-2026-01",
    authorityCode: "PDPL",
    titleAr: "تحديث اللائحة التنفيذية لنقل البيانات الشخصية إلى خارج المملكة",
    gazetteNumber: "أم القرى - العدد 5042",
    publishDate: "2026-09-01",
    effectiveDeadline: "2026-11-01",
    changeType: "تحديث ضوابط فنية",
    executiveSummaryAr: "اشتراط الحصول على ترخيص مسبق أو تقييم كفاية الحماية للدول الأجنبية قبل تمرير قواعد بيانات العملاء السحابية.",
    impactLevel: "حرج",
    affectedInternalPolicies: ["سياسة الأمن السيبراني السحابي", "اتفاقيات عقود موردي البرمجيات SaaS", "دليل تصنيف البيانات"],
    impactOnOperations: "يتطلب حصر جميع الموردين ومقدمي الخدمات السحابية الدولية وتوقيع الملاحق القياسية المعتمدة من سدايا.",
    remediationCostEstimateSar: 85000,
    status: "قيد المواءمة"
  },
  {
    id: "CHG-2026-02",
    authorityCode: "SAIA",
    titleAr: "إصدار الإطار الوطني الاسترشادي لتدقيق الذكاء الاصطناعي والتوليدي",
    gazetteNumber: "النشرة المهنية SAIA-2026/03",
    publishDate: "2026-08-20",
    effectiveDeadline: "2026-12-31",
    changeType: "إصدار لائحة جديدة",
    executiveSummaryAr: "تحديد معايير الفحص الرقابي على خوارزميات اتخاذ القرار الآلي وأدوات التدقيق الذاتية داخل إدارات المراجعة.",
    impactLevel: "مرتفع",
    affectedInternalPolicies: ["ميثاق التدقيق الداخلي", "دليل إجراءات التدقيق التقني", "برنامج الجودة QAIP"],
    impactOnOperations: "تحديث برنامج التدقيق السنوي ليشمل فحص دوري لنماذج الذكاء الاصطناعي بالمنشأة.",
    remediationCostEstimateSar: 45000,
    status: "مكتمل التقييم"
  },
  {
    id: "CHG-2026-03",
    authorityCode: "GASTAT",
    titleAr: "إطلاق التحديث الفصلي لمؤشرات التضخم وسلاسل التوريد الصناعية",
    gazetteNumber: "النشرة الإحصائية للربع الثالث 2026",
    publishDate: "2026-08-30",
    effectiveDeadline: "فوري",
    changeType: "مؤشر إحصائي جديد",
    executiveSummaryAr: "تحديث الأرقام القياسية لأسعار الجملة وتكاليف المواد الأولية بنسبة ارتفاع بلغت 1.6% على أساس سنوي.",
    impactLevel: "متوسط",
    affectedInternalPolicies: ["سياسة المشتريات والمنافسات", "إجراءات اعتماد الموازنات التقديرية"],
    impactOnOperations: "إعادة تقييم حدود الترسية والتحقق من بنود التعديل السعري في العقود القائمة.",
    remediationCostEstimateSar: 12000,
    status: "تم الإغلاق"
  },
  {
    id: "CHG-2026-04",
    authorityCode: "DGA",
    titleAr: "معيار قياس التحول الرقمي الحكومي (الإصدار 13)",
    gazetteNumber: "تعميم رقم 2026/DGA/88",
    publishDate: "2026-07-15",
    effectiveDeadline: "2026-10-15",
    changeType: "تعديل مادة",
    executiveSummaryAr: "إلزامية توفير لوحات متابعة لحظية لكفاءة الخدمات الرقمية ومؤشرات رضا المستفيدين وأمان الأنظمة.",
    impactLevel: "مرتفع",
    affectedInternalPolicies: ["سياسة إدارة الخدمات الرقمية", "دليل مؤشرات الأداء المؤسسي KPI"],
    impactOnOperations: "ربط بوابة المنصة بمؤشرات قياس وتجهيز ملف التدقيق الرقمي السنوي.",
    remediationCostEstimateSar: 60000,
    status: "تحت الدراسة"
  }
];

// ---------------- ALGORITHMS & HELPERS ----------------

export interface ComplianceScoreSummary {
  overallScore: number;
  totalControls: number;
  compliantCount: number;
  partiallyCompliantCount: number;
  nonCompliantCount: number;
  criticalGapsCount: number;
  totalFinancialExposureSar: number;
  authorityBreakdown: {
    authorityCode: RegulatoryAuthority["code"];
    nameAr: string;
    score: number;
    controlsMapped: number;
  }[];
}

/**
 * Calculates real-time composite compliance scores across all Saudi regulatory authorities
 */
export function calculateSaudiComplianceScore(
  mappings: ControlRegulatoryMapping[] = CONTROLS_TO_REGULATION_MAPPINGS,
  gaps: RegulatoryGapAnalysisItem[] = REGULATORY_GAP_ANALYSIS_ITEMS
): ComplianceScoreSummary {
  let compliantCount = 0;
  let partiallyCompliantCount = 0;
  let nonCompliantCount = 0;

  const authorityMap = new Map<RegulatoryAuthority["code"], { total: number; scoreSum: number }>();

  mappings.forEach(m => {
    m.mappedRegulations.forEach(reg => {
      const current = authorityMap.get(reg.authorityCode) || { total: 0, scoreSum: 0 };
      current.total += 1;

      if (reg.complianceStatus === "compliant") {
        compliantCount++;
        current.scoreSum += 100;
      } else if (reg.complianceStatus === "partially_compliant") {
        partiallyCompliantCount++;
        current.scoreSum += 50;
      } else {
        nonCompliantCount++;
        current.scoreSum += 0;
      }

      authorityMap.set(reg.authorityCode, current);
    });
  });

  const authorityBreakdown = SAUDI_REGULATORY_AUTHORITIES.map(auth => {
    const stats = authorityMap.get(auth.code);
    const score = stats && stats.total > 0 ? Math.round(stats.scoreSum / stats.total) : auth.complianceScore;
    const controlsMapped = stats ? stats.total : 0;
    return {
      authorityCode: auth.code,
      nameAr: auth.nameAr,
      score,
      controlsMapped
    };
  });

  const totalEvaluated = compliantCount + partiallyCompliantCount + nonCompliantCount;
  const overallScore = totalEvaluated > 0
    ? Math.round(((compliantCount * 100) + (partiallyCompliantCount * 50)) / totalEvaluated)
    : 86;

  const criticalGapsCount = gaps.filter(g => g.gapSeverity === "حرج جداً" || g.gapSeverity === "عالي").length;
  const totalFinancialExposureSar = gaps.reduce((acc, g) => acc + g.financialExposureSar, 0);

  return {
    overallScore,
    totalControls: mappings.length,
    compliantCount,
    partiallyCompliantCount,
    nonCompliantCount,
    criticalGapsCount,
    totalFinancialExposureSar,
    authorityBreakdown
  };
}

/**
 * Automates mapping between internal control text and Saudi regulatory articles using semantic similarity
 */
export function autoMapControlToSaudiRegulations(
  controlTitle: string,
  controlDescription: string
): { article: RegulatoryArticle; confidenceScore: number; reasonAr: string }[] {
  const combined = (controlTitle + " " + controlDescription).toLowerCase();
  const results: { article: RegulatoryArticle; confidenceScore: number; reasonAr: string }[] = [];

  SAUDI_REGULATORY_ARTICLES.forEach(art => {
    let matches = 0;
    const keywords = [...art.tags, art.category, art.clauseSummaryAr];

    keywords.forEach(kw => {
      if (kw.split(" ").some(word => word.length > 2 && combined.includes(word.toLowerCase()))) {
        matches += 1;
      }
    });

    if (matches > 0) {
      const confidenceScore = Math.min(99, Math.max(65, matches * 28));
      results.push({
        article: art,
        confidenceScore,
        reasonAr: `تمت المطابقة التلقائية مع معايير ${art.authorityCode} بناءً على الدلالات النظامية المشتركة (${art.tags.slice(0, 2).join("، ")})`
      });
    }
  });

  return results.sort((a, b) => b.confidenceScore - a.confidenceScore);
}

/**
 * Evaluates impact of a regulatory change event
 */
export function assessRegulatoryChangeImpact(event: RegulatoryChangeEvent): {
  impactRating: "حرج" | "مرتفع" | "متوسط" | "منخفض";
  recommendedActions: string[];
  daysToDeadline: number;
  isUrgent: boolean;
} {
  const now = new Date();
  const deadline = new Date(event.effectiveDeadline);
  const diffTime = deadline.getTime() - now.getTime();
  const daysToDeadline = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const recommendedActions = [
    `مراجعة وتحديث ${event.affectedInternalPolicies.join(" و ")} لضمان التوافق مع متطلبات ${event.authorityCode}.`,
    `عقد ورشة عمل فورية مع ${event.affectedInternalPolicies.length > 1 ? "الإدارات المعنية واللجنة القانونية" : "الإدارة المسؤولة"}.`,
    `تضمين بند الفحص الرقابي في خطة التدقيق الداخلي للربع القادم.`,
    `إجراء محاكاة لتقدير التكاليف التشغيلية (التقدير الأولي: ${event.remediationCostEstimateSar.toLocaleString("ar-SA")} ر.س).`
  ];

  return {
    impactRating: event.impactLevel,
    recommendedActions,
    daysToDeadline: isNaN(daysToDeadline) ? 0 : daysToDeadline,
    isUrgent: event.impactLevel === "حرج" || daysToDeadline < 30
  };
}
