// frontend/src/components/internal-audit/admin-console/AdminClientDiagnosticsCenter.tsx
// =========================================================================
// مركز تحليل وتشخيص العملاء — القسم المستقل داخل بوابة إدارة خُطى
// يعرض 8 بطاقات إحصائية + بحث وتصفية شاملة + ضبط معايير الأولوية + جدول تفاعلي
// عند فتح أي طلب ينتقل إلى التقرير التشخيصي الكامل ذي المحاور الـ 7
// =========================================================================

import React, { useMemo, useState } from "react";
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  FileText,
  Inbox,
  PhoneCall,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  XCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  DEFAULT_PRIORITY_SCORING_WEIGHTS,
  DIAGNOSTIC_DOMAIN_META,
  DIAGNOSTIC_REVIEW_STATUS_META,
  FOLLOW_UP_PRIORITY_META,
  type AdminUser,
  type CrmLead,
  type DiagnosticDomainId,
  type DiagnosticReviewStatus,
  type FollowUpPriorityLevel,
  type LeadDiagnosticRecord,
  type PriorityScoringWeights
} from "@/data/khutaAdminCrmStore";
import { runClientDiagnosticAnalysis } from "@/lib/clientDiagnosticEngine";
import ClientDiagnosticReportView from "./ClientDiagnosticReportView";

interface AdminClientDiagnosticsCenterProps {
  leads: CrmLead[];
  users: AdminUser[];
  activeUser: AdminUser;
  scoringWeights: PriorityScoringWeights;
  selectedLeadId: string | null;
  onSelectLeadId: (leadId: string | null) => void;
  onSyncPortalRequests: () => void;
  onSaveScoringWeights: (weights: PriorityScoringWeights) => void;
  onUpdateLeadDiagnostic: (
    leadId: string,
    updater: (prev: LeadDiagnosticRecord, lead: CrmLead) => LeadDiagnosticRecord,
    auditTitle: string,
    auditDetails: string
  ) => void;
  onConvertLeadToClient: (leadId: string) => void;
  onCreateProposalFromDiagnostic: (
    lead: CrmLead,
    acceptedServiceTitles: string[],
    proposedScope: string
  ) => void;
}

const WEIGHT_LABELS: Array<{ key: keyof PriorityScoringWeights; label: string }> = [
  { key: "problemCountDiversity", label: "عدد المشكلات وتنوعها" },
  { key: "problemCriticality", label: "طبيعة المشكلات وأهميتها" },
  { key: "clarityOfNeed", label: "وضوح احتياج العميل" },
  { key: "khutaServiceFit", label: "التوافق مع خدمات خُطى" },
  { key: "dataCompleteness", label: "اكتمال البيانات" },
  { key: "appointmentUrgency", label: "إلحاح موعد التواصل" }
];

