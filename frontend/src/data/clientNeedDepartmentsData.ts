// src/data/clientNeedDepartmentsData.ts
// =========================================================================
// تصنيف احترافي لكافة خدمات منصة خُطى وفق المعايير الدولية والأطر العالمية
// يشمل 6 أقسام قياسية متكاملة + القسم 7 (أخرى) بخدمات ابتكارية تفوق التوقعات
// =========================================================================

import {
  ALL_CONSULTING_SERVICES,
  CONSULTING_PACKAGES_BUNDLES
} from "./consultingServicesDirectoryData";
import { IT_CONSULTING_UNITS } from "./itServicesDirectoryData";

export interface RequestedServiceOption {
  id: string;
  title: string;
  department: string;
  scopeSummary: string;
  duration: string;
  standardHint?: string;
}

export type DepartmentAccent =
  | "teal"
  | "sky"
  | "indigo"
  | "amber"
  | "emerald"
  | "cyan"
  | "violet"
  | "rose";

export interface ClientNeedDepartment {
  id: string;
  titleAr: string;
  standardTag: string;
  description: string;
  accent: DepartmentAccent;
  isFeaturedOther?: boolean;
  services: RequestedServiceOption[];
}

function pickConsulting(ids: string[]): RequestedServiceOption[] {
  const byId = new Map(ALL_CONSULTING_SERVICES.map((s) => [s.id, s]));
  const out: RequestedServiceOption[] = [];
  for (const id of ids) {
    const srv = byId.get(id);
    if (!srv) continue;
    out.push({
      id: `srv-${srv.id}`,
      title: srv.shortTitle,
      department: srv.pillarTitle,
      scopeSummary: srv.tagline,
      duration: srv.estimatedDuration || "3 - 4 أسابيع",
      standardHint: `${srv.titleAr} ${srv.pillarTitle}`
    });
  }
  return out;
}

function pickBundles(ids: string[]): RequestedServiceOption[] {
  const byId = new Map(CONSULTING_PACKAGES_BUNDLES.map((b) => [b.id, b]));
  const out: RequestedServiceOption[] = [];
  for (const id of ids) {
    const bundle = byId.get(id);
    if (!bundle) continue;
    out.push({
      id: `bundle-${bundle.id}`,
      title: bundle.titleAr,
      department: "باقات التحول الشاملة",
      scopeSummary: bundle.tagline,
      duration: bundle.durationWeeks,
      standardHint: `${bundle.titleEn} ${bundle.badge}`
    });
  }
  return out;
}

function pickItUnits(ids: string[]): RequestedServiceOption[] {
  const byId = new Map(IT_CONSULTING_UNITS.map((u) => [u.id, u]));
  const out: RequestedServiceOption[] = [];
  for (const id of ids) {
    const unit = byId.get(id);
    if (!unit) continue;
    out.push({
      id: `it-${unit.id}`,
      title: unit.titleAr,
      department: "المسار التقني والذكاء الاصطناعي",
      scopeSummary: unit.solutionSummary,
      duration: unit.estimatedDuration,
      standardHint: `${unit.titleEn} ${unit.categoryLabel} ${unit.capabilities.join(" ")}`
    });
  }
  return out;
}

