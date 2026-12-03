// src/services/intelligentAuditPlanningEngine.ts
// Patent-Grade Intelligent Audit Planning Engine: AI Risk Matrices, Universe Mapping, Dynamic Scheduler & Resource Optimizer

export interface AuditableEntity {
  id: string;
  nameAr: string;
  nameEn: string;
  category: "مالي" | "تشغيلي" | "تقنية معلومات" | "حوكمة وامتثال" | "سلاسل إمداد" | "موارد بشرية";
  department: string;
  inherentImpact: number; // 1 to 5
  inherentLikelihood: number; // 1 to 5
  controlMaturity: number; // 1 to 5 (5 is highest maturity)
  riskVelocity: number; // 1 to 5 (5 is fastest velocity)
  regulatoryPenaltyWeight: number; // 1 to 5 (5 is severe CMA/ZATCA/PDPL penalty)
  compositeRiskScore: number; // Calculated 1 to 100
  riskTier: "حرج جداً" | "مرتفع" | "متوسط" | "منخفض";
  strategicAlignment: string[];
  saudiRegulatoryRefs: string[];
  lastAuditedDate: string;
  monthsSinceLastAudit: number;
  recommendedAuditCycleMonths: number;
  estimatedEffortHours: number;
  primaryAssignedSpecialization: "IT Audit" | "Financial Audit" | "Operational Audit" | "Governance & Risk";
}

export interface DynamicScheduleSlot {
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  monthName: string;
  entityId: string;
  entityName: string;
  riskTier: string;
  urgencyScore: number;
  assignedTeamLead: string;
  estimatedHours: number;
  scheduledStartDate: string;
  scheduledEndDate: string;
  regulatoryDeadline?: string;
  triggerReason: string;
  status: "مجدول" | "قيد التنفيذ" | "مكتمل" | "مؤجل";
}

export interface AuditorResource {
  id: string;
  name: string;
  role: "رئيس فريق" | "مدقق أول" | "مدقق تقني" | "مدقق مالي" | "أخصائي احتيال";
  certifications: ("CIA" | "CISA" | "SOCPA" | "CRMA" | "CFE")[];
  specialization: "IT Audit" | "Financial Audit" | "Operational Audit" | "Governance & Risk";
  totalAnnualCapacityHours: number;
  allocatedHours: number;
  availableHours: number;
  utilizationRate: number; // Percentage
  assignedMissionsCount: number;
  efficiencyRating: number; // 1 to 5
}

export interface ResourceOptimizationResult {
  totalRequiredAuditHours: number;
  totalTeamCapacityHours: number;
  overallUtilizationRate: number;
  unassignedHoursCount: number;
  optimizationScore: number; // 0 to 100
  bottlenecks: string[];
  recommendations: string[];
  resourceAllocations: {
    entityId: string;
    entityName: string;
    assignedAuditorId: string;
    assignedAuditorName: string;
    allocatedHours: number;
    skillFitPercentage: number;
  }[];
}

