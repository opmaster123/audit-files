// src/data/stagePedagogicalData.ts
// Comprehensive Pedagogical Content for all 15 stages of the Internal Audit Guided Map (/map)
// Each stage provides:
// 1. شرح معمق (Comprehensive Theoretical & Practical Explanation)
// 2. خطوات تنفيذ ميدانية (Step-by-step Actionable Execution Steps)
// 3. نماذج عمل وقوالب معتمدة (Work Templates & Artifacts with Preview & Copy)
// 4. حالة عملية واقعية وسيناريو حل نموذجي (Realistic Workplace Case Study)
// 5. اختبار قصير تفاعلي (Interactive Mini-Quiz with scoring & explanations)

export interface StageTemplate {
  id: string;
  title?: string;
  name?: string;
  category?: string;
  description: string;
  format?: string;
  fileFormat?: string;
  downloadFileName?: string;
  previewContent?: string;
  contentSnippet?: string;
  structure?: string[];
}

export interface StageModelSolution {
  findings?: string[];
  rootCause?: string;
  actionPlan?: string | string[];
  keyTakeaway?: string;
  analysis?: string | string[];
  lessonsLearned?: string[];
}

export interface StageCaseStudy {
  id?: string;
  title: string;
  organizationType?: string;
  sector?: string;
  scenarioText?: string;
  companyContext?: string;
  scenario?: string;
  contextData?: { label: string; value: string }[];
  auditTasks?: string[];
  tasks?: string[];
  modelSolution: StageModelSolution;
}

export interface StageQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex?: number;
  correctAnswer?: number;
  explanation: string;
}

export interface LiveEnterpriseTool {
  id: string;
  title: string;
  path: string;
  description: string;
  badge: string;
  iconName: string;
}

export interface StageExecutionStep {
  stepNumber: number;
  title: string;
  action?: string;
  tip?: string;
  deliverable?: string;
  detailedExplanation?: string;
  standardsReference?: string;
  checklists?: string[];
  practicalGuidance?: string;
  commonPitfalls?: string[];
  phase?: string;
  actionItems?: string[];
  professionalTip?: string;
  commonMistake?: string;
}

export interface StageDeepExplanationSection {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  iconName?: string;
  summary: string;
  detailedContent: string[];
  standardsCitation?: string;
  practicalApplication?: string;
  commonMisconception?: string;
  auditTakeaway?: string;
}

export interface StageGovernanceComparisonRow {
  role: string;
  reportingLine: string;
  primaryObjective: string;
  operatingScope: string;
  standardsAndGuidance: string;
  keyDeliverable: string;
}

export interface StageExplanationContent {
  overview: string;
  theoreticalBasis?: string;
  theoreticalAxes?: any[];
  keyPrinciples?: string[];
  realWorldImpact?: string;
  realWorldRelevance?: string;
  coreObjectives?: string[];
  whyItMatters?: string;
  keyConcepts?: any[];
  comparativeMatrix?: any;
  deepDiveSections?: StageDeepExplanationSection[];
  comparisonTable?: {
    title: string;
    description: string;
    headers: string[];
    rows: StageGovernanceComparisonRow[];
  };
}

export interface SectorOperationalApplication {
  sector: string;
  operationalScenario: string;
  riskPoint: string;
}

export interface ConsultantFrameworkStepItem {
  stepNum: number;
  title: string;
  startingAction: string;
  usedTemplate: string;
  investigativeQuestions: string[];
  evidenceDocumentation: string;
}

export interface StageConsultantFramework {
  brandName: string;
  consultantTitle: string;
  pillar1_outcome: {
    stageTitle: string;
    learningOutcome: string;
    immediateCapabilities: string[];
  };
  pillar2_businessReality: {
    sectors: SectorOperationalApplication[];
    operationalChallenge: string;
    consultingSolution: string;
  };
  pillar3_stepByStep: ConsultantFrameworkStepItem[];
  pillar4_consultantEdge: {
    proTips: string[];
    criticalPitfalls: string[];
  };
  pillar5_monetization: {
    portfolioArtifacts: {
      title: string;
      fileType: "Word" | "Excel" | "PDF";
      description: string;
    }[];
    consultingInvitation: string;
    whatsappContact: string;
    whatsappMessageText: string;
  };
}

