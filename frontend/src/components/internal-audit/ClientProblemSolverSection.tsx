// src/components/internal-audit/ClientProblemSolverSection.tsx
// =========================================================================
// القسم المستقل: «ابدأ من مشكلتك» — تجربة هادئة ومبسطة بعيون العميل
// تحوّل التحديات اليومية إلى حلول عملية ومخرجات ملموسة خلال 30 ثانية
// مع الحفاظ الكامل على دليل كافة الخدمات التفصيلي دون أي تعديل.
// =========================================================================

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Boxes,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Cpu,
  Eye,
  FileSignature,
  GitBranch,
  Globe,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  MapPin,
  MessageSquareText,
  MessageSquareWarning,
  MonitorSmartphone,
  PackageCheck,
  Plus,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingDown,
  TrendingUp,
  UserMinus,
  Users,
  WifiOff,
  X,
  ZoomIn
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BEFORE_AFTER_CASES,
  CLIENT_PROBLEM_SCENARIOS,
  ClientProblemScenario,
  DAILY_HIGH_DEMAND_SHORTCUTS,
  DailyHighDemandShortcutItem,
  HOW_WE_WORK_STEPS,
  PROBLEM_CATEGORIES,
  ProblemCategoryId
} from "@/data/clientProblemSolverData";
import {
  clearBundledSolutionsFromSession,
  loadBundledSolutionsFromSession,
  saveBundledSolutionsToSession,
  type BundledSolutionItem
} from "@/lib/problemSolverBundleStorage";
import { trackLeadEvent } from "@/lib/analytics";
import { recordJourneyEvent } from "@/lib/clientJourneyTracker";
import ConsultingWorkstationLightbox, {
  type WorkstationLightboxItem
} from "./ConsultingWorkstationLightbox";

const STEP_STATION_IMAGES = [
  "/images/halak-huna/station-intake.webp",
  "/images/halak-huna/station-diagnosis.webp",
  "/images/halak-huna/station-qa.webp"
];

interface ClientProblemSolverSectionProps {
  onReturnToAll: () => void;
  onOpenIntakeForm?: () => void;
  onOpenServiceDetail: (serviceId: string) => void;
  onOpenItSection: () => void;
  initialScenarioId?: string | null;
  initialScenarioKey?: number;
  className?: string;
}

const SCENARIO_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "prob-profit-cash": TrendingDown,
  "prob-owner-chaos": Building2,
  "prob-finance-tax": Landmark,
  "prob-partners-family": Users,
  "prob-fraud-leakage": ShieldAlert,
  "prob-audit-compliance": ShieldCheck,
  "prob-tech-ai": Cpu,
  "prob-sales-chaos": Target,
  "prob-employee-errors": RotateCcw,
  "prob-hr-turnover": UserMinus,
  "prob-supply-inventory": Boxes,
  "prob-customer-complaints": MessageSquareWarning,
  "prob-branch-expansion": GitBranch,
  "prob-legal-contracts": FileSignature,
  "prob-it-network-security": Lock,
  "prob-it-hosting-server": Server,
  "prob-it-internal-network": WifiOff,
  "prob-it-branch-monitoring": MonitorSmartphone,
  "prob-it-slow-website": Globe,
  "prob-it-website-security": KeyRound,
  "prob-it-google-maps": MapPin
};

const DAILY_SHORTCUT_ICON_MAP: Record<
  DailyHighDemandShortcutItem["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  landmark: Landmark,
  trending: TrendingUp,
  users: Users,
  branch: GitBranch,
  contract: FileSignature,
  star: Star
};

function getBalancedColSpan(idx: number, total: number): string {
  if (total === 1) return "lg:col-span-12";
  if (total === 2) return "lg:col-span-6";
  if (total % 4 === 0) return "lg:col-span-3";
  if (total % 3 === 0) return "lg:col-span-4";
  if (total === 21) return idx < 12 ? "lg:col-span-3" : "lg:col-span-4";
  if (total === 14) return idx < 8 ? "lg:col-span-3" : "lg:col-span-4";
  if (total === 5) return idx < 2 ? "lg:col-span-6" : "lg:col-span-4";
  if (total % 4 === 3) return idx < total - 3 ? "lg:col-span-3" : "lg:col-span-4";
  if (total % 4 === 2) return idx < total - 2 ? "lg:col-span-3" : "lg:col-span-6";
  return idx < 4 ? "lg:col-span-3" : "lg:col-span-4";
}