// ---------------------------------------------------------------------------
// 1. AUDIT UNIVERSE DATASET
// ---------------------------------------------------------------------------
export const DEFAULT_AUDIT_UNIVERSE: AuditableEntity[] = [
  {
    id: "ENT-FIN-01",
    nameAr: "إدارة الخزينة والمدفوعات البنكية المركزية",
    nameEn: "Central Treasury & Banking Disbursements",
    category: "مالي",
    department: "القطاع المالي",
    inherentImpact: 5,
    inherentLikelihood: 4,
    controlMaturity: 3,
    riskVelocity: 5,
    regulatoryPenaltyWeight: 5,
    compositeRiskScore: 88,
    riskTier: "حرج جداً",
    strategicAlignment: ["حماية السيولة النقدية", "الامتثال لتعليمات البنك المركزي (SAMA)"],
    saudiRegulatoryRefs: ["نظام البنك المركزي السعودي", "معايير SOCPA للمدفوعات"],
    lastAuditedDate: "2024-04-15",
    monthsSinceLastAudit: 11,
    recommendedAuditCycleMonths: 6,
    estimatedEffortHours: 160,
    primaryAssignedSpecialization: "Financial Audit"
  },
  {
    id: "ENT-IT-01",
    nameAr: "البنية التحتية السحابية وقواعد بيانات العملاء (PDPL)",
    nameEn: "Cloud Infrastructure & Personal Data (PDPL)",
    category: "تقنية معلومات",
    department: "الإدارة العامة لتقنية المعلومات والأمن السيبراني",
    inherentImpact: 5,
    inherentLikelihood: 4,
    controlMaturity: 2,
    riskVelocity: 5,
    regulatoryPenaltyWeight: 5,
    compositeRiskScore: 92,
    riskTier: "حرج جداً",
    strategicAlignment: ["الأمن السيبراني الوطني (NCA)", "حماية خصوصية المواطنين"],
    saudiRegulatoryRefs: ["نظام حماية البيانات الشخصية السعودي (م/19)", "ضوابط ECC-1:2018 لسدايا والأمن السيبراني"],
    lastAuditedDate: "2024-01-10",
    monthsSinceLastAudit: 14,
    recommendedAuditCycleMonths: 6,
    estimatedEffortHours: 190,
    primaryAssignedSpecialization: "IT Audit"
  },
  {
    id: "ENT-PROC-01",
    nameAr: "المشتريات والعقود الحكومية وبوابة اعتماد",
    nameEn: "Public Procurement & Etimad Portal Alignment",
    category: "سلاسل إمداد",
    department: "إدارة العقود والمشتريات",
    inherentImpact: 4,
    inherentLikelihood: 4,
    controlMaturity: 3,
    riskVelocity: 4,
    regulatoryPenaltyWeight: 4,
    compositeRiskScore: 76,
    riskTier: "مرتفع",
    strategicAlignment: ["كفاءة الإنفاق الرأسمالي (إكسبرو)", "المحتوى المحلي والنزاهة"],
    saudiRegulatoryRefs: ["نظام المنافسات والمشتريات الحكومية", "لوائح هيئة المحتوى المحلي"],
    lastAuditedDate: "2024-06-20",
    monthsSinceLastAudit: 9,
    recommendedAuditCycleMonths: 12,
    estimatedEffortHours: 140,
    primaryAssignedSpecialization: "Operational Audit"
  },
  {
    id: "ENT-TAX-01",
    nameAr: "الفوترة الإلكترونية والامتثال الزكوي والضريبي (ZATCA)",
    nameEn: "ZATCA E-Invoicing (Fatoora) & Tax Compliance",
    category: "مالي",
    department: "إدارة الضرائب والزكاة",
    inherentImpact: 4,
    inherentLikelihood: 3,
    controlMaturity: 4,
    riskVelocity: 3,
    regulatoryPenaltyWeight: 5,
    compositeRiskScore: 71,
    riskTier: "مرتفع",
    strategicAlignment: ["الربط اللحظي مع منظومة زاتكا", "تجنب الغرامات المالية"],
    saudiRegulatoryRefs: ["لائحة الفوترة الإلكترونية المرحلة الثانية", "نظام ضريبة القيمة المضافة"],
    lastAuditedDate: "2024-08-15",
    monthsSinceLastAudit: 7,
    recommendedAuditCycleMonths: 12,
    estimatedEffortHours: 120,
    primaryAssignedSpecialization: "Financial Audit"
  },
  {
    id: "ENT-GOV-01",
    nameAr: "حوكمة مجلس الإدارة ولجان المراجعة وإفصاحات السوق (CMA)",
    nameEn: "Board Governance & CMA Regulatory Disclosures",
    category: "حوكمة وامتثال",
    department: "أمانة سر مجلس الإدارة والامتثال",
    inherentImpact: 5,
    inherentLikelihood: 2,
    controlMaturity: 4,
    riskVelocity: 3,
    regulatoryPenaltyWeight: 5,
    compositeRiskScore: 68,
    riskTier: "متوسط",
    strategicAlignment: ["حوكمة الشركات المدرجة", "شفافية المستثمرين"],
    saudiRegulatoryRefs: ["لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية (CMA)"],
    lastAuditedDate: "2024-03-01",
    monthsSinceLastAudit: 12,
    recommendedAuditCycleMonths: 12,
    estimatedEffortHours: 110,
    primaryAssignedSpecialization: "Governance & Risk"
  },
  {
    id: "ENT-HR-01",
    nameAr: "مسير الرواتب ونظام العمل والتوطين (GOSI & Nitaqat)",
    nameEn: "Payroll, Labor Law & Saudization (GOSI)",
    category: "موارد بشرية",
    department: "الموارد البشرية والعمليات",
    inherentImpact: 3,
    inherentLikelihood: 3,
    controlMaturity: 4,
    riskVelocity: 2,
    regulatoryPenaltyWeight: 3,
    compositeRiskScore: 48,
    riskTier: "متوسط",
    strategicAlignment: ["الالتزام بنسب التوطين", "منع التستر الوظيفي"],
    saudiRegulatoryRefs: ["نظام العمل السعودي ولوائحه التنفيذية", "لوائح التأمينات الاجتماعية"],
    lastAuditedDate: "2024-05-10",
    monthsSinceLastAudit: 10,
    recommendedAuditCycleMonths: 18,
    estimatedEffortHours: 90,
    primaryAssignedSpecialization: "Operational Audit"
  },
  {
    id: "ENT-FIX-01",
    nameAr: "الأصول الثابتة والمخازن الاستراتيجية وإدارة العهد",
    nameEn: "Fixed Assets & Strategic Warehouses Inventory",
    category: "تشغيلي",
    department: "إدارة المستودعات وسلاسل الإمداد",
    inherentImpact: 3,
    inherentLikelihood: 2,
    controlMaturity: 3,
    riskVelocity: 2,
    regulatoryPenaltyWeight: 2,
    compositeRiskScore: 36,
    riskTier: "منخفض",
    strategicAlignment: ["حماية الأصول الرأسمالية", "منع تلف المخزون"],
    saudiRegulatoryRefs: ["المعايير المحاسبية الدولية SOCPA للأصول الثابتة"],
    lastAuditedDate: "2024-09-01",
    monthsSinceLastAudit: 6,
    recommendedAuditCycleMonths: 24,
    estimatedEffortHours: 80,
    primaryAssignedSpecialization: "Operational Audit"
  }
];

