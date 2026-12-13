// src/data/khutaAdminCrmStore.ts
// =========================================================================
// مخزن البيانات التنفيذي الموحد لمنظومة إدارة الاستشارات والعروض (CRM & Proposals)
// يربط بين طلبات العملاء الحية من البوابة، وإدارة العملاء المحتملين، ومكتبة الأسعار،
// وسجل العروض الفنية والمالية، ولوحة المؤشرات التنفيذية، وسجل التدقيق.
// =========================================================================

import {
  ALL_CONSULTING_SERVICES,
  CONSULTING_PACKAGES_BUNDLES
} from "@/data/consultingServicesDirectoryData";
import { IT_CONSULTING_UNITS } from "@/data/itServicesDirectoryData";
import {
  CLIENT_REQUESTS_STORAGE_KEY,
  ClientConsultationRequest,
  SelectedProblemCapture
} from "@/components/internal-audit/ClientNeedIntakeForm";
import type { ClientDiagnosticAnalysis } from "@/lib/clientDiagnosticEngine";
import type { ClientJourneySnapshot } from "@/lib/clientJourneyTracker";
import {
  CurrencyCode,
  ProposalData,
  ProposalLineItem,
  calculateProposalTotals
} from "@/lib/generateTechnicalFinancialProposal";

export type AdminNavTabId =
  | "dashboard"
  | "diagnostics"
  | "crm"
  | "services_pricing"
  | "proposal_builder"
  | "proposals_registry"
  | "reports"
  | "users_audit"
  | "settings";

export type DiagnosticReviewStatus =
  | "unreviewed"
  | "analyzing"
  | "reviewed"
  | "contacted"
  | "proposal_sent"
  | "converted"
  | "closed_incomplete";

export type FollowUpPriorityLevel = "urgent" | "high" | "normal" | "needs_data";

export type DiagnosticDomainId =
  | "finance_control"
  | "ops_supply"
  | "sales_people"
  | "gov_contracts"
  | "it_tech"
  | "other";

export interface PriorityScoringWeights {
  problemCountDiversity: number;
  problemCriticality: number;
  clarityOfNeed: number;
  khutaServiceFit: number;
  dataCompleteness: number;
  appointmentUrgency: number;
}

export const DEFAULT_PRIORITY_SCORING_WEIGHTS: PriorityScoringWeights = {
  problemCountDiversity: 20,
  problemCriticality: 20,
  clarityOfNeed: 15,
  khutaServiceFit: 20,
  dataCompleteness: 15,
  appointmentUrgency: 10
};

export interface FollowUpTaskItem {
  id: string;
  title: string;
  dueDate: string;
  assignee: string;
  completed: boolean;
  createdAt: string;
}

export interface CallLogItem {
  id: string;
  date: string;
  outcome: string;
  summary: string;
  actorName: string;
}

export interface InternalNoteItem {
  id: string;
  content: string;
  actorName: string;
  createdAt: string;
}

export interface AnalysisHistoryEntry {
  id: string;
  timestamp: string;
  actorName: string;
  summary: string;
  totalProblems: number;
  priorityLevel: FollowUpPriorityLevel;
  priorityScore: number;
}

export interface LeadDiagnosticRecord {
  reviewStatus: DiagnosticReviewStatus;
  assignedTo?: string;
  priorityOverride?: FollowUpPriorityLevel;
  analysisResult?: ClientDiagnosticAnalysis;
  analysisError?: string;
  analysisHistory: AnalysisHistoryEntry[];
  manualProblemOverrides: Record<string, DiagnosticDomainId>;
  recommendationDecisions: Record<string, "accepted" | "rejected" | "pending">;
  internalNotes: InternalNoteItem[];
  consultantDiagnosis: string;
  followUpTasks: FollowUpTaskItem[];
  callLogs: CallLogItem[];
  proposedScopeSummary: string;
  convertedClientAt?: string;
}

export const DIAGNOSTIC_REVIEW_STATUS_META: Record<
  DiagnosticReviewStatus,
  { label: string; badgeClass: string }
> = {
  unreviewed: {
    label: "لم تتم دراستها",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-300"
  },
  analyzing: {
    label: "قيد التحليل",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-300"
  },
  reviewed: {
    label: "مُحلّلة وجاهزة للتواصل",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-300"
  },
  contacted: {
    label: "تم التواصل مع صاحبها",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-300"
  },
  proposal_sent: {
    label: "تم تحويلها لعرض سعر",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-300"
  },
  converted: {
    label: "عميل فعلي",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-300"
  },
  closed_incomplete: {
    label: "مغلق أو غير مكتمل",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-300"
  }
};

export const FOLLOW_UP_PRIORITY_META: Record<
  FollowUpPriorityLevel,
  { label: string; badgeClass: string; dotClass: string }
> = {
  urgent: {
    label: "أولوية تواصل عاجلة",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-300",
    dotClass: "bg-rose-500"
  },
  high: {
    label: "أولوية تواصل مرتفعة",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-300",
    dotClass: "bg-amber-500"
  },
  normal: {
    label: "أولوية تواصل عادية",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-300",
    dotClass: "bg-sky-500"
  },
  needs_data: {
    label: "يحتاج إلى استكمال بيانات",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
    dotClass: "bg-slate-400"
  }
};

export const DIAGNOSTIC_DOMAIN_META: Record<
  DiagnosticDomainId,
  { label: string; shortLabel: string; color: string; badgeClass: string }
> = {
  finance_control: {
    label: "المالية والأرباح والرقابة",
    shortLabel: "المالية والرقابة",
    color: "#047857",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-300"
  },
  ops_supply: {
    label: "التشغيل والفروع والمخزون",
    shortLabel: "التشغيل والمخزون",
    color: "#0284C7",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-300"
  },
  sales_people: {
    label: "المبيعات والفريق والعملاء",
    shortLabel: "المبيعات والفريق",
    color: "#D97706",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-300"
  },
  gov_contracts: {
    label: "الحوكمة والعقود",
    shortLabel: "الحوكمة والعقود",
    color: "#4F46E5",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-300"
  },
  it_tech: {
    label: "تقنية المعلومات والأنظمة",
    shortLabel: "التقنية والأنظمة",
    color: "#0891B2",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-300"
  },
  other: {
    label: "مجالات أخرى / جديدة",
    shortLabel: "أخرى / جديدة",
    color: "#64748B",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300"
  }
};

export type LeadStatus =
  | "new"
  | "contacted"
  | "preparing_proposal"
  | "negotiation"
  | "contracted"
  | "rejected";

export type ProposalRecordStatus = "draft" | "sent" | "accepted" | "rejected";

