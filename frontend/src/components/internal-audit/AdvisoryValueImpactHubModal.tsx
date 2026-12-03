// src/components/internal-audit/AdvisoryValueImpactHubModal.tsx
// مختبر القيمة والأثر الاستشاري • واجهة شاشة كاملة متكاملة لحاسبة نزيف التكاليف ومصفوفة التحول والمخرجات التنفيذية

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
  TrendingUp,
  Calculator,
  Scale,
  FileCheck2,
  Zap,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  XCircle,
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  Lock,
  Building2,
  DollarSign,
  FileText,
  Check,
  Award,
  Layers,
  ChevronLeft,
  Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdvisoryValueImpactHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation?: (topic?: string) => void;
  defaultTab?: "calculator" | "beforeAfter" | "deliverablePreview" | "vipFastTrack";
}

export default function AdvisoryValueImpactHubModal({
  isOpen,
  onClose,
  onBookConsultation,
  defaultTab = "calculator"
}: AdvisoryValueImpactHubModalProps) {
  const [activeTab, setActiveTab] = useState<"calculator" | "beforeAfter" | "deliverablePreview" | "vipFastTrack">(defaultTab);

  // 1. Calculator State
  const [annualRevenue, setAnnualRevenue] = useState<number>(10000000); // 10M default
  const [sectorType, setSectorType] = useState<"retail" | "contracting" | "services" | "family">("retail");

  // Multipliers & percentages based on international benchmarks (ACFE / IIA standards)
  const calculation = useMemo(() => {
    let leakageRate = 0.055; // 5.5% default leakage rate
    let multiplier = 5.4;

    if (sectorType === "retail") {
      leakageRate = 0.065; // 6.5% - cash drawers, inventory shrink, POS discrepancies
      multiplier = 6.2;
    } else if (sectorType === "contracting") {
      leakageRate = 0.080; // 8.0% - subcontractor overbilling, unapproved change orders, material waste
      multiplier = 7.5;
    } else if (sectorType === "services") {
      leakageRate = 0.050; // 5.0% - unbilled time, uncollected retainers, process slack
      multiplier = 4.8;
    } else if (sectorType === "family") {
      leakageRate = 0.075; // 7.5% - lack of formal DOA, conflicts of interest, related party leakage
      multiplier = 6.8;
    }

    const estimatedLeakage = Math.round(annualRevenue * leakageRate);
    const recoveredAmount = Math.round(estimatedLeakage * 0.72); // 72% recovered by tightening controls
    const typicalConsultingCost = Math.round(annualRevenue * 0.005) + 30000;
    const netRoiMultiplier = Math.max(3.2, Number((recoveredAmount / typicalConsultingCost).toFixed(1)));

    const procurementLeakage = Math.round(estimatedLeakage * 0.30);
    const posCashLeakage = Math.round(estimatedLeakage * 0.25);
    const inventoryLeakage = Math.round(estimatedLeakage * 0.25);
    const complianceFines = Math.round(estimatedLeakage * 0.20);

    return {
      estimatedLeakage,
      recoveredAmount,
      typicalConsultingCost,
      netRoiMultiplier,
      procurementLeakage,
      posCashLeakage,
      inventoryLeakage,
      complianceFines
    };
  }, [annualRevenue, sectorType]);

  // 2. Before / After Tab State
  const [beforeAfterTrack, setBeforeAfterTrack] = useState<"sme" | "governance" | "audit">("sme");

  // 3. Deliverable Preview Tab State
  const [selectedDeliverable, setSelectedDeliverable] = useState<"doa" | "risk" | "sop" | "charter">("doa");

  // Dynamic Theme matching each of the 4 active tabs
  const currentTabTheme = useMemo(() => {
    switch (activeTab) {
      case "calculator":
        return {
          dialogBorder: "border-amber-400/90 shadow-amber-500/10",
          headerBadge: "bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 border-amber-300",
          headerIcon: "text-amber-500",
          badgeLabel: "1. حاسبة نزيف التكاليف والـ ROI • كشف الهدر والفرص"
        };
      case "beforeAfter":
        return {
          dialogBorder: "border-emerald-400/90 shadow-emerald-500/10",
          headerBadge: "bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 text-white border-emerald-300",
          headerIcon: "text-emerald-600",
          badgeLabel: "2. مصفوفة التحول المؤسسي • مقارنة واقع الفوضى بالحصانة"
        };
      case "deliverablePreview":
        return {
          dialogBorder: "border-blue-500/90 shadow-blue-500/10",
          headerBadge: "bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 text-white border-sky-300",
          headerIcon: "text-blue-600",
          badgeLabel: "3. عينات المخرجات التنفيذية • معاينة حية للوائح ووثائق الاستشارة"
        };
      case "vipFastTrack":
        return {
          dialogBorder: "border-purple-500/90 shadow-purple-500/10",
          headerBadge: "bg-gradient-to-r from-purple-700 via-indigo-900 to-slate-950 text-white border-purple-300",
          headerIcon: "text-purple-600",
          badgeLabel: "4. المسار السريع VIP • جلسة تشخيص مجانية 30 دقيقة"
        };
    }
  }, [activeTab]);

  const handleBook = (customTopic?: string) => {
    if (onBookConsultation) {
      onBookConsultation(customTopic || "طلب جلسة استكشافية لتحديد أولويات الأثر والعائد");
    }
    onClose();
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
        {/* 1. HEADER - Executive Luxury Bar                                          */}
        {/* ========================================================================= */}
        <DialogHeader className="text-right space-y-1.5 border-b border-slate-200/80 pb-3 shrink-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <Badge className={cn("font-black text-xs sm:text-sm px-3.5 py-1 rounded-xl shadow-xs border flex items-center gap-1.5 transition-all duration-300", currentTabTheme.headerBadge)}>
                <span>{currentTabTheme.badgeLabel}</span>
              </Badge>
            </div>

            <DialogTitle className="text-base sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <TrendingUp className={cn("w-6 h-6 shrink-0 transition-colors duration-300", currentTabTheme.headerIcon)} />
              <span>قياس الأثر الاستشاري والقيمة المضافة لمنشأتكم</span>
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            استكشف حجم الهدر المالي غير المكتشف، قارن واقع المنشأة قبل وبعد التدخل الاستشاري، وعاين عينات حية من المخرجات التنفيذية المعتمدة
          </DialogDescription>
        </DialogHeader>

        {/* ========================================================================= */}
        {/* 2. NAVIGATION TABS - 4 Expansive Distinctive Color-Coded Pillars           */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 p-2 bg-slate-50/90 border border-slate-200/80 rounded-2xl my-2 shrink-0">
          {/* Key 1: Gold / Amber Theme */}
          <button
            type="button"
            onClick={() => setActiveTab("calculator")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "calculator"
                ? "bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-500 text-slate-950 font-black shadow-lg shadow-amber-500/25 border-amber-300 ring-2 ring-amber-400/50 scale-[1.02]"
                : "bg-amber-50/80 hover:bg-amber-100 text-amber-950 border-amber-200/90 hover:border-amber-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "calculator"
                    ? "bg-slate-950 text-amber-400"
                    : "bg-amber-100 text-amber-700 border border-amber-300/80"
                )}
              >
                <Calculator className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "calculator" ? "text-slate-950" : "text-amber-950")}>
                    1. حاسبة نزيف التكاليف والـ ROI
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "calculator" ? "text-slate-900" : "text-amber-700")}>
                  كشف الهدر والعائد الاستثماري
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "calculator"
                  ? "bg-slate-950 text-amber-300 border-slate-950"
                  : "bg-amber-100 text-amber-800 border-amber-300"
              )}
            >
              {activeTab === "calculator" ? "معروض الآن ✓" : "أرقام الفاقد"}
            </Badge>
          </button>

          {/* Key 2: Emerald Green Theme */}
          <button
            type="button"
            onClick={() => setActiveTab("beforeAfter")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "beforeAfter"
                ? "bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 text-white font-black shadow-lg shadow-emerald-600/25 border-emerald-300 ring-2 ring-emerald-400/50 scale-[1.02]"
                : "bg-emerald-50/80 hover:bg-emerald-100 text-emerald-950 border-emerald-200/90 hover:border-emerald-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "beforeAfter"
                    ? "bg-white text-emerald-700"
                    : "bg-emerald-100 text-emerald-700 border border-emerald-300/80"
                )}
              >
                <Scale className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "beforeAfter" ? "text-white" : "text-emerald-950")}>
                    2. مصفوفة (قبل وبعد) التحول
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "beforeAfter" ? "text-emerald-100" : "text-emerald-700")}>
                  مقارنة واقع الفوضى بالحصانة
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "beforeAfter"
                  ? "bg-white text-emerald-800 border-white"
                  : "bg-emerald-100 text-emerald-800 border-emerald-300"
              )}
            >
              {activeTab === "beforeAfter" ? "معروض الآن ✓" : "التحول المؤسسي"}
            </Badge>
          </button>

          {/* Key 3: Sky Blue Theme */}
          <button
            type="button"
            onClick={() => setActiveTab("deliverablePreview")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "deliverablePreview"
                ? "bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 text-white font-black shadow-lg shadow-blue-600/25 border-sky-300 ring-2 ring-sky-400/50 scale-[1.02]"
                : "bg-sky-50/80 hover:bg-sky-100 text-sky-950 border-sky-200/90 hover:border-sky-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "deliverablePreview"
                    ? "bg-white text-sky-700"
                    : "bg-sky-100 text-sky-700 border border-sky-300/80"
                )}
              >
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "deliverablePreview" ? "text-white" : "text-sky-950")}>
                    3. عينات المخرجات التنفيذية
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "deliverablePreview" ? "text-sky-100" : "text-sky-700")}>
                  معاينة حية للوائح ووثائق DOA
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "deliverablePreview"
                  ? "bg-white text-sky-800 border-white"
                  : "bg-sky-100 text-sky-800 border-sky-300"
              )}
            >
              {activeTab === "deliverablePreview" ? "معروض الآن ✓" : "نماذج معتمدة"}
            </Badge>
          </button>

          {/* Key 4: Royal Purple VIP Theme */}
          <button
            type="button"
            onClick={() => setActiveTab("vipFastTrack")}
            className={cn(
              "p-2.5 sm:p-3 rounded-2xl font-bold transition-all flex items-center justify-between gap-2.5 cursor-pointer text-right border-2 relative overflow-hidden group",
              activeTab === "vipFastTrack"
                ? "bg-gradient-to-br from-purple-700 via-indigo-900 to-slate-950 text-white font-black shadow-lg shadow-purple-700/25 border-purple-300 ring-2 ring-purple-400/50 scale-[1.02]"
                : "bg-purple-50/80 hover:bg-purple-100 text-purple-950 border-purple-200/90 hover:border-purple-400 shadow-2xs"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs transition-transform group-hover:scale-110",
                  activeTab === "vipFastTrack"
                    ? "bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950"
                    : "bg-purple-100 text-purple-700 border border-purple-300/80"
                )}
              >
                <Zap className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-xs sm:text-sm font-black", activeTab === "vipFastTrack" ? "text-white" : "text-purple-950")}>
                    4. المسار السريع VIP
                  </span>
                </div>
                <div className={cn("text-[10px] font-bold truncate mt-0.5", activeTab === "vipFastTrack" ? "text-purple-200" : "text-purple-700")}>
                  جلسة تشخيص أولى 30 دقيقة مجاناً
                </div>
              </div>
            </div>
            <Badge
              className={cn(
                "text-[10px] font-black shrink-0 px-2 py-0.5 hidden xl:inline-flex border",
                activeTab === "vipFastTrack"
                  ? "bg-amber-400 text-slate-950 border-amber-300"
                  : "bg-purple-100 text-purple-800 border-purple-300"
              )}
            >
              {activeTab === "vipFastTrack" ? "معروض الآن ✓" : "Zero-Risk"}
            </Badge>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* 3. MAIN FULL-SCREEN SCROLLABLE CONTENT BODY                               */}
        {/* ========================================================================= */}
        <div className="flex-1 overflow-y-auto px-1 sm:px-2 py-1 space-y-4">

          {/* ======================================================================= */}
          {/* TAB 1: EXPANSIVE COST OF LEAKAGE & ROI CALCULATOR                       */}
          {/* ======================================================================= */}
          {activeTab === "calculator" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-500/[0.08] via-amber-50/[0.5] to-yellow-50/[0.3] border-2 border-amber-300/90 shadow-md animate-in fade-in duration-200">
              {/* Interactive Controls Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-amber-50/30 border border-slate-200 space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* Revenue Slider & Quick Pickers */}
                  <div className="lg:col-span-8 space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-black text-slate-900 text-sm sm:text-base flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-amber-600" />
                        <span>حجم المبيعات / الإيرادات السنوية التقديرية لمنشأتكم:</span>
                      </span>
                      <span className="font-mono text-base sm:text-xl font-black text-amber-700 bg-amber-100/80 px-3 py-1 rounded-xl border border-amber-300 shadow-2xs">
                        {annualRevenue.toLocaleString()} ريال سعودي
                      </span>
                    </div>

                    <input
                      type="range"
                      min={500000}
                      max={60000000}
                      step={500000}
                      value={annualRevenue}
                      onChange={(e) => setAnnualRevenue(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer h-2.5 bg-slate-200 rounded-lg"
                    />

                    {/* Quick Selection Buttons */}
                    <div className="flex items-center justify-between gap-1 sm:gap-2 flex-wrap pt-1">
                      {[
                        { label: "1 مليون", val: 1000000 },
                        { label: "3 مليون", val: 3000000 },
                        { label: "5 مليون", val: 5000000 },
                        { label: "10 مليون", val: 10000000 },
                        { label: "25 مليون", val: 25000000 },
                        { label: "50+ مليون", val: 50000000 }
                      ].map((preset) => (
                        <button
                          key={preset.val}
                          type="button"
                          onClick={() => setAnnualRevenue(preset.val)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                            annualRevenue === preset.val
                              ? "bg-amber-500 text-slate-950 font-black shadow-xs"
                              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                          )}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sector Selection Cards */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <label className="font-black text-slate-900 text-xs sm:text-sm block flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-slate-700" />
                      <span>قطاع ونشاط المنشأة:</span>
                    </label>
                    <select
                      value={sectorType}
                      onChange={(e) => setSectorType(e.target.value as any)}
                      className="w-full p-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="retail">تجارة تجزئة ومطاعم وضيافة (نقاط بيع ومخازن)</option>
                      <option value="contracting">مقاولات ومشروعات وتوريدات كبرى</option>
                      <option value="services">شركات خدمية وتشغيلية وتقنية</option>
                      <option value="family">مجموعات وشركات عائلية قابضة</option>
                    </select>
                    <span className="text-[11px] text-slate-500 block leading-tight">
                      يتم ضبط معادلات فحص الفاقد ومضاعف الاسترداد حسب معايير مخاطر القطاع.
                    </span>
                  </div>
                </div>
              </div>

              {/* Grand Impact KPI Trio (Full Width on Desktop) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                {/* 1. Pain: Estimated Annual Leakage */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-50 to-rose-100/50 border-2 border-rose-300 space-y-2 text-center relative overflow-hidden shadow-xs flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <Badge className="bg-rose-100 text-rose-800 border-rose-300 font-bold text-xs mx-auto flex items-center gap-1 w-fit">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      <span>الفاقد السنوي غير المحتسب (The Hidden Leakage)</span>
                    </Badge>
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-rose-700 tracking-tight">
                      {calculation.estimatedLeakage.toLocaleString()}{" "}
                      <span className="text-base sm:text-lg font-sans font-bold">ريال/سنة</span>
                    </div>
                  </div>
                  <p className="text-xs text-rose-900 leading-relaxed font-medium pt-2 border-t border-rose-200/80">
                    تسرب الكاش، فاقد المستودعات، تكرار أوامر الشراء، والغرامات النظامية وفق معايير جمعية فاحصي الاحتيال المعتمدين الدولية (ACFE).
                  </p>
                </div>

                {/* 2. Gain: Recoverable Cash Flow */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/60 border-2 border-emerald-400 space-y-2 text-center relative overflow-hidden shadow-xs flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 font-bold text-xs mx-auto flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>الوفر المالي القابل للاسترداد فوراً (Recovered Cash)</span>
                    </Badge>
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-emerald-700 tracking-tight">
                      {calculation.recoveredAmount.toLocaleString()}{" "}
                      <span className="text-base sm:text-lg font-sans font-bold">ريال محمي</span>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed font-medium pt-2 border-t border-emerald-200/80">
                    النقد الصافي المعاد توجيهه لأرباح منشأتكم بمجرد اعتماد مصفوفة تفويض الصلاحيات (DOA) وإجراءات الرقابة الداخلية (SOPs).
                  </p>
                </div>

                {/* 3. Multiplier: Net ROI */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-100/60 border-2 border-amber-400 space-y-2 text-center relative overflow-hidden shadow-xs flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <Badge className="bg-amber-100 text-amber-900 border-amber-300 font-bold text-xs mx-auto flex items-center gap-1 w-fit">
                      <TrendingUp className="w-3.5 h-3.5 text-amber-700" />
                      <span>مضاعف العائد الاستثماري (Advisory ROI)</span>
                    </Badge>
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-amber-800 tracking-tight">
                      {calculation.netRoiMultiplier}x{" "}
                      <span className="text-base sm:text-lg font-sans font-bold">أضعاف التكلفة</span>
                    </div>
                  </div>
                  <p className="text-xs text-amber-950 leading-relaxed font-medium pt-2 border-t border-amber-200/80">
                    كل ريال يُدفع في الاستشارة الرقابية يعود مكانه للمنشأة <strong>{calculation.netRoiMultiplier} ريال</strong> فاقد تم إغلاق ثغراته بالكامل.
                  </p>
                </div>
              </div>

              {/* Detailed 4-Pillar Breakdown (Taking Full Screen Width) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-black text-slate-800 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-600" />
                    <span>توزيع نزيف الفاقد حسب مسارات التشغيل الميداني لمنشأتكم:</span>
                  </h4>
                  <span className="text-[11px] text-slate-500 font-mono">بناءً على معايير IIA GIAS 2024</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5 text-right shadow-2xs">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>1. فاقد المشتريات والتعاقدات (30%)</span>
                      <span className="font-mono font-black text-rose-600">{calculation.procurementLeakage.toLocaleString()} ر.س</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: "30%" }} />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      تكرار الفواتير، الشراء دون مقارنة عروض أسعار، وغياب المطابقة الثلاثية (PO - Delivery - Invoice).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5 text-right shadow-2xs">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>2. عجز الكاش ونقاط البيع (25%)</span>
                      <span className="font-mono font-black text-amber-600">{calculation.posCashLeakage.toLocaleString()} ر.س</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: "25%" }} />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      فروقات صناديق الصندوق اليومية، تأخر مطابقة تطبيقات التوصيل، وتسرب المقبوضات النقدية.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5 text-right shadow-2xs">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>3. ركود وتلف المخزون (25%)</span>
                      <span className="font-mono font-black text-sky-600">{calculation.inventoryLeakage.toLocaleString()} ر.س</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-sky-500 h-1.5 rounded-full" style={{ width: "25%" }} />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      تراكم أصناف راكدة، غياب حدود إعادة الطلب، وتجاوز نسب الهدر المعياري للخامات والمواد.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5 text-right shadow-2xs">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>4. مخاطر الغرامات النظامية (20%)</span>
                      <span className="font-mono font-black text-purple-600">{calculation.complianceFines.toLocaleString()} ر.س</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: "20%" }} />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      غرامات هيئة الزكاة والضريبة، مخالفات نظام الشركات، والمسؤولية القانونية لمجلس الإدارة.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Action Ribbon */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-3 shadow-md">
                <div className="space-y-1 text-right">
                  <h4 className="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
                    <span>هل تريد إيقاف هذا النزيف وتحويله لأرباح صافية في خزينة منشأتك؟</span>
                  </h4>
                  <p className="text-xs text-slate-300">
                    احصل على جلسة تشخيص أولية 30 دقيقة لحصر الفجوات وتحديد العائد الدقيق لشركتكم مع المستشار الرئيسي.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب استشارة لوقف نزيف التكاليف والفاقد الرقابي")}
                    className="w-full md:w-auto bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm h-10 px-6 rounded-xl cursor-pointer shadow-md"
                  >
                    <span>احجز جلسة تدقيق النزيف المالي</span>
                    <ArrowLeft className="w-4 h-4 mr-1.5" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================================= */}
          {/* TAB 2: EXPANSIVE BEFORE VS AFTER TRANSFORMATION MATRIX                  */}
          {/* ======================================================================= */}
          {activeTab === "beforeAfter" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/[0.08] via-emerald-50/[0.5] to-teal-50/[0.3] border-2 border-emerald-300/90 shadow-md animate-in fade-in duration-200">
              {/* Track Switcher */}
              <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl text-xs sm:text-sm">
                {[
                  { id: "sme", label: "مسار 1: منشآت تجارية وصغيرة وتشغيلية (SMEs)", icon: Building2 },
                  { id: "governance", label: "مسار 2: شركات عائلية ومجالس إدارة وحوكمة", icon: Briefcase },
                  { id: "audit", label: "مسار 3: منظومة المراجعة الداخلية ولجان التدقيق", icon: ShieldCheck }
                ].map((trk) => {
                  const Icon = trk.icon;
                  return (
                    <button
                      key={trk.id}
                      type="button"
                      onClick={() => setBeforeAfterTrack(trk.id as any)}
                      className={cn(
                        "flex-1 py-2 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-center",
                        beforeAfterTrack === trk.id
                          ? "bg-white text-slate-950 font-black shadow-sm border border-slate-200/80"
                          : "text-slate-600 hover:text-slate-900"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{trk.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Massive Side-by-Side Comparison (Takes Full Width) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* BEFORE (Left/Right Column - Pain) */}
                <div className="p-5 rounded-2xl bg-rose-50/70 border-2 border-rose-300 space-y-4 text-right flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-rose-200 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
                          <XCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-black text-base text-rose-950">واقع المنشأة (قبل التدخل الاستشاري)</h4>
                          <span className="text-xs text-rose-800">فوضى تشغيلية، استنزاف مستمر للسيولة، ومخاطر عالية</span>
                        </div>
                      </div>
                      <Badge className="bg-rose-100 text-rose-800 border-rose-300 font-bold text-xs">
                        نزيف وتكلفة متصاعدة
                      </Badge>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                      {beforeAfterTrack === "sme" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ أسر المالك في التشغيل اليومي:</strong>
                            <p className="text-slate-700 leading-relaxed">توقف العمل تماماً وعجز الموظفين عن اتخاذ أي قرار في حال غياب صاحب المنشأة أو سفره.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تسرب الكاش ونقاط البيع:</strong>
                            <p className="text-slate-700 leading-relaxed">عجز دائم في صناديق الكاشير وتأخر تسويات تطبيقات التوصيل الإلكتروني دون مطابقة بنكية يومية.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ هدر المستودعات والخامات:</strong>
                            <p className="text-slate-700 leading-relaxed">شراء عشوائي بدون حدود طلب دنيا وقصوى، وتراكم مخزون راكد وتلف مواد باهظة التكلفة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تعثر التحصيل وتآكل السيولة:</strong>
                            <p className="text-slate-700 leading-relaxed">غياب أعمار الديون وعدم وضوح الذمم المدينة وتأخر العملاء في السداد لأشهر طويلة.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "governance" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تداخل الصلاحيات وغياب مصفوفة DOA:</strong>
                            <p className="text-slate-700 leading-relaxed">اتخاذ قرارات مالية كبرى والتزامات تعاقدية بدون تفويض رسمي معتمد من مجلس الإدارة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ خلافات التعاقب ونزاعات الشركاء:</strong>
                            <p className="text-slate-700 leading-relaxed">تضارب مصالح الشركاء والأبناء حول إدارة العمل التنفيذي وتوزيع الأرباح والسيولة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ خطر المسؤولية القانونية والجزائية:</strong>
                            <p className="text-slate-700 leading-relaxed">مخالفة لوائح نظام الشركات الجديد 1444هـ وتعرض أعضاء المجلس والإدارة التنفيذية للمساءلة.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "audit" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ مراجعة تقليدية شكلية متأخرة:</strong>
                            <p className="text-slate-700 leading-relaxed">مراجعة مستندية بعد وقوع الفأس في الرأس، لا تكشف الاحتيال ولا تقي من الأزمات.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200 space-y-1">
                            <strong className="text-rose-900 block font-black">✕ تقارير مكدسة بدون أثر تنفيذي:</strong>
                            <p className="text-slate-700 leading-relaxed">ملاحظات مكررة لا تنفذها الإدارات التنفيذية وتضيع جهود المراجعين دون أي عائد استثماري.</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-rose-100/80 text-rose-950 text-xs font-bold flex items-center justify-between">
                    <span>⚠️ النتيجة: خسائر مالية تراكمية وخطر تعثر المنشأة نظامياً.</span>
                  </div>
                </div>

                {/* AFTER (Right/Left Column - Solution) */}
                <div className="p-5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-400 space-y-4 text-right shadow-xs flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-black text-base text-emerald-950">منظومة المنشأة (بعد الاعتماد المؤسسي)</h4>
                          <span className="text-xs text-emerald-800">حصانة رقابية، تشغيل ذاتي، وراحة بال تامة</span>
                        </div>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 font-bold text-xs">
                        انضباط ووفورات مستدامة
                      </Badge>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                      {beforeAfterTrack === "sme" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ تحرير كامل لوقت المالك:</strong>
                            <p className="text-slate-700 leading-relaxed">هيكل تنظيمي وأدلة إجراءات (SOPs) تجعل العمل يدور وينتج بنجاح كامل حتى في حال غيابك التام.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ إغلاق كامل لثغرات الكاش:</strong>
                            <p className="text-slate-700 leading-relaxed">مطابقة بنكية يومية آلية مع نقاط البيع وتطبيقات التوصيل وإلغاء أي عجز أو فاقد غير مبرر.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ ضبط استهلاك الخامات والمخازن:</strong>
                            <p className="text-slate-700 leading-relaxed">نسب هدر قياسية، مستودعات رقمية، وتوفير فوري من 15% إلى 25% من تكاليف المواد والمشتريات.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ دورة تحصيل صارمة وسيولة مستقرة:</strong>
                            <p className="text-slate-700 leading-relaxed">حدود ائتمان مدروسة وجدولة استحقاقات تضمن سيولة نقدية قوية بدون ديون معدومة.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "governance" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ لائحة تفويض صلاحيات (DOA) محكمة:</strong>
                            <p className="text-slate-700 leading-relaxed">سقوف مالية وإدارية واضحة لكل مستوى إداري تحمي أموال الشركة وتسرّع وتيرة الإنجاز.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ ميثاق عائلي ملزم لحفظ الأجيال:</strong>
                            <p className="text-slate-700 leading-relaxed">حوكمة انتقال الأجيال وفصل الملكية عن الإدارة وضمان استدامة الكيان لسنوات قادمة.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ امتثال وحماية قانونية 100%:</strong>
                            <p className="text-slate-700 leading-relaxed">حماية كاملة لأعضاء مجلس الإدارة والإدارة التنفيذية أمام الجهات القضائية والرقابية.</p>
                          </div>
                        </>
                      )}

                      {beforeAfterTrack === "audit" && (
                        <>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ مراجعة استباقية مبنية على المخاطر:</strong>
                            <p className="text-slate-700 leading-relaxed">شراكة استراتيجية مع الإدارة وفق معايير المراجعة الدولية الحديثة IIA GIAS 2024.</p>
                          </div>
                          <div className="p-3 rounded-xl bg-white/90 border border-emerald-200 space-y-1">
                            <strong className="text-emerald-900 block font-black">✓ مصفوفة متابعة ومؤشرات أثر تنفيذية:</strong>
                            <p className="text-slate-700 leading-relaxed">تتبع تنفيذ التوصيات وإثبات العائد الاستثماري أمام لجنة المراجعة ومجلس الإدارة بوضوح.</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-100/90 text-emerald-950 text-xs font-bold flex items-center justify-between">
                    <span>🛡️ النتيجة: استقرار مؤسسي وراحة بال وأرباح محمية في خزينتكم.</span>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Metric Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-emerald-600">+65%</div>
                  <span className="text-slate-600 font-bold">وفر وقت المالك والإدارة</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-emerald-600">-85%</div>
                  <span className="text-slate-600 font-bold">انخفاض عجز وتسرب الكاش</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-emerald-600">100%</div>
                  <span className="text-slate-600 font-bold">جاهزية الامتثال النظامي</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black font-mono text-amber-600">60-90 يوم</div>
                  <span className="text-slate-600 font-bold">متوسط استرداد التكلفة</span>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-bold flex flex-col sm:flex-row items-center justify-between gap-3">
                <span>💡 كل يوم تأخير في ضبط المنظومة يكلف منشأتكم أموالاً مسربة ومخاطر تشغيلية يمكن تفاديها فوراً.</span>
                <Button
                  type="button"
                  onClick={() => handleBook("طلب جلسة تحول مؤسسي وبناء مصفوفة الصلاحيات")}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-xs h-9 px-5 shrink-0"
                >
                  ابدأ رحلة التحول المؤسسي الآن
                </Button>
              </div>
            </div>
          )}

          {/* ======================================================================= */}
          {/* TAB 3: EXPANSIVE LIVE EXECUTIVE DELIVERABLES PREVIEW (BLUE THEME)       */}
          {/* ======================================================================= */}
          {activeTab === "deliverablePreview" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-500/[0.08] via-sky-50/[0.6] to-blue-50/[0.3] border-2 border-blue-400 shadow-md animate-in fade-in duration-200">
              {/* Deliverable Selectors */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-black text-blue-950 shrink-0">اختر نوع الوثيقة الاستشارية:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { id: "doa", label: "مصفوفة تفويض الصلاحيات (DOA Matrix)" },
                    { id: "risk", label: "سجل المخاطر المؤسسي (Risk Register)" },
                    { id: "sop", label: "أدلة الإجراءات القياسية (SOPs)" },
                    { id: "charter", label: "ميثاق لجنة المراجعة (Audit Charter)" }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedDeliverable(item.id as any)}
                      className={cn(
                        "px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer",
                        selectedDeliverable === item.id
                          ? "bg-blue-600 text-white border-blue-600 shadow-md font-black ring-2 ring-sky-300"
                          : "bg-white text-blue-950 border-blue-200 hover:bg-blue-50"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Expansive Boardroom Document Viewer (Full Width - Styled in Exact Rich Blue) */}
              <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#061C3D] via-[#0B2E5C] to-[#04142B] text-white border-2 border-blue-400 shadow-2xl space-y-4 font-mono text-xs sm:text-sm">
                {/* Document Top Bar */}
                <div className="flex items-center justify-between border-b border-blue-400/30 pb-3 font-sans flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-sky-400 animate-pulse" />
                    <span className="w-3 h-3 rounded-full bg-blue-400" />
                    <span className="w-3 h-3 rounded-full bg-indigo-400" />
                    <span className="text-sky-100 text-xs sm:text-sm font-black mr-2">
                      معاينة حية للمخرج الاستشاري المعتمد — نموذج رسمي مطابق لنسخة تسليم منشأتكم
                    </span>
                  </div>
                  <Badge className="bg-sky-500/25 text-sky-200 border-sky-400/50 text-xs font-mono font-bold">
                    معتمد ومطابق للمعايير الدولية
                  </Badge>
                </div>

                {/* Document 1: DOA Matrix */}
                {selectedDeliverable === "doa" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80 font-sans">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">مصفوفة تفويض الصلاحيات المالية والإدارية (DOA)</h4>
                      <span className="text-xs text-sky-200/80 font-mono">DOCUMENT REF: KHUTTA-GOV-DOA-2025 • معتمدة لمجلس الإدارة</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-right font-sans text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-blue-400/40 text-sky-200 font-bold bg-blue-950/70">
                            <th className="p-2 sm:p-2.5">البند المالي / الإداري</th>
                            <th className="p-2 sm:p-2.5">المدير المباشر</th>
                            <th className="p-2 sm:p-2.5">الرئيس التنفيذي (CEO)</th>
                            <th className="p-2 sm:p-2.5">مجلس الإدارة (Board)</th>
                            <th className="p-2 sm:p-2.5">الضابط الرقابي الإلزامي</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-800/40 text-slate-100">
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-sky-200">أوامر الشراء والتعميد</td>
                            <td className="p-2 sm:p-2.5 text-cyan-300 font-mono">حتى 25,000 ريال</td>
                            <td className="p-2 sm:p-2.5 text-sky-300 font-mono">حتى 250,000 ريال</td>
                            <td className="p-2 sm:p-2.5 text-blue-200 font-mono">ما زاد عن ذلك</td>
                            <td className="p-2 sm:p-2.5 text-sky-100/90 text-xs">مطابقة 3 عروض أسعار رسمية</td>
                          </tr>
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-sky-200">توقيع الشيكات والتحويلات</td>
                            <td className="p-2 sm:p-2.5 text-slate-400">غير مفوض مطلقاً</td>
                            <td className="p-2 sm:p-2.5 text-sky-300 font-mono">توقيع (أ) مشترك حتى 500K</td>
                            <td className="p-2 sm:p-2.5 text-blue-200">تفويض مصرفي بقرار مجلس</td>
                            <td className="p-2 sm:p-2.5 text-sky-100/90 text-xs">توقيع مشترك مزدوج إلزامي</td>
                          </tr>
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-sky-200">تعيين الوظائف القيادية</td>
                            <td className="p-2 sm:p-2.5 text-slate-400">توصية ومقابلة فقط</td>
                            <td className="p-2 sm:p-2.5 text-sky-300">اعتماد كادر الإدارات</td>
                            <td className="p-2 sm:p-2.5 text-blue-200">اعتماد الإدارة العليا والمراجع</td>
                            <td className="p-2 sm:p-2.5 text-sky-100/90 text-xs">فحص تضارب المصالح المسبق</td>
                          </tr>
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-sky-200">شطب الديون المعدومة</td>
                            <td className="p-2 sm:p-2.5 text-slate-400">غير مفوض</td>
                            <td className="p-2 sm:p-2.5 text-slate-400">توصية للمجلس مع تقرير</td>
                            <td className="p-2 sm:p-2.5 text-blue-200">صلاحية حصرية لمجلس الإدارة</td>
                            <td className="p-2 sm:p-2.5 text-sky-100/90 text-xs">استنفاد الإجراءات القانونية</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Document 2: Risk Register */}
                {selectedDeliverable === "risk" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80 font-sans">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">سجل المخاطر المؤسسية الشامل (ERM Risk Register)</h4>
                      <span className="text-xs text-sky-200/80 font-mono">FRAMEWORK: ISO 31000 & COSO 2013 • تقييم المخاطر الكامنة والمتبقية</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-right font-sans text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-blue-400/40 text-sky-200 font-bold bg-blue-950/70">
                            <th className="p-2 sm:p-2.5">الخطر المؤسسي</th>
                            <th className="p-2 sm:p-2.5">الاحتمالية والأثر</th>
                            <th className="p-2 sm:p-2.5">الضابط الرقابي المعتمد</th>
                            <th className="p-2 sm:p-2.5">مسؤول المعالجة (Owner)</th>
                            <th className="p-2 sm:p-2.5">الخطر المتبقي</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-800/40 text-slate-100">
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-cyan-200">تسرب السيولة النقدية ونقاط البيع</td>
                            <td className="p-2 sm:p-2.5 text-rose-300 font-bold font-mono">عالي جداً (16)</td>
                            <td className="p-2 sm:p-2.5 text-sky-200">فصل مهام التحصيل والإيداع ومطابقة آلية</td>
                            <td className="p-2 sm:p-2.5 text-slate-200">المدير المالي (CFO)</td>
                            <td className="p-2 sm:p-2.5 text-emerald-300 font-mono">منخفض (4)</td>
                          </tr>
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-cyan-200">تعطل وتأخر سلاسل الإمداد</td>
                            <td className="p-2 sm:p-2.5 text-amber-300 font-bold font-mono">متوسط (9)</td>
                            <td className="p-2 sm:p-2.5 text-sky-200">تعدد الموردين المعتمدين وعقود SLA صارمة</td>
                            <td className="p-2 sm:p-2.5 text-slate-200">مدير المشتريات</td>
                            <td className="p-2 sm:p-2.5 text-emerald-300 font-mono">منخفض (3)</td>
                          </tr>
                          <tr>
                            <td className="p-2 sm:p-2.5 font-bold text-cyan-200">مخالفة نظام الشركات وغرامات الزكاة</td>
                            <td className="p-2 sm:p-2.5 text-rose-300 font-bold font-mono">عالي (12)</td>
                            <td className="p-2 sm:p-2.5 text-sky-200">فحص دوري للامتثال وإيداع القوائم المعتمدة</td>
                            <td className="p-2 sm:p-2.5 text-slate-200">مسؤول الالتزام القانوني</td>
                            <td className="p-2 sm:p-2.5 text-emerald-300 font-mono">مسيطر عليه (2)</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Document 3: SOP */}
                {selectedDeliverable === "sop" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80 font-sans">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">دليل إجراءات العمل القياسية (SOP - دورة المبيعات والتحصيل)</h4>
                      <span className="text-xs text-sky-200/80 font-mono">PROCEDURE CODE: SOP-SALES-004 • إصدار معتمد ومحدث</span>
                    </div>

                    <div className="space-y-2 font-sans text-xs sm:text-sm text-slate-100">
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 1: استلام وتدقيق أمر البيع</strong>
                        <p className="text-sky-100/90">فحص حد الائتمان وسجل سداد العميل في النظام المحاسبي قبل تأكيد التعميد ومنع البيع الآجل لأي عميل متأخر لأكثر من 30 يوماً.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 2: الصرف المخزني وإشعار الاستلام</strong>
                        <p className="text-sky-100/90">حجز البضاعة برقم تسلسلي، وطباعة إذن صرف موقع من أمين المستودع مع سند استلام رسمي موقع من ممثل العميل.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 3: إصدار الفاتورة الضريبية ZATCA</strong>
                        <p className="text-sky-100/90">ربط مباشر مع منصة فاتورة لهيئة الزكاة والضريبة والجمارك وتوليد رمز QR المشفر وإرسالها إلكترونياً للعميل فوراً.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• خطوة 4: المتابعة والتحصيل البنكي</strong>
                        <p className="text-sky-100/90">إشعار آلي قبل تاريخ الاستحقاق بـ 5 أيام، ومطابقة التحويل في الحساب البنكي وإقفال الذمة دون أي تدخل يدوي.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Document 4: Audit Committee Charter */}
                {selectedDeliverable === "charter" && (
                  <div className="space-y-3 text-right">
                    <div className="text-center pb-2 border-b border-blue-800/80 font-sans">
                      <h4 className="text-base sm:text-lg font-black text-sky-300">ميثاق لجنة المراجعة الداخلية (Audit Committee Charter)</h4>
                      <span className="text-xs text-sky-200/80 font-mono">GOVERNANCE STANDARD: IIA GIAS 2024 & CMA REGULATIONS</span>
                    </div>

                    <div className="space-y-2 font-sans text-xs sm:text-sm text-slate-100">
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• المادة 1: التبعية والاستقلالية التنظيمية</strong>
                        <p className="text-sky-100/90">تتبع إدارة المراجعة الداخلية وظيفياً للجنة المراجعة مباشرة، وإدارياً للرئيس التنفيذي، وتتمتع بحرية كاملة للوصول إلى كافة السجلات والأصول والكوادر دون قيد.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• المادة 2: خطة المراجعة المبنية على المخاطر</strong>
                        <p className="text-sky-100/90">يقدم مدير المراجعة الداخلية خطة سنوية مرنة مبنية على تقييم المخاطر وتعتمد رسمياً من لجنة المراجعة مع تقرير دوري فصلي عن نتائج الفحص ومتابعة التوصيات.</p>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-600/40 space-y-1">
                        <strong className="text-sky-300 block font-bold">• المادة 3: سرية البيانات وحماية الإبلاغ عن المخالفات (Whistleblowing)</strong>
                        <p className="text-sky-100/90">تلتزم اللجنة بحماية سرية التحقيقات والشكاوى وتوفير قناة مستقلة ومحمية للإبلاغ عن أي شبهات فساد أو احتيال مالي داخل المنشأة.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Delivery Format & Booking Guarantee Bar (Blue Theme) */}
              <div className="p-4 rounded-2xl bg-blue-100/90 border-2 border-blue-300 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="space-y-1 text-right">
                  <span className="font-black text-blue-950 block flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-blue-700" />
                    <span>ضمان الجودة والصيغ المسلمة لمنشأتكم:</span>
                  </span>
                  <p className="text-blue-900 text-xs font-medium">
                    تُسلم كافة المخرجات بصيغ مفتوحة قابلة للتعديل والتطوير (Word, Excel) بالإضافة إلى نسخة رسمية موقعة ومختومة (PDF) مع جلسة تدريب للكوادر.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={() => handleBook("طلب مخرجات استشارية معتمدة لمنشأتي")}
                  className="bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white font-black text-xs sm:text-sm rounded-xl h-10 px-6 shrink-0 shadow-md"
                >
                  طلب تفويض بمخرجات مماثلة
                </Button>
              </div>
            </div>
          )}

          {/* ======================================================================= */}
          {/* TAB 4: EXPANSIVE VIP FAST-TRACK & ZERO-RISK DISCOVERY                   */}
          {/* ======================================================================= */}
          {activeTab === "vipFastTrack" && (
            <div className="space-y-4 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-purple-500/[0.08] via-purple-50/[0.5] to-indigo-50/[0.3] border-2 border-purple-300/90 shadow-md animate-in fade-in duration-200 text-xs sm:text-sm">
              {/* VIP Grand Banner */}
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-indigo-950 to-slate-950 text-white space-y-2 text-right border-2 border-purple-400/40 shadow-xl">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <Badge className="bg-purple-500 text-white font-black text-xs px-3 py-1 rounded-xl shadow-xs">
                    مسار القيادات وأصحاب المنشآت VIP
                  </Badge>
                  <span className="text-xs text-purple-200 font-mono">ZERO-RISK DISCOVERY PROTOCOL</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black text-white">
                  جلسة تشخيص أولى غير ملزمة لمدة 30 دقيقة (Zero-Risk Discovery)
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed max-w-4xl">
                  نحن لا نطلب منك توقيع أي عقد أو دفع أي التزام مالي قبل أن نتأكد سوياً من جدوى الاستشارة وحجم القيمة المضافة المحققة لمنشأتكم. استكشف أولوياتك الرقابية وخطة العمل المناسبة مع المستشار الرئيسي مجاناً.
                </p>
              </div>

              {/* 3 Executive VIP Action Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {/* Option 1: Schedule 30-min Virtual Session */}
                <div className="p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-purple-400 hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-200 shadow-2xs">
                      <CalendarCheck className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-base text-slate-900">1. جلسة زووم / تيمز استكشافية</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      مناقشة التحديات التشغيلية والرقابية مع المستشار الرئيسي وتحديد نطاق التدخل المناسب بدون أي التزام مسبق.
                    </p>
                    <div className="text-[11px] font-bold text-purple-700 bg-purple-50 p-2 rounded-lg">
                      ⏱ المدة: 30 دقيقة • استشارة قيادية سرية
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("حجز جلسة تشخيص أولى 30 دقيقة مع المستشار الرئيسي")}
                    className="w-full bg-purple-700 hover:bg-purple-800 text-white font-black text-xs sm:text-sm rounded-xl h-10 shadow-sm"
                  >
                    تأكيد حجز الجلسة المجانية
                  </Button>
                </div>

                {/* Option 2: VIP WhatsApp Direct */}
                <div className="p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/40 hover:border-emerald-500 hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center border border-emerald-300 shadow-2xs">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-base text-emerald-950">2. محادثة تنفيذية فورية عبر الواتساب</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      لأصحاب الأعمال والمدراء الذين يفضلون التواصل السريع والمباشر ومناقشة النقاط الحرجة تحت حماية اتفاقية سرية (NDA).
                    </p>
                    <div className="text-[11px] font-bold text-emerald-800 bg-emerald-100/80 p-2 rounded-lg">
                      ⚡ رد فوري خلال ساعات العمل • تواصل مباشر
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب تواصل واتساب تنفيذي مباشر")}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm rounded-xl h-10 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>محادثة المستشار عبر واتساب</span>
                  </Button>
                </div>

                {/* Option 3: Initial Desk Review Request */}
                <div className="p-5 rounded-2xl border-2 border-sky-300 bg-sky-50/40 hover:border-sky-500 hover:shadow-md transition-all space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center border border-sky-300 shadow-2xs">
                      <FileText className="w-5 h-5" />
                    </div>
                    <h4 className="font-black text-base text-sky-950">3. طلب مراجعة مستندية سريعة (Desk Review)</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      إرسال الهيكل التنظيمي أو اللائحة الحالية لمنشأتكم للحصول على فحص مبدئي للثغرات قبل توقيع أي عقد.
                    </p>
                    <div className="text-[11px] font-bold text-sky-800 bg-sky-100/80 p-2 rounded-lg">
                      🔒 حماية كاملة للمستندات • فحص مهني موثق
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => handleBook("طلب فحص مكتبي أولي لمستندات المنشأة")}
                    className="w-full bg-sky-600 hover:bg-sky-700 text-white font-black text-xs sm:text-sm rounded-xl h-10 shadow-sm"
                  >
                    طلب فحص الفجوات الأولي
                  </Button>
                </div>
              </div>

              {/* Regulatory & Institutional Shields Grid */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <span className="text-xs sm:text-sm font-black text-slate-800 block">
                  حصانة نظامية واعتماد استشاري رسمي معتمد:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs font-bold text-slate-700">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>نظام الشركات السعودي 1444هـ</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>معايير IIA GIAS 2024 الدولية</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>لوائح هيئة السوق المالية (CMA)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2 shadow-2xs">
                    <Lock className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>اتفاقية عدم إفصاح (NDA) ملزمة</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* 4. FOOTER - Clean Navigation Controls & Dismiss                           */}
        {/* ========================================================================= */}
        <div className="border-t border-slate-200/80 pt-3 flex items-center justify-between flex-wrap gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>خطة تفويض استشارية مخصصة • استجابة قيادية سريعة</span>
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
              onClick={() => handleBook("حجز استشارة شاملة من مختبر القيمة والأثر")}
              className="bg-[#06152B] hover:bg-slate-900 text-white font-black text-xs sm:text-sm h-9 px-5 rounded-xl shadow-md"
            >
              <span>حجز استشارة قيادية الآن</span>
              <ChevronLeft className="w-4 h-4 mr-1" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
