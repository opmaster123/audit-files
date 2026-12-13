/**
 * نموذج البيانات المترابط لمنظومة المراجعة الداخلية والحوكمة المؤسسية
 * Enterprise Interconnected Audit & Governance Relational Data Model
 * 
 * يتضمن الكيانات الـ 29 الرئيسية مع المعرفات الفريدة وتواريخ الإنشاء والتحديث
 * والحالات الصريحة والعلاقات البينية الصحيحة (Foreign Keys & Relations).
 */

// ============================================================================
// 1. البنية المؤسسية والتنظيمية (Organizational & Structural Hierarchy)
// ============================================================================

export type EntityLifecycleStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED" | "UNDER_REVIEW";

/** 1. المؤسسات (Organizations / Parent Companies) */
export interface Organization {
  id: string; // e.g. "ORG-001"
  code: string;
  nameAr: string;
  nameEn: string;
  commercialRegistration: string;
  sector: "FINANCIAL" | "HEALTHCARE" | "INDUSTRIAL" | "TECH" | "GOVERNMENT" | "NON_PROFIT";
  headquartersCity: string;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  updatedById?: string;
}

/** 2. الشركات التابعة (Subsidiaries / Group Entities) */
export interface Subsidiary {
  id: string; // e.g. "SUB-001"
  organizationId: string; // Foreign Key -> Organization.id
  code: string;
  nameAr: string;
  nameEn: string;
  ownershipPercentage: number;
  country: string;
  legalStructure: string;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  updatedById?: string;
}

/** 3. الإدارات ووحدات الأعمال (Departments / Business Units) */
export interface Department {
  id: string; // e.g. "DEP-001"
  organizationId: string; // Foreign Key -> Organization.id
  subsidiaryId?: string; // Foreign Key -> Subsidiary.id (optional if parent entity)
  code: string;
  nameAr: string;
  nameEn: string;
  departmentHeadUserId: string; // Foreign Key -> User.id
  parentDepartmentId?: string; // Recursive hierarchy (Self reference)
  riskProfileScore: number;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  updatedById?: string;
}

/** 4. المستخدمون (Users) */
export type UserAccountStatus = "ACTIVE" | "SUSPENDED" | "INVITED" | "TERMINATED";

export interface User {
  id: string; // e.g. "USR-001"
  organizationId: string; // Foreign Key -> Organization.id
  departmentId: string; // Foreign Key -> Department.id
  subsidiaryId?: string; // Foreign Key -> Subsidiary.id
  employeeNumber: string;
  fullNameAr: string;
  fullNameEn: string;
  email: string;
  roleIds: string[]; // Foreign Keys -> RolePermission.id
  jobTitleAr: string;
  jobTitleEn: string;
  reportsToUserId?: string; // Foreign Key -> User.id
  status: UserAccountStatus;
  mfaEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}

/** 5. الأدوار والصلاحيات (Roles & Permissions / RBAC) */
export type RoleSecurityCategory = 
  | "SYSTEM_ADMIN"
  | "CHIEF_AUDIT_EXECUTIVE"
  | "AUDIT_MANAGER"
  | "ENGAGEMENT_LEAD"
  | "INTERNAL_AUDITOR"
  | "RISK_OFFICER"
  | "AUDITEE_EXECUTIVE"
  | "ACTION_OWNER"
  | "QAIP_OFFICER"
  | "AUDIT_COMMITTEE_MEMBER"
  | "BOARD_MEMBER"
  | "EXTERNAL_ASSESSOR";

export interface RolePermission {
  id: string; // e.g. "ROL-001"
  organizationId: string; // Foreign Key -> Organization.id
  code: RoleSecurityCategory;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  permissionsList: string[]; // e.g. ["WORKPAPER_APPROVE", "FINDINGS_CREATE", "BOARD_DECK_VIEW"]
  isSystemStandard: boolean;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
  createdById: string;
}

// ============================================================================
// 2. الحوكمة والاستراتيجية (Governance, Standards & Strategy)
// ============================================================================

/** 6. المرجعيات المهنية (Professional Standards & Frameworks) */
export type StandardFrameworkType = "IIA_GIAS_2024" | "COSO_2013" | "ISO_31000" | "ISO_19011" | "CORPORATE_GOVERNANCE" | "SAMA_GRC";

