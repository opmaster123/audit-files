// src/components/internal-audit/admin-console/AdminCrmAndProposalsViews.tsx
// =========================================================================
// شاشات إدارة العملاء المحتملين (CRM)، مكتبة الخدمات والأسعار، وسجل العروض ومتابعتها
// =========================================================================

import React, { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  CopyPlus,
  Download,
  FileCheck2,
  FileEdit,
  FilePlus2,
  Layers,
  Link2,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Plus,
  Printer,
  RefreshCw,
  Search,
  Sparkles,
  UserPlus,
  XCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  CrmLead,
  LEAD_STATUS_META,
  LeadSource,
  LeadStatus,
  PROPOSAL_STATUS_META,
  ProposalRecord,
  ProposalRecordStatus,
  ServicePricingItem
} from "@/data/khutaAdminCrmStore";
import {
  calculateProposalTotals,
  downloadTechnicalFinancialProposalPdf,
  formatMoney,
  printTechnicalFinancialProposal
} from "@/lib/generateTechnicalFinancialProposal";

// =========================================================================
// 1. إدارة العملاء المحتملين CRM
// =========================================================================
interface AdminCrmLeadsViewProps {
  leads: CrmLead[];
  highlightedLeadId?: string | null;
  onSyncPortalRequests: () => void;
  onAddLead: (lead: Omit<CrmLead, "id" | "refCode" | "createdAt" | "monthKey">) => void;
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
  onToggleLeadContacted: (leadId: string) => void;
  onPrepareProposalForLead: (lead: CrmLead) => void;
  onOpenLeadDiagnostic?: (lead: CrmLead) => void;
}