export const CLIENT_NEED_DEPARTMENTS: ClientNeedDepartment[] = [
  {
    id: "dept-financial-services",
    titleAr: "الخدمات المالية والمحاسبية والضريبية",
    standardTag: "",
    accent: "teal",
    description:
      "القوائم المالية، الفحص الضريبي والزكوي، التخطيط المالي، وإعادة هيكلة الإدارة المالية.",
    services: [
      ...pickConsulting(["srv-13-financial-fdd", "srv-15-sme-cashflow-pricing"]),
      {
        id: "fin-ifrs-statements",
        title: "إعداد ومراجعة القوائم المالية وفق المعايير الدولية والمعتمدة",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "إعداد القوائم المالية والإيضاحات المتممة ومطابقة المعالجات المحاسبية وفق المعايير المعتمدة.",
        duration: "2 - 3 أسابيع",
        standardHint: "قوائم مالية معايير دولية محاسبة"
      },
      {
        id: "fin-zatca-tax-review",
        title: "فحص ضريبي وزكوي ومطابقة الفوترة الإلكترونية",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "فحص الإقرارات الضريبية والزكوية ومطابقة الفوترة الإلكترونية وكشف الفروقات التنظيمية.",
        duration: "أسبوعان",
        standardHint: "ضريبة زكاة فوترة إلكترونية فحص ضريبي"
      },
      {
        id: "fin-department-setup",
        title: "تأسيس وتطوير الإدارة المالية والدورة المستندية والسياسات المحاسبية",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "بناء دليل الحسابات والسياسات والإجراءات المالية والدورة المستندية للصرف والقبض.",
        duration: "3 أسابيع",
        standardHint: "تأسيس إدارة مالية سياسات محاسبية دورة مستندية"
      },
      {
        id: "fin-fpa-cashflow",
        title: "التخطيط المالي وإدارة التدفقات النقدية وتحليل الأداء",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "إعداد التوقعات المالية وإدارة السيولة ونسب الربحية وتقارير الأداء المالي للإدارة العليا.",
        duration: "2 - 3 أسابيع",
        standardHint: "تدفقات نقدية سيولة تخطيط مالي"
      },
      {
        id: "fin-restructuring-margins",
        title: "إعادة الهيكلة المالية وتحليل الربحية وضبط المصروفات",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "تحليل مراكز التكلفة والهوامش وإعادة هيكلة الالتزامات لتحسين الكفاءة المالية.",
        duration: "3 أسابيع",
        standardHint: "هيكلة مالية ربحية مصروفات تكاليف"
      },
      {
        id: "fin-audit-bank-readiness",
        title: "تجهيز الملفات المالية للمراجعة الخارجية والتمويل البنكي",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "ترتيب وتدقيق الملفات والتسويات والميزان التجريبي لمتطلبات المراجع الخارجي أو البنوك.",
        duration: "أسبوعان",
        standardHint: "مراجعة خارجية تمويل بنكي تسويات"
      },
      {
        id: "fin-fractional-cfo",
        title: "تأهيل ومساندة المدير المالي التنفيذي بنظام الاستشارة المرنة",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "إشراف ومرافقة مالية تنفيذية للمنشآت النامية في القرارات المالية والاستثمارية.",
        duration: "شهري / حسب الاتفاق",
        standardHint: "مدير مالي استشارات مالية"
      }
    ]
  },
  {
    id: "dept-governance",
    titleAr: "الحوكمة المؤسسية والقيادة والقطاع غير الربحي",
    standardTag: "",
    accent: "sky",
    description: "لوائح الصلاحيات ومجالس الإدارة، الشركات العائلية وميثاق العائلة، وحوكمة الأوقاف.",
    services: [
      ...pickConsulting([
        "srv-02-board-doa",
        "srv-03-family-governance",
        "srv-14-npo-waqf"
      ]),
      ...pickBundles([
        "bundle-family-business",
        "bundle-npo-governance",
        "bundle-board-retainer"
      ])
    ]
  },
  {
    id: "dept-internal-audit",
    titleAr: "المراجعة الداخلية والرقابة ومكافحة الاحتيال",
    standardTag: "",
    accent: "indigo",
    description: "تأسيس المراجعة الداخلية وتوكيد الجودة، فصل المهام المتعارضة، ومكافحة الاحتيال.",
    services: [
      ...pickConsulting([
        "srv-06-ia-setup-qaip",
        "srv-08-ia-rootcause-remediation",
        "srv-11-internal-controls-sod",
        "srv-10-fraud-whistleblowing"
      ]),
      {
        id: "ops-financial-internal-audit",
        title: "مراجعة داخلية شاملة للإدارة المالية والدورة المستندية",
        department: "المراجعة الداخلية والرقابة ومكافحة الاحتيال",
        scopeSummary:
          "فحص الدورة المستندية والمالية، مراجعة الضوابط الداخلية، وتدقيق التسويات البنكية والذمم.",
        duration: "3 أسابيع",
        standardHint: "مراجعة مالية محاسبة تسويات معايير دولية"
      },
      ...pickBundles(["bundle-foundation", "bundle-anti-fraud"])
    ]
  },
  {
    id: "dept-risk-compliance",
    titleAr: "إدارة المخاطر والامتثال واستمرارية الأعمال",
    standardTag: "",
    accent: "amber",
    description: "سجلات المخاطر المؤسسية، خطط التعافي من الأزمات، وفحص الفجوات النظامية.",
    services: pickConsulting([
      "srv-04-erm-framework",
      "srv-05-bcp-resilience",
      "srv-09-compliance-universe"
    ])
  },
  {
    id: "dept-operations",
    titleAr: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
    standardTag: "",
    accent: "emerald",
    description: "هيكلة المنشآت الصغيرة، أدلة التشغيل، تطوير المبيعات والنمو، الهيكل الوظيفي ومؤشرات الأداء، ودراسات التوسع.",
    services: [
      ...pickConsulting([
        "srv-01-gov-enterprise",
        "srv-16-sme-sales-growth",
        "srv-17-sme-org-kpis",
        "srv-18-sme-expansion-model"
      ]),
      {
        id: "ops-digital-procurement-files",
        title: "بناء ملفات ونماذج رقمية مؤتمتة لإدارات المشتريات والمخازن والموارد البشرية",
        department: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
        scopeSummary:
          "تصميم قوالب ونماذج رقمية لطلبات الشراء وتقييم الموردين ومصفوفة اعتمادات المشتريات.",
        duration: "أسبوعان",
        standardHint: "مشتريات مخازن ملفات رقمية موارد بشرية كفاءة"
      },
      {
        id: "ops-sops-manuals",
        title: "بناء أدلة السياسات والإجراءات التشغيلية القياسية",
        department: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
        scopeSummary:
          "توثيق مسارات العمل القياسية وربط المسؤوليات ومؤشرات الأداء لكل إدارة.",
        duration: "2 - 3 أسابيع",
        standardHint: "أدلة إجراءات تشغيلية جودة قياسية"
      },
      {
        id: "ops-branch-efficiency",
        title: "إعادة هندسة العمليات التشغيلية ورفع كفاءة الفروع",
        department: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
        scopeSummary:
          "تحليل الاختناقات التشغيلية وتبسيط الإجراءات وتقليل الهدر في الفروع ونقاط التشغيل.",
        duration: "3 أسابيع",
        standardHint: "هندسة عمليات كفاءة فروع"
      }
    ]
  },
  {
    id: "dept-tech-ai",
    titleAr: "التقنية والذكاء الاصطناعي والتحول الرقمي",
    standardTag: "",
    accent: "cyan",
    description: "إطلاق المشاريع الرقمية، وكلاء الذكاء الاصطناعي، البرمجة، الأنظمة الإدارية والمالية، وذكاء الأعمال.",
    services: pickItUnits([
      "it-01-digital-launch",
      "it-02-ai",
      "it-03-dev",
      "it-04-erp",
      "it-05-automation",
      "it-06-bi-analytics",
      "it-09-ecommerce",
      "it-10-digital-gov"
    ])
  },
  {
    id: "dept-cyber-cloud",
    titleAr: "الأمن السيبراني والسحابة والدعم التقني المُدار",
    standardTag: "",
    accent: "violet",
    description: "تأمين البنية التحتية والبيانات، الحوسبة السحابية، وتشغيل الأنظمة والدعم المُدار.",
    services: pickItUnits([
      "it-07-cloud-infra",
      "it-08-cybersecurity",
      "it-11-managed-it"
    ])
  },
  {
    id: "dept-other-unexpected",
    titleAr: "أخرى",
    standardTag: "",
    accent: "rose",
    isFeaturedOther: false,
    description:
      "خدمات عملية تمس التحديات اليومية والشهرية والسنوية لقطاعات واسعة من المنشآت ولا تندرج ضمن الأقسام الأخرى.",
    services: [
      {
        id: "other-sales-system",
        title: "تقييم وإعادة بناء نظام المبيعات ورفع نسبة إغلاق الصفقات",
        department: "أخرى",
        scopeSummary:
          "تنظيم مسار متابعة العملاء المحتملين وضبط سياسة التسعير والخصومات ووقف ضياع الفرص البيعية.",
        duration: "2 - 3 أسابيع",
        standardHint: "مبيعات صفقات تذبذب عملاء خصومات أسعار إيرادات"
      },
      {
        id: "other-google-maps-reputation",
        title: "معالجة تراجع تقييمات خرائط جوجل وإدارة سمعة المنشأة الرقمية",
        department: "أخرى",
        scopeSummary:
          "تحسين ملف النشاط التجاري ووضع آلية احترافية للرد على الشكاوى العلنية وزيادة تقييمات العملاء الراضين.",
        duration: "1 - 2 أسبوع",
        standardHint: "خرائط جوجل تقييمات سمعة شكاوى تعليقات عملاء"
      },
      {
        id: "other-customer-service-complaints",
        title: "بناء نظام خدمة العملاء ومعالجة الشكاوى المتكررة ورفع رضا العميل",
        department: "أخرى",
        scopeSummary:
          "توحيد معايير الرد والتسليم ومعالجة أسباب تأخر الطلبات وتقليل تسرب العملاء الدائمين.",
        duration: "2 - 3 أسابيع",
        standardHint: "خدمة عملاء شكاوى رضا العميل تسليم تأخير جودة"
      },
      {
        id: "other-commercial-contracts",
        title: "مراجعة العقود التجارية واتفاقيات الموردين والعملاء لحماية حقوق المنشأة",
        department: "أخرى",
        scopeSummary:
          "فحص بنود العقود والالتزامات والشروط الجزائية وآليات السداد لتقليل النزاعات والمطالبات المالية.",
        duration: "2 - 3 أسابيع",
        standardHint: "عقود اتفاقيات موردين عملاء نزاعات قانونية مطالبات"
      },
      {
        id: "other-collections-bad-debt",
        title: "تنظيم التحصيل ومعالجة الديون المتأخرة والمتعثرة لدى العملاء",
        department: "أخرى",
        scopeSummary:
          "وضع سياسة ائتمان وجداول متابعة وتصعيد لتحصيل المبالغ المعلّقة وتحسين السيولة الشهرية.",
        duration: "2 - 3 أسابيع",
        standardHint: "تحصيل ديون متأخرة متعثرة ذمم سيولة سداد"
      },
      {
        id: "other-hr-turnover-performance",
        title: "تأسيس نظام الموارد البشرية والتوظيف وتقييم الأداء وتقليل الدوران الوظيفي",
        department: "أخرى",
        scopeSummary:
          "بناء معايير الاستقطاب والوصف الوظيفي وتقييم الأداء والرواتب والحوافز لاستقرار الكفاءات.",
        duration: "3 - 4 أسابيع",
        standardHint: "موارد بشرية توظيف استقالات دوران وظيفي رواتب أداء موظفين"
      },
      {
        id: "other-supply-stagnant-inventory",
        title: "ضبط سلاسل الإمداد والمخزون الراكد والتالف وتكلفة المشتريات",
        department: "أخرى",
        scopeSummary:
          "معالجة تكدس البضائع أو نفاد المواد الأساسية وقت الطلب وفك تجميد السيولة في المستودعات.",
        duration: "2 - 4 أسابيع",
        standardHint: "مخزون راكد تالف مستودعات سلاسل إمداد مشتريات بضاعة"
      },
      {
        id: "other-expansion-franchise",
        title: "إعداد خطة التوسع وفتح الفروع الجديدة وتجهيز نظام الامتياز التجاري",
        department: "أخرى",
        scopeSummary:
          "بناء نموذج تشغيل موحد وقابل للتكرار لتقليل مخاطر خسائر الفروع الجديدة وضبط الرقابة عليها.",
        duration: "3 - 5 أسابيع",
        standardHint: "توسع فروع جديدة امتياز تجاري فرنشايز نمو افتتاح"
      },
      {
        id: "other-mystery-shopper",
        title: "تقييم العميل الخفي الميداني للفروع ونقاط البيع وجودة الخدمة الفعلية",
        department: "أخرى",
        scopeSummary:
          "زيارات ميدانية غير معلنة لرصد الأداء الحقيقي للموظفين والالتزام وتجربة العميل أثناء غياب المالك.",
        duration: "أسبوعان",
        standardHint: "عميل خفي تقييم ميداني فروع نقاط بيع رقابة جودة"
      },
      {
        id: "other-feasibility-partnerships",
        title: "إعداد دراسات الجدوى وتقييم المشاريع الجديدة والشراكات والتخارج",
        department: "أخرى",
        scopeSummary:
          "تحليل السوق والتكاليف والعائد والمخاطر لدعم القرارات الاستثمارية السنوية قبل ضخ رأس المال.",
        duration: "3 - 4 أسابيع",
        standardHint: "دراسة جدوى مشاريع جديدة شراكات تخارج استثمار تقييم"
      },
      {
        id: "other-tenders-qualification",
        title: "تأهيل المنشأة لدخول المناقصات والمشاريع الحكومية وتجهيز الملفات الفنية",
        department: "أخرى",
        scopeSummary:
          "تنظيم ملفات التأهيل والخبرة والقدرات الفنية والإدارية لرفع فرص القبول في المنافسات.",
        duration: "2 - 3 أسابيع",
        standardHint: "مناقصات منافسات مشاريع حكومية تأهيل ملفات فنية"
      },
      {
        id: "other-custom-need",
        title: "احتياج خاص آخر — اشرح لنا التحدي ونصمم لك الحل الأنسب لمنشأتك",
        department: "أخرى",
        scopeSummary:
          "دراسة احتياج المنشأة الخاص وتصميم مسار استشاري أو تشغيلي مفصّل بعد المكالمة التشخيصية.",
        duration: "يُحدد بعد التشخيص",
        standardHint: "خاص مخصص أخرى استشارة تحدي"
      }
    ]
  }
];
