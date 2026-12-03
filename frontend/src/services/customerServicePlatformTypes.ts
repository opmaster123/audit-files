// src/services/customerServicePlatformTypes.ts
// Enterprise SaaS Customer Experience & Complaint Lifecycle Platform Models

export type SectorType =
  | "restaurants"
  | "healthcare"
  | "ecommerce"
  | "banking"
  | "education"
  | "telecom"
  | "logistics"
  | "hospitality"
  | "government";

export interface EnterpriseOrganization {
  id: string; // e.g. "org-al-rajhi", "org-dallah-health"
  slug: string; // url-friendly slug
  nameAr: string;
  nameEn: string;
  sector: SectorType;
  commercialRegistration: string;
  officialEmail: string;
  supportPhone: string;
  branches: string[];
  logoUrl?: string;
  brandColor?: string;
  servicePromise: string;
  slaResponseHours: number;
  slaResolutionHours: number;
  createdAt: string;
  status: "active" | "verified";
  adminContact: {
    name: string;
    title: string;
    email: string;
  };
}

export interface SectorConfig {
  id: SectorType;
  nameAr: string;
  nameEn: string;
  iconName: string;
  defaultCategories: string[];
  defaultDepartments: string[];
  slaFirstResponseHours: number;
  slaResolutionHours: number;
  criticalEscalationHours: number;
}

