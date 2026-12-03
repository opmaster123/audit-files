// =========================================================================
// IT & ASSET SERVICE MANAGEMENT SPECIALIZED TOOLKITS MASTER DATASET
// Compliant with ISO 55001:2024 (Asset Management System),
// ISO/IEC 20000-1:2018 (ITSM), ITIL 4, Saudi DGA, NCA, and IPSAS/IFRS
// =========================================================================

export interface AssetServiceSubControl {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  standardClause: string;
  domain: string;
  subDomain: string;
  description: string;
  mandatoryLevel: "إلزامي استراتيجي حرج" | "إلزامي رقابي أساسي" | "إرشادي ومتقدم";
  assetCategory: "أصول تقنية وحوسبة (IT & Hardware)" | "برمجيات وتراخيص (Software & SaaS)" | "أصول بيانات ومعلومات (Data & IP)" | "بنية تحتية ومرافق (Facilities & Infra)" | "خدمات وأنظمة سحابية (Cloud Services)";
  lifecycleStage: "التخطيط والاستحواذ (Acquisition)" | "التشغيل والصيانة (Operation & Maintenance)" | "الترقية والتجديد (Upgrade & Refresh)" | "التخريد والإتلاف الآمن (Decommission & Disposal)" | "حوكمة مستمرة (Lifecycle Governance)";
  requiredEvidence: string[];
  complianceStatus: "ممتثل بالكامل ✓" | "ممتثل جزئياً ⚠" | "فجوة قيد المعالجة ✗";
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface AssetServiceToolkitDetail {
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
  subControls: AssetServiceSubControl[];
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

export const ASSET_SERVICE_MANAGEMENT_SPECIALIZED_TOOLKITS: AssetServiceToolkitDetail[] = [
  // ==========================================
  // 1. ISO 55001 ASSET MANAGEMENT TOOLKIT — إدارة الأصول
  // ==========================================
  {
    id: "ISO-55001-ASSET-DETAIL",
    code: "ISO 55001:2024",
    nameArabic: "ISO 55001 Asset Management Toolkit (نظام إدارة الأصول المؤسسية)",
    nameEnglish: "ISO 55001 Enterprise Asset Management System (AMS) Toolkit",
    authority: "المنظمة الدولية للتقييس (ISO) - متوافق مع هيئة كفاءة الإنفاق والمشروعات الحكومية ومعايير IPSAS/IFRS",
    version: "المواصفة القياسية الدولية ISO 55001:2024 ودليل إدارة الأصول الوطنية",
    scope: "إدارة دورة حياة الأصول المادية والتقنية والرقمية والمرافق من مرحلة التخطيط والشراء حتى التخريد",
    domainsCount: 6,
    subControlsCount: 36,
    summary: "الحقيبة التنفيذية المعتمدة لتأسيس وتشغيل وتدقيق نظام إدارة الأصول المؤسسية (AMS) وفق المعيار الدولي ISO 55001:2024. تتضمن صياغة الخطة الاستراتيجية لإدارة الأصول (SAMP)، توحيد الترميز الذكي (Barcode/RFID)، حساب تكلفة الملكية الكلية (TCO)، خطط الصيانة الوقائية والتنبؤية، ومراقبة الإهلاك والإحلال الاستثماري لتعظيم كفاءة الإنفاق والعائد على الأصول.",
    keyPillars: [
      {
        title: "سياق المنظمة والسياسات الاستراتيجية (SAMP)",
        description: "اعتماد سياسة إدارة الأصول المؤسسية وتطوير الخطة الاستراتيجية SAMP وتحديد نطاق الأصول.",
        controlsCount: 6
      },
      {
        title: "حوكمة البيانات وقواعد جرد الأصول",
        description: "توسيم وترميز الأصول، وربط السجلات الفنية بالمحاسبية ومزامنة بيانات الملكية والمسؤولية.",
        controlsCount: 6
      },
      {
        title: "إدارة دورة الحياة والتخطيط الرأسمالي (CAPEX/OPEX)",
        description: "إجراءات الشراء الاستراتيجي، وحساب تكلفة الملكية الكلية TCO وخطة الإحلال والتجديد.",
        controlsCount: 6
      },
      {
        title: "التشغيل والصيانة الوقائية والموثوقية (RCM)",
        description: "برامج الصيانة الدورية والتنبؤية، ومؤشرات الجاهزية التشغيلية (MTBF / MTTR) وإدارة قطع الغيار.",
        controlsCount: 6
      },
      {
        title: "تقييم المخاطر وتثمين الأصول والإهلاك المحاسبي",
        description: "مصفوفة مخاطر تعطل الأصول، طرق الإهلاك وفق معايير المحاسبة واختبارات الاضمحلال Impairment.",
        controlsCount: 6
      },
      {
        title: "التدقيق ومؤشرات الأداء والتحسين المستمر",
        description: "مؤشرات العائد على الأصول ROA، والجرد الدوري الفعلي المطابق، وتدقيق الامتثال لـ ISO 55001.",
        controlsCount: 6
      }
    ],
    subControls: [
      {
        id: "ASM-01",
        code: "ISO-55001-CTX-01",
        title: "تحديد سياق إدارة الأصول ونطاق نظام AMS المؤسسي",
        titleEn: "Asset Management Context & AMS Scope Definition",
        standardClause: "ISO 55001 Clause 4.1 & 4.3",
        domain: "سياق المنظمة والسياسات الاستراتيجية (SAMP)",
        subDomain: "النطاق المؤسسي",
        description: "توثيق النطاق الجغرافي والتشغيلي للأصول الخاضعة للنظام وتحديد المتطلبات التنظيمية والمالية الملزمة للأصول.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التخطيط والاستحواذ (Acquisition)",
        requiredEvidence: ["وثيقة نطاق نظام إدارة الأصول المعتمدة", "سجل التزامات الجهات الرقابية والمحاسبية", "مخطط هيكل محفظة الأصول"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة نطاق الأصول سنوياً عند إضافة فروع جديدة أو استحواذات رأسمالية.",
        responsibleRole: "مدير إدارة الأصول والمرافق",
        slaDays: 30
      },
      {
        id: "ASM-02",
        code: "ISO-55001-SAMP-02",
        title: "اعتماد الخطة الاستراتيجية لإدارة الأصول (SAMP)",
        titleEn: "Strategic Asset Management Plan (SAMP) Approval",
        standardClause: "ISO 55001 Clause 4.2 & 6.2",
        domain: "سياق المنظمة والسياسات الاستراتيجية (SAMP)",
        subDomain: "الخطة الاستراتيجية",
        description: "إعداد وتحديث الخطة الاستراتيجية SAMP لربط أهداف الأصول بالأهداف الاستراتيجية وخطط كفاءة الإنفاق المؤسسية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التخطيط والاستحواذ (Acquisition)",
        requiredEvidence: ["وثيقة الخطة الاستراتيجية SAMP المعتمدة", "محضر اعتماد الإدارة التنفيذية", "مصفوفة الربط بالأهداف المالية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث مستهدفات SAMP بما يتوافق مع ميزانية العام المالي الجديد.",
        responsibleRole: "الرئيس التنفيذي / مدير الأصول",
        slaDays: 45
      },
      {
        id: "ASM-03",
        code: "ISO-55001-POL-03",
        title: "اعتماد سياسة إدارة الأصول وتفويض الصلاحيات الرأسمالية",
        titleEn: "Asset Management Policy & Capital Delegation of Authority",
        standardClause: "ISO 55001 Clause 5.1 & 5.2",
        domain: "سياق المنظمة والسياسات الاستراتيجية (SAMP)",
        subDomain: "السياسات والصلاحيات",
        description: "صياغة سياسة معتمدة للأصول تحدد مسؤوليات الاستحواذ، والتشغيل، والإهلاك، والتخريد ومصفوفة الصلاحيات المالية المرتبطة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["سياسة إدارة الأصول المعتمدة بختم المجلس", "مصفوفة تفويض الصلاحيات الرأسمالية DoA", "دليل إجراءات استلام وتسليم الأصول"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تعميم السياسة المحدثة على كافة الإدارات التشغيلية والمستودعات دورياً.",
        responsibleRole: "المدير المالي (CFO) ولجنة الحوكمة",
        slaDays: 20
      },
      {
        id: "ASM-04",
        code: "ISO-55001-TAG-04",
        title: "تطبيق نظام التوسيم والترميز الذكي للأصول (Barcode & RFID Tagging)",
        titleEn: "Asset Smart Tagging & Barcode/RFID Classification",
        standardClause: "ISO 55001 Clause 7.5",
        domain: "حوكمة البيانات وقواعد جرد الأصول",
        subDomain: "الترميز والتوسيم",
        description: "تثبيت ملصقات الباركود والـ RFID المقاومة للتلف على كافة الأصول وربطها برقم الأصل الثابت (Asset Tag ID) الموحد.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل أرقام الباركود المطبوعة والملصقة", "صور التوسيم الميداني للأجهزة والمعدات", "دليل معايير التوسيم المؤسسي"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "إعادة توسيم الأصول المستحدثة خلال 48 ساعة من تاريخ استلامها في المستودع.",
        responsibleRole: "مسؤول مراقبة المخزون والأصول",
        slaDays: 15
      },
      {
        id: "ASM-05",
        code: "ISO-55001-REG-05",
        title: "تكامل سجل الأصول الفني مع النظام المالي (ERP Asset Register Integration)",
        titleEn: "Technical Asset Register & ERP Integration",
        standardClause: "ISO 55001 Clause 7.5 & 7.6",
        domain: "حوكمة البيانات وقواعد جرد الأصول",
        subDomain: "التكامل الرقمي",
        description: "الربط الآلي بين قاعدة بيانات الأصول الفنية ونظام المحاسبة المالية ERP لضمان تطابق الأرقام الدفترية والفعلية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["تقرير مطابقة سجل الأصول الفني مع سجلات ERP", "سجل التعديلات والتحويلات البينية للأصول", "محضر تسوية الفروقات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تنفيذ المطابقة الآلية الشهرية لمعالجة أي فروقات قيد التسجيل فوراً.",
        responsibleRole: "رئيس الحسابات ومسؤول ERP",
        slaDays: 30
      },
      {
        id: "ASM-06",
        code: "ISO-55001-TCO-06",
        title: "حساب وتحليل تكلفة الملكية الكلية (Total Cost of Ownership - TCO)",
        titleEn: "Total Cost of Ownership (TCO) & CAPEX Analysis",
        standardClause: "ISO 55001 Clause 6.1 & 8.1",
        domain: "إدارة دورة الحياة والتخطيط الرأسمالي (CAPEX/OPEX)",
        subDomain: "التكلفة الرأسمالية",
        description: "تقدير التكاليف الشاملة للأصل تشمل: الشراء، التركيب، الصيانة، التراخيص، الطاقة، وتكلفة التخلص بنهاية العمر التشغيلي.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التخطيط والاستحواذ (Acquisition)",
        requiredEvidence: ["دراسة الجدوى وحسابات TCO للأصول الكبرى", "عروض الموردين مقارنة بتكلفة دورة الحياة", "اعتماد لجنة المشتريات الرأسمالية"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "إلزام مدراء المشاريع بإرفاق نموذج TCO الموحد مع كل طلب شراء رأسمالي يتجاوز 500 ألف ريال.",
        responsibleRole: "مدير المشتريات الرأسمالية والمحلل المالي",
        slaDays: 20
      },
      {
        id: "ASM-07",
        code: "ISO-55001-PM-07",
        title: "تطبيق خطة الصيانة الوقائية والتنبؤية المجدولة (Predictive Maintenance)",
        titleEn: "Preventive & Predictive Maintenance Planning",
        standardClause: "ISO 55001 Clause 8.1 & 8.2",
        domain: "التشغيل والصيانة الوقائية والموثوقية (RCM)",
        subDomain: "الصيانة والموثوقية",
        description: "جدولة عمليات الفحص الدوري والمعايرة وتغيير الأجزاء الاستهلاكية بناءً على ساعات التشغيل وقراءات الحساسات لتجنب الأعطال المفاجئة.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "بنية تحتية ومرافق (Facilities & Infra)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["جدول الصيانة الوقائية السنوي المعتمد", "أوامر العمل المنفذة وسجلات الفحص الفني", "تقارير الصيانة من الموردين المعتمدين"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "توسيع تغطية أنظمة المراقبة التنبؤية (IoT) لتشمل كافة وحدات الطاقة ومراكز البيانات.",
        responsibleRole: "مدير الصيانة والتشغيل",
        slaDays: 30
      },
      {
        id: "ASM-08",
        code: "ISO-55001-KPI-08",
        title: "قياس مؤشرات الاعتمادية وجاهزية الأصول (MTBF & MTTR)",
        titleEn: "Asset Reliability & Uptime Metrics (MTBF / MTTR)",
        standardClause: "ISO 55001 Clause 9.1",
        domain: "التشغيل والصيانة الوقائية والموثوقية (RCM)",
        subDomain: "مؤشرات الأداء",
        description: "متابعة المتوسط الزمني بين الأعطال (MTBF) والمتوسط الزمني للإصلاح (MTTR) وضمان تحقيق نسبة جاهزية لا تقل عن 99.5%.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["لوحة مؤشرات الجاهزية ومعدلات الأعطال", "تقارير زمن الاستجابة للإصلاحات الطارئة", "سجل تحليل أسباب الأعطال الجذرية RCA"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة تقارير MTTR شهرياً وتحديث خطط الدعم الفني مع الموردين ذوي الاستجابة البطيئة.",
        responsibleRole: "مهندس موثوقية الأصول",
        slaDays: 15
      },
      {
        id: "ASM-09",
        code: "ISO-55001-DEP-09",
        title: "حساب الإهلاك المحاسبي واختبارات الاضمحلال (Depreciation & Impairment)",
        titleEn: "Asset Depreciation Policy & Impairment Testing",
        standardClause: "ISO 55001 Clause 6.2 & 9.1",
        domain: "تقييم المخاطر وتثمين الأصول والإهلاك المحاسبي",
        subDomain: "الإهلاك والتثمين",
        description: "تطبيق نسب الإهلاك المعتمدة وفق طبيعة كل أصل وإجراء اختبارات الاضمحلال السنوية لبيان القيمة العادلة والدفترية بدقة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["جدول نسب وفترات الإهلاك المحاسبي المعتمد", "تقرير اختبارات الاضمحلال السنوي للأصول", "محضر اعتماد القوائم المالية من المراجع الخارجي"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تعديل العمر الإنتاجي للأصول التقنية التي خضعت للتحديث والترقية المعتمدة.",
        responsibleRole: "مدير الإدارة المالية",
        slaDays: 30
      },
      {
        id: "ASM-10",
        code: "ISO-55001-DIS-10",
        title: "إجراءات التخريد والتخلص الآمن والبيع بالمزاد للأصول المستهلكة",
        titleEn: "Asset Decommissioning, Secure Disposal & Auction Policy",
        standardClause: "ISO 55001 Clause 8.3",
        domain: "إدارة دورة الحياة والتخطيط الرأسمالي (CAPEX/OPEX)",
        subDomain: "التخريد والتخلص",
        description: "حوكمة لجان التخريد، ومسح وسائط التخزين الرقمية، وتنظيم المزادات الرسمية وتوثيق شطب الأصل من السجلات المالية والفنية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التخريد والإتلاف الآمن (Decommission & Disposal)",
        requiredEvidence: ["محاضر لجنة التخريد والشطب المعتمدة", "شهادات مسح وإتلاف وسائط التخزين الرقمية", "إيصالات وإيرادات البيع في المزاد الرسمي"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "استكمال توثيق شهادات التخلص البيئي المعتمد للنفايات الإلكترونية لكافة الحواسيب القديمة.",
        responsibleRole: "رئيس لجنة التخريد والتخلص من الأصول",
        slaDays: 25
      },
      {
        id: "ASM-11",
        code: "ISO-55001-AUD-11",
        title: "تنفيذ الجرد الفعلي السنوي للأصول ومطابقة العهد الفردية",
        titleEn: "Annual Physical Asset Inventory Audit & Custody Verification",
        standardClause: "ISO 55001 Clause 9.2",
        domain: "التدقيق ومؤشرات الأداء والتحسين المستمر",
        subDomain: "الجرد والتدقيق",
        description: "تشكيل لجان جرد مستقلة لمطابقة الأصول الفعلية في الميدان مع السجلات ومساءلة حاملي العهد عن أي مفقودات أو تلفيات.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["تقرير الجرد السنوي الشامل للأصول بختم اللجنة", "سجل تواقيع وإقرارات العهد الفردية للموظفين", "تقرير تسوية الفروقات بين السجلات والميدان"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "أتمتة عملية إخلاء الطرف والعهد عبر نظام الخدمة الذاتية ERP.",
        responsibleRole: "لجنة الجرد السنوي والمراجعة الداخلية",
        slaDays: 30
      },
      {
        id: "ASM-12",
        code: "ISO-55001-CIP-12",
        title: "المراجعة الإدارية السنوية والتحسين المستمر لكفاءة الأصول",
        titleEn: "AMS Management Review & Continuous Improvement",
        standardClause: "ISO 55001 Clause 9.3 & 10.1",
        domain: "التدقيق ومؤشرات الأداء والتحسين المستمر",
        subDomain: "التحسين المستمر",
        description: "عقد اجتماع المراجعة الإدارية السنوي مع القيادة العليا لتقييم أداء نظام AMS ومتابعة خطط المعالجة التصحيحية CAPA.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["محضر اجتماع المراجعة الإدارية السنوي", "تقرير أداء الأصول ومؤشرات ROA المرفوع للمجلس", "سجل خطط التحسين المستمر والتوصيات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تنفيذ كافة توصيات التحسين المقرة في اجتماع المراجعة الإدارية خلال المهل المحددة.",
        responsibleRole: "الرئيس التنفيذي ومدير إدارة الأصول",
        slaDays: 45
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: التأسيس وبناء الخطة الاستراتيجية SAMP (الشهران 1-2)",
        title: "صياغة الحوكمة واعتماد سياسة وإستراتيجية الأصول",
        tasks: [
          "تحديد نطاق وسياق الأصول المؤسسية الخاضعة لنظام ISO 55001",
          "صياغة واعتماد الخطة الاستراتيجية لإدارة الأصول (SAMP) وسياسة الأصول",
          "تحديث مصفوفة تفويض الصلاحيات الرأسمالية DoA للاستحواذ والشراء",
          "تشكيل فريق عمل إدارة الأصول وتعيين مسؤولي العهد والمستودعات"
        ]
      },
      {
        phase: "المرحلة الثانية: الجرد الرقمي والترميز والتكامل المحاسبي (الأشهر 3-4)",
        title: "التوسيم الذكي والتكامل بين السجل الفني والـ ERP",
        tasks: [
          "تثبيت ملصقات الباركود والـ RFID المقاومة للتلف وتوسيم كافة الأصول",
          "بناء وتحديث سجل الأصول الشامل وربط كل أصل بمركزه المالي ومسؤوله",
          "الربط الرقمي الآلي بين سجل الأصول الفني وقواعد بيانات المحاسبة ERP",
          "حساب تكلفة الملكية الكلية TCO للأصول الحرجة والمشتريات الرأسمالية"
        ]
      },
      {
        phase: "المرحلة الثالثة: برامج الصيانة والموثوقية والإهلاك (الأشهر 5-7)",
        title: "تفعيل الصيانة الوقائية والتنبؤية واحتساب الإهلاك",
        tasks: [
          "تطبيق خطط الصيانة الوقائية والتنبؤية المجدولة ومراقبة مؤشرات MTBF/MTTR",
          "إعداد جداول ونسب الإهلاك المحاسبي وتطبيق اختبارات الاضمحلال السنوية",
          "اعتماد سياسة تخريد وشطب الأصول المستهلكة وإجراءات الإتلاف الآمن",
          "تدريب مدراء الأصول وفرق الصيانة على معايير الجودة والموثوقية"
        ]
      },
      {
        phase: "المرحلة الرابعة: الجرد الميداني والتدقيق والاعتماد (الأشهر 8-12)",
        title: "الجرد الفعلي المستقل واستيفاء شهادة المطابقة ISO 55001",
        tasks: [
          "تنفيذ الجرد الميداني الفعلي الشامل وتوثيق إقرارات العهد ومطابقة الفروقات",
          "إجراء التدقيق الداخلي لنظام إدارة الأصول ورصد حالات عدم المطابقة",
          "عقد اجتماع المراجعة الإدارية السنوي ورفع تقرير العائد على الأصول للمجلس",
          "استكمال متطلبات التدقيق الخارجي والاعتماد الرسمي لشهادة ISO 55001:2024"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "policy",
        title: "الدليل التنظيمي وسياسة نظام إدارة الأصول المعتمد (ISO 55001 Asset Management Manual)",
        extension: "docx",
        filename: "ISO_55001_Asset_Management_System_Manual.docx",
        description: "الدليل المؤسسي الشامل لسياسات وإجراءات وحوكمة الأصول المعتمد وفق ISO 55001:2024."
      },
      {
        type: "matrix",
        title: "الخطة الاستراتيجية لإدارة الأصول ومصفوفة دورة الحياة (SAMP & Lifecycle Matrix)",
        extension: "xlsx",
        filename: "ISO_55001_Strategic_Asset_Management_Plan_SAMP.xlsx",
        description: "أداة النمذجة والحساب المتكاملة للأهداف الاستراتيجية، ومصفوفة دورة حياة الأصول وحسابات TCO."
      },
      {
        type: "register",
        title: "سجل حصر الأصول وجدول الصيانة والموثوقية (Asset Register & Maintenance Schedule)",
        extension: "xlsx",
        filename: "ISO_55001_Asset_Inventory_And_Maintenance_Register.xlsx",
        description: "سجل جرد وتوسيم الأصول، وجداول الصيانة الوقائية والتنبؤية ومؤشرات MTBF و MTTR والإهلاك."
      },
      {
        type: "report",
        title: "تقرير التدقيق الميداني السنوي ومراجعة الأداء الرأسمالي (Asset Audit & Performance Report)",
        extension: "docx",
        filename: "ISO_55001_Annual_Asset_Audit_And_Review_Report.docx",
        description: "التقرير التنفيذي لنتائج الجرد الفعلي ومطابقة العهد وتسوية الفروقات وتوصيات التحسين المستمر."
      }
    ]
  },

  // ==========================================
  // 2. ISO 20000 ITSM TOOLKIT — إدارة خدمات تقنية المعلومات
  // ==========================================
  {
    id: "ISO-20000-ITSM-DETAIL",
    code: "ISO/IEC 20000-1:2018",
    nameArabic: "ISO 20000 ITSM Toolkit (نظام إدارة خدمات تقنية المعلومات)",
    nameEnglish: "ISO/IEC 20000-1 IT Service Management System (SMS) Toolkit",
    authority: "المنظمة الدولية للتقييس (ISO) ومعهد ITIL - متوافق مع ضوابط هيئة الحكومة الرقمية (DGA) والبنك المركزي (SAMA)",
    version: "المواصفة الدولية ISO/IEC 20000-1:2018 وممارسات ITIL 4",
    scope: "تصميم، وانتقال، وتقديم، وتحسين خدمات تقنية المعلومات وضمان الالتزام باتفاقيات مستوى الخدمة SLAs",
    domainsCount: 6,
    subControlsCount: 38,
    summary: "الحقيبة التنفيذية المتكاملة لتطبيق وتدقيق نظام إدارة خدمات تقنية المعلومات (ITSM) وفق معيار ISO/IEC 20000-1 وإطار ITIL 4. تغطي إدارة اتفاقيات مستوى الخدمة (SLA/OLA)، كتالوج الخدمات الرقمية، إدارة الحوادث والمشكلات والأعطال الطارئة، حوكمة التغييرات البرمجية والتشغيلية (CAB)، وإدارة التكوين وقواعد البيانات CMDB لضمان تقديم خدمات رقمية عالية الجودة والاعتمادية.",
    keyPillars: [
      {
        title: "سياق المنظمة وحوكمة الخدمات (Service Governance)",
        description: "سياسة إدارة الخدمات ومواءمة أهداف تقنية المعلومات مع استراتيجية الأعمال وتفويض الصلاحيات.",
        controlsCount: 6
      },
      {
        title: "إدارة علاقات الأعمال والاتفاقيات (SLA & OLA)",
        description: "كتالوج الخدمات الرقمية، وصياغة اتفاقيات مستوى الخدمة SLA والاتفاقيات التشغيلية البينية OLA.",
        controlsCount: 6
      },
      {
        title: "تصميم وبناء وانتقال الخدمات والتغيير (Change & Release)",
        description: "حوكمة طلبات التغيير التقني (RFC)، ولجنة اعتماد التغييرات CAB، وإدارة الإصدارات والبيئات.",
        controlsCount: 7
      },
      {
        title: "إدارة الحوادث والمشكلات والطلبات (Incident & Problem)",
        description: "مكتب المساعدة الموحد Service Desk، وتصنيف الحوادث، وتحليل الجذور المسببة للأعطال RCA.",
        controlsCount: 7
      },
      {
        title: "إدارة التكوين والأصول الخدمية وقاعدة بيانات CMDB",
        description: "بناء وتحديث شجرة العلاقات بين عناصر التكوين CI، وإدارة المعرفة KEDB واستمرارية الخدمات.",
        controlsCount: 6
      },
      {
        title: "قياس جودة الخدمات والتدقيق والتحسين المستمر (CSI)",
        description: "مؤشرات أداء الخدمات ومعدل رضا المستفيدين CSAT، والتدقيق الداخلي واستيفاء شهادة ISO 20000.",
        controlsCount: 6
      }
    ],
    subControls: [
      {
        id: "ITSM-01",
        code: "ISO-20000-POL-01",
        title: "اعتماد سياسة نظام إدارة خدمات تقنية المعلومات (SMS Policy)",
        titleEn: "IT Service Management System (SMS) Policy Approval",
        standardClause: "ISO 20000-1 Clause 5.2",
        domain: "سياق المنظمة وحوكمة الخدمات (Service Governance)",
        subDomain: "السياسات والقيادة",
        description: "صياغة واعتماد سياسة ITSM وتحديد التزام الإدارة العليا بتوفير الموارد ومراقبة جودة الخدمات الرقمية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["سياسة إدارة خدمات تقنية المعلومات المعتمدة", "ميثاق حوكمة تقنية المعلومات", "محضر اجتماع لجنة التوجيه التقني"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة السياسة سنوياً لضمان مواكبتها لأحدث التحولات السحابية والذكاء الاصطناعي.",
        responsibleRole: "مدير تقنية المعلومات (CIO) / مدير ITSM",
        slaDays: 30
      },
      {
        id: "ITSM-02",
        code: "ISO-20000-CAT-02",
        title: "بناء واعتماد كتالوج الخدمات الرقمية الموحد (Service Catalogue)",
        titleEn: "Digital Service Catalogue Definition & Publication",
        standardClause: "ISO 20000-1 Clause 8.2.4",
        domain: "إدارة علاقات الأعمال والاتفاقيات (SLA & OLA)",
        subDomain: "كتالوج الخدمات",
        description: "توثيق ونشر كافة الخدمات التقنية المقدمة للمستفيدين الداخليين والخارجيين وتوضيح الشروط والمسؤوليات وأزمنة الاستجابة.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["كتالوج الخدمات الرقمية المنشور عبر بوابة الخدمة الذاتية", "قائمة الخدمات المعتمدة مع وصف كل خدمة", "دليل إجراءات طلب الخدمات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "إضافة الخدمات السحابية والأنظمة المستحدثة للكتالوج فور تدشينها.",
        responsibleRole: "مدير محفظة الخدمات الرقمية",
        slaDays: 20
      },
      {
        id: "ITSM-03",
        code: "ISO-20000-SLA-03",
        title: "صياغة ومراقبة اتفاقيات مستوى الخدمة (SLA & OLA Management)",
        titleEn: "Service Level Agreement (SLA) & OLA Governance",
        standardClause: "ISO 20000-1 Clause 8.2.5",
        domain: "إدارة علاقات الأعمال والاتفاقيات (SLA & OLA)",
        subDomain: "اتفاقيات مستوى الخدمة",
        description: "تحديد مستهدفات زمن الاستجابة والحل لكل فئة خدمة ومتابعة الالتزام بها شهرياً مع فرض تقارير الانحراف.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["اتفاقيات SLA المعتمدة مع إدارات الأعمال والمستفيدين", "الاتفاقيات التشغيلية البينية OLA مع الفرق المساندة", "تقارير الالتزام بمستويات الخدمة الشهرية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "مراجعة بنود SLA سنوياً وتعديل الأهداف بما يتناسب مع تطور قدرات البنية التحتية.",
        responsibleRole: "مسؤول إدارة مستويات الخدمة (Service Level Manager)",
        slaDays: 30
      },
      {
        id: "ITSM-04",
        code: "ISO-20000-INC-04",
        title: "حوكمة إدارة الحوادث ومكتب المساعدة الموحد (Incident Management)",
        titleEn: "Incident Management & 24/7 Service Desk Operations",
        standardClause: "ISO 20000-1 Clause 8.6.1",
        domain: "إدارة الحوادث والمشكلات والطلبات (Incident & Problem)",
        subDomain: "إدارة الحوادث",
        description: "تصنيف الحوادث التقنية وفق الأولوية والأثر (P1 إلى P4)، وتفعيل مسارات التصعيد الآلي والحل ضمن المدد المحددة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["دليل إجراءات إدارة الحوادث وتصنيف الأولويات", "سجل التذاكر المغلقة ومعدلات الالتزام بأزمنة الحل", "مصفوفة مسارات التصعيد في الطوارئ التقنية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تفعيل قنوات الذكاء الاصطناعي والمحادثة الذكية للحل الآلي للحوادث المتكررة من المستوى الأول.",
        responsibleRole: "مدير مكتب مساعدة تقنية المعلومات (Service Desk Lead)",
        slaDays: 15
      },
      {
        id: "ITSM-05",
        code: "ISO-20000-PRB-05",
        title: "تحليل المشكلات والأسباب الجذرية (Problem Management & RCA)",
        titleEn: "Problem Management & Root Cause Analysis (RCA)",
        standardClause: "ISO 20000-1 Clause 8.6.2",
        domain: "إدارة الحوادث والمشكلات والطلبات (Incident & Problem)",
        subDomain: "إدارة المشكلات",
        description: "التحقيق في الحوادث المتكررة لتحديد العيوب الهيكلية، وتوثيق الحلول المؤقتة (Workarounds) في قاعدة الأخطاء المعروفة KEDB.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول بيانات ومعلومات (Data & IP)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["تقارير تحليل الأسباب الجذرية RCA للحوادث الكبرى", "سجل الأخطاء المعروفة KEDB المحدث", "سجل خطط المعالجة الدائمة للمشكلات التقنية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "ربط إغلاق المشكلات التقنية الحرجة بتحديث وثائق التكوين والتطوير فورياً.",
        responsibleRole: "مسؤول إدارة المشكلات التقنية (Problem Manager)",
        slaDays: 20
      },
      {
        id: "ITSM-06",
        code: "ISO-20000-CHG-06",
        title: "حوكمة التغييرات التقنية ولجنة الاعتماد (Change Management & CAB)",
        titleEn: "Change Management Governance & CAB Approval Board",
        standardClause: "ISO 20000-1 Clause 8.5.1",
        domain: "تصميم وبناء وانتقال الخدمات والتغيير (Change & Release)",
        subDomain: "إدارة التغيير",
        description: "إلزام كافة التعديلات البرمجية والبنية التحتية بالمرور عبر طلب التغيير RFC وتقييم المخاطر واعتماد لجنة CAB وخطة التراجع Rollback.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "برمجيات وتراخيص (Software & SaaS)",
        lifecycleStage: "الترقية والتجديد (Upgrade & Refresh)",
        requiredEvidence: ["محاضر اجتماعات لجنة اعتماد التغييرات CAB", "سجل طلبات التغيير RFC وخطط التراجع المرفقة", "تقرير قياس نسبة نجاح التغييرات المنفذة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "منع تنفيذ أي تغيير طارئ دون الحصول على الموافقة الاستثنائية الإلكترونية الموثقة.",
        responsibleRole: "مدير إدارة التغييرات التقنية (Change Manager)",
        slaDays: 10
      },
      {
        id: "ITSM-07",
        code: "ISO-20000-CMDB-07",
        title: "بناء وتحديث قاعدة بيانات إدارة التكوين (CMDB Architecture)",
        titleEn: "Configuration Management Database (CMDB) & CI Tracking",
        standardClause: "ISO 20000-1 Clause 8.5.2",
        domain: "إدارة التكوين والأصول الخدمية وقاعدة بيانات CMDB",
        subDomain: "إدارة التكوين",
        description: "رسم خريطة الاعتماديات والعلاقات بين عناصر التكوين (CIs) مثل الخوادم، والتطبيقات، وقواعد البيانات لتقييم أثر أي عطل أو تغيير.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["مخطط شجرة عناصر التكوين والاعتماديات في CMDB", "سجل عمليات تدقيق صحة واكتمال بيانات CIs", "تقارير الاكتشاف التلقائي للشبكة والأنظمة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تفعيل أدوات الاكتشاف التلقائي (Automated Discovery) لمزامنة CMDB أسبوعياً.",
        responsibleRole: "مسؤول إدارة التكوين (Configuration Manager)",
        slaDays: 30
      },
      {
        id: "ITSM-08",
        code: "ISO-20000-REL-08",
        title: "إدارة الإصدارات والنشر والبيئات الرقمية (Release & Deployment)",
        titleEn: "Release & Deployment Management in Secure Environments",
        standardClause: "ISO 20000-1 Clause 8.5.3",
        domain: "تصميم وبناء وانتقال الخدمات والتغيير (Change & Release)",
        subDomain: "إدارة الإصدارات",
        description: "فصل بيئات التطوير والاختبار عن بيئة الإنتاج المباشرة (Dev/Test/Prod) وتنفيذ خطط النشر المعتمدة دون انقطاع الخدمات.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "برمجيات وتراخيص (Software & SaaS)",
        lifecycleStage: "الترقية والتجديد (Upgrade & Refresh)",
        requiredEvidence: ["سجل الإصدارات المعتمدة وخطة النشر Deployment Plan", "محاضر اختبارات القبول للمستفيدين UAT", "شهادات الفحص الأمني للكود المصدري قبل الإطلاق"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "أتمتة أنابيب النشر CI/CD وتفعيل الفحص الأمني التلقائي أثناء البناء.",
        responsibleRole: "مدير هندسة البرمجيات والنشر (DevOps Lead)",
        slaDays: 15
      },
      {
        id: "ITSM-09",
        code: "ISO-20000-CAP-09",
        title: "إدارة السعة والأداء للبنية التحتية والشبكات (Capacity & Performance)",
        titleEn: "Capacity Planning & System Performance Management",
        standardClause: "ISO 20000-1 Clause 8.4.1",
        domain: "سياق المنظمة وحوكمة الخدمات (Service Governance)",
        subDomain: "إدارة السعة",
        description: "التنبؤ بمتطلبات التوسع في المعالجة والتخزين والشبكات وتفادي الاختناقات ومراقبة مؤشرات استهلاك الموارد السحابية والمحلية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["خطة إدارة السعة السنوية المعتمدة Capacity Plan", "تقارير مراقبة استهلاك الخوادم والشبكات وقواعد البيانات", "تنبؤات النمو في حجم البيانات والمعاملات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "ترقية الخوادم والموارد السحابية قبل وصول نسبة الاستهلاك إلى 80% من الطاقة القصوى.",
        responsibleRole: "مدير البنية التحتية والعمليات السحابية",
        slaDays: 20
      },
      {
        id: "ITSM-10",
        code: "ISO-20000-CSAT-10",
        title: "قياس رضا المستفيدين واستطلاعات جودة الخدمات (CSAT Surveys)",
        titleEn: "Customer Satisfaction (CSAT) Measurement & Analysis",
        standardClause: "ISO 20000-1 Clause 9.1.2",
        domain: "قياس جودة الخدمات والتدقيق والتحسين المستمر (CSI)",
        subDomain: "رضا المستفيدين",
        description: "إرسال استبيانات رضا دورية وتلقائية بعد إغلاق كل تذكرة دعم وقياس المؤشر الإجمالي لرضا المستفيدين مع استهداف 90%+.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["تقارير مؤشر رضا المستفيدين الشهري CSAT", "تحليل ملاحظات وشكاوى المستخدمين وخطط معالجتها", "سجل التكريم للموظفين وفرق الدعم المتميزة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "التواصل المباشر مع أي مستفيد يبدي تقييماً أقل من 3 نجوم لحل مشكلته خلال 24 ساعة.",
        responsibleRole: "مسؤول تجربة المستفيد الرقمي (CX Lead)",
        slaDays: 10
      },
      {
        id: "ITSM-11",
        code: "ISO-20000-AUD-11",
        title: "تنفيذ التدقيق الداخلي الشامل لنظام إدارة الخدمات (ITSM Internal Audit)",
        titleEn: "Internal Audit for Service Management System (SMS)",
        standardClause: "ISO 20000-1 Clause 9.2",
        domain: "قياس جودة الخدمات والتدقيق والتحسين المستمر (CSI)",
        subDomain: "التدقيق والمطابقة",
        description: "تنفيذ تدقيق دوري مستقل للتأكد من التزام كافة الفرق بإجراءات ISO 20000 وتوثيق خطط العمل التصحيحية CAPA.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["تقرير التدقيق الداخلي لنظام ISO 20000", "سجل رصد حالات عدم المطابقة والفرص التحسينية", "خطة الإجراءات التصحيحية المعتمدة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "إغلاق كافة الملاحظات الرقابية قبل موعد التدقيق الخارجي بـ 30 يوماً على الأقل.",
        responsibleRole: "مدير الجودة والتدقيق الداخلي",
        slaDays: 30
      },
      {
        id: "ITSM-12",
        code: "ISO-20000-CSI-12",
        title: "خطة التحسين المستمر للخدمات ومراجعة الإدارة العليا (CSI Register)",
        titleEn: "Continual Service Improvement (CSI) & Management Review",
        standardClause: "ISO 20000-1 Clause 9.3 & 10.1",
        domain: "قياس جودة الخدمات والتدقيق والتحسين المستمر (CSI)",
        subDomain: "التحسين المستمر",
        description: "تسجيل مبادرات التطوير والابتكار في سجل CSI وعقد اجتماع المراجعة الإدارية السنوي لعرض أداء الخدمات وربحيتها وكفاءتها.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["سجل مبادرات التحسين المستمر CSI Register المحدث", "محضر اجتماع المراجعة الإدارية السنوي مع الإدارة التنفيذية", "مخرجات تقييم الأثر المالي والتشغيلي للمبادرات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تخصيص ميزانية سنوية لدعم مبادرات التحسين والأتمتة المعتمدة في سجل CSI.",
        responsibleRole: "مدير تقنية المعلومات ولجنة التحسين",
        slaDays: 45
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حوكمة الخدمات وبناء الكتالوج (الشهران 1-2)",
        title: "صياغة السياسات وبناء كتالوج الخدمات الرقمية الموحد",
        tasks: [
          "اعتماد سياسة نظام إدارة خدمات تقنية المعلومات ISO 20000 وتشكيل الفريق",
          "جرد وتوثيق كافة الخدمات الرقمية المقدمة وبناء كتالوج الخدمات Service Catalogue",
          "تحديد وتوثيق اتفاقيات مستوى الخدمة (SLAs) والاتفاقيات البينية (OLAs)",
          "تدشين بوابة الخدمة الذاتية الموحدة للمستفيدين الداخليين والخارجيين"
        ]
      },
      {
        phase: "المرحلة الثانية: تفعيل مكتب المساعدة وإدارة التغييرات و CMDB (الأشهر 3-5)",
        title: "تشغيل مسارات الحوادث والتغييرات وقواعد التكوين",
        tasks: [
          "تفعيل عمليات إدارة الحوادث والطلبات وتطبيق مصفوفة التصعيد في الطوارئ",
          "تشكيل وتفعيل لجنة اعتماد التغييرات التقنية CAB وحوكمة طلبات RFC",
          "بناء وتعبئة قاعدة بيانات التكوين CMDB ورسم شبكة الاعتماديات CIs",
          "تفعيل قاعدة المعرفة والأخطاء المعروفة KEDB لدعم وتسريع حل التذاكر"
        ]
      },
      {
        phase: "المرحلة الثالثة: إدارة المشكلات والسعة ورضا المستفيدين (الأشهر 6-8)",
        title: "تحليل الأسباب الجذرية ومراقبة السعة وقياس CSAT",
        tasks: [
          "تطبيق إجراءات تحليل الأسباب الجذرية RCA للحوادث الكبرى والمشكلات",
          "إعداد خطة إدارة السعة ومراقبة استهلاك الخوادم والشبكات السحابية",
          "إطلاق استبيانات قياس رضا المستفيدين CSAT وتحليل نتائج التقييمات دورياً",
          "مراجعة دورية للأداء مع مزودي الخدمات السحابية وموردي التعهيد الخارجي"
        ]
      },
      {
        phase: "المرحلة الرابعة: التدقيق الشامل والاعتماد والتحسين (الأشهر 9-12)",
        title: "التدقيق الداخلي واستيفاء متطلبات شهادة ISO 20000",
        tasks: [
          "تنفيذ التدقيق الداخلي الشامل لنظام SMS ورصد فرص التحسين",
          "عقد اجتماع المراجعة الإدارية السنوي واعتماد سجل مبادرات CSI",
          "معالجة كافة الملاحظات واستيفاء متطلبات الفحص المستقل",
          "اجتياز التدقيق الخارجي بنجاح ونيل شهادة الاعتماد ISO/IEC 20000-1"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "policy",
        title: "الدليل المؤسسي لسياسات وإجراءات إدارة خدمات تقنية المعلومات (ISO 20000 ITSM Manual)",
        extension: "docx",
        filename: "ISO_20000_IT_Service_Management_System_Manual.docx",
        description: "الدليل التنفيذي الشامل لسياسات ومسارات تقديم ودعم الخدمات التقنية المعتمد وفق ISO 20000-1."
      },
      {
        type: "matrix",
        title: "مصفوفة اتفاقيات مستوى الخدمة وكتالوج الخدمات الرقمية (SLA/OLA & Service Catalogue)",
        extension: "xlsx",
        filename: "ISO_20000_SLA_OLA_And_Service_Catalogue_Matrix.xlsx",
        description: "أداة النمذجة والحساب المتكاملة لكتالوج الخدمات، وأزمنة الاستجابة والحل، واتفاقيات SLA و OLA."
      },
      {
        type: "register",
        title: "سجل إدارة التغييرات وقاعدة بيانات التكوين والاعتماديات (CAB & CMDB Register)",
        extension: "xlsx",
        filename: "ISO_20000_Change_Management_And_CMDB_Register.xlsx",
        description: "سجل حصر وتتبع طلبات التغيير RFC، وقاعدة عناصر التكوين CI، وشبكة الاعتماديات التقنية."
      },
      {
        type: "report",
        title: "تقرير جودة الخدمات التقنية ورضا المستفيدين ومبادرات التحسين (ITSM Quality & CSAT Report)",
        extension: "docx",
        filename: "ISO_20000_Service_Quality_And_CSAT_Review_Report.docx",
        description: "التقرير التنفيذي لنتائج مؤشرات الأداء، واستطلاعات رضا المستفيدين، وسجل مبادرات التحسين المستمر CSI."
      }
    ]
  },

  // ==========================================
  // 3. ASSET INVENTORY REGISTER — سجل جرد الأصول
  // ==========================================
  {
    id: "ASSET-INVENTORY-REGISTER-DETAIL",
    code: "AIR-CMDB-2026",
    nameArabic: "Asset Inventory Register (سجل وحقيبة جرد وتصنيف الأصول الشامل)",
    nameEnglish: "Comprehensive Enterprise Asset Inventory, Valuation & Classification Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA) + هيئة كفاءة الإنفاق + معايير المحاسبة الدولية IPSAS/IFRS",
    version: "الإصدار الوطني الموحد لحصر وتثمين وتصنيف الأصول 2026",
    scope: "الحصر الرقمي والميداني للأصول الثابتة، والبرمجيات والتراخيص، والخوادم، والبيانات الحساسة، والتوسيم الذكي",
    domainsCount: 6,
    subControlsCount: 36,
    summary: "الحقيبة التنفيذية المتخصصة في بناء وتشغيل وتحديث سجل جرد الأصول الشامل (Comprehensive Asset Inventory & CMDB) وفق متطلبات الأمن السيبراني NCA والضوابط المحاسبية وإدارة سلاسل الإمداد. تغطي حصر الأصول الثابتة، وتراخيص البرمجيات (SAM)، وخوادم السحابة، وتصنيف سرية البيانات، وتحديد الملكية الرقمية والإهلاك، وآليات التخلص الآمن والتخريد المعتمد.",
    keyPillars: [
      {
        title: "حصر وتصنيف الأصول الثابتة والتقنية",
        description: "سجل حصر الأجهزة، والخوادم، والشبكات، والمعدات، وتحديد الموقع والمستخدم والمسؤول المباشر.",
        controlsCount: 6
      },
      {
        title: "إدارة تراخيص البرمجيات والأنظمة (SAM)",
        description: "حصر التراخيص السحابية والمكتبية، ومطابقة الاستخدام الفعلي لتفادي الغرامات وتكاليف الفائض.",
        controlsCount: 6
      },
      {
        title: "جرد وتصنيف أصول البيانات والمعلومات الحساسة",
        description: "تصنيف الأصول وفق مستويات الحساسية الوطنية (سري للغاية، سري، خاص، عام) وموقع تخزينها.",
        controlsCount: 6
      },
      {
        title: "قاعدة بيانات التكوين والشبكات (CMDB & Topology)",
        description: "خريطة الأصول الشبكية الافتراضية والسحابية، وعلاقات الاعتمادية والخدمات الرقمية المرتبطة.",
        controlsCount: 6
      },
      {
        title: "تثمين الأصول والإهلاك والمطابقة الدفترية",
        description: "تحديد القيمة الدفترية، وتاريخ الشراء، ونسب الإهلاك، وتسوية الفروقات مع القيود المالية.",
        controlsCount: 6
      },
      {
        title: "أمن الأصول والتخريد والإتلاف الآمن للبيانات",
        description: "حماية الأصول من السرقة والتلف، وإجراءات المسح العسكري للبيانات قبل التخريد والبيع.",
        controlsCount: 6
      }
    ],
    subControls: [
      {
        id: "AIR-01",
        code: "AIR-HW-01",
        title: "حصر وتوثيق الأصول التقنية والمادية وأرقام السيريال الموحدة",
        titleEn: "Hardware & Physical Asset Inventory & Serial Tagging",
        standardClause: "NCA ECC-1:2018 (3-1) & ISO 55001",
        domain: "حصر وتصنيف الأصول الثابتة والتقنية",
        subDomain: "جرد العتاد",
        description: "توثيق كافة الأجهزة والمعدات والخوادم وأجهزة المستخدمين مع تسجيل الرقم التسلسلي ورقم الباركود ومكان التواجد.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل جرد الأجهزة والمعدات الشامل المحدث", "قوائم مطابقة الأرقام التسلسلية من الموردين", "تقارير الفحص الميداني للأجهزة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث سجل العتاد تلقائياً عند تسليم أي جهاز جديد للموظف خلال 24 ساعة.",
        responsibleRole: "مسؤول جرد الأصول التقنية",
        slaDays: 15
      },
      {
        id: "AIR-02",
        code: "AIR-SAM-02",
        title: "إدارة ومطابقة تراخيص البرمجيات والاشتراكات السحابية (SAM)",
        titleEn: "Software Asset Management (SAM) & License Compliance",
        standardClause: "ISO 19770-1 & NCA ECC",
        domain: "إدارة تراخيص البرمجيات والأنظمة (SAM)",
        subDomain: "تراخيص البرمجيات",
        description: "حصر تراخيص البرامج المثبتة واشتراكات SaaS ومطابقتها مع عدد المستخدمين الفعليين لمنع الاستخدام غير المرخص وتقليل الهدر المالي.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "برمجيات وتراخيص (Software & SaaS)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["سجل جرد التراخيص والبرمجيات المعتمدة", "تقارير مطابقة التراخيص من أدوات الاكتشاف الآلي", "عقود وفواتير تجديد التراخيص السنوية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "إلغاء التراخيص الفائضة غير المستخدمة قبل مواعيد التجديد السنوية بـ 60 يوماً.",
        responsibleRole: "مدير تراخيص البرمجيات والتعاقدات",
        slaDays: 30
      },
      {
        id: "AIR-03",
        code: "AIR-DATA-03",
        title: "جرد وتصنيف أصول البيانات والأنظمة الحساسة وفق معايير سدايا",
        titleEn: "Data Asset Inventory & National Sensitivity Classification",
        standardClause: "NDMO & PDPL Standards",
        domain: "جرد وتصنيف أصول البيانات والمعلومات الحساسة",
        subDomain: "تصنيف البيانات",
        description: "حصر قواعد البيانات وخوادم الملفات وتصنيفها وفق مستويات الحساسية الوطنية وتحديد المسؤولية وضوابط الحماية المطبقة.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول بيانات ومعلومات (Data & IP)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل أصول البيانات والأنظمة المصنفة", "مصفوفة تصنيف حساسية البيانات المعتمدة", "سجل مالكي الأصول والبيانات Data Owners"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة تصنيف مجموعات البيانات الجديدة قبل إتاحتها في بيئة الإنتاج.",
        responsibleRole: "مسؤول حوكمة البيانات والخصوصية",
        slaDays: 20
      },
      {
        id: "AIR-04",
        code: "AIR-CMDB-04",
        title: "ربط الأصول التقنية بقاعدة التكوين وخريطة الشبكة (CMDB Mapping)",
        titleEn: "CMDB Topological Mapping & Network Asset Association",
        standardClause: "ISO 20000 Clause 8.5.2 & NCA",
        domain: "قاعدة بيانات التكوين والشبكات (CMDB & Topology)",
        subDomain: "خريطة الاعتماديات",
        description: "تحديد العلاقات التبادلية بين كل خادم أو قاعدة بيانات والخدمات الرقمية المستندة إليها لتسهيل التحقيق في الحوادث وإدارة التغيير.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["المخطط الهيكلي لاعتماديات الأصول والشبكة", "قاعدة بيانات التكوين CMDB المتكاملة", "تقارير فحص ومزامنة عناصر التكوين CI"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث خريطة التكوين فور تدشين أو تعديل أي بنية سحابية جديدة.",
        responsibleRole: "مهندس البنية التحتية ومسؤول CMDB",
        slaDays: 25
      },
      {
        id: "AIR-05",
        code: "AIR-VAL-05",
        title: "التثمين المالي وتسجيل الإهلاك والقيمة الدفترية للأصول",
        titleEn: "Asset Financial Valuation, Book Value & Depreciation",
        standardClause: "IFRS / IPSAS Standards",
        domain: "تثمين الأصول والإهلاك والمطابقة الدفترية",
        subDomain: "التثمين المالي",
        description: "تسجيل تكلفة الشراء، وتاريخ بدء التشغيل، ومجمع الإهلاك، والقيمة الدفترية الصافية لكل أصل ومطابقتها مع القيود المالية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["جدول الأصول الثابتة والإهلاك من نظام ERP", "محاضر تسوية الفروقات بين السجل الميداني والدفتري", "تقرير تقييم الأصول المعتمد من محاسب قانوني"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تنفيذ المطابقة الدفترية الربع سنوية بالتعاون مع الإدارة المالية.",
        responsibleRole: "رئيس قسم الأصول الثابتة والمالية",
        slaDays: 30
      },
      {
        id: "AIR-06",
        code: "AIR-DISP-06",
        title: "حوكمة المسح العسكري للبيانات والتخلص الآمن والتخريد المعتمد",
        titleEn: "Secure Data Sanitization & Asset Decommissioning",
        standardClause: "NIST SP 800-88 & NCA ECC",
        domain: "أمن الأصول والتخريد والإتلاف الآمن للبيانات",
        subDomain: "المسح الآمن والتخريد",
        description: "مسح وتطهير وسائط التخزين الرقمية وفق معيار NIST SP 800-88 قبل تخريد أو إعادة تخصيص الأجهزة، وإصدار شهادات الإتلاف الرسمية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التخريد والإتلاف الآمن (Decommission & Disposal)",
        requiredEvidence: ["شهادات المسح الآمن لوسائط التخزين الرقمية", "محاضر لجنة الإتلاف والتخريد المعتمدة", "سجل الأصول المشطوبة والمفرغة من البيانات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "حظر إخراج أي جهاز حاسوبي خارج المنظمة دون شهادة مسح معتمدة وموقعة.",
        responsibleRole: "مسؤول الأمن السيبراني ولجنة التخريد",
        slaDays: 10
      },
      {
        id: "AIR-07",
        code: "AIR-OWN-07",
        title: "تحديد ملكية الأصول وتوثيق إقرارات العهد الرقمية والميدانية",
        titleEn: "Asset Ownership Assignment & Custody Declarations",
        standardClause: "ISO 55001 & NCA ECC",
        domain: "حصر وتصنيف الأصول الثابتة والتقنية",
        subDomain: "ملكية الأصول والعهد",
        description: "تعيين مالك نظام (System Owner) ومسؤول عهدة لكل أصل، وتوثيق توقيع إقرار استلام العهدة إلكترونياً لضمان المساءلة الكاملة.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل العهد الفردية الموقعة إلكترونياً", "مصفوفة مالكي الأنظمة والأصول الرقمية", "دليل إجراءات نقل وتسليم العهد البينية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "أتمتة عملية نقل العهدة عند انتقال الموظف بين الإدارات المختلفة.",
        responsibleRole: "مدير الموارد البشرية ومسؤول العهد",
        slaDays: 15
      },
      {
        id: "AIR-08",
        code: "AIR-CLOUD-08",
        title: "جرد وتصنيف الأصول والموارد السحابية (Cloud Asset Inventory)",
        titleEn: "Cloud Asset & Workload Inventory Governance",
        standardClause: "NCA CCC & ISO 27017",
        domain: "قاعدة بيانات التكوين والشبكات (CMDB & Topology)",
        subDomain: "الأصول السحابية",
        description: "حصر الخوادم الافتراضية، وقواعد البيانات المدارة، ومجموعات التخزين السحابي (S3/Buckets) وضبط إعدادات النفاذ والتشفير.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "خدمات وأنظمة سحابية (Cloud Services)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل جرد الموارد السحابية المحدث عبر منصات CSP", "تقارير فحص تكوينات السحابة والامتثال CSPM", "سجل خوادم التخزين السحابية ومستويات التشفير"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تطبيق أدوات المراقبة الآلية لاكتشاف أي موارد سحابية غير مصرح بها (Shadow IT).",
        responsibleRole: "مهندس أمن السحابة والبنية الرقمية",
        slaDays: 15
      },
      {
        id: "AIR-09",
        code: "AIR-PHYS-09",
        title: "حماية الأصول المادية والمراكز الحيوية من السرقة والتلف البيئي",
        titleEn: "Physical Asset Protection & Environmental Safeguards",
        standardClause: "NCA ECC & ISO 27001",
        domain: "أمن الأصول والتخريد والإتلاف الآمن للبيانات",
        subDomain: "الحماية المادية",
        description: "تطبيق أنظمة المراقبة بالكاميرات CCTV، والتحكم بالدخول البيومتري لمراكز البيانات، وحساسات الحريق والرطوبة لحماية الأصول الحيوية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "بنية تحتية ومرافق (Facilities & Infra)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل تصاريح الدخول لغرف الخوادم ومراكز البيانات", "تقارير فحص أنظمة إطفاء الحرائق وحساسات البيئة", "تسجيلات كاميرات المراقبة المحفوظة نظامياً"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "إجراء صيانة واختبار دوري ربع سنوي لأنظمة الإنذار والإطفاء بغرف الخوادم.",
        responsibleRole: "مدير الأمن والسلامة والمرافق",
        slaDays: 20
      },
      {
        id: "AIR-10",
        code: "AIR-AUDIT-10",
        title: "تنفيذ المطابقة الدورية لسجل جرد الأصول مع الواقع الميداني",
        titleEn: "Periodic Asset Reconciliation & Field Audit Verification",
        standardClause: "ISO 55001 & NCA ECC",
        domain: "تثمين الأصول والإهلاك والمطابقة الدفترية",
        subDomain: "المطابقة الميدانية",
        description: "مقارنة نتائج الجرد الميداني الشامل مع سجل الأصول المركزي ورصد أي اختلافات أو أصول غير مسجلة أو مفقودة وتسويتها.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "حوكمة مستمرة (Lifecycle Governance)",
        requiredEvidence: ["محضر تسوية الفروقات الميدانية لسجل الأصول", "تقرير معالجة الأصول المفقودة أو التالفة", "اعتماد الإدارة المالية ولجنة الجرد لنتائج التسوية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تنفيذ الجرد الدوري النصفي لضمان تطابق السجلات بنسبة لا تقل عن 99%.",
        responsibleRole: "لجنة الجرد المستقلة والمراجعة الداخلية",
        slaDays: 30
      },
      {
        id: "AIR-11",
        code: "AIR-MOBILE-11",
        title: "حوكمة أجهزة المستخدمين المحمولة والعمل عن بعد (MDM Policy)",
        titleEn: "Mobile Device Management (MDM) & Remote Asset Governance",
        standardClause: "NCA ECC & ISO 27001",
        domain: "حصر وتصنيف الأصول الثابتة والتقنية",
        subDomain: "الأجهزة المحمولة",
        description: "إلزام كافة الحواسيب المحمولة والهواتف الذكية المؤسسية بالتسجيل في نظام إدارة الأجهزة المحمولة MDM وتشفير الأقراص الصلبة.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التشغيل والصيانة (Operation & Maintenance)",
        requiredEvidence: ["سجل الأجهزة المسجلة بنظام إدارة الأجهزة المحمولة MDM", "تقارير تفعيل التشفير الكامل BitLocker للأقراص", "سياسة أمن العمل عن بعد والأجهزة المحمولة المعتمدة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تفعيل ميزة القفل والمسح عن بعد لأي جهاز محمول يبلغ عن فقدانه خلال 15 دقيقة.",
        responsibleRole: "مهندس أمن النظم ومكتب الدعم الفني",
        slaDays: 10
      },
      {
        id: "AIR-12",
        code: "AIR-SUSTAIN-12",
        title: "التدوير البيئي المستدام وإعادة الاستخدام للأصول الفائضة",
        titleEn: "Green Asset Sustainability & Environmental Recycling",
        standardClause: "ISO 14001 & ESG Standards",
        domain: "أمن الأصول والتخريد والإتلاف الآمن للبيانات",
        subDomain: "الاستدامة والتدوير",
        description: "إعادة تدوير أو التبرع بالأجهزة الفائضة القابلة للتشغيل للمبادرات الخيرية المعتمدة، والتخلص الآمن من المخلفات الإلكترونية.",
        mandatoryLevel: "إرشادي ومتقدم",
        assetCategory: "أصول تقنية وحوسبة (IT & Hardware)",
        lifecycleStage: "التخريد والإتلاف الآمن (Decommission & Disposal)",
        requiredEvidence: ["اتفاقيات التدوير البيئي مع الجهات المعتمدة", "سجل الأجهزة المتبرع بها للجهات التعليمية والخيرية", "شهادات إعادة التدوير وفق معايير الاستدامة البيئية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "توسيع شراكات التدوير البيئي لتشمل كافة بطاريات وأنظمة الطاقة الاحتياطية المستهلكة.",
        responsibleRole: "لجنة الاستدامة المؤسسية ومدير الأصول",
        slaDays: 45
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: إطلاق مشروع الحصر والتوسيم الذكي (الشهران 1-2)",
        title: "التخطيط وبدء جرد الأجهزة والتوسيم بالباركود",
        tasks: [
          "تشكيل فريق عمل جرد الأصول واعتماد معايير التوسيم والترميز الموحدة",
          "جرد وتوسيم كافة الأجهزة والحواسيب والخوادم في كافة المقار والفروع",
          "توثيق أرقام السيريال، والموقع، والمسؤول المباشر، وتاريخ الشراء",
          "تسجيل العهد الفردية وتوقيع إقرارات الاستلام الإلكترونية للموظفين"
        ]
      },
      {
        phase: "المرحلة الثانية: جرد التراخيص والبيانات والأصول السحابية (الأشهر 3-5)",
        title: "حصر تراخيص البرمجيات وتصنيف البيانات والأصول السحابية",
        tasks: [
          "حصر تراخيص البرمجيات المكتبية والسحابية SAM ومطابقة الاستخدام الفعلي",
          "جرد وتصنيف أصول البيانات والأنظمة وفق ضوابط سدايا للسرية والحساسية",
          "جرد الموارد والخوادم وقواعد البيانات السحابية وضبط إعدادات التشفير",
          "بناء خريطة الاعتماديات وعلاقات التكوين في قاعدة بيانات CMDB"
        ]
      },
      {
        phase: "المرحلة الثالثة: التثمين المالي والإهلاك والمطابقة الدفترية (الأشهر 6-8)",
        title: "الربط المحاسبي واحتساب الإهلاك ومطابقة الفروقات",
        tasks: [
          "الربط الرقمي بين سجل الأصول الفني وسجلات الأصول الثابتة في الـ ERP",
          "احتساب نسب ومجمعات الإهلاك المحاسبي وتحديد القيم الدفترية الصافية",
          "إجراء المطابقة الدورية بين السجلات والميدان وتسوية الفروقات المكتشفة",
          "تطبيق إجراءات المسح الآمن للبيانات واعتماد سياسة التخريد والشطب"
        ]
      },
      {
        phase: "المرحلة الرابعة: الأتمتة والتدقيق المستمر والمراجعة السنوية (الأشهر 9-12)",
        title: "أتمتة الاكتشاف المستمر واستيفاء الضوابط الرقابية الوطنية",
        tasks: [
          "تفعيل أدوات الاكتشاف التلقائي للشبكة والأصول للحفاظ على حداثة السجل",
          "تنفيذ الجرد الميداني السنوي المستقل بمشاركة المراجعة الداخلية",
          "إصدار التقرير السنوي الشامل لمحفظة الأصول ورفعه للإدارة العليا",
          "مراجعة وتحديث سياسات وإجراءات جرد وحماية الأصول دورياً"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "register",
        title: "سجل جرد الأصول الشامل وتصنيف الحساسية والملكية (Enterprise Asset Inventory & CMDB)",
        extension: "xlsx",
        filename: "Comprehensive_Enterprise_Asset_Inventory_Register_2026.xlsx",
        description: "السجل الرقمي الموحد لجرد الأجهزة، والبرمجيات، والأصول السحابية، والبيانات، وتصنيف الحساسية."
      },
      {
        type: "policy",
        title: "الدليل الإجرائي لحصر وتوسيم وإدارة دورة حياة الأصول (Asset Inventory & Tagging Manual)",
        extension: "docx",
        filename: "Asset_Inventory_Tagging_And_Lifecycle_Procedure_Manual.docx",
        description: "الدليل التنفيذي لإجراءات الترميز الذكي، وتسليم العهد، والمطابقة الميدانية، والتحويل البيني."
      },
      {
        type: "matrix",
        title: "نموذج احتساب الإهلاك والتثمين المالي ومطابقة الفروقات (Asset Valuation & Depreciation Model)",
        extension: "xlsx",
        filename: "Asset_Financial_Valuation_And_Depreciation_Model.xlsx",
        description: "أداة النمذجة المحاسبية لاحتساب نسب الإهلاك، والقيمة الدفترية، ومطابقة القيود مع الـ ERP."
      },
      {
        type: "report",
        title: "سياسة المسح الآمن للبيانات والتخريد والإتلاف المعتمد (Secure Data Sanitization & Disposal Policy)",
        extension: "docx",
        filename: "Secure_Data_Sanitization_And_Asset_Disposal_Policy.docx",
        description: "الوثيقة الإجرائية لبروتوكول المسح العسكري لوسائط التخزين، ومحاضر لجان التخريد والإتلاف الرسمي."
      }
    ]
  }
];