export interface ProfessionalStandard {
  id: string; // e.g. "STD-001"
  framework: StandardFrameworkType;
  clauseNumber: string; // e.g. "Standard 8.2", "Principle 5"
  domainNameAr: string;
  domainNameEn: string;
  titleAr: string;
  titleEn: string;
  requirementTextAr: string;
  isMandatory: boolean;
  status: "ACTIVE" | "SUPERSEDED";
  createdAt: string;
  updatedAt: string;
}

/** 7. الأهداف الاستراتيجية (Strategic Objectives) */
export interface StrategicObjective {
  id: string; // e.g. "OBJ-001"
  organizationId: string; // Foreign Key -> Organization.id
  code: string; // e.g. "STR-2024-01"
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  targetKpi: string;
  ownerDepartmentId: string; // Foreign Key -> Department.id
  targetYear: number;
  status: "ON_TRACK" | "AT_RISK" | "ACHIEVED" | "DEFERRED";
  createdAt: string;
  updatedAt: string;
  createdById: string;
}

// ============================================================================
// 3. إدارة المخاطر والعمليات والضوابط (Risks, Processes & Internal Controls)
// ============================================================================

/** 8. العمليات التشغيلية (Business Processes) */
export interface BusinessProcess {
  id: string; // e.g. "PRC-001"
  organizationId: string; // Foreign Key -> Organization.id
  departmentId: string; // Foreign Key -> Department.id
  subsidiaryId?: string; // Foreign Key -> Subsidiary.id
  code: string; // e.g. "PROC-FIN-01"
  titleAr: string;
  titleEn: string;
  category: "CORE_OPERATIONS" | "FINANCE" | "PROCUREMENT" | "IT_SECURITY" | "HR" | "COMPLIANCE";
  processOwnerUserId: string; // Foreign Key -> User.id
  criticalityLevel: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
}

/** 9. المخاطر (Enterprise Risks) */
export type RiskSeverityLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface Risk {
  id: string; // e.g. "RSK-001"
  organizationId: string; // Foreign Key -> Organization.id
  departmentId: string; // Foreign Key -> Department.id
  processId?: string; // Foreign Key -> BusinessProcess.id
  strategicObjectiveId?: string; // Foreign Key -> StrategicObjective.id
  code: string; // e.g. "RSK-FIN-02"
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  category: "FINANCIAL" | "OPERATIONAL" | "CYBER" | "COMPLIANCE" | "REPUTATIONAL" | "STRATEGIC";
  inherentLikelihood: number; // 1 to 5
  inherentImpact: number; // 1 to 5
  inherentScore: number; // Likelihood * Impact
  inherentLevel: RiskSeverityLevel;
  residualLikelihood: number;
  residualImpact: number;
  residualScore: number;
  residualLevel: RiskSeverityLevel;
  riskAppetiteExceeded: boolean;
  ownerUserId: string; // Foreign Key -> User.id
  treatmentStrategy: "MITIGATE" | "ACCEPT" | "TRANSFER" | "AVOID";
  status: "ACTIVE" | "MITIGATED" | "CLOSED" | "MONITORED";
  createdAt: string;
  updatedAt: string;
  lastAssessedDate: string;
}

/** 10. الضوابط الرقابية (Internal Controls) */
export type ControlType = "PREVENTIVE" | "DETECTIVE" | "CORRECTIVE";
export type ControlNature = "AUTOMATED" | "MANUAL" | "IT_DEPENDENT_MANUAL";

export interface InternalControl {
  id: string; // e.g. "CTL-001"
  organizationId: string; // Foreign Key -> Organization.id
  processId: string; // Foreign Key -> BusinessProcess.id
  riskIds: string[]; // Foreign Keys -> Risk.id[]
  code: string; // e.g. "CTL-PAY-03"
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  controlType: ControlType;
  controlNature: ControlNature;
  frequency: "TRANSACTIONAL" | "DAILY" | "WEEKLY" | "MONTHLY" | "QUARTERLY" | "ANNUAL";
  controlOwnerUserId: string; // Foreign Key -> User.id
  effectivenessAssessment: "EFFECTIVE" | "PARTIALLY_EFFECTIVE" | "INEFFECTIVE" | "NOT_TESTED";
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
}

