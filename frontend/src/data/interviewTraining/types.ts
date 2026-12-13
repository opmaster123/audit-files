// src/data/interviewTraining/types.ts
// المعيار المرجعي لأنواع بيانات قسم التدريب على المقابلات الوظيفية للمراجع الداخلي

export type SeniorityLevelId = "all" | "junior" | "senior" | "manager" | "cae";

export type SectorId =
  | "retail_commerce"
  | "healthcare"
  | "industrial"
  | "contracting_realestate"
  | "financial_investment"
  | "banking"
  | "services"
  | "government"
  | "nonprofit"
  | "education";

export interface FindingFiveElements {
  condition: string;       // 1. الحالة أو الوضع القائم
  criteria: string;        // 2. المعيار أو المتطلب
  rootCause: string;       // 3. السبب الجذري
  impact: string;          // 4. الأثر أو المخاطر
  recommendation: string;  // 5. التوصية أو الإجراء التصحيحي
}

export interface InterviewQAItem {
  id: string;
  sectionNumber: 1 | 2 | 3 | 4 | 5 | 8 | 9 | 10;
  topicTitle: string;
  question: string;
  seniorityLevels: SeniorityLevelId[];
  standardsRef: string;
  requirementType: "mandatory" | "guidance" | "regulatory_context";
  threeDimensions: {
    whatIKnow: string;
    howIApplyIt: string;
    valueAdded: string;
  };
  sectorApplication: {
    sectorLabel: string;
    practicalExample: string;
    evidenceRequested: string[];
    auditTest: string;
  };
  followUpQuestion: string;
  greenFlags: string[];
  redFlags: string[];
  roleBoundaryNote?: string;
}

export interface OperationalCycleAudit {
  id: string;
  cycleNumber: number;
  title: string;
  subtitle: string;
  applicableSectors: string[];
  endToEndSteps: {
    step: string;
    owner: string;
    keyRisk: string;
    keyControl: string;
  }[];
  sectorCustomizationNotes: string[];
  documentsAndEvidence: string[];
  auditTests: string[];
  interviewQuestion: string;
  modelAnswer3D: {
    whatIKnow: string;
    howIApplyIt: string;
    valueAdded: string;
  };
}

export interface CaseStudyItem {
  id: string;
  caseNumber: number;
  title: string;
  category: "core" | "sector";
  sectorId?: SectorId;
  difficulty: "أساسي" | "متوسط" | "متقدم";
  seniorityLevels: SeniorityLevelId[];
  description: string;                 // 1. وصف الحالة
  availableInfo: string[];             // 2. المعلومات المتاحة
  potentialRisks: string[];            // 3. المخاطر المحتملة
  interviewQuestions: string[];        // 4. أسئلة المقابلة
  modelAnswer: string;                 // 5. الإجابة النموذجية
  auditProcedures: string[];           // 6. إجراءات المراجعة
  requiredEvidence: string[];          // 7. الأدلة المطلوبة
  expectedOutcome: string;             // 8. النتيجة المتوقعة
  auditFinding: FindingFiveElements;   // 9. صياغة ملاحظة المراجعة بالهيكل الخماسي
  professionalRecommendation: string;  // 10. التوصية المهنية
}

