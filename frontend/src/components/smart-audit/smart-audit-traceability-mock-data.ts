import {
  AuditRiskFactorDefinition,
  AuditRiskFactorKey,
  AuditableEntityRiskAssessment,
  TraceabilityChainLink,
} from "./smart-audit-types";
import { INITIAL_ENTERPRISE_RISKS } from "./smart-audit-risk-mock-data";

// ==========================================
// 1. THE 15 AUDIT RISK ASSESSMENT FACTORS
// 15 معياراً مهنياً مع الأوزان ومصادر المعلومات ومبررات التقييم
// ==========================================
export const DEFAULT_AUDIT_RISK_FACTORS: AuditRiskFactorDefinition[] = [
  {
    key: "STRATEGIC_IMPORTANCE",
    number: 1,
    nameAr: "الأهمية الاستراتيجية",
    nameEn: "Strategic Importance & Alignment",
    category: "STRATEGIC",
    categoryAr: "استراتيجي وحوكمة",
    defaultWeight: 10,
    dataSource: "الخطة الاستراتيجية المعتمدة من مجلس الإدارة وبطاقة الأداء المتوازن (BSC)",
    description: "مدى ارتباط الوحدة بالأهداف الاستراتيجية العليا للمؤسسة ومبادرات الرؤية ومؤشرات الأداء الحرجة.",
    scoringGuide: {
      score1: "نشاط مساند أو غير مرتبط مباشرة بالمستهدفات الاستراتيجية الكبرى للمؤسسة.",
      score3: "نشاط تشغيلي يدعم أحد الأهداف الاستراتيجية الأساسية بشكل غير مباشر.",
      score5: "نشاط جوهري حاسم يمثل ركيزة استراتيجية للنمو أو التحول المؤسسي.",
    },
  },
  {
    key: "FINANCIAL_MATERIALITY",
    number: 2,
    nameAr: "الأثر المالي والأهمية النسبية",
    nameEn: "Financial Materiality & Exposure",
    category: "FINANCIAL",
    categoryAr: "مالي وموازنة",
    defaultWeight: 12,
    dataSource: "القوائم المالية المدققة وميزانية النفقات الرأسمالية (Capex/Opex) وسجلات ERP",
    description: "حجم التدفقات النقدية أو الأصول المدارة أو الإيرادات والمصروفات المعرضة للخسارة.",
    scoringGuide: {
      score1: "حجم مالي طفيف يقل عن 500 ألف ريال ولا يشكل خطراً جوهرياً على الميزانية.",
      score3: "حجم مالي متوسط يتراوح بين 2 إلى 10 ملايين ريال.",
      score5: "حجم مالي ضخم يتجاوز 50 مليون ريال أو يمس الأصول الرأسمالية الحيوية.",
    },
  },
  {
    key: "OPERATIONAL_COMPLEXITY",
    number: 3,
    nameAr: "التعقيد التشغيلي",
    nameEn: "Operational Complexity",
    category: "OPERATIONAL",
    categoryAr: "تشغيلي وعمليات",
    defaultWeight: 7,
    dataSource: "خرائط تدفق العمليات (BPMN) ودليل السياسات وسجلات التكامل التقني",
    description: "تعدد الأطراف المشاركة، تداخل العمليات، الاعتماد على أطراف ثالثة، أو الحسابات المعقدة.",
    scoringGuide: {
      score1: "عملية روتينية خطية واضحة وموثقة تنفذ بالكامل داخل إدارة واحدة.",
      score3: "عملية متعددة الخطوات تشترك فيها إدارتان وتتطلب مطابقة يدوية جزئية.",
      score5: "عمليات بالغة التعقيد تمتد عبر الفروع والشركات التابعة وأنظمة خارجية متعددة.",
    },
  },
  {
    key: "TRANSACTION_VOLUME",
    number: 4,
    nameAr: "حجم المعاملات والسيولة",
    nameEn: "Transaction Volume & Velocity",
    category: "OPERATIONAL",
    categoryAr: "تشغيلي وعمليات",
    defaultWeight: 7,
    dataSource: "سجلات قواعد بيانات الـ ERP ومنصات الدفع الإلكتروني وقنوات البيع",
    description: "عدد المعاملات اليومية والشهرية وسرعة تدفقها وما يترتب عليها من مخاطر السهو والخطأ.",
    scoringGuide: {
      score1: "معاملات معدودة شهرياً يمكن فحصها وحصرها بنسبة 100%.",
      score3: "حجم معاملات معتدل (بين 500 إلى 5,000 معاملة شهرياً).",
      score5: "عشرات الآلاف من المعاملات اللحظية اليومية التي تستلزم أتمتة رقابية كاملة.",
    },
  },
  {
    key: "REGULATORY_OR_TECH_CHANGE",
    number: 5,
    nameAr: "التغيرات التنظيمية أو التقنية",
    nameEn: "Regulatory or Technological Changes",
    category: "CHANGE_EXTERNAL",
    categoryAr: "تغيير وبيئة خارجية",
    defaultWeight: 6,
    dataSource: "التعاميم الرقابية لهيئات (CMA, SAMA, ZATCA, NCA) وتقارير ترقية الأنظمة IT",
    description: "صدور قوانين وتشريعات جديدة أو ترقية أنظمة تقنية حيوية (Core Banking / ERP).",
    scoringGuide: {
      score1: "بيئة تشريعية وتقنية مستقرة تماماً لم تشهد أي تغيير جوهري منذ أكثر من عامين.",
      score3: "تحديثات دورية معتادة في اللوائح أو تحديثات برمجية غير جوهرية.",
      score5: "صدور نظام جديد ملزم (مثل لوائح PDPL / ZATCA) أو تدشين منصة سحابية جديدة.",
    },
  },
  {
    key: "PAST_AUDIT_RESULTS",
    number: 6,
    nameAr: "نتائج المراجعات السابقة",
    nameEn: "Past Audit Results & Historical Ratings",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 8,
    dataSource: "تقارير المراجعة الداخلية الصادرة المعتمدة من لجنة المراجعة (Audit Ratings)",
    description: "التصنيف الإجمالي لآخر مهمة مراجعة منجزة (مرضٍ، يحتاج تحسين، غير مرضٍ).",
    scoringGuide: {
      score1: "تصنيف ممتاز ومرضٍ تماماً (Satisfactory) بدون أي ملاحظات جوهرية.",
      score3: "تصنيف متوسط (Needs Improvement) مع وجود ملاحظات تشغيلية معتدلة.",
      score5: "تصنيف متدنٍ وغير مرضٍ (Unsatisfactory) مع وجود فجوات حادة في الضوابط.",
    },
  },
  {
    key: "REPEAT_FINDINGS_HISTORY",
    number: 7,
    nameAr: "تكرار الملاحظات وعدم المعالجة",
    nameEn: "Repeat Findings & Remediation Aging",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 8,
    dataSource: "نظام متابعة التوصيات (Recommendation Tracking Module) وسجل التقادم",
    description: "تكرار رصد نفس الثغرة لأكثر من فترة مراجعة أو تأخر الإدارة في الوفاء بخطة المعالجة.",
    scoringGuide: {
      score1: "لا توجد أي ملاحظات متكررة، وكافة التوصيات السابقة أغلقت في مواعيدها.",
      score3: "وجود ملاحظة واحدة متكررة أو تأخر طفيف في إغلاق الإجراءات التصحيحية.",
      score5: "ملاحظات حرجة متكررة منذ أكثر من عام مع تعثر الإدارة في المعالجة المستدامة.",
    },
  },
  {
    key: "FRAUD_INDICATORS",
    number: 8,
    nameAr: "مؤشرات الاحتيال والشبهات",
    nameEn: "Fraud Indicators & Whistleblower Red Flags",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 10,
    dataSource: "محرك فحص الشذوذ بالذكاء الاصطناعي وبلاغات الخط الساخن (Whistleblower Line)",
    description: "طبيعة النشاط وقابليته للاختلاس، التواطؤ، الرشوة، أو رصد أنماط معاملات مشبوهة.",
    scoringGuide: {
      score1: "نشاط منخفض المخاطر غير متصل بالنقدية أو التعاقدات وخالٍ من أي مؤشرات شبهة.",
      score3: "نشاط معرض لاحتمال احتيال نظري لكنه محكوم بفصل صلاحيات واضح.",
      score5: "ورود بلاغات سرية أو رصد شذوذ متكرر في تجزئة الشراء أو اختراق الصلاحيات.",
    },
  },
  {
    key: "CONTROL_WEAKNESSES",
    number: 9,
    nameAr: "ضعف الضوابط وفجوات التصميم",
    nameEn: "Control Design & Operational Weaknesses",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 9,
    dataSource: "مصفوفات المخاطر والضوابط (RCM) واختبارات فاعلية الرقابة الداخلية",
    description: "غياب ضوابط رئيسية، الاعتماد الكلي على رقابة يدوية، أو فشل الضوابط الآلية.",
    scoringGuide: {
      score1: "بيئة رقابية متينة وضوابط آلية وقائية تمنع الأخطاء بنسبة 100%.",
      score3: "الضوابط كافية تصميماً لكن يعتريها تذبذب في الالتزام التشغيلي الميداني.",
      score5: "غياب كامل لضوابط الفصل بين المهام (SOD) أو تجاوزات متكررة للصلاحيات.",
    },
  },
  {
    key: "CSA_RESULTS",
    number: 10,
    nameAr: "نتائج التقييم الذاتي للإدارات (CSA)",
    nameEn: "Control Self-Assessment (CSA) Results",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 4,
    dataSource: "استبيانات التقييم الذاتي للرقابة والمخاطر المعبأة من مدراء الإدارات التنفيذية",
    description: "رؤية الإدارة التنفيذية لنقاط الضعف والتحديات في عملياتها الرقابية الداخلية.",
    scoringGuide: {
      score1: "الإدارة واثقة تماماً ومؤشرات التقييم الذاتي تعكس نضجاً رقابياً عالياً.",
      score3: "الإدارة أقرت بوجود فجوات تتطلب دعماً تدريبياً أو تحسيناً للإجراءات.",
      score5: "الإدارة أقرت بعجز رقابي حاد أو رفضت المشاركة في استبيان التقييم الذاتي.",
    },
  },
  {
    key: "COMPLIANCE_STATUTORY_RISK",
    number: 11,
    nameAr: "المخاطر النظامية والامتثالية",
    nameEn: "Compliance & Statutory Risks",
    category: "STRATEGIC",
    categoryAr: "استراتيجي وحوكمة",
    defaultWeight: 6,
    dataSource: "سجل الامتثال القانوني، إنذارات الجهات الإشرافية، واستشارات المحامين",
    description: "العقوبات النظامية، سحب التراخيص، الغرامات الحكومية، أو القضايا المرفوعة ضد المنشأة.",
    scoringGuide: {
      score1: "التزام كامل ولا توجد أي متطلبات نظامية مشددة غير مستوفاة.",
      score3: "احتمال غرامات تأخير طفيفة يمكن استدراكها دون أثر تشغيلي أو قانوني.",
      score5: "مخالفة نظامية صريحة تعرض المنشأة للإغلاق أو الإيقاف أو غرامات بالملايين.",
    },
  },
  {
    key: "TIME_SINCE_LAST_AUDIT",
    number: 12,
    nameAr: "الفترة منذ آخر مهمة مراجعة",
    nameEn: "Time Elapsed Since Last Audit",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 5,
    dataSource: "أرشيف مهام المراجعة وسجل كون المراجعة الشامل (Audit Universe History)",
    description: "طول المدة الزمنية التي ظل فيها النشاط دون تدقيق مستقل من المراجعة الداخلية.",
    scoringGuide: {
      score1: "تمت مراجعته خلال الأشهر الـ 12 الماضية.",
      score3: "تمت مراجعته منذ فترة تتراوح بين 18 إلى 24 شهراً.",
      score5: "لم تتم مراجعته إطلاقاً أو مضى أكثر من 3 سنوات على آخر مراجعة ميدانية.",
    },
  },
  {
    key: "MANAGEMENT_OR_BUSINESS_CHANGE",
    number: 13,
    nameAr: "التغيرات في الإدارة أو نموذج الأعمال",
    nameEn: "Changes in Leadership or Business Model",
    category: "CHANGE_EXTERNAL",
    categoryAr: "تغيير وبيئة خارجية",
    defaultWeight: 4,
    dataSource: "قرارات مجلس الإدارة، الهيكل التنظيمي الجديد، وسجلات الموارد البشرية",
    description: "تغيير المدير التنفيذي أو قيادات القطاع، إعادة الهيكلة، أو إطلاق خطوط إنتاج جديدة.",
    scoringGuide: {
      score1: "إدارة مستقرة ونموذج عمل ثابت منذ سنوات دون تغييرات هيكلية.",
      score3: "تغيير في أحد مدراء الأقسام أو دمج وحدتين فرعيتين.",
      score5: "تغيير القيادة العليا للقطاع مع إعادة هيكلة شاملة أو تبني نموذج أعمال جديد كلياً.",
    },
  },
  {
    key: "EXTERNAL_AUDIT_FINDINGS",
    number: 14,
    nameAr: "نتائج مراجعي الحسابات الخارجيين",
    nameEn: "External Audit & Regulatory Inspection Findings",
    category: "GOVERNANCE_CONTROL",
    categoryAr: "حوكمة ورقابة",
    defaultWeight: 3,
    dataSource: "خطاب الإدارة السنوي (Management Letter) الصادر من مراجع الحسابات الخارجي",
    description: "الملاحظات الرقابية الجوهرية وضعف أنظمة الرقابة الداخلية المرصودة من المراجع الخارجي.",
    scoringGuide: {
      score1: "تقرير خارجي نظيف وخالٍ من أي نقاط ضعف جوهرية (Clean Opinion).",
      score3: "ملاحظات تحسين معتادة لا تؤثر على عدالة القوائم المالية.",
      score5: "رصد ضعف جوهري (Material Weakness) أو تحفظات رقابية في خطاب الإدارة.",
    },
  },
  {
    key: "EMERGING_RISKS",
    number: 15,
    nameAr: "المخاطر الناشئة والمستجدة",
    nameEn: "Emerging & Macroeconomic Risks",
    category: "CHANGE_EXTERNAL",
    categoryAr: "تغيير وبيئة خارجية",
    defaultWeight: 1,
    dataSource: "تقارير معهد المدققين IIA Risk in Focus ودراسات السوق والذكاء الاصطناعي",
    description: "مخاطر جيوسياسية، مخاطر الذكاء الاصطناعي التوليدي، اضطرابات سلاسل الإمداد العالمية.",
    scoringGuide: {
      score1: "أثر طفيف لا يمس استقرار النشاط في المدى القريب.",
      score3: "مخاطر قيد التشكل تتطلب رصداً ومتابعة دون تهديد وشيك.",
      score5: "مخاطر ناشئة متسارعة تمس استمرارية النشاط أو تخلق تهديداً غير مسبوق.",
    },
  },
];