const ACCENT_CARD_MAP: Record<
  ClientProblemScenario["accent"],
  { idle: string; active: string; iconBg: string }
> = {
  rose: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-rose-300 hover:bg-rose-50/55 shadow-2xs",
    active: "bg-rose-50/85 backdrop-blur-xs border-rose-500 ring-2 ring-rose-200 shadow-sm",
    iconBg: "bg-rose-100 text-rose-700"
  },
  sky: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-sky-300 hover:bg-sky-50/55 shadow-2xs",
    active: "bg-sky-50/85 backdrop-blur-xs border-sky-600 ring-2 ring-sky-200 shadow-sm",
    iconBg: "bg-sky-100 text-sky-700"
  },
  emerald: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-emerald-300 hover:bg-emerald-50/55 shadow-2xs",
    active: "bg-emerald-50/85 backdrop-blur-xs border-emerald-600 ring-2 ring-emerald-200 shadow-sm",
    iconBg: "bg-emerald-100 text-emerald-700"
  },
  amber: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-amber-300 hover:bg-amber-50/55 shadow-2xs",
    active: "bg-amber-50/85 backdrop-blur-xs border-amber-500 ring-2 ring-amber-200 shadow-sm",
    iconBg: "bg-amber-100 text-amber-800"
  },
  violet: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-violet-300 hover:bg-violet-50/55 shadow-2xs",
    active: "bg-violet-50/85 backdrop-blur-xs border-violet-600 ring-2 ring-violet-200 shadow-sm",
    iconBg: "bg-violet-100 text-violet-700"
  },
  indigo: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-indigo-300 hover:bg-indigo-50/55 shadow-2xs",
    active: "bg-indigo-50/85 backdrop-blur-xs border-indigo-600 ring-2 ring-indigo-200 shadow-sm",
    iconBg: "bg-indigo-100 text-indigo-700"
  },
  cyan: {
    idle: "bg-white/85 backdrop-blur-xs border-white/85 hover:border-cyan-300 hover:bg-cyan-50/55 shadow-2xs",
    active: "bg-cyan-50/85 backdrop-blur-xs border-cyan-600 ring-2 ring-cyan-200 shadow-sm",
    iconBg: "bg-cyan-100 text-cyan-800"
  },
  teal: {
    idle: "bg-emerald-50/60 backdrop-blur-xs border-emerald-200/90 hover:border-emerald-400 hover:bg-emerald-50/80 shadow-2xs",
    active: "bg-emerald-50/90 backdrop-blur-xs border-emerald-600 ring-2 ring-emerald-200 shadow-sm",
    iconBg: "bg-emerald-600 text-white"
  }
};

