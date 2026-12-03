// src/components/internal-audit/admin-console/AdminReportsGovernanceViews.tsx
// =========================================================================
// شاشات التقارير والتحليلات، المستخدمون والصلاحيات والتدقيق، والإعدادات والأتمتة والنسخ
// =========================================================================

import React, { useMemo, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Copy,
  DatabaseBackup,
  Download,
  FileSpreadsheet,
  RotateCcw,
  Save,
  Search,
  Shield,
  SlidersHorizontal,
  Upload,
  UserPlus,
  Users
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  AdminConsoleSettings,
  AdminUser,
  AuditLogEntry,
  ExecutiveMetrics,
  KhutaAdminCrmState,
  PROPOSAL_STATUS_META
} from "@/data/khutaAdminCrmStore";
import {
  CurrencyCode,
  calculateProposalTotals,
  formatMoney
} from "@/lib/generateTechnicalFinancialProposal";

// =========================================================================
// 1. التقارير والتحليلات (Tab 6)
// =========================================================================
interface AdminReportsAnalyticsViewProps {
  state: KhutaAdminCrmState;
  metrics: ExecutiveMetrics;
}

export function AdminReportsAnalyticsView({
  state,
  metrics
}: AdminReportsAnalyticsViewProps) {
  const sectorDistribution = useMemo(() => {
    const map = new Map<string, number>();
    state.leads.forEach((l) => {
      map.set(l.sector, (map.get(l.sector) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [state.leads]);

  const handleExportCsv = () => {
    const headers = [
      "رقم العرض",
      "النسخة",
      "العميل",
      "المسؤول",
      "الحالة",
      "رقم العقد",
      "تاريخ الإصدار",
      "الإجمالي قبل الضريبة",
      "الضريبة",
      "الإجمالي شامل الضريبة"
    ];
    const rows = state.proposals.map((p) => {
      const totals = calculateProposalTotals(p.proposalData);
      return [
        p.proposalRef,
        `v${p.version}`,
        `"${(p.clientOrg || "").replace(/"/g, '""')}"`,
        `"${(p.clientContact || "").replace(/"/g, '""')}"`,
        PROPOSAL_STATUS_META[p.status].label,
        p.contractCode || "-",
        p.createdAt,
        totals.taxableAmount.toFixed(2),
        totals.vatAmount.toFixed(2),
        totals.grandTotal.toFixed(2)
      ].join(",");
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `khuta-proposals-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تصدير تقرير العروض والتعاقدات (CSV / Excel) بنجاح ✓");
  };

  return (
    <div className="space-y-4" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-900">
            التقارير والتحليلات التنفيذية
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold">
            تحليل قمع المبيعات، الأداء المالي للعروض المعتمدة، وتوزيع الطلبات حسب القطاعات والمصادر
          </p>
        </div>
        <Button
          type="button"
          onClick={handleExportCsv}
          className="h-9 px-4 rounded-xl text-xs font-black bg-[#0F766E] hover:bg-[#0D5F59] text-white gap-1.5 cursor-pointer shrink-0"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>تصدير التقرير (Excel / CSV)</span>
        </Button>
      </div>

      {/* Funnel summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500">1. إجمالي الفرص الواردة</span>
          <div className="text-2xl font-black text-slate-900 tabular-nums">
            {metrics.totalLeads}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500">2. عملاء تم تأهيلهم والتواصل</span>
          <div className="text-2xl font-black text-[#0C457D] tabular-nums">
            {metrics.contactedCount} ({metrics.contactRatePct}%)
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500">3. عروض مرسلة ومعتمدة</span>
          <div className="text-2xl font-black text-sky-700 tabular-nums">
            {metrics.sentOrNegotiationProposalsCount + metrics.acceptedProposalsCount}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500">4. عقود معتمدة فعلياً</span>
          <div className="text-2xl font-black text-[#0F766E] tabular-nums">
            {metrics.acceptedProposalsCount} ({metrics.proposalAcceptanceRatePct}%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sector Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
          <h3 className="text-base font-black text-slate-900">
            توزيع الطلبات حسب القطاع
          </h3>
          <div className="space-y-2.5">
            {sectorDistribution.map(([sector, count]) => {
              const pct =
                metrics.totalLeads > 0 ? Math.round((count / metrics.totalLeads) * 100) : 0;
              return (
                <div key={sector} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>{sector}</span>
                    <span className="tabular-nums">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0C457D]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Financial Proposals Table */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
          <h3 className="text-base font-black text-slate-900">
            ملخص المحفظة المالية للعروض
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold">
                  <th className="py-2 pl-2">المرجع</th>
                  <th className="py-2 pl-2">العميل</th>
                  <th className="py-2 pl-2">الحالة</th>
                  <th className="py-2">القيمة شامل الضريبة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.proposals.map((prp) => {
                  const totals = calculateProposalTotals(prp.proposalData);
                  const meta = PROPOSAL_STATUS_META[prp.status];
                  return (
                    <tr key={prp.id} className="font-semibold text-slate-800">
                      <td className="py-2.5 pl-2 font-mono text-[11px] font-black text-[#0C457D]">
                        {prp.proposalRef}
                      </td>
                      <td className="py-2.5 pl-2 truncate max-w-[150px]">
                        {prp.clientOrg || "-"}
                      </td>
                      <td className="py-2.5 pl-2">
                        <Badge
                          variant="outline"
                          className={cn("text-[10px] font-bold", meta.badgeClass)}
                        >
                          {meta.label}
                        </Badge>
                      </td>
                      <td className="py-2.5 font-black tabular-nums text-slate-900">
                        {formatMoney(totals.grandTotal, prp.proposalData.currency)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 2. المستخدمون والصلاحيات والتدقيق (Tab 7)
// =========================================================================
interface AdminUsersAuditViewProps {
  users: AdminUser[];
  auditLogs: AuditLogEntry[];
  onAddUser: (user: Omit<AdminUser, "id" | "lastActiveAt">) => void;
  onToggleUserActive: (userId: string) => void;
}

const ROLE_LABELS: Record<AdminUser["roleLevel"], string> = {
  admin: "مدير النظام (صلاحيات كاملة)",
  senior_consultant: "مستشار أول (إعداد واعتماد فني)",
  business_dev: "تطوير الأعمال (عروض وتعاقدات)",
  coordinator: "منسق طلبات (CRM ومتابعة)"
};

export function AdminUsersAuditView({
  users,
  auditLogs,
  onAddUser,
  onToggleUserActive
}: AdminUsersAuditViewProps) {
  const [auditSearch, setAuditSearch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [roleLevel, setRoleLevel] = useState<AdminUser["roleLevel"]>("coordinator");

  const filteredLogs = useMemo(() => {
    const q = auditSearch.trim().toLowerCase();
    if (!q) return auditLogs;
    return auditLogs.filter(
      (log) =>
        log.actionTitle.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        log.actorName.toLowerCase().includes(q)
    );
  }, [auditLogs, auditSearch]);

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("يرجى إدخال اسم المستخدم والبريد الإلكتروني.");
      return;
    }
    onAddUser({
      name: name.trim(),
      email: email.trim(),
      roleTitle: roleTitle.trim() || ROLE_LABELS[roleLevel],
      roleLevel,
      active: true
    });
    setName("");
    setEmail("");
    setRoleTitle("");
  };

  return (
    <div className="space-y-5" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-1">
        <h2 className="text-xl font-black text-slate-900">
          المستخدمون والصلاحيات وسجل التدقيق
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-semibold">
          إدارة فريق العمل الاستشاري وصلاحيات الوصول، مع تتبع زمني كامل لكافة العمليات في المنظومة
        </p>
      </div>

      {/* Team Members + Add User */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#0C457D]" />
            <h3 className="text-base font-black text-slate-900">
              فريق العمل والصلاحيات ({users.length})
            </h3>
          </div>

          <div className="space-y-2.5">
            {users.map((usr) => (
              <div
                key={usr.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-black text-slate-900">{usr.name}</span>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-bold bg-white border-slate-200 text-slate-700"
                    >
                      {ROLE_LABELS[usr.roleLevel]}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500 font-semibold">
                    {usr.roleTitle} • <span dir="ltr">{usr.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400" dir="ltr">
                    {usr.lastActiveAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleUserActive(usr.id)}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer",
                      usr.active
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-500 border-slate-200"
                    )}
                  >
                    {usr.active ? "نشط" : "معطّل"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add user form */}
        <form
          onSubmit={handleCreateUser}
          className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-[#0F766E]" />
            <h3 className="text-base font-black text-slate-900">إضافة عضو فريق</h3>
          </div>
          <div className="space-y-2.5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">الاسم الكامل *</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: أ. ريم الدوسري"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">البريد المهني *</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="r.aldosari@khuta.sa"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">المسمى الوظيفي</label>
              <Input
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="مستشار حوكمة ومخاطر"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">مستوى الصلاحية</label>
              <select
                value={roleLevel}
                onChange={(e) => setRoleLevel(e.target.value as AdminUser["roleLevel"])}
                className="w-full h-9 rounded-md border border-slate-200 px-2.5 text-xs font-semibold bg-white"
              >
                <option value="admin">{ROLE_LABELS.admin}</option>
                <option value="senior_consultant">{ROLE_LABELS.senior_consultant}</option>
                <option value="business_dev">{ROLE_LABELS.business_dev}</option>
                <option value="coordinator">{ROLE_LABELS.coordinator}</option>
              </select>
            </div>
            <Button
              type="submit"
              className="w-full h-9 rounded-xl text-xs font-black bg-[#0C457D] text-white cursor-pointer"
            >
              إضافة المستخدم
            </Button>
          </div>
        </form>
      </div>

      {/* Full Audit Log */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#0C457D]" />
            <h3 className="text-base font-black text-slate-900">
              سجل العمليات والتدقيق الكامل ({filteredLogs.length})
            </h3>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <Input
              value={auditSearch}
              onChange={(e) => setAuditSearch(e.target.value)}
              placeholder="بحث في سجل التدقيق..."
              className="pr-9 h-9 text-xs rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-2">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-0.5">
                <div className="text-xs sm:text-sm font-black text-slate-900">
                  {log.actionTitle}
                </div>
                <div className="text-xs font-semibold text-slate-600">{log.details}</div>
              </div>
              <div className="flex items-center gap-3 text-[11px] shrink-0">
                <span className="font-bold text-[#0C457D]">{log.actorName}</span>
                <span className="font-mono text-slate-400" dir="ltr">
                  {log.timestamp}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 3. الإعدادات والأتمتة والنسخ (Tab 8)
// =========================================================================
interface AdminSettingsBackupViewProps {
  settings: AdminConsoleSettings;
  fullState: KhutaAdminCrmState;
  onSaveSettings: (next: AdminConsoleSettings) => void;
  onRestoreBackup: (imported: KhutaAdminCrmState) => void;
  onResetToDefaults: () => void;
}

export function AdminSettingsBackupView({
  settings,
  fullState,
  onSaveSettings,
  onRestoreBackup,
  onResetToDefaults
}: AdminSettingsBackupViewProps) {
  const [draft, setDraft] = useState<AdminConsoleSettings>(settings);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(draft);
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(fullState, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `khuta-admin-crm-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تنزيل النسخة الاحتياطية الكاملة (JSON) بنجاح ✓");
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as KhutaAdminCrmState;
      if (!parsed || !Array.isArray(parsed.leads) || !Array.isArray(parsed.proposals)) {
        toast.error("صيغة ملف النسخة الاحتياطية غير صالحة.");
        return;
      }
      onRestoreBackup(parsed);
    } catch {
      toast.error("تعذر قراءة ملف النسخة الاحتياطية.");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-5" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-1">
        <h2 className="text-xl font-black text-slate-900">
          الإعدادات والأتمتة والنسخ الاحتياطي
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-semibold">
          ضبط الإعدادات المالية الافتراضية للعروض، قوالب رسائل المتابعة، وخيارات الأتمتة والنسخ الاحتياطي
        </p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Default Proposal Settings */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#0C457D]" />
            <h3 className="text-base font-black text-slate-900">
              إعدادات العروض والتواصل الافتراضية
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">العملة الافتراضية</label>
              <select
                value={draft.defaultCurrency}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    defaultCurrency: e.target.value as CurrencyCode
                  }))
                }
                className="w-full h-9 rounded-md border border-slate-200 px-2.5 text-xs font-bold bg-white"
              >
                <option value="SAR">ريال سعودي (SAR)</option>
                <option value="AED">درهم إماراتي (AED)</option>
                <option value="USD">دولار أمريكي (USD)</option>
                <option value="EGP">جنيه مصري (EGP)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">ضريبة القيمة المضافة %</label>
              <Input
                type="number"
                value={draft.defaultVatRate}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    defaultVatRate: Number(e.target.value) || 0
                  }))
                }
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">صلاحية العرض (أيام)</label>
              <Input
                type="number"
                value={draft.defaultValidDays}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    defaultValidDays: Number(e.target.value) || 14
                  }))
                }
                className="h-9 text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">شروط الدفع الافتراضية</label>
            <Input
              value={draft.defaultPaymentTerms}
              onChange={(e) =>
                setDraft((p) => ({ ...p, defaultPaymentTerms: e.target.value }))
              }
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">الملاحظات الافتراضية بالعرض</label>
            <Input
              value={draft.defaultAdditionalNotes}
              onChange={(e) =>
                setDraft((p) => ({ ...p, defaultAdditionalNotes: e.target.value }))
              }
              className="h-9 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">واتساب المراسلات الرسمي</label>
              <Input
                value={draft.officialWhatsapp}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, officialWhatsapp: e.target.value }))
                }
                className="h-9 text-xs"
                dir="ltr"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">بريد العروض الرسمي</label>
              <Input
                value={draft.officialEmail}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, officialEmail: e.target.value }))
                }
                className="h-9 text-xs"
                dir="ltr"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="h-9 px-4 rounded-xl text-xs font-black bg-[#0C457D] text-white gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>حفظ الإعدادات</span>
          </Button>
        </div>

        {/* Automation & Templates & Backup */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#0F766E]" />
              <h3 className="text-base font-black text-slate-900">
                قواعد الأتمتة وقوالب المتابعة
              </h3>
            </div>

            <div className="space-y-2 text-xs font-bold text-slate-800">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
                <span>استيراد طلبات نموذج «أخبرنا باحتياج منشأتك» تلقائياً إلى CRM</span>
                <input
                  type="checkbox"
                  checked={draft.autoMergePortalRequests}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, autoMergePortalRequests: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#0F766E]"
                />
              </label>
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
                <span>تسجيل كافة تغييرات الحالة والإصدارات في سجل التدقيق تلقائياً</span>
                <input
                  type="checkbox"
                  checked={draft.autoLogAuditEvents}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, autoLogAuditEvents: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#0F766E]"
                />
              </label>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">
                  قالب رسالة المتابعة السريعة (واتساب)
                </label>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(draft.followUpWhatsappTemplate);
                    toast.success("تم نسخ قالب رسالة المتابعة ✓");
                  }}
                  className="text-[11px] font-bold text-[#0C457D] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  نسخ القالب
                </button>
              </div>
              <textarea
                rows={2}
                value={draft.followUpWhatsappTemplate}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, followUpWhatsappTemplate: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs leading-relaxed"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <DatabaseBackup className="w-4 h-4 text-[#0C457D]" />
              <h3 className="text-base font-black text-slate-900">
                النسخ الاحتياطي واستعادة البيانات
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-semibold">
              صدّر نسخة كاملة من بيانات العملاء والعروض والأسعار وسجل العمليات، أو استعد نسخة سابقة في أي وقت.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                onClick={handleExportJson}
                className="h-9 px-3.5 rounded-xl text-xs font-black bg-[#0C457D] text-white gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تصدير نسخة احتياطية (JSON)</span>
              </Button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="h-9 px-3.5 rounded-xl text-xs font-bold border-slate-200 gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>استعادة من ملف JSON</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={onResetToDefaults}
                className="h-9 px-3.5 rounded-xl text-xs font-bold border-rose-200 text-rose-700 hover:bg-rose-50 gap-1.5 cursor-pointer mr-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة البيانات الافتراضية</span>
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
