// src/components/internal-audit/ConsultingSolutionsHubModal.tsx
// مركز وبوابة الأدوات والحلول الاستشارية الموحدة (دمج التشخيص، عقد المستشار المقيم CaaS، وغرفة البيانات المشفرة)

import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Calculator,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  CalendarCheck,
  RotateCcw,
  Building2,
  Users,
  Target,
  Clock,
  Briefcase,
  TrendingUp,
  ArrowLeft,
  Boxes,
  Lock,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  FileCheck2,
  FolderLock,
  Layers,
  ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ConsultingSolutionsHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "diagnostics" | "caas" | "dataRoom";
  onSelectRecommendedService?: (serviceTitle: string) => void;
  onBookEngagement?: (topic?: string) => void;
}

// 1. Diagnostic Questions Data
interface QuestionItem {
  id: number;
  text: string;
  category: string;
  weight: number;
  recommendedService: string;
}

const HEALTH_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    text: "هل تمتلك منشأتكم لائحة تفويض صلاحيات مالية وإدارية (DOA) معتمدة ومحدثة؟",
    category: "الحوكمة والصلاحيات",
    weight: 20,
    recommendedService: "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)"
  },
  {
    id: 2,
    text: "هل يوجد سجل مخاطر مؤسسي (Risk Register) ومصفوفة رقابة داخلية معتمدة؟",
    category: "إدارة المخاطر",
    weight: 20,
    recommendedService: "بناء وتحديث سجل المخاطر المؤسسية الشامل (ERM Risk Register)"
  },
  {
    id: 3,
    text: "هل تُجرى مراجعات دورية وفق المعايير الدولية الحديثة (IIA GIAS 2024)?",
    category: "المراجعة والتدقيق",
    weight: 20,
    recommendedService: "تأسيس وتطوير إدارة المراجعة الداخلية وفق معايير 2025"
  },
  {
    id: 4,
    text: "هل توجد سياسة معتمدة للإبلاغ عن المخالفات (Whistleblowing) وقناة آمنة ومحمية؟",
    category: "النزاهة ومكافحة الاحتيال",
    weight: 15,
    recommendedService: "تصميم سياسة الإبلاغ عن المخالفات وقنوات كشف الاحتيال"
  },
  {
    id: 5,
    text: "هل تمتلك المنشأة خطة معتمدة ومختبرة لاستمرارية الأعمال (BCP) والتعافي من الكوارث؟",
    category: "استمرارية الأعمال",
    weight: 15,
    recommendedService: "تطوير منظومة استمرارية الأعمال والتعافي التشغيلي (BCP)"
  },
  {
    id: 6,
    text: "هل تم توثيق وتحديث أدلة العمل والإجراءات القياسية (SOPs) لكافة الإدارات؟",
    category: "التنظيم والتشغيل",
    weight: 10,
    recommendedService: "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات"
  }
];

