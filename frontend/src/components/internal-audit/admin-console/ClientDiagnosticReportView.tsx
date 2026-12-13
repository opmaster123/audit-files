// frontend/src/components/internal-audit/admin-console/ClientDiagnosticReportView.tsx
// =========================================================================
// التقرير التشخيصي التفاعلي الكامل للعميل (7 محاور + لوحة مؤشرات + مساحة عمل الإدارة)
// هوية خُطى: الأخضر أساس الهوية • الأزرق للتحليلات • الأصفر للتنبيهات • الأحمر للمخاطر المرتفعة
// يفصل بوضوح بين: (1) بيانات العميل الأصلية (2) التحليل الذكي (3) ملاحظات وإجراءات الإدارة
// =========================================================================

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Calculator,
  Copy,
  Download,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  History,
  Link2,
  Lock,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Phone,
  PhoneCall,
  Plus,
  Printer,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  UserCheck,
  X
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  DIAGNOSTIC_DOMAIN_META,
  DIAGNOSTIC_REVIEW_STATUS_META,
  FOLLOW_UP_PRIORITY_META,
  nowTimestampString,
  type AdminUser,
  type CrmLead,
  type DiagnosticDomainId,
  type DiagnosticReviewStatus,
  type FollowUpPriorityLevel,
  type LeadDiagnosticRecord,
  type PriorityScoringWeights
} from "@/data/khutaAdminCrmStore";
import {
  runClientDiagnosticAnalysis,
  type ClientDiagnosticAnalysis
} from "@/lib/clientDiagnosticEngine";
import {
  exportClientDiagnosticExcel,
  exportClientDiagnosticPdf,
  printClientDiagnosticReport
} from "@/lib/exportClientDiagnosticReport";
import {
  deriveSilentInterests,
  type JourneyEventType
} from "@/lib/clientJourneyTracker";

type ReportAxisId =
  | "profile"
  | "journey"
  | "selected"
  | "manual"
  | "integrated"
  | "risks"
  | "recommendations"
  | "precall";

const REPORT_AXIS_TABS: Array<{ id: ReportAxisId; num: string; label: string }> = [
  { id: "profile", num: "1", label: "الملف التعريفي" },
  { id: "journey", num: "2", label: "العين الكاشفة" },
  { id: "selected", num: "3", label: "المختارة" },
  { id: "manual", num: "4", label: "المكتوب يدوياً" },
  { id: "integrated", num: "5", label: "التحليل المتكامل" },
  { id: "risks", num: "6", label: "خريطة المخاطر" },
  { id: "recommendations", num: "7", label: "التوصيات والخدمات" },
  { id: "precall", num: "8", label: "قبل الاتصال" }
];

