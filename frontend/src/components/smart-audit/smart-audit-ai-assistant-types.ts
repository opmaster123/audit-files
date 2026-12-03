// Data contracts & interfaces for the Smart AI Assistant for Internal Auditors
// Supporting 16 Specialized Functions, Bilingual (AR/EN), and 11 Mandatory AI Governance Rules

export type AssistantFunctionKey =
  | "GREENFIELD_SETUP"         // 1. مساعد تأسيس إدارة المراجعة الداخلية
  | "RISK_ASSESSMENT"          // 2. مساعد تقييم المخاطر
  | "ANNUAL_PLAN"              // 3. مساعد بناء الخطة السنوية
  | "AUDIT_PROGRAM"            // 4. مساعد إعداد برنامج المراجعة
  | "TEST_PROCEDURES"          // 5. مساعد اقتراح إجراءات الاختبار
  | "DATA_ANALYTICS"           // 6. مساعد تحليل البيانات
  | "DOCUMENT_SUMMARY"         // 7. مساعد تلخيص المستندات
  | "POLICY_ANALYSIS"          // 8. مساعد تحليل السياسات والإجراءات
  | "CROSS_DOC_CONTRADICTION"  // 9. مساعد تحديد التناقضات بين الوثائق
  | "FINDING_CATEGORIZATION"   // 10. مساعد تصنيف الملاحظات
  | "ROOT_CAUSE_ANALYSIS"      // 11. مساعد تحليل الأسباب الجذرية
  | "RECOMMENDATIONS_DRAFTING" // 12. مساعد صياغة التوصيات
  | "EXECUTIVE_REPORTING"      // 13. مساعد إعداد التقارير التنفيذية
  | "REMEDIATION_TRACKING"     // 14. مساعد متابعة خطط المعالجة
  | "QUALITY_QAIP"             // 15. مساعد تقييم الجودة
  | "AUDIT_COMMITTEE_PACK";    // 16. مساعد إعداد حزم اجتماعات لجنة المراجعة

export type CognitiveTagType =
  | "RECORDED_FACT"        // حقيقة مثبتة بالوثيقة
  | "ANALYTICAL_HYPOTHESIS" // افتراض تحليلي مبني على المؤشرات
  | "PROFESSIONAL_ADVICE";  // اقتراح مهني / توصية استشارية

export interface SourceCitation {
  id: string;
  documentTitleAr: string;
  documentTitleEn: string;
  documentRefCode: string;
  pageOrClause: string;
  excerptTextAr: string;
  excerptTextEn: string;
  sha256VerificationHash: string;
  isAccessibleToUser: boolean;
}

export interface CognitiveStatement {
  id: string;
  statementAr: string;
  statementEn: string;
  tagType: CognitiveTagType;
  linkedCitationId?: string;
  confidenceScore: number; // 0 to 100
}

export interface AiHumanReviewApproval {
  isApprovedByHuman: boolean;
  reviewedByAuditorName?: string;
  auditorEmployeeId?: string;
  auditorProfessionalCert?: string; // e.g. CIA, SOCPA, CISA
  reviewTimestamp?: string;
  reviewNotes?: string;
  status: "DRAFT_PENDING_REVIEW" | "HUMAN_APPROVED" | "REJECTED_NEEDS_REVISION";
}

export interface AiChatMessage {
  id: string;
  sender: "USER" | "AI_ASSISTANT" | "SYSTEM_AUDIT_LOG";
  timestamp: string;
  functionKey: AssistantFunctionKey;
  textAr: string;
  textEn: string;
  cognitiveStatements?: CognitiveStatement[];
  citations?: SourceCitation[];
  humanReview?: AiHumanReviewApproval;
  dataVisualizationType?: "BAR_BENFORD" | "RISK_HEATMAP" | "5CS_FINDING" | "ROOT_CAUSE_TREE" | "NONE";
  visualizationPayload?: Record<string, unknown>;
  safetyDisclaimerAr?: string;
  safetyDisclaimerEn?: string;
}

export interface AccessibleEngagementContext {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  department: string;
  auditorRole: string;
  clearanceLevel: "CONFIDENTIAL" | "HIGHLY_CONFIDENTIAL" | "RESTRICTED";
  authorizedDocumentIds: string[];
}

export interface AccessibleDocumentContext {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  category: string;
  approvedDate: string;
  version: string;
  isAccessible: boolean;
  restrictionReason?: string;
}

export interface AiGovernanceComplianceSnapshot {
  roleBasedAccessEnforced: boolean;
  sourceCitationEnforced: boolean;
  cognitiveTripartiteTaggingActive: boolean;
  antiHallucinationValidationActive: boolean;
  autonomousApprovalBlocked: boolean;
  humanInTheLoopMandatory: boolean;
  zeroTrainingOnClientData: boolean;
  secureInternalGatewayOnly: boolean;
  dataRetentionCompliant: boolean;
  autonomousAccusationBlocked: boolean;
  auditTrailLoggedCount: number;
}
