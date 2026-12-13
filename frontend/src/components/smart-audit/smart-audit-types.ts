// =========================================================================
// SMART AUDIT & GRC ENTERPRISE OPERATING PLATFORM - DATA CONTRACTS & TYPES
// Strictly adhering to IIA Global Internal Audit Standards (2024 IPPF),
// COSO ERM 2017, and Corporate Governance Frameworks.
// =========================================================================

export type UserRole =
  | "CAE"                  // Chief Audit Executive - رئيس المراجعة التنفيذي
  | "AUDIT_DIRECTOR"       // Audit Director / Manager - مدير المراجعة
  | "SENIOR_AUDITOR"       // Senior Lead Auditor - مراجع داخلي أول
  | "AUDIT_COMMITTEE"      // Audit Committee Member - عضو لجنة المراجعة
  | "ERM_OFFICER";         // Enterprise Risk Officer - مسؤول إدارة المخاطر المؤسسية

export interface AuditUniverseEntity {
  id: string;
  code: string;
  name: string;
  businessUnit: string;
  category: "Strategic" | "Financial" | "Operational" | "IT & Cyber" | "Compliance";
  categoryAr: string;
  inherentRisk: "Critical" | "High" | "Medium" | "Low";
  controlEffectiveness: "Effective" | "Partially Effective" | "Ineffective";
  residualRisk: "High" | "Medium" | "Low";
  score: number; // 1 - 25 (Probability x Impact)
  lastAuditedDate: string;
  auditCycleYears: number;
  allocatedHours: number;
  assignedLead: string;
  strategicObjective: string;
  keyControlsCount: number;
  openFindingsCount: number;
  statusInPlan: "Planned Q1" | "Planned Q2" | "Planned Q3" | "Planned Q4" | "Continuous" | "Deferred";
}

export interface Engagement {
  id: string;
  code: string;
  title: string;
  entityId: string;
  entityName: string;
  phase: "Planning" | "Walkthrough" | "Fieldwork" | "Reporting" | "Follow-up" | "Completed";
  phaseAr: string;
  leadAuditor: string;
  teamMembers: string[];
  budgetHours: number;
  actualHours: number;
  startDate: string;
  targetEndDate: string;
  overallRating: "Satisfactory" | "Needs Improvement" | "Unsatisfactory" | "In Progress";
  overallRatingAr: string;
  findingsCount: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  completionPercentage: number;
}

export interface WorkingPaper {
  id: string;
  engagementId: string;
  refNo: string;
  title: string;
  objective: string;
  riskDescription: string;
  controlDescription: string;
  controlType: "Preventive" | "Detective" | "Corrective";
  controlFrequency: "Automated (Realtime)" | "Daily" | "Monthly" | "Quarterly" | "Annual";
  testMethod: "Inspection" | "Observation" | "Inquiry" | "Re-performance";
  sampleSize: number;
  populationSize: number;
  exceptionsFound: number;
  conclusion: "Effective" | "Deficiency" | "Material Weakness";
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string | null;
  reviewDate: string | null;
  status: "Draft" | "Submitted" | "Reviewed & Approved";
  linkedFindingRef?: string;
  evidenceRefs: string[];
}

export interface Finding5C {
  id: string;
  refNo: string;
  engagementId: string;
  engagementTitle: string;
  title: string;
  criteria: string;          // ما كان يجب أن يكون (المعيار/السياسة)
  condition: string;         // الواقع الفعلي الموثق بالأدلة
  cause: string;             // السبب الجذري للخلل
  consequence: string;       // الأثر والمخاطر المترتبة (المالية/التشغيلية/السمعية)
  correctiveAction: string;  // التوصية والإجراء التصحيحي المستدام
  severity: "Critical" | "High" | "Medium" | "Low";
  financialExposureSR: number;
  actionOwner: string;
  actionOwnerDepartment: string;
  targetDate: string;
  managementResponse: string;
  status: "Overdue" | "In Progress" | "Pending Verification" | "Closed Verified";
  agingDays: number;
  verifiedByAudit: boolean;
  verificationNotes?: string;
  assignedAuditor?: string;
  dueDate?: string;
  evidenceRef?: string;
}

export interface AiFraudAnomaly {
  id: string;
  ruleCode: string;
  ruleName: string;
  category: "Split PO" | "Ghost Employee" | "Duplicate IBAN" | "Weekend Journal Entry" | "Off-Hours Override";
  description: string;
  transactionRef: string;
  suspectAmountSR: number;
  flagDate: string;
  confidenceScore: number; // 0 - 100%
  severity: "High" | "Medium" | "Low";
  status: "Flagged" | "Under Investigation" | "Confirmed Anomaly" | "Dismissed";
  auditorActionNotes?: string;
}

export interface QaipDomain {
  domainId: string;
  domainNumber: string;
  title: string;
  englishTitle: string;
  principlesCount: number;
  standardsCount: number;
  conformancePercentage: number;
  status: "Conforms" | "Partially Conforms" | "Does Not Conform";
  keyRequirement: string;
  practicalEvidence: string;
}

export interface EvidenceItem {
  id: string;
  refNo: string;
  title: string;
  workingPaperRef: string;
  fileType: "PDF" | "XLSX" | "LOG" | "DOCX" | "IMAGE";
  sizeKB: number;
  uploadDate: string;
  sha256Hash: string;
  custodian: string;
  classification: "Restricted" | "Confidential" | "Internal Use";
  chainOfCustodyVerified: boolean;
}

export interface GoverningFramework {
  id: string;
  code: string;
  name: string;
  englishName: string;
  issuer: string;
  jurisdiction: "Global" | "Saudi Arabia" | "International";
  version: string;
  effectiveDate: string;
  status: "Active" | "Upcoming Mandatory" | "Advisory";
  applicableSectors: string[];
  applicableCompanyTypes: string[];
  coreMandatesCount: number;
  summary: string;
  impactedModules: string[];
  updateMechanism: string;
  lastVerifiedDate: string;
  isActiveForEntity: boolean;
}

export interface FrameworkRequirementItem {
  id: string;
  frameworkId: string;
  requirementCode: string;
  title: string;
  description: string;
  impactedTemplate: string;
  linkedWorkingPaperOrChecklist: string;
  complianceStatus: "Compliant" | "Action Required" | "Not Applicable";
}

// ==========================================
// 11. UNIT 1: GREENFIELD SETUP & FOUNDATION TYPES
// ==========================================

export type GreenfieldOperatingModel = "IN_HOUSE" | "CO_SOURCED" | "OUTSOURCED";
export type LegalEntityType = "JOINT_STOCK_LISTED" | "CLOSED_JOINT_STOCK" | "LLC" | "HOLDING_GROUP" | "GOV_ENTITY" | "FAMILY_BUSINESS";
export type MaturityRating = "INITIAL_ADHOC" | "DEVELOPING" | "DEFINED_STRUCTURED" | "OPTIMIZED";

export interface GreenfieldProfile {
  orgName: string;
  country: string;
  industrySector: string;
  legalForm: LegalEntityType;
  scale: string;
  branchesCount: number;
  subsidiariesCount: number;
  annualRevenueBand: string;
  // Governance & Risk Baseline
  governanceMaturity: MaturityRating;
  riskMaturity: MaturityRating;
  controlMaturity: MaturityRating;
  currentIaStatus: "NON_EXISTENT" | "UNDER_RESOURCED" | "DISBANDED" | "EXTERNAL_OUTSOURCED";
  // Expectations
  boardExpectations: string[];
  executiveExpectations: string[];
  // Mandate & Scope
  scopeFinancial: boolean;
  scopeOperational: boolean;
  scopeCompliance: boolean;
  scopeITCyber: boolean;
  scopeFraudInvestigation: boolean;
  scopeAdvisory: boolean;
  // Model & Resources
  operatingModel: GreenfieldOperatingModel;
  targetHeadcount: number;
  estimatedAnnualBudgetSAR: number;
  targetLaunchDays: number;
  primaryTechStack: string[];
}

export interface GreenfieldDocument {
  id: string;
  docNumber: number;
  title: string;
  englishTitle: string;
  category: "GOVERNANCE" | "STRATEGIC" | "OPERATIONAL" | "RESOURCES";
  description: string;
  status: "DRAFT" | "UNDER_REVIEW" | "APPROVED";
  approvedBy?: string;
  approvalDate?: string;
  content: string; // Dynamic markdown customized to questionnaire
  deliverableTarget: string;
  isMandatory: boolean;
}

export interface SetupRoadmapTask {
  id: string;
  dayWindow: "DAYS_1_30" | "DAYS_31_60" | "DAYS_61_90";
  title: string;
  owner: string;
  deadlineDay: number;
  keyDeliverable: string;
  status: "COMPLETED" | "IN_PROGRESS" | "PENDING";
  category: string;
}

export interface ReadinessChecklistItem {
  id: string;
  category: string;
  requirement: string;
  mandatoryStandard: string;
  isMet: boolean;
  verificationEvidence: string;
  verifiedBy?: string;
  notes?: string;
}

// ==========================================
// 12. GOVERNANCE, INDEPENDENCE & REPORTING LINES TYPES
// ==========================================

export type ThreatCategory =
  | "SELF_REVIEW"
  | "FAMILIARITY"
  | "UNDUE_INFLUENCE"
  | "SELF_INTEREST"
  | "ADVOCACY";

export interface IndependenceThreat {
  id: string;
  threatCode: string;
  category: ThreatCategory;
  categoryAr: string;
  description: string;
  affectedAuditor: string;
  impactedEngagement: string;
  severity: "High" | "Medium" | "Low";
  safeguardApplied: string;
  status: "Mitigated" | "Under Monitoring" | "Active Restriction";
  reportedToAuditCommittee: boolean;
  dateReported: string;
}

