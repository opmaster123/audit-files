// frontend/src/components/internal-audit/SavingsComparatorSection.tsx
// =========================================================================
// حاسبة مقارنة الوفورات — خُطى للاستشارات والتدريب
// تقارن بشكل شفاف وتقديري بين: التوظيف الداخلي الكامل، المكتب الاستشاري التقليدي،
// ونموذج خُطى المرن (فريق خبراء + منهجيات وأصول جاهزة) دون وعود مطلقة.
// =========================================================================

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Calculator,
  Clock,
  Sparkles,
  Users
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  POPULAR_MARKET_SERVICE_GROUPS,
  POPULAR_MARKET_SERVICES,
  SavingsCompanySizeId
} from "@/data/savingsPopularServicesData";
import { recordEstimatorInteraction } from "@/lib/clientJourneyTracker";

type CompanySizeId = SavingsCompanySizeId;
type BranchTierId = "single" | "two_five" | "six_fifteen" | "over_fifteen";
type DisplayCurrency = "SAR" | "AED" | "USD";

interface SavingsComparatorSectionProps {
  onRequestCustomProposal?: () => void;
  isStandalonePage?: boolean;
  onReturnToAll?: () => void;
  onOpenPackages?: () => void;
  className?: string;
}

const COMPANY_SIZES: Array<{
  id: CompanySizeId;
  label: string;
  hint: string;
}> = [
  { id: "small", label: "منشأة صغيرة", hint: "1 – 20 موظفاً" },
  { id: "medium", label: "شركة متوسطة", hint: "21 – 100 موظف" },
  { id: "enterprise", label: "شركة كبرى / مجموعة", hint: "+100 موظف" }
];

const BRANCH_TIERS: Array<{
  id: BranchTierId;
  label: string;
  projectFactor: number;
  inHouseFactor: number;
}> = [
  { id: "single", label: "فرع واحد", projectFactor: 0.9, inHouseFactor: 0.95 },
  { id: "two_five", label: "2 – 5 فروع", projectFactor: 1.0, inHouseFactor: 1.0 },
  { id: "six_fifteen", label: "6 – 15 فرعاً", projectFactor: 1.18, inHouseFactor: 1.12 },
  { id: "over_fifteen", label: "أكثر من 15 فرعاً", projectFactor: 1.38, inHouseFactor: 1.25 }
];

const CURRENCY_META: Record<
  DisplayCurrency,
  { symbol: string; rate: number; roundStep: number; monthlyStep: number }
> = {
  SAR: { symbol: "ر.س", rate: 1, roundStep: 500, monthlyStep: 250 },
  AED: { symbol: "د.إ", rate: 0.98, roundStep: 500, monthlyStep: 250 },
  USD: { symbol: "$", rate: 1 / 3.75, roundStep: 100, monthlyStep: 50 }
};

const KHUTA_LEAN_PRICE_FACTOR = 0.85;

function roundToStep(value: number, step: number): number {
  return Math.max(step, Math.round(value / step) * step);
}

function formatAmount(value: number, currency: DisplayCurrency): string {
  const formatted = value.toLocaleString("en-US");
  const sym = CURRENCY_META[currency].symbol;
  return currency === "USD" ? `${sym}${formatted}` : `${formatted} ${sym}`;
}

