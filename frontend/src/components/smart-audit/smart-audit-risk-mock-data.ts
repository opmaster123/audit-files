import {
  EnterpriseRiskItem,
  RiskScoringMethodologyConfig,
  ControlEffectivenessRating,
  RiskAppetiteZone,
} from "./smart-audit-types";

// ==========================================
// 1. DEFAULT RISK METHODOLOGY & WEIGHTS CONFIG
// محرك إعدادات المنهجية والأوزان القابلة للتخصيص
// ==========================================
export const DEFAULT_RISK_METHODOLOGY_CONFIG: RiskScoringMethodologyConfig = {
  scoringFormula: "MULTIPLICATIVE_PERCENT",
  formulaTitleAr: "معادلة فاعلية الضوابط النسبية (COSO Multiplicative Mitigation)",
  financialImpactWeight: 35,
  operationalImpactWeight: 25,
  regulatoryImpactWeight: 25,
  reputationalImpactWeight: 15,
  appetiteThreshold: 8, // <= 8 Within Appetite (Green)
  toleranceThreshold: 15, // 9 - 15 Within Tolerance (Amber)
  criticalThreshold: 20, // > 15 Breached Tolerance (Red)
};

// ==========================================
// 2. CALCULATION FUNCTIONS (DYNAMIC METHODOLOGY)
// ==========================================
export function calculateResidualScore(
  likelihood: number,
  impact: number,
  controlEffectiveness: ControlEffectivenessRating,
  config: RiskScoringMethodologyConfig
): number {
  const inherentScore = likelihood * impact;

  if (config.scoringFormula === "MULTIPLICATIVE_PERCENT") {
    // Effective reduces score by 50%, Partially by 25%, Ineffective by 0%
    const mitigationFactor =
      controlEffectiveness === "EFFECTIVE"
        ? 0.5
        : controlEffectiveness === "PARTIALLY_EFFECTIVE"
        ? 0.75
        : 1.0;
    return Math.max(1, Math.round(inherentScore * mitigationFactor));
  } else if (config.scoringFormula === "SUBTRACTIVE_LEVEL") {
    // Direct reduction of points
    const reduction =
      controlEffectiveness === "EFFECTIVE"
        ? 6
        : controlEffectiveness === "PARTIALLY_EFFECTIVE"
        ? 3
        : 0;
    return Math.max(1, inherentScore - reduction);
  } else {
    // Weighted multi-criteria calculation placeholder
    const factor =
      controlEffectiveness === "EFFECTIVE"
        ? 0.45
        : controlEffectiveness === "PARTIALLY_EFFECTIVE"
        ? 0.7
        : 1.0;
    return Math.max(1, Math.round(inherentScore * factor));
  }
}

export function determineAppetiteZone(
  residualScore: number,
  config: RiskScoringMethodologyConfig
): RiskAppetiteZone {
  if (residualScore <= config.appetiteThreshold) {
    return "WITHIN_APPETITE";
  } else if (residualScore <= config.toleranceThreshold) {
    return "WITHIN_TOLERANCE";
  } else {
    return "BREACHED_TOLERANCE";
  }
}