export interface ScopeLimitationIncident {
  id: string;
  incidentCode: string;
  department: string;
  requestedRecords: string;
  justificationGiven: string;
  auditorSeverity: "Critical" | "Major" | "Moderate";
  reportedBy: string;
  reportedDate: string;
  escalatedToAuditCommittee: boolean;
  resolutionStatus: "Escalated to AC" | "Resolved - Access Granted" | "Reported in Audit Report";
  resolutionNotes: string;
}

export interface ConflictOfInterestDeclaration {
  id: string;
  auditorName: string;
  role: string;
  declarationType: "Annual Mandatory" | "Engagement Specific" | "Immediate Ad-hoc";
  declarationDate: string;
  hasConflict: boolean;
  conflictDetails: string;
  priorOperationalRole: string;
  coolingOffPeriodEnds: string;
  assignedMitigation: string;
  status: "Declared & Safeguarded" | "Clear - No Conflict" | "Pending Review";
  signedElectronically: boolean;
}

export interface AuditCommitteeDecisionItem {
  decisionNumber: string;
  subject: string;
  approved: boolean;
  details: string;
  mandatoryStandard: string;
}

export interface AuditCommitteeMeeting {
  id: string;
  meetingNumber: string;
  date: string;
  location: string;
  inCameraSessionHeld: boolean;
  agendaItems: string[];
  keyDecisions: AuditCommitteeDecisionItem[];
  minutesDocumentRef: string;
  status: "Concluded & Signed" | "Scheduled";
}

export interface GovernanceResponsibilityRow {
  activityCode: string;
  domain: string;
  activityName: string;
  boardRole: string;
  auditCommitteeRole: string;
  caeRole: string;
  executiveManagementRole: string;
  prohibitedAction: string;
}

export interface RbacPermissionGranularity {
  permissionType: "VIEW" | "REVIEW" | "EDIT" | "APPROVE" | "CLOSE_FINDING";
  permissionNameAr: string;
  description: string;
  caeAllowed: boolean;
  leadSeniorAllowed: boolean;
  auditDirectorAllowed: boolean;
  auditCommitteeAllowed: boolean;
  executiveAuditeeAllowed: boolean;
  rationale: string;
}

// ==========================================
// 13. CURRENT STATE & MATURITY ASSESSMENT TYPES
// ==========================================

export type MaturityLevelNumber = 1 | 2 | 3 | 4 | 5;

export interface MaturityLevelDefinition {
  level: MaturityLevelNumber;
  nameAr: string;
  englishName: string;
  badgeClass: string;
  description: string;
}

export interface MaturityQuestionItem {
  id: string;
  domainKey: string;
  domainTitle: string;
  questionText: string;
  evaluationCriteria: string;
  requiredEvidences: string[];
  currentScore: MaturityLevelNumber;
  previousPeriodScore: MaturityLevelNumber;
  auditorNotes: string;
  gapIdentified: string;
  improvementRecommendation: string;
  actionOwner: string;
  targetDate: string;
  priority: "Critical" | "High" | "Medium" | "Low";
}

export interface MaturityDomainStats {
  domainKey: string;
  domainTitle: string;
  iconName: string;
  currentAverage: number;
  previousAverage: number;
  targetAverage: number;
  gapsCount: number;
}

// ==========================================
// 14. ENTERPRISE RISK REGISTER (ERM) TYPES
// ==========================================

export type RiskCategory =
  | "FINANCIAL"
  | "OPERATIONAL"
  | "STRATEGIC"
  | "COMPLIANCE"
  | "CYBER_IT"
  | "FRAUD";

export type RiskAppetiteZone = "WITHIN_APPETITE" | "WITHIN_TOLERANCE" | "BREACHED_TOLERANCE";
export type RiskTreatmentStrategy = "MITIGATE" | "TRANSFER" | "ACCEPT" | "AVOID";
export type RiskTrendDirection = "RISING" | "STABLE" | "DECREASING";
export type ControlEffectivenessRating = "EFFECTIVE" | "PARTIALLY_EFFECTIVE" | "INEFFECTIVE";

export interface RiskScoringMethodologyConfig {
  scoringFormula: "MULTIPLICATIVE_PERCENT" | "SUBTRACTIVE_LEVEL" | "WEIGHTED_MULTI_CRITERIA";
  formulaTitleAr: string;
  financialImpactWeight: number; // e.g. 35%
  operationalImpactWeight: number; // e.g. 25%
  regulatoryImpactWeight: number; // e.g. 25%
  reputationalImpactWeight: number; // e.g. 15%
  appetiteThreshold: number; // e.g. 8 (below is Green)
  toleranceThreshold: number; // e.g. 15 (between appetite and tolerance is Amber)
  criticalThreshold: number; // e.g. 20 (above is Red Critical)
}

export interface EnterpriseRiskItem {
  id: string;
  riskCode: string; // 1. رقم فريد لكل خطر
  riskName: string; // 2. اسم الخطر
  riskDescription: string; // وصفه
  riskSource: "INTERNAL_PROCESS" | "EXTERNAL_MARKET" | "CYBER_THREAT" | "REGULATORY_CHANGE" | "THIRD_PARTY"; // 3. مصدر الخطر
  category: RiskCategory; // تصنيفه
  categoryAr: string;
  department: string; // 4. الإدارة
  businessProcess: string; // العملية المرتبطة
  branchOrSubsidiary: string; // الفروع أو الشركات التابعة
  rootCauses: string[]; // 5. الأسباب المحتملة
  potentialEvents: string[]; // 6. الأحداث المحتملة
  impactFinancial: string; // 7. الأثر المالي
  impactOperational: string; // الأثر التشغيلي
  impactRegulatory: string; // الأثر التنظيمي
  impactReputational: string; // أثر السمعة
  existingControls: string[]; // 8. الضوابط الحالية
  riskOwner: string; // 9. مالك الخطر
  likelihood: number; // 10. تقييم الاحتمالية (1 - 5)
  impact: number; // 11. تقييم الأثر (1 - 5)
  inherentRiskScore: number; // 12. الخطر الكامن (1 - 25)
  controlEffectiveness: ControlEffectivenessRating; // 13. فعالية الضوابط
  residualRiskScore: number; // 14. الخطر المتبقي (1 - 25)
  appetiteStatus: RiskAppetiteZone; // 15. شهية المخاطر وحدود التحمل
  kriName: string; // 16. مؤشرات المخاطر الرئيسية KRI
  kriCurrentValue: string;
  kriThreshold: string;
  kriStatus: "GREEN" | "AMBER" | "RED";
  treatmentStrategy: RiskTreatmentStrategy; // 17. إجراءات المعالجة
  treatmentActionPlan: string;
  treatmentOwner: string; // 18. المسؤول عن المعالجة
  dueDate: string; // 19. تاريخ الاستحقاق
  currentStatus: "OPEN" | "IN_PROGRESS" | "MITIGATED" | "ESCALATED"; // 20. الحالة الحالية
  supportingEvidence: string; // 21. الأدلة الداعمة
  lastUpdatedDate: string; // 22. تاريخ آخر تحديث
  trend: RiskTrendDirection; // تحليل الاتجاهات
}

// ==========================================
// 15. TRACEABILITY CHAIN (سلسلة الترابط الشاملة)
// الهدف الاستراتيجي ← الخطر ← العملية ← الضابط ← المالك ← المراجع ← المهمة ← الملاحظة ← التوصية ← المعالجة
// ==========================================

export interface StrategicObjectiveItem {
  id: string;
  code: string;
  title: string;
  description: string;
  department: string;
  targetKpi: string;
  pillar: "FINANCIAL_GROWTH" | "OPERATIONAL_EXCELLENCE" | "CUSTOMER_TRUST" | "CYBER_GOVERNANCE";
}

export interface BusinessProcessItem {
  id: string;
  code: string;
  name: string;
  category: string;
  processOwner: string;
  department: string;
  criticality: "High" | "Medium" | "Low";
  documentationStatus: "Fully Documented" | "Under Update" | "Informal";
}

export interface InternalControlItem {
  id: string;
  code: string;
  name: string;
  description: string;
  type: "Preventive" | "Detective" | "Corrective";
  frequency: "Automated (Realtime)" | "Daily" | "Monthly" | "Quarterly" | "Annual";
  nature: "Automated" | "Manual" | "IT-Dependent Manual";
  isKeyControl: boolean;
  testResult: "Effective" | "Deficiency" | "Material Weakness";
  lastTestedDate: string;
}

export interface TraceabilityChainLink {
  id: string;
  chainId: string;
  // 1. الهدف الاستراتيجي
  strategicObjective: StrategicObjectiveItem;
  // 2. الخطر
  risk: EnterpriseRiskItem;
  // 3. العملية
  process: BusinessProcessItem;
  // 4. الضابط الرقابي
  control: InternalControlItem;
  // 5. مالك الخطر
  riskOwner: {
    name: string;
    role: string;
    department: string;
  };
  // 6. المراجع المسؤول
  leadAuditor: {
    name: string;
    title: string;
    certifications: string[];
  };
  // 7. مهمة المراجعة
  auditEngagement: {
    id: string;
    code: string;
    title: string;
    period: string;
    overallRating: string;
  };
  // 8. الملاحظة (5C)
  finding: Finding5C;
  // 9. التوصية
  recommendation: {
    title: string;
    actionSummary: string;
    priority: "Critical" | "High" | "Medium";
  };
  // 10. خطة المعالجة
  remediationPlan: {
    planTitle: string;
    owner: string;
    dueDate: string;
    status: "In Progress" | "Completed" | "Pending Implementation" | "Overdue";
    progressPercentage: number;
    managementResponse: string;
  };
}

// ==========================================
// 16. INTERNAL AUDIT RISK ASSESSMENT ENGINE (محرك تقييم مخاطر المراجعة)
// 15 معياراً مهنياً مع الأوزان ومصادر المعلومات ومبررات الترتيب
// ==========================================

