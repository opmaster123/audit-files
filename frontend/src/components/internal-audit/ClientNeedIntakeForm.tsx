// src/components/internal-audit/ClientNeedIntakeForm.tsx
// =========================================================================
// القسم 2: أخبرنا باحتياج منشأتك — نموذج جمع الاحتياج المبدئي قبل التواصل
// خالٍ تماماً من أي أسئلة عن الميزانية أو السعر، ومع رفع مستندات اختياري غير إلزامي
// =========================================================================

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  FileCheck2,
  Landmark,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  Phone,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  CLIENT_NEED_DEPARTMENTS,
  DepartmentAccent,
  RequestedServiceOption
} from "@/data/clientNeedDepartmentsData";
import {
  fetchPublicCatalogOverrides,
  submitConsultationRequest
} from "@/lib/khutaCrmApi";
import { trackLeadEvent } from "@/lib/analytics";
import {
  clearClientJourneySession,
  getClientJourneySnapshot,
  recordJourneyEvent,
  type ClientJourneySnapshot
} from "@/lib/clientJourneyTracker";

export type { RequestedServiceOption };
export const CLIENT_REQUESTS_STORAGE_KEY = "khuta_client_consultation_requests_v1";

const DEPT_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "dept-financial-services": Landmark,
  "dept-governance": Building2,
  "dept-internal-audit": ShieldCheck,
  "dept-risk-compliance": Activity,
  "dept-operations": Layers,
  "dept-tech-ai": Cpu,
  "dept-cyber-cloud": Lock,
  "dept-other-unexpected": Sparkles
};

const ACCENT_STYLE_MAP: Record<
  DepartmentAccent,
  { trigger: string; triggerOpen: string; badge: string; iconBox: string; border: string }
> = {
  teal: {
    trigger: "bg-teal-50/70 border-teal-200 hover:border-teal-400 text-slate-900",
    triggerOpen: "bg-teal-50 border-teal-500 ring-2 ring-teal-200 shadow-sm text-slate-950",
    badge: "bg-teal-100 text-teal-900 border-teal-200",
    iconBox: "bg-teal-600 text-white",
    border: "border-teal-400"
  },
  sky: {
    trigger: "bg-sky-50/70 border-sky-200 hover:border-sky-400 text-slate-900",
    triggerOpen: "bg-sky-50 border-sky-500 ring-2 ring-sky-200 shadow-sm text-slate-950",
    badge: "bg-sky-100 text-sky-900 border-sky-200",
    iconBox: "bg-sky-600 text-white",
    border: "border-sky-400"
  },
  indigo: {
    trigger: "bg-indigo-50/70 border-indigo-200 hover:border-indigo-400 text-slate-900",
    triggerOpen: "bg-indigo-50 border-indigo-500 ring-2 ring-indigo-200 shadow-sm text-slate-950",
    badge: "bg-indigo-100 text-indigo-900 border-indigo-200",
    iconBox: "bg-indigo-600 text-white",
    border: "border-indigo-400"
  },
  amber: {
    trigger: "bg-amber-50/70 border-amber-200 hover:border-amber-400 text-slate-900",
    triggerOpen: "bg-amber-50 border-amber-500 ring-2 ring-amber-200 shadow-sm text-slate-950",
    badge: "bg-amber-100 text-amber-950 border-amber-200",
    iconBox: "bg-amber-600 text-white",
    border: "border-amber-400"
  },
  emerald: {
    trigger: "bg-emerald-50/70 border-emerald-200 hover:border-emerald-400 text-slate-900",
    triggerOpen: "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200 shadow-sm text-slate-950",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-200",
    iconBox: "bg-emerald-600 text-white",
    border: "border-emerald-400"
  },
  cyan: {
    trigger: "bg-cyan-50/70 border-cyan-200 hover:border-cyan-400 text-slate-900",
    triggerOpen: "bg-cyan-50 border-cyan-500 ring-2 ring-cyan-200 shadow-sm text-slate-950",
    badge: "bg-cyan-100 text-cyan-900 border-cyan-200",
    iconBox: "bg-cyan-600 text-white",
    border: "border-cyan-400"
  },
  violet: {
    trigger: "bg-violet-50/70 border-violet-200 hover:border-violet-400 text-slate-900",
    triggerOpen: "bg-violet-50 border-violet-500 ring-2 ring-violet-200 shadow-sm text-slate-950",
    badge: "bg-violet-100 text-violet-900 border-violet-200",
    iconBox: "bg-violet-600 text-white",
    border: "border-violet-400"
  },
  rose: {
    trigger:
      "bg-gradient-to-l from-amber-50 via-rose-50/70 to-violet-50/60 border-amber-300 hover:border-amber-500 text-slate-950",
    triggerOpen:
      "bg-gradient-to-l from-amber-50 via-rose-50 to-violet-50 border-amber-500 ring-2 ring-amber-200 shadow-md text-slate-950",
    badge: "bg-amber-100 text-amber-950 border-amber-300",
    iconBox: "bg-gradient-to-br from-amber-500 to-rose-600 text-white",
    border: "border-amber-400"
  }
};