// ---------------------------------------------------------------------------
// 2. AUDIT TEAM RESOURCES DATASET
// ---------------------------------------------------------------------------
export const DEFAULT_AUDITORS_TEAM: AuditorResource[] = [
  {
    id: "AUD-01",
    name: "سارة القحطاني، CISA",
    role: "مدقق تقني",
    certifications: ["CISA", "CRMA"],
    specialization: "IT Audit",
    totalAnnualCapacityHours: 1600,
    allocatedHours: 1140,
    availableHours: 460,
    utilizationRate: 71,
    assignedMissionsCount: 6,
    efficiencyRating: 4.9
  },
  {
    id: "AUD-02",
    name: "د. عمر الصالح، SOCPA",
    role: "رئيس فريق",
    certifications: ["SOCPA", "CIA", "CRMA"],
    specialization: "Governance & Risk",
    totalAnnualCapacityHours: 1600,
    allocatedHours: 1320,
    availableHours: 280,
    utilizationRate: 82,
    assignedMissionsCount: 8,
    efficiencyRating: 4.8
  },
  {
    id: "AUD-03",
    name: "أحمد الشريف، CIA",
    role: "مدقق أول",
    certifications: ["CIA", "CFE"],
    specialization: "Financial Audit",
    totalAnnualCapacityHours: 1600,
    allocatedHours: 1280,
    availableHours: 320,
    utilizationRate: 80,
    assignedMissionsCount: 7,
    efficiencyRating: 4.9
  },
  {
    id: "AUD-04",
    name: "نورة الدوسري، CFE",
    role: "أخصائي احتيال",
    certifications: ["CFE", "CIA"],
    specialization: "Operational Audit",
    totalAnnualCapacityHours: 1600,
    allocatedHours: 980,
    availableHours: 620,
    utilizationRate: 61,
    assignedMissionsCount: 5,
    efficiencyRating: 4.7
  }
];