export type AuditRiskFactorKey =
  | "STRATEGIC_IMPORTANCE"
  | "FINANCIAL_MATERIALITY"
  | "OPERATIONAL_COMPLEXITY"
  | "TRANSACTION_VOLUME"
  | "REGULATORY_OR_TECH_CHANGE"
  | "PAST_AUDIT_RESULTS"
  | "REPEAT_FINDINGS_HISTORY"
  | "FRAUD_INDICATORS"
  | "CONTROL_WEAKNESSES"
  | "CSA_RESULTS"
  | "COMPLIANCE_STATUTORY_RISK"
  | "TIME_SINCE_LAST_AUDIT"
  | "MANAGEMENT_OR_BUSINESS_CHANGE"
  | "EXTERNAL_AUDIT_FINDINGS"
  | "EMERGING_RISKS";

export interface AuditRiskFactorDefinition {
  key: AuditRiskFactorKey;
  number: number;
  nameAr: string;
  nameEn: string;
  category: "STRATEGIC" | "FINANCIAL" | "OPERATIONAL" | "GOVERNANCE_CONTROL" | "CHANGE_EXTERNAL";
  categoryAr: string;
  defaultWeight: number; // percentage, sum = 100
  dataSource: string;
  description: string;
  scoringGuide: {
    score1: string; // منخفض
    score3: string; // متوسط
    score5: string; // مرتفع جداً / حرج
  };
}

export interface AuditableEntityRiskAssessment {
  entityId: string;
  entityCode: string;
  entityName: string;
  businessUnit: string;
  // Factor Scores: 1 - 5 for each of the 15 factors
  scores: Record<AuditRiskFactorKey, number>;
  // Calculated Weighted Score
  totalWeightedScore: number; // 1.0 to 5.0
  percentageScore: number; // 0 to 100%
  riskRank: number; // 1, 2, 3...
  priorityTier: "TIER_1_TOP_PRIORITY" | "TIER_2_HIGH" | "TIER_3_MEDIUM" | "TIER_4_LOW";
  recommendedAuditFrequency: "ANNUAL_MANDATORY" | "BIENNIAL" | "TRIENNIAL" | "CONTINUOUS_MONITORING";
  allocatedHoursRecommended: number;
  // Root Drivers & Justifications (أسباب ترتيب الخطر)
  topRiskDrivers: {
    factorKey: AuditRiskFactorKey;
    factorNameAr: string;
    score: number;
    weight: number;
    contribution: number;
    justification: string;
  }[];
  // Data Sources Verified (مصادر المعلومات)
  dataSourcesVerified: {
    factorKey: AuditRiskFactorKey;
    sourceName: string;
    referenceDoc: string;
    verifiedDate: string;
  }[];
  rankingRationale: string;
  plannedQuarter: "Planned Q1" | "Planned Q2" | "Planned Q3" | "Planned Q4" | "Continuous" | "Deferred";
}

// ==========================================
// 17. STRATEGIC & ANNUAL INTERNAL AUDIT PLANNING TYPES
// التخطيط الاستراتيجي والسنوي، القدرة الاستيعابية، السيناريوهات، والاعتمادات
// ==========================================

export interface StrategicAuditGoal {
  id: string;
  goalCode: string;
  title: string;
  horizonYears: string;
  pillar: "RISK_COVERAGE" | "DIGITAL_INNOVATION" | "TALENT_EXCELLENCE" | "GOVERNANCE_ADVISORY";
  pillarAr: string;
  kpiTarget: string;
  currentProgressPercentage: number;
  status: "ACTIVE" | "ACHIEVED" | "UNDER_REVIEW";
}

export interface PlannedEngagementItem {
  id: string;
  code: string;
  title: string;
  entityId: string;
  entityName: string;
  category: "Assurance" | "Advisory" | "Special Investigation" | "Follow-up";
  categoryAr: string;
  plannedQuarter: "Q1" | "Q2" | "Q3" | "Q4" | "Continuous";
  plannedYear: number;
  budgetHours: number;
  assignedLead: string;
  teamMembers: string[];
  requiredCompetency: "Financial" | "IT_Cyber" | "Operational" | "Fraud_Investigation" | "Governance";
  requiredCompetencyAr: string;
  requiresCoSourcing: boolean;
  coSourcingDetails?: string;
  justificationForInclusion: string;
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  executionStatus: "Planned" | "In Progress" | "Completed" | "Deferred" | "Amended";
  strategicGoalId?: string;
}

export interface ExcludedScopeEntity {
  entityId: string;
  entityCode: string;
  entityName: string;
  category: string;
  inherentRisk: string;
  residualRisk: string;
  exclusionJustification: string;
  plannedFutureCoverageYear: string;
  alternativeAssuranceSource: string;
  auditCommitteeNotified: boolean;
}

export interface TeamCapacityModel {
  totalAuditors: number;
  totalGrossAnnualHours: number;
  vacationAndHolidaysHours: number;
  trainingAndCpeHours: number;
  administrativeHours: number;
  netProductiveAuditHours: number;
  allocatedPlanHours: number;
  contingencyReserveHours: number;
  remainingOrDeficitHours: number;
  utilizationRate: number;
  capacityStressTestResult: "OPTIMAL" | "DEFICIT_WARNING" | "EXCESS_CAPACITY";
}

export interface PlanScenarioAlternative {
  scenarioId: "SCENARIO_A_EXPANDED" | "SCENARIO_B_BALANCED" | "SCENARIO_C_LEAN";
  title: string;
  description: string;
  totalEngagements: number;
  totalBudgetHours: number;
  externalCoSourcingBudgetSAR: number;
  riskCoveragePercentage: number;
  pros: string[];
  cons: string[];
  isRecommendedByCae: boolean;
}

export interface PlanApprovalWorkflow {
  planVersion: string;
  fiscalYear: number;
  currentStage: "DRAFT_PROPOSAL" | "CAE_REVIEWED" | "EXEC_MANAGEMENT_CONSULTED" | "AUDIT_COMMITTEE_APPROVED" | "BOARD_RATIFIED";
  currentStageAr: string;
  caeSignOff: {
    signed: boolean;
    signedBy?: string;
    date?: string;
    notes?: string;
  };
  execConsultation: {
    completed: boolean;
    consultedWith?: string;
    date?: string;
    feedback?: string;
  };
  auditCommitteeApproval: {
    approved: boolean;
    committeeResolutionNumber?: string;
    date?: string;
    meetingRef?: string;
  };
  boardRatification: {
    ratified: boolean;
    resolutionDate?: string;
    refNo?: string;
  };
  status: "Draft" | "Under Review" | "Officially Approved" | "Amended";
}

export interface PlanAmendmentRecord {
  id: string;
  amendmentNumber: string;
  changeType: "ADDITION" | "DEFERRAL" | "CANCELLATION" | "SCOPE_CHANGE";
  changeTypeAr: string;
  impactedEngagementCode: string;
  impactedEngagementTitle: string;
  justification: string;
  riskImpactAssessment: string;
  hoursImpact: number;
  approvedByAuditCommittee: boolean;
  approvalDate: string;
  requester: string;
}

// ==========================================
// 18. UNIT 8: ENGAGEMENT INITIATION & DETAILED PLANNING TYPES
// الملف الإلكتروني المستقل للمهمة، البيانات الـ 17، والمستندات الـ 12 المؤتمتة
// ==========================================

export interface EngagementElectronicFile {
  id: string;
  engagementCode: string; // 1. رقم المهمة
  engagementTitle: string; // 2. اسم المهمة
  department: string; // 3. الإدارة محل المراجعة
  businessProcess: string; // 4. العملية أو النشاط
  leadAuditor: string; // 5. المراجع المسؤول
  teamMembers: string[]; // 6. أعضاء الفريق
  supervisor: string; // 7. المشرف (مدير المراجعة / CAE)
  scopeDescription: {
    inScope: string[];
    outOfScope: string[];
    geographicalBoundaries: string;
  }; // 8. نطاق المراجعة
  objectives: string[]; // 9. الأهداف
  periodUnderReview: {
    startDate: string;
    endDate: string;
    fiscalYear: string;
  }; // 10. الفترة محل الفحص
  keyRisks: {
    riskCode: string;
    title: string;
    category: string;
    rating: string;
  }[]; // 11. المخاطر الرئيسية
  requiredResources: {
    totalBudgetHours: number;
    leadHours: number;
    staffHours: number;
    softwareTools: string[];
    externalSme?: string;
  }; // 12. الموارد المطلوبة
  timeline: {
    plannedKickoffDate: string;
    plannedClosingDate: string;
    draftReportDate: string;
    actualKickoffDate?: string;
  }; // 13. تاريخ البدء والانتهاء
  interviewees: {
    name: string;
    role: string;
    department: string;
    meetingDate: string;
    status: "Scheduled" | "Completed" | "Pending";
  }[]; // 14. الجهات التي ستتم مقابلتها
  requiredSystemsAndData: {
    systemName: string;
    accessMethod: string;
    dataSetDescription: string;
    status: "Provided" | "Pending" | "Restricted";
  }[]; // 15. الأنظمة والبيانات المطلوبة
  evaluationCriteria: {
    ruleOrStandard: string;
    issuingAuthority: string;
    mandatoryReference: string;
  }[]; // 16. معايير التقييم
  requiredApprovals: {
    approvalType: string;
    approverName: string;
    role: string;
    status: "Approved" | "Pending" | "Signed";
    timestamp?: string;
    signatureHash?: string;
  }[]; // 17. الموافقات اللازمة
  currentPhase: "Kickoff" | "Detailed Planning" | "Fieldwork" | "Reporting" | "Closed";
  completionRate: number;
}

