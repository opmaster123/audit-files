// frontend/src/components/internal-audit/ConsultingServiceDecisionPage.tsx
// =========================================================================
// القالب الرسمي الموحّد لعرض الخدمات الاستشارية والتسعير واتخاذ القرار
// يُطبَّق على جميع الخدمات الـ 12 ببيانات واقعية مخصصة لكل خدمة
// عربية صافية • تبويبات ثابتة دون تحرك الشاشة • تسعير تفاعلي • عينة مخرج
// =========================================================================

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Eye,
  FileCheck2,
  Lock,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  FileText,
  ZoomIn
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type {
  ServiceDecisionProfile,
  ServiceDecisionTierId
} from "@/data/serviceDecisionTypes";
import {
  recordEstimatorInteraction,
  recordJourneyEvent
} from "@/lib/clientJourneyTracker";
import ConsultingWorkstationLightbox, {
  type WorkstationLightboxItem
} from "./ConsultingWorkstationLightbox";

export interface ConsultingServiceDecisionPageProps {
  profile: ServiceDecisionProfile;
  onRequestService: (topic: string) => void;
  onBookConsultation: (topic: string) => void;
  onRequestProposal: () => void;
  onOpenSavingsComparator: () => void;
  onOpenPackages: () => void;
  onReturnToCatalog: () => void;
}

type SizeId = "small" | "medium" | "growth";
type BranchId = "one" | "two_three" | "four_six" | "over_six";
type DeliveryModeId = "remote" | "hybrid";
type SectionTabId =
  | "definition"
  | "audience"
  | "scope"
  | "deliverables"
  | "timeline"
  | "pricing"
  | "team";

const SECTION_TABS: Array<{ id: SectionTabId; num: string; label: string }> = [
  { id: "definition", num: "1", label: "تعريف الخدمة" },
  { id: "audience", num: "2", label: "الفئة المستهدفة" },
  { id: "scope", num: "3", label: "نطاق العمل" },
  { id: "deliverables", num: "4", label: "المخرجات والعينة" },
  { id: "timeline", num: "5", label: "مدة التنفيذ" },
  { id: "pricing", num: "6", label: "الأسعار والبدائل" },
  { id: "team", num: "7", label: "الفريق والضمانات" }
];

const SIZE_OPTIONS: Array<{ id: SizeId; label: string; hint: string; factor: number }> = [
  { id: "small", label: "صغيرة", hint: "1 – 20 موظفاً", factor: 1.0 },
  { id: "medium", label: "متوسطة", hint: "21 – 50 موظفاً", factor: 1.22 },
  { id: "growth", label: "نامية", hint: "51 – 100 موظف", factor: 1.45 }
];

const BRANCH_OPTIONS: Array<{
  id: BranchId;
  label: string;
  factor: number;
  extraWeeks: number;
}> = [
  { id: "one", label: "فرع واحد", factor: 1.0, extraWeeks: 0 },
  { id: "two_three", label: "2 – 3 فروع", factor: 1.15, extraWeeks: 1 },
  { id: "four_six", label: "4 – 6 فروع", factor: 1.35, extraWeeks: 2 },
  { id: "over_six", label: "أكثر من 6 فروع", factor: 1.6, extraWeeks: 3 }
];

const DELIVERY_OPTIONS: Array<{ id: DeliveryModeId; label: string; addon: number }> = [
  { id: "remote", label: "عن بُعد بالكامل", addon: 0 },
  { id: "hybrid", label: "هجين مع زيارات ميدانية", addon: 3500 }
];

function roundToFiveHundred(value: number): number {
  return Math.max(500, Math.round(value / 500) * 500);
}

function formatSar(value: number): string {
  return `${value.toLocaleString("en-US")} ر.س`;
}