export interface StageCrossLineage {
  precedingStageOutputs?: string[];
  precedingStageInput?: string;
  currentStageValueAdd: string;
  subsequentStageDeliverables: string[] | string;
  lineageTakeaway?: string;
  pipelineRole?: string;
}

export interface StageCosoPrincipleApp {
  principleNumber: number;
  principleName: string;
  fieldAuditApplication?: string;
  fieldApplication?: string;
}

export interface StageCosoMapping {
  primaryComponent?: string;
  componentBadge?: string;
  relevantPrinciples?: StageCosoPrincipleApp[];
  deficiencyEvaluationGuidance?: string;
  component?: string;
  componentCode?: string;
  summary?: string;
  principles?: any[];
}

export interface StagePedagogicalContent {
  stageNumber: number;
  title: string;
  shortTitle: string;
  badge: string;
  iiaStandardRef: string;
  explanation: StageExplanationContent;
  executionSteps: StageExecutionStep[];
  templates: StageTemplate[];
  caseStudy: StageCaseStudy;
  miniQuiz?: StageQuizQuestion[];
  quiz?: StageQuizQuestion[];
  completionRequirements?: {
    id: string;
    label: string;
    xp: number;
  }[];
  linkedLiveTools?: LiveEnterpriseTool[];
  consultantFramework?: StageConsultantFramework;
  crossLineage?: StageCrossLineage;
  cosoMapping?: StageCosoMapping;
}

export interface StageProgressRecord {
  stageNumber: number;
  explanationRead: boolean;
  stepsReviewed: boolean;
  templatesViewed: boolean;
  caseStudyCompleted: boolean;
  quizScore: number | null; // e.g. 0 to 100
  quizPassed: boolean;
  isCompleted: boolean;
  completedAt?: string;
}


export const STAGE_SHORT_TITLES: Record<number, string> = {
  "1": "1. التأسيس المعرفي وبناء العقلية | Foundation & Mindset",
  "2": "2. عقلية المراجع والشك المهني | Auditor Mindset & Professional Skepticism",
  "3": "3. الحوكمة والمخاطر والرقابة | Governance, Risk & Internal Control (GRC)",
  "4": "4. فهم العمليات وتشغيل الإدارات | Process Flow, 16 Depts & SOD",
  "5": "5. فحص الرقابة الداخلية | Internal Control Evaluation (COSO)",
  "6": "6. دورة حياة المهمة والتخطيط بالمخاطر | Lifecycle & RBAP",
  "7": "7. تنفيذ اختبارات المراجعة وجمع الأدلة | Audit Testing & Evidence Gathering",
  "8": "8. تحليل البيانات والمؤشرات الرقابية | Data Analytics & Risk Indicators",
  "9": "9. مؤشرات الاحتيال والاستجابة المهنية | Fraud Indicators & Response",
  "10": "10. تحليل الأسباب الجذرية | Root Cause Analysis (5 Whys & Fishbone)",
  "11": "11. الملاحظات والتوصيات والتقارير | Findings, Recommendations & Reporting",
  "12": "12. التواصل والاستقلالية وإدارة الاعتراضات | Communication & Independence",
  "13": "13. المتابعة وقياس الأثر وضمان الجودة | Follow-up, Impact & Quality (QAIP)",
  "14": "14. المشروع التطبيقي المتكامل | Capstone Simulation Lab",
  "15": "15. تقييم الجودة والاعتماد المهني | Quality Assessment & QAIP"
};

const stageDataCache: Record<number, StagePedagogicalContent> = {};
const stageInFlight: Partial<Record<number, Promise<StagePedagogicalContent>>> = {};

