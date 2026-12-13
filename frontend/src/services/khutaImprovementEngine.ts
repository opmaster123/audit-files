// src/services/khutaImprovementEngine.ts
// Khuta Enterprise Improvement Plan Management Engine & Business Logic
// Governed by the Strict Traceability Chain:
// Indicator -> Gap -> Root Cause (5 Whys) -> Initiative -> Action -> Owner -> Deadline -> Measurement -> Impact

export type KhutaSectorMode = "governmental" | "corporate";

export type KhutaStageId =
  | "diagnosis"    // 1. التشخيص
  | "design"       // 2. تصميم التحسين
  | "execution"    // 3. التنفيذ
  | "monitoring"   // 4. المتابعة
  | "measurement"  // 5. القياس
  | "closure";     // 6. الإغلاق

export interface KhutaStageInfo {
  id: KhutaStageId;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitle: string;
  inputs: string[];
  outputs: string[];
  primaryOwnerRole: string;
  gateCriteria: string;
  status: "not_started" | "in_progress" | "completed";
}

export interface FiveWhysAnalysis {
  why1: string;
  why2: string;
  why3: string;
  why4: string;
  why5: string;
  rootCauseSummary: string;
  suggestedInitiative: string;
  analyzedBy: string;
  analysisDate: string;
}

export type ActionStatus = "not_started" | "in_progress" | "completed" | "delayed";

export interface KhutaActionItem {
  id: string;
  title: string;
  responsiblePerson: string;
  responsibleRole: string;
  department: string;
  startDate: string;
  targetDueDate: string;
  completionDate?: string;
  progressPercent: number;
  status: ActionStatus;
  requiredResources: string;
  deliverablesEvidence: string;
  notes?: string;
}

export type IndicatorStatusType = "critical" | "watch" | "good";
export type ImprovementPriority = "P1 - أولوية قصوى" | "P2 - أولوية متوسطة" | "P3 - أولوية منخفضة";

export interface KhutaIndicator {
  id: string;
  code: string;
  name: string;
  sector: string;
  unit: string;
  frequency: "يومي" | "أسبوعي" | "شهري" | "ربع سنوي" | "نصف سنوي" | "سنوي";
  dataSource: string;
  isInverse: boolean; // True if lower value is better (e.g. Complaints, Violation rate)
  
  targetValue: number;
  actualValue: number;
  achievementRate: number; // percentage %
  deviationRate: number;   // actual - target or %
  gapValue: number;        // target - actual
  status: IndicatorStatusType;
  
  strategicWeight: number; // 1 to 5
  expectedImpact: number;  // 1 to 5
  resolutionEase: number;  // 1 to 5
  priorityScore: number;   // calculated
  priority: ImprovementPriority;

  currentStage: KhutaStageId;
  fiveWhys: FiveWhysAnalysis;
  initiativeTitle: string;
  actionItems: KhutaActionItem[];

  postImprovementActual?: number;
  measuredImpactNotes?: string;
  isGapClosed: boolean;
  closureApprovedBy?: string;
  lessonsLearned?: string;
}

export interface KhutaApprovalRecord {
  level: 1 | 2 | 3;
  stageName: string;
  roleTitle: string;
  assigneeName: string;
  status: "pending" | "approved" | "returned";
  signedAt?: string;
  signatureStamp?: string;
  signatureImage?: string; // Interactive Canvas digital signature Data URL
  feedbackComments?: string;
}

export interface KhutaSuccessIndexWeights {
  actionsWeight: number; // default 40
  gapsWeight: number;    // default 35
  criticalWeight: number;// default 25
}

export interface KhutaNotificationAlert {
  id: string;
  type: "overdue" | "due_soon" | "missing_info" | "approval_needed";
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  indicatorCode?: string;
  actionId?: string;
  recipientName: string;
  recipientRole: string;
  daysRemainingOrDelayed?: number;
  timestamp: string;
}

export interface KhutaSupportRequirement {
  id: string;
  type: "بشري" | "مالي" | "تقني" | "لوجستي" | "حوكمي";
  title: string;
  description: string;
  requestedDepartment: string;
  fulfillmentStatus: "مكتمل" | "جاري التنسيق" | "معلق";
  urgency: "عالية" | "متوسطة" | "عادية";
}

export interface KhutaRiskAndChallenge {
  id: string;
  title: string;
  category: "تشغيلي" | "تقني" | "تنظيمي" | "بشري" | "ميزانية";
  probabilityScore: number; // 1 - 5
  impactScore: number;      // 1 - 5
  riskIndex: number;        // prob * impact (1 - 25)
  severityLevel: "حرج" | "متوسط" | "منخفض";
  responsePlan: string;
  riskOwner: string;
}

export interface KhutaCompositeSuccessIndex {
  onTimeActionsPercent: number;     // weighted
  closedGapsPercent: number;        // weighted
  criticalImprovementPercent: number;// weighted
  compositeIndexScore: number;       // overall 0 - 100%
  maturityLevelAr: string;
  ratingColor: string;
  appliedWeights: KhutaSuccessIndexWeights;
}

export interface KhutaPlanState {
  entityName: string;
  sectorMode: KhutaSectorMode;
  fiscalPeriod: string;
  preparationDate: string;
  planStatus: "مسودة" | "قيد المراجعة" | "معتمدة" | "جارية التنفيذ" | "مكتملة ومغلقة";
  planLeaderName: string;
  planLeaderRole: string;
  indicators: KhutaIndicator[];
  approvals: KhutaApprovalRecord[];
  supportRequirements: KhutaSupportRequirement[];
  risksAndChallenges: KhutaRiskAndChallenge[];
  auditLogs: { timestamp: string; user: string; action: string }[];
  successIndexWeights?: KhutaSuccessIndexWeights;
}

// ---------------------------------------------------------------------------
// Calculation Engines & Business Formulas
// ---------------------------------------------------------------------------

export function calculateAchievementRate(actual: number, target: number, isInverse: boolean = false): number {
  if (target === 0) return 100;
  if (!isInverse) {
    const rate = (actual / target) * 100;
    return Math.max(0, Math.round(rate * 10) / 10);
  } else {
    // For inverse indicators, lower actual is better. If actual <= target, 100%+
    if (actual <= 0) return 100;
    const rate = ((2 * target - actual) / target) * 100;
    return Math.max(0, Math.round(rate * 10) / 10);
  }
}

export function calculateGap(actual: number, target: number, isInverse: boolean = false): number {
  if (!isInverse) {
    return Math.round((target - actual) * 10) / 10;
  } else {
    // Inverse: Gap exists if actual > target
    return Math.round((actual - target) * 10) / 10;
  }
}

export function determineIndicatorStatus(
  achievementRate: number,
  greenThreshold: number = 90,
  yellowThreshold: number = 70
): IndicatorStatusType {
  if (achievementRate >= greenThreshold) return "good";
  if (achievementRate >= yellowThreshold) return "watch";
  return "critical";
}

export function calculatePriorityScore(
  gapValue: number,
  targetValue: number,
  strategicWeight: number = 3,
  expectedImpact: number = 3,
  resolutionEase: number = 3
): { score: number; priority: ImprovementPriority } {
  const normalizedGap = targetValue > 0 ? Math.min(100, Math.max(0, (gapValue / targetValue) * 100)) : 0;
  // Formula: Priority = (NormalizedGap * 0.40) + (StrategicWeight * 20 * 0.30) + (Impact * 20 * 0.20) + ((6 - resolutionEase) * 20 * 0.10)
  const score = Math.round(
    normalizedGap * 0.4 +
    strategicWeight * 20 * 0.3 +
    expectedImpact * 20 * 0.2 +
    (6 - resolutionEase) * 20 * 0.1
  );

  let priority: ImprovementPriority = "P3 - أولوية منخفضة";
  if (score >= 70) {
    priority = "P1 - أولوية قصوى";
  } else if (score >= 45) {
    priority = "P2 - أولوية متوسطة";
  }

  return { score, priority };
}

