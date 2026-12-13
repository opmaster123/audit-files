// frontend/src/data/interviewTraining/subSectorResolver.ts
// مُحلِّل ودامج القطاعات الـ 31 المتخصصة مع ضمان عزل كل قطاع ومنع تداخل البيانات بين القطاعات المتجاورة

import {
  buildParentSectorGroupedAchievements,
  buildSubSectorGroupedAchievements,
} from "./sectorAchievementsAxesBuilder";
import { getSectorAchievements } from "./sectorAchievementsData";
import { SECTOR_PLAYBOOKS_PART_1 } from "./sectorInterviewPlaybookPart1";
import { SECTOR_PLAYBOOKS_PART_2 } from "./sectorInterviewPlaybookPart2";
import { SECTOR_PLAYBOOKS_PART_3 } from "./sectorInterviewPlaybookPart3";
import { getSectorOperatingManualExtended } from "./sectorOperatingManualPart2";
import {
  buildParentSectorTenPerThemeQuestions,
  buildSubSectorTenPerThemeQuestions,
} from "./sectorThemeQuestionsBuilder";
import { SECTORS_PART_1 } from "./sectorsPart1";
import { SECTORS_PART_2 } from "./sectorsPart2";
import { SUB_SECTOR_ACHIEVEMENTS_PART_1 } from "./subSectorAchievementsPart1";
import { SUB_SECTOR_ACHIEVEMENTS_PART_2 } from "./subSectorAchievementsPart2";
import { SUB_SECTOR_ACHIEVEMENTS_PART_3 } from "./subSectorAchievementsPart3";
import { SUB_SECTOR_FAMOUS_RISKS_PART_1 } from "./subSectorFamousRisksPart1";
import { SUB_SECTOR_FAMOUS_RISKS_PART_2 } from "./subSectorFamousRisksPart2";
import { SUB_SECTOR_FAMOUS_RISKS_PART_3 } from "./subSectorFamousRisksPart3";
import { SUB_SECTORS_PART_1 } from "./subSectorsPart1";
import { SUB_SECTORS_PART_2 } from "./subSectorsPart2";
import { SUB_SECTORS_PART_3 } from "./subSectorsPart3";
import type {
  AchievementTemplate,
  CaseStudyItem,
  GroupedSectorAchievementsAxis,
  SectorAuditGuide,
  SectorFamousRiskItem,
  SectorFamousRisksCatalog,
  SectorId,
  SectorInterviewPlaybook,
  SectorOperatingManualExtended,
  SubSectorProfile,
} from "./types";

const ALL_BASE_SECTORS: SectorAuditGuide[] = [...SECTORS_PART_1, ...SECTORS_PART_2];

const COMBINED_PLAYBOOKS: Record<SectorId, SectorInterviewPlaybook> = {
  ...SECTOR_PLAYBOOKS_PART_1,
  ...SECTOR_PLAYBOOKS_PART_2,
  ...SECTOR_PLAYBOOKS_PART_3,
};

export const ALL_SUB_SECTORS: SubSectorProfile[] = [
  ...SUB_SECTORS_PART_1,
  ...SUB_SECTORS_PART_2,
  ...SUB_SECTORS_PART_3,
];

export const ALL_SUB_SECTOR_ACHIEVEMENTS: Record<string, AchievementTemplate[]> = {
  ...SUB_SECTOR_ACHIEVEMENTS_PART_1,
  ...SUB_SECTOR_ACHIEVEMENTS_PART_2,
  ...SUB_SECTOR_ACHIEVEMENTS_PART_3,
};

export const ALL_SUB_SECTOR_FAMOUS_RISKS: Record<string, SectorFamousRisksCatalog> = {
  ...SUB_SECTOR_FAMOUS_RISKS_PART_1,
  ...SUB_SECTOR_FAMOUS_RISKS_PART_2,
  ...SUB_SECTOR_FAMOUS_RISKS_PART_3,
};

function dedupeStrings(items: string[], maxCount?: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const val = (raw || "").trim();
    if (!val || seen.has(val)) continue;
    seen.add(val);
    out.push(val);
    if (maxCount && out.length >= maxCount) break;
  }
  return out;
}

export function getSubSectorsForSector(sectorId: SectorId): SubSectorProfile[] {
  return ALL_SUB_SECTORS.filter((sub) => sub.parentSectorId === sectorId);
}

export function getSubSectorById(
  subSectorId: string | null | undefined
): SubSectorProfile | undefined {
  if (!subSectorId) return undefined;
  return ALL_SUB_SECTORS.find((sub) => sub.id === subSectorId);
}