// ---------------------------------------------------------------------------
// 3. AI RISK MATRIX & COMPOSITE SCORING ALGORITHM
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Multi-Variable Algorithm:
 * Calculates dynamic Composite Risk Score based on 5 non-linear dimensions
 */
export function calculateCompositeRiskScore(entity: {
  inherentImpact: number;
  inherentLikelihood: number;
  controlMaturity: number;
  riskVelocity: number;
  regulatoryPenaltyWeight: number;
}): { score: number; tier: "حرج جداً" | "مرتفع" | "متوسط" | "منخفض" } {
  // Inherent risk component (40% weight) -> max 25 * 4 = 100 * 0.40 = 40
  const inherentBase = (entity.inherentImpact * entity.inherentLikelihood) * 4;
  
  // Control factor (inverse: lower maturity increases risk) (25% weight)
  // Maturity 1 -> 100, Maturity 5 -> 20
  const controlDeficiency = (6 - entity.controlMaturity) * 20;

  // Risk Velocity factor (15% weight)
  const velocityScore = entity.riskVelocity * 20;

  // Saudi Regulatory Severity factor (20% weight)
  const regScore = entity.regulatoryPenaltyWeight * 20;

  const rawComposite = (inherentBase * 0.40) + (controlDeficiency * 0.25) + (velocityScore * 0.15) + (regScore * 0.20);
  const finalScore = Math.min(100, Math.max(10, Math.round(rawComposite)));

  let tier: "حرج جداً" | "مرتفع" | "متوسط" | "منخفض" = "منخفض";
  if (finalScore >= 80) tier = "حرج جداً";
  else if (finalScore >= 65) tier = "مرتفع";
  else if (finalScore >= 45) tier = "متوسط";

  return { score: finalScore, tier };
}

// ---------------------------------------------------------------------------
// 4. DYNAMIC AUDIT SCHEDULER ALGORITHM
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Algorithm: Generates prioritized dynamic audit schedule
 * integrating risk velocity, elapsed audit cycles, and regulatory constraints.
 */
export function generateDynamicAuditSchedule(
  universe: AuditableEntity[] = DEFAULT_AUDIT_UNIVERSE,
  team: AuditorResource[] = DEFAULT_AUDITORS_TEAM
): DynamicScheduleSlot[] {
  const currentYear = new Date().getFullYear();

  // Calculate dynamic urgency score for each entity
  const sortedEntities = [...universe].map(entity => {
    const overdueFactor = Math.max(0, entity.monthsSinceLastAudit - entity.recommendedAuditCycleMonths);
    const urgency = Math.round(
      (entity.compositeRiskScore * 0.55) + 
      (overdueFactor * 8) + 
      (entity.riskVelocity * 4) + 
      (entity.regulatoryPenaltyWeight * 3)
    );
    return { ...entity, urgency };
  }).sort((a, b) => b.urgency - a.urgency);

  const quarters: ("Q1" | "Q2" | "Q3" | "Q4")[] = ["Q1", "Q2", "Q3", "Q4"];
  const monthsMap = {
    Q1: ["يناير", "فبراير", "مارس"],
    Q2: ["أبريل", "مايو", "يونيو"],
    Q3: ["يوليو", "أغسطس", "سبتمبر"],
    Q4: ["أكتوبر", "نوفمبر", "ديسمبر"]
  };

  const schedule: DynamicScheduleSlot[] = [];

  sortedEntities.forEach((entity, idx) => {
    const qIndex = Math.min(3, Math.floor(idx / 2));
    const quarter = quarters[qIndex];
    const month = monthsMap[quarter][idx % 3];

    // Find best team member fit
    const matchedAuditor = team.find(a => a.specialization === entity.primaryAssignedSpecialization) || team[0];

    const startDay = (idx % 2 === 0) ? "01" : "15";
    const endDay = (idx % 2 === 0) ? "14" : "28";
    const monthNum = String(qIndex * 3 + (idx % 3) + 1).padStart(2, "0");

    schedule.push({
      quarter,
      monthName: month,
      entityId: entity.id,
      entityName: entity.nameAr,
      riskTier: entity.riskTier,
      urgencyScore: entity.urgency,
      assignedTeamLead: matchedAuditor.name,
      estimatedHours: entity.estimatedEffortHours,
      scheduledStartDate: `${currentYear}-${monthNum}-${startDay}`,
      scheduledEndDate: `${currentYear}-${monthNum}-${endDay}`,
      regulatoryDeadline: entity.regulatoryPenaltyWeight >= 4 ? `${currentYear}-${monthNum}-30` : undefined,
      triggerReason: entity.monthsSinceLastAudit > entity.recommendedAuditCycleMonths 
        ? `تجاوز دورة التدقيق الموصى بها بـ ${entity.monthsSinceLastAudit - entity.recommendedAuditCycleMonths} شهر وتزايد مؤشرات المخاطر`
        : `ارتفاع درجة المخاطر المركبة (${entity.compositeRiskScore}/100) ومتطلبات الامتثال النظامي`,
      status: idx === 0 ? "قيد التنفيذ" : idx < 3 ? "مجدول" : "مجدول"
    });
  });

  return schedule;
}