// ==========================================
// 3. INITIAL ENTERPRISE RISKS REGISTER (22 FIELDS EACH)
// سجل المخاطر المؤسسية الشامل المترابط مع الفروع والشركات التابعة
// ==========================================
export const INITIAL_ENTERPRISE_RISKS: EnterpriseRiskItem[] = [
  {
    id: "risk-01",
    riskCode: "RSK-CYB-001",
    riskName: "هجمات الفدية وتجاوز الصلاحيات المميزة في البنية السحابية",
    riskDescription: "احتمالية استغلال ثغرات أمنية أو هجمات تصيد لاختراق خوادم ERP السحابية وتسريب بيانات العملاء وتشفير قواعد البيانات المالية.",
    riskSource: "CYBER_THREAT",
    category: "CYBER_IT",
    categoryAr: "تقني وسيبراني",
    department: "الإدارة العامة لتقنية المعلومات والتحول الرقمي",
    businessProcess: "إدارة الهويات وحماية الخوادم السحابية والنسخ الاحتياطي",
    branchOrSubsidiary: "المركز الرئيسي والأنظمة المركزية المشتركة",
    rootCauses: [
      "تأخر تطبيق التحقق الثنائي (MFA) على بعض خوادم التطوير",
      "بطء معالجة التحديثات الأمنية العاجلة (Zero-Day Patches)",
      "نقص الوعي الأمني بمخاطر الروابط الخبيثة",
    ],
    potentialEvents: [
      "توقف العمليات التشغيلية وتداول الفواتير لمدة تتجاوز 48 ساعة",
      "تسريب بيانات مالية حساسة ومطالبات بتعويضات",
    ],
    impactFinancial: "خسائر فدية وتعطل إيرادات تقدر بـ 4.5 مليون ريال سعودي",
    impactOperational: "توقف حركة المبيعات وإصدار الفواتير في الفروع",
    impactRegulatory: "غرامات من هيئة الأمن السيبراني NCA ومكتب البيانات NDMO",
    impactReputational: "تضرر سمعة الشركة وفقدان ثقة المستثمرين والعملاء",
    existingControls: [
      "جدار ناري ومكافح فيروسات محدث على الأجهزة",
      "نسخ احتياطي يومي مشفر خارج الموقع",
      "سياسة إدارة كلمات المرور وتغييرها كل 90 يوماً",
    ],
    riskOwner: "م. خالد السبيعي (رئيس أمن المعلومات CISO)",
    likelihood: 4,
    impact: 5,
    inherentRiskScore: 20, // Inherent 4x5
    controlEffectiveness: "PARTIALLY_EFFECTIVE",
    residualRiskScore: 15, // 20 x 0.75 = 15
    appetiteStatus: "BREACHED_TOLERANCE",
    kriName: "عدد محاولات الاختراق الفاشلة والتحديثات الأمنية المتأخرة > 14 يوماً",
    kriCurrentValue: "18 تحديثاً متأخراً (تجاوز الحد)",
    kriThreshold: "صفر تحديثات حرجة متأخرة",
    kriStatus: "RED",
    treatmentStrategy: "MITIGATE",
    treatmentActionPlan: "تطبيق نظام إدارة الحسابات المميزة (PAM) وتفعيل خطة الاستجابة للحوادث فوراً.",
    treatmentOwner: "فريق عمليات الأمن السيبراني (SOC)",
    dueDate: "2026-05-15",
    currentStatus: "ESCALATED",
    supportingEvidence: "تقرير فحص الثغرات الفصلي VAPT-2026-Q1.pdf",
    lastUpdatedDate: "2026-02-20",
    trend: "RISING",
  },
  {
    id: "risk-02",
    riskCode: "RSK-FIN-002",
    riskName: "تعثر تدفقات السيولة وتراكم الذمم المدينة في الفروع",
    riskDescription: "عجز بعض كبار العملاء في الفروع الغربية والجنوبية عن السداد في المواعيد المحددة، مما يؤدي إلى ضغط على السيولة النقدية وسداد التزامات الموردين.",
    riskSource: "INTERNAL_PROCESS",
    category: "FINANCIAL",
    categoryAr: "مالي وخزينة",
    department: "الإدارة المالية وإدارة الائتمان والتحصيل",
    businessProcess: "إدارة الائتمان ومتابعة أعمار الذمم المدينة (AR Aging)",
    branchOrSubsidiary: "الفروع الغربية (جدة ومكة) والفرع الجنوبي (أبها)",
    rootCauses: [
      "منح تسهيلات ائتمانية تجاوزت الحدود الائتمانية المعتمدة دون موافقة الإدارة",
      "ضعف إجراءات المتابعة والتحصيل المبكر للديون المتأخرة",
      "تراجع السيولة في قطاع المقاولات بالمنطقة",
    ],
    potentialEvents: [
      "زيادة مخصص الديون المشكوك في تحصيلها بنسبة 25%",
      "تأخر سداد دفعات القروض البنكية والالتزامات التعاقدية",
    ],
    impactFinancial: "تجميد سيولة نقدية بقيمة 8.2 مليون ريال سعودي",
    impactOperational: "صعوبة تمويل طلبيات الشراء الجديدة للمشاريع",
    impactRegulatory: "تحفظات من المراجع الخارجي على كفاية المخصصات",
    impactReputational: "خفض التصنيف الائتماني الداخلي لدى البنوك المقرضة",
    existingControls: [
      "مصفوفة الصلاحيات الائتمانية المعتمدة",
      "تقارير أعمار الديون الشهرية الصادرة من نظام ERP",
      "إيقاف البيع الآلي على العملاء المتجاوزين لـ 90 يوماً",
    ],
    riskOwner: "أ. ماجد الغامدي (المدير المالي التنفيذي CFO)",
    likelihood: 4,
    impact: 4,
    inherentRiskScore: 16,
    controlEffectiveness: "EFFECTIVE",
    residualRiskScore: 8, // 16 x 0.5 = 8
    appetiteStatus: "WITHIN_APPETITE",
    kriName: "نسبة الذمم المدينة المتأخرة لأكثر من 90 يوماً إلى إجمالي المبيعات",
    kriCurrentValue: "6.8% (ضمن الحدود المقبولة)",
    kriThreshold: "أقل من 8.0%",
    kriStatus: "GREEN",
    treatmentStrategy: "MITIGATE",
    treatmentActionPlan: "إعادة هيكلة سياسة الائتمان وتفعيل خطابات الضمان البنكية للعملاء الكبار.",
    treatmentOwner: "رئيس قسم التحصيل والائتمان",
    dueDate: "2026-06-30",
    currentStatus: "IN_PROGRESS",
    supportingEvidence: "تقرير أعمار الذمم AR-Aging-2026-02.xlsx",
    lastUpdatedDate: "2026-02-15",
    trend: "STABLE",
  },
  {
    id: "risk-03",
    riskCode: "RSK-OPS-003",
    riskName: "انقطاع سلاسل التوريد ونفاد المواد الخام الحيوية",
    riskDescription: "احتمالية تأخر شحنات المواد الخام المستوردة من المورد الوحيد في الشركة التابعة للصناعات الكيماوية بسبب اضطرابات الشحن البحري.",
    riskSource: "EXTERNAL_MARKET",
    category: "OPERATIONAL",
    categoryAr: "تشغيلي وسلاسل إمداد",
    department: "إدارة سلاسل الإمداد والمشتريات الخارجية",
    businessProcess: "إدارة المخزون الاستراتيجي والتعاقد مع موردي المواد الأولية",
    branchOrSubsidiary: "الشركة التابعة للصناعات المتقدمة (مصنع ينبع)",
    rootCauses: [
      "الاعتماد على مورد وحيد (Single Source) لمادتين كيميائيتين أساسيتين",
      "انخفاض رصيد المخزون الاستراتيجي عن حد الأمان المقرر (45 يوماً)",
      "تقلبات مسارات الشحن البحري وارتفاع تكاليف الحاويات",
    ],
    potentialEvents: [
      "توقف خطوط الإنتاج بالمصنع لمدة تصل إلى 3 أسابيع",
      "غرامات تأخير تسليم عقود التوريد للعملاء الحكوميين",
    ],
    impactFinancial: "خسائر تشغيلية وغرامات تعاقدية تقدر بـ 3.1 مليون ريال",
    impactOperational: "تعطل الطاقة الإنتاجية وتراكم التكاليف الثابتة",
    impactRegulatory: "إخلال ببنود عقود التوريد الملزمة",
    impactReputational: "فقدان عقود توريد سنوية لصالح المنافسين",
    existingControls: [
      "تحديد مستويات الطلب الآمن (Safety Stock Levels)",
      "أوامر توريد إطارية سنوية مجدولة",
    ],
    riskOwner: "م. بدر العتيبي (نائب الرئيس للعمليات وسلاسل الإمداد)",
    likelihood: 4,
    impact: 4,
    inherentRiskScore: 16,
    controlEffectiveness: "PARTIALLY_EFFECTIVE",
    residualRiskScore: 12, // 16 x 0.75 = 12
    appetiteStatus: "WITHIN_TOLERANCE",
    kriName: "عدد أيام كفاية المخزون الاستراتيجي للمواد الحرجة (Days of Inventory)",
    kriCurrentValue: "32 يوماً (أقل من الحد المستهدف)",
    kriThreshold: "45 يوماً كحد أدنى",
    kriStatus: "AMBER",
    treatmentStrategy: "MITIGATE",
    treatmentActionPlan: "اعتماد مورد بديل محلي وإقليمي ورفع رصيد الأمان إلى 60 يوماً.",
    treatmentOwner: "مدير المشتريات الخارجية والمخازن",
    dueDate: "2026-07-31",
    currentStatus: "IN_PROGRESS",
    supportingEvidence: "سجل جرد المواد الخام Stock-Report-Yanbu-01.pdf",
    lastUpdatedDate: "2026-02-18",
    trend: "RISING",
  },
  {
    id: "risk-04",
    riskCode: "RSK-CMP-004",
    riskName: "مخاطر عدم الامتثال لنظام حماية البيانات الشخصية (PDPL)",
    riskDescription: "معالجة أو نقل بيانات شخصية لعملاء المنصة الرقمية دون استيفاء موافقتهم الصريحة أو عدم إجراء تقييم أثر حماية البيانات (DPIA).",
    riskSource: "REGULATORY_CHANGE",
    category: "COMPLIANCE",
    categoryAr: "امتثال وتنظيمي",
    department: "الإدارة القانونية وإدارة المنتجات الرقمية",
    businessProcess: "تسجيل العملاء، حفظ السجلات، ومشاركة البيانات مع الشركاء",
    branchOrSubsidiary: "شركة التجارة الرقمية التابعة ومنصة العملاء المركزية",
    rootCauses: [
      "صدور اللوائح التنفيذية المعدلة لنظام حماية البيانات في سبتمبر 2024",
      "عدم تحديث بنود سياسة الخصوصية والشروط والأحكام في التطبيق",
      "غياب مسؤول معين لحماية البيانات الشخصية (DPO)",
    ],
    potentialEvents: [
      "إنذارات وغرامات تنظيمية تصل إلى 5 ملايين ريال من منصة سدايا",
      "إلزام المنشأة بتعليق معالجة البيانات أو إيقاف التطبيق مؤقتاً",
    ],
    impactFinancial: "غرامات مالية نظامية وتكاليف تصحيح المنظومة",
    impactOperational: "تعطل حملات التسويق الرقمي واستقطاب العملاء",
    impactRegulatory: "مخالفة نظامية صريحة مسجلة لدى الهيئة التنظيمية",
    impactReputational: "حملات سلبية على شبكات التواصل الاجتماعي حول انتهاك الخصوصية",
    existingControls: [
      "سياسة خصوصية عامة منشورة على الموقع الإلكتروني",
      "تشفير كلمات المرور والبيانات البنكية وفق معايير PCI-DSS",
    ],
    riskOwner: "أ. منيرة الشهري (رئيس قطاع الحوكمة والامتثال)",
    likelihood: 3,
    impact: 4,
    inherentRiskScore: 12,
    controlEffectiveness: "PARTIALLY_EFFECTIVE",
    residualRiskScore: 9, // 12 x 0.75 = 9
    appetiteStatus: "WITHIN_TOLERANCE",
    kriName: "نسبة النماذج والعمليات الخاضعة لتقييم أثر حماية البيانات (DPIA Coverage)",
    kriCurrentValue: "55% فقط مكتمل",
    kriThreshold: "100% لكافة العمليات الحساسة",
    kriStatus: "AMBER",
    treatmentStrategy: "MITIGATE",
    treatmentActionPlan: "تعيين مسؤول حماية بيانات مستقل وتحديث سياسة الخصوصية والحصول على الموافقات الصريحة.",
    treatmentOwner: "المستشار القانوني ومدير الامتثال الرقمي",
    dueDate: "2026-05-30",
    currentStatus: "IN_PROGRESS",
    supportingEvidence: "تقرير مراجعة الامتثال للائحة سدايا Compliance-PDPL-2026.pdf",
    lastUpdatedDate: "2026-02-12",
    trend: "DECREASING",
  },
  {
    id: "risk-05",
    riskCode: "RSK-FRD-005",
    riskName: "التواطؤ في المشتريات وتجزئة أوامر الشراء المباشر",
    riskDescription: "قيام مسؤولي المشتريات في أحد الفروع بتجزئة طلبات الشراء إلى مبالغ أقل من 50,000 ريال لتجاوز متطلبات العروض الثلاثة واعتماد المناقصات المركزية.",
    riskSource: "INTERNAL_PROCESS",
    category: "FRAUD",
    categoryAr: "احتيال وتضارب مصالح",
    department: "إدارة العقود والمشتريات المحلية",
    businessProcess: "إصدار أوامر الشراء والتعاقد المباشر مع الموردين",
    branchOrSubsidiary: "فرع المنطقة الشرقية (الدمام) وفرع القصيم",
    rootCauses: [
      "ضعف الرقابة الآلية في نظام ERP لمنع تجزئة أوامر الشراء لنفس المورد خلال أسبوع",
      "غياب فحص تضارب المصالح والعلاقات الخفية مع الموردين",
      "صلاحيات واسعة لمدراء الفروع في الشراء المباشر العاجل",
    ],
    potentialEvents: [
      "شراء مواد بأسعار أعلى من سعر السوق بنسبة تتراوح بين 15% إلى 30%",
      "ترسية صفقات متكررة على مؤسسات تابعة لأقارب موظفي المشتريات",
    ],
    impactFinancial: "هدر مالي واختلاس غير مباشر يقدر بـ 1.8 مليون ريال",
    impactOperational: "توريد مواد منخفضة الجودة تؤثر على عمليات الصيانة",
    impactRegulatory: "مخالفة معايير الحوكمة والنزاهة وسياسة المشتريات",
    impactReputational: "قضايا عمالية ومساءلات جنائية عن الرشوة والاحتيال",
    existingControls: [
      "اشتراط 3 عروض أسعار للمبالغ فوق 50 ألف ريال",
      "اعتماد الفواتير من قبل مدير الفرع قبل الصرف",
    ],
    riskOwner: "أ. عبد الله الشمري (رئيس المراجعة التنفيذي CAE بالتنسيق مع CFO)",
    likelihood: 4,
    impact: 4,
    inherentRiskScore: 16,
    controlEffectiveness: "INEFFECTIVE",
    residualRiskScore: 16, // Ineffective controls -> Residual remains Critical!
    appetiteStatus: "BREACHED_TOLERANCE",
    kriName: "عدد أوامر الشراء المباشرة المجزأة الصادرة لنفس المورد خلال 30 يوماً",
    kriCurrentValue: "14 أمر شراء مشبوه (مؤشر أحمر)",
    kriThreshold: "صفر أوامر مجزأة",
    kriStatus: "RED",
    treatmentStrategy: "MITIGATE",
    treatmentActionPlan: "برمجة قاعدة رقابة آلية (Hard Stop) تمنع التجزئة، وإحالة المعاملات المشبوهة للتحقيق الخاص.",
    treatmentOwner: "فريق المراجعة الخاصة وكشف الاحتيال",
    dueDate: "2026-04-15",
    currentStatus: "ESCALATED",
    supportingEvidence: "تقرير فحص محرك الذكاء الاصطناعي Fraud-Anomaly-SplitPO-01.pdf",
    lastUpdatedDate: "2026-02-24",
    trend: "RISING",
  },
  {
    id: "risk-06",
    riskCode: "RSK-STR-006",
    riskName: "تقلبات تكاليف التمويل وأسعار الفائدة على التوسعات",
    riskDescription: "ارتفاع أسعار الفائدة المصرفية (SAIBOR) على القروض والتسهيلات الائتمانية طويلة الأجل المستخدمة في تمويل التوسعات الرأسمالية للمصنع الجديد.",
    riskSource: "EXTERNAL_MARKET",
    category: "STRATEGIC",
    categoryAr: "استراتيجي واستثمار",
    department: "إدارة الخزينة والتخطيط الاستراتيجي",
    businessProcess: "إدارة هيكل رأس المال والتحوط المالي (Hedging)",
    branchOrSubsidiary: "الشركة القابضة والمشاريع الرأسمالية الجديدة",
    rootCauses: [
      "تقلبات السياسة النقدية وأسعار الفائدة الإقليمية والعالمية",
      "عدم تفعيل عقود التحوط من تقلبات الفائدة (Interest Rate Swaps - IRS)",
      "الاعتماد المرتفع على الديون البنكية المتغيرة مقارنة بحقوق الملكية",
    ],
    potentialEvents: [
      "ارتفاع أعباء خدمة الدين وانخفاض صافي هوامش الربح للمجموعة بنسبة 12%",
      "إعادة جدولة أو تأجيل تدشين بعض خطوط الإنتاج الجديدة",
    ],
    impactFinancial: "زيادة تكاليف فوائد التمويل بقيمة 2.4 مليون ريال سنوياً",
    impactOperational: "تباطؤ وتيرة التوسعات في الفروع الجديدة",
    impactRegulatory: "التأثير على نسب الالتزامات المالية المتفق عليها مع البنوك (Covenants)",
    impactReputational: "انخفاض توزيعات الأرباح على المساهمين",
    existingControls: [
      "مراجعة ربع سنوية لهيكل التمويل مع لجنة الاستثمار",
      "توزيع الديون بين تسهيلات قصيرة وطويلة الأجل",
    ],
    riskOwner: "أ. ماجد الغامدي (المدير المالي التنفيذي CFO)",
    likelihood: 3,
    impact: 3,
    inherentRiskScore: 9,
    controlEffectiveness: "EFFECTIVE",
    residualRiskScore: 5, // 9 x 0.5 = 5 (rounded)
    appetiteStatus: "WITHIN_APPETITE",
    kriName: "نسبة تغطية خدمة الدين (DSCR) وهامش التكلفة التمويلية",
    kriCurrentValue: "2.4x (أعلى من الحد الأدنى الآمن 1.5x)",
    kriThreshold: "1.75x كحد أدنى",
    kriStatus: "GREEN",
    treatmentStrategy: "ACCEPT",
    treatmentActionPlan: "مراقبة دورية لأسعار الفائدة ودراسة إمكانية تثبيت تكلفة جزء من القروض عبر عقود التحوط.",
    treatmentOwner: "مدير الخزينة والاستثمار",
    dueDate: "2026-09-30",
    currentStatus: "OPEN",
    supportingEvidence: "تقرير تحليل الديون والسيولة Treasury-Debt-Report-2026.pdf",
    lastUpdatedDate: "2026-02-10",
    trend: "STABLE",
  },
];
