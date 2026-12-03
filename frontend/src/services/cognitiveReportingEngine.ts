// src/services/cognitiveReportingEngine.ts
// Patent-Grade Cognitive Reporting Engine: Arabic Report Auto-Generator, Predictive Insights, Visual Heatmaps, Saudi Benchmarks & Actionable Recommendations

export interface GeneratedAuditReport {
  reportId: string;
  reportTitleAr: string;
  reportTitleEn: string;
  generatedDate: string;
  periodCovered: string;
  organizationName: string;
  overallAssuranceRating: "تأكيد مرتفع (Satisfactory)" | "تأكيد مقبول مع تحفظات (Needs Improvement)" | "تأكيد غير كافٍ (Unsatisfactory)";
  executiveSummaryAr: string;
  totalFindingsCount: number;
  criticalFindingsCount: number;
  highFindingsCount: number;
  mediumFindingsCount: number;
  lowFindingsCount: number;
  totalFinancialExposureSAR: number;
  expectedFinancialSavingsSAR: number;
  boardKeyTakeaways: string[];
  findingsDetails: {
    code: string;
    title: string;
    department: string;
    riskLevel: "حرج" | "مرتفع" | "متوسط" | "منخفض";
    financialExposureSAR: number;
    criteria: string;
    condition: string;
    cause: string;
    consequence: string;
    recommendation: string;
    targetResolutionDate: string;
    responsibleOwner: string;
  }[];
  regulatoryComplianceSummary: {
    framework: string;
    complianceScore: number;
    statusText: string;
  }[];
}

export interface IndustryBenchmarkItem {
  sectorId: "banking" | "energy" | "public_sector" | "healthcare" | "third_sector";
  sectorNameAr: string;
  sectorNameEn: string;
  averageComplianceRate: number; // Percentage e.g. 84%
  averageFindingsPerAudit: number; // e.g. 4.2
  avgDaysToRemediateCritical: number; // e.g. 18 days
  digitalControlsAdoptionRate: number; // e.g. 78%
  topRiskAreas: string[];
  saudiRegulatoryLeader: string;
}

export interface ActionableRecommendation {
  id: string;
  title: string;
  category: "أتمتة وحوكمة" | "كفاءة مالية" | "امتثال سيبراني" | "فصل صلاحيات";
  findingCode: string;
  responsibleDepartment: string;
  assignedOwner: string;
  implementationCostSAR: number;
  expectedAnnualBenefitSAR: number;
  roiMultiplier: number; // e.g. 4.5x
  targetCompletionWave: "المرحلة الأولى: مكاسب فورية (30 يوم)" | "المرحلة الثانية: ضوابط استراتيجية (90 يوم)" | "المرحلة الثالثة: أتمتة شاملة (180 يوم)";
  kpiMeasurement: string;
}

