// src/components/internal-audit/TechnicalFinancialProposalBuilder.tsx
// =========================================================================
// قسم إعداد العرض الفني والمالي الرسمي — ما بعد الاجتماع أو المكالمة الهاتفية
// يتيح اختيار خدمات محددة أو فرعية من كافة الأقسام أو إضافة بنود مخصصة،
// إدخال السعر يدوياً لكل خدمة، والمعاينة والطباعة الرسمية بشعار واسم ولوجو خُطى.
// =========================================================================

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Download,
  Eye,
  FilePlus2,
  FileText,
  Inbox,
  Layers,
  Loader2,
  Mail,
  MessageCircle,
  Package,
  PhoneCall,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Search,
  Send,
  Sparkles,
  Trash2,
  Users,
  Video,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  CLIENT_REQUESTS_STORAGE_KEY,
  ClientConsultationRequest
} from "./ClientNeedIntakeForm";
import {
  ALL_CONSULTING_SERVICES,
  CONSULTING_PACKAGES_BUNDLES
} from "@/data/consultingServicesDirectoryData";
import { IT_CONSULTING_UNITS } from "@/data/itServicesDirectoryData";
import {
  CURRENCY_META,
  CurrencyCode,
  MEETING_CHANNEL_LABELS,
  MeetingChannel,
  ProposalData,
  ProposalLineItem,
  calculateProposalTotals,
  downloadTechnicalFinancialProposalPdf,
  formatMoney,
  parseNumericInput,
  printTechnicalFinancialProposal
} from "@/lib/generateTechnicalFinancialProposal";

interface TechnicalFinancialProposalBuilderProps {
  onReturnToAll?: () => void;
  className?: string;
  embeddedMode?: boolean;
  externalProposal?: ProposalData | null;
  externalLoadKey?: number;
  pendingServiceToAdd?: { key: number; item: Omit<ProposalLineItem, "id"> } | null;
  activeRecordMeta?: {
    recordId?: string;
    leadId?: string;
    version?: number;
    status?: "draft" | "sent" | "accepted" | "rejected";
  } | null;
  defaultSettings?: {
    currency: CurrencyCode;
    vatRate: number;
    validDays: number;
    paymentTerms: string;
    additionalNotes?: string;
  };
  onSaveProposalToRegistry?: (proposal: ProposalData, status: "draft" | "sent") => void;
}

type CatalogTab = "consulting" | "it" | "bundles" | "custom";
type ApprovalStatus = "draft" | "sent_for_approval";

const STORAGE_KEY = "khuta_proposal_builder_draft_v1";