export default function ConsultingServiceDecisionPage({
  profile,
  onRequestService,
  onBookConsultation,
  onRequestProposal,
  onOpenSavingsComparator,
  onOpenPackages,
  onReturnToCatalog
}: ConsultingServiceDecisionPageProps) {
  const [activeTab, setActiveTab] = useState<SectionTabId>("definition");
  const [showAllSections, setShowAllSections] = useState<boolean>(false);
  const tabBarRef = useRef<HTMLDivElement>(null);

  const [activeSectorId, setActiveSectorId] = useState<string>(
    profile.sectorCases[0]?.id || ""
  );
  const [selectedTierId, setSelectedTierId] = useState<ServiceDecisionTierId>("full_setup");
  const [companySize, setCompanySize] = useState<SizeId>("small");
  const [branchId, setBranchId] = useState<BranchId>("one");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryModeId>("remote");
  const [isSampleOpen, setIsSampleOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<WorkstationLightboxItem | null>(null);
  const [sampleTabId, setSampleTabId] = useState<string>(
    profile.sampleTabs[0]?.id || ""
  );

  const activeSector = useMemo(
    () => profile.sectorCases.find((s) => s.id === activeSectorId) || profile.sectorCases[0],
    [profile.sectorCases, activeSectorId]
  );

  const activeSampleTab = useMemo(
    () => profile.sampleTabs.find((t) => t.id === sampleTabId) || profile.sampleTabs[0],
    [profile.sampleTabs, sampleTabId]
  );

  const selectedTier = useMemo(
    () => profile.tiers.find((t) => t.id === selectedTierId) || profile.tiers[1] || profile.tiers[0],
    [profile.tiers, selectedTierId]
  );

  const estimate = useMemo(() => {
    const sizeObj = SIZE_OPTIONS.find((s) => s.id === companySize) || SIZE_OPTIONS[0];
    const branchObj = BRANCH_OPTIONS.find((b) => b.id === branchId) || BRANCH_OPTIONS[0];
    const deliveryObj = DELIVERY_OPTIONS.find((d) => d.id === deliveryMode) || DELIVERY_OPTIONS[0];

    const hybridAddon = selectedTier.isMonthly ? Math.round(deliveryObj.addon * 0.2) : deliveryObj.addon;
    const minPrice = roundToFiveHundred(
      selectedTier.baseMin * sizeObj.factor * branchObj.factor + hybridAddon
    );
    const maxPrice = roundToFiveHundred(
      selectedTier.baseMax * sizeObj.factor * branchObj.factor + hybridAddon
    );

    const setupMin =
      selectedTier.id === "retainer"
        ? roundToFiveHundred(profile.retainerSetupBase * sizeObj.factor * branchObj.factor + deliveryObj.addon)
        : 0;

    let durationText = selectedTier.durationBase;
    if (selectedTier.id === "diagnostic") {
      durationText = branchObj.extraWeeks >= 2 ? "12 – 16 يوم عمل" : selectedTier.durationBase;
    } else if (selectedTier.id === "full_setup" && branchObj.extraWeeks > 0) {
      durationText = `${selectedTier.durationBase} (+${branchObj.extraWeeks} أسبوع للتوسع بالفروع)`;
    }

    return {
      minPrice,
      maxPrice,
      setupMin,
      durationText,
      sizeLabel: `${sizeObj.label} (${sizeObj.hint})`,
      branchLabel: branchObj.label,
      deliveryLabel: deliveryObj.label,
      rangeLabel: selectedTier.isMonthly
        ? `${formatSar(minPrice)} – ${formatSar(maxPrice)} شهرياً`
        : `${formatSar(minPrice)} – ${formatSar(maxPrice)}`
    };
  }, [selectedTier, companySize, branchId, deliveryMode, profile.retainerSetupBase]);

  const recordPricingSnapshot = (
    nextTierId: ServiceDecisionTierId,
    nextSize: SizeId,
    nextBranch: BranchId,
    nextDelivery: DeliveryModeId
  ) => {
    const tierObj = profile.tiers.find((t) => t.id === nextTierId) || selectedTier;
    const sizeObj = SIZE_OPTIONS.find((s) => s.id === nextSize) || SIZE_OPTIONS[0];
    const branchObj = BRANCH_OPTIONS.find((b) => b.id === nextBranch) || BRANCH_OPTIONS[0];
    const deliveryObj = DELIVERY_OPTIONS.find((d) => d.id === nextDelivery) || DELIVERY_OPTIONS[0];
    const hybridAddon = tierObj.isMonthly ? Math.round(deliveryObj.addon * 0.2) : deliveryObj.addon;
    const minP = roundToFiveHundred(tierObj.baseMin * sizeObj.factor * branchObj.factor + hybridAddon);
    const maxP = roundToFiveHundred(tierObj.baseMax * sizeObj.factor * branchObj.factor + hybridAddon);
    const rangeStr = tierObj.isMonthly
      ? `${formatSar(minP)} – ${formatSar(maxP)} شهرياً`
      : `${formatSar(minP)} – ${formatSar(maxP)}`;

    recordEstimatorInteraction({
      tool: "service_pricing",
      serviceTitle: profile.titleAr,
      tierLabel: tierObj.title,
      companySize: `${sizeObj.label} (${sizeObj.hint})`,
      branches: branchObj.label,
      deliveryMode: deliveryObj.label,
      estimatedRange: rangeStr
    });
  };

  const buildOrderSummaryTopic = () =>
    `${profile.titleAr} — ${selectedTier.title} | منشأة ${estimate.sizeLabel} | ${estimate.branchLabel} | ${estimate.deliveryLabel} | التقدير: ${estimate.rangeLabel}`;

  const activeTabIndex = SECTION_TABS.findIndex((t) => t.id === activeTab);
  const prevTab = activeTabIndex > 0 ? SECTION_TABS[activeTabIndex - 1] : null;
  const nextTab = activeTabIndex < SECTION_TABS.length - 1 ? SECTION_TABS[activeTabIndex + 1] : null;

  const handleSelectTab = (tabId: SectionTabId) => {
    const label = SECTION_TABS.find((t) => t.id === tabId)?.label || tabId;
    recordJourneyEvent({
      type: "tab",
      id: `${profile.serviceId}-${tabId}`,
      title: `${profile.titleAr} — ${label}`,
      category: "تبويب صفحة خدمة"
    });
    setShowAllSections(false);
    setActiveTab(tabId);
  };

  const handleOpenPricingTab = () => {
    recordJourneyEvent({
      type: "tab",
      id: `${profile.serviceId}-pricing`,
      title: `${profile.titleAr} — الأسعار والبدائل`,
      category: "تبويب صفحة خدمة"
    });
    setShowAllSections(false);
    setActiveTab("pricing");
    requestAnimationFrame(() => {
      tabBarRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const openSampleModal = () => {
    recordJourneyEvent({
      type: "cta",
      title: `معاينة عينة مخرج فعلي: ${profile.titleAr}`,
      category: "معاينة مخرج"
    });
    setSampleTabId(profile.sampleTabs[0]?.id || "");
    setIsSampleOpen(true);
  };

  return (
    <div id="service-decision-page" data-service-id={profile.serviceId} className="consulting-platform-modern space-y-4 text-right" dir="rtl">
      {/* ================================================================= */}
      {/* HERO: EXECUTIVE DECISION SUMMARY (Semantic Tokens + Visual Card)  */}
      {/* ================================================================= */}
      <section
        id="service-decision-hero"
        className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-4 sm:p-6 shadow-sm space-y-4 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30"
      >
        <div className="absolute -top-16 -left-12 w-56 h-56 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-4 items-center">
          <div className="xl:col-span-7 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-black">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                <Store className="w-3.5 h-3.5" />
                <span>{profile.trackBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent text-accent-foreground border border-primary/20 text-[11px] font-bold">
                نموذج عرض الخدمة والتسعير الواضح
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-[26px] font-black text-foreground leading-snug">
              {profile.titleAr}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-muted-foreground leading-[1.8]">
              {profile.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                type="button"
                onClick={handleOpenPricingTab}
                className="h-10 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs sm:text-sm cursor-pointer gap-1.5 shadow-sm"
              >
                <Calculator className="w-4 h-4" />
                <span>قدّر تكلفتك الآن</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                id="open-service-sample-btn-hero"
                onClick={openSampleModal}
                className="h-10 px-4 rounded-xl border-border bg-secondary/80 hover:bg-secondary text-foreground font-black text-xs sm:text-sm cursor-pointer gap-1.5"
              >
                <Eye className="w-4 h-4 text-primary" />
                <span>معاينة عينة مخرج فعلي</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  recordPricingSnapshot(selectedTierId, companySize, branchId, deliveryMode);
                  onBookConsultation(buildOrderSummaryTopic());
                }}
                className="h-10 px-4 rounded-xl border-border bg-card hover:bg-secondary text-foreground font-bold text-xs cursor-pointer gap-1.5"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-primary" />
                <span>احجز استشارة تشخيصية</span>
              </Button>
            </div>
          </div>

          <div className="xl:col-span-5">
            <button
              type="button"
              onClick={() =>
                setLightboxItem({
                  imageSrc: "/images/audit-map/khutta-hero-desk.webp",
                  title: profile.titleAr,
                  subtitle: profile.heroSubtitle,
                  badgeLabel: profile.trackBadge,
                  environmentDescription: profile.heroSubtitle,
                  objectives: [
                    `المدة التقديرية: ${profile.heroDurationLine1}`,
                    `النطاق السعري الاسترشادي: ${profile.heroPriceLine1}`
                  ],
                  deliverables: (profile.sampleTabs || []).map((t) => t.label).slice(0, 5),
                  ctaLabel: "قدّر تكلفتك الآن",
                  onCtaClick: handleOpenPricingTab
                })
              }
              className="group relative block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-border shadow-md cursor-pointer text-right bg-muted"
            >
              <img
                src="/images/audit-map/khutta-hero-desk.webp"
                alt={profile.titleAr}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute top-2.5 left-2.5 w-8 h-8 rounded-xl bg-card/90 text-foreground border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <ZoomIn className="w-4 h-4" />
              </span>
              <div className="absolute bottom-0 inset-x-0 p-3.5 text-primary-foreground space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/90 text-primary-foreground text-[10px] font-black">
                  معاينة بيئة العمل والمخرجات
                </span>
                <p className="text-xs font-bold text-primary-foreground/95 line-clamp-1">
                  {profile.heroPriceLine1} • {profile.heroDurationLine1}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* 4 Instant Decision Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-white/95 border border-emerald-200 space-y-1">
            <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
              <Coins className="w-3.5 h-3.5" />
              <span>النطاق السعري الاسترشادي</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">{profile.heroPriceLine1}</p>
            <p className="text-[11px] font-semibold text-slate-600">{profile.heroPriceLine2}</p>
          </div>

          <div className="p-3 rounded-xl bg-white/95 border border-sky-200 space-y-1">
            <span className="text-[11px] font-bold text-sky-800 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>المدة التقديرية</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">{profile.heroDurationLine1}</p>
            <p className="text-[11px] font-semibold text-slate-600">{profile.heroDurationLine2}</p>
          </div>

          <div className="p-3 rounded-xl bg-white/95 border border-violet-200 space-y-1">
            <span className="text-[11px] font-bold text-violet-800 flex items-center gap-1">
              <PackageCheck className="w-3.5 h-3.5" />
              <span>المخرجات الفعلية</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">{profile.heroDeliverablesLine1}</p>
            <p className="text-[11px] font-semibold text-slate-600">{profile.heroDeliverablesLine2}</p>
          </div>

          <div className="p-3 rounded-xl bg-white/95 border border-amber-200 space-y-1">
            <span className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" />
              <span>القيادة والتنفيذ</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">إشراف أ. أحمد نصر</p>
            <p className="text-[11px] font-semibold text-slate-600">وفريق استشاري متخصص</p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STICKY ZERO-SCROLL SECTION TABS BAR (with highlighted Pricing #6) */}
      {/* ================================================================= */}
      <div
        id="service-section-tabs-bar"
        ref={tabBarRef}
        role="tablist"
        aria-label="أقسام تفاصيل الخدمة"
        className="sticky top-2 z-30 rounded-2xl border border-sky-200/90 bg-white/95 backdrop-blur-md p-2 shadow-sm flex items-center justify-between gap-2 flex-wrap"
      >
        <div className="flex flex-wrap items-center gap-1.5 flex-1">
          {SECTION_TABS.map((tab) => {
            const isActive = !showAllSections && activeTab === tab.id;
            const isPricing = tab.id === "pricing";
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                data-service-tab={tab.id}
                aria-selected={isActive}
                onClick={() => handleSelectTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                  isPricing
                    ? isActive
                      ? "bg-emerald-100 text-emerald-950 border-emerald-500 shadow-2xs ring-1 ring-emerald-200"
                      : "bg-emerald-50/90 text-emerald-900 border-emerald-300 hover:bg-emerald-100/80 hover:border-emerald-400"
                    : isActive
                      ? "bg-sky-100 text-sky-950 border-sky-400 shadow-2xs"
                      : "bg-slate-50/80 text-slate-700 border-slate-200 hover:bg-sky-50/60 hover:border-sky-300"
                )}
              >
                <span
                  className={cn(
                    "w-5 h-5 rounded-md text-[10.5px] font-mono font-black flex items-center justify-center shrink-0",
                    isPricing
                      ? isActive
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-emerald-800 border border-emerald-300"
                      : isActive
                        ? "bg-sky-600 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                  )}
                >
                  {tab.num}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          id="service-toggle-show-all-btn"
          onClick={() => setShowAllSections((prev) => !prev)}
          className={cn(
            "px-3 py-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer shrink-0",
            showAllSections
              ? "bg-emerald-100 text-emerald-950 border-emerald-400"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
          )}
        >
          {showAllSections ? "عرض بالتبويبات" : "عرض الكل"}
        </button>
      </div>

      {/* 1. SERVICE DEFINITION */}
      {(showAllSections || activeTab === "definition") && (
        <section
          id="service-definition-section"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-150"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-900 border border-sky-200 flex items-center justify-center text-xs font-black">1</span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">تعريف الخدمة والمشكلات التي تعالجها</h3>
              <p className="text-xs font-semibold text-slate-500">ما الذي نقدمه فعلياً بلغة واضحة بعيدة عن المصطلحات المعقدة؟</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            <div className="lg:col-span-5 p-4 rounded-2xl bg-sky-50/70 border border-sky-200/90 space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                <h4 className="text-sm font-black text-sky-950">ما هي هذه الخدمة؟</h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">{profile.whatIsIt}</p>
              </div>
              <div className="pt-2.5 border-t border-sky-200/70 flex items-center gap-2 text-xs font-black text-emerald-800">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{profile.whatIsItFootnote}</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {profile.corePains.map((pain, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-black text-slate-950">
                    <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                    <span>{pain.title}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">{pain.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. TARGET AUDIENCE & SECTOR CASES */}
      {(showAllSections || activeTab === "audience") && (
        <section
          id="service-audience-section"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-150"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center justify-center text-xs font-black">2</span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">الفئة المستهدفة ومدى الملاءمة لمنشأتك</h3>
              <p className="text-xs font-semibold text-slate-500">تأكد أولاً أن الخدمة تناسب حجم منشأتك ومرحلتها الحالية.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {profile.audienceFits.map((card) => (
              <div
                key={card.id}
                className={cn(
                  "p-4 rounded-2xl border space-y-2",
                  card.tone === "emerald" && "bg-emerald-50/55 border-emerald-300",
                  card.tone === "sky" && "bg-sky-50/55 border-sky-200",
                  card.tone === "amber" && "bg-amber-50/55 border-amber-200"
                )}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-sm font-black text-slate-950">{card.title}</h4>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full border text-[10.5px] font-black",
                      card.tone === "emerald" && "bg-emerald-100 text-emerald-900 border-emerald-300",
                      card.tone === "sky" && "bg-sky-100 text-sky-900 border-sky-300",
                      card.tone === "amber" && "bg-amber-100 text-amber-950 border-amber-300"
                    )}
                  >
                    {card.badge}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>{card.range}</span>
                </p>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">{card.summary}</p>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/75 border border-amber-200 flex items-start gap-2.5 text-xs">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="font-semibold text-amber-950 leading-relaxed">
              <strong className="font-black ml-1">متى لا تحتاج لهذه الخدمة؟</strong>
              {profile.whenNotNeeded}
            </p>
          </div>

          {activeSector && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-black text-slate-800 ml-1">كيف تُكيّف الخدمة حسب قطاعك؟</span>
                {profile.sectorCases.map((sec) => {
                  const active = activeSector.id === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveSectorId(sec.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                        active
                          ? "bg-sky-100 text-sky-950 border-sky-400 shadow-2xs"
                          : "bg-white text-slate-700 border-slate-200 hover:border-sky-300"
                      )}
                    >
                      <span>{sec.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white border border-rose-200/80 space-y-1.5">
                  <span className="text-xs font-black text-rose-900">التحديات المتكررة</span>
                  <ul className="space-y-1">
                    {activeSector.pains.map((p, i) => (
                      <li key={i} className="text-xs font-semibold text-slate-700 leading-relaxed flex items-start gap-1.5">
                        <span className="text-rose-500 mt-0.5">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200/80 space-y-1.5">
                  <span className="text-xs font-black text-emerald-900">التدخلات العملية</span>
                  <ul className="space-y-1">
                    {activeSector.fixes.map((f, i) => (
                      <li key={i} className="text-xs font-semibold text-slate-700 leading-relaxed flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-950 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>الأثر المستهدف: {activeSector.expectedImpact}</span>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 3. SCOPE OF WORK */}
      {(showAllSections || activeTab === "scope") && (
        <section
          id="service-scope-section"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-150"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-900 border border-indigo-200 flex items-center justify-center text-xs font-black">3</span>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950">نطاق العمل: ماذا سينفّذ الفريق بالتحديد؟</h3>
                <p className="text-xs font-semibold text-slate-500">محاور عملية واضحة محددة البداية والنهاية والأثر.</p>
              </div>
            </div>
            <Badge className="bg-indigo-50 text-indigo-900 border border-indigo-200 text-[11px] font-black self-start sm:self-center">
              {profile.workstreams.length} محاور تنفيذية
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {profile.workstreams.map((ws, idx) => (
              <div
                key={ws.num}
                className={cn(
                  "p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5 flex flex-col justify-between",
                  profile.workstreams.length === 7 && idx === 6 && "md:col-span-2 lg:col-span-3 bg-sky-50/55 border-sky-200"
                )}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-mono font-black text-sky-900">
                      {ws.num}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-slate-950">{ws.title}</h4>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 leading-relaxed">{ws.action}</p>
                </div>
                <p className="text-[11px] font-bold text-emerald-800 pt-2 border-t border-slate-200/70">
                  الأثر العملي: {ws.impact}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. DELIVERABLES + SAMPLE MODAL */}
      {(showAllSections || activeTab === "deliverables") && (
        <section
          id="service-deliverables-section"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-150"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-violet-100 text-violet-900 border border-violet-200 flex items-center justify-center text-xs font-black">4</span>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950">المخرجات الفعلية التي تستلمها بيدك</h3>
                <p className="text-xs font-semibold text-slate-500">وثائق ونماذج جاهزة للاستخدام المباشر مع عينة للمعاينة قبل الطلب.</p>
              </div>
            </div>

            <Button
              type="button"
              id="open-service-sample-btn"
              onClick={openSampleModal}
              className="h-9 px-4 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-950 border border-violet-300 font-black text-xs cursor-pointer gap-1.5 self-start sm:self-center shadow-2xs"
            >
              <Eye className="w-4 h-4 text-violet-700" />
              <span>معاينة عينة مخرج فعلي</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {profile.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-violet-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-lg bg-violet-100 text-violet-800 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-4 h-4" />
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-black text-slate-700">
                    {item.format}
                  </span>
                </div>
                <h4 className="text-xs sm:text-[13px] font-black text-slate-950 leading-snug">{item.title}</h4>
                <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. EXECUTION TIMELINE */}
      {(showAllSections || activeTab === "timeline") && (
        <section
          id="service-timeline-section"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-150"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-950 border border-amber-200 flex items-center justify-center text-xs font-black">5</span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">مدة التنفيذ والجدول الزمني بشفافية</h3>
              <p className="text-xs font-semibold text-slate-500">خطة زمنية واضحة مع بيان متى يبدأ الاحتساب وما الذي قد يؤخر التسليم.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {profile.timelineWeeks.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-gradient-to-b from-sky-50/45 to-white space-y-1.5"
              >
                <span className="inline-block px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 border border-sky-200 text-[10.5px] font-black">
                  {item.week}
                </span>
                <h4 className="text-xs sm:text-sm font-black text-slate-950">{item.title}</h4>
                <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1 text-xs">
              <h4 className="font-black text-emerald-950 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>متى يبدأ احتساب المدة فعلياً؟</span>
              </h4>
              <p className="font-semibold text-slate-700 leading-relaxed">{profile.timelineStartRule}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1 text-xs">
              <h4 className="font-black text-amber-950 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>ما الذي قد يؤخر التسليم؟</span>
              </h4>
              <p className="font-semibold text-slate-700 leading-relaxed">{profile.timelineDelayFactors}</p>
            </div>
          </div>
        </section>
      )}

      {/* 6. PRICING & INTERACTIVE ESTIMATOR */}
      {(showAllSections || activeTab === "pricing") && (
        <section
          id="service-pricing-section"
          className="rounded-2xl border-2 border-emerald-300/90 bg-gradient-to-b from-emerald-50/45 via-white to-sky-50/45 p-4 sm:p-5 shadow-sm space-y-4 animate-in fade-in duration-150"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center justify-center text-xs font-black">6</span>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-950">مقارنة البدائل والتسعير الاسترشادي</h3>
                <p className="text-xs font-semibold text-slate-600">اختر بديل التنفيذ وحجم منشأتك لمعرفة التكلفة التقديرية فوراً قبل طلب العرض.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSavingsComparator}
              className="text-xs font-black text-emerald-800 hover:text-emerald-900 inline-flex items-center gap-1 cursor-pointer self-start sm:self-center"
            >
              <span>قارن مع التوظيف والمكاتب التقليدية</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {profile.tiers.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  data-service-tier={tier.id}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedTierId(tier.id);
                    recordPricingSnapshot(tier.id, companySize, branchId, deliveryMode);
                  }}
                  className={cn(
                    "rounded-2xl border-2 p-4 text-right transition-all cursor-pointer flex flex-col justify-between gap-3",
                    isSelected
                      ? "border-emerald-500 bg-white ring-2 ring-emerald-200 shadow-md"
                      : "border-slate-200 bg-white/85 hover:border-emerald-300 hover:bg-white"
                  )}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <h4 className="text-sm sm:text-base font-black text-slate-950">{tier.title}</h4>
                        <p className="text-[11.5px] font-semibold text-slate-600 leading-snug">{tier.subtitle}</p>
                      </div>
                      {tier.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-black shrink-0">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                      <span className="text-base font-black text-emerald-800 block">{tier.priceHeadline}</span>
                      <span className="text-[11px] font-bold text-slate-600">المدة الأساسية: {tier.durationBase}</span>
                    </div>

                    <ul className="space-y-1.5">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="text-xs font-semibold text-slate-700 flex items-start gap-1.5 leading-snug">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {tier.upgradeNote && (
                      <p className="text-[11px] font-bold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg px-2.5 py-1.5">
                        {tier.upgradeNote}
                      </p>
                    )}
                  </div>

                  <div
                    className={cn(
                      "pt-2 border-t flex items-center justify-between text-xs font-black",
                      isSelected ? "border-emerald-200 text-emerald-800" : "border-slate-100 text-slate-600"
                    )}
                  >
                    <span>{isSelected ? "محدد في حاسبة التقدير أدناه" : "اختر هذا البديل لحساب التكلفة"}</span>
                    {isSelected ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <ArrowLeft className="w-4 h-4" />}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            id="service-interactive-estimator"
            className="rounded-2xl border border-sky-200 bg-white p-4 sm:p-5 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
          >
            <div className="lg:col-span-7 space-y-3.5">
              <div className="space-y-1.5">
                <span className="text-xs font-black text-slate-900 block">حجم المنشأة:</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-service-size={opt.id}
                      aria-pressed={companySize === opt.id}
                      onClick={() => {
                        setCompanySize(opt.id);
                        recordPricingSnapshot(selectedTierId, opt.id, branchId, deliveryMode);
                      }}
                      className={cn(
                        "px-3 py-2 rounded-xl border text-right transition-all cursor-pointer",
                        companySize === opt.id
                          ? "bg-sky-100 border-sky-400 text-sky-950 font-black"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300 font-bold"
                      )}
                    >
                      <span className="text-xs block">{opt.label}</span>
                      <span className="text-[10.5px] font-semibold text-slate-600">{opt.hint}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-black text-slate-900 block">عدد الفروع / مواقع التشغيل:</span>
                <div className="flex flex-wrap gap-2">
                  {BRANCH_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-service-branch={opt.id}
                      aria-pressed={branchId === opt.id}
                      onClick={() => {
                        setBranchId(opt.id);
                        recordPricingSnapshot(selectedTierId, companySize, opt.id, deliveryMode);
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer",
                        branchId === opt.id
                          ? "bg-emerald-100 border-emerald-400 text-emerald-950 font-black"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300 font-bold"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-black text-slate-900 block">أسلوب التنفيذ المفضل:</span>
                <div className="flex flex-wrap gap-2">
                  {DELIVERY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-service-delivery={opt.id}
                      aria-pressed={deliveryMode === opt.id}
                      onClick={() => {
                        setDeliveryMode(opt.id);
                        recordPricingSnapshot(selectedTierId, companySize, branchId, opt.id);
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer",
                        deliveryMode === opt.id
                          ? "bg-violet-100 border-violet-400 text-violet-950 font-black"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-violet-300 font-bold"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <span className="text-[11px] font-black text-slate-700 block">العوامل المؤثرة في السعر النهائي:</span>
                <div className="flex flex-wrap gap-1.5">
                  {profile.priceFactors.map((factor, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">
                      {factor}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-emerald-50/90 to-sky-50/80 border border-emerald-200 p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-900 bg-white border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                  <span>تقديرك المبدئي — {selectedTier.title}</span>
                </span>

                <div>
                  <span className="text-[11px] font-bold text-slate-600 block">النطاق السعري التقديري لمنشأتك:</span>
                  <p id="service-live-estimate-value" className="text-xl sm:text-2xl font-black text-slate-950 mt-0.5">
                    {estimate.rangeLabel}
                  </p>
                  {selectedTier.id === "retainer" && (
                    <p className="text-[11px] font-bold text-slate-700 mt-0.5">
                      إضافة إلى تأسيس مخفض يبدأ من {formatSar(estimate.setupMin)} في الشهر الأول
                    </p>
                  )}
                </div>

                <div className="space-y-1 text-xs border-t border-emerald-200/80 pt-2">
                  <p className="font-bold text-slate-800">
                    المدة التقديرية: <span className="font-black text-sky-900">{estimate.durationText}</span>
                  </p>
                  <p className="font-semibold text-slate-700 leading-relaxed">
                    آلية الدفعات: {selectedTier.paymentSummary}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    تقدير غير ملزم قبل مكالمة التشخيص • غير شامل ضريبة القيمة المضافة إن انطبقت.
                  </p>
                </div>
              </div>

              <Button
                type="button"
                onClick={() => {
                  recordPricingSnapshot(selectedTierId, companySize, branchId, deliveryMode);
                  onRequestService(buildOrderSummaryTopic());
                }}
                className="h-10 w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer gap-1.5 shadow-sm"
              >
                <span>اطلب عرضاً فنياً ومالياً بهذا التقدير</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* 7. TEAM & GUARANTEES */}
      {(showAllSections || activeTab === "team") && (
        <section
          id="service-team-section"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4 animate-in fade-in duration-150"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <span className="w-7 h-7 rounded-lg bg-cyan-100 text-cyan-950 border border-cyan-200 flex items-center justify-center text-xs font-black">7</span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">من سينفّذ مشروعك؟ وضمانات التسليم والإلغاء</h3>
              <p className="text-xs font-semibold text-slate-500">وضوح كامل في الفريق المسؤول وشروط التعديل وحماية بيانات منشأتك.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            <div className="lg:col-span-6 space-y-2.5">
              <h4 className="text-sm font-black text-slate-950 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-700" />
                <span>الفريق المنفذ للمشروع</span>
              </h4>
              <div className="space-y-2">
                {profile.teamRoles.map((member, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "p-3 rounded-xl border space-y-0.5",
                      idx === 0 ? "bg-sky-50/75 border-sky-200" : "bg-slate-50/70 border-slate-200"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs sm:text-[13px] font-black text-slate-950">{member.name}</span>
                      <span className="text-[10.5px] font-bold text-sky-800 bg-white px-2 py-0.5 rounded-full border border-sky-200">
                        {member.role}
                      </span>
                    </div>
                    <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <h4 className="text-sm font-black text-slate-950 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>ضمانات التسليم وشروط التعديل والإلغاء</span>
              </h4>
              <div className="space-y-2">
                {profile.guarantees.map((g, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-emerald-200/80 bg-emerald-50/45 flex items-start gap-2"
                  >
                    <Lock className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-1" />
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-[13px] font-black text-slate-950 block">{g.title}</span>
                      <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">{g.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stepper Bar */}
      {!showAllSections && (
        <div
          id="service-tab-stepper-bar"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs flex items-center justify-between flex-wrap gap-2"
        >
          <div>
            {prevTab ? (
              <button
                type="button"
                id="service-prev-tab-btn"
                onClick={() => handleSelectTab(prevTab.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-xs font-black text-slate-800 cursor-pointer transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>السابق: {prevTab.label}</span>
              </button>
            ) : (
              <span className="text-[11px] font-bold text-slate-400">بداية التفاصيل</span>
            )}
          </div>

          <span className="text-xs font-bold text-slate-500 font-mono">
            القسم <strong className="text-slate-900">{activeTabIndex + 1}</strong> من {SECTION_TABS.length}
          </span>

          <div>
            {nextTab ? (
              <button
                type="button"
                id="service-next-tab-btn"
                onClick={() => handleSelectTab(nextTab.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 border border-sky-300 text-xs font-black text-sky-950 cursor-pointer transition-colors"
              >
                <span>التالي: {nextTab.label}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="text-[11px] font-bold text-emerald-700">نهاية التفاصيل</span>
            )}
          </div>
        </div>
      )}

      {/* 8. FINAL ACTION BAR */}
      <section
        id="service-action-cta"
        className="rounded-2xl border-2 border-sky-200 bg-gradient-to-l from-sky-50/90 via-white to-emerald-50/90 p-4 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-xl font-black text-slate-950">جاهز للانتقال من التحدي إلى خطة تنفيذ واضحة؟</h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              اختر الخطوة الأنسب لك الآن — بطلب الخدمة مباشرة، أو حجز مكالمة تشخيصية مجانية، أو طلب عرض فني ومالي مخصص.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              onClick={() => onRequestService(buildOrderSummaryTopic())}
              className="h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer gap-1.5 shadow-sm"
            >
              <Target className="w-4 h-4" />
              <span>اطلب الخدمة الآن</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                recordPricingSnapshot(selectedTierId, companySize, branchId, deliveryMode);
                onBookConsultation(buildOrderSummaryTopic());
              }}
              className="h-11 px-4 rounded-xl border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-950 font-black text-xs sm:text-sm cursor-pointer gap-1.5"
            >
              <CalendarCheck className="w-4 h-4 text-sky-700" />
              <span>احجز استشارة تشخيصية</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                recordPricingSnapshot(selectedTierId, companySize, branchId, deliveryMode);
                onRequestProposal();
              }}
              className="h-11 px-4 rounded-xl border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-950 font-black text-xs sm:text-sm cursor-pointer gap-1.5"
            >
              <FileText className="w-4 h-4 text-violet-700" />
              <span>اطلب عرضاً فنياً ومالياً</span>
            </Button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSavingsComparator}
              className="text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>مستكشف تكلفة الحلول المهنية</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenPackages}
              className="text-violet-800 hover:text-violet-950 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>استعرض الباقات (3)</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onReturnToCatalog}
            className="text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>العودة إلى دليل كافة الخدمات</span>
          </button>
        </div>
      </section>

      {/* SAMPLE DELIVERABLE PREVIEW MODAL */}
      <Dialog open={isSampleOpen} onOpenChange={setIsSampleOpen}>
        <DialogContent
          id="service-sample-deliverable-modal"
          className="max-w-3xl max-h-[88vh] overflow-y-auto text-right"
          dir="rtl"
        >
          <DialogHeader className="text-right sm:text-right space-y-1.5 border-b border-slate-200 pb-3 pr-8">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-violet-100 text-violet-900 border border-violet-300 text-[11px] font-black">
                عينة توضيحية ببيانات افتراضية
              </Badge>
            </div>
            <DialogTitle className="text-lg font-black text-slate-950">
              معاينة نموذج من المخرجات الفعلية — خدمة #{profile.orderNumber}
            </DialogTitle>
            <p className="text-xs font-semibold text-slate-600">
              توضح هذه العينة مستوى التنظيم والوضوح في التقارير والمصفوفات التي تستلمها بعد التعاقد.
            </p>
          </DialogHeader>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {profile.sampleTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                data-service-sample-tab={tab.id}
                aria-pressed={activeSampleTab?.id === tab.id}
                onClick={() => setSampleTabId(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                  activeSampleTab?.id === tab.id
                    ? "bg-sky-100 text-sky-950 border-sky-400"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeSampleTab?.kind === "table" && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-100 text-slate-800 font-black">
                  <tr>
                    {activeSampleTab.headers.map((h, i) => (
                      <th key={i} className="p-2.5 border-b border-slate-200 whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-semibold text-slate-700">
                  {activeSampleTab.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={cn(
                            "p-2.5",
                            cIdx === 0 && "font-black text-slate-950",
                            cell.includes("ر.س") && "whitespace-nowrap font-black text-slate-900"
                          )}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeSampleTab?.kind === "kpi" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeSampleTab.items.map((kpi, i) => (
                <div
                  key={i}
                  className={cn(
                    "p-3.5 rounded-xl border space-y-1",
                    kpi.tone === "emerald" && "bg-emerald-50/70 border-emerald-200",
                    kpi.tone === "sky" && "bg-sky-50/70 border-sky-200",
                    kpi.tone === "amber" && "bg-amber-50/70 border-amber-200",
                    kpi.tone === "violet" && "bg-violet-50/70 border-violet-200"
                  )}
                >
                  <span className="text-xs font-bold text-slate-700 block">{kpi.label}</span>
                  <span className="text-2xl font-black text-slate-950 block">{kpi.value}</span>
                  <span className="text-[11px] font-bold text-slate-600 block">{kpi.target}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2">
            <span className="text-[11px] font-semibold text-slate-500">
              يتم تخصيص كامل الجداول والأرقام وفق بيانات منشأتك الفعلية.
            </span>
            <Button
              type="button"
              onClick={() => {
                setIsSampleOpen(false);
                recordPricingSnapshot(selectedTierId, companySize, branchId, deliveryMode);
                onRequestService(buildOrderSummaryTopic());
              }}
              className="h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer gap-1.5"
            >
              <span>اطلب هذه المخرجات لمنشأتك</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <ConsultingWorkstationLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
