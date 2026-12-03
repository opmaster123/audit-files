// =========================================================================
// NCA SPECIALIZED CYBERSECURITY TOOLKITS MASTER DATASET
// Compliant with National Cybersecurity Authority (NCA) Regulations:
// NCA ECC-2024, NCA DCC-1, NCA OTCC, NCA AICC, NCA TCC-1, Unified NCA GAP
// =========================================================================

export interface NCASubControl {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  domain: string;
  subDomain: string;
  description: string;
  mandatoryLevel: "إلزامي أساسي" | "إلزامي متقدم" | "إرشادي";
  requiredEvidence: string[];
  complianceStatus: "ممتثل بالكامل ✓" | "ممتثل جزئياً ⚠" | "فجوة قيد المعالجة ✗";
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface NCAToolkitDetail {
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
  subControls: NCASubControl[];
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

export const NCA_6_SPECIALIZED_TOOLKITS: NCAToolkitDetail[] = [
  // ==========================================
  // 1. NCA ECC-2024 TOOLKIT
  // ==========================================
  {
    id: "NCA-ECC-2024-DETAIL",
    code: "NCA ECC-2024",
    nameArabic: "NCA ECC-2024 Toolkit (الضوابط الأساسية للأمن السيبراني)",
    nameEnglish: "NCA Essential Cybersecurity Controls Toolkit 2024",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    version: "ECC-1:2024 الإصدار المحدث",
    scope: "كافة الجهات الحكومية والشركات الحيوية والقطاع الخاص التابع في المملكة",
    domainsCount: 5,
    subControlsCount: 114,
    summary: "المرجع الوطني الأساسي لحوكمة وتعزيز وصمود الأمن السيبراني في كافة المنظمات، ويغطي 5 مجالات رئيسية و 29 ضابطاً أساسياً و 114 ضابطاً فرعياً إلزامياً.",
    keyPillars: [
      { title: "1. حوكمة الأمن السيبراني (Governance)", description: "الاستراتيجية، الهيكل التنظيمي، السياسات، إدارة مشاريع الأمن، وإدارة التغيير", controlsCount: 28 },
      { title: "2. تعزيز الأمن السيبراني (Defense)", description: "إدارة الأصول، الهويات، الوصول المميز PAM، حماية الشبكات والأنظمة والتطبيقات والتشفير", controlsCount: 52 },
      { title: "3. صمود الأمن السيبراني (Resilience)", description: "إدارة الحوادث السيبرانية، مركز العمليات SOC، واستمرارية الأعمال والتعافي DRP", controlsCount: 18 },
      { title: "4. سلاسل الإمداد والأطراف الخارجية (Third-Party)", description: "تقييم مخاطر الموردين، ملاحق العقود الأمنية، وضوابط الوصول للمقاولين", controlsCount: 9 },
      { title: "5. الأنظمة السحابية والتشغيلية (Cloud & OT)", description: "حوكمة السحابة الوطنية، عزل البيئات، وضوابط أمان الحوسبة المشتركة", controlsCount: 7 }
    ],
    subControls: [
      {
        id: "ECC-1-1-1",
        code: "ECC-1-1-1",
        title: "استراتيجية وسياسات الأمن السيبراني المعتمدة",
        titleEn: "Cybersecurity Strategy & Approved Policies",
        domain: "حوكمة الأمن السيبراني",
        subDomain: "الاستراتيجية والسياسات",
        description: "يجب وضع واعتماد استراتيجية وسياسات أمن سيبراني موثقة من مجلس الإدارة وتحديثها سنوياً بما يتماشى مع التوجه الوطني.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["استراتيجية الأمن السيبراني المعتمدة", "محضر اجتماع المجلس للاعتماد", "سجل التحديث السنوي للسياسات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة دورية سنوية واعتماد النسخة المحدثة للعام القادم",
        responsibleRole: "مدير الأمن السيبراني (CISO)",
        slaDays: 30
      },
      {
        id: "ECC-1-2-1",
        code: "ECC-1-2-1",
        title: "إنشاء إدارة مستقلة للأمن السيبراني تتبع رأس الهرم الإداري",
        titleEn: "Independent Cybersecurity Department",
        domain: "حوكمة الأمن السيبراني",
        subDomain: "الهيكل التنظيمي والأدوار",
        description: "تأسيس إدارة متخصصة ومستقلة للأمن السيبراني تتبع رئيس المنظمة مباشرة لضمان الحيادية وعدم تعارض المصالح مع IT.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["الهيكل التنظيمي المعتمد", "قرار تعيين مدير CISO والتبعية الإدارية المباشرة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مستوفى ولا توجد فجوات تنظيمية",
        responsibleRole: "الرئيس التنفيذي (CEO)",
        slaDays: 15
      },
      {
        id: "ECC-2-3-2",
        code: "ECC-2-3-2",
        title: "المصادقة متعددة العوامل (MFA) وإدارة الوصول المميز (PAM)",
        titleEn: "Multi-Factor Authentication & PAM Controls",
        domain: "تعزيز الأمن السيبراني",
        subDomain: "إدارة الهوية والوصول",
        description: "إلزامية تفعيل المصادقة متعددة العوامل (MFA) لجميع عمليات الدخول عن بعد، وتطبيق حلول PAM لمراقبة وتسجيل جلسات المسؤولين.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["تقارير تفعيل MFA على Microsoft Entra", "سجلات منصة CyberArk PAM والجلسات المسجلة"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "توسيع تغطية PAM لتشمل خوادم التطبيقات القديمة",
        responsibleRole: "مهندس الهوية والأمان",
        slaDays: 20
      },
      {
        id: "ECC-2-7-1",
        code: "ECC-2-7-1",
        title: "أمان دورة حياة تطوير البرمجيات واختبار الثغرات (DevSecOps)",
        titleEn: "Secure Software Development Lifecycle & SAST/DAST",
        domain: "تعزيز الأمن السيبراني",
        subDomain: "أمن التطبيقات والبرمجيات",
        description: "تطبيق معايير أمان التطبيقات (OWASP Top 10) وإجراء فحوصات الكود المصدري الثابت والمتحرك قبل النشر للإنتاج.",
        mandatoryLevel: "إلزامي متقدم",
        requiredEvidence: ["تقارير فحص SonarQube SAST", "محاضر اختبار الاختراق للتطبيقات Web & Mobile"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "دمج بوابات الأمان التلقائية في مسارات CI/CD وتدريب المطورين",
        responsibleRole: "قائد أمن التطبيقات",
        slaDays: 45
      },
      {
        id: "ECC-3-1-1",
        code: "ECC-3-1-1",
        title: "إدارة والاستجابة للحوادث السيبرانية والمراقبة 24/7",
        titleEn: "Cyber Incident Response & Continuous SOC Monitoring",
        domain: "صمود الأمن السيبراني",
        subDomain: "الاستجابة للحوادث والـ SOC",
        description: "توفير مركز عمليات أمن سيبراني (SOC) للمراقبة اللحظية 24/7 وخطة معتمدة للاستجابة للحوادث السيبرانية والإبلاغ الوطني.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["عقد أو منصة SOC المركزية", "خطة الاستجابة للحوادث وسجل التمارين السيبرانية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "إجراء تمرين محاكاة الهجمات المعقدة مع الجهة الوطنية",
        responsibleRole: "مدير مركز العمليات السيبرانية (SOC Lead)",
        slaDays: 30
      }
    ],
    implementationGuide: [
      { phase: "المرحلة 1", title: "الحصر والتقييم الذاتي", tasks: ["حصر الأصول والأنظمة والبيانات الحساسة", "إجراء التقييم الذاتي المبدئي للـ 114 ضابطاً"] },
      { phase: "المرحلة 2", title: "صياغة وتحديث السياسات", tasks: ["اعتماد 18 سياسة أمنية إلزامية من مجلس الإدارة", "نشر السياسات وتوقيع الموظفين"] },
      { phase: "المرحلة 3", title: "التطبيق التقني والتحصين", tasks: ["تفعيل MFA و PAM و EDR وتجزئة الشبكات", "تشغيل الرقابة اللحظية عبر SOC"] },
      { phase: "المرحلة 4", title: "التدقيق والرفع عبر حصين", tasks: ["استكمال الأدلة الثبوتية والشواهد الرقمية", "تصدير ورفع التقرير النهائي لمنصة حصين"] }
    ],
    officialDeliverables: [
      { type: "matrix", title: "مصفوفة التقييم الذاتي الشاملة لضوابط NCA ECC-2024", extension: "xlsx", filename: "NCA_ECC_2024_Master_Evaluation_Matrix.xlsx", description: "أداة إكسل تفاعلية تتضمن 114 ضابطاً مع حساب مؤشرات النضج وأدلة التدقيق." },
      { type: "policy", title: "حزمة سياسات الأمن السيبراني الوطنية المعتمدة", extension: "docx", filename: "NCA_ECC_Cybersecurity_Policy_Compendium_2026.docx", description: "المستند الرسمي للسياسات الأمنية الإلزامية الـ 18 المعتمدة من مجلس الإدارة." }
    ]
  },

  // ==========================================
  // 2. NCA DCC-1 TOOLKIT
  // ==========================================
  {
    id: "NCA-DCC-1-DETAIL",
    code: "NCA DCC-1",
    nameArabic: "NCA DCC-1 Data Cybersecurity Toolkit (ضوابط أمن البيانات)",
    nameEnglish: "NCA Data Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    version: "DCC-1:2022",
    scope: "البيانات الحكومية، قواعد البيانات الحساسة، وسجلات المواطنين والمقيمين",
    domainsCount: 4,
    subControlsCount: 45,
    summary: "حقيبة متخصصة لحماية البيانات طوال دورة حياتها: التخزين المشفر، النقل الآمن، معالجة البيانات الحساسة، ومنع التسريب والتخلص المعياري.",
    keyPillars: [
      { title: "1. تصنيف البيانات وإدارة الوصول", description: "تطبيق التصنيف الرباعي وتحديد ضوابط الوصول لمخازن البيانات", controlsCount: 12 },
      { title: "2. تشفير البيانات وإدارة المفاتيح", description: "التشفير القوي أثناء السكون (AES-256) وأثناء النقل (TLS 1.3) وإدارة HSM", controlsCount: 15 },
      { title: "3. منع تسريب البيانات (DLP)", description: "أنظمة مراقبة ومنع خروج البيانات عبر البريد والمنافذ والخدمات السحابية", controlsCount: 10 },
      { title: "4. التعقيم والتخلص الآمن", description: "إتلاف وسائط التخزين وفق معايير NIST 800-88 وسجلات التلف الرسمية", controlsCount: 8 }
    ],
    subControls: [
      {
        id: "DCC-1-1",
        code: "DCC-1-1",
        title: "التصنيف الإلزامي لجميع أصول وقواعد البيانات",
        titleEn: "Mandatory Data Asset Classification",
        domain: "تصنيف البيانات",
        subDomain: "الحصر والتصنيف",
        description: "إلزامية وسم كافة الملفات وقواعد البيانات بالعلامات الرقمية المصنفة (سري للغاية، سري، مقيد، عام).",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["سجل أصول البيانات المصنف", "قواعد التصنيف الآلي في Microsoft Purview"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "توسيع الوسم التلقائي لقواعد البيانات القديمة",
        responsibleRole: "مشرف حوكمة البيانات",
        slaDays: 30
      },
      {
        id: "DCC-2-1",
        code: "DCC-2-1",
        title: "تشفير قواعد البيانات والنسخ الاحتياطية أثناء السكون (TDE)",
        titleEn: "Transparent Data Encryption (TDE) for Data at Rest",
        domain: "تشفير البيانات",
        subDomain: "تشفير السكون والتخزين",
        description: "تطبيق التشفير الشفاف TDE بخوارزمية AES-256 على كافة قواعد البيانات الحساسة والنسخ الاحتياطية وإدارة المفاتيح المركزية.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["إعدادات التشفير TDE بقواعد بيانات Oracle/SQL", "شهادات مفاتيح HSM المركزية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "مراجعة دورية ربع سنوية لتدوير مفاتيح التشفير",
        responsibleRole: "مدير قواعد البيانات (DBA Lead)",
        slaDays: 15
      },
      {
        id: "DCC-3-1",
        code: "DCC-3-1",
        title: "تفعيل أنظمة منع تسريب البيانات (Endpoint & Network DLP)",
        titleEn: "Data Loss Prevention (DLP) Deployment",
        domain: "منع تسريب البيانات",
        subDomain: "الرقابة على القنوات",
        description: "حظر إرسال أو نقل الملفات المصنفة كسري أو سري للغاية عبر البريد الإلكتروني غير المشفر أو وسائط USB.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["سياسات DLP النشطة في البريد والشبكة", "سجلات الحجب والإنذارات الشهرية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث قواميس المصطلحات الحساسة وقواعد المطابقة",
        responsibleRole: "مهندس أمن الشبكات والـ DLP",
        slaDays: 20
      }
    ],
    implementationGuide: [
      { phase: "المرحلة 1", title: "جرد وتصنيف البيانات", tasks: ["فحص كافة قواعد البيانات والخوادم", "تصنيف البيانات وفق الدليل الوطني"] },
      { phase: "المرحلة 2", title: "نشر حلول التشفير و HSM", tasks: ["تفعيل TDE على قواعد الإنتاج", "ربط المفاتيح بأجهزة HSM المركزية"] },
      { phase: "المرحلة 3", title: "تفعيل سياسات منع التسريب", tasks: ["تطبيق سياسات DLP على الأجهزة والبريد", "اختبار حظر تسريب الأرقام الوطنية والمالية"] }
    ],
    officialDeliverables: [
      { type: "matrix", title: "سجل جرد وتشفير الأصول البيانية NCA DCC-1", extension: "xlsx", filename: "NCA_DCC_Data_Security_Inventory_Master.xlsx", description: "سجل متقدم لحصر مخازن البيانات، خوارزميات التشفير، ومستوى الحساسية." },
      { type: "policy", title: "دليل سياسة حماية وأمن البيانات والتشفير", extension: "docx", filename: "NCA_DCC_Data_Cybersecurity_Policy_2026.docx", description: "السياسة الرسمية المعتمدة لحماية البيانات والتخلص المعياري." }
    ]
  },

  // ==========================================
  // 3. NCA OTCC TOOLKIT
  // ==========================================
  {
    id: "NCA-OTCC-DETAIL",
    code: "NCA OTCC",
    nameArabic: "NCA OTCC Operational Technology Toolkit (أمن الأنظمة التشغيلية والصناعية)",
    nameEnglish: "NCA Operational Technology Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    version: "OTCC-1:2022",
    scope: "المنشآت الصناعية، محطات الكهرباء والمياه، المصافي، وشبكات التحكم SCADA/ICS",
    domainsCount: 4,
    subControlsCount: 38,
    summary: "حقيبة تحصين بيئات تقنية العمليات (OT) والتحكم الصناعي؛ تغطي نموذج Purdue لعزل الشبكات، أمان PLC/RTU، الوصول عن بعد، وإدارة الطوارئ الصناعية.",
    keyPillars: [
      { title: "1. بنية وعزل شبكات التحكم الصناعي (Purdue Model)", description: "تجزئة شبكة المصانع إلى مستويات وفصلها التام عن شبكة الأعمال IT عبر DMZ صناعي", controlsCount: 12 },
      { title: "2. أمان أجهزة التحكم الميدانية (PLC / RTU / HMI)", description: "حماية وحدات التحكم، تعطيل الخدمات غير المستخدمة، وحظر وسائط USB غير المفحوصة", controlsCount: 10 },
      { title: "3. الوصول عن بعد الآمن لمهندسي الصيانة", description: "اشتراطات MFA والاتصال المشفر عبر بوابات Jump-Host مسجلة بالكامل", controlsCount: 8 },
      { title: "4. المراقبة الصناعية والاستجابة للحوادث", description: "نشر حساسات كشف الشذوذ في البروتوكولات الصناعية Modbus / DNP3 / OPC", controlsCount: 8 }
    ],
    subControls: [
      {
        id: "OTCC-1-1",
        code: "OTCC-1-1",
        title: "تجزئة شبكة العمليات OT وعزلها عن شبكة المؤسسة IT",
        titleEn: "Industrial Network Segmentation & Industrial DMZ",
        domain: "بنية شبكات التحكم",
        subDomain: "عزل الشبكات",
        description: "إنشاء منطقة منزوعة السلاح صناعية (Industrial DMZ) تمنع أي اتصال مباشر بين شبكة المكاتب وشبكة المصنع.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["مخطط الشبكة الصناعي Purdue Architecture", "إعدادات جدران الحماية الصناعية Industrial Firewalls"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "فحص دوري لقواعد الجدار الناري الصناعي",
        responsibleRole: "مهندس أمن الأنظمة التشغيلية (OT Security Lead)",
        slaDays: 20
      },
      {
        id: "OTCC-2-3",
        code: "OTCC-2-3",
        title: "إلزامية المصادقة المزدوجة والجلسات المسجلة للصيانة عن بعد",
        titleEn: "Secure Industrial Remote Access & Session Recording",
        domain: "الوصول عن بعد",
        subDomain: "أمان الموردين والمشغلين",
        description: "حظر أي اتصال مباشر عن بعد بوحدات SCADA إلا عبر بوابة صيانة مؤمنة بـ MFA وتسجيل الفيديو لكافة أنشطة المهندس.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["سجلات جلسات الصيانة عن بعد", "إعدادات بوابة الوصول الآمن Remote Access Gateway"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "إلغاء الحسابات المؤقتة فور انتهاء أعمال الصيانة",
        responsibleRole: "مدير صيانة الأتمتة الصناعية",
        slaDays: 10
      }
    ],
    implementationGuide: [
      { phase: "المرحلة 1", title: "رسم الخريطة الصناعية", tasks: ["جرد كافة أجهزة PLC و RTU وخوادم SCADA", "توثيق البروتوكولات الصناعية المستخدمة"] },
      { phase: "المرحلة 2", title: "تطبيق نموذج Purdue", tasks: ["بناء الـ Industrial DMZ وفصل شبكات Level 2/3", "نشر جدران الحماية الصناعية"] },
      { phase: "المرحلة 3", title: "المراقبة والاستجابة", tasks: ["ربط مجسات OT بمركز العمليات SOC", "تنفيذ تمرين محاكاة انقطاع شبكة التحكم"] }
    ],
    officialDeliverables: [
      { type: "matrix", title: "سجل تدقيق أصول وضوابط الأنظمة الصناعية NCA OTCC", extension: "xlsx", filename: "NCA_OTCC_Industrial_Cybersecurity_Master.xlsx", description: "مصفوفة فحص أمان أجهزة SCADA/PLC ومستويات Purdue." },
      { type: "policy", title: "سياسة أمان الأنظمة التشغيلية والوصول عن بعد", extension: "docx", filename: "NCA_OTCC_Operational_Tech_Security_Policy.docx", description: "السياسة الرسمية لحوكمة المصانع وشبكات التحكم الصناعي." }
    ]
  },

  // ==========================================
  // 4. NCA AICC TOOLKIT
  // ==========================================
  {
    id: "NCA-AICC-DETAIL",
    code: "NCA AICC",
    nameArabic: "NCA AICC AI Cybersecurity Toolkit (ضوابط أمن الذكاء الاصطناعي)",
    nameEnglish: "NCA Artificial Intelligence Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    version: "AICC-1:2024",
    scope: "النماذج الذكية، خوارزميات ML/LLM، تطبيقات الذكاء الاصطناعي التوليدي، وبيئات التدريب",
    domainsCount: 4,
    subControlsCount: 32,
    summary: "الحقيبة الوطنية المتقدمة لحوكمة وتحصين تطبيقات ونماذج الذكاء الاصطناعي؛ تغطي أمان خطوط التدريب MLOps، مكافحة هجمات التسميم، وحماية واجهات LLM من حقن الأوامر.",
    keyPillars: [
      { title: "1. أمان خطوط تطوير وتدريب النماذج (Secure MLOps)", description: "التحقق من نزاهة بيانات التدريب، التوقيع الرقمي للأوزان، وحماية مخازن النماذج", controlsCount: 10 },
      { title: "2. الدفاع ضد هجمات التسميم والتلاعب (Anti-Poisoning)", description: "فحص وتطهير مجموعات البيانات التدريبية من التلاعب الخبيث وتشويه الاستدلال", controlsCount: 8 },
      { title: "3. تحصين واجهات النماذج التوليدية (Prompt Injection Defense)", description: "فلترة وتطهير مدخلات ومخرجات نماذج LLM لمنع تجاوز القيود الأمنية Jailbreaks", controlsCount: 8 },
      { title: "4. الخصوصية والشفافية ومنع استخراج النماذج", description: "منع استنتاج البيانات الحساسة من النماذج وحماية الملكية الفكرية للأوزان", controlsCount: 6 }
    ],
    subControls: [
      {
        id: "AICC-1-1",
        code: "AICC-1-1",
        title: "حماية نزاهة بيانات تدريب نماذج الذكاء الاصطناعي",
        titleEn: "Training Data Integrity & Anti-Poisoning Controls",
        domain: "أمان التدريب",
        subDomain: "نزاهة البيانات",
        description: "إلزامية التحقق من مصادر بيانات التدريب والتوقيع التشفيري لمجموعات البيانات لمنع هجمات التسميم المتعمد Data Poisoning.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["سجلات التوقيع الرقمي للبيانات Hash Registry", "تقارير فحص النزاهة الإحصائية للمدخلات"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تطبيق أدوات الفحص الآلي لمستودعات البيانات التدريبية",
        responsibleRole: "رئيس علماء البيانات ومهندس MLOps",
        slaDays: 30
      },
      {
        id: "AICC-2-4",
        code: "AICC-2-4",
        title: "حماية واجهات نماذج LLM ضد هجمات حقن الأوامر (Prompt Injection)",
        titleEn: "LLM Guardrails & Prompt Injection Prevention",
        domain: "أمان التشغيل",
        subDomain: "تحصين واجهات API والذكاء التوليدي",
        description: "تطبيق جدران حماية ذكية (AI WAF & Guardrails) لفحص المدخلات والمخرجات وحجب محاولات تجاوز القيود واستخراج البيانات السرية.",
        mandatoryLevel: "إلزامي متقدم",
        requiredEvidence: ["إعدادات طبقة حماية NeMo Guardrails / Llama Guard", "تقارير اختبارات Red Teaming للذكاء الاصطناعي"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث مستمر لقواعد حظر الأوامر الخبيثة المستحدثة",
        responsibleRole: "مهندس أمن تطبيقات الذكاء الاصطناعي",
        slaDays: 15
      }
    ],
    implementationGuide: [
      { phase: "المرحلة 1", title: "حصر أصول الذكاء الاصطناعي", tasks: ["جرد كافة النماذج وواجهات LLM المستخدمة", "تصنيف مستوى حرجية قرارات الذكاء الاصطناعي"] },
      { phase: "المرحلة 2", title: "تحصين مسار MLOps", tasks: ["تأمين مستودعات الأوزان والبيانات التدريبية", "تفعيل جدران حماية المدخلات AI Guardrails"] },
      { phase: "المرحلة 3", title: "اختبارات Red Teaming", tasks: ["تنفيذ محاكاة هجمات حقن الأوامر والتسميم", "اعتماد وثيقة الاستخدام الأخلاقي الآمن للـ AI"] }
    ],
    officialDeliverables: [
      { type: "matrix", title: "سجل تقييم مخاطر وضوابط نماذج الذكاء الاصطناعي NCA AICC", extension: "xlsx", filename: "NCA_AICC_AI_Cybersecurity_Assessment_Master.xlsx", description: "أداة تقييم أمان ومناعة النماذج التوليدية وخوارزميات التعلم الآلي." },
      { type: "policy", title: "سياسة حوكمة واستخدام الذكاء الاصطناعي الآمن", extension: "docx", filename: "NCA_AICC_AI_Security_Governance_Policy.docx", description: "الوثيقة الإلزامية لاستخدام وتطوير الذكاء الاصطناعي بالمنظمة." }
    ]
  },

  // ==========================================
  // 5. NCA TCC-1 TOOLKIT
  // ==========================================
  {
    id: "NCA-TCC-1-DETAIL",
    code: "NCA TCC-1",
    nameArabic: "NCA TCC-1 Telecom Cybersecurity Toolkit (أمن قطاع الاتصالات)",
    nameEnglish: "NCA Telecommunications Cybersecurity Controls Toolkit",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA)",
    version: "TCC-1:2023",
    scope: "مشغلو الاتصالات، شبكات 5G، الكوابل البحرية، مراكز البيانات الناقلة، ومزودو خدمات الإنترنت ISP",
    domainsCount: 4,
    subControlsCount: 42,
    summary: "حقيبة تحصين البنية التحتية لقطاع الاتصالات والشبكات السيادية؛ تشمل أمان نواة 5G، حماية قنوات الإشارة SS7/Diameter، صمود الكوابل البحرية ومكافحة الاحتيال.",
    keyPillars: [
      { title: "1. أمان النواة الشبكية لتقنيات الجيل الخامس (5G Core & NFV)", description: "تشفير واجهات الربط الداخلي، تأمين SEPP، وعزل بيئات المحاكاة الافتراضية للشبكات", controlsCount: 14 },
      { title: "2. حماية بروتوكولات الإشارة والربط الدولي (Signaling Security)", description: "نشر جدران حماية بروتوكولات SS7 و Diameter و GTP لمنع التجسس وتتبع المواقع", controlsCount: 12 },
      { title: "3. صمود الكوابل البحرية ومحطات الإنزال (Subsea Resilience)", description: "المسارات المزدوجة المتكررة وحماية المحطات الساحلية من الانقطاعات الفيزيائية والسيبرانية", controlsCount: 8 },
      { title: "4. مكافحة الاحتيال الهاتفي وحماية خصوصية المشتركين", description: "كشف حيل تزوير رقم المتصل ومكافحة أجهزة SIM Box وحماية سجلات المكالمات CDR", controlsCount: 8 }
    ],
    subControls: [
      {
        id: "TCC-1-2",
        code: "TCC-1-2",
        title: "حماية وتشفير واجهات الربط البيني الدولي لشبكات الجيل الخامس (SEPP)",
        titleEn: "5G Interconnect Security Edge Protection Proxy (SEPP)",
        domain: "أمان شبكات 5G",
        subDomain: "الربط البيني والتشفير",
        description: "إلزامية تطبيق بوابات SEPP مع التشفير الكامل لحركة المرور بين مشغلي الاتصالات المحليين والدوليين لمنع التنصت.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["شهادات PKI المفعلة على بوابات SEPP", "تقارير فحص بروتوكول N32 المشفر"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تجديد شهادات الأمان الرقمية وفق الجداول المعتمدة",
        responsibleRole: "مهندس أمن شبكات النواة 5G Core",
        slaDays: 15
      },
      {
        id: "TCC-2-1",
        code: "TCC-2-1",
        title: "نشر جدران حماية الإشارة SS7 / Diameter Firewalls",
        titleEn: "Signaling Firewalls for SS7 & Diameter Protection",
        domain: "حماية بروتوكولات الإشارة",
        subDomain: "منع هجمات التتبع والاحتيال",
        description: "حجب كافة رسائل الإشارة غير المصرحة لمنع هجمات تتبع موقع المشتركين أو اعتراض الرسائل القصيرة OTP.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["قواعد التصفية المفعلة بجدران حماية الإشارة", "سجلات محاولات الاختراق المحجوبة شهرياً"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "تحديث دوري لقواعد حجب أرقام التوجيه المشبوهة عالمياً",
        responsibleRole: "مدير أمن شبكات الإشارة والاتصالات",
        slaDays: 20
      }
    ],
    implementationGuide: [
      { phase: "المرحلة 1", title: "تقييم النواة والربط الدولي", tasks: ["فحص بوابات الإشارة والربط البيني", "تأمين واجهات SEPP لشبكات 5G"] },
      { phase: "المرحلة 2", title: "تأمين الكوابل والمسارات", tasks: ["التحقق من تكرار المسارات للكوابل البحرية", "عزل شبكات الإدارة التشغيلية O&M"] },
      { phase: "المرحلة 3", title: "مكافحة الاحتيال والـ SIM Box", tasks: ["تشغيل خوارزميات كشف الشذوذ في المكالمات", "حجب محاولات تزوير رقم المتصل"] }
    ],
    officialDeliverables: [
      { type: "matrix", title: "مصفوفة فحص ضوابط أمن شبكات الاتصالات NCA TCC-1", extension: "xlsx", filename: "NCA_TCC_Telecom_Cybersecurity_Master.xlsx", description: "أداة تدقيق ضوابط شبكات 5G وقنوات الإشارة والكوابل البحرية." },
      { type: "policy", title: "سياسة أمان شبكات الاتصالات والربط البيني الدولي", extension: "docx", filename: "NCA_TCC_Telecom_Infrastructure_Security_Policy.docx", description: "الوثيقة الإلزامية لحماية البنية التحتية لشبكات الاتصالات." }
    ]
  },

  // ==========================================
  // 6. UNIFIED GAP ASSESSMENT NCA-DCC-OTCC-ISO-SAMA
  // ==========================================
  {
    id: "NCA-GAP-UNIFIED-DETAIL",
    code: "UNIFIED GAP NCA-DCC-OTCC-ISO-SAMA",
    nameArabic: "Unified GAP Assessment NCA-DCC-OTCC-ISO-SAMA (تقييم الفجوات الموحد)",
    nameEnglish: "Unified National Multi-Framework GAP Assessment & CAP Engine",
    authority: "الهيئات الوطنية والدولية المشتركة (NCA, SAMA, SDAIA, ISO)",
    version: "National Harmonized v3.0",
    scope: "الشركات الكبرى والمؤسسات الحيوية الخاضعة لعدة جهات تنظيمية في آن واحد",
    domainsCount: 8,
    subControlsCount: 350,
    summary: "المحرك الوطني الشامل الذي يوحد تقييم الفجوات عبر 5 أطر تنظيمية في واجهة واحدة: NCA ECC و NCA DCC و NCA OTCC و ISO 27001 و SAMA CSF، مع توليد خطة المعالجة التصحيحية CAP تلقائياً.",
    keyPillars: [
      { title: "1. المطابقة المتقاطعة للضوابط الوطنية (Cross-Mapping)", description: "ربط أكثر من 350 ضابطاً مشتركاً لتقييم الدليل مرة واحدة وتطبيقه على كافة الأطر", controlsCount: 120 },
      { title: "2. محرك حساب الفجوات ونسب التغطية التلقائي", description: "احتساب مؤشرات الامتثال لكل إطار على حدة والمؤشر الوطني العام الموحد", controlsCount: 80 },
      { title: "3. خطة المعالجة التصحيحية الفورية (CAP Engine)", description: "توليد خطط المعالجة مع تحديد الأولويات، الميزانية المقدرة، والمسؤولين والمواعيد", controlsCount: 90 },
      { title: "4. تقارير الجاهزية والتدقيق المشترك", description: "تصدير تقارير مخصصة لكل جهة تنظيمية (تقرير حصين، تقرير ساما، تقرير المدقق الخارجي ISO)", controlsCount: 60 }
    ],
    subControls: [
      {
        id: "UGAP-01",
        code: "UGAP-01",
        title: "حوكمة وإدارة الوصول المميز وحسابات المسؤولين (PAM/MFA)",
        titleEn: "Unified Identity & Privileged Access Control (PAM)",
        domain: "إدارة الهوية والوصول",
        subDomain: "الضوابط المشتركة",
        description: "يغطي متطلبات NCA ECC 2-3 و SAMA CSF 3.2 و ISO 27001 A.9.4 و NCA DCC 2.4 في ضابط تقييم موحد.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["محاضر مراجعة صلاحيات المسؤولين الربع سنوية", "سجلات حل CyberArk PAM المعتمد"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مستوفى لكافة الأطر الرقابية الخمسة",
        responsibleRole: "مدير حوكمة الهوية والأمن",
        slaDays: 15
      },
      {
        id: "UGAP-02",
        code: "UGAP-02",
        title: "تقييم مخاطر سلاسل الإمداد وملاحق حماية البيانات DPA مع الموردين",
        titleEn: "Third-Party Supply Chain Security & DPA Governance",
        domain: "سلاسل الإمداد",
        subDomain: "مخاطر الموردين والأطراف الخارجية",
        description: "يغطي متطلبات NCA ECC 4-1 و SAMA CSF 4.2 و ISO 27001 A.15.1 و PDPL المادة 19 في تقييم مشترك.",
        mandatoryLevel: "إلزامي أساسي",
        requiredEvidence: ["استبيانات التقييم الأمني للموردين VSQ", "ملاحق حماية البيانات DPA الموقعة مع مزودي السحابة"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "استكمال توقيع ملاحق DPA مع 4 موردين ثانويين قبل نهاية الربع الحالي",
        responsibleRole: "مدير المشتريات & أخصائي الخصوصية",
        slaDays: 30
      }
    ],
    implementationGuide: [
      { phase: "المرحلة 1", title: "اختيار الأطر المستهدفة", tasks: ["تحديد الأطر المنطبقة على المنظمة (NCA, SAMA, ISO, PDPL)", "تفعيل المطابقة المتقاطعة التلقائية"] },
      { phase: "المرحلة 2", title: "إدخال التقييم والأدلة الموحدة", tasks: ["رفع الأدلة المشتركة لمرة واحدة", "الاطلاع على نسب التغطية اللحظية"] },
      { phase: "المرحلة 3", title: "توليد خطة CAP وتصدير التقارير", tasks: ["مراجعة خطة المعالجة وجداول RACI", "تصدير حزمة التقارير بصيغة Excel و Word"] }
    ],
    officialDeliverables: [
      { type: "matrix", title: "المحرك الوطني الشامل لتقييم الفجوات الموحد وتوليد خطة CAP", extension: "xlsx", filename: "Unified_National_GAP_Assessment_CAP_Engine_Master.xlsx", description: "ورقة عمل تفاعلية كبرى لتقييم ومطابقة 5 أطر تنظيمية وتوليد خطة العمل." },
      { type: "report", title: "تقرير تقييم الفجوات الاستراتيجي الموجه لمجلس الإدارة", extension: "docx", filename: "Executive_Unified_GAP_Assessment_Board_Report.docx", description: "التقرير التنفيذي الشامل للجاهزية والامتثال عبر كافة الأطر." }
    ]
  }
];