function generateDocRef(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `KHT-Q-${year}-${suffix}`;
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function createEmptyProposal(): ProposalData {
  const today = getTodayIso();
  return {
    docRef: generateDocRef(),
    issueDate: today,
    validDays: 14,
    meetingChannel: "phone",
    meetingDate: today,
    meetingSummary: "",
    clientOrg: "",
    clientContact: "",
    clientRole: "",
    clientPhone: "",
    clientEmail: "",
    currency: "SAR",
    vatRate: 15,
    discountAmount: "",
    paymentTerms: "50% دفعة مقدمة عند التعميد، و50% عند تسليم المخرجات النهائية المعتمدة.",
    additionalNotes: "يبدأ التنفيذ خلال 48 ساعة من استلام التعميد والبيانات الأولية.",
    items: []
  };
}

function createSampleProposal(): ProposalData {
  const today = getTodayIso();
  return {
    docRef: generateDocRef(),
    issueDate: today,
    validDays: 15,
    meetingChannel: "phone",
    meetingDate: today,
    meetingSummary:
      "بناءً على المكالمة الاستشارية مع الإدارة، تم الاتفاق على تنفيذ 4 مسارات ذات أولوية تشمل المراجعة المالية، الفحص الضريبي، تطوير الموقع المؤسسي، وبناء منظومة الملفات الرقمية لإدارة المشتريات.",
    clientOrg: "شركة آفاق الأعمال التجارية",
    clientContact: "أ. عبدالله المنصور",
    clientRole: "المدير التنفيذي",
    clientPhone: "+966 50 000 0000",
    clientEmail: "info@afaq-company.sa",
    currency: "SAR",
    vatRate: 15,
    discountAmount: "",
    paymentTerms: "50% دفعة مقدمة عند التعميد، و50% عند التسليم النهائي والاعتماد.",
    additionalNotes: "يشمل العرض تسليم كافة النماذج والملفات القابلة للتعديل والتدريب العملي للفريق.",
    items: [
      {
        id: `item-${Date.now()}-1`,
        title: "مراجعة داخلية للإدارة المالية",
        department: "المراجعة الداخلية والحوكمة",
        scopeSummary:
          "فحص الدورة المستندية والمالية، مراجعة الضوابط الداخلية، تدقيق التسويات البنكية والذمم، وإصدار تقرير الملاحظات والتوصيات.",
        duration: "3 أسابيع",
        price: "18000"
      },
      {
        id: `item-${Date.now()}-2`,
        title: "فحص ضريبي وزكوي شامل",
        department: "الفحص المالي والضريبي",
        scopeSummary:
          "فحص الإقرارات الضريبية والزكوية، مطابقة الفوترة الإلكترونية، وكشف الفروقات والمخاطر قبل الفحص النظامي.",
        duration: "أسبوعان",
        price: "12000"
      },
      {
        id: `item-${Date.now()}-3`,
        title: "إنشاء وتطوير موقع ويب للمؤسسة",
        department: "المسار التقني والذكاء الاصطناعي",
        scopeSummary:
          "تصميم وبرمجة موقع تعريفي احترافي متجاوب بالكامل مع ربط النطاق وشهادة الأمان والتشفير ولوحة إدارة محتوى وتهيئة الأداء.",
        duration: "3 أسابيع",
        price: "9500"
      },
      {
        id: `item-${Date.now()}-4`,
        title: "خدمة إنشاء ملفات رقمية لإدارة المشتريات",
        department: "التشغيل والأنظمة الإدارية",
        scopeSummary:
          "تصميم وبناء قوالب ونماذج رقمية مؤتمتة لطلبات الشراء، تقييم الموردين، مقارنة العروض، ومصفوفة اعتمادات المشتريات.",
        duration: "أسبوعان",
        price: "6500"
      }
    ]
  };
}

const QUICK_POPULAR_SERVICES: Array<{
  title: string;
  department: string;
  scopeSummary: string;
  duration: string;
}> = [
  {
    title: "مراجعة داخلية للإدارة المالية",
    department: "المراجعة الداخلية والحوكمة",
    scopeSummary:
      "فحص الدورة المستندية والمالية، مراجعة الضوابط الداخلية، تدقيق التسويات البنكية، وإصدار تقرير الملاحظات والتوصيات.",
    duration: "3 أسابيع"
  },
  {
    title: "فحص ضريبي وزكوي شامل",
    department: "الفحص المالي والضريبي",
    scopeSummary:
      "فحص الإقرارات الضريبية والزكوية، مطابقة الفوترة الإلكترونية، وكشف الفروقات المحتملة.",
    duration: "أسبوعان"
  },
  {
    title: "إنشاء موقع ويب للمؤسسة",
    department: "المسار التقني والذكاء الاصطناعي",
    scopeSummary:
      "تصميم وبرمجة موقع إلكتروني مؤسسي متجاوب مع النطاق والاستضافة وشهادة الأمان والتشفير ولوحة التحكم.",
    duration: "3 أسابيع"
  },
  {
    title: "خدمة إنشاء ملفات رقمية لإدارة المشتريات",
    department: "التشغيل والأنظمة الإدارية",
    scopeSummary:
      "إعداد ملفات ونماذج رقمية مؤتمتة لطلبات الشراء، تأهيل الموردين، ومصفوفة التعميد والرقابة.",
    duration: "أسبوعان"
  },
  {
    title: "تأسيس لائحة الصلاحيات المالية والإدارية",
    department: "الحوكمة ومجالس الإدارة",
    scopeSummary:
      "بناء مصفوفة تفويض الصلاحيات المالية والإدارية وفصل المهام المتعارضة واعتمادها.",
    duration: "2 - 3 أسابيع"
  },
  {
    title: "إطلاق وتشغيل المشروع الرقمي على السيرفر",
    department: "المسار التقني والذكاء الاصطناعي",
    scopeSummary:
      "رفع المشروع على بيئة الإنتاج الفعلية، ربط النطاق وسجلاته وشهادة الأمان، تهيئة قاعدة البيانات والنسخ الاحتياطي.",
    duration: "3 - 7 أيام"
  }
];

function splitTitleDesc(text: string): { title: string; desc: string } {
  const idx = text.indexOf(":");
  if (idx > -1 && idx < 55) {
    return { title: text.slice(0, idx).trim(), desc: text.slice(idx + 1).trim() };
  }
  return { title: text, desc: "" };
}

function loadStoredClientRequests(): ClientConsultationRequest[] {
  try {
    const raw = localStorage.getItem(CLIENT_REQUESTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function TechnicalFinancialProposalBuilder({
  onReturnToAll,
  className,
  embeddedMode = false,
  externalProposal,
  externalLoadKey,
  pendingServiceToAdd,
  activeRecordMeta,
  defaultSettings,
  onSaveProposalToRegistry
}: TechnicalFinancialProposalBuilderProps) {
  const [clientRequests, setClientRequests] = useState<ClientConsultationRequest[]>(() =>
    loadStoredClientRequests()
  );
  const [isRequestsDrawerOpen, setIsRequestsDrawerOpen] = useState<boolean>(false);
  const [approvalStatus, setApprovalStatus] = useState<ApprovalStatus>("draft");
  const [isApprovalDialogOpen, setIsApprovalDialogOpen] = useState<boolean>(false);

  const [proposal, setProposal] = useState<ProposalData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProposalData;
        if (parsed && Array.isArray(parsed.items)) {
          return parsed;
        }
      }
    } catch {
      // ignore invalid storage
    }
    return createEmptyProposal();
  });

  const [catalogTab, setCatalogTab] = useState<CatalogTab>("consulting");
  const [catalogSearch, setCatalogSearch] = useState<string>("");
  const [expandedServiceIds, setExpandedServiceIds] = useState<Record<string, boolean>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);

  // Manual custom service inputs
  const [customTitle, setCustomTitle] = useState<string>("");
  const [customDept, setCustomDept] = useState<string>("خدمة مخصصة");
  const [customScope, setCustomScope] = useState<string>("");
  const [customDuration, setCustomDuration] = useState<string>("أسبوعان");
  const [customPrice, setCustomPrice] = useState<string>("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(proposal));
    } catch {
      // ignore storage quota errors
    }
  }, [proposal]);

  useEffect(() => {
    if (!externalProposal || !externalLoadKey) return;
    setProposal(externalProposal);
    setApprovalStatus(
      activeRecordMeta?.status && activeRecordMeta.status !== "draft"
        ? "sent_for_approval"
        : "draft"
    );
  }, [externalLoadKey]);

  useEffect(() => {
    if (!pendingServiceToAdd || !pendingServiceToAdd.key) return;
    const newItem: ProposalLineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...pendingServiceToAdd.item
    };
    setProposal((prev) => ({ ...prev, items: [...prev.items, newItem] }));
    toast.success(`تمت إضافة "${pendingServiceToAdd.item.title}" إلى العرض الفني والمالي`);
  }, [pendingServiceToAdd?.key]);

  const totals = useMemo(() => calculateProposalTotals(proposal), [proposal]);

  const filteredConsulting = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return ALL_CONSULTING_SERVICES;
    return ALL_CONSULTING_SERVICES.filter(
      (s) =>
        s.titleAr.toLowerCase().includes(q) ||
        s.shortTitle.toLowerCase().includes(q) ||
        s.pillarTitle.toLowerCase().includes(q) ||
        s.servicePoints.some((p) => p.toLowerCase().includes(q))
    );
  }, [catalogSearch]);

  const filteredItUnits = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return IT_CONSULTING_UNITS;
    return IT_CONSULTING_UNITS.filter(
      (u) =>
        u.titleAr.toLowerCase().includes(q) ||
        u.categoryLabel.toLowerCase().includes(q) ||
        u.capabilities.some((c) => c.toLowerCase().includes(q))
    );
  }, [catalogSearch]);

  const filteredBundles = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return CONSULTING_PACKAGES_BUNDLES;
    return CONSULTING_PACKAGES_BUNDLES.filter(
      (b) =>
        b.titleAr.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.keyBenefits.some((k) => k.toLowerCase().includes(q))
    );
  }, [catalogSearch]);

  const addLineItem = (item: Omit<ProposalLineItem, "id">) => {
    const newItem: ProposalLineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...item
    };
    setProposal((prev) => ({ ...prev, items: [...prev.items, newItem] }));
    toast.success(`تمت إضافة "${item.title}" إلى العرض الفني والمالي`);
  };

  const updateLineItem = (id: string, patch: Partial<ProposalLineItem>) => {
    setProposal((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item))
    }));
  };

  const removeLineItem = (id: string) => {
    setProposal((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id)
    }));
  };

  const moveLineItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= proposal.items.length) return;
    setProposal((prev) => {
      const next = [...prev.items];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, items: next };
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedServiceIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) {
      toast.error("يرجى إدخال اسم الخدمة المخصصة أولاً");
      return;
    }
    addLineItem({
      title: customTitle.trim(),
      department: customDept.trim() || "خدمة مخصصة",
      scopeSummary: customScope.trim(),
      duration: customDuration.trim() || "حسب الاتفاق",
      price: customPrice.trim()
    });
    setCustomTitle("");
    setCustomScope("");
    setCustomPrice("");
  };

  const handlePrint = async () => {
    if (proposal.items.length === 0) {
      toast.error("أضف خدمة واحدة على الأقل قبل طباعة عرض السعر.");
      return;
    }
    if (isPrinting) return;
    setIsPrinting(true);
    try {
      await printTechnicalFinancialProposal(proposal);
    } catch {
      toast.error("تعذر فتح نافذة الطباعة حالياً.");
    } finally {
      setIsPrinting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (proposal.items.length === 0) {
      toast.error("أضف خدمة واحدة على الأقل قبل تحميل العرض.");
      return;
    }
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    toast.info("جاري تجهيز وتصدير العرض الفني والمالي للطباعة...");
    try {
      await downloadTechnicalFinancialProposalPdf(proposal);
      toast.success("تم تحميل العرض الفني والمالي بشعار خُطى بنجاح ✓");
    } catch {
      toast.error("تعذر توليد ملف العرض حالياً، يمكنك استخدام زر الطباعة المباشرة.");
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handleLoadSample = () => {
    setProposal(createSampleProposal());
    setApprovalStatus("draft");
    toast.success("تم تحميل نموذج عملي من 4 خدمات جاهز للتعديل والطباعة");
  };

  const handleResetProposal = () => {
    const empty = createEmptyProposal();
    if (defaultSettings) {
      empty.currency = defaultSettings.currency;
      empty.vatRate = defaultSettings.vatRate;
      empty.validDays = defaultSettings.validDays;
      empty.paymentTerms = defaultSettings.paymentTerms;
      if (defaultSettings.additionalNotes) {
        empty.additionalNotes = defaultSettings.additionalNotes;
      }
    }
    setProposal(empty);
    setApprovalStatus("draft");
    toast.info("تم فتح مسودة عرض فني ومالي جديدة");
  };

  const handleImportClientRequest = (req: ClientConsultationRequest) => {
    const today = getTodayIso();
    const summaryParts = [
      `بناءً على طلب الاستشارة المرجعي (${req.refCode}) لـ ${req.orgName} (${req.sector} - ${req.city}${req.branchesCount ? `، عدد الفروع: ${req.branchesCount}` : ""}).`,
      `التحدي / المشكلة: ${req.problemDescription}`,
      `وضع الإدارة: ${req.departmentStatus}`,
      req.additionalDetails ? `تفاصيل إضافية: ${req.additionalDetails}` : null
    ].filter(Boolean);

    const importedItems: ProposalLineItem[] = req.requestedServices.map((srv, idx) => ({
      id: `item-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      title: srv.title,
      department: srv.department,
      scopeSummary: srv.scopeSummary,
      duration: srv.duration,
      price: ""
    }));

    setProposal((prev) => ({
      ...prev,
      docRef: generateDocRef(),
      issueDate: today,
      meetingChannel: "phone",
      meetingDate: today,
      clientOrg: req.orgName,
      clientContact: req.contactName,
      clientRole: req.jobTitle,
      clientPhone: req.phone,
      clientEmail: req.email,
      meetingSummary: summaryParts.join(" — "),
      items: importedItems
    }));
    setApprovalStatus("draft");
    setIsRequestsDrawerOpen(false);
    toast.success(`تمت تعبئة بيانات العرض من طلب "${req.orgName}" بنجاح. يمكنك الآن إدخال السعر يدوياً لكل خدمة.`);
  };

  const handleOpenApprovalModal = () => {
    if (proposal.items.length === 0) {
      toast.error("أضف خدمة واحدة على الأقل قبل إرسال العرض للموافقة.");
      return;
    }
    setIsApprovalDialogOpen(true);
  };

  const buildApprovalMessage = () => {
    const itemLines = proposal.items
      .map(
        (it, i) =>
          `${i + 1}. ${it.title} — ${
            it.price.trim() !== ""
              ? formatMoney(parseNumericInput(it.price), proposal.currency)
              : "يُحدد حسب النطاق"
          }`
      )
      .join("\n");

    return [
      `السلام عليكم ورحمة الله وبركاته،`,
      `العرض الفني والمالي المقدم للموافقة والتعميد — خُطى للاستشارات والتدريب`,
      `الرقم المرجعي: ${proposal.docRef}`,
      `الجهة المستفيدة: ${proposal.clientOrg || "غير محددة"}`,
      `المسؤول: ${proposal.clientContact || "الإدارة التنفيذية"}${proposal.clientRole ? ` (${proposal.clientRole})` : ""}`,
      `الخدمات المختارة (${proposal.items.length}):`,
      itemLines,
      ``,
      `الإجمالي النهائي شامل الضريبة: ${formatMoney(totals.grandTotal, proposal.currency)}`,
      `صلاحية العرض: ${proposal.validDays} يوماً من تاريخ ${proposal.issueDate}`
    ].join("\n");
  };

  const handleSendApprovalWhatsApp = () => {
    const msg = buildApprovalMessage();
    setApprovalStatus("sent_for_approval");
    onSaveProposalToRegistry?.(proposal, "sent");
    window.open(`https://wa.me/201287816094?text=${encodeURIComponent(msg)}`, "_blank");
    toast.success("تم تجهيز رسالة إرسال العرض للموافقة عبر واتساب وحفظه في سجل العروض ✓");
  };

  const handleSendApprovalEmail = () => {
    const subject = `العرض الفني والمالي للموافقة (${proposal.docRef}) — ${proposal.clientOrg || "خُطى للاستشارات والتدريب"}`;
    const body = buildApprovalMessage();
    setApprovalStatus("sent_for_approval");
    onSaveProposalToRegistry?.(proposal, "sent");
    const recipient = proposal.clientEmail ? proposal.clientEmail.trim() : "";
    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("تم فتح البريد الإلكتروني لإرسال العرض للموافقة وحفظه في سجل العروض ✓");
  };

  const handleCopyApprovalMessage = () => {
    const msg = buildApprovalMessage();
    navigator.clipboard.writeText(msg);
    setApprovalStatus("sent_for_approval");
    onSaveProposalToRegistry?.(proposal, "sent");
    toast.success("تم نسخ ملخص العرض وتحديث حالته إلى (مرسل للموافقة) ✓");
  };

  return (
    <div className={cn("space-y-5 text-foreground", className)} dir="rtl">
      {/* =================================================================== */}
      {/* 1. EXECUTIVE ACTION HEADER BAR (قسم خاص بإدارة خُطى)               */}
      {/* =================================================================== */}
      <div className="rounded-2xl border-2 border-sky-300/80 bg-gradient-to-l from-[#06152B] via-[#0B2948] to-[#0369A1] text-white p-4 sm:p-5 shadow-md">
        <div className="flex flex-col gap-3.5">
          <div className="space-y-1.5 text-right">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/15 border border-white/25 text-sky-100 text-[11px] font-black">
                <FileText className="w-3.5 h-3.5 text-amber-300" />
                <span>قسم خاص بإدارة خُطى • إعداد العرض الفني والمالي</span>
              </span>
              <Badge className="bg-emerald-400/20 text-emerald-100 border border-emerald-300/40 font-mono text-[11px] font-black">
                {proposal.docRef}
              </Badge>
              {activeRecordMeta?.version && (
                <Badge className="bg-white/20 text-white border border-white/30 font-mono text-[11px] font-black">
                  v{activeRecordMeta.version}
                </Badge>
              )}
              <Badge
                className={cn(
                  "text-[11px] font-black border",
                  approvalStatus === "sent_for_approval"
                    ? "bg-emerald-500 text-white border-emerald-300"
                    : "bg-amber-400/20 text-amber-100 border-amber-300/40"
                )}
              >
                {approvalStatus === "sent_for_approval" ? "تم الإرسال للموافقة ✓" : "مسودة قيد الإعداد"}
              </Badge>
            </div>
            <h2 className="text-lg sm:text-2xl font-black tracking-tight !text-white">
              إعداد العرض الفني والمالي المعتمد
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/95 font-semibold">
              قسم خاص بإدارة خُطى • يتم تعبئته بعد مكالمة العميل ويُرسل للموافقة — اختر الخدمات من جميع الأقسام وأدخل السعر يدوياً ثم اطبع أو أرسل عرض السعر الرسمي.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/15">
            {!embeddedMode && onReturnToAll && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onReturnToAll}
                className="h-9 text-xs font-black rounded-xl bg-white/10 hover:bg-white/20 text-white border-white/30 cursor-pointer gap-1.5"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>العودة إلى كافة الخدمات</span>
              </Button>
            )}

            {onSaveProposalToRegistry && (
              <Button
                type="button"
                size="sm"
                onClick={() => onSaveProposalToRegistry(proposal, "draft")}
                className="h-9 px-3.5 text-xs font-black rounded-xl bg-white hover:bg-sky-50 text-[#0C457D] border border-white cursor-pointer shadow-sm gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>حفظ في سجل العروض</span>
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleLoadSample}
              className="h-9 text-xs font-black rounded-xl bg-amber-400/95 hover:bg-amber-300 text-slate-950 border-amber-300 cursor-pointer gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>تعبئة مثال جاهز (4 خدمات)</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleResetProposal}
              className="h-9 text-xs font-bold rounded-xl bg-white/10 hover:bg-white/20 text-white border-white/25 cursor-pointer gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>عرض جديد</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsPreviewOpen(true)}
              className="h-9 text-xs font-black rounded-xl bg-white hover:bg-slate-100 text-slate-950 border-white cursor-pointer gap-1.5"
            >
              <Eye className="w-3.5 h-3.5 text-sky-700" />
              <span>معاينة العرض الرسمي</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isDownloadingPdf}
              onClick={handleDownloadPdf}
              className="h-9 text-xs font-black rounded-xl bg-sky-100 hover:bg-white text-sky-950 border-sky-200 cursor-pointer gap-1.5"
            >
              {isDownloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-sky-700" />
              )}
              <span>تحميل العرض</span>
            </Button>

            <Button
              type="button"
              size="sm"
              disabled={isPrinting}
              onClick={handlePrint}
              className="h-9 px-4 text-xs font-black rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer shadow-md gap-1.5"
            >
              {isPrinting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Printer className="w-3.5 h-3.5" />
              )}
              <span>طباعة عرض السعر</span>
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={handleOpenApprovalModal}
              className="h-9 px-4 text-xs font-black rounded-xl bg-gradient-to-l from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 cursor-pointer shadow-md gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>إرسال للموافقة</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Incoming Client Requests from Section 2 (استيراد طلبات العملاء بعد المكالمة) */}
      <div className="bg-emerald-50/60 border-2 border-emerald-200/90 rounded-2xl p-3.5 sm:p-4 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Inbox className="w-4 h-4 text-emerald-700" />
            <span className="text-xs sm:text-sm font-black text-slate-950">
              طلبات الاحتياج الواردة من العملاء ({clientRequests.length})
            </span>
            <span className="text-[11px] font-semibold text-slate-600 hidden sm:inline">
              — استورد بيانات العميل والخدمات المختارة بعد المكالمة لإدخال السعر وإرسالها للموافقة
            </span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setClientRequests(loadStoredClientRequests());
              setIsRequestsDrawerOpen((v) => !v);
            }}
            className="h-8 text-xs font-black rounded-xl bg-white border-emerald-300 text-emerald-900 hover:bg-emerald-100 cursor-pointer gap-1.5"
          >
            {isRequestsDrawerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{isRequestsDrawerOpen ? "إخفاء الطلبات" : "عرض الطلبات الواردة"}</span>
          </Button>
        </div>

        {isRequestsDrawerOpen && (
          <div className="space-y-2 pt-2 border-t border-emerald-200/80">
            {clientRequests.length === 0 ? (
              <p className="text-xs font-semibold text-slate-600 py-2">
                لا توجد طلبات واردة مسجلة محلياً حتى الآن. عند إرسال العميل لنموذج «أخبرنا باحتياج منشأتك» سيظهر طلبه هنا مباشرة.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {clientRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3 rounded-xl bg-white border border-emerald-200 flex flex-col justify-between gap-2.5 shadow-2xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-slate-950">{req.orgName}</span>
                        <Badge className="bg-emerald-100 text-emerald-900 border border-emerald-200 font-mono text-[10px] font-black">
                          {req.refCode}
                        </Badge>
                      </div>
                      <p className="text-[11px] font-bold text-slate-600">
                        {req.sector} • {req.city} • {req.contactName} ({req.jobTitle})
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 line-clamp-2">
                        الخدمات ({req.requestedServices.length}):{" "}
                        {req.requestedServices.map((s) => s.title).join("، ")}
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleImportClientRequest(req)}
                      className="h-8 text-[11px] font-black rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer w-full gap-1.5"
                    >
                      <FilePlus2 className="w-3.5 h-3.5" />
                      <span>تعبئة العرض من هذا الطلب (بعد المكالمة)</span>
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* 2. CLIENT, MEETING / CALL CONTEXT & PRICING SETTINGS                */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Meeting / Phone Call Link & Client Data (8 cols) */}
        <div className="lg:col-span-8 bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
            <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              <span>ربط العرض ببيانات الاجتماع / المكالمة والعميل</span>
            </h3>
            <span className="text-[11px] font-bold text-slate-500">
              يُحفظ تلقائياً كمسودة محلية
            </span>
          </div>

          {/* Meeting Channel Buttons + Date */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-8 space-y-1.5">
              <label className="text-xs font-black text-slate-700 block">
                وسيلة التواصل المرجعية مع العميل
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "phone", label: "مكالمة هاتفية", icon: PhoneCall },
                    { id: "online", label: "اجتماع أونلاين", icon: Video },
                    { id: "in_person", label: "اجتماع حضوري", icon: Users }
                  ] as const
                ).map((ch) => {
                  const Icon = ch.icon;
                  const active = proposal.meetingChannel === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setProposal((p) => ({ ...p, meetingChannel: ch.id }))}
                      className={cn(
                        "px-2.5 py-2 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all",
                        active
                          ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300"
                      )}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{ch.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-4 space-y-1.5">
              <label className="text-xs font-black text-slate-700 block">
                تاريخ الاجتماع / المكالمة
              </label>
              <Input
                type="date"
                value={proposal.meetingDate}
                onChange={(e) => setProposal((p) => ({ ...p, meetingDate: e.target.value }))}
                className="h-9 text-xs font-bold rounded-xl border-slate-300"
              />
            </div>
          </div>

          {/* Client Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">اسم المؤسسة / الشركة</label>
              <Input
                type="text"
                value={proposal.clientOrg}
                onChange={(e) => setProposal((p) => ({ ...p, clientOrg: e.target.value }))}
                placeholder="مثال: شركة آفاق الأعمال"
                className="h-9 text-xs font-bold rounded-xl border-slate-300"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">اسم العميل / المسؤول</label>
              <Input
                type="text"
                value={proposal.clientContact}
                onChange={(e) => setProposal((p) => ({ ...p, clientContact: e.target.value }))}
                placeholder="مثال: أ. عبدالله المنصور"
                className="h-9 text-xs font-bold rounded-xl border-slate-300"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">المنصب الوظيفي</label>
              <Input
                type="text"
                value={proposal.clientRole}
                onChange={(e) => setProposal((p) => ({ ...p, clientRole: e.target.value }))}
                placeholder="مثال: المدير التنفيذي"
                className="h-9 text-xs font-bold rounded-xl border-slate-300"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">رقم الجوال</label>
              <Input
                type="text"
                value={proposal.clientPhone}
                onChange={(e) => setProposal((p) => ({ ...p, clientPhone: e.target.value }))}
                placeholder="+966 5X XXX XXXX"
                className="h-9 text-xs font-bold rounded-xl border-slate-300 dir-ltr text-right"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-black text-slate-700 block">البريد الإلكتروني</label>
              <Input
                type="email"
                value={proposal.clientEmail}
                onChange={(e) => setProposal((p) => ({ ...p, clientEmail: e.target.value }))}
                placeholder="client@company.com"
                className="h-9 text-xs font-bold rounded-xl border-slate-300 dir-ltr text-right"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-slate-700 block">
              ملخص ما تم الاتفاق عليه في الاجتماع / المكالمة
            </label>
            <textarea
              rows={2}
              value={proposal.meetingSummary}
              onChange={(e) => setProposal((p) => ({ ...p, meetingSummary: e.target.value }))}
              placeholder="اكتب ملخص الاحتياجات والبنود المتفق عليها مع العميل أثناء الجلسة..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Document & Currency Settings (4 cols) */}
        <div className="lg:col-span-4 bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-2xs">
          <div className="border-b border-slate-100 pb-2.5">
            <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-sky-700" />
              <span>إعدادات الوثيقة والتسعير</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">الرقم المرجعي</label>
              <Input
                type="text"
                value={proposal.docRef}
                onChange={(e) => setProposal((p) => ({ ...p, docRef: e.target.value }))}
                className="h-9 text-xs font-mono font-bold rounded-xl border-slate-300 dir-ltr text-right"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">صلاحية العرض (أيام)</label>
              <Input
                type="number"
                min={1}
                value={proposal.validDays}
                onChange={(e) =>
                  setProposal((p) => ({
                    ...p,
                    validDays: Math.max(1, Number.parseInt(e.target.value || "14", 10) || 14)
                  }))
                }
                className="h-9 text-xs font-mono font-bold rounded-xl border-slate-300"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-slate-700 block">تاريخ إصدار العرض</label>
            <Input
              type="date"
              value={proposal.issueDate}
              onChange={(e) => setProposal((p) => ({ ...p, issueDate: e.target.value }))}
              className="h-9 text-xs font-bold rounded-xl border-slate-300"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-slate-700 block">عملة التسعير</label>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(CURRENCY_META) as CurrencyCode[]).map((code) => {
                const active = proposal.currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setProposal((p) => ({ ...p, currency: code }))}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl border text-[11px] font-black cursor-pointer transition-all",
                      active
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {CURRENCY_META[code].labelAr}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-slate-700 block">ضريبة القيمة المضافة</label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { rate: 15, label: "15% (KSA)" },
                { rate: 5, label: "5% (UAE)" },
                { rate: 0, label: "بدون 0%" }
              ].map((opt) => {
                const active = proposal.vatRate === opt.rate;
                return (
                  <button
                    key={opt.rate}
                    type="button"
                    onClick={() => setProposal((p) => ({ ...p, vatRate: opt.rate }))}
                    className={cn(
                      "px-2 py-1.5 rounded-xl border text-[11px] font-black cursor-pointer transition-all",
                      active
                        ? "bg-sky-700 text-white border-sky-700"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50"
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 3. SERVICE SELECTOR ACROSS ALL DEPARTMENTS + SELECTED ITEMS TABLE   */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT/RIGHT PANEL A: Service Picker Across All Departments (5 cols) */}
        <div className="xl:col-span-5 bg-white border-2 border-slate-200/90 rounded-2xl p-4 space-y-3.5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-700" />
              <span>اختيار الخدمات من جميع الأقسام</span>
            </h3>
            <Badge className="bg-sky-50 text-sky-800 border border-sky-200 text-[10.5px] font-black">
              إضافة مباشرة + بنود فرعية
            </Badge>
          </div>

          {/* 4 Catalog Tabs */}
          <div className="grid grid-cols-2 gap-1.5">
            {[
              {
                id: "consulting" as CatalogTab,
                label: `الاستشارات والحوكمة (${ALL_CONSULTING_SERVICES.length})`,
                icon: Building2
              },
              {
                id: "it" as CatalogTab,
                label: `خدمات التقنية والذكاء (${IT_CONSULTING_UNITS.length})`,
                icon: Cpu
              },
              {
                id: "bundles" as CatalogTab,
                label: `باقات التحول (${CONSULTING_PACKAGES_BUNDLES.length})`,
                icon: Package
              },
              {
                id: "custom" as CatalogTab,
                label: "بند مخصص / سريع",
                icon: FilePlus2
              }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = catalogTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCatalogTab(tab.id)}
                  className={cn(
                    "px-2.5 py-2 rounded-xl border text-[11.5px] font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all",
                    active
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  )}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Catalog Search (for consulting / it / bundles) */}
          {catalogTab !== "custom" && (
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="ابحث داخل القسم لإضافة خدمة أو بند فرعي..."
                className="pr-9 pl-8 h-9 text-xs font-bold rounded-xl border-slate-300 bg-slate-50/70 focus:bg-white"
              />
              {catalogSearch && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch("")}
                  aria-label="مسح بحث الخدمات"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Catalog List */}
          <div className="max-h-[560px] overflow-y-auto space-y-2.5 pr-0.5">
            {catalogTab === "consulting" &&
              filteredConsulting.map((srv) => {
                const isExpanded = !!expandedServiceIds[srv.id];
                return (
                  <div
                    key={srv.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-mono font-black px-1.5 py-0.5 rounded bg-sky-100 text-sky-900">
                            #{srv.orderNumber}
                          </span>
                          <span className="text-[10.5px] font-bold text-slate-500 truncate">
                            {srv.pillarTitle}
                          </span>
                        </div>
                        <p className="text-xs font-black text-slate-900 leading-snug">
                          {srv.shortTitle}
                        </p>
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          addLineItem({
                            title: srv.shortTitle,
                            department: srv.pillarTitle,
                            scopeSummary: srv.tagline,
                            duration: srv.estimatedDuration || "3 - 4 أسابيع",
                            price: ""
                          })
                        }
                        className="h-7 px-2.5 text-[11px] font-black rounded-lg bg-sky-700 hover:bg-sky-600 text-white cursor-pointer shrink-0 gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>إضافة الخدمة</span>
                      </Button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(srv.id)}
                      className="text-[11px] font-bold text-sky-800 hover:text-sky-950 flex items-center gap-1 cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isExpanded
                          ? "إخفاء البنود الفرعية"
                          : `اختيار بند فرعي محدد (${srv.servicePoints.length})`}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="space-y-1.5 pt-1 border-t border-slate-200/80">
                        {srv.servicePoints.map((pt, idx) => {
                          const { title, desc } = splitTitleDesc(pt);
                          return (
                            <div
                              key={idx}
                              className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-slate-200 text-[11px]"
                            >
                              <span className="font-bold text-slate-800 line-clamp-2 flex-1">
                                {title}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  addLineItem({
                                    title,
                                    department: srv.shortTitle,
                                    scopeSummary: desc || pt,
                                    duration: "1 - 2 أسبوع",
                                    price: ""
                                  })
                                }
                                className="px-2 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-black text-[10px] shrink-0 cursor-pointer"
                              >
                                + إضافة
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

            {catalogTab === "it" &&
              filteredItUnits.map((unit) => {
                const isExpanded = !!expandedServiceIds[unit.id];
                return (
                  <div
                    key={unit.id}
                    className="rounded-xl border border-cyan-200/80 bg-cyan-50/35 p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-mono font-black px-1.5 py-0.5 rounded bg-cyan-100 text-cyan-950">
                            IT #{unit.orderNumber}
                          </span>
                          <span className="text-[10.5px] font-bold text-slate-500 truncate">
                            {unit.categoryLabel}
                          </span>
                        </div>
                        <p className="text-xs font-black text-slate-900 leading-snug">
                          {unit.titleAr}
                        </p>
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          addLineItem({
                            title: unit.titleAr,
                            department: "المسار التقني والذكاء الاصطناعي",
                            scopeSummary: unit.solutionSummary,
                            duration: unit.estimatedDuration,
                            price: ""
                          })
                        }
                        className="h-7 px-2.5 text-[11px] font-black rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white cursor-pointer shrink-0 gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>إضافة الوحدة</span>
                      </Button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(unit.id)}
                      className="text-[11px] font-bold text-cyan-900 hover:text-cyan-700 flex items-center gap-1 cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isExpanded
                          ? "إخفاء الخدمات الفرعية"
                          : `اختيار خدمة تقنية فرعية (${unit.capabilities.length})`}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="space-y-1.5 pt-1 border-t border-cyan-200/70">
                        {unit.capabilities.map((cap, idx) => {
                          const { title, desc } = splitTitleDesc(cap);
                          return (
                            <div
                              key={idx}
                              className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-slate-200 text-[11px]"
                            >
                              <span className="font-bold text-slate-800 line-clamp-2 flex-1">
                                {title}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  addLineItem({
                                    title,
                                    department: `IT • ${unit.titleAr}`,
                                    scopeSummary: desc || cap,
                                    duration: "1 - 3 أسابيع",
                                    price: ""
                                  })
                                }
                                className="px-2 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-black text-[10px] shrink-0 cursor-pointer"
                              >
                                + إضافة
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

            {catalogTab === "bundles" &&
              filteredBundles.map((bundle) => (
                <div
                  key={bundle.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/40 p-3 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <span className="text-[10px] font-mono font-black px-1.5 py-0.5 rounded bg-amber-200/70 text-amber-950">
                        باقة #{bundle.orderNumber}
                      </span>
                      <p className="text-xs font-black text-slate-900 leading-snug mt-1">
                        {bundle.titleAr}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-600 line-clamp-2">
                        {bundle.tagline}
                      </p>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        addLineItem({
                          title: bundle.titleAr,
                          department: "باقات التحول الشاملة",
                          scopeSummary: bundle.tagline,
                          duration: bundle.durationWeeks,
                          price: ""
                        })
                      }
                      className="h-7 px-2.5 text-[11px] font-black rounded-lg bg-amber-600 hover:bg-amber-500 text-white cursor-pointer shrink-0 gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>إضافة الباقة</span>
                    </Button>
                  </div>
                </div>
              ))}

            {catalogTab === "custom" && (
              <div className="space-y-4">
                {/* Quick Popular Services Chips */}
                <div className="space-y-2">
                  <span className="text-xs font-black text-slate-800 block">
                    إضافة سريعة لخدمات شائعة المطلوب تسعيرها:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_POPULAR_SERVICES.map((q) => (
                      <button
                        key={q.title}
                        type="button"
                        onClick={() =>
                          addLineItem({
                            title: q.title,
                            department: q.department,
                            scopeSummary: q.scopeSummary,
                            duration: q.duration,
                            price: ""
                          })
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-black cursor-pointer flex items-center gap-1 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                        <span>{q.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Line Item Form */}
                <form
                  onSubmit={handleAddCustomItem}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                >
                  <span className="text-xs font-black text-slate-900 block">
                    أو أنشئ بند خدمة مخصصاً بالكامل:
                  </span>
                  <Input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="اسم الخدمة (مثال: إنشاء ملفات رقمية لإدارة المشتريات)"
                    className="h-9 text-xs font-bold rounded-xl border-slate-300 bg-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="text"
                      value={customDept}
                      onChange={(e) => setCustomDept(e.target.value)}
                      placeholder="القسم / المسار"
                      className="h-9 text-xs font-bold rounded-xl border-slate-300 bg-white"
                    />
                    <Input
                      type="text"
                      value={customDuration}
                      onChange={(e) => setCustomDuration(e.target.value)}
                      placeholder="المدة التقديرية"
                      className="h-9 text-xs font-bold rounded-xl border-slate-300 bg-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={customScope}
                    onChange={(e) => setCustomScope(e.target.value)}
                    placeholder="وصف نطاق العمل والمخرجات المتفق عليها..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min={0}
                      value={customPrice}
                      onChange={(e) => setCustomPrice(e.target.value)}
                      placeholder={`السعر اليدوي (${proposal.currency})`}
                      className="h-9 text-xs font-mono font-bold rounded-xl border-slate-300 bg-white flex-1"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      className="h-9 px-4 text-xs font-black rounded-xl bg-slate-900 hover:bg-slate-800 text-white cursor-pointer gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة البند</span>
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* PANEL B: Selected Services Table with Manual Price Inputs & Live Summary (7 cols) */}
        <div className="xl:col-span-7 space-y-4">
          <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-2xs">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
              <h3 className="text-sm sm:text-base font-black text-slate-950 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>بنود العرض الفني والمالي المختارة ({proposal.items.length})</span>
              </h3>
              <span className="text-xs font-bold text-slate-600">
                أدخل السعر يدوياً في خانة السعر لكل خدمة
              </span>
            </div>

            {proposal.items.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 text-center space-y-3">
                <p className="text-sm font-black text-slate-700">
                  لم تتم إضافة خدمات إلى عرض السعر بعد.
                </p>
                <p className="text-xs font-semibold text-slate-500 max-w-md mx-auto">
                  اختر خدمات من الأقسام المجاورة (الاستشارات، التقنية، الباقات، أو بند مخصص) أو اضغط «تعبئة مثال جاهز (4 خدمات)» لمعاينة نموذج متكامل.
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleLoadSample}
                  className="h-9 px-4 text-xs font-black rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>تعبئة مثال 4 خدمات الآن</span>
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {proposal.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border-2 border-slate-200 bg-slate-50/50 p-3.5 space-y-2.5 hover:border-sky-300 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-1 min-w-[220px]">
                        <span className="w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-mono font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <Input
                          type="text"
                          value={item.title}
                          onChange={(e) => updateLineItem(item.id, { title: e.target.value })}
                          aria-label={`اسم الخدمة ${idx + 1}`}
                          className="h-8 text-xs font-black rounded-lg border-slate-300 bg-white flex-1"
                        />
                      </div>

                      {/* Manual Price Input */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="relative w-36">
                          <Input
                            type="number"
                            min={0}
                            step="any"
                            value={item.price}
                            onChange={(e) => updateLineItem(item.id, { price: e.target.value })}
                            placeholder="أدخل السعر"
                            aria-label={`سعر الخدمة ${item.title}`}
                            className="h-8 text-xs font-mono font-black rounded-lg border-emerald-400 bg-emerald-50/60 focus:bg-white pl-12 text-right"
                          />
                          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] font-black text-emerald-800 pointer-events-none">
                            {proposal.currency}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => moveLineItem(idx, -1)}
                          disabled={idx === 0}
                          aria-label="تحريك للأعلى"
                          className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5 text-slate-700" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveLineItem(idx, 1)}
                          disabled={idx === proposal.items.length - 1}
                          aria-label="تحريك للأسفل"
                          className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5 text-slate-700" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeLineItem(item.id)}
                          aria-label={`حذف ${item.title}`}
                          className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <Input
                        type="text"
                        value={item.department}
                        onChange={(e) => updateLineItem(item.id, { department: e.target.value })}
                        placeholder="القسم"
                        className="sm:col-span-5 h-8 text-[11px] font-bold rounded-lg border-slate-200 bg-white"
                      />
                      <Input
                        type="text"
                        value={item.duration}
                        onChange={(e) => updateLineItem(item.id, { duration: e.target.value })}
                        placeholder="المدة التقديرية"
                        className="sm:col-span-3 h-8 text-[11px] font-bold rounded-lg border-slate-200 bg-white"
                      />
                      <Input
                        type="text"
                        value={item.scopeSummary}
                        onChange={(e) => updateLineItem(item.id, { scopeSummary: e.target.value })}
                        placeholder="وصف النطاق والمخرجات المختصر"
                        className="sm:col-span-4 h-8 text-[11px] font-semibold rounded-lg border-slate-200 bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live Financial Totals & Payment Terms */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 bg-white border-2 border-slate-200/90 rounded-2xl p-4 space-y-2.5 shadow-2xs">
              <label className="text-xs font-black text-slate-900 block">
                شروط الدفع والتعاقد
              </label>
              <textarea
                rows={2}
                value={proposal.paymentTerms}
                onChange={(e) => setProposal((p) => ({ ...p, paymentTerms: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <label className="text-xs font-black text-slate-900 block pt-1">
                ملاحظات إضافية تظهر في العرض
              </label>
              <Input
                type="text"
                value={proposal.additionalNotes}
                onChange={(e) => setProposal((p) => ({ ...p, additionalNotes: e.target.value }))}
                className="h-9 text-xs font-semibold rounded-xl border-slate-300"
              />
            </div>

            <div className="md:col-span-5 bg-gradient-to-b from-amber-50/90 to-white border-2 border-amber-300/80 rounded-2xl p-4 space-y-2.5 shadow-xs">
              <h4 className="text-xs sm:text-sm font-black text-amber-950 border-b border-amber-200 pb-2">
                الملخص المالي المباشر
              </h4>

              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>المجموع الفرعي:</span>
                <span className="font-mono font-black text-slate-950">
                  {formatMoney(totals.subtotal, proposal.currency)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
                <span>الخصم (اختياري):</span>
                <Input
                  type="number"
                  min={0}
                  value={proposal.discountAmount}
                  onChange={(e) => setProposal((p) => ({ ...p, discountAmount: e.target.value }))}
                  placeholder="0"
                  className="w-28 h-7 text-xs font-mono font-bold rounded-lg border-amber-300 bg-white text-right"
                />
              </div>

              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>ضريبة القيمة المضافة ({proposal.vatRate}%):</span>
                <span className="font-mono font-black text-slate-900">
                  {formatMoney(totals.vatAmount, proposal.currency)}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#06152B] text-white flex items-center justify-between gap-2 mt-2">
                <span className="text-xs font-black">الإجمالي النهائي:</span>
                <span className="text-base font-black font-mono text-amber-300">
                  {formatMoney(totals.grandTotal, proposal.currency)}
                </span>
              </div>

              <Button
                type="button"
                onClick={handleOpenApprovalModal}
                className="w-full h-10 mt-1 rounded-xl bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs shadow-sm cursor-pointer gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>إرسال للموافقة</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 4. OFFICIAL A4 PREVIEW DIALOG (معاينة عرض السعر بشعار واسم خُطى)   */}
      {/* =================================================================== */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent
          className="max-w-4xl w-[96vw] max-h-[92vh] overflow-y-auto p-0 rounded-2xl border-2 border-slate-300 bg-white shadow-2xl text-right"
          dir="rtl"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>معاينة العرض الفني والمالي — خُطى للاستشارات والتدريب</DialogTitle>
            <DialogDescription>معاينة رسمية قبل الطباعة أو الحفظ</DialogDescription>
          </DialogHeader>

          {/* Preview Action Strip */}
          <div className="sticky top-0 z-20 px-4 py-3 pe-12 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black text-slate-900">
              معاينة عرض السعر الرسمي — {proposal.docRef}
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isDownloadingPdf}
                onClick={handleDownloadPdf}
                className="h-8 text-xs font-black rounded-xl bg-white cursor-pointer gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-sky-700" />
                <span>تحميل العرض</span>
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={isPrinting}
                onClick={handlePrint}
                className="h-8 px-4 text-xs font-black rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>طباعة الآن</span>
              </Button>
            </div>
          </div>

          {/* Formal Branded Sheet */}
          <div className="p-5 sm:p-7 space-y-5 bg-white text-[#06152B]">
            <div className="h-1.5 w-full rounded-full bg-gradient-to-l from-emerald-600 via-[#06152B] to-sky-600" />

            {/* Letterhead with Khuta Logo & Name */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-slate-200">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-2xl border-2 border-slate-200 bg-white p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/logo-pic-nobg.png"
                    alt="شعار خُطى للاستشارات والتدريب"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-black text-[#06152B]">
                    خُطى للاستشارات والتدريب
                  </h4>
                  <p className="text-xs font-extrabold text-sky-700">
                    خُطى للاستشارات والتدريب • شريكك في الحوكمة والرقابة والتحول التقني
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    منظومة الحوكمة والمراجعة الداخلية وإدارة المخاطر وحلول التقنية والذكاء الاصطناعي
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 shrink-0">
                <span className="inline-block px-2 py-0.5 rounded bg-[#06152B] text-white text-[10px] font-black">
                  عرض فني ومالي معتمد
                </span>
                <div className="font-bold text-slate-700">
                  المرجع: <span className="font-mono font-black text-[#06152B]">{proposal.docRef}</span>
                </div>
                <div className="text-slate-600 font-semibold">التاريخ: {proposal.issueDate}</div>
                <div className="text-emerald-700 font-black">الصلاحية: {proposal.validDays} يوماً</div>
              </div>
            </div>

            {/* Client & Meeting Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-black text-sky-800 block border-b border-slate-200 pb-1">
                  بيانات العميل / الجهة المستفيدة
                </span>
                <div className="text-sm font-black text-slate-950">
                  {proposal.clientOrg || "السادة / عميلنا الكريم"}
                </div>
                <div className="text-xs font-bold text-slate-700">
                  {proposal.clientContact || "الإدارة التنفيذية"}
                  {proposal.clientRole ? ` — ${proposal.clientRole}` : ""}
                </div>
                {(proposal.clientPhone || proposal.clientEmail) && (
                  <div className="text-[11px] text-slate-600 font-semibold flex gap-3 flex-wrap">
                    {proposal.clientPhone && <span>{proposal.clientPhone}</span>}
                    {proposal.clientEmail && <span>{proposal.clientEmail}</span>}
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="flex items-center justify-between border-b border-emerald-200 pb-1">
                  <span className="text-xs font-black text-emerald-900">
                    مرجع الاجتماع / المكالمة التشخيصية
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-emerald-200 text-[10px] font-black text-emerald-800">
                    {MEETING_CHANNEL_LABELS[proposal.meetingChannel]}
                  </span>
                </div>
                <div className="text-[11px] font-black text-emerald-950">
                  تاريخ الجلسة: {proposal.meetingDate || proposal.issueDate}
                </div>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  {proposal.meetingSummary ||
                    "بناءً على مناقشتنا لمتطلبات المنشأة وتحديد الأولويات، نقدم لكم العرض الفني والمالي التالي."}
                </p>
              </div>
            </div>

            {/* Services Table */}
            <div className="rounded-xl border border-slate-300 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#06152B] text-white flex items-center justify-between text-xs font-black">
                <span>جدول النطاق الفني وعرض الأسعار ({proposal.items.length} خدمات)</span>
                <span className="text-sky-200">{CURRENCY_META[proposal.currency].labelAr}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-black">
                      <th className="p-2.5 text-center w-10">م</th>
                      <th className="p-2.5">الخدمة والنطاق الفني</th>
                      <th className="p-2.5">القسم</th>
                      <th className="p-2.5 text-center">المدة</th>
                      <th className="p-2.5 text-left">السعر</th>
                    </tr>
                  </thead>
                  <tbody>
                    {proposal.items.map((item, idx) => (
                      <tr key={item.id} className="border-b border-slate-100 odd:bg-white even:bg-slate-50/60">
                        <td className="p-2.5 text-center font-mono font-black text-sky-700">
                          {idx + 1}
                        </td>
                        <td className="p-2.5">
                          <div className="font-black text-slate-950">{item.title}</div>
                          {item.scopeSummary && (
                            <div className="text-[11px] text-slate-600 mt-0.5">{item.scopeSummary}</div>
                          )}
                        </td>
                        <td className="p-2.5">
                          <span className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 text-[10.5px] font-bold text-sky-900">
                            {item.department}
                          </span>
                        </td>
                        <td className="p-2.5 text-center font-bold text-slate-700 whitespace-nowrap">
                          {item.duration}
                        </td>
                        <td className="p-2.5 text-left font-mono font-black text-emerald-800 whitespace-nowrap">
                          {item.price.trim() !== ""
                            ? formatMoney(parseNumericInput(item.price), proposal.currency)
                            : "يُحدد حسب النطاق"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals & Payment */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="font-black text-slate-900">آلية السداد والشروط:</div>
                <p className="font-semibold text-slate-700">{proposal.paymentTerms}</p>
                {proposal.additionalNotes && (
                  <p className="font-semibold text-slate-600">{proposal.additionalNotes}</p>
                )}
              </div>

              <div className="md:col-span-5 p-3.5 rounded-xl bg-amber-50 border border-amber-300 space-y-1.5 text-xs">
                <div className="flex justify-between font-bold">
                  <span>المجموع الفرعي:</span>
                  <span className="font-mono font-black">
                    {formatMoney(totals.subtotal, proposal.currency)}
                  </span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between font-bold text-amber-800">
                    <span>الخصم:</span>
                    <span className="font-mono">- {formatMoney(totals.discount, proposal.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold">
                  <span>ضريبة القيمة المضافة ({proposal.vatRate}%):</span>
                  <span className="font-mono">
                    {formatMoney(totals.vatAmount, proposal.currency)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5 rounded-lg bg-[#06152B] text-white font-black">
                  <span>الإجمالي النهائي:</span>
                  <span className="font-mono text-sm text-amber-300">
                    {formatMoney(totals.grandTotal, proposal.currency)}
                  </span>
                </div>
              </div>
            </div>

            {/* Dual Signature Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-xl border border-dashed border-slate-300">
                <div className="font-black text-slate-900">صادر عن: خُطى للاستشارات والتدريب</div>
                <div className="text-slate-500 mt-4">الختم والاعتماد: ____________________</div>
              </div>
              <div className="p-3 rounded-xl border border-dashed border-slate-300">
                <div className="font-black text-slate-900">
                  تعميد العميل: {proposal.clientOrg || "____________________"}
                </div>
                <div className="text-slate-500 mt-4">التوقيع والتاريخ: ____________________</div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* =================================================================== */}
      {/* 5. SEND FOR APPROVAL DIALOG (إرسال العرض الفني والمالي للموافقة)     */}
      {/* =================================================================== */}
      <Dialog open={isApprovalDialogOpen} onOpenChange={setIsApprovalDialogOpen}>
        <DialogContent className="max-w-lg w-[95vw] rounded-2xl border-2 border-emerald-200 bg-white p-5 sm:p-6 text-right space-y-4" dir="rtl">
          <DialogHeader className="text-right space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <DialogTitle className="text-base sm:text-lg font-black text-slate-950">
                  إرسال العرض الفني والمالي للموافقة
                </DialogTitle>
                <DialogDescription className="text-xs font-semibold text-slate-600">
                  مراجعة ملخص العرض المعتمد وإرساله عبر القناة المناسبة للاعتماد والتعميد
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-600">الرقم المرجعي للعرض:</span>
              <span className="font-mono font-black text-slate-950">{proposal.docRef}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-600">الجهة المستفيدة:</span>
              <span className="font-black text-slate-950">{proposal.clientOrg || "غير محددة"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-600">عدد الخدمات المختارة:</span>
              <span className="font-mono font-black text-sky-800">{proposal.items.length} خدمات</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="font-black text-slate-900">الإجمالي النهائي:</span>
              <span className="font-mono text-sm font-black text-emerald-700">
                {formatMoney(totals.grandTotal, proposal.currency)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              type="button"
              onClick={handleSendApprovalWhatsApp}
              className="h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>إرسال عبر واتساب للموافقة</span>
            </Button>

            <Button
              type="button"
              onClick={handleSendApprovalEmail}
              className="h-10 rounded-xl bg-sky-700 hover:bg-sky-600 text-white font-black text-xs cursor-pointer gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>إرسال عبر البريد الإلكتروني</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopyApprovalMessage}
              className="h-10 rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-black text-xs cursor-pointer gap-2 sm:col-span-2"
            >
              <Copy className="w-4 h-4 text-sky-700" />
              <span>نسخ رسالة الإرسال للموافقة</span>
            </Button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isDownloadingPdf}
              onClick={handleDownloadPdf}
              className="h-9 text-xs font-black rounded-xl border-slate-300 cursor-pointer gap-1.5 flex-1"
            >
              <Download className="w-3.5 h-3.5 text-sky-700" />
              <span>تحميل العرض</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isPrinting}
              onClick={handlePrint}
              className="h-9 text-xs font-black rounded-xl border-slate-300 cursor-pointer gap-1.5 flex-1"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-700" />
              <span>طباعة النسخة الرسمية</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
