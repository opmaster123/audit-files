// frontend/src/components/internal-audit/ConsultingWorkstationLightbox.tsx
// =========================================================================
// نافذة تكبير وفحص بيئة العمل التفاعلية (Workstation Lightbox Modal)
// تعرض الصورة بحجمها الكامل مع تفاصيل بيئة العمل والأهداف والمخرجات العملية
// مبنية بالكامل بمتغيرات التصميم الدلالية (Semantic Tokens) واتجاه RTL
// =========================================================================

import React from "react";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Compass,
  ShieldCheck
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface WorkstationLightboxItem {
  imageSrc: string;
  title: string;
  subtitle?: string;
  badgeLabel?: string;
  environmentDescription: string;
  objectives: string[];
  deliverables: string[];
  ctaLabel?: string;
  onCtaClick?: () => void;
}

interface ConsultingWorkstationLightboxProps {
  item: WorkstationLightboxItem | null;
  onClose: () => void;
}

export default function ConsultingWorkstationLightbox({
  item,
  onClose
}: ConsultingWorkstationLightboxProps) {
  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        dir="rtl"
        className="max-w-4xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border bg-card shadow-2xl text-right"
      >
        {item && (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card via-card to-primary/[0.04]">
            {/* Top Gradient Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-primary/30 via-primary to-primary/30" />

            {/* Full Visual Hero Preview */}
            <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-muted group">
              <img
                src={item.imageSrc}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 space-y-2 text-primary-foreground">
                <div className="flex items-center gap-2 flex-wrap">
                  {item.badgeLabel && (
                    <Badge className="bg-primary/90 text-primary-foreground border border-primary-foreground/20 text-[11px] font-black px-3 py-1 backdrop-blur-sm">
                      <span className="relative flex h-2 w-2 ml-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                      </span>
                      {item.badgeLabel}
                    </Badge>
                  )}
                </div>
                <DialogHeader className="text-right space-y-1 p-0">
                  <DialogTitle className="text-lg sm:text-2xl font-black text-primary-foreground leading-snug">
                    {item.title}
                  </DialogTitle>
                  {item.subtitle && (
                    <DialogDescription className="text-xs sm:text-sm font-semibold text-primary-foreground/85 leading-[1.8]">
                      {item.subtitle}
                    </DialogDescription>
                  )}
                </DialogHeader>
              </div>
            </div>

            {/* Body: 2-Column Pedagogical & Deliverables Details */}
            <div className="p-4 sm:p-6 space-y-5 relative">
              <div className="absolute -bottom-16 -left-12 w-56 h-56 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Column 1: Environment & Objectives */}
                <div className="rounded-2xl border border-border bg-card/90 p-4 sm:p-5 space-y-3 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-black text-foreground">
                        بيئة العمل والأهداف التطبيقية
                      </h4>
                      <p className="text-[11px] font-bold text-muted-foreground">
                        وصف المسار ومنهجية التنفيذ الميداني
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-foreground/85 leading-[1.8]">
                    {item.environmentDescription}
                  </p>

                  {item.objectives.length > 0 && (
                    <ul className="space-y-2 pt-2 border-t border-border/80">
                      {item.objectives.map((obj, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs font-semibold text-foreground/85 leading-[1.8]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Column 2: Deliverables & CTA */}
                <div className="rounded-2xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-4 sm:p-5 space-y-3 shadow-2xs flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-black text-foreground">
                          المخرجات العملية المرتبطة
                        </h4>
                        <p className="text-[11px] font-bold text-muted-foreground">
                          الأصول والوثائق القابلة للتطبيق المباشر
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-border/80">
                      {item.deliverables.map((del, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs font-semibold text-foreground/85 leading-[1.8]"
                        >
                          <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-1" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 mt-2 border-t border-border/80 flex items-center justify-end gap-2 flex-wrap">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={onClose}
                      className="h-9 px-4 rounded-xl border-border bg-secondary/70 hover:bg-secondary text-foreground font-bold text-xs cursor-pointer"
                    >
                      إغلاق المعاينة
                    </Button>
                    {item.ctaLabel && item.onCtaClick && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          const cb = item.onCtaClick;
                          onClose();
                          cb?.();
                        }}
                        className="h-9 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs cursor-pointer gap-1.5 shadow-sm"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
