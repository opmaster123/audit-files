export type ClientType = 'individual' | 'organization';

export type RequestStatus =
  | 'draft'                         // 1. مسودة
  | 'received'                      // 2. تم استلام الطلب
  | 'under_review'                  // 3. قيد المراجعة
  | 'needs_more_info'               // 4. نحتاج إلى معلومات إضافية
  | 'needs_diagnosis'               // 5. يحتاج إلى تشخيص متخصص
  | 'approved_for_execution'        // 6. مقبول للتنفيذ
  | 'drafting_quotation'            // 7. جارٍ إعداد عرض السعر
  | 'quotation_sent'                // 8. العرض مرسل للعميل
  | 'awaiting_client_approval'      // 9. بانتظار موافقة العميل
  | 'awaiting_payment'              // 10. بانتظار الدفع أو استكمال المتطلبات المالية
  | 'assigned_to_specialist'        // 11. تم إسناد الطلب إلى متخصص
  | 'in_progress'                   // 12. قيد التنفيذ
  | 'awaiting_qa_review'            // 13. بانتظار مراجعة الجودة
  | 'awaiting_client_feedback'      // 14. بانتظار ملاحظات العميل
  | 'delivered'                     // 15. تم التسليم
  | 'closed'                        // 16. مغلق
  | 'rejected_or_cancelled';        // 17. مرفوض أو ملغى، مع تسجيل السبب

export interface StatusMeta {
  label: string;
  badgeClass: string;
  description: string;
  stepNumber: number;
}

export const REQUEST_STATUS_MAP: Record<RequestStatus, StatusMeta> = {
  draft: {
    label: "مسودة",
    badgeClass: "bg-secondary text-secondary-foreground border-border",
    description: "الطلب قيد الصياغة ولم يتم إرساله بعد",
    stepNumber: 1,
  },
  received: {
    label: "تم استلام الطلب",
    badgeClass: "bg-info/10 text-info border-info/30",
    description: "تم استقبال الطلب وتوليد الرقم المرجعي",
    stepNumber: 2,
  },
  under_review: {
    label: "قيد المراجعة",
    badgeClass: "bg-warning/10 text-warning border-warning/30",
    description: "فريق الفرز يراجع تفاصيل المشكلة ويحدد المسار",
    stepNumber: 3,
  },
  needs_more_info: {
    label: "نحتاج إلى معلومات إضافية",
    badgeClass: "bg-warning/15 text-warning border-warning/40",
    description: "بانتظار إجابة العميل على أسئلة توضيحية لتحديد النطاق",
    stepNumber: 4,
  },
  needs_diagnosis: {
    label: "يحتاج إلى تشخيص متخصص",
    badgeClass: "bg-primary/10 text-primary border-primary/30",
    description: "تمت إحالة الطلب إلى استشاري تشخيصي لفحص المشكلة المعقدة",
    stepNumber: 5,
  },
  approved_for_execution: {
    label: "مقبول للتنفيذ",
    badgeClass: "bg-success/10 text-success border-success/30",
    description: "المشكلة محددة وقابلة للتنفيذ ضمن معايير المنصة",
    stepNumber: 6,
  },
  drafting_quotation: {
    label: "جارٍ إعداد عرض السعر",
    badgeClass: "bg-primary/10 text-primary border-primary/30",
    description: "يتم إعداد نطاق العمل والمخرجات والتكلفة المحددة",
    stepNumber: 7,
  },
  quotation_sent: {
    label: "العرض مرسل للعميل",
    badgeClass: "bg-info/15 text-info border-info/40",
    description: "تم إرسال عرض السعر المتكامل وفي انتظار مراجعة العميل",
    stepNumber: 8,
  },
  awaiting_client_approval: {
    label: "بانتظار موافقة العميل",
    badgeClass: "bg-warning/15 text-warning border-warning/40",
    description: "العرض بانتظار الاعتماد النهائي من صاحب الطلب",
    stepNumber: 9,
  },
  awaiting_payment: {
    label: "بانتظار الدفع أو المتطلبات المالية",
    badgeClass: "bg-warning/10 text-warning border-warning/30",
    description: "تم اعتماد العرض وبانتظار بدء التغطية المالية للضمان",
    stepNumber: 10,
  },
  assigned_to_specialist: {
    label: "تم إسناد الطلب إلى متخصص",
    badgeClass: "bg-primary/15 text-primary border-primary/35",
    description: "تم ربط الطلب بالخبير المؤهل لتنفيذ النطاق",
    stepNumber: 11,
  },
  in_progress: {
    label: "قيد التنفيذ",
    badgeClass: "bg-primary/20 text-primary border-primary/40",
    description: "المتخصص يعمل على تنفيذ المخرجات حسب الخطة والجدول",
    stepNumber: 12,
  },
  awaiting_qa_review: {
    label: "بانتظار مراجعة الجودة",
    badgeClass: "bg-secondary text-secondary-foreground border-border",
    description: "المخرجات تخضع لمراجعة الجودة الداخلية ومطابقة المعايير",
    stepNumber: 13,
  },
  awaiting_client_feedback: {
    label: "بانتظار ملاحظات العميل",
    badgeClass: "bg-info/10 text-info border-info/30",
    description: "تم تسليم المسودة الأولى للعميل للمراجعة وإبداء الملاحظات",
    stepNumber: 14,
  },
  delivered: {
    label: "تم التسليم",
    badgeClass: "bg-success/15 text-success border-success/40",
    description: "تم تسليم كافة المخرجات النهائية المتفق عليها بنجاح",
    stepNumber: 15,
  },
  closed: {
    label: "مغلق",
    badgeClass: "bg-secondary text-muted-foreground border-border",
    description: "اكتمل الطلب وتم الإغلاق النهائي وتقييم التجربة",
    stepNumber: 16,
  },
  rejected_or_cancelled: {
    label: "مرفوض أو ملغى",
    badgeClass: "bg-destructive/10 text-destructive border-destructive/30",
    description: "تم إيقاف الطلب أو رفضه مع توثيق السبب النظامي أو الفني",
    stepNumber: 17,
  },
};

