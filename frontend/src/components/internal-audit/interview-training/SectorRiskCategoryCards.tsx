// frontend/src/components/internal-audit/interview-training/SectorRiskCategoryCards.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertOctagon,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  RotateCcw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  RiskCategoryKey,
  SectorAuditGuide,
  SectorFamousRiskItem,
  resolveEffectiveFamousRisks,
} from "@/data/interviewTraining";

interface SectorRiskCategoryCardsProps {
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
  titlePrefixStyle?: "numeric" | "subnumeric";
  externalSearchQuery?: string;
}

function normalizeRiskSearch(text: string): string {
  return String(text || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}

function riskMatchesQuery(item: SectorFamousRiskItem, q: string): boolean {
  if (!q) return true;
  return (
    normalizeRiskSearch(item.title).includes(q) ||
    normalizeRiskSearch(item.description).includes(q) ||
    normalizeRiskSearch(item.redFlag).includes(q) ||
    normalizeRiskSearch(item.keyControl).includes(q) ||
    normalizeRiskSearch(item.auditTest).includes(q)
  );
}

type SeverityFilter = "all" | "حرج" | "مرتفع" | "متوسط";

interface CategoryMeta {
  key: RiskCategoryKey;
  numericTitle: string;
  subnumericTitle: string;
  shortLabel: string;
  panelTitlePrefix: string;
  icon: React.ComponentType<{ className?: string }>;
  cardBaseClass: string;
  cardActiveClass: string;
  titleClass: string;
  iconBoxClass: string;
  badgeClass: string;
  footerClass: string;
}

const CATEGORY_CONFIG: CategoryMeta[] = [
  {
    key: "strategic",
    numericTitle: "1. المخاطر الاستراتيجية والتنظيمية",
    subnumericTitle: "3أ. المخاطر الاستراتيجية والتنظيمية",
    shortLabel: "الاستراتيجية",
    panelTitlePrefix: "المخاطر الاستراتيجية والتنظيمية",
    icon: Compass,
    cardBaseClass:
      "bg-secondary/40 border-border hover:border-primary/50 hover:bg-secondary/60",
    cardActiveClass:
      "ring-2 ring-primary border-primary bg-primary/[0.06] shadow-md",
    titleClass: "text-foreground",
    iconBoxClass: "bg-primary/10 text-primary border-primary/20",
    badgeClass: "bg-primary/10 text-primary border-primary/25",
    footerClass: "border-border/80 text-primary",
  },
  {
    key: "operational",
    numericTitle: "2. المخاطر التشغيلية",
    subnumericTitle: "3ب. المخاطر التشغيلية",
    shortLabel: "التشغيلية",
    panelTitlePrefix: "المخاطر التشغيلية",
    icon: Settings2,
    cardBaseClass:
      "bg-warning/10 border-warning/30 hover:border-warning/70 hover:bg-warning/15",
    cardActiveClass:
      "ring-2 ring-warning border-warning bg-warning/15 shadow-md",
    titleClass: "text-foreground",
    iconBoxClass: "bg-warning/20 text-foreground border-warning/40",
    badgeClass: "bg-warning/20 text-foreground border-warning/40",
    footerClass: "border-warning/30 text-foreground",
  },
  {
    key: "financial",
    numericTitle: "3. المخاطر المالية",
    subnumericTitle: "3ج. المخاطر المالية",
    shortLabel: "المالية",
    panelTitlePrefix: "المخاطر المالية",
    icon: Wallet,
    cardBaseClass:
      "bg-destructive/10 border-destructive/30 hover:border-destructive/70 hover:bg-destructive/15",
    cardActiveClass:
      "ring-2 ring-destructive border-destructive bg-destructive/15 shadow-md",
    titleClass: "text-destructive",
    iconBoxClass: "bg-destructive/15 text-destructive border-destructive/30",
    badgeClass: "bg-destructive/15 text-destructive border-destructive/30",
    footerClass: "border-destructive/25 text-destructive",
  },
];

const SEVERITY_OPTIONS: { value: SeverityFilter; label: string }[] = [
  { value: "all", label: "الكل" },
  { value: "حرج", label: "حرج" },
  { value: "مرتفع", label: "مرتفع" },
  { value: "متوسط", label: "متوسط" },
];

function formatRiskCountLabel(count: number): string {
  if (count === 1) return "خطر واحد";
  if (count === 2) return "خطران";
  if (count >= 3 && count <= 10) return `${count} مخاطر`;
  return `${count} خطراً`;
}

function getSeverityBadgeClass(severity: SectorFamousRiskItem["severity"]): string {
  if (severity === "حرج") {
    return "bg-destructive/10 text-destructive border-destructive/30";
  }
  if (severity === "مرتفع") {
    return "bg-warning/15 text-foreground border-warning/40";
  }
  return "bg-accent/60 text-primary border-primary/25";
}

export default function SectorRiskCategoryCards({
  activeSector,
  activeSubSectorId,
  titlePrefixStyle = "numeric",
  externalSearchQuery = "",
}: SectorRiskCategoryCardsProps) {
  const catalog = useMemo(
    () => resolveEffectiveFamousRisks(activeSector.id, activeSubSectorId),
    [activeSector.id, activeSubSectorId]
  );

  const normalizedExternalQ = normalizeRiskSearch(externalSearchQuery);

  const [selectedCategory, setSelectedCategory] = useState<RiskCategoryKey | null>(null);
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const panelRef = useRef<HTMLDivElement | null>(null);
  const shouldScrollOnOpenRef = useRef<boolean>(false);

  // إعادة ضبط الفلاتر والبحث عند تغيير القطاع أو الفئة المختارة
  useEffect(() => {
    setSeverityFilter("all");
    setSearchQuery("");
  }, [activeSector.id, activeSubSectorId, selectedCategory]);

  // التمرير السلس نحو القائمة عند فتحها عبر النقر
  useEffect(() => {
    if (selectedCategory && shouldScrollOnOpenRef.current && panelRef.current) {
      shouldScrollOnOpenRef.current = false;
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedCategory]);

  const totalCatalogCount =
    catalog.strategic.length + catalog.operational.length + catalog.financial.length;

  const activeCategoryMeta = useMemo(
    () => CATEGORY_CONFIG.find((c) => c.key === selectedCategory) || null,
    [selectedCategory]
  );

  const activeCategoryRisks = useMemo(() => {
    if (!selectedCategory) return [];
    const base = catalog[selectedCategory] || [];
    if (!normalizedExternalQ) return base;
    return base.filter((item) => riskMatchesQuery(item, normalizedExternalQ));
  }, [catalog, selectedCategory, normalizedExternalQ]);

  const allExternalMatches = useMemo(() => {
    if (!normalizedExternalQ) return [];
    const results: { categoryLabel: string; risk: SectorFamousRiskItem }[] = [];
    for (const cfg of CATEGORY_CONFIG) {
      for (const item of catalog[cfg.key] || []) {
        if (riskMatchesQuery(item, normalizedExternalQ)) {
          results.push({ categoryLabel: cfg.shortLabel, risk: item });
        }
      }
    }
    return results;
  }, [catalog, normalizedExternalQ]);

  const severityCounts = useMemo(() => {
    const counts: Record<SeverityFilter, number> = {
      all: activeCategoryRisks.length,
      حرج: 0,
      مرتفع: 0,
      متوسط: 0,
    };
    for (const item of activeCategoryRisks) {
      counts[item.severity] = (counts[item.severity] || 0) + 1;
    }
    return counts;
  }, [activeCategoryRisks]);

  const filteredRisks = useMemo(() => {
    const q = normalizeRiskSearch(searchQuery);
    return activeCategoryRisks.filter((item) => {
      if (severityFilter !== "all" && item.severity !== severityFilter) {
        return false;
      }
      return riskMatchesQuery(item, q);
    });
  }, [activeCategoryRisks, severityFilter, searchQuery]);

  const handleCardClick = (catKey: RiskCategoryKey) => {
    if (selectedCategory === catKey) {
      setSelectedCategory(null);
      return;
    }
    shouldScrollOnOpenRef.current = true;
    setSelectedCategory(catKey);
  };

  return (
    <div className="space-y-4" dir="rtl">
      {/* شريط إرشادي أعلى المربعات الثلاثة */}
      <div className="flex items-center justify-between flex-wrap gap-2 px-3.5 py-2.5 rounded-2xl bg-accent/40 border border-primary/20">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground/90">
          <Sparkles className="w-4 h-4 text-primary shrink-0" />
          <span>
            اضغط على مربع أي نوع من المخاطر الثلاثة أدناه لعرض قائمة أشهر المخاطر التفصيلية في{" "}
            <strong className="text-primary">{activeSector.title}</strong>
          </span>
        </div>
        <Badge
          variant="outline"
          className="text-xs sm:text-sm font-black bg-card border-primary/30 text-primary px-3 py-0.5"
        >
          {formatRiskCountLabel(totalCatalogCount)}
        </Badge>
      </div>

      {/* المربعات الثلاثة التفاعلية */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {CATEGORY_CONFIG.map((cfg) => {
          const Icon = cfg.icon;
          const isActive = selectedCategory === cfg.key;
          const cardTitle =
            titlePrefixStyle === "subnumeric" ? cfg.subnumericTitle : cfg.numericTitle;
          const summaryItems = activeSector.keyRisks[cfg.key] || [];
          const catRisks = catalog[cfg.key] || [];
          const famousCount = normalizedExternalQ
            ? catRisks.filter((r) => riskMatchesQuery(r, normalizedExternalQ)).length
            : catRisks.length;

          return (
            <button
              key={cfg.key}
              type="button"
              aria-expanded={isActive}
              onClick={() => handleCardClick(cfg.key)}
              className={cn(
                "group w-full text-right p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                cfg.cardBaseClass,
                isActive && cfg.cardActiveClass
              )}
            >
              <span className="block space-y-2.5 w-full">
                <span className="flex items-start justify-between gap-2">
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105",
                        cfg.iconBoxClass
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className={cn("text-base sm:text-lg font-black leading-snug", cfg.titleClass)}>
                      {cardTitle}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-black whitespace-nowrap",
                      cfg.badgeClass
                    )}
                  >
                    {formatRiskCountLabel(famousCount)}
                  </span>
                </span>

                <span className="block space-y-1.5 pr-4 text-sm sm:text-base leading-[1.8] text-foreground/85">
                  {summaryItems.map((riskText, idx) => (
                    <span key={idx} className="flex items-start gap-2">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-current opacity-70 shrink-0" />
                      <span>{riskText}</span>
                    </span>
                  ))}
                </span>
              </span>

              <span
                className={cn(
                  "flex items-center justify-between w-full pt-3 mt-auto border-t text-xs sm:text-sm font-black",
                  cfg.footerClass
                )}
              >
                <span>
                  {isActive
                    ? "القائمة معروضة أدناه — اضغط للإغلاق"
                    : "اضغط لعرض قائمة أشهر المخاطر"}
                </span>
                {isActive ? (
                  <ChevronUp className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* نتائج البحث الفوري عبر جميع المخاطر عند البحث الشامل دون فتح مربع محدد */}
      {normalizedExternalQ && !selectedCategory && (
        <div className="rounded-2xl border border-primary/25 bg-card p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm sm:text-base font-black text-foreground">
              نتائج البحث في أشهر المخاطر ({allExternalMatches.length})
            </h4>
          </div>
          {allExternalMatches.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              لا توجد مخاطر تفصيلية مطابقة لعبارة البحث.
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {allExternalMatches.map(({ categoryLabel, risk }) => (
                <div
                  key={risk.id}
                  className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-sm font-black text-foreground">{risk.title}</h5>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge variant="outline" className="text-[11px] font-bold">
                        {categoryLabel}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={cn("text-[11px] font-black", getSeverityBadgeClass(risk.severity))}
                      >
                        {risk.severity}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/85 leading-[1.7]">{risk.description}</p>
                  <p className="text-xs text-primary font-bold">
                    الضابط: {risk.keyControl}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* لوحة عرض قائمة أشهر المخاطر للنوع المختار */}
      {selectedCategory && activeCategoryMeta && (
        <div
          ref={panelRef}
          className="rounded-3xl border border-primary/25 bg-card shadow-sm p-4 sm:p-6 space-y-5 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {/* رأس اللوحة + أزرار التبديل السريع + زر الإغلاق */}
          <div className="flex items-start sm:items-center justify-between flex-wrap gap-3 border-b border-border pb-4">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "w-10 h-10 rounded-xl border flex items-center justify-center shrink-0",
                  activeCategoryMeta.iconBoxClass
                )}
              >
                <activeCategoryMeta.icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  قائمة أشهر {activeCategoryMeta.panelTitlePrefix} في {activeSector.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  استعرض تفاصيل كل خطر مع مؤشر الإنذار المبكر (Red Flag) والضابط الرقابي الحاكم واختبار المراجعة الميداني.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 bg-secondary/50 p-1 rounded-xl border border-border">
                {CATEGORY_CONFIG.map((tab) => {
                  const isTabActive = selectedCategory === tab.key;
                  const tabCount = (catalog[tab.key] || []).length;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSelectedCategory(tab.key)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-xs font-black transition-colors cursor-pointer",
                        isTabActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-foreground/80 hover:bg-card"
                      )}
                    >
                      {tab.shortLabel} ({tabCount})
                    </button>
                  );
                })}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedCategory(null)}
                className="h-8 px-3 rounded-xl text-xs font-bold gap-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>إغلاق</span>
              </Button>
            </div>
          </div>

          {/* شريط البحث وتصفية الأهمية */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في قائمة المخاطر، المؤشرات، أو اختبارات المراجعة..."
                className="pr-9 h-10 rounded-xl bg-secondary/30 text-sm"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {SEVERITY_OPTIONS.map((opt) => {
                const isSelected = severityFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSeverityFilter(opt.value)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-black border transition-colors cursor-pointer",
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary/40 text-foreground/85 border-border hover:bg-secondary/70"
                    )}
                  >
                    {opt.label} ({severityCounts[opt.value]})
                  </button>
                );
              })}
            </div>
          </div>

          {/* عرض بطاقات المخاطر المفلترة */}
          {filteredRisks.length === 0 ? (
            <div className="p-8 rounded-2xl border border-dashed border-border bg-secondary/20 text-center space-y-3">
              <p className="text-sm sm:text-base font-bold text-muted-foreground">
                لا توجد مخاطر مطابقة لعبارة البحث أو مستوى الأهمية المحدد.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSeverityFilter("all");
                }}
                className="rounded-xl gap-2 font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة ضبط البحث والتصفية</span>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredRisks.map((risk, idx) => (
                <div
                  key={risk.id}
                  className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border hover:border-primary/35 transition-colors space-y-3.5 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground text-xs font-mono font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <h5 className="text-sm sm:text-base font-black text-foreground leading-snug">
                        {risk.title}
                      </h5>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs font-black px-2.5 py-0.5 shrink-0",
                        getSeverityBadgeClass(risk.severity)
                      )}
                    >
                      {risk.severity}
                    </Badge>
                  </div>

                  <p className="text-sm text-foreground/85 leading-[1.8]">
                    {risk.description}
                  </p>

                  <div className="space-y-2 pt-1 mt-auto text-xs sm:text-sm leading-[1.75]">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-destructive/5 border border-destructive/20 flex items-start gap-2">
                      <AlertOctagon className="w-4 h-4 text-destructive shrink-0 mt-1" />
                      <div>
                        <strong className="text-destructive">مؤشر الإنذار المبكر (Red Flag): </strong>
                        <span className="text-foreground/90">{risk.redFlag}</span>
                      </div>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-accent/40 border border-primary/20 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <div>
                        <strong className="text-primary">الضابط الرقابي الحاكم: </strong>
                        <span className="text-foreground/90">{risk.keyControl}</span>
                      </div>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-card border border-border flex items-start gap-2">
                      <ClipboardCheck className="w-4 h-4 text-foreground shrink-0 mt-1" />
                      <div>
                        <strong className="text-foreground">اختبار المراجعة الميداني: </strong>
                        <span className="text-foreground/85">{risk.auditTest}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