// 2. Data Room Folders
const DATA_ROOM_FOLDERS = [
  {
    id: "sme_tools",
    name: "00_أدلة تشغيل المنشآت الصغيرة وضبط التكاليف",
    count: 18,
    files: [
      { name: "دليل ضبط نقاط البيع والكاشير ومنع عجز الصناديق.docx", size: "1.9 MB", status: "محدث جاهز", type: "Word" },
      { name: "إجراءات جرد المستودعات ومعادلات استهلاك الخامات.xlsx", size: "2.8 MB", status: "معتمد", type: "Excel" },
      { name: "نموذج سياسة التحصيل وتتبع أعمار الديون.xlsx", size: "1.6 MB", status: "معتمد", type: "Excel" }
    ]
  },
  {
    id: "charters",
    name: "01_اللوائح والمواثيق المعتمدة (Charters & DOA)",
    count: 12,
    files: [
      { name: "ميثاق لجنة المراجعة المعتمد GIAS 2024.docx", size: "2.4 MB", status: "معتمد وموقع", type: "Word" },
      { name: "لائحة تفويض الصلاحيات المالية والإدارية DOA.xlsx", size: "3.8 MB", status: "معتمد", type: "Excel" },
      { name: "الدليل التنظيمي وخريطة المسؤوليات RACI.pdf", size: "4.1 MB", status: "نهائي", type: "PDF" }
    ]
  },
  {
    id: "rcm",
    name: "02_مصفوفات المخاطر والرقابة (Risk Registers & RCM)",
    count: 24,
    files: [
      { name: "سجل المخاطر المؤسسية الشامل ERM Register.xlsx", size: "5.2 MB", status: "محدث Q4", type: "Excel" },
      { name: "مصفوفة مخاطر وضوابط دورة المشتريات والمستودعات.xlsx", size: "3.1 MB", status: "معتمد", type: "Excel" },
      { name: "مصفوفة فحص تضارب المصالح ومكافحة الاحتيال.xlsx", size: "2.9 MB", status: "معتمد", type: "Excel" }
    ]
  },
  {
    id: "workpapers",
    name: "03_أوراق العمل الميدانية ونماذج الفحص (Workpapers)",
    count: 36,
    files: [
      { name: "أوراق عمل فحص الامتثال الضريبي ونظام العمل.docx", size: "1.8 MB", status: "مكتمل", type: "Word" },
      { name: "توثيق العينات الإحصائية واختبار الضوابط الرقابية.xlsx", size: "4.5 MB", status: "مكتمل", type: "Excel" },
      { name: "سجل متابعة وتتبع التوصيات ومعالجة الملاحظات CAP.xlsx", size: "2.1 MB", status: "جاري المتابعة", type: "Excel" }
    ]
  },
  {
    id: "reports",
    name: "04_التقارير التنفيذية ومحاضر لجنة المراجعة (Executive Reports)",
    count: 16,
    files: [
      { name: "التقرير السنوي لنشاط المراجعة الداخلية المقدم للجنة.pdf", size: "6.4 MB", status: "سري للغاية", type: "PDF" },
      { name: "تقرير الفحص النافي للجهالة الرقابي M&A Red Flag.pdf", size: "5.8 MB", status: "موقع", type: "PDF" },
      { name: "محاضر اجتماعات لجنة المراجعة الدورية.docx", size: "1.9 MB", status: "معتمد", type: "Word" }
    ]
  }
];

