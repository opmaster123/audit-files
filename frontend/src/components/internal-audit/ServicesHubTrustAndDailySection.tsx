// src/components/internal-audit/ServicesHubTrustAndDailySection.tsx
// =========================================================================
// أركان بوابة الاستشارات الرئيسية:
// 1. لمحة أمثلة عملية واقعية (قبل ← بعد) مع معاينة مصورة ونافذة Lightbox
// 2. شريط الثقة ووضوح خطوات العمل + الأسئلة الشائعة التفاعلية
// مبنية بالكامل بمتغيرات التصميم الدلالية (Semantic Tokens)
// =========================================================================

import React, { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Lock,
  MessageSquareText,
  PackageCheck,
  PhoneCall,
  Users,
  ZoomIn,
  ShieldCheck,
  Workflow
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BEFORE_AFTER_CASES } from "@/data/clientProblemSolverData";
import ConsultingWorkstationLightbox, {
  type WorkstationLightboxItem
} from "./ConsultingWorkstationLightbox";

interface ServicesHubTrustAndDailySectionProps {
  itUnitsCount: number;
  onOpenItSection: () => void;
  onOpenProblemSolver: (scenarioId?: string) => void;
  onOpenIntake?: () => void;
  className?: string;
}

const CASE_THUMBNAILS = [
  "/images/sectors/restaurants.webp",
  "/images/sectors/food_factories.webp",
  "/images/sectors/logistics.webp"
];

const TRUST_PILLARS: Array<{
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    title: "فريق استشاري وتقني متعدد التخصصات",
    desc: "نجمع بين الخبرة المالية والإدارية والرقابية وبين التنفيذ التقني العملي في مسار واحد.",
    icon: Users
  },
  {
    title: "مكالمة تشخيص أولية مجانية",
    desc: "تبدأ بتفهم واقع منشأتك والتحدي الحقيقي دون أي التزام مالي أو تعقيد إداري.",
    icon: PhoneCall
  },
  {
    title: "مخرجات عملية ملموسة بيدك",
    desc: "ملفات، لوائح، تقارير، وأنظمة قابلة للاستخدام والتطوير الفوري من قِبل فريقك.",
    icon: PackageCheck
  },
  {
    title: "سرية عالية لبيانات منشأتك",
    desc: "التعامل مع كافة الوثائق والمعلومات المالية والتشغيلية وفق ضوابط سرية وحماية بيانات واضحة.",
    icon: Lock
  }
];

const FAQ_ITEMS: Array<{ id: string; q: string; a: string }> = [
  {
    id: "faq-size",
    q: "هل خدمات خُطى مناسبة للمنشآت الصغيرة والمتوسطة أم للشركات الكبرى فقط؟",
    a: "نخدم جميع الأحجام؛ لدينا مسار تشغيلي مخصص للمنشآت الصغيرة والمتوسطة يركز على ضبط الكاش والإجراءات والمبيعات، ومسارات متقدمة للشركات العائلية والمجموعات والقطاع غير الربحي."
  },
  {
    id: "faq-after-request",
    q: "ماذا يحدث بعد إرسال طلب الاستشارة أو اختيار مشكلتي؟",
    a: "يتواصل معك فريق خُطى خلال يوم عمل لتحديد مكالمة تشخيص مجانية لفهم تفاصيل منشأتك، ثم نصيغ لك نطاق عمل واضحاً ومخرجات محددة وجدولاً زمنياً للتنفيذ."
  },
  {
    id: "faq-delivery",
    q: "هل يُنفَّذ العمل حضورياً أم عن بُعد؟",
    a: "نوفر المرونة الكاملة حسب طبيعة المشروع وموقع المنشأة؛ يمكن تنفيذ الاستشارات والتقارير والحلول التقنية عن بُعد بالكامل، مع إمكانية الزيارات الميدانية وورش العمل الحضورية عند الحاجة."
  },
  {
    id: "faq-duration",
    q: "كم تستغرق مدة تنفيذ الخدمة الاستشارية أو التقنية؟",
    a: "المهام السريعة مثل فحص الاستضافة أو تأمين الموقع أو لوحات المتابعة تبدأ من أسبوع إلى أسبوعين، بينما مشاريع التأسيس الشاملة وإعادة الهيكلة تمتد عادة بين 3 و6 أسابيع وفق نطاق العمل."
  },
  {
    id: "faq-pricing",
    q: "كيف تُحدَّد الأتعاب؟ وهل توجد خيارات اشتراك شهري؟",
    a: "لا نفرض باقات موحدة لا تناسب حجمك؛ يُحدَّد السعر بعد مكالمة التشخيص بناءً على النطاق الفعلي وحجم الفروع. كما تتوفر خيارات مرافقة شهرية مرنة لمن يفضّلون المتابعة المستمرة بدلاً من مشروع واحد كبير."
  },
  {
    id: "faq-confidentiality",
    q: "كيف تحمون سرية الملفات المالية والتشغيلية لمنشأتنا؟",
    a: "تُعامل كافة البيانات والمستندات بأعلى درجات الخصوصية ولا يُشترط رفع أي ملفات في مرحلة الطلب الأولي، كما نعتمد اتفاقيات سرية رسمية قبل استلام أي بيانات داخلية."
  }
];