export interface SelectedProblemCapture {
  id: string;
  title: string;
  categoryId: string;
  categoryLabel: string;
  originalDescription: string;
  importance?: string;
}

export interface ClientConsultationRequest {
  id: string;
  refCode: string;
  submittedAt: string;
  // أ. بيانات المنشأة
  orgName: string;
  sector: string;
  city: string;
  branchesCount?: string;
  // ب. طبيعة الاحتياج
  requestedServices: RequestedServiceOption[];
  problemDescription: string;
  departmentStatus: string;
  additionalDetails?: string;
  optionalAttachmentName?: string;
  // ج. بيانات تشخيصية اختيارية محفوظة تلقائياً دون تغيير واجهة العميل
  selectedProblems?: SelectedProblemCapture[];
  selectedPackage?: string;
  preferredAppointment?: string;
  requestType?: "call_booking" | "intake_form" | "manual";
  clientJourney?: ClientJourneySnapshot;
  // د. بيانات التواصل
  contactName: string;
  jobTitle: string;
  phone: string;
  email: string;
}

interface ClientNeedIntakeFormProps {
  onRequestSubmitted?: (req: ClientConsultationRequest) => void;
  externalSelectedServices?: RequestedServiceOption[];
  externalProblemSummary?: string;
  externalSelectedProblems?: SelectedProblemCapture[];
  onRemoveExternalService?: (serviceId: string) => void;
  onClearExternalServices?: () => void;
  asStandalonePage?: boolean;
  className?: string;
}

const SECTOR_OPTIONS = [
  "الشركات العائلية والقابضة",
  "التجارة والتجزئة",
  "الصناعة والتصنيع",
  "المقاولات والعقارات",
  "الضيافة والمطاعم",
  "الرعاية الصحية والطبية",
  "التقنية والاتصالات",
  "الخدمات اللوجستية والنقل",
  "الخدمات المالية والمهنية",
  "القطاع غير الربحي والأوقاف",
  "قطاع آخر"
];

const DEPARTMENT_STATUS_OPTIONS = [
  {
    value: "لدي إدارة قائمة وأحتاج لتطويرها أو تقييمها",
    label: "لدي إدارة قائمة وأحتاج لتطويرها أو تقييمها",
    hint: "تحديث المنهجيات، سد الفجوات، أو رفع كفاءة التشغيل"
  },
  {
    value: "أحتاج إلى تأسيس الإدارة / الخدمة من الصفر",
    label: "أحتاج إلى تأسيس الإدارة / الخدمة من الصفر",
    hint: "بناء اللوائح، الهيكل، الأدلة، ونظام العمل المتكامل"
  },
  {
    value: "لا توجد إدارة مخصصة وأرغب في إسنادها لخُطى",
    label: "لا توجد إدارة مخصصة وأرغب في إسنادها لخُطى",
    hint: "تنفيذ أو تشغيل مشترك وفق نطاق واضح ومحدد"
  },
  {
    value: "غير متأكد — أرغب في تشخيص فريق خُطى",
    label: "غير متأكد — أرغب في تشخيص فريق خُطى",
    hint: "تحديد الأنسب لمنشأتك خلال المكالمة التشخيصية"
  }
];

function generateRequestRef(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `KHT-REQ-${year}-${suffix}`;
}

