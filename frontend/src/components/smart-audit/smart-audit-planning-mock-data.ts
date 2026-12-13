import {
  StrategicAuditGoal,
  PlannedEngagementItem,
  ExcludedScopeEntity,
  TeamCapacityModel,
  PlanScenarioAlternative,
  PlanApprovalWorkflow,
  PlanAmendmentRecord,
} from "./smart-audit-types";

// ==========================================
// 1. STRATEGIC AUDIT GOALS (2026 - 2028)
// الأهداف الاستراتيجية متعددة السنوات للمراجعة الداخلية
// ==========================================
export const INITIAL_STRATEGIC_GOALS: StrategicAuditGoal[] = [
  {
    id: "sgoal-01",
    goalCode: "STR-AUD-01",
    title: "تغطية 100% من المخاطر المؤسسية الحرجة والمرتفعة سنوياً وتوسيع التأكيد المستمر",
    horizonYears: "2026 - 2028",
    pillar: "RISK_COVERAGE",
    pillarAr: "شمولية تغطية المخاطر",
    kpiTarget: "تغطية 100% للمخاطر الحرجة و 85% للأنشطة التشغيلية الحيوية",
    currentProgressPercentage: 92,
    status: "ACTIVE",
  },
  {
    id: "sgoal-02",
    goalCode: "STR-AUD-02",
    title: "التحول إلى المراجعة الرقمية وأتمتة اختبارات التدقيق عبر تحليلات الذكاء الاصطناعي",
    horizonYears: "2026 - 2028",
    pillar: "DIGITAL_INNOVATION",
    pillarAr: "الابتكار الرقمي والذكاء الاصطناعي",
    kpiTarget: "تنفيذ 40% من اختبارات أوراق العمل عبر روبوتات البيانات الآلية والتحليل المستمر",
    currentProgressPercentage: 68,
    status: "ACTIVE",
  },
  {
    id: "sgoal-03",
    goalCode: "STR-AUD-03",
    title: "تطوير كفاءات الفريق وتأهيل 100% من المراجعين بشهادات مهنية دولية (CIA, CISA, CFE)",
    horizonYears: "2026 - 2028",
    pillar: "TALENT_EXCELLENCE",
    pillarAr: "التميز المهني وبناء الكفاءات",
    kpiTarget: "حصول 100% من الكادر على شهادة مهنية معتمدة وساعات تدريب سنوية لا تقل عن 40 ساعة",
    currentProgressPercentage: 85,
    status: "ACTIVE",
  },
  {
    id: "sgoal-04",
    goalCode: "STR-AUD-04",
    title: "تقديم خدمات استشارية استباقية لمشاريع التحول الرقمي والتوسعات الرأسمالية",
    horizonYears: "2026 - 2028",
    pillar: "GOVERNANCE_ADVISORY",
    pillarAr: "القيمة المضافة والاستشارات الحوكمية",
    kpiTarget: "تخصيص 15% من ساعات الخطة للاستشارات الرقابية المعتمدة من لجنة المراجعة",
    currentProgressPercentage: 75,
    status: "ACTIVE",
  },
];

