// frontend/src/components/internal-audit/SmeServiceDecisionPage.tsx
// =========================================================================
// نموذج تجريبي متكامل: منظومة عرض الخدمة والتسعير واتخاذ القرار
// مُطبَّق حصرياً على الخدمة #01: المسار التشغيلي للمنشآت الصغيرة
// عربية صافية • ألوان فاتحة مريحة • شفافية كاملة في النطاق والسعر والمدة والضمانات
// =========================================================================

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  Calculator,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Layers,
  Lock,
  Package,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  UtensilsCrossed,
  Wrench
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ConsultingServiceDetail } from "@/data/consultingServicesDirectoryData";

export interface SmeServiceDecisionPageProps {
  service: ConsultingServiceDetail;
  onRequestService: (topic: string) => void;
  onBookConsultation: (topic: string) => void;
  onRequestProposal: () => void;
  onOpenSavingsComparator: () => void;
  onOpenPackages: () => void;
  onReturnToCatalog: () => void;
}

type TierId = "diagnostic" | "full_setup" | "retainer";
type SizeId = "small" | "medium" | "growth";
type BranchId = "one" | "two_three" | "four_six" | "over_six";
type DeliveryModeId = "remote" | "hybrid";
type SampleTabId = "waste_report" | "delegation" | "kpi_board";
type SectorId = "restaurants" | "retail" | "services" | "ecommerce";
type SectionTabId =
  | "definition"
  | "audience"
  | "scope"
  | "deliverables"
  | "timeline"
  | "pricing"
  | "team";

const SECTION_TABS: Array<{ id: SectionTabId; num: string; label: string }> = [
  { id: "definition", num: "1", label: "تعريف الخدمة" },
  { id: "audience", num: "2", label: "الفئة المستهدفة" },
  { id: "scope", num: "3", label: "نطاق العمل" },
  { id: "deliverables", num: "4", label: "المخرجات والعينة" },
  { id: "timeline", num: "5", label: "مدة التنفيذ" },
  { id: "pricing", num: "6", label: "الأسعار والبدائل" },
  { id: "team", num: "7", label: "الفريق والضمانات" }
];

const CORE_PAINS = [
  {
    title: "تسرب الأرباح وعجز الصندوق اليومي",
    desc: "مبيعات جيدة لكن السيولة لا تعكس حجم العمل بسبب فروقات نقاط البيع وهدر الخامات وتضخم المصروفات الصغيرة."
  },
  {
    title: "اعتماد المنشأة الكامل على المالك",
    desc: "أي قرار شراء أو خصم أو خلاف بين الموظفين يتوقف حتى يتدخل المالك شخصياً مما يمنع التفرغ للتوسع."
  },
  {
    title: "ارتباك العمل عند غياب أو استقالة موظف",
    desc: "لأن خطوات التشغيل والمشتريات والمطابقة في أذهان الأفراد لا في أدلة عمل واضحة قابلة للتسليم السريع."
  },
  {
    title: "ضعف ضبط الموردين ومخاطر الغرامات",
    desc: "تفاوت أسعار الشراء دون مراجعة، وغياب قوائم فحص ذاتي وقائي لاشتراطات الجهات البلدية والضريبية."
  }
];

const AUDIENCE_FIT_CARDS = [
  {
    id: "fit-small",
    title: "المنشآت الصغيرة",
    range: "من 1 إلى 20 موظفاً • فرع أو فرعان",
    badge: "الأكثر ملاءمة وطلباً",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
    cardClass: "bg-emerald-50/55 border-emerald-300",
    summary:
      "مثالية لصاحب المشروع الذي يدير التفاصيل اليومية بنفسه ويريد إيقاف الهدر وتأسيس نظام عمل بسيط يمكّنه من المتابعة بوضوح."
  },
  {
    id: "fit-medium",
    title: "الشركات المتوسطة النامية",
    range: "من 21 إلى 100 موظف • 2 إلى 5 فروع",
    badge: "ملاءمة عالية",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
    cardClass: "bg-sky-50/55 border-sky-200",
    summary:
      "مناسبة لتوحيد إجراءات التشغيل والمطابقة بين الفروع وبناء صلاحيات واضحة للمشرفين ومديري المواقع قبل التوسع."
  },
  {
    id: "fit-multi",
    title: "الشركات متعددة الفروع",
    range: "أكثر من 6 فروع أو أنشطة متفرقة",
    badge: "بنطاق مخصص للفروع",
    badgeClass: "bg-amber-100 text-amber-950 border-amber-300",
    cardClass: "bg-amber-50/55 border-amber-200",
    summary:
      "ننفّذ نموذج تشغيل قياسي على فرع مرجعي ثم نعمّمه تدريجياً على بقية الفروع وفق خطة تسليم مرحلية وتسعير مخصص."
  }
];

const SECTOR_SOLUTIONS: Array<{
  id: SectorId;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  pains: string[];
  fixes: string[];
  expectedImpact: string;
}> = [
  {
    id: "restaurants",
    title: "المطاعم والمقاهي",
    icon: UtensilsCrossed,
    pains: [
      "تآكل هامش الربح بسبب هدر المكونات وتفاوت كميات التحضير بين الورديات",
      "فروقات متكررة بين صندوق البيع الفعلي وأجهزة الدفع الإلكتروني وتسويات تطبيقات التوصيل",
      "ارتباك المطبخ عند غياب أحد الطهاة لعدم وجود وصفات تشغيل قياسية مصورة"
    ],
    fixes: [
      "ضبط التكلفة المعيارية للوجبات والمشروبات وتحديد حدود الهدر اليومي المسموح بها",
      "نموذج مطابقة يومي يربط المبيعات الفعلية بالصندوق والشبكة البنكية ومنصات التوصيل",
      "كتيب تشغيل مصور مبسط لتدريب العامل البديل سريعاً والحفاظ على ثبات الجودة"
    ],
    expectedImpact: "انضباط يومي للصندوق وتراجع ملموس في هدر المواد الأولية دون التأثير على جودة التقديم."
  },
  {
    id: "retail",
    title: "متاجر التجزئة",
    icon: ShoppingBag,
    pains: [
      "فروقات في الصندوق ومرتجعات أو خصومات غير معتمدة من الإدارة",
      "تكدس أصناف راكدة تجمّد السيولة مع نقص متكرر في الأصناف سريعة الحركة",
      "البيع الآجل غير المنظم وصعوبة تحصيل المبالغ المستحقة في مواعيدها"
    ],
    fixes: [
      "إجراءات إغلاق وتسوية يومية لكل بائع مع صلاحيات معتمدة للاسترجاع والخصومات",
      "نظام جرد دوري سريع يركّز على الأصناف الأعلى قيمة والأكثر حركة لكشف العجز مبكراً",
      "جدول متابعة تحصيل واضح وشروط ائتمان محددة لحماية التدفق النقدي"
    ],
    expectedImpact: "حماية النقد داخل نقاط البيع وتحويل المخزون الراكد إلى سيولة متاحة للتشغيل."
  },
  {
    id: "services",
    title: "الخدمات والورش",
    icon: Wrench,
    pains: [
      "تسعير تقديري لأوامر العمل يتسبب في ضعف الربحية بعد احتساب الخامات والوقت",
      "فقدان العدد والأدوات وخلط قطع الغيار بين الفنيين دون سجل عهد واضح",
      "تأخر سداد فواتير العملاء مما يضغط على الرواتب والتزامات الموردين"
    ],
    fixes: [
      "نموذج تسعير عملي يشمل تكلفة المواد وساعات العمل والهامش المستهدف لكل أمر شغل",
      "سجل تسليم واستلام عهد الأدوات وقطع الغيار مرتبط بكل مهمة وفني",
      "سياسة دفعة مقدمة واضحة وجدولة متابعة للفواتير المتأخرة"
    ],
    expectedImpact: "رفع دقة تسعير الطلبات وحماية أصول الورشة وتسريع تحصيل المستحقات."
  },
  {
    id: "ecommerce",
    title: "المتاجر الإلكترونية",
    icon: Package,
    pains: [
      "تأخر مطابقة مستحقات الدفع عند الاستلام مع شركات الشحن وبوابات الدفع",
      "ارتفاع تكلفة المرتجعات وتلف المنتجات المسترجعة دون إعادة فرزها للمخزون",
      "فروقات بين الرصيد الفعلي في المستودع والكميات المعروضة على المتجر"
    ],
    fixes: [
      "جدول مطابقة أسبوعي لمستحقات شركات الشحن وتكلفة التوصيل والاسترجاع",
      "خطوات سريعة لفحص المرتجعات وتصنيفها وإعادة الصالح منها للبيع فوراً",
      "حساب صافي ربح كل طلب بعد الخصم والشحن والتسويق لكشف المنتجات غير المجدية"
    ],
    expectedImpact: "تسريع تسوية مستحقات الشحن وخفض الخسائر الصامتة في المرتجعات والطلبات الملغاة."
  }
];