export default function SavingsComparatorSection({
  isStandalonePage = false,
  onReturnToAll,
  onOpenPackages,
  className
}: SavingsComparatorSectionProps) {
  const [companySize, setCompanySize] = useState<CompanySizeId>("medium");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(POPULAR_MARKET_SERVICES[0].id);
  const [branchTier, setBranchTier] = useState<BranchTierId>("two_five");
  const [currency, setCurrency] = useState<DisplayCurrency>("SAR");

  const selectedPopularService = useMemo(
    () => POPULAR_MARKET_SERVICES.find((s) => s.id === selectedServiceId) || POPULAR_MARKET_SERVICES[0],
    [selectedServiceId]
  );

  const result = useMemo(() => {
    const benchmark =
      selectedPopularService.benchmarks[companySize] || selectedPopularService.benchmarks.medium;
    const branchObj = BRANCH_TIERS.find((b) => b.id === branchTier) || BRANCH_TIERS[1];
    const curMeta = CURRENCY_META[currency];

    const inHouseCost = roundToStep(
      benchmark.inHouseSar * branchObj.inHouseFactor * curMeta.rate,
      curMeta.roundStep
    );
    const inHouseMonthly = roundToStep(inHouseCost / 12, curMeta.monthlyStep);

    const traditionalCost = roundToStep(
      benchmark.traditionalSar * branchObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const traditionalMonthly = roundToStep(traditionalCost / 12, curMeta.monthlyStep);

    const khutaCost = roundToStep(
      benchmark.khutaSar * KHUTA_LEAN_PRICE_FACTOR * branchObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const khutaMonthly = roundToStep(khutaCost / 12, curMeta.monthlyStep);
    const khutaMin = roundToStep(khutaCost * 0.9, curMeta.roundStep);
    const khutaMax = roundToStep(khutaCost * 1.1, curMeta.roundStep);

    const savingsVsTraditional = Math.max(0, traditionalCost - khutaCost);
    const savingsVsTraditionalPct =
      traditionalCost > 0 ? Math.round((savingsVsTraditional / traditionalCost) * 100) : 0;

    const savingsVsInHouse = Math.max(0, inHouseCost - khutaCost);
    const savingsVsInHousePct =
      inHouseCost > 0 ? Math.round((savingsVsInHouse / inHouseCost) * 100) : 0;

    const maxCost = Math.max(inHouseCost, traditionalCost, khutaCost, 1);

    return {
      inHouseCost,
      inHouseMonthly,
      inHouseRoleHint: benchmark.inHouseRoleHint,
      traditionalCost,
      traditionalMonthly,
      khutaCost,
      khutaMonthly,
      khutaMin,
      khutaMax,
      savingsVsTraditional,
      savingsVsTraditionalPct,
      savingsVsInHouse,
      savingsVsInHousePct,
      inHouseBarPct: Math.round((inHouseCost / maxCost) * 100),
      traditionalBarPct: Math.round((traditionalCost / maxCost) * 100),
      khutaBarPct: Math.max(18, Math.round((khutaCost / maxCost) * 100)),
      durationHint: benchmark.durationHint
    };
  }, [companySize, selectedPopularService, branchTier, currency]);

  const recordSavingsSnapshot = (
    nextSize: CompanySizeId,
    nextBranch: BranchTierId,
    nextServiceId: string,
    nextCurrency: DisplayCurrency
  ) => {
    const srv =
      POPULAR_MARKET_SERVICES.find((s) => s.id === nextServiceId) || POPULAR_MARKET_SERVICES[0];
    const szObj = COMPANY_SIZES.find((s) => s.id === nextSize) || COMPANY_SIZES[1];
    const brObj = BRANCH_TIERS.find((b) => b.id === nextBranch) || BRANCH_TIERS[1];
    const curMeta = CURRENCY_META[nextCurrency];
    const bench = srv.benchmarks[nextSize] || srv.benchmarks.medium;

    const tradCost = roundToStep(
      bench.traditionalSar * brObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const khCost = roundToStep(
      bench.khutaSar * KHUTA_LEAN_PRICE_FACTOR * brObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const savePct = tradCost > 0 ? Math.round((Math.max(0, tradCost - khCost) / tradCost) * 100) : 0;

    recordEstimatorInteraction({
      tool: "savings_comparator",
      serviceTitle: srv.title,
      companySize: `${szObj.label} (${szObj.hint})`,
      branches: brObj.label,
      estimatedRange: `خُطى: ${formatAmount(khCost, nextCurrency)} مقابل التقليدي: ${formatAmount(tradCost, nextCurrency)} (توفير ${savePct}%)`
    });
  };

  return (
    <div
      className={cn(
        "consulting-platform-modern space-y-3",
        isStandalonePage &&
          "animate-in fade-in duration-300 rounded-3xl p-2 sm:p-3 bg-gradient-to-br from-background via-card to-primary/[0.04]"
      )}
      dir="rtl"
    >
      {isStandalonePage && onReturnToAll && (
        <div className="rounded-2xl border border-border bg-card px-4 py-2.5 flex items-center justify-between flex-wrap gap-2 shadow-2xs">
          <Button
            type="button"
            id="savings-return-to-services-btn"
            variant="outline"
            size="sm"
            onClick={onReturnToAll}
            className="rounded-xl border-border bg-secondary/70 hover:bg-secondary text-foreground font-black text-xs cursor-pointer gap-1.5"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>العودة إلى بوابة الاستشارات</span>
          </Button>
          {onOpenPackages && (
            <Button
              type="button"
              id="savings-open-packages-btn"
              variant="outline"
              size="sm"
              onClick={onOpenPackages}
              className="rounded-xl border-primary/25 bg-accent hover:bg-primary/15 text-accent-foreground font-black text-xs cursor-pointer gap-1.5"
            >
              <span>استعرض الباقات (3)</span>
            </Button>
          )}
        </div>
      )}

      <section
        id="savings-comparator-section"
        dir="rtl"
        className={cn(
          "relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-4 sm:p-6 transition-shadow duration-300 space-y-4 text-right scroll-mt-4 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30",
          className
        )}
      >
        <div className="absolute -top-20 -left-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        {/* Header */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-border/80 pb-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                {isStandalonePage ? (
                  <h1 className="text-lg sm:text-xl font-black text-foreground">
                    مستكشف تكلفة الحلول المهنية
                  </h1>
                ) : (
                  <h2 className="text-lg sm:text-xl font-black text-foreground">
                    مستكشف تكلفة الحلول المهنية
                  </h2>
                )}
                <Badge className="bg-accent text-accent-foreground border border-primary/20 text-[10.5px] font-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse ml-1.5" />
                  شفافية مالية قبل التعاقد
                </Badge>
              </div>
              <p className="text-xs sm:text-sm font-medium text-muted-foreground leading-[1.8]">
                قارن بين تكلفة التوظيف الداخلي، والمكتب الاستشاري التقليدي، ونموذج خُطى المرن حسب حجم منشأتك.
              </p>
            </div>
          </div>

        {/* Currency Switcher */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start sm:self-center shrink-0"
          role="group"
          aria-label="اختيار العملة"
        >
          {(["SAR", "AED", "USD"] as DisplayCurrency[]).map((cur) => (
            <button
              key={cur}
              type="button"
              data-savings-currency={cur}
              onClick={() => {
                setCurrency(cur);
                recordSavingsSnapshot(companySize, branchTier, selectedServiceId, cur);
              }}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-black transition-colors cursor-pointer",
                currency === cur
                  ? "bg-sky-100 text-sky-950 border border-sky-300"
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              {CURRENCY_META[cur].symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* 1. Company Size */}
        <div className="lg:col-span-5 space-y-1.5">
          <label className="text-xs font-black text-slate-800 block">
            1. حجم المنشأة
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {COMPANY_SIZES.map((sz) => {
              const active = companySize === sz.id;
              const recordSavingsSnapshot = (
    nextSize: CompanySizeId,
    nextBranch: BranchTierId,
    nextServiceId: string,
    nextCurrency: DisplayCurrency
  ) => {
    const srv =
      POPULAR_MARKET_SERVICES.find((s) => s.id === nextServiceId) || POPULAR_MARKET_SERVICES[0];
    const szObj = COMPANY_SIZES.find((s) => s.id === nextSize) || COMPANY_SIZES[1];
    const brObj = BRANCH_TIERS.find((b) => b.id === nextBranch) || BRANCH_TIERS[1];
    const curMeta = CURRENCY_META[nextCurrency];
    const bench = srv.benchmarks[nextSize] || srv.benchmarks.medium;

    const tradCost = roundToStep(
      bench.traditionalSar * brObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const khCost = roundToStep(
      bench.khutaSar * KHUTA_LEAN_PRICE_FACTOR * brObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const savePct = tradCost > 0 ? Math.round((Math.max(0, tradCost - khCost) / tradCost) * 100) : 0;

    recordEstimatorInteraction({
      tool: "savings_comparator",
      serviceTitle: srv.title,
      companySize: `${szObj.label} (${szObj.hint})`,
      branches: brObj.label,
      estimatedRange: `خُطى: ${formatAmount(khCost, nextCurrency)} مقابل التقليدي: ${formatAmount(tradCost, nextCurrency)} (توفير ${savePct}%)`
    });
  };

  return (
                <button
                  key={sz.id}
                  type="button"
                  data-savings-size={sz.id}
                  aria-pressed={active}
                  onClick={() => {
                    setCompanySize(sz.id);
                    recordSavingsSnapshot(sz.id, branchTier, selectedServiceId, currency);
                  }}
                  className={cn(
                    "p-2 rounded-xl border text-center transition-all cursor-pointer",
                    active
                      ? "bg-sky-100 text-sky-950 border-sky-400 ring-1 ring-sky-200 shadow-xs"
                      : "bg-white text-slate-800 border-slate-200 hover:border-sky-300"
                  )}
                >
                  <span className="text-xs font-black block leading-tight">{sz.label}</span>
                  <span
                    className={cn(
                      "text-[10px] font-semibold block mt-0.5",
                      active ? "text-sky-800" : "text-slate-500"
                    )}
                  >
                    {sz.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Branches */}
        <div className="lg:col-span-7 space-y-1.5">
          <label className="text-xs font-black text-slate-800 block">
            2. عدد الفروع / مواقع التشغيل
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {BRANCH_TIERS.map((br) => {
              const active = branchTier === br.id;
              const recordSavingsSnapshot = (
    nextSize: CompanySizeId,
    nextBranch: BranchTierId,
    nextServiceId: string,
    nextCurrency: DisplayCurrency
  ) => {
    const srv =
      POPULAR_MARKET_SERVICES.find((s) => s.id === nextServiceId) || POPULAR_MARKET_SERVICES[0];
    const szObj = COMPANY_SIZES.find((s) => s.id === nextSize) || COMPANY_SIZES[1];
    const brObj = BRANCH_TIERS.find((b) => b.id === nextBranch) || BRANCH_TIERS[1];
    const curMeta = CURRENCY_META[nextCurrency];
    const bench = srv.benchmarks[nextSize] || srv.benchmarks.medium;

    const tradCost = roundToStep(
      bench.traditionalSar * brObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const khCost = roundToStep(
      bench.khutaSar * KHUTA_LEAN_PRICE_FACTOR * brObj.projectFactor * curMeta.rate,
      curMeta.roundStep
    );
    const savePct = tradCost > 0 ? Math.round((Math.max(0, tradCost - khCost) / tradCost) * 100) : 0;

    recordEstimatorInteraction({
      tool: "savings_comparator",
      serviceTitle: srv.title,
      companySize: `${szObj.label} (${szObj.hint})`,
      branches: brObj.label,
      estimatedRange: `خُطى: ${formatAmount(khCost, nextCurrency)} مقابل التقليدي: ${formatAmount(tradCost, nextCurrency)} (توفير ${savePct}%)`
    });
  };

  return (
                <button
                  key={br.id}
                  type="button"
                  data-savings-branch={br.id}
                  aria-pressed={active}
                  onClick={() => {
                    setBranchTier(br.id);
                    recordSavingsSnapshot(companySize, br.id, selectedServiceId, currency);
                  }}
                  className={cn(
                    "h-[46px] px-2.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                    active
                      ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                      : "bg-white text-slate-800 border-slate-200 hover:border-emerald-300"
                  )}
                >
                  {br.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Popular Market Services Dropdown */}
        <div className="lg:col-span-12 space-y-1.5 pt-0.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <label
              htmlFor="savings-popular-service-select"
              className="text-xs font-black text-slate-800 block"
            >
              3. التعرف على السعر التقريبي وما توفره مع خُطى
            </label>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300 text-[10.5px] font-black">
              <span>{selectedPopularService.groupLabel}</span>
            </span>
          </div>
          <select
            id="savings-popular-service-select"
            value={selectedServiceId}
            onChange={(e) => {
              const nextId = e.target.value;
              setSelectedServiceId(nextId);
              recordSavingsSnapshot(companySize, branchTier, nextId, currency);
            }}
            className="w-full h-11 px-3.5 rounded-xl border-2 border-sky-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-sky-200/70 bg-white text-slate-900 text-xs sm:text-sm font-bold shadow-2xs cursor-pointer transition-colors"
            dir="rtl"
          >
            {POPULAR_MARKET_SERVICE_GROUPS.map((group) => (
              <optgroup key={group} label={group}>
                {POPULAR_MARKET_SERVICES.filter((srv) => srv.groupLabel === group).map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* 3-Column Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {/* Card 1: In-House Hiring */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5 flex flex-col justify-between shadow-2xs">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-700">
                <Users className="w-4 h-4 text-slate-500" />
                <span>توظيف داخلي كامل (سنوياً)</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                تكلفة ثابتة
              </span>
            </div>
            <div
              data-savings-value="inhouse"
              className="text-xl sm:text-2xl font-black text-slate-800 font-mono tabular-nums text-right"
              dir={currency === "USD" ? "ltr" : "rtl"}
            >
              {formatAmount(result.inHouseCost, currency)}
            </div>
            <div
              data-savings-monthly="inhouse"
              className="text-[11px] font-extrabold text-slate-600 text-right"
              dir="rtl"
            >
              ≈{" "}
              <span dir={currency === "USD" ? "ltr" : "rtl"} className="font-mono tabular-nums inline-block">
                {formatAmount(result.inHouseMonthly, currency)}
              </span>{" "}
              / شهرياً
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-slate-400 transition-all duration-500"
                style={{ width: `${result.inHouseBarPct}%` }}
              />
            </div>
          </div>
          <p
            data-savings-role-hint
            className="text-[11px] font-semibold text-slate-600 leading-relaxed"
          >
            {result.inHouseRoleHint}
          </p>
        </div>

        {/* Card 2: Traditional Consulting Market Average */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50/75 p-3.5 space-y-2.5 flex flex-col justify-between shadow-sm">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-950">
                <Building2 className="w-4 h-4 text-amber-700 shrink-0" />
                <span>المكاتب الاستشارية التقليدية</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 shrink-0">
                متوسط السوق
              </span>
            </div>
            <div
              data-savings-value="traditional"
              className="text-xl sm:text-2xl font-black text-amber-950 font-mono tabular-nums text-right"
              dir={currency === "USD" ? "ltr" : "rtl"}
            >
              {formatAmount(result.traditionalCost, currency)}
            </div>
            <div
              data-savings-monthly="traditional"
              className="text-[11px] font-extrabold text-amber-900/90 text-right"
              dir="rtl"
            >
              ≈{" "}
              <span dir={currency === "USD" ? "ltr" : "rtl"} className="font-mono tabular-nums inline-block">
                {formatAmount(result.traditionalMonthly, currency)}
              </span>{" "}
              / شهرياً (متوسط على 12 شهراً)
            </div>
            <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-500"
                style={{ width: `${result.traditionalBarPct}%` }}
              />
            </div>
          </div>
          <p className="text-[11px] font-semibold text-amber-900/85 leading-relaxed">
            متوسط عروض المكاتب المرخصة المتوسطة والكبرى لنفس النطاق، شاملة ساعات العمل والمصاريف الإدارية.
          </p>
        </div>

        {/* Card 3: Khuta Lean Model */}
        <div className="rounded-2xl border-2 border-emerald-400 bg-gradient-to-b from-emerald-50/95 via-white to-sky-50/70 p-3.5 space-y-2.5 flex flex-col justify-between shadow-md">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-950">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>نموذج خُطى المرن</span>
              </span>
              <Badge className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5">
                أعلى كفاءة ووفر
              </Badge>
            </div>
            <div
              data-savings-value="khuta"
              className="text-xl sm:text-2xl font-black text-emerald-800 font-mono tabular-nums text-right"
              dir={currency === "USD" ? "ltr" : "rtl"}
            >
              {formatAmount(result.khutaCost, currency)}
            </div>
            <div
              data-savings-monthly="khuta"
              className="text-[11px] font-extrabold text-emerald-900 text-right"
              dir="rtl"
            >
              ≈{" "}
              <span dir={currency === "USD" ? "ltr" : "rtl"} className="font-mono tabular-nums inline-block">
                {formatAmount(result.khutaMonthly, currency)}
              </span>{" "}
              / شهرياً (متوسط على 12 شهراً)
            </div>
            <div
              data-savings-range="khuta"
              className="text-[10.5px] font-bold text-emerald-800/85 text-right"
            >
              نطاق تقريبي:{" "}
              <span dir={currency === "USD" ? "ltr" : "rtl"} className="font-mono tabular-nums">
                {formatAmount(result.khutaMin, currency)} – {formatAmount(result.khutaMax, currency)}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-emerald-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${result.khutaBarPct}%` }}
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 text-[11px] font-bold text-slate-600">
            <span className="inline-flex items-center gap-1 shrink-0">
              <Clock className="w-3 h-3" />
              <span>{result.durationHint}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Professional Transparency Note */}
      <p className="text-[11px] font-semibold text-slate-500 leading-relaxed">
        ملاحظة مهنية: الأرقام أعلاه تقديرات استرشادية مقارنة بمتوسطات السوق الإقليمي وتهدف لتوضيح الفرق الهيكلي في التكلفة؛ وتُحدَّد الأتعاب النهائية بدقة في العرض الفني والمالي بعد المكالمة التشخيصية المجانية.
      </p>
    </section>
    </div>
  );
}