export function calculateCompositePlanSuccessIndex(
  indicators: KhutaIndicator[],
  customWeights?: KhutaSuccessIndexWeights
): KhutaCompositeSuccessIndex {
  const weights: KhutaSuccessIndexWeights = customWeights || {
    actionsWeight: 40,
    gapsWeight: 35,
    criticalWeight: 25
  };

  if (!indicators || indicators.length === 0) {
    return {
      onTimeActionsPercent: 0,
      closedGapsPercent: 0,
      criticalImprovementPercent: 0,
      compositeIndexScore: 0,
      maturityLevelAr: "لم يبدأ",
      ratingColor: "text-slate-400",
      appliedWeights: weights
    };
  }

  // 1. Actions on time
  const allActions = indicators.flatMap((i) => i.actionItems);
  const totalActions = allActions.length;
  const completedActions = allActions.filter((a) => a.status === "completed").length;
  const onTimeActionsPercent = totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0;

  // 2. Closed Gaps
  const totalIndicators = indicators.length;
  const closedGaps = indicators.filter((i) => i.isGapClosed || i.status === "good").length;
  const closedGapsPercent = Math.round((closedGaps / totalIndicators) * 100);

  // 3. Critical Improvements
  const initialCritical = indicators.filter((i) => i.achievementRate < 70);
  const improvedCritical = initialCritical.filter(
    (i) => (i.postImprovementActual || i.actualValue) > i.actualValue || i.isGapClosed
  );
  const criticalImprovementPercent =
    initialCritical.length > 0 ? Math.round((improvedCritical.length / initialCritical.length) * 100) : 100;

  // Normalization of weights to ensure 100% basis
  const totalWeight = weights.actionsWeight + weights.gapsWeight + weights.criticalWeight || 100;
  const normActions = weights.actionsWeight / totalWeight;
  const normGaps = weights.gapsWeight / totalWeight;
  const normCritical = weights.criticalWeight / totalWeight;

  const compositeIndexScore = Math.round(
    onTimeActionsPercent * normActions + closedGapsPercent * normGaps + criticalImprovementPercent * normCritical
  );

  let maturityLevelAr = "متقدم ونموذجي";
  let ratingColor = "text-emerald-600";
  if (compositeIndexScore < 50) {
    maturityLevelAr = "حرج ويحتاج تدخل فوري";
    ratingColor = "text-red-600";
  } else if (compositeIndexScore < 75) {
    maturityLevelAr = "تحت المراقبة والتحسين المستمر";
    ratingColor = "text-amber-600";
  } else if (compositeIndexScore < 90) {
    maturityLevelAr = "جيد ومستقر";
    ratingColor = "text-teal-600";
  }

  return {
    onTimeActionsPercent,
    closedGapsPercent,
    criticalImprovementPercent,
    compositeIndexScore,
    maturityLevelAr,
    ratingColor,
    appliedWeights: weights
  };
}

// ---------------------------------------------------------------------------
// AUTOMATED NOTIFICATION & ESCALATION ENGINE (DECISION 2)
// ---------------------------------------------------------------------------

export function generateAutomatedPlanAlerts(plan: KhutaPlanState): KhutaNotificationAlert[] {
  const alerts: KhutaNotificationAlert[] = [];
  const today = new Date();

  plan.indicators.forEach((kpi) => {
    kpi.actionItems.forEach((act) => {
      // 1. Missing Info check
      if (!act.responsiblePerson || act.responsiblePerson.includes("غير محدد") || !act.targetDueDate) {
        alerts.push({
          id: `alert-missing-${act.id}`,
          type: "missing_info",
          severity: "critical",
          title: `إجراء بدون إسناد أو موعد: ${kpi.name}`,
          description: `الإجراء (${act.title}) يفتقر لاسم المسؤول المباشر أو الموعد النهائي، وهو ما يخرق سلسلة الربط الإلزامية.`,
          indicatorCode: kpi.code,
          actionId: act.id,
          recipientName: "قائد الخطة / مالك المؤشر",
          recipientRole: "إشراف وحوكمة",
          timestamp: "تنبيه لحظي"
        });
      } else if (act.status !== "completed") {
        // Parse targetDueDate
        const dueDate = new Date(act.targetDueDate);
        if (!isNaN(dueDate.getTime())) {
          const diffTime = dueDate.getTime() - today.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays < 0) {
            // Overdue -> Red Escalation
            alerts.push({
              id: `alert-overdue-${act.id}`,
              type: "overdue",
              severity: "critical",
              title: `تصعيد أحمر: تأخر إجراء (${act.title})`,
              description: `تأخر الإجراء بمقدار ${Math.abs(diffDays)} يوماً عن موعد التسليم (${act.targetDueDate}). تم تصعيده للإدارة العليا.`,
              indicatorCode: kpi.code,
              actionId: act.id,
              recipientName: act.responsiblePerson,
              recipientRole: act.responsibleRole,
              daysRemainingOrDelayed: Math.abs(diffDays),
              timestamp: "تصعيد فوري"
            });
          } else if (diffDays <= 5) {
            // Due soon (within 5 days) -> Yellow warning
            alerts.push({
              id: `alert-duesoon-${act.id}`,
              type: "due_soon",
              severity: "warning",
              title: `تنبيه استباقي: اقتراب استحقاق إجراء (${act.title})`,
              description: `يتبقى ${diffDays} أيام فقط حتى الموعد النهائي المعتمد (${act.targetDueDate}). يرجى استكمال الشواهد.`,
              indicatorCode: kpi.code,
              actionId: act.id,
              recipientName: act.responsiblePerson,
              recipientRole: act.responsibleRole,
              daysRemainingOrDelayed: diffDays,
              timestamp: "تنبيه 5 أيام"
            });
          }
        }
      }
    });
  });

  // Approvals Pending alerts
  plan.approvals.forEach((app) => {
    if (app.status === "pending") {
      alerts.push({
        id: `alert-app-${app.level}`,
        type: "approval_needed",
        severity: "info",
        title: `بانتظار الاعتماد الرقمي للمستوى ${app.level}: ${app.stageName}`,
        description: `المستوى بانتظار مراجعة وتوقيع (${app.assigneeName} - ${app.roleTitle}).`,
        recipientName: app.assigneeName,
        recipientRole: app.roleTitle,
        timestamp: "طلب اعتماد معلق"
      });
    }
  });

  return alerts;
}

// ---------------------------------------------------------------------------
// CSV EXPORT & IMPORT ENGINE (DECISION 1)
// ---------------------------------------------------------------------------

export function exportPlanToCsv(plan: KhutaPlanState): string {
  const bom = "\uFEFF"; // UTF-8 BOM for flawless Arabic Excel support
  const headers = [
    "كود المؤشر",
    "اسم المؤشر",
    "القطاع",
    "الوحدة",
    "دورية القياس",
    "المستهدف",
    "الفعلي",
    "نسبة الإنجاز %",
    "الانحراف",
    "الفجوة",
    "الحالة",
    "أولوية التحسين",
    "السبب الجذري",
    "المبادرة التصحيحية",
    "الإجراء التنفيذي",
    "المسؤول",
    "الصفة الوظيفية",
    "تاريخ البدء",
    "الموعد المستهدف",
    "حالة الإجراء",
    "شواهد المخرجات"
  ];

  const rows: string[] = [];

  plan.indicators.forEach((kpi) => {
    kpi.actionItems.forEach((act) => {
      const row = [
        `"${kpi.code}"`,
        `"${kpi.name.replace(/"/g, '""')}"`,
        `"${kpi.sector}"`,
        `"${kpi.unit}"`,
        `"${kpi.frequency}"`,
        kpi.targetValue,
        kpi.actualValue,
        `${kpi.achievementRate}%`,
        kpi.deviationRate,
        kpi.gapValue,
        `"${kpi.status === "good" ? "جيد" : kpi.status === "watch" ? "تحت المراقبة" : "حرج"}"`,
        `"${kpi.priority}"`,
        `"${kpi.fiveWhys.rootCauseSummary.replace(/"/g, '""')}"`,
        `"${kpi.initiativeTitle.replace(/"/g, '""')}"`,
        `"${act.title.replace(/"/g, '""')}"`,
        `"${act.responsiblePerson}"`,
        `"${act.responsibleRole}"`,
        `"${act.startDate || ""}"`,
        `"${act.targetDueDate || ""}"`,
        `"${act.status}"`,
        `"${(act.deliverablesEvidence || "").replace(/"/g, '""')}"`
      ];
      rows.push(row.join(","));
    });
  });

  return bom + [headers.join(","), ...rows].join("\r\n");
}