export function resolveEffectiveAchievements(
  sectorId: SectorId,
  subSectorId?: string | null
): AchievementTemplate[] {
  if (subSectorId && ALL_SUB_SECTOR_ACHIEVEMENTS[subSectorId]?.length) {
    return ALL_SUB_SECTOR_ACHIEVEMENTS[subSectorId];
  }
  return getSectorAchievements(sectorId);
}

export function resolveEffectiveSectorGuide(
  baseSector: SectorAuditGuide,
  subSectorId?: string | null
): SectorAuditGuide {
  const sub = getSubSectorById(subSectorId);
  if (!sub || sub.parentSectorId !== baseSector.id) {
    return baseSector;
  }

  const documents = dedupeStrings(
    [
      ...sub.auditTestsToPerform.map((t) => t.evidence),
      ...sub.fraudRisksMatrix.flatMap((f) => f.evidenceRequired),
      ...sub.cycleMapStages.map((c) => c.outputs),
    ],
    8
  );

  const integratedCaseStudy: CaseStudyItem = {
    id: `case-sub-${sub.id}`,
    caseNumber: 1,
    title: sub.realisticFinding.title,
    category: "sector",
    sectorId: baseSector.id,
    difficulty: "متقدم",
    seniorityLevels: ["senior", "manager", "cae"],
    description: `في بيئة ${sub.title}: ${sub.howSubSectorOperates} — الحالة الميدانية المرصودة: ${sub.realisticFinding.condition}`,
    availableInfo: dedupeStrings([
      ...sub.coreSystemsAndTools,
      ...(sub.fraudRisksMatrix[0]?.evidenceRequired || []),
    ]),
    potentialRisks: [
      ...sub.keyRisks.operational,
      ...sub.keyRisks.financial,
    ].slice(0, 4),
    interviewQuestions: sub.specializedQuestions.slice(0, 3).map((q) => q.question),
    modelAnswer:
      sub.specializedQuestions[0]?.modelAnswer || sub.realisticFinding.recommendation,
    auditProcedures: sub.auditTestsToPerform.map(
      (t) => `${t.testName}: ${t.objective}`
    ),
    requiredEvidence: documents,
    expectedOutcome: sub.realisticFinding.recommendation,
    auditFinding: {
      condition: sub.realisticFinding.condition,
      criteria: sub.realisticFinding.criteria,
      rootCause: sub.realisticFinding.rootCause,
      impact: sub.realisticFinding.impact,
      recommendation: sub.realisticFinding.recommendation,
    },
    professionalRecommendation: sub.realisticFinding.recommendation,
  };

  const fullQuestions = buildSubSectorTenPerThemeQuestions(
    sub,
    resolveEffectiveFamousRisks(baseSector.id, sub.id)
  );

  return {
    ...baseSector,
    id: baseSector.id,
    title: sub.title,
    subSectors: [sub.shortLabel],
    businessModelSummary: sub.businessModelSummary,
    coreOperationalProcesses: sub.valueChainStages.map(
      (s) => `${s.stage}: ${s.description}`
    ),
    operatingManual: {
      ...baseSector.operatingManual,
      howSectorOperates: sub.howSubSectorOperates,
      valueChainStages: sub.valueChainStages,
      revenueAndCostDrivers: {
        revenueStreams: dedupeStrings([
          ...sub.valueChainStages.map((s) => `${s.stage} — ${s.keyOutputs}`),
          sub.businessModelSummary,
        ]),
        majorCostDrivers: dedupeStrings([
          ...sub.keyRisks.financial,
          ...sub.keyRisks.operational.slice(0, 2),
        ]),
      },
      coreSystemsAndTools: sub.coreSystemsAndTools,
      regulatoryContextNote: sub.regulatoryContextNote,
    },
    keyRisks: sub.keyRisks,
    keyControls: sub.keyControls,
    documentsAndRecords: documents,
    auditTestsToPerform: sub.auditTestsToPerform,
    fraudRisksMatrix: sub.fraudRisksMatrix,
    commonMistakesToDetect: sub.commonMistakesToDetect,
    kpisAndKris: {
      kpis: sub.valueChainStages.map((s) => s.keyOutputs),
      kris: sub.riskRegisterSample.map((r) => `${r.risk} (${r.inherentScore})`),
    },
    realisticFindings: [sub.realisticFinding],
    specializedQuestions: fullQuestions.map((q) => ({
      question: q.question,
      modelAnswer: q.modelAnswer,
      practicalApplication: q.auditorEdgeTip,
      valueAdded: sub.tagline,
    })),
    integratedCaseStudy,
  };
}