export default function AdminClientDiagnosticsCenter({
  leads,
  users,
  activeUser,
  scoringWeights,
  selectedLeadId,
  onSelectLeadId,
  onSyncPortalRequests,
  onSaveScoringWeights,
  onUpdateLeadDiagnostic,
  onConvertLeadToClient,
  onCreateProposalFromDiagnostic
}: AdminClientDiagnosticsCenterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | DiagnosticReviewStatus>("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | FollowUpPriorityLevel>("all");
  const [sectorFilter, setSectorFilter] = useState("all");
  const [packageFilter, setPackageFilter] = useState("all");
  const [requestTypeFilter, setRequestTypeFilter] = useState<"all" | "call_booking" | "intake_form">("all");
  const [domainFilter, setDomainFilter] = useState<"all" | DiagnosticDomainId>("all");
  const [dateFilter, setDateFilter] = useState<"all" | "7d" | "30d" | "month">("all");
  const [sortBy, setSortBy] = useState<"priority" | "date" | "problems">("priority");
  const [showWeightsPanel, setShowWeightsPanel] = useState(false);
  const [weightsDraft, setWeightsDraft] = useState<PriorityScoringWeights>(scoringWeights);

  // تشغيل التحليل الفعلي لكل طلب دون أي بيانات افتراضية
  const analyzedLeads = useMemo(() => {
    return leads.map((lead) => {
      const analysis = runClientDiagnosticAnalysis(
        lead,
        scoringWeights,
        lead.diagnosticRecord?.manualProblemOverrides,
        lead.diagnosticRecord?.recommendationDecisions
      );
      const reviewStatus: DiagnosticReviewStatus =
        lead.diagnosticRecord?.reviewStatus ||
        (lead.status === "contracted"
          ? "converted"
          : lead.status === "negotiation" || lead.status === "preparing_proposal"
          ? "proposal_sent"
          : lead.status === "contacted"
          ? "contacted"
          : lead.status === "rejected"
          ? "closed_incomplete"
          : "unreviewed");
      const effectivePriority: FollowUpPriorityLevel =
        lead.diagnosticRecord?.priorityOverride || analysis.priorityLevel;
      return { lead, analysis, reviewStatus, effectivePriority };
    });
  }, [leads, scoringWeights]);

  // إحصاءات البطاقات الـ 8
  const kpis = useMemo(() => {
    return {
      total: analyzedLeads.length,
      newRequests: analyzedLeads.filter((x) => x.lead.status === "new").length,
      unreviewed: analyzedLeads.filter((x) => x.reviewStatus === "unreviewed").length,
      analyzing: analyzedLeads.filter((x) => x.reviewStatus === "analyzing").length,
      contacted: analyzedLeads.filter((x) => x.reviewStatus === "contacted" || x.lead.contacted).length,
      proposalSent: analyzedLeads.filter((x) => x.reviewStatus === "proposal_sent").length,
      converted: analyzedLeads.filter((x) => x.reviewStatus === "converted" || x.lead.status === "contracted").length,
      closedIncomplete: analyzedLeads.filter((x) => x.reviewStatus === "closed_incomplete" || x.lead.status === "rejected").length
    };
  }, [analyzedLeads]);

  const uniqueSectors = useMemo(
    () => Array.from(new Set(leads.map((l) => l.sector).filter(Boolean))),
    [leads]
  );
  const uniquePackages = useMemo(
    () => Array.from(new Set(leads.map((l) => l.selectedPackage).filter(Boolean) as string[])),
    [leads]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const nowMs = Date.now();
    const currentMonth = new Date().toISOString().slice(0, 7);

    return analyzedLeads
      .filter(({ lead, analysis, reviewStatus, effectivePriority }) => {
        if (statusFilter === "new" && lead.status !== "new") return false;
        if (statusFilter !== "all" && statusFilter !== "new" && reviewStatus !== statusFilter) return false;
        if (priorityFilter !== "all" && effectivePriority !== priorityFilter) return false;
        if (sectorFilter !== "all" && lead.sector !== sectorFilter) return false;
        if (packageFilter !== "all" && lead.selectedPackage !== packageFilter) return false;
        if (requestTypeFilter !== "all") {
          const isCall =
            lead.requestType === "call_booking" || lead.source === "حجز مكالمة عبر البوابة";
          if (requestTypeFilter === "call_booking" && !isCall) return false;
          if (requestTypeFilter === "intake_form" && isCall) return false;
        }
        if (
          domainFilter !== "all" &&
          !analysis.domainDistribution.some((d) => d.domainId === domainFilter)
        ) {
          return false;
        }
        if (dateFilter === "month" && lead.monthKey !== currentMonth) return false;
        if (dateFilter === "7d" || dateFilter === "30d") {
          const ms = Date.parse(lead.createdAt);
          const days = dateFilter === "7d" ? 7 : 30;
          if (Number.isFinite(ms) && nowMs - ms > days * 86400000) return false;
        }
        if (!q) return true;
        return (
          lead.contactName.toLowerCase().includes(q) ||
          lead.orgName.toLowerCase().includes(q) ||
          lead.refCode.toLowerCase().includes(q) ||
          lead.problemDescription.toLowerCase().includes(q) ||
          lead.sector.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === "priority") return b.analysis.priorityScore - a.analysis.priorityScore;
        if (sortBy === "problems") return b.analysis.totalProblemsCount - a.analysis.totalProblemsCount;
        return b.lead.createdAt.localeCompare(a.lead.createdAt);
      });
  }, [
    analyzedLeads,
    searchQuery,
    statusFilter,
    priorityFilter,
    sectorFilter,
    packageFilter,
    requestTypeFilter,
    domainFilter,
    dateFilter,
    sortBy
  ]);

  const openedLead = selectedLeadId ? leads.find((l) => l.id === selectedLeadId) : null;

  if (openedLead) {
    return (
      <ClientDiagnosticReportView
        lead={openedLead}
        allUsers={users}
        activeUser={activeUser}
        scoringWeights={scoringWeights}
        onBack={() => onSelectLeadId(null)}
        onUpdateDiagnostic={onUpdateLeadDiagnostic}
        onConvertToClient={onConvertLeadToClient}
        onCreateProposal={onCreateProposalFromDiagnostic}
      />
    );
  }

  const kpiCards: Array<{
    id: string;
    label: string;
    value: number;
    icon: React.ComponentType<{ className?: string }>;
    cls: string;
    filterVal: "all" | "new" | DiagnosticReviewStatus;
  }> = [
    { id: "k-total", label: "إجمالي طلبات الاستشارات", value: kpis.total, icon: ClipboardList, cls: "border-emerald-200 text-emerald-800 bg-emerald-50/40", filterVal: "all" },
    { id: "k-new", label: "الطلبات الجديدة", value: kpis.newRequests, icon: Inbox, cls: "border-sky-200 text-sky-800 bg-sky-50/40", filterVal: "new" },
    { id: "k-unrev", label: "لم تتم دراستها", value: kpis.unreviewed, icon: FileSearch, cls: "border-amber-200 text-amber-800 bg-amber-50/50", filterVal: "unreviewed" },
    { id: "k-anl", label: "قيد التحليل", value: kpis.analyzing, icon: Activity, cls: "border-cyan-200 text-cyan-800 bg-cyan-50/40", filterVal: "analyzing" },
    { id: "k-cnt", label: "تم التواصل مع أصحابها", value: kpis.contacted, icon: PhoneCall, cls: "border-indigo-200 text-indigo-800 bg-indigo-50/40", filterVal: "contacted" },
    { id: "k-prp", label: "تم تحويلها لعروض أسعار", value: kpis.proposalSent, icon: FileText, cls: "border-blue-200 text-blue-800 bg-blue-50/40", filterVal: "proposal_sent" },
    { id: "k-cnv", label: "عملاء فعليون", value: kpis.converted, icon: UserCheck, cls: "border-emerald-300 text-emerald-900 bg-emerald-50/70", filterVal: "converted" },
    { id: "k-cls", label: "مغلقة أو غير مكتملة", value: kpis.closedIncomplete, icon: XCircle, cls: "border-rose-200 text-rose-800 bg-rose-50/40", filterVal: "closed_incomplete" }
  ];

  return (
    <div className="space-y-4 text-right" dir="rtl">
      {/* Executive Header */}
      <div className="bg-white rounded-2xl border border-emerald-200/90 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <BrainCircuit className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-black text-slate-900">مركز تحليل وتشخيص العملاء</h2>
              <p className="text-xs font-semibold text-slate-500">
                تحويل كافة مدخلات العملاء إلى تقارير تشخيصية متكاملة وخريطة مخاطر وتوصيات قبل الاتصال بالعميل
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setWeightsDraft(scoringWeights);
              setShowWeightsPanel((v) => !v);
            }}
            className="h-9 px-3 rounded-xl text-xs font-bold border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 cursor-pointer gap-1.5"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>ضبط معايير الأولوية</span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={onSyncPortalRequests}
            className="h-9 px-3.5 rounded-xl text-xs font-black bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>مزامنة طلبات البوابة</span>
          </Button>
        </div>
      </div>

      {/* Adjustable Scoring Weights Panel */}
      {showWeightsPanel && (
        <div className="bg-sky-50/70 rounded-2xl border border-sky-200 p-4 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="text-xs font-black text-sky-950">تعديل أوزان معايير أولوية التواصل (تصنيف تشغيلي فقط)</h4>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setWeightsDraft(DEFAULT_PRIORITY_SCORING_WEIGHTS)}
                className="h-7 text-[11px] font-bold"
              >
                الافتراضي
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  onSaveScoringWeights(weightsDraft);
                  setShowWeightsPanel(false);
                  toast.success("تم حفظ معايير أولوية المتابعة وإعادة التقييم ✓");
                }}
                className="h-7 text-[11px] font-black bg-emerald-700 text-white"
              >
                حفظ وتطبيق
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {WEIGHT_LABELS.map((item) => (
              <div key={item.key} className="bg-white rounded-xl border border-sky-200/80 p-3 space-y-1.5">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>{item.label}</span>
                  <span className="font-mono text-sky-700">{weightsDraft[item.key]}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={weightsDraft[item.key]}
                  onChange={(e) =>
                    setWeightsDraft((prev) => ({
                      ...prev,
                      [item.key]: Number(e.target.value)
                    }))
                  }
                  className="w-full accent-emerald-600"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8 KPI Status Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {kpiCards.map((card) => {
          const IconComp = card.icon;
          const isActive = statusFilter === card.filterVal;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setStatusFilter(card.filterVal)}
              className={cn(
                "rounded-2xl border p-3.5 text-right transition-all cursor-pointer flex items-center justify-between gap-2",
                card.cls,
                isActive && "ring-2 ring-emerald-500 shadow-sm"
              )}
            >
              <div>
                <div className="text-[11px] font-bold opacity-85">{card.label}</div>
                <div className="text-2xl font-black tabular-nums mt-0.5">{card.value}</div>
              </div>
              <IconComp className="w-6 h-6 opacity-70 shrink-0" />
            </button>
          );
        })}
      </div>

      {/* Search & Multi-Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="relative md:col-span-2 lg:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث بالاسم، المنشأة، المرجع، أو نص المشكلة..."
              className="pr-9 h-9 text-xs rounded-xl"
            />
          </div>
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            aria-label="تصفية حسب النشاط"
            className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-800"
          >
            <option value="all">كل الأنشطة والقطاعات</option>
            {uniqueSectors.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value as "all" | DiagnosticDomainId)}
            aria-label="تصفية حسب تصنيف المشكلة"
            className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-800"
          >
            <option value="all">كل تصنيفات المشكلات</option>
            {(Object.keys(DIAGNOSTIC_DOMAIN_META) as DiagnosticDomainId[]).map((dk) => (
              <option key={dk} value={dk}>{DIAGNOSTIC_DOMAIN_META[dk].label}</option>
            ))}
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as "all" | FollowUpPriorityLevel)}
            aria-label="تصفية حسب أولوية التواصل"
            className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-800"
          >
            <option value="all">كل درجات الأولوية</option>
            {(Object.keys(FOLLOW_UP_PRIORITY_META) as FollowUpPriorityLevel[]).map((pk) => (
              <option key={pk} value={pk}>{FOLLOW_UP_PRIORITY_META[pk].label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={requestTypeFilter}
              onChange={(e) => setRequestTypeFilter(e.target.value as "all" | "call_booking" | "intake_form")}
              aria-label="تصفية حسب نوع الطلب"
              className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-bold"
            >
              <option value="all">كل أنواع الطلبات</option>
              <option value="call_booking">طلبات اتصال ومكالمات</option>
              <option value="intake_form">نماذج احتياج</option>
            </select>
            <select
              value={packageFilter}
              onChange={(e) => setPackageFilter(e.target.value)}
              aria-label="تصفية حسب الباقة"
              className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-bold"
            >
              <option value="all">كل الباقات</option>
              {uniquePackages.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value as "all" | "7d" | "30d" | "month")}
              aria-label="تصفية حسب تاريخ الطلب"
              className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-bold"
            >
              <option value="all">كل التواريخ</option>
              <option value="7d">آخر 7 أيام</option>
              <option value="30d">آخر 30 يوماً</option>
              <option value="month">هذا الشهر</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-500">ترتيب حسب:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "priority" | "date" | "problems")}
              aria-label="ترتيب الطلبات"
              className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-bold"
            >
              <option value="priority">درجة أولوية التواصل</option>
              <option value="date">الأحدث تاريخاً</option>
              <option value="problems">عدد المشكلات</option>
            </select>
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-black text-[11px]">
              {filteredItems.length} نتيجة
            </span>
          </div>
        </div>
      </div>

      {/* Diagnostic Requests Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-emerald-50/80 text-emerald-950 border-b border-emerald-200">
                <th className="p-3 text-right font-black">المرجع والتاريخ</th>
                <th className="p-3 text-right font-black">العميل والمنشأة</th>
                <th className="p-3 text-right font-black">الباقة / المشكلات</th>
                <th className="p-3 text-center font-black">اكتمال البيانات</th>
                <th className="p-3 text-center font-black">أولوية المتابعة</th>
                <th className="p-3 text-center font-black">حالة الدراسة</th>
                <th className="p-3 text-center font-black">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-sm font-bold text-slate-400">
                    لا توجد طلبات مطابقة لمعايير البحث والتصفية الحالية.
                  </td>
                </tr>
              ) : (
                filteredItems.map(({ lead, analysis, reviewStatus, effectivePriority }) => {
                  const pMeta = FOLLOW_UP_PRIORITY_META[effectivePriority];
                  const rMeta = DIAGNOSTIC_REVIEW_STATUS_META[reviewStatus];
                  const novelCount = analysis.manualProblems.filter((m) => m.isNewUnlisted).length;

                  return (
                    <tr key={lead.id} className="hover:bg-emerald-50/30 transition-colors">
                      <td className="p-3 align-top whitespace-nowrap">
                        <div className="font-mono font-black text-slate-800 whitespace-nowrap" dir="ltr">{lead.refCode}</div>
                        <div className="text-[11px] text-slate-500 font-semibold mt-0.5 whitespace-nowrap" dir="ltr">{lead.createdAt}</div>
                      </td>
                      <td className="p-3 align-top space-y-0.5">
                        <div className="font-black text-slate-900">{lead.orgName}</div>
                        <div className="text-[11px] text-slate-600 font-semibold">{lead.contactName} • {lead.sector}</div>
                        {lead.diagnosticRecord?.assignedTo && (
                          <div className="text-[10.5px] text-sky-700 font-bold">المسؤول: {lead.diagnosticRecord.assignedTo}</div>
                        )}
                      </td>
                      <td className="p-3 align-top space-y-1">
                        <div className="flex items-center gap-1 flex-wrap">
                          {(lead.requestType === "call_booking" ||
                            lead.source === "حجز مكالمة عبر البوابة") && (
                            <span className="inline-block px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-900 border border-cyan-300 text-[10.5px] font-black">
                              طلب مكالمة
                            </span>
                          )}
                          {lead.clientJourney && lead.clientJourney.totalEventsCount > 0 && (
                            <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10.5px] font-black">
                              العين الكاشفة: {lead.clientJourney.totalEventsCount}
                            </span>
                          )}
                        </div>
                        {lead.selectedPackage && (
                          <span className="inline-block px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10.5px] font-bold">
                            {lead.selectedPackage}
                          </span>
                        )}
                        <div className="text-[11px] font-bold text-slate-700">
                          {lead.requestedServiceLabels.length} خدمة • {analysis.selectedCount} مختارة • {analysis.manualCount} يدوية
                        </div>
                        {lead.preferredAppointment && (
                          <div className="text-[10.5px] font-bold text-amber-800">
                            الموعد: {lead.preferredAppointment}
                          </div>
                        )}
                        {novelCount > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-amber-900 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                            <Sparkles className="w-2.5 h-2.5" /> {novelCount} جديدة
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center align-middle">
                        <div className="font-black text-slate-800 tabular-nums">{analysis.dataCompletenessPct}%</div>
                        <div className="w-16 h-1.5 mx-auto rounded-full bg-slate-200 mt-1 overflow-hidden">
                          <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${analysis.dataCompletenessPct}%` }} />
                        </div>
                      </td>
                      <td className="p-3 text-center align-middle">
                        <Badge variant="outline" className={cn("text-[10.5px] font-black whitespace-nowrap", pMeta.badgeClass)}>
                          {pMeta.label}
                        </Badge>
                        <div className="text-[10px] font-mono font-bold text-slate-500 mt-0.5">{analysis.priorityScore}/100</div>
                      </td>
                      <td className="p-3 text-center align-middle">
                        <Badge variant="outline" className={cn("text-[10.5px] font-bold whitespace-nowrap", rMeta.badgeClass)}>
                          {rMeta.label}
                        </Badge>
                      </td>
                      <td className="p-3 text-center align-middle">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => onSelectLeadId(lead.id)}
                          className="h-8 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-black cursor-pointer whitespace-nowrap gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>فتح التقرير التشخيصي</span>
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-center font-semibold text-slate-500">
        تنبيه: تصنيف أولوية التواصل أداة تشغيلية لترتيب المتابعة فقط، ولا يُعد تقييماً ائتمانياً أو حكماً على جودة العميل أو قدرته المالية.
      </p>
    </div>
  );
}