export default function ServicesHubTrustAndDailySection({
  itUnitsCount: _itUnitsCount,
  onOpenItSection: _onOpenItSection,
  onOpenProblemSolver,
  onOpenIntake,
  className
}: ServicesHubTrustAndDailySectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [lightboxItem, setLightboxItem] = useState<WorkstationLightboxItem | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className={cn("space-y-4 pt-1 text-right", className)} dir="rtl">
      {/* ================================================================= */}
      {/* 1. REALISTIC BEFORE -> AFTER IMPACT SNAPSHOT (مع صور وLightbox)   */}
      {/* ================================================================= */}
      <div
        id="services-before-after-section"
        className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-4 sm:p-6 shadow-sm space-y-4 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30"
      >
        <div className="absolute -top-16 -right-12 w-56 h-56 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Workflow className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h2 className="text-lg sm:text-xl font-black text-foreground">
                أمثلة عملية واقعية (قبل ← بعد)
              </h2>
              <p className="text-xs sm:text-sm font-medium text-muted-foreground leading-[1.8]">
                لمحة سريعة توضح كيف تتحول التحديات اليومية داخل المنشأة إلى نظام عمل مستقر ومخرجات واضحة.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenProblemSolver()}
            className="text-xs font-black text-primary hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>ابدأ بتحديد مشكلتك الآن</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-3.5">
          {BEFORE_AFTER_CASES.map((item, idx) => {
            const thumb = CASE_THUMBNAILS[idx % CASE_THUMBNAILS.length];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      imageSrc: thumb,
                      title: item.sectorLabel,
                      subtitle: item.durationLabel,
                      badgeLabel: "حالة عملية موثقة",
                      environmentDescription: `${item.beforeProblem} — ${item.actionTaken}`,
                      objectives: [
                        "تشخيص موضع الخلل التشغيلي والمالي بدقة.",
                        "تصميم وتطبيق ضوابط يومية قابلة للاستدامة."
                      ],
                      deliverables: [item.afterResult],
                      ctaLabel: "ابدأ بتشخيص منشأتك",
                      onCtaClick: () => onOpenProblemSolver()
                    })
                  }
                  className="group relative aspect-[16/9] w-full overflow-hidden bg-muted cursor-pointer text-right"
                >
                  <img
                    src={thumb}
                    alt={item.sectorLabel}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 w-7 h-7 rounded-lg bg-card/90 text-foreground flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-black text-primary-foreground">
                      {item.sectorLabel}
                    </span>
                    <Badge className="bg-primary/90 text-primary-foreground border border-primary-foreground/20 text-[10px] font-bold shrink-0">
                      {item.durationLabel}
                    </Badge>
                  </div>
                </button>

                <div className="p-3.5 space-y-2 text-xs flex-1 flex flex-col justify-between">
                  <p className="font-semibold text-destructive bg-destructive/10 border border-destructive/20 p-2.5 rounded-xl leading-[1.8]">
                    {item.beforeProblem}
                  </p>
                  <p className="font-medium text-foreground/85 px-1 leading-[1.8]">
                    {item.actionTaken}
                  </p>
                  <p className="font-bold text-primary bg-accent border border-primary/20 p-2.5 rounded-xl leading-[1.8]">
                    {item.afterResult}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. TRUST PILLARS + INTERACTIVE FAQ ACCORDION                      */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Trust Pillars */}
        <div className="xl:col-span-5 relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-5 shadow-sm space-y-3.5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h2 className="text-lg font-black text-foreground">
                لماذا يختار أصحاب المنشآت خُطى؟
              </h2>
              <p className="text-xs font-medium text-muted-foreground leading-[1.8]">
                وضوح في النطاق، سرعة في الاستجابة، ومخرجات عملية قابلة للتطبيق الفوري.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {TRUST_PILLARS.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border bg-card p-3 flex items-start gap-3 shadow-2xs"
                >
                  <span className="w-9 h-9 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                    <IconComp className="w-4 h-4" />
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="text-xs sm:text-sm font-black text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-medium text-muted-foreground leading-[1.8]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            type="button"
            onClick={onOpenIntake || (() => onOpenProblemSolver())}
            className="w-full h-10 rounded-xl text-xs font-black bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer gap-2 shadow-sm"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-foreground" />
            </span>
            <MessageSquareText className="w-4 h-4" />
            <span>احجز مكالمة تشخيص أولية مجانية</span>
          </Button>
        </div>

        {/* Interactive FAQ */}
        <div
          id="services-faq-section"
          className="xl:col-span-7 relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-5 shadow-sm space-y-3 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30"
        >
          <div className="space-y-0.5">
            <h2 className="text-lg font-black text-foreground">
              أسئلة شائعة قبل طلب الاستشارة
            </h2>
            <p className="text-xs font-medium text-muted-foreground leading-[1.8]">
              إجابات سريعة وواضحة على أكثر ما يتساءل عنه أصحاب الشركات قبل التواصل.
            </p>
          </div>

          <div className="space-y-2">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "rounded-2xl border transition-colors overflow-hidden",
                    isOpen
                      ? "border-primary/40 bg-accent/60"
                      : "border-border bg-card hover:border-primary/30"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="w-full px-4 py-3 text-right flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-black text-foreground leading-snug">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 text-xs sm:text-[13px] font-medium text-foreground/85 leading-[1.8] border-t border-border/70 pt-2.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ConsultingWorkstationLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
