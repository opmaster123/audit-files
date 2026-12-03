// src/components/internal-audit/KhuttaServicesAccordion.tsx
// =========================================================================
// منصة الخدمات والاستشارات المؤسسية المدمجة — خُطى (14 تفويضاً استشارياً كبيراً)
// تصميم احترافي معتمد مستوحى من الهوية الزرقاء المؤسسية الناصعة (Electric Corporate Blue)
// معمارية بصرية مستقلة تماماً عن رحلة التعلم، صور تخصصية جديدة، وكافة الخدمات أمام العميل بنظرة واحدة
// =========================================================================

import React, { useState, useMemo, useEffect, useRef, Suspense, lazy } from "react";
import {
  Briefcase,
  Calculator,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Scale,
  Activity,
  Layers,
  GraduationCap,
  CalendarCheck,
  Building2,
  TrendingUp,
  ArrowRight,
  ArrowLeft,
  LayoutGrid,
  Check,
  PackageCheck,
  Target,
  Search,
  X,
  FileText,
  Clock,
  Download,
  Users,
  Boxes,
  Lock,
  Award,
  Landmark,
  FileCheck2,
  ZoomIn,
  Compass,
  BarChart3,
  BadgeCheck,
  ShieldAlert,
  ArrowUpRight,
  Eye,
  Loader2,
  Sparkles,
  Workflow,
  BrainCircuit
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
const ServiceOnePagerModal = lazy(() => import("./ServiceOnePagerModal"));
const DigitalGovernanceBadgeModal = lazy(() => import("./DigitalGovernanceBadgeModal"));
const VirtualDataRoomModal = lazy(() => import("./VirtualDataRoomModal"));
const CaasRetainerModal = lazy(() => import("./CaasRetainerModal"));
const AdvisoryValueImpactHubModal = lazy(() => import("./AdvisoryValueImpactHubModal"));
const ConsultingServiceDecisionPage = lazy(() => import("./ConsultingServiceDecisionPage"));
const KhutaItServicesSection = lazy(() => import("./KhutaItServicesSection"));
const KhutaProposalAdminConsole = lazy(() => import("./KhutaProposalAdminConsole"));
const ClientProblemSolverSection = lazy(() => import("./ClientProblemSolverSection"));
const ClientNeedIntakeStandalonePage = lazy(() => import("./ClientNeedIntakeStandalonePage"));
const SavingsComparatorSection = lazy(() => import("./SavingsComparatorSection"));
import ServicesHubTrustAndDailySection from "./ServicesHubTrustAndDailySection";
import ConsultingWorkstationLightbox, {
  type WorkstationLightboxItem
} from "./ConsultingWorkstationLightbox";

function ServicesSubViewLoader() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center flex items-center justify-center gap-3 text-sm font-bold text-slate-600 shadow-xs">
      <Loader2 className="w-5 h-5 animate-spin text-sky-700" />
      <span>جارٍ تحميل القسم...</span>
    </div>
  );
}

import {
  CONSULTING_DIRECTORY_INFO,
  TARGET_SECTORS,
  ALL_CONSULTING_SERVICES,
  ConsultingServiceDetail
} from "@/data/consultingServicesDirectoryData";
import { IT_CONSULTING_UNITS, type ItConsultingUnit } from "@/data/itServicesDirectoryData";
import { getServiceDecisionProfile } from "@/data/serviceDecisionProfiles";
import { getItServiceDecisionProfile } from "@/data/itServiceDecisionProfiles";
import { recordJourneyEvent } from "@/lib/clientJourneyTracker";

// Backward-compatible exports
export const KHUTTA_CONSULTING_SERVICES = ALL_CONSULTING_SERVICES;
export type ConsultingServiceItem = ConsultingServiceDetail;

export type ServicesTrackFilter = "all" | "sme" | "compliance" | "board" | "it" | "bundles" | "packages" | "proposal" | "problem_solver" | "intake" | "savings";

interface KhuttaServicesAccordionProps {
  onBookService?: (serviceTitle: string) => void;
  onNavigateToStage?: (stageNumber: number, serviceName?: string) => void;
  initialLevel?: number;
  initialSub?: string;
  initialServiceId?: string;
  initialPillarId?: string;
  initialTrack?: ServicesTrackFilter;
  onTrackChange?: (track: ServicesTrackFilter) => void;
  onServiceChange?: (serviceId: string, pillarId: string) => void;
  onReturnToOverview?: () => void;
  className?: string;
}

// 13 Distinctive Corporate Advisory Images (الوجه الأول: صور احترافية خالية تماماً من النصوص المشوهة)
const CONSOLIDATED_14_IMAGES: Record<string, string> = {
  "01": "/images/sectors/restaurants.webp",                          // 1. تشغيل وحماية أرباح المنشآت الصغيرة
  "02": "/images/audit-map/khutta-hero-desk.webp",                   // 2. مجلس الإدارة ولائحة الصلاحيات
  "03": "/images/consulting/srv-03-family-business.webp",            // 3. حوكمة الشركات العائلية وميثاق العائلة
  "04": "/images/consulting/srv-04-erm-risk.webp",                   // 4. إدارة المخاطر المؤسسية ERM
  "05": "/images/consulting/srv-05-business-continuity.webp",        // 5. استمرارية الأعمال والتعافي BCP
  "06": "/images/consulting/srv-06-internal-audit.webp",             // 6. تأسيس وإسناد المراجعة الداخلية وجودتها
  "07": "/images/consulting/srv-07-root-cause.webp",                 // 7. تحليل الأسباب الجذرية ومتابعة الملاحظات
  "08": "/images/consulting/srv-08-compliance-regulatory.webp",      // 8. الالتزام التنظيمي وفحص الفجوات
  "09": "/images/consulting/srv-09-anti-fraud.webp",                 // 9. مكافحة الاحتيال وقنوات الإبلاغ
  "10": "/images/consulting/srv-10-internal-controls.webp",          // 10. الرقابة الداخلية وفصل المهام SoD
  "11": "/images/audit-map/interview-panel-hero.webp",               // 11. الفحص المالي والضريبي للصفقات
  "12": "/images/audit-map/interview-hub-hero.webp",                 // 12. حوكمة الأوقاف والمنظمات غير الربحية
  "13": "/images/audit-map/step-8-analytics.webp",                   // 13. إدارة السيولة وهندسة التسعير
  "14": "/images/sectors/services.webp",                             // 14. تطوير المبيعات وقنوات النمو
  "15": "/images/audit-map/step-12-communication.webp",              // 15. الهيكل الوظيفي ومؤشرات الأداء والحوافز
  "16": "/images/sectors/conglomerate_all_activities.webp"           // 16. نموذج العمل ودراسة جدوى التوسع
};

// 16 Alternative Back-Face Images for 360° 3D Flip (الوجه الثاني: صور احترافية خالية من التشوه)
const CONSOLIDATED_14_BACK_IMAGES: Record<string, string> = {
  "01": "/images/sectors/food_factories.webp",                       // 1. الوجه الثاني: خطوط الإنتاج وضبط التكلفة
  "02": "/images/audit-map/learning-journey-hero.webp",              // 2. الوجه الثاني: لوحة الحوكمة والمؤشرات القيادية
  "03": "/images/audit-map/interview-panel-hero.webp",               // 3. الوجه الثاني: جلسة التخطيط لتعاقب الأجيال
  "04": "/images/audit-map/learning-journey-hero.webp",              // 4. الوجه الثاني: خرائط المخاطر والتحليلات
  "05": "/images/consulting/srv-04-erm-risk.webp",                   // 5. الوجه الثاني: مصفوفات الاستجابة للمخاطر
  "06": "/images/audit-map/proposals/concept-4-executive-dark.webp", // 6. الوجه الثاني: جودة المراجعة وتطوير المنظومة
  "07": "/images/consulting/srv-06-internal-audit.webp",             // 7. الوجه الثاني: جلسات توثيق الحلول الجذرية
  "08": "/images/consulting/srv-10-internal-controls.webp",          // 8. الوجه الثاني: منظومة الامتثال والرقابة
  "09": "/images/consulting/srv-11-cybersecurity.webp",              // 9. الوجه الثاني: درع الحماية وكشف الاحتيال
  "10": "/images/consulting/srv-07-root-cause.webp",                 // 10. الوجه الثاني: هندسة الضوابط وفصل المهام
  "11": "/images/audit-map/khutta-hero-desk.webp",                   // 11. الوجه الثاني: مراجعة مستندات الصفقات
  "12": "/images/consulting/srv-03-family-business.webp",            // 12. الوجه الثاني: مجلس النظارة وحوكمة الأوقاف
  "13": "/images/audit-map/step-11-reporting.webp",                  // 13. الوجه الثاني: تقارير السيولة ونقطة التعادل
  "14": "/images/sectors/logistics.webp",                            // 14. الوجه الثاني: قنوات النمو وتجربة العميل
  "15": "/images/audit-map/step-4-processes.webp",                   // 15. الوجه الثاني: مؤشرات الأداء ومسارات الفريق
  "16": "/images/sectors/contracting.webp"                           // 16. الوجه الثاني: التوسع وتجهيز الفروع
};

