// src/data/itServicesDirectoryData.ts
// =========================================================================
// خُطى للتقنية والذكاء الاصطناعي — من المشكلة التشغيلية إلى الحل التقني
// 11 وحدة استشارية وتنفيذية متخصصة في خدمات تقنية المعلومات (IT Consulting)
// =========================================================================

import React from "react";
import {
  Rocket,
  Bot,
  Code2,
  Layers,
  Workflow,
  BarChart3,
  Cloud,
  ShieldCheck,
  ShoppingCart,
  Compass,
  Headphones
} from "lucide-react";

export type ItCategoryId =
  | "all"
  | "ai-automation"
  | "systems-dev"
  | "cloud-security-gov";

export interface ItUnitPalette {
  primary: string;
  secondary: string;
  lightBg: string;
  border: string;
  pillBg: string;
  pillText: string;
  gradientHeader: string;
}

export interface ItConsultingUnit {
  id: string;
  orderNumber: string;
  categoryId: Exclude<ItCategoryId, "all">;
  categoryLabel: string;
  titleAr: string;
  titleEn: string;
  shortBadge: string;
  isFeatured?: boolean;
  featuredBadge?: string;
  icon: React.ElementType;
  imageUrl: string;
  palette: ItUnitPalette;
  problemStatement: string;
  solutionSummary: string;
  capabilities: string[];
  deliverables: string[];
  techTags: string[];
  estimatedDuration: string;
  targetSectors: string[];
  expectedImpact: string;
}

export interface ItMethodologyStep {
  step: string;
  title: string;
  description: string;
}

export const IT_SECTION_META: {
  brandBadge: string;
  title: string;
  subtitle: string;
  description: string;
  methodologyTitle: string;
  methodologySteps: ItMethodologyStep[];
} = {
  brandBadge: "KHUTA TECH & AI ADVISORY • قسم متخصص لخدمات تقنية المعلومات",
  title: "خُطى للتقنية والذكاء الاصطناعي",
  subtitle: "من المشكلة التشغيلية إلى الحل التقني",
  description:
    "منظومة استشارية وتنفيذية متخصصة تحوّل تحديات التشغيل اليومي والبطء الإجرائي إلى حلول تقنية عملية عبر 11 وحدة استشارية تبدأ بإطلاق وتشغيل المشاريع الرقمية (Digital Launch & Deployment)، مروراً بالذكاء الاصطناعي وتطوير الأنظمة وERP/CRM والأتمتة وذكاء الأعمال والسحابة، وصولاً إلى الأمن السيبراني والتجارة الإلكترونية وحوكمة IT والدعم المُدار.",
  methodologyTitle: "منهجية التنفيذ: من المشكلة التشغيلية إلى الحل التقني",
  methodologySteps: [
    {
      step: "01",
      title: "تشخيص المشكلة التشغيلية",
      description: "رصد الاختناقات، الأعمال اليدوية المتكررة، فجوات التكامل، ومصادر الهدر التقني والتكلفة."
    },
    {
      step: "02",
      title: "تصميم الحل والمعمارية التقنية",
      description: "اختيار البنية الأنسب (تطوير مخصص، ERP/CRM، أتمتة، أو وكلاء ذكاء اصطناعي) وفق الميزانية."
    },
    {
      step: "03",
      title: "التطوير والربط والأتمتة",
      description: "تنفيذ الأنظمة، ربط واجهات API، مواءمة الفوترة الإلكترونية ZATCA، واختبار الأداء والأمان."
    },
    {
      step: "04",
      title: "التشغيل ونقل المعرفة والدعم",
      description: "إطلاق فعلي سلس، تدريب الفرق الداخلية، لوحات متابعة حية، وعقود دعم وتشغيل مُدارة SLA."
    }
  ]
};

export const IT_CATEGORY_FILTERS: Array<{
  id: ItCategoryId;
  label: string;
  count: number;
}> = [
  { id: "all", label: "الكل", count: 11 },
  { id: "ai-automation", label: "الذكاء الاصطناعي والأتمتة والبيانات", count: 3 },
  { id: "systems-dev", label: "التطوير والإطلاق والأنظمة والمنصات", count: 4 },
  { id: "cloud-security-gov", label: "السحابة والأمن والحوكمة والدعم", count: 4 }
];