export function getCachedStagePedagogicalData(stageNumber: number): StagePedagogicalContent | undefined {
  return stageDataCache[stageNumber];
}

async function importStageModule(stageNumber: number): Promise<StagePedagogicalContent> {
  switch (stageNumber) {
    case 1: return (await import("./stages/stage1")).STAGE_1_DATA;
    case 2: return (await import("./stages/stage2")).STAGE_2_DATA;
    case 3: return (await import("./stages/stage3")).STAGE_3_DATA;
    case 4: return (await import("./stages/stage4")).STAGE_4_DATA;
    case 5: return (await import("./stages/stage5")).STAGE_5_DATA;
    case 6: return (await import("./stages/stage6")).STAGE_6_DATA;
    case 7: return (await import("./stages/stage7")).STAGE_7_DATA;
    case 8: return (await import("./stages/stage8")).STAGE_8_DATA;
    case 9: return (await import("./stages/stage9")).STAGE_9_DATA;
    case 10: return (await import("./stages/stage10")).STAGE_10_DATA;
    case 11: return (await import("./stages/stage11")).STAGE_11_DATA;
    case 12: return (await import("./stages/stage12")).STAGE_12_DATA;
    case 13: return (await import("./stages/stage13")).STAGE_13_DATA;
    case 14: return (await import("./stages/stage14")).STAGE_14_DATA;
    case 15: return (await import("./stages/stage15")).STAGE_15_DATA;
    default: return (await import("./stages/stage1")).STAGE_1_DATA;
  }
}

export async function loadStagePedagogicalData(stageNumber: number): Promise<StagePedagogicalContent> {
  const normalized = stageNumber >= 1 && stageNumber <= 15 ? stageNumber : 1;
  if (stageDataCache[normalized]) {
    return stageDataCache[normalized];
  }
  const existingPromise = stageInFlight[normalized];
  if (existingPromise) {
    return existingPromise;
  }
  const promise = importStageModule(normalized)
    .then((data) => {
      stageDataCache[normalized] = data;
      delete stageInFlight[normalized];
      return data;
    })
    .catch((err) => {
      delete stageInFlight[normalized];
      throw err;
    });
  stageInFlight[normalized] = promise;
  return promise;
}

export async function loadAllStagesPedagogicalData(): Promise<Record<number, StagePedagogicalContent>> {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const entries = await Promise.all(
    nums.map(async (n) => [n, await loadStagePedagogicalData(n)] as const)
  );
  return Object.fromEntries(entries);
}


// ---------------------------------------------------------------------------
// LocalStorage Persistence Helpers for Stages & Trainee Session
// ---------------------------------------------------------------------------
const STORAGE_KEY_STAGE_PROGRESS = "ia_stage_pedagogical_progress_v2";
const STORAGE_KEY_LAST_SESSION = "ia_trainee_last_session_v2";

export interface TraineeLastSession {
  lastStageNumber: number;
  lastSubTab: string; // "explanation" | "steps" | "templates" | "case_study" | "quiz" | "deep_dive"
  updatedAt: string;
}

export function loadStoredStageProgress(): Record<number, StageProgressRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STAGE_PROGRESS);
    if (!raw) return getDefaultStageProgress();
    const parsed = JSON.parse(raw);
    return { ...getDefaultStageProgress(), ...parsed };
  } catch {
    return getDefaultStageProgress();
  }
}

export function saveStoredStageProgress(records: Record<number, StageProgressRecord>): void {
  try {
    localStorage.setItem(STORAGE_KEY_STAGE_PROGRESS, JSON.stringify(records));
  } catch {
    // ignore local storage quota error
  }
}

export function loadStoredLastSession(): TraineeLastSession {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LAST_SESSION);
    if (!raw) {
      return {
        lastStageNumber: 1,
        lastSubTab: "explanation",
        updatedAt: new Date().toISOString()
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      lastStageNumber: 1,
      lastSubTab: "explanation",
      updatedAt: new Date().toISOString()
    };
  }
}