export default function ClientNeedIntakeForm({
  onRequestSubmitted,
  externalSelectedServices,
  externalProblemSummary,
  externalSelectedProblems,
  onRemoveExternalService,
  onClearExternalServices,
  asStandalonePage = false,
  className
}: ClientNeedIntakeFormProps) {
  // أ. بيانات المنشأة
  const [orgName, setOrgName] = useState("");
  const [sector, setSector] = useState("");
  const [city, setCity] = useState("");
  const [branchesCount, setBranchesCount] = useState("");

  // ب. طبيعة الاحتياج
  const [requestedServices, setRequestedServices] = useState<RequestedServiceOption[]>([]);
  const [problemDescription, setProblemDescription] = useState("");
  const [departmentStatus, setDepartmentStatus] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [optionalAttachmentName, setOptionalAttachmentName] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ج. بيانات التواصل
  const [contactName, setContactName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customCatalogServices, setCustomCatalogServices] = useState<RequestedServiceOption[]>([]);

  const [submittedRequest, setSubmittedRequest] = useState<ClientConsultationRequest | null>(null);
  const [openDepartmentId, setOpenDepartmentId] = useState<string | null>(null);
  const [dropdownSearchQuery, setDropdownSearchQuery] = useState<string>("");
  const departmentsContainerRef = useRef<HTMLDivElement>(null);
  const lastAutoProblemSummaryRef = useRef<string>("");
  const userEditedProblemRef = useRef<boolean>(false);

  useEffect(() => {
    let active = true;
    void fetchPublicCatalogOverrides().then((overrides) => {
      if (!active || overrides.length === 0) return;
      setCustomCatalogServices(
        overrides.map((item) => ({
          id: `custom-admin-${item.id}`,
          title: item.title,
          department: item.department || "أخرى",
          scopeSummary: item.scopeSummary || `تقديم وتنفيذ نطاق ${item.title}`,
          duration: item.defaultDuration || "تُحدد بعد الجلسة التشخيصية"
        }))
      );
    });
    return () => {
      active = false;
    };
  }, []);

  const departmentsWithOverrides = useMemo(() => {
    if (customCatalogServices.length === 0) return CLIENT_NEED_DEPARTMENTS;
    return CLIENT_NEED_DEPARTMENTS.map((dept) => {
      if (dept.id !== "dept-other-unexpected") return dept;
      const existingTitles = new Set(dept.services.map((s) => s.title.trim()));
      const additions = customCatalogServices.filter(
        (srv) => !existingTitles.has(srv.title.trim())
      );
      if (additions.length === 0) return dept;
      return {
        ...dept,
        services: [...dept.services, ...additions]
      };
    });
  }, [customCatalogServices]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        departmentsContainerRef.current &&
        !departmentsContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDepartmentId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDepartmentId(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isSelected = (id: string) => requestedServices.some((s) => s.id === id);

  const toggleService = (opt: RequestedServiceOption) => {
    const exists = requestedServices.some((s) => s.id === opt.id);
    if (exists && onRemoveExternalService) {
      onRemoveExternalService(opt.id);
    }
    recordJourneyEvent({
      type: exists ? "bundle_remove" : "bundle_add",
      id: opt.id,
      title: opt.title,
      category: opt.department || "نموذج الاحتياج"
    });
    setRequestedServices((prev) =>
      prev.some((s) => s.id === opt.id)
        ? prev.filter((s) => s.id !== opt.id)
        : [...prev, opt]
    );
  };

  useEffect(() => {
    if (!externalSelectedServices) return;
    setRequestedServices((prev) => {
      const externalIds = new Set(externalSelectedServices.map((s) => s.id));
      const manualItems = prev.filter((s) => !s.id.startsWith("bundled-sol-"));
      const existingIds = new Set(manualItems.map((s) => s.id));
      const merged = [
        ...manualItems,
        ...externalSelectedServices.filter((s) => !existingIds.has(s.id))
      ];
      if (
        merged.length === prev.length &&
        merged.every((item, i) => item.id === prev[i]?.id) &&
        externalIds.size >= 0
      ) {
        return prev;
      }
      return merged;
    });
  }, [externalSelectedServices]);

  useEffect(() => {
    if (externalProblemSummary === undefined) return;
    setProblemDescription((prev) => {
      const isAutoControlled =
        !userEditedProblemRef.current ||
        !prev.trim() ||
        prev === lastAutoProblemSummaryRef.current ||
        prev.startsWith("التحديات المختارة:");
      if (isAutoControlled) {
        lastAutoProblemSummaryRef.current = externalProblemSummary;
        userEditedProblemRef.current = false;
        return externalProblemSummary;
      }
      return prev;
    });
  }, [externalProblemSummary]);

  const toggleDepartmentDropdown = (deptId: string) => {
    setDropdownSearchQuery("");
    setOpenDepartmentId((prev) => (prev === deptId ? null : deptId));
  };

  const selectedIdsSet = useMemo(
    () => new Set(requestedServices.map((s) => s.id)),
    [requestedServices]
  );

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOptionalAttachmentName(file.name);
      toast.success(`تم إرفاق الملف الاختياري: ${file.name}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!orgName.trim()) {
      toast.error("يرجى إدخال اسم المنشأة.");
      return;
    }
    if (!sector.trim()) {
      toast.error("يرجى اختيار قطاع المنشأة.");
      return;
    }
    if (!city.trim()) {
      toast.error("يرجى إدخال المدينة.");
      return;
    }
    if (requestedServices.length === 0) {
      toast.error("يرجى اختيار خدمة واحدة على الأقل ضمن الخدمات المطلوبة.");
      return;
    }
    if (!problemDescription.trim()) {
      toast.error("يرجى توضيح المشكلة أو التحدي الذي تواجهه المنشأة.");
      return;
    }
    if (!departmentStatus.trim()) {
      toast.error("يرجى تحديد هل لديك إدارة قائمة أم تحتاج إلى تأسيسها.");
      return;
    }
    if (!contactName.trim() || !jobTitle.trim() || !phone.trim() || !email.trim()) {
      toast.error("يرجى استكمال كافة بيانات التواصل (الاسم، المسمى الوظيفي، الجوال، البريد الإلكتروني).");
      return;
    }
    if (!consentAccepted) {
      toast.error("يرجى الموافقة على سياسة الخصوصية ومعالجة البيانات قبل إرسال الطلب.");
      return;
    }

    setIsSubmitting(true);
    const clientJourney = getClientJourneySnapshot();
    const serverRes = await submitConsultationRequest({
      source: "نموذج أخبرنا باحتياج منشأتك",
      requestType: "intake_form",
      orgName: orgName.trim(),
      sector: sector.trim(),
      city: city.trim(),
      branchesCount: branchesCount.trim() || undefined,
      requestedServices: requestedServices.map((s) => ({
        id: s.id,
        title: s.title,
        department: s.department,
        scopeSummary: s.scopeSummary,
        duration: s.duration
      })),
      problemDescription: problemDescription.trim(),
      departmentStatus,
      additionalDetails: additionalDetails.trim() || undefined,
      optionalAttachmentName,
      selectedProblems:
        externalSelectedProblems && externalSelectedProblems.length > 0
          ? externalSelectedProblems
          : undefined,
      selectedPackage:
        requestedServices.find((s) => s.title.includes("باقة") || s.department.includes("باقة"))?.title ||
        undefined,
      clientJourney,
      contactName: contactName.trim(),
      jobTitle: jobTitle.trim(),
      phone: phone.trim(),
      email: email.trim(),
      consentAccepted: true
    });
    setIsSubmitting(false);

    const requestRecord: ClientConsultationRequest = {
      id: serverRes.id || `req-${Date.now()}`,
      refCode: serverRes.refCode || generateRequestRef(),
      submittedAt: new Date().toISOString(),
      requestType: "intake_form",
      orgName: orgName.trim(),
      sector: sector.trim(),
      city: city.trim(),
      branchesCount: branchesCount.trim() || undefined,
      requestedServices,
      problemDescription: problemDescription.trim(),
      departmentStatus,
      additionalDetails: additionalDetails.trim() || undefined,
      optionalAttachmentName,
      selectedProblems:
        externalSelectedProblems && externalSelectedProblems.length > 0
          ? externalSelectedProblems
          : undefined,
      selectedPackage:
        requestedServices.find((s) => s.title.includes("باقة") || s.department.includes("باقة"))?.title ||
        undefined,
      clientJourney,
      contactName: contactName.trim(),
      jobTitle: jobTitle.trim(),
      phone: phone.trim(),
      email: email.trim()
    };

    try {
      const existingRaw = localStorage.getItem(CLIENT_REQUESTS_STORAGE_KEY);
      const existing: ClientConsultationRequest[] = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = [requestRecord, ...(Array.isArray(existing) ? existing : [])].slice(0, 25);
      localStorage.setItem(CLIENT_REQUESTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    clearClientJourneySession();

    trackLeadEvent("generate_lead", {
      source: "client_need_intake",
      ref_code: requestRecord.refCode,
      services_count: requestRecord.requestedServices.length,
      persisted_on_server: false
    });

    setSubmittedRequest(requestRecord);
    onRequestSubmitted?.(requestRecord);
    toast.success("تم تسجيل طلب الاستشارة بنجاح! يمكنك المتابعة الفورية عبر واتساب لضمان سرعة التواصل. ✓");
  };

  const handleReset = () => {
    setOrgName("");
    setSector("");
    setCity("");
    setBranchesCount("");
    setRequestedServices([]);
    setProblemDescription("");
    setDepartmentStatus("");
    setAdditionalDetails("");
    setOptionalAttachmentName(undefined);
    setContactName("");
    setJobTitle("");
    setPhone("");
    setEmail("");
    setConsentAccepted(false);
    userEditedProblemRef.current = false;
    lastAutoProblemSummaryRef.current = "";
    setSubmittedRequest(null);
  };

  const buildRequestSummaryText = (req: ClientConsultationRequest) => {
    const servicesLines = req.requestedServices.map((s, i) => `  ${i + 1}. ${s.title}`).join("\n");
    return [
      `طلب استشارة جديد — خُطى للاستشارات والتدريب`,
      `الرقم المرجعي: ${req.refCode}`,
      ``,
      `أ. بيانات المنشأة:`,
      `- اسم المنشأة: ${req.orgName}`,
      `- القطاع: ${req.sector}`,
      `- المدينة: ${req.city}`,
      req.branchesCount ? `- عدد الفروع: ${req.branchesCount}` : null,
      ``,
      `ب. طبيعة الاحتياج:`,
      `- الخدمات المطلوبة:\n${servicesLines}`,
      `- المشكلة / التحدي: ${req.problemDescription}`,
      `- وضع الإدارة: ${req.departmentStatus}`,
      req.additionalDetails ? `- وصف إضافي: ${req.additionalDetails}` : null,
      req.optionalAttachmentName ? `- مرفق اختياري: ${req.optionalAttachmentName}` : null,
      ``,
      `ج. بيانات التواصل:`,
      `- المسؤول: ${req.contactName} (${req.jobTitle})`,
      `- الجوال: ${req.phone}`,
      `- البريد الإلكتروني: ${req.email}`
    ]
      .filter(Boolean)
      .join("\n");
  };

  if (submittedRequest) {
    const summaryText = buildRequestSummaryText(submittedRequest);
    return (
      <div
        className={cn(
          "rounded-3xl border-2 border-emerald-300/90 bg-gradient-to-b from-emerald-50/70 via-white to-white p-6 sm:p-8 shadow-md space-y-6 text-right",
          className
        )}
        dir="rtl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-200 pb-5">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <Badge className="bg-emerald-100 text-emerald-900 border border-emerald-300 font-mono text-xs font-black">
                {submittedRequest.refCode}
              </Badge>
              <h3 className="text-lg sm:text-xl font-black text-slate-950">
                تم استلام وتسجيل طلب الاستشارة بنجاح
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-600">
                شكراً لتواصلك مع فريق خُطى. سيراجع مستشارنا احتياج منشأتك ويتواصل معك عبر الجوال أو البريد الإلكتروني لمناقشة الحل المناسب.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-black text-sky-800 block">أ. بيانات المنشأة</span>
            <p className="font-black text-slate-950">{submittedRequest.orgName}</p>
            <p className="font-semibold text-slate-600">
              {submittedRequest.sector} • {submittedRequest.city}
            </p>
            {submittedRequest.branchesCount && (
              <p className="font-semibold text-slate-600">الفروع: {submittedRequest.branchesCount}</p>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-black text-emerald-800 block">
              ب. الخدمات المطلوبة ({submittedRequest.requestedServices.length})
            </span>
            <ul className="space-y-1 font-bold text-slate-800">
              {submittedRequest.requestedServices.map((s) => (
                <li key={s.id} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{s.title}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] font-semibold text-slate-500 pt-1">
              {submittedRequest.departmentStatus}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-black text-amber-800 block">ج. بيانات التواصل</span>
            <p className="font-black text-slate-950">{submittedRequest.contactName}</p>
            <p className="font-semibold text-slate-600">{submittedRequest.jobTitle}</p>
            <p className="font-mono font-bold text-slate-700">{submittedRequest.phone}</p>
            <p className="font-mono font-semibold text-slate-600 truncate">{submittedRequest.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <Button
            type="button"
            onClick={() => {
              const url = `https://wa.me/201287816094?text=${encodeURIComponent(summaryText)}`;
              window.open(url, "_blank");
            }}
            className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer gap-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>متابعة فورية عبر واتساب</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              navigator.clipboard.writeText(summaryText);
              toast.success("تم نسخ ملخص طلب الاستشارة إلى الحافظة");
            }}
            className="h-10 px-4 rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-black text-xs cursor-pointer gap-2"
          >
            <Copy className="w-4 h-4 text-sky-700" />
            <span>نسخ ملخص الطلب</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="h-10 px-4 rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer gap-2 mr-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>تقديم طلب استشارة آخر</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="client-need-intake-form"
      onSubmit={handleSubmit}
      className={cn("space-y-5 text-right", className)}
      dir="rtl"
    >
      {/* Hero Banner */}
      <div className="rounded-2xl border-2 border-emerald-300/80 bg-gradient-to-l from-emerald-900 via-teal-800 to-sky-800 text-white p-5 sm:p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 border border-white/25 text-emerald-100 text-[11px] font-black">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>طلب استشارة مخصصة • خُطى للاستشارات والتدريب</span>
            </span>
            {asStandalonePage ? (
              <h1 className="text-xl sm:text-2xl font-black tracking-tight !text-white">
                أخبرنا باحتياج منشأتك
              </h1>
            ) : (
              <h2 className="text-xl sm:text-2xl font-black tracking-tight !text-white">
                أخبرنا باحتياج منشأتك
              </h2>
            )}
            <p className="text-xs sm:text-sm text-emerald-50/95 font-semibold">
              أجب عن بعض الأسئلة البسيطة، وسيتواصل معك فريق خُطى لمناقشة الحل المناسب.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Badge className="bg-white/15 text-white border border-white/30 text-[11px] font-bold px-3 py-1">
              سريع ومجاني دون التزام
            </Badge>
          </div>
        </div>
      </div>

      {/* Section أ: بيانات المنشأة */}
      <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-900 border border-sky-200 text-xs font-black flex items-center justify-center">
              أ
            </span>
            <span>بيانات المنشأة</span>
          </h3>
          <span className="text-[11px] font-bold text-slate-500">معلومات أساسية لفهم بيئة عملك</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="intake-org-name" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-sky-700" />
              <span>اسم المنشأة</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="intake-org-name"
              type="text"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              placeholder="مثال: شركة آفاق الأعمال"
              className="h-10 text-xs font-bold rounded-xl border-slate-300"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="intake-sector" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-sky-700" />
              <span>القطاع</span>
              <span className="text-rose-600">*</span>
            </label>
            <select
              id="intake-sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full h-10 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="">اختر القطاع...</option>
              {SECTOR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="intake-city" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-sky-700" />
              <span>المدينة</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="intake-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="مثال: الرياض / جدة / الدمام"
              className="h-10 text-xs font-bold rounded-xl border-slate-300"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="intake-branches" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <span>عدد الفروع</span>
              <span className="text-[10.5px] font-bold text-slate-500">(اختياري)</span>
            </label>
            <Input
              id="intake-branches"
              type="text"
              value={branchesCount}
              onChange={(e) => setBranchesCount(e.target.value)}
              placeholder="مثال: 3 فروع"
              className="h-10 text-xs font-bold rounded-xl border-slate-300"
            />
          </div>
        </div>
      </div>

      {/* Section ب: طبيعة الاحتياج */}
      <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-5 shadow-2xs">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
          <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-black flex items-center justify-center">
              ب
            </span>
            <span>طبيعة الاحتياج</span>
          </h3>
          <Badge className="bg-emerald-50 text-emerald-900 border border-emerald-200 text-[11px] font-black">
            الخدمات المختارة: {requestedServices.length}
          </Badge>
        </div>

        {/* 1. الخدمات المطلوبة (اختيار متعدد عبر الأقسام العالمية وقوائمها المنسدلة القابلة للبحث) */}
        <div className="space-y-3" ref={departmentsContainerRef}>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-700" />
              <span>الخدمات المطلوبة (اختر من قوائم الأقسام المنسدلة)</span>
              <span className="text-rose-600">*</span>
            </label>
            <span className="text-[11px] font-semibold text-slate-500">
              اضغط على أي قسم لفتح القائمة المنسدلة والبحث واختيار ما يناسب منشأتك
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            {departmentsWithOverrides.map((dept) => {
              const isOpen = openDepartmentId === dept.id;
              const style = ACCENT_STYLE_MAP[dept.accent];
              const DeptIcon = DEPT_ICON_MAP[dept.id] || Layers;
              const selectedInDeptCount = dept.services.filter((s) =>
                selectedIdsSet.has(s.id)
              ).length;

              const q = isOpen ? dropdownSearchQuery.trim().toLowerCase() : "";
              const filteredServices = q
                ? dept.services.filter(
                    (s) =>
                      s.title.toLowerCase().includes(q) ||
                      s.scopeSummary.toLowerCase().includes(q) ||
                      (s.standardHint && s.standardHint.toLowerCase().includes(q))
                  )
                : dept.services;

              return (
                <div key={dept.id} className="flex flex-col">
                  {/* Department Dropdown Trigger Card */}
                  <button
                    type="button"
                    data-dept-id={dept.id}
                    aria-expanded={isOpen}
                    onClick={() => toggleDepartmentDropdown(dept.id)}
                    className={cn(
                      "w-full p-3 rounded-2xl border-2 text-right transition-all cursor-pointer flex items-center justify-between gap-2.5",
                      isOpen ? style.triggerOpen : style.trigger
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span
                        className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-2xs",
                          style.iconBox
                        )}
                      >
                        <DeptIcon className="w-4 h-4" />
                      </span>

                      <span className="min-w-0 flex-1 text-xs sm:text-[13px] font-black leading-snug text-slate-950">
                        {dept.titleAr}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {selectedInDeptCount > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10.5px] font-black">
                          ✓ {selectedInDeptCount} مختارة
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-white/90 border border-slate-200 text-slate-600 text-[10.5px] font-bold">
                          ({dept.services.length})
                        </span>
                      )}
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-700" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                  </button>

                  {/* Searchable Dropdown Directly Underneath This Department Card (Simple Stacked Rows) */}
                  {isOpen && (
                    <div
                      data-dept-dropdown={dept.id}
                      className={cn(
                        "mt-1.5 rounded-xl border-2 bg-white shadow-md overflow-hidden",
                        style.border
                      )}
                    >
                      {/* Compact Search Input */}
                      <div className="p-2 border-b border-slate-100 bg-slate-50/70">
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <Input
                            type="text"
                            autoFocus
                            value={dropdownSearchQuery}
                            onChange={(e) => setDropdownSearchQuery(e.target.value)}
                            placeholder={`ابحث داخل ${dept.titleAr}...`}
                            className="pr-8 pl-7 h-8 text-xs font-bold rounded-lg border-slate-300 bg-white"
                          />
                          {dropdownSearchQuery && (
                            <button
                              type="button"
                              onClick={() => setDropdownSearchQuery("")}
                              aria-label="مسح البحث داخل القائمة"
                              className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Simple Single-Column Stacked Lines */}
                      <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                        {filteredServices.length === 0 ? (
                          <div className="py-4 px-3 text-center text-xs font-bold text-slate-500">
                            لا توجد خدمة مطابقة لكلمة البحث داخل هذا القسم.
                          </div>
                        ) : (
                          filteredServices.map((opt) => {
                            const selected = isSelected(opt.id);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => toggleService(opt)}
                                aria-pressed={selected}
                                className={cn(
                                  "w-full px-3 py-2 text-right flex items-center justify-between gap-2 text-xs cursor-pointer transition-colors",
                                  selected
                                    ? "bg-emerald-50 text-emerald-950 font-black"
                                    : "bg-white text-slate-800 hover:bg-slate-50 font-bold"
                                )}
                              >
                                <span className="truncate">{opt.title}</span>
                                <span
                                  className={cn(
                                    "w-4 h-4 rounded border flex items-center justify-center shrink-0",
                                    selected
                                      ? "bg-emerald-600 border-emerald-600 text-white"
                                      : "bg-white border-slate-300 text-transparent"
                                  )}
                                >
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>

                      {/* Minimal Dropdown Footer */}
                      <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-600">
                          المختار: <strong className="text-emerald-700">{selectedInDeptCount}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setOpenDepartmentId(null)}
                          className="px-2.5 py-0.5 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-900 border border-slate-300 font-black text-[11px] cursor-pointer"
                        >
                          إغلاق
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {requestedServices.length > 0 && (
            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black text-emerald-950">
                  الخدمات التي تم اختيارها ({requestedServices.length}):
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRequestedServices([]);
                    onClearExternalServices?.();
                  }}
                  className="text-[11px] font-bold text-rose-700 hover:text-rose-900 cursor-pointer"
                >
                  مسح الكل
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {requestedServices.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-emerald-950 border border-emerald-300 text-[11px] font-black shadow-2xs"
                  >
                    <span>{s.title}</span>
                    <button
                      type="button"
                      onClick={() => toggleService(s)}
                      aria-label={`إزالة ${s.title}`}
                      className="text-slate-400 hover:text-rose-700 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. ما المشكلة التي تواجهها؟ */}
        <div className="space-y-1.5">
          <label htmlFor="intake-problem" className="text-xs font-black text-slate-800 block">
            <span>ما المشكلة التي تواجهها؟</span>
            <span className="text-rose-600 mr-1">*</span>
          </label>
          <textarea
            id="intake-problem"
            rows={3}
            value={problemDescription}
            onChange={(e) => {
              userEditedProblemRef.current = e.target.value.trim().length > 0;
              setProblemDescription(e.target.value);
            }}
            placeholder="اشرح باختصار التحديات التشغيلية أو الرقابية أو التقنية الحالية التي ترغب في معالجتها..."
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* 3. هل لديك إدارة قائمة للخدمة أم تحتاج إلى تأسيسها؟ */}
        <div className="space-y-2">
          <label className="text-xs font-black text-slate-800 block">
            <span>هل لديك إدارة قائمة للخدمة أم تحتاج إلى تأسيسها؟</span>
            <span className="text-rose-600 mr-1">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DEPARTMENT_STATUS_OPTIONS.map((opt) => {
              const active = departmentStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDepartmentStatus(opt.value)}
                  aria-pressed={active}
                  className={cn(
                    "p-3 rounded-xl border-2 text-right transition-all cursor-pointer flex items-start gap-2.5",
                    active
                      ? "bg-sky-50 border-sky-600 shadow-xs"
                      : "bg-slate-50/70 border-slate-200 hover:bg-slate-100/70"
                  )}
                >
                  <span
                    className={cn(
                      "w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0",
                      active ? "border-sky-600 bg-sky-600" : "border-slate-400 bg-white"
                    )}
                  >
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </span>
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-slate-900 block">{opt.label}</span>
                    <span className="text-[11px] font-semibold text-slate-500 block">{opt.hint}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. وصف إضافي للاحتياج (اختياري) + مرفق اختياري */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
          <div className="md:col-span-8 space-y-1.5">
            <label htmlFor="intake-additional" className="text-xs font-black text-slate-800 block">
              <span>وصف إضافي للاحتياج</span>
              <span className="text-[10.5px] font-bold text-slate-500 mr-1.5">(اختياري)</span>
            </label>
            <textarea
              id="intake-additional"
              rows={2}
              value={additionalDetails}
              onChange={(e) => setAdditionalDetails(e.target.value)}
              placeholder="أي تفاصيل أو أهداف أو أولويات إضافية تود مشاركتها مع فريق خُطى..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="md:col-span-4 space-y-1.5">
            <span className="text-xs font-black text-slate-800 block">
              مرفقات داعمة <span className="text-[10.5px] font-bold text-slate-500">(اختياري — غير إلزامي)</span>
            </span>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFilePick}
              className="hidden"
            />
            <div className="p-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="h-8 text-[11px] font-bold rounded-lg bg-white border-slate-300 cursor-pointer gap-1.5 w-full justify-center"
              >
                <Paperclip className="w-3.5 h-3.5 text-sky-700" />
                <span>{optionalAttachmentName ? "تغيير الملف الاختياري" : "إرفاق ملف تعريفي (اختياري)"}</span>
              </Button>
              {optionalAttachmentName ? (
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  <span className="flex items-center gap-1 truncate">
                    <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{optionalAttachmentName}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setOptionalAttachmentName(undefined)}
                    className="text-rose-600 hover:text-rose-800 cursor-pointer shrink-0 mr-1"
                    aria-label="إزالة الملف"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <span className="text-[10.5px] font-semibold text-slate-500 text-center">
                  يمكنك الإرسال مباشرة دون رفع أي مستندات
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section ج: بيانات التواصل */}
      <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 border border-amber-200 text-xs font-black flex items-center justify-center">
              ج
            </span>
            <span>بيانات التواصل</span>
          </h3>
          <span className="text-[11px] font-bold text-slate-500">للتواصل معك وترتيب المكالمة التشخيصية</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="intake-contact-name" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>اسم المسؤول</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="intake-contact-name"
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="مثال: أ. عبدالله المنصور"
              className="h-10 text-xs font-bold rounded-xl border-slate-300"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="intake-job-title" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <span>المسمى الوظيفي</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="intake-job-title"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="مثال: المدير التنفيذي"
              className="h-10 text-xs font-bold rounded-xl border-slate-300"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="intake-phone" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              <span>رقم الجوال</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="intake-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+966 5X XXX XXXX"
              className="h-10 text-xs font-bold rounded-xl border-slate-300 dir-ltr text-right"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="intake-email" className="text-xs font-black text-slate-800 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-amber-600" />
              <span>البريد الإلكتروني</span>
              <span className="text-rose-600">*</span>
            </label>
            <Input
              id="intake-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="h-10 text-xs font-bold rounded-xl border-slate-300 dir-ltr text-right"
            />
          </div>
        </div>

        {/* PDPL Consent Checkbox */}
        <label
          htmlFor="intake-pdpl-consent"
          className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 cursor-pointer text-xs text-slate-700 font-semibold leading-relaxed"
        >
          <input
            id="intake-pdpl-consent"
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 shrink-0 cursor-pointer"
          />
          <span>
            أوافق على{" "}
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-800 underline font-black hover:text-sky-600"
            >
              سياسة الخصوصية وحماية البيانات الشخصية
            </a>{" "}
            و{" "}
            <a
              href="/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-800 underline font-black hover:text-sky-600"
            >
              الشروط والأحكام
            </a>{" "}
            ومعالجة بيانات طلبي لغرض التواصل الاستشاري فقط.
          </span>
        </label>

        {/* Submit Bar */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] font-semibold text-slate-500">
            تعامل بياناتك بسرية تامة وفق اتفاقية عدم الإفصاح المهنية المعتمدة لدى خُطى.
          </p>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 px-7 rounded-xl bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm shadow-md cursor-pointer gap-2 shrink-0 disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? "جارٍ إرسال الطلب..." : "إرسال طلب الاستشارة"}</span>
          </Button>
        </div>
      </div>
    </form>
  );
}