export type EngagementDocumentType =
  | "ENGAGEMENT_LETTER"            // 1. خطاب التكليف
  | "ANNOUNCEMENT_NOTICE"          // 2. إشعار بدء المراجعة
  | "PBC_REQUEST_LIST"             // 3. طلب المستندات والبيانات
  | "OPENING_MEETING_MINUTES"      // 4. الاجتماع الافتتاحي ومحضر الاجتماع
  | "PROCESS_WALKTHROUGH"          // 5. فهم العملية وتوثيقها
  | "WORKFLOW_FLOWCHART"           // 6. خرائط سير العمل
  | "INTERVIEWS_QUESTIONNAIRES"    // 7. المقابلات والاستبيانات
  | "PRELIMINARY_RISK_ASSESSMENT"  // 8. المراجعة الأولية للمخاطر
  | "RCM_MATRIX"                   // 9. مصفوفة المخاطر والضوابط RCM
  | "TESTING_STRATEGY"             // 10. خطة الاختبارات
  | "AUDIT_WORK_PROGRAM"           // 11. برنامج المراجعة التفصيلي
  | "ENGAGEMENT_SCHEDULE";         // 12. الجدول الزمني للمهمة

export interface EngagementDocumentRecord {
  id: string;
  engagementId: string;
  docType: EngagementDocumentType;
  docNumber: string;
  titleAr: string;
  titleEn: string;
  category: "ADMINISTRATIVE" | "PLANNING" | "FIELDWORK_DESIGN";
  contentMarkdown: string;
  autoGenerated: boolean;
  status: "Draft" | "Reviewed" | "Approved" | "Signed";
  preparedBy: string;
  preparedDate: string;
  reviewedBy?: string;
  reviewDate?: string;
  approvedBy?: string;
  approvalDate?: string;
  electronicSignature?: {
    signerName: string;
    role: string;
    signedAt: string;
    hashDigest: string;
  };
  version: string;
}

// =========================================================================
// 19. PROCESS UNDERSTANDING & INTERNAL CONTROL ASSESSMENT
// (توثيق العمليات وتقييم الرقابة الداخلية - التصميم والتطبيق والفاعلية التشغيلية)
// =========================================================================

export type ControlNature = "Preventive" | "Detective" | "Corrective";
export type ControlAutomation = "Manual" | "Automated" | "Semi-Automated (IT-Dependent)";
export type ControlFrequency = "Realtime" | "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual" | "Per Event";

export type ControlDesignRating = "Adequate" | "Needs Improvement" | "Inadequate";
export type WalkthroughStatus = "Implemented as Designed" | "Partially Implemented" | "Not Implemented" | "Deviated in Practice";
export type OperatingEffectivenessStatus = "Tested - Effective" | "Tested - Deficient" | "Significant Deficiency" | "Material Weakness" | "Not Tested" | "Pending";

export interface ControlDeficiencyItem {
  id: string;
  deficiencyCode: string;
  type: "Design Deficiency" | "Operating Deficiency" | "Implementation Gap";
  severity: "Material Weakness" | "Significant Deficiency" | "Control Deficiency" | "Observation";
  severityAr: string;
  title: string;
  description: string;
  rootCause: string;
  potentialImpact: string;
  compensatingControls: string;
  recommendedAction: string;
  responsibleActionOwner: string;
  targetRemediationDate: string;
  status: "Open" | "In Remediation" | "Resolved";
}

export interface ControlAssessmentItem {
  id: string;
  controlCode: string;
  title: string;
  description: string;
  nature: ControlNature;
  natureAr: string;
  automationType: ControlAutomation;
  automationTypeAr: string;
  frequency: ControlFrequency;
  frequencyAr: string;
  controlOwner: string;
  linkedPolicyOrRequirement: {
    policyName: string;
    articleOrClause: string;
    referenceCode: string;
    regulatoryRequirement?: string;
  };
  designEvaluation: {
    rating: ControlDesignRating;
    ratingAr: string;
    evaluatedBy: string;
    evaluatedDate: string;
    criteriaChecked: {
      segregationOfDuties: boolean;     // فصل المهام
      clearAuthorityLevel: boolean;     // وضوح الصلاحيات
      appropriateTimeliness: boolean;   // التوقيت المناسب
      evidenceVerifiability: boolean;   // قابلية التحقق المستندي والتقني
    };
    designComment: string;
  };
  implementationWalkthrough: {
    status: WalkthroughStatus;
    statusAr: string;
    walkthroughMethod: "Inquiry & Corroboration" | "Observation" | "Sample Inspection" | "Re-performance";
    sampleTransactionRef: string;
    walkthroughDate: string;
    walkthroughNotes: string;
    isWalkthroughPassed: boolean;
  };
  operatingTesting: {
    status: OperatingEffectivenessStatus;
    statusAr: string;
    testingMethod: "Statistical Sampling" | "Attribute Testing" | "Full Population (CAATs)" | "Observation";
    populationSize: number;
    sampleSize: number;
    exceptionsCount: number;
    deviationRate: number; // %
    testerName: string;
    testingDate: string;
    testResultConclusion: string;
  };
  deficiencies: ControlDeficiencyItem[];
}

export interface StepRiskItem {
  id: string;
  riskCode: string;
  riskTitle: string;
  riskCategory: "Financial" | "Operational" | "Compliance" | "Fraud" | "Reporting";
  riskCategoryAr: string;
  inherentSeverity: "Critical" | "High" | "Medium" | "Low";
  riskDescription: string;
  associatedControls: ControlAssessmentItem[];
}

export interface ProcessStepItem {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  responsibleRole: string;
  department: string;
  inputs: string[];
  outputs: string[];
  systemsUsed: {
    name: string;
    type: "ERP" | "Core System" | "Spreadsheet" | "Database" | "Portal" | "Communication";
    module?: string;
  }[];
  isControlPoint: boolean;
  controlPointType?: "Approval Sign-off" | "Three-Way Match" | "System Validation" | "Reconciliation" | "Physical Inspection" | "Segregation Check";
  associatedRisks: StepRiskItem[];
}

export interface ProcessDefinition {
  id: string;
  code: string;
  name: string;
  category: string;
  department: string;
  owner: string;
  objective: string;
  scope: string;
  status: "Documented" | "Under Review" | "Verified";
  version: string;
  lastUpdated: string;
  steps: ProcessStepItem[];
}

// =========================================================================
// 20. FIELDWORK TESTING & EVIDENCE WORKSPACE
// (تنفيذ الاختبارات الميدانية، إدارة الأدلة ثلاثية المراحل، وسجل قيود النطاق)
// =========================================================================

export type ThreeStageEvidenceStatus =
  | "RECEIVED"    // ١. دليل تم استلامه (Received / Ingested)
  | "REVIEWED"    // ٢. دليل تمت مراجعته والتحقق منه (Reviewed & Corroborated)
  | "ACCEPTED";   // ٣. دليل تم قبوله لدعم استنتاج محدد (Accepted to Support Specific Conclusion)

export type EvidenceSourceType =
  | "DIRECT_SYSTEM_LOG"       // سجل مباشر من النظام أو قاعدة البيانات (الأعلى موثوقية)
  | "EXTERNAL_THIRD_PARTY"   // تأكيد مستقل من طرف ثالث (بنوك، موردين، عملاء)
  | "MANAGEMENT_PROVIDED"    // مستندات مقدمة من الإدارة محل الفحص (تتطلب تدقيقاً)
  | "INDEPENDENT_CALCULATION"// إعادة احتساب أو استخراج مستقل من المراجع
  | "PHYSICAL_OBSERVATION";  // معاينة وجرد مادي مباشر

export type EvidenceReliability = "HIGH" | "MEDIUM" | "LOW";

export interface FieldworkEvidenceItem {
  id: string;
  refNo: string;
  testProcedureRef: string;
  fileName: string;
  fileType: string;
  fileSizeBytes: number;
  stage: ThreeStageEvidenceStatus;
  stageAr: string;
  sourceType: EvidenceSourceType;
  sourceTypeAr: string;
  reliability: EvidenceReliability;
  reliabilityAr: string;
  collectorName: string;
  collectorRole: string;
  collectedDate: string;
  sourceDetails: string;
  sha256Hash: string;
  isLocked: boolean; // مقفل ومحمي من الحذف عند الاعتماد
  lockReason?: string;
  supportedConclusion: string;
  reviewNotes: string;
  corroborationSteps: string;
}

export interface TestSampleItem {
  id: string;
  itemIndex: number;
  transactionRef: string;
  transactionDate: string;
  amountSAR: number;
  attributesChecked: { name: string; passed: boolean }[];
  hasException: boolean;
  exceptionNote?: string;
  linkedEvidenceRef?: string;
}

export interface CoachingNoteItem {
  id: string;
  author: string;
  authorRole: string;
  date: string;
  note: string;
  auditorResponse?: string;
  isResolved: boolean;
}

export interface FieldworkTestProcedure {
  id: string;
  refNo: string;
  engagementId: string;
  workpaperRef: string;
  title: string;
  objective: string;
  natureOfTest: "Substantive Test of Detail" | "Test of Controls" | "Analytical Procedure" | "Dual-Purpose Test";
  natureOfTestAr: string;
  populationDescription: string;
  populationPeriod: string;
  populationSize: number;
  populationTotalValueSAR: number;
  samplingMethod: "Statistical - Stratified" | "Statistical - Random" | "Monetary Unit Sampling (MUS)" | "Judgmental - Risk Based" | "100% Full CAATs Audit";
  samplingMethodAr: string;
  samplingConfidence: number; // e.g. 95%
  tolerableRate: number; // e.g. 5%
  expectedRate: number; // e.g. 1%
  sampleSize: number;
  sampleItems: TestSampleItem[];
  testResultStatus: "Passed - No Exceptions" | "Exceptions Identified" | "Inconclusive - Scope Limitation" | "Failed - Systemic Breakdown";
  testResultStatusAr: string;
  exceptionsCount: number;
  conclusionNarrative: string;
  testedBy: string;
  testedDate: string;
  supervisorReview: {
    status: "Draft" | "Pending Review" | "Coaching Notes Issued" | "Approved & Locked";
    statusAr: string;
    reviewedBy?: string;
    reviewDate?: string;
    coachingNotes: CoachingNoteItem[];
  };
  reTestHistory: {
    reTestId: string;
    reason: string;
    date: string;
    expandedSampleSize: number;
    outcome: string;
  }[];
  changeHistory: {
    timestamp: string;
    author: string;
    action: string;
    details: string;
  }[];
}