const WORKSTREAMS = [
  {
    num: "01",
    title: "ضبط نقاط البيع والكاش",
    action: "تصميم إجراء إغلاق وتسوية يومي يربط المبيعات الفعلية بالصندوق والشبكة البنكية ومنصات التوصيل.",
    impact: "رصد أي عجز أو فرق مالي في نفس اليوم بدلاً من اكتشافه بعد نهاية الشهر."
  },
  {
    num: "02",
    title: "وقف هدر الخامات والمخزون",
    action: "إعداد معادلات استهلاك قياسية للمواد، وجداول جرد دوري، وحدود واضحة لإعادة الطلب والتالف.",
    impact: "خفض الفاقد التشغيلي ومنع تجميد السيولة في أصناف راكدة أو مشتريات زائدة."
  },
  {
    num: "03",
    title: "أدلة إجراءات التشغيل المبسطة",
    action: "توثيق خطوات الافتتاح والإغلاق وتقديم الخدمة ومعالجة الطلبات في كتيب عملي واضح ومصور.",
    impact: "استمرار جودة العمل بنفس المستوى حتى عند غياب موظف أو انضمام موظف جديد."
  },
  {
    num: "04",
    title: "هيكل العمل وصلاحيات المشرفين",
    action: "تحديد مسؤوليات كل دور وصياغة جدول صلاحيات واضح للمشرف ومدير الفرع وحدود الاعتماد للمالك.",
    impact: "تقليل الاعتماد اليومي المباشر على المالك وتسريع اتخاذ القرارات الروتينية بانضباط."
  },
  {
    num: "05",
    title: "حوكمة المشتريات والموردين",
    action: "تنظيم طلبات الشراء ومقارنة عروض الأسعار وإجراءات الاستلام بالعدّ والوزن ومراجعة الفواتير.",
    impact: "حماية المنشأة من الشراء المرتفع أو الاستلام الناقص أو الاعتماد على مورد واحد."
  },
  {
    num: "06",
    title: "إدارة السيولة والفوترة والتحصيل",
    action: "تنظيم جدول التدفقات النقدية الأسبوعي وضبط الفواتير الآجلة ومواعيد المتابعة والتحصيل.",
    impact: "استقرار السيولة اللازمة للرواتب والإيجارات والموردين دون ضغوط مفاجئة."
  },
  {
    num: "07",
    title: "قائمة الفحص الذاتي الوقائي",
    action: "إعداد قائمة مراجعة أسبوعية لاشتراطات الجهات البلدية والسلامة والفوترة الإلكترونية.",
    impact: "الوقاية المبكرة من المخالفات والغرامات التشغيلية المتكررة."
  }
];

const DELIVERABLES = [
  {
    title: "تقرير تشخيص الفجوات وخارطة المعالجة",
    format: "تقرير تشخيصي",
    desc: "حصر أبرز مواطن الهدر والاعتماد الفردي مرتّبة حسب الأثر المالي وسرعة المعالجة.",
    icon: FileText
  },
  {
    title: "دليل إجراءات التشغيل القياسية للمنشأة",
    format: "دليل تشغيلي",
    desc: "كتيب عملي قابل للطباعة والتحديث لخطوات العمل اليومية لكل موقع ووظيفة.",
    icon: Layers
  },
  {
    title: "نموذج مطابقة الكاش ونقاط البيع اليومية",
    format: "ملف جداول مؤتمت",
    desc: "قالب جاهز للإدخال اليومي يكشف الفروقات تلقائياً بين الفعلي والدفتر والبنك.",
    icon: FileSpreadsheet
  },
  {
    title: "مصفوفة ضبط التكلفة وهدر المخزون",
    format: "ملف جداول مؤتمت",
    desc: "متابعة نسب الاستهلاك والتالف وحدود إعادة الطلب والأصناف بطيئة الحركة.",
    icon: Calculator
  },
  {
    title: "لائحة تفويض الصلاحيات للمشرفين",
    format: "لائحة معتمدة",
    desc: "جدول واضح يحدد من يعتمد الشراء والخصم والاسترجاع والمصروفات وسقوفها.",
    icon: ShieldCheck
  },
  {
    title: "نماذج تسليم العهد النقدية والعينية",
    format: "نماذج رسمية",
    desc: "نماذج استلام وتسليم وإخلاء طرف لحماية أموال وأدوات المنشأة لدى الموظفين.",
    icon: FileCheck2
  },
  {
    title: "قائمة التدقيق الوقائي والمخاطر التشغيلية",
    format: "مصفوفة مخاطر",
    desc: "قائمة فحص دورية لاشتراطات السلامة والبلدية والمستندات الأساسية لكل فرع.",
    icon: AlertCircle
  },
  {
    title: "لوحة مؤشرات الأداء الأسبوعية للمالك",
    format: "لوحة مؤشرات أداء",
    desc: "ملخص أسبوعي في صفحة واحدة يعرض السيولة والهدر والمبيعات والملاحظات المفتوحة.",
    icon: BarChart3
  }
];

const TIMELINE_WEEKS = [
  {
    week: "الأسبوع الأول",
    title: "التشخيص وجمع البيانات",
    desc: "مراجعة الوضع الحالي مع المالك والمشرفين وجمع نماذج المبيعات والمشتريات والمخزون."
  },
  {
    week: "الأسبوع الثاني",
    title: "تصميم النماذج والضوابط",
    desc: "بناء قوالب المطابقة والتكلفة ومصفوفة الصلاحيات ومسودة أدلة التشغيل."
  },
  {
    week: "الأسبوع الثالث",
    title: "مراجعة الأدلة وتدريب المشرفين",
    desc: "اعتماد المسودات مع الإدارة وعقد جلسات تطبيقية قصيرة لتعريف المشرفين بها."
  },
  {
    week: "الأسبوع الرابع",
    title: "التشغيل التجريبي والتسليم النهائي",
    desc: "اختبار النماذج على دورة عمل فعلية وإجراء التعديلات وتسليم النسخة النهائية."
  }
];

