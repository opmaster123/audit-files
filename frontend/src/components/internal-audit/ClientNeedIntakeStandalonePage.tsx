// src/components/internal-audit/ClientNeedIntakeStandalonePage.tsx
// صفحة مستقلة بالكامل لنموذج «أخبرنا باحتياج منشأتك» بدون التمرير لأسفل أو أعلى

import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ClientNeedIntakeForm from "./ClientNeedIntakeForm";
import {
  buildBundledProblemSummary,
  buildExternalSelectedProblems,
  clearBundledSolutionsFromSession,
  loadBundledSolutionsFromSession,
  saveBundledSolutionsToSession,
  type BundledSolutionItem
} from "@/lib/problemSolverBundleStorage";

interface ClientNeedIntakeStandalonePageProps {
  onReturnBack: () => void;
  returnBackLabel?: string;
  onReturnToAll: () => void;
  showReturnToAll?: boolean;
  className?: string;
}

export default function ClientNeedIntakeStandalonePage({
  onReturnBack,
  returnBackLabel,
  onReturnToAll,
  showReturnToAll = false,
  className
}: ClientNeedIntakeStandalonePageProps) {
  const [bundledSolutions, setBundledSolutions] = useState<BundledSolutionItem[]>(() =>
    loadBundledSolutionsFromSession()
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    saveBundledSolutionsToSession(bundledSolutions);
  }, [bundledSolutions]);

  const bundledProblemSummary = useMemo(
    () => buildBundledProblemSummary(bundledSolutions),
    [bundledSolutions]
  );

  const externalSelectedProblems = useMemo(
    () => buildExternalSelectedProblems(bundledSolutions),
    [bundledSolutions]
  );

  const handleRemoveBundledService = (serviceId: string) => {
    setBundledSolutions((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const handleClearBundledServices = () => {
    setBundledSolutions([]);
    clearBundledSolutionsFromSession();
  };

  const handleRequestSubmitted = () => {
    setBundledSolutions([]);
    clearBundledSolutionsFromSession();
  };

  return (
    <div
      id="client-need-intake-standalone-page"
      className={cn("consulting-platform-modern space-y-4 text-right animate-in fade-in duration-300", className)}
      dir="rtl"
    >
      {/* Top Return & Status Bar */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            id="intake-standalone-return-btn"
            onClick={onReturnBack}
            className="h-9 px-4 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground border border-border font-black text-xs cursor-pointer gap-1.5 shadow-2xs"
          >
            <ArrowRight className="w-3.5 h-3.5 text-primary" />
            <span>{returnBackLabel || "العودة إلى دليل كافة الخدمات"}</span>
          </Button>

          {showReturnToAll && (
            <Button
              type="button"
              variant="outline"
              onClick={onReturnToAll}
              className="h-9 px-3.5 rounded-xl border-border bg-card hover:bg-secondary text-foreground font-bold text-xs cursor-pointer gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span>دليل كافة الخدمات</span>
            </Button>
          )}
        </div>

        {bundledSolutions.length > 0 && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent border border-primary/20 text-accent-foreground text-[11.5px] font-black self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>
              تم نقل {bundledSolutions.length}{" "}
              {bundledSolutions.length === 1 ? "حل" : "حلول"} من «ابدأ من مشكلتك» تلقائياً
            </span>
          </div>
        )}
      </div>

      {/* Dedicated Full-Width Intake Form */}
      <ClientNeedIntakeForm
        asStandalonePage
        externalSelectedServices={bundledSolutions}
        externalProblemSummary={bundledProblemSummary}
        externalSelectedProblems={externalSelectedProblems}
        onRemoveExternalService={handleRemoveBundledService}
        onClearExternalServices={handleClearBundledServices}
        onRequestSubmitted={handleRequestSubmitted}
      />
    </div>
  );
}