export const SUPPORTED_SECTORS: SectorConfig[] = [
  {
    id: "restaurants",
    nameAr: "المطاعم والمقاهي وخدمات الإعاشة",
    nameEn: "Restaurants & Food Services",
    iconName: "UtensilsCrossed",
    defaultCategories: [
      "جودة الطعام وسلامة الوجبات",
      "تأخر توصيل الطلبات",
      "تعامل الكادر وخدمة الطاولات",
      "خطأ في الفوترة والأسعار",
      "النظافة والبيئة العامة",
    ],
    defaultDepartments: ["إدارة العمليات والتشغيل", "المطبخ المركزي", "خدمة التوصيل", "إدارة الجودة والسلامة", "المالية"],
    slaFirstResponseHours: 0.25, // 15 mins
    slaResolutionHours: 2,
    criticalEscalationHours: 1,
  },
  {
    id: "ecommerce",
    nameAr: "التجارة الإلكترونية والتجزئة الرقمية",
    nameEn: "E-Commerce & Digital Retail",
    iconName: "ShoppingBag",
    defaultCategories: [
      "تأخر الشحن واللوجستيات",
      "استرداد الأموال واسترجاع السلع",
      "منتج تالف أو مخالف للمواصفات",
      "مشاكل الدفع وبوابة السداد",
      "عدم تفعيل الكوبونات والخصومات",
    ],
    defaultDepartments: ["خدمة العملاء الرقمية", "المستودعات وسلاسل الإمداد", "المالية والمدفوعات", "الدعم التقني"],
    slaFirstResponseHours: 0.5,
    slaResolutionHours: 12,
    criticalEscalationHours: 4,
  },
  {
    id: "healthcare",
    nameAr: "المستشفيات والمراكز الطبية",
    nameEn: "Healthcare & Clinics",
    iconName: "Activity",
    defaultCategories: [
      "تأخر المواعيد وساعات الانتظار",
      "جودة الرعاية والتمريض",
      "الموافقات التأمينية والمطالبات",
      "سلوك الكادر الطبي واللباقة",
      "صرف الأدوية والصيدلية",
    ],
    defaultDepartments: ["علاقات المرضى", "العيادات الخارجية", "إدارة التأمين الطبي", "التمريض والعمليات", "الجودة الطبية"],
    slaFirstResponseHours: 0.3,
    slaResolutionHours: 6,
    criticalEscalationHours: 2,
  },
  {
    id: "banking",
    nameAr: "البنوك وشركات التمويل والتأمين",
    nameEn: "Banking & Financial Services",
    iconName: "Landmark",
    defaultCategories: [
      "عمليات بطاقات الصراف والائتمان",
      "تعطل الحوالات وتأخر القيود",
      "تطبيق الهاتف والمصرفية الرقمية",
      "رسوم الحساب والفوائد التمويلية",
      "الاحتيال المالي والحسابات المشبوهة",
    ],
    defaultDepartments: ["مركز الاتصال المالي", "إدارة العمليات المصرفية", "مكافحة الاحتيال والجرائم المالية", "الالتزام وحماية العملاء"],
    slaFirstResponseHours: 0.2,
    slaResolutionHours: 24,
    criticalEscalationHours: 3,
  },
  {
    id: "education",
    nameAr: "الجامعات والمدارس ومراكز التدريب",
    nameEn: "Education & Academy",
    iconName: "GraduationCap",
    defaultCategories: [
      "التسجيل وإصدار الشهادات",
      "المنصة التعليمية والفصول الافتراضية",
      "سلوك المحاضرين وجودة المحتوى",
      "الرسوم الدراسية وخيارات السداد",
      "الاختبارات وتقييم الدرجات",
    ],
    defaultDepartments: ["شؤون المتدربين والطلاب", "القبول والتسجيل", "تقنية التعليم الرقمي", "الإدارة الأكاديمية"],
    slaFirstResponseHours: 1,
    slaResolutionHours: 18,
    criticalEscalationHours: 6,
  },
  {
    id: "telecom",
    nameAr: "الاتصالات وتقنية المعلومات",
    nameEn: "Telecom & Cloud Technology",
    iconName: "Wifi",
    defaultCategories: [
      "انقطاع خدمة الإنترنت والألياف",
      "أخطاء الفاتورة والاشتراكات المضافة",
      "نقل الخطوط وتفعيل الباقات",
      "تغطية الشبكة اللاسلكية",
      "استبدال وتفعيل شرائح eSIM",
    ],
    defaultDepartments: ["الدعم الفني للشبكات", "المبيعات والاشتراكات", "الفوترة والتحصيل", "العناية بكبار العملاء"],
    slaFirstResponseHours: 0.25,
    slaResolutionHours: 8,
    criticalEscalationHours: 2,
  },
  {
    id: "logistics",
    nameAr: "النقل وسلاسل الإمداد والتوصيل",
    nameEn: "Logistics & Fleet",
    iconName: "Truck",
    defaultCategories: [
      "فقدان أو تلف الشحنة",
      "تأخر التسليم عن موعد العقد",
      "سوء تعامل المندوب أو السائق",
      "التسليم في موقع خاطئ",
      "تتبع الشحنات والبيانات الرقمية",
    ],
    defaultDepartments: ["إدارة الأسطول والمستودعات", "خدمة التوصيل السريع", "التأمين والتعويضات", "العمليات المركزية"],
    slaFirstResponseHours: 0.3,
    slaResolutionHours: 6,
    criticalEscalationHours: 2,
  },
  {
    id: "hospitality",
    nameAr: "الفنادق والضيافة والسياحة",
    nameEn: "Hotels & Hospitality",
    iconName: "Compass",
    defaultCategories: [
      "نظافة وتجهيز الغرف والأجنحة",
      "إجراءات الدخول والخروج السريعة",
      "خدمة الغرف والمطاعم الفندقية",
      "تطابق الحجز مع المواصفات",
      "مرافق الفندق والصيانة والهدوء",
    ],
    defaultDepartments: ["المكاتب الأمامية والاستقبال", "إدارة الإشراف الداخلي", "الصيانة والتشغيل", "إدارة الضيافة والمبيعات"],
    slaFirstResponseHours: 0.15,
    slaResolutionHours: 1.5,
    criticalEscalationHours: 0.75,
  },
  {
    id: "government",
    nameAr: "الجهات الحكومية ومراكز الخدمات الوطنية",
    nameEn: "Public Sector & Gov Centers",
    iconName: "Building2",
    defaultCategories: [
      "تأخر البت في المعاملات والتراخيص",
      "تعطل البوابات والخدمات الرقمية",
      "لباقة الموظف وتسهيل الإجراءات",
      "استفسارات الشروط واللوائح",
      "تظلمات القرارات والاعتراضات",
    ],
    defaultDepartments: ["إدارة تجربة المستفيد", "الشؤون القانونية واللوائح", "تقنية المعلومات والتحول الرقمي", "إدارة الرقابة والمتابعة"],
    slaFirstResponseHours: 2,
    slaResolutionHours: 48,
    criticalEscalationHours: 12,
  },
];

export type TicketStatus =
  | "new"
  | "triaging"
  | "assigned"
  | "in_progress"
  | "waiting_customer"
  | "waiting_internal_approval"
  | "solution_offered"
  | "waiting_customer_confirmation"
  | "resolved_confirmed"
  | "administratively_closed"
  | "reopened"
  | "escalated"
  | "rejected";

export type TicketPriority = "critical" | "high" | "medium" | "low";