// ==========================================
// 2. ANNUAL RISK-BASED PLANNED ENGAGEMENTS (FY 2026)
// خطة المهام السنوية القائمة على المخاطر وموزعة ربع سنوياً
// ==========================================
export const INITIAL_PLANNED_ENGAGEMENTS: PlannedEngagementItem[] = [
  {
    id: "plan-eng-01",
    code: "ENG-2026-Q1-01",
    title: "مراجعة دورة التعاقدات والمشتريات التشغيلية والالتزام بمصفوفة الصلاحيات (DOA)",
    entityId: "univ-1",
    entityName: "دورة المشتريات والتعاقدات الرأسمالية (Procure-to-Pay & Capex)",
    category: "Assurance",
    categoryAr: "تأكيدية شاملة",
    plannedQuarter: "Q1",
    plannedYear: 2026,
    budgetHours: 240,
    assignedLead: "أ. عبد الله الشمري",
    teamMembers: ["أ. أمل الرويلي", "م. ياسر العتيبي"],
    requiredCompetency: "Fraud_Investigation",
    requiredCompetencyAr: "مكافحة الاحتيال وفحص العقود",
    requiresCoSourcing: false,
    justificationForInclusion: "خطر حرج مصنف بالمرتبة الأولى في مجتمع المراجعة ووجود شبهات تجزئة أوامر الشراء.",
    riskLevel: "Critical",
    executionStatus: "In Progress",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-02",
    code: "ENG-2026-Q1-02",
    title: "فحص البنية التحتية السحابية وإدارة الهويات والوصول المميز واستجابة الفدية (PAM & Cloud)",
    entityId: "univ-2",
    entityName: "أمن المعلومات والبنية السحابية والصلاحيات (IT & Cyber Security)",
    category: "Assurance",
    categoryAr: "تأكيدية متخصصة",
    plannedQuarter: "Q1",
    plannedYear: 2026,
    budgetHours: 220,
    assignedLead: "م. فهد القحطاني",
    teamMembers: ["م. عمر الناصر"],
    requiredCompetency: "IT_Cyber",
    requiredCompetencyAr: "أمن سيبراني وبنية سحابية",
    requiresCoSourcing: true,
    coSourcingDetails: "الاستعانة بشركة متخصصة لاختبار الاختراق الميداني (Red Teaming Pen-Test)",
    justificationForInclusion: "التزام إلزامي بمعايير الهيئة الوطنية للأمن السيبراني NCA وحماية بيانات العملاء.",
    riskLevel: "Critical",
    executionStatus: "Completed",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-03",
    code: "ENG-2026-Q1-03",
    title: "مراجعة مسيرات الرواتب والمكافآت السنوية وموثوقية بدلات الانتداب والأجور (WPS)",
    entityId: "univ-4",
    entityName: "دورة الرواتب والتعويضات وإدارة المواهب (Payroll & HR)",
    category: "Assurance",
    categoryAr: "تأكيدية تشغيلية",
    plannedQuarter: "Q1",
    plannedYear: 2026,
    budgetHours: 150,
    assignedLead: "أ. ماجد الشهري",
    teamMembers: ["أ. هدى الغامدي"],
    requiredCompetency: "Financial",
    requiredCompetencyAr: "مالي والتزام عمالي",
    requiresCoSourcing: false,
    justificationForInclusion: "حجم مالي يتجاوز 75 مليون ريال ومخاطر غرامات نظام حماية الأجور بوزارة الموارد البشرية.",
    riskLevel: "High",
    executionStatus: "Completed",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-04",
    code: "ENG-2026-Q2-01",
    title: "مراجعة دورة المبيعات والائتمان والتحصيل والضمانات البنكية للفروع (Order-to-Cash)",
    entityId: "univ-5",
    entityName: "المبيعات وإدارة الائتمان والتحصيل (Order-to-Cash & Credit)",
    category: "Assurance",
    categoryAr: "تأكيدية تجارية",
    plannedQuarter: "Q2",
    plannedYear: 2026,
    budgetHours: 200,
    assignedLead: "أ. عبد الله الشمري",
    teamMembers: ["أ. ريم المنصور"],
    requiredCompetency: "Financial",
    requiredCompetencyAr: "ائتمان ومحاسبة مالية",
    requiresCoSourcing: false,
    justificationForInclusion: "تراكم ذمم مدينة متأخرة لأكثر من 90 يوماً بقيمة 8.2 مليون ريال وضغط السيولة.",
    riskLevel: "High",
    executionStatus: "Planned",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-05",
    code: "ENG-2026-Q2-02",
    title: "مهمة استشارية: تقييم جاهزية الحوكمة والضوابط لمشروع التحول لنظام SAP S/4HANA",
    entityId: "univ-2",
    entityName: "مشروع التحول الرقمي وميكنة العمليات",
    category: "Advisory",
    categoryAr: "استشارية وقائية",
    plannedQuarter: "Q2",
    plannedYear: 2026,
    budgetHours: 180,
    assignedLead: "د. سلمان الدوسري",
    teamMembers: ["م. فهد القحطاني", "أ. عبد الله الشمري"],
    requiredCompetency: "Governance",
    requiredCompetencyAr: "حوكمة المشاريع الكبرى والأنظمة",
    requiresCoSourcing: true,
    coSourcingDetails: "خبير استشاري مستقل لمراجعة مصفوفة الفصل بين المهام (SOD Matrix) في SAP",
    justificationForInclusion: "طلب رسمي من لجنة المراجعة لتقديم تأكيد مسبق قبل تدشين النظام الجديد لتفادي فجوات الإطلاق.",
    riskLevel: "High",
    executionStatus: "Planned",
    strategicGoalId: "sgoal-04",
  },
  {
    id: "plan-eng-06",
    code: "ENG-2026-Q3-01",
    title: "مراجعة كفاءة سلاسل الإمداد ومستويات المخزون الاستراتيجي الحرج بمصنع ينبع",
    entityId: "univ-1",
    entityName: "إدارة المخزون وسلاسل التوريد بالشركة التابعة",
    category: "Assurance",
    categoryAr: "تأكيدية ميدانية",
    plannedQuarter: "Q3",
    plannedYear: 2026,
    budgetHours: 190,
    assignedLead: "أ. ماجد الشهري",
    teamMembers: ["أ. أمل الرويلي"],
    requiredCompetency: "Operational",
    requiredCompetencyAr: "تشغيلي وسلاسل إمداد",
    requiresCoSourcing: false,
    justificationForInclusion: "هبوط رصيد المواد الخام الكيماوية إلى 32 يوماً وتهديد خطوط الإنتاج بالتعطل.",
    riskLevel: "High",
    executionStatus: "Planned",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-07",
    code: "ENG-2026-Q3-02",
    title: "مراجعة إدارة الخزينة والملاءة والتحوط من تقلبات الفائدة المصرفية (Treasury & Cash)",
    entityId: "univ-3",
    entityName: "إدارة الخزينة والسيولة والاستثمارات المالية (Treasury & Cash)",
    category: "Assurance",
    categoryAr: "تأكيدية مالية",
    plannedQuarter: "Q3",
    plannedYear: 2026,
    budgetHours: 160,
    assignedLead: "أ. ريم المنصور",
    teamMembers: ["أ. هدى الغامدي"],
    requiredCompetency: "Financial",
    requiredCompetencyAr: "خزينة ومشتقات مالية",
    requiresCoSourcing: false,
    justificationForInclusion: "ارتفاع أسعار الفائدة وتأثيرها على خدمة الدين البنكي للتوسعات الجديدة.",
    riskLevel: "Medium",
    executionStatus: "Planned",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-08",
    code: "ENG-2026-Q4-01",
    title: "مراجعة ممارسات الحوكمة والإفصاح بالسوق المالية واجتماعات اللجان المنبثقة",
    entityId: "univ-6",
    entityName: "الحوكمة والامتثال للأنظمة واللوائح (Corporate Governance)",
    category: "Assurance",
    categoryAr: "تأكيدية حوكمية",
    plannedQuarter: "Q4",
    plannedYear: 2026,
    budgetHours: 140,
    assignedLead: "د. سلمان الدوسري",
    teamMembers: ["أ. ماجد الشهري"],
    requiredCompetency: "Governance",
    requiredCompetencyAr: "لوائح هيئة السوق المالية CMA",
    requiresCoSourcing: false,
    justificationForInclusion: "متطلب نظامي لتقييم تقرير مجلس الإدارة ولجان الحوكمة السنوي.",
    riskLevel: "Medium",
    executionStatus: "Planned",
    strategicGoalId: "sgoal-01",
  },
  {
    id: "plan-eng-09",
    code: "ENG-2026-CONT-01",
    title: "المراقبة المستمرة ومتابعة إغلاق التوصيات الرقابية وفحص أدلة التنفيذ (Continuous Follow-Up)",
    entityId: "univ-1",
    entityName: "كافة الوحدات التشغيلية والتنفيذية",
    category: "Follow-up",
    categoryAr: "متابعة دورية مستمرة",
    plannedQuarter: "Continuous",
    plannedYear: 2026,
    budgetHours: 180,
    assignedLead: "أ. أمل الرويلي",
    teamMembers: ["فريق المراجعة"],
    requiredCompetency: "Governance",
    requiredCompetencyAr: "توثيق واختبار الأدلة",
    requiresCoSourcing: false,
    justificationForInclusion: "التزام بمعايير IIA لضمان معالجة الفجوات وتقديم تقارير ربع سنوية للجنة المراجعة.",
    riskLevel: "High",
    executionStatus: "In Progress",
    strategicGoalId: "sgoal-01",
  },
];

