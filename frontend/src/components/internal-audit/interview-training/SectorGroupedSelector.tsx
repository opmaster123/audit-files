// src/components/internal-audit/interview-training/SectorGroupedSelector.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Building2, Check, ChevronDown, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  ALL_SECTORS_GUIDES,
  ALL_SUB_SECTORS,
  getSubSectorById,
  getSubSectorsForSector,
} from "@/data/interviewTraining";

interface SectorGroupedSelectorProps {
  activeSubSectorId: string;
  onSelectSubSector: (subSectorId: string) => void;
  compact?: boolean;
  className?: string;
}

function normalizeArabicSearch(text: string): string {
  return String(text || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}

export function formatFlatSectorOptionLabel(title: string): string {
  if (title.startsWith("قطاع ")) return title;
  return `قطاع ${title.replace(/^شركات\s+/, "")}`;
}

export default function SectorGroupedSelector({
  activeSubSectorId,
  onSelectSubSector,
  compact = false,
  className,
}: SectorGroupedSelectorProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeSubSector = useMemo(
    () => getSubSectorById(activeSubSectorId) || ALL_SUB_SECTORS[0],
    [activeSubSectorId]
  );

  const parentSector = useMemo(
    () =>
      ALL_SECTORS_GUIDES.find((s) => s.id === activeSubSector.parentSectorId) ||
      ALL_SECTORS_GUIDES[0],
    [activeSubSector.parentSectorId]
  );

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const groupedResults = useMemo(() => {
    const q = normalizeArabicSearch(searchQuery);
    return ALL_SECTORS_GUIDES.map((sector) => {
      const subs = getSubSectorsForSector(sector.id);
      if (!q) {
        return { sector, subs };
      }
      const parentMatches = normalizeArabicSearch(sector.title).includes(q);
      const filteredSubs = parentMatches
        ? subs
        : subs.filter(
            (sub) =>
              normalizeArabicSearch(sub.title).includes(q) ||
              normalizeArabicSearch(sub.shortLabel).includes(q) ||
              normalizeArabicSearch(sub.tagline).includes(q)
          );
      return { sector, subs: filteredSubs };
    }).filter((group) => group.subs.length > 0);
  }, [searchQuery]);

  const handleSelect = (subId: string) => {
    onSelectSubSector(subId);
    setSearchQuery("");
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative", className)} dir="rtl">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="اختيار القطاع المستهدف"
        className={cn(
          "w-full flex items-center justify-between gap-2.5 text-right transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary",
          compact
            ? "bg-secondary/75 hover:bg-secondary border border-border rounded-xl px-3 min-h-10 py-1.5 max-w-[360px]"
            : "bg-secondary/70 hover:bg-secondary/90 border border-primary/25 rounded-2xl px-4 min-h-12 py-2 shadow-2xs"
        )}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span
            className={cn(
              "font-black shrink-0",
              compact ? "text-xs sm:text-sm text-muted-foreground" : "text-sm sm:text-base text-foreground"
            )}
          >
            القطاع:
          </span>
          <span
            className={cn(
              "font-black truncate",
              compact ? "text-xs sm:text-sm text-foreground" : "text-sm sm:text-base text-primary"
            )}
          >
            {formatFlatSectorOptionLabel(activeSubSector.title)}
          </span>
          {!compact && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-card border border-border/80 text-xs font-bold text-muted-foreground shrink-0 truncate max-w-[200px]">
              {parentSector.title}
            </span>
          )}
        </div>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200",
            open && "rotate-180 text-primary"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={cn(
            "absolute top-full mt-2 right-0 z-50 rounded-2xl border border-primary/25 bg-card shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150",
            compact ? "w-[min(92vw,420px)]" : "w-full min-w-[300px]"
          )}
        >
          {/* شريط البحث السريع عن القطاع */}
          <div className="p-2.5 border-b border-border bg-secondary/40">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
              <Input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن القطاع بالاسم (بنوك، مقاولات، صحة...)"
                className="pr-9 pl-8 h-9 text-sm bg-card border-border/80 rounded-xl"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="مسح البحث"
                  className="absolute left-2.5 text-muted-foreground hover:text-foreground p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* قائمة القطاعات مصنّفة تحت القطاعات العشرة الرئيسية */}
          <div className="max-h-[360px] overflow-y-auto p-2 space-y-2">
            {groupedResults.length === 0 ? (
              <div className="py-8 px-4 text-center space-y-1">
                <p className="text-sm font-black text-foreground">
                  لا توجد قطاعات مطابقة لبحثك
                </p>
                <p className="text-xs text-muted-foreground">
                  جرّب كلمة عامة مثل: مستشفيات، تجزئة، عقار، تقنية.
                </p>
              </div>
            ) : (
              groupedResults.map(({ sector, subs }) => (
                <div key={sector.id} className="space-y-1">
                  <div className="px-2.5 py-1.5 rounded-lg bg-accent/60 border border-primary/15 flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-primary flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{sector.title}</span>
                    </span>
                    <span className="text-[11px] font-bold text-muted-foreground">
                      {subs.length}
                    </span>
                  </div>

                  <div className="space-y-0.5 pr-1">
                    {subs.map((sub) => {
                      const isSelected = sub.id === activeSubSector.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(sub.id)}
                          className={cn(
                            "w-full text-right px-3 py-2 rounded-xl text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer",
                            isSelected
                              ? "bg-primary text-primary-foreground font-black"
                              : "hover:bg-secondary/80 text-foreground font-bold"
                          )}
                        >
                          <span className="truncate">
                            {formatFlatSectorOptionLabel(sub.title)}
                          </span>
                          {isSelected && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
