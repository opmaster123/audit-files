// src/components/internal-audit/KhuttaServicesAccordion.tsx
// =========================================================================
// منصة الخدمات والاستشارات المؤسسية المدمجة — خُطى (14 تفويضاً استشارياً كبيراً)
// تصميم احترافي معتمد مستوحى من الهوية الزرقاء المؤسسية الناصعة (Electric Corporate Blue)
// معمارية بصرية مستقلة تماماً عن رحلة التعلم، صور تخصصية جديدة، وكافة الخدمات أمام العميل بنظرة واحدة
// =========================================================================

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Briefcase,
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
  ChevronDown,
  Eye,
  Loader2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { generateServiceExecutivePdf } from "@/lib/generateServiceExecutivePdf";
import ServiceOnePagerModal from "./ServiceOnePagerModal";
import ConsultingScopeEstimatorModal from "./ConsultingScopeEstimatorModal";
import GovernanceHealthCheckModal from "./GovernanceHealthCheckModal";
import DigitalGovernanceBadgeModal from "./DigitalGovernanceBadgeModal";
import VirtualDataRoomModal from "./VirtualDataRoomModal";
import CaasRetainerModal from "./CaasRetainerModal";
import ConsultingDiagnosticsHubModal from "./ConsultingDiagnosticsHubModal";
import AdvisoryValueImpactHubModal from "./AdvisoryValueImpactHubModal";
import ConsultingSolutionsHubModal from "./ConsultingSolutionsHubModal";
import SmeOperationsServiceDeepDive from "./SmeOperationsServiceDeepDive";
import KhutaItServicesSection from "./KhutaItServicesSection";
import KhutaProposalAdminConsole from "./KhutaProposalAdminConsole";
import ClientProblemSolverSection from "./ClientProblemSolverSection";

import {
  CONSULTING_DIRECTORY_INFO,
  TARGET_SECTORS,
  ALL_CONSULTING_SERVICES,
  CONSULTING_PACKAGES_BUNDLES,
  ConsultingServiceDetail
} from "@/data/consultingServicesDirectoryData";
import { IT_CONSULTING_UNITS } from "@/data/itServicesDirectoryData";

// Backward-compatible exports
export const KHUTTA_CONSULTING_SERVICES = ALL_CONSULTING_SERVICES;
export type ConsultingServiceItem = ConsultingServiceDetail;

export type ServicesTrackFilter = "all" | "sme" | "compliance" | "board" | "it" | "bundles" | "proposal" | "problem_solver";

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
  "13": "/images/consulting/srv-11-cybersecurity.webp",              // احتياطي
  "14": "/images/consulting/srv-11-cybersecurity.webp"               // احتياطي
};

// 13 Alternative Back-Face Images for 360° 3D Flip (الوجه الثاني: صور احترافية خالية من التشوه)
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
  "13": "/images/audit-map/learning-journey-hero.webp",              // احتياطي
  "14": "/images/audit-map/learning-journey-hero.webp"               // احتياطي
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
    primary: "#0284C7",
    secondary: "#38BDF8",
    accent: "#BAE6FD",
    lightBg: "#F0F9FF",
    pastelBorder: "#7DD3FC",
    pillBg: "#E0F2FE",
    pillText: "#0369A1",
    scrimTint: "rgba(224, 242, 254, 0.22)",
    gradientHeader: "from-[#082F49] via-[#0369A1] to-[#0284C7]",
    name: "المسار التشغيلي للمنشآت الصغيرة (سماوي فاتح)",
    shortLabel: "المسار التشغيلي"
  },
  compliance: {
    primary: "#7C3AED",
    secondary: "#A78BFA",
    accent: "#DDD6FE",
    lightBg: "#F5F3FF",
    pastelBorder: "#C4B5FD",
    pillBg: "#EDE9FE",
    pillText: "#5B21B6",
    scrimTint: "rgba(237, 233, 254, 0.22)",
    gradientHeader: "from-[#2E1065] via-[#581C87] to-[#7C3AED]",
    name: "المسار الرقابي والامتثالي (لافندر فاتح)",
    shortLabel: "المسار الرقابي"
  },
  board: {
    primary: "#D97706",
    secondary: "#FBBF24",
    accent: "#FDE68A",
    lightBg: "#FFFBEB",
    pastelBorder: "#FCD34D",
    pillBg: "#FEF3C7",
    pillText: "#92400E",
    scrimTint: "rgba(254, 243, 199, 0.22)",
    gradientHeader: "from-[#451A03] via-[#92400E] to-[#B45309]",
    name: "المسار الاستراتيجي والقيادي (كريمي ذهبي فاتح)",
    shortLabel: "المسار الاستراتيجي"
  }
};

