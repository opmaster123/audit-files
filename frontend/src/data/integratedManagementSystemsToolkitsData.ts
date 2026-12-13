// =========================================================================
// INTEGRATED MANAGEMENT SYSTEMS SPECIALIZED TOOLKITS (أنظمة الإدارة المتكاملة)
// Frameworks: ISO/IEC 27001:2022, ISO 27000 Family, ISO/IEC 42001:2023 (AIMS),
// Unified 5-Framework (ISO 27001+22301+31000+20000+9001), NCA National Crosswalk
// =========================================================================

export interface IntegratedManagementSubControl {
  id: string;
  code: string;
  domain: string;
  subDomain: string;
  standardClause: string;
  crossFrameworkMapping: string; // e.g. "ISO 27001:2022 | NCA ECC | SAMA CSF | ISO 42001"
  title: string;
  titleEn: string;
  description: string;
  integrationLevel: "توافق خماسي شامل" | "توافق رباعي متقدم" | "توافق ثنائي وثيق" | "معيار تخصصي رئيسي";
  targetSystem: "أمن المعلومات ISMS" | "الذكاء الاصطناعي AIMS" | "منظومة ISO 27000" | "الامتثال الخماسي الموحد" | "التوافق الوطني السيبراني";
  complianceStatus: "ممتثل بالكامل ✓" | "ممتثل جزئياً ⚠" | "فجوة قيد المعالجة ✗";
  maturityLevel: number; // 1 to 5
  requiredEvidence: string[];
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface IntegratedManagementToolkitDetail {
  id: string;
  code: string;
  nameArabic: string;
  nameEnglish: string;
  authority: string;
  version: string;
  scope: string;
  summary: string;
  domainsCount: number;
  subControlsCount: number;
  keyPillars: {
    title: string;
    description: string;
    controlsCount: number;
    integrationBenefit: string;
  }[];
  implementationGuide: {
    phase: string;
    title: string;
    tasks: string[];
  }[];
  officialDeliverables: {
    title: string;
    filename: string;
    type: "matrix" | "policy" | "report" | "register";
    extension: "xlsx" | "docx";
    description: string;
  }[];
  subControls: IntegratedManagementSubControl[];
}

export const INTEGRATED_MANAGEMENT_SPECIALIZED_TOOLKITS: IntegratedManagementToolkitDetail[] = [
  // -------------------------------------------------------------------------
  // 1. ISO 27001 ISMS Toolkit — نظام إدارة أمن المعلومات
  // -------------------------------------------------------------------------
  {
    id: "ISO-27001-ISMS-DETAIL",
    code: "ISO-27001:2022",
    nameArabic: "نظام إدارة أمن المعلومات الشامل (ISO/IEC 27001:2022 ISMS)",
    nameEnglish: "ISO/IEC 27001:2022 Information Security Management System Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO) / الهيئة الوطنية للأمن السيبراني (NCA)",
    version: "ISO/IEC 27001:2022 + Annex A 93 Controls",
    scope: "كافة الأصول المعلوماتية والأنظمة التقنية والبنى السحابية وسلاسل الإمداد المؤسسية",
    summary: "حقيبة تنفيذية متكاملة لتأسيس وتشغيل وتدقيق نظام إدارة أمن المعلومات (ISMS) وفق أحدث إصدار لمعيار ISO 27001:2022 وضوابط الملحق Annex A الـ 93، مع التوافق التام مع ضوابط NCA ECC و SAMA CSF.",
    domainsCount: 4,
    subControlsCount: 35,
    keyPillars: [
      {
        title: "الضوابط التنظيمية والحوكمة (Organizational Controls)",
        description: "سياسات أمن المعلومات، تخصيص المسؤوليات، إدارة سلاسل الإمداد، وإدارة الأصول الحساسة.",
        controlsCount: 10,
        integrationBenefit: "حوكمة مركزية لسياسات الأمن متوافقة مع متطلبات مجالس الإدارة والجهات الرقابية."
      },
      {
        title: "ضوابط الأفراد والموارد البشرية (People Controls)",
        description: "الفحص الأمني قبل التوظيف، شروط السرية وعدم الإفصاح، برامج التوعية والتدريب السيبراني المستمر.",
        controlsCount: 6,
        integrationBenefit: "بناء ثقافة أمنية مانعة للهندسة الاجتماعية والاختراقات الداخلية."
      },
      {
        title: "الضوابط المادية والبيئية (Physical Controls)",
        description: "المحيط الأمني للمباني، مراكز البيانات الحساسة، حماية المعدات من التهديدات البيئية، وتأمين المكاتب النقية.",
        controlsCount: 7,
        integrationBenefit: "حماية فعلية متعددة الطبقات للأجهزة والبنى التحتية الحرجة."
      },
      {
        title: "الضوابط التقنية والرقمية (Technological Controls)",
        description: "التحكم في الوصول وإدارة الهويات، التشفير وحماية البيانات، إدارة الثغرات، ومراقبة السجلات الأمنية SOC.",
        controlsCount: 12,
        integrationBenefit: "دفاع سيبراني استباقي متكامل مع محركات الرصد والتحليل الآلي."
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: التخطيط وتحديد النطاق (Plan)",
        title: "تحليل سياق المنظمة، مصفوفة أصحاب المصلحة، وتحديد نطاق تطبيق ISMS",
        tasks: [
          "تحديد حدود ونطاق تطبيق نظام إدارة أمن المعلومات المؤسسي (ISMS Scope Definition).",
          "إجراء حصر شامل للمتطلبات التنظيمية والقانونية والتعاقدية ذات الصلة بأمن المعلومات.",
          "صياغة واعتماد سياسة أمن المعلومات العامة من مجلس الإدارة أو الإدارة العليا."
        ]
      },
      {
        phase: "المرحلة الثانية: تقييم المخاطر وتطبيق الضوابط (Do)",
        title: "تقييم مخاطر أمن المعلومات وتطبيق ضوابط الملحق Annex A الـ 93",
        tasks: [
          "تنفيذ منهجية تقييم ومعالجة مخاطر أمن المعلومات وتحديد المخاطر المتبقية.",
          "إعداد واعتماد بيان التطبيقية الرسمي (Statement of Applicability - SoA).",
          "تطبيق الضوابط التقنية والتنظيمية وتفعيل آليات المراقبة والتسجيل الآمن."
        ]
      },
      {
        phase: "المرحلة الثالثة: المراقبة والقياس والتدقيق الداخلي (Check)",
        title: "مؤشرات الأداء الأمنية وتدقيق الامتثال المستقل لـ ISMS",
        tasks: [
          "تنفيذ برنامج التدقيق الداخلي الشامل لكافة بنود ISO 27001 وضوابط Annex A.",
          "قياس مؤشرات فاعلية الضوابط الأمنية (Security Metrics & KPIs).",
          "عقد اجتماع مراجعة الإدارة العليا (Management Review Meeting) واعتماد التقرير."
        ]
      },
      {
        phase: "المرحلة الرابعة: التحسين المستمر والجاهزية للشهادة (Act)",
        title: "إدارة الإجراءات التصحيحية والتحضير للتدقيق الخارجي ومنح الشهادة",
        tasks: [
          "متابعة معالجة الفجوات الناتجة عن التدقيق الداخلي وتحديث سجل عدم المطابقة (CAR).",
          "إجراء تدقيق المحاكاة الخارجي (Pre-Assessment Mock Audit) للتأكد من الجاهزية.",
          "استكمال تدقيق مرحلتي Stage 1 و Stage 2 مع الجهة المانحة لشهادة ISO 27001."
        ]
      }
    ],
    officialDeliverables: [
      {
        title: "بيان التطبيقية المعتمد ومصفوفة ضوابط ISO 27001:2022 (Statement of Applicability - SoA)",
        filename: "ISO_27001_2022_Statement_of_Applicability_SoA.xlsx",
        type: "matrix",
        extension: "xlsx",
        description: "مصفوفة متكاملة للـ 93 ضابطاً مع تبرير الشمول أو الاستبعاد وتوثيق الأدلة الثبوتية ونسب الامتثال."
      },
      {
        title: "دليل نظام إدارة أمن المعلومات الشامل والسياسات المعتمدة (ISMS Manual & Policy Framework)",
        filename: "ISO_27001_ISMS_Manual_and_Security_Policies.docx",
        type: "policy",
        extension: "docx",
        description: "وثيقة الحوكمة الرئيسية لنظام ISMS مع الهيكل التنظيمي وميثاق المسؤوليات الأمنية وسياق المنظمة."
      },
      {
        title: "سجل مخاطر أمن المعلومات وخطة المعالجة RTP (Information Security Risk Register & RTP)",
        filename: "ISO_27001_Security_Risk_Register_and_RTP.xlsx",
        type: "register",
        extension: "xlsx",
        description: "سجل حصر المخاطر الأمنية وتصنيفها واحتساب درجات الخطورة قبل وبعد المعالجة وتوزيع المسؤوليات."
      },
      {
        title: "تقرير مراجعة الإدارة العليا والتدقيق الداخلي لـ ISMS (Management Review & Internal Audit Report)",
        filename: "ISO_27001_ISMS_Management_Review_Audit_Report.docx",
        type: "report",
        extension: "docx",
        description: "تقرير المراجعة السنوية الشامل للإدارة العليا ومحاضر التدقيق الداخلي وخطط المعالجة التصحيحية CAP."
      }
    ],
    subControls: [
      {
        id: "ISMS-01",
        code: "ISO27k-A.5.1",
        domain: "الضوابط التنظيمية (Organizational)",
        subDomain: "سياسات أمن المعلومات",
        standardClause: "ISO 27001:2022 Clause 5.2 / Annex A 5.1",
        crossFrameworkMapping: "NCA ECC-1-1-1 | SAMA CSF 3.1.1 | ISO 42001 B.3.1",
        title: "سياسات أمن المعلومات المعتمدة والمراجعة الدورية",
        titleEn: "Policies for Information Security",
        description: "إعداد واعتماد سياسة أمن المعلومات العامة والسياسات التخصصية، ومراجعتها في فترات زمنية مخططة أو عند حدوث تغييرات جوهرية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "وثيقة سياسة أمن المعلومات المعتمدة من مجلس الإدارة",
          "سجل المراجعة السنوية والتحديثات للسياسات",
          "إشعارات تعميم السياسات وتأكيدات استلام الموظفين"
        ],
        remediationPlan: "استكمال تعميم السياسة عبر البوابة الداخلية مع تسجيل إقرار الالتزام الإلكتروني.",
        responsibleRole: "مدير أمن المعلومات (CISO)",
        slaDays: 14
      },
      {
        id: "ISMS-02",
        code: "ISO27k-A.5.2",
        domain: "الضوابط التنظيمية (Organizational)",
        subDomain: "أدوار ومسؤوليات أمن المعلومات",
        standardClause: "ISO 27001:2022 Clause 5.3 / Annex A 5.2",
        crossFrameworkMapping: "NCA ECC-1-2-1 | SAMA CSF 3.1.2 | ISO 20000 5.3",
        title: "تحديد وتوزيع الأدوار والمسؤوليات الأمنية",
        titleEn: "Information Security Roles and Responsibilities",
        description: "تحديد وتوزيع كافة مسؤوليات أمن المعلومات بوضوح على شاغلي الوظائف واللجان المعنية مع تجنب تعارض المصالح وتوثيق مصفوفة الصلاحيات.",
        integrationLevel: "توافق رباعي متقدم",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "الهيكل التنظيمي لإدارة أمن المعلومات والمعتمد رسمياً",
          "توصيفات وظيفية تتضمن الواجبات الأمنية",
          "ميثاق لجنة أمن المعلومات وحوكمة المخاطر"
        ],
        remediationPlan: "تحديث بطاقات الوصف الوظيفي للإدارات المساندة لتضمين المسؤوليات الأمنية.",
        responsibleRole: "مدير الموارد البشرية & CISO",
        slaDays: 20
      },
      {
        id: "ISMS-03",
        code: "ISO27k-A.5.7",
        domain: "الضوابط التنظيمية (Organizational)",
        subDomain: "استخبارات التهديدات السيبرانية",
        standardClause: "ISO 27001:2022 Annex A 5.7 (New in 2022)",
        crossFrameworkMapping: "NCA ECC-2-12-1 | SAMA CSF 3.4.4 | ISO 42001 B.9.2",
        title: "جمع وتحليل استخبارات التهديدات السيبرانية (Threat Intelligence)",
        titleEn: "Threat Intelligence",
        description: "تأسيس آلية ممنهجة لجمع واستيعاب وتحليل معلومات التهديدات السيبرانية من مصادر موثوقة محلياً وعالمياً وتغذية أنظمة الحماية استباقياً.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 4,
        requiredEvidence: [
          "عقد وتكامل منصة استخبارات التهديدات TIP",
          "تقارير نشرات التهديدات الدورية ومؤشرات الاختراق IoC",
          "قواعد التغذية التلقائية لجدران الحماية وأنظمة SIEM"
        ],
        remediationPlan: "ربط تغذيات التهديدات بالـ SIEM وتفعيل حظر عناوين IP الخبيثة آلياً.",
        responsibleRole: "رئيس مركز العمليات الأمنية (SOC Lead)",
        slaDays: 30
      },
      {
        id: "ISMS-04",
        code: "ISO27k-A.5.23",
        domain: "الضوابط التنظيمية (Organizational)",
        subDomain: "أمن الخدمات السحابية",
        standardClause: "ISO 27001:2022 Annex A 5.23 (New in 2022)",
        crossFrameworkMapping: "NCA CSCC-1-1 | SAMA Cloud Computing | ISO 27017",
        title: "أمن المعلومات في استخدام الخدمات السحابية (Cloud Security)",
        titleEn: "Information Security for Use of Cloud Services",
        description: "تحديد وتطبيق معايير أمنية ملزمة لاكتساب واستخدام وإدارة الخدمات السحابية وفق نموذج المسؤولية المشتركة وتشفير البيانات المستضافة.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "مصفوفة المسؤولية المشتركة للأمن السحابي (Shared Responsibility)",
          "تقارير تدقيق الامتثال لمزودي السحابة (SOC 2 / ISO 27017)",
          "سياسة حوكمة وتشفير البيانات السحابية المعتمدة"
        ],
        remediationPlan: "إجراء تدقيق سنوي على إعدادات الحماية للسحابة الهجينة (CSPM).",
        responsibleRole: "مهندس الأمن السحابي & CISO",
        slaDays: 25
      },
      {
        id: "ISMS-05",
        code: "ISO27k-A.8.9",
        domain: "الضوابط التقنية (Technological)",
        subDomain: "إدارة التكوين والتحكم في التهيئة",
        standardClause: "ISO 27001:2022 Annex A 8.9 (New in 2022)",
        crossFrameworkMapping: "NCA ECC-2-6-1 | ISO 20000 8.2.6 | ITIL 4 SACM",
        title: "إدارة التكوين والتهيئة الآمنة للأنظمة (Configuration Management)",
        titleEn: "Configuration Management",
        description: "وضع وتوثيق ومراقبة خطوط الأساس للتهيئة الآمنة (Security Baselines) لكافة الخوادم والشبكات والتطبيقات لمنع الثغرات الناجمة عن سوء التهيئة.",
        integrationLevel: "توافق رباعي متقدم",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        requiredEvidence: [
          "أدلة خطوط الأساس للتهيئة المعتمدة (CIS Benchmarks)",
          "سجلات فحص الامتثال التلقائي للتكوين",
          "إجراءات إدارة التغيير والتحكم في إعدادات النظام"
        ],
        remediationPlan: "تطبيق أدوات الفحص الآلي المستمر لخطوط الأساس مع التنبيه التلقائي.",
        responsibleRole: "مدير البنية التحتية والأنظمة",
        slaDays: 18
      },
      {
        id: "ISMS-06",
        code: "ISO27k-A.8.10",
        domain: "الضوابط التقنية (Technological)",
        subDomain: "حذف البيانات والتطهير الرقمي",
        standardClause: "ISO 27001:2022 Annex A 8.10 (New in 2022)",
        crossFrameworkMapping: "NCA DCC-1-2 | PDPL Data Retention | NIST 800-88",
        title: "حذف البيانات الآمن والتطهير الرقمي (Information Deletion)",
        titleEn: "Information Deletion",
        description: "حذف وتطهير البيانات الحساسة المخزنة في الأنظمة أو الخدمات السحابية بمجرد انتهاء الغرض منها أو انقضاء فترات الحفظ النظامية بطريقة تمنع استرجاعها.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سياسة جدول فترات الاحتفاظ بالبيانات والإتلاف الآمن",
          "شهادات التطهير الرقمي للأقراص والوسائط الممغنطة",
          "سجلات مسح البيانات الشخصية والملفات المؤقتة"
        ],
        remediationPlan: "أتمتة وظائف الحذف الدوري للبيانات المؤقتة من خوادم التطبيقات.",
        responsibleRole: "مدير قواعد البيانات & مسؤول الخصوصية",
        slaDays: 15
      },
      {
        id: "ISMS-07",
        code: "ISO27k-A.8.11",
        domain: "الضوابط التقنية (Technological)",
        subDomain: "إخفاء البيانات وتشفير الهوية",
        standardClause: "ISO 27001:2022 Annex A 8.11 (New in 2022)",
        crossFrameworkMapping: "PDPL Masking Rules | NCA DCC-2-1 | NDMO Data Security",
        title: "إخفاء وحجب البيانات الحساسة (Data Masking)",
        titleEn: "Data Masking",
        description: "تطبيق تقنيات حجب وإخفاء وتشفير البيانات الحساسة (Pseudonymization / Masking) في بيئات التطوير والاختبار وعند عرضها للمستخدمين غير المصرحين.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 4,
        requiredEvidence: [
          "سياسة حجب وإخفاء البيانات الحساسة",
          "تطبيق Dynamic Data Masking في بيئات قواعد البيانات",
          "سجلات استخدام بيانات مقنعة في بيئات التطوير UAT"
        ],
        remediationPlan: "توسيع نطاق الحجب الديناميكي ليشمل تقارير واجهات برمجة التطبيقات API.",
        responsibleRole: "مهندس حماية البيانات & DBA",
        slaDays: 21
      },
      {
        id: "ISMS-08",
        code: "ISO27k-A.8.12",
        domain: "الضوابط التقنية (Technological)",
        subDomain: "منع تسريب البيانات",
        standardClause: "ISO 27001:2022 Annex A 8.12 (New in 2022)",
        crossFrameworkMapping: "NCA ECC-2-8-1 | SAMA CSF 3.3.6 | PDPL Breach Prev",
        title: "منع تسريب البيانات الحساسة والسرية (Data Leakage Prevention - DLP)",
        titleEn: "Data Leakage Prevention",
        description: "تطبيق تدابير تقنية متطورة لمنع تسريب البيانات (DLP) على الأجهزة الطرفية، والشبكة، والبريد الإلكتروني، والخدمات السحابية لمنع النقل غير المصرح به.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سياسات وقواعد منظومة DLP المطبقة على الشبكة والأجهزة",
          "تقارير التنبيهات وحوادث محاولات تسريب البيانات المعالجة",
          "سجلات حظر منافذ USB والرفع السحابي غير المصرح به"
        ],
        remediationPlan: "تحديث بصمات البيانات المصنفة سري وسري للغاية داخل محرك DLP.",
        responsibleRole: "مهندس أمن البيانات & SOC",
        slaDays: 14
      },
      {
        id: "ISMS-09",
        code: "ISO27k-A.8.16",
        domain: "الضوابط التقنية (Technological)",
        subDomain: "المراقبة والتحليل الأمني المستمر",
        standardClause: "ISO 27001:2022 Annex A 8.16 (New in 2022)",
        crossFrameworkMapping: "NCA ECC-2-11-1 | SAMA CSF 3.4.1 | ISO 42001 B.9.1",
        title: "المراقبة الأمنية المستمرة للأنشطة والشبكات (Monitoring Activities)",
        titleEn: "Monitoring Activities",
        description: "مراقبة الشبكات والأنظمة والتطبيقات وسلوكيات المستخدمين للكشف عن السلوكيات الشاذة والمشبوهة وتوليد التنبيهات الأمنية لمركز SOC على مدار 24/7.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "اتفاقية وتشغيل مركز العمليات الأمنية SOC 24/7",
          "حالات الاستخدام Use Cases المبرمجة داخل نظام SIEM",
          "سجلات فحص وتحليل الإنذارات الأمنية وإغلاق التذاكر"
        ],
        remediationPlan: "توسيع تغطية السجلات لتشمل بيئات الحاويات والحوسبة السحابية.",
        responsibleRole: "مدير مركز العمليات الأمنية (SOC Manager)",
        slaDays: 10
      },
      {
        id: "ISMS-10",
        code: "ISO27k-A.8.28",
        domain: "الضوابط التقنية (Technological)",
        subDomain: "الترميز والتطوير البرمجي الآمن",
        standardClause: "ISO 27001:2022 Annex A 8.28 (New in 2022)",
        crossFrameworkMapping: "NCA ECC-2-10-1 | SAMA CSF 3.3.4 | OWASP Top 10",
        title: "التطوير البرمجي والترميز الآمن (Secure Coding)",
        titleEn: "Secure Coding",
        description: "تطبيق مبادئ البرمجة الآمنة في دورة حياة تطوير البرمجيات (SSDLC) وإجراء فحوصات الكود الثابت SAST والديناميكي DAST قبل النشر.",
        integrationLevel: "توافق رباعي متقدم",
        targetSystem: "أمن المعلومات ISMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        requiredEvidence: [
          "دليل إرشادات البرمجة الآمنة المعتمد وفق OWASP",
          "تقارير فحص الكود البرمجي SAST/DAST لخطوط الإنتاج CI/CD",
          "شهادات تدريب المطورين على معايير البرمجة الآمنة"
        ],
        remediationPlan: "دمج الفحص الآمن التلقائي داخل مسارات النشر الآلي DevSecOps.",
        responsibleRole: "رئيس فريق التطوير & DevSecOps Lead",
        slaDays: 28
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 2. ISO 27000 Family Unified Toolkit — عائلة ISO 27000 كاملة
  // -------------------------------------------------------------------------
  {
    id: "ISO-27000-FAMILY-DETAIL",
    code: "ISO-27000-UNIFIED",
    nameArabic: "منظومة معايير عائلة ISO 27000 الشاملة (ISO 27000 Family Unified Toolkit)",
    nameEnglish: "ISO 27000 Family Unified Framework (27001, 27002, 27005, 27017, 27018, 27701)",
    authority: "المنظمة الدولية للمعايير (ISO/IEC JTC 1/SC 27)",
    version: "Multi-Standard Unified Edition 2024",
    scope: "الحوكمة المؤسسية المتكاملة لأمن المعلومات، وإدارة المخاطر، والخصوصية السحابية والبيانات الشخصية",
    summary: "إطار تنظيمي موحد يدمج معايير عائلة ISO 27000 الستة الكبرى (27001 للحوكمة، 27002 للضوابط، 27005 لإدارة المخاطر، 27017 لأمن السحابة، 27018 لحماية البيانات في السحابة، و 27701 لإدارة الخصوصية PIMS) في هيكل إداري ورقابي واحد يمنع الازدواجية ويخفض تكاليف الامتثال بنسبة 45%.",
    domainsCount: 6,
    subControlsCount: 36,
    keyPillars: [
      {
        title: "حوكمة أمن المعلومات (ISO/IEC 27001:2022 ISMS)",
        description: "الهيكل العام، السياسات، القيادة، والتحسين المستمر وفق الملحق Annex SL.",
        controlsCount: 8,
        integrationBenefit: "النواة الإدارية الموحدة لجميع أنظمة الإدارة الأمنية والخصوصية."
      },
      {
        title: "دليل الضوابط الأمنية المرجعي (ISO/IEC 27002:2022)",
        description: "مصفوفة الضوابط التشغيلية الـ 93 وتصنيفاتها (الوقائية، الكاشفة، والتصحيحية).",
        controlsCount: 8,
        integrationBenefit: "توفير المرجع الفني الموحد لتنفيذ واختبار الضوابط الأمنية."
      },
      {
        title: "إدارة مخاطر أمن المعلومات (ISO/IEC 27005:2022)",
        description: "منهجية تقييم وتحليل المخاطر المترتبة على الأصول والتهديدات والثغرات وسيناريوهات الهجوم.",
        controlsCount: 6,
        integrationBenefit: "توحيد سجل المخاطر ومعايير قبول المخاطر على مستوى المنظمة."
      },
      {
        title: "أمن الحوسبة السحابية (ISO/IEC 27017:2015)",
        description: "ضوابط تخصصية للعملاء والمزودين لبيئات IaaS, PaaS, SaaS وحوكمة الوصول الافتراضي.",
        controlsCount: 5,
        integrationBenefit: "تغطية الفجوات الأمنية في البيئات السحابية والهجينة."
      },
      {
        title: "حماية البيانات الشخصية في السحابة (ISO/IEC 27018:2019)",
        description: "ضوابط معالجة البيانات التعريفية PII لدى مزودي السحابة العامة وعدم استغلالها إعلانياً.",
        controlsCount: 4,
        integrationBenefit: "التوافق الصارم مع متطلبات الخصوصية السحابية لنظام PDPL."
      },
      {
        title: "نظام إدارة معلومات الخصوصية (ISO/IEC 27701:2019 PIMS)",
        description: "ملحق تمديد ISO 27001 ليشمل متطلبات المتحكم ومعالج البيانات والمساءلة القانونية.",
        controlsCount: 5,
        integrationBenefit: "دمج كامل بين نظام أمن المعلومات ونظام حماية الخصوصية."
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: الهيكلة والتكامل الإداري (Harmonization)",
        title: "دمج سياق المنظمة وتوحيد نطاقات التطبيق للمعايير الستة",
        tasks: [
          "إعداد الميثاق الموحد لأنظمة عائلة ISO 27000 (Unified ISO 27k Governance Charter).",
          "دمج سياسة أمن المعلومات وحماية الخصوصية في وثيقة حوكمة استراتيجية موحدة.",
          "تحديد نطاق التكامل لبيئات العمل المحلية والسحابية والأنظمة الحساسة."
        ]
      },
      {
        phase: "المرحلة الثانية: مصفوفة الضوابط الموحدة والمخاطر (Integration)",
        title: "بناء مصفوفة الضوابط الشاملة وسجل المخاطر الموحد (ISMS + PIMS + Cloud)",
        tasks: [
          "تصميم مصفوفة الضوابط المتقاطعة (Cross-Mapping Matrix) لمنع تكرار الإجراءات.",
          "تنفيذ تقييم المخاطر المشترك للأمن والخصوصية والسحابة وفق ISO 27005 و ISO 27701.",
          "تطبيق الضوابط السحابية وضوابط الخصوصية كملحقات تشغيلية لنظام 27001."
        ]
      },
      {
        phase: "المرحلة الثالثة: التدقيق الداخلي المدمج (Combined Auditing)",
        title: "تنفيذ جولات التدقيق الداخلي المشتركة وتوحيد تقارير عدم المطابقة",
        tasks: [
          "تنفيذ تدقيق داخلي مدمج يغطي معايير ISO 27001 / 27701 / 27017 في جولة واحدة.",
          "توحيد استمارات رصد الملاحظات وسجل خطط المعالجة التصحيحية (Unified CAP).",
          "عرض التقرير المتكامل على لجنة الحوكمة والمخاطر ومراجعة الإدارة."
        ]
      },
      {
        phase: "المرحلة الرابعة: الشهادات المتعددة والتحسين المستمر (Multi-Certification)",
        title: "التقدم للحصول على الشهادات المعتمدة من الجهات المانحة الدولية",
        tasks: [
          "إجراء التدقيق الخارجي المشترك للحصول على ISO 27001 و ISO 27701 بتكلفة مخفضة.",
          "الحصول على خطابات الامتثال الرسمية لمعايير ISO 27017 و ISO 27018.",
          "تفعيل مؤشرات الأداء الموحدة وضمان التحسين المستمر للمنظومة المتكاملة."
        ]
      }
    ],
    officialDeliverables: [
      {
        title: "المصفوفة الشاملة لضوابط عائلة ISO 27000 الموحدة (ISO 27000 Master Controls Crosswalk)",
        filename: "ISO_27000_Family_Master_Controls_Crosswalk.xlsx",
        type: "matrix",
        extension: "xlsx",
        description: "مصفوفة متقدمة تربط ضوابط ISO 27001 / 27002 / 27005 / 27017 / 27018 / 27701 مع كشف التداخل والامتثال."
      },
      {
        title: "الدليل التنظيمي للمنظومة الأمنية والخصوصية الموحدة (Unified Security & Privacy Manual)",
        filename: "Unified_ISO_27000_ISMS_PIMS_Cloud_Manual.docx",
        type: "policy",
        extension: "docx",
        description: "دليل الحوكمة الشامل الذي يدمج متطلبات أمن المعلومات والخصوصية والسحابة في إطار تنظيمي موحد."
      },
      {
        title: "سجل المخاطر الموحد لأمن المعلومات والخصوصية والسحابة (Unified Risk Register ISO 27005 & 27701)",
        filename: "Unified_Security_Privacy_Cloud_Risk_Register.xlsx",
        type: "register",
        extension: "xlsx",
        description: "سجل متكامل لتحليل مخاطر الأصول ومخاطر الخصوصية DPIA والمخاطر السحابية مع خطط المعالجة."
      },
      {
        title: "تقرير التدقيق الداخلي المدمج والمراجعة الإدارية (Combined Audit & Management Review Report)",
        filename: "Combined_ISO_27000_Audit_Management_Review.docx",
        type: "report",
        extension: "docx",
        description: "تقرير نتائج الفحص الدوري المشترك لعائلة ISO 27000 ومؤشرات الأداء وتوصيات التحسين."
      }
    ],
    subControls: [
      {
        id: "FAM-01",
        code: "ISO27k-FAM-01",
        domain: "الحوكمة والتكامل (Governance)",
        subDomain: "الإطار التنظيمي الموحد",
        standardClause: "ISO 27001 Clause 4 / ISO 27701 Clause 5",
        crossFrameworkMapping: "ISO 27001:2022 | ISO 27701:2019 | NCA ECC-1-1",
        title: "تأسيس الهيكل الإداري الموحد لنظام إدارة أمن المعلومات والخصوصية (ISMS-PIMS)",
        titleEn: "Integrated ISMS-PIMS Governance Framework",
        description: "توحيد نطاق تطبيق نظام إدارة أمن المعلومات ونظام إدارة معلومات الخصوصية وسياق المنظمة ومصفوفة أصحاب المصلحة في نظام إداري واحد.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "منظومة ISO 27000",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "وثيقة نطاق التطبيق الموحد المعتمدة لـ ISMS و PIMS",
          "ميثاق لجنة الحوكمة المشتركة لأمن المعلومات والخصوصية",
          "سجل متطلبات الجهات التنظيمية وأصحاب المصلحة"
        ],
        remediationPlan: "مراجعة شمول النطاق لكافة فروع ومكاتب الشركة الإقليمية.",
        responsibleRole: "مدير الحوكمة والمخاطر والامتثال (GRC Director)",
        slaDays: 15
      },
      {
        id: "FAM-02",
        code: "ISO27k-FAM-02",
        domain: "إدارة المخاطر (Risk Management)",
        subDomain: "المنهجية الموحدة لتقييم المخاطر",
        standardClause: "ISO 27005:2022 / ISO 27701 Clause 5.4",
        crossFrameworkMapping: "ISO 27005:2022 | ISO 31000 | NCA ECC-1-5 | PDPL",
        title: "منهجية تقييم المخاطر المدمجة للأمن والخصوصية (Integrated Risk Assessment)",
        titleEn: "Integrated Security & Privacy Risk Methodology",
        description: "تطبيق معايير موحدة لحساب درجات الخطورة لأصول تقنية المعلومات ومخاطر انتهاك خصوصية أصحاب البيانات الشخصية وسيناريوهات التهديد السحابي.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "منظومة ISO 27000",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "دليل منهجية تقييم المخاطر المدمج المعتمد",
          "سجل المخاطر الموحد الشامل للأمن والخصوصية",
          "مصفوفة تقييم أثر حماية البيانات DPIA المرتبطة بالمخاطر"
        ],
        remediationPlan: "إعادة تقييم المخاطر بعد إطلاق البنية السحابية الجديدة.",
        responsibleRole: "مدير إدارة المخاطر & DPO",
        slaDays: 20
      },
      {
        id: "FAM-03",
        code: "ISO27k-FAM-03",
        domain: "الضوابط السحابية (Cloud Security)",
        subDomain: "حوكمة وعزل البنى السحابية",
        standardClause: "ISO 27017:2015 Clauses CLD.6.3, CLD.8.1",
        crossFrameworkMapping: "ISO 27017 | NCA CSCC-2-1 | SAMA Cloud Guidelines",
        title: "ضوابط العزل وتأمين البيئات الافتراضية السحابية (Multi-Tenancy Isolation)",
        titleEn: "Cloud Virtual Multi-Tenancy & Resource Isolation",
        description: "التحقق من الفصل المنطقي والفيزيائي للبيانات والشبكات الافتراضية بين المستأجرين في السحابة وحماية واجهات التحكم الإدارية.",
        integrationLevel: "توافق رباعي متقدم",
        targetSystem: "منظومة ISO 27000",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        requiredEvidence: [
          "تقارير التدقيق الأمني على العزل السحابي (VPC Isolation)",
          "تطبيق المصادقة متعددة العوامل MFA الصارمة على لوحات التحكم",
          "شهادة امتثال مزود السحابة لمعيار ISO 27017"
        ],
        remediationPlan: "إلزام مديري الأنظمة باستخدام مفاتيح الأجهزة Hardware Tokens للدخول السحابي.",
        responsibleRole: "مهندس الحوسبة السحابية & CISO",
        slaDays: 14
      },
      {
        id: "FAM-04",
        code: "ISO27k-FAM-04",
        domain: "الخصوصية السحابية (Cloud Privacy)",
        subDomain: "حماية البيانات التعريفية في السحابة",
        standardClause: "ISO 27018:2019 Clauses 5 to 12",
        crossFrameworkMapping: "ISO 27018 | PDPL Cloud Storage | NCA DCC-1-4",
        title: "حظر استغلال البيانات الشخصية والتشفير التام في السحابة (PII Protection)",
        titleEn: "Protection of PII in Public Clouds",
        description: "إلزام مزودي السحابة بعدم معالجة البيانات الشخصية لأغراض التسويق أو الإعلانات بدون موافقة صريحة، وتشفير البيانات في حالة السكون والنقل.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "منظومة ISO 27000",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "بنود ملحق معالجة البيانات DPA الموقعة مع مزود السحابة",
          "سجلات التشفير المتقدم (KMS / Customer-Managed Keys)",
          "شهادة امتثال مزود الخدمة لمعيار ISO 27018"
        ],
        remediationPlan: "تفعيل تشفير الحقول الحساسة بواسطة مفاتيح مدارة من قبل العميل HYOK.",
        responsibleRole: "مسؤول الخصوصية DPO & CISO",
        slaDays: 18
      },
      {
        id: "FAM-05",
        code: "ISO27k-FAM-05",
        domain: "إدارة الخصوصية (Privacy Management)",
        subDomain: "سجل أنشطة المعالجة والمساءلة",
        standardClause: "ISO 27701:2019 Clause 7.2 / PDPL Article 32",
        crossFrameworkMapping: "ISO 27701 | PDPL RoPA | GDPR Article 30 | NDMO",
        title: "سجل أنشطة معالجة البيانات الشخصية الموحد (RoPA Register)",
        titleEn: "Record of Processing Activities & Accountability",
        description: "توثيق وتحديث سجل تفصيلي لأنشطة معالجة البيانات الشخصية يتضمن أغراض المعالجة، فئات البيانات، فترات الحفظ، والجهات المستلمة.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "منظومة ISO 27000",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سجل أنشطة المعالجة RoPA المحدث والمعتمد",
          "خرائط تدفق البيانات الشخصية الداخلية والخارجية",
          "إشعارات الخصوصية وسياسات جمع البيانات المعتمدة"
        ],
        remediationPlan: "أتمتة تحديث سجل المعالجة عبر الربط مع كتالوج البيانات الموحد.",
        responsibleRole: "مسؤول حماية البيانات الشخصية (DPO)",
        slaDays: 12
      },
      {
        id: "FAM-06",
        code: "ISO27k-FAM-06",
        domain: "التدقيق الموحد (Unified Audit)",
        subDomain: "التدقيق الداخلي المشترك",
        standardClause: "ISO 27001 Clause 9.2 / ISO 27701 Clause 5.7",
        crossFrameworkMapping: "ISO 27001 | ISO 27701 | ISO 19011 | NCA ECC-1-6",
        title: "برنامج التدقيق الداخلي المشترك لعائلة ISO 27000",
        titleEn: "Combined Internal Audit Program for ISO 27000 Series",
        description: "تخطيط وتنفيذ عمليات التدقيق الداخلي لتقييم فاعلية الضوابط الأمنية والخصوصية والسحابية في دورة تدقيق واحدة وفق إرشادات ISO 19011.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "منظومة ISO 27000",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "خطة وجدول التدقيق الداخلي السنوي المعتمد",
          "استمارات فحص الضوابط المشتركة وأوراق العمل",
          "تقرير التدقيق الختامي وسجل معالجة حالات عدم المطابقة"
        ],
        remediationPlan: "تأهيل مدققين داخليين إضافيين معتمدين في معيار ISO 27701.",
        responsibleRole: "رئيس فريق المراجعة الداخلية & التدقيق",
        slaDays: 25
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 3. ISO 42001 AI Management Toolkit — نظام إدارة الذكاء الاصطناعي
  // -------------------------------------------------------------------------
  {
    id: "ISO-42001-AI-DETAIL",
    code: "ISO-42001:2023",
    nameArabic: "نظام إدارة حوكمة ومخاطر الذكاء الاصطناعي (ISO/IEC 42001:2023 AIMS)",
    nameEnglish: "ISO/IEC 42001:2023 Artificial Intelligence Management System Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO/IEC) / الهيئة السعودية للبيانات والذكاء الاصطناعي (SDAIA)",
    version: "ISO/IEC 42001:2023 First Edition + Annex A/B Controls",
    scope: "كافة أنظمة ونماذج الذكاء الاصطناعي التوليدي والتقليدي وسلاسل إمداد خوارزميات ML/DL والبيانات التدريبية",
    summary: "الحقيبة القياسية الأولى من نوعها عالمياً لتطبيق نظام إدارة الذكاء الاصطناعي (AIMS) وفق المعيار الدولي الجديد ISO/IEC 42001:2023 ومبادئ أخلاقيات الذكاء الاصطناعي الصادرة من سدايا وضوابط NCA AICC، لإدارة دورة حياة النماذج، والشفافية، والعدالة، والحد من الهلوسة والتحيز والهجمات العدائية.",
    domainsCount: 5,
    subControlsCount: 35,
    keyPillars: [
      {
        title: "حوكمة وسياسات الذكاء الاصطناعي (AI Governance & Policies)",
        description: "سياسة استخدام الذكاء الاصطناعي المسؤول، مصفوفة الأدوار القيادية، والتوافق مع استراتيجية المنشأة.",
        controlsCount: 8,
        integrationBenefit: "وضع أطر واضحة لاستخدام وتطوير الذكاء الاصطناعي ومنع الاستخدام العشوائي الظلي Shadow AI."
      },
      {
        title: "تقييم أثر ومخاطر الذكاء الاصطناعي (AI Risk & Impact Assessment - AI-PIA)",
        description: "تقييم مخاطر التحيز، والهلوسة، وتزييف الهوية، والأثر على حقوق الإنسان والبيانات الشخصية.",
        controlsCount: 8,
        integrationBenefit: "إدارة المخاطر النظامية والأخلاقية والسمعية قبل نشر النماذج في بيئات الإنتاج."
      },
      {
        title: "جودة وأمان بيانات التدريب (Training Data Quality & Integrity)",
        description: "حوكمة بيانات التدريب، سلامة المصادر، خلو البيانات من التسميم Data Poisoning، ومنع تسريب بيانات PII.",
        controlsCount: 6,
        integrationBenefit: "ضمان مخرجات ذكاء اصطناعي دقيقة وموثوقة خالية من الانحرافات."
      },
      {
        title: "أمن نماذج الذكاء الاصطناعي والدفاع السيبراني (AI Cybersecurity & Robustness)",
        description: "حماية النماذج من هجمات حقن الأوامر Prompt Injection، وسرقة الأوزان Model Inversion، والتسميم.",
        controlsCount: 7,
        integrationBenefit: "صمود النماذج التوليدية ضد محاولات الاختراق والتلاعب بالنتائج."
      },
      {
        title: "الشفافية وقابلية التفسير والمساءلة (Transparency, Explainability & Audit)",
        description: "شرح قرارات الذكاء الاصطناعي للمستخدمين، وتوثيق سجلات الاستدلال، والتحقق البشري Human-in-the-Loop.",
        controlsCount: 6,
        integrationBenefit: "تعزيز الثقة وامتثال المنشأة للوائح الوطنية والدولية المنظمة للذكاء الاصطناعي."
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حصر أنظمة الذكاء الاصطناعي وتحديد النطاق (Discover)",
        title: "حصر كافة نماذج وأدوات الذكاء الاصطناعي المستخدمة وتصنيف مستويات الخطورة",
        tasks: [
          "إعداد سجل جرد شامل لكافة أنظمة ونماذج الذكاء الاصطناعي (AI System Inventory Register).",
          "تصنيف النماذج وفق مصفوفة الخطورة (مخاطر غير مقبولة، عالية، محدودة، دنيا).",
          "صياغة واعتماد سياسة الاستخدام المقبول للذكاء الاصطناعي التوليدي من الإدارة العليا."
        ]
      },
      {
        phase: "المرحلة الثانية: تقييم أثر ومخاطر الذكاء الاصطناعي (Assess)",
        title: "تنفيذ تقييم الأثر الأخلاقي والنظامي AI-PIA ومراجعة بيانات التدريب",
        tasks: [
          "إجراء تقييم أثر الذكاء الاصطناعي (AI Impact Assessment) على الأفراد والعمليات.",
          "فحص بيانات التدريب والاختبار للتأكد من خلوها من الانحياز والبيانات الشخصية المحمية.",
          "اعتماد بيان تطبيقية ضوابط الذكاء الاصطناعي (ISO 42001 Statement of Applicability)."
        ]
      },
      {
        phase: "المرحلة الثالثة: تطبيق ضوابط الأمان والشفافية (Implement)",
        title: "تفعيل الدفاعات السيبرانية للنماذج وآليات الرقابة البشرية والتدقيق",
        tasks: [
          "تطبيق جدران الحماية للنماذج التوليدية وفلاتر منع حقن الأوامر (Prompt Firewalls).",
          "تفعيل بروتوكول الرقابة البشرية في القرارات الحساسة (Human-in-the-Loop Protocol).",
          "توثيق بطاقات وصف النماذج الشفافة (Model Cards & Datasheets for Datasets)."
        ]
      },
      {
        phase: "المرحلة الرابعة: المراقبة والتحسين والشهادة (Assure)",
        title: "التدقيق الداخلي المستقل والحصول على شهادة الاعتماد ISO 42001",
        tasks: [
          "تنفيذ التدقيق الداخلي لنظام إدارة الذكاء الاصطناعي AIMS وفق إرشادات ISO 42001.",
          "مراقبة انحراف النماذج (Model Drift) ومعدلات الهلوسة وإجراء إعادة الضبط المستمر.",
          "استكمال تدقيق الاعتماد مع الجهة المانحة لشهادة ISO/IEC 42001:2023."
        ]
      }
    ],
    officialDeliverables: [
      {
        title: "بيان التطبيقية المعتمد لضوابط الذكاء الاصطناعي (ISO 42001 AIMS Statement of Applicability)",
        filename: "ISO_42001_AIMS_Statement_of_Applicability_SoA.xlsx",
        type: "matrix",
        extension: "xlsx",
        description: "مصفوفة الـ 38 ضابطاً وفق الملحقين Annex A و Annex B مع توثيق الأدلة وخطة التطبيق."
      },
      {
        title: "دليل وسياسة حوكمة الذكاء الاصطناعي المسؤول (Responsible AI Governance Manual & Policy)",
        filename: "ISO_42001_Responsible_AI_Governance_Manual.docx",
        type: "policy",
        extension: "docx",
        description: "الدليل التنظيمي الشامل لحوكمة الذكاء الاصطناعي والمبادئ الأخلاقية ومصفوفة الصلاحيات."
      },
      {
        title: "سجل جرد أنظمة الذكاء الاصطناعي وتقييم الأثر والمخاطر (AI Inventory & AI-PIA Register)",
        filename: "ISO_42001_AI_Inventory_and_Impact_Assessment.xlsx",
        type: "register",
        extension: "xlsx",
        description: "سجل جرد النماذج وتصنيف مستويات الخطورة ونتائج تقييم الأثر AI-PIA وخطط المعالجة."
      },
      {
        title: "بطاقة وصف النماذج وتقرير فحص العدالة والهلوسة (Model Card & AI Fairness Audit Report)",
        filename: "ISO_42001_Model_Card_and_Fairness_Audit_Report.docx",
        type: "report",
        extension: "docx",
        description: "تقرير الفحص التقني للنماذج وقياس معدلات الدقة والتحيز واختبارات الصمود السيبراني."
      }
    ],
    subControls: [
      {
        id: "AIM-01",
        code: "ISO42k-5.2",
        domain: "حوكمة الذكاء الاصطناعي (AI Governance)",
        subDomain: "سياسة الذكاء الاصطناعي المعتمدة",
        standardClause: "ISO 42001:2023 Clause 5.2 / SDAIA AI Ethics",
        crossFrameworkMapping: "NCA AICC-1-1 | SDAIA AI Ethics | EU AI Act Article 4",
        title: "سياسة حوكمة واستخدام الذكاء الاصطناعي المسؤول المعتمدة",
        titleEn: "Artificial Intelligence Policy & Ethical Guidelines",
        description: "صياغة واعتماد سياسة مؤسسية تلزم كافة الإدارات بالمبادئ الأخلاقية للذكاء الاصطناعي والشفافية ومنع الاستخدام غير المصرح به للنماذج الخارجية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الذكاء الاصطناعي AIMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "وثيقة سياسة الذكاء الاصطناعي المعتمدة من مجلس الإدارة",
          "دليل الاستخدام المقبول لأدوات الذكاء الاصطناعي التوليدي",
          "تشكيل لجنة أخلاقيات وحوكمة الذكاء الاصطناعي"
        ],
        remediationPlan: "تحديث السياسة لتشمل إرشادات وكلاء الذكاء الاصطناعي الذاتيين AI Agents.",
        responsibleRole: "رئيس حوكمة الذكاء الاصطناعي & CISO",
        slaDays: 14
      },
      {
        id: "AIM-02",
        code: "ISO42k-6.1.2",
        domain: "تقييم المخاطر (AI Risk Management)",
        subDomain: "تقييم أثر الذكاء الاصطناعي AI-PIA",
        standardClause: "ISO 42001:2023 Clause 6.1.2 / Annex A.5",
        crossFrameworkMapping: "NCA AICC-1-2 | PDPL DPIA | ISO 31000",
        title: "تقييم الأثر والمخاطر لأنظمة الذكاء الاصطناعي (AI Impact Assessment - AI-PIA)",
        titleEn: "AI System Impact & Risk Assessment",
        description: "إجراء تقييم ممنهج لأثر كل نظام ذكاء اصطناعي قبل تطويره أو شرائه لتحديد المخاطر على سلامة القرارات والخصوصية والعدالة الاجتماعية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الذكاء الاصطناعي AIMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سجل تقييمات الأثر AI-PIA المعتمدة لكافة النماذج المطبقة",
          "مصفوفة تصنيف مستويات خطورة أنظمة الذكاء الاصطناعي",
          "إجراءات معالجة المخاطر وخطة تخفيف الأثر الضار"
        ],
        remediationPlan: "ربط تقييم أثر الذكاء الاصطناعي ببوابة إدارة مشاريع التقنية EPMO.",
        responsibleRole: "مدير مخاطر الذكاء الاصطناعي & DPO",
        slaDays: 20
      },
      {
        id: "AIM-03",
        code: "ISO42k-A.6.2",
        domain: "بيانات التدريب (Data for AI)",
        subDomain: "جودة وسلامة بيانات التدريب",
        standardClause: "ISO 42001:2023 Annex A.6.2 / ISO 8000",
        crossFrameworkMapping: "NDMO Data Quality | NCA DCC-1-3 | ISO 8000-61",
        title: "حوكمة وجودة بيانات تدريب واختبار النماذج (Data Quality for AI)",
        titleEn: "Quality & Provenance of AI Training & Testing Data",
        description: "التحقق من موثوقية مصادر البيانات التدريبية واكتمالها وخلوها من الأخطاء والتحيز وتوثيق سلاسل نسب البيانات (Data Provenance & Lineage).",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الذكاء الاصطناعي AIMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        requiredEvidence: [
          "سجل توثيق مصادر بيانات التدريب (Datasheets for Datasets)",
          "تقارير فحص جودة البيانات الإحصائية وخلوها من الانحراف",
          "عقود وتراخيص استخدام مجموعات البيانات الخارجية"
        ],
        remediationPlan: "تطبيق أدوات الفحص الإحصائي الآلي للبيانات قبل إدخالها في خط التدريب.",
        responsibleRole: "كبير علماء البيانات & Data Steward",
        slaDays: 25
      },
      {
        id: "AIM-04",
        code: "ISO42k-A.9.2",
        domain: "الأمن السيبراني للذكاء الاصطناعي (AI Security)",
        subDomain: "الحماية من الهجمات العدائية",
        standardClause: "ISO 42001:2023 Annex A.9.2 / NCA AICC",
        crossFrameworkMapping: "NCA AICC-2-1 | MITRE ATLAS | OWASP Top 10 for LLMs",
        title: "حماية النماذج التوليدية من هجمات حقن الأوامر وتسميم البيانات",
        titleEn: "Adversarial Robustness & Prompt Injection Defense",
        description: "تطبيق طبقات حماية سيبرانية لاكتشاف وحظر هجمات Prompt Injection وتسميم البيانات Data Poisoning ومحاولات استخراج أوزان النماذج والبيانات الحساسة.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الذكاء الاصطناعي AIMS",
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 4,
        requiredEvidence: [
          "تقارير اختبار الاختراق السيبراني للنماذج (AI Red Teaming Reports)",
          "تطبيق جدار حماية الأوامر (LLM Gateway / Guardrails)",
          "سجلات رصد محاولات كسر الحماية Jailbreak والتصدي لها"
        ],
        remediationPlan: "تحديث فلاتر Guardrails للتعامل مع أحدث أساليب الهجمات متعدية الوسائط.",
        responsibleRole: "مهندس الأمن السيبراني للذكاء الاصطناعي",
        slaDays: 15
      },
      {
        id: "AIM-05",
        code: "ISO42k-A.7.2",
        domain: "الشفافية والتفسير (Explainability)",
        subDomain: "قابلية تفسير القرارات والخوارزميات",
        standardClause: "ISO 42001:2023 Annex A.7.2 / SDAIA Principles",
        crossFrameworkMapping: "SDAIA AI Ethics | EU AI Act Art 13 | NCA AICC-3-1",
        title: "توفير التفسير المنطقي لقرارات الذكاء الاصطناعي (AI Explainability - XAI)",
        titleEn: "Explainability of AI System Decisions & Outputs",
        description: "تمكين المستخدمين وأصحاب المصلحة من فهم العوامل والمحددات التي أدت إلى اتخاذ النظام لقرار معين بواسطة أدوات التفسير (SHAP / LIME).",
        integrationLevel: "توافق رباعي متقدم",
        targetSystem: "الذكاء الاصطناعي AIMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        requiredEvidence: [
          "واجهات وقنوات تقديم التفسير للمستخدمين النهائيين",
          "تقارير قياس قابلية التفسير للنماذج الحرجة (XAI Reports)",
          "توثيق بطاقات النماذج الشفافة (Model Cards)"
        ],
        remediationPlan: "إتاحة ميزة طلب المراجعة البشرية الفورية لأي قرار آلي يؤثر على المستفيد.",
        responsibleRole: "مهندس خوارزميات الذكاء الاصطناعي & CISO",
        slaDays: 20
      },
      {
        id: "AIM-06",
        code: "ISO42k-A.8.4",
        domain: "الرقابة والمساءلة (Human Oversight)",
        subDomain: "التدخل البشري في القرارات الحساسة",
        standardClause: "ISO 42001:2023 Annex A.8.4 / Human-in-the-Loop",
        crossFrameworkMapping: "SDAIA AI Ethics | PDPL Automated Decisions | NCA AICC",
        title: "تفعيل بروتوكول الرقابة البشرية الإلزامية (Human-in-the-Loop - HITL)",
        titleEn: "Human Oversight & Intervention Protocol",
        description: "ضمان وجود مراجعة ومصادقة بشرية مؤهلة قبل اعتماد أو تنفيذ القرارات ذات الأثر المالي أو القانوني أو الصحي الصادرة من خوارزميات الذكاء الاصطناعي.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الذكاء الاصطناعي AIMS",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "إجراءات تشغيل بروتوكول الرقابة البشرية HITL المعتمدة",
          "سجلات اعتراض وتعديل القرارات الآلية من قبل الموظفين المختصين",
          "مصفوفة الصلاحيات الخاصة بالاعتماد البشري للقرارات الحرجة"
        ],
        remediationPlan: "تنظيم ورش تدريبية للموظفين المشرفين على مخرجات الذكاء الاصطناعي.",
        responsibleRole: "مدير العمليات & رئيس حوكمة الذكاء الاصطناعي",
        slaDays: 10
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 4. Unified 5-Framework Compliance Toolkit — الامتثال الموحد لخمسة أطر
  // -------------------------------------------------------------------------
  {
    id: "UNIFIED-5-FRAMEWORK-DETAIL",
    code: "UNIFIED-5-ISO-GRC",
    nameArabic: "منظومة الامتثال الموحد لخمسة أطر دولية (Unified 5-Framework ISO Toolkit)",
    nameEnglish: "Unified 5-Framework Compliance Framework (ISO 27001 + 22301 + 31000 + 20000 + 9001)",
    authority: "المنظمة الدولية للمعايير (ISO Integrated Management Systems IMS)",
    version: "Annex SL High-Level Structure (HLS) Edition 2024",
    scope: "المنشأة بالكامل: الحوكمة المؤسسية، الأمن، الاستمرارية، المخاطر، جودة الخدمات، وإدارة الجودة الشاملة",
    summary: "نظام الإدارة المتكامل الشامل (IMS) المبني على الهيكل الموحد Annex SL الذي يدمج خمسة معايير دولية كبرى (ISO 27001 لأمن المعلومات، ISO 22301 لاستمرارية الأعمال، ISO 31000 لإدارة المخاطر، ISO 20000 لخدمات التقنية، و ISO 9001 لإدارة الجودة) في منصة حوكمة واحدة تقلص الجهد الرقابي بنسبة 60% وتوحد سياسات ومراجعات الإدارة العليا.",
    domainsCount: 5,
    subControlsCount: 38,
    keyPillars: [
      {
        title: "القيادة والحوكمة الاستراتيجية الموحدة (Integrated Leadership & Governance)",
        description: "سياسة الإدارة المتكاملة، ميثاق المسؤوليات، وسياق المنظمة المشترك وفق بنود HLS 4 & 5.",
        controlsCount: 8,
        integrationBenefit: "صياغة استراتيجية مؤسسية واحدة تشمل الجودة والأمن والاستمرارية والخدمات والمخاطر."
      },
      {
        title: "إدارة المخاطر والفرص الشاملة (Unified Enterprise Risk Management)",
        description: "تقييم موحد لمخاطر العمليات، والأمن، والتقنية، وسلاسل الإمداد، والأزمات وفق ISO 31000.",
        controlsCount: 8,
        integrationBenefit: "سجل مخاطر مركزي ERM يغذي كافة أنظمة الإدارة المتخصصة بدون تكرار."
      },
      {
        title: "العمليات والتشغيل المتكامل (Integrated Operations & Service Delivery)",
        description: "دمج عمليات تقديم الخدمات التقنية ISO 20000، وضوابط الجودة ISO 9001، والضوابط الأمنية ISO 27001.",
        controlsCount: 8,
        integrationBenefit: "سلاسة في الإجراءات التشغيلية وضمان معايير الجودة والأمان في كل مرحلة."
      },
      {
        title: "الصمود والاستمرارية والجاهزية للطوارئ (Enterprise Resilience & Continuity)",
        description: "خطط التعافي وإدارة الأزمات ISO 22301 مدمجة مع خطط الطوارئ الأمنية والخدمية.",
        controlsCount: 7,
        integrationBenefit: "استجابة موحدة للحوادث تضمن استمرار العمليات الحيوية وجودة الخدمات."
      },
      {
        title: "التدقيق المتكامل والتحسين المستمر (Combined Audit & Continuous Improvement)",
        description: "برنامج تدقيق داخلي خماسي مشترك، مراجعة الإدارة الموحدة، وسجل معالجة عدم المطابقة CAP.",
        controlsCount: 7,
        integrationBenefit: "تنفيذ جولة تدقيق سنوية واحدة تغطي المعايير الخمسة وتصدر تقريراً موحداً للمجلس."
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: الدمج المؤسسي والهيكلة (Integration Design)",
        title: "توحيد سياسات الإدارة وسياق المنظمة ومصفوفة أصحاب المصلحة للخمسة معايير",
        tasks: [
          "صياغة واعتماد سياسة الإدارة المتكاملة الموحدة (Integrated Management Policy - IMS).",
          "دمج مصفوفات الصلاحيات والأدوار القيادية للأنظمة الخمسة وتجنب الازدواجية.",
          "تحديد نطاق تطبيق نظام الإدارة المتكامل وتوثيق الهيكل التنظيمي الموحد."
        ]
      },
      {
        phase: "المرحلة الثانية: بناء سجل المخاطر والعمليات المشتركة (Harmonize Processes)",
        title: "تصميم الإجراءات التشغيلية المدمجة وسجل المخاطر المؤسسي الشامل ERM",
        tasks: [
          "بناء سجل المخاطر المؤسسي الموحد (Enterprise Risk Register) يدمج 31000 و 27005 و BIA.",
          "دمج إجراءات إدارة التغيير والحوادث والشكاوى بين أنظمة الجودة 9001 والخدمات 20000 والأمن 27001.",
          "إعداد مصفوفة الضوابط المتقاطعة الخماسية وتوزيع الأدوار التنفيذية."
        ]
      },
      {
        phase: "المرحلة الثالثة: التدقيق الخماسي المدمج ومراجعة الإدارة (Unified Audit)",
        title: "تنفيذ جولة التدقيق الداخلي الشاملة وعقد اجتماع مراجعة الإدارة العليا الموحد",
        tasks: [
          "تنفيذ التدقيق الداخلي المشترك للخمسة معايير في دورة تدقيق واحدة وفق ISO 19011.",
          "عقد اجتماع مراجعة الإدارة العليا الموحد (Unified Management Review) برئاسة الرئيس التنفيذي.",
          "متابعة إغلاق تقارير عدم المطابقة المدمجة وتحديث مؤشرات الأداء والجاهزية."
        ]
      },
      {
        phase: "المرحلة الرابعة: الشهادات المعتمدة والتميز المؤسسي (Integrated Certification)",
        title: "التقدم للجهات المانحة لإجراء التدقيق الخارجي المشترك ومنح الشهادات",
        tasks: [
          "تنفيذ التدقيق الخارجي المشترك لأنظمة IMS مع توفير 50% من تكاليف ورسوم التدقيق.",
          "الحصول على الشهادات الدولية المعتمدة (ISO 27001 / ISO 22301 / ISO 20000 / ISO 9001).",
          "تطبيق مبادرات التحسين المستمر وضمان استدامة التميز المؤسسي الشامل."
        ]
      }
    ],
    officialDeliverables: [
      {
        title: "مصفوفة الامتثال الخماسية الموحدة (Unified 5-ISO Master Compliance Crosswalk)",
        filename: "Unified_5_Framework_Master_Compliance_Crosswalk.xlsx",
        type: "matrix",
        extension: "xlsx",
        description: "مصفوفة متقدمة تدمج ضوابط المعايير الخمسة وتحدد المتطلبات المشتركة ونسب الاستيفاء."
      },
      {
        title: "دليل نظام الإدارة المتكامل الشامل (Integrated Management System Manual - IMS)",
        filename: "Unified_Integrated_Management_System_IMS_Manual.docx",
        type: "policy",
        extension: "docx",
        description: "الدليل التنظيمي الموحد الذي يحكم سياسات وإجراءات المنشأة وفق هيكل Annex SL."
      },
      {
        title: "سجل المخاطر المؤسسية الموحد ERM (Enterprise Risk & Business Impact Register)",
        filename: "Unified_Enterprise_Risk_and_BIA_Register.xlsx",
        type: "register",
        extension: "xlsx",
        description: "سجل حصر المخاطر المؤسسية والاستراتيجية والتشغيلية والأمنية والخدمية واستمرارية الأعمال."
      },
      {
        title: "تقرير المراجعة الإدارية والتدقيق الداخلي الموحد (Unified Management Review & Audit Report)",
        filename: "Unified_Management_Review_and_Audit_Report.docx",
        type: "report",
        extension: "docx",
        description: "تقرير المراجعة السنوي الشامل للإدارة العليا ومحاضر التدقيق الخماسي المدمج وخطط التحسين."
      }
    ],
    subControls: [
      {
        id: "U5-01",
        code: "IMS-5.1",
        domain: "القيادة والحوكمة (Integrated Leadership)",
        subDomain: "التزام الإدارة العليا والسياسة الموحدة",
        standardClause: "ISO 9001/27001/22301/20000 Clause 5.1 & 5.2",
        crossFrameworkMapping: "Annex SL Common HLS | ISO 9001 | ISO 27001 | ISO 22301 | ISO 20000",
        title: "سياسة نظام الإدارة المتكامل الموحدة والالتزام القيادي (IMS Policy)",
        titleEn: "Unified Integrated Management Policy & Executive Commitment",
        description: "إصدار سياسة إدارية موحدة معتمدة من مجلس الإدارة تدمج التزامات الجودة، أمن المعلومات، استمرارية الأعمال، إدارة الخدمات، وإدارة المخاطر.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الامتثال الخماسي الموحد",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "وثيقة سياسة الإدارة المتكاملة IMS المعتمدة والمنشورة",
          "محاضر اجتماعات المجلس واللجان الإشرافية لأنظمة الإدارة",
          "ميثاق التزام القيادة العليا بتوفير الموارد الكافية"
        ],
        remediationPlan: "نشر ملخص السياسة في كافة المكاتب والمنصات الرقمية للمنشأة.",
        responsibleRole: "الرئيس التنفيذي & مدير الحوكمة والمخاطر",
        slaDays: 15
      },
      {
        id: "U5-02",
        code: "IMS-6.1",
        domain: "إدارة المخاطر والفرص (Integrated Risk Management)",
        subDomain: "تقييم المخاطر والفرص المؤسسية الشامل",
        standardClause: "ISO 31000:2018 / Annex SL Clause 6.1",
        crossFrameworkMapping: "ISO 31000 | ISO 27005 | ISO 22301 BIA | ISO 9001 Risk-Based Thinking",
        title: "منهجية وسجل إدارة المخاطر المؤسسية الموحد (Enterprise Risk Management - ERM)",
        titleEn: "Integrated Enterprise Risk & Opportunity Management Methodology",
        description: "تطبيق إطار موحد لإدارة المخاطر المؤسسية ERM يغطي المخاطر الاستراتيجية، التشغيلية، الأمنية، استمرارية الأعمال، ومخاطر تقديم الخدمات التقنية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الامتثال الخماسي الموحد",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "دليل منهجية إدارة المخاطر المؤسسية ERM المعتمد",
          "سجل المخاطر الموحد الشامل لكافة الإدارات والأنشطة",
          "تقارير المخاطر الربع سنوية المرفوعة للجنة المراجعة والمخاطر"
        ],
        remediationPlan: "ربط مستهدفات شهية المخاطر بقرارات الاستثمار والتعاقدات الكبرى.",
        responsibleRole: "رئيس إدارة المخاطر المؤسسية (CRO)",
        slaDays: 20
      },
      {
        id: "U5-03",
        code: "IMS-8.1",
        domain: "العمليات والتشغيل (Integrated Operations)",
        subDomain: "إدارة التغيير الموحدة للأنظمة والعمليات",
        standardClause: "ISO 9001 8.5.6 / ISO 20000 8.5 / ISO 27001 A.8.32",
        crossFrameworkMapping: "ISO 9001 | ISO 20000 | ISO 27001 | ITIL 4 Change Enablement",
        title: "إجراءات إدارة التغيير والتحكم في الإطلاقات الموحدة (Integrated Change Management)",
        titleEn: "Unified Change & Release Management Process",
        description: "إجراء موحد لإدارة طلبات التغيير يقيّم أثر التغيير على جودة العمليات، الأثر الأمني، واستمرارية الخدمات، والتوافق مع متطلبات العملاء قبل الاعتماد.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الامتثال الخماسي الموحد",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        requiredEvidence: [
          "ميثاق واجتماعات لجنة اعتماد التغييرات CAB",
          "سجلات طلبات التغيير RFC وتقييمات الأثر الأمني والتشغيلي",
          "خطط التراجع في حالات الفشل (Rollback Plans)"
        ],
        remediationPlan: "أتمتة تقييم مخاطر التغيير داخل نظام إدارة تذاكر الخدمة ITSM.",
        responsibleRole: "مدير التغيير & مدير العمليات التقنية",
        slaDays: 14
      },
      {
        id: "U5-04",
        code: "IMS-8.4",
        domain: "سلاسل الإمداد والمشتريات (Supply Chain & Vendors)",
        subDomain: "تقييم وحوكمة الموردين والشركاء",
        standardClause: "ISO 9001 8.4 / ISO 27001 A.5.19 / ISO 20000 8.3.4",
        crossFrameworkMapping: "ISO 9001 | ISO 27001 | ISO 20000 | NCA ECC-4-1 | SAMA",
        title: "حوكمة وتقييم الموردين وسلاسل الإمداد الموحدة (Third-Party Risk Management)",
        titleEn: "Integrated Supplier & Third-Party Risk Governance",
        description: "معايير موحدة لتأهيل وتقييم الموردين تغطي الجودة الفنية، الملاءة المالية، الامتثال لأمن المعلومات، واتفاقيات مستوى الخدمة SLA وملاحق حماية البيانات.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الامتثال الخماسي الموحد",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سجل تقييم مخاطر الموردين والشركاء TPRM",
          "ملاحق اتفاقيات مستوى الخدمة وملاحق أمن وسرية البيانات",
          "تقارير التدقيق السنوي على الموردين الاستراتيجيين"
        ],
        remediationPlan: "إلزام كافة الموردين بتوقيع تعهد الالتزام بضوابط استمرارية الأعمال.",
        responsibleRole: "مدير المشتريات & CISO",
        slaDays: 21
      },
      {
        id: "U5-05",
        code: "IMS-9.2",
        domain: "التدقيق والمراجعة (Integrated Evaluation)",
        subDomain: "التدقيق الداخلي الخماسي المشترك",
        standardClause: "ISO 9001/27001/22301/20000 Clause 9.2",
        crossFrameworkMapping: "ISO 19011:2018 | Combined Audit for 5 Standards",
        title: "برنامج التدقيق الداخلي المشترك للخمسة معايير الدولية",
        titleEn: "Combined Internal Audit Program for 5 Standards",
        description: "إجراء عمليات تدقيق داخلي مدمجة تقيّم امتثال العمليات لمتطلبات المعايير الخمسة في جولة تدقيق موحدة تقلل إرباك الإدارات التشغيلية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الامتثال الخماسي الموحد",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "الخطة السنوية المعتمدة للتدقيق المدمج",
          "قوائم التحقق وأوراق عمل التدقيق الداخلي الموحدة",
          "تقرير التدقيق الختامي الشامل وسجل خطط المعالجة CAP"
        ],
        remediationPlan: "تأهيل مدققي الجودة والأمن للحصول على شهادات Lead Auditor مدمجة.",
        responsibleRole: "رئيس فريق التدقيق الداخلي الموحد",
        slaDays: 30
      },
      {
        id: "U5-06",
        code: "IMS-10.2",
        domain: "التحسين المستمر (Continuous Improvement)",
        subDomain: "إدارة عدم المطابقة والإجراءات التصحيحية",
        standardClause: "ISO 9001/27001/22301/20000 Clause 10.2",
        crossFrameworkMapping: "Annex SL Common HLS | Unified CAP System",
        title: "سجل ونظام إدارة الإجراءات التصحيحية الموحد (Unified CAP System)",
        titleEn: "Unified Non-Conformity & Corrective Action System",
        description: "نظام مركزي لتسجيل وتحليل الأسباب الجذرية لحالات عدم المطابقة وحوادث الأمن وانقطاع الخدمات وشكاوى العملاء ومتابعة إغلاق الإجراءات التصحيحية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "الامتثال الخماسي الموحد",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سجل حالات عدم المطابقة والإجراءات التصحيحية الموحد CAP",
          "تقارير تحليل الأسباب الجذرية (RCA) للحوادث الجوهرية",
          "مؤشرات إغلاق الملاحظات ونسب الإنجاز الزمنية"
        ],
        remediationPlan: "أتمتة إرسال إشعارات التصعيد التلقائي للملاحظات المتأخرة عن موعدها.",
        responsibleRole: "مدير الجودة والتحسين المستمر & GRC",
        slaDays: 10
      }
    ]
  },

  // -------------------------------------------------------------------------
  // 5. NCA ECC + AICC + DCC + ISO 42001 Unified — التوافق الخماسي الوطني والدولي
  // -------------------------------------------------------------------------
  {
    id: "NCA-ISO-NATIONAL-UNIFIED-DETAIL",
    code: "NCA-SDAIA-ISO-UNIFIED",
    nameArabic: "منظومة التوافق الخماسي الوطني والدولي (NCA ECC + AICC + DCC + PDPL + ISO 42001)",
    nameEnglish: "Saudi National-International 5-Way Framework (NCA ECC + AICC + DCC + PDPL + ISO 42001)",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA) / سدايا (SDAIA) / الآيزو الدولية (ISO)",
    version: "National-International Unified Crosswalk 2026",
    scope: "الامتثال السيبراني الوطني، حوكمة الذكاء الاصطناعي، حماية البيانات والخصوصية، والشهادات الدولية",
    summary: "المنظومة الوطنية الرائدة التي تدمج وتوفق بين الضوابط الأساسية للأمن السيبراني (NCA ECC-1:2018)، وضوابط الأمن السيبراني للذكاء الاصطناعي (NCA AICC-1:2024)، وضوابط أمن البيانات (NCA DCC-1:2022)، ونظام حماية البيانات الشخصية السعودي (PDPL)، والمعيار الدولي لنظام إدارة الذكاء الاصطناعي (ISO/IEC 42001:2023) في مصفوفة رقابية سيادية موحدة.",
    domainsCount: 5,
    subControlsCount: 40,
    keyPillars: [
      {
        title: "الضوابط السيبرانية الأساسية والقيادية (National Core Cybersecurity)",
        description: "التوافق مع ضوابط NCA ECC الأساسية، الاستراتيجية، إدارة الهويات، والتشفير وحماية الأنظمة.",
        controlsCount: 10,
        integrationBenefit: "ضمان الامتثال السيادي لمتطلبات الأمن السيبراني الإلزامية في المملكة."
      },
      {
        title: "أمن وسيادة الذكاء الاصطناعي (AI Cybersecurity & Sovereignty)",
        description: "دمج ضوابط NCA AICC مع معيار ISO 42001 ومبادئ سدايا لحماية النماذج والبنية التحتية للحوسبة.",
        controlsCount: 8,
        integrationBenefit: "حماية نماذج الذكاء الاصطناعي الوطنية وتأمين خوارزميات الاستدلال والبيانات الحساسة."
      },
      {
        title: "ضوابط أمن وتصنيف البيانات الوطنية (National Data Cybersecurity - NCA DCC)",
        description: "تطبيق ضوابط أمن البيانات طوال دورة حياتها، التشفير السيادي، وعزل بيئات المعالجة الحساسة.",
        controlsCount: 8,
        integrationBenefit: "حماية محكمة للبيانات الحكومية وبيانات القطاع الخاص وفق سياسات التصنيف الوطنية."
      },
      {
        title: "حماية الخصوصية ونقل البيانات (PDPL & Privacy Governance)",
        description: "التوافق التام مع نظام حماية البيانات الشخصية ولوائحه التنفيذية وقواعد نقل البيانات عبر الحدود.",
        controlsCount: 7,
        integrationBenefit: "منع الغرامات وحماية حقوق أصحاب البيانات الشخصية في كافة المعالجات والذكاء الاصطناعي."
      },
      {
        title: "الرقابة والامتثال والتقارير الرقابية (National Regulatory Reporting)",
        description: "مؤشرات الامتثال الموحدة للبوابات الوطنية (منصة حصين، بوابة سدايا، والتقارير التنفيذية).",
        controlsCount: 7,
        integrationBenefit: "توليد تقارير الامتثال الوطنية والدولية بضغطة زر واحدة دون ازدواجية."
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حصر الالتزامات والتقييم الوطني الموحد (Baseline Assessment)",
        title: "مطابقة وضع المنشأة مع الضوابط الوطنية الخمسة وتحديد فجوات الامتثال المشتركة",
        tasks: [
          "تطبيق مصفوفة التوافق الوطني الخماسي الشاملة لتحديد نسبة الامتثال الحالية.",
          "حصر الأصول والأنظمة والبيانات الخاضعة لضوابط NCA وضوابط سدايا ونظام PDPL.",
          "صياغة خطة العمل الوطنية الموحدة لسد الفجوات الرقابية (Unified National CAP)."
        ]
      },
      {
        phase: "المرحلة الثانية: تطبيق الضوابط المشتركة للبيانات والذكاء الاصطناعي (Harmonized Controls)",
        title: "تفعيل الضوابط التقنية لأمن البيانات DCC وضوابط الذكاء الاصطناعي AICC و ISO 42001",
        tasks: [
          "تطبيق معايير التشفير المعتمدة من NCA على البيانات في حالة السكون والنقل.",
          "تفعيل فلاتر الحماية للنماذج التوليدية وفحص مقاومة هجمات التسميم وحقن الأوامر.",
          "إعداد واعتماد سجل أنشطة المعالجة RoPA وسجل أنظمة الذكاء الاصطناعي المدمج."
        ]
      },
      {
        phase: "المرحلة الثالثة: الفحص التقني والتحقق المستقل (Vulnerability & Red Teaming)",
        title: "إجراء فحوصات الثغرات واختبارات الاختراق للأنظمة التقليدية ونماذج الذكاء الاصطناعي",
        tasks: [
          "تنفيذ اختبار الاختراق السيبراني للأنظمة والبنى التحتية وفق متطلبات NCA ECC.",
          "إجراء فحص أمني واختبارات صمود للنماذج الذكية وفق أطر NCA AICC و MITRE ATLAS.",
          "إجراء تدقيق الامتثال لنظام حماية البيانات الشخصية ولوائح نقل البيانات الدولية."
        ]
      },
      {
        phase: "المرحلة الرابعة: التقارير السيادية والجاهزية للتدقيق الوطني (National Assurance)",
        title: "إعداد ملفات الامتثال الرسمية للبوابات الوطنية ورفع تقارير الامتثال المعتمدة",
        tasks: [
          "استكمال ورفع استمارات الامتثال عبر منصة حصين التابعة للهيئة الوطنية للأمن السيبراني.",
          "إعداد ملف الإفصاح والامتثال السنوي لمتطلبات الهيئة السعودية للبيانات والذكاء الاصطناعي.",
          "عرض التقرير المتكامل على مجلس الإدارة ولجنة المراجعة واعتماد خطط الاستدامة."
        ]
      }
    ],
    officialDeliverables: [
      {
        title: "مصفوفة التوافق الخماسي الوطني والدولي (National 5-Way Framework Compliance Matrix)",
        filename: "National_5_Way_NCA_SDAIA_ISO_Compliance_Matrix.xlsx",
        type: "matrix",
        extension: "xlsx",
        description: "مصفوفة متقدمة تربط ضوابط NCA ECC + AICC + DCC + PDPL + ISO 42001 مع مؤشرات الاستيفاء والأدلة."
      },
      {
        title: "الدليل التنفيذي والسياسات الوطنية الموحدة للأمن والبيانات والذكاء الاصطناعي (National Unified Policy Manual)",
        filename: "National_Unified_Cyber_Data_AI_Policy_Manual.docx",
        type: "policy",
        extension: "docx",
        description: "الدليل المعتمد للسياسات الوطنية المتوافقة مع تنظيمات NCA وسدايا والأنظمة واللوائح السيادية."
      },
      {
        title: "سجل الفجوات وخطة المعالجة التصحيحية الوطنية الموحدة (Unified National CAP Register)",
        filename: "Unified_National_CAP_Remediation_Register.xlsx",
        type: "register",
        extension: "xlsx",
        description: "سجل حصر الفجوات الرقابية للجهات الوطنية وتوزيع المسؤوليات وجداول المهل الزمنية والإغلاق."
      },
      {
        title: "التقرير التنفيذي للامتثال السيادي ونتائج التدقيق (National Sovereign Compliance & Audit Report)",
        filename: "National_Sovereign_Compliance_Audit_Report.docx",
        type: "report",
        extension: "docx",
        description: "التقرير الشامل الجاهز للعرض على مجلس الإدارة والجهات الرقابية يوضح نسب الامتثال ومستوى الجاهزية."
      }
    ],
    subControls: [
      {
        id: "NAT-01",
        code: "NAT-ECC-AICC-01",
        domain: "الحوكمة السيبرانية الوطنية (National Cyber Governance)",
        subDomain: "الاستراتيجية والسياسات الموحدة",
        standardClause: "NCA ECC-1-1 / NCA AICC-1-1 / ISO 42001 5.2",
        crossFrameworkMapping: "NCA ECC-1-1 | NCA AICC-1-1 | ISO 27001 | ISO 42001",
        title: "الاستراتيجية والسياسات الموحدة للأمن السيبراني والذكاء الاصطناعي المعتمدة",
        titleEn: "Unified National Cybersecurity & AI Strategy and Policies",
        description: "صياغة واعتماد استراتيجية وسياسات أمن سيبراني موحدة تشمل متطلبات NCA الأساسية وحوكمة الذكاء الاصطناعي والامتثال للأنظمة السيادية بالمملكة.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "التوافق الوطني السيبراني",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "استراتيجية الأمن السيبراني والذكاء الاصطناعي المعتمدة من مجلس الإدارة",
          "مصفوفة مواءمة السياسات مع متطلبات NCA و SDAIA",
          "سجلات المراجعة السنوية للسياسات والتعاميم الصادرة"
        ],
        remediationPlan: "تحديث وثيقة الاستراتيجية لتشمل متطلبات الذكاء الاصطناعي التوليدي السيادية.",
        responsibleRole: "مدير CISO & رئيس حوكمة التقنية",
        slaDays: 14
      },
      {
        id: "NAT-02",
        code: "NAT-AICC-DCC-02",
        domain: "أمن الذكاء الاصطناعي والبيانات (AI & Data Security)",
        subDomain: "حماية بيانات ونماذج الذكاء الاصطناعي",
        standardClause: "NCA AICC-2-1 / NCA DCC-1-2 / ISO 42001 A.9",
        crossFrameworkMapping: "NCA AICC | NCA DCC | ISO 42001 | PDPL",
        title: "حماية وتشفير بيانات التدريب ونماذج الذكاء الاصطناعي الحساسة",
        titleEn: "Protection & Sovereign Encryption of AI Data & Models",
        description: "تطبيق التشفير المتقدم (AES-256 / RSA) وضوابط عزل بيئات تدريب الذكاء الاصطناعي وتخزين البيانات الحساسة وفق ضوابط NCA DCC و AICC.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "التوافق الوطني السيبراني",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "شهادات التشفير وإدارة المفاتيح عبر منصات HSM المعتمدة",
          "سجلات عزل بيئات تطوير وتدريب الذكاء الاصطناعي",
          "تقارير التدقيق على أمن وسائط تخزين بيانات النماذج"
        ],
        remediationPlan: "إلزام المطورين باستخدام مفاتيح تشفير سحابية مدارة وطنياً.",
        responsibleRole: "مهندس التشفير & مهندس أمن الذكاء الاصطناعي",
        slaDays: 18
      },
      {
        id: "NAT-03",
        code: "NAT-DCC-PDPL-03",
        domain: "أمن البيانات والخصوصية (Data Security & Privacy)",
        subDomain: "تصنيف البيانات وإخفائها",
        standardClause: "NCA DCC-1-1 / PDPL Article 3 / NDMO Data Classification",
        crossFrameworkMapping: "NCA DCC | PDPL | NDMO Classification | ISO 27001 A.8.11",
        title: "تصنيف البيانات وإخفائها وحماية البيانات الشخصية وفق الضوابط الوطنية",
        titleEn: "National Data Classification, Masking & PDPL Compliance",
        description: "تطبيق سياسة تصنيف البيانات الوطنية (سري للغاية، سري، خاص، عام) وتطبيق تقنيات حجب وتشفير البيانات الشخصية في كافة المعالجات.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "التوافق الوطني السيبراني",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "دليل سياسة تصنيف البيانات الوطنية المعتمدة",
          "أدوات تصنيف ووسم البيانات التلقائي (Automated Data Tagging)",
          "سجلات حجب وتشفير البيانات الشخصية الحساسة"
        ],
        remediationPlan: "استكمال وضع وسوم التصنيف على المستندات غير المهيكلة Unstructured Data.",
        responsibleRole: "مسؤول حماية البيانات DPO & CISO",
        slaDays: 20
      },
      {
        id: "NAT-04",
        code: "NAT-ECC-AICC-04",
        domain: "الدفاع السيبراني والعمليات (Cyber Defense & SOC)",
        subDomain: "المراقبة والاستجابة لحوادث الأمن والذكاء الاصطناعي",
        standardClause: "NCA ECC-2-11 / NCA AICC-2-3 / ISO 27001 A.8.16",
        crossFrameworkMapping: "NCA ECC | NCA AICC | SAMA CSF | ISO 42001",
        title: "المراقبة الأمنية الموحدة وتفعيل رصد حوادث الذكاء الاصطناعي (SOC Monitoring)",
        titleEn: "Unified Cyber & AI Security Operations Monitoring (SOC)",
        description: "دمج سجلات مراقبة أنظمة الذكاء الاصطناعي مع مركز العمليات الأمنية SOC 24/7 لرصد السلوكيات الشاذة وهجمات التلاعب وتنبيه الفرق فورياً.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "التوافق الوطني السيبراني",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "تكامل سجلات نماذج الذكاء الاصطناعي مع نظام SIEM / SOAR",
          "حالات الاستخدام Use Cases المخصصة لهجمات AI Injection",
          "سجلات الاستجابة للحوادث السيبرانية المعتمدة"
        ],
        remediationPlan: "تطوير كتيبات الإجراءات (Playbooks) للاستجابة لحوادث الذكاء الاصطناعي.",
        responsibleRole: "مدير مركز العمليات الأمنية (SOC Manager)",
        slaDays: 12
      },
      {
        id: "NAT-05",
        code: "NAT-PDPL-ISO-05",
        domain: "نقل البيانات والسيادة (Data Sovereignty & Cross-Border)",
        subDomain: "نقل البيانات الشخصية عبر الحدود",
        standardClause: "PDPL Cross-Border Transfer Regulations / SDAIA Guidelines",
        crossFrameworkMapping: "PDPL Regulations | NCA DCC | ISO 27018 | ISO 27701",
        title: "الامتثال لضوابط نقل البيانات الشخصية خارج المملكة (Cross-Border Transfer)",
        titleEn: "Cross-Border Personal Data Transfer & Sovereignty Controls",
        description: "التحقق من استيفاء شروط ومسوغات نقل البيانات الشخصية خارج المملكة وفق اللائحة التنفيذية لـ PDPL والحصول على الموافقات النظامية.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "التوافق الوطني السيبراني",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "سجل تقييمات أثر نقل البيانات عبر الحدود (Transfer Risk Assessments)",
          "العقود النموذجية والضمانات الملزمة لنقل البيانات (SCCs)",
          "موافقات سدايا والجهات التنظيمية على النقل الدولي إن وجدت"
        ],
        remediationPlan: "حصر ومراجعة كافة عقود موفري الخدمات السحابية الدولية لضمان الامتثال.",
        responsibleRole: "مسؤول الخصوصية DPO & المستشار القانوني",
        slaDays: 15
      },
      {
        id: "NAT-06",
        code: "NAT-ASSURE-06",
        domain: "التقارير الرقابية الوطنية (National Regulatory Assurance)",
        subDomain: "بوابة منصة حصين وتقارير سدايا",
        standardClause: "NCA ECC Audit / SDAIA Annual Compliance Reporting",
        crossFrameworkMapping: "NCA Hasseen Portal | SDAIA Compliance | ISO Audit",
        title: "إعداد ورفع تقارير الامتثال للبوابات الوطنية (منصة حصين وسدايا)",
        titleEn: "National Compliance Filings & Hasseen Platform Reporting",
        description: "إعداد الملفات الفنية والأدلة الثبوتية للامتثال لضوابط NCA عبر منصة حصين ورفع تقارير حوكمة البيانات والذكاء الاصطناعي لهيئة سدايا.",
        integrationLevel: "توافق خماسي شامل",
        targetSystem: "التوافق الوطني السيبراني",
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        requiredEvidence: [
          "شهادات وتقارير استكمال تقييم منصة حصين الرسمية",
          "تقارير الإفصاح والامتثال السنوية المرفوعة لسدايا",
          "محاضر اعتماد تقارير الامتثال من لجنة المراجعة والمجلس"
        ],
        remediationPlan: "تحديث استمارات الامتثال على منصة حصين فور اعتماد المخرجات المحدثة.",
        responsibleRole: "مدير الالتزام والحوكمة (GRC Director)",
        slaDays: 10
      }
    ]
  }
];