// ---------------------------------------------------------------------------
// 5. RESOURCE OPTIMIZATION ALGORITHM
// ---------------------------------------------------------------------------

/**
 * Patent-Grade Resource Optimizer:
 * Calculates constraint satisfaction, skill-match scores, and team utilization
 */
export function optimizeAuditResources(
  universe: AuditableEntity[] = DEFAULT_AUDIT_UNIVERSE,
  team: AuditorResource[] = DEFAULT_AUDITORS_TEAM
): ResourceOptimizationResult {
  const totalRequiredHours = universe.reduce((sum, e) => sum + e.estimatedEffortHours, 0);
  const totalCapacityHours = team.reduce((sum, a) => sum + a.totalAnnualCapacityHours, 0);
  const overallUtilization = Math.round((totalRequiredHours / (totalCapacityHours || 1)) * 100);

  const allocations = universe.map(entity => {
    // Score auditors based on specialization match, certs, and available capacity
    const candidates = team.map(auditor => {
      let fitScore = 60;
      if (auditor.specialization === entity.primaryAssignedSpecialization) fitScore += 25;
      if (entity.category === "تقنية معلومات" && auditor.certifications.includes("CISA")) fitScore += 15;
      if (entity.category === "مالي" && auditor.certifications.includes("SOCPA")) fitScore += 15;
      if (auditor.availableHours >= entity.estimatedEffortHours) fitScore += 10;
      return { auditor, fitScore };
    }).sort((a, b) => b.fitScore - a.fitScore);

    const chosen = candidates[0].auditor;
    const fitPercentage = candidates[0].fitScore;

    return {
      entityId: entity.id,
      entityName: entity.nameAr,
      assignedAuditorId: chosen.id,
      assignedAuditorName: chosen.name,
      allocatedHours: entity.estimatedEffortHours,
      skillFitPercentage: Math.min(100, fitPercentage)
    };
  });

  const avgFit = allocations.reduce((sum, a) => sum + a.skillFitPercentage, 0) / (allocations.length || 1);
  const optimizationScore = Math.round((avgFit * 0.7) + ((100 - Math.abs(75 - overallUtilization)) * 0.3));

  const bottlenecks: string[] = [];
  const recommendations: string[] = [];

  const itHoursRequired = universe.filter(e => e.primaryAssignedSpecialization === "IT Audit").reduce((s, e) => s + e.estimatedEffortHours, 0);
  const itCapacity = team.filter(a => a.specialization === "IT Audit").reduce((s, a) => s + a.totalAnnualCapacityHours, 0);

  if (itHoursRequired > itCapacity * 0.8) {
    bottlenecks.push(`ضغط تشغيلي مرتفع على تدقيق تقنية المعلومات والأمن السيبراني (${itHoursRequired} ساعة مطلوبة مقابل ${itCapacity} طاقة استيعابية).`);
    recommendations.push("توجيه الاستعانة بمدقق خارجي متخصص (Co-sourcing) أو تدريب مدقق إضافي للحصول على شهادة CISA.");
  }

  recommendations.push("إعادة جدولة مهام التدقيق المالي في الربع الثاني لتجنب التزامن مع إقفالات القوائم المالية السنوية وإقرارات زاتكا.");
  recommendations.push("اعتماد أسلوب التدقيق المستمر (CCM) لتقليص ساعات العمل الميداني بنسبة 25%.");

  return {
    totalRequiredAuditHours: totalRequiredHours,
    totalTeamCapacityHours: totalCapacityHours,
    overallUtilizationRate: overallUtilization,
    unassignedHoursCount: Math.max(0, totalCapacityHours - totalRequiredHours),
    optimizationScore,
    bottlenecks,
    recommendations,
    resourceAllocations: allocations
  };
}