// ==========================================
// 3. EXCLUDED SCOPE & UNCOVERED RISKS REPORT
// تقرير الوحدات والمخاطر التي لم تشملها الخطة ومبررات الاستبعاد
// ==========================================
export const INITIAL_EXCLUDED_ENTITIES: ExcludedScopeEntity[] = [
  {
    entityId: "ex-ent-01",
    entityCode: "EX-AUD-001",
    entityName: "إدارة الاتصالات الإدارية والأرشفة الورقية العامة",
    category: "خدمات مساندة",
    inherentRisk: "Low",
    residualRisk: "Low",
    exclusionJustification: "مستوى خطر منخفض وضوابط داخلية مستقرة؛ تم تحويل الأرشفة لنظام رقمي سحابي معتمد في عام 2025 بدون ملاحظات.",
    plannedFutureCoverageYear: "2028 (دورة كل 3 سنوات)",
    alternativeAssuranceSource: "التقييم الذاتي للإدارة (CSA) ومراجعة أمن المعلومات الدورية",
    auditCommitteeNotified: true,
  },
  {
    entityId: "ex-ent-02",
    entityCode: "EX-AUD-002",
    entityName: "إدارة العقارات المؤجرة والمرافق الثانوية بالمنطقة الشمالية",
    category: "تشغيلي مساند",
    inherentRisk: "Medium",
    residualRisk: "Low",
    exclusionJustification: "حجم مالي محدود يقل عن 1.5% من إجمالي أصول المجموعة، مع خضوعها لمراجعة تفصيلية شاملة في الربع الرابع 2025.",
    plannedFutureCoverageYear: "2027 (دورة كل عامين)",
    alternativeAssuranceSource: "فحص مراجع الحسابات الخارجي المستقل لعقود الإيجار (IFRS 16)",
    auditCommitteeNotified: true,
  },
  {
    entityId: "ex-ent-03",
    entityCode: "EX-AUD-003",
    entityName: "مشروع تدشين الهوية التجارية الجديدة والتسويق المؤسسي",
    category: "تسويق وعلاقات عامة",
    inherentRisk: "Medium",
    residualRisk: "Medium",
    exclusionJustification: "المشروع ما زال في طور التصاميم والمناقصات الأولية؛ تم تأجيل المراجعة لحين اكتمال مرحلة الترسية وبدء الصرف الفعلي.",
    plannedFutureCoverageYear: "2027 (الربع الأول)",
    alternativeAssuranceSource: "مكتب إدارة المشاريع المؤسسي (E-PMO) ولجنة المشتريات الرئيسية",
    auditCommitteeNotified: true,
  },
];