export type IntakeChannel =
  | "customer_portal"
  | "email"
  | "call_center"
  | "whatsapp"
  | "mobile_app"
  | "social_media"
  | "in_person_branch";

export interface TicketTimelineEvent {
  id: string;
  timestamp: string;
  actionAr: string;
  performedByRole: string;
  performedByName: string;
  details: string;
  visibility: "public" | "internal_only";
}

export interface TicketAttachment {
  id: string;
  name: string;
  url: string;
  size: string;
  type: "image" | "audio" | "document";
  durationSeconds?: number;
}

export interface CustomerTicket {
  id: string; // e.g. "KH-2026-0842"
  title: string;
  description: string;
  expectedOutcome: string;
  sector: SectorType;
  organizationId?: string;
  organizationName?: string;
  organizationSlug?: string;
  category: string;
  branchOrLocation: string;
  affectedProductOrService: string;
  incidentDateTime: string;
  createdAt: string;
  updatedAt: string;

  // Media, Voice Notes & Attachments
  voiceNoteUrl?: string;
  voiceNoteDurationSeconds?: number;
  voiceNoteTranscription?: string;
  attachments?: TicketAttachment[];

  // Customer Info
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  isVip: boolean;
  preferredContactMethod: "phone" | "email" | "whatsapp";

  // Intake & Classification
  channel: IntakeChannel;
  status: TicketStatus;
  priority: TicketPriority;
  aiSuggestedCategory?: string;
  aiSentiment?: "غاضب جداً" | "مُحبط" | "محايد" | "إيجابي";
  aiUrgencyScore?: number; // 1 to 10
  isDuplicateRisk?: boolean;

  // Ownership & SLA
  assignedDepartment: string;
  assignedAgentName: string;
  caseCoordinator: string; // مسؤول المتابعة حتى الحل
  slaTargetFirstResponseHours: number;
  slaTargetResolutionHours: number;
  slaFirstResponseDueDate: string;
  slaResolutionDueDate: string;
  isFirstResponseBreached: boolean;
  isResolutionBreached: boolean;
  escalationLevel: 0 | 1 | 2 | 3 | 4; // 0=agent, 1=supervisor, 2=dept manager, 3=cx director, 4=exec

  // Resolution & Closing
  solutionSummary?: string;
  rootCauseIdentified?: string;
  correctiveActionTaken?: string;
  refundAmountAuthorized?: number;
  refundApprovedBy?: string;
  customerRatingCSAT?: number; // 1 to 5
  customerFeedbackComment?: string;
  customerConfirmationStatus?: "confirmed_satisfied" | "objected" | "no_reply_admin_closed";
  reopenReason?: string;

  // Strategic Differentiators (Emotional AI, Restitution & Audit Bridge)
  tensionScore?: number; // 1 to 100 Customer Tension Score (CTS)
  detectedDialect?: "اللهجة النجدية" | "اللهجة الحجازية" | "اللهجة الجنوبية" | "اللهجة الشرقية" | "العربية الفصحى";
  deEscalationProtocolActive?: boolean;
  restitutionWallet?: {
    amount: number;
    type: "instant_refund" | "discount_voucher" | "courtesy_points" | "free_replacement";
    status: "granted" | "pending_dual_approval";
    code: string;
    approvedAt: string;
    note: string;
  };
  isAuditLinked?: boolean;
  auditFindingId?: string;
  auditFindingTitle?: string;
  auditRootCauseCategory?: "خلل تشغيلي" | "قصور في تدريب الكادر" | "عطل تقني متكرر" | "إخفاق مورد خارجي" | "غموض في السياسات";
  customerEffortScore?: number; // 1 to 5 (CES)
  zeroColdTransferHistory?: {
    fromAgent: string;
    toAgent: string;
    toDepartment: string;
    timestamp: string;
    handoverSummary: string;
  }[];

  // Audit and Events
  timeline: TicketTimelineEvent[];
}

export interface QAEvaluationScorecard {
  id: string;
  ticketId: string;
  agentName: string;
  evaluatorName: string;
  evaluationDate: string;
  channel: IntakeChannel;
  scores: {
    factualAccuracy: number; // Max 15
    activeListeningAndEmpathy: number; // Max 20
    solutionClarityAndAction: number; // Max 25
    adherenceToProcedures: number; // Max 20
    documentationAndPrivacy: number; // Max 20
  };
  totalScore: number; // Out of 100
  criticalFail: boolean;
  criticalFailReason?: string;
  strengthsSummary: string;
  coachingRecommendations: string;
}

