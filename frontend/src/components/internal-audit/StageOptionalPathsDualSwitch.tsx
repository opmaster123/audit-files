// src/components/internal-audit/StageOptionalPathsDualSwitch.tsx
// Two dedicated optional path switches side-by-side (المستوى المتقدم [اختياري] + الاختبار [اختياري])
// Refined with elegant light pastel mesh gradients matching Nuton & modern world-class edtech aesthetics.

import React from "react";
import { Zap, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StageOptionalPathsDualSwitchProps {
  stageNumber?: number;
  isAdvancedExpanded: boolean;
  onToggleAdvanced: () => void;
  isQuizExpanded: boolean;
  onToggleQuiz: () => void;
  advancedTitle?: string;
  quizTitle?: string;
  className?: string;
  showAdvanced?: boolean;
  showQuiz?: boolean;
}

export function StageOptionalPathsDualSwitch({
  stageNumber: _stageNumber,
  isAdvancedExpanded,
  onToggleAdvanced,
  isQuizExpanded,
  onToggleQuiz,
  advancedTitle = "المستوى المتقدم [اختياري]",
  quizTitle = "الاختبار [اختياري]",
  className,
  showAdvanced = true,
  showQuiz = true,
}: StageOptionalPathsDualSwitchProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-1.5", className)} dir="rtl">
      {/* 1. مفتاح المستوى المتقدم [اختياري] */}
      {showAdvanced && (
        <button
          type="button"
          data-advanced-switch="true"
          onClick={onToggleAdvanced}
          className={cn(
            "w-full p-2.5 sm:p-3 rounded-xl border transition-all duration-300 cursor-pointer select-none text-right flex items-center justify-between gap-2.5 shadow-2xs group",
            isAdvancedExpanded
              ? "border-amber-400 bg-amber-500/10 shadow-sm ring-1 ring-amber-300"
              : "border-amber-200/80 bg-gradient-to-r from-amber-50/85 via-yellow-50/40 to-card hover:border-amber-400 hover:bg-amber-100/60"
          )}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-300/60 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
            </div>
            <span className="text-xs sm:text-sm font-black text-foreground truncate">
              {advancedTitle} ⚡
            </span>
          </div>

          <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors">
            {isAdvancedExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </div>
        </button>
      )}

      {/* 2. مفتاح الاختبار [اختياري] */}
      {showQuiz && (
        <button
          type="button"
          data-quiz-switch="true"
          onClick={onToggleQuiz}
          className={cn(
            "w-full p-2.5 sm:p-3 rounded-xl border transition-all duration-300 cursor-pointer select-none text-right flex items-center justify-between gap-2.5 shadow-2xs group",
            isQuizExpanded
              ? "border-sky-400 bg-sky-500/10 shadow-sm ring-1 ring-sky-300"
              : "border-sky-200/80 bg-gradient-to-r from-sky-50/85 via-indigo-50/40 to-card hover:border-sky-400 hover:bg-sky-100/60"
          )}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-300/60 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
              <HelpCircle className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            </div>
            <span className="text-xs sm:text-sm font-black text-foreground truncate">
              {quizTitle} 📝
            </span>
          </div>

          <div className="w-6 h-6 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 transition-colors">
            {isQuizExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </div>
        </button>
      )}
    </div>
  );
}

export default StageOptionalPathsDualSwitch;