export function AdminCrmLeadsView({
  leads,
  highlightedLeadId,
  onSyncPortalRequests,
  onAddLead,
  onUpdateLeadStatus,
  onToggleLeadContacted,
  onPrepareProposalForLead,
  onOpenLeadDiagnostic
}: AdminCrmLeadsViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [newOrg, setNewOrg] = useState("");
  const [newSector, setNewSector] = useState("التجارة والتجزئة");
  const [newCity, setNewCity] = useState("الرياض");
  const [newContact, setNewContact] = useState("");
  const [newJobTitle, setNewJobTitle] = useState("المدير التنفيذي");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newSource, setNewSource] = useState<LeadSource>("تواصل مباشر / هاتف");
  const [newServicesText, setNewServicesText] = useState("المراجعة الداخلية");
  const [newProblem, setNewProblem] = useState("");

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.orgName.toLowerCase().includes(q) ||
        lead.refCode.toLowerCase().includes(q) ||
        lead.contactName.toLowerCase().includes(q) ||
        lead.city.toLowerCase().includes(q) ||
        lead.requestedServiceLabels.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [leads, searchQuery, statusFilter]);

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrg.trim() || !newContact.trim()) {
      toast.error("يرجى إدخال اسم المنشأة واسم المسؤول على الأقل.");
      return;
    }
    const labels = newServicesText
      .split("،")
      .join(",")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onAddLead({
      orgName: newOrg.trim(),
      sector: newSector.trim() || "قطاع الأعمال",
      city: newCity.trim() || "الرياض",
      contactName: newContact.trim(),
      jobTitle: newJobTitle.trim() || "المسؤول",
      phone: newPhone.trim() || "-",
      email: newEmail.trim() || "-",
      source: newSource,
      status: "new",
      contacted: false,
      requestedServiceLabels: labels.length > 0 ? labels : ["استشارة مؤسسية"],
      problemDescription:
        newProblem.trim() || "طلب استشارة وتحليل احتياج مبدئي للمنشأة.",
      departmentStatus: "قيد التقييم الأولي"
    });
    setNewOrg("");
    setNewContact("");
    setNewPhone("");
    setNewEmail("");
    setNewProblem("");
    setIsAddOpen(false);
  };

  const filterTabs: Array<{ id: "all" | LeadStatus; label: string; count: number }> = [
    { id: "all", label: "الكل", count: leads.length },
    { id: "new", label: "طلب جديد", count: leads.filter((l) => l.status === "new").length },
    {
      id: "preparing_proposal",
      label: "قيد إعداد العرض",
      count: leads.filter((l) => l.status === "preparing_proposal").length
    },
    {
      id: "negotiation",
      label: "تفاوض",
      count: leads.filter((l) => l.status === "negotiation").length
    },
    {
      id: "contracted",
      label: "تم التعاقد",
      count: leads.filter((l) => l.status === "contracted").length
    }
  ];

  return (
    <div className="space-y-4" dir="rtl">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-900">
            إدارة العملاء المحتملين (CRM)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold">
            متابعة طلبات الاستشارة الواردة من البوابة وإحالات العملاء وتحويلها إلى عروض فنية ومالية
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onSyncPortalRequests}
            className="h-9 px-3.5 rounded-xl text-xs font-bold border-slate-200 gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-sky-600" />
            <span>تحديث طلبات البوابة</span>
          </Button>
          <Button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="h-9 px-4 rounded-xl text-xs font-black bg-[#0C457D] hover:bg-[#09345F] text-white gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>+ إضافة عميل محتمل</span>
          </Button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5",
                  statusFilter === tab.id
                    ? "bg-[#0C457D] text-white border-[#0C457D]"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.2 rounded-full text-[10px] font-black",
                    statusFilter === tab.id
                      ? "bg-white/20 text-white"
                      : "bg-slate-200 text-slate-700"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم الشركة، المرجع، المسؤول..."
              className="pr-9 h-9 text-xs rounded-xl border-slate-200"
            />
          </div>
        </div>
      </div>

      {/* Leads Cards */}
      <div className="space-y-3">
        {filteredLeads.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 font-bold">
            لا توجد نتائج مطابقة لعوامل التصفية الحالية.
          </div>
        ) : (
          filteredLeads.map((lead) => {
            const statusMeta = LEAD_STATUS_META[lead.status];
            const isHighlighted = highlightedLeadId === lead.id;

            return (
              <div
                key={lead.id}
                className={cn(
                  "bg-white rounded-2xl border p-4 sm:p-5 shadow-xs transition-all space-y-3.5",
                  isHighlighted
                    ? "border-sky-500 ring-2 ring-sky-200"
                    : "border-slate-200/90 hover:border-slate-300"
                )}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                        {lead.refCode}
                      </span>
                      <h3 className="text-base font-black text-slate-900">
                        {lead.orgName}
                      </h3>
                      <Badge
                        variant="outline"
                        className={cn("text-[11px] font-bold", statusMeta.badgeClass)}
                      >
                        {statusMeta.label}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-[11px] font-bold bg-slate-50 text-slate-600 border-slate-200"
                      >
                        {lead.source}
                      </Badge>
                      {(lead.requestType === "call_booking" ||
                        lead.source === "حجز مكالمة عبر البوابة") && (
                        <Badge
                          variant="outline"
                          className="text-[11px] font-black bg-cyan-50 text-cyan-900 border-cyan-300"
                        >
                          طلب اتصال ومكالمة
                        </Badge>
                      )}
                      {lead.clientJourney && lead.clientJourney.totalEventsCount > 0 && (
                        <Badge
                          variant="outline"
                          className="text-[11px] font-black bg-emerald-50 text-emerald-800 border-emerald-200"
                        >
                          العين الكاشفة: {lead.clientJourney.totalEventsCount} تفاعل
                        </Badge>
                      )}
                      {lead.preferredAppointment && (
                        <Badge
                          variant="outline"
                          className="text-[11px] font-bold bg-amber-50 text-amber-900 border-amber-200"
                        >
                          الموعد: {lead.preferredAppointment}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {lead.sector}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {lead.city}
                      </span>
                      <span>
                        المسؤول: <strong className="text-slate-800">{lead.contactName}</strong> ({lead.jobTitle})
                      </span>
                      <span className="inline-flex items-center gap-1" dir="ltr">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {lead.phone}
                      </span>
                      {lead.email && lead.email !== "-" && (
                        <span className="inline-flex items-center gap-1" dir="ltr">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          {lead.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleLeadContacted(lead.id)}
                      className={cn(
                        "h-8 px-3 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5",
                        lead.contacted
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      )}
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{lead.contacted ? "تم التواصل ✓" : "لم يتم التواصل"}</span>
                    </button>

                    <select
                      aria-label={`تغيير حالة ${lead.orgName}`}
                      value={lead.status}
                      onChange={(e) =>
                        onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                      }
                      className="h-8 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      {Object.entries(LEAD_STATUS_META).map(([key, meta]) => (
                        <option key={key} value={key}>
                          {meta.label}
                        </option>
                      ))}
                    </select>

                    {onOpenLeadDiagnostic && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenLeadDiagnostic(lead)}
                        className="h-8 px-3 rounded-xl text-xs font-black border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                        <span>التقرير التشخيصي</span>
                      </Button>
                    )}

                    <Button
                      type="button"
                      onClick={() => onPrepareProposalForLead(lead)}
                      className="h-8 px-3.5 rounded-xl text-xs font-black bg-[#0F766E] hover:bg-[#0D5F59] text-white gap-1.5 cursor-pointer"
                    >
                      <FilePlus2 className="w-3.5 h-3.5" />
                      <span>إعداد عرض فني ومالي</span>
                    </Button>
                  </div>
                </div>

                {/* Problem & Requested Services */}
                <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-3 space-y-2">
                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                    <span className="font-black text-slate-900">التحدي / الاحتياج: </span>
                    {lead.problemDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-black text-slate-600 ml-1">
                      الخدمات المطلوبة:
                    </span>
                    {lead.requestedServiceLabels.map((srv, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-800"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Lead Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right font-black text-slate-900">
              إضافة عميل محتمل جديد (CRM)
            </DialogTitle>
            <DialogDescription className="text-right text-xs text-slate-500">
              تسجيل طلب وارد عبر الهاتف أو البريد أو إحالة عميل سابق
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateLead} className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">اسم المنشأة *</label>
                <Input
                  value={newOrg}
                  onChange={(e) => setNewOrg(e.target.value)}
                  placeholder="مثال: شركة النخبة التجارية"
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">اسم المسؤول *</label>
                <Input
                  value={newContact}
                  onChange={(e) => setNewContact(e.target.value)}
                  placeholder="مثال: أ. محمد العتيبي"
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">القطاع</label>
                <Input
                  value={newSector}
                  onChange={(e) => setNewSector(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">المدينة</label>
                <Input
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">رقم الجوال</label>
                <Input
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+966 50 ..."
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">مصدر الوصول</label>
                <select
                  value={newSource}
                  onChange={(e) => setNewSource(e.target.value as LeadSource)}
                  className="w-full h-9 rounded-md border border-slate-200 px-2.5 text-xs font-semibold bg-white"
                >
                  <option value="بوابة خُطى الإلكترونية">بوابة خُطى الإلكترونية</option>
                  <option value="إحالة عميل سابق">إحالة عميل سابق</option>
                  <option value="تواصل مباشر / هاتف">تواصل مباشر / هاتف</option>
                  <option value="توسع من عقد قائم">توسع من عقد قائم</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                الخدمات المطلوبة (افصل بينها بفاصلة)
              </label>
              <Input
                value={newServicesText}
                onChange={(e) => setNewServicesText(e.target.value)}
                placeholder="المراجعة الداخلية، الحوكمة والامتثال"
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">ملخص الاحتياج / المشكلة</label>
              <textarea
                rows={2}
                value={newProblem}
                onChange={(e) => setNewProblem(e.target.value)}
                placeholder="اكتب التحدي الذي طرحه العميل..."
                className="w-full rounded-md border border-slate-200 p-2.5 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddOpen(false)}
                className="h-9 text-xs font-bold rounded-xl cursor-pointer"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                className="h-9 text-xs font-black rounded-xl bg-[#0C457D] text-white cursor-pointer"
              >
                حفظ العميل في CRM
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// =========================================================================
// 2. الخدمات ومكتبة الأسعار
// =========================================================================
interface AdminServicePricingViewProps {
  pricingLibrary: ServicePricingItem[];
  onUpdateServicePrice: (id: string, referencePrice: number, defaultDuration: string) => void;
  onAddServiceToLibrary: (item: Omit<ServicePricingItem, "id" | "active">) => void;
  onAddServiceToProposalBuilder: (item: ServicePricingItem) => void;
}

export function AdminServicePricingView({
  pricingLibrary,
  onUpdateServicePrice,
  onAddServiceToLibrary,
  onAddServiceToProposalBuilder
}: AdminServicePricingViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "consulting" | "it" | "bundles" | "custom"
  >("all");
  const [editingDrafts, setEditingDrafts] = useState<
    Record<string, { price: string; duration: string }>
  >({});
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDept, setNewDept] = useState("خدمات مخصصة");
  const [newDuration, setNewDuration] = useState("أسبوعان");
  const [newPrice, setNewPrice] = useState("15000");
  const [newScope, setNewScope] = useState("");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pricingLibrary.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q)
      );
    });
  }, [pricingLibrary, searchQuery, categoryFilter]);

  const handleSaveRow = (item: ServicePricingItem) => {
    const draft = editingDrafts[item.id];
    const parsedPrice = draft
      ? Math.max(0, Number.parseFloat(draft.price) || 0)
      : item.referencePrice;
    const nextDuration = draft ? draft.duration.trim() || item.defaultDuration : item.defaultDuration;
    onUpdateServicePrice(item.id, parsedPrice, nextDuration);
  };

  const handleCreateCustomService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error("يرجى إدخال اسم الخدمة أولاً.");
      return;
    }
    onAddServiceToLibrary({
      code: `CST-${String(pricingLibrary.length + 1).padStart(2, "0")}`,
      title: newTitle.trim(),
      category: "custom",
      department: newDept.trim() || "خدمات مخصصة",
      scopeSummary: newScope.trim() || "نطاق عمل استشاري مخصص حسب احتياج المنشأة.",
      defaultDuration: newDuration.trim() || "أسبوعان",
      referencePrice: Math.max(0, Number.parseFloat(newPrice) || 0)
    });
    setNewTitle("");
    setNewScope("");
    setIsAddOpen(false);
  };

  const categoryTabs: Array<{
    id: "all" | "consulting" | "it" | "bundles" | "custom";
    label: string;
  }> = [
    { id: "all", label: `الكل (${pricingLibrary.length})` },
    {
      id: "consulting",
      label: `الاستشارات (${pricingLibrary.filter((i) => i.category === "consulting").length})`
    },
    {
      id: "it",
      label: `خُطى للتقنية IT (${pricingLibrary.filter((i) => i.category === "it").length})`
    },
    {
      id: "bundles",
      label: `باقات التحول (${pricingLibrary.filter((i) => i.category === "bundles").length})`
    }
  ];

  return (
    <div className="space-y-4" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-900">
            الخدمات ومكتبة الأسعار الاسترشادية
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold">
            مرجع موحد لجميع خدمات خُطى الاستشارية والتقنية والباقات — يمكنك تعديل السعر الاسترشادي أو إضافة الخدمة مباشرة للعرض
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="h-9 px-4 rounded-xl text-xs font-black bg-[#0C457D] hover:bg-[#09345F] text-white gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>إضافة خدمة للمكتبة</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer",
                categoryFilter === tab.id
                  ? "bg-[#0C457D] text-white border-[#0C457D]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث في مكتبة الخدمات والأسعار..."
            className="pr-9 h-9 text-xs rounded-xl border-slate-200"
          />
        </div>
      </div>

      {/* Grid / Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredItems.map((item) => {
          const draft = editingDrafts[item.id];
          const priceVal = draft ? draft.price : String(item.referencePrice);
          const durVal = draft ? draft.duration : item.defaultDuration;

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex flex-col justify-between gap-3 hover:border-sky-300 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className="font-mono text-[10px] font-black bg-slate-50 text-slate-700"
                  >
                    {item.code}
                  </Badge>
                  <span className="text-[11px] font-bold text-[#0C457D] truncate">
                    {item.department}
                  </span>
                </div>
                <h3 className="text-sm font-black text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium line-clamp-2 leading-relaxed">
                  {item.scopeSummary}
                </p>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-end gap-2">
                <div className="w-28 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">
                    السعر الاسترشادي (ر.س)
                  </label>
                  <Input
                    type="number"
                    min="0"
                    value={priceVal}
                    onChange={(e) =>
                      setEditingDrafts((prev) => ({
                        ...prev,
                        [item.id]: {
                          price: e.target.value,
                          duration: durVal
                        }
                      }))
                    }
                    className="h-8 text-xs font-bold tabular-nums"
                  />
                </div>
                <div className="w-28 space-y-1">
                  <label className="text-[10px] font-bold text-slate-500">
                    المدة التقديرية
                  </label>
                  <Input
                    value={durVal}
                    onChange={(e) =>
                      setEditingDrafts((prev) => ({
                        ...prev,
                        [item.id]: {
                          price: priceVal,
                          duration: e.target.value
                        }
                      }))
                    }
                    className="h-8 text-xs font-semibold"
                  />
                </div>
                <div className="flex items-center gap-1.5 mr-auto">
                  {draft && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        handleSaveRow(item);
                        setEditingDrafts((prev) => {
                          const next = { ...prev };
                          delete next[item.id];
                          return next;
                        });
                      }}
                      className="h-8 px-2.5 text-[11px] font-bold rounded-lg border-emerald-300 text-emerald-700 bg-emerald-50 cursor-pointer"
                    >
                      حفظ السعر
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    onClick={() =>
                      onAddServiceToProposalBuilder({
                        ...item,
                        referencePrice: Number.parseFloat(priceVal) || item.referencePrice,
                        defaultDuration: durVal || item.defaultDuration
                      })
                    }
                    className="h-8 px-3 text-[11px] font-black rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white cursor-pointer gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إضافة للعرض</span>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Service Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right font-black text-slate-900">
              إضافة خدمة جديدة إلى مكتبة الأسعار
            </DialogTitle>
            <DialogDescription className="text-right text-xs text-slate-500">
              تُتاح الخدمة فوراً للاستخدام في العروض الفنية والمالية
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateCustomService} className="space-y-3 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">اسم الخدمة *</label>
              <Input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="مثال: دراسة جدوى وتقييم مالي"
                className="h-9 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">القسم</label>
                <Input
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">السعر الاسترشادي (ر.س)</label>
                <Input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">المدة التقديرية</label>
              <Input
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">وصف النطاق المختصر</label>
              <textarea
                rows={2}
                value={newScope}
                onChange={(e) => setNewScope(e.target.value)}
                className="w-full rounded-md border border-slate-200 p-2 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddOpen(false)}
                className="h-9 text-xs font-bold rounded-xl cursor-pointer"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                className="h-9 text-xs font-black rounded-xl bg-[#0C457D] text-white cursor-pointer"
              >
                إضافة للمكتبة
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// =========================================================================
// 3. سجل العروض ومتابعتها
// =========================================================================
interface AdminProposalsRegistryViewProps {
  proposals: ProposalRecord[];
  onCreateNewProposal: () => void;
  onOpenProposalInBuilder: (record: ProposalRecord) => void;
  onDuplicateNewVersion: (recordId: string) => void;
  onUpdateProposalStatus: (recordId: string, status: ProposalRecordStatus) => void;
}

export function AdminProposalsRegistryView({
  proposals,
  onCreateNewProposal,
  onOpenProposalInBuilder,
  onDuplicateNewVersion,
  onUpdateProposalStatus
}: AdminProposalsRegistryViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ProposalRecordStatus>("all");

  const filteredProposals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return proposals.filter((prp) => {
      if (statusFilter !== "all" && prp.status !== statusFilter) return false;
      if (!q) return true;
      return (
        prp.proposalRef.toLowerCase().includes(q) ||
        prp.clientOrg.toLowerCase().includes(q) ||
        prp.clientContact.toLowerCase().includes(q) ||
        (prp.contractCode || "").toLowerCase().includes(q)
      );
    });
  }, [proposals, searchQuery, statusFilter]);

  const handleDirectPrint = async (record: ProposalRecord) => {
    try {
      await printTechnicalFinancialProposal(record.proposalData);
    } catch {
      toast.error("تعذر فتح نافذة الطباعة حالياً.");
    }
  };

  const handleDirectPdf = async (record: ProposalRecord) => {
    toast.info(`جاري تجهيز PDF للعرض ${record.proposalRef}...`);
    try {
      await downloadTechnicalFinancialProposalPdf(record.proposalData);
      toast.success(`تم تحميل العرض ${record.proposalRef} (PDF) بنجاح ✓`);
    } catch {
      toast.error("تعذر تصدير PDF حالياً.");
    }
  };

  return (
    <div className="space-y-4" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-900">
            سجل العروض الفنية والمالية ومتابعتها
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold">
            تتبع الإصدارات والنسخ (v1، v2)، اعتماد العروض وتحويلها إلى عقود رسمية، والطباعة الفورية
          </p>
        </div>
        <Button
          type="button"
          onClick={onCreateNewProposal}
          className="h-9 px-4 rounded-xl text-xs font-black bg-[#0F766E] hover:bg-[#0D5F59] text-white gap-1.5 cursor-pointer shrink-0"
        >
          <FilePlus2 className="w-3.5 h-3.5" />
          <span>عرض فني ومالي جديد</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: "جميع العروض", count: proposals.length },
              {
                id: "draft",
                label: "قيد الإعداد",
                count: proposals.filter((p) => p.status === "draft").length
              },
              {
                id: "sent",
                label: "مرسل / تفاوض",
                count: proposals.filter((p) => p.status === "sent").length
              },
              {
                id: "accepted",
                label: "مقبول / تعاقد",
                count: proposals.filter((p) => p.status === "accepted").length
              },
              {
                id: "rejected",
                label: "مرفوض",
                count: proposals.filter((p) => p.status === "rejected").length
              }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5",
                statusFilter === tab.id
                  ? "bg-[#0C457D] text-white border-[#0C457D]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "px-1.5 py-0.2 rounded-full text-[10px] font-black",
                  statusFilter === tab.id
                    ? "bg-white/20 text-white"
                    : "bg-slate-200 text-slate-700"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث برقم العرض أو اسم العميل..."
            className="pr-9 h-9 text-xs rounded-xl border-slate-200"
          />
        </div>
      </div>

      {/* Proposal List */}
      <div className="space-y-3">
        {filteredProposals.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 font-bold">
            لا توجد عروض مطابقة للبحث.
          </div>
        ) : (
          filteredProposals.map((prp) => {
            const totals = calculateProposalTotals(prp.proposalData);
            const statusMeta = PROPOSAL_STATUS_META[prp.status];

            return (
              <div
                key={prp.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3.5 hover:border-sky-300 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-lg bg-[#0C457D]/10 text-[#0C457D] border border-[#0C457D]/20">
                        {prp.proposalRef}
                      </span>
                      <span className="font-mono text-[11px] font-black px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">
                        v{prp.version}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("text-[11px] font-bold", statusMeta.badgeClass)}
                      >
                        {statusMeta.label}
                      </Badge>
                      {prp.contractCode && (
                        <Badge className="bg-emerald-600 text-white font-mono text-[11px] font-black">
                          عقد: {prp.contractCode}
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-base font-black text-slate-900">
                      {prp.clientOrg || "جهة غير محددة"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-semibold">
                      <span>المسؤول: {prp.clientContact || "-"}</span>
                      <span>عدد الخدمات: {prp.proposalData.items.length}</span>
                      <span>تاريخ الإصدار: {prp.createdAt}</span>
                      <span>بواسطة: {prp.ownerName}</span>
                    </div>
                  </div>

                  {/* Financial summary badge */}
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-right shrink-0">
                    <div className="text-[11px] font-bold text-slate-500">
                      الإجمالي النهائي شامل الضريبة
                    </div>
                    <div className="text-lg font-black text-[#0C457D] tabular-nums">
                      {formatMoney(totals.grandTotal, prp.proposalData.currency)}
                    </div>
                  </div>
                </div>

                  {prp.clientResponse && (
                    <div
                      className={cn(
                        "rounded-xl px-3.5 py-2 border text-xs font-bold flex flex-wrap items-center gap-2",
                        prp.clientResponse.decision === "accepted"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                          : "bg-amber-50 border-amber-200 text-amber-900"
                      )}
                    >
                      <span>
                        {prp.clientResponse.decision === "accepted"
                          ? "✓ تم اعتماد العرض إلكترونياً من العميل"
                          : "طلب العميل تعديلاً على العرض"}
                      </span>
                      <span className="text-[11px] font-semibold opacity-80">
                        ({prp.clientResponse.clientName || prp.clientContact} • {prp.clientResponse.respondedAt})
                      </span>
                      {prp.clientResponse.note && (
                        <span className="w-full text-[11px] font-medium">
                          ملاحظة: {prp.clientResponse.note}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => onOpenProposalInBuilder(prp)}
                    className="h-8 px-3 rounded-xl text-xs font-black bg-[#0C457D] hover:bg-[#09345F] text-white gap-1.5 cursor-pointer"
                  >
                    <FileEdit className="w-3.5 h-3.5" />
                    <span>فتح وتعديل</span>
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => onDuplicateNewVersion(prp.id)}
                    className="h-8 px-3 rounded-xl text-xs font-bold border-slate-200 gap-1.5 cursor-pointer"
                  >
                    <CopyPlus className="w-3.5 h-3.5 text-sky-700" />
                    <span>إصدار نسخة v{prp.version + 1}</span>
                  </Button>

                  {prp.status !== "accepted" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => onUpdateProposalStatus(prp.id, "accepted")}
                      className="h-8 px-3 rounded-xl text-xs font-black border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>اعتماد وتحويل لعقد</span>
                    </Button>
                  )}

                  {prp.status !== "rejected" && prp.status !== "accepted" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => onUpdateProposalStatus(prp.id, "rejected")}
                      className="h-8 px-3 rounded-xl text-xs font-bold border-rose-200 text-rose-700 hover:bg-rose-50 gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>تسجيل رفض</span>
                    </Button>
                  )}

                  <div className="flex items-center gap-1.5 mr-auto flex-wrap">
                    {prp.publicToken && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const url = `${window.location.origin}/proposal/${prp.publicToken}`;
                          navigator.clipboard?.writeText(url);
                          toast.success("تم نسخ رابط اعتماد العميل للعرض بنجاح ✓");
                        }}
                        className="h-8 px-3 rounded-xl text-xs font-bold border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 gap-1.5 cursor-pointer"
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        <span>نسخ رابط اعتماد العميل</span>
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleDirectPrint(prp)}
                      className="h-8 px-3 rounded-xl text-xs font-bold border-slate-200 gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>طباعة</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleDirectPdf(prp)}
                      className="h-8 px-3 rounded-xl text-xs font-bold border-slate-200 gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