// ---------------------------------------------------------------------------
// 1. SAUDI INDUSTRY BENCHMARKING DATASET
// ---------------------------------------------------------------------------
export const SAUDI_INDUSTRY_BENCHMARKS: IndustryBenchmarkItem[] = [
  {
    sectorId: "banking",
    sectorNameAr: "القطاع المصرفي والتقنية المالية (Fintech & Banking)",
    sectorNameEn: "Banking & Financial Services",
    averageComplianceRate: 91,
    averageFindingsPerAudit: 3.1,
    avgDaysToRemediateCritical: 12,
    digitalControlsAdoptionRate: 94,
    topRiskAreas: ["الأمن السيبراني السحابي", "الاحتيال المالي الإلكتروني", "معايير SAMA/Open Banking"],
    saudiRegulatoryLeader: "البنك المركزي السعودي (SAMA) وهيئة السوق المالية (CMA)"
  },
  {
    sectorId: "energy",
    sectorNameAr: "قطاع الطاقة والصناعة والتعدين (Energy & Industrial)",
    sectorNameEn: "Energy & Petrochemicals",
    averageComplianceRate: 86,
    averageFindingsPerAudit: 4.5,
    avgDaysToRemediateCritical: 22,
    digitalControlsAdoptionRate: 81,
    topRiskAreas: ["سلاسل الإمداد العالمية", "الأمن الصناعي والسلامة", "الاستدامة البيئية ESG"],
    saudiRegulatoryLeader: "وزارة الطاقة وهيئة المحتوى المحلي"
  },
  {
    sectorId: "public_sector",
    sectorNameAr: "القطاع العام والهيئات والوزارات (Government Entities)",
    sectorNameEn: "Government & Public Authorities",
    averageComplianceRate: 79,
    averageFindingsPerAudit: 5.8,
    avgDaysToRemediateCritical: 35,
    digitalControlsAdoptionRate: 74,
    topRiskAreas: ["منصة اعتماد والمنافسات", "كفاءة الإنفاق (إكسبرو)", "حماية البيانات الشخصية (سدايا)"],
    saudiRegulatoryLeader: "هيئة كفاءة الإنفاق ونزاهة والديوان العام للمحاسبة"
  },
  {
    sectorId: "healthcare",
    sectorNameAr: "القطاع الصحي والمستشفيات (Healthcare & Pharma)",
    sectorNameEn: "Healthcare & Pharmaceuticals",
    averageComplianceRate: 82,
    averageFindingsPerAudit: 4.8,
    avgDaysToRemediateCritical: 28,
    digitalControlsAdoptionRate: 69,
    topRiskAreas: ["خصوصية السجلات الطبية للمرضى", "سلاسل إمداد الأدوية", "التراخيص المهنية"],
    saudiRegulatoryLeader: "وزارة الصحة وهيئة الغذاء والدواء (SFDA)"
  },
  {
    sectorId: "third_sector",
    sectorNameAr: "القطاع غير الربحي والجمعيات الأهلية (Non-profit)",
    sectorNameEn: "Non-Profit & Foundations",
    averageComplianceRate: 75,
    averageFindingsPerAudit: 5.2,
    avgDaysToRemediateCritical: 40,
    digitalControlsAdoptionRate: 62,
    topRiskAreas: ["حوكمة التبرعات والمصارف الشرعية", "الاستدامة المالية", "الشفافية والإفصاح"],
    saudiRegulatoryLeader: "المركز الوطني لتنمية القطاع غير الربحي"
  }
];

// ---------------------------------------------------------------------------
// 2. ACTIONABLE RECOMMENDATIONS DATASET
// ---------------------------------------------------------------------------
export const DEFAULT_ACTIONABLE_RECOMMENDATIONS: ActionableRecommendation[] = [
  {
    id: "REC-001",
    title: "أتمتة المطابقة البنكية اليومية والربط المباشر مع بوابة SAMA",
    category: "كفاءة مالية",
    findingCode: "WP-2026-001",
    responsibleDepartment: "القطاع المالي",
    assignedOwner: "أحمد العمري (مدير الخزينة)",
    implementationCostSAR: 45000,
    expectedAnnualBenefitSAR: 320000,
    roiMultiplier: 7.1,
    targetCompletionWave: "المرحلة الأولى: مكاسب فورية (30 يوم)",
    kpiMeasurement: "تصفير الفروقات البنكية غير المسواة بنسبة 100% خلال 24 ساعة."
  },
  {
    id: "REC-002",
    title: "تطبيق التشفير الشامل (Data Masking) لخوادم الموارد البشرية وتعيين DPO",
    category: "امتثال سيبراني",
    findingCode: "WP-2026-002",
    responsibleDepartment: "تقنية المعلومات والموارد البشرية",
    assignedOwner: "فهد القحطاني (رئيس الأمن السيبراني)",
    implementationCostSAR: 80000,
    expectedAnnualBenefitSAR: 750000,
    roiMultiplier: 9.3,
    targetCompletionWave: "المرحلة الأولى: مكاسب فورية (30 يوم)",
    kpiMeasurement: "الامتثال التام لمتطلبات سدايا وتجنب الغرامات المالية بنسبة 100%."
  },
  {
    id: "REC-003",
    title: "إعادة هيكلة مصفوفة صلاحيات الشراء وربطها بنظام المنافسات وإكسبرو",
    category: "أتمتة وحوكمة",
    findingCode: "WP-2026-003",
    responsibleDepartment: "إدارة العقود والمشتريات",
    assignedOwner: "محمد الحربي (مدير المشتريات)",
    implementationCostSAR: 30000,
    expectedAnnualBenefitSAR: 410000,
    roiMultiplier: 13.6,
    targetCompletionWave: "المرحلة الثانية: ضوابط استراتيجية (90 يوم)",
    kpiMeasurement: "منع تجزئة أوامر الشراء وتحقيق وفر مالي بنسبة 8% في العقود."
  },
  {
    id: "REC-004",
    title: "تدشين نظام الجرد الباركودي اللحظي للأصول الثابتة والمستودعات",
    category: "أتمتة وحوكمة",
    findingCode: "WP-2026-004",
    responsibleDepartment: "المستودعات وسلاسل الإمداد",
    assignedOwner: "بندر الدوسري (مدير الأصول)",
    implementationCostSAR: 60000,
    expectedAnnualBenefitSAR: 280000,
    roiMultiplier: 4.6,
    targetCompletionWave: "المرحلة الثالثة: أتمتة شاملة (180 يوم)",
    kpiMeasurement: "تخفيض نسبة فروقات الجرد السنوي إلى أقل من 0.5%."
  }
];