// ==========================================
// 4. TEAM CAPACITY & PRODUCTIVITY MODEL
// اختبار القدرة الاستيعابية للفريق وتحليل الفجوة والاحتياطي
// ==========================================
export const INITIAL_TEAM_CAPACITY: TeamCapacityModel = {
  totalAuditors: 6, // 1 CAE + 1 Director + 2 Seniors + 2 Staff
  totalGrossAnnualHours: 12480, // 6 * 2,080 hrs
  vacationAndHolidaysHours: 1440, // 6 * 240 hrs (30 days annual + official holidays)
  trainingAndCpeHours: 480, // 6 * 80 hrs (mandatory CPD / certifications)
  administrativeHours: 960, // 6 * 160 hrs (audit committee prep, meetings, admin)
  netProductiveAuditHours: 9600, // Total available for direct audit fieldwork
  allocatedPlanHours: 8240, // Sum of all planned engagements
  contingencyReserveHours: 1000, // 10.4% reserve buffer for emergency investigations & board requests
  remainingOrDeficitHours: 360, // Positive buffer (+360 hrs)
  utilizationRate: 86, // (8,240 / 9,600) = 85.8% (Target 80-88% in best practices)
  capacityStressTestResult: "OPTIMAL",
};

// ==========================================
// 5. RESOURCE SCENARIOS ALTERNATIVES
// بدائل الخطة وفق سيناريوهات الموارد
// ==========================================
export const INITIAL_PLAN_SCENARIOS: PlanScenarioAlternative[] = [
  {
    scenarioId: "SCENARIO_A_EXPANDED",
    title: "السيناريو (أ): الخطة الشاملة الموسعة مع الاستعانة بمصادر خارجية (Co-Sourcing)",
    description: "تغطية 100% من كافة المخاطر الحرجة والمرتفعة والمتوسطة، مع الاستعانة بشركات استشارية متخصصة في الأمن السيبراني ونمذجة المخاطر المالية.",
    totalEngagements: 14,
    totalBudgetHours: 2950,
    externalCoSourcingBudgetSAR: 350000,
    riskCoveragePercentage: 100,
    pros: [
      "تأكيد رقابي كامل لكافة الأنشطة دون استثناء",
      "تغطية تخصصية متقدمة لاختبار الاختراق السيبراني وحوكمة الذكاء الاصطناعي",
      "أعلى مستوى طمأنينة لمجلس الإدارة ولجنة المراجعة",
    ],
    cons: [
      "تكلفة مالية إضافية للاستعانة بالمصادر الخارجية",
      "ضغط تنسيقي على الإدارات التنفيذية لاستقبال فرق مراجعة متعددة",
    ],
    isRecommendedByCae: false,
  },
  {
    scenarioId: "SCENARIO_B_BALANCED",
    title: "السيناريو (ب): الخطة المتوازنة القائمة على المخاطر (موصى بها من CAE)",
    description: "تغطية 100% من المخاطر الحرجة والمرتفعة مع تركيز الموارد الداخلية على الأنشطة الجوهرية، وحصر الاستعانة الخارجية في الفحص التقني التخصصي، وتوفير احتياطي طوارئ 12%.",
    totalEngagements: 9,
    totalBudgetHours: 1660,
    externalCoSourcingBudgetSAR: 120000,
    riskCoveragePercentage: 92,
    pros: [
      "توازن مثالي بين تكلفة التشغيل والتغطية الرقابية للمخاطر الحرجة",
      "احتياطي كافٍ (1,000 ساعة) للاستجابة السريعة لبلاغات الاحتيال وتكليفات المجلس",
      "معدل إنتاجية واستيعاب واقعي لفريق المراجعة (86%) دون إجهاد وظيفي",
    ],
    cons: [
      "تأجيل مراجعة بعض الأنشطة المساندة ذات المخاطر المنخفضة للعام القادم",
    ],
    isRecommendedByCae: true,
  },
  {
    scenarioId: "SCENARIO_C_LEAN",
    title: "السيناريو (ج): الخطة المقيدة بالموارد الذاتية فقط (Zero External Budget)",
    description: "الاعتماد الحصري بنسبة 100% على الكادر الداخلي الحالي دون أي ميزانية استعانة خارجية، مع حصر النطاق في المخاطر الحرجة فقط وتأجيل كافة الاستشارات.",
    totalEngagements: 6,
    totalBudgetHours: 1100,
    externalCoSourcingBudgetSAR: 0,
    riskCoveragePercentage: 75,
    pros: [
      "صفر تكاليف مالية خارجية إضافية",
      "بساطة الإشراف وإدارة المهام",
    ],
    cons: [
      "فجوة رقابية في فحص الأنظمة السيبرانية السحابية المتقدمة لغياب أدوات الاختراق",
      "انخفاض نسبة التغطية الرقابية إلى 75% وترك مخاطر متوسطة دون تأكيد",
      "إلغاء المهام الاستشارية الوقائية لمشروع ERP الجديد",
    ],
    isRecommendedByCae: false,
  },
];