export interface ScopeLimitationRecord {
  id: string;
  refNo: string;
  engagementId: string;
  title: string;
  requestedInformation: string;
  targetDepartment: string;
  responsibleContact: string;
  requestDate: string;
  status: "UNAVAILABLE" | "DELAYED" | "RESTRICTED_ACCESS" | "RESOLVED";
  statusAr: string;
  managementJustification: string;
  impactOnAuditOpinion: "Material Scope Limitation (Qualified / Disclaimer)" | "Compensating Procedures Applied" | "Sub-test Inconclusive";
  impactOnAuditOpinionAr: string;
  compensatingProcedures: string;
  escalatedToAuditCommittee: boolean;
  loggedBy: string;
}

// =========================================================================
// 21. AUDIT DATA ANALYTICS & CAATs (تحليل البيانات واختبارات المراجعة)
// =========================================================================

export type AuditAnalyticsTestCategory =
  | "DUPLICATES"           // معاملات ومدفوعات مكررة
  | "SPLIT_TRANSACTIONS"   // عمليات مجزأة لتفادي الصلاحيات
  | "OFF_HOURS"            // عمليات خارج ساعات العمل وعطلات
  | "MANUAL_JOURNALS"      // قيود يدوية وتعديلات بعد الإقفال
  | "AUTHORITY_LIMITS"     // تجاوز حدود الصلاحيات
  | "SIMILAR_ENTITIES"     // تشابه بيانات الموردين والموظفين والعملاء
  | "OUTLIERS_BENFORD"     // قيم شاذة واختبار قانون بنفورد
  | "TRENDS_VARIANCE"      // تحليل الاتجاهات والمقارنات بين الفترات والفروع
  | "POLICY_COMPLIANCE";   // اختبارات الامتثال للسياسات

export interface DataImportSource {
  id: string;
  name: string;
  sourceType: "DIRECT_ERP_CONNECTOR" | "DATABASE_VIEW" | "FILE_UPLOAD_CSV_EXCEL" | "API_GATEWAY";
  sourceTypeAr: string;
  status: "CONNECTED" | "SYNCED" | "IMPORTED" | "ERROR";
  statusAr: string;
  recordsCount: number;
  lastSyncDate: string;
  authorizedBy: string;
  schemaFields: string[];
}

export interface AuditAnalyticsRule {
  id: string;
  code: string;
  title: string;
  category: AuditAnalyticsTestCategory;
  categoryAr: string;
  description: string;
  queryLogic: string;
  expectedErrorRate: number; // % معدل الأخطاء المتوقع
  analysisLimitations: string; // حدود التحليل
  totalTested: number;
  flaggedCount: number;
  severity: "High" | "Medium" | "Low";
  severityAr: string;
  executionStatus: "Executed" | "Running" | "Idle";
  lastRunTime: string;
}

export interface FlaggedAuditException {
  id: string;
  ruleCode: string;
  ruleTitle: string;
  category: AuditAnalyticsTestCategory;
  categoryAr: string;
  transactionRef: string;
  transactionDate: string;
  amountSAR: number;
  branchOrEntity: string;
  flagReason: string;
  investigationClassification:
    | "WORTHY_OF_INVESTIGATION"   // حالة تستحق الفحص والتحقق
    | "SUSPECTED_NON_COMPLIANCE" // اشتباه في عدم التزام إجرائي
    | "DATA_INPUT_ERROR"         // خطأ إدخال بيانات غير مقصود
    | "JUSTIFIED_EXCEPTION"      // استثناء مبرر تشغيلياً
    | "CONFIRMED_DEFICIENCY";    // قصور رقابي مؤكد بعد التحقيق البشري
  investigationClassificationAr: string;
  auditTrailData: {
    originalSystem: string;
    userAccount: string;
    timestamp: string;
    originalRecordJson: Record<string, string | number>;
  };
  humanReviewStatus: "Pending Human Review" | "Under Investigation" | "Cleared by Auditor" | "Escalated to 5C Finding";
  humanReviewStatusAr: string;
  assignedInvestigator: string;
  auditorWorkNotes: string;
  dispositionDate?: string;
}

export interface CrossBranchComparativeMetric {
  branchCode: string;
  branchName: string;
  totalTransactions: number;
  exceptionsRate: number; // %
  totalVolumeSAR: number;
  unusualJournalsCount: number;
  offHoursCount: number;
  splitCount: number;
  riskScore: number; // 1 - 100
}

// =========================================================================
// 22. CENTRAL AUDIT FINDINGS REGISTER & DISPUTE GOVERNANCE
// (إدارة الملاحظات ونتائج المراجعة، تصنيف الخطورة، وتوثيق الخلافات المهنية)
// =========================================================================

export type FindingSeverityLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface SeverityDefinitionConfig {
  level: FindingSeverityLevel;
  labelAr: string;
  definition: string;
  financialThresholdSAR: string;
  escalationTarget: string;
  remediationSlaDays: number;
}

export interface ManagementResponseRecord {
  id: string;
  respondentName: string;
  respondentTitle: string;
  department: string;
  responseDate: string;
  agreementStatus: "AGREED" | "PARTIALLY_AGREED" | "DISAGREED";
  agreementStatusAr: string;
  managementComments: string;
  proposedActionPlan: string;
  actionOwner: string;
  targetDate: string;
  managementEvidenceRefs: string[];
}

export interface ProfessionalDisputeRecord {
  id: string;
  disputeTitle: string;
  auditorConclusion: string; // ثابت وغير قابل للحذف من الإدارة
  managementObjection: string; // اعتراض ومبررات الإدارة
  caeAssessment: string; // تقييم الرئيس التنفيذي للمراجعة
  auditCommitteeResolution?: string; // قرار الفصل للجنة المراجعة
  isEscalatedToBoard: boolean;
  recordedAt: string;
}

export interface VerificationResultRecord {
  id: string;
  verifierName: string;
  verifierRole: string;
  verificationDate: string;
  method: "Re-testing Sample" | "Inspection of System Logs" | "Interview & Observation";
  status: "FULLY_RESOLVED" | "PARTIALLY_RESOLVED" | "INEFFECTIVE_ACTION" | "REOPENED";
  statusAr: string;
  verificationNotes: string;
  followUpWorkingPaperRef: string;
}

export interface CentralAuditFindingRecord {
  id: string;
  findingNumber: string; // e.g. FND-2026-001
  engagementRef: string;
  engagementTitle: string;
  title: string;
  condition: string; // وصف الحالة الفعلية
  criteria: string; // المعيار أو المتطلب المرجعي
  rootCause: string; // السبب الجذري
  consequence: string; // الأثر أو المخاطر الناتجة
  financialExposureSAR: number;
  supportingEvidence: {
    id: string;
    refNo: string;
    title: string;
  }[];
  severity: FindingSeverityLevel;
  severityAr: string;
  recommendation: string; // التوصية الرقابية المستدامة
  managementResponse: ManagementResponseRecord;
  competentApproval: {
    approvedBy: string;
    approvalRole: string;
    approvalDate: string;
    isApproved: boolean;
    approvalNotes?: string;
  };
  status:
    | "DRAFT"
    | "PENDING_MANAGEMENT_RESPONSE"
    | "DISPUTED"
    | "ACTION_PLAN_COMMITTED"
    | "IN_REMEDIATION"
    | "REMEDIATED_PENDING_VERIFICATION"
    | "CLOSED_VERIFIED"
    | "REOPENED";
  statusAr: string;
  professionalDispute?: ProfessionalDisputeRecord;
  verificationResults: VerificationResultRecord[];
  isAuditorFindingImmutable: boolean;
}

// =========================================================================
// 23. AUDIT MEETINGS, DISCUSSIONS & ENGAGEMENT CLOSURE LIFECYCLE
// (الاجتماعات والمناقشات وإغلاق المهمة والأرشفة الرقمية)
// =========================================================================

export type AuditMeetingType =
  | "OPENING_MEETING"           // اجتماع افتتاحي
  | "STATUS_PROGRESS_MEETING"   // اجتماع متابعة أسبوعي/دوري
  | "PRELIMINARY_FINDINGS_MEET" // اجتماع مناقشة الملاحظات الأولية
  | "EXIT_CLOSING_MEETING";     // اجتماع ختامي وإقفال الفحص الميداني

export interface AuditMeetingAttendee {
  name: string;
  role: string;
  department: string;
  attended: boolean;
  isExternalAuditee: boolean;
}

export interface AuditMeetingRecord {
  id: string;
  engagementId: string;
  meetingType: AuditMeetingType;
  meetingTypeAr: string;
  title: string;
  date: string;
  locationOrPlatform: string;
  leadFacilitator: string;
  attendees: AuditMeetingAttendee[];
  agendaTopics: string[];
  keyDiscussionPoints: string;
  agreedActions: string[];
  minutesSignedOff: boolean;
  minutesSignOffDate?: string;
  meetingMinutesFileRef?: string;
}

export interface PreliminaryFindingDiscussionItem {
  id: string;
  findingRef: string;
  title: string;
  discussionSummary: string;
  managementInitialStance: "AGREED" | "PARTIALLY_AGREED" | "DISAGREED";
  managementInitialStanceAr: string;
  pointsOfAgreement: string;
  pointsOfDisagreement: string;
  agreedActionDeadlines: string;
}

export interface WorkpaperReviewChecklist {
  allTestsExecuted: boolean;
  samplesAdequatelyDocumented: boolean;
  evidenceCrossReferenced: boolean;
  supervisoryReviewNotesAddressed: boolean;
  allExceptionsInvestigated: boolean;
  reviewedBySupervisor: string;
  reviewDate: string;
  supervisorNotes: string;
  supervisorSignOff: boolean;
}

