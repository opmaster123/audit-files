// src/components/internal-audit/CaasRetainerModal.tsx
// الباقات - نموذج الإدارات الاستشارية المتكاملة بنموذج اشتراك مرن (صفحة مستقلة أو نافذة كاملة)

import React, { useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Boxes,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Scale,
  TrendingUp,
  Calculator,
  Workflow,
  Briefcase,
  ClipboardCheck,
  Lock,
  Award,
  HelpCircle,
  Send,
  Users,
  AlertTriangle,
  FileCheck2,
  BarChart3,
  Landmark,
  Settings
} from "lucide-react";

interface CaasRetainerModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  isStandalonePage?: boolean;
  onReturnToAll?: () => void;
  onSelectRetainer?: (tierTitle: string) => void;
  onOpenSavings?: () => void;
  onOpenQuickIntake?: () => void;
  onPreviewDataRoom?: () => void;
  onPreviewBadge?: () => void;
}

export default function CaasRetainerModal({
  isOpen = true,
  onClose,
  isStandalonePage = false,
  onReturnToAll,
  onSelectRetainer,
  onOpenSavings,
  onOpenQuickIntake,
  onPreviewDataRoom,
  onPreviewBadge
}: CaasRetainerModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (sectionId: string) => {
    if (isStandalonePage) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const container = scrollContainerRef.current;
    const target = container?.querySelector(`#${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickNavItems = [
    { id: "caas-expertise-pillars", label: "الخبرات والمقارنة" },
    { id: "caas-subscription-packages", label: "الباقات (3)" },
    { id: "caas-tangible-deliverables", label: "المخرجات (8)" },
    { id: "caas-how-we-work", label: "آلية العمل" },
    { id: "caas-packages-faq", label: "الأسئلة الشائعة" },
    { id: "caas-diagnostic-cta", label: "جلسة التشخيص" }
  ];

  const expertiseAreas = [
    {
      title: "المراجعة الداخلية والرقابة",
      description: "تقييم الضوابط، تنفيذ المراجعات، معالجة الملاحظات وتحسين الرقابة.",
      icon: ShieldCheck,
      cardClass: "bg-sky-50/90 border-sky-100/90",
      iconClass: "text-sky-700"
    },
    {
      title: "الحوكمة والالتزام",
      description: "بناء الأطر والسياسات والصلاحيات وتعزيز الالتزام المؤسسي.",
      icon: Scale,
      cardClass: "bg-emerald-50/90 border-emerald-100/90",
      iconClass: "text-emerald-700"
    },
    {
      title: "المخاطر وإدارة الأداء",
      description: "تحديد المخاطر وقياس الأداء ومتابعة مؤشرات النتائج.",
      icon: TrendingUp,
      cardClass: "bg-violet-50/90 border-violet-100/90",
      iconClass: "text-violet-700"
    },
    {
      title: "الاستشارات المالية",
      description: "التحليل المالي ودراسات الجدوى وتطوير القرارات المالية.",
      icon: Calculator,
      cardClass: "bg-amber-50/90 border-amber-100/90",
      iconClass: "text-amber-700"
    },
    {
      title: "التطوير المؤسسي والتشغيلي",
      description: "تطوير الإجراءات والهياكل ورفع كفاءة العمليات.",
      icon: Workflow,
      cardClass: "bg-teal-50/90 border-teal-100/90",
      iconClass: "text-teal-700"
    },
    {
      title: "الاستراتيجية وتطوير الأعمال",
      description: "تطوير نماذج الأعمال ودعم النمو والتوسع وصناعة القرارات.",
      icon: Briefcase,
      cardClass: "bg-rose-50/90 border-rose-100/90",
      iconClass: "text-rose-700"
    }
  ];

  const valueComparisonRows = [
    { inHouse: "التزامات رواتب ومزايا مستمرة", khuta: "اشتراك بتكلفة متفق عليها" },
    { inHouse: "الاعتماد على خبرات محدودة", khuta: "الوصول إلى تخصصات متعددة" },
    { inHouse: "صعوبة تغطية جميع المجالات", khuta: "تكامل الخبرات تحت فريق واحد" },
    { inHouse: "الحاجة إلى التدريب والتطوير", khuta: "الاستفادة من خبرات جاهزة" },
    { inHouse: "تأثر العمل بغياب الموظفين", khuta: "استمرارية وفق اتفاقية الخدمة" },
    { inHouse: "تكاليف تأسيس وإدارة إضافية", khuta: "نموذج تشغيلي مرن" }
  ];

  const subscriptionPackages = [
    {
      code: "01",
      name: "باقة الرقابة والتأسيس",
      badge: "أساسية",
      headline: "لضبط أعمال المنشأة",
      target: "للشركات الناشئة والمتوسطة والمنشآت التي ترغب في بناء أساس رقابي ومؤسسي سليم.",
      pricingBasis: "اشتراك مرن (شهري / ربع سنوي / سنوي) • يُحدَّد حسب حجم المنشأة",
      scopeTags: ["المراجعة الداخلية", "إدارة المخاطر", "الحوكمة والالتزام"],
      image: "/images/audit-map/khutta-hero-desk.webp",
      imageAlt: "باقة الرقابة والتأسيس - لضبط أعمال المنشأة",
      deliverablesLabel: "الخدمات والمخرجات:",
      deliverables: [
        "تقييم أولي للنظام الرقابي والحوكمي.",
        "إعداد سجل المخاطر المؤسسية.",
        "إعداد وتحديث خطة المراجعة الداخلية.",
        "تنفيذ مراجعات ربع سنوية للعمليات ذات الأولوية (4 تقارير تدقيق شاملة سنوياً).",
        "متابعة الملاحظات والتوصيات التصحيحية.",
        "إعداد تقارير دورية للإدارة.",
        "استشارات مهنية وتشخيصية فورية لدعم القرارات الرقابية (حتى 15 ساعة شهرياً).",
        "حضور اجتماعات لجان المراجعة الربع سنوية."
      ],
      outcome: "منشأة أكثر انضباطاً، وضوابط أكثر وضوحاً، ومخاطر تحت المتابعة.",
      cardClass: "border-sky-200/90",
      badgeClass: "bg-sky-100/95 text-sky-800 hover:bg-sky-100 border border-sky-200",
      tagClass: "bg-sky-50 text-sky-800 border-sky-200/80",
      outcomeBoxClass: "bg-sky-50/85 border-sky-200/75",
      ctaClass: "bg-sky-100 text-sky-900 hover:bg-sky-200/80 border border-sky-200"
    },
    {
      code: "02",
      name: "باقة التميز والرقابة المتكاملة",
      badge: "الأكثر ملاءمة",
      headline: "لرفع كفاءة الأداء والرقابة",
      target: "للشركات المتوسطة والمجموعات التجارية ومتعددة الفروع التي تحتاج إلى رقابة مستمرة وإدارة مخاطر متقدمة.",
      pricingBasis: "اشتراك مرن (شهري / سنوي) • يُحدَّد حسب عدد الفروع ونطاق التشغيل",
      scopeTags: ["+ الأداء والفروع", "+ التطوير التشغيلي", "+ مكافحة الاحتيال"],
      image: "/images/consulting/srv-04-erm-risk.webp",
      imageAlt: "باقة التميز والرقابة المتكاملة - لرفع كفاءة الأداء والرقابة",
      deliverablesLabel: "تشمل جميع خدمات الباقة الأساسية، بالإضافة إلى:",
      deliverables: [
        "إدارة أنشطة المراجعة الداخلية بنموذج تشاركي متكامل.",
        "مراجعات مالية وتشغيلية متخصصة.",
        "مراجعة شهرية مستمرة مع فحص فوري للمشتريات والمبيعات والمخزون والعقود الحساسة.",
        "تقييم مصفوفة الصلاحيات وتحديثها.",
        "تطوير سجل المخاطر ومؤشرات الإنذار المبكر.",
        "فحص مؤشرات الأداء وكفاءة الفروع.",
        "مراجعة حالات الاشتباه والاحتيال وتفعيل قنوات الإبلاغ.",
        "اجتماعات دورية مع الإدارة التنفيذية.",
        "تقارير تنفيذية لمجلس الإدارة ولجنة المراجعة حسب الهيكل المعتمد.",
        "وصول دائم لغرفة البيانات المشفرة وشهادة الجاهزية الرقمية."
      ],
      outcome: "رقابة مستمرة، ورؤية أوضح للمخاطر، وتحسين قابل للقياس في كفاءة العمليات.",
      cardClass: "border-emerald-500/45 ring-1 ring-emerald-500/15",
      badgeClass: "bg-emerald-100/95 text-emerald-800 hover:bg-emerald-100 border border-emerald-200",
      tagClass: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
      outcomeBoxClass: "bg-emerald-50/85 border-emerald-200/75",
      ctaClass: "bg-emerald-100 text-emerald-900 hover:bg-emerald-200/80 border border-emerald-200"
    },
    {
      code: "03",
      name: "باقة الشريك الاستراتيجي",
      badge: "مؤسسية",
      headline: "للنمو والحوكمة والقرارات الاستراتيجية",
      target: "للشركات الكبرى والمجموعات الاستثمارية والشركات العائلية والمؤسسات شبه الحكومية والأوقاف التي تتطلب دعماً استشارياً على مستوى مجالس الإدارة.",
      pricingBasis: "اشتراك استراتيجي سنوي مخصص • يُحدَّد حسب حجم المجموعة ومجالس الإدارة",
      scopeTags: ["+ الاستشارات المالية", "+ الاستراتيجية والنمو", "+ الذكاء الاصطناعي"],
      image: "/images/consulting/srv-05-business-continuity.webp",
      imageAlt: "باقة الشريك الاستراتيجي - للنمو والحوكمة والقرارات الاستراتيجية",
      deliverablesLabel: "تشمل جميع خدمات الباقات السابقة، بالإضافة إلى:",
      deliverables: [
        "مستشار تنفيذي متخصص لدعم الإدارة العليا.",
        "تطوير إطار الحوكمة وممارسات مجلس الإدارة.",
        "أمانة سر ودعم أعمال مجلس الإدارة ولجان المراجعة والمخاطر والحوكمة.",
        "تقييم الأداء الاستراتيجي والتشغيلي.",
        "الاستشارات المالية والاستثمارية ودراسات الجدوى.",
        "مراجعة صفقات الاندماج والاستحواذ والفحص النافي للجهالة.",
        "تقييم فرص التوسع وتحسين نماذج الأعمال.",
        "أتمتة الرقابة وتحليل البيانات بالذكاء الاصطناعي.",
        "إعداد تقارير استراتيجية وتنفيذية لمجلس الإدارة.",
        "استشارات غير محدودة واجتماعات استراتيجية دورية مع القيادات التنفيذية وكبار الملاك على مدار العام."
      ],
      outcome: "شريك استشاري يدعم قرارات النمو، ويعزز الحوكمة، ويرفع نضج المنشأة المؤسسي.",
      cardClass: "border-violet-400/45 ring-1 ring-violet-400/15",
      badgeClass: "bg-violet-100/95 text-violet-800 hover:bg-violet-100 border border-violet-200",
      tagClass: "bg-violet-50 text-violet-800 border-violet-200/80",
      outcomeBoxClass: "bg-violet-50/85 border-violet-200/75",
      ctaClass: "bg-violet-100 text-violet-900 hover:bg-violet-200/80 border border-violet-200"
    }
  ];

  const tangibleDeliverables = [
    {
      title: "تقارير الإدارة ومجلس الإدارة",
      description: "ملخصات تنفيذية تساعد على اتخاذ القرار.",
      image: "/images/audit-map/interview-panel-hero.webp",
      icon: Users,
      iconBg: "bg-indigo-100 text-indigo-700"
    },
    {
      title: "سجل المخاطر المؤسسية",
      description: "مخاطر محددة ومصنفة وخطط استجابة.",
      image: "/images/audit-map/step-4-planning.webp",
      icon: AlertTriangle,
      iconBg: "bg-amber-100 text-amber-700"
    },
    {
      title: "تقارير المراجعة الداخلية",
      description: "نتائج الفحص والملاحظات والأسباب والتوصيات.",
      image: "/images/audit-map/step-11-reporting.webp",
      icon: FileCheck2,
      iconBg: "bg-emerald-100 text-emerald-700"
    },
    {
      title: "لوحات مؤشرات الأداء",
      description: "قياس الأداء ومتابعة الانحرافات.",
      image: "/images/audit-map/step-8-analytics.webp",
      icon: BarChart3,
      iconBg: "bg-sky-100 text-sky-700"
    },
    {
      title: "برامج التطوير المؤسسي",
      description: "بناء القدرات وتعزيز الأداء المؤسسي.",
      image: "/images/audit-map/step-2-knowledge.webp",
      icon: TrendingUp,
      iconBg: "bg-violet-100 text-violet-700"
    },
    {
      title: "الامتثال والرقابة التنظيمية",
      description: "ضمان الالتزام بالأنظمة واللوائح.",
      image: "/images/audit-map/step-5-controls.webp",
      icon: ShieldCheck,
      iconBg: "bg-teal-100 text-teal-700"
    },
    {
      title: "أدلة الحوكمة والسياسات",
      description: "أطر تنظيمية وصلاحيات وإجراءات معتمدة.",
      image: "/images/audit-map/step-3-charter.webp",
      icon: Landmark,
      iconBg: "bg-blue-100 text-blue-700"
    },
    {
      title: "خطط المعالجة والتحسين",
      description: "إجراءات تصحيحية ومسؤوليات ومواعيد تنفيذ.",
      image: "/images/audit-map/step-13-followup.webp",
      icon: Settings,
      iconBg: "bg-emerald-100 text-emerald-800"
    }
  ];

  const workMethodologySteps = [
    {
      step: "1",
      title: "التشخيص والتقييم",
      description: "دراسة الوضع الحالي وتحديد الفجوات والمخاطر والأولويات.",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentClass: "border-t-sky-400/70"
    },
    {
      step: "2",
      title: "تصميم نموذج العمل",
      description: "إعداد خطة العمل وتحديد نطاق الخدمات ومؤشرات الأداء والمخرجات.",
      badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
      accentClass: "border-t-teal-400/70"
    },
    {
      step: "3",
      title: "التنفيذ والتشغيل",
      description: "مباشرة الفريق الاستشاري لتنفيذ المراجعات والخدمات المتفق عليها.",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      accentClass: "border-t-emerald-500/70"
    },
    {
      step: "4",
      title: "المتابعة وقياس النتائج",
      description: "متابعة التوصيات وقياس التحسن ورفع تقارير الأداء.",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
      accentClass: "border-t-indigo-400/70"
    },
    {
      step: "5",
      title: "التطوير المستمر",
      description: "تحديث الأولويات وتطوير الضوابط ورفع مستوى النضج المؤسسي.",
      badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
      accentClass: "border-t-violet-400/70"
    }
  ];

  const packagesFaq = [
    {
      q: "كيف تُحتسب تكلفة الاشتراك؟",
      a: "تُحدَّد قيمة الاشتراك بشفافية وفق حجم المنشأة وعدد الفروع ونطاق التخصصات المطلوبة بعد جلسة التشخيص، مع إتاحة خيارات دفع مرنة."
    },
    {
      q: "ما الحد الأدنى لمدة العقد وهل يمكن التعديل؟",
      a: "تتيح العقود المرنة الترقية بين الباقات أو إضافة تخصصات مساندة أو إنهاء الاشتراك بإشعار مسبق دون التزامات توظيف دائمة."
    },
    {
      q: "كيف تضمن خُطى سرية بيانات المنشأة؟",
      a: "يتم العمل تحت اتفاقية عدم إفصاح رسمية وتبادل كافة التقارير واللوائح عبر قنوات محمية وغرفة بيانات مشفرة بصلاحيات محددة."
    },
    {
      q: "متى يبدأ الفريق العمل فعلياً بعد الاعتماد؟",
      a: "ينطلق الفريق في مرحلة التشخيص وجمع البيانات خلال أيام عمل قليلة من اعتماد النطاق، وفق جدول زمني ومؤشرات متابعة واضحة."
    }
  ];

  const handleCloseIfModal = () => {
    if (!isStandalonePage && onClose) {
      onClose();
    }
  };

  const handleSelectPackage = (label: string) => {
    handleCloseIfModal();
    if (onSelectRetainer) {
      onSelectRetainer(label);
    }
  };

  const bodySections = (
    <div className="w-full max-w-[1600px] mx-auto space-y-5">
      {/* Band 1: Executive Intro Banner (exact verbatim copy preserved) */}
      <div
        id="caas-executive-intro"
        className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-l from-primary/[0.06] via-white to-emerald-50/60 px-5 sm:px-6 py-3.5 ps-6 sm:ps-7 shadow-2xs"
      >
        <div
          className="absolute top-0 right-0 bottom-0 w-1.5 bg-gradient-to-b from-primary via-emerald-600 to-teal-500"
          aria-hidden="true"
        />
        <h2 className="text-base sm:text-lg font-black text-foreground leading-snug">
          إدارات استشارية متكاملة.. دون أعباء بناء إدارات داخلية كاملة.
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-1">
          نضع بين يدي منشأتك فريقاً متكاملاً من المستشارين والخبراء في المراجعة الداخلية والمخاطر والحوكمة والمالية والتطوير المؤسسي، يعمل معك بصورة مستمرة، وفق منهجيات مهنية واضحة، وبحلول عملية ترتبط بأهداف منشأتك ونتائج أعمالها.
        </p>
      </div>

      {/* Band 2: Zero-Whitespace 12-Column Executive Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Right (7 cols): Multidisciplinary Expertise Pillars */}
        <section
          id="caas-expertise-pillars"
          className="xl:col-span-7 scroll-mt-24 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs flex flex-col justify-between gap-3.5"
        >
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-foreground">
              خبرات مؤسسية متعددة.. تحت مظلة استشارية واحدة.
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              بدلاً من توظيف عدة إدارات وخبراء، تستفيد منشأتك من منظومة خبرات متكاملة تشمل:
            </p>
            <p className="text-[11px] sm:text-xs font-semibold text-primary/90 pt-0.5">
              تتدرّج تغطية التخصصات الستة عبر الباقات الثلاث وفق مستوى نضج واحتياج منشأتك، مع إمكانية إضافة أي مسار تخصصي عند الطلب.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
            {expertiseAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className={`caas-expertise-card rounded-xl border p-3.5 text-right space-y-1.5 transition-all hover:shadow-xs flex flex-col justify-start ${area.cardClass}`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 shrink-0 ${area.iconClass}`} />
                    <h4 className="text-[13px] sm:text-sm font-black text-foreground leading-snug">
                      {area.title}
                    </h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Left (5 cols): Institutional Value Comparison Table + Savings Calculator Link */}
        <section
          id="caas-why-khuta-comparison"
          className="xl:col-span-5 scroll-mt-24 rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs flex flex-col gap-3"
        >
          <h3 className="text-base sm:text-lg font-black text-foreground">
            لماذا خُطى بدلاً من بناء فريق داخلي؟
          </h3>

          <div className="rounded-xl border border-border/70 overflow-hidden flex-1 flex flex-col">
            <table className="w-full h-full table-fixed text-right border-collapse">
              <thead>
                <tr className="border-b border-border/80">
                  <th className="w-1/2 px-3.5 py-2.5 bg-rose-50/50 text-xs sm:text-[13px] font-black text-rose-700">
                    <span className="inline-flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>بناء فريق داخلي</span>
                    </span>
                  </th>
                  <th className="w-1/2 px-3.5 py-2.5 bg-emerald-50/75 text-xs sm:text-[13px] font-black text-emerald-700 border-r border-border/60">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>منظومة خُطى الاستشارية</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {valueComparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="caas-comparison-row transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-3.5 py-2.5 text-xs sm:text-[13px] text-muted-foreground leading-snug">
                      {row.inHouse}
                    </td>
                    <td className="px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-foreground bg-emerald-50/25 border-r border-border/60 leading-snug">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.khuta}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {onOpenSavings && (
            <Button
              type="button"
              id="packages-open-savings-btn"
              onClick={() => {
                handleCloseIfModal();
                onOpenSavings();
              }}
              className="w-full h-10 rounded-xl bg-emerald-100 hover:bg-emerald-200/80 text-emerald-950 border border-emerald-200 font-black text-xs sm:text-sm gap-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>احسب وفوراتك بالأرقام مقارنة بالتوظيف الداخلي</span>
              <ArrowLeft className="w-4 h-4 shrink-0" />
            </Button>
          )}
        </section>
      </div>

      {/* Band 3: Side-by-Side 3-Column Advisory Subscription Packages */}
      <section id="caas-subscription-packages" className="scroll-mt-24 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-black text-foreground">
            باقات الاشتراك الاستشارية
          </h3>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-slate-700 border border-border/70">
            3 باقات مرنة حسب مستوى النضج المؤسسي
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-stretch">
          {subscriptionPackages.map((pkg) => (
            <div
              key={pkg.code}
              id={`caas-subscription-pkg-${pkg.code}`}
              className={`caas-subscription-card group rounded-2xl border bg-card overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between text-right ${pkg.cardClass}`}
            >
              {/* Unified Image Header with Subtle Contrast Scrim */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-100 border-b border-border/60 shrink-0">
                <img
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  className="caas-unified-img w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-900/35 via-slate-900/10 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2 pointer-events-none">
                  <span className="bg-white/95 backdrop-blur-xs text-slate-900 border border-white/80 text-xs font-black px-3 py-1 rounded-full shadow-xs">
                    {pkg.code} | {pkg.name}
                  </span>
                  <Badge className={`font-bold text-xs px-3 py-1 rounded-full shrink-0 shadow-xs ${pkg.badgeClass}`}>
                    {pkg.badge}
                  </Badge>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
                <div className="pb-3 border-b border-border/60 space-y-2">
                  <h4 className="text-lg sm:text-xl font-black text-foreground leading-snug">
                    {pkg.headline}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                    {pkg.target}
                  </p>
                  <p className="text-[11px] sm:text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1.5">
                    {pkg.pricingBasis}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {pkg.scopeTags.map((tag, ti) => (
                      <span
                        key={ti}
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${pkg.tagClass}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 flex-1 flex flex-col">
                  <h5 className="text-xs sm:text-[13px] font-black text-foreground">
                    {pkg.deliverablesLabel}
                  </h5>
                  <ul className="space-y-1.5 text-[13px] text-foreground/90 flex-1">
                    {pkg.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Preview Links for Package 02 Included Assets */}
                  {pkg.code === "02" && (onPreviewDataRoom || onPreviewBadge) && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {onPreviewDataRoom && (
                        <button
                          type="button"
                          id="preview-vdr-from-pkg02"
                          onClick={onPreviewDataRoom}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 transition-colors cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5 text-sky-700" />
                          <span>معاينة غرفة البيانات</span>
                        </button>
                      )}
                      {onPreviewBadge && (
                        <button
                          type="button"
                          id="preview-badge-from-pkg02"
                          onClick={onPreviewBadge}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 transition-colors cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5 text-emerald-700" />
                          <span>معاينة شهادة الجاهزية</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Outcome + CTA Dock */}
              <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 space-y-2.5 mt-auto">
                <div className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${pkg.outcomeBoxClass}`}>
                  <span className="font-black text-foreground">النتيجة: </span>
                  <span className="text-slate-700">{pkg.outcome}</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSelectPackage(`${pkg.name} - ${pkg.headline}`)}
                  className={`w-full font-black text-xs sm:text-sm h-10 rounded-xl gap-2 cursor-pointer ${pkg.ctaClass}`}
                >
                  <span>طلب مناقشة الباقة</span>
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Band 4: Tangible Deliverables Showcase (8-card 4×2 with Unified Image Size) */}
      <section
        id="caas-tangible-deliverables"
        className="scroll-mt-24 rounded-3xl border border-border/80 bg-white/95 p-4 sm:p-5 shadow-2xs space-y-4"
      >
        <div>
          <h3 className="text-base sm:text-lg font-black text-foreground">
            ماذا ستحصل عليه فعلياً؟
          </h3>
          <div className="w-16 h-1 rounded-full bg-amber-400 mt-1.5" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tangibleDeliverables.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="caas-deliverable-card group rounded-2xl border border-border/80 bg-card overflow-hidden shadow-2xs hover:shadow-md transition-all text-right flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden bg-slate-100 border-b border-border/60 shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="caas-unified-img w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <h4 className="text-[14px] sm:text-[15px] font-black text-foreground leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Band 5: 5-Stage Visual Work Methodology */}
      <section id="caas-how-we-work" className="scroll-mt-24 space-y-3.5">
        <h3 className="text-base sm:text-lg font-black text-foreground">
          كيف نعمل مع منشأتك؟
        </h3>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-8 right-12 left-12 h-0.5 bg-gradient-to-l from-sky-200 via-emerald-200 to-violet-200 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {workMethodologySteps.map((s) => (
              <div
                key={s.step}
                className={`caas-workflow-step rounded-2xl border border-border/80 border-t-4 bg-card p-4 shadow-2xs hover:shadow-md transition-all text-right space-y-2 ${s.accentClass}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-8 h-8 rounded-full border font-black text-xs flex items-center justify-center shadow-2xs ${s.badgeClass}`}
                  >
                    {s.step}
                  </span>
                </div>
                <h4 className="text-sm sm:text-[15px] font-black text-foreground leading-snug">
                  {s.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Compact Packages FAQ */}
      <section id="caas-packages-faq" className="scroll-mt-24 space-y-3.5">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary shrink-0" />
          <h3 className="text-base sm:text-lg font-black text-foreground">
            أسئلة شائعة حول الباقات والتعاقد
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {packagesFaq.map((item, idx) => (
            <div
              key={idx}
              className="caas-faq-card rounded-2xl border border-border/80 bg-card p-4 sm:p-5 space-y-1.5 shadow-2xs text-right"
            >
              <h4 className="text-sm sm:text-[15px] font-black text-foreground leading-snug">
                {item.q}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Band 7: Space-Optimized 2-Column Diagnostic CTA */}
      <section id="caas-diagnostic-cta" className="scroll-mt-24">
        <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200/80 p-5 sm:p-6 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-3.5 text-right">
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-black text-emerald-800 leading-snug">
                  ابدأ بتقييم منشأتك.. ودعنا نبني معك نموذج العمل المناسب.
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  لا تحتاج إلى اتخاذ قرار بشأن حجم الفريق أو نوع الخدمات قبل معرفة احتياجات منشأتك. ابدأ بجلسة تشخيصية لتحديد الأولويات والنموذج الاستشاري الأنسب.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <Button
                  type="button"
                  onClick={() => handleSelectPackage("جلسة تشخيص احتياجات المنشأة - الباقات")}
                  className="h-11 px-7 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-[15px] gap-2 shadow-sm cursor-pointer"
                >
                  <span>اطلب جلسة تشخيص لمنشأتك</span>
                  <ArrowLeft className="w-4 h-4" />
                </Button>

                {onOpenQuickIntake && (
                  <Button
                    type="button"
                    id="packages-open-quick-intake-btn"
                    variant="outline"
                    onClick={() => {
                      handleCloseIfModal();
                      onOpenQuickIntake();
                    }}
                    className="h-11 px-5 rounded-xl bg-white/95 hover:bg-emerald-100/70 text-emerald-950 border-emerald-300 font-bold text-xs sm:text-sm gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>أو أرسل احتياج منشأتك لنتواصل معك</span>
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/95 border border-emerald-100 p-4 sm:p-5 space-y-2.5 shadow-2xs text-right">
                <div className="flex items-center gap-2 text-sm sm:text-base font-black text-foreground">
                  <ClipboardCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>جلسة تشخيص احتياجات المنشأة</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-foreground/90">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-black">•</span>
                    <span>فهم طبيعة النشاط وحجم العمليات.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-black">•</span>
                    <span>تحديد التحديات الرقابية والإدارية.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-black">•</span>
                    <span>تحديد المجالات التي تحتاج إلى دعم استشاري.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-black">•</span>
                    <span>اقتراح نطاق العمل والباقة المناسبة.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bar */}
      <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/70">
        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>عقود مرنة مع إمكانية إنهاء أو ترقية الاشتراك بإشعار مسبق</span>
        </div>

        {isStandalonePage && onReturnToAll ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReturnToAll}
            className="text-sm font-bold h-10 px-6 rounded-xl cursor-pointer w-full sm:w-auto gap-1.5"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى بوابة الاستشارات</span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCloseIfModal}
            className="text-sm font-bold h-10 px-6 rounded-xl cursor-pointer w-full sm:w-auto"
          >
            إغلاق
          </Button>
        )}
      </div>
    </div>
  );

  const quickNavBar = (
    <nav
      aria-label="التنقل السريع داخل صفحة الباقات"
      className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5"
    >
      {quickNavItems.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => scrollToSection(item.id)}
          className="whitespace-nowrap shrink-0 px-3 py-1 rounded-full text-xs font-bold bg-white/95 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-border/70 transition-colors cursor-pointer"
        >
          {item.label}
        </button>
      ))}
    </nav>
  );

  if (isStandalonePage) {
    return (
      <div
        id="khuta-packages-page"
        dir="rtl"
        className="rounded-3xl border border-border/80 bg-slate-50/75 shadow-sm overflow-hidden font-sans text-right animate-in fade-in duration-300"
      >
        {/* Sticky Top Bar for Standalone SEO Page */}
        <header className="sticky top-0 z-20 px-4 sm:px-6 py-3 border-b border-border/70 bg-gradient-to-l from-emerald-50/85 via-white/95 to-sky-50/80 backdrop-blur-md">
          <div className="w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              {onReturnToAll && (
                <Button
                  type="button"
                  id="packages-return-to-services-btn"
                  variant="outline"
                  size="sm"
                  onClick={onReturnToAll}
                  className="rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-black text-xs cursor-pointer gap-1.5 h-9 px-3.5 shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>العودة إلى بوابة الاستشارات</span>
                </Button>
              )}

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-2xs shrink-0">
                  <Boxes className="w-4.5 h-4.5 text-primary" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-black text-foreground leading-snug">
                    الباقات
                  </h1>
                  <p className="text-xs text-muted-foreground leading-snug">
                    اختر الباقة المناسبة لنضج منشأتك — اشتراك مرن يجمع الخبراء والمخرجات والمتابعة المستمرة
                  </p>
                </div>
              </div>
            </div>

            {quickNavBar}
          </div>
        </header>

        <div className="px-4 sm:px-6 py-4 sm:py-5">{bodySections}</div>
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleCloseIfModal()}>
      <DialogContent
        className="w-screen h-screen max-w-none max-h-none rounded-none sm:rounded-none border-0 shadow-none p-0 gap-0 flex flex-col overflow-hidden bg-card font-sans text-right"
        dir="rtl"
      >
        <DialogHeader className="shrink-0 px-5 sm:px-8 py-3 ps-14 sm:ps-16 border-b border-border/70 bg-gradient-to-l from-emerald-50/60 via-card to-sky-50/50 text-right space-y-0">
          <div className="w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-2xs shrink-0">
                <Boxes className="w-5 h-5 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-lg sm:text-xl font-black text-foreground leading-snug">
                  الباقات
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                  اختر الباقة المناسبة لنضج منشأتك — اشتراك مرن يجمع الخبراء والمخرجات والمتابعة المستمرة
                </DialogDescription>
              </div>
            </div>

            {quickNavBar}
          </div>
        </DialogHeader>

        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto bg-slate-50/70 px-5 sm:px-8 py-4 sm:py-5"
        >
          {bodySections}
        </div>
      </DialogContent>
    </Dialog>
  );
}