export const IT_CONSULTING_UNITS: ItConsultingUnit[] = [
  {
    id: "it-01-digital-launch",
    orderNumber: "01",
    categoryId: "systems-dev",
    categoryLabel: "إطلاق وتشغيل المشاريع الرقمية",
    titleAr: "خدمات إطلاق وتشغيل المشاريع الرقمية",
    titleEn: "Digital Launch, Server Deployment & Production Operations",
    shortBadge: "إطلاق وتشغيل فوري",
    isFeatured: true,
    featuredBadge: "الأكثر طلباً في السوق الخليجي",
    icon: Rocket,
    imageUrl: "/images/consulting/it-01-launch.jpg",
    palette: {
      primary: "#059669",
      secondary: "#34D399",
      lightBg: "#ECFDF5",
      border: "#6EE7B7",
      pillBg: "#D1FAE5",
      pillText: "#065F46",
      gradientHeader: "from-[#022C22] via-[#065F46] to-[#059669]"
    },
    problemStatement:
      "تأخر إطلاق المواقع والتطبيقات والأنظمة الجاهزة أو تعثرها عند الانتقال من بيئة التطوير إلى التشغيل الفعلي بسبب أخطاء السيرفرات، الدومين وSSL، قواعد البيانات، أو غياب الحماية والمتابعة بعد الإطلاق.",
    solutionSummary:
      "وحدة متكاملة لنقل وإطلاق وتشغيل المشاريع الرقمية من بيئة التطوير إلى بيئة الإنتاج الفعلية بأعلى معايير الأمان والاستقرار، تشمل تجهيز السيرفرات والدومين والاستضافة وقواعد البيانات والتحصين الأمني والصيانة المستمرة.",
    capabilities: [
      "رفع المواقع والبرامج على السيرفرات: نقل المشاريع من بيئة التطوير إلى بيئة التشغيل الفعلية، وتجهيز الخوادم وربطها بالموقع وتهيئة النشر الآلي.",
      "الدومين والاستضافة (Domain & Hosting): حجز وربط أسماء النطاقات، إعداد سجلات DNS، تفعيل شهادات SSL، واختيار الاستضافة المناسبة لحجم المشروع.",
      "قواعد البيانات والربط التقني: إعداد قواعد البيانات، ترحيل البيانات بأمان، ربط واجهات البرمجة (API)، وضبط الاتصال بين مكونات النظام.",
      "الحماية والأمن السيبراني للتشغيل: إعداد الصلاحيات، تأمين الخوادم، جدولة النسخ الاحتياطي الآلي، مراقبة الثغرات، وحماية البيانات.",
      "الصيانة والدعم الفني بعد الإطلاق: متابعة الأعطال، تحديث البرامج، مراقبة الأداء، معالجة المشكلات، وتطوير المشروع بعد إطلاقه.",
      "اختبارات الجاهزية قبل الإطلاق (Go-Live): فحص الأداء وسرعة الاستجابة تحت الضغط، التحقق من الاستقرار، وتسليم دليل التشغيل الفعلي."
    ],
    deliverables: [
      "بيئة تشغيل فعلية (Production Server) جاهزة ومربوطة بالنطاق وشهادة SSL",
      "إعداد وترحيل قواعد البيانات وربط واجهات APIs والتحقق من تكامل النظام",
      "إعدادات التحصين الأمني والصلاحيات ونظام النسخ الاحتياطي الآلي المجدول",
      "تقرير فحص الجاهزية قبل الإطلاق (Go-Live Checklist) ودليل التشغيل",
      "خطة متابعة وصيانة ودعم فني مستمر لما بعد الإطلاق (SLA)"
    ],
    techTags: ["Production Deploy", "DNS & SSL", "DB & APIs", "Backup & Security"],
    estimatedDuration: "3 إلى 10 أيام عمل (حسب حجم المشروع)",
    targetSectors: [
      "الشركات الناشئة والمتاجر الرقمية",
      "المنشآت الخليجية والمؤسسات الخدمية",
      "مشاريع التطبيقات والمنصات الإلكترونية"
    ],
    expectedImpact:
      "إطلاق منظم وآمن للمشروع مع تقليل مخاطر التوقف وفقدان البيانات، وتعزيز الاستقرار التشغيلي بعد النشر."
  },
  {
    id: "it-02-ai",
    orderNumber: "02",
    categoryId: "ai-automation",
    categoryLabel: "الذكاء الاصطناعي والأتمتة",
    titleAr: "الذكاء الاصطناعي وتطبيقاته",
    titleEn: "Artificial Intelligence & Enterprise AI Agents",
    shortBadge: "ذكاء اصطناعي تطبيقي",
    icon: Bot,
    imageUrl: "/images/consulting/it-01-ai.jpg",
    palette: {
      primary: "#0284C7",
      secondary: "#38BDF8",
      lightBg: "#F0F9FF",
      border: "#7DD3FC",
      pillBg: "#E0F2FE",
      pillText: "#0369A1",
      gradientHeader: "from-[#082F49] via-[#0369A1] to-[#0284C7]"
    },
    problemStatement:
      "بطء إعداد التقارير، تشتت المعرفة الداخلية، واستنزاف وقت الموظفين في مراجعة العقود والرد على استفسارات العملاء المتكررة يدوياً.",
    solutionSummary:
      "توظيف نماذج الذكاء الاصطناعي التوليدي وبناء مساعدين ووكلاء أذكياء (AI Agents) مربوطين ببيانات وسياسات المنشأة لرفع الإنتاجية وتسريع القرار.",
    capabilities: [
      "توظيف ChatGPT وأدوات الذكاء الاصطناعي في الأعمال.",
      "بناء مساعدين ذكيين للشركات.",
      "أتمتة التقارير والتحليلات.",
      "تحليل المستندات والعقود والبيانات.",
      "بناء أنظمة خدمة عملاء ذكية.",
      "تصميم وكلاء الذكاء الاصطناعي (AI Agents)."
    ],
    deliverables: [
      "مساعد ذكي داخلي مربوط بقاعدة معرفة المنشأة (Enterprise RAG Assistant)",
      "منظومة وكلاء ذكاء اصطناعي لأتمتة المهام والتقارير الدورية",
      "محرك ذكي لمراجعة وتحليل العقود والمستندات واستخراج المخاطر",
      "مساعد خدمة عملاء متعدد القنوات (واتساب / الموقع) مربوط بالنظام",
      "دليل حوكمة استخدام الذكاء الاصطناعي وسياسات خصوصية البيانات"
    ],
    techTags: ["AI Agents", "Enterprise RAG", "NLP & OCR", "ChatGPT Business"],
    estimatedDuration: "2 إلى 5 أسابيع",
    targetSectors: ["الشركات الخدمية والتجارية", "الإدارات القانونية والمالية", "مراكز خدمة العملاء"],
    expectedImpact: "تقليص وقت إعداد التقارير ومراجعة المستندات بنسبة 60%–75% ورفع سرعة الاستجابة للعملاء."
  },
  {
    id: "it-03-dev",
    orderNumber: "03",
    categoryId: "systems-dev",
    categoryLabel: "التطوير والأنظمة المخصصة",
    titleAr: "البرمجة وتطوير الأنظمة",
    titleEn: "Software Engineering & Custom Systems Development",
    shortBadge: "هندسة وتطوير برمجيات",
    icon: Code2,
    imageUrl: "/images/consulting/it-02-dev.jpg",
    palette: {
      primary: "#4F46E5",
      secondary: "#818CF8",
      lightBg: "#EEF2FF",
      border: "#A5B4FC",
      pillBg: "#E0E7FF",
      pillText: "#3730A3",
      gradientHeader: "from-[#1E1B4B] via-[#3730A3] to-[#4F46E5]"
    },
    problemStatement:
      "الاعتماد على ملفات إكسيل متفرقة أو برمجيات جامدة لا تطابق دورة عمل المنشأة الخاصة، مما يسبب أخطاء بيانات وفقدان السيطرة.",
    solutionSummary:
      "تصميم وتطوير مواقع وتطبيقات وأنظمة داخلية وبوابات إلكترونية وقواعد بيانات محكمة مصممة خصيصاً وفق متطلبات المنشأة وتدفق عملها.",
    capabilities: [
      "تصميم وبرمجة المواقع الإلكترونية.",
      "تطوير تطبيقات الجوال.",
      "برمجة الأنظمة الإدارية الداخلية.",
      "تطوير بوابات العملاء والموظفين.",
      "تصميم قواعد البيانات.",
      "تطوير الأنظمة حسب احتياجات المنشأة."
    ],
    deliverables: [
      "وثيقة التحليل الفني وتجربة المستخدم (SRS & UI/UX Prototype)",
      "تطبيق ويب أو جوال متكامل (iOS / Android / Web) بلوحة تحكم إدارية",
      "بوابة خدمات ذاتية للعملاء والموظفين بصلاحيات وصول دقيقة (RBAC)",
      "مخطط وتصميم قاعدة بيانات علائقية آمنة وقابلة للتوسع",
      "الشفرة المصدرية الموثقة واختبارات الجودة والأداء قبل الإطلاق"
    ],
    techTags: ["Web & Mobile", "Custom ERP Apps", "PostgreSQL / SQL", "REST & GraphQL"],
    estimatedDuration: "4 إلى 10 أسابيع",
    targetSectors: ["المنشآت ذات العمليات الخاصة", "الشركات الناشئة والخدمية", "المجموعات القابضة"],
    expectedImpact: "توحيد البيانات في نظام مركزي موثوق وتقليص الاعتماد على الجداول المتفرقة بشكل ملموس."
  },
  {
    id: "it-04-erp",
    orderNumber: "04",
    categoryId: "systems-dev",
    categoryLabel: "الأنظمة المؤسسية",
    titleAr: "البرامج والأنظمة الإدارية",
    titleEn: "ERP, CRM, Finance, HR & Operations Systems",
    shortBadge: "حزمة أنظمة الإدارة",
    icon: Layers,
    imageUrl: "/images/consulting/it-03-erp.jpg",
    palette: {
      primary: "#0D9488",
      secondary: "#2DD4BF",
      lightBg: "#F0FDFA",
      border: "#5EEAD4",
      pillBg: "#CCFBF1",
      pillText: "#115E59",
      gradientHeader: "from-[#042F2E] via-[#115E59] to-[#0D9488]"
    },
    problemStatement:
      "انفصال المحاسبة عن المخزون والمبيعات والموارد البشرية، مما يؤدي إلى تضارب الأرقام وتأخر الإقفال المالي وضياع فرص المبيعات.",
    solutionSummary:
      "تطبيق وتخصيص حزم الأنظمة الإدارية المتكاملة (ERP، CRM، المحاسبة، الرواتب، المخزون، والمشاريع) وربطها بمصفوفة الصلاحيات والفوترة.",
    capabilities: [
      "أنظمة ERP لإدارة موارد المنشأة.",
      "أنظمة CRM لإدارة العملاء.",
      "أنظمة المحاسبة والمالية.",
      "أنظمة الموارد البشرية والرواتب.",
      "أنظمة المخزون والمشتريات.",
      "أنظمة إدارة المشاريع والمهام."
    ],
    deliverables: [
      "تهيئة وتطبيق نظام ERP متكامل (مالية، مشتريات، مخزون، مبيعات)",
      "منظومة CRM لتتبع الفرص البيعية وقمع المبيعات وخدمة ما بعد البيع",
      "نظام موارد بشرية ورواتب متوافق مع نظام العمل ومنصات الحضور والانصراف",
      "ربط الفوترة الإلكترونية (ZATCA المرحلة الأولى والثانية) بدفاتر المحاسبة",
      "دليل التشغيل والتدريب العملي للإدارات المالية والتشغيلية"
    ],
    techTags: ["ERP / Odoo / SAP", "CRM Pipeline", "ZATCA Phase 2", "HR & Payroll"],
    estimatedDuration: "4 إلى 8 أسابيع",
    targetSectors: ["الشركات المتوسطة والصغيرة", "شركات التجزئة والمقاولات", "المصانع والمستودعات"],
    expectedImpact: "إقفال مالي أسرع بمقدار 3 أضعاف، ورقابة لحظية على المخزون والذمم والربحية."
  },
  {
    id: "it-05-automation",
    orderNumber: "05",
    categoryId: "ai-automation",
    categoryLabel: "التكامل والأتمتة",
    titleAr: "الأتمتة والربط البرمجي وتكامل الأنظمة",
    titleEn: "Workflow Automation, RPA & API System Integration",
    shortBadge: "أتمتة وربط الأنظمة",
    icon: Workflow,
    imageUrl: "/images/consulting/srv-10-internal-controls.webp",
    palette: {
      primary: "#7C3AED",
      secondary: "#A78BFA",
      lightBg: "#F5F3FF",
      border: "#C4B5FD",
      pillBg: "#EDE9FE",
      pillText: "#5B21B6",
      gradientHeader: "from-[#2E1065] via-[#5B21B6] to-[#7C3AED]"
    },
    problemStatement:
      "إعادة إدخال الفواتير والطلبات يدوياً بين نقاط البيع والمتجر الإلكتروني والنظام المحاسبي، مع كثرة أخطاء النسخ وتأخر الاعتمادات.",
    solutionSummary:
      "بناء مسارات أتمتة ذكية وربط برمجي ثنائي الاتجاه (APIs & Webhooks) يوحد الأنظمة المنعزلة ويفعّل الاعتمادات الإلكترونية التلقائية.",
    capabilities: [
      "أتمتة تدفقات العمل والمهام الإدارية المتكررة (Workflow & RPA).",
      "تطوير وبناء واجهات الربط البرمجي (REST APIs & Webhooks).",
      "الربط مع الفوترة الإلكترونية (ZATCA) والمنصات والخدمات الحكومية.",
      "مزامنة نقاط البيع (POS) والمتاجر الإلكترونية مع الأنظمة المحاسبية تلقائياً.",
      "أتمتة دورات الاعتماد والموافقات الإلكترونية والتنبيهات الفورية.",
      "توحيد البيانات بين الأنظمة المتفرقة وإنهاء الإدخال اليدوي المكرر."
    ],
    deliverables: [
      "خريطة التكامل وتدفق البيانات بين الأنظمة (Integration Architecture)",
      "محركات أتمتة جاهزة (n8n / Make / Power Automate / Custom Middleware)",
      "حزمة APIs وWebhooks موثقة ومؤمنة للمزامنة اللحظية",
      "لوحة مراقبة أخطاء الربط وسجل تنفيذ العمليات الآلية"
    ],
    techTags: ["APIs & Webhooks", "RPA & Workflows", "POS-ERP Sync", "ZATCA Integration"],
    estimatedDuration: "2 إلى 4 أسابيع",
    targetSectors: ["سلاسل المطاعم والتجزئة", "شركات التجارة الإلكترونية", "الشركات متعددة الفروع"],
    expectedImpact: "توفير أكثر من 80% من ساعات الإدخال اليدوي وإغلاق فجوات الأخطاء البشرية."
  },
  {
    id: "it-06-bi-analytics",
    orderNumber: "06",
    categoryId: "ai-automation",
    categoryLabel: "البيانات وذكاء الأعمال",
    titleAr: "تحليل البيانات وذكاء الأعمال (BI)",
    titleEn: "Business Intelligence, Data Warehousing & Executive Dashboards",
    shortBadge: "ذكاء الأعمال BI",
    icon: BarChart3,
    imageUrl: "/images/consulting/srv-04-erm-risk.webp",
    palette: {
      primary: "#EA580C",
      secondary: "#FB923C",
      lightBg: "#FFF7ED",
      border: "#FDBA74",
      pillBg: "#FFEDD5",
      pillText: "#9A3412",
      gradientHeader: "from-[#431407] via-[#9A3412] to-[#EA580C]"
    },
    problemStatement:
      "اتخاذ القرارات التنفيذية بناءً على تقارير متأخرة أو ملفات إكسيل متعارضة دون رؤية لحظية للهوامش والتدفقات وأداء الفروع.",
    solutionSummary:
      "بناء مستودع بيانات موحد ولوحات قيادة تفاعلية (Power BI / Looker / Tableau) تعرض مؤشرات الأداء والتنبؤات المالية والتشغيلية لحظياً.",
    capabilities: [
      "تصميم لوحات قيادة تنفيذية وتفاعلية (Power BI / Looker / Tableau).",
      "بناء مستودعات البيانات الموحدة وعمليات سحب وتحويل البيانات (ETL).",
      "مؤشرات أداء لحظية (KPIs) للمبيعات والربحية والتكاليف والتشغيل.",
      "تحليلات تنبؤية للطلب والمخزون وسلوك العملاء وتدفقات السيولة.",
      "تطهير وتوحيد جودة البيانات عبر الفروع والأنظمة المختلفة.",
      "أتمتة إرسال تقارير الإدارة التنفيذية ومجلس الإدارة دورياً."
    ],
    deliverables: [
      "نموذج بيانات تحليلي ومستودع بيانات موحد (Data Warehouse & ETL)",
      "لوحة قيادة تنفيذية للإدارة العليا (Executive BI Cockpit)",
      "لوحات تحليلية متخصصة للمبيعات والمخزون والهوامش والتدفق النقدي",
      "دليل قاموس المؤشرات (KPI Dictionary) وجدولة التقارير التلقائية"
    ],
    techTags: ["Power BI", "ETL & Data Warehouse", "Predictive Analytics", "Live KPIs"],
    estimatedDuration: "2 إلى 5 أسابيع",
    targetSectors: ["الإدارات التنفيذية ومجالس الإدارة", "شركات التجزئة والأغذية", "القطاع المالي واللوجستي"],
    expectedImpact: "وضوح لحظي للربحية والتكاليف بالريال، وتقليص زمن إعداد تقارير المجلس من أيام إلى دقائق."
  },
  {
    id: "it-07-cloud-infra",
    orderNumber: "07",
    categoryId: "cloud-security-gov",
    categoryLabel: "السحابة والبنية التحتية",
    titleAr: "الحوسبة السحابية والبنية التحتية التقنية",
    titleEn: "Cloud Architecture, Infrastructure & Business Continuity",
    shortBadge: "السحابة والبنية التحتية",
    icon: Cloud,
    imageUrl: "/images/consulting/srv-08-compliance-regulatory.webp",
    palette: {
      primary: "#0891B2",
      secondary: "#22D3EE",
      lightBg: "#ECFEFF",
      border: "#67E8F9",
      pillBg: "#CFFAFE",
      pillText: "#155E75",
      gradientHeader: "from-[#083344] via-[#155E75] to-[#0891B2]"
    },
    problemStatement:
      "بطء الخوادم المحلية، انقطاع اتصال الفروع، غياب نسخ احتياطية موثوقة، وتضخم فواتير الاستضافة السحابية غير المحسوبة.",
    solutionSummary:
      "هندسة وترحيل البنية التحتية إلى السحابة الآمنة (AWS / Azure / GCP / استضافة محلية)، ربط الفروع، وأتمتة النسخ الاحتياطي والتعافي.",
    capabilities: [
      "الترحيل إلى السحابة وإدارة بيئات AWS وAzure وGCP والاستضافات المحلية.",
      "تصميم وتأمين الشبكات والخوادم وربط الفروع (VPN / SD-WAN).",
      "نظم النسخ الاحتياطي الآلي وخطط التعافي من الكوارث (Backup & DR).",
      "تهيئة وإدارة بيئات العمل السحابية (Microsoft 365 & Google Workspace).",
      "تحسين كفاءة وتكاليف الاستضافة السحابية (Cloud FinOps Optimization).",
      "المراقبة الاستباقية لأداء الخوادم وتوافر الأنظمة على مدار الساعة."
    ],
    deliverables: [
      "مخطط البنية التحتية والشبكات السحابية عالية التوافر",
      "خطة وتنفيذ الترحيل السحابي دون توقف للعمل (Zero-Downtime Migration)",
      "نظام نسخ احتياطي آلي مشفر مع اختبار استعادة فعلي (DR Drill)",
      "تقرير خفض تكاليف السحابة وإعداد بيئة Microsoft 365 / Workspace"
    ],
    techTags: ["AWS / Azure / GCP", "SD-WAN & VPN", "Backup & DR", "Cloud FinOps"],
    estimatedDuration: "2 إلى 6 أسابيع",
    targetSectors: ["الشركات متعددة الفروع", "المنشآت سريعة التوسع", "الجهات ذات البيانات الحساسة"],
    expectedImpact: "رفع التوافر التشغيلي، وتعزيز حماية البيانات عبر النسخ الاحتياطي، وتحسين كفاءة تكاليف السحابة."
  },
  {
    id: "it-08-cybersecurity",
    orderNumber: "08",
    categoryId: "cloud-security-gov",
    categoryLabel: "الأمن السيبراني",
    titleAr: "الأمن السيبراني وحماية الأنظمة والبيانات",
    titleEn: "Cybersecurity Engineering, VAPT & Data Protection",
    shortBadge: "الحماية السيبرانية",
    icon: ShieldCheck,
    imageUrl: "/images/consulting/srv-11-cybersecurity.webp",
    palette: {
      primary: "#E11D48",
      secondary: "#FB7185",
      lightBg: "#FFF1F2",
      border: "#FDA4AF",
      pillBg: "#FFE4E6",
      pillText: "#9F1239",
      gradientHeader: "from-[#4C0519] via-[#881337] to-[#E11D48]"
    },
    problemStatement:
      "تهديدات برامج الفدية، اختراق البريد المؤسسي، ضعف صلاحيات الوصول، ومخاطر عدم الامتثال لضوابط NCA وPDPL.",
    solutionSummary:
      "تحصين الشبكات والتطبيقات وقواعد البيانات عبر اختبارات الاختراق، وإدارة الهويات (Zero Trust)، وتطبيق الضوابط التقنية المعتمدة.",
    capabilities: [
      "تقييم الثغرات واختبارات الاختراق للمواقع والتطبيقات والشبكات (VAPT).",
      "إدارة الهويات والصلاحيات وتطبيق نموذج الثقة الصفرية (IAM & Zero Trust).",
      "التوافق التقني مع ضوابط الأمن السيبراني (NCA ECC) وحماية البيانات (PDPL).",
      "حماية الأجهزة الطرفية والبريد المؤسسي من برمجيات الفدية والتصيد.",
      "بناء قدرات الرصد الأمني والاستجابة للحوادث السيبرانية (SOC & IR).",
      "تشفير قواعد البيانات وتطبيق سياسات النسخ الاحتياطي غير القابل للتعديل."
    ],
    deliverables: [
      "تقرير اختبار الاختراق وتقييم الثغرات مع خطة المعالجة الفنية (VAPT Report)",
      "هندسة صلاحيات الوصول والمصادقة متعددة العوامل (MFA & IAM Policy)",
      "ملف الجاهزية التقنية لضوابط NCA ECC ونظام حماية البيانات PDPL",
      "دليل وخطة الاستجابة الفورية للحوادث السيبرانية (Incident Playbook)"
    ],
    techTags: ["VAPT & PenTest", "Zero Trust IAM", "NCA ECC / PDPL", "Anti-Ransomware"],
    estimatedDuration: "2 إلى 4 أسابيع",
    targetSectors: ["الشركات المالية والتجارية", "المنصات الرقمية والتطبيقات", "الشركات المدرجة والمتوسطة"],
    expectedImpact: "تقليص سطح الهجوم السيبراني، حماية الأصول الرقمية من الفدية، وتعزيز الامتثال النظامي."
  },
  {
    id: "it-09-ecommerce",
    orderNumber: "09",
    categoryId: "systems-dev",
    categoryLabel: "التجارة الإلكترونية والمنصات",
    titleAr: "التجارة الإلكترونية والمنصات الرقمية",
    titleEn: "E-Commerce Platforms, Payment Gateways & Digital Growth",
    shortBadge: "منصات التجارة الرقمية",
    icon: ShoppingCart,
    imageUrl: "/images/audit-map/khutta-hero-desk.webp",
    palette: {
      primary: "#DB2777",
      secondary: "#F472B6",
      lightBg: "#FDF2F8",
      border: "#F9A8D4",
      pillBg: "#FCE7F3",
      pillText: "#9D174D",
      gradientHeader: "from-[#500724] via-[#831843] to-[#DB2777]"
    },
    problemStatement:
      "تشتت الطلبات بين المتجر والمخزن، ارتفاع نسبة السلات المتروكة، وتأخر تسويات الدفع والشحن عند توسع المبيعات الرقمية.",
    solutionSummary:
      "بناء وتطوير المتاجر والمنصات الرقمية المتكاملة مع بوابات الدفع والشحن ونظام ERP لتقديم تجربة شراء سلسة ومعدل تحويل مرتفع.",
    capabilities: [
      "تأسيس وتخصيص المتاجر الإلكترونية (سلة، زد، Shopify، أو منصات مخصصة).",
      "الربط مع بوابات الدفع (مدى، Apple Pay، تمارا، تابي) وشركات الشحن.",
      "بناء منصات الحجز والطلبات والخدمات الرقمية متعددة الأطراف (Marketplaces).",
      "تحسين تجربة المستخدم وسرعة التصفح ومعدلات التحويل الشرائي (UX & CRO).",
      "ربط المتجر الإلكتروني آلياً بالمستودعات ونظام ERP والفوترة الإلكترونية.",
      "تفعيل أنظمة الولاء والكوبونات وتحليلات سلوك المتسوقين."
    ],
    deliverables: [
      "متجر إلكتروني أو منصة رقمية متكاملة وجاهزة لاستقبال المدفوعات",
      "ربط آلي مع شركات الشحن وتحديث فوري لحالات التتبع والمخزون",
      "مزامنة فواتير المتجر وتسويات بوابات الدفع مع المحاسبة والضريبة",
      "تقرير تحسين مسار الشراء (CRO) وتهيئة تحليلات المبيعات الرقمية"
    ],
    techTags: ["Salla / Zid / Shopify", "Mada / Tamara / Tabby", "CRO & UX", "Omnichannel Sync"],
    estimatedDuration: "2 إلى 5 أسابيع",
    targetSectors: ["العلامات التجارية والتجزئة", "المطاعم والكافيهات", "الخدمات والحجوزات"],
    expectedImpact: "رفع معدل إتمام الطلبات بنسبة 25%–40% والحد الملموس من أخطاء وتضارب المخزون بين الأونلاين والفروع."
  },
  {
    id: "it-10-digital-gov",
    orderNumber: "10",
    categoryId: "cloud-security-gov",
    categoryLabel: "التحول الرقمي وحوكمة IT",
    titleAr: "التحول الرقمي وحوكمة تقنية المعلومات",
    titleEn: "Digital Transformation Roadmap & IT Governance (COBIT / ITIL)",
    shortBadge: "حوكمة والتحول الرقمي",
    icon: Compass,
    imageUrl: "/images/consulting/srv-07-root-cause.webp",
    palette: {
      primary: "#2563EB",
      secondary: "#60A5FA",
      lightBg: "#EFF6FF",
      border: "#93C5FD",
      pillBg: "#DBEAFE",
      pillText: "#1E40AF",
      gradientHeader: "from-[#172554] via-[#1E3A8A] to-[#2563EB]"
    },
    problemStatement:
      "شراء برامج ومشاريع تقنية متعثرة دون خطة واضحة أو مواصفات فنية دقيقة، مما يؤدي لهدر الميزانيات وتعدد الأنظمة غير المترابطة.",
    solutionSummary:
      "صياغة خارطة طريق التحول الرقمي، صياغة كراسات الشروط الفنية (RFP)، الإشراف على الموردين، وبناء حوكمة IT وفق COBIT وITIL.",
    capabilities: [
      "تقييم النضج الرقمي وبناء خارطة طريق التحول الرقمي للمنشأة.",
      "إعداد كراسات الشروط الفنية (RFP) وتقييم عروض الموردين وشركات البرمجة.",
      "إدارة مشاريع التحول التقني (IT PMO) والإشراف على جودة تسليمات المقاولين.",
      "بناء لوائح وسياسات حوكمة تقنية المعلومات وإدارة الخدمات (COBIT / ITIL).",
      "هيكلة إدارة تقنية المعلومات وتخطيط الميزانيات والمشتريات التقنية.",
      "تقديم المشورة المحايدة في اختيار الأنظمة والتقنيات الأنسب لمرحلة النمو."
    ],
    deliverables: [
      "تقرير تقييم النضج الرقمي وخارطة طريق التحول (12–24 شهراً)",
      "كراسة الشروط والمواصفات الفنية (Technical RFP) ومصفوفة تقييم الموردين",
      "ميثاق ولوائح حوكمة تقنية المعلومات وفق COBIT / ITIL",
      "تقارير متابعة مكتب إدارة المشاريع التقنية واستلام التسليمات (UAT)"
    ],
    techTags: ["COBIT / ITIL", "Technical RFP", "IT PMO", "Digital Roadmap"],
    estimatedDuration: "3 إلى 6 أسابيع",
    targetSectors: ["الشركات القابضة والمتوسعة", "الشركات العائلية", "الجهات الممولة لمشاريع تقنية كبرى"],
    expectedImpact: "حماية ميزانيات التقنية من التعثر والهدر ودعم اختيار واستلام أنظمة متوافقة مع الاحتياج الفعلي."
  },
  {
    id: "it-11-managed-it",
    orderNumber: "11",
    categoryId: "cloud-security-gov",
    categoryLabel: "التشغيل والدعم المُدار",
    titleAr: "الدعم الفني المُدار وتشغيل الأنظمة",
    titleEn: "Managed IT Services, Helpdesk & SLA Operations",
    shortBadge: "تشغيل ودعم فني مُدار",
    icon: Headphones,
    imageUrl: "/images/consulting/srv-05-business-continuity.webp",
    palette: {
      primary: "#65A30D",
      secondary: "#A3E635",
      lightBg: "#F7FEE7",
      border: "#BEF264",
      pillBg: "#ECFCCB",
      pillText: "#3F6212",
      gradientHeader: "from-[#1A2E05] via-[#365314] to-[#65A30D]"
    },
    problemStatement:
      "توقف العمل عند تعطل جهاز أو شبكة أو نظام دون فريق دعم متفرغ، مع تراكم أعطال المستخدمين وضياع تراخيص البرامج والأصول.",
    solutionSummary:
      "عقود تشغيل ودعم فني مُدارة باتفاقيات مستوى خدمة (SLA)، نظام تذاكر سريع، صيانة وقائية، وإدارة أصول وتراخيص التقنية.",
    capabilities: [
      "عقود الدعم الفني المُدار باتفاقيات مستوى خدمة ملزمة (Managed IT SLA).",
      "إدارة مكتب المساعدة ونظام التذاكر للموظفين والفروع (IT Helpdesk).",
      "الصيانة الوقائية والتحديثات الأمنية الدورية للأنظمة والأجهزة.",
      "إدارة الأصول التقنية والتراخيص البرمجية وتجديد النطاقات (ITAM).",
      "تشغيل وصيانة الأنظمة وقواعد البيانات وضبط الأداء المستمر.",
      "تدريب الموظفين وتأهيلهم عملياً على استخدام الأنظمة والأدوات الحديثة."
    ],
    deliverables: [
      "اتفاقية مستوى خدمة واضحة (SLA) بأهداف استجابة ومعالجة محددة",
      "بوابة تذاكر دعم فني وتقارير شهرية بمعدلات الإغلاق والأداء",
      "سجل موحد للأصول التقنية والتراخيص ومواعيد التجديد",
      "جلسات تدريب عملي وأدلة استخدام مبسطة لفرق العمل"
    ],
    techTags: ["Managed IT SLA", "Helpdesk Ticketing", "ITAM", "Preventive Ops"],
    estimatedDuration: "باقات شهرية وسنوية مرنة",
    targetSectors: ["المنشآت الصغيرة والمتوسطة", "المكاتب والشركات متعددة الفروع", "القطاع غير الربحي"],
    expectedImpact: "تقليص فترات التوقف التقني بنسبة 90% وخفض تكلفة بناء قسم تقني داخلي كامل."
  }
];
