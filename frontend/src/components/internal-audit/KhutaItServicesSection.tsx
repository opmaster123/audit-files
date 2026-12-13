// frontend/src/components/internal-audit/KhutaItServicesSection.tsx
// =========================================================================
// القسم المتخصص لخدمات تقنية المعلومات والذكاء الاصطناعي — المسار الرابع
// شبكة البطاقات البصرية ثلاثية الأبعاد الموحّدة مع المسارات الثلاثة
// عند الضغط على أي صورة/بطاقة تُفتح صفحة التفاصيل والتسعير الكاملة (7 أقسام)
// عربية صافية • صفر اختصارات إنجليزية
// =========================================================================

import React, { useState } from "react";
import {
  ArrowLeft,
  CalendarCheck,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Wrench,
  ZoomIn
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  IT_CONSULTING_UNITS,
  IT_SECTION_META,
  type ItConsultingUnit
} from "@/data/itServicesDirectoryData";
import ConsultingWorkstationLightbox, {
  type WorkstationLightboxItem
} from "./ConsultingWorkstationLightbox";

const IT_METHODOLOGY_IMAGES = [
  "/images/consulting/it-01-launch.jpg",
  "/images/consulting/it-02-dev.jpg",
  "/images/consulting/it-03-erp.jpg",
  "/images/consulting/srv-11-cybersecurity.webp"
];

// صور الوجه الخلفي المتنوعة لكل وحدة تقنية (جميعها مُتحقَّق من وجودها)
const IT_BACK_IMAGES: Record<string, string> = {
  "01": "/images/consulting/srv-08-compliance-regulatory.webp",
  "02": "/images/consulting/it-02-dev.jpg",
  "03": "/images/consulting/it-03-erp.jpg",
  "04": "/images/consulting/srv-10-internal-controls.webp",
  "05": "/images/consulting/srv-04-erm-risk.webp",
  "06": "/images/audit-map/learning-journey-hero.webp",
  "07": "/images/consulting/srv-05-business-continuity.webp",
  "08": "/images/consulting/srv-09-anti-fraud.webp",
  "09": "/images/sectors/restaurants.webp",
  "10": "/images/audit-map/interview-panel-hero.webp",
  "11": "/images/audit-map/khutta-hero-desk.webp"
};

interface KhutaItServicesSectionProps {
  onBookService?: (serviceTitle: string) => void;
  onSelectUnit?: (unit: ItConsultingUnit) => void;
  activeUnitId?: string | null;
  isFocusedMode?: boolean;
  onReturnToAll?: () => void;
  className?: string;
}

