// Smart Professional Library Data Contracts & Interfaces
// Comprehensive 15-Domain Architecture for Internal Audit & Governance

export type LibraryCategoryKey =
  | "POLICIES"
  | "SOPS"
  | "GUIDELINES"
  | "PLANNING_TEMPLATES"
  | "AUDIT_PROGRAMS"
  | "RCM_MATRICES"
  | "WORKING_PAPERS"
  | "CHECKLISTS"
  | "REPORTING_TEMPLATES"
  | "QUALITY_TEMPLATES"
  | "MEETING_MINUTES"
  | "RECOMMENDATION_TRACKING"
  | "SECTOR_GUIDES"
  | "PRACTICAL_CASES"
  | "BILINGUAL_GLOSSARY";

export type ApprovalStatus = "APPROVED_ACTIVE" | "UNDER_REVIEW" | "DRAFT" | "DEPRECATED";

export interface VersionHistoryItem {
  version: string;
  approvalDate: string;
  approvedBy: string;
  changeSummary: string;
  author: string;
}

export interface LibraryDocumentItem {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  categoryKey: LibraryCategoryKey;
  categoryLabelAr: string;
  subCategory: string;
  summary: string;
  version: string;
  approvalStatus: ApprovalStatus;
  approvedDate: string;
  lastReviewDate: string;
  nextReviewDate: string;
  approvedBy: string;
  owner: string;
  authoritativeReferences: string[];
  versionHistory: VersionHistoryItem[];
  format: "DIGITAL_WORKFLOW" | "FORM_TEMPLATE" | "MATRIX_DATA" | "CHECKLIST_GRID" | "INTERACTIVE_GUIDE";
  linkedModule: string;
  linkedModuleName: string;
  targetWorkflowStage: string;
  fields: string[];
  fullSections: {
    sectionTitle: string;
    description: string;
    defaultContent: string;
  }[];
  sampleTemplateSnippet?: string;
  practicalTips?: string[];
  complianceNotes?: string;
}

export interface SectorAuditGuide {
  id: string;
  sectorKey: "banking" | "healthcare" | "government" | "telecom" | "energy" | "real_estate" | "retail";
  sectorNameAr: string;
  sectorNameEn: string;
  iconName: string;
  regulatoryBodyAr: string;
  regulatoryBodyEn: string;
  governingStandards: string[];
  strategicRiskProfile: string;
  keyRisks: {
    riskTitle: string;
    impactLevel: "CRITICAL" | "HIGH" | "MEDIUM";
    description: string;
    recommendedControls: string;
  }[];
  coreAuditPrograms: {
    programName: string;
    testProceduresCount: number;
    focusAreas: string[];
  }[];
  sectorRedFlags: string[];
  fieldworkChecklist: string[];
  linkedModule: string;
  linkedModuleName: string;
  version: string;
  approvedDate: string;
}

export interface EducationalPracticalCase {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  sector: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";
  scenarioContext: string;
  redFlagsDetected: string[];
  investigativeSteps: string[];
  evidenceCollected: {
    evidenceName: string;
    source: string;
    verificationMethod: string;
  }[];
  rootCauseAnalysis: string;
  findingFiveCs: {
    condition: string;
    criteria: string;
    cause: string;
    consequence: string;
    correctiveAction: string;
  };
  preventiveControls: string[];
  educationalTakeaways: string[];
  linkedTemplateId?: string;
  linkedModule: string;
}

export interface BilingualGlossaryTerm {
  id: string;
  termAr: string;
  termEn: string;
  acronym?: string;
  category: "GOVERNANCE" | "STANDARDS" | "RISK_CONTROL" | "FIELDWORK" | "QUALITY" | "REPORTING";
  categoryAr: string;
  definitionAr: string;
  definitionEn: string;
  standardReference: string;
  practicalUsageAudit: string;
  relatedTerms: string[];
}

export interface ActiveEngagementForWorkflow {
  id: string;
  code: string;
  title: string;
  department: string;
  leadAuditor: string;
  phase: string;
  year: number;
}

export interface InstantiatedWorkflowRecord {
  id: string;
  templateId: string;
  templateCode: string;
  templateTitle: string;
  engagementId: string;
  engagementTitle: string;
  targetModule: string;
  targetWorkflowStage: string;
  instantiatedAt: string;
  instantiatedBy: string;
  customScopeNotes: string;
  status: "ACTIVE_IN_WORKFLOW" | "COMPLETED" | "ARCHIVED";
}