export function parseCsvToIndicators(
  csvText: string,
  sectorMode: KhutaSectorMode
): { indicators: KhutaIndicator[]; count: number; error?: string } {
  try {
    const cleanText = csvText.replace(/^\uFEFF/, "");
    const lines = cleanText.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length <= 1) {
      return { indicators: [], count: 0, error: "الملف فارغ أو لا يحتوي على صفوف بيانات صالحة" };
    }

    // Auto-detect delimiter: comma or semicolon (standard for Arabic Windows Excel)
    const headerLine = lines[0];
    const delimiter = (headerLine.includes(";") && headerLine.split(";").length > headerLine.split(",").length) ? ";" : ",";

    const splitCsvLine = (lineStr: string, delim: string): string[] => {
      const cols: string[] = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < lineStr.length; i++) {
        const ch = lineStr[i];
        if (ch === '"') {
          if (inQuotes && lineStr[i + 1] === '"') {
            cur += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (ch === delim && !inQuotes) {
          cols.push(cur.trim().replace(/^"|"$/g, ""));
          cur = "";
        } else {
          cur += ch;
        }
      }
      cols.push(cur.trim().replace(/^"|"$/g, ""));
      return cols;
    };

    // Skip header line
    const dataLines = lines.slice(1);
    const parsedIndicators: KhutaIndicator[] = [];

    dataLines.forEach((line, idx) => {
      const cleanCols = splitCsvLine(line, delimiter);
      if (cleanCols.length < 5) return;
      
      const code = cleanCols[0] || `KPI-IMP-${100 + idx}`;
      const name = cleanCols[1] || `مؤشر مستورد ${idx + 1}`;
      const sector = cleanCols[2] || "العمليات";
      const unit = cleanCols[3] || "%";
      const frequency = (cleanCols[4] as any) || "شهري";
      const target = parseFloat(cleanCols[5]) || 100;
      const actual = parseFloat(cleanCols[6]) || 60;
      const rootCause = cleanCols[12] || "تحليل أسباب الفجوة التشغيلية";
      const initiative = cleanCols[13] || "مبادرة التحسين وضبط الجودة";
      const actionTitle = cleanCols[14] || "تنفيذ حزمة الإجراءات التصحيحية";
      const owner = cleanCols[15] || "مسؤول الإجراء";
      const role = cleanCols[16] || "أخصائي الأداء";
      const startDate = cleanCols[17] || "2026-03-01";
      const dueDate = cleanCols[18] || "2026-04-30";
      const statusRaw = cleanCols[19] || "in_progress";
      const evidence = cleanCols[20] || "تقرير الإنجاز الميداني المعتمد";

      const rate = calculateAchievementRate(actual, target, false);
      const gap = calculateGap(actual, target, false);
      const status = determineIndicatorStatus(rate);
      const { score, priority } = calculatePriorityScore(gap, target, 4, 4, 3);

      const indicator: KhutaIndicator = {
        id: `csv-imp-${Date.now()}-${idx}`,
        code,
        name,
        sector,
        unit,
        frequency: frequency === "ربع سنوي" ? "ربع سنوي" : "شهري",
        dataSource: "استيراد مباشر من ملف Excel / CSV",
        isInverse: false,
        targetValue: target,
        actualValue: actual,
        achievementRate: rate,
        deviationRate: Math.round((actual - target) * 10) / 10,
        gapValue: gap,
        status,
        strategicWeight: 4,
        expectedImpact: 4,
        resolutionEase: 3,
        priorityScore: score,
        priority,
        currentStage: "execution",
        fiveWhys: {
          why1: `لماذا توجد فجوة أداء بمقدار ${gap} ${unit}؟ (مستورد من السجل).`,
          why2: "لماذا لم تستجب آليات العمل الحالية؟ (تأخر إجراءات المتابعة).",
          why3: "لماذا يوجد تأخر؟ (الحاجة لتأهيل الموارد والأتمتة).",
          why4: "لماذا لم تتم الأتمتة؟ (تأخر الربط التقني والجدولة).",
          why5: `السبب الجذري: ${rootCause}.`,
          rootCauseSummary: rootCause,
          suggestedInitiative: initiative,
          analyzedBy: owner,
          analysisDate: new Date().toISOString().substring(0, 10)
        },
        initiativeTitle: initiative,
        actionItems: [
          {
            id: `act-csv-${Date.now()}-${idx}`,
            title: actionTitle,
            responsiblePerson: owner,
            responsibleRole: role,
            department: sector,
            startDate,
            targetDueDate: dueDate,
            progressPercent: statusRaw.includes("complete") || statusRaw.includes("مكتمل") ? 100 : 35,
            status: statusRaw.includes("complete") || statusRaw.includes("مكتمل") ? "completed" : "in_progress",
            requiredResources: "موارد تشغيلية وتقنية معتمدة",
            deliverablesEvidence: evidence
          }
        ],
        isGapClosed: status === "good"
      };

      parsedIndicators.push(indicator);
    });

    return { indicators: parsedIndicators, count: parsedIndicators.length };
  } catch (err: any) {
    return { indicators: [], count: 0, error: err?.message || "خطأ أثناء معالجة ملف CSV" };
  }
}

// ---------------------------------------------------------------------------
// STAGE-GATES DEFINITIONS (6 STAGES)
// ---------------------------------------------------------------------------

export const KHUTA_STAGES_INFO: KhutaStageInfo[] = [
  {
    id: "diagnosis",
    order: 1,
    titleAr: "١. التشخيص وتحديد الفجوة",
    titleEn: "Diagnosis & Gap Analysis",
    subtitle: "تحليل الوضع الراهن واستكشاف الأسباب الجذرية (5 Whys)",
    inputs: ["البيانات الفعلية للمؤشر", "قيم المستهدف المعتمدة", "سجلات الأداء التاريخية"],
    outputs: ["حجم الفجوة الدقيق", "شجرة الأسباب الجذرية 5 Whys", "تقرير التشخيص المبدئي"],
    primaryOwnerRole: "مالك المؤشر (KPI Owner)",
    gateCriteria: "توثيق كافة أسئلة الـ 5 Whys واعتماد السبب الجذري قبل الانتقال.",
    status: "completed"
  },
  {
    id: "design",
    order: 2,
    titleAr: "٢. تصميم خطة التحسين",
    titleEn: "Improvement Design",
    subtitle: "صياغة المبادرات وتفكيكها إلى إجراءات تصحيحية محددة",
    inputs: ["مخرجات التشخيص والسبب الجذري", "الموارد المتاحة", "أولويات الأداء"],
    outputs: ["مبادرة المعالجة", "جدول الإجراءات التنفيذية", "مصفوفة الصلاحيات والمواعيد"],
    primaryOwnerRole: "فريق التميز المؤسسي ومسؤول الإجراء",
    gateCriteria: "ربط كل إجراء بمسؤول وتاريخ محدد واعتماد الخطة من مراجع الجودة.",
    status: "completed"
  },
  {
    id: "execution",
    order: 3,
    titleAr: "٣. التنفيذ الميداني",
    titleEn: "Execution & Implementation",
    subtitle: "تحويل الإجراءات لمهام ملموسة وجمع الشواهد والمرفقات",
    inputs: ["خطة الإجراءات المعتمدة", "الموازنات والدعم المعتمد"],
    outputs: ["شواهد التنفيذ", "سجلات الإنجاز الميداني", "نسب التقدم المحرزة"],
    primaryOwnerRole: "مسؤول الإجراء (Action Owner)",
    gateCriteria: "وصول نسبة تنفيذ الإجراءات إلى 100% وإرفاق شواهد المخرجات.",
    status: "in_progress"
  },
  {
    id: "monitoring",
    order: 4,
    titleAr: "٤. المتابعة والمعالجة",
    titleEn: "Monitoring & Governance",
    subtitle: "رصد الانحرافات وحل التحديات وتصعيد المعوقات أولاً بأول",
    inputs: ["تقارير التقدم الأسبوعية", "سجل التحديات والمخاطر"],
    outputs: ["سجل الدعم والتصعيد", "معالجات الانحرافات اللوجستية والتقنية"],
    primaryOwnerRole: "قائد الخطة (Plan Leader)",
    gateCriteria: "عدم وجود أي إجراء متأخر دون خطة تصعيد أو مبرر رسمي معتمد.",
    status: "in_progress"
  },
  {
    id: "measurement",
    order: 5,
    titleAr: "٥. القياس وحساب الأثر",
    titleEn: "Measurement & Impact",
    subtitle: "إعادة قياس المؤشر بعد التنفيذ ومقارنة قبل/بعد",
    inputs: ["قراءة المؤشر اللاحقة للتنفيذ", "شواهد الأثر الفعلي"],
    outputs: ["نسبة سد الفجوة", "مصفوفة المقارنة قبل وبعد المعالجة", "حجم الأثر المحقق"],
    primaryOwnerRole: "مالك المؤشر ومحلل الأداء",
    gateCriteria: "تحقيق المستهدف الفعلي أو تقليص الفجوة بما لا يقل عن 80%.",
    status: "not_started"
  },
  {
    id: "closure",
    order: 6,
    titleAr: "٦. الإغلاق والأرشفة المؤسسية",
    titleEn: "Closure & Knowledge Archival",
    subtitle: "التحقق النهائي، الاعتماد الإداري، وتوثيق الدروس المستفادة",
    inputs: ["تقرير الأثر المعتمد", "مصفوفة التدقيق والامتثال"],
    outputs: ["شهادة إغلاق الفجوة", "سجل الدروس المستفادة في بنك المعرفة"],
    primaryOwnerRole: "الإدارة العليا واللجنة التنفيذية",
    gateCriteria: "اعتماد ثلاثي مكتمل وأرشفة الدروس المستفادة بنجاح.",
    status: "not_started"
  }
];