export function resolveEffectivePlaybook(
  sectorId: SectorId,
  subSectorId?: string | null
): SectorInterviewPlaybook {
  const base =
    COMBINED_PLAYBOOKS[sectorId] || COMBINED_PLAYBOOKS.retail_commerce;
  const sub = getSubSectorById(subSectorId);
  const famousRisks = resolveEffectiveFamousRisks(sectorId, subSectorId);

  if (!sub || sub.parentSectorId !== sectorId) {
    const parentGuide =
      ALL_BASE_SECTORS.find((s) => s.id === sectorId) || ALL_BASE_SECTORS[0];
    return {
      ...base,
      questions: buildParentSectorTenPerThemeQuestions(
        base,
        parentGuide,
        famousRisks
      ),
    };
  }

  return {
    ...base,
    openingIntroPitch: `أنا مختص في المراجعة الداخلية وإدارة المخاطر في قطاع ${sub.title}. أركّز على فهم نموذج العمل (${sub.businessModelSummary}) وربط الفحص الميداني بأولويات مثل: ${sub.tagline}، بدءاً من المخاطر التشغيلية الحرجة مثل (${sub.keyRisks.operational[0] || sub.title}) وصولاً لتوصيات تنفيذية تعزز الضبط والحوكمة دون المساس بالاستقلالية.`,
    auditUniverseUnits: dedupeStrings([
      ...sub.valueChainStages.map((s) => s.stage),
      ...sub.cycleMapStages.map((c) => c.stage),
      ...sub.coreSystemsAndTools,
    ]),
    yearOnePriorities: sub.riskRegisterSample
      .slice(0, 3)
      .map((r) => `${r.risk} — الضابط المستهدف: ${r.keyControl}`),
    riskRegisterSample: sub.riskRegisterSample,
    questions: buildSubSectorTenPerThemeQuestions(sub, famousRisks),
  };
}

export function resolveEffectiveManualExtended(
  sectorId: SectorId,
  subSectorId?: string | null
): SectorOperatingManualExtended {
  const base = getSectorOperatingManualExtended(sectorId);
  const sub = getSubSectorById(subSectorId);
  if (!sub || sub.parentSectorId !== sectorId) {
    return base;
  }

  return {
    ...base,
    manualTitle: `الدليل التشغيلي المتخصص — ${sub.title}`,
    manualIntro: sub.howSubSectorOperates,
    cycleMapStages: sub.cycleMapStages,
  };
}

function collectRoundRobinRisks(
  catalogs: SectorFamousRisksCatalog[],
  key: keyof SectorFamousRisksCatalog,
  maxItems = 9
): SectorFamousRiskItem[] {
  const result: SectorFamousRiskItem[] = [];
  const seenIds = new Set<string>();
  const maxLen = Math.max(0, ...catalogs.map((c) => c[key].length));

  for (let i = 0; i < maxLen && result.length < maxItems; i++) {
    for (const catalog of catalogs) {
      const item = catalog[key][i];
      if (!item || seenIds.has(item.id)) continue;
      seenIds.add(item.id);
      result.push(item);
      if (result.length >= maxItems) break;
    }
  }
  return result;
}

export function resolveEffectiveFamousRisks(
  sectorId: SectorId,
  subSectorId?: string | null
): SectorFamousRisksCatalog {
  if (subSectorId && ALL_SUB_SECTOR_FAMOUS_RISKS[subSectorId]) {
    return ALL_SUB_SECTOR_FAMOUS_RISKS[subSectorId];
  }

  const childCatalogs = getSubSectorsForSector(sectorId)
    .map((sub) => ALL_SUB_SECTOR_FAMOUS_RISKS[sub.id])
    .filter((cat): cat is SectorFamousRisksCatalog => Boolean(cat));

  if (childCatalogs.length === 0) {
    return { strategic: [], operational: [], financial: [] };
  }

  return {
    strategic: collectRoundRobinRisks(childCatalogs, "strategic", 9),
    operational: collectRoundRobinRisks(childCatalogs, "operational", 9),
    financial: collectRoundRobinRisks(childCatalogs, "financial", 9),
  };
}

export function resolveGroupedSectorAchievements(
  sectorId: SectorId,
  subSectorId?: string | null
): GroupedSectorAchievementsAxis[] {
  const sub = getSubSectorById(subSectorId);
  const famousRisks = resolveEffectiveFamousRisks(sectorId, subSectorId);

  if (sub && sub.parentSectorId === sectorId) {
    const existing = resolveEffectiveAchievements(sectorId, sub.id);
    return buildSubSectorGroupedAchievements(sub, existing, famousRisks);
  }

  const parentGuide =
    ALL_BASE_SECTORS.find((s) => s.id === sectorId) || ALL_BASE_SECTORS[0];
  const existing = getSectorAchievements(sectorId);
  return buildParentSectorGroupedAchievements(parentGuide, existing, famousRisks);
}
