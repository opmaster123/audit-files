// src/components/internal-audit/KhutaProposalAdminConsole.tsx
// =========================================================================
// منظومة خُطى الإدارية التنفيذية لإدارة الاستشارات والعروض الفنية والمالية (8 وحدات)
// القائمة الإدارية الجانبية + لوحة المعلومات + CRM + مكتبة الأسعار + المحرر + سجل العروض + التقارير + التدقيق + الإعدادات
// =========================================================================

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  FileEdit,
  FileText,
  Layers,
  PieChart as PieChartIcon,
  ShieldCheck,
  SlidersHorizontal,
  UserCog
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  AdminNavTabId,
  CrmLead,
  KhutaAdminCrmState,
  LeadStatus,
  ProposalRecord,
  ProposalRecordStatus,
  ServicePricingItem,
  buildProposalDataFromLead,
  computeExecutiveMetrics,
  createInitialAdminCrmState,
  loadAdminCrmState,
  mergePortalRequestsIntoState,
  nowTimestampString,
  saveAdminCrmState
} from "@/data/khutaAdminCrmStore";
import {
  ProposalData,
  ProposalLineItem
} from "@/lib/generateTechnicalFinancialProposal";
import AdminDashboardView from "./admin-console/AdminDashboardView";
import {
  AdminCrmLeadsView,
  AdminProposalsRegistryView,
  AdminServicePricingView
} from "./admin-console/AdminCrmAndProposalsViews";
import {
  AdminReportsAnalyticsView,
  AdminSettingsBackupView,
  AdminUsersAuditView
} from "./admin-console/AdminReportsGovernanceViews";
import TechnicalFinancialProposalBuilder from "./TechnicalFinancialProposalBuilder";

interface KhutaProposalAdminConsoleProps {
  onReturnToAll?: () => void;
  className?: string;
}

const ADMIN_NAV_ITEMS: Array<{
  id: AdminNavTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "dashboard", label: "لوحة المعلومات الرئيسية", icon: PieChartIcon },
  { id: "crm", label: "إدارة العملاء المحتملين CRM", icon: UserCog },
  { id: "services_pricing", label: "الخدمات ومكتبة الأسعار", icon: Layers },
  { id: "proposal_builder", label: "إعداد العرض الفني والمالي", icon: FileEdit },
  { id: "proposals_registry", label: "سجل العروض ومتابعتها", icon: FileText },
  { id: "reports", label: "التقارير والتحليلات", icon: BarChart3 },
  { id: "users_audit", label: "المستخدمون والصلاحيات والتدقيق", icon: ShieldCheck },
  { id: "settings", label: "الإعدادات والأتمتة والنسخ", icon: SlidersHorizontal }
];