export function saveStoredLastSession(session: TraineeLastSession): void {
  try {
    localStorage.setItem(STORAGE_KEY_LAST_SESSION, JSON.stringify(session));
  } catch {
    // ignore
  }
}

export function getDefaultStageProgress(): Record<number, StageProgressRecord> {
  const initial: Record<number, StageProgressRecord> = {};
  for (let i = 1; i <= 15; i++) {
    initial[i] = {
      stageNumber: i,
      explanationRead: i === 1,
      stepsReviewed: false,
      templatesViewed: false,
      caseStudyCompleted: false,
      quizScore: null,
      quizPassed: false,
      isCompleted: false
    };
  }
  return initial;
}

/**
 * Calculates completion percentage for a given stage (0 to 100%)
 */
export function calculateStageProgressPercent(record?: StageProgressRecord): number {
  if (!record) return 0;
  if (record.isCompleted) return 100;
  let points = 0;
  if (record.explanationRead) points += 20;
  if (record.stepsReviewed) points += 20;
  if (record.templatesViewed) points += 20;
  if (record.caseStudyCompleted) points += 20;
  if (record.quizPassed) points += 20;
  return Math.min(100, points);
}

/**
 * Calculates overall journey progress percentage across all 15 stages
 */
export function calculateOverallJourneyProgress(records: Record<number, StageProgressRecord>): {
  percentage: number;
  completedStagesCount: number;
  totalXP: number;
  unlockedStageMax: number;
} {
  let totalPercentSum = 0;
  let completedCount = 0;
  let xp = 0;
  let unlockedMax = 1;

  for (let i = 1; i <= 15; i++) {
    const r = records[i] || {
      stageNumber: i,
      explanationRead: false,
      stepsReviewed: false,
      templatesViewed: false,
      caseStudyCompleted: false,
      quizScore: null,
      quizPassed: false,
      isCompleted: false
    };

    const p = calculateStageProgressPercent(r);
    totalPercentSum += p;
    if (r.isCompleted || p === 100) {
      completedCount++;
      xp += 170; // 5 reqs sum to 170 XP
      if (i + 1 <= 15 && i + 1 > unlockedMax) {
        unlockedMax = i + 1;
      }
    } else {
      if (r.explanationRead) xp += 30;
      if (r.stepsReviewed) xp += 30;
      if (r.templatesViewed) xp += 30;
      if (r.caseStudyCompleted) xp += 30;
      if (r.quizPassed) xp += 50;
    }
  }

  const overallPercent = Math.min(100, Math.round((totalPercentSum / (15 * 100)) * 100));

  return {
    percentage: overallPercent,
    completedStagesCount: completedCount,
    totalXP: xp,
    unlockedStageMax: unlockedMax
  };
}

// Estimated learning duration per stage for structured trainee pacing
export const STAGE_ESTIMATED_DURATIONS: Record<number, { minutes: number; label: string }> = {
  1: { minutes: 35, label: "35 دقيقة" },
  2: { minutes: 40, label: "40 دقيقة" },
  3: { minutes: 45, label: "45 دقيقة" },
  4: { minutes: 55, label: "55 دقيقة" },
  5: { minutes: 55, label: "55 دقيقة" },
  6: { minutes: 45, label: "45 دقيقة" },
  7: { minutes: 50, label: "50 دقيقة" },
  8: { minutes: 45, label: "45 دقيقة" },
  9: { minutes: 40, label: "40 دقيقة" },
  10: { minutes: 50, label: "50 دقيقة" },
  11: { minutes: 55, label: "55 دقيقة" },
  12: { minutes: 50, label: "50 دقيقة" },
  13: { minutes: 50, label: "50 دقيقة" },
  14: { minutes: 50, label: "50 دقيقة" },
  15: { minutes: 60, label: "60 دقيقة" }
};