export interface VoCImprovementInitiative {
  id: string;
  title: string;
  sector: SectorType;
  recurringIssueDescription: string;
  rootCauseAnalysis5Whys: string[];
  impactedTicketsCount: number;
  ownerName: string;
  targetCompletionDate: string;
  status: "new" | "in_progress" | "verified_effective" | "under_review";
  targetMetricKpi: string;
  currentActualResult: string;
}

export interface UserRoleDefinition {
  roleId: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  canViewAllTickets: boolean;
  canAssignTickets: boolean;
  canApproveRefundsAbove500: boolean;
  canEditSlaPolicies: boolean;
  canCloseTicketsWithoutConfirmation: boolean;
  canViewQAScorecards: boolean;
  canExportDataCsvPdf: boolean;
}

export const PLATFORM_ROLES: UserRoleDefinition[] = [
  {
    roleId: "admin",
    titleAr: "مدير النظام العام (Platform Super Admin)",
    titleEn: "Super Admin",
    descriptionAr: "إدارة إعدادات المنصة، تفعيل المؤسسات، الصلاحيات وقواعد الربط.",
    canViewAllTickets: true,
    canAssignTickets: true,
    canApproveRefundsAbove500: true,
    canEditSlaPolicies: true,
    canCloseTicketsWithoutConfirmation: true,
    canViewQAScorecards: true,
    canExportDataCsvPdf: true,
  },
  {
    roleId: "cx_director",
    titleAr: "مدير تجربة العميل (Head of Customer Experience)",
    titleEn: "CX Director",
    descriptionAr: "الإشراف على رحلة العميل وصوت المستفيد، ضبط سياسات SLA، ومبادرات التحسين.",
    canViewAllTickets: true,
    canAssignTickets: true,
    canApproveRefundsAbove500: true,
    canEditSlaPolicies: true,
    canCloseTicketsWithoutConfirmation: false,
    canViewQAScorecards: true,
    canExportDataCsvPdf: true,
  },
  {
    roleId: "cs_supervisor",
    titleAr: "مشرف فريق خدمة العملاء (CS Team Lead)",
    titleEn: "CS Supervisor",
    descriptionAr: "توزيع التذاكر، معالجة الحالات المصعدة، ومراقبة الالتزام بـ SLA.",
    canViewAllTickets: true,
    canAssignTickets: true,
    canApproveRefundsAbove500: false,
    canEditSlaPolicies: false,
    canCloseTicketsWithoutConfirmation: false,
    canViewQAScorecards: true,
    canExportDataCsvPdf: true,
  },
  {
    roleId: "cs_agent",
    titleAr: "ممثل خدمة العملاء (Customer Support Specialist)",
    titleEn: "Frontline Agent",
    descriptionAr: "التفاعل المباشر مع العملاء، جمع المعلومات، تقديم الحلول وتوثيق الإجراءات.",
    canViewAllTickets: false,
    canAssignTickets: false,
    canApproveRefundsAbove500: false,
    canEditSlaPolicies: false,
    canCloseTicketsWithoutConfirmation: false,
    canViewQAScorecards: false,
    canExportDataCsvPdf: false,
  },
  {
    roleId: "qa_auditor",
    titleAr: "مسؤول الجودة والتدقيق الرقابي (QA & Audit Officer)",
    titleEn: "QA & Compliance Auditor",
    descriptionAr: "تقييم عينات التفاعل، فحص الالتزام بضوابط التعويضات ومنع التلاعب بالتذاكر.",
    canViewAllTickets: true,
    canAssignTickets: false,
    canApproveRefundsAbove500: false,
    canEditSlaPolicies: false,
    canCloseTicketsWithoutConfirmation: false,
    canViewQAScorecards: true,
    canExportDataCsvPdf: true,
  },
  {
    roleId: "branch_manager",
    titleAr: "مدير الفرع / الموقع الميداني (Branch Operations Manager)",
    titleEn: "Branch Manager",
    descriptionAr: "متابعة شكاوى الفرع الميدانية، حل المشكلات التشغيلية وتنفيذ الإجراءات التصحيحية.",
    canViewAllTickets: false,
    canAssignTickets: false,
    canApproveRefundsAbove500: false,
    canEditSlaPolicies: false,
    canCloseTicketsWithoutConfirmation: false,
    canViewQAScorecards: false,
    canExportDataCsvPdf: false,
  },
];