// ---------------------------------------------------------------------------
// 6. COMBINED ASSURANCE & THREE LINES MODEL (GIAS 2024 STANDARD 9.5)
// ---------------------------------------------------------------------------

export interface CombinedAssuranceEntity {
  entityId: string;
  entityName: string;
  category: "مالي" | "تشغيلي" | "تقنية معلومات" | "حوكمة وامتثال" | "سلاسل إمداد" | "موارد بشرية";
  firstLine: {
    status: "ضوابط قوية" | "ضوابط متوسطة" | "ضوابط ضعيفة" | "غير محددة";
    score: number; // 0 - 100
    description: string;
  };
  secondLine: {
    status: "مغطى بالكامل" | "مغطى جزئياً" | "غير مشمول";
    score: number; // 0 - 100
    functions: string[]; // e.g. إدارة المخاطر، الالتزام، الأمن السيبراني
    description: string;
  };
  thirdLine: {
    status: "مدرج بالخطة السنوية" | "مغطى في الدورة السابقة" | "غير مشمول";
    score: number; // 0 - 100
    cycleStatus: string;
  };
  externalAssurance: {
    provider: string; // المراجع الخارجي / البنك المركزي / زاتكا
    coverage: "تأكيد كامل" | "فحص محدود" | "لا يوجد";
    score: number; // 0 - 100
  };
  compositeAssuranceScore: number; // 0 - 100
  gapStatus: "فجوة حرجة (Critical Gap)" | "فجوة متوسطة" | "تغطية متوازنة" | "ازدواجية رقابية (Audit Fatigue)";
  strategicRecommendation: string;
}