// ---------------------------------------------------------------------------
// DEFAULT DUAL DATASETS: GOVERNMENTAL / MUNICIPAL & CORPORATE
// ---------------------------------------------------------------------------

export const DEFAULT_GOVERNMENTAL_PLAN: KhutaPlanState = {
  entityName: "أمانة العاصمة المقدسة - وكالة الرقابة والبلديات الفرعية",
  sectorMode: "governmental",
  fiscalPeriod: "الربع السنوي الثاني 2026 (Q2 2026)",
  preparationDate: "15 رجب 1447هـ / 15 مارس 2026",
  planStatus: "جارية التنفيذ",
  planLeaderName: "د. عبد الله بن خالد الشريف",
  planLeaderRole: "وكيل الأمين للتحول الرقمي والتميز المؤسسي",
  indicators: [
    {
      id: "gov-kpi-1",
      code: "MUN-014",
      name: "نسبة الامتثال لمعايير الرقابة البلدية ومعالجة التشوه البصري",
      sector: "البلديات والشؤون الحضرية",
      unit: "%",
      frequency: "شهري",
      dataSource: "منصة بلدي ومنظومة التفتيش والرقابة الميدانية",
      isInverse: false,
      targetValue: 95,
      actualValue: 62.5,
      achievementRate: 65.8,
      deviationRate: -32.5,
      gapValue: 32.5,
      status: "critical",
      strategicWeight: 5,
      expectedImpact: 5,
      resolutionEase: 3,
      priorityScore: 88,
      priority: "P1 - أولوية قصوى",
      currentStage: "execution",
      fiveWhys: {
        why1: "لماذا انخفضت نسبة الامتثال لمعايير الرقابة البلدية إلى 62.5%؟ (تراكم البلاغات وتأخر الجولات التفتيشية).",
        why2: "لماذا تأخرت الجولات التفتيشية؟ (نقص سيارات التفتيش المجهزة بالماسحات الذكية في البلديات الطرفية).",
        why3: "لماذا يوجد نقص في التجهيزات؟ (تأخر طرح مناقصة أجهزة الرصد الآلي المتنقلة).",
        why4: "لماذا تأخرت المناقصة؟ (تعديل كراسة الشروط لتتوافق مع معايير منصة بلدي المحدثة).",
        why5: "لماذا لم تُحدّث الكراسة مسبقاً؟ (غياب آلية تنسيق مسبق بين فريق العمليات وإدارة العقود والمشتريات - السبب الجذري).",
        rootCauseSummary: "غياب التكامل الاستباقي بين إدارة الرقابة الميدانية وإدارة العقود لتجديد عقود الدعم اللوجستي وتجهيز أجهزة المسح الذكي قبل مواسم الذروة.",
        suggestedInitiative: "مبادرة «الرقابة الذكية اللحظية»: أتمتة مسارات التفتيش وتوفير 25 وحدة رصد رقمية مدعومة بالذكاء الاصطناعي.",
        analyzedBy: "م. فهد القرشي (رئيس بلدية المعابدة)",
        analysisDate: "2026-03-01"
      },
      initiativeTitle: "مبادرة الرقابة البلدية الذكية وسرعة الاستجابة لبلاغات التشوه",
      actionItems: [
        {
          id: "act-gov-101",
          title: "إعادة توزيع فرق التفتيش الميداني جغرافياً حسب خريطة الكثافة والبلاغات",
          responsiblePerson: "م. تركي المطيري",
          responsibleRole: "مدير الرقابة الميدانية",
          department: "إدارة الرقابة الشاملة",
          startDate: "2026-03-10",
          targetDueDate: "2026-03-25",
          completionDate: "2026-03-24",
          progressPercent: 100,
          status: "completed",
          requiredResources: "أجهزة تابلت + خرائط GIS تفاعلية",
          deliverablesEvidence: "محضر اعتماد خطة التوزيع الميداني الجديد ومسارات الفرق"
        },
        {
          id: "act-gov-102",
          title: "ربط أجهزة التفتيش الرقمية بنظام الفلترة الآلي لمنصة بلدي",
          responsiblePerson: "م. حسام الحربي",
          responsibleRole: "مهندس نظم وحلول تقنية",
          department: "الإدارة العامة لتقنية المعلومات",
          startDate: "2026-03-20",
          targetDueDate: "2026-04-10",
          progressPercent: 75,
          status: "in_progress",
          requiredResources: "واجهات برمجة التطبيقات API + تدريب المفتشين",
          deliverablesEvidence: "تقرير الربط التجريبي للبيانات اللحظية"
        },
        {
          id: "act-gov-103",
          title: "إطلاق حملة تصحيحية مركزة بالتعاون مع المقاولين المعتمدين في الأحياء الحرجة",
          responsiblePerson: "أ. سلطان الزهراني",
          responsibleRole: "منسق مشروعات المقاولين",
          department: "إدارة التشغيل والصيانة",
          startDate: "2026-04-01",
          targetDueDate: "2026-04-20",
          progressPercent: 30,
          status: "in_progress",
          requiredResources: "فرق طوارئ ومعدات إزالة فورية",
          deliverablesEvidence: "سجل متابعة الأعمال المنجزة والشهادات المصورة"
        }
      ],
      postImprovementActual: 84.0,
      measuredImpactNotes: "ارتفاع نسبة الامتثال الأولي بعد الحملة المركزة من 62.5% إلى 84% وتقليص فجوة البلاغات بنسبة 66%.",
      isGapClosed: false
    },
    {
      id: "gov-kpi-2",
      code: "MUN-028",
      name: "متوسط زمن إصدار وتجديد الرخص المهنية والإنشائية الفورية",
      sector: "الخدمات وتراخيص الأعمال",
      unit: "يوم عمل",
      frequency: "شهري",
      dataSource: "بوابة التراخيص الإلكترونية الوطنية",
      isInverse: true, // Lower is better!
      targetValue: 2.0,
      actualValue: 5.4,
      achievementRate: 66.0,
      deviationRate: 3.4,
      gapValue: 3.4,
      status: "critical",
      strategicWeight: 5,
      expectedImpact: 4,
      resolutionEase: 4,
      priorityScore: 82,
      priority: "P1 - أولوية قصوى",
      currentStage: "execution",
      fiveWhys: {
        why1: "لماذا يستغرق إصدار الرخصة 5.4 أيام بدلاً من يومين؟ (تأخر موافقة المخططات الفنية من قسم دراسة السلامة).",
        why2: "لماذا تتأخر دراسة المخططات؟ (ارتفاع معدل رفض الملفات غير المكتملة وإعادة طلب المرفقات).",
        why3: "لماذا يقدم المكاتب الهندسية ملفات غير مكتملة؟ (عدم وضوح دليل الاشتراطات المحدث والتحقق المسبق).",
        why4: "لماذا لا يوجد تدقيق آلي قبل الرفع؟ (غياب محرك الفحص الآلي للمخططات الهندسية قبل التقديم).",
        why5: "لماذا لم يُفعل الفحص الآلي؟ (تأخر ربط منصة فحص المكاتب المعتمدة بمركز البيانات المشترك - السبب الجذري).",
        rootCauseSummary: "غياب أداة التدقيق الرقمي المسبق لسلامة المستندات والمخططات قبل دخولها في طابور الاعتماد الهندسي.",
        suggestedInitiative: "تفعيل خدمة «التدقيق الهندسي الذكي الفوري» وتأهيل المكاتب الاستشارية المعتمدة.",
        analyzedBy: "م. رامي عسيري (مدير التراخيص)",
        analysisDate: "2026-03-05"
      },
      initiativeTitle: "مبادرة مسار الترخيص الذكي فائق السرعة (Express Licensing)",
      actionItems: [
        {
          id: "act-gov-201",
          title: "إطلاق أداة التحقق التلقائي من الاشتراطات الهندسية ومرفقات الدفاع المدني",
          responsiblePerson: "م. ماجد السلمي",
          responsibleRole: "مدير البرمجيات الحكومية",
          department: "التحول الرقمي",
          startDate: "2026-03-12",
          targetDueDate: "2026-03-30",
          completionDate: "2026-03-29",
          progressPercent: 100,
          status: "completed",
          requiredResources: "بيئة سحابية حكومية + حزمة برمجية OCR",
          deliverablesEvidence: "رابط النظام التجريبي وشهادة الفحص التقني"
        },
        {
          id: "act-gov-202",
          title: "ورشة عمل تدريبية إلزامية لـ 80 مكتباً هندسياً معتمداً على المتطلبات السريعة",
          responsiblePerson: "م. وفاء الجهني",
          responsibleRole: "أخصائية علاقات القطاع الهندسي",
          department: "التراخيص المهنية",
          startDate: "2026-04-02",
          targetDueDate: "2026-04-12",
          progressPercent: 60,
          status: "in_progress",
          requiredResources: "قاعة تدريب تفاعلية + دليل المستفيد الرقمي",
          deliverablesEvidence: "قائمة الحضور وسجلات اجتياز الاختبار القصير"
        }
      ],
      postImprovementActual: 2.8,
      measuredImpactNotes: "انخفاض زمن المعالجة من 5.4 أيام إلى 2.8 يوم واقتراب المؤشر من المستهدف (2 يوم).",
      isGapClosed: false
    },
    {
      id: "gov-kpi-3",
      code: "MUN-037",
      name: "معدل الرضا العام للمستفيدين عن الخدمات البلدية الميدانية",
      sector: "تجربة العميل وخدمة المستفيدين",
      unit: "%",
      frequency: "ربع سنوي",
      dataSource: "منصة قياس رضا المستفيدين (مركز أداء)",
      isInverse: false,
      targetValue: 88,
      actualValue: 76.5,
      achievementRate: 86.9,
      deviationRate: -11.5,
      gapValue: 11.5,
      status: "watch",
      strategicWeight: 4,
      expectedImpact: 4,
      resolutionEase: 3,
      priorityScore: 64,
      priority: "P2 - أولوية متوسطة",
      currentStage: "monitoring",
      fiveWhys: {
        why1: "لماذا رضا المستفيدين عند 76.5% فقط؟ (تأخر إغلاق شكاوى صيانة الإنارة والحفر الوعائية).",
        why2: "لماذا تتأخر أعمال الصيانة؟ (تأخر فرق الطوارئ في استلام إشعار البلاغ بالوقت الفعلي).",
        why3: "لماذا لا يصل الإشعار فوراً؟ (الاعتماد على إسناد يدوي للمهام اليومية عبر المشرفين).",
        why4: "لماذا الإسناد يدوي؟ (عدم استكمال تدريب مقاولي الباطن على تطبيق الإسناد الجغرافي الذكي).",
        why5: "لماذا لم يكتمل التدريب؟ (غياب بند التزام تدريبي واضح في كراسة المقاولات القديمة - السبب الجذري).",
        rootCauseSummary: "عدم تفعيل الإسناد الجغرافي الآلي المباشر لفرق المقاولين فور تقديم البلاغ في النظام.",
        suggestedInitiative: "نظام التوجيه الميداني التلقائي لفرق الصيانة مع قياس وقت الإغلاق الفعلي.",
        analyzedBy: "أ. نورة الغامدي (مديرة تجربة المستفيد)",
        analysisDate: "2026-03-08"
      },
      initiativeTitle: "مبادرة صوت المواطن والاستجابة الفورية للصيانة البلدية",
      actionItems: [
        {
          id: "act-gov-301",
          title: "تفعيل الإسناد الآلي لبلاغات 940 الميدانية لأقرب فرقة صيانة عبر GPS",
          responsiblePerson: "م. إبراهيم الخالدي",
          responsibleRole: "مدير مركز العمليات والطوارئ",
          department: "مركز 940 والأزمات",
          startDate: "2026-03-15",
          targetDueDate: "2026-04-05",
          progressPercent: 90,
          status: "in_progress",
          requiredResources: "تطبيق موبايل السائقين + لوحة تتبع GPS",
          deliverablesEvidence: "لوحة التحكم الحية وتقرير أزمنة التحرك"
        }
      ],
      postImprovementActual: 82.0,
      measuredImpactNotes: "ارتفاع ملحوظ في مؤشر الرضا الشهري إلى 82% بعد تفعيل التتبع اللحظي.",
      isGapClosed: false
    },
    {
      id: "gov-kpi-4",
      code: "MUN-051",
      name: "نسبة إغلاق ملاحظات ديوان المحاسبة والجهات الرقابية في الموعد النظامي",
      sector: "الحوكمة والالتزام والتدقيق الداخلي",
      unit: "%",
      frequency: "ربع سنوي",
      dataSource: "سجل التدقيق والمطابقة - منصة شامل",
      isInverse: false,
      targetValue: 95,
      actualValue: 92.0,
      achievementRate: 96.8,
      deviationRate: -3.0,
      gapValue: 3.0,
      status: "good",
      strategicWeight: 5,
      expectedImpact: 4,
      resolutionEase: 4,
      priorityScore: 48,
      priority: "P3 - أولوية منخفضة",
      currentStage: "measurement",
      fiveWhys: {
        why1: "لماذا لم تصل نسبة الإغلاق إلى 95%؟ (تأخر مستندات التسوية لعمليات توريد سابقة).",
        why2: "لماذا تأخرت مستندات التوريد؟ (حفظها بالأرشيف الورقي للفرع وعدم اكتمال الفهرسة الرقمية).",
        why3: "لماذا لم تفهرس؟ (انشغال الفريق بأرشفة المعاملات الحالية أولاً).",
        why4: "لماذا لا توجد أرشفة فورية؟ (غياب أجهزة المسح الضوئي عالية السرعة في المكاتب الفرعية).",
        why5: "لماذا غابت؟ (عدم تضمينها في خطة موازنة التحول للأرشفة الإلكترونية - السبب الجذري).",
        rootCauseSummary: "تأخر رقمنة بعض مستندات الصرف القديمة في الأرشيف المالي للبلديات الفرعية.",
        suggestedInitiative: "الربط المباشر مع منصة شامل الوطنية والأرشفة الرقمية المتزامنة للمرفقات.",
        analyzedBy: "أ. عبد المحسن العتيبي (مدير المراجعة الداخلية)",
        analysisDate: "2026-03-02"
      },
      initiativeTitle: "مبادرة الأرشفة والامتثال الرقابي الذاتي اللحظي",
      actionItems: [
        {
          id: "act-gov-401",
          title: "استكمال رقمنة ملفات الصرف القديمة ورفعها على منصة التدقيق الداخلي",
          responsiblePerson: "أ. رائد الثقفي",
          responsibleRole: "رئيس قسم التوثيق والرقابة",
          department: "المراجعة الداخلية",
          startDate: "2026-03-01",
          targetDueDate: "2026-03-20",
          completionDate: "2026-03-18",
          progressPercent: 100,
          status: "completed",
          requiredResources: "فريق المسح الرقمي + سعة تخزين سحابية",
          deliverablesEvidence: "محضر الإغلاق المالي ومطابقة منصة شامل"
        }
      ],
      postImprovementActual: 96.0,
      measuredImpactNotes: "تم إغلاق كافة الملاحظات العالقة وتجاوز المستهدف بالوصول لنسبة 96%.",
      isGapClosed: true,
      closureApprovedBy: "د. عبد الله الشريف (وكيل الأمين)",
      lessonsLearned: "إلزام الإدارات المالية برفع الوثائق المعززة رقمياً قبل اعتماد أوامر الصرف نهائياً."
    }
  ],
  approvals: [
    {
      level: 1,
      stageName: "إعداد الخطة والتشخيص الجذري",
      roleTitle: "مالك المؤشر والعمليات",
      assigneeName: "م. فهد القرشي",
      status: "approved",
      signedAt: "2026-03-16 09:30 ص",
      signatureStamp: "KHUTA-SIG-09412-GOV",
      feedbackComments: "تم استكمال فحص الأسباب الجذرية عبر منهجية 5 Whys وتحديد الإجراءات المسؤولة."
    },
    {
      level: 2,
      stageName: "مراجعة وتدقيق جودة الخطة التحسينية",
      roleTitle: "مدير التميز المؤسسي والجودة",
      assigneeName: "د. هند الدوسري",
      status: "approved",
      signedAt: "2026-03-17 11:15 ص",
      signatureStamp: "KHUTA-REV-88219-GOV",
      feedbackComments: "تم التحقق من ربط كل إجراء بمستهدف زمني قابل للقياس وتوفر شواهد المخرجات."
    },
    {
      level: 3,
      stageName: "الاعتماد التنفيذي النهائي للخطة",
      roleTitle: "قائد الخطة / وكيل الأمين للتميز",
      assigneeName: "د. عبد الله الشريف",
      status: "approved",
      signedAt: "2026-03-18 01:45 م",
      signatureStamp: "KHUTA-EXEC-77102-GOV",
      feedbackComments: "معتمدة للانطلاق الفوري وتفويض مديري الإدارات بالموارد المطلوبة."
    }
  ],
  supportRequirements: [
    {
      id: "sup-1",
      type: "تقني",
      title: "توفير تراخيص واجهات برمجة التطبيقات (API) مع مركز البيانات الوطني",
      description: "ربط لحظي لقراءة بلاغات بلدي وتحديث حالة الإنجاز كل 15 دقيقة.",
      requestedDepartment: "الإدارة العامة للأمن السيبراني والتحول الرقمي",
      fulfillmentStatus: "مكتمل",
      urgency: "عالية"
    },
    {
      id: "sup-2",
      type: "لوجستي",
      title: "تأمين 10 مركبات إضافية للفرق الرقابية في البلديات الطرفية",
      description: "تغطية النطاق الجغرافي المتسع للأحياء الجديدة وتفادي التأخر.",
      requestedDepartment: "الإدارة العامة للتشغيل والخدمات المشتركة",
      fulfillmentStatus: "جاري التنسيق",
      urgency: "عالية"
    },
    {
      id: "sup-3",
      type: "بشري",
      title: "تفريغ 4 مهندسين معماريين لمسار التدقيق السريع للرخص الإنشائية",
      description: "معالجة التراكم وتدريبهم على الفحص الآلي بالذكاء الاصطناعي.",
      requestedDepartment: "إدارة الموارد البشرية وتخطيط القوى العاملة",
      fulfillmentStatus: "مكتمل",
      urgency: "متوسطة"
    }
  ],
  risksAndChallenges: [
    {
      id: "rsk-1",
      title: "بطء استجابة المقاولين لتحديث البلاغات على منصة بلدي في الوقت الفعلي",
      category: "تشغيلي",
      probabilityScore: 4,
      impactScore: 4,
      riskIndex: 16,
      severityLevel: "حرج",
      responsePlan: "تطبيق غرامات التأخير وربط صرف المستخلصات المالية بنسب إغلاق البلاغات في الوقت المحدد.",
      riskOwner: "م. تركي المطيري (مدير الرقابة)"
    },
    {
      id: "rsk-2",
      title: "انقطاع أو تأخر الربط الشبكي في بعض المواقع الميدانية الطرفية",
      category: "تقني",
      probabilityScore: 3,
      impactScore: 3,
      riskIndex: 9,
      severityLevel: "متوسط",
      responsePlan: "تفعيل خاصية العمل دون اتصال (Offline Mode) في أجهزة التفتيش اللوحية مع مزامنة آلية فور توفر الشبكة.",
      riskOwner: "م. حسام الحربي (مهندس النظم)"
    },
    {
      id: "rsk-3",
      title: "مقاومة التغيير من بعض المكاتب الهندسية تجاه النظام الرقمي الموحد",
      category: "بشري",
      probabilityScore: 2,
      impactScore: 4,
      riskIndex: 8,
      severityLevel: "متوسط",
      responsePlan: "تنظيم لقاءات دورية مفتوحة وتقديم حوافز وتكريم للمكاتب الأكثر التزاماً بسرعة الإصدار.",
      riskOwner: "أ. نورة الغامدي"
    }
  ],
  auditLogs: [
    { timestamp: "2026-03-15 08:00", user: "م. فهد القرشي", action: "إنشاء مسودة الخطة التحسينية وإدخال مؤشرات الأداء" },
    { timestamp: "2026-03-16 09:30", user: "م. فهد القرشي", action: "إتمام تحليل 5 Whys وتوقيع المستوى الأول (مالك المؤشر)" },
    { timestamp: "2026-03-17 11:15", user: "د. هند الدوسري", action: "مراجعة الجودة وتوقيع المستوى الثاني (مدير الجودة)" },
    { timestamp: "2026-03-18 01:45", user: "د. عبد الله الشريف", action: "الاعتماد النهائي للخطة (قائد الخطة) وإطلاق مرحلة التنفيذ" },
    { timestamp: "2026-03-24 16:20", user: "م. تركي المطيري", action: "تحديث الإجراء act-gov-101 إلى مكتمل وإرفاق محضر التوزيع" }
  ]
};