export interface EngagementClosureRequirementItem {
  id: string;
  code: string;
  title: string;
  category: "WORKING_PAPERS" | "MEETINGS" | "APPROVALS" | "REPORT" | "FINDINGS";
  isSatisfied: boolean;
  verifiedBy?: string;
  verificationDate?: string;
  exceptionAllowed: boolean;
  hasDocumentedException: boolean;
  documentedExceptionDetails?: {
    justification: string;
    approvedBy: string;
    approvalRole: string;
    approvalDate: string;
  };
}

export interface FinalAuditReportSummary {
  reportNumber: string;
  reportTitle: string;
  overallRating: "Satisfactory" | "Needs Minor Improvement" | "Needs Major Improvement" | "Unsatisfactory";
  overallRatingAr: string;
  executiveSummary: string;
  criticalFindingsCount: number;
  highFindingsCount: number;
  mediumFindingsCount: number;
  lowFindingsCount: number;
  caeApprovalDate: string;
  caeApprovedBy: string;
  isReportFinalized: boolean;
}

export interface ArchivedEngagementPackage {
  archiveId: string;
  archiveDate: string;
  totalWorkingPapersArchived: number;
  totalEvidenceFilesArchived: number;
  storageFormat: "WORM_COMPLIANT_HASHED";
  retentionPeriodYears: number;
  digitalCertificateHash: string;
  archivedBy: string;
  isLockedAgainstAlteration: boolean;
}

export interface EngagementClosureLifecycleRecord {
  id: string;
  engagementId: string;
  engagementRef: string;
  engagementTitle: string;
  targetDepartment: string;
  leadAuditor: string;
  supervisor: string;
  currentPhase:
    | "OPENING_STAGE"
    | "FIELDWORK_PROGRESS"
    | "PRELIMINARY_DISCUSSIONS"
    | "EXIT_CONFERENCE"
    | "SUPERVISORY_QUALITY_REVIEW"
    | "FINAL_REPORT_APPROVAL"
    | "CLOSED_AND_ARCHIVED";
  currentPhaseAr: string;
  progressPercentage: number;
  meetings: AuditMeetingRecord[];
  preliminaryDiscussions: PreliminaryFindingDiscussionItem[];
  workpaperReview: WorkpaperReviewChecklist;
  closureRequirements: EngagementClosureRequirementItem[];
  finalReport?: FinalAuditReportSummary;
  archivingPackage?: ArchivedEngagementPackage;
  isClosurePermitted: boolean;
  closureBlockedReason?: string;
}

// =========================================================================
// 24. PROFESSIONAL AUDIT REPORTING ENGINE (محرك إعداد التقارير المهنية)
// =========================================================================

export type ProfessionalReportType =
  | "DETAILED_AUDIT_REPORT"         // 1. تقرير المراجعة التفصيلي
  | "EXECUTIVE_SUMMARY_REPORT"      // 2. التقرير التنفيذي المختصر
  | "HIGH_RISK_FINDINGS_REPORT"     // 3. تقرير الملاحظات عالية الخطورة
  | "POLICY_COMPLIANCE_REPORT"      // 4. تقرير الالتزام بالسياسات والإجراءات
  | "INTERNAL_CONTROL_REPORT"       // 5. تقرير الرقابة الداخلية
  | "REMEDIATION_ACTION_REPORT"     // 6. تقرير متابعة خطط المعالجة
  | "SCOPE_LIMITATIONS_REPORT"      // 7. تقرير قيود نطاق المراجعة
  | "ANNUAL_PLAN_EXECUTION_REPORT"  // 8. تقرير تنفيذ الخطة السنوية
  | "CAE_PERIODIC_REPORT"           // 9. التقرير الدوري للرئيس التنفيذي للمراجعة
  | "AUDIT_COMMITTEE_BOARD_REPORT"  // 10. التقرير المرفوع إلى لجنة المراجعة ومجلس الإدارة
  | "ANNUAL_ACTIVITY_REPORT"        // 11. التقرير السنوي لنشاط المراجعة الداخلية
  | "EMERGING_RISKS_REPORT";        // 12. تقارير المخاطر الناشئة والتغيرات الجوهرية

export interface ReportTraceableFindingLineage {
  findingId: string;
  findingRef: string;
  findingTitle: string;
  severity: FindingSeverityLevel;
  condition: string;
  criteria: string;
  rootCause: string;
  consequence: string;
  financialExposureSAR: number;
  recommendation: string;
  managementResponseComments: string;
  actionOwner: string;
  targetDate: string;
  workingPaperRefs: string[];
  evidenceVaultRefs: string[];
  isVerifiedFromActiveData: boolean;
}

export interface ScopeLimitationReportItem {
  id: string;
  refNo: string;
  engagementTitle: string;
  requestedInformation: string;
  targetDepartment: string;
  responsibleContact: string;
  status: string;
  impactOnAuditOpinion: string;
  escalatedToAuditCommittee: boolean;
}

export interface EmergingRiskReportItem {
  id: string;
  riskTitle: string;
  category: string;
  triggerEvent: string;
  financialOrOperationalImpact: string;
  auditUniverseImpact: string;
  recommendedAuditResponse: string;
}

export interface ProfessionalAuditReportRecord {
  id: string;
  reportCode: string;
  reportType: ProfessionalReportType;
  reportTypeAr: string;
  title: string;
  periodOrQuarter: string;
  publicationDate: string;
  engagementRef?: string;
  engagementTitle?: string;
  targetAudience: "Executive Management" | "Audit Committee" | "Board of Directors" | "Operational Management" | "Regulators";
  targetAudienceAr: string;
  scopeAndObjectives: string;
  executiveSummary: string;
  keyRisksIdentified: string[];
  overallRating: "Satisfactory" | "Needs Minor Improvement" | "Needs Major Improvement" | "Unsatisfactory";
  overallRatingAr: string;
  overallConclusion: string;
  traceableFindings: ReportTraceableFindingLineage[];
  scopeLimitations: ScopeLimitationReportItem[];
  escalationMatters: string[];
  emergingRisks?: EmergingRiskReportItem[];
  metrics: {
    totalAuditedEntities?: number;
    planCompletionRate?: number;
    totalFindingsCount: number;
    criticalCount: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    totalFinancialExposureSAR: number;
    remediationRatePercentage: number;
    disputedFindingsCount: number;
  };
  zeroHallucinationProof: {
    datasetSourceHash: string;
    lineageItemsCount: number;
    verifiedByCAE: boolean;
    verificationDate: string;
  };
}

// =========================================================================
// 25. BOARD OF DIRECTORS & AUDIT COMMITTEE EXECUTIVE REPORTING COCKPIT
// =========================================================================

export type BoardPeriodKey = "Q3_2026" | "Q2_2026" | "Q1_2026" | "YTD_2026";

export type ExecutiveKpiCardId =
  | "plan_execution"
  | "completed_delayed_tasks"
  | "open_findings"
  | "high_critical_findings"
  | "recurring_findings"
  | "overdue_findings"
  | "closure_rate"
  | "remediation_effectiveness"
  | "uncovered_risks"
  | "scope_limitations"
  | "resource_adequacy"
  | "work_quality_index"
  | "qaip_assessment"
  | "board_interventions";

export interface ExecutiveKpiCardData {
  id: ExecutiveKpiCardId;
  title: string;
  subtitle: string;
  currentValue: string;
  numericValue: number;
  benchmarkOrTarget: string;
  prevPeriodValue: string;
  changePercentage: number;
  changeDirection: "improved" | "declined" | "neutral";
  status: "excellent" | "good" | "warning" | "critical";
  statusLabel: string;
  iconName: string;
  dataSource: string;
  lastSyncTimestamp: string;
  drilldownTitle: string;
  drilldownDescription: string;
  records: Array<{
    id: string;
    code: string;
    title: string;
    ownerOrDept: string;
    statusBadge: string;
    metricOrValue: string;
    severityOrImpact?: "Critical" | "High" | "Medium" | "Low";
    notes: string;
    dateOrDue?: string;
  }>;
}

export interface BoardDecisionItem {
  id: string;
  refCode: string;
  title: string;
  background: string;
  rationale: string;
  recommendedAction: string;
  impactOfDelay: string;
  strategicAlignment: string;
  ownerRole: string;
  status: "Pending Decision" | "Approved" | "Rejected" | "Referred For Further Study";
  votingOptions: string[];
}

export interface PreviousResolutionItem {
  id: string;
  resolutionNo: string;
  meetingDate: string;
  resolutionText: string;
  assignedExecutive: string;
  targetCompletionDate: string;
  implementationPercentage: number;
  currentStatus: "Fully Implemented" | "In Progress - On Track" | "Overdue - Escalated";
  notes: string;
  evidenceRef?: string;
}

export interface BoardInterventionItem {
  id: string;
  caseRef: string;
  title: string;
  severity: "Critical" | "High";
  department: string;
  summary: string;
  whyRequiresBoardIntervention: string;
  consequenceIfNotAddressed: string;
  caeRecommendation: string;
  escalationDate: string;
  actionRequiredFromBoard: string;
}

export interface ManagementMandatedAction {
  actionId: string;
  executiveOwner: string;
  department: string;
  mandate: string;
  dueDate: string;
  kpiTracking: string;
  complianceLevel: "Compliant" | "Pending Review" | "Breached";
}

export interface BoardMeetingPackBundle {
  packRef: string;
  quarter: string;
  periodKey: BoardPeriodKey;
  meetingDate: string;
  meetingLocation: string;
  committeeName: string;
  executiveSummaryStatement: string;
  internalControlOpinion: "Satisfactory" | "Qualified / Needs Improvement" | "Adverse";
  opinionDetails: string;
  kpis: ExecutiveKpiCardData[];
  decisionItems: BoardDecisionItem[];
  previousResolutions: PreviousResolutionItem[];
  interventions: BoardInterventionItem[];
  managementMandatedActions: ManagementMandatedAction[];
  cryptographicVerificationHash: string;
  generatedBy: string;
}

