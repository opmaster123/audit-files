// frontend/src/components/internal-audit/interview-training/InterviewWorkstationLightbox.tsx
import React from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Layers,
  Maximize2,
  Sparkles,
  Target,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface WorkstationLightboxItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  sectorTitle: string;
  workstationContext: string;
  learningObjectives: string[];
  practicalOutputs: string[];
  actionLabel?: string;
  onAction?: () => void;
}

interface InterviewWorkstationLightboxProps {
  item: WorkstationLightboxItem | null;
  onClose: () => void;
}

export default function InterviewWorkstationLightbox({
  item,
  onClose,
}: InterviewWorkstationLightboxProps) {
  if (!item) return null;

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="relative max-w-4xl w-[95vw] max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-md before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30 before:z-20"
        dir="rtl"
      >
        {/* هالة ضوئية خلفية خافتة */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none"
        />

        <div className="p-5 sm:p-7 space-y-5 relative">
          <DialogHeader className="text-right space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-black">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary animate-pulse" />
                </span>
                <span>معاينة بيئة العمل التطبيقية • {item.sectorTitle}</span>
              </div>

              <Badge
                variant="secondary"
                className="font-bold text-xs sm:text-sm px-3 py-1 rounded-full gap-1.5"
              >
                <Maximize2 className="w-3.5 h-3.5 text-primary" />
                <span>عارض التفاصيل</span>
              </Badge>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
                <Compass className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1 min-w-0">
                <DialogTitle className="text-lg sm:text-2xl font-black text-foreground leading-snug">
                  {item.title}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                  {item.subtitle}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* الصورة المكبرة */}
          <div className="group relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-primary/20 bg-secondary shadow-sm">
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105" loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 flex-wrap">
              <div className="space-y-1 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-primary-foreground/95 bg-primary/85 px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>سياق المحطة الميداني</span>
                </span>
                <p className="text-sm sm:text-base font-bold text-primary-foreground leading-[1.7]">
                  {item.workstationContext}
                </p>
              </div>
            </div>
          </div>

          {/* شبكة الأهداف والمخرجات */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-border space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  الأهداف التعليمية للمحطة
                </h4>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {item.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-accent/50 border border-primary/20 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  المخرجات العملية للجنة التوظيف
                </h4>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {item.practicalOutputs.map((out, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-1.5" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* أزرار الإجراء */}
          <div className="flex items-center justify-between flex-wrap gap-3 pt-2 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-11 px-5 rounded-xl text-sm sm:text-base font-bold border-border"
            >
              إغلاق المعاينة
            </Button>

            {item.onAction && (
              <Button
                type="button"
                onClick={() => {
                  const fn = item.onAction;
                  onClose();
                  fn?.();
                }}
                className="h-11 px-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base font-black gap-2 shadow-sm"
              >
                <span>{item.actionLabel || "فتح القسم والبدء بالتدريب"}</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
