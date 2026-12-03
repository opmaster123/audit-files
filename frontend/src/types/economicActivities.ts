export type IndustryType =
  | 'education'        // مدارس دولية ومؤسسات تعليمية
  | 'restaurants'      // مطاعم وسلاسل فروع
  | 'food_factories'  // مصانع الأغذية والتصنيع
  | 'contracting'      // مقاولات ومشاريع إنشائية
  | 'facilities_fm'    // صيانة وتشغيل وإدارة مرافق
  | 'logistics'        // نقل وخدمات لوجستية
  | 'services';        // خدمات عامة ومتنوعة

export interface IndustryMeta {
  id: IndustryType;
  title: string;
  badge: string;
  description: string;
  iconName: string;
  imageUrl?: string;
}

export type UserRoleInGroup =
  | 'board_owner'       // المالك ومجلس الإدارة
  | 'group_coo'         // مدير تشغيل المجموعة
  | 'company_gm'        // مدير الشركة التابعة
  | 'project_manager'   // مدير المشروع أو الفرع
  | 'internal_auditor'; // المراجعة الداخلية والرقابة

export type TaskStatus =
  | 'new'
  | 'assigned'
  | 'in_progress'
  | 'paused'
  | 'pending_approval'
  | 'completed_pending_verification'
  | 'approved'
  | 'rejected_rework'
  | 'cancelled';

export interface EconomicTask {
  id: string;
  title: string;
  description: string;
  companyId: string;
  projectId?: string;
  assigneeName: string;
  assigneeRole: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
  deliverablesRequired: string;
  completionProofUrl?: string;
  delayReason?: string;
  recoveryPlan?: string;
}

export interface EconomicProject {
  id: string;
  projectNumber: string;
  name: string;
  companyId: string;
  companyName: string;
  industry: IndustryType;
  projectManager: string;
  startDate: string;
  endDate: string;
  budgetApproved: number;
  spentToDate: number;
  completionPercentage: number;
  plannedPercentage: number;
  status: 'on_track' | 'delayed' | 'critical_delay' | 'completed';
  activeTasksCount: number;
  scopeSummary: string;
  stages: { name: string; percentage: number; isCompleted: boolean }[];
  risksCount: number;
}

export interface EconomicBranch {
  id: string;
  branchName: string;
  companyId: string;
  city: string;
  managerName: string;
  monthlyRevenue: number;
  targetRevenue: number;
  operationalStatus: 'optimal' | 'needs_attention' | 'underperforming';
  staffCount: number;
}

export interface IndustryKpi {
  id: string;
  name: string;
  industry: IndustryType;
  companyId: string;
  companyName: string;
  category: 'financial' | 'operations' | 'quality' | 'safety' | 'hr';
  unit: string;
  targetValue: number;
  actualValue: number;
  baselineValue: number;
  calculationMethod: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  trend: 'up' | 'down' | 'stable';
  responsibleManager: string;
  thresholdCritical: number;
  lastUpdated: string;
  status: 'achieved' | 'on_track' | 'warning' | 'critical';
}

export interface ManagerEvaluation {
  id: string;
  managerName: string;
  companyId: string;
  companyName: string;
  roleTitle: string;
  period: string; // e.g., 'Q3 2026'
  overallScore: number; // out of 100
  supervisorName: string;
  status: 'draft' | 'submitted_self' | 'reviewed_supervisor' | 'approved_coo';
  criteriaScores: {
    category: string;
    weight: number;
    selfScore: number;
    supervisorScore: number;
    evidenceNotes: string;
  }[];
  developmentPlan: string;
  appealNotes?: string;
}

export interface PeriodicReport {
  id: string;
  reportNumber: string;
  title: string;
  companyId: string;
  companyName: string;
  industry: IndustryType;
  preparedBy: string;
  period: string;
  submissionDate: string;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'returned_for_edit';
  highlights: string[];
  kpiSummary: { achieved: number; total: number };
  financialSummary: { revenue: number; budgetVariancePct: number };
  criticalIssues: string[];
  reviewedBy?: string;
  approvalDate?: string;
  auditTrail: { action: string; user: string; timestamp: string; notes?: string }[];
}