const TIERS: Array<{
  id: TierId;
  title: string;
  subtitle: string;
  badge?: string;
  priceHeadline: string;
  durationBase: string;
  features: string[];
  paymentSummary: string;
  upgradeNote?: string;
  baseMin: number;
  baseMax: number;
  isMonthly?: boolean;
}> = [
  {
    id: "diagnostic",
    title: "تشخيص سريع وخارطة معالجة",
    subtitle: "للتجربة الأولى ومعرفة مواطن الهدر بدقة قبل التزام أكبر",
    priceHeadline: "6,500 – 9,500 ر.س",
    durationBase: "7 – 10 أيام عمل",
    features: [
      "فحص شامل لنقاط البيع والكاش والمشتريات والمخزون",
      "تقرير مكتوب بمواطن الهدر وترتيب الأولويات حسب الأثر",
      "جلسة عرض تنفيذية مع المالك وخارطة عمل لمدة 90 يوماً"
    ],
    paymentSummary: "50% عند البدء • 50% عند تسليم التقرير وعقد جلسة العرض",
    upgradeNote: "تُخصم قيمتها بالكامل من تكلفة التأسيس عند الترقية خلال 30 يوماً.",
    baseMin: 6500,
    baseMax: 9500
  },
  {
    id: "full_setup",
    title: "التأسيس التشغيلي المتكامل",
    subtitle: "الحل الكامل لبناء نظام عمل مستقر يعمل بانضباط دون حضورك الدائم",
    badge: "الأكثر اختياراً",
    priceHeadline: "18,500 – 28,500 ر.س",
    durationBase: "3 – 4 أسابيع",
    features: [
      "تنفيذ كافة محاور نطاق العمل السبعة",
      "تسليم جميع المخرجات الثمانية جاهزة ومخصصة لمنشأتك",
      "تدريب المشرفين + 30 يوماً دعم متابعة للتطبيق الفعلي"
    ],
    paymentSummary: "40% عند البدء • 30% عند تسليم المسودات • 30% عند الاعتماد النهائي",
    baseMin: 18500,
    baseMax: 28500
  },
  {
    id: "retainer",
    title: "تأسيس + مرافقة تشغيلية شهرية",
    subtitle: "لمن يفضّل شريكاً مستمراً يتابع التطبيق والمؤشرات شهرياً",
    priceHeadline: "3,500 – 5,500 ر.س / شهرياً",
    durationBase: "4 أسابيع تأسيس + متابعة مرنة",
    features: [
      "نطاق تأسيس متدرج مع مراجعة شهرية لمطابقة الكاش والهدر",
      "تقرير تنفيذي شهري للمالك وجلسة متابعة مع المشرفين",
      "عقد مرن بإشعار إيقاف أو تعديل 30 يوماً دون شروط جزائية"
    ],
    paymentSummary: "اشتراك شهري ثابت (إضافة إلى رسوم التأسيس المخفضة في الشهر الأول)",
    baseMin: 3500,
    baseMax: 5500,
    isMonthly: true
  }
];

const SIZE_OPTIONS: Array<{ id: SizeId; label: string; hint: string; factor: number }> = [
  { id: "small", label: "صغيرة", hint: "1 – 20 موظفاً", factor: 1.0 },
  { id: "medium", label: "متوسطة", hint: "21 – 50 موظفاً", factor: 1.22 },
  { id: "growth", label: "نامية", hint: "51 – 100 موظف", factor: 1.45 }
];

const BRANCH_OPTIONS: Array<{
  id: BranchId;
  label: string;
  factor: number;
  extraWeeks: number;
}> = [
  { id: "one", label: "فرع واحد", factor: 1.0, extraWeeks: 0 },
  { id: "two_three", label: "2 – 3 فروع", factor: 1.15, extraWeeks: 1 },
  { id: "four_six", label: "4 – 6 فروع", factor: 1.35, extraWeeks: 2 },
  { id: "over_six", label: "أكثر من 6 فروع", factor: 1.6, extraWeeks: 3 }
];

const DELIVERY_OPTIONS: Array<{ id: DeliveryModeId; label: string; addon: number }> = [
  { id: "remote", label: "عن بُعد بالكامل", addon: 0 },
  { id: "hybrid", label: "هجين مع زيارات ميدانية", addon: 3500 }
];

const PRICE_FACTORS = [
  "عدد الفروع والمواقع التي يشملها التطبيق",
  "تنوع الأنشطة التشغيلية داخل المنشأة",
  "جاهزية بيانات نقاط البيع والمشتريات والمخزون",
  "الحاجة إلى زيارات ميدانية داخل المدينة أو خارجها",
  "عدد المشرفين المطلوب تدريبهم على النماذج والأدلة"
];

const TEAM_ROLES = [
  {
    name: "أ. أحمد نصر",
    role: "الإشراف المباشر واعتماد المخرجات",
    bio: "مؤسس منصة خُطى • خبرة مهنية واستشارية تتجاوز 20 عاماً في المراجعة الداخلية والحوكمة وإدارة المخاطر وتطوير الأعمال، حاصل على شهادات مهنية دولية معتمدة في التدقيق الداخلي وتدقيق نظم المعلومات."
  },
  {
    name: "مستشار تشغيل وهندسة عمليات",
    role: "تنفيذ الهيكلة وأدلة العمل",
    bio: "يتولى تحليل الدورة التشغيلية وتصميم الإجراءات اليومية وضبط التكلفة وهدر المواد وتوثيق الكتيبات."
  },
  {
    name: "أخصائي رقابة داخلية ومالية",
    role: "المطابقة وضبط الصلاحيات",
    bio: "يُعد قوالب مطابقة الكاش والسيولة ومصفوفة الصلاحيات ومؤشرات الأداء الأسبوعية للمالك."
  },
  {
    name: "منسق تنفيذ وتدريب",
    role: "متابعة التطبيق وتدريب المشرفين",
    bio: "يتابع استلام البيانات وجلسات التدريب العملي ويضمن التزام الجدول الزمني وتسليم النسخ النهائية."
  }
];

const GUARANTEES = [
  {
    title: "جولتا تعديل مجانيتان على كل مخرج",
    desc: "نراجع معك كل وثيقة ونعدّلها وفق ملاحظات فريقك حتى تكون جاهزة للتطبيق الفعلي دون رسوم إضافية."
  },
  {
    title: "30 يوماً دعم متابعة بعد التسليم",
    desc: "في باقة التأسيس المتكامل، نرافق فريقك شهراً كاملاً للإجابة عن استفسارات التشغيل وتثبيت الإجراءات."
  },
  {
    title: "دفعات مرتبطة باعتماد المخرجات",
    desc: "لا تُسدَّد الدفعة الأخيرة إلا بعد تسليم واعتماد كافة المخرجات المتفق عليها في نطاق العمل."
  },
  {
    title: "مرونة التعديل أو الإيقاف بدون تعقيد",
    desc: "في المرافقة الشهرية يمكنك التعديل أو الإيقاف بإشعار مسبق مدته 30 يوماً دون شروط جزائية."
  },
  {
    title: "سرية تامة واتفاقية مكتوبة",
    desc: "لا يُشترط إرسال أي ملفات حساسة قبل توقيع اتفاقية سرية وعدم إفصاح مكتوبة تحمي بيانات منشأتك."
  }
];