export default function KhutaItServicesSection({
  onBookService,
  onSelectUnit,
  activeUnitId,
  className
}: KhutaItServicesSectionProps) {
  const [lightboxItem, setLightboxItem] = useState<WorkstationLightboxItem | null>(null);

  return (
    <div className={cn("consulting-platform-modern space-y-4 text-foreground", className)} dir="rtl">
      {/* Subtle Unified Hint */}
      <div className="flex items-center justify-between flex-wrap gap-2 px-1 text-xs font-bold text-slate-600">
        <span>اضغط على أي صورة لعرض كامل تفاصيل الوحدة ونطاق العمل والمخرجات والأسعار الاسترشادية.</span>
        <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 text-sky-900 border border-sky-200 font-black">
          {IT_CONSULTING_UNITS.length} وحدة تقنية متاحة
        </span>
      </div>

      {/* =================================================================== */}
      {/* 2. UNIFIED 3D-FLIPPING IMAGE CARDS GRID (11 IT & AI UNITS)          */}
      {/* =================================================================== */}
      <div id="it-units-cards-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {IT_CONSULTING_UNITS.map((unit) => {
            const UnitIcon = unit.icon;
            const isCurrent = Boolean(activeUnitId && unit.id === activeUnitId);
            const backImgUrl = IT_BACK_IMAGES[unit.orderNumber] || unit.imageUrl;

            return (
              <div
                key={unit.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectUnit?.(unit)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectUnit?.(unit);
                  }
                }}
                className={cn(
                  "border-2 rounded-2xl transition-all duration-300 cursor-pointer group text-right relative shadow-xs card-flip-perspective select-none",
                  isCurrent
                    ? "scale-[1.02] shadow-lg ring-2"
                    : "hover:shadow-lg hover:-translate-y-1"
                )}
                style={{
                  backgroundColor: unit.palette.lightBg,
                  borderColor: isCurrent ? unit.palette.primary : unit.palette.border,
                  boxShadow: isCurrent
                    ? `0 10px 24px -6px ${unit.palette.border}99, 0 0 0 2px ${unit.palette.secondary}`
                    : `0 4px 12px -4px ${unit.palette.border}55`
                }}
              >
                {/* Soft Pastel Top Stripe */}
                <div
                  className="h-1.5 w-full shrink-0 relative z-30 rounded-t-xl"
                  style={{
                    background: `linear-gradient(to left, ${unit.palette.primary}, ${unit.palette.secondary})`
                  }}
                />

                {/* 3D Flip Card Container */}
                <div className="w-full h-36 sm:h-40 relative card-flip-inner rounded-b-xl">
                  {/* ================= FACE 1: FRONT FACE ================= */}
                  <div
                    className="card-flip-face card-flip-front rounded-b-xl overflow-hidden"
                    style={{ backgroundColor: unit.palette.lightBg }}
                  >
                    <div
                      className="absolute inset-2 border rounded-xl pointer-events-none z-10"
                      style={{ borderColor: `${unit.palette.secondary}B0` }}
                    />

                    <img
                      src={unit.imageUrl}
                      alt={unit.titleAr}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />

                    {/* Subtle Dark Bottom Gradient Scrim */}
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top-Right Number Pill */}
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono flex items-center justify-center absolute top-2 right-2 shadow-xs backdrop-blur-md z-20 border bg-card/90 text-foreground border-border">
                      #{unit.orderNumber}
                    </span>

                    {/* Top-Left Zoom Lightbox Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxItem({
                          imageSrc: unit.imageUrl,
                          title: unit.titleAr,
                          subtitle: unit.shortBadge,
                          badgeLabel: `${unit.categoryLabel} • #${unit.orderNumber}`,
                          environmentDescription: unit.solutionSummary || unit.problemStatement,
                          objectives: (unit.capabilities || []).slice(0, 4),
                          deliverables: (unit.deliverables || []).slice(0, 5),
                          ctaLabel: "عرض تفاصيل الوحدة والتسعير",
                          onCtaClick: () => onSelectUnit && onSelectUnit(unit)
                        });
                      }}
                      aria-label={`تكبير صورة ${unit.titleAr}`}
                      className="w-7 h-7 rounded-lg backdrop-blur-md border flex items-center justify-center absolute top-2 left-2 shadow-2xs z-30 bg-card/90 hover:bg-primary text-foreground hover:text-primary-foreground border-border cursor-pointer transition-colors"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>

                    {/* Featured Ribbon on #01 */}
                    {unit.isFeatured && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9.5px] font-black bg-amber-100/95 text-amber-950 border border-amber-300 absolute top-2 right-14 z-20 shadow-2xs">
                        <Sparkles className="w-2.5 h-2.5 text-amber-700" />
                        <span>الأكثر طلباً</span>
                      </span>
                    )}

                    {/* Frosted Light-Pastel Bottom Overlay */}
                    <div
                      className="absolute bottom-0 inset-x-0 px-2.5 pt-3 pb-2.5 z-20 text-right space-y-1 backdrop-blur-[2px]"
                      style={{
                        background: `linear-gradient(to top, ${unit.palette.lightBg}F7 0%, ${unit.palette.lightBg}EB 72%, transparent 100%)`
                      }}
                    >
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded-md text-[9.5px] font-black border shadow-2xs"
                        style={{
                          backgroundColor: unit.palette.pillBg,
                          color: unit.palette.pillText,
                          borderColor: unit.palette.border
                        }}
                      >
                        {unit.categoryLabel}
                      </span>
                      <h4 className="text-xs sm:text-[13px] font-black text-slate-900 leading-snug line-clamp-2">
                        {unit.titleAr}
                      </h4>
                    </div>
                  </div>

                  {/* ================= FACE 2: BACK FACE ================= */}
                  <div
                    className="card-flip-face card-flip-back rounded-b-xl overflow-hidden"
                    style={{ backgroundColor: unit.palette.lightBg }}
                  >
                    <div
                      className="absolute inset-2 border rounded-xl pointer-events-none z-10"
                      style={{ borderColor: `${unit.palette.border}B0` }}
                    />

                    <img
                      src={backImgUrl}
                      alt={`${unit.titleAr} - عرض تفصيلي`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    <span
                      className="px-2.5 py-0.5 rounded-lg text-xs font-black font-mono flex items-center justify-center absolute top-2 right-2 shadow-xs backdrop-blur-md z-20 border"
                      style={{
                        backgroundColor: `${unit.palette.pillBg}EB`,
                        color: unit.palette.pillText,
                        borderColor: unit.palette.border
                      }}
                    >
                      #{unit.orderNumber}
                    </span>

                    <div
                      className="w-7 h-7 rounded-lg backdrop-blur-md border flex items-center justify-center absolute top-2 left-2 shadow-2xs z-20"
                      style={{
                        backgroundColor: `${unit.palette.pillBg}EB`,
                        color: unit.palette.pillText,
                        borderColor: unit.palette.border
                      }}
                    >
                      <UnitIcon className="w-3.5 h-3.5" />
                    </div>

                    <div
                      className="absolute bottom-0 inset-x-0 px-2.5 pt-3 pb-2 z-20 text-right space-y-1 backdrop-blur-[2px]"
                      style={{
                        background: `linear-gradient(to top, ${unit.palette.lightBg}FA 0%, ${unit.palette.lightBg}ED 76%, transparent 100%)`
                      }}
                    >
                      <div className="flex items-center justify-between gap-1 flex-wrap">
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black border"
                          style={{
                            backgroundColor: unit.palette.pillBg,
                            color: unit.palette.pillText,
                            borderColor: unit.palette.border
                          }}
                        >
                          <PackageCheck className="w-3 h-3" />
                          <span>{unit.deliverables.length} مخرجات وأدوات</span>
                        </span>
                        <span className="text-[9.5px] font-black text-slate-800 inline-flex items-center gap-0.5">
                          <span>عرض التفاصيل</span>
                          <ArrowLeft className="w-2.5 h-2.5" />
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-2">
                        {unit.expectedImpact}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* =================================================================== */}
      {/* 3. METHODOLOGY STRIP WITH STATION THUMBNAILS (Light-box Enabled)    */}
      {/* =================================================================== */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-4 sm:p-6 space-y-4 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="absolute -top-16 -left-12 w-56 h-56 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-2 border-b border-border/80 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <h3 className="text-sm sm:text-base font-black text-foreground">
              {IT_SECTION_META.methodologyTitle}
            </h3>
          </div>
          <Badge variant="outline" className="text-[11px] font-black border-primary/20 bg-primary/10 text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse ml-1.5" />
            4 مراحل تنفيذية منضبطة
          </Badge>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {IT_SECTION_META.methodologySteps.map((step, idx) => {
            const thumb = IT_METHODOLOGY_IMAGES[idx % IT_METHODOLOGY_IMAGES.length];
            return (
              <div
                key={step.step}
                className="rounded-2xl bg-card border border-border overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      imageSrc: thumb,
                      title: `المرحلة ${step.step}: ${step.title}`,
                      subtitle: IT_SECTION_META.methodologyTitle,
                      badgeLabel: `محطة تنفيذية ${step.step}`,
                      environmentDescription: step.description,
                      objectives: [
                        "تحويل المتطلب التشغيلي إلى خطة تنفيذ تقنية واضحة.",
                        "ضمان جاهزية البنية والأمن وجودة التكامل قبل الإطلاق."
                      ],
                      deliverables: [
                        "وثيقة تصميم واعتماد المرحلة",
                        "قائمة تحقق اختبار الجودة والقبول"
                      ]
                    })
                  }
                  className="group relative aspect-[16/9] w-full overflow-hidden bg-muted cursor-pointer text-right"
                >
                  <img
                    src={thumb}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-primary text-primary-foreground text-[10px] font-mono font-black">
                    {step.step}
                  </span>
                  <span className="absolute top-2 left-2 w-7 h-7 rounded-lg bg-card/90 text-foreground flex items-center justify-center opacity-90 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <span className="absolute bottom-2 inset-x-2.5 text-xs font-black text-primary-foreground line-clamp-1">
                    {step.title}
                  </span>
                </button>
                <div className="p-3.5 space-y-1.5 text-right flex-1">
                  <p className="text-[11.5px] text-muted-foreground font-medium leading-[1.8]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 4. BOTTOM EXECUTIVE DISCOVERY CTA STRIP                             */}
      {/* =================================================================== */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] text-foreground p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start gap-3 text-right">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm sm:text-base font-black text-foreground">
              هل تواجه تحدياً تشغيلياً وتبحث عن الحل التقني الأنسب لمنشأتك؟
            </h4>
            <p className="text-xs text-muted-foreground font-medium leading-[1.8]">
              احجز جلسة تشخيص تقني مع فريق خُطى لتحديد البنية والأنظمة والأتمتة الأعلى عائداً على الاستثمار.
            </p>
          </div>
        </div>

        <Button
          type="button"
          onClick={() =>
            onBookService &&
            onBookService("جلسة تشخيص تقني وتحول رقمي — المسار التقني والذكاء الاصطناعي")
          }
          className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs sm:text-sm shadow-sm cursor-pointer shrink-0 gap-2"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>حجز جلسة تشخيص تقني</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </Button>
      </div>

      <ConsultingWorkstationLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