// ==========================================
// 2. CALCULATION HELPER (DYNAMIC WEIGHTED SCORING)
// ==========================================
export function calculateEntityAuditRiskScore(
  scores: Record<AuditRiskFactorKey, number>,
  weights: Record<AuditRiskFactorKey, number>
): {
  totalWeightedScore: number;
  percentageScore: number;
  priorityTier: AuditableEntityRiskAssessment["priorityTier"];
  recommendedAuditFrequency: AuditableEntityRiskAssessment["recommendedAuditFrequency"];
  allocatedHoursRecommended: number;
} {
  let weightedSum = 0;
  let totalWeight = 0;

  (Object.keys(weights) as AuditRiskFactorKey[]).forEach((key) => {
    const score = scores[key] || 1;
    const weight = weights[key] || 0;
    weightedSum += score * weight;
    totalWeight += weight;
  });

  const finalWeight = totalWeight > 0 ? totalWeight : 100;
  const scoreOutOf5 = Math.round((weightedSum / finalWeight) * 100) / 100;
  const percentage = Math.round(((scoreOutOf5 - 1) / 4) * 100);

  let priorityTier: AuditableEntityRiskAssessment["priorityTier"] = "TIER_4_LOW";
  let recommendedAuditFrequency: AuditableEntityRiskAssessment["recommendedAuditFrequency"] = "TRIENNIAL";
  let allocatedHoursRecommended = 100;

  if (scoreOutOf5 >= 3.8) {
    priorityTier = "TIER_1_TOP_PRIORITY";
    recommendedAuditFrequency = "ANNUAL_MANDATORY";
    allocatedHoursRecommended = 240;
  } else if (scoreOutOf5 >= 3.0) {
    priorityTier = "TIER_2_HIGH";
    recommendedAuditFrequency = "ANNUAL_MANDATORY";
    allocatedHoursRecommended = 180;
  } else if (scoreOutOf5 >= 2.2) {
    priorityTier = "TIER_3_MEDIUM";
    recommendedAuditFrequency = "BIENNIAL";
    allocatedHoursRecommended = 140;
  } else {
    priorityTier = "TIER_4_LOW";
    recommendedAuditFrequency = "TRIENNIAL";
    allocatedHoursRecommended = 90;
  }

  return {
    totalWeightedScore: scoreOutOf5,
    percentageScore: Math.max(0, Math.min(100, percentage)),
    priorityTier,
    recommendedAuditFrequency,
    allocatedHoursRecommended,
  };
}