// =========================================================================
// 26. CORRECTIVE ACTION PLANS (CAP), INDEPENDENT REMEDIATION VERIFICATION
//     & RESIDUAL RISK ACCEPTANCE CONTRACTS
// =========================================================================

export type RemediationStage =
  | "IN_PROGRESS"              // 1. قيد التنفيذ ضمن الجدول
  | "MGMT_DECLARED_COMPLETE"    // 2. إعلان الإدارة عن اكتمال الإجراء (بانتظار التحقق المستقل)
  | "AUDIT_VERIFIED"           // 3. التحقق المستقل من اكتمال الإجراءات
  | "EFFECTIVE_CLOSED"         // 4. التأكد من معالجة السبب الجذري وخفض الخطر وإغلاق الملاحظة
  | "REOPENED_DEFICIENT"       // 5. إعادة فتح الملاحظة لعدم فعالية المعالجة واستمرار الخطر
  | "RISK_ACCEPTED";           // 6. قبول الخطر المتبقي رسمياً من الجهة المخولة

export type RemediationEscalationLevel =
  | "ON_TRACK"                 // منتظم ضمن المهلة
  | "PRE_DUE_ALERT"            // تنبيه استباقي قبل الاستحقاق (14 يوماً)
  | "LEVEL_1_DEPT_HEAD"        // تصعيد 1: مدير الإدارة (تأخير 1-15 يوماً)
  | "LEVEL_2_VP_SECTOR"        // تصعيد 2: نائب الرئيس / رئيس القطاع (تأخير 16-30 يوماً)
  | "LEVEL_3_CAE_CEO"          // تصعيد 3: الرئيس التنفيذي للمراجعة ورئيس الشركة (تأخير > 30 يوماً)
  | "LEVEL_4_AUDIT_COMMITTEE"; // تصعيد 4: لجنة المراجعة ومجلس الإدارة (ملاحظات حرجة أو تأخير مزمن)

export interface RemediationMilestoneItem {
  id: string;
  title: string;
  percentage: number;
  targetDate: string;
  completedDate: string | null;
  owner: string;
  status: "Completed" | "In Progress" | "Delayed";
}

export interface RemediationEvidenceItem {
  id: string;
  fileName: string;
  fileType: string;
  uploadedBy: string;
  uploadDate: string;
  sha256Hash: string;
  status: "Pending Review" | "Accepted" | "Rejected";
  auditorNotes: string;
}

export interface RemediationExtensionRequest {
  id: string;
  requestedBy: string;
  requestDate: string;
  originalDueDate: string;
  proposedDueDate: string;
  businessJustification: string;
  riskImpactAssessment: string;
  approvalStatus: "Pending" | "Approved" | "Rejected";
  approvedBy: string | null;
  approvalNotes: string | null;
}

export interface FollowUpVerificationTest {
  testId: string;
  testerName: string;
  testDate: string;
  testingMethod: "Substantive Re-performance" | "Sample Re-inspection" | "System Logic Automated Query" | "Interview & Observation";
  sampleSize: number;
  populationSize: number;
  exceptionsIdentified: number;
  effectivenessRating: "Effective & Sustainable" | "Partially Effective" | "Ineffective / Deficient";
  auditorConclusion: string;
  rootCauseEliminated: boolean;
  residualRiskRating: "Acceptable / Low" | "Moderate / Needs Watch" | "High / Critical Persisting";
}

export interface ResidualRiskAcceptanceRecord {
  id: string;
  findingRef: string;
  title: string;
  businessUnit: string;
  rationaleForAcceptance: string;
  inherentRiskExposureSAR: number;
  residualRiskLevel: "High" | "Medium";
  authorizedBody: "Board of Directors" | "Audit Committee" | "Chief Executive Officer (CEO)";
  approvalDate: string;
  resolutionReference: string;
  nextReEvaluationDate: string;
}

export interface RecurringFindingAnalysis {
  id: string;
  findingRef: string;
  title: string;
  department: string;
  cycleOccurrences: string[];
  historicalRemediationFlaw: string;
  rootCauseDeeperAnalysis: string;
  structuralSustainableFix: string;
}

export interface DepartmentRemediationScorecard {
  departmentId: string;
  departmentName: string;
  headOfDepartment: string;
  totalFindingsAssigned: number;
  closedOnTime: number;
  closedOverdue: number;
  pendingWithinSLA: number;
  overdueCount: number;
  firstTimeVerificationPassRate: number;
  reopenedCount: number;
  overallComplianceScore: number;
  maturityLevel: "Optimized (Level 5)" | "Managed (Level 4)" | "Defined (Level 3)" | "Repeatable (Level 2)" | "Initial (Level 1)";
}

export interface RemediationActionPlan {
  id: string;
  planRef: string;
  findingRef: string;
  findingTitle: string;
  findingSeverity: "Critical" | "High" | "Medium" | "Low";
  financialExposureSAR: number;
  department: string;
  actionOwner: string;
  actionOwnerRole: string;
  correctiveActionStatement: string;
  rootCauseDescription: string;
  startDate: string;
  targetDueDate: string;
  daysRemainingOrOverdue: number;
  escalationLevel: RemediationEscalationLevel;
  preDueAlertTriggered: boolean;
  remediationStage: RemediationStage;
  stageTimestamps: {
    planApprovedDate: string;
    mgmtDeclaredDate?: string;
    auditVerifiedDate?: string;
    rootCauseClosedDate?: string;
    reopenedDate?: string;
  };
  milestones: RemediationMilestoneItem[];
  evidences: RemediationEvidenceItem[];
  extensionRequests: RemediationExtensionRequest[];
  verificationTest: FollowUpVerificationTest | null;
  riskAcceptance: ResidualRiskAcceptanceRecord | null;
}

// =========================================================================
// 27. COMPREHENSIVE QAIP QUALITY PROGRAM (ONGOING MONITORING & PERIODIC
//     INTERNAL QUALITY ASSESSMENTS)
// =========================================================================

export type QualityStageGate = "PLANNING" | "FIELDWORK" | "REPORTING" | "CLOSURE_ARCHIVING";

export interface StageGateChecklistItem {
  id: string;
  stage: QualityStageGate;
  title: string;
  description: string;
  mandatoryRule: string;
  standardRef: string;
  isRequiredForProgression: boolean;
  status: "Passed" | "Deficient" | "Under Review";
  verifiedBy: string;
  verificationDate: string;
}

export interface EngagementProcessDeviation {
  id: string;
  deviationType: string;
  procedureBypassed: string;
  justification: string;
  authorizedBy: string;
  date: string;
  mitigatingControl: string;
}

export interface EngagementFileQualityReview {
  id: string;
  engagementId: string;
  engagementCode: string;
  engagementTitle: string;
  leadAuditor: string;
  supervisor: string;
  completenessScore: number;
  methodologyConformance: "Full Conformance" | "Minor Deviation" | "Non-Conformant";
  evidenceQuality: "High Quality" | "Moderate" | "Insufficient";
  documentationQuality: "Robust" | "Needs Improvement" | "Poor";
  conclusionSoundness: "Sound & Evidenced" | "Overstated / Speculative" | "Questionable";
  timelinessStatus: "On Schedule" | "Delayed 1-7 Days" | "Severely Delayed > 15 Days";
  processDeviations: EngagementProcessDeviation[];
  recurringDeficiencies: string[];
  overallReviewRating: "Conforms" | "Needs Minor Remediation" | "Requires Rework";
  supervisorSignOffDate: string;
}

export interface RecurringQualityDeficiency {
  id: string;
  patternName: string;
  category: "Documentation" | "Evidence" | "Sampling" | "Sign-off" | "Timeliness";
  occurrencesCount: number;
  affectedAuditorsCount: number;
  impactOnReliability: string;
  correctiveTrainingAction: string;
}

export type PeriodicAssessmentDomain =
  | "GOVERNANCE_INDEPENDENCE"      // 1. الحوكمة والاستقلالية
  | "RISK_BASED_PLANNING"          // 2. التخطيط القائم على المخاطر
  | "ENGAGEMENT_EXECUTION"         // 3. تنفيذ المهام
  | "WORKING_PAPERS_QUALITY"       // 4. جودة أوراق العمل
  | "SUPERVISION_REVIEW"           // 5. الإشراف والمراجعة
  | "REPORTING_COMMUNICATION"      // 6. التقارير
  | "REMEDIATION_FOLLOWUP"         // 7. متابعة التوصيات
  | "RESOURCE_COMPETENCY"          // 8. إدارة الموارد والكفاءات
  | "AUDIT_COMMITTEE_RELATIONS"    // 9. العلاقة مع لجنة المراجعة
  | "CONTINUOUS_IMPROVEMENT";      // 10. التحسين المستمر

export type ConformanceRating = "GC" | "PC" | "DNC"; // Generally Conforms, Partially Conforms, Does Not Conform

export interface PeriodicAssessmentItem {
  id: string;
  domain: PeriodicAssessmentDomain;
  domainTitleAr: string;
  itemCode: string;
  title: string;
  standardRef: string;
  requiredEvidences: string[];
  conformanceLevel: ConformanceRating;
  score: number;
  justification: string;
  gapsIdentified: string[];
  improvementActionItems: string[];
  responsibleOwner: string;
  targetImplementationQuarter: string;
  lastAssessedDate: string;
}

export interface QaipOverallProgramSummary {
  overallScore: number;
  overallRating: "GC" | "PC" | "DNC";
  overallRatingLabelAr: string;
  domainsSummary: Array<{
    domain: PeriodicAssessmentDomain;
    domainTitleAr: string;
    itemsCount: number;
    score: number;
    rating: ConformanceRating;
    gapsCount: number;
    actionsCount: number;
  }>;
  ongoingMonitoringMetrics: {
    totalEngagementsReviewed: number;
    avgCompletenessScore: number;
    activeStageGateChecklistsCount: number;
    processDeviationsCount: number;
    recurringDeficienciesCount: number;
    onTimeIssuancePercentage: number;
  };
  lastExternalAssessmentYear: number;
  nextExternalAssessmentDueDate: string;
}