/** 11. سجل الوحدات القابلة للمراجعة (Audit Universe Registry) */
export interface AuditUniverseUnit {
  id: string; // e.g. "UNV-001"
  organizationId: string; // Foreign Key -> Organization.id
  departmentId: string; // Foreign Key -> Department.id
  processId?: string; // Foreign Key -> BusinessProcess.id
  subsidiaryId?: string; // Foreign Key -> Subsidiary.id
  code: string; // e.g. "AU-PROC-01"
  nameAr: string;
  nameEn: string;
  auditableType: "DEPARTMENT" | "PROCESS" | "SUBSIDIARY" | "SYSTEM" | "PROJECT";
  riskScore: number; // 1 to 100
  auditCycleYears: number; // e.g. 1, 2, or 3 years
  lastAuditedDate?: string;
  nextScheduledYear: number;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// 4. دورة المراجعة الميدانية (Audit Planning, Execution & Fieldwork)
// ============================================================================

/** 12. خطط المراجعة (Audit Plans - Strategic & Annual) */
export type AuditPlanStatus = "DRAFT" | "SUBMITTED" | "CAE_APPROVED" | "COMMITTEE_APPROVED" | "IN_PROGRESS" | "COMPLETED";

export interface AuditPlan {
  id: string; // e.g. "PLN-2024"
  organizationId: string; // Foreign Key -> Organization.id
  code: string; // e.g. "PLAN-2024-ANNUAL"
  titleAr: string;
  titleEn: string;
  planYear: number;
  planType: "ANNUAL" | "THREE_YEAR_STRATEGIC" | "SPECIAL_INVESTIGATION";
  totalBudgetedHours: number;
  totalEstimatedCost: number;
  auditableUnitIds: string[]; // Foreign Keys -> AuditUniverseUnit.id[]
  status: AuditPlanStatus;
  caeApprovedAt?: string;
  committeeApprovedAt?: string;
  createdAt: string;
  updatedAt: string;
  createdById: string;
}

/** 13. مهام المراجعة (Audit Engagements / Tasks) */
export type EngagementStatus = "PLANNED" | "SCOPING" | "FIELDWORK" | "DRAFT_REPORT" | "MANAGEMENT_RESPONSE" | "FINAL_REPORT" | "CLOSED";

export interface AuditTask {
  id: string; // e.g. "TSK-001"
  auditPlanId: string; // Foreign Key -> AuditPlan.id
  auditableUnitId: string; // Foreign Key -> AuditUniverseUnit.id
  departmentId: string; // Foreign Key -> Department.id
  code: string; // e.g. "ENG-2024-03"
  titleAr: string;
  titleEn: string;
  engagementType: "ASSURANCE" | "CONSULTING" | "INVESTIGATION" | "FOLLOW_UP";
  leadAuditorUserId: string; // Foreign Key -> User.id
  assignedAuditorUserIds: string[]; // Foreign Keys -> User.id[]
  budgetedHours: number;
  actualHours: number;
  startDate: string;
  endDate: string;
  scopeLimitationRecorded: boolean;
  status: EngagementStatus;
  createdAt: string;
  updatedAt: string;
}

/** 14. برامج المراجعة (Audit Programs) */
export interface AuditProgram {
  id: string; // e.g. "PRG-001"
  auditTaskId: string; // Foreign Key -> AuditTask.id
  code: string;
  titleAr: string;
  titleEn: string;
  scopeSummaryAr: string;
  riskIdsCovered: string[]; // Foreign Keys -> Risk.id[]
  status: "DRAFT" | "SUPERVISOR_APPROVED" | "COMPLETED";
  approvedByUserId?: string; // Foreign Key -> User.id
  createdAt: string;
  updatedAt: string;
}

/** 15. إجراءات الاختبار (Audit Testing Procedures) */
export type ProcedureTestingNature = "INQUIRY" | "OBSERVATION" | "INSPECTION" | "REPERFORMANCE" | "DATA_ANALYTICS";

export interface AuditProcedure {
  id: string; // e.g. "TST-001"
  auditProgramId: string; // Foreign Key -> AuditProgram.id
  controlId?: string; // Foreign Key -> InternalControl.id (Testing specific control)
  stepNumber: number;
  titleAr: string;
  titleEn: string;
  procedureDescriptionAr: string;
  testingNature: ProcedureTestingNature;
  assignedToUserId: string; // Foreign Key -> User.id
  sampleSize: number;
  hasFinding: boolean;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "NOT_APPLICABLE";
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/** 16. العينات الرقابية (Audit Samples) */
export type SamplingMethodology = "RANDOM_STATISTICAL" | "MONETARY_UNIT" | "SYSTEMATIC" | "HAZARD_BASED" | "JUDGMENTAL";

export interface AuditSample {
  id: string; // e.g. "SMP-001"
  procedureId: string; // Foreign Key -> AuditProcedure.id
  code: string;
  populationSize: number;
  sampleSize: number;
  samplingMethod: SamplingMethodology;
  selectionCriteriaAr: string;
  sampleItemsMetadata: {
    transactionRef: string;
    amount?: number;
    date: string;
    exceptionFound: boolean;
    notesAr: string;
  }[];
  totalExceptions: number;
  sampleConclusionAr: string;
  status: "DESIGNED" | "EXTRACTED" | "TESTED" | "RECONCILED";
  createdAt: string;
  updatedAt: string;
}

/** 17. الأدلة والمستندات الثبوتية (Audit Evidence) */
export interface AuditEvidence {
  id: string; // e.g. "EVD-001"
  procedureId: string; // Foreign Key -> AuditProcedure.id
  workpaperId?: string; // Foreign Key -> Workpaper.id
  code: string;
  titleAr: string;
  titleEn: string;
  fileUrl: string;
  fileSizeMb: number;
  fileSha256Checksum: string;
  evidenceSource: "ERP_EXPORT" | "BANK_CONFIRMATION" | "PHYSICAL_COUNT" | "POLICY_MANUAL" | "INTERVIEW_RECORDING";
  collectedAt: string;
  collectedByUserId: string; // Foreign Key -> User.id
  isImmutableLocked: boolean;
  status: "VERIFIED" | "PENDING_VALIDATION" | "REJECTED";
  createdAt: string;
  updatedAt: string;
}

/** 18. أوراق العمل والملفات الرقابية (Workpapers) */
export type WorkpaperSignoffStatus = "DRAFT" | "SUBMITTED_FOR_REVIEW" | "PEER_REVIEWED" | "SUPERVISOR_APPROVED" | "LOCKED";

export interface Workpaper {
  id: string; // e.g. "WKP-001"
  auditTaskId: string; // Foreign Key -> AuditTask.id
  procedureId?: string; // Foreign Key -> AuditProcedure.id
  code: string; // e.g. "WP-FIN-01.A"
  titleAr: string;
  titleEn: string;
  purposeAr: string;
  workPerformedSummaryAr: string;
  resultsConclusionAr: string;
  preparedByUserId: string; // Foreign Key -> User.id
  preparedDate: string;
  reviewedByUserId?: string; // Foreign Key -> User.id (Quality Supervisor)
  reviewedDate?: string;
  signoffStatus: WorkpaperSignoffStatus;
  isEncrypted: boolean;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// 5. النتائج والمعالجة والتقارير (Findings, Recommendations & Reporting)
// ============================================================================

/** 19. الملاحظات الرقابية (Audit Findings - The 5 Core Elements) */
export interface Finding {
  id: string; // e.g. "FND-001"
  auditTaskId: string; // Foreign Key -> AuditTask.id
  procedureId?: string; // Foreign Key -> AuditProcedure.id
  workpaperId?: string; // Foreign Key -> Workpaper.id
  riskId?: string; // Foreign Key -> Risk.id
  departmentId: string; // Foreign Key -> Department.id
  code: string; // e.g. "FIND-2024-01"
  titleAr: string;
  titleEn: string;
  // The 5 Elements of an Internal Audit Finding (IIA Standards)
  conditionAr: string; // 1. الواقع المرصود
  criteriaAr: string; // 2. المعيار المعتمد
  causeAr: string; // 3. السبب الجذري
  effectAr: string; // 4. الأثر المالي أو التشغيلي
  financialImpactEstimated?: number;
  severity: RiskSeverityLevel;
  repeatFinding: boolean;
  managementResponseAr?: string;
  status: "DRAFT" | "IN_REVIEW" | "CONFIRMED" | "DISPUTED" | "CLOSED";
  createdAt: string;
  updatedAt: string;
}

/** 20. التوصيات الرقابية (Recommendations) */
export interface Recommendation {
  id: string; // e.g. "REC-001"
  findingId: string; // Foreign Key -> Finding.id
  code: string;
  recommendationTextAr: string;
  recommendationTextEn: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  expectedBenefitAr: string;
  status: "OPEN" | "AGREED_BY_MANAGEMENT" | "REJECTED_BY_MANAGEMENT" | "SUPERSEDED";
  createdAt: string;
  updatedAt: string;
}

/** 21. خطط المعالجة التصحيحية (Corrective Action Plans - CAP) */
export type ActionPlanSlaStatus = "ON_SCHEDULE" | "NEAR_DEADLINE" | "OVERDUE" | "COMPLETED_ON_TIME" | "COMPLETED_LATE";

export interface ActionPlan {
  id: string; // e.g. "CAP-001"
  findingId: string; // Foreign Key -> Finding.id
  recommendationId: string; // Foreign Key -> Recommendation.id
  auditeeDepartmentId: string; // Foreign Key -> Department.id
  actionTitleAr: string;
  actionDetailsAr: string;
  assignedManagerUserId: string; // Foreign Key -> User.id
  targetCompletionDate: string;
  actualCompletionDate?: string;
  completionPercentage: number; // 0 to 100
  slaStatus: ActionPlanSlaStatus;
  closureValidationAuditorId?: string; // Foreign Key -> User.id
  status: "IN_PROGRESS" | "UNDER_AUDIT_REVIEW" | "REOPENED" | "CLOSED";
  createdAt: string;
  updatedAt: string;
}

/** 22. التقارير الرقابية (Audit Reports) */
export type ReportType = "DRAFT_DISCUSSION" | "FINAL_EXECUTIVE" | "AUDIT_COMMITTEE_BRIEF" | "ANNUAL_GOVERNANCE_REPORT";

export interface AuditReport {
  id: string; // e.g. "RPT-001"
  auditTaskId: string; // Foreign Key -> AuditTask.id
  auditPlanId?: string; // Foreign Key -> AuditPlan.id
  reportNumber: string; // e.g. "REP-IA-2024-04"
  titleAr: string;
  titleEn: string;
  reportType: ReportType;
  overallAuditOpinion: "SATISFACTORY" | "QUALIFIED_NEEDS_IMPROVEMENT" | "UNSATISFACTORY";
  executiveSummaryAr: string;
  executiveSummaryEn: string;
  totalFindingsCount: number;
  criticalFindingsCount: number;
  publishedDate?: string;
  distributionUserIds: string[]; // Foreign Keys -> User.id[]
  status: "DRAFT" | "CAE_SIGNED" | "ISSUED_TO_MANAGEMENT" | "PRESENTED_TO_COMMITTEE";
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// 6. الحوكمة والقرارات والجودة (Committees, Decisions, QAIP & System Audit)
// ============================================================================

/** 23. اجتماعات لجنة المراجعة (Audit Committee Meetings) */
export interface AuditCommitteeMeeting {
  id: string; // e.g. "ACM-2024-03"
  organizationId: string; // Foreign Key -> Organization.id
  meetingNumber: string;
  meetingDate: string;
  agendaItems: {
    id: string;
    topicAr: string;
    linkedReportId?: string; // Foreign Key -> AuditReport.id
    presenterUserId: string;
    durationMinutes: number;
  }[];
  attendeeUserIds: string[]; // Foreign Keys -> User.id[]
  meetingMinutesAr: string;
  quorumSatisfied: boolean;
  status: "SCHEDULED" | "IN_SESSION" | "MINUTES_PENDING_APPROVAL" | "MINUTES_APPROVED";
  createdAt: string;
  updatedAt: string;
}

/** 24. القرارات الرقابية (Governance Decisions & Board Resolutions) */
export interface GovernanceDecision {
  id: string; // e.g. "DEC-001"
  meetingId?: string; // Foreign Key -> AuditCommitteeMeeting.id
  findingId?: string; // Foreign Key -> Finding.id (If decision addresses critical finding)
  code: string;
  titleAr: string;
  detailsAr: string;
  targetRole: "CAE" | "AUDIT_COMMITTEE" | "BOARD_OF_DIRECTORS";
  approvalDeadline: string;
  approvedByUserId?: string; // Foreign Key -> User.id
  decisionStatus: "PENDING_APPROVAL" | "APPROVED" | "RETURNED_FOR_AMENDMENT" | "EXECUTED";
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
}

/** 25. تقييمات الجودة (Quality Assessments - QAIP) */
export type QaipAssessmentType = "ONGOING_MONITORING" | "PERIODIC_INTERNAL_ASSESSMENT" | "EXTERNAL_QUALITY_ASSESSMENT_5Y";

export interface QualityAssessment {
  id: string; // e.g. "QAS-001"
  organizationId: string; // Foreign Key -> Organization.id
  standardId?: string; // Foreign Key -> ProfessionalStandard.id
  assessmentType: QaipAssessmentType;
  titleAr: string;
  assessorUserId: string; // Foreign Key -> User.id or External
  compliancePercentage: number; // 0 to 100
  maturityLevel: "INITIAL" | "INFRASTRUCTURE" | "MANAGED" | "INTEGRATED" | "OPTIMIZING";
  evaluationNotesAr: string;
  status: "DRAFT" | "SUBMITTED" | "CAE_REVIEWED" | "FINALIZED";
  createdAt: string;
  updatedAt: string;
}

/** 26. إجراءات التحسين (Improvement Actions) */
export interface ImprovementAction {
  id: string; // e.g. "IMP-001"
  assessmentId: string; // Foreign Key -> QualityAssessment.id
  code: string;
  actionDescriptionAr: string;
  assignedQualityOfficerId: string; // Foreign Key -> User.id
  targetImplementationDate: string;
  actualClosedDate?: string;
  status: "OPEN" | "IN_PROGRESS" | "VERIFIED_COMPLETED";
  createdAt: string;
  updatedAt: string;
}

/** 27. الإشعارات والتنبيهات (Notifications) */
export type NotificationPriority = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface Notification {
  id: string; // e.g. "NTF-001"
  recipientUserId: string; // Foreign Key -> User.id
  relatedEntityId: string; // Generic foreign key -> e.g. Finding.id, ActionPlan.id, Meeting.id
  relatedEntityType: "FINDING" | "ACTION_PLAN" | "TASK" | "MEETING" | "REPORT" | "DECISION";
  titleAr: string;
  titleEn: string;
  messageAr: string;
  priority: NotificationPriority;
  readStatus: "UNREAD" | "READ";
  actionUrl: string;
  status: EntityLifecycleStatus;
  createdAt: string;
  updatedAt: string;
}

/** 28. سجل التدقيق الرقمي غير القابل للتعديل (Immutable Audit Trail) */
export interface AuditTrailEntry {
  id: string; // e.g. "TRL-001"
  organizationId: string; // Foreign Key -> Organization.id
  entityType: string; // e.g. "Workpaper", "Finding", "Decision", "User"
  entityId: string; // Primary key of changed record
  actionType: "CREATE" | "UPDATE" | "DELETE" | "SIGNOFF" | "APPROVE" | "EXPORT" | "ACCESS";
  performedByUserId: string; // Foreign Key -> User.id
  ipAddress: string;
  userAgent: string;
  sha256Hash: string; // Cryptographic immutable proof
  changeDiffJson?: {
    field: string;
    oldValue: any;
    newValue: any;
  }[];
  timestamp: string;
}

/** 29. إصدارات المستندات ومحفوظات المراجعة (Document Versions) */
export interface DocumentVersion {
  id: string; // e.g. "DOC-VER-001"
  parentDocumentId: string; // Generic Foreign Key
  parentDocumentType: "POLICY" | "CHARTER" | "WORKPAPER" | "REPORT" | "EVIDENCE";
  versionNumber: string; // e.g. "v1.0", "v1.1", "v2.0"
  changeLogSummaryAr: string;
  uploadedByUserId: string; // Foreign Key -> User.id
  fileUrl: string;
  fileSizeBytes: number;
  sha256Checksum: string;
  isCurrentVersion: boolean;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// نموذج البيانات المترابط الكامل (Root Enterprise Data Model State Container)
// ============================================================================

export interface EnterpriseAuditDatabase {
  organizations: Organization[];
  subsidiaries: Subsidiary[];
  departments: Department[];
  users: User[];
  rolePermissions: RolePermission[];
  professionalStandards: ProfessionalStandard[];
  strategicObjectives: StrategicObjective[];
  businessProcesses: BusinessProcess[];
  risks: Risk[];
  internalControls: InternalControl[];
  auditUniverseUnits: AuditUniverseUnit[];
  auditPlans: AuditPlan[];
  auditTasks: AuditTask[];
  auditPrograms: AuditProgram[];
  auditProcedures: AuditProcedure[];
  auditSamples: AuditSample[];
  auditEvidence: AuditEvidence[];
  workpapers: Workpaper[];
  findings: Finding[];
  recommendations: Recommendation[];
  actionPlans: ActionPlan[];
  auditReports: AuditReport[];
  auditCommitteeMeetings: AuditCommitteeMeeting[];
  governanceDecisions: GovernanceDecision[];
  qualityAssessments: QualityAssessment[];
  improvementActions: ImprovementAction[];
  notifications: Notification[];
  auditTrail: AuditTrailEntry[];
  documentVersions: DocumentVersion[];
}