const JOURNEY_EVENT_META: Record<JourneyEventType, { label: string; cls: string }> = {
  track: { label: "مسار", cls: "bg-slate-100 text-slate-700 border-slate-300" },
  service: { label: "خدمة استشارية", cls: "bg-sky-50 text-sky-800 border-sky-200" },
  it_unit: { label: "وحدة تقنية", cls: "bg-cyan-50 text-cyan-900 border-cyan-200" },
  problem: { label: "مشكلة مستكشفة", cls: "bg-amber-50 text-amber-900 border-amber-300" },
  bundle_add: { label: "إضافة للسلة", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  bundle_remove: { label: "إزالة من السلة", cls: "bg-rose-50 text-rose-800 border-rose-200" },
  pricing_calc: { label: "حاسبة السعر", cls: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  savings_calc: { label: "مقارنة الوفورات", cls: "bg-violet-50 text-violet-800 border-violet-200" },
  scope_estimator: { label: "محاكي النطاق", cls: "bg-purple-50 text-purple-800 border-purple-200" },
  package: { label: "باقة", cls: "bg-teal-50 text-teal-800 border-teal-200" },
  cta: { label: "إجراء / زر", cls: "bg-emerald-100 text-emerald-950 border-emerald-300" },
  tab: { label: "تبويب", cls: "bg-slate-50 text-slate-600 border-slate-200" }
};

interface ClientDiagnosticReportViewProps {
  lead: CrmLead;
  allUsers: AdminUser[];
  activeUser: AdminUser;
  scoringWeights: PriorityScoringWeights;
  onBack: () => void;
  onUpdateDiagnostic: (
    leadId: string,
    updater: (prev: LeadDiagnosticRecord, lead: CrmLead) => LeadDiagnosticRecord,
    auditTitle: string,
    auditDetails: string
  ) => void;
  onConvertToClient: (leadId: string) => void;
  onCreateProposal: (
    lead: CrmLead,
    acceptedServiceTitles: string[],
    proposedScope: string
  ) => void;
}

function getDefaultRecord(lead: CrmLead): LeadDiagnosticRecord {
  return (
    lead.diagnosticRecord || {
      reviewStatus: "unreviewed",
      analysisHistory: [],
      manualProblemOverrides: {},
      recommendationDecisions: {},
      internalNotes: [],
      consultantDiagnosis: "",
      followUpTasks: [],
      callLogs: [],
      proposedScopeSummary: ""
    }
  );
}

export default function ClientDiagnosticReportView({
  lead,
  allUsers,
  activeUser,
  scoringWeights,
  onBack,
  onUpdateDiagnostic,
  onConvertToClient,
  onCreateProposal
}: ClientDiagnosticReportViewProps) {
  const [activeAxis, setActiveAxis] = useState<ReportAxisId>(
    lead.clientJourney && lead.clientJourney.totalEventsCount > 0 ? "journey" : "profile"
  );
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<DiagnosticDomainId | "all">("all");
  const [journeyTimelineFilter, setJourneyTimelineFilter] = useState<"all" | "service" | "it_unit" | "problem" | "calc" | "cta">("all");
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Admin workspace local form inputs
  const record = getDefaultRecord(lead);
  const [noteInput, setNoteInput] = useState("");
  const [diagnosisDraft, setDiagnosisDraft] = useState(record.consultantDiagnosis || "");
  const [scopeDraft, setScopeDraft] = useState(record.proposedScopeSummary || "");
  const [callOutcome, setCallOutcome] = useState("تم التواصل وطلب معلومات إضافية");
  const [callSummary, setCallSummary] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDueDate, setTaskDueDate] = useState(new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10));
  const [taskAssignee, setTaskAssignee] = useState(record.assignedTo || activeUser.name);

  // الصلاحيات حسب دور المستخدم الإداري
  const canEditStrategic =
    activeUser.roleLevel === "admin" || activeUser.roleLevel === "senior_consultant";

  // التحليل الذكي الحي المرتبط ببيانات العميل الأصلية + أي تعديلات إدارية
  const analysis: ClientDiagnosticAnalysis = useMemo(() => {
    try {
      return runClientDiagnosticAnalysis(
        lead,
        scoringWeights,
        record.manualProblemOverrides,
        record.recommendationDecisions
      );
    } catch {
      return runClientDiagnosticAnalysis(lead, scoringWeights, {}, {});
    }
  }, [lead, scoringWeights, record.manualProblemOverrides, record.recommendationDecisions]);

  const effectivePriority: FollowUpPriorityLevel =
    record.priorityOverride || analysis.priorityLevel;
  const priorityMeta = FOLLOW_UP_PRIORITY_META[effectivePriority];
  const reviewMeta = DIAGNOSTIC_REVIEW_STATUS_META[record.reviewStatus];

  const manualVsSelectedPieData = [
    { name: "مشكلات مختارة", value: analysis.selectedCount, color: "#0284C7" },
    { name: "مكتوبة يدوياً", value: analysis.manualCount, color: "#047857" }
  ].filter((x) => x.value > 0);

  const highRiskCount = analysis.riskMap.filter((r) => r.priority === "مرتفع").length;

  const journey = lead.clientJourney;
  const silentInterests = useMemo(
    () => deriveSilentInterests(journey, lead.requestedServiceLabels || []),
    [journey, lead.requestedServiceLabels]
  );
  const filteredTimeline = useMemo(() => {
    const events = journey?.timeline || [];
    if (journeyTimelineFilter === "all") return events;
    if (journeyTimelineFilter === "calc") {
      return events.filter(
        (e) =>
          e.type === "pricing_calc" ||
          e.type === "savings_calc" ||
          e.type === "scope_estimator"
      );
    }
    return events.filter((e) => e.type === journeyTimelineFilter);
  }, [journey, journeyTimelineFilter]);
  const cleanPhoneDigits = (lead.phone || "").replace(/[^\d]/g, "");
  const whatsappHref = cleanPhoneDigits
    ? `https://wa.me/${cleanPhoneDigits.startsWith("0") ? `966${cleanPhoneDigits.slice(1)}` : cleanPhoneDigits}`
    : "";
  const isCallRequest = lead.requestType === "call_booking" || lead.source === "حجز مكالمة عبر البوابة";
  const latestEstimator = journey?.estimatorSnapshots?.[0];

  const filteredSelectedProblems =
    selectedDomainFilter === "all"
      ? analysis.selectedProblems
      : analysis.selectedProblems.filter((p) => p.domainId === selectedDomainFilter);

  const handleRerunAnalysis = () => {
    const fresh = runClientDiagnosticAnalysis(
      lead,
      scoringWeights,
      record.manualProblemOverrides,
      record.recommendationDecisions
    );
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        analysisError: undefined,
        analysisResult: fresh,
        reviewStatus: prev.reviewStatus === "unreviewed" ? "reviewed" : prev.reviewStatus,
        analysisHistory: [
          {
            id: `hist-${Date.now()}`,
            timestamp: nowTimestampString(),
            actorName: activeUser.name,
            summary: `إعادة تحليل ذكي: ${fresh.totalProblemsCount} مشكلة (${fresh.manualCount} يدوية / ${fresh.selectedCount} مختارة) • أولوية ${FOLLOW_UP_PRIORITY_META[fresh.priorityLevel].label}`,
            totalProblems: fresh.totalProblemsCount,
            priorityLevel: fresh.priorityLevel,
            priorityScore: fresh.priorityScore
          },
          ...(prev.analysisHistory || [])
        ]
      }),
      "إعادة تشغيل التحليل الذكي",
      `إعادة تحليل طلب ${lead.refCode} — ${lead.orgName}`
    );
    toast.success("تم إعادة تشغيل التحليل الذكي وحفظ النسخة الجديدة في السجل ✓");
  };

  const handleReclassifyManualProblem = (problemId: string, newDomain: DiagnosticDomainId) => {
    if (!canEditStrategic) {
      toast.error("تعديل تصنيف المشكلات متاح فقط للمدير أو المستشار الرئيسي.");
      return;
    }
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        manualProblemOverrides: {
          ...(prev.manualProblemOverrides || {}),
          [problemId]: newDomain
        }
      }),
      "تعديل تصنيف مشكلة مكتوبة يدوياً",
      `تحديث تصنيف البند (${problemId}) إلى "${DIAGNOSTIC_DOMAIN_META[newDomain].label}" في طلب ${lead.refCode}`
    );
    toast.success(`تم تحديث التصنيف إلى «${DIAGNOSTIC_DOMAIN_META[newDomain].label}»`);
  };

  const handleRecommendationDecision = (
    recId: string,
    decision: "accepted" | "rejected"
  ) => {
    if (!canEditStrategic) {
      toast.error("قبول أو رفض التوصيات الاستشارية متاح للمدير أو المستشار الرئيسي.");
      return;
    }
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        recommendationDecisions: {
          ...(prev.recommendationDecisions || {}),
          [recId]: decision
        }
      }),
      decision === "accepted" ? "اعتماد توصية استشارية" : "رفض توصية استشارية",
      `${decision === "accepted" ? "قبول" : "رفض"} التوصية ${recId} في طلب ${lead.refCode}`
    );
    toast.success(decision === "accepted" ? "تم قبول التوصية ✓" : "تم استبعاد التوصية");
  };

  const handleAddInternalNote = () => {
    if (!noteInput.trim()) return;
    const text = noteInput.trim();
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        internalNotes: [
          {
            id: `note-${Date.now()}`,
            content: text,
            actorName: activeUser.name,
            createdAt: nowTimestampString()
          },
          ...(prev.internalNotes || [])
        ]
      }),
      "إضافة ملاحظة داخلية",
      `ملاحظة داخلية على طلب ${lead.refCode}`
    );
    setNoteInput("");
    toast.success("تم حفظ الملاحظة الداخلية (لا تظهر للعميل) ✓");
  };

  const handleSaveDiagnosis = () => {
    if (!canEditStrategic) {
      toast.error("إضافة تشخيص المستشار متاح فقط للمدير أو المستشار الرئيسي.");
      return;
    }
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        consultantDiagnosis: diagnosisDraft.trim(),
        reviewStatus: prev.reviewStatus === "unreviewed" ? "reviewed" : prev.reviewStatus
      }),
      "حفظ تشخيص المستشار",
      `تحديث تشخيص المستشار الداخلي للطلب ${lead.refCode}`
    );
    toast.success("تم حفظ تشخيص المستشار ✓");
  };

  const handleSaveScope = () => {
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({ ...prev, proposedScopeSummary: scopeDraft.trim() }),
      "تحديث تصور نطاق العمل",
      `حفظ تصور نطاق العمل للطلب ${lead.refCode}`
    );
    toast.success("تم حفظ تصور نطاق العمل ✓");
  };

  const handleAddCallLog = () => {
    if (!callSummary.trim()) {
      toast.error("يرجى كتابة ملخص نتيجة الاتصال.");
      return;
    }
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        reviewStatus:
          prev.reviewStatus === "unreviewed" || prev.reviewStatus === "reviewed" || prev.reviewStatus === "analyzing"
            ? "contacted"
            : prev.reviewStatus,
        callLogs: [
          {
            id: `call-${Date.now()}`,
            date: nowTimestampString().slice(0, 10),
            outcome: callOutcome,
            summary: callSummary.trim(),
            actorName: activeUser.name
          },
          ...(prev.callLogs || [])
        ]
      }),
      "تسجيل اتصال مع عميل",
      `تسجيل نتيجة اتصال على طلب ${lead.refCode}: ${callOutcome}`
    );
    setCallSummary("");
    toast.success("تم تسجيل الاتصال وتحديث الحالة ✓");
  };

  const handleAddTask = () => {
    if (!taskTitle.trim()) return;
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        followUpTasks: [
          {
            id: `tsk-${Date.now()}`,
            title: taskTitle.trim(),
            dueDate: taskDueDate,
            assignee: taskAssignee,
            completed: false,
            createdAt: nowTimestampString()
          },
          ...(prev.followUpTasks || [])
        ]
      }),
      "إضافة مهمة متابعة",
      `مهمة: ${taskTitle.trim()} — ${lead.refCode}`
    );
    setTaskTitle("");
    toast.success("تمت إضافة مهمة المتابعة ✓");
  };

  const handleToggleTask = (taskId: string) => {
    onUpdateDiagnostic(
      lead.id,
      (prev) => ({
        ...prev,
        followUpTasks: (prev.followUpTasks || []).map((t) =>
          t.id === taskId ? { ...t, completed: !t.completed } : t
        )
      }),
      "تحديث حالة مهمة متابعة",
      `تبديل إنجاز مهمة في طلب ${lead.refCode}`
    );
  };

  const handleExportExcel = () => {
    try {
      exportClientDiagnosticExcel(lead, analysis);
      toast.success("تم تصدير التقرير بصيغة Excel بنجاح ✓");
    } catch {
      toast.error("تعذر تصدير ملف Excel حالياً.");
    }
  };

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    toast.info("جاري تجهيز وتصدير تقرير التشخيص بصيغة PDF...");
    try {
      await exportClientDiagnosticPdf(lead, analysis);
      toast.success("تم تحميل تقرير التشخيص (PDF) بنجاح ✓");
    } catch {
      toast.error("تعذر توليد ملف PDF حالياً، يمكنك استخدام الطباعة المباشرة.");
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleCopyPreCallBrief = async () => {
    const requestedLines =
      lead.requestedServiceLabels.length > 0
        ? lead.requestedServiceLabels.map((s) => `- ${s}`).join("\n")
        : "- لم تُحدد خدمات صريحة";
    const silentLines =
      silentInterests.allItems.length > 0
        ? `\nاهتمامات صامتة تصفحها العميل ولم يدرجها:\n- ${silentInterests.allItems.join("\n- ")}`
        : "";
    const estimatorLines =
      (journey?.estimatorSnapshots || []).length > 0
        ? `\nنتائج الحاسبات التي جرّبها العميل:\n- ${(journey?.estimatorSnapshots || [])
            .map(
              (est) =>
                `${est.serviceTitle} (${[est.tierLabel, est.companySize, est.branches, est.estimatedRange]
                  .filter(Boolean)
                  .join(" • ")})`
            )
            .join("\n- ")}`
        : "";

    const text = [
      `ملف تحضيري قبل الاتصال — ${lead.orgName} (${lead.refCode})`,
      lead.preferredAppointment ? `موعد المكالمة المفضل: ${lead.preferredAppointment}` : "",
      `نوع الطلب: ${isCallRequest ? "طلب اتصال ومكالمة" : "نموذج احتياج"}`,
      `الملخص: ${analysis.preCallDossier.quickSummary}`,
      `كل الخدمات المطلوبة (${lead.requestedServiceLabels.length}):\n${requestedLines}`,
      silentLines,
      estimatorLines,
      `أهم 3 مشكلات:\n- ${analysis.preCallDossier.topThreeIssues.join("\n- ")}`,
      `أسئلة مقترحة:\n- ${analysis.preCallDossier.discoveryQuestions.join("\n- ")}`,
      `المستندات المقترح طلبها:\n- ${analysis.preCallDossier.documentsToRequest.join("\n- ")}`,
      `التصور الأولي: ${analysis.preCallDossier.preliminaryScopeOutline}`
    ]
      .filter(Boolean)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      toast.success("تم نسخ الملف التحضيري الكامل (شامل العين الكاشفة) ✓");
    } catch {
      toast.error("تعذر النسخ التلقائي.");
    }
  };

  const handleBuildProposalClick = () => {
    const accepted = analysis.recommendations
      .filter((r) => r.decisionStatus === "accepted" && !r.isNewServiceSuggestion)
      .map((r) => r.serviceTitle);
    const fallback = analysis.recommendations
      .filter((r) => !r.isNewServiceSuggestion)
      .slice(0, 3)
      .map((r) => r.serviceTitle);
    onCreateProposal(
      lead,
      accepted.length > 0 ? accepted : fallback,
      scopeDraft.trim() || analysis.preCallDossier.preliminaryScopeOutline
    );
  };

  return (
    <div className="space-y-4 text-right" dir="rtl">
      {/* 1. TOP EXECUTIVE ACTION BAR */}
      <div className="bg-white rounded-2xl border border-emerald-200/90 p-4 shadow-xs space-y-3">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex items-start gap-3 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onBack}
              className="h-9 px-3 rounded-xl text-xs font-black border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 cursor-pointer gap-1.5"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة للمركز</span>
            </Button>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {lead.refCode}
                </span>
                <h2 className="text-lg font-black text-slate-900">{lead.orgName}</h2>
                <Badge variant="outline" className={cn("text-[11px] font-black", priorityMeta.badgeClass)}>
                  {priorityMeta.label} ({analysis.priorityScore}/100)
                </Badge>
                <Badge variant="outline" className={cn("text-[11px] font-bold", reviewMeta.badgeClass)}>
                  {reviewMeta.label}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 font-semibold">
                ملف داخلي سري — لا يظهر للعميل • آخر تحديث للتحليل: {analysis.generatedAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleRerunAnalysis}
              className="h-9 px-3 rounded-xl text-xs font-black border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 cursor-pointer gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>إعادة التحليل</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExportExcel}
              className="h-9 px-3 rounded-xl text-xs font-black border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Excel</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isExportingPdf}
              onClick={handleExportPdf}
              className="h-9 px-3 rounded-xl text-xs font-black border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100 cursor-pointer gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isExportingPdf ? "جارٍ التصدير..." : "PDF"}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void printClientDiagnosticReport(lead, analysis)}
              className="h-9 px-3 rounded-xl text-xs font-bold border-slate-300 bg-white hover:bg-slate-50 cursor-pointer gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة</span>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleBuildProposalClick}
              className="h-9 px-4 rounded-xl text-xs font-black bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>إنشاء عرض سعر</span>
            </Button>
          </div>
        </div>

        {/* Status, Assignee, Priority Disclaimer */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <label className="font-bold text-slate-600">حالة الدراسة:</label>
            <select
              value={record.reviewStatus}
              onChange={(e) => {
                const nextStatus = e.target.value as DiagnosticReviewStatus;
                onUpdateDiagnostic(
                  lead.id,
                  (prev) => ({ ...prev, reviewStatus: nextStatus }),
                  "تحديث حالة دراسة الطلب",
                  `تحديث حالة ${lead.refCode} إلى "${DIAGNOSTIC_REVIEW_STATUS_META[nextStatus].label}"`
                );
              }}
              aria-label="حالة دراسة الطلب"
              className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-slate-800"
            >
              {(Object.keys(DIAGNOSTIC_REVIEW_STATUS_META) as DiagnosticReviewStatus[]).map((k) => (
                <option key={k} value={k}>
                  {DIAGNOSTIC_REVIEW_STATUS_META[k].label}
                </option>
              ))}
            </select>

            <label className="font-bold text-slate-600 mr-2">المسؤول عن التواصل:</label>
            <select
              value={record.assignedTo || ""}
              onChange={(e) => {
                onUpdateDiagnostic(
                  lead.id,
                  (prev) => ({ ...prev, assignedTo: e.target.value }),
                  "تعيين مسؤول التواصل",
                  `تعيين ${e.target.value || "غير محدد"} للطلب ${lead.refCode}`
                );
              }}
              aria-label="المسؤول عن التواصل"
              className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-slate-800"
            >
              <option value="">غير معيّن</option>
              {allUsers.map((u) => (
                <option key={u.id} value={u.name}>
                  {u.name} ({u.roleTitle})
                </option>
              ))}
            </select>
          </div>

          <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
            الأولوية تصنيف تشغيلي للمتابعة فقط وليست تقييماً ائتمانياً أو حكماً على قدرة العميل المالية.
          </span>
        </div>
      </div>

      {/* RBAC Notice when role is limited */}
      {!canEditStrategic && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-amber-950">
          <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            أنت تعمل بدور «{activeUser.roleTitle}» — يمكنك عرض التقرير وإضافة ملاحظات ومتابعات، بينما تعديل تصنيف المشكلات واعتماد التوصيات والتشخيص وتحويل العميل متاح للمدير والمستشار الرئيسي فقط.
          </span>
        </div>
      )}

      {/* Analysis Error / Fallback Banner */}
      {record.analysisError && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 flex items-center justify-between gap-3 text-xs text-rose-900">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>تعذر إكمال التحليل الآلي ({record.analysisError}). يمكنك مراجعة الطلب يدوياً أو إعادة المحاولة.</span>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={handleRerunAnalysis} className="h-8 text-xs font-bold">
            إعادة المحاولة
          </Button>
        </div>
      )}

      {/* 1.5 CALL-READY EXECUTIVE STRIP (العين الكاشفة السريعة قبل المكالمة) */}
      <div className="rounded-2xl border-2 border-emerald-300/90 bg-gradient-to-l from-emerald-50/95 via-white to-sky-50/95 p-4 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Eye className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-black text-slate-950">
                  ملخص الجاهزية السريع قبل الاتصال (العين الكاشفة)
                </h3>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[11px] font-black",
                    isCallRequest
                      ? "bg-cyan-100 text-cyan-950 border-cyan-300"
                      : "bg-sky-50 text-sky-900 border-sky-200"
                  )}
                >
                  {isCallRequest ? "طلب اتصال ومكالمة" : "نموذج احتياج"}
                </Badge>
                {lead.preferredAppointment && (
                  <Badge variant="outline" className="bg-amber-50 text-amber-950 border-amber-300 text-[11px] font-black">
                    <Clock className="w-3 h-3 ml-1" />
                    {lead.preferredAppointment}
                  </Badge>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-slate-700">
                <span>
                  الخدمات المطلوبة:{" "}
                  <strong className="text-emerald-800">{lead.requestedServiceLabels.length}</strong>
                </span>
                <span>
                  تفاعلات ونقرات مرصودة:{" "}
                  <strong className="text-sky-800">{journey?.totalEventsCount || 0}</strong>
                </span>
                <span>
                  اهتمامات صامتة:{" "}
                  <strong className="text-amber-800">{silentInterests.allItems.length}</strong>
                </span>
                {latestEstimator?.estimatedRange && (
                  <span>
                    آخر تقدير شاهده العميل:{" "}
                    <strong className="text-indigo-800">{latestEstimator.estimatedRange}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              size="sm"
              onClick={() => setActiveAxis("journey")}
              className="h-8 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-black cursor-pointer gap-1.5"
            >
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>تفاصيل العين الكاشفة</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setActiveAxis("precall")}
              className="h-8 px-3 rounded-xl border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-950 text-xs font-black cursor-pointer gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>ملخص ما قبل الاتصال</span>
            </Button>
            {cleanPhoneDigits && (
              <a
                href={`tel:${lead.phone}`}
                className="h-8 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs font-black inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-700" />
                <span>اتصال</span>
              </a>
            )}
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 px-3 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-black inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>واتساب</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE DIAGNOSTIC DASHBOARD (Section 5) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setActiveAxis("selected")}
          className="bg-white rounded-2xl border border-emerald-200 p-4 text-right hover:shadow-md transition-all cursor-pointer"
        >
          <div className="text-xs font-bold text-slate-500">إجمالي المشكلات المحددة</div>
          <div className="text-3xl font-black text-emerald-700 mt-1 tabular-nums">{analysis.totalProblemsCount}</div>
          <div className="text-[11px] font-semibold text-slate-600 mt-1">
            {analysis.selectedCount} مختارة • {analysis.manualCount} مكتوبة يدوياً
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveAxis("manual")}
          className="bg-white rounded-2xl border border-sky-200 p-4 text-right hover:shadow-md transition-all cursor-pointer"
        >
          <div className="text-xs font-bold text-slate-500">نسبة المكتوب يدوياً</div>
          <div className="text-3xl font-black text-sky-700 mt-1 tabular-nums">{analysis.manualRatioPct}%</div>
          <div className="text-[11px] font-semibold text-slate-600 mt-1">
            {analysis.manualProblems.filter((m) => m.isNewUnlisted).length} مشكلة جديدة غير مدرجة
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveAxis("risks")}
          className="bg-white rounded-2xl border border-rose-200 p-4 text-right hover:shadow-md transition-all cursor-pointer"
        >
          <div className="text-xs font-bold text-slate-500">مخاطر ذات أولوية مرتفعة</div>
          <div className="text-3xl font-black text-rose-700 mt-1 tabular-nums">{highRiskCount}</div>
          <div className="text-[11px] font-semibold text-slate-600 mt-1">
            من أصل {analysis.riskMap.length} محاور مخاطر رئيسية
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveAxis("profile")}
          className="bg-white rounded-2xl border border-amber-200 p-4 text-right hover:shadow-md transition-all cursor-pointer"
        >
          <div className="text-xs font-bold text-slate-500">اكتمال بيانات العميل</div>
          <div className="text-3xl font-black text-amber-700 mt-1 tabular-nums">{analysis.dataCompletenessPct}%</div>
          <div className="w-full h-1.5 rounded-full bg-amber-100 mt-2 overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${analysis.dataCompletenessPct}%` }} />
          </div>
        </button>
      </div>

      {/* 3 Interactive Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Domain Distribution */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs">
          <h4 className="text-xs font-black text-slate-800 mb-2">توزيع المشكلات حسب المجالات (اضغط للتصفية)</h4>
          <div className="h-[210px] w-full" dir="ltr">
            {analysis.domainDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysis.domainDistribution} margin={{ top: 8, right: 8, left: -16, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="shortLabel" tick={{ fontSize: 10, fill: "#334155" }} interval={0} angle={-15} textAnchor="end" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#334155" }} />
                  <Tooltip />
                  <Bar
                    dataKey="totalCount"
                    name="عدد المشكلات"
                    radius={[6, 6, 0, 0]}
                    onClick={(data) => {
                      if (data?.domainId) {
                        setSelectedDomainFilter(data.domainId);
                        setActiveAxis("selected");
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {analysis.domainDistribution.map((entry) => (
                      <Cell key={entry.domainId} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400 font-bold">
                لا توجد مشكلات مصنفة بعد
              </div>
            )}
          </div>
        </div>

        {/* Manual vs Selected Donut */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs">
          <h4 className="text-xs font-black text-slate-800 mb-2">المكتوبة يدوياً مقابل المختارة</h4>
          <div className="h-[210px] w-full" dir="ltr">
            {manualVsSelectedPieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={manualVsSelectedPieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={45}
                    outerRadius={72}
                    paddingAngle={3}
                  >
                    {manualVsSelectedPieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400 font-bold">
                لا توجد بيانات كافية
              </div>
            )}
          </div>
          <div className="flex items-center justify-center gap-4 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 text-sky-800">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600" /> مختارة ({analysis.selectedCount})
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-800">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700" /> مكتوبة يدوياً ({analysis.manualCount})
            </span>
          </div>
        </div>

        {/* Risk Priority Distribution */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs">
          <h4 className="text-xs font-black text-slate-800 mb-2">توزيع المخاطر حسب الأولوية</h4>
          <div className="h-[210px] w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.riskPriorityDistribution} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#334155" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "#334155" }} />
                <Tooltip />
                <Bar
                  dataKey="count"
                  name="عدد الفئات"
                  radius={[6, 6, 0, 0]}
                  onClick={() => setActiveAxis("risks")}
                  className="cursor-pointer"
                >
                  {analysis.riskPriorityDistribution.map((entry) => (
                    <Cell key={entry.label} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Intervention Domains & Linked Services Strip */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-black text-slate-700">أكثر المجالات احتياجاً للتدخل:</span>
          {analysis.topInterventionDomains.map((d) => (
            <button
              key={d.domainId}
              type="button"
              onClick={() => {
                setSelectedDomainFilter(d.domainId);
                setActiveAxis("selected");
              }}
              className={cn(
                "px-2.5 py-1 rounded-full border font-bold cursor-pointer",
                DIAGNOSTIC_DOMAIN_META[d.domainId].badgeClass
              )}
            >
              {d.label} ({d.count})
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-black text-slate-700">أقرب خدمات خُطى:</span>
          {analysis.topLinkedServices.slice(0, 3).map((s) => (
            <span
              key={s.title}
              className={cn(
                "px-2.5 py-1 rounded-full border font-bold",
                s.isNew
                  ? "bg-amber-50 text-amber-900 border-amber-300"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
              )}
            >
              {s.title}
            </span>
          ))}
        </div>
      </div>

      {/* 3. STICKY 7-AXIS NAVIGATION TABS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs sticky top-16 z-20">
        <div className="flex flex-wrap items-center gap-1.5">
          {REPORT_AXIS_TABS.map((tab) => {
            const isActive = activeAxis === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveAxis(tab.id)}
                className={cn(
                  "px-2.5 py-1.5 rounded-xl text-[11.5px] font-black inline-flex items-center gap-1.5 transition-all cursor-pointer border whitespace-nowrap",
                  isActive
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300"
                )}
              >
                <span
                  className={cn(
                    "w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center",
                    isActive ? "bg-white text-emerald-800" : "bg-white text-slate-600 border border-slate-200"
                  )}
                >
                  {tab.num}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. ACTIVE AXIS CONTENT */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
        {/* AXIS 1: CLIENT PROFILE (VERBATIM) */}
        {activeAxis === "profile" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">المحور الأول: الملف التعريفي للعميل</h3>
              </div>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-800 border-emerald-200 font-bold text-[11px]">
                بيانات العميل الأصلية كما أدخلها دون أي تعديل
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { label: "اسم المنشأة", value: lead.orgName },
                { label: "اسم العميل / المسؤول", value: `${lead.contactName} (${lead.jobTitle})` },
                { label: "رقم الجوال", value: lead.phone, dir: "ltr" as const },
                { label: "البريد الإلكتروني", value: lead.email || "لم يُدخل", dir: "ltr" as const },
                { label: "طبيعة النشاط / القطاع", value: lead.sector },
                { label: "المدينة", value: lead.city },
                { label: "حجم المنشأة / عدد الفروع", value: lead.branchesCount ? `${lead.branchesCount} فرع` : "غير محدد" },
                { label: "الباقة المختارة", value: lead.selectedPackage || "لم يُحدد باقة" },
                { label: "موعد الاستشارة المحدد", value: lead.preferredAppointment || "لم يُحدد موعد بعد" },
                { label: "تاريخ تقديم الطلب", value: lead.createdAt },
                { label: "حالة الإدارة الحالية", value: lead.departmentStatus || "غير محددة" },
                { label: "مصدر الطلب", value: lead.source }
              ].map((field) => (
                <div key={field.label} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 block">{field.label}</span>
                  <span className="text-xs font-black text-slate-900 block" dir={field.dir}>
                    {field.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
              <span className="text-xs font-black text-amber-950 block">وصف المشكلة الأصلي (نص حرفي من العميل):</span>
              <p className="text-sm font-semibold text-slate-800 leading-relaxed whitespace-pre-line">
                {lead.problemDescription || "لم يدخل العميل وصفاً نصياً."}
              </p>
              {lead.additionalDetails && (
                <p className="text-xs font-semibold text-slate-700 pt-2 border-t border-amber-200/70">
                  <strong>بيانات إضافية:</strong> {lead.additionalDetails}
                </p>
              )}
              {lead.optionalAttachmentName && (
                <p className="text-xs font-bold text-emerald-800 pt-1">
                  مرفق العميل: {lead.optionalAttachmentName}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-xs font-black text-slate-800 block">الخدمات المطلوبة في الطلب ({lead.requestedServiceLabels.length}):</span>
              <div className="flex flex-wrap gap-2">
                {lead.requestedServiceLabels.map((lbl) => (
                  <span key={lbl} className="px-3 py-1 rounded-xl bg-sky-50 text-sky-900 border border-sky-200 text-xs font-bold">
                    {lbl}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AXIS 2: CLIENT JOURNEY & CLICK TRACKER (العين الكاشفة) */}
        {activeAxis === "journey" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-emerald-700" />
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    المحور الثاني: العين الكاشفة — كل ما ضغط عليه العميل وتصفحه وحسبه
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500">
                    ملخص فوري يظهر للمستشار قبل وأثناء الاجتماع لفهم أولويات العميل الفعلية والاهتمامات غير المصرّح بها
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyPreCallBrief}
                className="h-8 px-3 rounded-xl text-xs font-black border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ الملخص للاجتماع</span>
              </Button>
            </div>

            {/* أ. Journey KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-1">
                <div className="font-bold text-emerald-800 flex items-center gap-1.5">
                  <MousePointerClick className="w-4 h-4" />
                  <span>إجمالي النقرات والتفاعلات</span>
                </div>
                <div className="text-2xl font-black text-emerald-950 tabular-nums">
                  {journey?.totalEventsCount || 0}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-sky-200 bg-sky-50/50 space-y-1">
                <div className="font-bold text-sky-800 flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4" />
                  <span>الخدمات والوحدات المتصفحة</span>
                </div>
                <div className="text-2xl font-black text-sky-950 tabular-nums">
                  {(journey?.viewedServices?.length || 0) + (journey?.viewedItUnits?.length || 0)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-1">
                <div className="font-bold text-indigo-800 flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" />
                  <span>الحاسبات التي جرّبها</span>
                </div>
                <div className="text-2xl font-black text-indigo-950 tabular-nums">
                  {journey?.estimatorSnapshots?.length || 0}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 space-y-1">
                <div className="font-bold text-amber-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>مدة التصفح قبل الطلب</span>
                </div>
                <div className="text-2xl font-black text-amber-950 tabular-nums">
                  {journey?.durationMinutes ? `${journey.durationMinutes} د` : "—"}
                </div>
              </div>
            </div>

            {/* ب. All Explicitly Requested Services in the Request / Call */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-black text-slate-900">
                أ. كل الخدمات المحددة في {isCallRequest ? "طلب الاتصال والمكالمة" : "الطلب"} ({lead.requestedServiceLabels.length})
              </h4>
              {lead.requestedServiceItems && lead.requestedServiceItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {lead.requestedServiceItems.map((srv, idx) => (
                    <div key={`${srv.title}-${idx}`} className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-slate-950">{srv.title}</span>
                        <Badge variant="outline" className="bg-white border-emerald-200 text-emerald-800 text-[10px] font-bold shrink-0">
                          {srv.department}
                        </Badge>
                      </div>
                      {srv.scopeSummary && (
                        <p className="text-slate-700 font-semibold leading-relaxed">{srv.scopeSummary}</p>
                      )}
                      {srv.duration && (
                        <span className="text-[10.5px] font-bold text-emerald-800 inline-block">
                          المدة التقديرية: {srv.duration}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {lead.requestedServiceLabels.map((lbl) => (
                    <span key={lbl} className="px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                      {lbl}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* ج. Silent Interests Alert (فرصة ذهبية أثناء المكالمة) */}
            {silentInterests.allItems.length > 0 && (
              <div className="p-4 rounded-2xl border-2 border-amber-300 bg-amber-50/80 space-y-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-amber-950">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>تنبيه الاهتمامات الصامتة — مواضيع تصفحها العميل أو حسب سعرها ولم يذكرها صراحةً في طلبه:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {silentInterests.allItems.map((item) => (
                    <span key={item} className="px-3 py-1 rounded-xl bg-white border border-amber-300 text-xs font-black text-amber-950">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-amber-900">
                  نصيحة للاجتماع: افتح الحديث عن هذه النقاط بلباقة؛ غالباً ما يبحث العميل عن حل لها لكنه لم يُدرجها رسمياً في الطلب الأول.
                </p>
              </div>
            )}

            {/* د. Clicked & Viewed Interest Map */}
            {!journey || journey.totalEventsCount === 0 ? (
              <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 space-y-1">
                <p className="text-xs sm:text-sm font-black text-slate-700">
                  لا توجد بيانات رحلة تصفح مرصودة لهذا الطلب.
                </p>
                <p className="text-xs font-semibold text-slate-500">
                  الطلبات الجديدة المرسلة من البوابة أو عبر نموذج حجز المكالمة ستسجّل تلقائياً كل خدمة وزر وحاسبة ضغط عليها العميل.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
                  {/* Viewed Consulting Services */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5">
                    <h4 className="font-black text-slate-900">الخدمات الاستشارية التي ضغط عليها ({journey.viewedServices.length})</h4>
                    {journey.viewedServices.length === 0 ? (
                      <p className="text-slate-500 font-semibold">لم يفتح صفحات خدمات استشارية منفردة.</p>
                    ) : (
                      <div className="space-y-1.5">
                        {journey.viewedServices.map((s) => (
                          <div key={s.id} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-sky-50/70 border border-sky-200/80">
                            <div>
                              <div className="font-black text-slate-900">{s.title}</div>
                              {s.category && <div className="text-[10.5px] text-slate-500 font-semibold">{s.category}</div>}
                            </div>
                            <Badge variant="outline" className="bg-white border-sky-300 text-sky-900 font-mono font-black shrink-0">
                              ×{s.viewCount}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Viewed IT Units & Problems & Packages */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                    <div className="space-y-1.5">
                      <h4 className="font-black text-slate-900">الوحدات التقنية المتصفحة ({journey.viewedItUnits.length})</h4>
                      {journey.viewedItUnits.length === 0 ? (
                        <p className="text-slate-500 font-semibold">لا يوجد.</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {journey.viewedItUnits.map((u) => (
                            <span key={u.id} className="px-2.5 py-1 rounded-lg bg-cyan-50 border border-cyan-200 font-bold text-cyan-950">
                              {u.title} <span className="font-mono text-cyan-700">×{u.viewCount}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <h4 className="font-black text-slate-900">المشكلات التي استعرضها ({journey.viewedProblems.length})</h4>
                      {journey.viewedProblems.length === 0 ? (
                        <p className="text-slate-500 font-semibold">لا يوجد.</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {journey.viewedProblems.map((p) => (
                            <span key={p.id} className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 font-bold text-amber-950">
                              {p.title} <span className="font-mono text-amber-700">×{p.viewCount}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {journey.viewedPackages.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        <h4 className="font-black text-slate-900">الباقات المختارة / المتصفحة ({journey.viewedPackages.length})</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {journey.viewedPackages.map((pkg) => (
                            <span key={pkg.title} className="px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 font-bold text-teal-950">
                              {pkg.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* هـ. Estimator Snapshots */}
                {journey.estimatorSnapshots.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-black text-indigo-950">
                      نتائج الحاسبات التي جرّبها العميل بنفسه ({journey.estimatorSnapshots.length})
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {journey.estimatorSnapshots.map((est) => (
                        <div key={est.id} className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-black text-indigo-950">{est.serviceTitle}</span>
                            <Badge variant="outline" className="bg-white border-indigo-300 text-indigo-800 text-[10px] font-black">
                              {est.tool === "savings_comparator"
                                ? "مقارنة الوفورات"
                                : est.tool === "scope_estimator"
                                ? "محاكي النطاق"
                                : "حاسبة تقدير السعر"}
                            </Badge>
                          </div>
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] font-semibold text-slate-700">
                            {est.tierLabel && <span>الشريحة: <strong>{est.tierLabel}</strong></span>}
                            {est.companySize && <span>الحجم: <strong>{est.companySize}</strong></span>}
                            {est.branches && <span>الفروع: <strong>{est.branches}</strong></span>}
                            {est.deliveryMode && <span>النمط: <strong>{est.deliveryMode}</strong></span>}
                          </div>
                          {est.estimatedRange && (
                            <div className="px-2.5 py-1.5 rounded-lg bg-white border border-indigo-200 text-indigo-950 font-black">
                              {est.estimatedRange}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* و. Chronological Click Timeline */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-sm font-black text-slate-900">
                      التسلسل الزمني الكامل للنقرات والأقسام ({filteredTimeline.length})
                    </h4>
                    <div className="flex items-center gap-1 flex-wrap">
                      {(
                        [
                          { id: "all", label: "الكل" },
                          { id: "service", label: "خدمات" },
                          { id: "it_unit", label: "تقنية" },
                          { id: "problem", label: "مشكلات" },
                          { id: "calc", label: "حاسبات" },
                          { id: "cta", label: "أزرار" }
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setJourneyTimelineFilter(f.id)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer",
                            journeyTimelineFilter === f.id
                              ? "bg-emerald-700 text-white border-emerald-700"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                          )}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1">
                    {filteredTimeline.length === 0 ? (
                      <div className="p-4 text-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-500 font-semibold">
                        لا توجد أحداث ضمن هذا الفلتر.
                      </div>
                    ) : (
                      filteredTimeline.map((ev) => {
                        const meta = JOURNEY_EVENT_META[ev.type] || JOURNEY_EVENT_META.tab;
                        return (
                          <div
                            key={ev.id}
                            className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-2 text-xs"
                          >
                            <div className="space-y-0.5 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <Badge variant="outline" className={cn("text-[10px] font-black", meta.cls)}>
                                  {meta.label}
                                </Badge>
                                <span className="font-black text-slate-900">{ev.title}</span>
                              </div>
                              {ev.detail && (
                                <p className="text-[11px] font-semibold text-slate-600">{ev.detail}</p>
                              )}
                            </div>
                            <span className="text-[10.5px] font-mono text-slate-500 shrink-0" dir="ltr">
                              {ev.timestamp.replace("T", " ").slice(0, 19)}
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* AXIS 3: SELECTED PROBLEMS */}
        {activeAxis === "selected" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-sky-700" />
                <h3 className="text-base font-black text-slate-900">المحور الثالث: ملخص المشكلات المختارة</h3>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setSelectedDomainFilter("all")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer",
                    selectedDomainFilter === "all"
                      ? "bg-emerald-700 text-white border-emerald-700"
                      : "bg-slate-50 text-slate-700 border-slate-200"
                  )}
                >
                  الكل ({analysis.selectedProblems.length})
                </button>
                {analysis.domainDistribution.map((d) => (
                  <button
                    key={d.domainId}
                    type="button"
                    onClick={() => setSelectedDomainFilter(d.domainId)}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer",
                      selectedDomainFilter === d.domainId
                        ? "bg-sky-700 text-white border-sky-700"
                        : DIAGNOSTIC_DOMAIN_META[d.domainId].badgeClass
                    )}
                  >
                    {d.shortLabel} ({d.selectedCount})
                  </button>
                ))}
              </div>
            </div>

            {filteredSelectedProblems.length === 0 ? (
              <div className="p-8 text-center rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-500">
                لا توجد مشكلات مختارة ضمن هذا التصنيف.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredSelectedProblems.map((prob) => (
                  <div key={prob.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <Badge variant="outline" className={cn("text-[10.5px] font-bold", DIAGNOSTIC_DOMAIN_META[prob.domainId].badgeClass)}>
                        {prob.domainLabel}
                      </Badge>
                      <span className="text-[10.5px] font-bold text-slate-500">{prob.importance}</span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900">{prob.title}</h4>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">{prob.originalDescription}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AXIS 3: MANUAL TEXT NLP ANALYSIS */}
        {activeAxis === "manual" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">المحور الرابع: تحليل المشكلات المكتوبة يدوياً</h3>
              </div>
              <Badge variant="outline" className="bg-sky-50 text-sky-900 border-sky-200 text-[11px] font-bold">
                فصل واضح بين النص الأصلي للعميل والتحليل المقترح
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Right: Verbatim Client Text */}
              <div className="lg:col-span-4 p-4 rounded-2xl bg-amber-50/80 border-2 border-amber-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-black text-amber-950">
                  <MessageSquare className="w-4 h-4 text-amber-700" />
                  <span>النص الأصلي كما كتبه العميل (محفوظ دون تغيير)</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed whitespace-pre-line">
                  {analysis.rawManualText || "لم يكتب العميل مشكلات إضافية يدوياً خارج القوائم."}
                </p>
              </div>

              {/* Left: Extracted & Classified Problems */}
              <div className="lg:col-span-8 space-y-3">
                {analysis.manualProblems.length === 0 ? (
                  <div className="p-8 text-center rounded-xl border border-dashed border-slate-300 text-xs font-bold text-slate-500">
                    لا توجد بنود يدوية مستخرجة في هذا الطلب.
                  </div>
                ) : (
                  analysis.manualProblems.map((mp, idx) => (
                    <div key={mp.id} className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-black flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <Badge variant="outline" className={cn("text-[10.5px] font-bold", DIAGNOSTIC_DOMAIN_META[mp.effectiveDomainId].badgeClass)}>
                            {mp.effectiveDomainLabel}
                          </Badge>
                          {mp.isNewUnlisted && (
                            <Badge variant="outline" className="bg-amber-100 text-amber-950 border-amber-300 text-[10.5px] font-black">
                              <Sparkles className="w-3 h-3 ml-1" />
                              مشكلة جديدة غير مدرجة بالمنصة
                            </Badge>
                          )}
                          {mp.isOverriddenByAdmin && (
                            <Badge variant="outline" className="bg-indigo-50 text-indigo-800 border-indigo-200 text-[10.5px] font-bold">
                              تصنيف معدّل إدارياً
                            </Badge>
                          )}
                        </div>

                        <select
                          value={mp.effectiveDomainId}
                          disabled={!canEditStrategic}
                          onChange={(e) =>
                            handleReclassifyManualProblem(mp.id, e.target.value as DiagnosticDomainId)
                          }
                          aria-label={`تعديل تصنيف المشكلة ${idx + 1}`}
                          className="h-7 rounded-lg border border-slate-300 bg-slate-50 px-2 text-[11px] font-bold text-slate-800 disabled:opacity-60"
                        >
                          {(Object.keys(DIAGNOSTIC_DOMAIN_META) as DiagnosticDomainId[]).map((dk) => (
                            <option key={dk} value={dk}>
                              {DIAGNOSTIC_DOMAIN_META[dk].shortLabel}
                            </option>
                          ))}
                        </select>
                      </div>

                      <p className="text-sm font-black text-slate-900">{mp.originalClause}</p>

                      {mp.relatedSelectedTitles.length > 0 && (
                        <div className="text-[11px] font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5 inline-flex items-center gap-1.5 flex-wrap">
                          <Link2 className="w-3.5 h-3.5 shrink-0" />
                          <span>مرتبطة بمشكلات مختارة: {mp.relatedSelectedTitles.join(" • ")}</span>
                        </div>
                      )}

                      {mp.clarificationQuestions.length > 0 && (
                        <div className="text-[11.5px] text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-1">
                          <strong className="text-slate-900 block">استفسارات مقترحة للتحقق مع العميل:</strong>
                          <ul className="list-disc pr-4 space-y-0.5">
                            {mp.clarificationQuestions.map((q) => (
                              <li key={q}>{q}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* AXIS 4: INTEGRATED ANALYSIS */}
        {activeAxis === "integrated" && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Target className="w-5 h-5 text-emerald-700" />
              <h3 className="text-base font-black text-slate-900">المحور الخامس: التحليل المتكامل لحالة المنشأة</h3>
            </div>

            {/* أ. المشكلات الرئيسية */}
            <div className="space-y-2">
              <h4 className="text-sm font-black text-emerald-900">أ. المشكلات الرئيسية الأكثر تأثيراً</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.primaryProblems.map((p, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-950">
                    {i + 1}. {p}
                  </span>
                ))}
              </div>
            </div>

            {/* ب. المشكلات المترابطة */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-black text-sky-900">ب. المشكلات المترابطة (الأنماط المشتركة)</h4>
              {analysis.correlatedGroups.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600">
                  لم تظهر أنماط ترابط متعددة مؤكدة في هذا الطلب حتى الآن — يوصى باستكمال المعلومات أثناء المكالمة.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {analysis.correlatedGroups.map((grp) => (
                    <div key={grp.id} className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2">
                      <h5 className="text-xs sm:text-sm font-black text-sky-950">{grp.title}</h5>
                      <p className="text-xs font-semibold text-slate-700 leading-relaxed">{grp.explanation}</p>
                      <div className="text-[11px] font-bold text-sky-900">
                        المحور المقترح للتدخل: {grp.recommendedActionAxis}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ج. الأسباب المحتملة */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-black text-amber-900">ج. الأسباب المحتملة (فرضيات أولية تحتاج للتحقق)</h4>
              <div className="space-y-2">
                {analysis.possibleCauses.map((pc, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-1.5 text-xs">
                    <div className="font-black text-slate-900">{pc.problem}</div>
                    <ul className="list-disc pr-5 text-slate-700 font-semibold space-y-0.5">
                      {pc.hypotheses.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className="text-[10.5px] font-bold text-amber-800">{pc.verificationNote}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* د. الآثار المحتملة */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-black text-slate-900">د. مصفوفة الآثار المحتملة على محاور المنشأة</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800">
                      <th className="p-2.5 text-right border border-slate-200 font-black">المحور</th>
                      <th className="p-2.5 text-center border border-slate-200 font-black">مستوى التأثر</th>
                      <th className="p-2.5 text-right border border-slate-200 font-black">التبرير المبني على المعطيات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analysis.impactMatrix.map((im) => (
                      <tr key={im.dimension} className="border-b border-slate-200">
                        <td className="p-2.5 font-black text-slate-900 border border-slate-200">{im.dimension}</td>
                        <td className="p-2.5 text-center border border-slate-200">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[11px] font-black",
                              im.level === "مرتفع"
                                ? "bg-rose-50 text-rose-800 border-rose-300"
                                : im.level === "متوسط"
                                ? "bg-amber-50 text-amber-900 border-amber-300"
                                : im.level === "منخفض"
                                ? "bg-sky-50 text-sky-800 border-sky-300"
                                : "bg-slate-100 text-slate-600 border-slate-300"
                            )}
                          >
                            {im.level}
                          </Badge>
                        </td>
                        <td className="p-2.5 text-slate-700 font-semibold border border-slate-200">{im.rationale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* هـ. المعلومات الناقصة */}
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="text-sm font-black text-slate-900">هـ. المعلومات والبيانات الناقصة المطلوب استكمالها</h4>
              {analysis.missingInformation.length === 0 ? (
                <p className="text-xs font-bold text-emerald-700">البيانات الأساسية مكتملة بشكل ممتاز ✓</p>
              ) : (
                <ul className="list-disc pr-5 text-xs font-semibold text-slate-700 space-y-1">
                  {analysis.missingInformation.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* AXIS 5: RISK MAP */}
        {activeAxis === "risks" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-700" />
                <h3 className="text-base font-black text-slate-900">المحور السادس: خريطة المخاطر والتحديات المحتملة</h3>
              </div>
              <span className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg">
                اختيار العميل وحده لا يُعد دليلاً على تحقق الخطر قبل الفحص الفعلي
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {analysis.riskMap.map((risk) => {
                const badgeCls =
                  risk.priority === "مرتفع"
                    ? "bg-rose-50 text-rose-800 border-rose-300"
                    : risk.priority === "متوسط"
                    ? "bg-amber-50 text-amber-900 border-amber-300"
                    : risk.priority === "منخفض"
                    ? "bg-sky-50 text-sky-800 border-sky-300"
                    : "bg-slate-100 text-slate-700 border-slate-300";

                const borderCls =
                  risk.priority === "مرتفع"
                    ? "border-rose-300 bg-rose-50/30"
                    : risk.priority === "متوسط"
                    ? "border-amber-200 bg-amber-50/20"
                    : "border-slate-200 bg-white";

                return (
                  <div key={risk.id} className={cn("p-4 rounded-2xl border-2 space-y-2.5", borderCls)}>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="text-sm font-black text-slate-900">{risk.category}</h4>
                      <Badge variant="outline" className={cn("text-[10.5px] font-black", badgeCls)}>
                        {risk.priority}
                      </Badge>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 leading-relaxed">{risk.reason}</p>
                    {risk.linkedProblems.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10.5px] font-black text-slate-600 block">مؤشرات مرتبطة:</span>
                        <div className="flex flex-wrap gap-1">
                          {risk.linkedProblems.map((lp, i) => (
                            <span key={i} className="text-[10.5px] px-2 py-0.5 rounded-md bg-white border border-slate-200 font-bold text-slate-700">
                              {lp.length > 42 ? `${lp.slice(0, 40)}…` : lp}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <p className="text-[10px] font-semibold text-slate-500 pt-1 border-t border-slate-200/70">
                      {risk.disclaimer}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* AXIS 6: SERVICE RECOMMENDATIONS */}
        {activeAxis === "recommendations" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">المحور السابع: التوصيات والخدمات الاستشارية المقترحة</h3>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={handleBuildProposalClick}
                className="h-8 px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-black cursor-pointer gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>تحويل الخدمات المقبولة لعرض سعر</span>
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-emerald-50 text-emerald-950">
                    <th className="p-2.5 text-right border border-emerald-200 font-black">المشكلة</th>
                    <th className="p-2.5 text-right border border-emerald-200 font-black">الخدمة الاستشارية المقترحة</th>
                    <th className="p-2.5 text-right border border-emerald-200 font-black">الهدف من الخدمة</th>
                    <th className="p-2.5 text-center border border-emerald-200 font-black">الأولوية</th>
                    <th className="p-2.5 text-center border border-emerald-200 font-black">قرار الإدارة</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.recommendations.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50">
                      <td className="p-2.5 border border-slate-200 font-bold text-slate-800">{rec.problem}</td>
                      <td className="p-2.5 border border-slate-200">
                        <div className="font-black text-slate-900">{rec.serviceTitle}</div>
                        <div className="text-[10.5px] text-slate-500 font-semibold mt-0.5">{rec.serviceTrack}</div>
                        {rec.isNewServiceSuggestion && (
                          <Badge variant="outline" className="mt-1 bg-amber-50 text-amber-900 border-amber-300 text-[10px] font-black">
                            تحت المراجعة الإدارية
                          </Badge>
                        )}
                      </td>
                      <td className="p-2.5 border border-slate-200 text-slate-700 font-semibold">{rec.goal}</td>
                      <td className="p-2.5 border border-slate-200 text-center">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10.5px] font-black",
                            rec.priority === "مرتفعة"
                              ? "bg-rose-50 text-rose-800 border-rose-300"
                              : "bg-amber-50 text-amber-900 border-amber-300"
                          )}
                        >
                          {rec.priority}
                        </Badge>
                      </td>
                      <td className="p-2.5 border border-slate-200 text-center">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={!canEditStrategic}
                            onClick={() => handleRecommendationDecision(rec.id, "accepted")}
                            className={cn(
                              "px-2 py-1 rounded-lg border text-[11px] font-black cursor-pointer inline-flex items-center gap-0.5 disabled:opacity-50",
                              rec.decisionStatus === "accepted"
                                ? "bg-emerald-700 text-white border-emerald-700"
                                : "bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-50"
                            )}
                          >
                            <Check className="w-3 h-3" /> قبول
                          </button>
                          <button
                            type="button"
                            disabled={!canEditStrategic}
                            onClick={() => handleRecommendationDecision(rec.id, "rejected")}
                            className={cn(
                              "px-2 py-1 rounded-lg border text-[11px] font-black cursor-pointer inline-flex items-center gap-0.5 disabled:opacity-50",
                              rec.decisionStatus === "rejected"
                                ? "bg-rose-700 text-white border-rose-700"
                                : "bg-white text-rose-800 border-rose-300 hover:bg-rose-50"
                            )}
                          >
                            <X className="w-3 h-3" /> رفض
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* AXIS 7: PRE-CALL PREPARATION DOSSIER */}
        {activeAxis === "precall" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">
                  المحور الثامن: ماذا نحتاج أن نعرف قبل الاتصال بالعميل؟
                </h3>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyPreCallBrief}
                className="h-8 px-3 rounded-xl text-xs font-black border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 cursor-pointer gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ ملخص الاتصال</span>
              </Button>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
              <span className="text-xs font-black text-emerald-900 block">1. ملخص سريع لحالة العميل:</span>
              <p className="text-sm font-bold text-slate-900 leading-relaxed">{analysis.preCallDossier.quickSummary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <span className="font-black text-slate-900 block">2. أهم ثلاث مشكلات تستحق المناقشة:</span>
                <ol className="list-decimal pr-5 space-y-1 font-bold text-slate-700">
                  {analysis.preCallDossier.topThreeIssues.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-200 space-y-2">
                <span className="font-black text-sky-950 block">3. الأسئلة المهنية المقترحة للمكالمة:</span>
                <ul className="list-disc pr-5 space-y-1 font-semibold text-slate-800">
                  {analysis.preCallDossier.discoveryQuestions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <span className="font-black text-slate-900 block">4. المستندات والبيانات المقترح طلبها:</span>
                <ul className="list-disc pr-5 space-y-1 font-semibold text-slate-700">
                  {analysis.preCallDossier.documentsToRequest.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
                <span className="font-black text-amber-950 block">5. نقاط يجب عدم افتراضها قبل التحقق:</span>
                <ul className="list-disc pr-5 space-y-1 font-semibold text-slate-800">
                  {analysis.preCallDossier.doNotAssumeList.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            {analysis.preCallDossier.silentInterestServices.length > 0 && (
              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-300 space-y-2 text-xs">
                <div className="font-black text-amber-950 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>اهتمامات صامتة (تصفحها العميل ولم يطلبها صراحةً):</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.preCallDossier.silentInterestServices.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 font-bold text-amber-950">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {analysis.preCallDossier.estimatorHighlights.length > 0 && (
              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5 text-xs">
                <div className="font-black text-indigo-950">نتائج الحاسبات التي جرّبها العميل قبل الاتصال:</div>
                <ul className="list-disc pr-5 space-y-1 font-bold text-slate-800">
                  {analysis.preCallDossier.estimatorHighlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="font-black text-slate-900">6. الخدمات الجاهزة للعرض على العميل:</div>
              <div className="flex flex-wrap gap-2">
                {analysis.preCallDossier.servicesToPresent.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-900 font-bold">
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-200 font-bold text-slate-800">
                7. التصور الأولي لنطاق العمل الاستشاري: {analysis.preCallDossier.preliminaryScopeOutline}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. ADMIN INTERNAL WORKSPACE (Section 7 — Never Visible to Client) */}
      <div className="bg-white rounded-2xl border-2 border-emerald-200/90 p-5 shadow-xs space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-emerald-700" />
            <div>
              <h3 className="text-base font-black text-slate-900">مساحة العمل الداخلية لفريق خُطى</h3>
              <p className="text-[11px] font-semibold text-slate-500">جميع الملاحظات والتشخيصات والمهام داخلية تماماً ولا تظهر للعميل</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowHistory((v) => !v)}
              className="h-8 px-3 rounded-xl text-xs font-bold border-slate-300 cursor-pointer gap-1.5"
            >
              <History className="w-3.5 h-3.5" />
              <span>سجل التحليلات ({record.analysisHistory?.length || 0})</span>
            </Button>
            {lead.status !== "contracted" && (
              <Button
                type="button"
                size="sm"
                disabled={!canEditStrategic}
                onClick={() => onConvertToClient(lead.id)}
                className="h-8 px-3.5 rounded-xl text-xs font-black bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border border-emerald-300 cursor-pointer gap-1.5 disabled:opacity-50"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>تحويل إلى عميل فعلي</span>
              </Button>
            )}
          </div>
        </div>

        {/* Analysis History Collapsible */}
        {showHistory && (
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="font-black text-slate-800">تاريخ التحليلات الذكية السابقة:</div>
            {(record.analysisHistory || []).length === 0 ? (
              <p className="text-slate-500 font-semibold">اضغط «إعادة التحليل» لتوثيق نسخة في السجل التاريخي.</p>
            ) : (
              record.analysisHistory.map((h) => (
                <div key={h.id} className="p-2.5 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-bold text-slate-800">{h.summary}</span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {h.actorName} • {h.timestamp}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Consultant Diagnosis & Proposed Scope */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-900 block">تشخيص المستشار بعد المراجعة</label>
              <textarea
                rows={3}
                disabled={!canEditStrategic}
                value={diagnosisDraft}
                onChange={(e) => setDiagnosisDraft(e.target.value)}
                placeholder="اكتب التقييم المهني النهائي للمستشار بعد مراجعة معطيات العميل..."
                className="w-full rounded-xl border border-slate-300 p-3 text-xs font-semibold text-slate-800 disabled:bg-slate-100"
              />
              <Button
                type="button"
                size="sm"
                disabled={!canEditStrategic}
                onClick={handleSaveDiagnosis}
                className="h-8 px-3 rounded-xl text-xs font-black bg-sky-100 hover:bg-sky-200 text-sky-950 border border-sky-300 cursor-pointer disabled:opacity-50"
              >
                حفظ تشخيص المستشار
              </Button>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <label className="text-xs font-black text-slate-900 block">نطاق العمل المقترح (مسودة العرض)</label>
              <textarea
                rows={2}
                value={scopeDraft}
                onChange={(e) => setScopeDraft(e.target.value)}
                placeholder="ملخص نطاق العمل المقترح قبل تحويله إلى عرض فني ومالي..."
                className="w-full rounded-xl border border-slate-300 p-3 text-xs font-semibold text-slate-800"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleSaveScope}
                className="h-8 px-3 rounded-xl text-xs font-bold cursor-pointer"
              >
                حفظ النطاق المقترح
              </Button>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="space-y-2.5">
            <label className="text-xs font-black text-slate-900 block">ملاحظات داخلية لا تظهر للعميل</label>
            <div className="flex gap-2">
              <Input
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="أضف ملاحظة لفريق خُطى..."
                className="h-9 text-xs rounded-xl"
              />
              <Button
                type="button"
                size="sm"
                onClick={handleAddInternalNote}
                className="h-9 px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-black cursor-pointer shrink-0 gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> إضافة
              </Button>
            </div>
            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              {(record.internalNotes || []).length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-[11px] font-semibold text-slate-500">
                  لا توجد ملاحظات داخلية مسجلة بعد.
                </div>
              ) : (
                record.internalNotes.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-0.5">
                    <p className="font-bold text-slate-800">{n.content}</p>
                    <span className="text-[10.5px] text-slate-500 font-semibold">
                      {n.actorName} • {n.createdAt}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Call Logs & Follow-Up Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
          {/* Call Logs */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
              <Phone className="w-4 h-4 text-sky-700" />
              <span>سجل الاتصالات</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={callOutcome}
                onChange={(e) => setCallOutcome(e.target.value)}
                aria-label="نتيجة الاتصال"
                className="h-9 rounded-xl border border-slate-300 px-2.5 text-xs font-bold text-slate-800 bg-white"
              >
                <option>تم التواصل وطلب معلومات إضافية</option>
                <option>مهتم وطلب عرض سعر</option>
                <option>لم يتم الرد — إعادة المحاولة</option>
                <option>طلب تأجيل التواصل</option>
                <option>غير مهتم حالياً</option>
              </select>
              <Button
                type="button"
                size="sm"
                onClick={handleAddCallLog}
                className="h-9 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 border border-sky-300 text-xs font-black cursor-pointer"
              >
                تسجيل الاتصال
              </Button>
            </div>
            <Input
              value={callSummary}
              onChange={(e) => setCallSummary(e.target.value)}
              placeholder="ملخص سريع لما دار في الاتصال..."
              className="h-9 text-xs rounded-xl"
            />
            <div className="space-y-1.5 max-h-36 overflow-y-auto">
              {(record.callLogs || []).map((c) => (
                <div key={c.id} className="p-2.5 rounded-xl bg-sky-50/50 border border-sky-200 text-xs space-y-0.5">
                  <div className="font-black text-sky-950">{c.outcome}</div>
                  <p className="text-slate-700 font-semibold">{c.summary}</p>
                  <span className="text-[10.5px] text-slate-500">{c.date} • {c.actorName}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Follow-Up Tasks */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
              <CalendarCheck className="w-4 h-4 text-emerald-700" />
              <span>مهام المتابعة</span>
            </div>
            <div className="flex gap-2">
              <Input
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="مثال: إرسال طلب ميزان المراجعة..."
                className="h-9 text-xs rounded-xl flex-1"
              />
              <Input
                type="date"
                value={taskDueDate}
                onChange={(e) => setTaskDueDate(e.target.value)}
                className="h-9 text-xs rounded-xl w-36"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={taskAssignee}
                onChange={(e) => setTaskAssignee(e.target.value)}
                aria-label="مسؤول المهمة"
                className="h-9 rounded-xl border border-slate-300 px-2.5 text-xs font-bold flex-1 bg-white"
              >
                {allUsers.map((u) => (
                  <option key={u.id} value={u.name}>
                    {u.name}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                size="sm"
                onClick={handleAddTask}
                className="h-9 px-4 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border border-emerald-300 text-xs font-black cursor-pointer"
              >
                إضافة مهمة
              </Button>
            </div>
            <div className="space-y-1.5 max-h-36 overflow-y-auto">
              {(record.followUpTasks || []).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleToggleTask(t.id)}
                  className={cn(
                    "w-full text-right p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer",
                    t.completed
                      ? "bg-emerald-50/70 border-emerald-200 text-emerald-900 line-through opacity-75"
                      : "bg-slate-50 border-slate-200 text-slate-800"
                  )}
                >
                  <span className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className={cn("w-4 h-4 shrink-0", t.completed ? "text-emerald-600" : "text-slate-400")} />
                    {t.title}
                  </span>
                  <span className="text-[10.5px] font-semibold text-slate-500 shrink-0">
                    {t.assignee} • {t.dueDate}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