// =========================================================================
// 28. PERIODIC SELF-ASSESSMENT & INDEPENDENT REVIEW TYPES (ثالثاً: التقييم الذاتي الدوري)
// =========================================================================

export interface SelfAssessmentEvidenceAttachment {
  id: string;
  documentTitle: string;
  documentType: "PDF" | "DOCX" | "XLSX" | "MINUTES" | "SYSTEM_LOG" | "CHARTER";
  referenceCode: string;
  sha256Hash: string;
  uploadDate: string;
  uploadedBy: string;
  summary: string;
}

export interface SelfAssessmentQuestionnaireItem {
  id: string;
  questionNumber: string;
  domain: PeriodicAssessmentDomain;
  domainTitleAr: string;
  standardRef: string;
  criterionText: string;
  guidanceAr: string;
  // Self-assessment by CAE or Authorized Assessor
  assignedAssessorName: string;
  assignedAssessorRole: string;
  selfRating: ConformanceRating; // GC | PC | DNC
  selfScore: number; // 0 - 100
  selfJustification: string;
  attachedEvidences: SelfAssessmentEvidenceAttachment[];
  // Independent Review by Quality Champion or Independent Validator
  independentReviewerName?: string;
  independentReviewerRole?: string;
  independentRating?: ConformanceRating;
  independentScore?: number;
  reviewStatus: "Agreed" | "Variance_Adjusted" | "Under_Review";
  independentReviewNotes?: string;
  reviewedDate?: string;
}

export interface SelfAssessmentCampaign {
  id: string;
  campaignTitle: string;
  fiscalYear: number;
  assignedTo: string;
  assignedRole: string;
  assignedDate: string;
  dueDate: string;
  independentReviewer: string;
  independentReviewerRole: string;
  status: "Draft" | "Submitted_For_Review" | "Review_Completed" | "Approved_By_CAE";
  overallSelfScore: number;
  overallIndependentScore: number;
  conformanceVariance: number;
  totalQuestionsCount: number;
  completedQuestionsCount: number;
  attachedEvidencesCount: number;
}

// =========================================================================
// 29. EXTERNAL QUALITY ASSESSMENT (EQA / QAR) TYPES (رابعاً: التقييم الخارجي للجودة)
// =========================================================================

export type EQAAssessmentModel = 
  | "FULL_EXTERNAL_ASSESSMENT"      // تقييم خارجي شامل وكامل
  | "SAIV_INDEPENDENT_VALIDATION";  // تقييم ذاتي مع تحقق خارجي مستقل

export interface EQAPlanningProfile {
  id: string;
  cycleName: string;
  assessmentModel: EQAAssessmentModel;
  assessorFirmName: string;
  leadExternalAssessor: string;
  leadAssessorCredentials: string[];
  independenceDeclarationSigned: boolean;
  independenceVerificationDate: string;
  plannedStartDate: string;
  plannedCompletionDate: string;
  executivePresentationDate: string;
  scopeDescription: string;
  includedEntities: string[];
  stakeholderInterviewsTarget: Array<{
    stakeholderGroup: string;
    targetCount: number;
    scheduledCount: number;
    conductedCount: number;
  }>;
  overallMaturityRating?: "Level 1 - Initial" | "Level 2 - Developing" | "Level 3 - Defined" | "Level 4 - Managed" | "Level 5 - Optimizing";
  overallConformityRating?: ConformanceRating;
}

export interface EQAReadinessDossierItem {
  id: string;
  dossierCode: string;
  title: string;
  standardCategory: string;
  requiredForModel: "Both" | "Full_Only" | "SAIV_Only";
  isMandatory: boolean;
  readinessStatus: "Ready_And_Verified" | "In_Preparation" | "Under_Review" | "Pending_Upload";
  fileReferenceName?: string;
  fileSize?: string;
  preparedBy: string;
  verifiedByQAIP: boolean;
  lastUpdatedDate: string;
}

export interface EQAAssessorFinding {
  id: string;
  findingCode: string;
  domain: PeriodicAssessmentDomain;
  domainTitleAr: string;
  standardRef: string;
  classification: "Material Non-Conformance" | "Minor Conformance Gap" | "Opportunity For Enhancement";
  title: string;
  detailedObservation: string;
  externalAssessorRecommendation: string;
  severity: "High" | "Medium" | "Low";
  impactOnOverallRating: string;
}

export interface EQACorrectiveActionItem {
  id: string;
  actionCode: string;
  linkedFindingId: string;
  findingTitle: string;
  actionTitle: string;
  actionDescription: string;
  responsibleOwner: string;
  responsibleDepartment: string;
  targetQuarter: string;
  targetDate: string;
  implementationProgress: number; // 0 - 100%
  status: "Not_Started" | "In_Progress" | "Under_QAIP_Validation" | "Closed_Fully_Remediated";
  evidenceAttachedRef?: string;
  caeSignOffDate?: string;
  closureApprovalNote?: string;
}

// =========================================================================
// 30. CONTINUOUS IMPROVEMENT PLAN TYPES (خطة التحسين المستمر)
// Transforms every gap into an actionable improvement item with the 9 mandatory dimensions:
// 1. Gap description (وصف الفجوة)
// 2. Linked requirement (المتطلب المرتبط بها)
// 3. Root cause (السبب الجذري)
// 4. Severity (درجة الأهمية)
// 5. Action owner (المسؤول عن المعالجة)
// 6. Required resources (الموارد المطلوبة)
// 7. Execution target date (تاريخ التنفيذ)
// 8. Completion evidence (أدلة الإنجاز)
// 9. Re-assessment result (نتيجة إعادة التقييم)
// =========================================================================

export type ImprovementPriority = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type ReassessmentStatus = 
  | "PENDING_IMPLEMENTATION"    // قيد التنفيذ
  | "UNDER_REASSESSMENT"        // قيد إعادة التقييم الميداني
  | "VERIFIED_CLOSED"           // تم التحقق والإغلاق التام
  | "REQUIRES_FURTHER_ACTION";  // يحتاج استدراك إضافي

export interface ContinuousImprovementPlanItem {
  id: string;
  actionCode: string;
  gapDescription: string;              // 1. وصف الفجوة
  linkedRequirement: string;           // 2. المتطلب المرتبط بها
  rootCause: string;                   // 3. السبب الجذري
  severity: ImprovementPriority;       // 4. درجة الأهمية
  responsibleOwner: string;            // 5. المسؤول عن المعالجة
  responsibleDepartment: string;
  requiredResources: string;           // 6. الموارد المطلوبة
  targetDate: string;                  // 7. تاريخ التنفيذ
  completionEvidence: string[];        // 8. أدلة الإنجاز
  reassessmentResult: string;          // 9. نتيجة إعادة التقييم
  reassessmentStatus: ReassessmentStatus;
  reassessedBy?: string;
  reassessmentDate?: string;
  progressPercentage: number;
  sourceCategory: "PERIODIC_INTERNAL" | "EQA_EXTERNAL" | "ONGOING_MONITORING" | "SELF_ASSESSMENT";
}

// =========================================================================
// 31. EXECUTIVE QUALITY COCKPIT & MULTI-PERIOD TYPES (لوحة الجودة والمؤشرات عبر الفترات)
// =========================================================================

export interface QualityCockpitKpi {
  id: string;
  code: string;
  titleAr: string;
  category: "METHODOLOGY" | "DOCUMENTATION" | "EXECUTION" | "SUPERVISION" | "REPORTING" | "REMEDIATION";
  actualValue: number;
  targetBenchmark: number;
  unit: "%" | "hours" | "days";
  status: "ON_TRACK" | "WARNING" | "CRITICAL";
  trendDirection: "UP" | "STABLE" | "DOWN";
  evidenceVerificationMethod: string;
  descriptionAr: string;
}

export interface MultiPeriodLongitudinalTrend {
  period: string;
  overallConformityScore: number;
  maturityLevel: number; // 1 to 5
  evidenceVerificationRate: number; // %
  criticalGapsCount: number;
  overdueActionsCount: number;
  targetBenchmark: number;
}

export interface MultiPeriodDomainAssessment {
  domain: PeriodicAssessmentDomain;
  domainTitleAr: string;
  standardRef: string;
  score2024: number;
  score2025: number;
  score2026: number;
  conformance2026: ConformanceRating;
  deltaPercentage: number;
  evidenceVerified: boolean;
  criticalGapsCount: number;
}

export interface OverdueActionItem {
  id: string;
  actionCode: string;
  gapTitle: string;
  standardRef: string;
  responsibleOwner: string;
  responsibleDepartment: string;
  originalTargetDate: string;
  daysOverdue: number;
  severity: ImprovementPriority;
  escalationStatus: "ESCALATED_TO_AUDIT_COMMITTEE" | "ESCALATED_TO_CAE" | "FORMAL_WARNING_ISSUED";
  mitigatingControl: string;
  remedialMilestone: string;
}

export interface ProfessionalConformanceGateStatus {
  checklistCompletenessScore: number;
  checklistVerdict: "INDICATIVE_ONLY";
  questionnaireScore: number;
  questionnaireVerdict: "NON_INDEPENDENT_CLAIM";
  evidenceTriangulationScore: number;
  evidenceVerdict: "OBJECTIVELY_VERIFIED";
  openCriticalGapsCount: number;
  overdueActionsCount: number;
  authorizedConformityRating: "GC_CONDITIONAL" | "PC" | "GC_UNCONDITIONAL";
  verdictTitleAr: string;
  verdictRationaleAr: string;
  unconditionalConformityBlockedReason: string;
}











