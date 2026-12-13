// src/components/internal-audit/SmeOperationsServiceDeepDive.tsx
// =========================================================================
// تفصيل الخدمة الأولى: حزمة تنظيم وهيكلة التشغيل وضبط التكاليف للمنشآت والمؤسسات الصغيرة (SMEs)
// تصميم تسويقي وتنفيذي عالي التحويل مصمم خصيصاً لجذب ملاك المشاريع الصغيرة والأنشطة التجارية
// =========================================================================

import React, { useState } from "react";
import {
  Store,
  UtensilsCrossed,
  ShoppingBag,
  Wrench,
  Package,
  CheckCircle2,
  XCircle,
  TrendingUp,
  CalendarCheck,
  Check,
  AlertTriangle,
  ArrowRight,
  Coins,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SmeOperationsServiceDeepDiveProps {
  onBookSession?: (topic: string) => void;
  className?: string;
}

// 1. Sector Deep-Dives for Small Businesses
const SME_SECTOR_SOLUTIONS = [
  {
    id: "fb",
    title: "المطاعم والمقاهي والكافيهات",
    icon: UtensilsCrossed,
    badge: "F&B Sector",
    accentColor: "from-amber-500 to-orange-500",
    lightBg: "bg-amber-50/70 border-amber-200",
    painPoints: [
      "تآكل هامش الربح بسبب هدر مكونات الوجبات والمشروبات في المطبخ والبار",
      "عجز متكرر في صندوق الكاشير وتضارب تسويات تطبيقات التوصيل (جاهز، هنقرستيشن)",
      "توقف العمل وارتباك الطهاة عند غياب أي عامل لعدم وجود وصفات تشغيل قياسية (SOPs)",
      "مخاوف مستمرة من مخالفات منصة 'بلدي' وغرامات الشهادات الصحية والاشتراطات"
    ],
    solutions: [
      "هندسة التكلفة المعيارية للوجبات (Recipe & Food Cost) وتحديد نسب الهدر المسموح بها بدقة",
      "نموذج مطابقة يومي آلي يربط فواتير الكاشير بالصندوق الفعلي وتسويات منصات التوصيل",
      "كتيب مصور لخطوات تحضير الأطباق والمشروبات يتيح لأي طاهٍ جديد البدء فوراً بنفس الجودة",
      "قائمة الفحص الذاتي الأسبوعي لاشتراطات البلديات والدفاع المدني للحد من المخالفات والغرامات"
    ],
    tangibleResult: "توفير من 18% إلى 28% من تكلفة هدر المواد الأولية، وضبط الكاش بالريال يومياً."
  },
  {
    id: "retail",
    title: "متاجر التجزئة ومنافذ البيع ونقاط الدفع",
    icon: ShoppingBag,
    badge: "Retail & Stores",
    accentColor: "from-sky-500 to-blue-600",
    lightBg: "bg-sky-50/70 border-sky-200",
    painPoints: [
      "عجز الصناديق وتسرب الكاش ومبيعات غير مسجلة في أجهزة نقاط البيع (POS)",
      "تلف وفقدان البضاعة في المخزن وتراكم أصناف راكدة تجمد السيولة النقدية",
      "تلاعب العمالة في الخصومات وحركات الاسترجاع والتبديل دون موافقة الإدارة",
      "البيع الآجل العشوائي للأقارب والعملاء وصعوبة تحصيل المستحقات"
    ],
    solutions: [
      "نظام إغلاق وتسوية يومية لكل بائع مع إلزامية مطابقة إيداعات مدى والحساب البنكي",
      "دورة جرد أسبوعي دوري وسريع للأصناف الأكثر مبيعاً لكشف العجز والتلف فوراً",
      "حوكمة سياسات الاسترجاع والخصم وتحديد صلاحيات معتمدة للمشرف لمنع التلاعب",
      "نظام جدولة التحصيل ومتابعة فواتير الشركات والعملاء لتأمين السيولة النقدية"
    ],
    tangibleResult: "الحد الجذري من عجز الصندوق، وتقليل البضائع الراكدة، وتعزيز الرقابة على الكاش."
  },
  {
    id: "workshops",
    title: "المؤسسات الخدمية والورش والمقاولات الخفيفة",
    icon: Wrench,
    badge: "Services & Maintenance",
    accentColor: "from-emerald-500 to-teal-600",
    lightBg: "bg-emerald-50/70 border-emerald-200",
    painPoints: [
      "تسعير عشوائي لأوامر الشغل والخدمات يتسبب في خسائر غير ملحوظة",
      "ضياع وتلف العدد والأدوات وقطع الغيار وخلطها بين الفنيين والسيارات",
      "تراكم الذمم والديون لدى العملاء وتعثر سداد رواتب العمالة والتزامات الموردين",
      "تسرب العملاء مع الفنيين عند انتقالهم لورش ومؤسسات منافسة"
    ],
    solutions: [
      "مصفوفة تسعير دقيقة لأوامر العمل والخدمات تشمل تكلفة الخامات وساعات العمل والربح المستهدف",
      "نظام تسليم واستلام العهد للعدد والمعدات وسجل صرف قطع الغيار لكل أمر شغل",
      "سياسة تحصيل صارمة: دفعة مقدمة إلزامية قبل البدء وجدولة الفواتير المؤجلة",
      "عقود عمل ونماذج عدم منافسة معتمدة لحماية قاعدة عملاء وأسرار المنشأة"
    ],
    tangibleResult: "حماية أصول وعدد الورشة، رفع معدل تحصيل الفواتير بنسبة 35%، وزيادة هوامش الربح."
  },
  {
    id: "ecom",
    title: "المتاجر الإلكترونية والتجارة السريعة",
    icon: Package,
    badge: "E-Commerce",
    accentColor: "from-purple-500 to-indigo-600",
    lightBg: "bg-purple-50/70 border-purple-200",
    painPoints: [
      "تأخر تحصيل أموال الدفع عند الاستلام (COD) من شركات الشحن وتجميد السيولة",
      "ارتفاع نسب المرتجعات وتلف المنتجات المسترجعة دون تتبع أو إعادة إدخال للمخزون",
      "تضارب المخزون الفعلي مع المعروض على المنصة وحدوث إلغاءات متكررة للطلبات",
      "هدر في مصاريف التغليف والشحن والتسويق دون معرفة تكلفة الاستحواذ الحقيقية"
    ],
    solutions: [
      "مصفوفة تدقيق أسبوعية لمطابقة مستحقات الدفع عند الاستلام وبوابات الدفع الإلكتروني",
      "إجراءات سريعة لفحص وفرز المرتجعات وإعادتها فوراً للمخزن الصالح للبيع",
      "ربط آلي بين الجرد الفعلي والكميات المعروضة في سلة/زد لمنع إلغاء الطلبات",
      "جدول حساب تكلفة الطلب الصافي (Net Order Cost) لكشف المنتجات الخاسرة"
    ],
    tangibleResult: "تسريع استرداد السيولة من شركات الشحن، وتقليص خسائر المرتجعات بنسبة 40%."
  }
];

// 2. Before vs After Transformation Matrix
const BEFORE_AFTER_COMPARISON = [
  {
    area: "ارتباط المالك بالعمل اليومي",
    before: "المالك أسير العمل 14 إلى 16 ساعة يومياً، لا يستطيع أخذ إجازة أو السفر لأن النشاط يتعطل فوراً.",
    after: "دوران العمل ذاتياً بنظام متكامل؛ يستطيع المالك متابعة الفرع من هاتفه والتفرغ للتطوير والتوسع."
  },
  {
    area: "صندوق الكاش ومبيعات نقاط البيع",
    before: "عجز يومي غير مبرر، تضارب بين الكاشير وأجهزة مدى ومنصات التوصيل، وتأخر الإيداعات البنكية.",
    after: "مطابقة يومية آلية دقيقة بالريال، وإلزامية إيداع المبيعات أولاً بأول للحد من العجز غير المبرر."
  },
  {
    area: "المواد الخام وهدر المخزون",
    before: "هدر عشوائي للخامات، تآكل هوامش الربح، تراكم أصناف تالفة وراكدة، وسرقات يصعب إثباتها.",
    after: "معايير استهلاك قياسية لكل منتج (Recipe)، جرد دوري سريع، وخفض تكلفة الهدر بنسبة 20% - 30%."
  },
  {
    area: "العمالة ودوران الموظفين",
    before: "ارتباك شديد وتراجع في الجودة عند استقالة أي عامل لعدم وجود خطوات عمل موثقة.",
    after: "كتيبات إجراءات قياسية مصورة (SOPs) تمكن أي موظف بديل من بدء العمل فوراً بنفس الجودة."
  },
  {
    area: "الجهات الرقابية والغرامات الحكومية",
    before: "خوف دائم ومفاجآت مستمرة من جولات تفتيش البلديات والجهات الرقابية وغرامات بالآلاف.",
    after: "قوائم فحص ذاتي دورية تعزز الامتثال للاشتراطات وتحد من مخاطر الغرامات والإغلاقات."
  }
];

export default function SmeOperationsServiceDeepDive({
  onBookSession,
  className
}: SmeOperationsServiceDeepDiveProps) {
  const [selectedSectorTab, setSelectedSectorTab] = useState<string>("fb");

  const currentSector = SME_SECTOR_SOLUTIONS.find((s) => s.id === selectedSectorTab) || SME_SECTOR_SOLUTIONS[0];

  return (
    <div className={cn("space-y-6 pt-4 text-right font-sans", className)}>

      {/* ========================================================================= */}
      {/* 1. SECTION HERO BANNER: البوابة التشغيلية المخصصة للمنشآت والمشاريع الصغيرة */}
      {/* ========================================================================= */}
      <div className="relative rounded-3xl overflow-hidden p-5 sm:p-7 md:p-8 bg-gradient-to-br from-[#06152B] via-[#0B254E] to-[#123E7C] text-white border-2 border-sky-400/30 shadow-xl space-y-4">
        {/* Ambient Lights */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs font-black">
                <span>حزمة خاصة بأصحاب المنشآت الصغيرة • SME Executive Suite</span>
              </span>
              <span className="text-white/40 hidden sm:inline">•</span>
              <span className="text-xs text-sky-200 font-bold hidden sm:inline">
                للمطاعم والمتاجر والورش والشركات الناشئة (خدمة #01)
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight leading-snug">
              كيف تحول خُطى مشروعك من الاستنزاف اليومي والفوضى إلى{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-sky-300">
                منظومة تشغيل ذاتية ومحمية الأرباح؟
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed font-medium">
              المنشآت الصغيرة هي عصب الاقتصاد والهدف الأكبر لدينا. لا نقدم نظريات معقدة؛ بل نسلمك أدوات عمل تنفيذية ميدانية تضبط الكاش ونقاط البيع، توقف هدر الخامات، وتضع أدلة عمل (SOPs) تُدير النشاط بنجاح دون الحاجة لوجودك اليومي.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <Button
              type="button"
              onClick={() => onBookSession && onBookSession("جلسة تشخيص مجانية للمنشآت الصغيرة (30 دقيقة)")}
              className="w-full sm:w-auto h-11 sm:h-12 px-6 rounded-2xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:from-amber-300 hover:to-yellow-200 border-2 border-amber-200 shadow-lg shadow-amber-500/25 cursor-pointer transition-transform hover:scale-[1.02]"
            >
              <CalendarCheck className="w-4 h-4 text-slate-950 ml-1.5" />
              <span>جلسة تشخيص مجانية للمنشأة (30 دقيقة)</span>
            </Button>
          </div>
        </div>

        {/* 3 Quick Value Badges */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
            <Coins className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="text-right">
              <span className="text-xs font-black text-white block">حماية الكاش ونقاط البيع</span>
              <span className="text-[11px] text-slate-300 font-bold">مطابقة يومية تحد من عجز الصندوق</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
            <TrendingUp className="w-5 h-5 text-emerald-300 shrink-0" />
            <div className="text-right">
              <span className="text-xs font-black text-white block">وقف هدر الخامات 20% - 30%</span>
              <span className="text-[11px] text-slate-300 font-bold">معايير استهلاك دقيقة لحماية هامش الربح</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
            <Clock className="w-5 h-5 text-sky-300 shrink-0" />
            <div className="text-right">
              <span className="text-xs font-black text-white block">تشغيل ذاتي يحرر المالك</span>
              <span className="text-[11px] text-slate-300 font-bold">أدلة SOPs وتفويض المشرفين أثناء غيابك</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SECTOR-BY-SECTOR DETAILED WORK PLANS: استكشف خطة العمل حسب نشاط منشأتك */}
      {/* ========================================================================= */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-sky-600 block">تفصيل قطاعي تخصصي</span>
            <h3 className="text-lg sm:text-xl font-black text-[#06152B] flex items-center gap-2">
              <Store className="w-5 h-5 text-sky-600" />
              <span>استكشف الحلول التنفيذية بحسب نشاط منشأتك التجاري:</span>
            </h3>
          </div>

          <span className="text-xs font-extrabold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border">
            اختر قطاعك لاستعراض الحل الميداني المخصص
          </span>
        </div>

        {/* Sector Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {SME_SECTOR_SOLUTIONS.map((sec) => {
            const Icon = sec.icon;
            const isSelected = sec.id === selectedSectorTab;

            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSectorTab(sec.id)}
                className={cn(
                  "p-3.5 rounded-2xl border-2 text-right transition-all flex flex-col justify-between gap-2.5 cursor-pointer",
                  isSelected
                    ? "bg-[#06152B] text-white border-[#06152B] shadow-md scale-[1.02]"
                    : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                )}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-xl flex items-center justify-center border",
                      isSelected ? "bg-white/20 border-white/30 text-amber-300" : "bg-white border-slate-200 text-sky-600 shadow-2xs"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={cn("text-[10px] font-mono font-bold", isSelected ? "text-slate-300" : "text-slate-500")}>
                    {sec.badge}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-black leading-snug">{sec.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Sector Content Card */}
        <div className={cn("p-5 sm:p-6 rounded-2xl border-2 space-y-5 transition-all animate-in fade-in duration-300", currentSector.lightBg)}>
          <div className="flex items-center justify-between flex-wrap gap-2 border-b-2 border-slate-200/60 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center text-[#06152B] shadow-2xs">
                {React.createElement(currentSector.icon, { className: "w-5 h-5 text-sky-600" })}
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-black text-slate-950">{currentSector.title}</h4>
                <span className="text-xs font-bold text-slate-600">خطة التدخل التشغيلي السريع وحماية الأرباح</span>
              </div>
            </div>

            <Badge className="bg-[#06152B] text-white text-xs font-black px-3 py-1">
              جاهز للتطبيق خلال 14 يوماً
            </Badge>
          </div>

          {/* 2 Sub-Columns: The Pain Points vs Khutta Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Pain Points */}
            <div className="bg-white/90 border-2 border-red-200/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-red-600 font-black text-sm border-b border-red-100 pb-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>أبرز التحديات ونقاط النزيف المالي في هذا القطاع:</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-800 font-bold leading-relaxed">
                {currentSector.painPoints.map((pain, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Khutta Direct Field Solutions */}
            <div className="bg-white/90 border-2 border-emerald-200/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-emerald-700 font-black text-sm border-b border-emerald-100 pb-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>الحلول التنفيذية المباشرة التي تنفذها "خُطى" معك:</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-900 font-bold leading-relaxed">
                {currentSector.solutions.map((sol, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tangible Result Callout */}
          <div className="p-3.5 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-between flex-wrap gap-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-slate-950">
              <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>الأثر المادي المحقق:</span>
              <span className="text-slate-800 font-bold">{currentSector.tangibleResult}</span>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={() => onBookSession && onBookSession(`استشارة تفصيلية لقطاع ${currentSector.title}`)}
              className="bg-sky-600 hover:bg-sky-500 text-white font-black text-xs h-8 px-4 rounded-xl cursor-pointer"
            >
              <span>طلب خطة هذا النشاط</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. BEFORE VS AFTER TRANSFORMATION: واقع منشأتك قبل وبعد تدخل خُطى           */}
      {/* ========================================================================= */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4">
        <div className="space-y-1 border-b-2 border-slate-100 pb-3">
          <span className="text-xs font-bold text-emerald-600 block">مصفوفة القيمة المضافة</span>
          <h3 className="text-lg sm:text-xl font-black text-[#06152B] flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <span>مقارنة حية: واقع منشأتك قبل التدخل مقابل النتائج الملموسة بعد التطبيق:</span>
          </h3>
        </div>

        <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
          <table className="w-full text-right text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-[#06152B] text-white">
                <th className="p-3.5 font-black text-xs sm:text-sm border-b border-white/20 w-1/4">
                  البند والمحور التشغيلي
                </th>
                <th className="p-3.5 font-black text-xs sm:text-sm border-b border-white/20 bg-red-950/40 text-red-200 w-[37.5%]">
                  <div className="flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>واقع المنشأة قبل التدخل (فوضى التشغيل اليومي)</span>
                  </div>
                </th>
                <th className="p-3.5 font-black text-xs sm:text-sm border-b border-white/20 bg-emerald-950/40 text-emerald-200 w-[37.5%]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>واقع المنشأة بعد خُطى (انضباط ذاتي ونضج تشغيلي)</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-bold">
              {BEFORE_AFTER_COMPARISON.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
                  <td className="p-3.5 font-black text-slate-950 border-l border-slate-200">
                    {row.area}
                  </td>
                  <td className="p-3.5 text-slate-700 bg-red-50/40 border-l border-slate-200 leading-relaxed">
                    {row.before}
                  </td>
                  <td className="p-3.5 text-slate-950 bg-emerald-50/40 leading-relaxed font-extrabold">
                    {row.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