// ==========================================
// 6. FORMAL PLAN APPROVAL WORKFLOW
// مسار الاعتماد الحوكمي المعتمد (لا تعتمد الخطة تلقائياً)
// ==========================================
export const INITIAL_PLAN_APPROVAL_WORKFLOW: PlanApprovalWorkflow = {
  planVersion: "2026.v1.0-FINAL",
  fiscalYear: 2026,
  currentStage: "AUDIT_COMMITTEE_APPROVED",
  currentStageAr: "معتمدة من لجنة المراجعة (بانتظار مصادقة مجلس الإدارة)",
  caeSignOff: {
    signed: true,
    signedBy: "د. سلمان الدوسري (رئيس المراجعة التنفيذي CAE)",
    date: "2025-12-10",
    notes: "تمت مراجعة الخطة والتحقق من توافقها مع المعايير المهنية ومصفوفة المخاطر واحتياطي الطوارئ بنسبة 12%.",
  },
  execConsultation: {
    completed: true,
    consultedWith: "الرئيس التنفيذي (CEO) والمدير المالي (CFO)",
    date: "2025-12-18",
    feedback: "أبدت الإدارة التنفيذية توافقها مع أولويات الخطة، مع الترحيب بالمهمة الاستشارية لمشروع SAP.",
  },
  auditCommitteeApproval: {
    approved: true,
    committeeResolutionNumber: "AC-RES-2025-08",
    date: "2025-12-24",
    meetingRef: "محضر اجتماع لجنة المراجعة الرابع لسنة 2025",
  },
  boardRatification: {
    ratified: false,
    resolutionDate: "مجدولة في اجتماع مجلس الإدارة القادم (15 مارس 2026)",
    refNo: "BOD-PENDING",
  },
  status: "Under Review",
};

