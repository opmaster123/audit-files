// src/components/internal-audit/ClientProblemSolverSection.tsx
// =========================================================================
// القسم المستقل: «ابدأ من مشكلتك» — تجربة هادئة ومبسطة بعيون العميل
// تحوّل التحديات اليومية إلى حلول عملية ومخرجات ملموسة خلال 30 ثانية
// مع الحفاظ الكامل على دليل كافة الخدمات التفصيلي دون أي تعديل.
// =========================================================================

import React, { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Boxes,
  Building2,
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
  RotateCcw,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  UserMinus,
  Users,
  WifiOff,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  BEFORE_AFTER_CASES,
  CLIENT_PROBLEM_SCENARIOS,
  ClientProblemScenario,
  HOW_WE_WORK_STEPS,
  PROBLEM_CATEGORIES,
  ProblemCategoryId
} from "@/data/clientProblemSolverData";
import ClientNeedIntakeForm from "./ClientNeedIntakeForm";

interface ClientProblemSolverSectionProps {
  onReturnToAll: () => void;
  onOpenIntakeForm?: () => void;
  onOpenServiceDetail: (serviceId: string) => void;
  onOpenItSection: () => void;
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
    idle: "bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50/30",
    active: "bg-rose-50/70 border-rose-500 ring-2 ring-rose-200 shadow-sm",
    iconBg: "bg-rose-100 text-rose-700"
  },
  sky: {
    idle: "bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/30",
    active: "bg-sky-50/70 border-sky-600 ring-2 ring-sky-200 shadow-sm",
    iconBg: "bg-sky-100 text-sky-700"
  },
  emerald: {
    idle: "bg-white border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30",
    active: "bg-emerald-50/70 border-emerald-600 ring-2 ring-emerald-200 shadow-sm",
    iconBg: "bg-emerald-100 text-emerald-700"
  },
  amber: {
    idle: "bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/30",
    active: "bg-amber-50/70 border-amber-500 ring-2 ring-amber-200 shadow-sm",
    iconBg: "bg-amber-100 text-amber-800"
  },
  violet: {
    idle: "bg-white border-slate-200 hover:border-violet-300 hover:bg-violet-50/30",
    active: "bg-violet-50/70 border-violet-600 ring-2 ring-violet-200 shadow-sm",
    iconBg: "bg-violet-100 text-violet-700"
  },
  indigo: {
    idle: "bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30",
    active: "bg-indigo-50/70 border-indigo-600 ring-2 ring-indigo-200 shadow-sm",
    iconBg: "bg-indigo-100 text-indigo-700"
  },
  cyan: {
    idle: "bg-white border-slate-200 hover:border-cyan-300 hover:bg-cyan-50/30",
    active: "bg-cyan-50/70 border-cyan-600 ring-2 ring-cyan-200 shadow-sm",
    iconBg: "bg-cyan-100 text-cyan-800"
  },
  teal: {
    idle: "bg-emerald-50/40 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50/70",
    active: "bg-emerald-50 border-emerald-600 ring-2 ring-emerald-200 shadow-sm",
    iconBg: "bg-emerald-600 text-white"
  }
};