// =========================================================================
// 13 UNIQUE EYE-COMFORTABLE SOFT PASTEL PALETTES (ألوان باستيل فاتحة غير مكررة)
// كل بطاقة خدمة تحمل لون باستيل فاتحاً فريداً مريحاً للعين دون أي تكرار،
// مع شارة مسار ناعمة فاتحة تربط كل بطاقة بمسارها الاستشاري.
// =========================================================================
export interface ServiceThemePalette {
  primary: string;         // لون الهوية والحدود عند التحديد
  secondary: string;       // لون التدرج الناعم
  accent: string;          // لون الإبراز الفاتح
  lightBg: string;         // خلفية باستيل فاتحة مريحة للعين
  pastelBorder: string;    // حد باستيل هادئ غير مكرر
  pillBg: string;          // خلفية الشارات الفاتحة على الصورة
  pillText: string;        // لون النص العالي التباين داخل الشارة الفاتحة
  scrimTint: string;       // مسحة لونية فاتحة ناعمة فوق الصورة
  gradientHeader: string;  // تدرج الترويسة التنفيذية لصفحة التفاصيل
  name: string;            // اسم الهوية اللونية
  shortLabel?: string;     // اسم المسار المختصر
}

export const TRACK_PALETTES: Record<"sme" | "compliance" | "board", ServiceThemePalette & { shortLabel: string }> = {
  sme: {
    primary: "hsl(var(--primary))",
    secondary: "hsl(var(--info))",
    accent: "hsl(var(--accent))",
    lightBg: "hsl(var(--card))",
    pastelBorder: "hsl(var(--border))",
    pillBg: "hsl(var(--secondary))",
    pillText: "hsl(var(--foreground))",
    scrimTint: "hsl(var(--primary) / 0.08)",
    gradientHeader: "from-primary via-primary to-primary",
    name: "المسار التشغيلي للمنشآت الصغيرة",
    shortLabel: "المسار التشغيلي"
  },
  compliance: {
    primary: "hsl(var(--primary))",
    secondary: "hsl(var(--info))",
    accent: "hsl(var(--accent))",
    lightBg: "hsl(var(--card))",
    pastelBorder: "hsl(var(--border))",
    pillBg: "hsl(var(--accent))",
    pillText: "hsl(var(--accent-foreground))",
    scrimTint: "hsl(var(--primary) / 0.1)",
    gradientHeader: "from-primary via-primary to-primary",
    name: "المسار الرقابي والامتثالي",
    shortLabel: "المسار الرقابي"
  },
  board: {
    primary: "hsl(var(--primary))",
    secondary: "hsl(var(--warning))",
    accent: "hsl(var(--accent))",
    lightBg: "hsl(var(--card))",
    pastelBorder: "hsl(var(--border))",
    pillBg: "hsl(var(--secondary))",
    pillText: "hsl(var(--foreground))",
    scrimTint: "hsl(var(--warning) / 0.1)",
    gradientHeader: "from-primary via-primary to-primary",
    name: "المسار الاستراتيجي والقيادي",
    shortLabel: "المسار الاستراتيجي"
  }
};

const SEMANTIC_CARD_BASE: Omit<ServiceThemePalette, "name"> = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--accent))",
  accent: "hsl(var(--accent))",
  lightBg: "hsl(var(--card))",
  pastelBorder: "hsl(var(--border))",
  pillBg: "hsl(var(--secondary))",
  pillText: "hsl(var(--foreground))",
  scrimTint: "hsl(var(--primary) / 0.08)",
  gradientHeader: "from-primary via-primary to-primary"
};

export const SERVICE_PALETTES: Record<string, ServiceThemePalette> = {
  "01": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 01" },
  "02": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 02" },
  "03": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 03" },
  "04": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 04" },
  "05": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 05" },
  "06": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 06" },
  "07": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 07" },
  "08": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 08" },
  "09": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 09" },
  "10": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 10" },
  "11": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 11" },
  "12": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 12" },
  "13": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 13" },
  "14": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 14" },
  "15": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 15" },
  "16": { ...SEMANTIC_CARD_BASE, name: "هوية دلالية 16" }
};