export interface SectorAuditGuide {
  id: SectorId;
  number: number;
  title: string;
  subSectors: string[];
  iconName: string;
  colorAccent: string;
  operatingManual: {
    howSectorOperates: string;
    valueChainStages: {
      stage: string;
      description: string;
      keyOutputs: string;
    }[];
    revenueAndCostDrivers: {
      revenueStreams: string[];
      majorCostDrivers: string[];
    };
    coreSystemsAndTools: string[];
    regulatoryContextNote: string;
  };
  businessModelSummary: string;          // 1. نبذة عن نموذج عمل القطاع
  coreOperationalProcesses: string[];    // 2. أهم العمليات التشغيلية
  keyRisks: {                            // 3. أهم المخاطر الاستراتيجية والتشغيلية والمالية
    strategic: string[];
    operational: string[];
    financial: string[];
  };
  fraudRisksMatrix: {                    // 4. المخاطر المتعلقة بالاحتيال وكيفية اكتشافها
    risk: string;
    howToDetect: string;
    evidenceRequired: string[];
    auditTest: string;
  }[];
  keyControls: string[];                 // 5. أهم الضوابط الرقابية
  documentsAndRecords: string[];         // 6. أهم المستندات والسجلات
  auditTestsToPerform: {                 // 7. اختبارات المراجعة التي يجب تنفيذها
    testName: string;
    objective: string;
    evidence: string;
    linkedRisk: string;
  }[];
  kpisAndKris: {                         // 8. مؤشرات الأداء والمخاطر الرئيسية
    kpis: string[];
    kris: string[];
  };
  realisticFindings: ({                  // 9. أمثلة على ملاحظات مراجعة واقعية
    title: string;
    severity: "حرج" | "مرتفع" | "متوسط";
  } & FindingFiveElements)[];
  specializedQuestions: {                // 10. أسئلة مقابلة متخصصة مع إجابات نموذجية
    question: string;
    modelAnswer: string;
    practicalApplication: string;
    valueAdded: string;
  }[];
  integratedCaseStudy: CaseStudyItem;    // 11. حالة عملية متكاملة تحاكي بيئة العمل
  commonMistakesToDetect: string[];      // 12. أخطاء شائعة يجب على المراجع اكتشافها
}

export interface AchievementTemplate {
  id: string;
  number: number;
  title: string;
  category: string;
  detailedExplanation?: string;        // الشرح التفصيلي لسياق الإنجاز وأهميته الرقابية في القطاع
  challenge: string;                   // 1. التحدي أو المشكلة
  actionTaken: string;                 // 2. الإجراء الذي تم اتخاذه
  personalRole: string;                // 3. الدور الشخصي للمرشح
  achievedResult: string;              // 4. النتيجة المحققة
  organizationalValue: string;         // 5. القيمة التي أضافها الإنجاز للمؤسسة
  auditEvidenceAndTools?: string[];    // الأدلة وأدوات العمل العملية الداعمة لمصداقية الإنجاز
  expectedInterviewerProbes?: string[]; // أسئلة المتابعة المتوقعة من المحاور لاختبار العمق
  customizationHints: string[];
}

export interface StandardsFrameworkItem {
  id: string;
  number: number;
  name: string;
  issuer: string;
  classification: "إلزامي وفق الإطار" | "إرشادي / مرجعي" | "حسب القطاع والجهة الرقابية";
  summary: string;
  interviewKeyTakeaway: string;
}

export interface RoleBoundaryRow {
  area: string;
  internalAudit: string;
  executiveManagement: string;
  riskManagement: string;
  compliance: string;
}

export interface QualityCheckCriterion {
  id: string;
  number: number;
  question: string;
  verificationHint: string;
}

export interface SectorDepartmentGuide {
  id: string;
  name: string;
  roleTag: string;
  howItOperates: string;
  receivesFrom: {
    department: string;
    inputItem: string;
  }[];
  deliversTo: {
    department: string;
    outputItem: string;
  }[];
  keyDocumentsAndSystems: string[];
  auditHandoverCheckpoint: string;
}

export interface DepartmentLinkagePath {
  id: string;
  title: string;
  steps: {
    department: string;
    handoverAction: string;
  }[];
  auditorFocusPoint: string;
}

export interface SectorDepartmentsProfile {
  sectorId: SectorId;
  departments: SectorDepartmentGuide[];
  linkagePaths: DepartmentLinkagePath[];
}

export interface CycleMapStageRow {
  stage: string;
  inputs: string;
  outputs: string;
}

export interface DataAnalyticsRedFlagRow {
  analysis: string;
  riskSignal: string;
}

export interface SectorKpiFormulaRow {
  kpi: string;
  formulaOrReading: string;
  whatTriggersAudit: string;
}

export interface CriticalExceptionRow {
  caseType: string;
  handling: string;
  controlTest: string;
}

export interface RapidFieldScenario {
  title: string;
  auditorAction: string;
}

export interface SectorGlossaryTerm {
  term: string;
  meaning: string;
}

export interface ThirtyDayPlanRow {
  period: string;
  focus: string;
  deliverable: string;
}

export interface WalkthroughSampleFields {
  processName: string;
  dateTime: string;
  parties: string;
  systems: string;
  transactionIds: string;
  documents: string;
  approvalPoints: string;
  controls: string;
  exceptions: string;
  followUp: string;
}