export const SERVICE_PALETTES: Record<string, ServiceThemePalette> = {
  "01": {
    primary: "#0284C7",
    secondary: "#38BDF8",
    accent: "#BAE6FD",
    lightBg: "#F0F9FF",
    pastelBorder: "#7DD3FC",
    pillBg: "#E0F2FE",
    pillText: "#0369A1",
    scrimTint: "rgba(224, 242, 254, 0.22)",
    gradientHeader: "from-[#082F49] via-[#0369A1] to-[#0284C7]",
    name: "سماوي باستيل (Sky Pastel)"
  },
  "02": {
    primary: "#D97706",
    secondary: "#FBBF24",
    accent: "#FDE68A",
    lightBg: "#FFFBEB",
    pastelBorder: "#FCD34D",
    pillBg: "#FEF3C7",
    pillText: "#92400E",
    scrimTint: "rgba(254, 243, 199, 0.22)",
    gradientHeader: "from-[#451A03] via-[#92400E] to-[#B45309]",
    name: "ذهبي باستيل ناعم (Butter Gold)"
  },
  "03": {
    primary: "#16A34A",
    secondary: "#4ADE80",
    accent: "#BBF7D0",
    lightBg: "#F0FDF4",
    pastelBorder: "#86EFAC",
    pillBg: "#DCFCE7",
    pillText: "#166534",
    scrimTint: "rgba(220, 252, 231, 0.22)",
    gradientHeader: "from-[#052E16] via-[#14532D] to-[#16A34A]",
    name: "أخضر مريمي فاتح (Sage Pastel)"
  },
  "04": {
    primary: "#EA580C",
    secondary: "#FB923C",
    accent: "#FED7AA",
    lightBg: "#FFF7ED",
    pastelBorder: "#FDBA74",
    pillBg: "#FFEDD5",
    pillText: "#9A3412",
    scrimTint: "rgba(255, 237, 213, 0.22)",
    gradientHeader: "from-[#431407] via-[#9A3412] to-[#EA580C]",
    name: "مشمشي خوخي فاتح (Soft Apricot)"
  },
  "05": {
    primary: "#E11D48",
    secondary: "#FB7185",
    accent: "#FECDD3",
    lightBg: "#FFF1F2",
    pastelBorder: "#FDA4AF",
    pillBg: "#FFE4E6",
    pillText: "#9F1239",
    scrimTint: "rgba(255, 228, 230, 0.22)",
    gradientHeader: "from-[#4C0519] via-[#881337] to-[#E11D48]",
    name: "مرجاني وردي فاتح (Soft Coral Rose)"
  },
  "06": {
    primary: "#7C3AED",
    secondary: "#A78BFA",
    accent: "#DDD6FE",
    lightBg: "#F5F3FF",
    pastelBorder: "#C4B5FD",
    pillBg: "#EDE9FE",
    pillText: "#5B21B6",
    scrimTint: "rgba(237, 233, 254, 0.22)",
    gradientHeader: "from-[#2E1065] via-[#5B21B6] to-[#7C3AED]",
    name: "لافندر باستيل (Soft Lavender)"
  },
  "07": {
    primary: "#4F46E5",
    secondary: "#818CF8",
    accent: "#C7D2FE",
    lightBg: "#EEF2FF",
    pastelBorder: "#A5B4FC",
    pillBg: "#E0E7FF",
    pillText: "#3730A3",
    scrimTint: "rgba(224, 231, 255, 0.22)",
    gradientHeader: "from-[#1E1B4B] via-[#312E81] to-[#4F46E5]",
    name: "نيلي باستيل هادئ (Soft Periwinkle)"
  },
  "08": {
    primary: "#0D9488",
    secondary: "#2DD4BF",
    accent: "#99F6E4",
    lightBg: "#F0FDFA",
    pastelBorder: "#5EEAD4",
    pillBg: "#CCFBF1",
    pillText: "#115E59",
    scrimTint: "rgba(204, 251, 241, 0.22)",
    gradientHeader: "from-[#042F2E] via-[#115E59] to-[#0D9488]",
    name: "نعناعي فيروزي فاتح (Soft Mint Teal)"
  },
  "09": {
    primary: "#C026D3",
    secondary: "#E879F9",
    accent: "#F5D0FE",
    lightBg: "#FDF4FF",
    pastelBorder: "#F0ABFC",
    pillBg: "#FAE8FF",
    pillText: "#86198F",
    scrimTint: "rgba(250, 232, 255, 0.22)",
    gradientHeader: "from-[#4A044E] via-[#701A75] to-[#C026D3]",
    name: "ليلكي فاتح (Soft Orchid Lilac)"
  },
  "10": {
    primary: "#2563EB",
    secondary: "#60A5FA",
    accent: "#BFDBFE",
    lightBg: "#EFF6FF",
    pastelBorder: "#93C5FD",
    pillBg: "#DBEAFE",
    pillText: "#1E40AF",
    scrimTint: "rgba(219, 234, 254, 0.22)",
    gradientHeader: "from-[#172554] via-[#1E3A8A] to-[#2563EB]",
    name: "أزرق ثلجي ناعم (Soft Ice Blue)"
  },
  "11": {
    primary: "#DB2777",
    secondary: "#F472B6",
    accent: "#FBCFE8",
    lightBg: "#FDF2F8",
    pastelBorder: "#F9A8D4",
    pillBg: "#FCE7F3",
    pillText: "#9D174D",
    scrimTint: "rgba(252, 231, 243, 0.22)",
    gradientHeader: "from-[#500724] via-[#831843] to-[#DB2777]",
    name: "زهري باستيل ناعم (Soft Blush Pink)"
  },
  "12": {
    primary: "#0891B2",
    secondary: "#22D3EE",
    accent: "#A5F3FC",
    lightBg: "#ECFEFF",
    pastelBorder: "#67E8F9",
    pillBg: "#CFFAFE",
    pillText: "#155E75",
    scrimTint: "rgba(207, 250, 254, 0.22)",
    gradientHeader: "from-[#083344] via-[#155E75] to-[#0891B2]",
    name: "سيان بحري فاتح (Soft Seafoam Cyan)"
  },
  "13": {
    primary: "#65A30D",
    secondary: "#A3E635",
    accent: "#D9F99D",
    lightBg: "#F7FEE7",
    pastelBorder: "#BEF264",
    pillBg: "#ECFCCB",
    pillText: "#3F6212",
    scrimTint: "rgba(236, 252, 203, 0.22)",
    gradientHeader: "from-[#1A2E05] via-[#365314] to-[#65A30D]",
    name: "فستقي زيتوني فاتح (Soft Pistachio)"
  },
  "14": {
    primary: "#0891B2",
    secondary: "#22D3EE",
    accent: "#A5F3FC",
    lightBg: "#ECFEFF",
    pastelBorder: "#67E8F9",
    pillBg: "#CFFAFE",
    pillText: "#155E75",
    scrimTint: "rgba(207, 250, 254, 0.22)",
    gradientHeader: "from-[#083344] via-[#155E75] to-[#0891B2]",
    name: "سيان بحري فاتح (Soft Seafoam Cyan)"
  }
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
  if (srv.id.includes("cyber")) return "ضوابض NCA ECC • نظام حماية البيانات PDPL";
  if (srv.id.includes("nonprofit")) return "معايير السلامة المالية NCNP • طمأنينة";
  if (srv.id.includes("esg")) return "معايير IFRS S1/S2 • GRI • الاستدامة";
  if (srv.id.includes("fraud")) return "معايير التحقيق الجنائي ACFE • مكافحة الاحتيال";
  if (srv.trackId === "board") return "لوائح الحوكمة • COSO • IIA GIAS 2024";
  return "معايير المراجعة العالمية IIA 2025 • GIAS • COSO";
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

  // Services View Mode: "overview" (دليل وبطاقات كافة الخدمات) | "detail" (صفحة مستقلة لتفاصيل الخدمة مع إخفاء باقي العناصر)
  const [servicesViewMode, setServicesViewMode] = useState<"overview" | "detail">(() => {
    return initialServiceId ? "detail" : "overview";
  });

  // Interactive Track Control: "all" | "sme" | "compliance" | "board" | "it" | "bundles"
  const [selectedTrack, setSelectedTrack] = useState<ServicesTrackFilter>(initialTrack || "all");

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
  const [isEstimatorOpen, setIsEstimatorOpen] = useState<boolean>(false);
  const [isHealthCheckOpen, setIsHealthCheckOpen] = useState<boolean>(false);
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState<boolean>(false);
  const [isDataRoomOpen, setIsDataRoomOpen] = useState<boolean>(false);
  const [isCaasModalOpen, setIsCaasModalOpen] = useState<boolean>(false);
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState<boolean>(false);
  const [isValueHubOpen, setIsValueHubOpen] = useState<boolean>(false);
  const [isSolutionsHubOpen, setIsSolutionsHubOpen] = useState<boolean>(false);
  const [solutionsHubTab, setSolutionsHubTab] = useState<"diagnostics" | "caas" | "dataRoom">("diagnostics");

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
    if (initialTrack) {
      setSelectedTrack(initialTrack);
    }
  }, [initialTrack]);

  // Dynamic Filtering: Track + Sector + Search Query
  const filteredServices = useMemo(() => {
    return ALL_CONSULTING_SERVICES.filter((srv) => {
      // 1. Track filter
      if (selectedTrack !== "all" && selectedTrack !== "bundles" && selectedTrack !== "it" && selectedTrack !== "proposal" && selectedTrack !== "problem_solver") {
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
    if (filteredServices.length > 0 && selectedTrack !== "bundles" && selectedTrack !== "it" && selectedTrack !== "proposal" && selectedTrack !== "problem_solver") {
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

  // Quick Track Switch Handler
  const handleTrackSwitch = (track: ServicesTrackFilter) => {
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

  // Service lookup helper for diagnostic recommendations
  const handleSelectRecommendedServiceByTitle = (recTitle: string) => {
    // If it mentions a bundle (B1-B5), switch to bundles view
    if (recTitle.includes("(B") || recTitle.includes("باقة")) {
      setSelectedTrack("bundles");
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

  return (
    <div className={cn("space-y-6 text-foreground", className)}>

      {/* ========================================================================= */}
      {/* VIEW A: SERVICES CATALOG OVERVIEW (دليل وبطاقات كافة الخدمات الاستشارية)   */}
      {/* ========================================================================= */}
      {servicesViewMode === "overview" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {selectedTrack === "problem_solver" ? (
            <ClientProblemSolverSection
              onReturnToAll={() => handleTrackSwitch("all")}
              onOpenServiceDetail={(serviceId) => {
                const srv = ALL_CONSULTING_SERVICES.find((s) => s.id === serviceId);
                if (srv) handleSelectService(srv, true);
              }}
              onOpenItSection={() => handleTrackSwitch("it")}
            />
          ) : (
            <>
              {/* STANDALONE PROBLEM-FIRST ENTRY CARD (لحظة الدخول لقسم الخدمات) */}
              <div
                id="problem-solver-entry-card"
                className="rounded-2xl border-2 border-sky-300/90 bg-gradient-to-l from-[#F0F9FF] via-[#ECFEFF] to-[#ECFDF5] text-slate-950 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-right"
              >
                <div className="space-y-1">
                  <h2 className="text-base sm:text-xl font-black text-slate-950">
                    لديك مشكلة في منشأتك؟ ابدأ من مشكلتك واعثر على الحل العملي مباشرة
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700">
                    بدلاً من البحث بين المصطلحات والخدمات، اختر التحدي الذي يواجه شركتك اليوم وشاهد خطة الحل وما ستستلمه بيدك.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    onClick={() => handleTrackSwitch("problem_solver")}
                    className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm shadow-sm cursor-pointer gap-2"
                  >
                    <span>ابدأ من مشكلتك الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* 1. EXECUTIVE COMPACT HERO INTRO CARD (التعريف الهيكلي ثلاثي المسارات)     */}
          <div className="relative rounded-2xl overflow-hidden shadow-sm bg-gradient-to-l from-[#f0f9ff] via-[#f5f3ff] to-[#fefce8] text-slate-900 p-4 sm:p-5 md:p-6 text-right border-2 border-slate-200/90 dark:border-slate-800 space-y-4">

        {/* Subtle Dot-Matrix Texture */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(0,0,0,0.2) 1px, transparent 1px)',
            backgroundSize: '16px 16px'
          }}
        />

        {/* Soft Ambient Matching Glows */}
        <div className="absolute -top-20 -left-16 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-8 w-72 h-72 bg-sky-300/20 rounded-full blur-3xl pointer-events-none" />

        {/* Row 1: Header Brand & Title with Fast Diagnostic Tools */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200/90 pb-3">

          <div className="space-y-1 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/60 text-amber-950 text-[11px] font-black shadow-2xs">
                <span>KHUTA STRATEGIC ADVISORY • خُطى للاستشارات وحلول المنظومات</span>
              </span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">•</span>
              <span className="text-[11px] text-slate-700 hidden sm:inline font-bold">شريكك الاستشاري في كافة مراحل النمو المؤسسي</span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-[26px] font-black tracking-tight text-slate-950 leading-snug">
              بوابة الاستشارات وحلول الحوكمة والتشغيل{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-700 via-purple-700 to-amber-700 font-black">
                للمنشآت الصغيرة والشركات والقيادات
              </span>
            </h1>
          </div>

          {/* Left Side: Merged & Streamlined Executive Action Tools */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Technical & Financial Proposal Builder Button */}
            <button
              type="button"
              onClick={() => handleTrackSwitch("proposal")}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.03] active:scale-[0.99] shadow-sm",
                selectedTrack === "proposal"
                  ? "bg-emerald-700 text-white border-emerald-600 ring-2 ring-emerald-300/60"
                  : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border-emerald-500 shadow-emerald-600/20"
              )}
              title="إعداد العرض الفني والمالي الرسمي وطباعة عرض السعر بعد الاجتماع"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>العرض الفني والمالي</span>
            </button>

            {/* Standout Value & Impact Lab Button (مفتاح مميز بلون ذهبي ماسي فخم) */}
            <button
              type="button"
              onClick={() => setIsValueHubOpen(true)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 border-2 border-amber-300 shadow-md shadow-amber-500/25 transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.03] active:scale-[0.99] ring-2 ring-amber-400/30"
              title="قياس الأثر • مختبر القيمة المضافة وحاسبة نزيف التكاليف ومصفوفة التحول"
            >
              <span>قياس الأثر 💎</span>
            </button>

            {/* Merged Single Key for the 3 Consulting Tools with Dropdown List & Hub Modal */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-300/90 hover:border-slate-400 shadow-2xs transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.99]"
                  title="بوابة الأدوات والحلول الاستشارية المعتمدة (3 أدوات)"
                >
                  <Layers className="w-4 h-4 text-purple-600" />
                  <span>الأدوات والحلول الاستشارية (3)</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-80 p-2 rounded-2xl bg-white border-2 border-slate-200 shadow-2xl space-y-1.5 text-right font-sans z-50 dir-rtl"
              >
                <div className="px-3 py-2 border-b border-slate-100 text-right bg-slate-50/80 rounded-xl">
                  <span className="text-[10px] font-black text-slate-500 block">منظومة الأدوات والحلول الرقابية</span>
                  <strong className="text-xs font-black text-slate-900">اختر الأداة المطلوبة للتشغيل الفوري</strong>
                </div>

                {/* 1. Diagnostics */}
                <DropdownMenuItem
                  onClick={() => {
                    setSolutionsHubTab("diagnostics");
                    setIsSolutionsHubOpen(true);
                  }}
                  className="p-2.5 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-emerald-50 focus:bg-emerald-50 transition-all text-right group border border-transparent hover:border-emerald-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300/80 shadow-2xs group-hover:scale-105 transition-transform">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div className="truncate flex-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-black text-slate-900 group-hover:text-emerald-950">1. التشخيص ومحاكي النطاق</strong>
                      <Badge className="text-[9px] bg-emerald-100 text-emerald-800 border-emerald-300 font-bold px-1.5 py-0">فحص ذكي</Badge>
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate mt-0.5">تقييم النضج الرقابي وحساب النطاق والمدة</span>
                  </div>
                </DropdownMenuItem>

                {/* 2. CaaS */}
                <DropdownMenuItem
                  onClick={() => {
                    setSolutionsHubTab("caas");
                    setIsSolutionsHubOpen(true);
                  }}
                  className="p-2.5 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-purple-50 focus:bg-purple-50 transition-all text-right group border border-transparent hover:border-purple-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 border border-purple-300/80 shadow-2xs group-hover:scale-105 transition-transform">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="truncate flex-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-black text-slate-900 group-hover:text-purple-950">2. عقد المستشار المقيم (CaaS)</strong>
                      <Badge className="text-[9px] bg-purple-100 text-purple-800 border-purple-300 font-bold px-1.5 py-0">باقات CaaS</Badge>
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate mt-0.5">إسناد قيادة نشاط المراجعة بدوام مرن</span>
                  </div>
                </DropdownMenuItem>

                {/* 3. Virtual Data Room */}
                <DropdownMenuItem
                  onClick={() => {
                    setSolutionsHubTab("dataRoom");
                    setIsSolutionsHubOpen(true);
                  }}
                  className="p-2.5 rounded-xl flex items-center gap-2.5 cursor-pointer hover:bg-sky-50 focus:bg-sky-50 transition-all text-right group border border-transparent hover:border-sky-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 border border-sky-300/80 shadow-2xs group-hover:scale-105 transition-transform">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div className="truncate flex-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-black text-slate-900 group-hover:text-sky-950">3. غرفة البيانات المشفرة</strong>
                      <Badge className="text-[9px] bg-sky-100 text-sky-800 border-sky-300 font-bold px-1.5 py-0">256-bit</Badge>
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate mt-0.5">استلام المخرجات واللوائح بتشفير بنكي</span>
                  </div>
                </DropdownMenuItem>

                {/* Footer button inside dropdown */}
                <div className="pt-1.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setSolutionsHubTab("diagnostics");
                      setIsSolutionsHubOpen(true);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-[#06152B] hover:bg-slate-900 text-white text-xs font-black flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                  >
                    <span>فتح المنظومة كاملة (شاشة موسعة)</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

        </div>

        {/* Row 2: THE 4 INTERACTIVE TRACK CONTROL HUBS (المسارات التكاملية الأربعة بما فيها قسم خدمات تقنية المعلومات والذكاء الاصطناعي) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

          {/* Track 1: SMEs & Operations (المسار 1: سماوي فاتح مريح للعين) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("sme")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("sme"); }}
            className={cn(
              "p-3.5 sm:p-4 rounded-2xl border-2 space-y-2 transition-all duration-300 cursor-pointer text-right group relative shadow-sm hover:shadow-lg hover:-translate-y-0.5",
              "bg-gradient-to-l from-[#F0F9FF] to-[#E0F2FE] text-slate-800",
              selectedTrack === "sme"
                ? "border-sky-400 ring-2 ring-sky-200 shadow-[0_6px_20px_rgba(14,165,233,0.18)] scale-[1.01]"
                : "border-sky-200 hover:border-sky-300"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "w-6 h-6 rounded-lg text-xs font-black font-mono flex items-center justify-center shrink-0 border",
                  selectedTrack === "sme"
                    ? "bg-sky-200 text-sky-900 border-sky-300 font-black"
                    : "bg-sky-100 text-sky-800 border-sky-200"
                )}>
                  1
                </span>
                <span className="text-xs sm:text-sm font-black text-sky-950 group-hover:text-sky-700 transition-colors">
                  المسار التشغيلي للمنشآت الصغيرة
                </span>
              </div>
              <Badge className="text-[10px] bg-white/90 text-sky-800 border border-sky-200 px-2.5 py-0.5 font-bold shadow-2xs">
                {smeCount} خدمات
              </Badge>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              إنهاء فوضى العمليات واعتماد المنشأة على المالك، أدلة العمل (SOPs)، ضبط نقاط البيع والكاش، ووقف هدر الخامات وتضخم تكاليف التشغيل.
            </p>
            {selectedTrack === "sme" && (
              <div className="pt-1 flex items-center gap-1 text-[10px] font-black text-sky-700">
                <Check className="w-3.5 h-3.5 text-sky-600 stroke-[3]" />
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

          {/* Track 2: Controls & Compliance (المسار 2: لافندر فاتح مريح للعين) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("compliance")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("compliance"); }}
            className={cn(
              "p-3.5 sm:p-4 rounded-2xl border-2 space-y-2 transition-all duration-300 cursor-pointer text-right group relative shadow-sm hover:shadow-lg hover:-translate-y-0.5",
              "bg-gradient-to-l from-[#F5F3FF] to-[#EDE9FE] text-slate-800",
              selectedTrack === "compliance"
                ? "border-violet-400 ring-2 ring-violet-200 shadow-[0_6px_20px_rgba(124,58,237,0.16)] scale-[1.01]"
                : "border-violet-200 hover:border-violet-300"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "w-6 h-6 rounded-lg text-xs font-black font-mono flex items-center justify-center shrink-0 border",
                  selectedTrack === "compliance"
                    ? "bg-violet-200 text-violet-900 border-violet-300 font-black"
                    : "bg-violet-100 text-violet-800 border-violet-200"
                )}>
                  2
                </span>
                <span className="text-xs sm:text-sm font-black text-violet-950 group-hover:text-violet-700 transition-colors">
                  المسار الرقابي والامتثالي
                </span>
              </div>
              <Badge className="text-[10px] bg-white/90 text-violet-800 border border-violet-200 px-2.5 py-0.5 font-bold shadow-2xs">
                {complianceCount} خدمات
              </Badge>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              المراجعة الداخلية IIA 2025، توكيد الجودة QAIP، تحليل الأسباب الجذرية، ومكافحة الاحتيال وقنوات الإبلاغ.
            </p>
            {selectedTrack === "compliance" && (
              <div className="pt-1 flex items-center gap-1 text-[10px] font-black text-violet-700">
                <Check className="w-3.5 h-3.5 text-violet-600 stroke-[3]" />
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

          {/* Track 3: Strategic & Board Governance (المسار 3: كريمي ذهبي فاتح مريح للعين) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("board")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("board"); }}
            className={cn(
              "p-3.5 sm:p-4 rounded-2xl border-2 space-y-2 transition-all duration-300 cursor-pointer text-right group relative shadow-sm hover:shadow-lg hover:-translate-y-0.5",
              "bg-gradient-to-l from-[#FFFBEB] to-[#FEF3C7] text-slate-800",
              selectedTrack === "board"
                ? "border-amber-400 ring-2 ring-amber-200 shadow-[0_6px_20px_rgba(217,119,6,0.16)] scale-[1.01]"
                : "border-amber-200 hover:border-amber-300"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "w-6 h-6 rounded-lg text-xs font-black font-mono flex items-center justify-center shrink-0 border",
                  selectedTrack === "board"
                    ? "bg-amber-200 text-amber-900 border-amber-300 font-black"
                    : "bg-amber-100 text-amber-800 border-amber-200"
                )}>
                  3
                </span>
                <span className="text-xs sm:text-sm font-black text-amber-950 group-hover:text-amber-700 transition-colors">
                  المسار الاستراتيجي والقيادي
                </span>
              </div>
              <Badge className="text-[10px] bg-white/90 text-amber-800 border border-amber-200 px-2.5 py-0.5 font-bold shadow-2xs">
                {boardCount} خدمات
              </Badge>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              حوكمة مجالس الإدارة ولجانها (DOA)، ميثاق الشركات العائلية، إدارة المخاطر (ERM)، استمرارية الأعمال (BCP)، وحوكمة الأوقاف والقطاع الثالث.
            </p>
            {selectedTrack === "board" && (
              <div className="pt-1 flex items-center gap-1 text-[10px] font-black text-amber-700">
                <Check className="w-3.5 h-3.5 text-amber-600 stroke-[3]" />
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

          {/* Track 4: Khuta Tech & AI IT Services (المسار 4: سماوي سيان تقني فاتح مريح للعين) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleTrackSwitch("it")}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTrackSwitch("it"); }}
            className={cn(
              "p-3.5 sm:p-4 rounded-2xl border-2 space-y-2 transition-all duration-300 cursor-pointer text-right group relative shadow-sm hover:shadow-lg hover:-translate-y-0.5",
              "bg-gradient-to-l from-[#ECFEFF] to-[#CFFAFE] text-slate-800",
              selectedTrack === "it"
                ? "border-cyan-500 ring-2 ring-cyan-200 shadow-[0_6px_20px_rgba(6,182,212,0.18)] scale-[1.01]"
                : "border-cyan-200 hover:border-cyan-300"
            )}
          >
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "w-6 h-6 rounded-lg text-xs font-black font-mono flex items-center justify-center shrink-0 border",
                  selectedTrack === "it"
                    ? "bg-cyan-200 text-cyan-950 border-cyan-400 font-black"
                    : "bg-cyan-100 text-cyan-900 border-cyan-200"
                )}>
                  4
                </span>
                <span className="text-xs sm:text-sm font-black text-cyan-950 group-hover:text-cyan-700 transition-colors">
                  خُطى للتقنية والذكاء الاصطناعي
                </span>
              </div>
              <Badge className="text-[10px] bg-white/90 text-cyan-900 border border-cyan-200 px-2.5 py-0.5 font-bold shadow-2xs shrink-0">
                {IT_CONSULTING_UNITS.length} وحدة تقنية
              </Badge>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              من المشكلة التشغيلية إلى الحل التقني: إطلاق وتشغيل المشاريع الرقمية، الذكاء الاصطناعي، البرمجة، أنظمة ERP/CRM، الأتمتة، السحابة، والأمن السيبراني.
            </p>
            {selectedTrack === "it" && (
              <div className="pt-1 flex items-center gap-1 text-[10px] font-black text-cyan-800">
                <Check className="w-3.5 h-3.5 text-cyan-700 stroke-[3]" />
                <span>المسار النشط حالياً</span>
              </div>
            )}
          </div>

        </div>

        {/* Row 3: Bottom Mode Switcher & Quick Navigation Tabs */}
        <div className="relative z-10 pt-2.5 border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-2.5 text-[11px]">

          {/* Quick Track & Bundles Toggle Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => handleTrackSwitch("all")}
              className={cn(
                "px-3 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer border flex items-center gap-1.5",
                selectedTrack === "all"
                  ? "bg-slate-900 text-white border-slate-900 font-black shadow-xs"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:text-slate-900 font-bold"
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>كافة الخدمات</span>
            </button>
          </div>

          {/* Standards & Trust Badges */}
          <div className="flex items-center gap-2 flex-wrap font-bold text-slate-700 text-[11px] mr-auto">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">
              <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
              معايير IIA 2025 • COSO
            </span>
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">
              <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
              اتفاقية سرية NDA مشددة
            </span>
          </div>

        </div>

      </div>

            {/* 3. CONDITIONAL VIEW: STRATEGIC BUNDLES (B1 - B5) VS IT SECTION VS INDIVIDUAL SERVICES */}
      {/* ========================================================================= */}
      {selectedTrack === "bundles" ? (

        /* ----------------------------------------------------------------------- */
        /* STRATEGIC TRANSFORMATION PACKAGES (باقات التحول الشاملة B1 - B5)       */
        /* ----------------------------------------------------------------------- */
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
            <div>
              <h2 className="text-lg font-black text-[#06152B] flex items-center gap-2">
                <span>باقات التحول الاستراتيجي الشاملة (B1 - B5)</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                حزم استشارية متكاملة مصممة لنقل المنشأة من مرحلة التأسيس إلى النضج الرقابي والجاهزية المؤسسية
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSelectedTrack("all")}
              className="text-xs font-bold rounded-xl cursor-pointer"
            >
              <span>العودة إلى الخدمات الـ {ALL_CONSULTING_SERVICES.length}</span>
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONSULTING_PACKAGES_BUNDLES.map((bundle) => (
              <div
                key={bundle.id}
                className="rounded-2xl border-2 border-slate-200/90 bg-white p-5 flex flex-col justify-between space-y-4 hover:shadow-xl hover:border-amber-400/80 transition-all duration-300 text-right group relative overflow-hidden"
              >
                {/* Top Colored Accent Stripe */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500" />

                <div className="space-y-3">
                  {/* Badge & Deliverables Count */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono font-black bg-[#06152B] text-amber-300 border border-amber-400/40">
                      باقة #{bundle.orderNumber}
                    </span>
                    <Badge variant="outline" className="text-[11px] font-bold border-amber-400/50 text-amber-800 bg-amber-50/70">
                      {bundle.deliverablesCount}
                    </Badge>
                  </div>

                  {/* Titles */}
                  <div>
                    <h3 className="text-base font-black text-[#06152B] group-hover:text-amber-800 transition-colors leading-snug">
                      {bundle.titleAr}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                      {bundle.titleEn}
                    </p>
                  </div>

                  {/* Tagline */}
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {bundle.tagline}
                  </p>

                  {/* Target Audience */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                      <Users className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="truncate">المستهدف: {bundle.targetAudience}</span>
                    </div>
                  </div>

                  {/* Key Benefits List */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-black text-slate-800 block">
                      المزايا والقيمة المؤسسية المعتمدة:
                    </span>
                    {bundle.keyBenefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-xs text-slate-700 font-medium leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-3 border-t border-slate-100">
                  <Button
                    type="button"
                    onClick={() => onBookService && onBookService(`طلب عرض سعر مجمع - ${bundle.titleAr}`)}
                    className="w-full text-xs font-black h-9 rounded-xl bg-[#06152B] hover:bg-slate-800 text-white cursor-pointer shadow-md flex items-center justify-center gap-2 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>{bundle.ctaLabel}</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

      ) : selectedTrack === "it" ? (
        /* ----------------------------------------------------------------------- */
        /* DEDICATED SPECIALIZED IT & AI CONSULTING SECTION (وضع التركيز التقني)   */
        /* ----------------------------------------------------------------------- */
        <KhutaItServicesSection
          isFocusedMode
          onReturnToAll={() => handleTrackSwitch("all")}
          onBookService={onBookService}
        />
      ) : selectedTrack === "proposal" ? (
        /* ----------------------------------------------------------------------- */
        /* EXECUTIVE PROPOSAL & CRM CONSOLE (منظومة إدارة العروض والعملاء)        */
        /* ----------------------------------------------------------------------- */
        <KhutaProposalAdminConsole
          onReturnToAll={() => handleTrackSwitch("all")}
        />
      ) : (

        /* ----------------------------------------------------------------------- */
        /* THE EXECUTIVE CONSULTING SERVICE CARDS (13 لوناً فاتحاً غير مكرر)      */
        /* ----------------------------------------------------------------------- */
        <div className="space-y-6">
          <div
            className={cn(
              filteredServices.length === 3
                ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
                : filteredServices.length === 5
                  ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5"
                  : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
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
                    backgroundColor: cardPalette.lightBg,
                    borderColor: isCurrent ? cardPalette.primary : cardPalette.pastelBorder,
                    boxShadow: isCurrent
                      ? `0 10px 24px -6px ${cardPalette.pastelBorder}99, 0 0 0 2px ${cardPalette.accent}`
                      : `0 4px 12px -4px ${cardPalette.pastelBorder}55`
                  }}
                >
                  {/* Soft Pastel Top Stripe (لون فريد فاتح لكل بطاقة) */}
                  <div
                    className="h-1.5 w-full shrink-0 relative z-30 rounded-t-xl"
                    style={{
                      background: `linear-gradient(to left, ${cardPalette.pastelBorder}, ${cardPalette.accent})`
                    }}
                  />

                  {/* 3D Flip Card Container: Spins 180° around itself revealing Face 2 */}
                  <div className="w-full h-40 sm:h-44 relative card-flip-inner rounded-b-xl">
                    {/* ================= FACE 1: FRONT FACE ================= */}
                    <div
                      className="card-flip-face card-flip-front rounded-b-xl overflow-hidden"
                      style={{ backgroundColor: cardPalette.lightBg }}
                    >
                      {/* Inner Pastel Matte Frame Line */}
                      <div
                        className="absolute inset-2 border rounded-xl pointer-events-none z-10"
                        style={{ borderColor: `${cardPalette.accent}B0` }}
                      />

                      <img
                        src={imgUrl}
                        alt={srv.titleAr}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy" decoding="async" />

                      {/* Soft Bright Pastel Wash over Upper Image */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `linear-gradient(to bottom, ${cardPalette.scrimTint} 0%, rgba(255,255,255,0.06) 45%, ${cardPalette.lightBg}F2 88%, ${cardPalette.lightBg}FC 100%)`
                        }}
                      />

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

                      {/* Top-Left Soft Pastel Category Icon */}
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

                      {/* Frosted Light-Pastel Bottom Overlay (خلفية فاتحة ناعمة ومريحة للعين فوق الصورة) */}
                      <div
                        className="absolute bottom-0 inset-x-0 px-2.5 pt-3 pb-2.5 z-20 text-right space-y-1 backdrop-blur-[2px]"
                        style={{
                          background: `linear-gradient(to top, ${cardPalette.lightBg}F7 0%, ${cardPalette.lightBg}EB 72%, transparent 100%)`
                        }}
                      >
                        <span
                          className="inline-flex items-center px-2 py-0.5 rounded-md text-[9.5px] font-black border shadow-2xs"
                          style={{
                            backgroundColor: trackMeta.pillBg,
                            color: trackMeta.pillText,
                            borderColor: trackMeta.pastelBorder
                          }}
                        >
                          {trackMeta.shortLabel}
                        </span>
                        <h4 className="text-xs sm:text-[13px] font-black text-slate-900 leading-snug line-clamp-2">
                          {srv.shortTitle}
                        </h4>
                      </div>
                    </div>

                    {/* ================= FACE 2: BACK FACE (New Different Image 3D Flipped) ================= */}
                    <div
                      className="card-flip-face card-flip-back rounded-b-xl overflow-hidden"
                      style={{ backgroundColor: cardPalette.lightBg }}
                    >
                      {/* Inner Pastel Accent Frame Line */}
                      <div
                        className="absolute inset-2 border rounded-xl pointer-events-none z-10"
                        style={{ borderColor: `${cardPalette.pastelBorder}B0` }}
                      />

                      <img
                        src={backImgUrl}
                        alt={`${srv.titleAr} - عرض تفصيلي`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy" decoding="async" />

                      {/* Soft Bright Pastel Wash */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `linear-gradient(to bottom, ${cardPalette.scrimTint} 0%, rgba(255,255,255,0.08) 42%, ${cardPalette.lightBg}F5 86%, ${cardPalette.lightBg}FC 100%)`
                        }}
                      />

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

                      {/* Frosted Light-Pastel Deliverables & Value Overlay on Back Face */}
                      <div
                        className="absolute bottom-0 inset-x-0 px-2.5 pt-3 pb-2 z-20 text-right space-y-1 backdrop-blur-[2px]"
                        style={{
                          background: `linear-gradient(to top, ${cardPalette.lightBg}FA 0%, ${cardPalette.lightBg}ED 76%, transparent 100%)`
                        }}
                      >
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black border"
                            style={{
                              backgroundColor: cardPalette.pillBg,
                              color: cardPalette.pillText,
                              borderColor: cardPalette.pastelBorder
                            }}
                          >
                            <PackageCheck className="w-3 h-3" />
                            <span>{srv.deliverablesTags?.length || 4} مخرجات وأدوات</span>
                          </span>
                          {srv.id === "srv-01-gov-enterprise" && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-amber-100 text-amber-900 border border-amber-300 font-sans">
                              باقة المنشآت الصغيرة
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-2">
                          {srv.id === "srv-01-gov-enterprise"
                            ? "سد ثغرات الكاش ونقاط البيع • وقف هدر الخامات بنسبة 20-30% • تشغيل ذاتي بأدلة SOPs بدون اعتماد على المالك."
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
            <div id="khuta-it-services-section" className="pt-4">
              <KhutaItServicesSection
                isFocusedMode={false}
                onBookService={onBookService}
              />
            </div>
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
      toast.info("جاري تجهيز وتصدير العرض التنفيذي بصيغة PDF...");
      try {
        await generateServiceExecutivePdf(activeService, activePalette);
        toast.success("تم تحميل العرض التنفيذي (PDF) بنجاح ✓");
      } catch {
        toast.error("تعذر توليد ملف PDF حالياً، يمكنك المحاولة مرة أخرى.");
      } finally {
        setIsDownloadingPdf(false);
      }
    };

    return (
      <div className="space-y-4 animate-in fade-in duration-300">
        {/* Top Executive Navigation & Return Bar */}
        <div className="bg-white border-2 border-slate-200/90 rounded-2xl p-3 sm:p-4 shadow-sm flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <Button
              type="button"
              onClick={handleReturnToCatalog}
              className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm h-10 px-4 rounded-xl gap-2 cursor-pointer shadow-sm transition-all"
            >
              <ArrowRight className="w-4 h-4 ml-0.5" />
              <span>العودة إلى دليل الخدمات الاستشارية ({ALL_CONSULTING_SERVICES.length})</span>
            </Button>
          </div>

          {/* Steppers & Executive One-Pager Action */}
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <button
              type="button"
              onClick={() => setIsValueHubOpen(true)}
              className="h-9 px-3.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 border-2 border-amber-300 shadow-md shadow-amber-500/25 transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.03] active:scale-[0.99]"
              title="قياس الأثر • مختبر القيمة المضافة وحاسبة نزيف التكاليف ومصفوفة التحول"
            >
              <span>قياس الأثر 💎</span>
            </button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isDownloadingPdf}
              onClick={handleDirectDownloadPdf}
              className="h-9 text-xs font-black gap-1.5 rounded-xl border-slate-300 hover:bg-slate-100 cursor-pointer shadow-2xs text-[#06152B] bg-white flex"
            >
              {isDownloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 text-sky-600 animate-spin" />
              ) : selectedTrack === "it" ? (
        /* ----------------------------------------------------------------------- */
        /* DEDICATED SPECIALIZED IT & AI CONSULTING SECTION (وضع التركيز التقني)   */
        /* ----------------------------------------------------------------------- */
        <KhutaItServicesSection
          isFocusedMode
          onReturnToAll={() => handleTrackSwitch("all")}
          onBookService={onBookService}
        />
      ) : selectedTrack === "proposal" ? (
        /* ----------------------------------------------------------------------- */
        /* EXECUTIVE PROPOSAL & CRM CONSOLE (منظومة إدارة العروض والعملاء)        */
        /* ----------------------------------------------------------------------- */
        <KhutaProposalAdminConsole
          onReturnToAll={() => handleTrackSwitch("all")}
        />
      ) : (
                <Download className="w-3.5 h-3.5 text-sky-600" />
              )}
              <span>{isDownloadingPdf ? "جاري التجهيز..." : "تحميل العرض التنفيذي (PDF)"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOnePagerService(activeService)}
              className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 hover:bg-slate-100 cursor-pointer shadow-2xs text-[#06152B] bg-white hidden sm:flex"
            >
              <Eye className="w-3.5 h-3.5 text-slate-600" />
              <span>معاينة العرض</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrevService}
              disabled={currentServiceIndex <= 0}
              className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 px-3 cursor-pointer bg-white hover:bg-slate-100 text-[#06152B]"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الخدمة السابقة</span>
            </Button>

            <span className="text-slate-600 text-xs font-bold px-2 font-mono">
              الخدمة <strong className="text-[#06152B]">{currentServiceIndex + 1}</strong> من <strong className="text-[#06152B]">{filteredServices.length}</strong>
            </span>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleNextService}
              disabled={currentServiceIndex >= filteredServices.length - 1}
              className="h-9 text-xs font-bold gap-1.5 rounded-xl border-slate-300 px-3 cursor-pointer bg-white hover:bg-slate-100 text-[#06152B]"
            >
              <span>الخدمة التالية</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Detailed Service Card Container */}
        <div
          ref={detailsRef}
          className="bg-white rounded-3xl p-4 sm:p-6 space-y-4 shadow-xl text-right scroll-mt-6 border-2"
          style={{
            borderColor: `${activePalette.primary}45`,
            boxShadow: `0 20px 45px -12px ${activePalette.primary}22`
          }}
        >
          {/* Compact Integrated Executive Header (تنسيق مدمج ملون بهوية الخدمة المحددة) */}
          <div
            className={cn("rounded-2xl p-4 sm:p-5 text-white space-y-3 relative overflow-hidden border shadow-sm bg-gradient-to-br", activePalette.gradientHeader)}
            style={{ borderColor: `${activePalette.secondary}45` }}
          >
            {/* Subtle Ambient Glow matching theme */}
            <div
              className="absolute top-0 left-0 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-40"
              style={{ backgroundColor: activePalette.secondary }}
            />

            {/* Row 1: Badges & Specs & Title */}
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/15 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    className="font-black font-mono text-xs px-2.5 py-0.5 border"
                    style={{
                      backgroundColor: activePalette.secondary,
                      color: '#06152B',
                      borderColor: activePalette.accent
                    }}
                  >
                    خدمة #{activeService.orderNumber}
                  </Badge>
                  <span className="text-white/30 hidden sm:inline">•</span>
                  <span className="text-xs font-mono text-slate-300 dir-ltr text-right hidden sm:inline">
                    {activeService.titleEn}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl md:text-2xl font-black text-white tracking-tight leading-snug">
                  {activeService.titleAr}
                </h2>
              </div>

              {/* Quick Specs Chips */}
              <div className="flex items-center gap-2 flex-wrap text-xs shrink-0">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-100 font-bold backdrop-blur-xs">
                  <Building2 className="w-3.5 h-3.5" style={{ color: activePalette.accent }} />
                  <span>{activeService.governanceLevel || "مجلس الإدارة واللجان"}</span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 font-bold font-mono backdrop-blur-xs" style={{ color: activePalette.accent }}>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{getStandardBadgeText(activeService)}</span>
                </div>
              </div>
            </div>

            {/* Row 2: Value Proposition & Strategic ROI - 2 High-Density Impact Cards */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md space-y-1.5 text-right">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-black" style={{ color: activePalette.accent }}>
                  <span>القيمة الاستشارية والتنفيذية المضافة:</span>
                </div>
                <p className="text-xs sm:text-sm text-white font-semibold leading-relaxed">
                  {activeService.tagline}
                </p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md space-y-1.5 text-right">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-black" style={{ color: activePalette.secondary }}>
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span>العائد المالي والمؤسسي الملموس (ROI):</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-100 font-semibold leading-relaxed">
                  {activeService.clientValue || "حماية الأصول المؤسسية ورفع كفاءة الرقابة والامتثال بنسبة تتجاوز 30%."}
                </p>
              </div>
            </div>
          </div>

          {/* 2 EQUAL HIGH-DENSITY COLUMNS - Spacious, Large Typography, Zero Empty Space */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">

            {/* RIGHT COLUMN (7 COLS): محاور ونطاق العمل التنفيذي */}
            <div className="lg:col-span-7 bg-slate-50/90 border-2 border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
                  <h3 className="text-sm sm:text-base md:text-lg font-black text-[#06152B] flex items-center gap-2.5">
                    <Target className="w-5 h-5" style={{ color: activePalette.primary }} />
                    <span>محاور ونطاق العمل التنفيذي المعتمد</span>
                  </h3>
                  <Badge
                    variant="outline"
                    className="text-xs font-black bg-white px-2.5 py-1 border-2"
                    style={{ color: activePalette.primary, borderColor: `${activePalette.primary}50` }}
                  >
                    {activeService.servicePoints.length} محاور معتمدة
                  </Badge>
                </div>

                {/* Scope Points List - Large Font, High Contrast, Deeply Readable */}
                <div className="space-y-2.5">
                  {activeService.servicePoints.map((point, idx) => {
                    const colonIndex = point.indexOf(":");
                    const hasColon = colonIndex > -1;
                    const pointTitle = hasColon ? point.slice(0, colonIndex).trim() : point;
                    const pointDesc = hasColon ? point.slice(colonIndex + 1).trim() : "";

                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 shadow-2xs group text-right transition-all hover:border-slate-300 hover:shadow-xs"
                      >
                        <span
                          className="flex h-7 w-7 sm:h-8 sm:w-8 rounded-xl font-mono font-black text-xs sm:text-sm items-center justify-center shrink-0 mt-0.5 border-2 transition-colors"
                          style={{
                            backgroundColor: activePalette.lightBg,
                            color: activePalette.primary,
                            borderColor: `${activePalette.primary}60`
                          }}
                        >
                          {idx + 1}
                        </span>
                        <div className="space-y-1 text-right flex-1 min-w-0">
                          <span className="text-sm sm:text-base font-black text-slate-950 leading-snug block">
                            {pointTitle}
                          </span>
                          {pointDesc && (
                            <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-bold block">
                              {pointDesc}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Strategic ROI Highlights Strip - No Truncation, Clear Wrap */}
              {activeService.roiHighlights && activeService.roiHighlights.length > 0 && (
                <div className="pt-3.5 border-t-2 border-slate-200 mt-2">
                  <span className="text-xs sm:text-sm font-black text-slate-900 block mb-2.5 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" style={{ color: activePalette.primary }} />
                    <span>مصفوفة العائد الاستثماري وحماية الأصول (ROI):</span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeService.roiHighlights.slice(0, 3).map((roi, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl p-3 text-right border-2 space-y-1"
                        style={{
                          backgroundColor: activePalette.lightBg,
                          borderColor: `${activePalette.primary}35`
                        }}
                      >
                        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black" style={{ color: activePalette.primary }}>
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: activePalette.primary }} />
                          <span className="leading-tight">{roi.label}</span>
                        </div>
                        <span className="text-xs font-bold text-slate-800 block leading-relaxed">
                          {roi.sub}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* LEFT COLUMN (5 COLS): المخرجات المعتمدة للتسليم - Fully Utilized Vertical Space */}
            <div
              className="lg:col-span-5 rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4 border-2 shadow-xs"
              style={{
                backgroundColor: activePalette.lightBg,
                borderColor: `${activePalette.primary}45`
              }}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between border-b-2 pb-3" style={{ borderColor: `${activePalette.primary}30` }}>
                  <h3 className="text-sm sm:text-base md:text-lg font-black flex items-center gap-2.5" style={{ color: activePalette.primary }}>
                    <PackageCheck className="w-5 h-5" />
                    <span>المخرجات المعتمدة للتسليم (Deliverables)</span>
                  </h3>
                  <Badge
                    className="text-xs font-black px-2.5 py-1 shadow-2xs text-white"
                    style={{ backgroundColor: activePalette.primary }}
                  >
                    {activeService.deliverablesTags.length} وثائق جاهزة
                  </Badge>
                </div>

                {/* Tangible Deliverables Documents List - Large Typography & Crisp Contrast */}
                <div className="space-y-2.5">
                  {activeService.deliverablesTags.map((tag, idx) => {
                    const badgeInfo = getDeliverableBadge(tag);
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 shadow-2xs group transition-all hover:border-slate-300 hover:shadow-xs"
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                          <FileCheck2 className="w-5 h-5 shrink-0" style={{ color: activePalette.primary }} />
                          <span className="text-sm sm:text-base font-black text-slate-950 leading-snug">
                            {tag}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "text-xs font-extrabold shrink-0 px-2.5 py-1 rounded-lg border flex items-center gap-1.5 shadow-2xs",
                            badgeInfo.color
                          )}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{badgeInfo.label}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Assurance & Value Seal - Perfectly utilizes the vertical space */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-white border-2 border-slate-200/90 space-y-2.5 mt-auto shadow-2xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-black" style={{ color: activePalette.primary }}>
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>معايير جاهزية التسليم والالتزام المهني:</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-50 text-emerald-800 border border-emerald-200">
                    اتفاقية سرية وعدم إفصاح (NDA)
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-800 font-bold leading-relaxed">
                  {activeService.deliverablesSummary || activeService.clientValue || "تسليم مخرجات تنفيذية معتمدة قابلة للتطبيق الفوري مع التوافق التام لمعايير الحوكمة والمراجعة الدولية."}
                </p>

                {activeService.engagementTeam && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>الفريق الاستشاري المنفذ:</span>
                    <span className="font-black" style={{ color: activePalette.primary }}>{activeService.engagementTeam}</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Detailed Dedicated SME Deep Dive (خاص بالخدمة الأولى والمؤسسات والأنشطة والشركات الصغيرة) */}
          {activeService.id === "srv-01-gov-enterprise" && (
            <SmeOperationsServiceDeepDive
              onBookSession={(topic) => {
                if (onBookService) {
                  onBookService(topic || activeService.titleAr);
                }
              }}
            />
          )}

          {/* Bottom Signature Bar */}
          <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-right">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
              <Award className="w-4 h-4" style={{ color: activePalette.primary }} />
              <span>فريق استشاري مرخص ومعتمد وفق معايير الحوكمة والمراجعة الدولية 2025</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Button
                type="button"
                variant="outline"
                onClick={handleReturnToCatalog}
                className="h-11 sm:h-12 px-5 text-xs sm:text-sm font-black rounded-2xl border-slate-300 text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 ml-1.5" />
                <span>العودة لدليل الخدمات</span>
              </Button>

              <Button
                type="button"
                onClick={() => onBookService && onBookService(activeService.titleAr)}
                className="h-11 sm:h-12 px-6 sm:px-8 text-sm sm:text-base font-black gap-2.5 rounded-2xl text-white cursor-pointer shadow-lg shadow-sky-500/25 bg-gradient-to-r from-sky-500 via-sky-600 to-blue-500 hover:from-sky-400 hover:to-blue-600 border border-sky-300/50 transition-all duration-200 hover:scale-[1.02] active:scale-[0.99]"
              >
                <CalendarCheck className="w-5 h-5 text-white stroke-[2.5]" />
                <span className="tracking-wide">طلب عرض فني معتمد (RFP) وجلسة قيادية</span>
              </Button>
            </div>
          </div>

        </div>
      </div>
    );
  })()}

      {/* ========================================================================= */}
      {/* 5. MODALS (Full Preservation of Enterprise Features)                      */}
      {/* ========================================================================= */}
      <AdvisoryValueImpactHubModal
        isOpen={isValueHubOpen}
        onClose={() => setIsValueHubOpen(false)}
        onBookConsultation={(topic) => {
          if (onBookService) onBookService(topic || "طلب استشارة من مختبر القيمة والأثر");
        }}
      />

      <ConsultingSolutionsHubModal
        isOpen={isSolutionsHubOpen}
        onClose={() => setIsSolutionsHubOpen(false)}
        defaultTab={solutionsHubTab}
        onSelectRecommendedService={(serviceTitle) => {
          handleSelectRecommendedServiceByTitle(serviceTitle);
        }}
        onBookEngagement={(topic) => {
          if (onBookService) onBookService(topic || "طلب استشارة من مركز الحلول والأدوات");
        }}
      />

      <ConsultingDiagnosticsHubModal
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
        onSelectRecommendedService={(serviceTitle) => {
          handleSelectRecommendedServiceByTitle(serviceTitle);
        }}
      />

      <ServiceOnePagerModal
        isOpen={!!onePagerService}
        onClose={() => setOnePagerService(null)}
        service={onePagerService}
        onBookService={onBookService}
      />

      <ConsultingScopeEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onSelectRecommendedService={(serviceTitle) => {
          handleSelectRecommendedServiceByTitle(serviceTitle);
        }}
      />

      <GovernanceHealthCheckModal
        isOpen={isHealthCheckOpen}
        onClose={() => setIsHealthCheckOpen(false)}
        onSelectService={(serviceTitle) => {
          handleSelectRecommendedServiceByTitle(serviceTitle);
        }}
      />

      <DigitalGovernanceBadgeModal
        isOpen={isBadgeModalOpen}
        onClose={() => setIsBadgeModalOpen(false)}
        onBookConsultation={() => {
          if (onBookService) onBookService("طلب تدقيق للحصول على شهادة الجاهزية والحوكمة");
        }}
      />

      <VirtualDataRoomModal
        isOpen={isDataRoomOpen}
        onClose={() => setIsDataRoomOpen(false)}
        onBookEngagement={() => {
          if (onBookService) onBookService("حجز استشارة وتدشين غرفة بيانات مشفرة للمنشأة");
        }}
      />

      <CaasRetainerModal
        isOpen={isCaasModalOpen}
        onClose={() => setIsCaasModalOpen(false)}
        onSelectRetainer={(tierTitle) => {
          if (onBookService) onBookService(`عقد استبقاء استشاري: ${tierTitle}`);
        }}
      />
    </div >
  );
}
