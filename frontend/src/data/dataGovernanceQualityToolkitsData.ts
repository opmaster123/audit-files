// =========================================================================
// DATA GOVERNANCE & DATA QUALITY SPECIALIZED TOOLKITS MASTER DATASET
// Compliant with Saudi NDMO (SDAIA), ISO 8000 Data Quality,
// and Unified Quadruple Framework (ISO 9001 + ISO 8000 + PDPL + NDMO)
// =========================================================================

export interface DataGovQualitySubControl {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  domain: string;
  subDomain: string;
  description: string;
  mandatoryLevel: "إلزامي استراتيجي حرج" | "إلزامي رقابي أساسي" | "إرشادي ومتقدم";
  qualityDimension: "الدقة والصحة (Accuracy)" | "الاكتمال والشمولية (Completeness)" | "الاتساق والمطابقة (Consistency)" | "التوقيت والحداثة (Timeliness)" | "الصلاحية والتفرد (Validity & Uniqueness)" | "حوكمة شاملة (Governance)";
  ndmoDomainRef: string;
  requiredEvidence: string[];
  complianceStatus: "ممتثل بالكامل ✓" | "ممتثل جزئياً ⚠" | "فجوة قيد المعالجة ✗";
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface DataGovQualityToolkitDetail {
  id: string;
  code: string;
  nameArabic: string;
  nameEnglish: string;
  authority: string;
  version: string;
  scope: string;
  domainsCount: number;
  subControlsCount: number;
  summary: string;
  keyPillars: {
    title: string;
    description: string;
    controlsCount: number;
  }[];
  subControls: DataGovQualitySubControl[];
  implementationGuide: {
    phase: string;
    title: string;
    tasks: string[];
  }[];
  officialDeliverables: {
    type: "policy" | "matrix" | "register" | "report";
    title: string;
    extension: "docx" | "xlsx";
    filename: string;
    description: string;
  }[];
}

export const DATA_GOV_QUALITY_3_SPECIALIZED_TOOLKITS: DataGovQualityToolkitDetail[] = [
  // ==========================================
  // 1. NDMO DATA GOVERNANCE TOOLKIT — حوكمة البيانات
  // ==========================================
  {
    id: "NDMO-DATA-GOV-DETAIL",
    code: "SDAIA NDMO",
    nameArabic: "NDMO Data Governance Toolkit (حوكمة البيانات الوطنية المعتمدة)",
    nameEnglish: "National Data Management Office (NDMO) Governance Toolkit",
    authority: "مكتب إدارة البيانات الوطنية (NDMO) - الهيئة السعودية للبيانات والذكاء الاصطناعي (SDAIA)",
    version: "سياسات ومواصفات حوكمة البيانات الوطنية v2.1 المعتمدة",
    scope: "كافة الجهات الحكومية والشركات العامة والخاصة ذات الأهمية الوطنية في المملكة",
    domainsCount: 6,
    subControlsCount: 46,
    summary: "الحقيبة الشاملة لتطبيق مواصفات وضوابط حوكمة البيانات الوطنية الصادرة عن مكتب NDMO، والتي تغطي حوكمة البيانات، البيانات الرئيسية والمرجعية (MDM)، كتالوج البيانات والبيانات الوصفية (Metadata)، تصنيف البيانات الوطنية، مشاركة البيانات المفتوحة، وتعيين مشرفي البيانات (Data Stewards).",
    keyPillars: [
      {
        title: "حوكمة البيانات وهيكل القيادة",
        description: "تعيين مسؤول إدارة البيانات (CDO)، وتشكيل لجنة حوكمة البيانات وتعيين مشرفي البيانات.",
        controlsCount: 8
      },
      {
        title: "كتالوج البيانات والبيانات الوصفية",
        description: "بناء قاموس البيانات الموحد (Business Glossary) وتوثيق البيانات الوصفية (Metadata Catalog).",
        controlsCount: 8
      },
      {
        title: "إدارة البيانات الرئيسية والمرجعية (MDM)",
        description: "توحيد السجلات الذهبية للعملاء والموظفين والأصول والقضاء على تكرار السجلات.",
        controlsCount: 8
      },
      {
        title: "تصنيف البيانات وإدارة دورة الحياة",
        description: "تطبيق مستويات التصنيف الوطنية (سري للغاية، سري، مقيد، عام) وسياسات الاستبقاء والأرشفة.",
        controlsCount: 8
      },
      {
        title: "مشاركة البيانات والبيانات المفتوحة",
        description: "حوكمة مشاركة البيانات بين الجهات الحكومية ونشر مجموعات البيانات المفتوحة على المنصة الوطنية.",
        controlsCount: 7
      },
      {
        title: "أمن البيانات وحمايتها الفنية",
        description: "تطبيق ضوابط تشفير البيانات وقواعد إخفاء الهوية والتكامل مع الأمن السيبراني.",
        controlsCount: 7
      }
    ],
    subControls: [
      {
        id: "NDMO-01",
        code: "NDMO-GOV-01",
        title: "ميثاق وهيكل حوكمة البيانات وتعيين مشرفي البيانات (Data Stewards)",
        titleEn: "Data Governance Charter & Data Stewards Operating Model",
        domain: "حوكمة البيانات والقيادة",
        subDomain: "الهيكل التنظيمي وشبكة مشرفي البيانات",
        description: "اعتماد ميثاق حوكمة البيانات وتعيين رئيس إدارة البيانات (CDO) وتسمية مشرف بيانات معتمد (Data Steward) لكل إدارة أعمال لضمان امتثال البيانات لضوابط NDMO.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "حوكمة شاملة (Governance)",
        ndmoDomainRef: "مجال حوكمة البيانات (Domain 1)",
        requiredEvidence: [
          "ميثاق حوكمة البيانات المعتمد من مجلس الإدارة أو الإدارة العليا",
          "قرارات تعيين مشرفي البيانات المعتمدين في كافة الإدارات",
          "مصفوفة الصلاحيات والمسؤوليات (RACI) لإدارة دورة حياة البيانات"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "عقد اجتماعات تنسيقية شهرية لمشرفي البيانات ومراجعة سجلات الامتثال.",
        responsibleRole: "رئيس إدارة البيانات (CDO) & مشرفو البيانات",
        slaDays: 30
      },
      {
        id: "NDMO-02",
        code: "NDMO-META-02",
        title: "قاموس مصطلحات الأعمال وكتالوج البيانات الوصفية (Metadata Catalog)",
        titleEn: "Enterprise Business Glossary & Metadata Catalog",
        domain: "كتالوج البيانات الوصفية",
        subDomain: "توثيق وتوحيد معاني ومصادر عناصر البيانات",
        description: "بناء وتحديث قاموس موحد لمصطلحات الأعمال (Business Glossary) وفهرسة البيانات الوصفية التقنية والتشغيلية (Technical & Operational Metadata) لكافة قواعد البيانات.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الاتساق والمطابقة (Consistency)",
        ndmoDomainRef: "مجال البيانات الوصفية والقاموس (Domain 3)",
        requiredEvidence: [
          "قاموس مصطلحات الأعمال المؤسسي المعتمد وفق قوالب NDMO",
          "كتالوج البيانات الوصفية (Metadata Repository) المتصل بقواعد البيانات",
          "سجل تتبع تدفق البيانات ومصادرها (Data Lineage Maps)"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "أتمتة استخراج وتحديث البيانات الوصفية من مستودعات البيانات السحابية أسبوعياً.",
        responsibleRole: "مهندس البيانات الوصفية & مشرفو البيانات",
        slaDays: 45
      },
      {
        id: "NDMO-03",
        code: "NDMO-MDM-03",
        title: "حوكمة إدارة البيانات الرئيسية والسجلات الذهبية (Master Data Management)",
        titleEn: "Master Data Management (MDM) & Golden Record Governance",
        domain: "البيانات الرئيسية والمرجعية",
        subDomain: "توحيد السجلات وإزالة التكرار والتناقض",
        description: "إنشاء مستودع موحد للبيانات الرئيسية (العملاء، المنتجات، الموردين، المواقع) لإنشاء السجل الذهبي الموحد (Golden Record) ومنع تعدد نسخ البيانات عبر الأنظمة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الدقة والصحة (Accuracy)",
        ndmoDomainRef: "مجال البيانات الرئيسية والمرجعية (Domain 4)",
        requiredEvidence: [
          "بنية ونظام إدارة البيانات الرئيسية (Enterprise MDM Platform)",
          "قواعد مطابقة ودمج السجلات (Matching & Deduplication Rules)",
          "سجل حصر البيانات المرجعية القياسية (Reference Code Tables)"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "دمج قواعد التحقق من الهوية الوطنية والسجل التجاري آلياً مع منصة MDM.",
        responsibleRole: "مدير منصة البيانات الرئيسية MDM & مدير التكامل",
        slaDays: 60
      },
      {
        id: "NDMO-04",
        code: "NDMO-CLS-04",
        title: "تطبيق دليل تصنيف البيانات الوطنية ومستويات الحماية",
        titleEn: "National Data Classification Policy & Labeling Enforcement",
        domain: "تصنيف البيانات والأرشفة",
        subDomain: "مستويات السرية الوطنية الأربعة وإدارة الاستبقاء",
        description: "تصنيف كافة أصول البيانات وفق المستويات الوطنية (سري للغاية، سري، مقيد، عام)، مع تطبيق وسم البيانات الإلكتروني وسياسة فترات الاستبقاء والإتلاف الآمن.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "حوكمة شاملة (Governance)",
        ndmoDomainRef: "مجال تصنيف البيانات واستبقائها (Domain 5)",
        requiredEvidence: [
          "سياسة تصنيف البيانات المعتمدة وفق مواصفات NDMO",
          "سجل جرد أصول البيانات المصنفة والموسومة إلكترونياً",
          "جدول مدد استبقاء الوثائق والبيانات وسياسة الإتلاف المشفر"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "توسيع نطاق الوسم التلقائي ليشمل مخازن البيانات غير المهيكلة ومرفقات البريد.",
        responsibleRole: "مدير أمن وحوكمة البيانات & مسؤول الأرشفة",
        slaDays: 30
      },
      {
        id: "NDMO-05",
        code: "NDMO-OPN-05",
        title: "حوكمة مشاركة البيانات الوطنية ونشر البيانات المفتوحة",
        titleEn: "National Data Sharing & Open Data Publishing Framework",
        domain: "مشاركة البيانات المفتوحة",
        subDomain: "اتفاقيات المشاركة ونشر البيانات على المنصة الوطنية",
        description: "تطبيق إطار حوكمة مشاركة البيانات بين الجهات عبر قنوات آمنة (GSB / API)، ونشر مجموعات البيانات المفتوحة المعتمدة على البوابة الوطنية للبيانات المفتوحة (Open Data Portal).",
        mandatoryLevel: "إلزامي رقابي أساسي",
        qualityDimension: "الصلاحية والتفرد (Validity & Uniqueness)",
        ndmoDomainRef: "مجال مشاركة البيانات والبيانات المفتوحة (Domain 6)",
        requiredEvidence: [
          "اتفاقيات مشاركة البيانات (Data Sharing Agreements - DSAs) المعتمدة",
          "سجل حصر مجموعات البيانات المفتوحة المنشورة على البوابة الوطنية",
          "تقارير التحقق من خلو البيانات المفتوحة من أي معلومات شخصية أو حساسة"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث مجموعات البيانات المفتوحة تلقائياً عبر واجهات API ربع سنوية.",
        responsibleRole: "مدير مبادرة البيانات المفتوحة & المستشار القانوني",
        slaDays: 45
      },
      {
        id: "NDMO-06",
        code: "NDMO-SEC-06",
        title: "ضوابط خصوصية البيانات وأمن قواعد البيانات وحجب الهوية (Masking)",
        titleEn: "Database Security, Anonymization & Dynamic Data Masking",
        domain: "أمن البيانات وسريتها",
        subDomain: "التشفير وتقنيات إخفاء الهوية في بيئات التطوير",
        description: "تطبيق تقنيات التشفير القوي لقواعد البيانات الحساسة، وحجب البيانات الديناميكي (Dynamic Masking)، وفصل بيئات التطوير والاختبار عن البيانات الحقيقية وفق متطلبات NDMO.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الدقة والصحة (Accuracy)",
        ndmoDomainRef: "مجال أمن البيانات والخصوصية (Domain 7)",
        requiredEvidence: [
          "شهادات تشفير قواعد البيانات بالسكون والنقل (TDE / TLS 1.3)",
          "تطبيق أداة حجب وتعتيم البيانات (Masking) في بيئات الاختبار UAT",
          "سجلات تدقيق الوصول والاستعلام لقواعد البيانات الحساسة"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية ربع سنوية لحسابات مدراء قواعد البيانات وسجلات الاستعلام الحساسة.",
        responsibleRole: "مدير أمن البيانات وقواعد البيانات CISO & CDO",
        slaDays: 15
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: التأسيس والحوكمة (الأشهر 1-2)",
        title: "تأسيس مكتب إدارة البيانات وتعيين المشرفين",
        tasks: [
          "اعتماد ميثاق حوكمة البيانات وتشكيل اللجنة التوجيهية للبيانات",
          "تسمية مشرف بيانات معتمد (Data Steward) في كل قطاع وإدارة",
          "جرد أصول ومستودعات البيانات المؤسسية وتحديد المشرفين",
          "إجراء تقييم الجاهزية والنضج المبدئي وفق معايير NDMO"
        ]
      },
      {
        phase: "المرحلة الثانية: بناء الكتالوج والتصنيف (الأشهر 3-4)",
        title: "تطوير قاموس المصطلحات وتطبيق التصنيف الوطني",
        tasks: [
          "صياغة واعتماد قاموس مصطلحات الأعمال (Business Glossary)",
          "فهرسة البيانات الوصفية (Metadata) وربطها بالأنظمة التشغيلية",
          "تطبيق دليل تصنيف البيانات الوطنية بمستوياته الأربعة على كافة الأصول",
          "تحديد فترات الاستبقاء وسياسات الأرشفة والإتلاف الآمن"
        ]
      },
      {
        phase: "المرحلة الثالثة: البيانات الرئيسية والمشاركة (الأشهر 5-6)",
        title: "تفعيل منصة MDM وحوكمة مشاركة البيانات",
        tasks: [
          "بناء وتفعيل السجلات الذهبية للبيانات الرئيسية (MDM Golden Records)",
          "إبرام اتفاقيات مشاركة البيانات (DSAs) عبر قنوات الربط الآمنة",
          "مراجعة ونشر مجموعات البيانات المفتوحة على المنصة الوطنية للبيانات",
          "تطبيق تقنيات حجب وتعتيم البيانات الحساسة (Data Masking)"
        ]
      },
      {
        phase: "المرحلة الرابعة: المراقبة والتحسين والتدقيق (الأشهر 7-12)",
        title: "التدقيق المستمر وقياس مؤشرات النضج الوطنية",
        tasks: [
          "إجراء تدقيق داخلي سنوي شامل للامتثال لضوابط ومواصفات NDMO",
          "إصدار بطاقة أداء حوكمة البيانات الوطنية ومشاركتها مع القيادة",
          "تنفيذ برامج تدريبية تخصصية مستمرة لمشرفي البيانات",
          "متابعة الإصدارات والتعاميم المحدثة من مكتب NDMO وهيئة سدايا"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "policy",
        title: "سياسة ودليل حوكمة البيانات الوطنية المعتمد (NDMO Data Governance Policy)",
        extension: "docx",
        filename: "SDAIA_NDMO_National_Data_Governance_Policy.docx",
        description: "الوثيقة التنظيمية الشاملة لحوكمة البيانات وتحديد الأدوار والمسؤوليات متوافقة 100% مع مواصفات NDMO."
      },
      {
        type: "register",
        title: "قاموس مصطلحات الأعمال وفهرس البيانات الوصفية (Enterprise Business Glossary & Metadata)",
        extension: "xlsx",
        filename: "SDAIA_NDMO_Enterprise_Business_Glossary_Metadata.xlsx",
        description: "جدول موحد للمصطلحات، التعاريف المعيارية، الحقول، الجداول، الملاك، ومستويات التصنيف الوطنية."
      },
      {
        type: "matrix",
        title: "مصفوفة تصنيف البيانات الوطنية ومحددات الاستبقاء (National Data Classification Matrix)",
        extension: "xlsx",
        filename: "SDAIA_NDMO_Data_Classification_Retention_Matrix.xlsx",
        description: "مصفوفة تفصيلية لربط أصول البيانات بمستويات السرية الأربعة وتحديد مدد الاستبقاء وشروط الإتلاف."
      },
      {
        type: "report",
        title: "دليل إدارة البيانات الرئيسية MDM وحوكمة مشاركة البيانات المفتوحة",
        extension: "docx",
        filename: "SDAIA_NDMO_Master_Data_And_Open_Data_Guide.docx",
        description: "الدليل التشغيلي لقواعد السجلات الذهبية (Golden Records) ونماذج اتفاقيات مشاركة البيانات المعتمدة."
      }
    ]
  },

  // ==========================================
  // 2. ISO 8000 DATA QUALITY TOOLKIT — جودة البيانات
  // ==========================================
  {
    id: "ISO-8000-QUALITY-DETAIL",
    code: "ISO 8000",
    nameArabic: "ISO 8000 Data Quality Toolkit (إدارة جودة البيانات الصناعية والمؤسسية)",
    nameEnglish: "ISO 8000 Industrial & Enterprise Data Quality Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO) - اللجنة الفنية لجودة البيانات ISO/TC 184",
    version: "ISO 8000-61:2020 / ISO 8000-110 Master Data Quality المعتمد",
    scope: "الشركات الصناعية، المؤسسات المالية، سلاسل الإمداد، والقطاعات الرقمية والخدمية",
    domainsCount: 6,
    subControlsCount: 40,
    summary: "الحقيبة التخصصية المتقدمة لإدارة وضمان جودة البيانات وفق المعيار الدولي ISO 8000، والتي تركز على أبعاد جودة البيانات الستة (الدقة، الاكتمال، الاتساق، الصلاحية، التوقيت، التفرد)، وفحص البيانات التلقائي (Data Profiling)، وبناء لوحات قياس جودة البيانات (Scorecards)، ومعالجة الشذوذ وتصحيح السجلات آلياً.",
    keyPillars: [
      {
        title: "استراتيجية وأبعاد جودة البيانات الستة",
        description: "تحديد المقاييس والأهداف لأبعاد الدقة والاكتمال والاتساق والصلاحية والتوقيت والتفرد.",
        controlsCount: 7
      },
      {
        title: "الفحص التلقائي وتحليل ملفات البيانات (Profiling)",
        description: "تطبيق أدوات الفحص الآلي لقواعد البيانات للكشف عن الأخطاء والأنماط الشاذة والفجوات.",
        controlsCount: 7
      },
      {
        title: "قواعد التنظيف والتصحيح الآلي (Cleansing & Enrichment)",
        description: "خوارزميات تصحيح العناوين والأسماء والأرقام وإثراء السجلات من مصادر موثوقة.",
        controlsCount: 7
      },
      {
        title: "بوابات فحص الجودة عند الإدخال والتكامل (Quality Gates)",
        description: "منع دخول البيانات الرديئة عبر بوابات التحقق في واجهات API وعمليات الـ ETL.",
        controlsCount: 7
      },
      {
        title: "لوحات قياس مؤشرات الجودة (Data Quality Scorecards)",
        description: "متابعة مؤشرات جودة البيانات التنفيذية واتفاقيات مستوى الخدمة SLA مع الإدارات.",
        controlsCount: 6
      },
      {
        title: "إدارة حوادث وتصحيح أخطاء البيانات (Root Cause Analysis)",
        description: "بروتوكول البلاغات عن أخطاء البيانات والتحليل الجذري وإجراءات التحسين الدائم.",
        controlsCount: 6
      }
    ],
    subControls: [
      {
        id: "DQ-01",
        code: "DQ-STR-01",
        title: "إطار واستراتيجية قياس أبعاد جودة البيانات الستة (ISO 8000-61 Dimensions)",
        titleEn: "Enterprise Data Quality Strategy & 6 Core Dimensions Framework",
        domain: "استراتيجية وأبعاد الجودة",
        subDomain: "تحديد مقاييس ومعايير أبعاد الجودة الستة",
        description: "وضع إطار معياري محدد لقياس جودة البيانات عبر الأبعاد الستة (الدقة، الاكتمال، الاتساق، الصلاحية، التوقيت، التفرد)، مع تحديد الأهداف المستهدفة (Target SLAs) لكل عنصر بيانات حرج.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الدقة والصحة (Accuracy)",
        ndmoDomainRef: "مجال جودة البيانات (NDMO Domain 2)",
        requiredEvidence: [
          "وثيقة استراتيجية جودة البيانات المؤسسية المعتمدة وفق ISO 8000",
          "مصفوفة أبعاد ومقاييس جودة البيانات (Data Quality Metrics Catalog)",
          "مستويات الجودة المستهدفة (Data Quality Target SLAs) المعتمدة مع ملاك البيانات"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية نصف سنوية لمستويات الجودة المستهدفة ورفعها تدريجياً إلى 98%+.",
        responsibleRole: "مدير جودة البيانات (Data Quality Lead) & مشرفو البيانات",
        slaDays: 30
      },
      {
        id: "DQ-02",
        code: "DQ-PRF-02",
        title: "أتمتة الفحص الشامل لملفات وقواعد البيانات (Automated Data Profiling)",
        titleEn: "Automated Data Profiling & Anomaly Detection Engine",
        domain: "الفحص والتحليل التلقائي",
        subDomain: "التحليل الإحصائي واكتشاف الشذوذ والفجوات",
        description: "تشغيل محرك فحص آلي دوري لقواعد البيانات ومستودعات البيانات لفحص التوزيع الإحصائي، الحقول الفارغة (Nulls)، القيم الشاذة (Outliers)، وتعارض الصيغ.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الاكتمال والشمولية (Completeness)",
        ndmoDomainRef: "مجال جودة البيانات (NDMO Domain 2)",
        requiredEvidence: [
          "تقارير الفحص الدوري التلقائي (Automated Profiling Reports)",
          "سجل حصر الشذوذ والقيم غير المطابقة لأنماط البيانات المعتمدة",
          "لوحة تنبيهات فورية للمشرفين عند هبوط جودة الجداول الحرجة"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "جدولة عمليات الفحص التلقائي لتعمل ليلياً لكافة الجداول التشغيلية الرئيسية.",
        responsibleRole: "مهندس جودة البيانات & محلل قواعد البيانات",
        slaDays: 30
      },
      {
        id: "DQ-03",
        code: "DQ-CLN-03",
        title: "خوارزميات التنظيف والتصحيح الآلي للبيانات (Automated Cleansing & Standardization)",
        titleEn: "Automated Data Cleansing, Normalization & Standardization",
        domain: "التنظيف والتصحيح الآلي",
        subDomain: "توحيد الصيغ وتصحيح العناوين والرموز آلياً",
        description: "تطبيق خوارزميات وقواعد عمل مؤتمتة لتنظيف البيانات، وتوحيد تنسيقات التواريخ والهواتف والعناوين البرمجية، وإزالة الفراغات والرموز الشاذة وفق مواصفات ISO 8000-110.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        qualityDimension: "الاتساق والمطابقة (Consistency)",
        ndmoDomainRef: "مجال جودة البيانات (NDMO Domain 2)",
        requiredEvidence: [
          "مكتبة قواعد تنظيف وتوحيد البيانات (Cleansing Rules Repository)",
          "سجلات تدقيق عمليات التنظيف التلقائي قبل وبعد المعالجة",
          "سجل السجلات المستبعدة يدوياً للتحقق من قبل مشرف البيانات"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تطوير خوارزمية التعلم الآلي لمطابقة وتصحيح الأخطاء الإملائية الشائعة في الأسماء العربية.",
        responsibleRole: "مطور خوارزميات الجودة & مهندس ETL",
        slaDays: 45
      },
      {
        id: "DQ-04",
        code: "DQ-GAT-04",
        title: "بوابات فحص الجودة عند الإدخال والتكامل (Ingestion Quality Gates)",
        titleEn: "Real-Time Ingestion Quality Gates & API Validation",
        domain: "بوابات فحص الجودة",
        subDomain: "التحقق المباشر عند الإدخال ومنع البيانات التالفة",
        description: "تطبيق فحوصات تحقق فورية (Real-Time Validation) على مستوى واجهات البرمجة API ونماذج إدخال المستخدمين وعمليات نقل البيانات ETL لرفض أو عزل السجلات غير المطابقة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الصلاحية والتفرد (Validity & Uniqueness)",
        ndmoDomainRef: "مجال حوكمة وهندسة البيانات (Domain 1 & 8)",
        requiredEvidence: [
          "شفرات التحقق البرمجية في واجهات الـ API ونماذج الإدخال",
          "سجل عزل السجلات التالفة (Dead-Letter Queue / Quarantine)",
          "تقارير انخفاض نسبة السجلات التالفة المرفوضة شهرياً"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "إلزام كافة واجهات الربط الخارجية بتطبيق التحقق من الصيغ قبل قبول المعاملات.",
        responsibleRole: "مهندس تكامل الأنظمة & مهندس البرمجيات",
        slaDays: 30
      },
      {
        id: "DQ-05",
        code: "DQ-SCR-05",
        title: "لوحات قياس مؤشرات جودة البيانات التنفيذية (Data Quality Scorecards)",
        titleEn: "Executive Data Quality Scorecards & KPI Dashboards",
        domain: "لوحات القياس ومؤشرات الأداء",
        subDomain: "متابعة أداء الجودة عبر الإدارات ومؤشرات SLA",
        description: "بناء لوحات قيادة تفاعلية توضح درجات جودة البيانات (DQ Score) لكل إدارة وقاعدة بيانات، مع تتبع نسبة السجلات المكتملة والدقيقة ومؤشرات الالتزام باتفاقيات SLA.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "التوقيت والحداثة (Timeliness)",
        ndmoDomainRef: "مجال جودة البيانات (NDMO Domain 2)",
        requiredEvidence: [
          "لوحة قياس جودة البيانات المؤسسية (Data Quality Scorecard Dashboard)",
          "تقارير درجات الجودة الشهرية المقدمة لمجلس الإدارة والإدارة التنفيذية",
          "مؤشرات مقارنة أداء الإدارات في تحسين جودة بياناتها"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "ربط مؤشرات جودة البيانات بتقييم الأداء السنوي لمشرفي البيانات ورؤساء الإدارات.",
        responsibleRole: "مدير جودة البيانات & محلل ذكاء الأعمال BI",
        slaDays: 15
      },
      {
        id: "DQ-06",
        code: "DQ-INC-06",
        title: "بروتوكول إدارة حوادث البيانات والتحليل الجذري للأخطاء (RCA)",
        titleEn: "Data Incident Management & Root Cause Analysis (RCA)",
        domain: "إدارة الحوادث والتحليل الجذري",
        subDomain: "تصعيد ومعالجة عيوب البيانات وتفادي تكرارها",
        description: "إنشاء مسار رسمي للإبلاغ عن مشكلات وأخطاء البيانات، وتصنيفها حسب الأثر المالي والتشغيلي، وإجراء تحليل السبب الجذري (RCA) لتعديل الأنظمة المصدرية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        qualityDimension: "الدقة والصحة (Accuracy)",
        ndmoDomainRef: "مجال جودة البيانات (NDMO Domain 2)",
        requiredEvidence: [
          "دليل وإجراءات إدارة حوادث جودة البيانات المعتمد",
          "سجل تذاكر مشكلات البيانات ومتابعة أزمنة المعالجة",
          "تقارير التحليل الجذري (RCA Reports) للعيوب الحرجة وإجراءات المنع الدائم"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تقليص زمن إغلاق تذاكر عيوب البيانات الحرجة إلى أقل من 24 ساعة.",
        responsibleRole: "فريق دعم جودة البيانات & مهندس التطبيقات",
        slaDays: 20
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: التقييم والتعريف (الأشهر 1-2)",
        title: "تحديد أبعاد الجودة والمقاييس المستهدفة",
        tasks: [
          "تحديد عناصر البيانات الحرجة للأعمال (Critical Data Elements - CDEs)",
          "صياغة مصفوفة مقاييس الجودة عبر الأبعاد الستة وتحديد مستويات SLA",
          "تنفيذ فحص شامل مبدئي (Initial Data Profiling) لقواعد البيانات",
          "حصر الفجوات الأكثر تأثيراً على العمليات والتقارير المالية"
        ]
      },
      {
        phase: "المرحلة الثانية: القواعد والتنظيف (الأشهر 3-4)",
        title: "بناء قواعد التنظيف والتحقق عند الإدخال",
        tasks: [
          "برمجة قواعد التحقق والتنظيف الآلي للبيانات في محركات الـ ETL",
          "تفعيل بوابات الجودة (Quality Gates) في واجهات برمجة التطبيقات API",
          "تصحيح السجلات التالفة والتكرارات في البيانات الرئيسية",
          "تحديث وثائق التحقق وتدريب موظفي إدخال البيانات"
        ]
      },
      {
        phase: "المرحلة الثالثة: لوحات القياس والإنذار (الأشهر 5-6)",
        title: "إطلاق لوحات الـ Scorecards ونظام إدارة الحوادث",
        tasks: [
          "نشر لوحات قياس جودة البيانات التفاعلية (Data Quality Scorecards)",
          "تفعيل التنبيهات الفورية لمشرفي البيانات عند هبوط مؤشرات الجودة",
          "إطلاق بوابة الإبلاغ عن حوادث البيانات وتفعيل التحليل الجذري RCA",
          "تقديم التقارير الربع سنوية لجودة البيانات للجنة حوكمة البيانات"
        ]
      },
      {
        phase: "المرحلة الرابعة: التحسين المستمر والاعتماد (الأشهر 7-12)",
        title: "الوصول للنضج الكامل ومطابقة معيار ISO 8000",
        tasks: [
          "إجراء مراجعة تدقيق داخلية سنوية للامتثال لمعيار ISO 8000",
          "أتمتة الفحص الشامل ومراقبة التدهور الزمني للبيانات (Data Decay)",
          "تحديث قواعد التنظيف باستمرار بناءً على نتائج التحليل الجذري",
          "الحصول على شهادة المطابقة لمعيار إدارة جودة البيانات ISO 8000"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "policy",
        title: "دليل وسياسة إدارة جودة البيانات الشاملة وفق معيار ISO 8000",
        extension: "docx",
        filename: "ISO_8000_Data_Quality_Management_Policy.docx",
        description: "الوثيقة التنظيمية والمنهجية لتطبيق أبعاد جودة البيانات الستة وتحديد متطلبات الدقة والاكتمال."
      },
      {
        type: "matrix",
        title: "مصفوفة مقاييس وأبعاد جودة البيانات وبطاقات الأداء (Data Quality Metrics Matrix)",
        extension: "xlsx",
        filename: "ISO_8000_Data_Quality_Metrics_And_Scorecard_Matrix.xlsx",
        description: "مصفوفة متقدمة لحساب درجات جودة الجداول والأعمدة، وتحديد معادلات القياس ومؤشرات الـ SLA."
      },
      {
        type: "register",
        title: "سجل حصر وفحص جودة البيانات وحوادث الشذوذ (Data Quality Issue & Profiling Log)",
        extension: "xlsx",
        filename: "ISO_8000_Data_Profiling_And_Issue_Register.xlsx",
        description: "جدول توثيق عمليات الفحص التلقائي، رصد الشذوذ، تتبع تذاكر التصحيح، والتحليل الجذري RCA."
      },
      {
        type: "report",
        title: "التقرير التنفيذي لدرجات جودة البيانات وخطة التحسين المستمر",
        extension: "docx",
        filename: "ISO_8000_Executive_Data_Quality_Improvement_Report.docx",
        description: "النموذج التنفيذي لتقارير جودة البيانات المرفوعة لمجلس الإدارة ولجنة الحوكمة والمخاطر."
      }
    ]
  },

  // ==========================================
  // 3. ISO 9001 + ISO 8000 + PDPL + NDMO UNIFIED — الجودة والبيانات والخصوصية
  // ==========================================
  {
    id: "UNIFIED-QUALITY-DATA-PRIVACY-DETAIL",
    code: "ISO 9001+8000+PDPL+NDMO",
    nameArabic: "ISO 9001 + ISO 8000 + PDPL + NDMO Unified (الإطار الرباعي للجودة والبيانات والخصوصية)",
    nameEnglish: "Unified Quadruple Framework for Quality, Data Governance & Privacy",
    authority: "المواصفات السعودية (SASO ISO 9001) + مكتب NDMO + سدايا (SDAIA PDPL) + المنظمة الدولية (ISO 8000)",
    version: "الإطار الرباعي الموحد 2024 (ISO 9001:2015 + ISO 8000 + PDPL + NDMO v2.1)",
    scope: "المنشآت المتقدمة الساعية لتوحيد نظم إدارة الجودة المؤسسية، وحوكمة وجودة البيانات، والامتثال للخصوصية",
    domainsCount: 6,
    subControlsCount: 48,
    summary: "المصفوفة الرباعية القيادية الأولى من نوعها للربط والتكامل التام بين نظام إدارة الجودة الشاملة (ISO 9001:2015)، ومعايير جودة البيانات (ISO 8000)، ونظام حماية البيانات الشخصية السعودي (PDPL)، ومواصفات حوكمة البيانات الوطنية (NDMO)، لتحقيق التميز التشغيلي والموثوقية وحماية حقوق المستفيدين في آن واحد.",
    keyPillars: [
      {
        title: "الحوكمة الرباعية المدمجة والسياسات الموحدة",
        description: "دمج سياسات الجودة المؤسسية، حوكمة البيانات، جودة البيانات، وإشعار الخصوصية في إطار واحد.",
        controlsCount: 8
      },
      {
        title: "إدارة العمليات المبنية على البيانات والخصوصية",
        description: "تطبيق مبادئ الجودة بالتصميم (Quality-by-Design) والخصوصية بالتصميم (Privacy-by-Design).",
        controlsCount: 8
      },
      {
        title: "التدقيق الداخلي الرباعي الموحد للجودة والبيانات",
        description: "تنفيذ جولات تدقيق مشتركة تغطي متطلبات ISO 9001 و ISO 8000 و PDPL و NDMO في زيارة واحدة.",
        controlsCount: 8
      },
      {
        title: "إدارة مخاطر البيانات وفرص التحسين المستمر (CIP)",
        description: "تحديد المخاطر التشغيلية ومخاطر الخصوصية وجودة البيانات وتطبيق خطط التحسين المستمر.",
        controlsCount: 8
      },
      {
        title: "موثوقية بيانات العملاء وسلاسل الإمداد",
        description: "ضمان جودة وسرية بيانات المستفيدين ومطابقة موردي البيانات والخدمات السحابية.",
        controlsCount: 8
      },
      {
        title: "قياس رضا المستفيدين ودقة الخدمات الرقمية",
        description: "مؤشرات رضا العملاء المرتبطة بدقة البيانات وسرعة استجابة طلبات الحقوق وجودة المخرجات.",
        controlsCount: 8
      }
    ],
    subControls: [
      {
        id: "UQDP-01",
        code: "UQDP-GOV-01",
        title: "الدليل التنظيمي الموحد للجودة الشاملة وحوكمة البيانات والخصوصية",
        titleEn: "Unified Governance Manual (ISO 9001 + ISO 8000 + PDPL + NDMO)",
        domain: "الحوكمة الرباعية الموحدة",
        subDomain: "دمج السياسات واللجان التوجيهية المشتركة",
        description: "إصدار وثيقة حوكمة عليا مدمجة توحد سياسات الجودة (ISO 9001)، وحوكمة البيانات (NDMO)، وجودة البيانات (ISO 8000)، وحماية البيانات الشخصية (PDPL) مع مصفوفة مسؤوليات تنفيذية واحدة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "حوكمة شاملة (Governance)",
        ndmoDomainRef: "مجال حوكمة البيانات (Domain 1)",
        requiredEvidence: [
          "دليل الحوكمة الرباعي الموحد المعتمد من مجلس الإدارة",
          "ميثاق اللجنة المشتركة للتميز المؤسسي والبيانات والخصوصية",
          "مصفوفة التكامل بين متطلبات الأطر الأربعة ومسؤولي الإدارات"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية سنوية وتحديث الدليل الموحد عند صدور أي تعديلات تنظيمية.",
        responsibleRole: "مدير التميز المؤسسي & رئيس إدارة البيانات CDO",
        slaDays: 30
      },
      {
        id: "UQDP-02",
        code: "UQDP-PRC-02",
        title: "هندسة العمليات بالمواءمة مع الجودة والخصوصية بالتصميم (QbD & PbD)",
        titleEn: "Quality & Privacy by Design Process Engineering",
        domain: "إدارة العمليات المدمجة",
        subDomain: "دمج معايير الجودة والخصوصية في دورة حياة العمليات",
        description: "إعادة هندسة العمليات المؤسسية لتضمين بوابات فحص جودة البيانات (ISO 8000) وتقييم أثر حماية البيانات (PDPL DPIA) وضوابط إدارة الوثائق (ISO 9001) ضمن كل إجراء عمل.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الاتساق والمطابقة (Consistency)",
        ndmoDomainRef: "مجال حوكمة العمليات والبيانات (Domain 1 & 8)",
        requiredEvidence: [
          "خرائط العمليات المؤسسية المعتمدة والمشتملة على بوابات الجودة والخصوصية",
          "نماذج تقييم الخصوصية والجودة بالتصميم (QbD / PbD Checklists)",
          "سجلات مراجعة العمليات واعتماد مسؤولي الجودة والـ DPO"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "استكمال توثيق بوابات الجودة والخصوصية للعمليات المساندة المتبقية.",
        responsibleRole: "مدير هندسة العمليات & مسؤول حماية البيانات DPO",
        slaDays: 45
      },
      {
        id: "UQDP-03",
        code: "UQDP-AUD-03",
        title: "برنامج التدقيق الداخلي الرباعي الموحد (Unified Quadruple Audit Program)",
        titleEn: "Unified Quadruple Internal Audit & Inspection Program",
        domain: "التدقيق الداخلي الموحد",
        subDomain: "التدقيق المتزامن على الجودة والبيانات والخصوصية",
        description: "تنفيذ برنامج تدقيق داخلي متكامل يدمج متطلبات التدقيق لنظام ISO 9001، ومقاييس جودة البيانات ISO 8000، وسجلات معالجة PDPL، وضوابط NDMO للقضاء على تكرار الزيارات التدقيقية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "الدقة والصحة (Accuracy)",
        ndmoDomainRef: "مجال التدقيق والامتثال (Domain 1 & 15)",
        requiredEvidence: [
          "خطة التدقيق الداخلي الرباعية الموحدة المعتمدة سنوياً",
          "قوائم التحقق المدمجة (Integrated Audit Checklists)",
          "تقارير التدقيق الموحدة وسجلات متابعة الإجراءات التصحيحية (CAP)"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تدريب وتأهيل المدققين الداخليين ليصبحوا مدققين معتمدين في الجودة والبيانات معاً.",
        responsibleRole: "مدير التدقيق الداخلي ورئيس فريق الجودة",
        slaDays: 30
      },
      {
        id: "UQDP-04",
        code: "UQDP-RSK-04",
        title: "سجل المخاطر الموحد للجودة المؤسسية والبيانات والخصوصية (Unified Risk Register)",
        titleEn: "Integrated Enterprise Quality, Data & Privacy Risk Register",
        domain: "إدارة المخاطر والتحسين المستمر",
        subDomain: "تقييم المخاطر التشغيلية وفجوات البيانات والتسريبات",
        description: "بناء سجل مخاطر موحد يربط مخاطر العمليات وعدم مطابقة الجودة (ISO 9001 Clause 6.1)، بمخاطر رداءة البيانات (ISO 8000)، ومخاطر تسريب البيانات والامتثال لـ PDPL و NDMO.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "حوكمة شاملة (Governance)",
        ndmoDomainRef: "مجال إدارة المخاطر (Domain 1 & NDMO)",
        requiredEvidence: [
          "سجل المخاطر الرباعي المؤسسي الموحد (Integrated Risk Register)",
          "مصفوفة تقييم احتمالية وأثر مخاطر الجودة والبيانات والخصوصية",
          "خطط المعالجة والضوابط التخفيفية المعتمدة من لجنة المخاطر"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "مراجعة ربع سنوية لسجل المخاطر الموحد وعرضه على لجنة المراجعة والمخاطر.",
        responsibleRole: "مدير إدارة المخاطر المؤسسية ERM ومسؤول DPO",
        slaDays: 30
      },
      {
        id: "UQDP-05",
        code: "UQDP-SUP-05",
        title: "التدقيق الموحد على سلاسل الإمداد وموردي البيانات والأنظمة السحابية",
        titleEn: "Unified Supply Chain, Vendor & Cloud Data Assurance",
        domain: "سلاسل الإمداد وموثوقية الموردين",
        subDomain: "تقييم الموردين في الجودة والبيانات والخصوصية",
        description: "تطبيق نموذج تقييم موحد لموردي الأنظمة السحابية والخدمات التقنية يغطي استيفاء معايير الجودة ISO 9001، ومواصفات جودة البيانات ISO 8000، وملاحق حماية البيانات DPA الخاصة بـ PDPL.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        qualityDimension: "الصلاحية والتفرد (Validity & Uniqueness)",
        ndmoDomainRef: "مجال حوكمة الموردين (Domain 1 & 6)",
        requiredEvidence: [
          "نموذج تقييم الموردين الرباعي الموحد (Vendor Quad-Assessment Form)",
          "ملاحق حماية البيانات DPA وشروط الجودة الموقعة مع كافة الموردين الحرجين",
          "سجل التدقيق السنوي على أداء وجودة مخرجات الموردين"
        ],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "استكمال توقيع ملحق الجودة والخصوصية الموحد مع الموردين القدامى خلال 45 يوماً.",
        responsibleRole: "مدير المشتريات ومخاطر الطرف الثالث & المستشار القانوني",
        slaDays: 45
      },
      {
        id: "UQDP-06",
        code: "UQDP-CST-06",
        title: "مؤشرات رضا المستفيدين ودقة وسرعة الخدمات الرقمية (Customer Trust Score)",
        titleEn: "Beneficiary Satisfaction & Data-Driven Service Trust Score",
        domain: "رضا المستفيدين والخدمات الرقمية",
        subDomain: "قياس رضا العملاء وسرعة إنجاز حقوق الخصوصية",
        description: "قياس مؤشر رضا وثقة المستفيدين (Customer Trust Score) من خلال دقة البيانات المقدمة في الخدمات الرقمية، وسرعة معالجة طلبات حقوق البيانات الشخصية DSAR، وانعدام الأخطاء والشكاوى.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        qualityDimension: "التوقيت والحداثة (Timeliness)",
        ndmoDomainRef: "مجال تجربة المستفيد والبيانات (Domain 1)",
        requiredEvidence: [
          "استطلاعات ومؤشرات رضا العملاء عن دقة الخدمات والخصوصية (CSAT / NPS)",
          "سجل تتبع شكاوى المستفيدين المتعلقة بجودة البيانات والخصوصية",
          "لوحة قيادة مؤشر ثقة العميل الرقمي المحدثة شهرياً"
        ],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "أتمتة إرسال استطلاع رضا فوري عقب كل معاملة رقمية أو طلب ممارسة حقوق.",
        responsibleRole: "مدير تجربة العميل CX & مسؤول حماية البيانات DPO",
        slaDays: 15
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: الدمج والمواءمة المنهجية (الأشهر 1-2)",
        title: "صياغة الدليل الموحد وتشكيل اللجنة المشتركة",
        tasks: [
          "تشكيل اللجنة التوجيهية العليا للتميز المؤسسي والبيانات والخصوصية",
          "صياغة واعتماد الدليل التنظيمي الرباعي الموحد للسياسات",
          "مواءمة متطلبات ISO 9001 و ISO 8000 و PDPL و NDMO في مصفوفة واحدة",
          "تحديد عناصر البيانات الحرجة والعمليات ذات الأولوية القصوى"
        ]
      },
      {
        phase: "المرحلة الثانية: هندسة العمليات والبوابات (الأشهر 3-4)",
        title: "تطبيق الجودة والخصوصية بالتصميم وبوابات الفحص",
        tasks: [
          "تضمين بوابات فحص الجودة ومراجعة الخصوصية في خرائط العمليات",
          "تطبيق معايير تنظيف وتدقيق البيانات التلقائية في الأنظمة الرقمية",
          "تحديث اتفاقيات الموردين لتشمل الملحق الرباعي الموحد",
          "إطلاق بوابة طلبات أصحاب البيانات وتكاملها مع خدمة العملاء"
        ]
      },
      {
        phase: "المرحلة الثالثة: التدقيق الموحد وسجل المخاطر (الأشهر 5-6)",
        title: "تنفيذ التدقيق الرباعي الموحد وتحديث سجل المخاطر",
        tasks: [
          "تنفيذ الجولة الأولى من التدقيق الداخلي الرباعي الموحد لكافة الإدارات",
          "تحديث سجل المخاطر المؤسسي الموحد وتحديد خطط المعالجة CAP",
          "إطلاق لوحات قياس مؤشرات جودة العمليات ودقة البيانات ورضا العملاء",
          "إجراء تمرين محاكاة لحوادث البيانات وجودة الخدمات"
        ]
      },
      {
        phase: "المرحلة الرابعة: التحسين المستمر والشهادات (الأشهر 7-12)",
        title: "قياس النضج المؤسسي والاعتمادات الرسمية",
        tasks: [
          "إجراء المراجعة الإدارية السنوية الموحدة مع الإدارة العليا",
          "قياس مؤشر النضج المؤسسي الشامل للبيانات والجودة والخصوصية",
          "استكمال متطلبات تجديد شهادة ISO 9001 ومطابقة ISO 8000",
          "تقديم التقارير السنوية الرسمية لمكتب NDMO وهيئة سدايا"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "policy",
        title: "الدليل التنظيمي والسياسة الرباعية الموحدة (ISO 9001 + ISO 8000 + PDPL + NDMO Manual)",
        extension: "docx",
        filename: "Unified_Quality_Data_Privacy_Governance_Manual.docx",
        description: "الدليل المؤسسي الشامل لدمج نظم إدارة الجودة وحوكمة البيانات وجودة البيانات وحماية الخصوصية."
      },
      {
        type: "matrix",
        title: "مصفوفة المواءمة الرباعية للضوابط والمتطلبات (Unified Quadruple Mapping Matrix)",
        extension: "xlsx",
        filename: "Unified_Quadruple_Controls_Mapping_Matrix.xlsx",
        description: "جدول المواءمة الكامل لتقاطع بنود ISO 9001 مع مواصفات ISO 8000 ومواد PDPL وضوابط NDMO."
      },
      {
        type: "register",
        title: "سجل التدقيق الداخلي الرباعي الموحد وخطة المعالجة CAP (Unified Audit & CAP Register)",
        extension: "xlsx",
        filename: "Unified_Quadruple_Audit_And_CAP_Register.xlsx",
        description: "سجل حصر نتائج التدقيق الموحد، رصد الملاحظات وعدم المطابقة، وتتبع خطط المعالجة التصحيحية."
      },
      {
        type: "report",
        title: "تقرير المراجعة الإدارية والتحسين المستمر السنوي (Management Review & CIP Report)",
        extension: "docx",
        filename: "Unified_Management_Review_And_CIP_Report.docx",
        description: "النموذج التنفيذي لتقرير المراجعة الإدارية السنوية المرفوع للرئيس التنفيذي ومجلس الإدارة."
      }
    ]
  }
];