export interface SectorOperatingManualExtended {
  sectorId: SectorId;
  manualTitle: string;
  manualIntro: string;
  howToUseSteps: string[];
  cycleMapStages: CycleMapStageRow[];
  condensedFlowLine: string;
  compensatingControlsNote: string;
  specialOperationalFocus?: {
    title: string;
    summary: string;
    bulletPoints: string[];
  };
  exceptionsMatrixTitle: string;
  criticalExceptionsMatrix: CriticalExceptionRow[];
  dataAnalyticsRedFlags: DataAnalyticsRedFlagRow[];
  kpiFormulasMatrix: SectorKpiFormulaRow[];
  kpiDisclaimerNote: string;
  rapidFieldScenarios: RapidFieldScenario[];
  kickoffDocumentsPBC: string[];
  operationalGlossary: SectorGlossaryTerm[];
  thirtyDayPlan: ThirtyDayPlanRow[];
  walkthroughSample: WalkthroughSampleFields;
  executiveClosingCompass: string;
}

export type SectorQuestionThemeId =
  | "governance_setup"
  | "methodology_scope"
  | "risk_register_heatmap"
  | "controls_testing"
  | "audit_plan_universe"
  | "sector_deep_risks"
  | "field_situations"
  | "rapid_fire";

export interface SectorQuestionThemeMeta {
  id: SectorQuestionThemeId;
  label: string;
  shortLabel: string;
}

export interface SectorPlaybookQuestion {
  id: string;
  theme: SectorQuestionThemeId;
  question: string;
  modelAnswer: string;
  auditorEdgeTip: string;
}

export interface SectorRiskRegisterRow {
  risk: string;
  category: string;
  inherentScore: string;
  keyControl: string;
  residualScore: string;
}

export interface RiskScaleLevelRow {
  score: number;
  likelihoodDesc: string;
  impactDesc: string;
}

export interface SectorInterviewPlaybook {
  sectorId: SectorId;
  openingIntroPitch: string;
  auditUniverseUnits: string[];
  yearOnePriorities: string[];
  riskRegisterSample: SectorRiskRegisterRow[];
  interviewPitfalls: string[];
  questions: SectorPlaybookQuestion[];
}

export interface SubSectorProfile {
  id: string;
  parentSectorId: SectorId;
  title: string;
  shortLabel: string;
  tagline: string;
  businessModelSummary: string;
  howSubSectorOperates: string;
  regulatoryContextNote: string;
  coreSystemsAndTools: string[];
  valueChainStages: { stage: string; description: string; keyOutputs: string }[];
  cycleMapStages: { stage: string; inputs: string; outputs: string }[];
  keyRisks: { strategic: string[]; operational: string[]; financial: string[] };
  keyControls: string[];
  auditTestsToPerform: {
    testName: string;
    objective: string;
    evidence: string;
    linkedRisk: string;
  }[];
  riskRegisterSample: SectorRiskRegisterRow[];
  fraudRisksMatrix: {
    risk: string;
    howToDetect: string;
    evidenceRequired: string[];
    auditTest: string;
  }[];
  commonMistakesToDetect: string[];
  specializedQuestions: SectorPlaybookQuestion[];
  realisticFinding: {
    title: string;
    severity: "حرج" | "مرتفع" | "متوسط";
  } & FindingFiveElements;
}

export type RiskCategoryKey = "strategic" | "operational" | "financial";

export interface SectorFamousRiskItem {
  id: string;
  title: string;
  severity: "حرج" | "مرتفع" | "متوسط";
  description: string;
  redFlag: string;
  keyControl: string;
  auditTest: string;
}

export interface SectorFamousRisksCatalog {
  strategic: SectorFamousRiskItem[];
  operational: SectorFamousRiskItem[];
  financial: SectorFamousRiskItem[];
}

export type AchievementAxisId =
  | "revenue_financial"
  | "operational_efficiency"
  | "governance_compliance"
  | "fraud_analytics"
  | "it_digital_value";

export interface AchievementAxisMeta {
  id: AchievementAxisId;
  number: number;
  title: string;
  shortLabel: string;
  subtitle: string;
}

export interface GroupedSectorAchievementsAxis {
  axis: AchievementAxisMeta;
  achievements: AchievementTemplate[];
}