export type SolutionDomainId =
  | 'business_consulting'
  | 'management_ops'
  | 'marketing_sales'
  | 'design_content'
  | 'tech_coding'
  | 'data_reports'
  | 'learning_training'
  | 'other_services';

export interface SolutionDomain {
  id: SolutionDomainId;
  title: string;
  description: string;
  iconName: string;
  examples: string[];
}

export interface StatusAuditEntry {
  id: string;
  fromStatus: RequestStatus;
  toStatus: RequestStatus;
  changedBy: string;
  role: string;
  timestamp: string;
  reasonOrNote: string;
}

export interface AttachmentItem {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
}

export interface DiagnosticClarification {
  question: string;
  clientAnswer?: string;
}

export interface DiagnosticSummary {
  detectedDomainTitle: string;
  confidenceScore: number;
  extractedGoal: string;
  problemScope: string;
  suggestedPathway: 'direct_execution' | 'diagnostic_session' | 'multi_disciplinary_team' | 'licensed_referral';
  suggestedSpecialties: string[];
  missingInfo: string[];
  isPreliminary: boolean;
  preliminaryAdviceNote: string;
  clarifications: DiagnosticClarification[];
}

export interface DeliverableItem {
  id: string;
  title: string;
  format: string;
  description: string;
  status: 'pending' | 'in_progress' | 'submitted' | 'approved';
}

export interface Quotation {
  id: string;
  requestId: string;
  refNumber: string;
  problemSummary: string;
  proposedSolution: string;
  scopeOfWork: string[];
  deliverables: DeliverableItem[];
  timelineDays: number;
  estimatedDeliveryDate: string;
  servicePrice: number;
  platformFee: number;
  vatAmount: number;
  totalPrice: number;
  revisionRoundsAllowed: number;
  exceptions: string[];
  cancellationTerms: string;
  acceptanceCriteria: string[];
  validityExpiryDate: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  rejectionReason?: string;
  clientNotes?: string;
  createdAt: string;
}

export interface Specialist {
  id: string;
  name: string;
  organizationName?: string;
  roleTitle: string;
  avatarText: string;
  bio: string;
  domains: SolutionDomainId[];
  skills: string[];
  hourlyRate?: number;
  startingPrice: number;
  capacityStatus: 'available' | 'busy' | 'full';
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
  completedProjectsCount: number;
  experienceYears: number;
  responseTimeHours: number;
}

export interface MultiDisciplinaryTask {
  id: string;
  title: string;
  specialistId: string;
  specialistName: string;
  roleTitle: string;
  status: 'pending' | 'in_progress' | 'completed';
  dueDate: string;
  deliverablesCount: number;
  dependencies?: string[];
}

export interface MultiDisciplinaryProject {
  id: string;
  requestId: string;
  solutionManagerName: string;
  solutionManagerEmail: string;
  tasks: MultiDisciplinaryTask[];
  overallProgress: number;
  status: 'active' | 'in_review' | 'delivered';
}

export interface QualityCheckItem {
  id: string;
  criterion: string;
  isMet: boolean;
  auditorNotes?: string;
}

export interface QualityReview {
  id: string;
  requestId: string;
  checklist: QualityCheckItem[];
  auditorName: string;
  reviewedAt: string;
  isPassed: boolean;
  clientFeedbackNotes?: string;
}

export interface ProblemRequest {
  id: string;
  refNumber: string;
  clientType: ClientType;
  clientName: string;
  clientOrgName?: string;
  clientEmail: string;
  clientPhone: string;
  preferredContactMethod: 'whatsapp' | 'email' | 'phone';
  problemTitle: string;
  initialDescription: string;
  expectedOutcome: string;
  selectedDomain?: SolutionDomainId;
  estimatedBudget: string;
  targetTimeline: string;
  priorityLevel: 'normal' | 'urgent' | 'strategic';
  attachments: AttachmentItem[];
  status: RequestStatus;
  diagnosticSummary?: DiagnosticSummary;
  assignedSpecialistId?: string;
  assignedSpecialistName?: string;
  quotation?: Quotation;
  multiProject?: MultiDisciplinaryProject;
  qualityReview?: QualityReview;
  auditTrail: StatusAuditEntry[];
  slaHoursTarget: number;
  createdAt: string;
  updatedAt: string;
  agreedToPolicy: boolean;
}

export type PlatformRole =
  | 'client'            // عميل (فرد أو منشأة)
  | 'specialist'        // متخصص أو شريك
  | 'solution_manager'  // مدير الحلول والتنسيق
  | 'admin';            // الإدارة المركزية والعمليات