export default function ClientProblemSolverSection({
  onReturnToAll,
  onOpenIntakeForm,
  onOpenServiceDetail,
  onOpenItSection,
  className
}: ClientProblemSolverSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<ProblemCategoryId>("all");
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    CLIENT_PROBLEM_SCENARIOS[0].id
  );
  const intakeFormRef = useRef<HTMLDivElement>(null);
  const problemCardsRef = useRef<HTMLDivElement>(null);
  const solutionPanelRef = useRef<HTMLDivElement>(null);

  const handleGoToIntakeForm = () => {
    if (onOpenIntakeForm) {
      onOpenIntakeForm();
      return;
    }
    intakeFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleScrollToProblemCards = () => {
    problemCardsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredScenarios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLIENT_PROBLEM_SCENARIOS.filter((sc) => {
      if (activeCategory !== "all" && sc.category !== activeCategory) return false;
      if (!q) return true;
      return (
        sc.title.toLowerCase().includes(q) ||
        sc.shortSubtitle.toLowerCase().includes(q) ||
        sc.plainDiagnosis.toLowerCase().includes(q) ||
        sc.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
        sc.solutions.some(
          (sol) =>
            sol.plainTitle.toLowerCase().includes(q) ||
            sol.solvesLine.toLowerCase().includes(q) ||
            sol.deliverables.some((d) => d.toLowerCase().includes(q))
        )
      );
    });
  }, [searchQuery, activeCategory]);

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
    setSelectedScenarioId(scenario.id);
    requestAnimationFrame(() => {
      solutionPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleOpenSolutionDetails = (
    linkedServiceId?: string,
    linkedTrack?: "it" | "proposal"
  ) => {
    if (linkedServiceId) {
      onOpenServiceDetail(linkedServiceId);
      return;
    }
    if (linkedTrack === "it") {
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
      {/* 1. CALM EXECUTIVE HEADER + PLAIN-ARABIC PROBLEM SEARCH              */}
      {/* =================================================================== */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#06152B] text-white text-[11px] font-black">
                <Compass className="w-3.5 h-3.5 text-amber-300" />
                <span>المسار الموجه لحل مشاكل المنشآت • خُطى للاستشارات</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-950 tracking-tight">
              ما التحدي الذي يواجه منشأتك اليوم؟
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 max-w-3xl">
              لا تشغل نفسك بالمصطلحات الرقابية؛ ابحث بكلماتك عن مشكلتك أو اختر الحالة الأقرب لواقع شركتك لنعرض لك الحل العملي وما ستستلمه بيدك.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReturnToAll}
              className="h-9 px-3.5 text-xs font-black rounded-xl border-slate-300 bg-white hover:bg-slate-100 text-slate-800 cursor-pointer gap-1.5"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>العودة إلى دليل كافة الخدمات</span>
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={handleGoToIntakeForm}
              className="h-9 px-4 text-xs font-black rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer gap-1.5 shadow-xs"
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>أخبرنا باحتياج منشأتك</span>
            </Button>
          </div>
        </div>

        {/* Instant Plain-Arabic Problem Search */}
        <div className="space-y-2">
          <label htmlFor="problem-solver-search" className="text-xs font-black text-slate-800 block">
            ابحث بكلماتك عن المشكلة التي تواجهك الآن:
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              id="problem-solver-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="مثال: عجز مخزون، تلاعب مشتريات، سيرفر، شبكة، اختراق، خرائط جوجل..."
              className="pr-10 pl-10 h-11 text-xs sm:text-sm font-bold rounded-2xl border-2 border-slate-200 bg-slate-50/70 focus:bg-white focus:border-sky-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="مسح البحث"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. 14 REAL CLIENT PAIN-POINT CARDS WITH CATEGORY FILTERS           */}
        {/* ================================================================= */}
        <div ref={problemCardsRef} className="space-y-3 scroll-mt-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-black text-slate-900">
              اختر المشكلة الأقرب لوضع منشأتك ({filteredScenarios.length}):
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              اضغط على أي تحدٍ ليظهر الحل والمخرجات العملية مباشرة أدناه
            </span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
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
                    "px-3 py-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer flex items-center gap-1.5",
                    isCatActive
                      ? "bg-[#06152B] text-white border-[#06152B] shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "px-1.5 py-0.2 rounded-full text-[10px] font-mono",
                      isCatActive ? "bg-white/20 text-white" : "bg-white border border-slate-200 text-slate-600"
                    )}
                  >
                    {catCount}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredScenarios.length === 0 ? (
            <div className="p-6 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 text-center space-y-3">
              <p className="text-xs sm:text-sm font-black text-slate-800">
                لم نجد مطابقة حرفية لكلمة البحث — لكننا نستطيع مساعدتك مباشرة!
              </p>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <Button
                  type="button"
                  size="sm"
                  onClick={handleGoToIntakeForm}
                  className="h-9 px-4 text-xs font-black rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                >
                  اشرح مشكلتك في نموذج الاستشارة المجاني
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("all");
                  }}
                  className="h-9 px-4 text-xs font-bold rounded-xl cursor-pointer"
                >
                  عرض جميع التحديات
                </Button>
              </div>
            </div>
          ) : (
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
                      <p className="text-[11px] font-semibold text-slate-600 leading-relaxed line-clamp-2">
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
          )}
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {activeScenario.solutions.map((sol, idx) => (
            <div
              key={sol.id}
              className="rounded-2xl border-2 border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-2xs hover:border-sky-400 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#06152B] text-white text-[10.5px] font-black">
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
                    onClick={handleGoToIntakeForm}
                    className="h-9 text-xs font-black rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                  >
                    اطلب هذا الحل لمنشأتك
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
          ))}
        </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 4. HOW WE WORK WITH YOU IN 3 SIMPLE STEPS                           */}
      {/* =================================================================== */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black text-slate-950">
            كيف نعمل معك في 3 خطوات بسيطة؟
          </h3>
          <p className="text-xs font-semibold text-slate-600">
            رحلة واضحة من لحظة شرح المشكلة حتى استلام النتائج دون تعقيد إداري.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {HOW_WE_WORK_STEPS.map((st) => (
            <div
              key={st.stepNumber}
              className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-1.5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#06152B] text-amber-300 text-xs font-mono font-black">
                {st.stepNumber}
              </span>
              <h4 className="text-sm font-black text-slate-950">{st.title}</h4>
              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                {st.description}
              </p>
            </div>
          ))}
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
      {/* 6. UNIFIED CLIENT NEED INTAKE FORM (أخبرنا باحتياج منشأتك في نفس القسم) */}
      {/* =================================================================== */}
      <div id="client-need-intake-anchor" ref={intakeFormRef} className="scroll-mt-6">
        <ClientNeedIntakeForm />
      </div>

      {/* =================================================================== */}
      {/* 7. CLEAN RETURN TO FULL CATALOG FOOTER                              */}
      {/* =================================================================== */}
      <div className="rounded-3xl bg-[#06152B] text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black !text-white">
            هل ترغب في استعراض كافة الخدمات التفصيلية في المنصة؟
          </h3>
          <p className="text-xs font-semibold text-sky-100/90">
            يمكنك في أي وقت العودة إلى دليل الخدمات الشامل للاطلاع على المسارات والأدوات والمخرجات التفصيلية.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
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
    </div>
  );
}