export const DEFAULT_COMBINED_ASSURANCE: CombinedAssuranceEntity[] = [
  {
    entityId: "ENT-FIN-01",
    entityName: "إدارة الخزينة والمدفوعات البنكية المركزية",
    category: "مالي",
    firstLine: {
      status: "ضوابط متوسطة",
      score: 65,
      description: "فصل مهام معتمد وتوقيعات مزدوجة، مع وجود استثناءات دورية في التسويات البنكية اليدوية."
    },
    secondLine: {
      status: "مغطى جزئياً",
      score: 70,
      functions: ["إدارة المخاطر المالية", "الالتزام المؤسسي"],
      description: "تقييم ربع سنوي لحدود السيولة والائتمان البنكي."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 95,
      cycleStatus: "مجدول في الربع الأول 2026 بجهد 160 ساعة"
    },
    externalAssurance: {
      provider: "مراجعة القوائم المالية السنوية (المراجع الخارجي - Big4)",
      coverage: "فحص محدود",
      score: 75
    },
    compositeAssuranceScore: 78,
    gapStatus: "تغطية متوازنة",
    strategicRecommendation: "تنسيق الفحص مع المراجع الخارجي للاعتماد على نتائج اختبارات الضوابط العامة وتقليص ساعات الفحص الميداني 20 ساعة."
  },
  {
    entityId: "ENT-IT-01",
    entityName: "البنية التحتية السحابية وقواعد بيانات العملاء (PDPL)",
    category: "تقنية معلومات",
    firstLine: {
      status: "ضوابط ضعيفة",
      score: 40,
      description: "نقص في تفعيل المصادقة متعددة العوامل لبعض الخوادم القديمة وتأخر تطبيق سياسات تشفير البيانات الحساسة."
    },
    secondLine: {
      status: "مغطى جزئياً",
      score: 55,
      functions: ["الأمن السيبراني (CISO)"],
      description: "فحص دوري للثغرات واختبار الاختراق نصف السنوي، مع وجود ملاحظات سيبرانية حرجة معلقة."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 95,
      cycleStatus: "أولوية قصوى Q1 2026 بواسطة مدقق CISA معتمد"
    },
    externalAssurance: {
      provider: "التدقيق الإلزامي لضوابط الهيئة الوطنية للأمن السيبراني (NCA)",
      coverage: "فحص محدود",
      score: 50
    },
    compositeAssuranceScore: 58,
    gapStatus: "فجوة حرجة (Critical Gap)",
    strategicRecommendation: "خطر سيبراني وتنظيمي مرتفع (نظام حماية البيانات الشخصية م/19)؛ يلزم تدقيق شامل مستقل مع الاستعانة بخبير أمن سيبراني خارجي (Co-sourcing)."
  },
  {
    entityId: "ENT-PROC-01",
    entityName: "المشتريات والعقود الحكومية وبوابة اعتماد",
    category: "سلاسل إمداد",
    firstLine: {
      status: "ضوابط قوية",
      score: 80,
      description: "مصفوفة صلاحيات إلكترونية مؤتمتة عبر بوابة اعتماد الحكومية ولجان تأهيل وفحص عروض نظامية."
    },
    secondLine: {
      status: "مغطى بالكامل",
      score: 85,
      functions: ["إدارة المخاطر", "إدارة الالتزام والمحتوى المحلي"],
      description: "مطابقة نسب المحتوى المحلي والتحقق الدوري من نظام المنافسات الحكومية الجديد."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 85,
      cycleStatus: "مجدول في الربع الثاني 2026"
    },
    externalAssurance: {
      provider: "فحص هيئة كفاءة الإنفاق والمشروعات الحكومية (إكسبرو) وهيئة المحتوى المحلي",
      coverage: "تأكيد كامل",
      score: 90
    },
    compositeAssuranceScore: 86,
    gapStatus: "ازدواجية رقابية (Audit Fatigue)",
    strategicRecommendation: "المنطقة تخضع لرقابة مكثفة من الخط الثاني وإكسبرو وهيئة المحتوى؛ يوصى بالاكتفاء باختبارات استباقية ذكية وتخفيض نطاق الفحص الميداني الروتيني بنسبة 30%."
  },
  {
    entityId: "ENT-TAX-01",
    entityName: "الفوترة الإلكترونية والامتثال الزكوي والضريبي (ZATCA)",
    category: "مالي",
    firstLine: {
      status: "ضوابط قوية",
      score: 85,
      description: "ربط تقني مشفر لحظي مع منصة فاتورة (ZATCA) ومطابقات آلية يومية لإقرارات القيمة المضافة."
    },
    secondLine: {
      status: "مغطى بالكامل",
      score: 80,
      functions: ["مستشار الضرائب والزكاة الداخلي", "إدارة الالتزام"],
      description: "مراجعة شهرية للإقرارات الضريبية قبل التقديم النهائي."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 85,
      cycleStatus: "مجدول في الربع الثاني 2026"
    },
    externalAssurance: {
      provider: "فاحص ضريبي وزكوي خارجي معتمد ومراجعات هيئة الزكاة والضريبة والجمارك",
      coverage: "تأكيد كامل",
      score: 90
    },
    compositeAssuranceScore: 86,
    gapStatus: "تغطية متوازنة",
    strategicRecommendation: "تنسيق متكامل والاعتماد على شهادات الفاحص الزكوي الخارجي لتفادي الازدواجية واستهداف النقاط الاستثنائية فقط."
  },
  {
    entityId: "ENT-GOV-01",
    entityName: "حوكمة مجلس الإدارة ولجان المراجعة وإفصاحات السوق (CMA)",
    category: "حوكمة وامتثال",
    firstLine: {
      status: "ضوابط قوية",
      score: 90,
      description: "لوائح حوكمة معتمدة من الجمعية العامة وأمانة سر إلكترونية لمحاضر الاجتماعات."
    },
    secondLine: {
      status: "مغطى بالكامل",
      score: 90,
      functions: ["إدارة الالتزام والحوكمة"],
      description: "مراقبة إفصاحات السوق والتعاملات مع الأطراف ذوي العلاقة دورياً."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 85,
      cycleStatus: "مجدول في الربع الثالث 2026"
    },
    externalAssurance: {
      provider: "مراجعة تقرير الحوكمة السنوي من المراجع الخارجي وهيئة السوق المالية",
      coverage: "تأكيد كامل",
      score: 85
    },
    compositeAssuranceScore: 88,
    gapStatus: "تغطية متوازنة",
    strategicRecommendation: "تغطية ممتازة ومتكاملة عبر كافة الخطوط؛ التركيز فقط على التحقق من تقييم أداء المجلس ومطابقة سياسات المكافآت."
  },
  {
    entityId: "ENT-HR-01",
    entityName: "مسير الرواتب ونظام العمل والتوطين (GOSI & Nitaqat)",
    category: "موارد بشرية",
    firstLine: {
      status: "ضوابط متوسطة",
      score: 70,
      description: "نظام إلكتروني للمسيرات وربط منصة قوى ومدد، مع رصد حالات استثنائية في احتساب نهاية الخدمة."
    },
    secondLine: {
      status: "مغطى جزئياً",
      score: 60,
      functions: ["الالتزام والرقابة الإدارية"],
      description: "متابعة نسب نطاقات واستحقاقات التأمينات الاجتماعية."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 75,
      cycleStatus: "مجدول في الربع الرابع 2026"
    },
    externalAssurance: {
      provider: "منصة مدد ومطابقات التأمينات الاجتماعية (GOSI)",
      coverage: "فحص محدود",
      score: 65
    },
    compositeAssuranceScore: 68,
    gapStatus: "تغطية متوازنة",
    strategicRecommendation: "تطبيق تدقيق مستمر (Continuous Audit) للمسيرات شهرياً لتخفيف وقت المراجعة السنوية."
  },
  {
    entityId: "ENT-FIX-01",
    entityName: "الأصول الثابتة والمخازن الاستراتيجية وإدارة العهد",
    category: "تشغيلي",
    firstLine: {
      status: "ضوابط ضعيفة",
      score: 45,
      description: "تأخر إجراء الجرد السنوي الشامل للأصول الثابتة وضعف ترقيم بعض الأصول المنقولة بين الفروع."
    },
    secondLine: {
      status: "غير مشمول",
      score: 30,
      functions: [],
      description: "غياب دور رقابي مخصص للخط الثاني على حركة الأصول المنقولة والمستودعات."
    },
    thirdLine: {
      status: "مدرج بالخطة السنوية",
      score: 80,
      cycleStatus: "مجدول في الربع الرابع 2026"
    },
    externalAssurance: {
      provider: "ملاحظات جرد المراجع الخارجي السنوي",
      coverage: "فحص محدود",
      score: 40
    },
    compositeAssuranceScore: 49,
    gapStatus: "فجوة متوسطة",
    strategicRecommendation: "توصية الإدارة العليا بتفعيل رقابة ذاتية بالخط الثاني (جرد مفاجئ مستمر) وشمول تقييم سلامة الأصول والمخازن في خطة التدقيق."
  }
];

export function calculateCombinedAssuranceMetrics(data: CombinedAssuranceEntity[] = DEFAULT_COMBINED_ASSURANCE) {
  const total = data.length || 1;
  const criticalGaps = data.filter(d => d.gapStatus.includes("فجوة حرجة")).length;
  const mediumGaps = data.filter(d => d.gapStatus.includes("فجوة متوسطة")).length;
  const balanced = data.filter(d => d.gapStatus.includes("تغطية متوازنة")).length;
  const fatigue = data.filter(d => d.gapStatus.includes("ازدواجية رقابية")).length;
  const avgCompositeScore = Math.round(data.reduce((s, d) => s + d.compositeAssuranceScore, 0) / total);

  return {
    totalEntities: total,
    criticalGapsCount: criticalGaps,
    mediumGapsCount: mediumGaps,
    balancedCount: balanced,
    fatigueCount: fatigue,
    overallAssuranceIndex: avgCompositeScore,
    giasComplianceNote: "متوافق مع المعيار الدولي 9.5 للتنسيق والاعتماد ونموذج خطوط الدفاع الثلاثة الصادر عن معهد المدققين الداخليين (IIA Three Lines Model)."
  };
}