// ==========================================
// 3. INITIAL AUDITABLE ENTITIES RISK ASSESSMENTS (15 FACTORS SCORED)
// ==========================================
export const INITIAL_AUDIT_ENTITY_ASSESSMENTS: AuditableEntityRiskAssessment[] = [
  {
    entityId: "univ-1",
    entityCode: "AUD-ENT-001",
    entityName: "دورة المشتريات والتعاقدات الرأسمالية (Procure-to-Pay & Capex)",
    businessUnit: "قطاع سلاسل الإمداد والعقود",
    scores: {
      STRATEGIC_IMPORTANCE: 5,
      FINANCIAL_MATERIALITY: 5,
      OPERATIONAL_COMPLEXITY: 4,
      TRANSACTION_VOLUME: 4,
      REGULATORY_OR_TECH_CHANGE: 3,
      PAST_AUDIT_RESULTS: 5,
      REPEAT_FINDINGS_HISTORY: 5,
      FRAUD_INDICATORS: 5,
      CONTROL_WEAKNESSES: 4,
      CSA_RESULTS: 3,
      COMPLIANCE_STATUTORY_RISK: 4,
      TIME_SINCE_LAST_AUDIT: 3,
      MANAGEMENT_OR_BUSINESS_CHANGE: 4,
      EXTERNAL_AUDIT_FINDINGS: 4,
      EMERGING_RISKS: 3,
    },
    totalWeightedScore: 4.41,
    percentageScore: 85,
    riskRank: 1,
    priorityTier: "TIER_1_TOP_PRIORITY",
    recommendedAuditFrequency: "ANNUAL_MANDATORY",
    allocatedHoursRecommended: 260,
    plannedQuarter: "Planned Q1",
    topRiskDrivers: [
      {
        factorKey: "FRAUD_INDICATORS",
        factorNameAr: "مؤشرات الاحتيال والشبهات",
        score: 5,
        weight: 10,
        contribution: 0.5,
        justification: "رصد نمط تجزئة أوامر الشراء لـ 8 معاملات متتالية بقيمة 760 ألف ريال لتفادي صلاحيات لجنة المشتريات.",
      },
      {
        factorKey: "FINANCIAL_MATERIALITY",
        factorNameAr: "الأثر المالي والأهمية النسبية",
        score: 5,
        weight: 12,
        contribution: 0.6,
        justification: "إجمالي مشتريات سنوية يتجاوز 180 مليون ريال مع وجود تعاقدات رأسمالية لمصانع جديدة.",
      },
      {
        factorKey: "REPEAT_FINDINGS_HISTORY",
        factorNameAr: "تكرار الملاحظات وعدم المعالجة",
        score: 5,
        weight: 8,
        contribution: 0.4,
        justification: "ملاحظة تجاوز المطابقة الثلاثية تكررت في آخر دورتين مراجعة دون تفعيل الحظر الآلي في ERP.",
      },
    ],
    dataSourcesVerified: [
      {
        factorKey: "FRAUD_INDICATORS",
        sourceName: "محرك الذكاء الاصطناعي ونظام ERP",
        referenceDoc: "Audit-Anomaly-Report-2026-PO.pdf",
        verifiedDate: "2026-02-20",
      },
      {
        factorKey: "FINANCIAL_MATERIALITY",
        sourceName: "ميزانية النفقات الرأسمالية والتشغيلية المعتمدة",
        referenceDoc: "Board-Approved-Budget-2026.xlsx",
        verifiedDate: "2026-01-15",
      },
      {
        factorKey: "EXTERNAL_AUDIT_FINDINGS",
        sourceName: "خطاب إدارة مراجع الحسابات الخارجي (EY)",
        referenceDoc: "External-Audit-Mgmt-Letter-FY2025.pdf",
        verifiedDate: "2026-02-05",
      },
    ],
    rankingRationale: "تصدرت هذه الوحدة أولوية خطة المراجعة السنوية باحتلالها المرتبة الأولى (درجة 4.41 من 5) نظراً لاجتماع 4 عوامل حرجة: حجم مالي ضخم، مؤشرات احتيال نشطة في تجزئة الشراء، تكرار ملاحظة تجاوز المطابقة الثلاثية، وتحفظات من المراجع الخارجي.",
  },
  {
    entityId: "univ-2",
    entityCode: "AUD-ENT-002",
    entityName: "أمن المعلومات والبنية السحابية والصلاحيات (IT & Cyber Security)",
    businessUnit: "الإدارة العامة لتقنية المعلومات والتحول الرقمي",
    scores: {
      STRATEGIC_IMPORTANCE: 5,
      FINANCIAL_MATERIALITY: 4,
      OPERATIONAL_COMPLEXITY: 5,
      TRANSACTION_VOLUME: 4,
      REGULATORY_OR_TECH_CHANGE: 5,
      PAST_AUDIT_RESULTS: 4,
      REPEAT_FINDINGS_HISTORY: 4,
      FRAUD_INDICATORS: 4,
      CONTROL_WEAKNESSES: 4,
      CSA_RESULTS: 3,
      COMPLIANCE_STATUTORY_RISK: 5,
      TIME_SINCE_LAST_AUDIT: 3,
      MANAGEMENT_OR_BUSINESS_CHANGE: 4,
      EXTERNAL_AUDIT_FINDINGS: 3,
      EMERGING_RISKS: 5,
    },
    totalWeightedScore: 4.22,
    percentageScore: 81,
    riskRank: 2,
    priorityTier: "TIER_1_TOP_PRIORITY",
    recommendedAuditFrequency: "ANNUAL_MANDATORY",
    allocatedHoursRecommended: 240,
    plannedQuarter: "Planned Q2",
    topRiskDrivers: [
      {
        factorKey: "COMPLIANCE_STATUTORY_RISK",
        factorNameAr: "المخاطر النظامية والامتثالية",
        score: 5,
        weight: 6,
        contribution: 0.3,
        justification: "الالتزام الإلزامي بضوابط الأمن السيبراني الأساسية (ECC) والصادرة عن الهيئة الوطنية للأمن السيبراني NCA.",
      },
      {
        factorKey: "OPERATIONAL_COMPLEXITY",
        factorNameAr: "التعقيد التشغيلي",
        score: 5,
        weight: 7,
        contribution: 0.35,
        justification: "بيئة سحابية هجينة معقدة تربط خوادم المركز الرئيسي بـ 12 فرعاً وتطبيقات الهاتف الذكي.",
      },
      {
        factorKey: "EMERGING_RISKS",
        factorNameAr: "المخاطر الناشئة والمستجدة",
        score: 5,
        weight: 1,
        contribution: 0.05,
        justification: "تصاعد هجمات الفدية العالمية واستغلال ثغرات سلاسل الإمداد الرقمية وتقنيات الذكاء الاصطناعي.",
      },
    ],
    dataSourcesVerified: [
      {
        factorKey: "COMPLIANCE_STATUTORY_RISK",
        sourceName: "تقرير تقييم الامتثال لضوابط NCA",
        referenceDoc: "NCA-ECC-Compliance-Assessment-2026.pdf",
        verifiedDate: "2026-02-12",
      },
      {
        factorKey: "PAST_AUDIT_RESULTS",
        sourceName: "تقرير مهمة المراجعة السابقة لأمن الخوادم",
        referenceDoc: "Audit-Report-IT-Cloud-2025.pdf",
        verifiedDate: "2025-11-20",
      },
    ],
    rankingRationale: "احتلت المرتبة الثانية بأولوية قصوى بسبب متطلبات الامتثال السيبراني الصارمة من NCA، والحساسية الفائقة لبيانات العملاء، وتأخر تطبيق التحقق الثنائي (MFA) على بعض خوادم التطوير الحيوية.",
  },
  {
    entityId: "univ-5",
    entityCode: "AUD-ENT-005",
    entityName: "المبيعات وإدارة الائتمان والتحصيل (Order-to-Cash & Credit)",
    businessUnit: "قطاع المبيعات والتسويق التجاري",
    scores: {
      STRATEGIC_IMPORTANCE: 4,
      FINANCIAL_MATERIALITY: 5,
      OPERATIONAL_COMPLEXITY: 3,
      TRANSACTION_VOLUME: 5,
      REGULATORY_OR_TECH_CHANGE: 3,
      PAST_AUDIT_RESULTS: 4,
      REPEAT_FINDINGS_HISTORY: 4,
      FRAUD_INDICATORS: 3,
      CONTROL_WEAKNESSES: 4,
      CSA_RESULTS: 4,
      COMPLIANCE_STATUTORY_RISK: 3,
      TIME_SINCE_LAST_AUDIT: 4,
      MANAGEMENT_OR_BUSINESS_CHANGE: 3,
      EXTERNAL_AUDIT_FINDINGS: 4,
      EMERGING_RISKS: 2,
    },
    totalWeightedScore: 3.88,
    percentageScore: 72,
    riskRank: 3,
    priorityTier: "TIER_1_TOP_PRIORITY",
    recommendedAuditFrequency: "ANNUAL_MANDATORY",
    allocatedHoursRecommended: 200,
    plannedQuarter: "Planned Q2",
    topRiskDrivers: [
      {
        factorKey: "FINANCIAL_MATERIALITY",
        factorNameAr: "الأثر المالي والأهمية النسبية",
        score: 5,
        weight: 12,
        contribution: 0.6,
        justification: "تراكم ذمم مدينة بقيمة 8.2 مليون ريال في الفروع الغربية وتأخر التحصيل لأكثر من 90 يوماً.",
      },
      {
        factorKey: "TRANSACTION_VOLUME",
        factorNameAr: "حجم المعاملات والسيولة",
        score: 5,
        weight: 7,
        contribution: 0.35,
        justification: "إصدار أكثر من 4,200 فاتورة مبيعات شهرية عبر معارض التجزئة ومبيعات الجملة.",
      },
    ],
    dataSourcesVerified: [
      {
        factorKey: "FINANCIAL_MATERIALITY",
        sourceName: "تقرير أعمار الديون بنظام ERP (AR Aging)",
        referenceDoc: "AR-Aging-Report-Q1-2026.xlsx",
        verifiedDate: "2026-02-15",
      },
    ],
    rankingRationale: "المرتبة الثالثة مدفوعة بالضغط على السيولة النقدية وتجاوز بعض العملاء للحدود الائتمانية دون ضمانات مصرفية كافية.",
  },
  {
    entityId: "univ-4",
    entityCode: "AUD-ENT-004",
    entityName: "دورة الرواتب والتعويضات وإدارة المواهب (Payroll & HR)",
    businessUnit: "قطاع الموارد البشرية والخدمات المشتركة",
    scores: {
      STRATEGIC_IMPORTANCE: 3,
      FINANCIAL_MATERIALITY: 4,
      OPERATIONAL_COMPLEXITY: 3,
      TRANSACTION_VOLUME: 4,
      REGULATORY_OR_TECH_CHANGE: 3,
      PAST_AUDIT_RESULTS: 3,
      REPEAT_FINDINGS_HISTORY: 3,
      FRAUD_INDICATORS: 3,
      CONTROL_WEAKNESSES: 3,
      CSA_RESULTS: 2,
      COMPLIANCE_STATUTORY_RISK: 4,
      TIME_SINCE_LAST_AUDIT: 3,
      MANAGEMENT_OR_BUSINESS_CHANGE: 3,
      EXTERNAL_AUDIT_FINDINGS: 2,
      EMERGING_RISKS: 2,
    },
    totalWeightedScore: 3.25,
    percentageScore: 56,
    riskRank: 4,
    priorityTier: "TIER_2_HIGH",
    recommendedAuditFrequency: "ANNUAL_MANDATORY",
    allocatedHoursRecommended: 150,
    plannedQuarter: "Planned Q1",
    topRiskDrivers: [
      {
        factorKey: "COMPLIANCE_STATUTORY_RISK",
        factorNameAr: "المخاطر النظامية والامتثالية",
        score: 4,
        weight: 6,
        contribution: 0.24,
        justification: "الالتزام ببرنامج حماية الأجور (WPS) وقواعد التأمينات الاجتماعية ونسب التوطين (نطاقات).",
      },
    ],
    dataSourcesVerified: [
      {
        factorKey: "COMPLIANCE_STATUTORY_RISK",
        sourceName: "منصة قوى ونظام حماية الأجور بوزارة الموارد البشرية",
        referenceDoc: "Qiwa-WPS-Audit-2026.pdf",
        verifiedDate: "2026-01-20",
      },
    ],
    rankingRationale: "أولوية مرتفعة لارتباطها بنظام حماية الأجور والتأمينات الاجتماعية وحجم مسيرات الرواتب الشهرية.",
  },
  {
    entityId: "univ-3",
    entityCode: "AUD-ENT-003",
    entityName: "إدارة الخزينة والسيولة والاستثمارات المالية (Treasury & Cash)",
    businessUnit: "القطاع المالي والمحاسبي",
    scores: {
      STRATEGIC_IMPORTANCE: 4,
      FINANCIAL_MATERIALITY: 4,
      OPERATIONAL_COMPLEXITY: 3,
      TRANSACTION_VOLUME: 2,
      REGULATORY_OR_TECH_CHANGE: 2,
      PAST_AUDIT_RESULTS: 2,
      REPEAT_FINDINGS_HISTORY: 1,
      FRAUD_INDICATORS: 2,
      CONTROL_WEAKNESSES: 2,
      CSA_RESULTS: 2,
      COMPLIANCE_STATUTORY_RISK: 3,
      TIME_SINCE_LAST_AUDIT: 3,
      MANAGEMENT_OR_BUSINESS_CHANGE: 2,
      EXTERNAL_AUDIT_FINDINGS: 1,
      EMERGING_RISKS: 2,
    },
    totalWeightedScore: 2.52,
    percentageScore: 38,
    riskRank: 5,
    priorityTier: "TIER_3_MEDIUM",
    recommendedAuditFrequency: "BIENNIAL",
    allocatedHoursRecommended: 130,
    plannedQuarter: "Planned Q3",
    topRiskDrivers: [
      {
        factorKey: "STRATEGIC_IMPORTANCE",
        factorNameAr: "الأهمية الاستراتيجية",
        score: 4,
        weight: 10,
        contribution: 0.4,
        justification: "الحفاظ على الملاءة المالية وإدارة القروض البنكية والتحوط من تقلبات الفائدة (SAIBOR).",
      },
    ],
    dataSourcesVerified: [
      {
        factorKey: "FINANCIAL_MATERIALITY",
        sourceName: "كشوف الحسابات البنكية ومطابقات الخزينة الشهرية",
        referenceDoc: "Treasury-Bank-Recon-2026.pdf",
        verifiedDate: "2026-02-10",
      },
    ],
    rankingRationale: "البيئة الرقابية في الخزينة متينة والضوابط البنكية محكمة ومزدوجة التوقيع، لذا تم تصنيفها كأولوية متوسطة بدورة مراجعة كل عامين.",
  },
  {
    entityId: "univ-6",
    entityCode: "AUD-ENT-006",
    entityName: "الحوكمة والامتثال للأنظمة واللوائح (Corporate Governance)",
    businessUnit: "أمانة سر مجلس الإدارة واللجان المنبثقة",
    scores: {
      STRATEGIC_IMPORTANCE: 5,
      FINANCIAL_MATERIALITY: 2,
      OPERATIONAL_COMPLEXITY: 2,
      TRANSACTION_VOLUME: 1,
      REGULATORY_OR_TECH_CHANGE: 3,
      PAST_AUDIT_RESULTS: 2,
      REPEAT_FINDINGS_HISTORY: 1,
      FRAUD_INDICATORS: 1,
      CONTROL_WEAKNESSES: 2,
      CSA_RESULTS: 2,
      COMPLIANCE_STATUTORY_RISK: 4,
      TIME_SINCE_LAST_AUDIT: 2,
      MANAGEMENT_OR_BUSINESS_CHANGE: 2,
      EXTERNAL_AUDIT_FINDINGS: 1,
      EMERGING_RISKS: 2,
    },
    totalWeightedScore: 2.38,
    percentageScore: 35,
    riskRank: 6,
    priorityTier: "TIER_3_MEDIUM",
    recommendedAuditFrequency: "BIENNIAL",
    allocatedHoursRecommended: 120,
    plannedQuarter: "Planned Q4",
    topRiskDrivers: [
      {
        factorKey: "STRATEGIC_IMPORTANCE",
        factorNameAr: "الأهمية الاستراتيجية",
        score: 5,
        weight: 10,
        contribution: 0.5,
        justification: "حماية حقوق المساهمين وضمان كفاءة لجان مجلس الإدارة والإفصاح في السوق المالية.",
      },
    ],
    dataSourcesVerified: [
      {
        factorKey: "COMPLIANCE_STATUTORY_RISK",
        sourceName: "لوائح هيئة السوق المالية وسجل محاضر اجتماعات المجلس",
        referenceDoc: "CMA-Governance-Review-2025.pdf",
        verifiedDate: "2025-12-18",
      },
    ],
    rankingRationale: "التزام تنظيمي عالٍ مع قلة عدد العمليات ومباشرتها تحت إشراف لجنة المراجعة مباشرة.",
  },
];

