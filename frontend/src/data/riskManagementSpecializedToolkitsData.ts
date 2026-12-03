// =========================================================================
// RISK MANAGEMENT SPECIALIZED TOOLKITS MASTER DATASET
// Compliant with International & National Risk Standards:
// ISO 31000, ISO/IEC 27005, ISO/IEC 23894, Enterprise Cyber Risk Register
// =========================================================================

export interface RiskSubControl {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  domain: string;
  subDomain: string;
  description: string;
  mandatoryLevel: "إلزامي استراتيجي حرج" | "إلزامي رقابي أساسي" | "إرشادي ومتقدم";
  inherentRisk: "حرج" | "عالي" | "متوسط" | "منخفض";
  residualRisk: "عالي" | "متوسط" | "منخفض" | "مقبول";
  requiredEvidence: string[];
  complianceStatus: "ممتثل بالكامل ✓" | "ممتثل جزئياً ⚠" | "فجوة قيد المعالجة ✗";
  maturityLevel: 1 | 2 | 3 | 4 | 5;
  remediationPlan: string;
  responsibleRole: string;
  slaDays: number;
}

export interface RiskToolkitDetail {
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
  subControls: RiskSubControl[];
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

export const RISK_4_SPECIALIZED_TOOLKITS: RiskToolkitDetail[] = [
  // ==========================================
  // 1. ISO 31000 RISK MANAGEMENT TOOLKIT
  // ==========================================
  {
    id: "ISO-31000-DETAIL",
    code: "ISO 31000",
    nameArabic: "ISO 31000 Risk Management Toolkit (إدارة المخاطر المؤسسية ERM)",
    nameEnglish: "ISO 31000 Enterprise Risk Management (ERM) Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO) ومجلس إدارة المخاطر",
    version: "ISO 31000:2018 المعتمد",
    scope: "كافة القطاعات الحكومية والمؤسسية والشركات المساهمة والمصرفية",
    domainsCount: 5,
    subControlsCount: 42,
    summary: "الحقيبة القياسية لإدارة المخاطر المؤسسية الشاملة (ERM) وفق معيار ISO 31000، لتأسيس ثقافة المخاطر، تحديد شهية المخاطر ومستويات التحمل (Risk Appetite & Tolerance)، وبناء مصفوفة تقييم الأثر والاحتمالية 5x5 وربطها بالأهداف الاستراتيجية.",
    keyPillars: [
      { title: "1. الحوكمة وشهية المخاطر (Governance & Appetite)", description: "سياسة إدارة المخاطر المعتمدة، وثيقة شهية المخاطر RAS، وميثاق لجنة إدارة المخاطر التنفيذية ولجنة المجلس", controlsCount: 10 },
      { title: "2. تحديد وتصنيف المخاطر (Risk Identification)", description: "حصر المخاطر الاستراتيجية، التشغيلية، المالية، القانونية، والسمعة، وتوثيق سجل المخاطر الموحد", controlsCount: 10 },
      { title: "3. التقييم والتحليل الكمي والنوعي (Risk Assessment 5x5)", description: "مصفوفة قياس الأثر والاحتمالية، تقييم المخاطر الكامنة (Inherent) والمتبقية (Residual)، وحساب شدة المخاطر", controlsCount: 8 },
      { title: "4. خطط المعالجة والضوابط التخفيفية (Risk Treatment)", description: "استراتيجيات المعالجة (تخفيف، تجنب، نقل، قبول)، وتعيين مالكي المخاطر وتحديد الميزانيات التخفيفية", controlsCount: 8 },
      { title: "5. المراقبة ومؤشرات الإنذار المبكر (KRI Monitoring)", description: "مؤشرات المخاطر الرئيسية KRIs، حدود التجاوز الرقابية، والتقارير الدورية المرفوعة لمجلس الإدارة", controlsCount: 6 }
    ],
    subControls: [
      {
        id: "ERM-01",
        code: "ERM-GOV-01",
        title: "اعتماد سياسة وإطار إدارة المخاطر المؤسسية وشهية المخاطر (Risk Appetite Statement)",
        titleEn: "Approved ERM Policy & Board Risk Appetite Statement (RAS)",
        domain: "الحوكمة وشهية المخاطر",
        subDomain: "الحوكمة والقيادة",
        description: "يجب على مجلس الإدارة اعتماد وثيقة شهية المخاطر المؤسسية السنوية وتحديد الحدود القصوى للتحمل المالي والتشغيلي والسيبراني.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "منخفض",
        requiredEvidence: ["وثيقة شهية المخاطر المعتمدة من المجلس", "سياسة إدارة المخاطر المؤسسية المحدثة", "محاضر لجنة المخاطر المنبثقة عن المجلس"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "مراجعة سنوية لمؤشرات شهية المخاطر ومطابقتها مع الأهداف الاستراتيجية",
        responsibleRole: "كبير مسؤولي المخاطر (CRO) ولجنة المجلس",
        slaDays: 30
      },
      {
        id: "ERM-02",
        code: "ERM-ASSESS-01",
        title: "تطبيق مصفوفة التقييم المعيارية 5x5 للمخاطر الكامنة والمتبقية",
        titleEn: "Standard 5x5 Inherent & Residual Risk Assessment Matrix",
        domain: "التقييم والتحليل الكمي والنوعي",
        subDomain: "منهجية التقييم",
        description: "تقييم جميع المخاطر المحصورة بناءً على معايير الأثر المالي والتشغيلي والسمعة (1-5) والاحتمالية (1-5) قبل وبعد الضوابط الرقابية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "عالي",
        residualRisk: "متوسط",
        requiredEvidence: ["دليل معايير قياس الأثر والاحتمالية", "سجل التقييم الموحد لجميع إدارات المنظمة", "خريطة المخاطر الحرارية Heatmap"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "أتمتة حساب النتيجة المتبقية في منصة إدارة المخاطر الرقمية",
        responsibleRole: "مدير إدارة المخاطر المؤسسية (ERM Lead)",
        slaDays: 30
      },
      {
        id: "ERM-03",
        code: "ERM-KRI-01",
        title: "تفعيل لوحة مؤشرات المخاطر الرئيسية (Key Risk Indicators - KRIs)",
        titleEn: "KRI Monitoring Dashboard & Early Warning Thresholds",
        domain: "المراقبة ومؤشرات الإنذار المبكر",
        subDomain: "المراقبة والإنذار",
        description: "تحديد مؤشرات KRI قابلة للقياس الكمي لكل خطر حرج ووضع عتبات إنذار ملونة (أخضر/أصفر/أحمر) للتصعيد الفوري للإدارة التنفيذية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        inherentRisk: "عالي",
        residualRisk: "منخفض",
        requiredEvidence: ["سجل مؤشرات KRI المعتمد", "تقارير التنبيهات المبكرة الشهرية", "لوحة مؤشرات المخاطر الحية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "توسيع ربط بيانات KRI مع الأنظمة التشغيلية والمالية آلياً",
        responsibleRole: "محلل المخاطر المؤسسية ومسؤول المؤشرات",
        slaDays: 20
      },
      {
        id: "ERM-04",
        code: "ERM-TREAT-01",
        title: "خطط المعالجة التخفيفية وتعيين مالكي المخاطر (Risk Treatment Plans)",
        titleEn: "Formal Risk Treatment Plans & Dedicated Risk Ownership",
        domain: "خطط المعالجة والضوابط التخفيفية",
        subDomain: "معالجة المخاطر",
        description: "إعداد خطة عمل تفصيلية لكل خطر يتجاوز شهية المخاطر مع تحديد الميزانية والجدول الزمني والمالك التنفيذي المسؤول عن التنفيذ.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "متوسط",
        requiredEvidence: ["خطط المعالجة التخفيفية المعتمدة", "سجل متابعة الإغلاق الفعلي للإجراءات", "تقارير إعادة التقييم بعد المعالجة"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "إلزام مدراء الإدارات بتحديث خطط المعالجة المتأخرة خلال 15 يوماً",
        responsibleRole: "مالك الخطر التنفيذي (Risk Owner)",
        slaDays: 15
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حوكمة إطار ERM وتحديد نطاق المخاطر",
        title: "ERM Framework Scoping & Governance Setup",
        tasks: [
          "صياغة واعتماد سياسة إدارة المخاطر المؤسسية وميثاق لجنة المخاطر",
          "تحديد معايير تقييم الأثر المالي والتشغيلي والقانوني والسمعة",
          "تحديد واعتماد مستويات شهية المخاطر المؤسسية (Risk Appetite Statement)"
        ]
      },
      {
        phase: "المرحلة الثانية: مسح المخاطر والتقييم الكمي والنوعي 5x5",
        title: "Enterprise Risk Assessment & Heatmap Generation",
        tasks: [
          "عقد ورش عمل تقييم المخاطر مع كافة الإدارات التنفيذية والتشغيلية",
          "حساب المخاطر الكامنة والضوابط القائمة والمخاطر المتبقية لكل خطر",
          "توليد خريطة المخاطر الحرارية وتحديد المخاطر ذات الأولوية القصوى"
        ]
      },
      {
        phase: "المرحلة الثالثة: تنفيذ خطط المعالجة والمراقبة عبر KRIs",
        title: "Treatment Execution, KRI Tracking & Board Reporting",
        tasks: [
          "تفعيل خطط المعالجة التخفيفية وتعيين المالكين وتتبع المواعيد المستهدفة",
          "ربط مؤشرات المخاطر الرئيسية KRIs والتنبيهات المبكرة بلوحة القيادة",
          "إعداد التقرير ربع السنوي للمخاطر المؤسسية لرفعه للجنة المراجعة والمجلس"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة سجل المخاطر المؤسسية الشامل ومحاكي 5x5 (ISO 31000 ERM Matrix)",
        extension: "xlsx",
        filename: "ISO_31000_Enterprise_Risk_Master_Matrix.xlsx",
        description: "مصفوفة متكاملة لحصر وتقييم ومعالجة المخاطر المؤسسية وحساب النتيجة المتبقية آلياً."
      },
      {
        type: "policy",
        title: "دليل سياسة إدارة المخاطر المؤسسية ووثيقة شهية المخاطر RAS",
        extension: "docx",
        filename: "ISO_31000_ERM_Policy_and_Appetite_Manual.docx",
        description: "الوثيقة المعتمدة لحوكمة المخاطر وتحديد الأدوار والمسؤوليات وحدود التحمل المؤسسي."
      },
      {
        type: "report",
        title: "تقرير التأكيد السنوي لإدارة المخاطر المرفوع لمجلس الإدارة",
        extension: "docx",
        filename: "Annual_Board_Risk_Oversight_Report.docx",
        description: "النموذج الرسمي لتقرير قياس فاعلية نظام إدارة المخاطر وامتثاله لإطار الحوكمة."
      }
    ]
  },

  // ==========================================
  // 2. ISO 27005 CYBER RISK TOOLKIT
  // ==========================================
  {
    id: "ISO-27005-DETAIL",
    code: "ISO 27005",
    nameArabic: "ISO 27005 Cyber Risk Toolkit (إدارة المخاطر السيبرانية وأمن المعلومات)",
    nameEnglish: "ISO/IEC 27005 Information Security & Cyber Risk Management Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO/IEC) والهيئة الوطنية للأمن السيبراني",
    version: "ISO/IEC 27005:2022 المحدث",
    scope: "إدارات الأمن السيبراني، تقنية المعلومات، ومسؤولي حماية الأصول الرقمية",
    domainsCount: 5,
    subControlsCount: 46,
    summary: "الحقيبة المتخصصة في منهجيات تقييم وإدارة المخاطر السيبرانية وأمن المعلومات بموجب معيار ISO/IEC 27005:2022، وتغطي تقييم حرجية الأصول، نمذجة التهديدات السيبرانية (Threat Modeling)، تحليل الثغرات واستغلاليتها، وحساب الأثر السيبراني على أهداف الأعمال.",
    keyPillars: [
      { title: "1. تحديد السياق وحصر الأصول الحرجة (Context & Asset Valuation)", description: "حصر الأصول المعلوماتية والتقنية، تقييم الحرجية (CIA - السرية، السلامة، التوافر)، وتحديد المالكين", controlsCount: 10 },
      { title: "2. نمذجة التهديدات ومسارات الهجوم (Threat & Vulnerability Modeling)", description: "تحليل جهات التهديد Threat Actors، سيناريوهات الهجمات المتقدمة APT، واستغلال الثغرات CVE", controlsCount: 12 },
      { title: "3. قياس وتحليل المخاطر السيبرانية (Cyber Risk Quantification)", description: "حساب احتمالية الاستغلال والأثر المترتب (توقف الأعمال، تسريب البيانات، الغرامات الرقابية)", controlsCount: 10 },
      { title: "4. خطة معالجة المخاطر السيبرانية RTP (Risk Treatment Plan)", description: "اختيار ضوابط ISO 27001 و NCA ECC التخفيفية، واعتماد خطة معالجة المخاطر RTP من CISO", controlsCount: 8 },
      { title: "5. المراجعة المستمرة واستخبارات التهديدات (Continuous Review & CTI)", description: "ربط تقييم المخاطر بموجزات التهديدات السيبرانية CTI ونتائج اختبارات الاختراق الدورية", controlsCount: 6 }
    ],
    subControls: [
      {
        id: "CRISK-01",
        code: "CRISK-VAL-01",
        title: "تقييم حرجية الأصول السيبرانية وفق ثلاثية الأمان (CIA Asset Valuation)",
        titleEn: "Asset Criticality & CIA Valuation (Confidentiality, Integrity, Availability)",
        domain: "تحديد السياق وحصر الأصول الحرجة",
        subDomain: "تقييم الأصول",
        description: "تصنيف كافة الأصول المعلوماتية والأنظمة والخوادم وقواعد البيانات بناءً على درجات السرية والسلامة والتوافر (من 1 إلى 5) وتحديد الأصول الجوهرية (Crown Jewels).",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "منخفض",
        requiredEvidence: ["سجل جرد الأصول المصنف بحسب CIA", "منهجية تقييم حرجية الأصول السيبرانية", "مصفوفة تحديد الأصول ذات الأهمية القصوى"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث سنوي مستمر لسجل حرجية الأصول مع كل تغيير في البنية التحتية",
        responsibleRole: "مدير أمن المعلومات وحوكمة الأصول (ISMS Lead)",
        slaDays: 30
      },
      {
        id: "CRISK-02",
        code: "CRISK-THREAT-01",
        title: "نمذجة التهديدات السيبرانية وسيناريوهات الاختراق (Cyber Threat Modeling)",
        titleEn: "Threat Actor Profiling & MITRE ATT&CK Attack Scenario Modeling",
        domain: "نمذجة التهديدات ومسارات الهجوم",
        subDomain: "نمذجة التهديدات",
        description: "إجراء تحليل دوري لجهات التهديد الخارجية والداخلية ومطابقة مسارات الهجوم المحتملة وفق إطار MITRE ATT&CK لحساب سيناريوهات المخاطر الواقعية.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        inherentRisk: "عالي",
        residualRisk: "متوسط",
        requiredEvidence: ["وثيقة نمذجة التهديدات السيبرانية", "تقارير سيناريوهات الهجوم المحاكية", "خرائط تدفق البيانات ونقاط الضعف"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "دمج استخبارات التهديدات المباشرة في نماذج التهديد ربع السنوية",
        responsibleRole: "مهندس استخبارات التهديدات ونمذجة الأمان",
        slaDays: 45
      },
      {
        id: "CRISK-03",
        code: "CRISK-RTP-01",
        title: "إعداد واعتماد خطة معالجة المخاطر السيبرانية (Cyber Risk Treatment Plan - RTP)",
        titleEn: "Formal Cyber Risk Treatment Plan (RTP) & Control Mapping",
        domain: "خطة معالجة المخاطر السيبرانية RTP",
        subDomain: "خطة المعالجة",
        description: "تطبيق ضوابط الحماية والتحصين المأخوذة من ISO 27001 و NCA ECC-2024 لتخفيض المخاطر المتبقية إلى الحدود المقبولة واعتماد خطة RTP.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "منخفض",
        requiredEvidence: ["خطة معالجة المخاطر السيبرانية RTP المعتمدة", "قرارات قبول المخاطر المتبقية الموقعة من CISO", "سجل ربط الضوابط التخفيفية بالمخاطر"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "متابعة شهرية لإغلاق مشاريع التحصين والتشفير المرتبطة بخطة RTP",
        responsibleRole: "رئيس الأمن السيبراني (CISO)",
        slaDays: 30
      },
      {
        id: "CRISK-04",
        code: "CRISK-CTI-01",
        title: "الربط الآلي بين نتائج اختبارات الاختراق وسجل المخاطر السيبرانية",
        titleEn: "Automated Integration of Pen-Test & Vulnerability Findings into Risk Register",
        domain: "المراجعة المستمرة واستخبارات التهديدات",
        subDomain: "تحديث المخاطر",
        description: "تحديث درجات مخاطر الأصول السيبرانية آلياً فور اكتشاف ثغرات حرجة جديدة عبر اختبارات الاختراق VAPT أو عمليات التدقيق الأمني.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        inherentRisk: "عالي",
        residualRisk: "متوسط",
        requiredEvidence: ["سجل تتبع الثغرات والمخاطر المترتبة", "تقارير إعادة تقييم المخاطر بعد الفحص الأمني", "بروتوكول التكامل بين VAPT وإدارة المخاطر"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "أتمتة نقل الثغرات ذات التصنيف العالي CVSS >= 7.0 مباشرة إلى سجل المخاطر",
        responsibleRole: "مدير تقييم المخاطر واختبارات الأمان",
        slaDays: 20
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حصر الأصول وتقييم الحرجية وتحديد النطاق",
        title: "Asset Identification, Scope & CIA Valuation",
        tasks: [
          "حصر جميع الأصول المعلوماتية والأنظمة والشبكات وقواعد البيانات",
          "تقييم الأصول وتحديد درجات الحرجية (Confidentiality, Integrity, Availability)",
          "تحديد المالكين المسؤولين عن أمان كل أصل معلوماتي"
        ]
      },
      {
        phase: "المرحلة الثانية: تحليل التهديدات ونمذجة المخاطر السيبرانية",
        title: "Threat Modeling, Vulnerability Analysis & Risk Scoring",
        tasks: [
          "تحديد جهات التهديد وسيناريوهات الهجوم المحتملة ضد الأصول الحرجة",
          "تقييم احتمالية استغلال الثغرات وتقدير الأثر المالي والتشغيلي المترتب",
          "حساب مستوى الخطر الكامن وتوليد مصفوفة المخاطر السيبرانية"
        ]
      },
      {
        phase: "المرحلة الثالثة: إعداد خطة RTP واعتماد الضوابط التخفيفية",
        title: "Risk Treatment Plan (RTP) Execution & CISO Acceptance",
        tasks: [
          "اختيار الضوابط السيبرانية التخفيفية من ISO 27001 و NCA ECC و SAMA",
          "إعداد خطة RTP واعتماد إجراءات قبول المخاطر المتبقية من CISO",
          "مراجعة دورية مستمرة لتقييم المخاطر ومواءمتها مع التهديدات الناشئة"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة تقييم وإدارة المخاطر السيبرانية وخطة RTP (ISO 27005 Cyber Matrix)",
        extension: "xlsx",
        filename: "ISO_27005_Cybersecurity_Risk_Assessment_Matrix.xlsx",
        description: "جدول بيانات شامل لتقييم أصول المعلومات ونمذجة التهديدات وحساب المخاطر وخطة RTP."
      },
      {
        type: "policy",
        title: "منهجية ولائحة إدارة المخاطر السيبرانية وأمن المعلومات",
        extension: "docx",
        filename: "ISO_27005_Cyber_Risk_Management_Methodology.docx",
        description: "المنهجية المعتمدة لتقييم المخاطر السيبرانية وتحديد معايير القبول والتخفيف."
      },
      {
        type: "report",
        title: "تقرير تقييم المخاطر السيبرانية الشامل لبيئة العمل والأنظمة",
        extension: "docx",
        filename: "Enterprise_Cyber_Risk_Assessment_Report.docx",
        description: "التقرير التنفيذي الشامل لنتائج تقييم المخاطر السيبرانية وخطة المعالجة المستهدفة."
      }
    ]
  },

  // ==========================================
  // 3. ISO 23894 AI RISK MANAGEMENT TOOLKIT
  // ==========================================
  {
    id: "ISO-23894-DETAIL",
    code: "ISO 23894",
    nameArabic: "ISO 23894 AI Risk Management Toolkit (تقييم وإدارة مخاطر الذكاء الاصطناعي)",
    nameEnglish: "ISO/IEC 23894 AI Risk Management & Trustworthiness Toolkit",
    authority: "المنظمة الدولية للمعايير (ISO/IEC) وسدايا (SDAIA)",
    version: "ISO/IEC 23894:2023 المعتمد",
    scope: "المنظمات المطورة والمستخدمة لنماذج الذكاء الاصطناعي، والتعلم الآلي والذكاء الاصطناعي التوليدي",
    domainsCount: 5,
    subControlsCount: 38,
    summary: "الحقيبة القياسية المتقدمة لتقييم وإدارة المخاطر الخاصة بأنظمة ونماذج الذكاء الاصطناعي وفق معيار ISO/IEC 23894:2023، وتغطي حوكمة بيانات التدريب، مخاطر التحيز وعدم الإنصاف (Bias & Fairness)، أمان النماذج ضد هجمات التسميم وحقن الأوامر (Prompt Injection)، الهلوسة وفقدان الدقة، والامتثال لأخلاقيات الذكاء الاصطناعي الصادرة عن سدايا.",
    keyPillars: [
      { title: "1. حوكمة مخاطر الذكاء الاصطناعي (AI Risk Governance)", description: "ميثاق استخدام الذكاء الاصطناعي المسؤول، سجل النماذج والأنظمة AI Inventory، وسياسات الشفافية والإفصاح", controlsCount: 8 },
      { title: "2. مخاطر بيانات التدريب والتحيز (Training Data Integrity & Bias)", description: "فحص مصادر البيانات، معالجة التحيز التمييزي، التحقق من جودة وسلامة البيانات ومنع التسميم Poisoning", controlsCount: 8 },
      { title: "3. أمان النماذج ومقاومة الهجمات (Model Security & Adversarial Defense)", description: "الحماية ضد هجمات حقن الأوامر Prompt Injection، استخراج الأوزان، وسرقة الشيفرة والبيانات الحساسة", controlsCount: 8 },
      { title: "4. الدقة والهلوسة وقابلية التفسير (Hallucination, Drift & Explainability)", description: "معايير قياس هلوسة النماذج التوليدية، كشف انحراف النماذج Model Drift، وتوفير التفسيرات لقرارات AI", controlsCount: 8 },
      { title: "5. تقييم الأثر والامتثال الأخلاقي (AI Impact Assessment & Ethics)", description: "إجراء تقييم الأثر الأخلاقي والتنظيمي للذكاء الاصطناعي ومطابقة إرشادات الهيئة السعودية للبيانات والذكاء الاصطناعي", controlsCount: 6 }
    ],
    subControls: [
      {
        id: "AIRISK-01",
        code: "AIRISK-GOV-01",
        title: "حصر وتصنيف أنظمة ونماذج الذكاء الاصطناعي وسجل المخاطر (AI System Registry)",
        titleEn: "Comprehensive AI Models & Systems Risk Inventory",
        domain: "حوكمة مخاطر الذكاء الاصطناعي",
        subDomain: "حصر الأصول الذكية",
        description: "إنشاء وتحديث سجل مركزي لكافة نماذج وخوارزميات الذكاء الاصطناعي المستخدمة وتصنيف مستويات خطورتها (حرج/عالي/متوسط/منخفض) وفق معايير ISO 23894 و EU AI Act.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "منخفض",
        requiredEvidence: ["سجل أنظمة ونماذج الذكاء الاصطناعي المعتمد", "مصفوفة تصنيف مستويات خطورة نماذج AI", "سياسة استخدام وتطوير الذكاء الاصطناعي المسؤول"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث دوري نصف سنوي عند إضافة أي خوارزمية أو دمج نموذج لغوي كبير LLM",
        responsibleRole: "رئيس حوكمة الذكاء الاصطناعي (AI Governance Officer)",
        slaDays: 30
      },
      {
        id: "AIRISK-02",
        code: "AIRISK-BIAS-01",
        title: "تقييم ومعالجة التحيز التمييزي ونزاهة بيانات التدريب (AI Bias & Fairness Audit)",
        titleEn: "Algorithmic Bias Testing & Training Data Fairness Audit",
        domain: "مخاطر بيانات التدريب والتحيز",
        subDomain: "العدالة والإنصاف",
        description: "إجراء اختبارات إحصائية آلية على بيانات التدريب ومخرجات النماذج للتحقق من خلوها من أي تحيز عرقي أو جندري أو تمييز غير مشروع ضد فئات المستخدمين.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "عالي",
        residualRisk: "منخفض",
        requiredEvidence: ["تقارير تدقيق التحيز الإحصائي للبيانات", "مصفوفة المقاييس المعيارية للإنصاف Fairness Metrics", "سجل الإجراءات التصحيحية لبيانات التدريب"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "إعادة وزن عينات التدريب غير المتوازنة وتطبيق أدوات كشف التحيز الآلي",
        responsibleRole: "كبير علماء البيانات ومسؤول أخلاقيات AI",
        slaDays: 45
      },
      {
        id: "AIRISK-03",
        code: "AIRISK-SEC-01",
        title: "حماية النماذج من هجمات حقن الأوامر والتسميم (Prompt Injection & Jailbreaking Defense)",
        titleEn: "Adversarial Robustness, Prompt Injection & Jailbreak Guardrails",
        domain: "أمان النماذج ومقاومة الهجمات",
        subDomain: "الأمان السيبراني للذكاء الاصطناعي",
        description: "تطبيق جدران حماية برمجية (Guardrails) وحواجز تصفية المدخلات والمخرجات لمنع استغلال هجمات كسر القيود (Jailbreak) وحقن الأوامر الخبيثة في النماذج التوليدية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "متوسط",
        requiredEvidence: ["سجلات اختبارات الفريق الأحمر لنماذج الذكاء الاصطناعي AI Red Teaming", "إعدادات تكوين جدران حماية النماذج Guardrails", "تقارير فحص مناعة النماذج ضد الهجمات العدائية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تحديث أسبوعي لقواعد تصفية الأوامر والعبارات المشبوهة",
        responsibleRole: "مهندس أمن الذكاء الاصطناعي (AI Security Engineer)",
        slaDays: 15
      },
      {
        id: "AIRISK-04",
        code: "AIRISK-DRIFT-01",
        title: "المراقبة المستمرة لانحراف النماذج ومعدلات الهلوسة (Model Drift & Hallucination)",
        titleEn: "Continuous Model Drift Monitoring & Hallucination Thresholds",
        domain: "الدقة والهلوسة وقابلية التفسير",
        subDomain: "الأداء والدقة",
        description: "المراقبة اللحظية لدقة مخرجات النماذج في بيئة الإنتاج وتنبيه الفرق الهندسية فور حدوث انحراف في المفاهيم (Data/Concept Drift) أو تجاوز نسبة الهلوسة 1%.",
        mandatoryLevel: "إلزامي رقابي أساسي",
        inherentRisk: "عالي",
        residualRisk: "متوسط",
        requiredEvidence: ["لوحة مراقبة أداء وانحراف النماذج Drift Dashboard", "سجل قياس معدلات الهلوسة والدقة", "بروتوكول إعادة التدريب التلقائي للنماذج"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "تفعيل نظام التقييم البشري المستمر (RLHF) لعينات عشوائية من مخرجات النماذج",
        responsibleRole: "مهندس MLOps ومسؤول جودة النماذج",
        slaDays: 30
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حصر أنظمة الذكاء الاصطناعي وتصنيف المخاطر",
        title: "AI Inventory & Risk Categorization",
        tasks: [
          "جرد شامل لكافة الخوارزميات والنماذج اللغوية المستخدمة داخلياً",
          "تصنيف النماذج وفق درجات المخاطر (مقبولة، محدودة، عالية، غير مقبولة)",
          "اعتماد سياسة الاستخدام الأخلاقي والمسؤول للذكاء الاصطناعي"
        ]
      },
      {
        phase: "المرحلة الثانية: فحص البيانات ومناعة النماذج التوليدية",
        title: "Bias Auditing, Data Cleansing & Adversarial Testing",
        tasks: [
          "فحص نزاهة بيانات التدريب وتطهيرها من التحيز والمخاطر القانونية",
          "تنفيذ اختبارات الفريق الأحمر (AI Red Teaming) ضد هجمات كسر الحماية",
          "تطبيق جدران الحماية (Guardrails) وحواجز الأمان للتحكم بالمدخلات والمخرجات"
        ]
      },
      {
        phase: "المرحلة الثالثة: المراقبة المستمرة والامتثال لإرشادات سدايا",
        title: "Drift Monitoring, Explainability & SDAIA Alignment",
        tasks: [
          "تفعيل المراقبة اللحظية لانحراف النماذج ونسب الهلوسة وقابلية التفسير",
          "إعداد دراسة تقييم أثر الذكاء الاصطناعي (AI Impact Assessment)",
          "رفع تقرير الامتثال الأخلاقي لمجلس الإدارة والجهات الرقابية"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "مصفوفة تقييم ومراقبة مخاطر الذكاء الاصطناعي (ISO 23894 AI Risk Matrix)",
        extension: "xlsx",
        filename: "ISO_23894_AI_Risk_and_Safety_Matrix.xlsx",
        description: "مصفوفة شاملة لحصر نماذج الذكاء الاصطناعي وتقييم مخاطر التحيز والهلوسة والأمان."
      },
      {
        type: "policy",
        title: "لائحة وسياسات حوكمة وأخلاقيات استخدام الذكاء الاصطناعي المسؤول",
        extension: "docx",
        filename: "ISO_23894_Responsible_AI_Governance_Policy.docx",
        description: "دليل السياسات المعتمد لحوكمة وتطوير ونشر أنظمة الذكاء الاصطناعي بموجب لوائح سدايا."
      },
      {
        type: "report",
        title: "نموذج دراسة تقييم الأثر الأخلاقي والتنظيمي لنماذج الذكاء الاصطناعي",
        extension: "docx",
        filename: "AI_Impact_and_Ethics_Assessment_Template.docx",
        description: "النموذج الرسمي لدراسات تقييم الأثر على السلامة والخصوصية قبل إطلاق أي نموذج ذكاء اصطناعي."
      }
    ]
  },

  // ==========================================
  // 4. CYBERSECURITY RISK REGISTER ENTERPRISE
  // ==========================================
  {
    id: "CYBER-RISK-REGISTER-ENTERPRISE-DETAIL",
    code: "Risk Register Enterprise",
    nameArabic: "Cybersecurity Risk Register Enterprise (سجل المخاطر السيبرانية المؤسسي الشامل)",
    nameEnglish: "Enterprise Cybersecurity Risk Register & Live 5x5 Heatmap Engine",
    authority: "الهيئة الوطنية للأمن السيبراني (NCA) والبنك المركزي السعودي (SAMA)",
    version: "Enterprise Risk Register v3.5 Live",
    scope: "الشركات الكبرى، البنوك، البنى التحتية الحيوية، والجهات الحكومية",
    domainsCount: 6,
    subControlsCount: 64,
    summary: "سجل المخاطر السيبرانية المؤسسي المتكامل الذي يربط بين سيناريوهات التهديدات الواقعية المتقدمة (برمجيات الفدية، سلاسل الإمداد، السحابة، التهديد الداخلي)، ومصفوفة قياس المخاطر الكامنة والمتبقية 5x5، ومحرك تتبع مؤشرات الإنذار المبكر (KRIs)، مع التوليد الفوري لخطة المعالجة وخريطة المخاطر التفاعلية.",
    keyPillars: [
      { title: "1. حصر سيناريوهات التهديد المتقدمة (Advanced Cyber Threat Scenarios)", description: "سيناريوهات هجمات الفدية Ransomware، تعطيل سلاسل الإمداد، واختراق الحسابات المميزة", controlsCount: 12 },
      { title: "2. مصفوفة الأثر والاحتمالية 5x5 (Dynamic Inherent vs Residual Scoring)", description: "حساب دقيق لدرجات الخطورة الكامنة والمتبقية بناءً على فاعلية الضوابط التخفيفية", controlsCount: 12 },
      { title: "3. مطابقة الضوابط الرقابية (NCA, SAMA, ISO, NIST Mapping)", description: "ربط كل خطر بالضوابط الرقابية الوطنية والدولية ذات العلاقة لضمان المعالجة المتكاملة", controlsCount: 12 },
      { title: "4. تتبع مؤشرات KRI ومسارات التخفيف (KRI Tracking & Mitigation SLAs)", description: "مراقبة مستمرة لمؤشرات الخطورة وحدود التنبيه واتفاقيات مستوى معالجة المخاطر", controlsCount: 10 },
      { title: "5. المالكين والميزانيات التخفيفية (Risk Ownership & Financial Allocations)", description: "تحديد المالكين التنفيذيين واعتماد ميزانيات مشاريع التحصين والتأمين السيبراني", controlsCount: 10 },
      { title: "6. لوحات القيادة والتقارير التنفيذية (Executive Heatmaps & C-Level Briefs)", description: "توليد الخرائط الحرارية اللحظية وتقارير الوضع السيبراني للجان المراجعة والمجلس", controlsCount: 8 }
    ],
    subControls: [
      {
        id: "REG-01",
        code: "SCENARIO-RANSOM-01",
        title: "سيناريو هجوم برمجيات الفدية وتشفير قواعد البيانات والنسخ الاحتياطية (Ransomware Attack)",
        titleEn: "Enterprise Ransomware Outbreak & Backup Encryption Scenario",
        domain: "حصر سيناريوهات التهديد المتقدمة",
        subDomain: "البرمجيات الخبيثة المتقدمة",
        description: "احتمالية اختراق الشبكة الداخلية عبر تصيد احتيالي وتشفير خوادم قواعد البيانات والنسخ الاحتياطية، مما يؤدي لتوقف العمليات وطلب فدية مالية.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "منخفض",
        requiredEvidence: ["سياسة حماية النسخ الاحتياطية غير القابلة للتغيير WORM", "تقارير تدقيق عزل بيئة التعافي DRP", "خطة الاستجابة لهجمات برمجيات الفدية"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تفعيل النسخ الاحتياطي المعزول (Air-Gapped Immutable Backup) واختبار الاستعادة ربع سنوياً",
        responsibleRole: "مدير البنية التحتية وقائد الاستجابة للحوادث",
        slaDays: 15
      },
      {
        id: "REG-02",
        code: "SCENARIO-SUPPLY-01",
        title: "سيناريو اختراق المنظومة عبر مورد خارجي أو مزود سحابي (Supply Chain Compromise)",
        titleEn: "Third-Party Vendor Breach & Cloud Supply Chain Compromise",
        domain: "حصر سيناريوهات التهديد المتقدمة",
        subDomain: "مخاطر سلاسل الإمداد",
        description: "استغلال حسابات وصول لمورد تقني أو ثغرة في مكتبة برمجية مفتوحة المصدر للوصول غير المصرح به للبيانات الحساسة للعملاء.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "متوسط",
        requiredEvidence: ["سجل تقييم أمان الموردين TPRM", "مصفوفة عزل شبكات الموردين عبر PAM", "ملاحق حماية البيانات الموقعة DPA"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 4,
        remediationPlan: "إلزام جميع المقاولين باستخدام المصادقة متعددة العوامل عبر خوادم Jump Hosts المعزولة",
        responsibleRole: "مدير مخاطر الطرف الثالث (TPRM Lead)",
        slaDays: 30
      },
      {
        id: "REG-03",
        code: "SCENARIO-INSIDER-01",
        title: "سيناريو التهديد الداخلي وتسريب البيانات الحساسة (Malicious Insider & Data Exfiltration)",
        titleEn: "Privileged Insider Data Exfiltration & IP Theft Scenario",
        domain: "حصر سيناريوهات التهديد المتقدمة",
        subDomain: "التهديدات الداخلية",
        description: "قيام موظف ذو صلاحيات مميزة بتسريب بيانات مالية أو أسرار تجارية عبر وسائط خارجية أو قنوات غير مصرح بها.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "عالي",
        residualRisk: "منخفض",
        requiredEvidence: ["سجلات مراقبة سلوك المستخدمين UBA", "تقارير حظر تسريب البيانات عبر أنظمة DLP", "سجل تدقيق الوصول المميز PAM"],
        complianceStatus: "ممتثل بالكامل ✓",
        maturityLevel: 5,
        remediationPlan: "تطبيق التحليل السلوكي للأنشطة غير الطبيعية على خوادم المعاملات الحساسة",
        responsibleRole: "مدير مركز العمليات السيبرانية والتحقيق الجنائي",
        slaDays: 20
      },
      {
        id: "REG-04",
        code: "SCENARIO-API-01",
        title: "سيناريو استغلال ثغرة يوم الصفر في واجهات برمجة التطبيقات (Zero-Day API Exploit)",
        titleEn: "Critical Zero-Day API & Web Infrastructure Exploitation",
        domain: "حصر سيناريوهات التهديد المتقدمة",
        subDomain: "أمن التطبيقات والواجهات",
        description: "استغلال ثغرة أمنية غير معروفة في بوابات الدفع الإلكتروني أو واجهات الخدمات المصرفية الرقمية للتلاعب بالبيانات أو سرقة الأموال.",
        mandatoryLevel: "إلزامي استراتيجي حرج",
        inherentRisk: "حرج",
        residualRisk: "متوسط",
        requiredEvidence: ["جدران حماية تطبيقات الويب والواجهات WAF/WAAP", "تقارير الفحص المستمر للثغرات والترقيع الآلي", "بروتوكول الاستجابة الفورية لثغرات يوم الصفر"],
        complianceStatus: "ممتثل جزئياً ⚠",
        maturityLevel: 3,
        remediationPlan: "ترقية حماية واجهات API إلى تقنيات WAAP المدعومة بالذكاء الاصطناعي وتطبيق FAPI 2.0",
        responsibleRole: "كبير مهندسي أمن التطبيقات السحابية",
        slaDays: 14
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: بناء السجل الشامل وحصر سيناريوهات التهديد",
        title: "Risk Register Baseline & Threat Cataloguing",
        tasks: [
          "حصر وتوثيق كافة سيناريوهات المخاطر السيبرانية المحتملة والمحدثة للعام 2026",
          "تحديد قيم الأثر المالي والتشغيلي المحتمل على البنية الحيوية",
          "مطابقة السيناريوهات مع ضوابط الهيئة الوطنية (NCA) والبنك المركزي (SAMA)"
        ]
      },
      {
        phase: "المرحلة الثانية: التقييم التفاعلي 5x5 وتوليد الخريطة الحرارية",
        title: "5x5 Scoring, Control Mitigation & Heatmap Generation",
        tasks: [
          "تقييم المخاطر الكامنة وتحديد فاعلية الضوابط الوقائية لاحتساب الخطر المتبقي",
          "توليد خريطة المخاطر التفاعلية (Heatmap) وتصنيف المخاطر حسب الأولوية",
          "تحديد مؤشرات KRI ومستويات التنبيه المبكر لكل خطر حرج"
        ]
      },
      {
        phase: "المرحلة الثالثة: تنفيذ خطط المعالجة ورفع التقارير التنفيذية",
        title: "Mitigation Tracking, SLA Enforcement & C-Suite Reporting",
        tasks: [
          "إسناد خطط المعالجة التخفيفية للمالكين وتتبع مدد الالتزام المعتمدة",
          "تحديث سجل المخاطر بصورة دورية ومواءمته مع نتائج التدقيق الداخلي",
          "استخراج تقرير لوحة القيادة التنفيذية لمجلس الإدارة ولجنة المخاطر"
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "سجل المخاطر السيبرانية المؤسسي الشامل ومولد الخريطة الحرارية (Master Risk Register 5x5)",
        extension: "xlsx",
        filename: "Enterprise_Cybersecurity_Risk_Register_Master.xlsx",
        description: "جدول بيانات تفاعلي لحساب المخاطر الكامنة والمتبقية ورسم الخريطة الحرارية آلياً."
      },
      {
        type: "policy",
        title: "دليل تشغيل وحوكمة سجل المخاطر السيبرانية المؤسسي وإدارته",
        extension: "docx",
        filename: "Enterprise_Cyber_Risk_Register_Governance_Manual.docx",
        description: "الوثيقة الإجرائية لحوكمة تحديث سجل المخاطر وأدوار المالكين ومسارات التصعيد."
      },
      {
        type: "report",
        title: "الموجز التنفيذي للوضع السيبراني والمخاطر الحرجة المرفوع للإدارة العليا",
        extension: "docx",
        filename: "Executive_Cyber_Risk_Landscape_Brief.docx",
        description: "التقرير التنفيذي الموجز لأبرز المخاطر السيبرانية ومؤشرات الإنذار المبكر ومعدلات الإغلاق."
      }
    ]
  }
];