export type LeadSource =
  | "بوابة خُطى الإلكترونية"
  | "حجز مكالمة عبر البوابة"
  | "إحالة عميل سابق"
  | "تواصل مباشر / هاتف"
  | "توسع من عقد قائم";

export interface CrmLead {
  id: string;
  refCode: string;
  orgName: string;
  sector: string;
  city: string;
  branchesCount?: string;
  contactName: string;
  jobTitle: string;
  phone: string;
  email: string;
  source: LeadSource;
  requestType?: "call_booking" | "intake_form" | "manual";
  status: LeadStatus;
  contacted: boolean;
  requestedServiceLabels: string[];
  requestedServiceItems?: Array<{
    title: string;
    department: string;
    scopeSummary: string;
    duration: string;
  }>;
  problemDescription: string;
  departmentStatus: string;
  notes?: string;
  additionalDetails?: string;
  optionalAttachmentName?: string;
  selectedPackage?: string;
  preferredAppointment?: string;
  selectedProblems?: SelectedProblemCapture[];
  clientJourney?: ClientJourneySnapshot;
  diagnosticRecord?: LeadDiagnosticRecord;
  createdAt: string;
  monthKey: string;
}

export interface ProposalRecord {
  id: string;
  proposalRef: string;
  version: number;
  leadId?: string;
  leadRef?: string;
  clientOrg: string;
  clientContact: string;
  status: ProposalRecordStatus;
  contractCode?: string;
  ownerName: string;
  createdAt: string;
  updatedAt: string;
  monthKey: string;
  proposalData: ProposalData;
  publicToken?: string;
  clientResponse?: {
    decision: "accepted" | "revision_requested";
    respondedAt: string;
    clientName?: string;
    note?: string;
  };
}

export interface ServicePricingItem {
  id: string;
  code: string;
  title: string;
  category: "consulting" | "it" | "bundles" | "custom";
  department: string;
  scopeSummary: string;
  defaultDuration: string;
  referencePrice: number;
  active: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roleTitle: string;
  roleLevel: "admin" | "senior_consultant" | "business_dev" | "coordinator";
  active: boolean;
  lastActiveAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actionTitle: string;
  details: string;
  actorName: string;
  category: "auth" | "lead" | "proposal" | "contract" | "settings" | "pricing";
}

export interface AdminConsoleSettings {
  defaultCurrency: CurrencyCode;
  defaultVatRate: number;
  defaultValidDays: number;
  defaultPaymentTerms: string;
  defaultAdditionalNotes: string;
  officialWhatsapp: string;
  officialEmail: string;
  autoMergePortalRequests: boolean;
  autoLogAuditEvents: boolean;
  autoIncrementVersions: boolean;
  followUpWhatsappTemplate: string;
  followUpEmailTemplate: string;
  priorityScoringWeights?: PriorityScoringWeights;
}

export interface KhutaAdminCrmState {
  leads: CrmLead[];
  proposals: ProposalRecord[];
  pricingLibrary: ServicePricingItem[];
  users: AdminUser[];
  auditLogs: AuditLogEntry[];
  settings: AdminConsoleSettings;
  syncedRequestIds: string[];
}

export const ADMIN_CRM_STORAGE_KEY = "khuta_admin_crm_state_v1";

export const LEAD_STATUS_META: Record<
  LeadStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: "طلب جديد",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200"
  },
  contacted: {
    label: "تم التواصل",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200"
  },
  preparing_proposal: {
    label: "قيد إعداد العرض",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200"
  },
  negotiation: {
    label: "تفاوض",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200"
  },
  contracted: {
    label: "تم التعاقد",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  rejected: {
    label: "مغلق / غير مؤهل",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200"
  }
};

export const PROPOSAL_STATUS_META: Record<
  ProposalRecordStatus,
  { label: string; badgeClass: string }