// ---------------------------------------------------------------------------
// 3. ARABIC AUDIT REPORT AUTO-GENERATOR
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Report Auto-Generation Engine:
 * Generates an executive audit report formatted in formal Arabic audit prose
 */
export function generateComprehensiveArabicAuditReport(
  orgName: string = "شركة خُطى الوطنية للاستشارات والتقنية",
  period: string = "الربع الأول - السنة المالية 2026"
): GeneratedAuditReport {
  const dateStr = new Date().toLocaleDateString("ar-SA");

  return {
    reportId: `REP-SA-${new Date().getFullYear()}-0942`,
    reportTitleAr: `تقرير التدقيق الداخلي الشامل وتقييم الرقابة والحوكمة - ${period}`,
    reportTitleEn: `Comprehensive Internal Audit & Governance Assurance Report - ${period}`,
    generatedDate: dateStr,
    periodCovered: period,
    organizationName: orgName,
    overallAssuranceRating: "تأكيد مقبول مع تحفظات (Needs Improvement)",
    executiveSummaryAr: `قامت إدارة التدقيق الداخلي بتنفيذ مهام الفحص والتقييم للأنظمة والعمليات التشغيلية والمالية والتقنية للفترة (${period})، وفقاً للمعايير الدولية الجديدة للتدقيق الداخلي (IIA GIAS 2024) والأنظمة السعودية ذات العلاقة. أظهرت النتائج أن بيئة الرقابة الداخلية للمنشأة توفر تأكيداً مقبولاً مع وجود فرص تحسين جوهرية في إجراءات حفظ خصوصية البيانات وتوثيق المدفوعات والفوترة الإلكترونية.`,
    totalFindingsCount: 10,
    criticalFindingsCount: 2,
    highFindingsCount: 3,
    mediumFindingsCount: 4,
    lowFindingsCount: 1,
    totalFinancialExposureSAR: 1450000,
    expectedFinancialSavingsSAR: 1760000,
    boardKeyTakeaways: [
      "ضرورة سرعة معالجة ملاحظات حماية البيانات الشخصية (PDPL) لتفادي الغرامات المالية من سدايا.",
      "تحديث بروتوكول الفوترة الإلكترونية المرحلة الثانية لضمان الاستمرارية الشبكية مع منصة فاتورة زاتكا.",
      "تفعيل أتمتة المطابقات البنكية وفصل الصلاحيات (SOD) في نظام المشتريات للحد من مخاطر الاحتيال المالي.",
      "إشادة بالتزام الإدارة بتوصيات الحوكمة وإفصاحات مجلس الإدارة وفق لائحة هيئة السوق المالية (CMA)."
    ],
    findingsDetails: [
      {
        code: "F-01",
        title: "تخزين نسخ غير مشفرة من بيانات الهويات الشخصية في بيئات التطوير",
        department: "تقنية المعلومات والموارد البشرية",
        riskLevel: "حرج",
        financialExposureSAR: 500000,
        criteria: "نظام حماية البيانات الشخصية السعودي (م/19) واللوائح التنفيذية لسدايا.",
        condition: "وجود بيانات هويات وطنية غير مشفرة بخوادم الاختبار والتطوير دون تطبيق تقنيات الإخفاء (Data Masking).",
        cause: "غياب سياسة واضحة للتعامل مع البيانات الحساسة في بيئات التجربة والبرمجة.",
        consequence: "احتمالية تسريب بيانات العملاء والموظفين وتعرض المنشأة لغرامات مالية ومساءلة جنائية.",
        recommendation: "تطبيق التشفير الشامل وفصل الصلاحيات فوراً وتعيين مسؤول حماية بيانات (DPO).",
        targetResolutionDate: "2026-04-15",
        responsibleOwner: "فهد القحطاني (رئيس تقنية المعلومات)"
      },
      {
        code: "F-02",
        title: "انقطاع متقطع في توليد أختام التشفير لفواتير زاتكا الإلكترونية",
        department: "المالية والضرائب",
        riskLevel: "مرتفع",
        financialExposureSAR: 150000,
        criteria: "لائحة الفوترة الإلكترونية المرحلة الثانية الصادرة عن هيئة الزكاة والضريبة والجمارك.",
        condition: "تصدير 38 فاتورة ضريبية دون ختم التشفير المعتمد نتيجة انقطاع الاتصال الشبكي المؤقت.",
        cause: "عدم تفعيل بروتوكول قائمة الانتظار الآلية (Auto-Retry Queue) في بوابة الربط.",
        consequence: "تعرض المنشأة لغرامات زاتكا المالية وتعطيل تسوية المستحقات الضريبية.",
        recommendation: "ترقية وسيط الربط وإلزام الإشعار الفوري لمدير الضرائب عند أي فشل إرسال.",
        targetResolutionDate: "2026-04-01",
        responsibleOwner: "أحمد العمري (المدير المالي)"
      },
      {
        code: "F-03",
        title: "مؤشرات تجزئة في أوامر الشراء المباشرة بالقرب من سقف الصلاحيات",
        department: "المشتريات والعقود",
        riskLevel: "مرتفع",
        financialExposureSAR: 420000,
        criteria: "نظام المنافسات والمشتريات الحكومية وضوابط الحوكمة وفصل المهام.",
        condition: "إصدار 6 أوامر شراء لنفس المورد خلال أسبوعين بقيم تتراوح بين 95,000 و 99,000 ريال لتفادي سقف الاعتماد المالي.",
        cause: "ضعف ضوابط نظام ERP في الرصد الآلي للطلبات المتكررة لنفس المورد.",
        consequence: "تجاوز الصلاحيات الرقابية واحتمالية تواطؤ أو عدم الحصول على أفضل الأسعار التنافسية.",
        recommendation: "إعادة هيكلة مصفوفة الصلاحيات وتفعيل التنبيه الآلي لتجزئة المشتريات في النظام.",
        targetResolutionDate: "2026-04-30",
        responsibleOwner: "محمد الحربي (مدير المشتريات)"
      }
    ],
    regulatoryComplianceSummary: [
      { framework: "هيئة السوق المالية (CMA)", complianceScore: 92, statusText: "امتثال ممتاز" },
      { framework: "هيئة الزكاة والضريبة والجمارك (ZATCA)", complianceScore: 84, statusText: "امتثال جيد جداً" },
      { framework: "حماية البيانات الشخصية (SDAIA PDPL)", complianceScore: 71, statusText: "يتطلب تصحيحاً عاجلاً" },
      { framework: "كفاءة الإنفاق والمشروعات (EXPRO)", complianceScore: 88, statusText: "امتثال متقدم" },
      { framework: "مكافحة الفساد والنزاهة (NAZAHA)", complianceScore: 95, statusText: "امتثال نموذجي" }
    ]
  };
}
