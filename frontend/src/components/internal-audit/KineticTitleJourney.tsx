// src/components/internal-audit/KineticTitleJourney.tsx
import React, { useState, useEffect, useRef } from "react";
import { Milestone } from "lucide-react";
import { cn } from "@/lib/utils";

interface TitleWord {
  id: number;
  text: string;
  colorClass: string;
  shadowClass: string;
  iconBorderClass: string;
  iconTextClass: string;
}

const WORDS: TitleWord[] = [
  {
    id: 1,
    text: "رِحْلَةُ",
    colorClass: "text-warning",
    shadowClass: "drop-shadow-xs",
    iconBorderClass: "border-warning shadow-xs",
    iconTextClass: "text-warning",
  },
  {
    id: 2,
    text: "تَعَلُّمِ",
    colorClass: "text-info",
    shadowClass: "drop-shadow-xs",
    iconBorderClass: "border-info shadow-xs",
    iconTextClass: "text-info",
  },
  {
    id: 3,
    text: "مِهْنَةِ",
    colorClass: "text-accent",
    shadowClass: "drop-shadow-xs",
    iconBorderClass: "border-accent shadow-xs",
    iconTextClass: "text-accent",
  },
  {
    id: 4,
    text: "المُرَاجَعَةِ",
    colorClass: "text-primary",
    shadowClass: "drop-shadow-xs",
    iconBorderClass: "border-primary shadow-xs",
    iconTextClass: "text-primary",
  },
  {
    id: 5,
    text: "الدَّاخِلِيَّةِ",
    colorClass: "text-foreground",
    shadowClass: "drop-shadow-xs",
    iconBorderClass: "border-primary shadow-xs",
    iconTextClass: "text-primary",
  },
];

export default function KineticTitleJourney({ className }: { className?: string }) {
  // step from 0 to 5 (0: icon at start, 5: all words revealed)
  const [step, setStep] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Sequential progression of icon and words
    if (step < WORDS.length) {
      timerRef.current = setTimeout(() => {
        setStep((prev) => prev + 1);
      }, 550);
    } else {
      // Pause at full revelation for 3 seconds, then smoothly loop
      timerRef.current = setTimeout(() => {
        setStep(0);
      }, 3500);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [step]);

  // Click to replay immediately
  const handleRestart = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStep(0);
  };

  // Progress percentage (0% to 100%)
  const progressPercent = Math.min(100, Math.round((step / WORDS.length) * 100));
  const activeWord = WORDS[Math.max(0, Math.min(WORDS.length - 1, step - 1))];

  return (
    <div
      onClick={handleRestart}
      className={cn(
        "relative select-none cursor-pointer py-1 inline-block max-w-full font-cairo",
        className
      )}
      dir="rtl"
      title="انقر لإعادة انطلاق الأيقونة"
    >
      {/* 1. THE PHRASE WORDS (كل كلمة بلون مختلف مع خط Cairo الفاخر) */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-black tracking-tight leading-snug flex items-center gap-x-3 sm:gap-x-4 md:gap-x-5 flex-wrap font-cairo">
        {WORDS.map((w) => {
          const isRevealed = step >= w.id;
          const isCurrent = step === w.id;

          return (
            <span
              key={w.id}
              className={cn(
                "transition-all duration-500 ease-out inline-block transform font-cairo font-black",
                w.colorClass,
                w.shadowClass,
                isRevealed
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-2 scale-90 blur-xs",
                isCurrent && "scale-105"
              )}
            >
              {w.text}
            </span>
          );
        })}
      </h1>

      {/* 2. THE ROAD TRACK WITH THE LEADING MOVING ICON (الطريق والأيقونة المنطلقة عليه) */}
      <div className="relative mt-2.5 pt-1 pb-1 w-full max-w-xl">
        {/* Road Base Track */}
        <div className="relative h-2.5 rounded-full bg-secondary/80 border border-border/70 overflow-visible">
          {/* Dashed Center Road Line */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-primary/30 pointer-events-none" />

          {/* Active Flowing Multicolor Road Progress */}
          <div
            className="h-full rounded-full bg-gradient-to-l from-warning via-info via-accent to-primary shadow-xs transition-all duration-500 ease-out relative"
            style={{
              width: `${Math.max(6, progressPercent)}%`,
            }}
          />

          {/* The Moving Leading Icon (الأيقونة المنطلقة على الطريق) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-out z-10"
            style={{
              right: `calc(${progressPercent}% - 14px)`,
            }}
          >
            <div
              className={cn(
                "w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-card border-2 flex items-center justify-center shadow-md transition-all duration-300",
                step > 0 && activeWord
                  ? cn(activeWord.iconBorderClass, activeWord.iconTextClass)
                  : "border-primary text-primary shadow-primary/20"
              )}
            >
              <Milestone className="w-4 h-4 animate-pulse stroke-[2.2]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
