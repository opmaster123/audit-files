// src/components/internal-audit/FontSizeScalerController.tsx
// Interactive WCAG 2.2 4-Degree Font Scaler (Pill-Badge & Slider Variants)
// Provides 4 accessible typography scaling tiers: A- (93%), A (100%), A+ (110%), A++ (122%),
// instant data-font-size updates, cross-instance sync, & localStorage persistence.

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type FontSizeLevel = "compact" | "default" | "large" | "extra-large";

interface FontSizeTier {
  id: FontSizeLevel;
  degree: number;
  label: string;
  shortName: string;
  badge: string;
  percentage: number;
  scaleFactor: number;
  dotClass: string;
  description: string;
}

const FONT_SIZE_TIERS: FontSizeTier[] = [
  {
    id: "compact",
    degree: 1,
    label: "A-",
    shortName: "صغير",
    badge: "93%",
    percentage: 93,
    scaleFactor: 0.93,
    dotClass: "w-2.5 h-2.5",
    description: "وضع مدمج (93% - Compact)",
  },
  {
    id: "default",
    degree: 2,
    label: "A",
    shortName: "عادي",
    badge: "100%",
    percentage: 100,
    scaleFactor: 1.0,
    dotClass: "w-3 h-3",
    description: "الحجم الافتراضي المريح (100% - Default)",
  },
  {
    id: "large",
    degree: 3,
    label: "A+",
    shortName: "كبير",
    badge: "110%",
    percentage: 110,
    scaleFactor: 1.1,
    dotClass: "w-3.5 h-3.5",
    description: "وضع كبير ومريح للقراءة الطويلة (110% - Large)",
  },
  {
    id: "extra-large",
    degree: 4,
    label: "A++",
    shortName: "فائق",
    badge: "122%",
    percentage: 122,
    scaleFactor: 1.22,
    dotClass: "w-4 h-4",
    description: "وضع فائق الوضوح ومطابق لمعايير النفاذية (122% - WCAG 2.2)",
  },
];

const STORAGE_KEY = "khutta_audit_map_font_scale";
const SYNC_EVENT = "khutta-font-size-change";

interface FontSizeScalerControllerProps {
  className?: string;
  variant?: "pill" | "slider";
  onChange?: (level: FontSizeLevel) => void;
}

function getStoredFontLevel(): FontSizeLevel {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as FontSizeLevel | null;
    if (stored && ["compact", "default", "large", "extra-large"].includes(stored)) {
      return stored;
    }
  } catch {
    // Storage unavailable fallback
  }
  return "default";
}

function applyDomFontTier(level: FontSizeLevel) {
  const tier = FONT_SIZE_TIERS.find((t) => t.id === level) || FONT_SIZE_TIERS[1];
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-font-size", level);
    document.documentElement.style.setProperty("--font-scale", tier.scaleFactor.toString());
    const pageWrapper = document.getElementById("audit-map-page-wrapper");
    if (pageWrapper) {
      pageWrapper.setAttribute("data-font-size", level);
      pageWrapper.style.fontSize = `${tier.percentage}%`;
    }
  }
}