// Smart Deliverable Badge & Classification Helper
const getDeliverableBadge = (tagName: string) => {
  const lower = tagName.toLowerCase();
  if (lower.includes("sheet") || lower.includes("إكسيل") || lower.includes("جدول") || lower.includes("حاسبة")) {
    return { label: "أداة إكسيل ذكية", color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
  }
  if (lower.includes("sop") || lower.includes("دليل") || lower.includes("binder") || lower.includes("كتيب")) {
    return { label: "دليل تشغيلي معتمد", color: "bg-sky-50 text-sky-800 border-sky-200" };
  }
  if (lower.includes("مصفوفة") || lower.includes("matrix") || lower.includes("doa") || lower.includes("rcm")) {
    return { label: "مصفوفة حوكمة", color: "bg-indigo-50 text-indigo-800 border-indigo-200" };
  }
  if (lower.includes("ميثاق") || lower.includes("دستور") || lower.includes("charter") || lower.includes("لائحة")) {
    return { label: "ميثاق رسمي ملزم", color: "bg-amber-50 text-amber-900 border-amber-200" };
  }
  if (lower.includes("سجل") || lower.includes("kri") || lower.includes("مؤشرات") || lower.includes("dashboard")) {
    return { label: "لوحة مؤشرات وسجل", color: "bg-purple-50 text-purple-800 border-purple-200" };
  }
  if (lower.includes("فحص") || lower.includes("قائمة") || lower.includes("checklist")) {
    return { label: "أداة فحص وقائي", color: "bg-teal-50 text-teal-800 border-teal-200" };
  }
  if (lower.includes("عقد") || lower.includes("اتفاقية") || lower.includes("sla")) {
    return { label: "عقد واتفاقية موثقة", color: "bg-blue-50 text-blue-800 border-blue-200" };
  }
  return { label: "وثيقة تنفيذية معتمدة", color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
};

// Dynamic Standard & Governance Reference Helper
const getStandardBadgeText = (srv: ConsultingServiceDetail) => {
  if (srv.trackId === "sme") return "معايير تشغيل وحوكمة المنشآت • الفوترة والبلديات";
  if (srv.id.includes("cyber")) return "ضوابط الأمن السيبراني • نظام حماية البيانات الشخصية";
  if (srv.id.includes("nonprofit")) return "معايير السلامة المالية للقطاع غير الربحي • طمأنينة";
  if (srv.id.includes("esg")) return "معايير تقارير الاستدامة الدولية • الاستدامة";
  if (srv.id.includes("fraud")) return "معايير التحقيق ومكافحة الاحتيال الدولية";
  if (srv.trackId === "board") return "لوائح الحوكمة • الرقابة الداخلية • المعايير العالمية للمراجعة";
  return "المعايير العالمية للمراجعة الداخلية وأطر الرقابة المعتمدة";
};

export default function KhuttaServicesAccordion({
  onBookService,
  onNavigateToStage,
  initialLevel,
  initialServiceId,
  initialTrack,
  onTrackChange,
  onServiceChange,
  onReturnToOverview,
  className
}: KhuttaServicesAccordionProps) {
  // Navigation & Active State
  const [activeServiceId, setActiveServiceId] = useState<string>(initialServiceId || "srv-01-gov-enterprise");

  // Services View Mode: "overview" (دليل وبطاقات كافة الخدمات) | "detail" (صفحة مستقلة لتفاصيل الخدمة) | "it_detail" (صفحة مستقلة لتفاصيل الوحدة التقنية)
  const [servicesViewMode, setServicesViewMode] = useState<"overview" | "detail" | "it_detail">(() => {
    return initialServiceId ? "detail" : "overview";
  });

  // Active IT Unit ID for Track 4 dedicated decision page
  const [activeItUnitId, setActiveItUnitId] = useState<string>("it-01-digital-launch");

  // Interactive Track Control: "all" | "sme" | "compliance" | "board" | "it" | "bundles"
  const [selectedTrack, setSelectedTrack] = useState<ServicesTrackFilter>(initialTrack || "all");
  const [intakeReturnTarget, setIntakeReturnTarget] = useState<{
    mode: "overview" | "detail" | "it_detail";
    track: ServicesTrackFilter;
  }>({ mode: "overview", track: "problem_solver" });

  // Sector Filter: "all" | specific sector id
  const [selectedSector, setSelectedSector] = useState<string>("all");

  // Search Filter
  const [searchQuery, setSearchQuery] = useState<string>("");

  const smeCount = useMemo(
    () => ALL_CONSULTING_SERVICES.filter((s) => s.trackId === "sme").length,
    []
  );
  const complianceCount = useMemo(
    () => ALL_CONSULTING_SERVICES.filter((s) => s.trackId === "compliance").length,
    []
  );
  const boardCount = useMemo(
    () => ALL_CONSULTING_SERVICES.filter((s) => s.trackId === "board").length,
    []
  );

  // Dismissible Smart Hint Banner
  const [isSmartHintDismissed, setIsSmartHintDismissed] = useState<boolean>(false);

  // Ref for auto-scrolling to the service detail section when clicked
  const detailsRef = useRef<HTMLDivElement>(null);

  // Modals States
  const [onePagerService, setOnePagerService] = useState<ConsultingServiceDetail | null>(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState<boolean>(false);
  const [isDataRoomOpen, setIsDataRoomOpen] = useState<boolean>(false);
  const [isValueHubOpen, setIsValueHubOpen] = useState<boolean>(false);
  const [lightboxItem, setLightboxItem] = useState<WorkstationLightboxItem | null>(null);
  const [pendingScenarioId, setPendingScenarioId] = useState<string | null>(null);
  const [pendingScenarioKey, setPendingScenarioKey] = useState<number>(0);

  // Sync initial props (e.g. ?level=10 or ?service=srv-01)
  useEffect(() => {
    if (initialServiceId) {
      const match = ALL_CONSULTING_SERVICES.find((s) => s.id === initialServiceId);
      if (match) {
        setActiveServiceId(match.id);
        setServicesViewMode("detail");
        return;
      }
    } else {
      setServicesViewMode("overview");
    }

    if (initialLevel && initialLevel >= 1) {
      const stageMatches = ALL_CONSULTING_SERVICES.filter((s) => s.linkedStageNumber === initialLevel);
      if (stageMatches.length > 0) {
        setActiveServiceId(stageMatches[0].id);
      }
    }
  }, [initialLevel, initialServiceId]);

  useEffect(() => {
    setSelectedTrack(initialTrack || "all");
  }, [initialTrack]);

  // Dynamic Filtering: Track + Sector + Search Query
  const filteredServices = useMemo(() => {
    return ALL_CONSULTING_SERVICES.filter((srv) => {
      // 1. Track filter
      if (selectedTrack !== "all" && selectedTrack !== "bundles" && selectedTrack !== "packages" && selectedTrack !== "it" && selectedTrack !== "proposal" && selectedTrack !== "problem_solver" && selectedTrack !== "intake" && selectedTrack !== "savings") {
        if (srv.trackId !== selectedTrack) return false;
      }

      // 2. Sector filter
      if (selectedSector !== "all") {
        const sectorDef = TARGET_SECTORS.find((s) => s.id === selectedSector);
        if (sectorDef) {
          const inTags = srv.targetSectorTags.some((tag) =>
            tag.toLowerCase().includes(sectorDef.shortLabel.toLowerCase()) ||
            sectorDef.title.toLowerCase().includes(tag.toLowerCase())
          );
          const isSme = selectedSector === "sme-retail" && srv.trackId === "sme";
          const isFamily = selectedSector === "family-private" && (srv.id === "srv-03-family-governance" || srv.targetSectorTags.some((t) => t.includes("عائلي")));
          const isListed = selectedSector === "listed-ipo" && (srv.targetSectorTags.some((t) => t.includes("مدرج") || t.includes("مساهم")));
          const isNpo = selectedSector === "nonprofit-endowments" && (srv.id === "srv-14-npo-waqf" || srv.targetSectorTags.some((t) => t.includes("ربحي") || t.includes("أوقاف")));

          if (!inTags && !isSme && !isFamily && !isListed && !isNpo) return false;
        }
      }

      // 3. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = srv.titleAr.toLowerCase().includes(q) || srv.shortTitle.toLowerCase().includes(q) || srv.titleEn.toLowerCase().includes(q);
        const matchPoints = srv.servicePoints.some((p) => p.toLowerCase().includes(q));
        const matchTags = srv.deliverablesTags.some((t) => t.toLowerCase().includes(q));
        const matchSectors = srv.targetSectorTags.some((t) => t.toLowerCase().includes(q));
        return matchTitle || matchPoints || matchTags || matchSectors;
      }

      return true;
    });
  }, [selectedTrack, selectedSector, searchQuery]);

  // Active Service Details
  const activeService = useMemo(() => {
    const found = ALL_CONSULTING_SERVICES.find((s) => s.id === activeServiceId);
    return found || ALL_CONSULTING_SERVICES[0];
  }, [activeServiceId]);

  // Keep activeService within filtered set when switching tracks
  useEffect(() => {
    if (filteredServices.length > 0 && selectedTrack !== "bundles" && selectedTrack !== "packages" && selectedTrack !== "it" && selectedTrack !== "proposal" && selectedTrack !== "problem_solver" && selectedTrack !== "intake" && selectedTrack !== "savings") {
      const exists = filteredServices.some((s) => s.id === activeServiceId);
      if (!exists) {
        setActiveServiceId(filteredServices[0].id);
      }
    }
  }, [filteredServices, activeServiceId, selectedTrack]);

  // Index of current active service in filtered list
  const currentServiceIndex = useMemo(() => {
    return filteredServices.findIndex((s) => s.id === activeService.id);
  }, [filteredServices, activeService.id]);

  const handleSelectService = (srv: ConsultingServiceDetail, shouldScroll = true) => {
    recordJourneyEvent({
      type: "service",
      id: srv.id,
      title: srv.titleAr,
      track: srv.trackId,
      category: srv.pillarTitle
    });
    setActiveServiceId(srv.id);
    setServicesViewMode("detail");
    if (onServiceChange) {
      onServiceChange(srv.id, srv.pillarId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReturnToCatalog = () => {
    setServicesViewMode("overview");
    if (onReturnToOverview) {
      onReturnToOverview();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextService = () => {
    if (currentServiceIndex < filteredServices.length - 1) {
      handleSelectService(filteredServices[currentServiceIndex + 1], true);
    }
  };

  const handlePrevService = () => {
    if (currentServiceIndex > 0) {
      handleSelectService(filteredServices[currentServiceIndex - 1], true);
    }
  };

  // Active IT Unit & Index (for Track 4 stepper)
  const activeItUnit = useMemo(() => {
    return IT_CONSULTING_UNITS.find((u) => u.id === activeItUnitId) || IT_CONSULTING_UNITS[0];
  }, [activeItUnitId]);

  const currentItUnitIndex = useMemo(() => {
    return IT_CONSULTING_UNITS.findIndex((u) => u.id === activeItUnit.id);
  }, [activeItUnit.id]);

  const handleSelectItUnit = (unit: ItConsultingUnit) => {
    recordJourneyEvent({
      type: "it_unit",
      id: unit.id,
      title: unit.titleAr,
      category: unit.categoryLabel
    });
    setActiveItUnitId(unit.id);
    setServicesViewMode("it_detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReturnToItCatalog = () => {
    setServicesViewMode("overview");
    setSelectedTrack("it");
    if (onTrackChange) {
      onTrackChange("it");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextItUnit = () => {
    if (currentItUnitIndex < IT_CONSULTING_UNITS.length - 1) {
      handleSelectItUnit(IT_CONSULTING_UNITS[currentItUnitIndex + 1]);
    }
  };

  const handlePrevItUnit = () => {
    if (currentItUnitIndex > 0) {
      handleSelectItUnit(IT_CONSULTING_UNITS[currentItUnitIndex - 1]);
    }
  };

  // Quick Track Switch Handler
  const handleTrackSwitch = (track: ServicesTrackFilter) => {
    const trackLabels: Record<ServicesTrackFilter, string> = {
      all: "كافة الخدمات",
      sme: "المسار التشغيلي للمنشآت الصغيرة والمتوسطة",
      compliance: "المسار الرقابي والامتثالي",
      board: "المسار الاستراتيجي والقيادي",
      it: "المسار التقني والذكاء الاصطناعي",
      bundles: "باقات التحول الشاملة",
      packages: "الباقات والمرافقة الشهرية",
      proposal: "إدارة العروض ولوحة الإدارة",
      problem_solver: "ابدأ من مشكلتك",
      intake: "نموذج أخبرنا باحتياج منشأتك",
      savings: "مستكشف تكلفة الحلول المهنية"
    };
    if (track !== "proposal") {
      recordJourneyEvent({
        type: "track",
        id: track,
        title: trackLabels[track] || track,
        category: "مسار / قسم"
      });
    }
    setServicesViewMode("overview");
    setSelectedTrack(track);
    if (onTrackChange) {
      onTrackChange(track);
    }
    if (track === "sme") {
      const firstSme = ALL_CONSULTING_SERVICES.find((s) => s.trackId === "sme");
      if (firstSme) setActiveServiceId(firstSme.id);
    } else if (track === "compliance") {
      const firstComp = ALL_CONSULTING_SERVICES.find((s) => s.trackId === "compliance");
      if (firstComp) setActiveServiceId(firstComp.id);
    } else if (track === "board") {
      const firstBoard = ALL_CONSULTING_SERVICES.find((s) => s.trackId === "board");
      if (firstBoard) setActiveServiceId(firstBoard.id);
    }
  };

  const handleOpenProblemSolverWithScenario = (scenarioId?: string) => {
    if (scenarioId) {
      setPendingScenarioId(scenarioId);
      setPendingScenarioKey((k) => k + 1);
    } else {
      setPendingScenarioId(null);
    }
    handleTrackSwitch("problem_solver");
  };

  const handleOpenStandaloneIntake = (returnTarget?: {
    mode: "overview" | "detail" | "it_detail";
    track: ServicesTrackFilter;
  }) => {
    setIntakeReturnTarget(
      returnTarget || {
        mode: servicesViewMode,
        track: selectedTrack === "intake" ? "problem_solver" : selectedTrack
      }
    );
    setServicesViewMode("overview");
    handleTrackSwitch("intake");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleReturnFromIntake = () => {
    if (intakeReturnTarget.mode === "detail") {
      setSelectedTrack(intakeReturnTarget.track);
      setServicesViewMode("detail");
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (intakeReturnTarget.mode === "it_detail") {
      setSelectedTrack("it");
      setServicesViewMode("it_detail");
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const targetTrack =
      intakeReturnTarget.track === "intake" ? "all" : intakeReturnTarget.track;
    handleTrackSwitch(targetTrack);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const intakeReturnLabel =
    intakeReturnTarget.mode === "detail"
      ? "العودة إلى تفاصيل الخدمة"
      : intakeReturnTarget.mode === "it_detail"
      ? "العودة إلى تفاصيل الوحدة التقنية"
      : intakeReturnTarget.track === "problem_solver"
      ? "العودة إلى صفحة «ابدأ من مشكلتك»"
      : intakeReturnTarget.track === "savings"
      ? "العودة إلى مستكشف تكلفة الحلول المهنية"
      : intakeReturnTarget.track === "packages" || intakeReturnTarget.track === "bundles"
      ? "العودة إلى صفحة الباقات"
      : intakeReturnTarget.track === "it"
      ? "العودة إلى المسار التقني والذكاء الاصطناعي"
      : "العودة إلى دليل كافة الخدمات";

  // Service lookup helper for diagnostic recommendations
  const handleSelectRecommendedServiceByTitle = (recTitle: string) => {
    // If it mentions a bundle (B1-B5) or package, switch to unified Packages page
    if (recTitle.includes("(B") || recTitle.includes("باقة")) {
      handleTrackSwitch("packages");
      return;
    }

    const match = ALL_CONSULTING_SERVICES.find(
      (s) => s.titleAr.includes(recTitle) || recTitle.includes(s.titleAr) || s.shortTitle.includes(recTitle)
    );
    if (match) {
      if (selectedTrack !== "all" && match.trackId !== selectedTrack) {
        setSelectedTrack(match.trackId);
      }
      handleSelectService(match, true);
    } else if (onBookService) {
      onBookService(recTitle);
    }
  };

  const heroVisualMeta = useMemo(() => {
    if (selectedTrack === "sme") {
      return {
        imageSrc: "/images/sectors/restaurants.webp",
        badgeLabel: "المسار 1 • التشغيلي للمنشآت الصغيرة",
        title: "بيئة عمل النمو والربحية والتشغيل المنضبط",
        subtitle: "التشغيل، السيولة والتسعير، المبيعات والنمو، الفريق والحوافز، الرقابة اليومية، ودراسات التوسع.",
        environmentDescription:
          "يجمع هذا المسار 6 خدمات متوازنة للمنشآت الصغيرة والمتوسطة: 3 خدمات للنمو والربحية و3 خدمات للتشغيل والضبط، لتحويل الاعتماد الشخصي إلى منظومة قابلة للقياس والتوسع.",
        objectives: [
          "حماية السيولة ورفع هوامش الربح عبر التسعير والتحصيل وضبط التكاليف.",
          "تطوير المبيعات وتجربة العميل وبناء فريق واضح الأدوار والحوافز.",
          "تثبيت التشغيل والرقابة اليومية واختبار جدوى التوسع قبل ضخ رأس المال."
        ],
        deliverables: [
          "دليل إجراءات التشغيل القياسية ونظام الرقابة اليومية",
          "نموذج التدفق النقدي (13 أسبوعاً) ومصفوفة التسعير والهوامش",
          "مراحل المبيعات ومؤشرات الأداء ودراسة جدوى التوسع"
        ]
      };
    }
    if (selectedTrack === "compliance") {
      return {
        imageSrc: "/images/consulting/srv-06-internal-audit.webp",
        badgeLabel: "المسار 2 • الرقابي والامتثالي",
        title: "بيئة عمل المراجعة الداخلية والامتثال",
        subtitle: "حماية الأصول، تقييم الضوابط، ومكافحة الاحتيال وفق المعايير الدولية.",
        environmentDescription:
          "منظومة رقابية متكاملة تبني خطوط دفاع واضحة داخل المنشأة وترفع جاهزيتها أمام الجهات التنظيمية والمراجعين الخارجيين.",
        objectives: [
          "تأسيس نشاط مراجعة داخلية مستقل وفعال مبني على المخاطر.",
          "فحص فجوات الالتزام التنظيمي وإغلاق الملاحظات الجذرية.",
          "تعزيز بيئة النزاهة وقنوات الإبلاغ السري والوقاية من الاحتيال."
        ],
        deliverables: [
          "ميثاق ودليل المراجعة الداخلية وبرنامج توكيد الجودة",
          "مصفوفة المخاطر والضوابط وفصل المهام",
          "سياسة مكافحة الاحتيال ونموذج تحليل الأسباب الجذرية"
        ]
      };
    }
    if (selectedTrack === "board") {
      return {
        imageSrc: "/images/consulting/srv-03-family-business.webp",
        badgeLabel: "المسار 3 • الاستراتيجي والقيادي",
        title: "بيئة عمل مجالس الإدارة والحوكمة",
        subtitle: "مصفوفة الصلاحيات، ميثاق الشركات العائلية، وإدارة المخاطر المؤسسية.",
        environmentDescription:
          "دعم مجالس الإدارة والملاك والمؤسسات الوقفية ببناء أطر حوكمة راسخة تنظم العلاقات وتضمن استدامة النمو عبر الأجيال.",
        objectives: [
          "وضوح الصلاحيات والمسؤوليات بين الملاك ومجلس الإدارة والتنفيذيين.",
          "صياغة ميثاق العائلة وضوابط تعاقب القيادة.",
          "رفع الجاهزية المؤسسية لإدارة المخاطر واستمرارية الأعمال."
        ],
        deliverables: [
          "لائحة الحوكمة ومصفوفة تفويض الصلاحيات",
          "ميثاق الشركة العائلية أو لائحة حوكمة الأوقاف",
          "سجل المخاطر المؤسسية وخطة استمرارية الأعمال"
        ]
      };
    }
    if (selectedTrack === "it") {
      return {
        imageSrc: "/images/consulting/it-hero-showcase.jpg",
        badgeLabel: "المسار 4 • التقني والذكاء الاصطناعي",
        title: "بيئة عمل الحلول التقنية والأتمتة",
        subtitle: "من المشكلة التشغيلية إلى أنظمة ذكية، سحابة آمنة، وأتمتة متكاملة.",
        environmentDescription:
          "مسار عملي يحوّل الاختناقات اليدوية إلى منصات رقمية ولوحات ذكاء أعمال وحلول أمن سيبراني قابلة للتوسع.",
        objectives: [
          "أتمتة العمليات المتكررة وربط الأنظمة الإدارية والمالية.",
          "رفع كفاءة البنية السحابية وحماية البيانات والشبكات.",
          "تمكين القرار التنفيذي بلوحات بيانات وتقارير ذكية."
        ],
        deliverables: [
          "خارطة طريق التحول الرقمي والأتمتة",
          "أنظمة وتكاملات تقنية موثقة ومختبرة",
          "تقرير جاهزية الأمن السيبراني والنسخ الاحتياطي"
        ]
      };
    }
    return {
      imageSrc: "/images/audit-map/khutta-hero-desk.webp",
      badgeLabel: "بوابة الاستشارات المتكاملة",
      title: "بيئة عمل خُطى للاستشارات والمنظومات",
      subtitle: `${ALL_CONSULTING_SERVICES.length} خدمة استشارية و${IT_CONSULTING_UNITS.length} وحدة تقنية عبر 4 مسارات متكاملة.`,
      environmentDescription:
        "تجمع منصة الاستشارات بين الخبرة الرقابية والمالية والإدارية وبين التنفيذ التقني العملي، لتقديم حلول ملموسة مصممة وفق حجم وطبيعة منشأتك.",
      objectives: [
        "تحويل التحديات اليومية إلى خطة تنفيذ واضحة ومخرجات قابلة للاستخدام.",
        "حماية الأرباح وتعزيز الحوكمة والرقابة الداخلية والالتزام التنظيمي.",
        "توفير مسار متكامل يبدأ بالتشخيص وينتهي بتطبيق فعلي داخل المنشأة."
      ],
      deliverables: [
        "ملفات ولوائح وأدلة تشغيل معتمدة",
        "لوحات مؤشرات ومصفوفات مخاطر وصلاحيات",
        "أنظمة وحلول تقنية وأتمتة قابلة للتوسع"
      ]
    };
  }, [selectedTrack]);

  return (
    <div className={cn("consulting-platform-modern space-y-3 text-foreground", className)}>

      {/* ========================================================================= */}
      {/* VIEW A: SERVICES CATALOG OVERVIEW (دليل وبطاقات كافة الخدمات الاستشارية)   */}
      {/* ========================================================================= */}
      {servicesViewMode === "overview" && (
        <div className="space-y-2.5 animate-in fade-in duration-300">
          {selectedTrack === "intake" ? (
            <Suspense fallback={<ServicesSubViewLoader />}>
              <ClientNeedIntakeStandalonePage
                returnBackLabel={intakeReturnLabel}
                showReturnToAll={
                  intakeReturnTarget.mode !== "overview" ||
                  (intakeReturnTarget.track !== "all" && intakeReturnTarget.track !== "intake")
                }
                onReturnBack={handleReturnFromIntake}
                onReturnToAll={() => {
                  handleTrackSwitch("all");
                  window.scrollTo({ top: 0, behavior: "auto" });
                }}
              />
            </Suspense>
          ) : selectedTrack === "problem_solver" ? (
            <Suspense fallback={<ServicesSubViewLoader />}>
              <ClientProblemSolverSection
                initialScenarioId={pendingScenarioId}
                initialScenarioKey={pendingScenarioKey}
                onReturnToAll={() => handleTrackSwitch("all")}
                onOpenIntakeForm={() =>
                  handleOpenStandaloneIntake({ mode: "overview", track: "problem_solver" })
                }
                onOpenServiceDetail={(serviceId) => {
                  const srv = ALL_CONSULTING_SERVICES.find((s) => s.id === serviceId);
                  if (srv) handleSelectService(srv, true);
                }}
                onOpenItSection={() => handleTrackSwitch("it")}
              />
            </Suspense>
          ) : selectedTrack === "savings" ? (
            <Suspense fallback={<ServicesSubViewLoader />}>
              <SavingsComparatorSection
                isStandalonePage
                onReturnToAll={() => handleTrackSwitch("all")}
                onOpenPackages={() => handleTrackSwitch("packages")}
                onRequestCustomProposal={() =>
                  handleOpenStandaloneIntake({ mode: "overview", track: "savings" })
                }
              />
            </Suspense>
          ) : selectedTrack === "packages" || selectedTrack === "bundles" ? (
            <Suspense fallback={<ServicesSubViewLoader />}>
              <CaasRetainerModal
                isStandalonePage
                isOpen
                onReturnToAll={() => handleTrackSwitch("all")}
                onOpenSavings={() => handleTrackSwitch("savings")}
                onOpenQuickIntake={() =>
                  handleOpenStandaloneIntake({ mode: "overview", track: "packages" })
                }
                onPreviewDataRoom={() => {
                  recordJourneyEvent({
                    type: "cta",
                    title: "معاينة غرفة البيانات المشفرة",
                    category: "الباقات"
                  });
                  setIsDataRoomOpen(true);
                }}
                onPreviewBadge={() => {
                  recordJourneyEvent({
                    type: "cta",
                    title: "معاينة شهادة الجاهزية والحوكمة",
                    category: "الباقات"
                  });
                  setIsBadgeModalOpen(true);
                }}
                onSelectRetainer={(tierTitle) => {
                  recordJourneyEvent({
                    type: "package",
                    title: tierTitle,
                    category: "اختيار باقة مرافقة"
                  });
                  if (onBookService) onBookService(tierTitle);
                }}
              />
            </Suspense>
          ) : (
            <>
              {/* STANDALONE PROBLEM-FIRST ENTRY CARD (لحظة الدخول لقسم الخدمات) */}
              <div
                id="problem-solver-entry-card"
                className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] text-foreground px-4 py-3.5 sm:px-6 sm:py-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-right before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30"
              >
                <div className="absolute -top-12 -left-12 w-44 h-44 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex items-start gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-base sm:text-xl font-black text-foreground">
                      مشكلتك هي نقطة البداية… والحل يبدأ من هنا.
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground leading-[1.8]">
                      اختر التحدي الذي تواجهه منشأتك، واكتشف كيف نحوّله إلى خطة عمل واضحة، وحلول قابلة للتنفيذ، ونتائج ملموسة تعرف من خلالها ماذا سنفعل وماذا ستحصل عليه.
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    onClick={() => handleOpenProblemSolverWithScenario()}
                    className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs sm:text-sm shadow-sm cursor-pointer gap-2"
                  >
                    <span>ابدأ من مشكلتك الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* 1. EXECUTIVE HERO INTRO CARD WITH VISUAL SHOWCASE (التعريف الهيكلي رباعي المسارات) */}
          <div className="relative rounded-3xl overflow-hidden shadow-md bg-gradient-to-br from-sky-50/75 via-card to-emerald-50/65 text-foreground p-4 sm:p-5 text-right border border-border space-y-3.5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-sky-400 before:via-emerald-500 before:to-amber-400">

        {/* Soft Ambient Glow Auras */}
        <div className="absolute -top-20 -left-16 w-72 h-72 bg-amber-300/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-8 w-72 h-72 bg-sky-300/15 rounded-full blur-3xl pointer-events-none" />

        {/* Row 1: Split Hero Content + Interactive Visual Card */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center border-b border-border/80 pb-4">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-300/80 text-amber-950 text-[11px] font-black shadow-2xs">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                </span>
                <span>خُطى للاستشارات وحلول المنظومات</span>
              </span>
              <span className="text-[11px] text-muted-foreground hidden sm:inline">•</span>
              <span className="text-[11px] text-muted-foreground hidden sm:inline font-bold">شريكك الاستشاري في كافة مراحل النمو المؤسسي</span>
            </div>

            {selectedTrack === "proposal" ? (
              <h2 className="text-xl sm:text-2xl md:text-[26px] font-black tracking-tight text-foreground leading-snug">
                بوابة الاستشارات وحلول الحوكمة والتشغيل{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-sky-700 via-violet-700 to-amber-700 font-black">
                  للمنشآت الصغيرة والشركات والقيادات
                </span>
              </h2>
            ) : (
              <h1 className="text-xl sm:text-2xl md:text-[26px] font-black tracking-tight text-foreground leading-snug">
                بوابة الاستشارات وحلول الحوكمة والتشغيل{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-sky-700 via-violet-700 to-amber-700 font-black">
                  للمنشآت الصغيرة والشركات والقيادات
                </span>
              </h1>
            )}

            <p className="text-xs sm:text-sm font-medium text-foreground/80 leading-[1.8]">
              اختر المسار الأقرب لواقع منشأتك واستعرض الخدمات، نطاق العمل، المخرجات الملموسة، والتسعير الاسترشادي بوضوح كامل قبل التواصل.
            </p>

            {/* Clear Client Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  handleTrackSwitch("all");
                  setTimeout(() => {
                    document.getElementById("services-cards-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 80);
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-black bg-sky-100/90 hover:bg-sky-200/80 text-sky-950 border border-sky-300 shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-sky-700" />
                <span>تصفح الخدمات حسب احتياجك</span>
              </button>

              <button
                type="button"
                id="open-savings-comparator-btn"
                onClick={() => {
                  handleTrackSwitch("savings");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-black bg-primary hover:bg-primary/90 text-primary-foreground border border-primary shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>مستكشف تكلفة الحلول المهنية</span>
              </button>

              <button
                type="button"
                id="open-resident-advisor-btn"
                onClick={() => handleTrackSwitch("packages")}
                className="px-3.5 py-2 rounded-xl text-xs font-black border shadow-2xs transition-all cursor-pointer flex items-center gap-1.5 bg-violet-100/90 hover:bg-violet-200/80 text-violet-950 border-violet-300"
                title="الباقات — إدارات استشارية متكاملة بنموذج اشتراك مرن"
              >
                <Briefcase className="w-3.5 h-3.5 text-violet-700" />
                <span>الباقات</span>
              </button>

              <button
                type="button"
                id="open-admin-proposals-btn"
                onClick={() => handleTrackSwitch("proposal")}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs font-black border transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs",
                  selectedTrack === "proposal"
                    ? "bg-amber-100 text-amber-950 border-amber-500 ring-2 ring-amber-200"
                    : "bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300"
                )}
                title="بوابة الإدارة الخاصة بالعروض الفنية والمالية ومتابعة العملاء"
              >
                <Lock className="w-3.5 h-3.5 text-amber-700" />
                <span>بوابة الإدارة • العروض ومتابعة العملاء</span>
              </button>
            </div>
          </div>

          {/* Hero Visual Card (Interactive Lightbox Preview) */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setLightboxItem(heroVisualMeta)}
              aria-label={`معاينة تفاصيل: ${heroVisualMeta.title}`}
              className="group relative block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-border shadow-md cursor-pointer text-right bg-muted focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <img
                src={heroVisualMeta.imageSrc}
                alt={heroVisualMeta.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-xl bg-card/90 text-foreground border border-border flex items-center justify-center shadow-sm backdrop-blur-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <ZoomIn className="w-4 h-4" />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 text-primary-foreground space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/90 text-primary-foreground text-[10.5px] font-black backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                  {heroVisualMeta.badgeLabel}
                </span>
                <div className="text-sm sm:text-base font-black leading-snug">
                  {heroVisualMeta.title}
                </div>
                <p className="text-[11px] font-semibold text-primary-foreground/85 line-clamp-1">
                  {heroVisualMeta.subtitle}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Executive Marketing Hook Banner (.khuta-card-1) */}
        <div
          id="services-marketing-hook"
          className="relative z-10 khuta-card-1 !bg-gradient-to-l !from-sky-50/70 !via-card !to-emerald-50/60 !border-sky-200/80"
        >
          <div className="accent-bar" aria-hidden="true" />
          <div className="icon-box !bg-sky-100 !text-sky-700 !border-sky-300/70" aria-hidden="true">
            <Sparkles className="w-6 h-6 text-sky-700" />
          </div>
          <div>
            <h3>خبرات متعددة التخصصات… تعمل معك لتحقيق نتائج تتجاوز التوقعات.</h3>
            <p>نُسخّر لمنشأتك منظومة متكاملة من الخبرات الاستشارية والتنفيذية، تجمع بين الرؤية الاستراتيجية والعمق المهني والخبرة التطبيقية؛ لنقدم حلولاً مصممة وفق احتياجات أعمالك، ونرافقك من تشخيص التحديات إلى تنفيذ الحلول وتحقيق النتائج.</p>
          </div>
        </div>

        {/* Row 2: THE 4 INTERACTIVE TRACK CONTROL HUBS (Distinct Eye-Comfortable Pastel Palettes) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

          {/* Track 1: SMEs & Operations — Soft Sky Blue */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("sme")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("sme"); }}
            className={cn(
              "p-4 rounded-2xl border-2 space-y-2.5 transition-all duration-300 cursor-pointer text-right group relative overflow-hidden shadow-2xs hover:shadow-md hover:-translate-y-0.5 bg-gradient-to-br from-sky-50 via-sky-50/70 to-blue-100/60 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-sky-300 before:via-sky-500 before:to-blue-400",
              selectedTrack === "sme"
                ? "border-sky-500 ring-2 ring-sky-200 shadow-md"
                : "border-sky-200/90 hover:border-sky-400"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center border border-sky-300/80 shrink-0">
                  <Workflow className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-black text-sky-950 group-hover:text-sky-700 transition-colors leading-snug">
                  المسار التشغيلي للمنشآت الصغيرة
                </span>
              </div>
              <Badge className="text-[10px] bg-card/90 text-sky-900 border border-sky-300/80 px-2 py-0.5 font-black shrink-0">
                {smeCount} خدمات
              </Badge>
            </div>
            <p className="text-[11.5px] text-sky-950/75 leading-[1.8] font-medium">
              هيكلة التشغيل وضبط التكاليف، إدارة السيولة والتسعير، تطوير المبيعات والنمو، بناء الفريق ومؤشرات الأداء، الرقابة اليومية، ودراسات التوسع.
            </p>
            {selectedTrack === "sme" && (
              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-black text-sky-800">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-600" />
                </span>
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

          {/* Track 2: Controls & Compliance — Soft Lavender Violet */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("compliance")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("compliance"); }}
            className={cn(
              "p-4 rounded-2xl border-2 space-y-2.5 transition-all duration-300 cursor-pointer text-right group relative overflow-hidden shadow-2xs hover:shadow-md hover:-translate-y-0.5 bg-gradient-to-br from-violet-50 via-purple-50/70 to-indigo-100/55 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-violet-300 before:via-violet-500 before:to-indigo-400",
              selectedTrack === "compliance"
                ? "border-violet-500 ring-2 ring-violet-200 shadow-md"
                : "border-violet-200/90 hover:border-violet-400"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center border border-violet-300/80 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-black text-violet-950 group-hover:text-violet-700 transition-colors leading-snug">
                  المسار الرقابي والامتثالي
                </span>
              </div>
              <Badge className="text-[10px] bg-card/90 text-violet-900 border border-violet-300/80 px-2 py-0.5 font-black shrink-0">
                {complianceCount} خدمات
              </Badge>
            </div>
            <p className="text-[11.5px] text-violet-950/75 leading-[1.8] font-medium">
              تأسيس المراجعة الداخلية وفق المعايير الدولية، توكيد الجودة، الالتزام التنظيمي وفحص الفجوات، تحليل الأسباب الجذرية، ومكافحة الاحتيال وقنوات الإبلاغ.
            </p>
            {selectedTrack === "compliance" && (
              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-black text-violet-800">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-600" />
                </span>
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

          {/* Track 3: Strategic & Board Governance — Soft Warm Cream Gold */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("board")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("board"); }}
            className={cn(
              "p-4 rounded-2xl border-2 space-y-2.5 transition-all duration-300 cursor-pointer text-right group relative overflow-hidden shadow-2xs hover:shadow-md hover:-translate-y-0.5 bg-gradient-to-br from-amber-50 via-orange-50/60 to-yellow-100/60 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-amber-300 before:via-amber-500 before:to-orange-400",
              selectedTrack === "board"
                ? "border-amber-500 ring-2 ring-amber-200 shadow-md"
                : "border-amber-200/90 hover:border-amber-400"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center border border-amber-300/80 shrink-0">
                  <Scale className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-black text-amber-950 group-hover:text-amber-700 transition-colors leading-snug">
                  المسار الاستراتيجي والقيادي
                </span>
              </div>
              <Badge className="text-[10px] bg-card/90 text-amber-900 border border-amber-300/80 px-2 py-0.5 font-black shrink-0">
                {boardCount} خدمات
              </Badge>
            </div>
            <p className="text-[11.5px] text-amber-950/75 leading-[1.8] font-medium">
              حوكمة مجالس الإدارة ولجانها ولوائح الصلاحيات، ميثاق الشركات العائلية، إدارة المخاطر، استمرارية الأعمال، الفحص المالي للصفقات، وحوكمة الأوقاف والقطاع الثالث.
            </p>
            {selectedTrack === "board" && (
              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-black text-amber-800">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600" />
                </span>
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

          {/* Track 4: IT & AI Track — Soft Cyan Mint */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("it")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("it"); }}
            className={cn(
              "p-4 rounded-2xl border-2 space-y-2.5 transition-all duration-300 cursor-pointer text-right group relative overflow-hidden shadow-2xs hover:shadow-md hover:-translate-y-0.5 bg-gradient-to-br from-cyan-50 via-teal-50/70 to-emerald-100/55 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-cyan-300 before:via-cyan-500 before:to-teal-400",
              selectedTrack === "it"
                ? "border-cyan-500 ring-2 ring-cyan-200 shadow-md"
                : "border-cyan-200/90 hover:border-cyan-400"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center border border-cyan-300/80 shrink-0">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-black text-cyan-950 group-hover:text-cyan-700 transition-colors leading-snug">
                  المسار التقني والذكاء الاصطناعي
                </span>
              </div>
              <Badge className="text-[10px] bg-card/90 text-cyan-900 border border-cyan-300/80 px-2 py-0.5 font-black shrink-0">
                {IT_CONSULTING_UNITS.length} وحدة تقنية
              </Badge>
            </div>
            <p className="text-[11.5px] text-cyan-950/75 leading-[1.8] font-medium">
              من المشكلة التشغيلية إلى الحل التقني: إطلاق وتشغيل المشاريع الرقمية، الذكاء الاصطناعي، البرمجة، الأنظمة الإدارية والمحاسبية، الأتمتة، السحابة، والأمن السيبراني.
            </p>
            {selectedTrack === "it" && (
              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-black text-cyan-800">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-600" />
                </span>
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

        </div>

        {/* Row 3: Bottom Mode Switcher & Quick Navigation Tabs */}
        <div className="relative z-10 pt-2.5 border-t border-border/80 flex flex-wrap items-center justify-between gap-2.5 text-[11px]">

          {/* Quick Track Toggle Pill */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => handleTrackSwitch("all")}
              className={cn(
                "px-3 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer border flex items-center gap-1.5",
                selectedTrack === "all"
                  ? "bg-primary text-primary-foreground border-primary font-black shadow-2xs"
                  : "bg-secondary/70 text-foreground border-border hover:bg-secondary font-bold"
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>كافة الخدمات</span>
            </button>
          </div>

        </div>

      </div>

            {/* 3. CONDITIONAL VIEW: IT SECTION VS INDIVIDUAL SERVICES */}
      {/* ========================================================================= */}
      {selectedTrack === "it" ? (
        /* ----------------------------------------------------------------------- */
        /* DEDICATED SPECIALIZED IT & AI CONSULTING SECTION (وضع التركيز التقني)   */
        /* ----------------------------------------------------------------------- */
        <Suspense fallback={<ServicesSubViewLoader />}>
          <KhutaItServicesSection
            isFocusedMode
            activeUnitId={activeItUnitId}
            onSelectUnit={handleSelectItUnit}
            onReturnToAll={() => handleTrackSwitch("all")}
            onBookService={onBookService}
          />
        </Suspense>
      ) : selectedTrack === "proposal" ? (
        /* ----------------------------------------------------------------------- */
        /* EXECUTIVE PROPOSAL & CRM CONSOLE (منظومة إدارة العروض والعملاء)        */
        /* ----------------------------------------------------------------------- */
        <Suspense fallback={<ServicesSubViewLoader />}>
          <KhutaProposalAdminConsole
            onReturnToAll={() => handleTrackSwitch("all")}
          />
        </Suspense>
      ) : (

        /* ----------------------------------------------------------------------- */
        /* THE EXECUTIVE CONSULTING SERVICE CARDS (13 لوناً فاتحاً غير مكرر)      */
        /* ----------------------------------------------------------------------- */
        <div id="services-cards-grid" className="space-y-3 scroll-mt-4">
          {/* Subtle Unified Hint (مطابق لقسم التقنية ويظهر في كل المسارات) */}
          <div className="flex items-center justify-between flex-wrap gap-2 px-1 text-xs font-bold text-slate-600">
            <span>اضغط على أي صورة لعرض كامل تفاصيل الخدمة ونطاق العمل والمخرجات والأسعار الاسترشادية.</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 text-sky-900 border border-sky-200 font-black">
              {filteredServices.length}{" "}
              {filteredServices.length >= 3 && filteredServices.length <= 10
                ? "خدمات استشارية متاحة"
                : "خدمة استشارية متاحة"}
            </span>
          </div>

          <div
            className={cn(
              filteredServices.length === 3 || filteredServices.length === 6
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                : filteredServices.length === 5
                  ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5"
                  : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5"
            )}
          >
            {filteredServices.map((srv) => {
              const isCurrent = srv.id === activeService.id;
              const ServiceIcon = srv.icon;
              const imgUrl = CONSOLIDATED_14_IMAGES[srv.orderNumber] || "/images/consulting/srv-08-compliance-regulatory.webp";
              const backImgUrl = CONSOLIDATED_14_BACK_IMAGES[srv.orderNumber] || "/images/audit-map/learning-journey-hero.webp";
              const cardPalette = SERVICE_PALETTES[srv.orderNumber] || SERVICE_PALETTES["01"];
              const trackMeta = TRACK_PALETTES[srv.trackId] || TRACK_PALETTES.sme;

              return (
                <div
                  key={srv.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectService(srv, true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleSelectService(srv, true);
                    }
                  }}
                  className={cn(
                    "border-2 rounded-2xl transition-all duration-300 cursor-pointer group text-right relative shadow-xs card-flip-perspective select-none",
                    isCurrent
                      ? "scale-[1.03] shadow-lg ring-2"
                      : "hover:shadow-lg hover:-translate-y-1"
                  )}
                  style={{
                    borderColor: isCurrent ? "hsl(var(--primary))" : "hsl(var(--border))"
                  }}
                >
                  {/* Semantic Gradient Top Stripe */}
                  <div className="h-1.5 w-full shrink-0 relative z-30 rounded-t-xl bg-gradient-to-r from-primary/30 via-primary to-primary/30" />

                  {/* 3D Flip Card Container: Spins 180° around itself revealing Face 2 */}
                  <div className="w-full h-36 sm:h-40 relative card-flip-inner rounded-b-xl">
                    {/* ================= FACE 1: FRONT FACE ================= */}
                    <div
                      className="card-flip-face card-flip-front rounded-b-xl overflow-hidden"
                      style={{ backgroundColor: cardPalette.lightBg }}
                    >
                      {/* Inner Subtle Frame Line */}
                      <div className="absolute inset-2 border border-border/30 rounded-xl pointer-events-none z-10" />

                      <img
                        src={imgUrl}
                        alt={srv.titleAr}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy" decoding="async" />

                      {/* Subtle Dark Bottom Gradient Scrim for Text Contrast */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Top-Right Soft Pastel Number Pill */}
                      <span
                        className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono flex items-center justify-center absolute top-2 right-2 shadow-xs backdrop-blur-md z-20 border"
                        style={{
                          backgroundColor: `${cardPalette.pillBg}EB`,
                          color: cardPalette.pillText,
                          borderColor: cardPalette.pastelBorder
                        }}
                      >
                        #{srv.orderNumber}
                      </span>

                      {/* Top-Left Zoom Lightbox Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxItem({
                            imageSrc: imgUrl,
                            title: srv.titleAr,
                            subtitle: srv.tagline,
                            badgeLabel: `${trackMeta.shortLabel} • #${srv.orderNumber}`,
                            environmentDescription: srv.problemHook || srv.scopeOfWork,
                            objectives: (srv.servicePoints || []).slice(0, 4),
                            deliverables: (srv.deliverablesTags || []).slice(0, 5),
                            ctaLabel: "افتح صفحة التفاصيل والتسعير",
                            onCtaClick: () => handleSelectService(srv, true)
                          });
                        }}
                        aria-label={`تكبير صورة خدمة ${srv.shortTitle}`}
                        title="تكبير وفحص بيئة العمل والمخرجات"
                        className="w-7 h-7 rounded-lg bg-card/90 hover:bg-primary text-foreground hover:text-primary-foreground border border-border backdrop-blur-md flex items-center justify-center absolute top-2 left-2 shadow-2xs z-30 cursor-pointer transition-colors"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>

                      {/* Frosted Bottom Overlay with High-Contrast Light Text */}
                      <div className="absolute bottom-0 inset-x-0 px-3 pt-4 pb-2.5 z-20 text-right space-y-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black bg-primary/90 text-primary-foreground border border-primary-foreground/20 backdrop-blur-sm">
                          {trackMeta.shortLabel}
                        </span>
                        <h4 className="text-xs sm:text-[13px] font-black text-primary-foreground leading-snug line-clamp-2 drop-shadow-sm">
                          {srv.shortTitle}
                        </h4>
                      </div>
                    </div>

                    {/* ================= FACE 2: BACK FACE (New Different Image 3D Flipped) ================= */}
                    <div
                      className="card-flip-face card-flip-back rounded-b-xl overflow-hidden"
                      style={{ backgroundColor: cardPalette.lightBg }}
                    >
                      {/* Inner Subtle Frame Line */}
                      <div className="absolute inset-2 border border-border/30 rounded-xl pointer-events-none z-10" />

                      <img
                        src={backImgUrl}
                        alt={`${srv.titleAr} - عرض تفصيلي`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy" decoding="async" />

                      {/* Subtle Dark Bottom Gradient Scrim on Back Face */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                      {/* Top-Right Soft Pastel Number Pill on Back Face */}
                      <span
                        className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono flex items-center justify-center absolute top-2 right-2 shadow-xs backdrop-blur-md z-20 border"
                        style={{
                          backgroundColor: `${cardPalette.pillBg}EB`,
                          color: cardPalette.pillText,
                          borderColor: cardPalette.pastelBorder
                        }}
                      >
                        #{srv.orderNumber}
                      </span>

                      {/* Top-Left Soft Pastel Category Icon on Back Face */}
                      <div
                        className="w-7 h-7 rounded-lg backdrop-blur-md border flex items-center justify-center absolute top-2 left-2 shadow-2xs z-20"
                        style={{
                          backgroundColor: `${cardPalette.pillBg}EB`,
                          color: cardPalette.pillText,
                          borderColor: cardPalette.pastelBorder
                        }}
                      >
                        <ServiceIcon className="w-3.5 h-3.5" />
                      </div>

                      {/* Back Face Deliverables & Value Overlay */}
                      <div className="absolute bottom-0 inset-x-0 px-3 pt-4 pb-2.5 z-20 text-right space-y-1">
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black bg-primary/90 text-primary-foreground border border-primary-foreground/20 backdrop-blur-sm">
                            <PackageCheck className="w-3 h-3" />
                            <span>{srv.deliverablesTags?.length || 4} مخرجات وأدوات</span>
                          </span>
                          {srv.id === "srv-01-gov-enterprise" && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-warning/90 text-foreground font-sans">
                              باقة المنشآت الصغيرة
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-bold text-primary-foreground/95 leading-snug line-clamp-2">
                          {srv.id === "srv-01-gov-enterprise"
                            ? "سد ثغرات الكاش ونقاط البيع • وقف هدر الخامات بنسبة 20-30% • تشغيل ذاتي بأدلة تشغيل قياسية بدون اعتماد على المالك."
                            : srv.tagline}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
              <p className="text-sm font-bold text-slate-700">
                لا توجد خدمات استشارية مطابقة لمعايير البحث والتصفية المحددة.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => { setSelectedTrack("all"); setSelectedSector("all"); setSearchQuery(""); }}
                className="text-xs rounded-xl"
              >
                إعادة ضبط خيارات التصفية
              </Button>
            </div>
          )}

          {selectedTrack === "all" && (
            <ServicesHubTrustAndDailySection
              itUnitsCount={IT_CONSULTING_UNITS.length}
              onOpenItSection={() => handleTrackSwitch("it")}
              onOpenProblemSolver={handleOpenProblemSolverWithScenario}
              onOpenIntake={() =>
                handleOpenStandaloneIntake({ mode: "overview", track: "all" })
              }
            />
          )}
        </div>
      )}
            </>
          )}
    </div>
  )}

  {/* ========================================================================= */}
  {/* VIEW B: DEDICATED INDIVIDUAL SERVICE PAGE (صفحة مستقلة لتفاصيل الخدمة)     */}
  {/* ========================================================================= */}
  {servicesViewMode === "detail" && (() => {
    const activePalette = SERVICE_PALETTES[activeService.orderNumber] || SERVICE_PALETTES["01"];

    const handleDirectDownloadPdf = async () => {
      if (isDownloadingPdf) return;
      setIsDownloadingPdf(true);
      toast.info("جاري تجهيز وتصدير العرض التنفيذي كملف للطباعة...");
      try {
        const { generateServiceExecutivePdf } = await import("@/lib/generateServiceExecutivePdf");
        await generateServiceExecutivePdf(activeService, activePalette);
        toast.success("تم تحميل العرض التنفيذي بنجاح ✓");
      } catch {
        toast.error("تعذر توليد العرض التنفيذي حالياً، يمكنك المحاولة مرة أخرى.");
      } finally {
        setIsDownloadingPdf(false);
      }
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        {/* Top Executive Navigation & Return Bar (مبسط ونظيف) */}
        <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <Button
              type="button"
              onClick={handleReturnToCatalog}
              className="bg-sky-100 hover:bg-sky-200 text-sky-950 border border-sky-300 font-black text-xs sm:text-sm h-10 px-4 rounded-xl gap-2 cursor-pointer shadow-xs transition-all"
            >
              <ArrowRight className="w-4 h-4 ml-0.5" />
              <span>العودة إلى دليل الخدمات الاستشارية ({ALL_CONSULTING_SERVICES.length})</span>
            </Button>
          </div>

          <div className="flex items-center gap-2 text-xs flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isDownloadingPdf}
              onClick={handleDirectDownloadPdf}
              className="h-9 text-xs font-black gap-1.5 rounded-xl border-slate-300 hover:bg-slate-100 cursor-pointer shadow-2xs text-foreground bg-white flex"
            >
              {isDownloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 text-sky-600 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-sky-600" />
              )}
              <span>{isDownloadingPdf ? "جاري التجهيز..." : "تحميل ملخص الخدمة"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrevService}
              disabled={currentServiceIndex <= 0}
              className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 px-3 cursor-pointer bg-white hover:bg-slate-100 text-foreground"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الخدمة السابقة</span>
            </Button>

            <span className="text-slate-600 text-xs font-bold px-2 font-mono">
              الخدمة <strong className="text-foreground">{currentServiceIndex + 1}</strong> من <strong className="text-foreground">{filteredServices.length}</strong>
            </span>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleNextService}
              disabled={currentServiceIndex >= filteredServices.length - 1}
              className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 px-3 cursor-pointer bg-white hover:bg-slate-100 text-foreground"
            >
              <span>الخدمة التالية</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Unified Decision & Pricing Page (مُطبَّق على جميع الخدمات الـ 12) */}
        <div ref={detailsRef} className="scroll-mt-6">
          <Suspense fallback={<ServicesSubViewLoader />}>
            <ConsultingServiceDecisionPage
              key={activeService.id}
              profile={getServiceDecisionProfile(activeService.id)}
              onRequestService={(topic) => {
                recordJourneyEvent({
                  type: "cta",
                  title: `طلب خدمة: ${activeService.titleAr}`,
                  detail: topic,
                  category: "صفحة تفاصيل الخدمة"
                });
                if (onBookService) onBookService(topic);
              }}
              onBookConsultation={(topic) => {
                recordJourneyEvent({
                  type: "cta",
                  title: `حجز استشارة: ${activeService.titleAr}`,
                  detail: topic,
                  category: "صفحة تفاصيل الخدمة"
                });
                if (onBookService) onBookService(topic);
              }}
              onRequestProposal={() => {
                recordJourneyEvent({
                  type: "cta",
                  title: `طلب عرض فني ومالي: ${activeService.titleAr}`,
                  category: "صفحة تفاصيل الخدمة"
                });
                handleOpenStandaloneIntake({ mode: "detail", track: selectedTrack });
              }}
              onOpenSavingsComparator={() => {
                setServicesViewMode("overview");
                handleTrackSwitch("savings");
              }}
              onOpenPackages={() => {
                setServicesViewMode("overview");
                handleTrackSwitch("packages");
              }}
              onReturnToCatalog={handleReturnToCatalog}
            />
          </Suspense>
        </div>
      </div>
    );
  })()}

  {/* ========================================================================= */}
  {/* VIEW C: DEDICATED INDIVIDUAL IT UNIT PAGE (المسار الرابع — التقنية)       */}
  {/* ========================================================================= */}
  {servicesViewMode === "it_detail" && (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Top Executive Navigation & Return Bar */}
      <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <Button
            type="button"
            onClick={handleReturnToItCatalog}
            className="bg-sky-100 hover:bg-sky-200 text-sky-950 border border-sky-300 font-black text-xs sm:text-sm h-10 px-4 rounded-xl gap-2 cursor-pointer shadow-xs transition-all"
          >
            <ArrowRight className="w-4 h-4 ml-0.5" />
            <span>العودة إلى وحدات التقنية والذكاء الاصطناعي ({IT_CONSULTING_UNITS.length})</span>
          </Button>
        </div>

        <div className="flex items-center gap-2 text-xs flex-wrap">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrevItUnit}
            disabled={currentItUnitIndex <= 0}
            className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 px-3 cursor-pointer bg-white hover:bg-slate-100 text-foreground"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>الوحدة السابقة</span>
          </Button>

          <span className="text-slate-600 text-xs font-bold px-2 font-mono">
            الوحدة <strong className="text-foreground">{currentItUnitIndex + 1}</strong> من <strong className="text-foreground">{IT_CONSULTING_UNITS.length}</strong>
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleNextItUnit}
            disabled={currentItUnitIndex >= IT_CONSULTING_UNITS.length - 1}
            className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 px-3 cursor-pointer bg-white hover:bg-slate-100 text-foreground"
          >
            <span>الوحدة التالية</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Unified Decision & Pricing Page (مُطبَّق على جميع وحدات التقنية الـ 11) */}
      <div className="scroll-mt-6">
        <Suspense fallback={<ServicesSubViewLoader />}>
          <ConsultingServiceDecisionPage
            key={activeItUnit.id}
            profile={getItServiceDecisionProfile(activeItUnit.id)}
            onRequestService={(topic) => {
              recordJourneyEvent({
                type: "cta",
                title: `طلب وحدة تقنية: ${activeItUnit.titleAr}`,
                detail: topic,
                category: "صفحة وحدة تقنية"
              });
              if (onBookService) onBookService(topic);
            }}
            onBookConsultation={(topic) => {
              recordJourneyEvent({
                type: "cta",
                title: `حجز استشارة تقنية: ${activeItUnit.titleAr}`,
                detail: topic,
                category: "صفحة وحدة تقنية"
              });
              if (onBookService) onBookService(topic);
            }}
            onRequestProposal={() => {
              recordJourneyEvent({
                type: "cta",
                title: `طلب عرض تقني: ${activeItUnit.titleAr}`,
                category: "صفحة وحدة تقنية"
              });
              handleOpenStandaloneIntake({ mode: "it_detail", track: "it" });
            }}
            onOpenSavingsComparator={() => {
              setServicesViewMode("overview");
              handleTrackSwitch("savings");
            }}
            onOpenPackages={() => {
              setServicesViewMode("overview");
              handleTrackSwitch("packages");
            }}
            onReturnToCatalog={handleReturnToItCatalog}
          />
        </Suspense>
      </div>
    </div>
  )}

      {/* ========================================================================= */}
      {/* 5. MODALS (Lazy-loaded on demand for smaller initial bundle)              */}
      {/* ========================================================================= */}
      {isValueHubOpen && (
        <Suspense fallback={null}>
          <AdvisoryValueImpactHubModal
            isOpen={isValueHubOpen}
            onClose={() => setIsValueHubOpen(false)}
            onBookConsultation={(topic) => {
              recordJourneyEvent({
                type: "cta",
                title: "طلب استشارة من مختبر القيمة والأثر",
                detail: topic,
                category: "مختبر القيمة"
              });
              if (onBookService) onBookService(topic || "طلب استشارة من مختبر القيمة والأثر");
            }}
          />
        </Suspense>
      )}

      {onePagerService && (
        <Suspense fallback={null}>
          <ServiceOnePagerModal
            isOpen={!!onePagerService}
            onClose={() => setOnePagerService(null)}
            service={onePagerService}
            onBookService={onBookService}
          />
        </Suspense>
      )}

      {isBadgeModalOpen && (
        <Suspense fallback={null}>
          <DigitalGovernanceBadgeModal
            isOpen={isBadgeModalOpen}
            onClose={() => setIsBadgeModalOpen(false)}
            onBookConsultation={() => {
              recordJourneyEvent({
                type: "cta",
                title: "طلب تدقيق لشهادة الجاهزية والحوكمة",
                category: "شهادة الجاهزية"
              });
              if (onBookService) onBookService("طلب تدقيق للحصول على شهادة الجاهزية والحوكمة");
            }}
          />
        </Suspense>
      )}

      {isDataRoomOpen && (
        <Suspense fallback={null}>
          <VirtualDataRoomModal
            isOpen={isDataRoomOpen}
            onClose={() => setIsDataRoomOpen(false)}
            onBookEngagement={() => {
              recordJourneyEvent({
                type: "cta",
                title: "حجز استشارة وتدشين غرفة بيانات مشفرة",
                category: "غرفة البيانات"
              });
              if (onBookService) onBookService("حجز استشارة وتدشين غرفة بيانات مشفرة للمنشأة");
            }}
          />
        </Suspense>
      )}
      <ConsultingWorkstationLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div >
  );
}