export default function ClientProblemSolverSection({
  onReturnToAll,
  onOpenIntakeForm,
  onOpenServiceDetail,
  onOpenItSection,
  initialScenarioId,
  initialScenarioKey,
  className
}: ClientProblemSolverSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProblemCategoryId>("all");
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    initialScenarioId || CLIENT_PROBLEM_SCENARIOS[0].id
  );
  const [bundledSolutions, setBundledSolutions] = useState<BundledSolutionItem[]>(() =>
    loadBundledSolutionsFromSession()
  );
  const [lightboxItem, setLightboxItem] = useState<WorkstationLightboxItem | null>(null);
  const problemCardsRef = useRef<HTMLDivElement>(null);
  const solutionPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveBundledSolutionsToSession(bundledSolutions);
  }, [bundledSolutions]);

  useEffect(() => {
    if (!initialScenarioId) return;
    const exists = CLIENT_PROBLEM_SCENARIOS.some((s) => s.id === initialScenarioId);
    if (!exists) return;
    setActiveCategory("all");
    setSelectedScenarioId(initialScenarioId);
    const timer = setTimeout(() => {
      solutionPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, [initialScenarioId, initialScenarioKey]);

  const toggleBundleSolution = (
    scenario: ClientProblemScenario,
    sol: ClientProblemScenario["solutions"][number]
  ) => {
    const bundleId = `bundled-sol-${sol.id}`;
    setBundledSolutions((prev) => {
      const exists = prev.some((item) => item.id === bundleId);
      if (exists) {
        recordJourneyEvent({
          type: "bundle_remove",
          id: sol.id,
          title: sol.plainTitle,
          category: scenario.title
        });
        return prev.filter((item) => item.id !== bundleId);
      }
      trackLeadEvent("add_to_bundle", {
        scenario_id: scenario.id,
        solution_id: sol.id,
        solution_title: sol.plainTitle
      });
      recordJourneyEvent({
        type: "bundle_add",
        id: sol.id,
        title: sol.plainTitle,
        category: scenario.title,
        detail: sol.duration
      });
      return [
        ...prev,
        {
          id: bundleId,
          title: sol.plainTitle,
          department: scenario.category === "it_tech" ? "تقنية المعلومات" : "الخدمات الاستشارية",
          scopeSummary: sol.solvesLine,
          duration: sol.duration,
          standardHint: sol.standardBadge,
          scenarioTitle: scenario.title,
          scenarioId: scenario.id,
          scenarioCategory: scenario.category,
          scenarioCategoryLabel:
            PROBLEM_CATEGORIES.find((c) => c.id === scenario.category)?.label ||
            "الخدمات الاستشارية",
          scenarioDescription: scenario.shortSubtitle || scenario.plainDiagnosis
        }
      ];
    });
  };

  const handleRemoveBundledService = (serviceId: string) => {
    setBundledSolutions((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const handleGoToIntakeForm = () => {
    recordJourneyEvent({
      type: "cta",
      title: `الانتقال لنموذج الاحتياج (${bundledSolutions.length} حلول مجمّعة)`,
      category: "ابدأ من مشكلتك"
    });
    saveBundledSolutionsToSession(bundledSolutions);
    onOpenIntakeForm?.();
  };

  const handleScrollToProblemCards = () => {
    problemCardsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredScenarios = useMemo(() => {
    if (activeCategory === "all") return CLIENT_PROBLEM_SCENARIOS;
    return CLIENT_PROBLEM_SCENARIOS.filter((sc) => sc.category === activeCategory);
  }, [activeCategory]);

  const activeScenario = useMemo(() => {
    const foundInFiltered = filteredScenarios.find((s) => s.id === selectedScenarioId);
    if (foundInFiltered) return foundInFiltered;
    return filteredScenarios[0] || CLIENT_PROBLEM_SCENARIOS[0];
  }, [filteredScenarios, selectedScenarioId]);

  const handleSelectScenario = (scenario: ClientProblemScenario) => {
    if (scenario.isDirectIntake) {
      handleGoToIntakeForm();
      return;
    }
    const categoryLabel =
      PROBLEM_CATEGORIES.find((c) => c.id === scenario.category)?.label || "عام";
    recordJourneyEvent({
      type: "problem",
      id: scenario.id,
      title: scenario.title,
      category: categoryLabel,
      detail: scenario.category
    });
    setSelectedScenarioId(scenario.id);
    requestAnimationFrame(() => {
      solutionPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleSelectDailyShortcut = (scenarioId: string) => {
    const scenario = CLIENT_PROBLEM_SCENARIOS.find((s) => s.id === scenarioId);
    if (scenario) {
      const categoryLabel =
        PROBLEM_CATEGORIES.find((c) => c.id === scenario.category)?.label || "عام";
      recordJourneyEvent({
        type: "problem",
        id: scenario.id,
        title: scenario.title,
        category: categoryLabel,
        detail: scenario.category
      });
    }
    setActiveCategory("all");
    setSelectedScenarioId(scenarioId);
    requestAnimationFrame(() => {
      solutionPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleOpenSolutionDetails = (
    linkedServiceId?: string,
    linkedTrack?: "it" | "proposal"
  ) => {
    if (linkedServiceId) {
      recordJourneyEvent({
        type: "cta",
        title: `فتح تفاصيل الخدمة من حل المشكلة (${linkedServiceId})`,
        category: "ابدأ من مشكلتك"
      });
      onOpenServiceDetail(linkedServiceId);
      return;
    }
    if (linkedTrack === "it") {
      recordJourneyEvent({
        type: "cta",
        title: "الانتقال إلى قسم التقنية من حل المشكلة",
        category: "ابدأ من مشكلتك"
      });
      onOpenItSection();
      return;
    }
    handleGoToIntakeForm();
  };

  return (
    <div
      id="client-problem-solver-section"
      className={cn("space-y-6 text-right animate-in fade-in duration-300", className)}
      dir="rtl"
    >
      {/* =================================================================== */}
      {/* 1. CALM EXECUTIVE HEADER + DIRECT PROBLEM SELECTION                 */}
      {/* =================================================================== */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-5 sm:p-7 shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border/80 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
              <Compass className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-black shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                  <span>المسار الموجه لحل مشاكل المنشآت • خُطى للاستشارات</span>
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground tracking-tight">
                ما التحدي الذي يواجه منشأتك اليوم؟
              </h1>
              <p className="text-xs sm:text-sm font-medium text-muted-foreground max-w-3xl leading-[1.8]">
                لا تشغل نفسك بالمصطلحات الرقابية أو التقنية؛ اختر القسم أو المشكلة الأقرب لواقع منشأتك لنعرض لك الحل العملي وما ستستلمه بيدك مباشرة.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReturnToAll}
              className="h-9 px-3.5 text-xs font-black rounded-xl border-border bg-secondary/70 hover:bg-secondary text-foreground cursor-pointer gap-1.5"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>العودة إلى دليل كافة الخدمات</span>
            </Button>

            <Button
              type="button"
              id="problem-solver-open-intake-btn"
              size="sm"
              onClick={handleGoToIntakeForm}
              className="h-9 px-4 text-xs font-black rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer gap-1.5 shadow-sm"
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>أخبرنا باحتياج منشأتك</span>
            </Button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 1.5 HOW WE WORK WITH YOU IN 3 SIMPLE STEPS (مع معاينة مصورة)      */}
        {/* ================================================================= */}
        <div
          id="how-we-work-steps-section"
          className="relative z-10 rounded-2xl border border-border bg-card/80 p-3.5 sm:p-4 shadow-2xs space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <h2 className="text-sm sm:text-base font-black text-foreground">
              كيف نعمل معك في 3 خطوات بسيطة؟
            </h2>
            <p className="text-[11.5px] sm:text-xs font-medium text-muted-foreground leading-[1.8]">
              رحلة واضحة من لحظة شرح المشكلة حتى استلام النتائج دون تعقيد إداري.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {HOW_WE_WORK_STEPS.map((st, idx) => {
              const thumb = STEP_STATION_IMAGES[idx % STEP_STATION_IMAGES.length];
              return (
                <div
                  key={st.stepNumber}
                  className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        imageSrc: thumb,
                        title: `الخطوة ${st.stepNumber}: ${st.title}`,
                        subtitle: "كيف نعمل معك في 3 خطوات بسيطة؟",
                        badgeLabel: `محطة ${st.stepNumber}`,
                        environmentDescription: st.description,
                        objectives: [
                          "تبسيط التواصل ووضوح التوقعات من اللحظة الأولى.",
                          "ربط كل تحدٍ بحل عملي ومخرج قابل للاستخدام مباشرة."
                        ],
                        deliverables: [
                          idx === 0
                            ? "ملخص احتياج موثق ومنظم"
                            : idx === 1
                            ? "تشخيص مبدئي وتوصيات أولية"
                            : "خطة تنفيذ ومخرجات عملية بيدك"
                        ],
                        ctaLabel: "أخبرنا باحتياج منشأتك",
                        onCtaClick: handleGoToIntakeForm
                      })
                    }
                    className="group relative aspect-[16/9] w-full overflow-hidden bg-muted cursor-pointer text-right"
                  >
                    <img
                      src={thumb}
                      alt={st.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-primary text-primary-foreground text-[10.5px] font-mono font-black">
                      {st.stepNumber}
                    </span>
                    <span className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-card/90 text-foreground flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                    <h3 className="absolute bottom-2.5 inset-x-3 text-xs sm:text-sm font-black text-primary-foreground leading-snug">
                      {st.title}
                    </h3>
                  </button>
                  <div className="p-3.5">
                    <p className="text-[11.5px] font-medium text-muted-foreground leading-[1.8]">
                      {st.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. GUIDED "CHOOSE THE CLOSEST PROBLEM" SELECTOR + CARDS           */}
        {/* ================================================================= */}
        <div ref={problemCardsRef} className="space-y-4 scroll-mt-4">
          <div className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-md p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-sky-100 text-sky-900 border border-sky-300 text-xs font-black">
                  1
                </span>
                <span className="text-sm sm:text-base font-black text-slate-950">
                  اختر المشكلة الأقرب لك ({filteredScenarios.length})
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                اختر القسم المناسب ثم اضغط على التحدي الأقرب لواقعك لعرض خطة الحل والمخرجات أدناه
              </span>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {PROBLEM_CATEGORIES.map((cat) => {
                const isCatActive = activeCategory === cat.id;
                const catCount =
                  cat.id === "all"
                    ? CLIENT_PROBLEM_SCENARIOS.length
                    : CLIENT_PROBLEM_SCENARIOS.filter((s) => s.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-problem-category={cat.id}
                    aria-pressed={isCatActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "px-3.5 py-2 rounded-xl border text-xs font-black transition-all cursor-pointer flex items-center gap-2",
                      isCatActive
                        ? "bg-sky-100 text-sky-950 border-sky-400 shadow-xs"
                        : "bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:bg-sky-50/40"
                    )}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none",
                        isCatActive ? "bg-white text-sky-900 border border-sky-300" : "bg-slate-100 border border-slate-200 text-slate-600"
                      )}
                    >
                      {catCount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Direct-Access Bar for Most Popular Solutions (visible on "all" only) */}
            {activeCategory === "all" && (
              <div
                id="problem-solver-most-requested-bar"
                className="pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center gap-1.5"
              >
                <span className="text-[11px] font-black text-slate-700 ml-1">
                  وصول مباشر لأشهر الحلول:
                </span>
                {DAILY_HIGH_DEMAND_SHORTCUTS.map((chip) => {
                  const isSelected = activeScenario.id === chip.scenarioId;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      data-quick-problem-chip={chip.scenarioId}
                      aria-pressed={isSelected}
                      onClick={() => handleSelectDailyShortcut(chip.scenarioId)}
                      className={cn(
                        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-black transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5 hover:shadow-xs",
                        isSelected ? chip.activeClass : chip.chipClass
                      )}
                    >
                      <span>{chip.shortLabel}</span>
                      {isSelected ? (
                        <Check className="w-3 h-3 shrink-0" />
                      ) : (
                        <ArrowLeft className="w-3 h-3 opacity-70 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            {filteredScenarios.map((sc, idx) => {
              const Icon = SCENARIO_ICON_MAP[sc.id] || AlertTriangle;
              const isActive = activeScenario.id === sc.id;
              const style = ACCENT_CARD_MAP[sc.accent];
              const colSpanClass = getBalancedColSpan(idx, filteredScenarios.length);

              return (
                <button
                  key={sc.id}
                  type="button"
                  data-problem-id={sc.id}
                  aria-pressed={isActive}
                  onClick={() => handleSelectScenario(sc)}
                  className={cn(
                    "p-3.5 rounded-2xl border-2 text-right transition-all cursor-pointer flex flex-col justify-between gap-2.5",
                    colSpanClass,
                    isActive ? style.active : style.idle
                  )}
                >
                  <div className="flex items-start justify-start">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center shrink-0",
                        style.iconBg
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xs sm:text-[13px] font-black text-slate-950 leading-snug">
                      {sc.title}
                    </h3>
                    <p className="text-[11px] font-bold text-slate-700 leading-relaxed line-clamp-2">
                      {sc.shortSubtitle}
                    </p>
                  </div>

                  <div className="pt-1 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-black text-sky-800">
                    <span>عرض خطة الحل</span>
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Direct Help Strip Below Cards */}
          <div className="rounded-2xl border border-emerald-200/90 bg-emerald-50/60 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800">
              <MessageSquareText className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>لم تجد مشكلتك تحديداً ضمن الخيارات أعلاه؟ اشرح وضع منشأتك وسيقوم فريق خُطى بمساعدتك.</span>
            </div>
            <Button
              type="button"
              size="sm"
              onClick={handleGoToIntakeForm}
              className="h-9 px-4 text-xs font-black rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shrink-0 gap-1.5"
            >
              <span>أخبرنا باحتياج منشأتك</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 3. PRACTICAL SOLUTION PANEL (تشخيص واضح + 3 حلول عملية بمخرجاتها)   */}
      {/* =================================================================== */}
      <div
        id="problem-solver-solution-panel"
        ref={solutionPanelRef}
        className="rounded-3xl border-2 border-sky-200 bg-gradient-to-b from-sky-50/50 via-white to-white p-5 sm:p-7 shadow-sm space-y-5 scroll-mt-4"
      >
        <div
          key={activeScenario.id}
          className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-sky-100 text-sky-900 border border-sky-200 text-[11px] font-black">
              <Sparkles className="w-3.5 h-3.5 text-sky-700" />
              <span>التشخيص العملي وخطة الحل المقترحة</span>
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-950">
              {activeScenario.title}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed max-w-4xl">
              <strong className="text-sky-900 ml-1">لماذا تحدث هذه المشكلة؟</strong>
              {activeScenario.plainDiagnosis}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleScrollToProblemCards}
              className="h-10 px-3.5 rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs cursor-pointer gap-1.5"
            >
              <ChevronUp className="w-4 h-4" />
              <span>اختيار مشكلة أخرى</span>
            </Button>
            <Button
              type="button"
              onClick={handleGoToIntakeForm}
              className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shrink-0 cursor-pointer gap-2 shadow-sm"
            >
              <span>احصل على حل لهذه المشكلة</span>
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Live Multi-Solution Bundle Bar */}
        {bundledSolutions.length > 0 && (
          <div
            id="problem-solver-bundle-bar"
            className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/90 p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs"
          >
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-xs font-black">
                  تم تجميع {bundledSolutions.length} {bundledSolutions.length === 1 ? "حل" : "حلول"} في طلبك
                </span>
                <span className="text-xs font-semibold text-emerald-950">
                  يمكنك اختيار مشاكل أخرى وإضافة المزيد من الحلول أو إرسال الطلب مباشرة الآن.
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {bundledSolutions.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-[11px] font-bold text-slate-900"
                  >
                    <span className="truncate max-w-[230px]">{item.title}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveBundledService(item.id)}
                      aria-label={`حذف ${item.title}`}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <Button
              type="button"
              onClick={handleGoToIntakeForm}
              className="h-10 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-black text-xs shrink-0 cursor-pointer gap-1.5 shadow-sm"
            >
              <span>إكمال الطلب وإرساله الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {activeScenario.solutions.map((sol, idx) => {
            const bundleId = `bundled-sol-${sol.id}`;
            const isBundled = bundledSolutions.some((item) => item.id === bundleId);
            return (
            <div
              key={sol.id}
              className={cn(
                "rounded-2xl border-2 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-2xs transition-colors",
                isBundled
                  ? "border-emerald-500 ring-2 ring-emerald-200/70"
                  : "border-slate-200 hover:border-sky-400"
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-primary text-primary-foreground text-[10.5px] font-black">
                    الحل العملي #{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-sky-700" />
                    <span>{sol.duration}</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm sm:text-base font-black text-slate-950 leading-snug">
                    {sol.plainTitle}
                  </h4>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                    {sol.solvesLine}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <span className="text-[11px] font-black text-slate-900 flex items-center gap-1.5">
                    <PackageCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>ماذا ستستلم بيدك فعلاً؟</span>
                  </span>
                  <ul className="space-y-1.5">
                    {sol.deliverables.map((deliv, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-1.5 text-[11.5px] font-bold text-slate-800 leading-snug"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-500 px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                    {sol.standardBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => toggleBundleSolution(activeScenario, sol)}
                    aria-pressed={isBundled}
                    className={cn(
                      "h-9 text-xs font-black rounded-xl cursor-pointer gap-1.5 transition-colors",
                      isBundled
                        ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                        : "bg-emerald-600 hover:bg-emerald-500 text-white"
                    )}
                  >
                    {isBundled ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>مضاف إلى طلبك</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>أضف هذا الحل إلى طلبي</span>
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleOpenSolutionDetails(sol.linkedServiceId, sol.linkedTrack)
                    }
                    className="h-9 text-xs font-bold rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-800 cursor-pointer gap-1"
                  >
                    <Eye className="w-3.5 h-3.5 text-sky-700" />
                    <span>عرض تفاصيل الخدمة</span>
                  </Button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 3.5 HIGH-DEMAND DAILY BUSINESS SERVICES (6 بطاقات مدمجة داخل القسم) */}
      {/* =================================================================== */}
      <div
        id="daily-services-highlight-section"
        className="rounded-3xl border-2 border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-3.5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-950">
              خدمات يومية وشهرية يطلبها أصحاب الشركات باستمرار
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              احتياجات عملية متكررة خارج نطاق الحوكمة التقليدية — اضغط على أي مجال لعرض خطة الحل والمخرجات وإضافتها إلى طلبك مباشرة.
            </p>
          </div>
          <button
            type="button"
            onClick={handleScrollToProblemCards}
            className="text-xs font-black text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>استعراض جميع المشاكل (21)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {DAILY_HIGH_DEMAND_SHORTCUTS.map((item) => {
            const IconComp = DAILY_SHORTCUT_ICON_MAP[item.iconKey];
            const isSelected = activeScenario.id === item.scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                data-daily-service-card={item.id}
                aria-pressed={isSelected}
                onClick={() => handleSelectDailyShortcut(item.scenarioId)}
                className={cn(
                  "rounded-2xl border-2 p-3.5 text-right transition-all cursor-pointer flex flex-col justify-between gap-2 hover:shadow-md hover:-translate-y-0.5",
                  isSelected ? item.activeClass : item.accentClass
                )}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                        item.iconClass
                      )}
                    >
                      <IconComp className="w-4 h-4" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[10.5px] font-bold text-slate-600">
                      {item.cadenceLabel}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-950 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-black text-slate-800">
                  <span>{isSelected ? "معروض الآن في خطة الحل" : "استعرض الحل والمخرجات"}</span>
                  {isSelected ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <ArrowLeft className="w-3.5 h-3.5 text-emerald-700" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 5. REALISTIC BEFORE -> AFTER CASES                                  */}
      {/* =================================================================== */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black text-slate-950">
            أمثلة عملية واقعية (قبل ← بعد)
          </h3>
          <p className="text-xs font-semibold text-slate-600">
            نماذج لتدخلات عملية توضح كيف تتحول المشكلة اليومية إلى نظام عمل مستقر.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
          {BEFORE_AFTER_CASES.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <span className="font-black text-slate-950">{item.sectorLabel}</span>
                <Badge className="bg-sky-50 text-sky-900 border border-sky-200 text-[10px] font-bold">
                  {item.durationLabel}
                </Badge>
              </div>
              <p className="font-semibold text-rose-900 bg-rose-50/70 border border-rose-200/80 p-2.5 rounded-xl leading-relaxed">
                {item.beforeProblem}
              </p>
              <p className="font-semibold text-slate-700 px-1 leading-relaxed">
                {item.actionTaken}
              </p>
              <p className="font-bold text-emerald-950 bg-emerald-50/80 border border-emerald-200 p-2.5 rounded-xl leading-relaxed">
                {item.afterResult}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 6. CLEAN RETURN TO FULL CATALOG FOOTER                              */}
      {/* =================================================================== */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] text-foreground p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black text-foreground">
            هل ترغب في استعراض كافة الخدمات التفصيلية في المنصة؟
          </h3>
          <p className="text-xs font-medium text-muted-foreground leading-[1.8]">
            يمكنك في أي وقت العودة إلى دليل الخدمات الشامل للاطلاع على المسارات والأدوات والمخرجات التفصيلية.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            type="button"
            onClick={handleGoToIntakeForm}
            className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs cursor-pointer gap-1.5 shadow-sm"
          >
            <MessageSquareText className="w-4 h-4" />
            <span>أخبرنا باحتياج منشأتك</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onReturnToAll}
            className="h-10 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white border-white/30 font-black text-xs cursor-pointer gap-1.5"
          >
            <Layers className="w-4 h-4" />
            <span>استعراض دليل كافة الخدمات بالتفصيل</span>
          </Button>
        </div>
      </div>
      <ConsultingWorkstationLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