export default function FontSizeScalerController({
  className,
  variant = "pill",
  onChange,
}: FontSizeScalerControllerProps) {
  const [activeTier, setActiveTier] = useState<FontSizeLevel>(getStoredFontLevel);

  const selectFontSize = (level: FontSizeLevel) => {
    setActiveTier(level);
    try {
      localStorage.setItem(STORAGE_KEY, level);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    applyDomFontTier(level);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent<FontSizeLevel>(SYNC_EVENT, { detail: level }));
    }

    onChange?.(level);
  };

  useEffect(() => {
    applyDomFontTier(activeTier);

    const handleSync = (event: Event) => {
      const nextLevel = (event as CustomEvent<FontSizeLevel>).detail;
      if (nextLevel && ["compact", "default", "large", "extra-large"].includes(nextLevel)) {
        setActiveTier(nextLevel);
      }
    };

    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeIndex = Math.max(
    0,
    FONT_SIZE_TIERS.findIndex((t) => t.id === activeTier)
  );
  const currentTier = FONT_SIZE_TIERS[activeIndex] || FONT_SIZE_TIERS[1];
  const fillPercent = (activeIndex / (FONT_SIZE_TIERS.length - 1)) * 100;

  if (variant === "pill") {
    return (
      <div
        role="group"
        aria-label="محوّل حجم الخط التفاعلي (WCAG 2.2)"
        dir="ltr"
        className={cn(
          "inline-flex items-center gap-0.5 p-1 rounded-full bg-secondary/80 border border-border shadow-2xs shrink-0",
          className
        )}
      >
        {FONT_SIZE_TIERS.map((tier) => {
          const isActive = tier.id === activeTier;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => selectFontSize(tier.id)}
              title={tier.description}
              aria-label={tier.description}
              aria-pressed={isActive}
              className={cn(
                "px-2.5 py-1 rounded-full text-[11px] leading-none transition-all duration-200 cursor-pointer whitespace-nowrap",
                isActive
                  ? "bg-primary text-primary-foreground font-black shadow-2xs"
                  : "text-muted-foreground font-bold hover:text-foreground hover:bg-card/80"
              )}
            >
              {tier.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="مؤشر حجم الخط من 4 درجات"
      dir="rtl"
      className={cn(
        "inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-card border border-border/90 shadow-2xs shrink-0",
        className
      )}
    >
      {/* زر تصغير الخط درجة واحدة */}
      <button
        type="button"
        disabled={activeIndex === 0}
        onClick={() => {
          if (activeIndex > 0) selectFontSize(FONT_SIZE_TIERS[activeIndex - 1].id);
        }}
        title="تصغير حجم الخط درجة واحدة"
        aria-label="تصغير حجم الخط"
        className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-colors",
          activeIndex === 0
            ? "text-muted-foreground/40 cursor-not-allowed"
            : "text-foreground/80 hover:bg-secondary hover:text-primary cursor-pointer"
        )}
      >
        أ-
      </button>

      {/* مسار الدرجات الأربع المتصل */}
      <div className="relative w-24 sm:w-28 h-6 flex items-center justify-between">
        <div className="absolute inset-x-1.5 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-secondary border border-border/60" />

        <div
          className="absolute right-1.5 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-primary transition-all duration-200"
          style={{ width: `calc((100% - 12px) * ${fillPercent / 100})` }}
        />

        {FONT_SIZE_TIERS.map((tier, idx) => {
          const isActive = idx === activeIndex;
          const isPassed = idx < activeIndex;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => selectFontSize(tier.id)}
              title={tier.description}
              aria-label={tier.description}
              aria-pressed={isActive}
              className="relative z-10 w-6 h-6 flex items-center justify-center cursor-pointer group focus:outline-none"
            >
              <span
                className={cn(
                  "rounded-full transition-all duration-200 block",
                  tier.dotClass,
                  isActive
                    ? "bg-primary ring-4 ring-primary/25 scale-110 shadow-xs"
                    : isPassed
                    ? "bg-primary/80 group-hover:scale-110"
                    : "bg-card border-2 border-muted-foreground/45 group-hover:border-primary"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* زر تكبير الخط درجة واحدة */}
      <button
        type="button"
        disabled={activeIndex === FONT_SIZE_TIERS.length - 1}
        onClick={() => {
          if (activeIndex < FONT_SIZE_TIERS.length - 1) {
            selectFontSize(FONT_SIZE_TIERS[activeIndex + 1].id);
          }
        }}
        title="تكبير حجم الخط درجة واحدة"
        aria-label="تكبير حجم الخط"
        className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center text-sm font-black transition-colors",
          activeIndex === FONT_SIZE_TIERS.length - 1
            ? "text-muted-foreground/40 cursor-not-allowed"
            : "text-foreground/80 hover:bg-secondary hover:text-primary cursor-pointer"
        )}
      >
        أ+
      </button>

      {/* شارة الدرجة الحالية */}
      <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-black text-primary whitespace-nowrap">
        {currentTier.shortName} • {currentTier.badge}
      </span>
    </div>
  );
}