// ==========================================
// 4. THE 10-NODE TRACEABILITY GOLDEN CHAINS
// الهدف الاستراتيجي ← الخطر ← العملية ← الضابط ← المالك ← المراجع ← المهمة ← الملاحظة ← التوصية ← خطة المعالجة
// ==========================================
export const INITIAL_TRACEABILITY_CHAINS: TraceabilityChainLink[] = [
  {
    id: "chain-01",
    chainId: "CHN-PROC-001",
    // 1. الهدف الاستراتيجي
    strategicObjective: {
      id: "obj-01",
      code: "OBJ-STR-01",
      title: "تحقيق وفورات شراء بنسبة 12% وحماية النقدية من التواطؤ والشراء الوهمي",
      description: "ترشيد الإنفاق التشغيلي وتعظيم كفاءة سلاسل الإمداد مع فرض النزاهة التامة في التعاقدات والمناقصات.",
      department: "قطاع سلاسل الإمداد والإدارة المالية",
      targetKpi: "وفر سنوي 12% ونسبة معاملات خالية من الملاحظات 99%",
      pillar: "OPERATIONAL_EXCELLENCE",
    },
    // 2. الخطر
    risk: INITIAL_ENTERPRISE_RISKS.find((r) => r.riskCode === "RSK-FRD-005") || INITIAL_ENTERPRISE_RISKS[4],
    // 3. العملية
    process: {
      id: "proc-01",
      code: "PRC-P2P-01",
      name: "إصدار أوامر الشراء والتعاقد المباشر مع الموردين (Procure-to-Pay)",
      category: "عمليات المشتريات والتعاقدات",
      processOwner: "مدير عام المشتريات وسلاسل الإمداد",
      department: "إدارة العقود والمشتريات المحلية",
      criticality: "High",
      documentationStatus: "Fully Documented",
    },
    // 4. الضابط الرقابي
    control: {
      id: "ctrl-01",
      code: "CTL-P2P-004",
      name: "ضابط حظر تجزئة أوامر الشراء والمطابقة الثلاثية (PO - GRN - Invoice)",
      description: "قاعدة رقابية آلية في نظام ERP تمنع إصدار أوامر شراء متتالية لنفس المورد بمبالغ تقل عن 50 ألف ريال دون موافقة لجنة المناقصات.",
      type: "Preventive",
      frequency: "Automated (Realtime)",
      nature: "Automated",
      isKeyControl: true,
      testResult: "Material Weakness",
      lastTestedDate: "2026-02-18",
    },
    // 5. مالك الخطر
    riskOwner: {
      name: "أ. عبد الله الشمري",
      role: "رئيس المراجعة التنفيذي CAE بالتنسيق مع CFO",
      department: "الإدارة المالية ولجنة المناقصات",
    },
    // 6. المراجع المسؤول
    leadAuditor: {
      name: "أ. عبد الله الشمري",
      title: "رئيس فريق المراجعة الميدانية وكشف الاحتيال",
      certifications: ["CIA", "CFE", "CRMA"],
    },
    // 7. مهمة المراجعة
    auditEngagement: {
      id: "eng-101",
      code: "ENG-2026-Q1-01",
      title: "مراجعة دورة التعاقدات والمشتريات التشغيلية والالتزام بمصفوفة الصلاحيات DOA",
      period: "الربع الأول 2026",
      overallRating: "غير مرضٍ (Unsatisfactory)",
    },
    // 8. الملاحظة (5C)
    finding: {
      id: "fnd-02",
      refNo: "F-2026-02",
      engagementId: "eng-101",
      engagementTitle: "مراجعة دورة التعاقدات والمشتريات التشغيلية",
      title: "تجزئة متكررة لأوامر الشراء لتفادي صلاحيات لجنة المشتريات الرئيسية",
      criteria: "تنص مصفوفة الصلاحيات (DOA) على وجوب طرح أي عملية شراء تتجاوز 100,000 ريال في مناقصة تنافسية عبر لجنة المشتريات بـ 3 عروض أسعار مغلقة.",
      condition: "أظهر التحليل الآلي للبيانات إصدار 8 أوامر شراء متتالية خلال 22 يوماً لنفس المورد بقيم تتراوح بين 92,000 و 98,000 ريال (بإجمالي 760,000 ريال) بتوقيع مدير إدارة الخدمات منفرداً.",
      cause: "غياب ضابط كاشف آلي يجمع أوامر الشراء الصادرة لنفس المورد خلال 60 يوماً، وضعف الرقابة اللاحقة من الحسابات الدائنة.",
      consequence: "حرمان الشركة من حسومات الأسعار التنافسية بمبلغ هدر يقدر بـ 150,000 ريال مع شبهات تواطؤ وترسية غير نزيهة.",
      correctiveAction: "برمجة حظر آلي يمنع تكرار أوامر الشراء المباشر والتحقيق الإداري مع مدراء الفروع المتورطين.",
      severity: "High",
      financialExposureSR: 760000,
      actionOwner: "مدير عام سلاسل الإمداد بالتنسيق مع المدير المالي",
      actionOwnerDepartment: "إدارة سلاسل الإمداد",
      targetDate: "2026-04-15",
      managementResponse: "توافق الإدارة مع النتيجة؛ سيتم تفعيل خاصية الحظر التراكمي وتدريب منسوبي الشراء.",
      status: "In Progress",
      agingDays: 24,
      verifiedByAudit: false,
    },
    // 9. التوصية
    recommendation: {
      title: "تفعيل قاعدة الحظر الآلي التراكمي (Cumulative PO Hard Stop) وإعادة هندسة الصلاحيات",
      actionSummary: "تعديل قواعد التحقق في نظام SAP/ERP بحيث يتم احتساب إجمالي مبالغ أوامر الشراء الصادرة لنفس السجل التجاري خلال 90 يوماً، واشتراط موافقة لجنة المناقصات في حال تجاوز 100 ألف ريال.",
      priority: "Critical",
    },
    // 10. خطة المعالجة
    remediationPlan: {
      planTitle: "ترقية حزمة الرقابة على المشتريات في نظام ERP وإحالة المخالفات للمساءلة القانونية",
      owner: "مدير عام سلاسل الإمداد والمدير المالي التنفيذي CFO",
      dueDate: "2026-04-15",
      status: "In Progress",
      progressPercentage: 65,
      managementResponse: "تم إعداد كود الحظر التلقائي بالتعاون مع فريق IT وبدأ اختباره في بيئة التطوير.",
    },
  },
  {
    id: "chain-02",
    chainId: "CHN-CYB-002",
    // 1. الهدف الاستراتيجي
    strategicObjective: {
      id: "obj-02",
      code: "OBJ-STR-02",
      title: "حماية الأصول الرقمية واستمرارية الأعمال بنسبة 99.98% والامتثال لضوابط NCA",
      description: "ضمان أمن المعلومات، حماية بيانات العملاء، ومواجهة الهجمات السيبرانية والامتثال التام للأنظمة الوطنية.",
      department: "الإدارة العامة لتقنية المعلومات والتحول الرقمي",
      targetKpi: "صفر حوادث اختراق حرجة وتوافر الخوادم بنسبة 99.98%",
      pillar: "CYBER_GOVERNANCE",
    },
    // 2. الخطر
    risk: INITIAL_ENTERPRISE_RISKS.find((r) => r.riskCode === "RSK-CYB-001") || INITIAL_ENTERPRISE_RISKS[0],
    // 3. العملية
    process: {
      id: "proc-02",
      code: "PRC-IT-02",
      name: "إدارة الهويات وحماية الخوادم السحابية والنسخ الاحتياطي (IAM & Cloud Security)",
      category: "عمليات تقنية المعلومات والأمن السيبراني",
      processOwner: "رئيس أمن المعلومات CISO",
      department: "قطاع الأمن السيبراني وتقنية المعلومات",
      criticality: "High",
      documentationStatus: "Fully Documented",
    },
    // 4. الضابط الرقابي
    control: {
      id: "ctrl-02",
      code: "CTL-CYB-001",
      name: "نظام إدارة الحسابات المميزة والتحقق الثنائي (PAM & MFA Enforcement)",
      description: "سياسة رقابية تفرض مرور كافة جلسات مدراء الأنظمة عبر بوابة PAM مع تفعيل التحقق الثنائي وإلغاء الجلسات بعد 4 ساعات.",
      type: "Preventive",
      frequency: "Automated (Realtime)",
      nature: "Automated",
      isKeyControl: true,
      testResult: "Deficiency",
      lastTestedDate: "2026-01-28",
    },
    // 5. مالك الخطر
    riskOwner: {
      name: "م. خالد السبيعي",
      role: "رئيس أمن المعلومات (CISO)",
      department: "قطاع الأمن السيبراني",
    },
    // 6. المراجع المسؤول
    leadAuditor: {
      name: "م. فهد القحطاني",
      title: "مراجع رئيسي لأنظمة المعلومات والسيبراني",
      certifications: ["CISA", "CISSP", "CRISC"],
    },
    // 7. مهمة المراجعة
    auditEngagement: {
      id: "eng-102",
      code: "ENG-2026-Q1-02",
      title: "فحص البنية التحتية السحابية وإدارة الهويات والوصول المميز واستجابة الفدية",
      period: "الربع الأول 2026",
      overallRating: "يحتاج إلى تحسين جوهري (Needs Improvement)",
    },
    // 8. الملاحظة (5C)
    finding: {
      id: "fnd-03",
      refNo: "F-2026-03",
      engagementId: "eng-102",
      engagementTitle: "فحص البنية التحتية السحابية وإدارة الهويات والوصول المميز",
      title: "وجود حسابات نشطة بصلاحيات إدارية عليا لموظفين مستقيلين وغياب MFA بخوادم التطوير",
      criteria: "توجب سياسة أمن المعلومات وضوابط NCA إلغاء الصلاحيات خلال 24 ساعة من تاريخ إنهاء الخدمة وتفعيل MFA على كافة المنافذ.",
      condition: "كشف فحص Active Directory عن وجود 14 حساباً نشطاً بصلاحيات Domain Admin لموظفين غادروا الشركة منذ أكثر من 60 يوماً.",
      cause: "غياب التكامل الآلي بين نظام الموارد البشرية (ERP-HR) ودليل المستخدمين النشطين (AD).",
      consequence: "احتمال استغلال هذه الحسابات من قبل جهات خارجية لتنفيذ هجمات الفدية وتشفير قواعد البيانات المالية.",
      correctiveAction: "الربط الآلي الفوري لإلغاء الحسابات وتفعيل نظام PAM وحصر الصلاحيات.",
      severity: "Critical",
      financialExposureSR: 4500000,
      actionOwner: "رئيس أمن المعلومات CISO ومدير البنية التحتية",
      actionOwnerDepartment: "إدارة تقنية المعلومات",
      targetDate: "2026-03-15",
      managementResponse: "تم تعطيل الحسابات الـ 14 فور إشعار المراجعة، ويجري برمجة التكامل الآلي مع HR.",
      status: "In Progress",
      agingDays: 18,
      verifiedByAudit: false,
    },
    // 9. التوصية
    recommendation: {
      title: "أتمتة دورة حياة الهويات الرقمية (Automated IAM Lifecycle) وتفعيل MFA الإلزامي",
      actionSummary: "ربط واجهة API بين نظام الموارد البشرية ودليل Active Directory لتعطيل الحسابات لحظة اعتماد الاستقالة، وفرض التحقق الثنائي على 100% من الخوادم السحابية.",
      priority: "Critical",
    },
    // 10. خطة المعالجة
    remediationPlan: {
      planTitle: "مشروع تدشين منصة إدارة الهويات المركزية ونظام PAM المعتمد",
      owner: "م. خالد السبيعي (CISO)",
      dueDate: "2026-05-15",
      status: "In Progress",
      progressPercentage: 80,
      managementResponse: "تم توريد برمجيات PAM وبدأ التطبيق التجريبي على خوادم الإنتاج الرئيسية.",
    },
  },
  {
    id: "chain-03",
    chainId: "CHN-FIN-003",
    // 1. الهدف الاستراتيجي
    strategicObjective: {
      id: "obj-03",
      code: "OBJ-STR-03",
      title: "تعظيم عائد السيولة النقدية وضمان دورة تحصيل أقل من 45 يوماً وسقوف ائتمانية مضمونة",
      description: "الحفاظ على الملاءة المالية، تقليص الديون المشكوك في تحصيلها، وتسريع دورة التحويل النقدي في الفروع.",
      department: "الإدارة المالية وإدارة المبيعات",
      targetKpi: "معدل أيام التحصيل DSO أقل من 45 يوماً ونسبة الديون المعدومة أقل من 0.5%",
      pillar: "FINANCIAL_GROWTH",
    },
    // 2. الخطر
    risk: INITIAL_ENTERPRISE_RISKS.find((r) => r.riskCode === "RSK-FIN-002") || INITIAL_ENTERPRISE_RISKS[1],
    // 3. العملية
    process: {
      id: "proc-03",
      code: "PRC-OTC-01",
      name: "إدارة الائتمان ومتابعة أعمار الذمم المدينة والتحصيل (Order-to-Cash & AR)",
      category: "العمليات المالية والتجارية",
      processOwner: "مدير الائتمان والتحصيل",
      department: "الإدارة المالية وإدارة الائتمان",
      criticality: "High",
      documentationStatus: "Fully Documented",
    },
    // 4. الضابط الرقابي
    control: {
      id: "ctrl-03",
      code: "CTL-FIN-003",
      name: "الإيقاف الآلي للبيع الائتماني عند تجاوز السقف المعتمد أو 90 يوماً تأخير",
      description: "ضابط وقائي في نظام ERP يمنع إصدار فواتير بيع آجلة جديدة للعملاء المتعثرين إلا بعد تقديم خطاب ضمان بنكي وموافقة CFO.",
      type: "Preventive",
      frequency: "Automated (Realtime)",
      nature: "Automated",
      isKeyControl: true,
      testResult: "Deficiency",
      lastTestedDate: "2026-02-15",
    },
    // 5. مالك الخطر
    riskOwner: {
      name: "أ. ماجد الغامدي",
      role: "المدير المالي التنفيذي (CFO)",
      department: "القطاع المالي",
    },
    // 6. المراجع المسؤول
    leadAuditor: {
      name: "أ. ريم المنصور",
      title: "مراجع رئيسي للقطاع المالي والاستثماري",
      certifications: ["CPA", "SOCPA"],
    },
    // 7. مهمة المراجعة
    auditEngagement: {
      id: "eng-103",
      code: "ENG-2026-Q2-02",
      title: "مراجعة دورة المبيعات والائتمان والتحصيل ومخصصات الديون للفروع",
      period: "الربع الثاني 2026",
      overallRating: "يحتاج إلى تحسين (Needs Improvement)",
    },
    // 8. الملاحظة (5C)
    finding: {
      id: "fnd-04",
      refNo: "F-2026-04",
      engagementId: "eng-103",
      engagementTitle: "مراجعة دورة المبيعات والائتمان والتحصيل",
      title: "تجاوز السقوف الائتمانية لـ 12 عميلاً في الفروع الغربية دون خطابات ضمان بنكية",
      criteria: "تنص سياسة الائتمان على وجوب الحصول على ضمان بنكي غير مشروط لكل عميل يتجاوز سقف ائتمانه 500 ألف ريال.",
      condition: "تراكم ذمم مدينة متأخرة لأكثر من 90 يوماً بقيمة 8.2 مليون ريال دون اتخاذ إجراءات قانونية أو وقف التوريد.",
      cause: "ضغوط تحقيق مستهدفات المبيعات الشهرية وتجاوز مدراء الفروع للصلاحيات الائتمانية المعتمدة.",
      consequence: "تجميد سيولة نقدية وارتفاع مخصص الديون المشكوك فيها بنسبة 25%.",
      correctiveAction: "إعادة هيكلة سياسة الائتمان وتفعيل خطابات الضمان البنكية وربط الفوترة الإلكترونية بالحسابات المتعثرة.",
      severity: "High",
      financialExposureSR: 8200000,
      actionOwner: "رئيس قسم التحصيل والائتمان بالتعاون مع CFO",
      actionOwnerDepartment: "الإدارة المالية",
      targetDate: "2026-06-30",
      managementResponse: "تم البدء في استلام خطابات الضمان وإيقاف البيع لـ 8 عملاء غير ملتزمين.",
      status: "In Progress",
      agingDays: 14,
      verifiedByAudit: false,
    },
    // 9. التوصية
    recommendation: {
      title: "تشديد قواعد الإيقاف الآلي في ERP وربط عمولات مدراء المبيعات بنسب التحصيل النقدي",
      actionSummary: "حظر التجاوز الاستثنائي للسقوف الائتمانية، وتعديل هيكل حوافز المبيعات ليرتبط بالتحصيل الفعلي وليس بقيمة الفواتير المصدرة.",
      priority: "High",
    },
    // 10. خطة المعالجة
    remediationPlan: {
      planTitle: "خطة تصحيح الذمم المدينة واسترداد المديونيات المتأخرة",
      owner: "أ. ماجد الغامدي (CFO)",
      dueDate: "2026-06-30",
      status: "In Progress",
      progressPercentage: 50,
      managementResponse: "تم تحصيل 2.8 مليون ريال من المديونيات وتوقيع جداول سداد ملزمة للباقي.",
    },
  },
];
