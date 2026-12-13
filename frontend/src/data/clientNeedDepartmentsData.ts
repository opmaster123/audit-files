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
      department: "خُطى للتقنية والذكاء الاصطناعي",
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
    standardTag: "IFRS • SOCPA • ZATCA • IAS",
    accent: "teal",
    description:
      "القوائم المالية، الفحص الضريبي والزكوي، التخطيط المالي، وإعادة هيكلة الإدارة المالية.",
    services: [
      ...pickConsulting(["srv-13-financial-fdd"]),
      {
        id: "fin-ifrs-statements",
        title: "إعداد ومراجعة القوائم المالية وفق المعايير الدولية (IFRS / SOCPA)",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "إعداد القوائم المالية والإيضاحات المتممة ومطابقة المعالجات المحاسبية وفق المعايير المعتمدة.",
        duration: "2 - 3 أسابيع",
        standardHint: "قوائم مالية IFRS SOCPA محاسبة"
      },
      {
        id: "fin-zatca-tax-review",
        title: "فحص ضريبي وزكوي ومطابقة الفوترة الإلكترونية (ZATCA)",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "فحص الإقرارات الضريبية والزكوية ومطابقة الفوترة الإلكترونية وكشف الفروقات التنظيمية.",
        duration: "أسبوعان",
        standardHint: "ضريبة زكاة ZATCA فحص ضريبي"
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
        title: "التخطيط المالي وإدارة التدفقات النقدية وتحليل الأداء (FP&A)",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "إعداد التوقعات المالية وإدارة السيولة ونسب الربحية وتقارير الأداء المالي للإدارة العليا.",
        duration: "2 - 3 أسابيع",
        standardHint: "تدفقات نقدية سيولة تخطيط مالي FP&A"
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
        title: "تأهيل ومساندة المدير المالي التنفيذي (Fractional CFO Advisory)",
        department: "الخدمات المالية والمحاسبية والضريبية",
        scopeSummary:
          "إشراف ومرافقة مالية تنفيذية للمنشآت النامية في القرارات المالية والاستثمارية.",
        duration: "شهري / حسب الاتفاق",
        standardHint: "CFO مدير مالي استشارات مالية"
      }
    ]
  },
  {
    id: "dept-governance",
    titleAr: "الحوكمة المؤسسية والقيادة والقطاع غير الربحي",
    standardTag: "OECD • IFC • CMA • معيار طمأنينة",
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
    standardTag: "IIA GIAS 2024 • COSO • ACFE",
    accent: "indigo",
    description: "تأسيس المراجعة الداخلية وتوكيد الجودة QAIP، فصل المهام SoD، ومكافحة الاحتيال.",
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
        standardHint: "مراجعة مالية محاسبة تسويات IIA GIAS"
      },
      ...pickBundles(["bundle-foundation", "bundle-anti-fraud"])
    ]
  },
  {
    id: "dept-risk-compliance",
    titleAr: "إدارة المخاطر والامتثال واستمرارية الأعمال",
    standardTag: "ISO 31000 • COSO ERM • ISO 22301 • ISO 37301",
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
    standardTag: "Lean Operations • ISO 9001 • BPMN",
    accent: "emerald",
    description: "هيكلة المنشآت الصغيرة، أدلة التشغيل، وبناء ملفات المشتريات والموارد البشرية الرقمية.",
    services: [
      ...pickConsulting(["srv-01-gov-enterprise"]),
      {
        id: "ops-digital-procurement-files",
        title: "بناء ملفات ونماذج رقمية مؤتمتة لإدارات المشتريات والمخازن والموارد البشرية",
        department: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
        scopeSummary:
          "تصميم قوالب ونماذج رقمية لطلبات الشراء وتقييم الموردين ومصفوفة اعتمادات المشتريات.",
        duration: "أسبوعان",
        standardHint: "مشتريات مخازن ملفات رقمية HR Lean"
      },
      {
        id: "ops-sops-manuals",
        title: "بناء أدلة السياسات والإجراءات التشغيلية القياسية (SOPs)",
        department: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
        scopeSummary:
          "توثيق مسارات العمل القياسية وربط المسؤوليات ومؤشرات الأداء لكل إدارة.",
        duration: "2 - 3 أسابيع",
        standardHint: "SOPs إجراءات تشغيلية ISO 9001"
      },
      {
        id: "ops-branch-efficiency",
        title: "إعادة هندسة العمليات التشغيلية ورفع كفاءة الفروع",
        department: "التشغيل وهيكلة المنشآت وإدارة الأعمال",
        scopeSummary:
          "تحليل الاختناقات التشغيلية وتبسيط الإجراءات وتقليل الهدر في الفروع ونقاط التشغيل.",
        duration: "3 أسابيع",
        standardHint: "BPMN Lean عمليات فروع"
      }
    ]
  },
  {
    id: "dept-tech-ai",
    titleAr: "التقنية والذكاء الاصطناعي والتحول الرقمي",
    standardTag: "COBIT 2019 • TOGAF • NIST AI RMF • ITIL 4",
    accent: "cyan",
    description: "إطلاق المشاريع الرقمية، وكلاء الذكاء الاصطناعي، البرمجة، ERP/CRM، وذكاء الأعمال.",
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
    standardTag: "ISO/IEC 27001 • NCA ECC • PDPL • CSA",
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
    titleAr: "أخرى — خدمات ابتكارية ومميزة تفوق التوقعات",
    standardTag: "ESG / ISO 26000 • Innovation Advisory • Executive Readiness",
    accent: "rose",
    isFeaturedOther: true,
    description:
      "حلول نوعية مبتكرة لا يتوقعها العميل وتمنح منشأتك ميزة تنافسية وجاهزية قيادية استثنائية.",
    services: [
      {
        id: "other-mystery-audit",
        title: "العميل الخفي التشغيلي والرقابي (Mystery Operational Audit)",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "فحص ميداني غير معلن لجودة الخدمة ونقاط البيع والالتزام الفعلي في الفروع والمنشآت.",
        duration: "أسبوعان",
        standardHint: "تفتيش ميداني فروع جودة تجربة العميل"
      },
      {
        id: "other-regulatory-inspection-sim",
        title: "محاكاة اختبار الجاهزية قبل التفتيش النظامي والزيارات الرقابية",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "تجربة فحص تحاكي الجهات الرقابية لاكتشاف الفجوات التنظيمية ومعالجتها مبكراً.",
        duration: "أسبوعان",
        standardHint: "تفتيش نظامي رقابي امتثال محاكاة"
      },
      {
        id: "other-investor-data-room",
        title: "تأسيس غرفة بيانات المستثمرين والتمويل (Investor & Bank Data Room)",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "تجهيز وهيكلة الملفات المالية والحوكمية والتشغيلية لتسريع جذب المستثمرين أو التسهيلات البنكية.",
        duration: "2 - 3 أسابيع",
        standardHint: "مستثمرين تمويل بنوك قروض Data Room"
      },
      {
        id: "other-owner-pulse",
        title: "تصميم «مؤشر النبض اليومي للمالك» (Owner 5-Minute Executive Pulse)",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "لوحة متابعة يومية مختصرة تعرض السيولة والمبيعات والهدر والمخاطر القيادية في 5 دقائق.",
        duration: "أسبوعان",
        standardHint: "لوحة قيادة مالك سيولة KPI"
      },
      {
        id: "other-silent-cost-leakage",
        title: "مختبر كشف التسرب المالي الخفي وإعادة هندسة التكاليف (Silent Cost Leakage Lab)",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "فحص دقيق للعقود والموردين والاشتراكات والهدر التشغيلي لاستعادة الهوامش الضائعة.",
        duration: "2 - 3 أسابيع",
        standardHint: "خفض التكاليف هدر عقود موردين أرباح"
      },
      {
        id: "other-nextgen-family-leadership",
        title: "تأهيل الجيل الثاني للقيادة في الشركات العائلية (Next-Gen Leadership Readiness)",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "برنامج تطبيقي لتأهيل أبناء المؤسسين لتولي الأدوار التنفيذية وعضوية مجالس الإدارة باحترافية.",
        duration: "4 أسابيع",
        standardHint: "شركات عائلية جيل ثاني تعاقب قيادي"
      },
      {
        id: "other-private-policy-ai",
        title: "بناء مساعد ذكاء اصطناعي خاص بالمنشأة يقرأ لوائحها ويجيب موظفيها",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "مساعد داخلي مؤمّن يعتمد على سياسات المنشأة وأدلة العمل لتقليل أخطاء التشغيل وتسريع التأهيل.",
        duration: "2 - 3 أسابيع",
        standardHint: "ذكاء اصطناعي لوائح سياسات RAG موظفين"
      },
      {
        id: "other-internal-gias-training",
        title: "تدريب وتأهيل فرق العمل داخلياً على معايير GIAS 2024 والقيادة الرقابية",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "ورش تطبيقية مخصصة داخل المنشأة لرفع جاهزية الكوادر الرقابية والمالية وتطوير أدائها.",
        duration: "أسبوع - أسبوعان",
        standardHint: "تدريب داخلي معايير GIAS 2024 تأهيل كوادر"
      },
      {
        id: "other-esg-roadmap",
        title: "خارطة طريق الاستدامة والحوكمة البيئية والاجتماعية (ESG Readiness)",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "تهيئة المنشأة لمتطلبات الاستدامة والحوكمة المجتمعية ورفع جاذبيتها في الشراكات والمناقصات.",
        duration: "3 أسابيع",
        standardHint: "ESG ISO 26000 استدامة حوكمة بيئية"
      },
      {
        id: "other-custom-need",
        title: "احتياج خاص آخر — صمّم لنا حلاً مخصصاً لمنشأتنا",
        department: "خدمات ابتكارية ومميزة",
        scopeSummary:
          "دراسة احتياج المنشأة الخاص وتصميم مسار استشاري أو تقني مفصّل بعد المكالمة التشخيصية.",
        duration: "يُحدد بعد التشخيص",
        standardHint: "خاص مخصص أخرى استشارة"
      }
    ]
  }
];
