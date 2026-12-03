// src/components/internal-audit/FontSizeScalerController.tsx
// Interactive WCAG 2.2 Font Scaler Controller
// Provides 4 accessible typography scaling tiers with instant visual feedback & localStorage persistence.

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type FontSizeLevel = "compact" | "default" | "large" | "extra-large";

interface FontSizeTier {
  id: FontSizeLevel;
  label: string;
  badge: string;
  percentage: number;
  scaleFactor: number;
  description: string;
}

const FONT_SIZE_TIERS: FontSizeTier[] = [
  {
    id: "compact",
    label: "A-",
    badge: "93%",
    percentage: 93,
    scaleFactor: 0.93,
    description: "وضع مدمج (93% - Compact) لاستعراض كثيف للبيانات"
  },
  {
    id: "default",
    label: "A",
    badge: "100%",
    percentage: 100,
    scaleFactor: 1.0,
    description: "الحجم الافتراضي المريح (100% - Default)"
  },
  {
    id: "large",
    label: "A+",
    badge: "110%",
    percentage: 110,
    scaleFactor: 1.1,
    description: "وضع كبير ومريح للقراءة الطويلة (110% - Large)"
  },
  {
    id: "extra-large",
    label: "A++",
    badge: "122%",
    percentage: 122,
    scaleFactor: 1.22,
    description: "وضع فائق الوضوح ومطابق لمعايير النفاذية (122% - WCAG 2.2)"
  }
];

const STORAGE_KEY = "khutta_audit_map_font_scale";

interface FontSizeScalerControllerProps {
  className?: string;
  onChange?: (level: FontSizeLevel) => void;
}

export default function FontSizeScalerController({
  className,
  onChange
}: FontSizeScalerControllerProps) {
  const [activeTier, setActiveTier] = useState<FontSizeLevel>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as FontSizeLevel | null;
      if (stored && ["compact", "default", "large", "extra-large"].includes(stored)) {
        return stored;
      }
    } catch {
      // Storage unavailable fallback
    }
    return "default";
  });

  // Apply to DOM attribute and CSS root variable
  const applyFontSize = (level: FontSizeLevel) => {
    setActiveTier(level);
    try {
      localStorage.setItem(STORAGE_KEY, level);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const tier = FONT_SIZE_TIERS.find((t) => t.id === level) || FONT_SIZE_TIERS[1];
    
    // Set attribute on root document element and page wrapper
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-font-size", level);
      document.documentElement.style.setProperty("--font-scale", tier.scaleFactor.toString());
      const pageWrapper = document.getElementById("audit-map-page-wrapper");
      if (pageWrapper) {
        pageWrapper.setAttribute("data-font-size", level);
        pageWrapper.style.fontSize = `${tier.percentage}%`;
      }
    }

    if (onChange) {
      onChange(level);
    }
  };

  useEffect(() => {
    applyFontSize(activeTier);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="group"
      aria-label="متحكم حجم الخط وفق معايير النفاذية WCAG 2.2"
      className={cn(
        "inline-flex items-center gap-0.5 p-1 rounded-full bg-secondary/80 border border-border/80 shadow-2xs backdrop-blur-xs transition-colors",
        className
      )}
      dir="ltr"
    >
      <span className="sr-only">متحكم حجم الخط</span>
      {FONT_SIZE_TIERS.map((tier) => {
        const isActive = activeTier === tier.id;
        return (
          <button
            key={tier.id}
            type="button"
            onClick={() => applyFontSize(tier.id)}
            title={tier.description}
            aria-pressed={isActive}
            className={cn(
              "px-2.5 py-1 rounded-full text-xs font-mono transition-all cursor-pointer select-none",
              isActive
                ? "bg-primary text-primary-foreground font-black shadow-xs scale-105"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/90 font-bold"
            )}
          >
            {tier.label}
          </button>
        );
      })}
    </div>
  );
}