// ==========================================
// 7. PLAN AMENDMENTS & CHANGE MANAGEMENT LOG
// سجل التعديلات والتغييرات على الخطة بعد الاعتماد
// ==========================================
export const INITIAL_PLAN_AMENDMENTS: PlanAmendmentRecord[] = [
  {
    id: "amend-01",
    amendmentNumber: "AMD-2026-01",
    changeType: "ADDITION",
    changeTypeAr: "إضافة مهمة استثنائية",
    impactedEngagementCode: "ENG-2026-SP-01",
    impactedEngagementTitle: "فحص استثنائي لأنظمة الدفع الإلكتروني وبوابة العميل الرقمية بعد رصد محاولات احتيال",
    justification: "ورود بلاغ سري عبر الخط الساخن ورصد شذوذ مالي في استرداد مبالغ البطاقات الائتمانية عبر المنصة.",
    riskImpactAssessment: "حماية أموال الشركة وسمعتها من خسائر فورية تقدر بـ 900 ألف ريال.",
    hoursImpact: 120, // Deducted from contingency reserve
    approvedByAuditCommittee: true,
    approvalDate: "2026-02-14",
    requester: "لجنة المراجعة بالتنسيق مع الرئيس التنفيذي",
  },
  {
    id: "amend-02",
    amendmentNumber: "AMD-2026-02",
    changeType: "DEFERRAL",
    changeTypeAr: "تأجيل موعد مهمة",
    impactedEngagementCode: "ENG-2026-Q3-01",
    impactedEngagementTitle: "مراجعة كفاءة سلاسل الإمداد بمصنع ينبع",
    justification: "إجراء توسعة وتطوير في خطوط الإنتاج بالمصنع خلال شهري يوليو وأغسطس، مما يعيق اختبار العمليات العادية.",
    riskImpactAssessment: "تمت إعادة الجدولة إلى الربع الرابع دون المساس بفاعلية التغطية السنوية.",
    hoursImpact: 0,
    approvedByAuditCommittee: true,
    approvalDate: "2026-02-22",
    requester: "رئيس المراجعة التنفيذي CAE",
  },
];