> = {
  draft: {
    label: "قيد الإعداد (مسودة)",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200"
  },
  sent: {
    label: "مرسل / قيد التفاوض",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200"
  },
  accepted: {
    label: "مقبول / معتمد",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  rejected: {
    label: "مرفوض",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200"
  }
};

export function nowTimestampString(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}

export function buildInitialPricingLibrary(): ServicePricingItem[] {
  const consultingItems: ServicePricingItem[] = ALL_CONSULTING_SERVICES.map((srv, idx) => ({
    id: `prc-con-${srv.id}`,
    code: `CON-${srv.orderNumber}`,
    title: srv.titleAr,
    category: "consulting",
    department: srv.pillarTitle,
    scopeSummary: srv.scopeOfWork || srv.tagline,
    defaultDuration: srv.estimatedDuration || "4 أسابيع",
    referencePrice: 18000 + idx * 3500,
    active: true
  }));

  const itItems: ServicePricingItem[] = IT_CONSULTING_UNITS.map((unit, idx) => ({
    id: `prc-it-${unit.id}`,
    code: `IT-${unit.orderNumber}`,
    title: unit.titleAr,
    category: "it",
    department: "المسار التقني والذكاء الاصطناعي",
    scopeSummary: unit.solutionSummary,
    defaultDuration: unit.estimatedDuration || "3 أسابيع",
    referencePrice: 12000 + idx * 2500,
    active: true
  }));

  const bundleItems: ServicePricingItem[] = CONSULTING_PACKAGES_BUNDLES.map((bnd, idx) => ({
    id: `prc-bnd-${bnd.id}`,
    code: bnd.orderNumber,
    title: bnd.titleAr,
    category: "bundles",
    department: "باقات التحول الشاملة",
    scopeSummary: bnd.tagline,
    defaultDuration: bnd.durationWeeks || "8 أسابيع",
    referencePrice: 45000 + idx * 12000,
    active: true
  }));

  return [...consultingItems, ...itItems, ...bundleItems];
}

export function createInitialAdminCrmState(): KhutaAdminCrmState {
  const leads: CrmLead[] = [
    {
      id: "lead-1001",
      refCode: "KHT-2026-1001",
      orgName: "شركة آفاق الصناعية القابضة",
      sector: "الصناعة والتصنيع",
      city: "الرياض",
      branchesCount: "4",
      contactName: "م. خالد بن سليمان الراجحي",
      jobTitle: "نائب الرئيس للتشغيل والحوكمة",
      phone: "+966 55 412 8890",
      email: "k.alrajhi@afaq-ind.sa",
      source: "بوابة خُطى الإلكترونية",
      status: "contracted",
      contacted: true,
      requestedServiceLabels: [
        "المراجعة الداخلية",
        "الحوكمة والامتثال",
        "تقييم الرقابة الداخلية"
      ],
      requestedServiceItems: [
        {
          title: "تأسيس وتشغيل وحدة المراجعة الداخلية المستقلة",
          department: "المراجعة الداخلية والحوكمة",
          scopeSummary:
            "إعداد ميثاق المراجعة الداخلية، دليل الإجراءات الرقابية، تقييم الرقابة الداخلية، وخطة التدقيق السنوية المبنية على المخاطر.",
          duration: "6 أسابيع"
        },
        {
          title: "بناء منظومة الحوكمة والامتثال ومصفوفة الصلاحيات",
          department: "الحوكمة ومجالس الإدارة",
          scopeSummary:
            "صياغة لائحة الحوكمة، فصل الصلاحيات DOA، ومواءمة ضوابط الامتثال التنفيذية.",
          duration: "4 أسابيع"
        }
      ],
      problemDescription:
        "توسع خطوط الإنتاج أدى لضعف الترابط الرقابي بين المصانع والإدارة المالية والحاجة لتأسيس مراجعة داخلية وحوكمة معتمدة.",
      departmentStatus: "أحتاج إلى تأسيس الإدارة / الخدمة من الصفر",
      selectedPackage: "باقة الرقابة والتأسيس",
      selectedProblems: [
        {
          id: "seed-p1",
          title: "ضعف الرقابة المالية وتداخل الصلاحيات بين المصانع والإدارة",
          categoryId: "finance_control",
          categoryLabel: "المالية والأرباح والرقابة",
          originalDescription: "توسع خطوط الإنتاج دون ترابط رقابي موحد مع الإدارة المالية."
        },
        {
          id: "seed-p2",
          title: "غياب نظام حوكمة ومراجعة داخلية مستقلة",
          categoryId: "gov_contracts",
          categoryLabel: "الحوكمة والعقود",
          originalDescription: "الحاجة لميثاق مراجعة داخلية ولائحة صلاحيات واضحة."
        }
      ],
      diagnosticRecord: {
        reviewStatus: "converted",
        assignedTo: "أ. عبدالرحمن السديري",
        analysisHistory: [],
        manualProblemOverrides: {},
        recommendationDecisions: {},
        internalNotes: [
          {
            id: "note-seed-1",
            content: "تم توقيع العقد بعد مراجعة مصفوفة الصلاحيات للمصانع الأربعة.",
            actorName: "أ. عبدالرحمن السديري",
            createdAt: "2026-11-24 12:15:00"
          }
        ],
        consultantDiagnosis: "فجوة حوكمة ورقابة ناتجة عن النمو الصناعي السريع؛ تم بدء المرحلة التأسيسية.",
        followUpTasks: [],
        callLogs: [
          {
            id: "call-seed-1",
            date: "2026-11-12",
            outcome: "مهتم وطلب عرض سعر",
            summary: "تم تأكيد نطاق المراجعة الداخلية والحوكمة لأربعة فروع.",
            actorName: "أ. عبدالرحمن السديري"
          }
        ],
        proposedScopeSummary: "تأسيس وحدة المراجعة الداخلية + منظومة الحوكمة ولائحة الصلاحيات.",
        convertedClientAt: "2026-11-24"
      },
      notes: "تم اعتماد العرض وتوقيع العقد KHT-CNT-2026-001 وجاري تسليم المرحلة الأولى.",
      createdAt: "2026-11-10",
      monthKey: "2026-11"
    },
    {
      id: "lead-1002",
      refCode: "KHT-2026-1002",
      orgName: "مجموعة المدار الطبية",
      sector: "الرعاية الصحية والطبية",
      city: "جدة",
      branchesCount: "6",
      contactName: "د. لمى بنت عبدالله باعشن",
      jobTitle: "المدير التنفيذي للشؤون الإدارية",
      phone: "+966 50 773 4421",
      email: "l.baeshen@almadar-med.sa",
      source: "إحالة عميل سابق",
      status: "negotiation",
      contacted: true,
      requestedServiceLabels: ["إدارة المخاطر", "تطوير الإجراءات"],
      requestedServiceItems: [
        {
          title: "تأسيس منظومة إدارة المخاطر المؤسسية (ERM)",
          department: "المخاطر والامتثال",
          scopeSummary:
            "بناء سجل المخاطر الاستراتيجية والتشغيلية للعيادات، تحديد مؤشرات الإنذار المبكر، وخطة استمرارية الأعمال.",
          duration: "5 أسابيع"
        },
        {
          title: "تطوير أدلة السياسات والإجراءات التشغيلية (SOPs)",
          department: "التشغيل والأنظمة الإدارية",
          scopeSummary:
            "إعادة هندسة وتوثيق إجراءات الاستقبال والفوترة الطبية والمشتريات الدوائية والربط الإداري.",
          duration: "4 أسابيع"
        }
      ],
      problemDescription:
        "تفاوت الإجراءات بين الفروع الطبية الستة مع الحاجة لضبط مخاطر التشغيل وتوحيد السياسات.",
      departmentStatus: "لدي إدارة قائمة وأحتاج لتطويرها أو تقييمها",
      notes: "تم إرسال النسخة الثانية v2 من العرض الفني والمالي والمراجعة النهائية خلال الأسبوع.",
      createdAt: "2026-12-03",
      monthKey: "2026-12"
    },
    {
      id: "lead-1003",
      refCode: "KHT-2026-1003",
      orgName: "شركة نجد للخدمات اللوجستية وسلاسل الإمداد",
      sector: "الخدمات اللوجستية والنقل",
      city: "الدمام",
      branchesCount: "3",
      contactName: "أ. تركي بن محمد الدخيل",
      jobTitle: "المدير المالي التنفيذي",
      phone: "+966 54 319 6055",
      email: "t.aldukhail@najd-logistics.sa",
      source: "بوابة خُطى الإلكترونية",
      status: "preparing_proposal",
      contacted: true,
      requestedServiceLabels: ["المراجعة الداخلية", "الاستشارات المالية"],
      requestedServiceItems: [
        {
          title: "مراجعة داخلية للإدارة المالية والمستودعات",
          department: "المراجعة الداخلية والحوكمة",
          scopeSummary:
            "مراجعة الدورة المستندية للمبيعات والمصروفات، فحص ضبط الأسطول والمستودعات، وتطوير التقارير المالية الشهرية.",
          duration: "4 أسابيع"
        },
        {
          title: "تطوير النظام المالي ولوحات التدفق النقدي",
          department: "الخدمات المالية والمحاسبية",
          scopeSummary:
            "هيكلة شجرة الحسابات، مراكز التكلفة لكل مسار نقل، ولوحة ربحية العملاء والعقود.",
          duration: "3 أسابيع"
        }
      ],
      problemDescription:
        "نمو في حجم العقود اللوجستية مع عدم وضوح هامش ربح كل مسار وتأخر إقفال الحسابات الشهرية. وكذلك لدينا تأخر تحصيل العملاء وضعف الرقابة على المصروفات وغياب تقارير مالية شهرية دقيقة.",
      departmentStatus: "لدي إدارة قائمة وأحتاج لتطويرها أو تقييمها",
      selectedPackage: "باقة النمو والرقابة المستمرة",
      preferredAppointment: "الأسبوع القادم — الفترة المسائية",
      selectedProblems: [
        {
          id: "seed-1003-1",
          title: "الأرباح تختفي وهناك هدر وعجز غير مفهوم",
          categoryId: "finance_control",
          categoryLabel: "المالية والأرباح والرقابة",
          originalDescription: "عدم وضوح هامش الربح الفعلي لكل مسار نقل وتأخر الإقفال الشهري."
        },
        {
          id: "seed-1003-2",
          title: "تأخر تحصيل ديون العملاء وضغط السيولة",
          categoryId: "finance_control",
          categoryLabel: "المالية والأرباح والرقابة",
          originalDescription: "تراكم ذمم عملاء الشركات اللوجستية دون متابعة منظمة."
        }
      ],
      diagnosticRecord: {
        reviewStatus: "analyzing",
        assignedTo: "أ. سارة العتيبي",
        analysisHistory: [],
        manualProblemOverrides: {},
        recommendationDecisions: {},
        internalNotes: [],
        consultantDiagnosis: "",
        followUpTasks: [
          {
            id: "tsk-seed-1003",
            title: "مراجعة ميزان المراجعة وأعمار الذمم قبل المكالمة",
            dueDate: "2026-12-26",
            assignee: "أ. سارة العتيبي",
            completed: false,
            createdAt: "2026-12-10 10:00:00"
          }
        ],
        callLogs: [],
        proposedScopeSummary: ""
      },
      notes: "عُقدت المكالمة الاستشارية وجاري تسعير النطاق التفصيلي لإصدار العرض الأول.",
      createdAt: "2026-12-09",
      monthKey: "2026-12"
    },
    {
      id: "lead-1004",
      refCode: "KHT-2026-1004",
      orgName: "شركة روافد التقنية المالية",
      sector: "التقنية والاتصالات",
      city: "الرياض",
      branchesCount: "1",
      contactName: "أ. عمر بن يوسف الزهراني",
      jobTitle: "مؤسس وشريك إداري",
      phone: "+966 56 802 1194",
      email: "o.alzahrani@rawafid-fin.sa",
      source: "حجز مكالمة عبر البوابة",
      requestType: "call_booking",
      status: "new",
      contacted: false,
      requestedServiceLabels: [
        "إدارة المخاطر",
        "الحوكمة واللجان ومصفوفة الصلاحيات"
      ],
      requestedServiceItems: [
        {
          title: "إطار إدارة المخاطر والامتثال التقني (GRC)",
          department: "المخاطر والأمن والامتثال",
          scopeSummary:
            "إعداد مصفوفة المخاطر التقنية والرقابية وضوابط حوكمة البيانات وفق المتطلبات التنظيمية.",
          duration: "4 أسابيع"
        },
        {
          title: "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات",
          department: "الحوكمة ومجالس الإدارة",
          scopeSummary:
            "تنظيم صلاحيات الإدارة التنفيذية وتجهيز ملف الحوكمة قبل الجولة الاستثمارية.",
          duration: "3 أسابيع"
        }
      ],
      problemDescription:
        "تجهيز الشركة لجولة استثمارية ومتطلبات تقييم المخاطر والحوكمة الرقابية. بالإضافة إلى ضعف صلاحيات الأنظمة التقنية وعدم وجود نسخ احتياطي مختبر وخطة استمرارية.",
      departmentStatus: "لا توجد إدارة مخصصة وأرغب في إسنادها لخُطى",
      preferredAppointment: "خلال 48 ساعة — الفترة الصباحية",
      clientJourney: {
        sessionId: "jr-seed-1004",
        startedAt: "2026-12-15T16:08:00.000Z",
        lastActiveAt: "2026-12-15T16:20:00.000Z",
        durationMinutes: 12,
        entryPath: "/services",
        totalEventsCount: 9,
        viewedServices: [
          {
            id: "srv-04-erm",
            title: "إدارة المخاطر المؤسسية",
            track: "compliance",
            category: "المسار الرقابي والامتثالي",
            viewCount: 3,
            firstViewedAt: "2026-12-15T16:09:00.000Z",
            lastViewedAt: "2026-12-15T16:17:00.000Z"
          },
          {
            id: "srv-05-bcp",
            title: "استمرارية الأعمال والتعافي من الكوارث",
            track: "compliance",
            category: "المسار الرقابي والامتثالي",
            viewCount: 2,
            firstViewedAt: "2026-12-15T16:12:00.000Z",
            lastViewedAt: "2026-12-15T16:16:00.000Z"
          }
        ],
        viewedItUnits: [
          {
            id: "it-07-backup",
            title: "النسخ الاحتياطي والتعافي وحماية البيانات",
            categoryLabel: "الأمن السيبراني والبنية التحتية",
            viewCount: 2,
            firstViewedAt: "2026-12-15T16:13:00.000Z",
            lastViewedAt: "2026-12-15T16:15:00.000Z"
          }
        ],
        viewedProblems: [
          {
            id: "prob-it-network-security",
            title: "مخاطر صلاحيات الأنظمة والأمن السيبراني",
            categoryId: "it_tech",
            categoryLabel: "تقنية المعلومات والأنظمة",
            viewCount: 1,
            lastViewedAt: "2026-12-15T16:10:00.000Z"
          }
        ],
        viewedPackages: [
          {
            title: "باقة التأسيس والانطلاق الرقابي الشامل",
            viewedAt: "2026-12-15T16:18:00.000Z"
          }
        ],
        estimatorSnapshots: [
          {
            id: "est-seed-1004",
            tool: "service_pricing",
            serviceTitle: "إدارة المخاطر المؤسسية",
            tierLabel: "تأسيس متكامل",
            companySize: "صغيرة (1 – 20 موظفاً)",
            branches: "فرع واحد",
            deliveryMode: "عن بُعد بالكامل",
            estimatedRange: "18,000 ر.س – 26,000 ر.س",
            recordedAt: "2026-12-15T16:17:30.000Z"
          }
        ],
        clickedCtas: [
          {
            label: "معاينة عينة مخرج فعلي: إدارة المخاطر المؤسسية",
            context: "معاينة مخرج",
            clickedAt: "2026-12-15T16:16:30.000Z"
          }
        ],
        timeline: [
          {
            id: "ev-seed-1",
            timestamp: "2026-12-15T16:19:40.000Z",
            type: "cta",
            title: "تأكيد طلب اتصال ومكالمة (2 خدمة)",
            detail: "خلال 48 ساعة — الفترة الصباحية",
            category: "حجز مكالمة"
          },
          {
            id: "ev-seed-2",
            timestamp: "2026-12-15T16:18:00.000Z",
            type: "package",
            title: "باقة التأسيس والانطلاق الرقابي الشامل",
            category: "اختيار باقة مرافقة"
          },
          {
            id: "ev-seed-3",
            timestamp: "2026-12-15T16:17:30.000Z",
            type: "pricing_calc",
            title: "حاسبة تقدير السعر: إدارة المخاطر المؤسسية",
            detail: "تأسيس متكامل • الحجم: صغيرة (1 – 20 موظفاً) • 18,000 ر.س – 26,000 ر.س",
            category: "حاسبة تقدير السعر"
          },
          {
            id: "ev-seed-4",
            timestamp: "2026-12-15T16:16:30.000Z",
            type: "cta",
            title: "معاينة عينة مخرج فعلي: إدارة المخاطر المؤسسية",
            category: "معاينة مخرج"
          },
          {
            id: "ev-seed-5",
            timestamp: "2026-12-15T16:15:00.000Z",
            type: "it_unit",
            title: "النسخ الاحتياطي والتعافي وحماية البيانات",
            category: "الأمن السيبراني والبنية التحتية"
          },
          {
            id: "ev-seed-6",
            timestamp: "2026-12-15T16:12:00.000Z",
            type: "service",
            title: "استمرارية الأعمال والتعافي من الكوارث",
            category: "المسار الرقابي والامتثالي"
          },
          {
            id: "ev-seed-7",
            timestamp: "2026-12-15T16:10:00.000Z",
            type: "problem",
            title: "مخاطر صلاحيات الأنظمة والأمن السيبراني",
            category: "تقنية المعلومات والأنظمة"
          },
          {
            id: "ev-seed-8",
            timestamp: "2026-12-15T16:09:00.000Z",
            type: "service",
            title: "إدارة المخاطر المؤسسية",
            category: "المسار الرقابي والامتثالي"
          },
          {
            id: "ev-seed-9",
            timestamp: "2026-12-15T16:08:00.000Z",
            type: "track",
            title: "المسار الرقابي والامتثالي",
            category: "مسار / قسم"
          }
        ]
      },
      diagnosticRecord: {
        reviewStatus: "unreviewed",
        analysisHistory: [],
        manualProblemOverrides: {},
        recommendationDecisions: {},
        internalNotes: [],
        consultantDiagnosis: "",
        followUpTasks: [],
        callLogs: [],
        proposedScopeSummary: ""
      },
      notes: "طلب وارد حديثاً عبر البوابة — بانتظار مكالمة التأهيل الأولى.",
      createdAt: "2026-12-15",
      monthKey: "2026-12"
    }
  ];

  // ملاحظة: مجموع العروض الصادرة شامل الضريبة = 167,670 + 93,955 = 261,625.00 ر.س
  // ومجموع التعاقدات المعتمدة شامل الضريبة = 167,670.00 ر.س (مطابق للوحة المعلومات التنفيذية)
  const proposals: ProposalRecord[] = [
    {
      id: "prp-001",
      proposalRef: "KHT-PRP-2026-001",
      version: 1,
      leadId: "lead-1001",
      leadRef: "KHT-2026-1001",
      clientOrg: "شركة آفاق الصناعية القابضة",
      clientContact: "م. خالد بن سليمان الراجحي",
      status: "accepted",
      contractCode: "KHT-CNT-2026-001",
      ownerName: "أ. عبدالرحمن السديري",
      createdAt: "2026-11-15",
      updatedAt: "2026-11-24",
      monthKey: "2026-11",
      proposalData: {
        docRef: "KHT-PRP-2026-001",
        issueDate: "2026-11-15",
        validDays: 21,
        meetingChannel: "online",
        meetingDate: "2026-11-12",
        meetingSummary:
          "تم الاجتماع مع الإدارة التنفيذية لشركة آفاق الصناعية القابضة والاتفاق على نطاق تأسيس وحدة المراجعة الداخلية وبناء منظومة الحوكمة وتقييم الرقابة عبر 4 فروع.",
        clientOrg: "شركة آفاق الصناعية القابضة",
        clientContact: "م. خالد بن سليمان الراجحي",
        clientRole: "نائب الرئيس للتشغيل والحوكمة",
        clientPhone: "+966 55 412 8890",
        clientEmail: "k.alrajhi@afaq-ind.sa",
        currency: "SAR",
        vatRate: 15,
        discountAmount: "",
        paymentTerms: "50% دفعة مقدمة عند التعميد، 30% عند تسليم المسودة المعتمدة، و20% عند الاعتماد النهائي.",
        additionalNotes: "يشمل العقد ورش عمل تدريبية لفريق الرقابة الداخلي وتسليم كافة النماذج القابلة للتعديل.",
        items: [
          {
            id: "it-001-a",
            title: "تأسيس وتشغيل وحدة المراجعة الداخلية المستقلة",
            department: "المراجعة الداخلية والحوكمة",
            scopeSummary:
              "بناء ميثاق المراجعة، دليل الإجراءات، وخطة التدقيق المبنية على المخاطر وفق IIA 2025.",
            duration: "6 أسابيع",
            price: "68000"
          },
          {
            id: "it-001-b",
            title: "بناء منظومة الحوكمة والامتثال ومصفوفة الصلاحيات",
            department: "الحوكمة ومجالس الإدارة",
            scopeSummary:
              "صياغة لائحة الحوكمة المؤسسية ومصفوفة تفويض الصلاحيات DOA ومواثيق اللجان.",
            duration: "4 أسابيع",
            price: "45000"
          },
          {
            id: "it-001-c",
            title: "تقييم الرقابة الداخلية وفحص الدورة المستندية",
            department: "الرقابة الداخلية",
            scopeSummary:
              "اختبار فاعلية الضوابط المالية والتشغيلية والمخزنية عبر الفروع الأربعة ومعالجة الفجوات.",
            duration: "3 أسابيع",
            price: "32800"
          }
        ]
      }
    },
    {
      id: "prp-002",
      proposalRef: "KHT-PRP-2026-002",
      version: 2,
      leadId: "lead-1002",
      leadRef: "KHT-2026-1002",
      clientOrg: "مجموعة المدار الطبية",
      clientContact: "د. لمى بنت عبدالله باعشن",
      status: "sent",
      ownerName: "أ. سارة العتيبي",
      createdAt: "2026-12-06",
      updatedAt: "2026-12-10",
      monthKey: "2026-12",
      proposalData: {
        docRef: "KHT-PRP-2026-002",
        issueDate: "2026-12-10",
        validDays: 14,
        meetingChannel: "phone",
        meetingDate: "2026-12-05",
        meetingSummary:
          "النسخة المحدثة (v2) بناءً على مراجعة المديرة التنفيذية لمجموعة المدار الطبية لتغطية إدارة المخاطر المؤسسية وتوحيد إجراءات التشغيل الطبية عبر 6 فروع.",
        clientOrg: "مجموعة المدار الطبية",
        clientContact: "د. لمى بنت عبدالله باعشن",
        clientRole: "المدير التنفيذي للشؤون الإدارية",
        clientPhone: "+966 50 773 4421",
        clientEmail: "l.baeshen@almadar-med.sa",
        currency: "SAR",
        vatRate: 15,
        discountAmount: "",
        paymentTerms: "50% عند التعميد و50% عند التسليم النهائي المعتمد.",
        additionalNotes: "يتضمن تدريب مديري الفروع الستة على سجل المخاطر ودليل الإجراءات الموحد.",
        items: [
          {
            id: "it-002-a",
            title: "تأسيس منظومة إدارة المخاطر المؤسسية (ERM)",
            department: "المخاطر والامتثال",
            scopeSummary:
              "إعداد سياسة المخاطر، سجل المخاطر الشامل للعيادات، ومصفوفة مؤشرات الإنذار المبكر.",
            duration: "5 أسابيع",
            price: "46700"
          },
          {
            id: "it-002-b",
            title: "تطوير أدلة السياسات والإجراءات التشغيلية (SOPs)",
            department: "التشغيل والأنظمة الإدارية",
            scopeSummary:
              "توثيق إجراءات العيادات، الصيدلية، المشتريات الطبية، وضبط الجودة الداخلية.",
            duration: "4 أسابيع",
            price: "35000"
          }
        ]
      }
    }
  ];

  const users: AdminUser[] = [
    {
      id: "usr-1",
      name: "أ. فهد المنصور",
      email: "f.almansour@khuta.sa",
      roleTitle: "مدير النظام التنفيذي",
      roleLevel: "admin",
      active: true,
      lastActiveAt: "2026-12-17 09:06:39"
    },
    {
      id: "usr-2",
      name: "أ. سارة العتيبي",
      email: "s.alotaibi@khuta.sa",
      roleTitle: "مستشار أول الحوكمة والمخاطر",
      roleLevel: "senior_consultant",
      active: true,
      lastActiveAt: "2026-12-16 14:30:12"
    },
    {
      id: "usr-3",
      name: "أ. عبدالرحمن السديري",
      email: "a.alsudairi@khuta.sa",
      roleTitle: "مدير تطوير الأعمال والعقود",
      roleLevel: "business_dev",
      active: true,
      lastActiveAt: "2026-12-15 17:12:45"
    },
    {
      id: "usr-4",
      name: "أ. نورة القحطاني",
      email: "n.alqahtani@khuta.sa",
      roleTitle: "منسقة طلبات العملاء والعروض",
      roleLevel: "coordinator",
      active: true,
      lastActiveAt: "2026-12-17 08:45:00"
    }
  ];

  const auditLogs: AuditLogEntry[] = [
    {
      id: "aud-1",
      timestamp: "2026-12-17 09:06:39",
      actionTitle: "تسجيل دخول للنظام",
      details: "دخول المستخدم أ. فهد المنصور بصلاحية مدير النظام",
      actorName: "أ. فهد المنصور",
      category: "auth"
    },
    {
      id: "aud-2",
      timestamp: "2026-12-15 16:20:11",
      actionTitle: "إنشاء طلب استشارة جديد",
      details: "رقم المرجع KHT-2026-1004 — شركة روافد التقنية المالية",
      actorName: "بوابة العملاء (النظام)",
      category: "lead"
    },
    {
      id: "aud-3",
      timestamp: "2026-12-10 15:40:05",
      actionTitle: "إصدار نسخة جديدة من عرض",
      details: "إصدار v2 للعرض KHT-PRP-2026-002",
      actorName: "أ. سارة العتيبي",
      category: "proposal"
    },
    {
      id: "aud-4",
      timestamp: "2026-11-24 12:10:00",
      actionTitle: "تحويل عرض مقبول إلى تعاقد",
      details: "تحويل KHT-PRP-2026-001 إلى عقد KHT-CNT-2026-001",
      actorName: "أ. عبدالرحمن السديري",
      category: "contract"
    }
  ];

  const settings: AdminConsoleSettings = {
    defaultCurrency: "SAR",
    defaultVatRate: 15,
    defaultValidDays: 14,
    defaultPaymentTerms:
      "50% دفعة مقدمة عند التعميد، و50% عند تسليم المخرجات النهائية المعتمدة.",
    defaultAdditionalNotes:
      "يبدأ التنفيذ خلال 48 ساعة من استلام التعميد والبيانات الأولية.",
    officialWhatsapp: "+201287816094",
    officialEmail: "advisory@khuta.sa",
    autoMergePortalRequests: true,
    autoLogAuditEvents: true,
    autoIncrementVersions: true,
    followUpWhatsappTemplate:
      "السلام عليكم ورحمة الله وبركاته، معكم فريق خُطى للاستشارات والتدريب بخصوص طلب الاستشارة المرجعي ({refCode}) لـ {orgName}. يسعدنا تحديد موعد مكالمة قصيرة لمراجعة النطاق الفني وتأكيد المتطلبات.",
    followUpEmailTemplate:
      "المكرمين في {orgName}،\nتحية طيبة من خُطى للاستشارات والتدريب.\nنرفق لكم متابعة العرض الفني والمالي المرجعي رقم {proposalRef} بإجمالي {grandTotal}، ونرحب بأي استفسار قبل التعميد.",
    priorityScoringWeights: DEFAULT_PRIORITY_SCORING_WEIGHTS
  };

  return {
    leads,
    proposals,
    pricingLibrary: buildInitialPricingLibrary(),
    users,
    auditLogs,
    settings,
    syncedRequestIds: []
  };
}

export function loadPortalClientRequests(): ClientConsultationRequest[] {
  try {
    const raw = localStorage.getItem(CLIENT_REQUESTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function mergePortalRequestsIntoState(
  state: KhutaAdminCrmState
): { nextState: KhutaAdminCrmState; newlyImportedCount: number } {
  if (!state.settings.autoMergePortalRequests) {
    return { nextState: state, newlyImportedCount: 0 };
  }
  const portalRequests = loadPortalClientRequests();
  if (portalRequests.length === 0) {
    return { nextState: state, newlyImportedCount: 0 };
  }

  const existingRefs = new Set(state.leads.map((l) => l.refCode));
  const syncedSet = new Set(state.syncedRequestIds || []);
  const newLeads: CrmLead[] = [];
  const newLogs: AuditLogEntry[] = [];
  const newSyncedIds: string[] = [...(state.syncedRequestIds || [])];

  for (const req of portalRequests) {
    if (!req || !req.refCode) continue;
    if (existingRefs.has(req.refCode) || syncedSet.has(req.id)) continue;

    const createdDate = req.submittedAt ? req.submittedAt.slice(0, 10) : nowTimestampString().slice(0, 10);
    const lead: CrmLead = {
      id: `lead-portal-${req.id}`,
      refCode: req.refCode,
      orgName: req.orgName,
      sector: req.sector || "قطاع عام / خاص",
      city: req.city || "غير محددة",
      branchesCount: req.branchesCount,
      contactName: req.contactName,
      jobTitle: req.jobTitle,
      phone: req.phone,
      email: req.email,
      source:
        req.requestType === "call_booking"
          ? "حجز مكالمة عبر البوابة"
          : "بوابة خُطى الإلكترونية",
      requestType: req.requestType || (req.preferredAppointment ? "call_booking" : "intake_form"),
      status: "new",
      contacted: false,
      requestedServiceLabels: (req.requestedServices || []).map((s) => s.title),
      requestedServiceItems: (req.requestedServices || []).map((s) => ({
        title: s.title,
        department: s.department,
        scopeSummary: s.scopeSummary,
        duration: s.duration
      })),
      problemDescription: req.problemDescription,
      departmentStatus: req.departmentStatus,
      notes: req.additionalDetails || undefined,
      additionalDetails: req.additionalDetails || undefined,
      optionalAttachmentName: req.optionalAttachmentName || undefined,
      selectedPackage: req.selectedPackage || undefined,
      preferredAppointment: req.preferredAppointment || undefined,
      selectedProblems: req.selectedProblems || undefined,
      clientJourney: req.clientJourney || undefined,
      diagnosticRecord: {
        reviewStatus: "unreviewed",
        analysisHistory: [],
        manualProblemOverrides: {},
        recommendationDecisions: {},
        internalNotes: [],
        consultantDiagnosis: "",
        followUpTasks: [],
        callLogs: [],
        proposedScopeSummary: ""
      },
      createdAt: createdDate,
      monthKey: createdDate.slice(0, 7)
    };

    newLeads.push(lead);
    newSyncedIds.push(req.id);
    existingRefs.add(req.refCode);

    if (state.settings.autoLogAuditEvents) {
      newLogs.push({
        id: `aud-sync-${req.id}`,
        timestamp: nowTimestampString(),
        actionTitle: "استيراد طلب عميل من البوابة",
        details: `تم دمج طلب ${req.refCode} — ${req.orgName} تلقائياً في CRM`,
        actorName: "بوابة العملاء (النظام)",
        category: "lead"
      });
    }
  }

  if (newLeads.length === 0) {
    return { nextState: state, newlyImportedCount: 0 };
  }

  return {
    newlyImportedCount: newLeads.length,
    nextState: {
      ...state,
      leads: [...newLeads, ...state.leads],
      auditLogs: [...newLogs, ...state.auditLogs],
      syncedRequestIds: newSyncedIds
    }
  };
}

export function loadAdminCrmState(): KhutaAdminCrmState {
  let base: KhutaAdminCrmState;
  try {
    const raw = localStorage.getItem(ADMIN_CRM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<KhutaAdminCrmState>;
      const defaults = createInitialAdminCrmState();
      base = {
        leads: Array.isArray(parsed.leads) ? parsed.leads : defaults.leads,
        proposals: Array.isArray(parsed.proposals) ? parsed.proposals : defaults.proposals,
        pricingLibrary:
          Array.isArray(parsed.pricingLibrary) && parsed.pricingLibrary.length > 0
            ? parsed.pricingLibrary
            : defaults.pricingLibrary,
        users:
          Array.isArray(parsed.users) && parsed.users.length > 0
            ? parsed.users
            : defaults.users,
        auditLogs:
          Array.isArray(parsed.auditLogs) && parsed.auditLogs.length > 0
            ? parsed.auditLogs
            : defaults.auditLogs,
        settings: { ...defaults.settings, ...(parsed.settings || {}) },
        syncedRequestIds: Array.isArray(parsed.syncedRequestIds) ? parsed.syncedRequestIds : []
      };
    } else {
      base = createInitialAdminCrmState();
    }
  } catch {
    base = createInitialAdminCrmState();
  }

  const { nextState } = mergePortalRequestsIntoState(base);
  saveAdminCrmState(nextState);
  return nextState;
}

export function saveAdminCrmState(state: KhutaAdminCrmState): void {
  try {
    localStorage.setItem(ADMIN_CRM_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export interface ExecutiveMetrics {
  totalLeads: number;
  newLeadsCount: number;
  notContactedCount: number;
  contactedCount: number;
  draftProposalsCount: number;
  sentOrNegotiationProposalsCount: number;
  acceptedProposalsCount: number;
  rejectedProposalsCount: number;
  totalIssuedProposalsValue: number;
  totalContractedValue: number;
  contactRatePct: number;
  leadToProposalRatePct: number;
  proposalAcceptanceRatePct: number;
  topServicesChartData: Array<{ name: string; count: number }>;
  monthlyChartData: Array<{
    month: string;
    requestsCount: number;
    contractedThousands: number;
  }>;
  sourceDonutData: Array<{ name: string; value: number; color: string }>;
}

const ARABIC_MONTH_SHORT: Record<string, string> = {
  "01": "يناير",
  "02": "فبراير",
  "03": "مارس",
  "04": "أبريل",
  "05": "مايو",
  "06": "يونيو",
  "07": "يوليو",
  "08": "أغسطس",
  "09": "سبتمبر",
  "10": "أكتوبر",
  "11": "نوفمبر",
  "12": "ديسمبر"
};

function formatMonthLabel(monthKey: string): string {
  const parts = monthKey.split("-");
  if (parts.length !== 2) return monthKey;
  return `${ARABIC_MONTH_SHORT[parts[1]] || parts[1]} ${parts[0]}`;
}

export function computeExecutiveMetrics(state: KhutaAdminCrmState): ExecutiveMetrics {
  const totalLeads = state.leads.length;
  const newLeadsCount = state.leads.filter((l) => l.status === "new").length;
  const contactedCount = state.leads.filter((l) => l.contacted).length;
  const notContactedCount = Math.max(0, totalLeads - contactedCount);

  const draftProposalsCount = state.proposals.filter((p) => p.status === "draft").length;
  const sentOrNegotiationProposalsCount = state.proposals.filter((p) => p.status === "sent").length;
  const acceptedProposalsCount = state.proposals.filter((p) => p.status === "accepted").length;
  const rejectedProposalsCount = state.proposals.filter((p) => p.status === "rejected").length;

  let totalIssuedProposalsValue = 0;
  let totalContractedValue = 0;

  for (const prp of state.proposals) {
    if (prp.status === "draft") continue;
    const { grandTotal } = calculateProposalTotals(prp.proposalData);
    if (prp.status === "sent" || prp.status === "accepted") {
      totalIssuedProposalsValue += grandTotal;
    }
    if (prp.status === "accepted") {
      totalContractedValue += grandTotal;
    }
  }

  const contactRatePct =
    totalLeads > 0 ? Math.round((contactedCount / totalLeads) * 100) : 0;

  const uniqueLeadsWithProposal = new Set(
    state.proposals.map((p) => p.leadId || p.clientOrg)
  ).size;
  const leadToProposalRatePct =
    totalLeads > 0
      ? Math.min(100, Math.round((uniqueLeadsWithProposal / totalLeads) * 100))
      : 0;

  const decidedOrSentCount =
    sentOrNegotiationProposalsCount + acceptedProposalsCount + rejectedProposalsCount;
  const proposalAcceptanceRatePct =
    decidedOrSentCount > 0
      ? Math.round((acceptedProposalsCount / decidedOrSentCount) * 100)
      : 0;

  // Services frequency across leads (with stable core baseline)
  const serviceFreq = new Map<string, number>();
  for (const lead of state.leads) {
    for (const label of lead.requestedServiceLabels) {
      const short = label.length > 26 ? `${label.slice(0, 24)}…` : label;
      serviceFreq.set(short, (serviceFreq.get(short) || 0) + 1);
    }
  }
  const topServicesChartData = Array.from(serviceFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, count]) => ({ name, count }));

  // Monthly curve (Oct, Nov, Dec + any newer months)
  const monthKeys = new Set<string>(["2026-10", "2026-11", "2026-12"]);
  state.leads.forEach((l) => l.monthKey && monthKeys.add(l.monthKey));
  state.proposals.forEach((p) => p.monthKey && monthKeys.add(p.monthKey));

  const monthlyChartData = Array.from(monthKeys)
    .sort()
    .map((mk) => {
      const requestsCount = state.leads.filter((l) => l.monthKey === mk).length;
      const contractedSum = state.proposals
        .filter((p) => p.monthKey === mk && p.status === "accepted")
        .reduce((sum, p) => sum + calculateProposalTotals(p.proposalData).grandTotal, 0);
      return {
        month: formatMonthLabel(mk),
        requestsCount,
        contractedThousands: Math.round((contractedSum / 1000) * 100) / 100
      };
    });

  // Source breakdown
  const sourceCounts = new Map<string, number>();
  for (const lead of state.leads) {
    sourceCounts.set(lead.source, (sourceCounts.get(lead.source) || 0) + 1);
  }
  const sourcePalette: Record<string, string> = {
    "بوابة خُطى الإلكترونية": "#0C457D",
    "حجز مكالمة عبر البوابة": "#0891B2",
    "إحالة عميل سابق": "#0F766E",
    "تواصل مباشر / هاتف": "#0284C7",
    "توسع من عقد قائم": "#D97706"
  };
  const sourceDonutData = Array.from(sourceCounts.entries()).map(([name, value]) => ({
    name,
    value,
    color: sourcePalette[name] || "#334155"
  }));

  return {
    totalLeads,
    newLeadsCount,
    notContactedCount,
    contactedCount,
    draftProposalsCount,
    sentOrNegotiationProposalsCount,
    acceptedProposalsCount,
    rejectedProposalsCount,
    totalIssuedProposalsValue,
    totalContractedValue,
    contactRatePct,
    leadToProposalRatePct,
    proposalAcceptanceRatePct,
    topServicesChartData,
    monthlyChartData,
    sourceDonutData
  };
}

export function buildProposalDataFromLead(
  lead: CrmLead,
  pricingLibrary: ServicePricingItem[],
  settings: AdminConsoleSettings
): ProposalData {
  const today = nowTimestampString().slice(0, 10);
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(100 + Math.random() * 900));

  const items: ProposalLineItem[] = (lead.requestedServiceItems && lead.requestedServiceItems.length > 0
    ? lead.requestedServiceItems
    : lead.requestedServiceLabels.map((lbl) => ({
        title: lbl,
        department: "الخدمات الاستشارية",
        scopeSummary: `تقديم نطاق عمل احترافي لخدمة ${lbl} وفق احتياج المنشأة.`,
        duration: "3 - 4 أسابيع"
      }))
  ).map((srv, idx) => {
    const matchedPrice = pricingLibrary.find(
      (p) => p.title.includes(srv.title) || srv.title.includes(p.title)
    );
    return {
      id: `item-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      title: srv.title,
      department: srv.department,
      scopeSummary: srv.scopeSummary,
      duration: srv.duration,
      price: matchedPrice ? String(matchedPrice.referencePrice) : ""
    };
  });

  return {
    docRef: `KHT-PRP-${year}-${suffix}`,
    issueDate: today,
    validDays: settings.defaultValidDays || 14,
    meetingChannel: lead.contacted ? "phone" : "online",
    meetingDate: today,
    meetingSummary: `بناءً على طلب الاستشارة المرجعي (${lead.refCode}) لـ ${lead.orgName} (${lead.sector} - ${lead.city}). التحدي الموضح: ${lead.problemDescription}`,
    clientOrg: lead.orgName,
    clientContact: lead.contactName,
    clientRole: lead.jobTitle,
    clientPhone: lead.phone,
    clientEmail: lead.email,
    currency: settings.defaultCurrency || "SAR",
    vatRate: settings.defaultVatRate ?? 15,
    discountAmount: "",
    paymentTerms: settings.defaultPaymentTerms,
    additionalNotes: settings.defaultAdditionalNotes,
    items
  };
}