export default function KhutaProposalAdminConsole({
  onReturnToAll,
  className
}: KhutaProposalAdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<AdminNavTabId>("dashboard");
  const [crmState, setCrmState] = useState<KhutaAdminCrmState>(() => loadAdminCrmState());
  const [highlightedLeadId, setHighlightedLeadId] = useState<string | null>(null);

  // Builder bridge state
  const [externalProposal, setExternalProposal] = useState<ProposalData | null>(null);
  const [externalLoadKey, setExternalLoadKey] = useState<number>(0);
  const [activeRecordMeta, setActiveRecordMeta] = useState<{
    recordId?: string;
    leadId?: string;
    version?: number;
    status?: ProposalRecordStatus;
  } | null>(null);
  const [pendingServiceToAdd, setPendingServiceToAdd] = useState<{
    key: number;
    item: Omit<ProposalLineItem, "id">;
  } | null>(null);

  const metrics = useMemo(() => computeExecutiveMetrics(crmState), [crmState]);

  const updateState = (
    updater: (prev: KhutaAdminCrmState) => KhutaAdminCrmState
  ) => {
    setCrmState((prev) => {
      const next = updater(prev);
      saveAdminCrmState(next);
      return next;
    });
  };

  const appendAudit = (
    prev: KhutaAdminCrmState,
    actionTitle: string,
    details: string,
    category: KhutaAdminCrmState["auditLogs"][number]["category"],
    actorName = "أ. فهد المنصور"
  ) => {
    if (!prev.settings.autoLogAuditEvents) return prev.auditLogs;
    return [
      {
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: nowTimestampString(),
        actionTitle,
        details,
        actorName,
        category
      },
      ...prev.auditLogs
    ];
  };

  // Sync incoming requests from ClientNeedIntakeForm
  const handleSyncPortalRequests = () => {
    updateState((prev) => {
      const { nextState, newlyImportedCount } = mergePortalRequestsIntoState(prev);
      if (newlyImportedCount > 0) {
        toast.success(`تم استيراد ${newlyImportedCount} طلب عميل جديد من البوابة ✓`);
      } else {
        toast.info("كافة طلبات البوابة متزامنة ومحدثة بالفعل ✓");
      }
      return nextState;
    });
  };

  // Add lead manually
  const handleAddLead = (
    leadInput: Omit<CrmLead, "id" | "refCode" | "createdAt" | "monthKey">
  ) => {
    const today = nowTimestampString().slice(0, 10);
    const nextNum = 1001 + crmState.leads.length;
    const refCode = `KHT-${today.slice(0, 4)}-${nextNum}`;
    const newLead: CrmLead = {
      id: `lead-${Date.now()}`,
      refCode,
      createdAt: today,
      monthKey: today.slice(0, 7),
      ...leadInput
    };
    updateState((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
      auditLogs: appendAudit(
        prev,
        "إضافة عميل محتمل جديد",
        `${refCode} — ${newLead.orgName}`,
        "lead"
      )
    }));
    toast.success(`تمت إضافة العميل "${newLead.orgName}" برقم مرجعي ${refCode} ✓`);
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    updateState((prev) => {
      const target = prev.leads.find((l) => l.id === leadId);
      const nextLeads = prev.leads.map((l) =>
        l.id === leadId
          ? {
              ...l,
              status,
              contacted: status !== "new" ? true : l.contacted
            }
          : l
      );
      return {
        ...prev,
        leads: nextLeads,
        auditLogs: target
          ? appendAudit(
              prev,
              "تحديث حالة عميل محتمل",
              `${target.orgName} (${target.refCode}) ← ${status}`,
              "lead"
            )
          : prev.auditLogs
      };
    });
    toast.success("تم تحديث حالة العميل بنجاح ✓");
  };

  const handleToggleLeadContacted = (leadId: string) => {
    updateState((prev) => {
      const target = prev.leads.find((l) => l.id === leadId);
      const nextLeads = prev.leads.map((l) =>
        l.id === leadId ? { ...l, contacted: !l.contacted } : l
      );
      return {
        ...prev,
        leads: nextLeads,
        auditLogs: target
          ? appendAudit(
              prev,
              "تحديث حالة التواصل",
              `${target.orgName} ← ${!target.contacted ? "تم التواصل" : "لم يتم التواصل"}`,
              "lead"
            )
          : prev.auditLogs
      };
    });
  };

  // Start new blank proposal in builder
  const handleCreateNewProposal = () => {
    const today = nowTimestampString().slice(0, 10);
    const nextIdx = String(crmState.proposals.length + 1).padStart(3, "0");
    const draft: ProposalData = {
      docRef: `KHT-PRP-${today.slice(0, 4)}-${nextIdx}`,
      issueDate: today,
      validDays: crmState.settings.defaultValidDays || 14,
      meetingChannel: "phone",
      meetingDate: today,
      meetingSummary: "",
      clientOrg: "",
      clientContact: "",
      clientRole: "",
      clientPhone: "",
      clientEmail: "",
      currency: crmState.settings.defaultCurrency || "SAR",
      vatRate: crmState.settings.defaultVatRate ?? 15,
      discountAmount: "",
      paymentTerms: crmState.settings.defaultPaymentTerms,
      additionalNotes: crmState.settings.defaultAdditionalNotes,
      items: []
    };
    setActiveRecordMeta({ version: 1, status: "draft" });
    setExternalProposal(draft);
    setExternalLoadKey((k) => k + 1);
    setActiveTab("proposal_builder");
  };

  // Jump from CRM lead -> Proposal Builder pre-filled
  const handlePrepareProposalForLead = (lead: CrmLead) => {
    const generated = buildProposalDataFromLead(
      lead,
      crmState.pricingLibrary,
      crmState.settings
    );
    updateState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) =>
        l.id === lead.id && l.status === "new"
          ? { ...l, status: "preparing_proposal", contacted: true }
          : l
      ),
      auditLogs: appendAudit(
        prev,
        "فتح مسودة عرض لعميل CRM",
        `${generated.docRef} للجهة: ${lead.orgName}`,
        "proposal"
      )
    }));
    setActiveRecordMeta({ leadId: lead.id, version: 1, status: "draft" });
    setExternalProposal(generated);
    setExternalLoadKey((k) => k + 1);
    setActiveTab("proposal_builder");
    toast.success(`تمت تعبئة بيانات العرض من ملف "${lead.orgName}" ✓`);
  };

  // Save/Send proposal from builder into registry
  const handleSaveProposalToRegistry = (
    proposalData: ProposalData,
    saveStatus: "draft" | "sent"
  ) => {
    const today = nowTimestampString().slice(0, 10);
    const monthKey = (proposalData.issueDate || today).slice(0, 7);

    const nextStatusForMeta: ProposalRecordStatus = saveStatus;
    let savedRecordId = `prp-${Date.now()}`;
    let savedVersion = activeRecordMeta?.version || 1;

    updateState((prev) => {
      const existingByRef = prev.proposals.find(
        (p) =>
          p.id === activeRecordMeta?.recordId ||
          p.proposalRef === proposalData.docRef
      );

      let nextProposals: ProposalRecord[];

      if (existingByRef) {
        savedRecordId = existingByRef.id;
        savedVersion = existingByRef.version;
        const nextStatus: ProposalRecordStatus =
          existingByRef.status === "accepted"
            ? "accepted"
            : saveStatus === "sent"
            ? "sent"
            : existingByRef.status;

        nextProposals = prev.proposals.map((p) =>
          p.id === existingByRef.id
            ? {
                ...p,
                clientOrg: proposalData.clientOrg || p.clientOrg,
                clientContact: proposalData.clientContact || p.clientContact,
                status: nextStatus,
                updatedAt: today,
                proposalData: { ...proposalData }
              }
            : p
        );
      } else {
        const newRecord: ProposalRecord = {
          id: savedRecordId,
          proposalRef: proposalData.docRef,
          version: savedVersion,
          leadId: activeRecordMeta?.leadId,
          clientOrg: proposalData.clientOrg || "جهة مستفيدة",
          clientContact: proposalData.clientContact || "الإدارة التنفيذية",
          status: saveStatus,
          ownerName: "أ. فهد المنصور",
          createdAt: today,
          updatedAt: today,
          monthKey,
          proposalData: { ...proposalData }
        };
        nextProposals = [newRecord, ...prev.proposals];
      }

      // Sync linked CRM lead status if sent
      const syncedLeadStatus: LeadStatus =
        saveStatus === "sent" ? "negotiation" : "preparing_proposal";
      const nextLeads: CrmLead[] = activeRecordMeta?.leadId
        ? prev.leads.map((l) => {
            if (l.id !== activeRecordMeta.leadId) return l;
            if (l.status === "contracted") return l;
            return {
              ...l,
              contacted: true,
              status: syncedLeadStatus
            };
          })
        : prev.leads;

      return {
        ...prev,
        leads: nextLeads,
        proposals: nextProposals,
        auditLogs: appendAudit(
          prev,
          saveStatus === "sent" ? "إرسال عرض للموافقة" : "حفظ عرض في السجل",
          `${proposalData.docRef} — ${proposalData.clientOrg || "بدون اسم عميل"}`,
          "proposal"
        )
      };
    });

    setActiveRecordMeta({
      recordId: savedRecordId,
      leadId: activeRecordMeta?.leadId,
      version: savedVersion,
      status: nextStatusForMeta
    });

    toast.success(
      saveStatus === "sent"
        ? `تم تسجيل العرض ${proposalData.docRef} كـ (مرسل / قيد التفاوض) ✓`
        : `تم حفظ العرض ${proposalData.docRef} في سجل العروض بنجاح ✓`
    );
  };

  // Open existing proposal from registry in builder
  const handleOpenProposalInBuilder = (record: ProposalRecord) => {
    setActiveRecordMeta({
      recordId: record.id,
      leadId: record.leadId,
      version: record.version,
      status: record.status
    });
    setExternalProposal(record.proposalData);
    setExternalLoadKey((k) => k + 1);
    setActiveTab("proposal_builder");
  };

  // Duplicate new version (v+1)
  const handleDuplicateNewVersion = (recordId: string) => {
    const today = nowTimestampString().slice(0, 10);
    updateState((prev) => {
      const source = prev.proposals.find((p) => p.id === recordId);
      if (!source) return prev;
      const nextVer = source.version + 1;
      const cloned: ProposalRecord = {
        ...source,
        id: `prp-${Date.now()}`,
        version: nextVer,
        status: "draft",
        contractCode: undefined,
        updatedAt: today,
        proposalData: {
          ...source.proposalData,
          issueDate: today
        }
      };
      return {
        ...prev,
        proposals: [cloned, ...prev.proposals],
        auditLogs: appendAudit(
          prev,
          "إصدار نسخة جديدة من عرض",
          `إصدار v${nextVer} للعرض ${source.proposalRef}`,
          "proposal"
        )
      };
    });
    toast.success("تم إصدار نسخة جديدة من العرض بنجاح ✓");
  };

  // Update proposal status (accept & convert to contract / reject)
  const handleUpdateProposalStatus = (
    recordId: string,
    status: ProposalRecordStatus
  ) => {
    const today = nowTimestampString().slice(0, 10);
    updateState((prev) => {
      const target = prev.proposals.find((p) => p.id === recordId);
      if (!target) return prev;
      const contractSeq = String(
        prev.proposals.filter((p) => p.contractCode).length + 1
      ).padStart(3, "0");
      const generatedContract =
        status === "accepted"
          ? target.contractCode || `KHT-CNT-${today.slice(0, 4)}-${contractSeq}`
          : target.contractCode;

      const nextProposals = prev.proposals.map((p) =>
        p.id === recordId
          ? {
              ...p,
              status,
              contractCode: generatedContract,
              updatedAt: today
            }
          : p
      );

      const nextLeads = target.leadId
        ? prev.leads.map((l) =>
            l.id === target.leadId && status === "accepted"
              ? { ...l, status: "contracted" as LeadStatus, contacted: true }
              : l
          )
        : prev.leads;

      return {
        ...prev,
        leads: nextLeads,
        proposals: nextProposals,
        auditLogs: appendAudit(
          prev,
          status === "accepted"
            ? "تحويل عرض مقبول إلى تعاقد"
            : "تحديث حالة عرض مالي",
          status === "accepted"
            ? `تحويل ${target.proposalRef} إلى عقد ${generatedContract}`
            : `${target.proposalRef} ← ${status}`,
          status === "accepted" ? "contract" : "proposal"
        )
      };
    });
    toast.success(
      status === "accepted"
        ? "تم اعتماد العرض وتحويله إلى تعاقد رسمي بنجاح ✓"
        : "تم تحديث حالة العرض ✓"
    );
  };

  // Service pricing updates
  const handleUpdateServicePrice = (
    id: string,
    referencePrice: number,
    defaultDuration: string
  ) => {
    updateState((prev) => {
      const target = prev.pricingLibrary.find((i) => i.id === id);
      return {
        ...prev,
        pricingLibrary: prev.pricingLibrary.map((item) =>
          item.id === id
            ? { ...item, referencePrice, defaultDuration }
            : item
        ),
        auditLogs: target
          ? appendAudit(
              prev,
              "تحديث سعر استرشادي لخدمة",
              `${target.title} ← ${referencePrice} ر.س`,
              "pricing"
            )
          : prev.auditLogs
      };
    });
    toast.success("تم حفظ السعر الاسترشادي الجديد ✓");
  };

  const handleAddServiceToLibrary = (
    item: Omit<ServicePricingItem, "id" | "active">
  ) => {
    const newItem: ServicePricingItem = {
      id: `prc-cst-${Date.now()}`,
      active: true,
      ...item
    };
    updateState((prev) => ({
      ...prev,
      pricingLibrary: [newItem, ...prev.pricingLibrary],
      auditLogs: appendAudit(
        prev,
        "إضافة خدمة لمكتبة الأسعار",
        `${newItem.code} — ${newItem.title}`,
        "pricing"
      )
    }));
    toast.success(`تمت إضافة "${newItem.title}" إلى مكتبة الأسعار ✓`);
  };

  const handleAddServiceToProposalBuilder = (item: ServicePricingItem) => {
    setPendingServiceToAdd({
      key: Date.now(),
      item: {
        title: item.title,
        department: item.department,
        scopeSummary: item.scopeSummary,
        duration: item.defaultDuration,
        price: String(item.referencePrice || "")
      }
    });
    setActiveTab("proposal_builder");
  };

  // Users & Settings handlers
  const handleAddUser = (
    userInput: Omit<KhutaAdminCrmState["users"][number], "id" | "lastActiveAt">
  ) => {
    const now = nowTimestampString();
    const created = {
      id: `usr-${Date.now()}`,
      lastActiveAt: now,
      ...userInput
    };
    updateState((prev) => ({
      ...prev,
      users: [...prev.users, created],
      auditLogs: appendAudit(
        prev,
        "إضافة مستخدم جديد",
        `${created.name} (${created.roleTitle})`,
        "auth"
      )
    }));
    toast.success(`تمت إضافة المستخدم "${created.name}" ✓`);
  };

  const handleToggleUserActive = (userId: string) => {
    updateState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, active: !u.active } : u
      )
    }));
  };

  const handleSaveSettings = (nextSettings: KhutaAdminCrmState["settings"]) => {
    updateState((prev) => ({
      ...prev,
      settings: nextSettings,
      auditLogs: appendAudit(
        prev,
        "تحديث إعدادات المنظومة",
        `العملة الافتراضية: ${nextSettings.defaultCurrency} • الضريبة: ${nextSettings.defaultVatRate}%`,
        "settings"
      )
    }));
    toast.success("تم حفظ الإعدادات وقوالب المتابعة بنجاح ✓");
  };

  const handleRestoreBackup = (imported: KhutaAdminCrmState) => {
    saveAdminCrmState(imported);
    setCrmState(imported);
    toast.success("تمت استعادة النسخة الاحتياطية بنجاح ✓");
  };

  const handleResetToDefaults = () => {
    const fresh = createInitialAdminCrmState();
    saveAdminCrmState(fresh);
    setCrmState(fresh);
    setExternalProposal(null);
    setActiveRecordMeta(null);
    toast.info("تمت استعادة البيانات الافتراضية لنظام خُطى ✓");
  };

  return (
    <div className={cn("space-y-4 text-foreground", className)} dir="rtl">
      {/* Top thin console strip with Back to All Services */}
      <div className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          {onReturnToAll && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReturnToAll}
              className="h-9 px-3.5 text-xs font-black rounded-xl border-slate-200 hover:bg-slate-100 text-slate-800 cursor-pointer gap-1.5"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>العودة إلى كافة الخدمات</span>
            </Button>
          )}
          <div className="text-xs sm:text-sm font-black text-slate-900">
            منظومة خُطى لإدارة العروض الفنية والمالية والعملاء
          </div>
        </div>

        <span className="text-[11px] font-bold text-slate-500">
          إصدار الإدارة التنفيذية • مرتبط مباشرة بطلبات البوابة
        </span>
      </div>

      {/* Mobile / Tablet Quick Horizontal Navigation */}
      <div className="lg:hidden bg-white rounded-2xl border border-slate-200/90 p-2 shadow-xs overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {ADMIN_NAV_ITEMS.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            const badgeCount = item.id === "crm" ? metrics.newLeadsCount : 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap",
                  isActive
                    ? "bg-[#0B2239] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100"
                )}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
                {badgeCount > 0 && (
                  <span
                    className={cn(
                      "px-1.5 py-0.2 rounded-full text-[10px] font-black",
                      isActive
                        ? "bg-white text-[#0B2239]"
                        : "bg-slate-200 text-slate-800"
                    )}
                  >
                    {badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop 2-Column Executive Layout (Right Sidebar + Main View) */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-5 items-start">
        {/* Right RTL Sidebar — القائمة الإدارية */}
        <aside
          aria-label="القائمة الإدارية"
          className="hidden lg:block bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs sticky top-24 space-y-2"
        >
          <div className="px-3 pb-2.5 border-b border-slate-100 text-xs font-bold text-slate-400">
            القائمة الإدارية
          </div>

          <nav className="space-y-1">
            {ADMIN_NAV_ITEMS.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              const badgeCount = item.id === "crm" ? metrics.newLeadsCount : 0;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold flex items-center justify-between gap-2 text-right transition-all cursor-pointer",
                    isActive
                      ? "bg-[#0B2239] text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                  )}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <IconComp
                      className={cn(
                        "w-4 h-4 shrink-0",
                        isActive ? "text-white" : "text-slate-500"
                      )}
                    />
                    <span className="leading-snug">{item.label}</span>
                  </span>

                  {badgeCount > 0 && (
                    <span
                      className={cn(
                        "w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 tabular-nums",
                        isActive
                          ? "bg-white text-[#0B2239]"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      )}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Left Main Content Area */}
        <main className="min-w-0">
          {activeTab === "dashboard" && (
            <AdminDashboardView
              state={crmState}
              metrics={metrics}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onCreateNewProposal={handleCreateNewProposal}
              onOpenLeadInCrm={(lead) => {
                setHighlightedLeadId(lead.id);
                setActiveTab("crm");
              }}
            />
          )}

          {activeTab === "crm" && (
            <AdminCrmLeadsView
              leads={crmState.leads}
              highlightedLeadId={highlightedLeadId}
              onSyncPortalRequests={handleSyncPortalRequests}
              onAddLead={handleAddLead}
              onUpdateLeadStatus={handleUpdateLeadStatus}
              onToggleLeadContacted={handleToggleLeadContacted}
              onPrepareProposalForLead={handlePrepareProposalForLead}
            />
          )}

          {activeTab === "services_pricing" && (
            <AdminServicePricingView
              pricingLibrary={crmState.pricingLibrary}
              onUpdateServicePrice={handleUpdateServicePrice}
              onAddServiceToLibrary={handleAddServiceToLibrary}
              onAddServiceToProposalBuilder={handleAddServiceToProposalBuilder}
            />
          )}

          {activeTab === "proposal_builder" && (
            <TechnicalFinancialProposalBuilder
              embeddedMode
              externalProposal={externalProposal}
              externalLoadKey={externalLoadKey}
              pendingServiceToAdd={pendingServiceToAdd}
              activeRecordMeta={activeRecordMeta}
              defaultSettings={{
                currency: crmState.settings.defaultCurrency,
                vatRate: crmState.settings.defaultVatRate,
                validDays: crmState.settings.defaultValidDays,
                paymentTerms: crmState.settings.defaultPaymentTerms,
                additionalNotes: crmState.settings.defaultAdditionalNotes
              }}
              onSaveProposalToRegistry={handleSaveProposalToRegistry}
            />
          )}

          {activeTab === "proposals_registry" && (
            <AdminProposalsRegistryView
              proposals={crmState.proposals}
              onCreateNewProposal={handleCreateNewProposal}
              onOpenProposalInBuilder={handleOpenProposalInBuilder}
              onDuplicateNewVersion={handleDuplicateNewVersion}
              onUpdateProposalStatus={handleUpdateProposalStatus}
            />
          )}

          {activeTab === "reports" && (
            <AdminReportsAnalyticsView state={crmState} metrics={metrics} />
          )}

          {activeTab === "users_audit" && (
            <AdminUsersAuditView
              users={crmState.users}
              auditLogs={crmState.auditLogs}
              onAddUser={handleAddUser}
              onToggleUserActive={handleToggleUserActive}
            />
          )}

          {activeTab === "settings" && (
            <AdminSettingsBackupView
              settings={crmState.settings}
              fullState={crmState}
              onSaveSettings={handleSaveSettings}
              onRestoreBackup={handleRestoreBackup}
              onResetToDefaults={handleResetToDefaults}
            />
          )}
        </main>
      </div>
    </div>
  );
}
