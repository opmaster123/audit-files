// src/components/internal-audit/admin-console/AdminDashboardView.tsx
// =========================================================================
// لوحة المعلومات التنفيذية — مؤشرات الأداء التجاري والاستشاري الحية لنظام خُطى
// =========================================================================

import React from "react";
import {
  CheckCircle2,
  FileCheck2,
  FileEdit,
  FilePlus2,
  Handshake,
  Inbox,
  PhoneCall,
  PhoneOff,
  Send,
  Users,
  XCircle
} from "lucide-react";
import {
  Area,
  AreaChart,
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
import { cn } from "@/lib/utils";
import {
  AdminNavTabId,
  CrmLead,
  ExecutiveMetrics,
  KhutaAdminCrmState,
  LEAD_STATUS_META
} from "@/data/khutaAdminCrmStore";

interface AdminDashboardViewProps {
  state: KhutaAdminCrmState;
  metrics: ExecutiveMetrics;
  onNavigateTab: (tab: AdminNavTabId) => void;
  onCreateNewProposal: () => void;
  onOpenLeadInCrm: (lead: CrmLead) => void;
  onOpenLeadDiagnostic?: (lead: CrmLead) => void;
}

function formatExecutiveSar(amount: number): string {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export default function AdminDashboardView({
  state,
  metrics,
  onNavigateTab,
  onCreateNewProposal,
  onOpenLeadInCrm,
  onOpenLeadDiagnostic
}: AdminDashboardViewProps) {
  const kpiCards: Array<{
    id: string;
    label: string;
    value: number;
    icon: React.ComponentType<{ className?: string }>;
    iconBoxClass: string;
    targetTab: AdminNavTabId;
  }> = [
    {
      id: "kpi-total-leads",
      label: "إجمالي العملاء المحتملين",
      value: metrics.totalLeads,
      icon: Users,
      iconBoxClass: "bg-slate-100 text-slate-700",
      targetTab: "crm"
    },
    {
      id: "kpi-new-leads",
      label: "الطلبات الجديدة",
      value: metrics.newLeadsCount,
      icon: Inbox,
      iconBoxClass: "bg-sky-50 text-sky-600",
      targetTab: "crm"
    },
    {
      id: "kpi-not-contacted",
      label: "لم يتم التواصل معهم",
      value: metrics.notContactedCount,
      icon: PhoneOff,
      iconBoxClass: "bg-amber-50 text-amber-600",
      targetTab: "crm"
    },
    {
      id: "kpi-contacted",
      label: "تم التواصل معهم",
      value: metrics.contactedCount,
      icon: PhoneCall,
      iconBoxClass: "bg-indigo-50 text-indigo-600",
      targetTab: "crm"
    },
    {
      id: "kpi-draft-proposals",
      label: "العروض قيد الإعداد",
      value: metrics.draftProposalsCount,
      icon: FileEdit,
      iconBoxClass: "bg-slate-100 text-slate-600",
      targetTab: "proposals_registry"
    },
    {
      id: "kpi-sent-proposals",
      label: "العروض المرسلة / التفاوض",
      value: metrics.sentOrNegotiationProposalsCount,
      icon: Send,
      iconBoxClass: "bg-teal-50 text-teal-600",
      targetTab: "proposals_registry"
    },
    {
      id: "kpi-accepted-proposals",
      label: "العروض المقبولة",
      value: metrics.acceptedProposalsCount,
      icon: CheckCircle2,
      iconBoxClass: "bg-emerald-50 text-emerald-600",
      targetTab: "proposals_registry"
    },
    {
      id: "kpi-rejected-proposals",
      label: "العروض المرفوضة",
      value: metrics.rejectedProposalsCount,
      icon: XCircle,
      iconBoxClass: "bg-rose-50 text-rose-600",
      targetTab: "proposals_registry"
    }
  ];

  const recentLeads = state.leads.slice(0, 4);
  const recentAuditLogs = state.auditLogs.slice(0, 4);

  return (
    <div className="space-y-5" dir="rtl">
      {/* ================================================================= */}
      {/* 1. الترويسة العليا للوحة التنفيذية                               */}
      {/* ================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs">
        <div className="space-y-1 text-right">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            لوحة المعلومات التنفيذية
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold">
            مؤشرات الأداء التجاري والاستشاري الحية لنظام خُطى
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => onNavigateTab("diagnostics")}
            className="h-10 px-4 rounded-xl text-xs sm:text-sm font-black border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 cursor-pointer"
          >
            مركز تحليل وتشخيص العملاء
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => onNavigateTab("crm")}
            className="h-10 px-4 rounded-xl text-xs sm:text-sm font-bold border-slate-200 bg-white hover:bg-slate-50 text-slate-800 cursor-pointer"
          >
            إدارة الطلبات والعملاء
          </Button>
          <Button
            type="button"
            onClick={onCreateNewProposal}
            className="h-10 px-4 rounded-xl text-xs sm:text-sm font-black bg-[#0F766E] hover:bg-[#0D5F59] text-white shadow-sm cursor-pointer gap-1.5"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>عرض فني ومالي جديد</span>
          </Button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. شبكة الـ 8 بطاقات للمؤشرات العددية                             */}
      {/* ================================================================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {kpiCards.map((card) => {
          const IconComp = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigateTab(card.targetTab)}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs hover:shadow-md hover:border-sky-300 transition-all text-right cursor-pointer group flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
                    card.iconBoxClass
                  )}
                >
                  <IconComp className="w-4 h-4" />
                </div>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums leading-none">
                  {card.value}
                </span>
              </div>
              <div className="text-xs font-bold text-slate-600 group-hover:text-slate-900 truncate w-full">
                {card.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* 3. بطاقتا القيمة المالية العريضتان                                 */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* البطاقة الكحلية — إجمالي قيمة العروض الصادرة */}
        <div className="rounded-2xl bg-gradient-to-l from-[#0C3B66] via-[#0B3257] to-[#082542] text-white p-5 sm:p-6 shadow-md border border-[#1E4E79]/40 flex items-center justify-between gap-4">
          <div className="space-y-1.5 text-right">
            <p className="text-xs sm:text-sm font-bold text-sky-100/90">
              إجمالي قيمة العروض الصادرة (شامل الضريبة)
            </p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl sm:text-3xl font-black tracking-tight tabular-nums !text-white">
                {formatExecutiveSar(metrics.totalIssuedProposalsValue)}
              </span>
              <span className="text-xs font-bold text-sky-200">ر.س</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            <FileCheck2 className="w-6 h-6 text-sky-100" />
          </div>
        </div>

        {/* البطاقة الزمردية — إجمالي قيمة التعاقدات المعتمدة */}
        <div className="rounded-2xl bg-gradient-to-l from-[#0F8B6D] via-[#0C785E] to-[#095E4A] text-white p-5 sm:p-6 shadow-md border border-emerald-400/30 flex items-center justify-between gap-4">
          <div className="space-y-1.5 text-right">
            <p className="text-xs sm:text-sm font-bold text-emerald-100/90">
              إجمالي قيمة التعاقدات المعتمدة
            </p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl sm:text-3xl font-black tracking-tight tabular-nums !text-white">
                {formatExecutiveSar(metrics.totalContractedValue)}
              </span>
              <span className="text-xs font-bold text-emerald-100">ر.س</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <Handshake className="w-6 h-6 text-emerald-50" />
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 4. الرسمان البيانيان العلويان (الخدمات الأكثر طلباً + المنحنى الشهري) */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* الخدمات الأكثر طلباً */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900">
              الخدمات الأكثر طلباً
            </h3>
            <span className="text-[11px] font-bold text-slate-400">
              حسب طلبات العملاء الواردة
            </span>
          </div>
          <div className="w-full h-[250px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={metrics.topServicesChartData}
                margin={{ top: 10, right: 16, left: -12, bottom: 48 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#475569", fontSize: 11, fontWeight: 700 }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={60}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#64748B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [`${value} طلب`, "عدد الطلبات"]}
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#CBD5E1",
                    fontSize: "12px",
                    direction: "rtl",
                    textAlign: "right"
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="#0C457D"
                  radius={[6, 6, 0, 0]}
                  barSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* الطلبات وقيمة التعاقدات حسب الشهر */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-base font-black text-slate-900">
              الطلبات وقيمة التعاقدات حسب الشهر
            </h3>
            <div className="flex items-center gap-4 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="w-3.5 h-2 rounded-xs bg-[#0F766E] inline-block" />
                التعاقدات (ألف ر.س)
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="w-3.5 h-2 rounded-xs bg-[#0C457D] inline-block" />
                الطلبات الشهرية
              </span>
            </div>
          </div>
          <div className="w-full h-[250px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={metrics.monthlyChartData}
                margin={{ top: 10, right: 16, left: -12, bottom: 20 }}
              >
                <defs>
                  <linearGradient id="khutaContractedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F766E" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#0F766E" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="khutaRequestsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0C457D" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#0C457D" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#475569", fontSize: 11, fontWeight: 700 }}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#CBD5E1",
                    fontSize: "12px",
                    direction: "rtl",
                    textAlign: "right"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="contractedThousands"
                  name="التعاقدات (ألف ر.س)"
                  stroke="#0F766E"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#khutaContractedFill)"
                  dot={{ r: 3.5, fill: "#0F766E", strokeWidth: 0 }}
                />
                <Area
                  type="monotone"
                  dataKey="requestsCount"
                  name="الطلبات الشهرية"
                  stroke="#0C457D"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#khutaRequestsFill)"
                  dot={{ r: 3, fill: "#0C457D", strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 5. التحليلات السفلية (مصدر الوصول + مؤشرات التحويل والقبول)        */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* العملاء حسب مصدر الوصول */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-base font-black text-slate-900">
              العملاء حسب مصدر الوصول
            </h3>
            <div className="flex items-center gap-4 text-[11px] font-bold flex-wrap">
              {metrics.sourceDonutData.map((entry) => (
                <span key={entry.name} className="inline-flex items-center gap-1.5 text-slate-700">
                  <span
                    className="w-3.5 h-2.5 rounded-xs inline-block"
                    style={{ backgroundColor: entry.color }}
                  />
                  {entry.name} ({entry.value})
                </span>
              ))}
            </div>
          </div>
          <div className="w-full h-[220px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={metrics.sourceDonutData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={86}
                  paddingAngle={2}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                >
                  {metrics.sourceDonutData.map((entry, idx) => (
                    <Cell key={`src-cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [`${value} عميل`, name]}
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#CBD5E1",
                    fontSize: "12px",
                    direction: "rtl",
                    textAlign: "right"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* مؤشرات التحويل والقبول */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between gap-4">
          <h3 className="text-base font-black text-slate-900">
            مؤشرات التحويل والقبول
          </h3>

          <div className="space-y-5 my-auto">
            {/* معدل التواصل */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className="text-slate-800">معدل التواصل مع العملاء</span>
                <span className="text-slate-900 font-black tabular-nums">
                  {metrics.contactRatePct}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0C457D] transition-all duration-500"
                  style={{ width: `${metrics.contactRatePct}%` }}
                />
              </div>
            </div>

            {/* معدل تحويل الطلبات إلى عروض */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className="text-slate-800">معدل تحويل الطلبات إلى عروض</span>
                <span className="text-slate-900 font-black tabular-nums">
                  {metrics.leadToProposalRatePct}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all duration-500"
                  style={{ width: `${metrics.leadToProposalRatePct}%` }}
                />
              </div>
            </div>

            {/* معدل قبول العروض */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                <span className="text-slate-800">معدل قبول العروض</span>
                <span className="text-slate-900 font-black tabular-nums">
                  {metrics.proposalAcceptanceRatePct}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F766E] transition-all duration-500"
                  style={{ width: `${metrics.proposalAcceptanceRatePct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="text-[11px] font-semibold text-slate-400 border-t border-slate-100 pt-2.5">
            تُحتسب النسب تلقائياً من واقع العملاء المحتملين وسجل العروض الصادرة والمعتمدة.
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 6. آخر طلبات الاستشارة + آخر الأنشطة وسجل العمليات               */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* آخر طلبات الاستشارة */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900">
              آخر طلبات الاستشارة
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("crm")}
              className="text-xs font-bold text-[#0C457D] hover:underline cursor-pointer"
            >
              عرض الكل
            </button>
          </div>

          <div className="space-y-2.5">
            {recentLeads.map((lead) => {
              const statusMeta = LEAD_STATUS_META[lead.status] || LEAD_STATUS_META.new;
              const isCallReq =
                lead.requestType === "call_booking" || lead.source === "حجز مكالمة عبر البوابة";
              const clicksCount = lead.clientJourney?.totalEventsCount || 0;
              return (
                <div
                  key={lead.id}
                  className="w-full rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-sky-50/40 hover:border-sky-300 px-3.5 py-3 space-y-2 text-right transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenLeadInCrm(lead)}
                      className="min-w-0 space-y-0.5 text-right cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-black text-slate-900 truncate">
                          {lead.orgName}
                        </span>
                        {isCallReq && (
                          <span className="px-1.5 py-0.5 rounded-md bg-cyan-100 text-cyan-950 border border-cyan-300 text-[10px] font-black">
                            طلب مكالمة
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500 truncate">
                        {lead.refCode} • {lead.contactName}
                        {lead.preferredAppointment ? ` • ${lead.preferredAppointment}` : ""}
                      </div>
                    </button>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[11px] font-bold px-2.5 py-0.5 rounded-lg shrink-0",
                        statusMeta.badgeClass
                      )}
                    >
                      {statusMeta.label}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between gap-2 flex-wrap pt-1.5 border-t border-slate-200/60 text-[11px]">
                    <div className="flex items-center gap-2 font-bold text-slate-600 flex-wrap">
                      <span>{lead.requestedServiceLabels.length} خدمة مطلوبة</span>
                      {clicksCount > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-black">
                          العين الكاشفة: {clicksCount} تفاعل
                        </span>
                      )}
                    </div>
                    {onOpenLeadDiagnostic && (
                      <button
                        type="button"
                        onClick={() => onOpenLeadDiagnostic(lead)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-black text-[10.5px] cursor-pointer transition-colors"
                      >
                        دراسة الحالة قبل الاتصال
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* آخر الأنشطة وسجل العمليات */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900">
              آخر الأنشطة وسجل العمليات
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("users_audit")}
              className="text-xs font-bold text-[#0C457D] hover:underline cursor-pointer"
            >
              سجل التدقيق الكامل
            </button>
          </div>

          <div className="space-y-2.5">
            {recentAuditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-2.5 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-black text-slate-900">
                    {log.actionTitle}
                  </span>
                  <span
                    className="text-[11px] font-mono text-slate-400 shrink-0"
                    dir="ltr"
                  >
                    {log.timestamp}
                  </span>
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-600 flex items-center justify-between gap-2 flex-wrap">
                  <span>{log.details}</span>
                  <span className="text-[#0C457D] font-bold">
                    — {log.actorName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