export default function ConsultingSolutionsHubModal({
  isOpen,
  onClose,
  defaultTab = "diagnostics",
  onSelectRecommendedService,
  onBookEngagement
}: ConsultingSolutionsHubModalProps) {
  const [activeTab, setActiveTab] = useState<"diagnostics" | "caas" | "dataRoom">(defaultTab);

  // Tab 1 Sub-state (Diagnostics)
  const [diagSubTab, setDiagSubTab] = useState<"health" | "scope">("health");
  const [answers, setAnswers] = useState<Record<number, boolean | null>>({});
  const [isHealthSubmitted, setIsHealthSubmitted] = useState(false);
  const [companySize, setCompanySize] = useState<"small" | "medium" | "large">("medium");
  const [sector, setSector] = useState<string>("family");
  const [primaryGoal, setPrimaryGoal] = useState<string>("governance_setup");

  // Tab 3 Sub-state (Data Room)
  const [activeFolderId, setActiveFolderId] = useState<string>("charters");
  const currentFolder = DATA_ROOM_FOLDERS.find((f) => f.id === activeFolderId) || DATA_ROOM_FOLDERS[0];

  // Dynamic Theme matching each of the 3 active tabs
  const currentTabTheme = useMemo(() => {
    switch (activeTab) {
      case "diagnostics":
        return {
          dialogBorder: "border-emerald-400/90 shadow-emerald-500/10",
          headerBadge: "bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 text-white border-emerald-300",
          headerIcon: "text-emerald-600",
          badgeLabel: "1. مركز التشخيص ومحاكي النطاق • تقييم النضج الرقابي وحساب المدة"
        };
      case "caas":
        return {
          dialogBorder: "border-purple-500/90 shadow-purple-500/10",
          headerBadge: "bg-gradient-to-r from-purple-700 via-indigo-900 to-slate-950 text-white border-purple-300",
          headerIcon: "text-purple-600",
          badgeLabel: "2. عقد المستشار المقيم (CaaS) • إسناد قيادة نشاط المراجعة"
        };
      case "dataRoom":
        return {
          dialogBorder: "border-sky-500/90 shadow-sky-500/10",
          headerBadge: "bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 text-white border-sky-300",
          headerIcon: "text-sky-600",
          badgeLabel: "3. غرفة البيانات المشفرة • استلام المخرجات واللوائح 256-bit"
        };
    }
  }, [activeTab]);

  // Health Score Calculation
  const healthScore = useMemo(() => {
    let score = 0;
    HEALTH_QUESTIONS.forEach((q) => {
      if (answers[q.id] === true) score += q.weight;
    });
    return score;
  }, [answers]);

  const unansweredCount = useMemo(() => {
    return HEALTH_QUESTIONS.filter((q) => answers[q.id] === undefined || answers[q.id] === null).length;
  }, [answers]);

  const healthAssessment = useMemo(() => {
    if (healthScore >= 80) {
      return {
        level: "نضج رقابي متقدم (High Maturity)",
        color: "text-emerald-700 bg-emerald-50 border-emerald-300",
        summary: "المنظومة الرقابية قوية ومكتملة، تحتاج إلى تحسين مستمر وتوكيد الجودة الخارجي QAIP.",
        recommendation: "توكيد الجودة الشامل لإدارة المراجعة الداخلية (QAIP External Assessment)"
      };
    } else if (healthScore >= 50) {
      return {
        level: "نضج متوسط مع فجوات حرجة (Moderate Maturity)",
        color: "text-amber-700 bg-amber-50 border-amber-300",
        summary: "توجد بعض السياسات الرقابية، ولكن تغيب مصفوفة الصلاحيات (DOA) وسجل المخاطر المحدث.",
        recommendation: "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)"
      };
    } else {
      return {
        level: "فجوات رقابية عالية المخاطر (High Vulnerability)",
        color: "text-rose-700 bg-rose-50 border-rose-300",
        summary: "المنشأة عرضة لمخاطر تسرب الكاش وفوضى العمليات وغياب خطوط الدفاع الرقابية المستقلة.",
        recommendation: "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات للمنشآت الصغيرة"
      };
    }
  }, [healthScore]);

  // Scope Calculation
  const scopeCalculation = useMemo(() => {
    let baseWeeks = 4;
    let teamSize = 2;
    let recommendedService = "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات للمنشآت الصغيرة";

    if (companySize === "small") {
      baseWeeks = 3;
      teamSize = 2;
      recommendedService = "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات للمنشآت الصغيرة";
    } else if (companySize === "medium") {
      baseWeeks = 5;
      teamSize = 3;
      recommendedService = "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)";
    } else {
      baseWeeks = 8;
      teamSize = 4;
      recommendedService = "تأسيس وتطوير إدارة المراجعة الداخلية وفق معايير 2025";
    }

    if (primaryGoal === "risk") {
      recommendedService = "بناء وتحديث سجل المخاطر المؤسسية الشامل (ERM Risk Register)";
    } else if (primaryGoal === "compliance") {
      recommendedService = "المراجعة الشاملة للامتثال والحوكمة ونظام الشركات الجديد 1444هـ";
    }

    return {
      weeks: baseWeeks,
      teamSize,
      recommendedService
    };
  }, [companySize, primaryGoal]);

  const handleSelectService = (service: string) => {
    if (onSelectRecommendedService) {
      onSelectRecommendedService(service);
    }
    onClose();
  };

  const handleBook = (customTopic?: string) => {
    if (onBookEngagement) {
      onBookEngagement(customTopic || "طلب استشارة تنفيذية من مركز الأدوات والحلول");
    }
    onClose();
  };

  const handleSimulateDownload = (fileName: string) => {
    toast.success(`جاري فك تشفير وتنزيل مستندك الآمن: ${fileName}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn(
          "w-[98vw] max-w-[98vw] sm:max-w-[98vw] md:max-w-[98vw] lg:max-w-[98vw] xl:max-w-[98vw] 2xl:max-w-[98vw] h-[96vh] sm:h-[97vh] max-h-[98vh] p-3 sm:p-6 text-right bg-white rounded-2xl sm:rounded-3xl border-2 shadow-2xl dir-rtl flex flex-col justify-between overflow-hidden transition-all duration-300",
          currentTabTheme.dialogBorder
        )}
        dir="rtl"
      >
        {/* ========================================================================= */}
        {/* 1. HEADER                                                                 */}
        {/* ========================================================================= */}
        <DialogHeader className="text-right space-y-1.5 border-b border-slate-200/80 pb-3 shrink-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <Badge className={cn("font-black text-xs sm:text-sm px-3.5 py-1 rounded-xl shadow-xs border flex items-center gap-1.5 transition-all duration-300", currentTabTheme.headerBadge)}>
                <Layers className="w-4 h-4 shrink-0" />
                <span>{currentTabTheme.badgeLabel}</span>
              </Badge>
              <span className="hidden md:inline-flex text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200">
                منظومة مدمجة موحدة (3 أدوات)
              </span>
            </div>

            <DialogTitle className="text-base sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <Briefcase className={cn("w-6 h-6 shrink-0 transition-colors duration-300", currentTabTheme.headerIcon)} />
              <span>مركز الحلول الاستشارية وغرفة البيانات المشفرة</span>
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            منظومة تنفيذية موحدة تجمع التشخيص الرقابي الذكي، باقات المستشار المقيم (CaaS)، ومنصة استلام التقارير واللوائح المشفرة
          </DialogDescription>
        </DialogHeader>

        {/* ========================================================================= */}
        {/* 2. THE 3 MERGED DISTINCTIVE KEYS / TABS                                   */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-2 bg-slate-50/90 border border-slate-200/80 rounded-2xl my-2 shrink-0">
          {/* Key 1: Emerald Theme (Diagnostics & Scope Simulator) */}
          <button
            type="button"
            onClick={() => setActiveTab("diagnostics")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "diagnostics"
                ? "bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 text-white font-black shadow-lg shadow-emerald-600/25 border-emerald-300 ring-2 ring-emerald-400/50 scale-[1.02]"
                : "bg-emerald-50/80 hover:bg-emerald-100 text-emerald-950 border-emerald-200/90 hover:border-emerald-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "diagnostics"
                    ? "bg-white text-emerald-700"
                    : "bg-emerald-100 text-emerald-700 border border-emerald-300/80"
                )}
              >
                <Activity className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "diagnostics" ? "text-white" : "text-emerald-950")}>
                    1. التشخيص ومحاكي النطاق
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "diagnostics" ? "text-emerald-100" : "text-emerald-700")}>
                  تقييم النضج الرقابي وحساب النطاق والمدة
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "diagnostics"
                  ? "bg-white text-emerald-800 border-white"
                  : "bg-emerald-100 text-emerald-800 border-emerald-300"
              )}
            >
              {activeTab === "diagnostics" ? "معروض الآن ✓" : "فحص ذكي"}
            </Badge>
          </button>

          {/* Key 2: Royal Purple Theme (CaaS Resident Advisor) */}
          <button
            type="button"
            onClick={() => setActiveTab("caas")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "caas"
                ? "bg-gradient-to-br from-purple-700 via-indigo-900 to-slate-950 text-white font-black shadow-lg shadow-purple-700/25 border-purple-300 ring-2 ring-purple-400/50 scale-[1.02]"
                : "bg-purple-50/80 hover:bg-purple-100 text-purple-950 border-purple-200/90 hover:border-purple-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "caas"
                    ? "bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950"
                    : "bg-purple-100 text-purple-700 border border-purple-300/80"
                )}
              >
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "caas" ? "text-white" : "text-purple-950")}>
                    2. عقد المستشار المقيم (CaaS)
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "caas" ? "text-purple-200" : "text-purple-700")}>
                  إسناد قيادة نشاط المراجعة بدوام مرن
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "caas"
                  ? "bg-amber-400 text-slate-950 border-amber-300"
                  : "bg-purple-100 text-purple-800 border-purple-300"
              )}
            >
              {activeTab === "caas" ? "معروض الآن ✓" : "باقات CaaS"}
            </Badge>
          </button>

          {/* Key 3: Sky Blue Theme (Virtual Data Room) */}
          <button
            type="button"
            onClick={() => setActiveTab("dataRoom")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "dataRoom"
                ? "bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 text-white font-black shadow-lg shadow-blue-600/25 border-sky-300 ring-2 ring-sky-400/50 scale-[1.02]"
                : "bg-sky-50/80 hover:bg-sky-100 text-sky-950 border-sky-200/90 hover:border-sky-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "dataRoom"
                    ? "bg-white text-sky-700"
                    : "bg-sky-100 text-sky-700 border border-sky-300/80"
                )}
              >
                <Lock className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "dataRoom" ? "text-white" : "text-sky-950")}>
                    3. غرفة البيانات المشفرة
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "dataRoom" ? "text-sky-100" : "text-sky-700")}>
                  استلام المخرجات واللوائح بتشفير 256-bit
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "dataRoom"
                  ? "bg-white text-sky-800 border-white"
                  : "bg-sky-100 text-sky-800 border-sky-300"
              )}
            >
              {activeTab === "dataRoom" ? "معروض الآن ✓" : "تشفير بنكي"}
            </Badge>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* 3. SCROLLABLE TAB CONTENT BODY                                            */}
        {/* ========================================================================= */}
        <div className="flex-1 overflow-y-auto px-1 sm:px-2 py-1 space-y-4">

          {/* ======================================================================= */}
          {/* TAB 1: DIAGNOSTICS & SCOPE ESTIMATOR (EMERALD THEME)                    */}
          {/* ======================================================================= */}
          {activeTab === "diagnostics" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/[0.08] via-emerald-50/[0.5] to-teal-50/[0.3] border-2 border-emerald-300 shadow-md animate-in fade-in duration-200">
              {/* Sub-Switch: Health Check vs Scope Estimator */}
              <div className="flex items-center justify-center p-1 bg-slate-100 rounded-xl gap-1 max-w-md mx-auto">
                <button
                  type="button"
                  onClick={() => setDiagSubTab("health")}
                  className={cn(
                    "flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                    diagSubTab === "health"
                      ? "bg-white text-emerald-900 shadow-xs font-black"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>تقييم النضج الرقابي (Health Check)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDiagSubTab("scope")}
                  className={cn(
                    "flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                    diagSubTab === "scope"
                      ? "bg-white text-teal-900 shadow-xs font-black"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Calculator className="w-3.5 h-3.5 text-teal-600" />
                  <span>محاكي النطاق والميزانية (Scope Estimator)</span>
                </button>
              </div>

              {/* View 1: Health Check */}
              {diagSubTab === "health" && (
                <div className="space-y-4">
                  {!isHealthSubmitted ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200/80 text-xs text-emerald-950 flex items-center justify-between">
                        <span>أجب بنعم أو لا على المحاور الرقابية الستة لتحديد درجة النضج المؤسسي والتوصية الاستشارية المناسبة:</span>
                        <Badge variant="outline" className="text-[10px] border-emerald-300 font-mono">
                          {HEALTH_QUESTIONS.length - unansweredCount} / {HEALTH_QUESTIONS.length} مكتمل
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        {HEALTH_QUESTIONS.map((q, idx) => (
                          <div
                            key={q.id}
                            className="p-3 sm:p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs shadow-2xs"
                          >
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-slate-400">0{idx + 1}.</span>
                                <Badge variant="secondary" className="text-[10px] bg-slate-100 text-slate-700 font-semibold">
                                  {q.category}
                                </Badge>
                              </div>
                              <p className="font-bold text-slate-800 text-xs sm:text-sm pt-0.5">{q.text}</p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: true }))}
                                className={cn(
                                  "px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer",
                                  answers[q.id] === true
                                    ? "bg-emerald-600 text-white shadow-xs"
                                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                )}
                              >
                                نعم (مطبق وموثق)
                              </button>
                              <button
                                type="button"
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: false }))}
                                className={cn(
                                  "px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer",
                                  answers[q.id] === false
                                    ? "bg-rose-600 text-white shadow-xs"
                                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                )}
                              >
                                لا (غير موجود)
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <Button
                          type="button"
                          onClick={() => setIsHealthSubmitted(true)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm h-10 px-6 rounded-xl"
                        >
                          <span>عرض نتيجة الفحص والتحليل التشخيصي</span>
                          <ArrowLeft className="w-4 h-4 mr-1.5" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    /* Health Result Card */
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border-2 border-slate-800 space-y-4 shadow-xl">
                        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-3">
                          <div className="space-y-1">
                            <span className="text-xs text-slate-400">مؤشر النضج الرقابي الإجمالي (Control Health Score)</span>
                            <div className="text-3xl sm:text-4xl font-mono font-black text-emerald-400">
                              {healthScore} <span className="text-base text-slate-300">/ 100</span>
                            </div>
                          </div>
                          <Badge className={cn("text-xs font-black px-3 py-1.5 border", healthAssessment.color)}>
                            {healthAssessment.level}
                          </Badge>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                          {healthAssessment.summary}
                        </p>

                        <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                            <span>الخدمة الاستشارية الموصى بها لمعالجة الفجوات فوراً:</span>
                          </span>
                          <strong className="text-sm sm:text-base text-white block">
                            {healthAssessment.recommendation}
                          </strong>
                        </div>

                        <div className="flex items-center justify-between pt-2 flex-wrap gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                              setIsHealthSubmitted(false);
                              setAnswers({});
                            }}
                            className="text-xs font-bold text-slate-300 border-slate-700 hover:bg-slate-800"
                          >
                            <RotateCcw className="w-3.5 h-3.5 ml-1" />
                            <span>إعادة الفحص</span>
                          </Button>

                          <Button
                            type="button"
                            onClick={() => handleSelectService(healthAssessment.recommendation)}
                            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs sm:text-sm h-10 px-6 rounded-xl"
                          >
                            <span>الانتقال لتفاصيل هذه الخدمة والتعاقد</span>
                            <ArrowLeft className="w-4 h-4 mr-1.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* View 2: Scope Estimator */}
              {diagSubTab === "scope" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    {/* Size */}
                    <div className="space-y-1.5">
                      <label className="font-bold text-slate-800 block">حجم المنشأة والكادر:</label>
                      <select
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value as any)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                      >
                        <option value="small">صغيرة / ناشئة (أقل من 30 موظفاً)</option>
                        <option value="medium">متوسطة وتشغيلية (30 - 150 موظفاً)</option>
                        <option value="large">كبيرة / قابضة / متعددة الفروع (150+ موظفاً)</option>
                      </select>
                    </div>

                    {/* Sector */}
                    <div className="space-y-1.5">
                      <label className="font-bold text-slate-800 block">القطاع والنشاط:</label>
                      <select
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                      >
                        <option value="family">شركات عائلية وقابضة</option>
                        <option value="retail">تجارة تجزئة ومطاعم ونقاط بيع</option>
                        <option value="contracting">مقاولات وتوريدات ومشاريع</option>
                        <option value="services">خدمات وتقنية وتشغيل</option>
                      </select>
                    </div>

                    {/* Goal */}
                    <div className="space-y-1.5">
                      <label className="font-bold text-slate-800 block">الهدف الاستشاري الأبرز:</label>
                      <select
                        value={primaryGoal}
                        onChange={(e) => setPrimaryGoal(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 font-bold"
                      >
                        <option value="governance_setup">بناء الحوكمة ومصفوفة الصلاحيات DOA</option>
                        <option value="risk">سجل المخاطر المؤسسي ERM</option>
                        <option value="compliance">الامتثال لنظام الشركات 1444هـ</option>
                        <option value="operations">هيكلة العمليات ووقف هدر الكاش</option>
                      </select>
                    </div>
                  </div>

                  {/* Scope Output Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1 shadow-2xs">
                      <span className="text-xs text-slate-500 font-bold flex items-center justify-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        <span>المدة الزمنية التقديرية</span>
                      </span>
                      <div className="text-2xl font-mono font-black text-teal-700">
                        {scopeCalculation.weeks} أسابيع
                      </div>
                      <span className="text-[10px] text-slate-400">إنجاز تنفيذي كامل وتسليم المخرجات</span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1 shadow-2xs">
                      <span className="text-xs text-slate-500 font-bold flex items-center justify-center gap-1">
                        <Users className="w-3.5 h-3.5 text-indigo-600" />
                        <span>فريق الاستشارة الميداني</span>
                      </span>
                      <div className="text-2xl font-mono font-black text-indigo-700">
                        {scopeCalculation.teamSize} استشاريين
                      </div>
                      <span className="text-[10px] text-slate-400">قيادة مستشار رئيسي معتمد CIA</span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1 shadow-2xs">
                      <span className="text-xs text-slate-500 font-bold flex items-center justify-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>جودة المخرجات المعتمدة</span>
                      </span>
                      <div className="text-lg font-black text-emerald-700">
                        مواءمة معايير عالية
                      </div>
                      <span className="text-[10px] text-slate-400">وفق أنظمة المملكة والمعايير الدولية</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div>
                      <strong className="text-teal-950 block font-black">الخدمة الأنسب لنطاقك: {scopeCalculation.recommendedService}</strong>
                      <span className="text-teal-800 text-[11px]">جاهز لتثبيت النطاق وبدء خطة العمل الميداني؟</span>
                    </div>
                    <Button
                      type="button"
                      onClick={() => handleSelectService(scopeCalculation.recommendedService)}
                      className="bg-teal-700 hover:bg-teal-800 text-white font-black text-xs h-9 px-5 rounded-xl shrink-0"
                    >
                      تأكيد النطاق وحجز الخدمة
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================================= */}
          {/* TAB 2: CAAS RETAINER (PURPLE THEME)                                     */}
          {/* ======================================================================= */}
          {activeTab === "caas" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-purple-500/[0.08] via-purple-50/[0.5] to-indigo-50/[0.3] border-2 border-purple-300 shadow-md animate-in fade-in duration-200">
              {/* CaaS Hero Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-950 text-white space-y-2 text-right border-2 border-purple-400/30 shadow-lg">
                <Badge className="bg-purple-500 text-white font-black text-xs px-3 py-0.5 rounded-lg">
                  Consulting-as-a-Service (CaaS)
                </Badge>
                <h3 className="text-base sm:text-xl font-black text-white">
                  عقد المستشار المقيم عن بُعد — بديل عصري ذكي لتوظيف فريق مراجعة كامل
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  وفر أكثر من 60% من تكاليف الرواتب والتأمينات مع الحصول على خبرة استشارية عليا معتمدة تقود نشاط المراجعة وتدعم مجلس الإدارة باستقلالية وموضوعية مهنية.
                </p>
              </div>

              {/* Tiers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {/* Silver */}
                <div className="p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-purple-300 transition-all space-y-3 flex flex-col justify-between text-right shadow-2xs">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-sm text-slate-900">باقة الرقابة الأساسية (Silver)</h4>
                      <Badge variant="outline" className="text-[10px] font-bold">عقد سنوي مرن</Badge>
                    </div>
                    <span className="text-[11px] text-slate-500 block">للشركات المتوسطة والصغيرة (من 20 إلى 80 موظفاً)</span>
                    <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>إعداد وتحديث خطة المراجعة السنوية المبنية على المخاطر.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>مراجعة ربع سنوية (4 تقارير تدقيق شاملة سنوياً).</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>متابعة دورية لمعالجة الملاحظات الرقابية السابقة.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>حضور اجتماعات لجان المراجعة الربع سنوية.</span>
                      </li>
                    </ul>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب باقة الرقابة الأساسية Silver CaaS")}
                    variant="outline"
                    className="w-full font-black text-xs rounded-xl h-9 border-purple-300 hover:bg-purple-50"
                  >
                    اختيار باقة Silver
                  </Button>
                </div>

                {/* Gold - Popular */}
                <div className="p-5 rounded-2xl border-2 border-purple-500 bg-purple-50/30 hover:border-purple-600 transition-all space-y-3 flex flex-col justify-between text-right relative shadow-md">
                  <Badge className="absolute -top-3 left-4 bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5">
                    الأكثر طلباً للشركات العائلية
                  </Badge>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-sm text-purple-950">باقة التحول الرقابي (Gold)</h4>
                      <Badge className="bg-purple-100 text-purple-800 text-[10px] font-bold">شريك خارجي كامل</Badge>
                    </div>
                    <span className="text-[11px] text-slate-500 block">للشركات العائلية والمؤهلة للإدراج في السوق المالية</span>
                    <ul className="space-y-1.5 text-xs text-slate-800 pt-2 border-t border-purple-200/80 font-medium">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>إدارة نشاط المراجعة بالكامل كشريك خارجي (Co-Sourcing).</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>مراجعة شهرية مستمرة مع فحص فوري للمشتريات والعقود.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>تحديث دوري لمصفوفة الصلاحيات (DOA) وسجل المخاطر (ERM).</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>فحص شبهات الاحتيال وتفعيل قناة البلاغات السرية.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span>وصول دائم لغرفة البيانات المشفرة ومخرجات الاستشارة.</span>
                      </li>
                    </ul>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب باقة التحول الرقابي الشامل Gold CaaS")}
                    className="w-full bg-purple-700 hover:bg-purple-800 text-white font-black text-xs rounded-xl h-9 shadow-sm"
                  >
                    اختيار باقة Gold الشاملة
                  </Button>
                </div>

                {/* Platinum */}
                <div className="p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-400 transition-all space-y-3 flex flex-col justify-between text-right shadow-2xs">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-sm text-slate-900">باقة مجالس الإدارة (Platinum)</h4>
                      <Badge variant="outline" className="text-[10px] font-bold">كبار الشخصيات VIP</Badge>
                    </div>
                    <span className="text-[11px] text-slate-500 block">للشركات المساهمة الكبرى والمؤسسات شبه الحكومية والأوقاف</span>
                    <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>مستشار مقيم مخصص (Executive CAE Advisor) على مدار العام.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>أمانة سر مجلس الإدارة ولجان الحوكمة والمراجعة والمخاطر.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>فحص صفقات الاندماج والاستحواذ (M&A Due Diligence).</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>استشارات غير محدودة واجتماعات استراتيجية لكبار الملاك.</span>
                      </li>
                    </ul>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب باقة مجالس الإدارة Platinum CaaS")}
                    variant="outline"
                    className="w-full font-black text-xs rounded-xl h-9 border-slate-300 hover:bg-slate-100"
                  >
                    اختيار باقة Platinum
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================================= */}
          {/* TAB 3: VIRTUAL AUDIT DATA ROOM (BLUE THEME)                             */}
          {/* ======================================================================= */}
          {activeTab === "dataRoom" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-sky-500/[0.08] via-sky-50/[0.5] to-blue-50/[0.3] border-2 border-sky-300 shadow-md animate-in fade-in duration-200">
              {/* Header encryption ribbon */}
              <div className="p-3.5 rounded-xl bg-slate-900 text-white flex items-center justify-between text-xs flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-bold">منظومة مشفرة بتشفير بنكي 256-bit لاستلام مخرجات الاستشارة وتتبع اللوائح</span>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30 text-[10px]">
                  256-bit End-to-End Encrypted
                </Badge>
              </div>

              {/* Data Room Split: Folders on Right, Files on Left */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                {/* Folder List (md:col-span-4) */}
                <div className="md:col-span-4 space-y-1.5 bg-slate-50 p-2 rounded-2xl border border-slate-200">
                  <span className="text-[11px] font-black text-slate-500 px-2 block">مجلدات المخرجات الاستشارية:</span>
                  {DATA_ROOM_FOLDERS.map((fld) => (
                    <button
                      key={fld.id}
                      type="button"
                      onClick={() => setActiveFolderId(fld.id)}
                      className={cn(
                        "w-full p-2.5 rounded-xl font-bold transition-all flex items-center justify-between text-right cursor-pointer",
                        activeFolderId === fld.id
                          ? "bg-white text-sky-950 font-black shadow-xs border border-sky-300 ring-1 ring-sky-300/40"
                          : "text-slate-700 hover:bg-white/80"
                      )}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FolderLock className={cn("w-4 h-4 shrink-0", activeFolderId === fld.id ? "text-sky-600" : "text-slate-400")} />
                        <span className="truncate text-xs">{fld.name}</span>
                      </div>
                      <Badge variant="secondary" className="text-[10px] font-mono shrink-0 mr-1">
                        {fld.count}
                      </Badge>
                    </button>
                  ))}
                </div>

                {/* File List (md:col-span-8) */}
                <div className="md:col-span-8 space-y-2 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-black text-slate-900 text-xs sm:text-sm">{currentFolder.name}</span>
                    <span className="text-[11px] text-slate-500">{currentFolder.files.length} ملفات جاهزة للتحميل الفوري</span>
                  </div>

                  <div className="space-y-1.5">
                    {currentFolder.files.map((file, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 transition-colors flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {file.type === "Word" && <FileText className="w-4 h-4 text-blue-600 shrink-0" />}
                          {file.type === "Excel" && <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {file.type === "PDF" && <FileCheck2 className="w-4 h-4 text-rose-600 shrink-0" />}
                          <div className="truncate">
                            <span className="font-bold text-slate-800 block truncate">{file.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">{file.size} • {file.type}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <Badge variant="outline" className="text-[10px] border-emerald-300 text-emerald-700 bg-emerald-50">
                            {file.status}
                          </Badge>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => handleSimulateDownload(file.name)}
                            className="h-7 px-2 text-xs font-bold text-sky-700 hover:bg-sky-100 rounded-lg cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5 ml-1" />
                            <span>تنزيل</span>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-100 text-slate-700 text-[11px] leading-relaxed flex items-center justify-between">
                    <span>🔐 تتيح غرفة البيانات تخصيص مساحة مستقلة لكل عميل بكلمة مرور وصلاحيات مقيدة لأعضاء المجلس.</span>
                    <Button
                      type="button"
                      onClick={() => handleBook("طلب تدشين غرفة بيانات مشفرة لشركتي")}
                      size="sm"
                      className="bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-lg h-7 px-3 shrink-0"
                    >
                      طلب غرفة لشركتك
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* 4. FOOTER                                                                 */}
        {/* ========================================================================= */}
        <div className="border-t border-slate-200/80 pt-3 flex items-center justify-between flex-wrap gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>منظومة أدوات استشارية متكاملة تحت مظلة اتفاقية السرية (NDA)</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="text-xs font-bold h-9 px-4 rounded-xl border-slate-300 hover:bg-slate-100"
            >
              إغلاق
            </Button>
            <Button
              type="button"
              onClick={() => handleBook("طلب استشارة من مركز الحلول والأدوات")}
              className="bg-[#06152B] hover:bg-slate-900 text-white font-black text-xs sm:text-sm h-9 px-5 rounded-xl shadow-md"
            >
              <span>حجز استشارة تنفيذية الآن</span>
              <ChevronLeft className="w-4 h-4 mr-1" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