export interface EconomicRisk {
  id: string;
  riskCode: string;
  title: string;
  companyId: string;
  companyName: string;
  category: 'operational' | 'financial' | 'compliance' | 'reputational' | 'safety';
  likelihood: number; // 1-5
  impact: number;     // 1-5
  riskScore: number;  // likelihood * impact
  inherentLevel: 'low' | 'medium' | 'high' | 'critical';
  mitigationPlan: string;
  ownerName: string;
  targetResolutionDate: string;
  status: 'open' | 'in_treatment' | 'monitored' | 'closed';
}

export interface CorrectiveAction {
  id: string;
  code: string;
  originIssue: string;
  companyId: string;
  companyName: string;
  rootCause: string;
  actionRequired: string;
  preventiveMeasure: string;
  assigneeName: string;
  dueDate: string;
  status: 'open' | 'in_progress' | 'pending_verification' | 'verified_closed';
  verifiedBy?: string;
  closureDate?: string;
}

export interface DecisionApproval {
  id: string;
  decisionNumber: string;
  title: string;
  companyId: string;
  companyName: string;
  requestedBy: string;
  decisionScope: 'budget_increase' | 'contract_signing' | 'structural_change' | 'procurement' | 'emergency';
  amountEstimated?: number;
  impactDescription: string;
  alternativesConsidered: string[];
  approverRole: 'board' | 'coo' | 'gm';
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'in_implementation' | 'completed';
  executionDueDate: string;
  executionAssignee: string;
  approvedAt?: string;
}

export interface CalendarEventItem {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  type: 'report_deadline' | 'meeting' | 'license_renewal' | 'project_milestone' | 'audit_review';
  date: string;
  priority: 'normal' | 'urgent';
  details: string;
}

export interface CompanyEntity {
  id: string;
  name: string;
  legalName: string;
  industry: IndustryType;
  gmName: string;
  gmEmail: string;
  gmPhone: string;
  headquarters: string;
  branchesCount: number;
  projectsCount: number;
  employeesCount: number;
  annualBudget: number;
  ytdRevenue: number;
  healthScore: number; // 0-100
  onTimeReportsRate: number; // percentage
  kpiAchievementRate: number; // percentage
  openRisksCount: number;
  criticalIssuesCount: number;
  logoBadgeText: string;
  description: string;
}

export interface SectorVitalMetric {
  key: string;
  label: string;
  value: string | number;
  unit: string;
  benchmark: string;
  status: 'optimal' | 'warning' | 'danger';
  insight: string;
}

export interface ConglomerateSynergy {
  id: string;
  sourceSector: IndustryType;
  sourceCompany: string;
  targetSector: IndustryType;
  targetCompany: string;
  initiativeTitle: string;
  operationalMechanism: string;
  estimatedAnnualSavings: number; // in SAR
  implementationStatus: 'active' | 'in_progress' | 'planned';
}

export interface OperationalPlaybookStep {
  stepNumber: number;
  title: string;
  owner: string;
  timeframe: string;
  deliverable: string;
  impactMetrics: string;
}

export interface SectorPlaybook {
  id: string;
  title: string;
  objective: string;
  targetMetric: string;
  expectedEbitdaImpact: string;
  steps: OperationalPlaybookStep[];
}

export interface SectorOperationalDiagnostic {
  industry: IndustryType;
  industryTitle: string;
  strategicMaturity: 'growth' | 'cash_cow' | 'turnaround' | 'stabilization';
  maturityLabel: string;
  cooVerdict: string;
  portfolioShareRevenuePct: number;
  portfolioShareBudgetPct: number;
  primaryRiskExposure: string;
  vitalMetrics: SectorVitalMetric[];
  criticalBottlenecks: string[];
  strategicInterventions: string[];
  playbooks: SectorPlaybook[];
}

export interface WorkstationStatItem {
  label: string;
  value: string;
  badge?: string;
}

export interface WorkstationModalData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  industry?: IndustryType;
  imageUrl: string;
  environmentDescription: string;
  operationalObjectives: string[];
  deliverablesAndSynergies: string[];
  complianceAndKpis: string[];
  stats?: WorkstationStatItem[];
}