export const DEFAULT_CORPORATE_PLAN: KhutaPlanState = {
  entityName: "مجموعة الخُطى الوطنية القابضة للخدمات اللوجستية والتوريد",
  sectorMode: "corporate",
  fiscalPeriod: "الربع السنوي الثاني 2026 (Q2 2026)",
  preparationDate: "20 مارس 2026",
  planStatus: "جارية التنفيذ",
  planLeaderName: "أ. ماجد بن عبد العزيز التميمي",
  planLeaderRole: "نائب الرئيس التنفيذي للأداء التشغيلي والاستراتيجية",
  indicators: [
    {
      id: "corp-kpi-1",
      code: "CORP-OPS-03",
      name: "معدل التسليم في الموعد المحدد للعملاء (OTIF - On-Time In-Full)",
      sector: "العمليات وسلاسل الإمداد",
      unit: "%",
      frequency: "أسبوعي",
      dataSource: "نظام إدارة المستودعات والأسطول (WMS & TMS)",
      isInverse: false,
      targetValue: 96,
      actualValue: 68.2,
      achievementRate: 71.0,
      deviationRate: -27.8,
      gapValue: 27.8,
      status: "critical",
      strategicWeight: 5,
      expectedImpact: 5,
      resolutionEase: 3,
      priorityScore: 86,
      priority: "P1 - أولوية قصوى",
      currentStage: "execution",
      fiveWhys: {
        why1: "لماذا تراجع معدل التسليم في الموعد إلى 68.2%؟ (تأخر انطلاق شاحنات التوزيع من المستودع المركزي في الرياض).",
        why2: "لماذا تتأخر الشاحنات في الانطلاق؟ (بطء عمليات التجهيز والتغليف اليدوي في الفترة الصباحية).",
        why3: "لماذا التجهيز بطيء؟ (نقص أجهزة المسح اللاسلكي وتكدس طلبيات المتاجر الإلكترونية في وقت واحد).",
        why4: "لماذا تتكدس الطلبيات دون فرز مسبق؟ (عدم تفعيل خوارزمية الجدولة الذكية للطلبات بحسب المناطق الجغرافية).",
        why5: "لماذا لم تفعل خوارزمية الجدولة؟ (تأخر استكمال الربط البرمجي بين منصة التجارة الإلكترونية ونظام إدارة المستودع WMS - السبب الجذري).",
        rootCauseSummary: "غياب الجدولة والتوجيه الآلي للطلبيات ونقص تكامل الأنظمة اللوجستية في مستودعات الفرز المركزي.",
        suggestedInitiative: "أتمتة الفرز اللوجستي الذكي وربط نظام مسارات الشاحنات بتحديث لحظي.",
        analyzedBy: "م. عادل الشمري (مدير العمليات اللوجستية)",
        analysisDate: "2026-03-12"
      },
      initiativeTitle: "مبادرة التميز اللوجستي وضمان دقة وسرعة التسليم (Logistics Excellence)",
      actionItems: [
        {
          id: "act-corp-101",
          title: "ترقية واجهة الربط البرمجي بين متجر التجارة الإلكترونية ونظام المستودع المركزي WMS",
          responsiblePerson: "م. سالم الرويلي",
          responsibleRole: "رئيس قسم هندسة النظم",
          department: "تقنية المعلومات",
          startDate: "2026-03-15",
          targetDueDate: "2026-04-02",
          completionDate: "2026-03-31",
          progressPercent: 100,
          status: "completed",
          requiredResources: "فريق تطوير برمجيات وسيرفرات سحابية",
          deliverablesEvidence: "شهادة اختبار الأداء وتحميل 10 آلاف طلب تجريبي"
        },
        {
          id: "act-corp-102",
          title: "شراء وتفعيل 40 جهاز مسح ضوئي ذكي بنظام التوجيه الصوتي للعمال في المستودعات",
          responsiblePerson: "أ. فيصل القحطاني",
          responsibleRole: "مدير المشتريات وسلاسل الإمداد",
          department: "سلاسل الإمداد",
          startDate: "2026-03-25",
          targetDueDate: "2026-04-15",
          progressPercent: 65,
          status: "in_progress",
          requiredResources: "أجهزة ماسحات صناعية كود باركود",
          deliverablesEvidence: "محضر فحص واستلام الدفعة الأولى"
        }
      ],
      postImprovementActual: 86.5,
      measuredImpactNotes: "ارتفاع معدل التسليم إلى 86.5% بعد إطلاق واجهة التحديث المباشر للمستودع.",
      isGapClosed: false
    },
    {
      id: "corp-kpi-2",
      code: "CORP-FIN-09",
      name: "أيام تحصيل الذمم المدينة ومستحقات المبيعات (DSO - Days Sales Outstanding)",
      sector: "المالية والخزينة",
      unit: "يوم",
      frequency: "شهري",
      dataSource: "النظام المالي والمحاسبي (SAP ERP)",
      isInverse: true, // Lower is better!
      targetValue: 45,
      actualValue: 74,
      achievementRate: 60.8,
      deviationRate: 29,
      gapValue: 29,
      status: "critical",
      strategicWeight: 5,
      expectedImpact: 4,
      resolutionEase: 3,
      priorityScore: 79,
      priority: "P1 - أولوية قصوى",
      currentStage: "execution",
      fiveWhys: {
        why1: "لماذا ارتفع متوسط التحصيل إلى 74 يوماً؟ (تأخر سداد عملاء قطاع التجزئة الكبار).",
        why2: "لماذا يتأخر سداد العملاء؟ (تأخر تسليم الفواتير الضريبية ومطابقة إشعارات الاستلام).",
        why3: "لماذا تتأخر المطابقة؟ (إرسال إشعارات التسليم الورقية متأخرة من السائقين).",
        why4: "لماذا إشعارات ورقية؟ (عدم اعتماد التوقيع الرقمي عند التسليم على أجهزة السائقين).",
        why5: "لماذا غاب التوقيع الرقمي؟ (تأخر تحديث تطبيق السائق الميداني - السبب الجذري).",
        rootCauseSummary: "تأخر إصدار الفواتير المدعومة بإثبات التسليم الرقمي الفوري (e-POD) للعملاء.",
        suggestedInitiative: "الفوترة الإلكترونية اللحظية وإثبات التسليم الرقمي الفوري (Instant Digital Invoicing).",
        analyzedBy: "أ. طارق عبد الحميد (مدير الائتمان والتحصيل)",
        analysisDate: "2026-03-14"
      },
      initiativeTitle: "مبادرة تسريع التدفقات النقدية والتحصيل الذكي",
      actionItems: [
        {
          id: "act-corp-201",
          title: "تفعيل إثبات التسليم الرقمي الإلكتروني (e-POD) على جوالات جميع مناديب التوزيع",
          responsiblePerson: "م. زياد المنصور",
          responsibleRole: "مدير تطبيقات الجوال الميدانية",
          department: "تقنية المعلومات",
          startDate: "2026-03-18",
          targetDueDate: "2026-04-08",
          progressPercent: 80,
          status: "in_progress",
          requiredResources: "تطبيق موبايل مدعوم بنظام التوقيع والتقاط الصور",
          deliverablesEvidence: "لوحة التحكم لتسجيل 500 عملية تسليم رقمية يومية"
        }
      ],
      postImprovementActual: 56,
      measuredImpactNotes: "انخفاض مؤشر DSO من 74 يوماً إلى 56 يوماً وارتفاع التدفق النقدي المحصل بنسبة 28%.",
      isGapClosed: false
    },
    {
      id: "corp-kpi-3",
      code: "CORP-HR-04",
      name: "معدل دوران الكفاءات والوظائف الحرجة (Voluntary Turnover of Critical Roles)",
      sector: "رأس المال البشري",
      unit: "%",
      frequency: "ربع سنوي",
      dataSource: "نظام إدارة الموارد البشرية (SuccessFactors)",
      isInverse: true,
      targetValue: 8.0,
      actualValue: 14.5,
      achievementRate: 65.0,
      deviationRate: 6.5,
      gapValue: 6.5,
      status: "critical",
      strategicWeight: 4,
      expectedImpact: 4,
      resolutionEase: 3,
      priorityScore: 72,
      priority: "P1 - أولوية قصوى",
      currentStage: "design",
      fiveWhys: {
        why1: "لماذا ارتفع دوران الكفاءات إلى 14.5%؟ (استقالة عدد من مهندسي النظم ومديري المستودعات).",
        why2: "لماذا يستقيلون؟ (تلقي عروض منافسة بمزايا أفضل ومرونة عمل أعلى).",
        why3: "لماذا لم تستجب المنشأة؟ (تأخر مراجعة سلم الرواتب وبدلات الأداء التنافسية).",
        why4: "لماذا تأخرت المراجعة؟ (عدم إجراء دراسة المقارنة المعيارية للسوق في العامين الأخيرين).",
        why5: "لماذا لم تجرَ المقارنة؟ (غياب سياسة واضحة لإدارة المواهب وبدلات الندرة الوظيفية - السبب الجذري).",
        rootCauseSummary: "غياب برامج الاحتفاظ بالكفاءات الاستراتيجية وحوافز الأداء المرتبطة بالنتائج.",
        suggestedInitiative: "برنامج استبقاء الكفاءات التخصصية وخطة الحوافز ربع السنوية المرتبطة بالأثر.",
        analyzedBy: "أ. خلود الشريف (مديرة إدارة المواهب)",
        analysisDate: "2026-03-15"
      },
      initiativeTitle: "برنامج «شركاء الأثر» لاستبقاء الكفاءات الوطنية والقيادية",
      actionItems: [
        {
          id: "act-corp-301",
          title: "إجراء مسح معياري معتمد للرواتب بالتعاون مع جهة استشارية متخصصة",
          responsiblePerson: "أ. خلود الشريف",
          responsibleRole: "مديرة المواهب",
          department: "الموارد البشرية",
          startDate: "2026-03-22",
          targetDueDate: "2026-04-18",
          progressPercent: 50,
          status: "in_progress",
          requiredResources: "تقرير دراسة أجور القطاع اللوجستي 2026",
          deliverablesEvidence: "مسودة التقرير المعياري والتوصيات"
        }
      ],
      postImprovementActual: 11.0,
      measuredImpactNotes: "توقف الاستقالات المفاجئة في الإدارات الحرجة بعد إعلان حزمة الحوافز الجديدة.",
      isGapClosed: false
    },
    {
      id: "corp-kpi-4",
      code: "CORP-CS-02",
      name: "مؤشر صافي نقاط الترويج ورضا كبار العملاء (B2B Net Promoter Score)",
      sector: "خدمة العملاء والشراكات",
      unit: "نقطة (+/-)",
      frequency: "ربع سنوي",
      dataSource: "استبيانات كبار العملاء الدورية المعتمدة",
      isInverse: false,
      targetValue: 65,
      actualValue: 61,
      achievementRate: 93.8,
      deviationRate: -4,
      gapValue: 4,
      status: "good",
      strategicWeight: 4,
      expectedImpact: 4,
      resolutionEase: 4,
      priorityScore: 50,
      priority: "P2 - أولوية متوسطة",
      currentStage: "measurement",
      fiveWhys: {
        why1: "لماذا لم يبلغ NPS مستهدف الـ 65؟ (ملاحظات من عميلين رئيسيين حول سرعة تسوية المرتجعات).",
        why2: "لماذا تأخرت تسوية المرتجعات؟ (مرورها بإجراء فحص يدوي بطيء).",
        why3: "لماذا الفحص يدوي؟ (عدم ربط صالة المرتجعات بمسار إعادة الإدخال السريع).",
        why4: "لماذا لم يربط؟ (نقص المساحة المخصصة في مستودع جدة).",
        why5: "لماذا نقص المساحة؟ (تخصيص المساحات للمخزون الجديد دون تخصيص مسار معالجة مرتدات - السبب الجذري).",
        rootCauseSummary: "تأخر فحص وتصنيف المنتجات المرتجعة للعملاء التجاريين.",
        suggestedInitiative: "مسار المعالجة الفائقة للمرتجعات (Fast-Track Returns).",
        analyzedBy: "أ. ماجد السهلي (مدير كبار العملاء)",
        analysisDate: "2026-03-08"
      },
      initiativeTitle: "مبادرة تجربة العميل الشريك وسرعة الاستجابة اللوجستية",
      actionItems: [
        {
          id: "act-corp-401",
          title: "تخصيص منطقة فحص سريعة وتعيين مهندس جودة مخصص للمرتجعات",
          responsiblePerson: "م. بندر الحربي",
          responsibleRole: "مدير جودة المستودعات",
          department: "الجودة والعمليات",
          startDate: "2026-03-10",
          targetDueDate: "2026-03-25",
          completionDate: "2026-03-23",
          progressPercent: 100,
          status: "completed",
          requiredResources: "محطة فحص مجهزة بنظام باركود فوري",
          deliverablesEvidence: "محضر تشغيل مسار المرتجعات السريع"
        }
      ],
      postImprovementActual: 67,
      measuredImpactNotes: "تجاوز المستهدف وتحقيق 67 نقطة في NPS بفضل سرعة تسوية حسابات المرتجعات في أقل من 24 ساعة.",
      isGapClosed: true,
      closureApprovedBy: "أ. ماجد التميمي (نائب الرئيس التنفيذي)",
      lessonsLearned: "تسوية المرتجعات السريعة تعد أحد أهم عناصر الثقة مع كبار عملاء قطاع الأعمال B2B."
    }
  ],
  approvals: [
    {
      level: 1,
      stageName: "إعداد الخطة والتشخيص الجذري",
      roleTitle: "مالك المؤشر والعمليات",
      assigneeName: "م. عادل الشمري",
      status: "approved",
      signedAt: "2026-03-21 10:15 ص",
      signatureStamp: "KHUTA-CORP-SIG-1049",
      feedbackComments: "تم حصر الفجوات التشغيلية وإتمام تحليل 5 Whys لجميع مؤشرات سلاسل الإمداد والمالية."
    },
    {
      level: 2,
      stageName: "مراجعة وتدقيق جودة الخطة التحسينية",
      roleTitle: "مدير الحوكمة وإدارة المخاطر (GRC)",
      assigneeName: "أ. ريم المنصور",
      status: "approved",
      signedAt: "2026-03-22 02:40 م",
      signatureStamp: "KHUTA-CORP-REV-2981",
      feedbackComments: "تمت مراجعة خطط الإجراءات وجدواها الاقتصادية ومطابقتها لمعايير إدارة المخاطر المؤسسية."
    },
    {
      level: 3,
      stageName: "الاعتماد التنفيذي النهائي للخطة",
      roleTitle: "نائب الرئيس التنفيذي للأداء والاستراتيجية",
      assigneeName: "أ. ماجد التميمي",
      status: "approved",
      signedAt: "2026-03-23 04:00 م",
      signatureStamp: "KHUTA-CORP-EXEC-8832",
      feedbackComments: "معتمدة للتنفيذ الفوري مع رفع تقرير أسبوعي للجنة التنفيذية ومجلس الإدارة."
    }
  ],
  supportRequirements: [
    {
      id: "sup-c-1",
      type: "تقني",
      title: "ترقية رخص خوادم SAP ERP والتكامل اللحظي مع منصات النقل",
      description: "دعم معالجة أكثر من 50,000 حركة مخزنية وفاتورة يومياً دون تأخير.",
      requestedDepartment: "الإدارة العامة لتقنية المعلومات",
      fulfillmentStatus: "مكتمل",
      urgency: "عالية"
    },
    {
      id: "sup-c-2",
      type: "مالي",
      title: "اعتماد ميزانية حوافز الاستبقاء للكفاءات التخصصية الحرجة",
      description: "توفير ميزانية مرنة لبدلات الأداء والمكافآت التنافسية.",
      requestedDepartment: "الإدارة المالية ولجنة المكافآت",
      fulfillmentStatus: "جاري التنسيق",
      urgency: "عالية"
    }
  ],
  risksAndChallenges: [
    {
      id: "rsk-c-1",
      title: "تقلبات أسعار الوقود وتكلفة الشحن الخارجي وتأثيرها على هوامش الربحية",
      category: "تشغيلي",
      probabilityScore: 4,
      impactScore: 4,
      riskIndex: 16,
      severityLevel: "حرج",
      responsePlan: "إبرام عقود تحوط وتوريد سنوية طويلة الأجل مع كبار الناقلين المعتمدين.",
      riskOwner: "أ. فيصل القحطاني (مدير المشتريات)"
    },
    {
      id: "rsk-c-2",
      title: "تأخر بعض عملاء التجزئة عن سداد الفواتير ضمن المهلة الائتمانية",
      category: "تشغيلي",
      probabilityScore: 3,
      impactScore: 4,
      riskIndex: 12,
      severityLevel: "حرج",
      responsePlan: "تطبيق حدود ائتمانية ذكية ووقف التوريد الآلي لأي حساب يتجاوز 60 يوماً من عدم السداد.",
      riskOwner: "أ. طارق عبد الحميد (مدير التحصيل)"
    }
  ],
  auditLogs: [
    { timestamp: "2026-03-20 09:00", user: "م. عادل الشمري", action: "إنشاء مسودة خطة التحسين التشغيلي وإدخال مؤشرات الأداء" },
    { timestamp: "2026-03-21 10:15", user: "م. عادل الشمري", action: "توقيع المستوى الأول (مالك المؤشر والعمليات)" },
    { timestamp: "2026-03-22 14:40", user: "أ. ريم المنصور", action: "توقيع المستوى الثاني (مدير الحوكمة والتدقيق)" },
    { timestamp: "2026-03-23 16:00", user: "أ. ماجد التميمي", action: "الاعتماد التنفيذي النهائي للخطة (المستوى الثالث)" }
  ]
};