function roundToFiveHundred(value: number): number {
  return Math.max(500, Math.round(value / 500) * 500);
}

function formatSar(value: number): string {
  return `${value.toLocaleString("en-US")} ر.س`;
}

export default function SmeServiceDecisionPage({
  onRequestService,
  onBookConsultation,
  onRequestProposal,
  onOpenSavingsComparator,
  onOpenPackages,
  onReturnToCatalog
}: SmeServiceDecisionPageProps) {
  const [activeTab, setActiveTab] = useState<SectionTabId>("definition");
  const [showAllSections, setShowAllSections] = useState<boolean>(false);
  const tabBarRef = useRef<HTMLDivElement>(null);
  const [activeSectorId, setActiveSectorId] = useState<SectorId>("restaurants");
  const [selectedTierId, setSelectedTierId] = useState<TierId>("full_setup");
  const [companySize, setCompanySize] = useState<SizeId>("small");
  const [branchId, setBranchId] = useState<BranchId>("one");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryModeId>("remote");
  const [isSampleOpen, setIsSampleOpen] = useState(false);
  const [sampleTab, setSampleTab] = useState<SampleTabId>("waste_report");

  const activeSector = useMemo(
    () => SECTOR_SOLUTIONS.find((s) => s.id === activeSectorId) || SECTOR_SOLUTIONS[0],
    [activeSectorId]
  );

  const selectedTier = useMemo(
    () => TIERS.find((t) => t.id === selectedTierId) || TIERS[1],
    [selectedTierId]
  );

  const estimate = useMemo(() => {
    const sizeObj = SIZE_OPTIONS.find((s) => s.id === companySize) || SIZE_OPTIONS[0];
    const branchObj = BRANCH_OPTIONS.find((b) => b.id === branchId) || BRANCH_OPTIONS[0];
    const deliveryObj = DELIVERY_OPTIONS.find((d) => d.id === deliveryMode) || DELIVERY_OPTIONS[0];

    const hybridAddon = selectedTier.isMonthly ? Math.round(deliveryObj.addon * 0.2) : deliveryObj.addon;
    const minPrice = roundToFiveHundred(
      selectedTier.baseMin * sizeObj.factor * branchObj.factor + hybridAddon
    );
    const maxPrice = roundToFiveHundred(
      selectedTier.baseMax * sizeObj.factor * branchObj.factor + hybridAddon
    );

    const setupMin =
      selectedTier.id === "retainer"
        ? roundToFiveHundred(11500 * sizeObj.factor * branchObj.factor + deliveryObj.addon)
        : 0;

    let durationText = selectedTier.durationBase;
    if (selectedTier.id === "diagnostic") {
      durationText = branchObj.extraWeeks >= 2 ? "10 – 14 يوم عمل" : "7 – 10 أيام عمل";
    } else if (selectedTier.id === "full_setup") {
      const startW = 3 + branchObj.extraWeeks;
      const endW = 4 + branchObj.extraWeeks;
      durationText = `${startW} – ${endW} أسابيع`;
    } else {
      durationText = `${4 + Math.min(2, branchObj.extraWeeks)} أسابيع تأسيس + متابعة شهرية`;
    }

    return {
      minPrice,
      maxPrice,
      setupMin,
      durationText,
      sizeLabel: `${sizeObj.label} (${sizeObj.hint})`,
      branchLabel: branchObj.label,
      deliveryLabel: deliveryObj.label,
      rangeLabel: selectedTier.isMonthly
        ? `${formatSar(minPrice)} – ${formatSar(maxPrice)} شهرياً`
        : `${formatSar(minPrice)} – ${formatSar(maxPrice)}`
    };
  }, [selectedTier, companySize, branchId, deliveryMode]);

  const buildOrderSummaryTopic = () =>
    `المسار التشغيلي للمنشآت الصغيرة — ${selectedTier.title} | منشأة ${estimate.sizeLabel} | ${estimate.branchLabel} | ${estimate.deliveryLabel} | التقدير: ${estimate.rangeLabel}`;

  const activeTabIndex = SECTION_TABS.findIndex((t) => t.id === activeTab);
  const prevTab = activeTabIndex > 0 ? SECTION_TABS[activeTabIndex - 1] : null;
  const nextTab = activeTabIndex < SECTION_TABS.length - 1 ? SECTION_TABS[activeTabIndex + 1] : null;

  const handleSelectTab = (tabId: SectionTabId) => {
    setShowAllSections(false);
    setActiveTab(tabId);
  };

  const handleOpenPricingTab = () => {
    setShowAllSections(false);
    setActiveTab("pricing");
    requestAnimationFrame(() => {
      tabBarRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  return (
    <div id="sme-decision-page" className="space-y-4 text-right" dir="rtl">
      {/* ================================================================= */}
      {/* HERO: EXECUTIVE DECISION SUMMARY                                  */}
      {/* ================================================================= */}
      <section
        id="sme-decision-hero"
        className="rounded-2xl border border-sky-200/90 bg-gradient-to-l from-sky-50/90 via-white to-emerald-50/85 p-4 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
          <div className="space-y-2 max-w-4xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-black">
                <Store className="w-3.5 h-3.5 text-amber-700" />
                <span>المسار التشغيلي للمنشآت الصغيرة • خدمة #01</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-bold">
                نموذج عرض الخدمة والتسعير الواضح
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-[26px] font-black text-slate-950 leading-snug">
              تنظيم وهيكلة التشغيل الداخلي وضبط التكاليف وحماية الأرباح للمنشآت الصغيرة
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
              منظومة عملية متكاملة توقف تسرب الكاش وهدر الخامات، وتبني أدلة تشغيل وصلاحيات واضحة تساعد منشأتك على العمل بانضباط وتقليل الاعتماد اليومي على المالك — بنطاق محدد وتسعير استرشادي شفاف قبل التعاقد.
            </p>
          </div>

          <div className="flex flex-wrap xl:flex-col gap-2 shrink-0 xl:min-w-[230px]">
            <Button
              type="button"
              onClick={handleOpenPricingTab}
              className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer gap-1.5 shadow-xs"
            >
              <Calculator className="w-4 h-4" />
              <span>قدّر تكلفتك الآن</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              id="open-sme-sample-btn-hero"
              onClick={() => {
                setSampleTab("waste_report");
                setIsSampleOpen(true);
              }}
              className="h-10 px-4 rounded-xl border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-950 font-black text-xs sm:text-sm cursor-pointer gap-1.5"
            >
              <Eye className="w-4 h-4 text-sky-700" />
              <span>معاينة عينة مخرج فعلي</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onBookConsultation(buildOrderSummaryTopic())}
              className="h-9 px-4 rounded-xl border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs cursor-pointer gap-1.5"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>احجز استشارة تشخيصية</span>
            </Button>
          </div>
        </div>

        {/* 4 Instant Decision Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-white/95 border border-emerald-200 space-y-1">
            <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
              <Coins className="w-3.5 h-3.5" />
              <span>النطاق السعري الاسترشادي</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">
              يبدأ من 6,500 ر.س للتشخيص
            </p>
            <p className="text-[11px] font-semibold text-slate-600">
              و18,500 ر.س للتأسيس المتكامل
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/95 border border-sky-200 space-y-1">
            <span className="text-[11px] font-bold text-sky-800 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>المدة التقديرية</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">
              7 أيام للتشخيص السريع
            </p>
            <p className="text-[11px] font-semibold text-slate-600">
              و3 – 5 أسابيع للتأسيس الكامل
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/95 border border-violet-200 space-y-1">
            <span className="text-[11px] font-bold text-violet-800 flex items-center gap-1">
              <PackageCheck className="w-3.5 h-3.5" />
              <span>المخرجات الفعلية</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">
              8 ملفات وأنظمة جاهزة
            </p>
            <p className="text-[11px] font-semibold text-slate-600">
              قابلة للتطبيق الفوري مع عينة للمعاينة
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/95 border border-amber-200 space-y-1">
            <span className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" />
              <span>القيادة والتنفيذ</span>
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-950">
              إشراف أ. أحمد نصر
            </p>
            <p className="text-[11px] font-semibold text-slate-600">
              وفريق تشغيل ورقابة داخلية متخصص
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STICKY ZERO-SCROLL SECTION TABS BAR                               */}
      {/* ================================================================= */}
      <div
        id="sme-section-tabs-bar"
        ref={tabBarRef}
        role="tablist"
        aria-label="أقسام تفاصيل الخدمة"
        className="sticky top-2 z-30 rounded-2xl border border-sky-200/90 bg-white/95 backdrop-blur-md p-2 shadow-sm flex items-center justify-between gap-2 flex-wrap"
      >
        <div className="flex flex-wrap items-center gap-1.5 flex-1">
          {SECTION_TABS.map((tab) => {
            const isActive = !showAllSections && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                data-sme-tab={tab.id}
                aria-selected={isActive}
                onClick={() => handleSelectTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                  isActive
                    ? "bg-sky-100 text-sky-950 border-sky-400 shadow-2xs"
                    : "bg-slate-50/80 text-slate-700 border-slate-200 hover:bg-sky-50/60 hover:border-sky-300"
                )}
              >
                <span
                  className={cn(
                    "w-5 h-5 rounded-md text-[10.5px] font-mono font-black flex items-center justify-center shrink-0",
                    isActive
                      ? "bg-sky-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200"
                  )}
                >
                  {tab.num}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          id="sme-toggle-show-all-btn"
          onClick={() => setShowAllSections((prev) => !prev)}
          className={cn(
            "px-3 py-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer shrink-0",
            showAllSections
              ? "bg-emerald-100 text-emerald-950 border-emerald-400"
              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
          )}
        >
          {showAllSections ? "عرض بالتبويبات" : "عرض الكل"}
        </button>
      </div>

      {/* ================================================================= */}
      {/* 1. SERVICE DEFINITION & PROBLEMS SOLVED                           */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "definition") && (
      <section
        id="sme-service-definition"
        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-200"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-900 border border-sky-200 flex items-center justify-center text-xs font-black">
            1
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-950">
              تعريف الخدمة والمشكلات التي تعالجها
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              ما الذي نقدمه فعلياً بلغة واضحة بعيدة عن المصطلحات المعقدة؟
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          <div className="lg:col-span-5 p-4 rounded-2xl bg-sky-50/70 border border-sky-200/90 space-y-2 flex flex-col justify-between">
            <div className="space-y-2">
              <h4 className="text-sm font-black text-sky-950">ما هي هذه الخدمة؟</h4>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                هي عملية إعادة تنظيم عملية للتشغيل اليومي داخل منشأتك؛ نراجع فيها دورة البيع والكاش، والمشتريات والمخزون، وصلاحيات الفريق، ثم نسلّمك أدوات جاهزة وأدلة عمل بسيطة تطبّقها مباشرةً لتقليل الهدر وضبط الربحية دون تعقيد إداري.
              </p>
            </div>
            <div className="pt-2.5 border-t border-sky-200/70 flex items-center gap-2 text-xs font-black text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>تركز على نتائج تشغيلية سريعة خلال أسابيع لا تقارير نظرية مركونة.</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CORE_PAINS.map((pain, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 space-y-1"
              >
                <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-black text-slate-950">
                  <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                  <span>{pain.title}</span>
                </div>
                <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                  {pain.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 2. TARGET AUDIENCE & 4 SECTORS                                    */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "audience") && (
      <section
        id="sme-target-audience"
        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-200"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center justify-center text-xs font-black">
            2
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-950">
              الفئة المستهدفة ومدى الملاءمة لمنشأتك
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              تأكد أولاً أن الخدمة تناسب حجم منشأتك ومرحلتها الحالية.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {AUDIENCE_FIT_CARDS.map((card) => (
            <div
              key={card.id}
              className={cn("p-4 rounded-2xl border space-y-2", card.cardClass)}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h4 className="text-sm font-black text-slate-950">{card.title}</h4>
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full border text-[10.5px] font-black",
                    card.badgeClass
                  )}
                >
                  {card.badge}
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{card.range}</span>
              </p>
              <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                {card.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Honest Transparency Box */}
        <div className="p-3.5 rounded-xl bg-amber-50/75 border border-amber-200 flex items-start gap-2.5 text-xs">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="font-semibold text-amber-950 leading-relaxed">
            <strong className="font-black ml-1">متى لا تحتاج لهذه الخدمة؟</strong>
            إذا كنت لم تطلق المشروع بعد وتحتاج دراسة جدوى فقط، أو كنت شركة مساهمة تبحث عن مراجعة داخلية مستقلة ومستمرة ترفع لمجلس الإدارة (هنا أنسب لك خدمة تأسيس وإسناد المراجعة الداخلية #06 أو الباقة الاستراتيجية).
          </p>
        </div>

        {/* Compact Interactive Sector Tabs */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-black text-slate-800 ml-1">
              كيف تُكيّف الخدمة حسب قطاعك؟
            </span>
            {SECTOR_SOLUTIONS.map((sec) => {
              const IconComp = sec.icon;
              const active = activeSectorId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  data-sme-sector-tab={sec.id}
                  aria-pressed={active}
                  onClick={() => setActiveSectorId(sec.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                    active
                      ? "bg-sky-100 text-sky-950 border-sky-400 shadow-2xs"
                      : "bg-white text-slate-700 border-slate-200 hover:border-sky-300"
                  )}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{sec.title}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-white border border-rose-200/80 space-y-1.5">
              <span className="text-xs font-black text-rose-900">التحديات المتكررة</span>
              <ul className="space-y-1">
                {activeSector.pains.map((p, i) => (
                  <li key={i} className="text-xs font-semibold text-slate-700 leading-relaxed flex items-start gap-1.5">
                    <span className="text-rose-500 mt-0.5">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-white border border-emerald-200/80 space-y-1.5">
              <span className="text-xs font-black text-emerald-900">التدخلات العملية</span>
              <ul className="space-y-1">
                {activeSector.fixes.map((f, i) => (
                  <li key={i} className="text-xs font-semibold text-slate-700 leading-relaxed flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-950 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>الأثر المستهدف: {activeSector.expectedImpact}</span>
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 3. SCOPE OF WORK (7 WORKSTREAMS)                                  */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "scope") && (
      <section
        id="sme-scope-of-work"
        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-200"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-900 border border-indigo-200 flex items-center justify-center text-xs font-black">
              3
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">
                نطاق العمل: ماذا سينفّذ الفريق بالتحديد؟
              </h3>
              <p className="text-xs font-semibold text-slate-500">
                سبعة محاور عملية تغطي دورة التشغيل اليومية داخل المنشأة.
              </p>
            </div>
          </div>
          <Badge className="bg-indigo-50 text-indigo-900 border border-indigo-200 text-[11px] font-black self-start sm:self-center">
            7 محاور تنفيذية
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {WORKSTREAMS.map((ws, idx) => (
            <div
              key={ws.num}
              className={cn(
                "p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5 flex flex-col justify-between",
                idx === 6 && "md:col-span-2 lg:col-span-3 bg-sky-50/55 border-sky-200"
              )}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-mono font-black text-sky-900">
                    {ws.num}
                  </span>
                  <h4 className="text-xs sm:text-sm font-black text-slate-950">{ws.title}</h4>
                </div>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  {ws.action}
                </p>
              </div>
              <p className="text-[11px] font-bold text-emerald-800 pt-2 border-t border-slate-200/70">
                الأثر العملي: {ws.impact}
              </p>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 4. DELIVERABLES + SAMPLE PREVIEW                                  */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "deliverables") && (
      <section
        id="sme-deliverables"
        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-200"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-violet-100 text-violet-900 border border-violet-200 flex items-center justify-center text-xs font-black">
              4
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">
                المخرجات الفعلية التي تستلمها بيدك
              </h3>
              <p className="text-xs font-semibold text-slate-500">
                ثماني وثائق ونماذج جاهزة للتشغيل الفوري، مع عينة حقيقية للمعاينة قبل الطلب.
              </p>
            </div>
          </div>

          <Button
            type="button"
            id="open-sme-sample-btn"
            onClick={() => {
              setSampleTab("waste_report");
              setIsSampleOpen(true);
            }}
            className="h-9 px-4 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-950 border border-violet-300 font-black text-xs cursor-pointer gap-1.5 self-start sm:self-center shadow-2xs"
          >
            <Eye className="w-4 h-4 text-violet-700" />
            <span>معاينة عينة مخرج فعلي</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {DELIVERABLES.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-violet-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-lg bg-violet-100 text-violet-800 flex items-center justify-center shrink-0">
                    <IconComp className="w-4 h-4" />
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-black text-slate-700">
                    {item.format}
                  </span>
                </div>
                <h4 className="text-xs sm:text-[13px] font-black text-slate-950 leading-snug">
                  {item.title}
                </h4>
                <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 5. EXECUTION TIMELINE & DELAY TRANSPARENCY                        */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "timeline") && (
      <section
        id="sme-timeline"
        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5 animate-in fade-in duration-200"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-950 border border-amber-200 flex items-center justify-center text-xs font-black">
            5
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-950">
              مدة التنفيذ والجدول الزمني بشفافية
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              خطة واضحة أسبوعاً بأسبوع مع توضيح متى يبدأ الاحتساب وما الذي قد يؤخر التسليم.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {TIMELINE_WEEKS.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-slate-200 bg-gradient-to-b from-sky-50/45 to-white space-y-1.5"
            >
              <span className="inline-block px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 border border-sky-200 text-[10.5px] font-black">
                {item.week}
              </span>
              <h4 className="text-xs sm:text-sm font-black text-slate-950">{item.title}</h4>
              <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1 text-xs">
            <h4 className="font-black text-emerald-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>متى يبدأ احتساب المدة فعلياً؟</span>
            </h4>
            <p className="font-semibold text-slate-700 leading-relaxed">
              من يوم العمل التالي لتوقيع الاتفاقية وسداد الدفعة الأولى واستلام البيانات الأساسية وتحديد منسق داخلي من طرف المنشأة.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1 text-xs">
            <h4 className="font-black text-amber-950 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>ما الذي قد يؤخر التسليم؟</span>
            </h4>
            <p className="font-semibold text-slate-700 leading-relaxed">
              تأخر تزويد البيانات لأكثر من 48 ساعة، أو طلب إضافة فروع أو تعديل النطاق بعد البدء، أو عدم توفر المشرفين لجلسات التدريب. وأي تأخير من جانب خُطى يُعوّض بالكامل دون تكلفة إضافية.
            </p>
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 6. PRICING, TIER COMPARISON & INTERACTIVE ESTIMATOR               */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "pricing") && (
      <section
        id="sme-pricing-estimator"
        className="rounded-2xl border-2 border-emerald-300/90 bg-gradient-to-b from-emerald-50/45 via-white to-sky-50/45 p-4 sm:p-5 shadow-sm space-y-4 animate-in fade-in duration-200"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200/80 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center justify-center text-xs font-black">
              6
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-950">
                مقارنة البدائل والتسعير الاسترشادي
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                اختر خيار التنفيذ المناسب وحدد حجم منشأتك لمعرفة التكلفة التقديرية فوراً قبل طلب العرض.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSavingsComparator}
            className="text-xs font-black text-emerald-800 hover:text-emerald-900 inline-flex items-center gap-1 cursor-pointer self-start sm:self-center"
          >
            <span>قارن مع التوظيف والمكاتب التقليدية</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Execution Tiers Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                data-sme-tier={tier.id}
                aria-pressed={isSelected}
                onClick={() => setSelectedTierId(tier.id)}
                className={cn(
                  "rounded-2xl border-2 p-4 text-right transition-all cursor-pointer flex flex-col justify-between gap-3",
                  isSelected
                    ? "border-emerald-500 bg-white ring-2 ring-emerald-200 shadow-md"
                    : "border-slate-200 bg-white/85 hover:border-emerald-300 hover:bg-white"
                )}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <h4 className="text-sm sm:text-base font-black text-slate-950">
                        {tier.title}
                      </h4>
                      <p className="text-[11.5px] font-semibold text-slate-600 leading-snug">
                        {tier.subtitle}
                      </p>
                    </div>
                    {tier.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-black shrink-0">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                    <span className="text-base font-black text-emerald-800 block">
                      {tier.priceHeadline}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600">
                      المدة الأساسية: {tier.durationBase}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="text-xs font-semibold text-slate-700 flex items-start gap-1.5 leading-snug">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {tier.upgradeNote && (
                    <p className="text-[11px] font-bold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg px-2.5 py-1.5">
                      {tier.upgradeNote}
                    </p>
                  )}
                </div>

                <div
                  className={cn(
                    "pt-2 border-t flex items-center justify-between text-xs font-black",
                    isSelected ? "border-emerald-200 text-emerald-800" : "border-slate-100 text-slate-600"
                  )}
                >
                  <span>{isSelected ? "محدد في حاسبة التقدير أدناه" : "اختر هذا البديل لحساب التكلفة"}</span>
                  {isSelected ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <ArrowLeft className="w-4 h-4" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Cost Estimator */}
        <div
          id="sme-interactive-estimator"
          className="rounded-2xl border border-sky-200 bg-white p-4 sm:p-5 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
        >
          <div className="lg:col-span-7 space-y-3.5">
            <div className="space-y-1.5">
              <span className="text-xs font-black text-slate-900 block">
                حجم المنشأة:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-sme-size={opt.id}
                    aria-pressed={companySize === opt.id}
                    onClick={() => setCompanySize(opt.id)}
                    className={cn(
                      "px-3 py-2 rounded-xl border text-right transition-all cursor-pointer",
                      companySize === opt.id
                        ? "bg-sky-100 border-sky-400 text-sky-950 font-black"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300 font-bold"
                    )}
                  >
                    <span className="text-xs block">{opt.label}</span>
                    <span className="text-[10.5px] font-semibold text-slate-600">{opt.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-black text-slate-900 block">
                عدد الفروع / مواقع التشغيل:
              </span>
              <div className="flex flex-wrap gap-2">
                {BRANCH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-sme-branch={opt.id}
                    aria-pressed={branchId === opt.id}
                    onClick={() => setBranchId(opt.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer",
                      branchId === opt.id
                        ? "bg-emerald-100 border-emerald-400 text-emerald-950 font-black"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300 font-bold"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-black text-slate-900 block">
                أسلوب التنفيذ المفضل:
              </span>
              <div className="flex flex-wrap gap-2">
                {DELIVERY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-sme-delivery={opt.id}
                    aria-pressed={deliveryMode === opt.id}
                    onClick={() => setDeliveryMode(opt.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer",
                      deliveryMode === opt.id
                        ? "bg-violet-100 border-violet-400 text-violet-950 font-black"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-violet-300 font-bold"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <span className="text-[11px] font-black text-slate-700 block">
                العوامل المؤثرة في السعر النهائي:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PRICE_FACTORS.map((factor, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-emerald-50/90 to-sky-50/80 border border-emerald-200 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-900 bg-white border border-emerald-200 px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>تقديرك المبدئي — {selectedTier.title}</span>
              </span>

              <div>
                <span className="text-[11px] font-bold text-slate-600 block">
                  النطاق السعري التقديري لمنشأتك:
                </span>
                <p
                  id="sme-live-estimate-value"
                  className="text-xl sm:text-2xl font-black text-slate-950 mt-0.5"
                >
                  {estimate.rangeLabel}
                </p>
                {selectedTier.id === "retainer" && (
                  <p className="text-[11px] font-bold text-slate-700 mt-0.5">
                    إضافة إلى تأسيس مخفض يبدأ من {formatSar(estimate.setupMin)} في الشهر الأول
                  </p>
                )}
              </div>

              <div className="space-y-1 text-xs border-t border-emerald-200/80 pt-2">
                <p className="font-bold text-slate-800">
                  المدة التقديرية: <span className="font-black text-sky-900">{estimate.durationText}</span>
                </p>
                <p className="font-semibold text-slate-700 leading-relaxed">
                  آلية الدفعات: {selectedTier.paymentSummary}
                </p>
                <p className="text-[11px] font-semibold text-slate-500">
                  تقدير غير ملزم يشمل الفهم الأولي قبل مكالمة التشخيص • غير شامل ضريبة القيمة المضافة إن انطبقت.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => onRequestService(buildOrderSummaryTopic())}
              className="h-10 w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer gap-1.5 shadow-sm"
            >
              <span>اطلب عرضاً فنياً ومالياً بهذا التقدير</span>
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 7. TEAM, GUARANTEES & CANCELLATION TERMS                          */}
      {/* ================================================================= */}
      {(showAllSections || activeTab === "team") && (
      <section
        id="sme-team-guarantees"
        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4 animate-in fade-in duration-200"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <span className="w-7 h-7 rounded-lg bg-cyan-100 text-cyan-950 border border-cyan-200 flex items-center justify-center text-xs font-black">
            7
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-950">
              من سينفّذ مشروعك؟ وضمانات التسليم والإلغاء
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              وضوح كامل في الفريق المسؤول وشروط التعديل وحماية بيانات منشأتك.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          <div className="lg:col-span-6 space-y-2.5">
            <h4 className="text-sm font-black text-slate-950 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-sky-700" />
              <span>الفريق المنفذ للمشروع</span>
            </h4>
            <div className="space-y-2">
              {TEAM_ROLES.map((member, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "p-3 rounded-xl border space-y-0.5",
                    idx === 0
                      ? "bg-sky-50/75 border-sky-200"
                      : "bg-slate-50/70 border-slate-200"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs sm:text-[13px] font-black text-slate-950">
                      {member.name}
                    </span>
                    <span className="text-[10.5px] font-bold text-sky-800 bg-white px-2 py-0.5 rounded-full border border-sky-200">
                      {member.role}
                    </span>
                  </div>
                  <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <h4 className="text-sm font-black text-slate-950 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>ضمانات التسليم وشروط التعديل والإلغاء</span>
            </h4>
            <div className="space-y-2">
              {GUARANTEES.map((g, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-emerald-200/80 bg-emerald-50/45 flex items-start gap-2"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-1" />
                  <div className="space-y-0.5">
                    <span className="text-xs sm:text-[13px] font-black text-slate-950 block">
                      {g.title}
                    </span>
                    <p className="text-[11.5px] font-semibold text-slate-600 leading-relaxed">
                      {g.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Stepper Bar (Previous / Next Section without scrolling back up) */}
      {!showAllSections && (
        <div
          id="sme-tab-stepper-bar"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs flex items-center justify-between flex-wrap gap-2"
        >
          <div>
            {prevTab ? (
              <button
                type="button"
                id="sme-prev-tab-btn"
                onClick={() => handleSelectTab(prevTab.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-xs font-black text-slate-800 cursor-pointer transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>السابق: {prevTab.label}</span>
              </button>
            ) : (
              <span className="text-[11px] font-bold text-slate-400">بداية التفاصيل</span>
            )}
          </div>

          <span className="text-xs font-bold text-slate-500 font-mono">
            القسم <strong className="text-slate-900">{activeTabIndex + 1}</strong> من {SECTION_TABS.length}
          </span>

          <div>
            {nextTab ? (
              <button
                type="button"
                id="sme-next-tab-btn"
                onClick={() => handleSelectTab(nextTab.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 border border-sky-300 text-xs font-black text-sky-950 cursor-pointer transition-colors"
              >
                <span>التالي: {nextTab.label}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="text-[11px] font-bold text-emerald-700">نهاية التفاصيل</span>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 8. FINAL CLEAR ACTION BAR                                         */}
      {/* ================================================================= */}
      <section
        id="sme-action-cta"
        className="rounded-2xl border-2 border-sky-200 bg-gradient-to-l from-sky-50/90 via-white to-emerald-50/90 p-4 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-xl font-black text-slate-950">
              جاهز لتحويل تشغيل منشأتك إلى نظام واضح ومستقر؟
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              اختر الخطوة الأنسب لك الآن — سواء بطلب الخدمة مباشرة، أو حجز مكالمة تشخيصية مجانية، أو طلب عرض فني ومالي مخصص.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              onClick={() => onRequestService(buildOrderSummaryTopic())}
              className="h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer gap-1.5 shadow-sm"
            >
              <Target className="w-4 h-4" />
              <span>اطلب الخدمة الآن</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onBookConsultation(buildOrderSummaryTopic())}
              className="h-11 px-4 rounded-xl border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-950 font-black text-xs sm:text-sm cursor-pointer gap-1.5"
            >
              <CalendarCheck className="w-4 h-4 text-sky-700" />
              <span>احجز استشارة تشخيصية</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onRequestProposal}
              className="h-11 px-4 rounded-xl border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-950 font-black text-xs sm:text-sm cursor-pointer gap-1.5"
            >
              <FileText className="w-4 h-4 text-violet-700" />
              <span>اطلب عرضاً فنياً ومالياً</span>
            </Button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSavingsComparator}
              className="text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>مستكشف تكلفة الحلول المهنية</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenPackages}
              className="text-violet-800 hover:text-violet-950 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>استعرض الباقات (3)</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onReturnToCatalog}
            className="text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>العودة إلى دليل كافة الخدمات</span>
          </button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SAMPLE DELIVERABLE PREVIEW MODAL                                  */}
      {/* ================================================================= */}
      <Dialog open={isSampleOpen} onOpenChange={setIsSampleOpen}>
        <DialogContent
          id="sme-sample-deliverable-modal"
          className="max-w-3xl max-h-[88vh] overflow-y-auto text-right"
          dir="rtl"
        >
          <DialogHeader className="text-right sm:text-right space-y-1.5 border-b border-slate-200 pb-3 pr-8">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-violet-100 text-violet-900 border border-violet-300 text-[11px] font-black">
                عينة توضيحية ببيانات افتراضية
              </Badge>
            </div>
            <DialogTitle className="text-lg font-black text-slate-950">
              معاينة نموذج من المخرجات الفعلية المسلمة للعميل
            </DialogTitle>
            <p className="text-xs font-semibold text-slate-600">
              توضح هذه العينة مستوى التنظيم والوضوح في التقارير والمصفوفات التي تستلمها بعد التعاقد.
            </p>
          </DialogHeader>

          {/* Sample Tabs */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {[
              { id: "waste_report" as SampleTabId, label: "تقرير كشف الهدر وفروقات الكاش" },
              { id: "delegation" as SampleTabId, label: "مصفوفة تفويض الصلاحيات" },
              { id: "kpi_board" as SampleTabId, label: "لوحة مؤشرات الأداء الأسبوعية" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                data-sme-sample-tab={tab.id}
                aria-pressed={sampleTab === tab.id}
                onClick={() => setSampleTab(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer",
                  sampleTab === tab.id
                    ? "bg-sky-100 text-sky-950 border-sky-400"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {sampleTab === "waste_report" && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-100 text-slate-800 font-black">
                  <tr>
                    <th className="p-2.5 border-b border-slate-200">البند</th>
                    <th className="p-2.5 border-b border-slate-200">الفجوة المرصودة</th>
                    <th className="p-2.5 border-b border-slate-200">الأثر الشهري المقدر</th>
                    <th className="p-2.5 border-b border-slate-200">الإجراء التصحيحي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-semibold text-slate-700">
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">صندوق نقاط البيع</td>
                    <td className="p-2.5">فروقات غير موثقة في إغلاق الوردية المسائية</td>
                    <td className="p-2.5 text-rose-800 font-black whitespace-nowrap">1,800 – 3,200 ر.س</td>
                    <td className="p-2.5">تفعيل نموذج تسوية يومي وتوقيع مزدوج</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">استهلاك الخامات</td>
                    <td className="p-2.5">عدم توحيد المقادير وغياب سجل التالف اليومي</td>
                    <td className="p-2.5 text-rose-800 font-black whitespace-nowrap">4,500 – 7,000 ر.س</td>
                    <td className="p-2.5">اعتماد بطاقات تكلفة معيارية وجرد أسبوعي</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">المشتريات السريعة</td>
                    <td className="p-2.5">شراء فوري من السوق بأسعار أعلى من المورد المعتمد</td>
                    <td className="p-2.5 text-rose-800 font-black whitespace-nowrap">2,100 – 3,600 ر.س</td>
                    <td className="p-2.5">تحديد حد أمان لإعادة الطلب ولائحة شراء</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">الخصومات والمرتجعات</td>
                    <td className="p-2.5">تنفيذ خصومات ومرتجعات دون موافقة المشرف</td>
                    <td className="p-2.5 text-rose-800 font-black whitespace-nowrap">950 – 1,900 ر.س</td>
                    <td className="p-2.5">ربط أي خصم أو استرجاع بصلاحية معتمدة</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {sampleTab === "delegation" && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-100 text-slate-800 font-black">
                  <tr>
                    <th className="p-2.5 border-b border-slate-200">القرار اليومي</th>
                    <th className="p-2.5 border-b border-slate-200">المشرف</th>
                    <th className="p-2.5 border-b border-slate-200">مدير الفرع</th>
                    <th className="p-2.5 border-b border-slate-200">المالك</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-semibold text-slate-700">
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">المصروفات النثرية اليومية</td>
                    <td className="p-2.5">حتى 300 ر.س بفاتورة</td>
                    <td className="p-2.5">حتى 1,500 ر.س</td>
                    <td className="p-2.5">أعلى من 1,500 ر.س</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">منح خصم أو تعويض عميل</td>
                    <td className="p-2.5">حتى 5% أو استبدال</td>
                    <td className="p-2.5">حتى 10% مبرراً</td>
                    <td className="p-2.5">أعلى من 10%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">أوامر شراء الموردين المعتمدين</td>
                    <td className="p-2.5">طلب احتياج فقط</td>
                    <td className="p-2.5">حتى 5,000 ر.س</td>
                    <td className="p-2.5">أعلى من 5,000 ر.س</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-black text-slate-950">اعتماد مورد جديد أو عقد</td>
                    <td className="p-2.5">غير مخوّل</td>
                    <td className="p-2.5">رفع توصية بعرضين</td>
                    <td className="p-2.5">الاعتماد النهائي</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {sampleTab === "kpi_board" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "نسبة تكلفة الخامات من المبيعات", value: "29%", target: "المستهدف: أقل من 32%", tone: "emerald" },
                { label: "دقة مطابقة الكاش اليومي", value: "99.4%", target: "المستهدف: 99% فأعلى", tone: "sky" },
                { label: "الأصناف الراكدة بالمخزون", value: "6 أصناف", target: "المستهدف: أقل من 5 أصناف", tone: "amber" },
                { label: "الالتزام بقائمة الفحص الوقائي", value: "94%", target: "المستهدف: 100% أسبوعياً", tone: "violet" }
              ].map((kpi, i) => (
                <div
                  key={i}
                  className={cn(
                    "p-3.5 rounded-xl border space-y-1",
                    kpi.tone === "emerald" && "bg-emerald-50/70 border-emerald-200",
                    kpi.tone === "sky" && "bg-sky-50/70 border-sky-200",
                    kpi.tone === "amber" && "bg-amber-50/70 border-amber-200",
                    kpi.tone === "violet" && "bg-violet-50/70 border-violet-200"
                  )}
                >
                  <span className="text-xs font-bold text-slate-700 block">{kpi.label}</span>
                  <span className="text-2xl font-black text-slate-950 block">{kpi.value}</span>
                  <span className="text-[11px] font-bold text-slate-600 block">{kpi.target}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2">
            <span className="text-[11px] font-semibold text-slate-500">
              يتم تخصيص كامل الجداول والأرقام وفق بيانات منشأتك الفعلية.
            </span>
            <Button
              type="button"
              onClick={() => {
                setIsSampleOpen(false);
                onRequestService(buildOrderSummaryTopic());
              }}
              className="h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer gap-1.5"
            >
              <span>اطلب هذه المخرجات لمنشأتك</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
