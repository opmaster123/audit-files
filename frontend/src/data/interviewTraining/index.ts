// src/data/interviewTraining/index.ts
// نقطة التصدير الموحدة لبيانات قسم التدريب على المقابلات الوظيفية للمراجع الداخلي

export * from "./types";
export * from "./standardsAndCoreSections";
export * from "./financialFraudReportingBehavioral";
export * from "./operationalCyclesData";
export * from "./sectorsPart1";
export * from "./sectorsPart2";
export * from "./caseStudiesAndAchievements";
export * from "./sectorContextualizer";
export * from "./followUpAnswers";
export * from "./sectorDepartmentsData";
export * from "./sectorOperatingManualPart1";
export * from "./sectorOperatingManualPart2";
export * from "./sectorAchievementsData";
export * from "./sectorInterviewPlaybookPart1";
export * from "./sectorInterviewPlaybookPart2";
export * from "./sectorInterviewPlaybookPart3";
export * from "./interviewProEdgeData";
export * from "./subSectorsPart1";
export * from "./subSectorsPart2";
export * from "./subSectorsPart3";
export * from "./subSectorAchievementsPart1";
export * from "./subSectorAchievementsPart2";
export * from "./subSectorAchievementsPart3";
export * from "./subSectorFamousRisksPart1";
export * from "./subSectorFamousRisksPart2";
export * from "./subSectorFamousRisksPart3";
export * from "./sectorThemeQuestionsBuilder";
export * from "./sectorAchievementsAxesBuilder";
export * from "./subSectorResolver";

import {
  SECTION_1_QA,
  SECTION_2_QA,
  SECTION_3_QA,
  SECTION_4_QA,
} from "./standardsAndCoreSections";
import {
  SECTION_5_QA,
  SECTION_8_QA,
  SECTION_9_QA,
  SECTION_10_QA,
} from "./financialFraudReportingBehavioral";
import { SECTORS_PART_1 } from "./sectorsPart1";
import { SECTORS_PART_2 } from "./sectorsPart2";
import { CORE_CASE_STUDIES } from "./caseStudiesAndAchievements";
import { SECTOR_PLAYBOOKS_PART_1 } from "./sectorInterviewPlaybookPart1";
import { SECTOR_PLAYBOOKS_PART_2 } from "./sectorInterviewPlaybookPart2";
import { SECTOR_PLAYBOOKS_PART_3 } from "./sectorInterviewPlaybookPart3";
import {
  CaseStudyItem,
  InterviewQAItem,
  SectorAuditGuide,
  SectorId,
  SectorInterviewPlaybook,
} from "./types";

export const ALL_SECTOR_PLAYBOOKS: Record<SectorId, SectorInterviewPlaybook> = {
  ...SECTOR_PLAYBOOKS_PART_1,
  ...SECTOR_PLAYBOOKS_PART_2,
  ...SECTOR_PLAYBOOKS_PART_3,
};

export function getSectorInterviewPlaybook(
  sectorId: SectorId
): SectorInterviewPlaybook {
  return ALL_SECTOR_PLAYBOOKS[sectorId] || ALL_SECTOR_PLAYBOOKS.retail_commerce;
}

export const ALL_SECTORS_GUIDES: SectorAuditGuide[] = [
  ...SECTORS_PART_1,
  ...SECTORS_PART_2,
];

export const ALL_QA_BY_SECTION: Record<1 | 2 | 3 | 4 | 5 | 8 | 9 | 10, InterviewQAItem[]> = {
  1: SECTION_1_QA,
  2: SECTION_2_QA,
  3: SECTION_3_QA,
  4: SECTION_4_QA,
  5: SECTION_5_QA,
  8: SECTION_8_QA,
  9: SECTION_9_QA,
  10: SECTION_10_QA,
};

export const SECTOR_CASE_STUDIES: CaseStudyItem[] = ALL_SECTORS_GUIDES.map((sec, idx) => ({
  ...sec.integratedCaseStudy,
  caseNumber: 8 + idx,
}));

export const ALL_CASE_STUDIES: CaseStudyItem[] = [
  ...CORE_CASE_STUDIES,
  ...SECTOR_CASE_STUDIES,
];

export const SENIORITY_LABELS: Record<"all" | "junior" | "senior" | "manager" | "cae", string> = {
  all: "جميع المستويات",
  junior: "مراجع داخلي مبتدئ (0–2 سنة)",
  senior: "مراجع داخلي أول (3–6 سنوات)",
  manager: "مدير مراجعة داخلية (7–11 سنة)",
  cae: "رئيس مراجعة داخلية (CAE)",
};
