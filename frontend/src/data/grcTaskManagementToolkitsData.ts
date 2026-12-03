// =========================================================================
// GRC TASK & AUDIT OPERATIONS MANAGEMENT SPECIALIZED TOOLKITS MASTER DATASET
// Compliant with IIA Global Internal Audit Standards (GIAS 2024),
// ISO 31000, ISO 27001, COSO ERM, Saudi SAMA, NCA, CMA, and SDAIA
// =========================================================================

export interface GrcTaskSubControl {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  standardClause: string;
  domain: string;
  subDomain: string;
  taskCategory: "العمليات والمهام اليومية (Daily Operations)" | "التدقيق والفحص الميداني (Internal Audit)" | "متابعة الالتزام والتنظيم (Regulatory Tracking)" | "معالجة الثغرات والجاهزية (Vulnerability & SecOps)" | "قياس ومؤشرات الأداء (KPI & KRI Governance)";
  priority: "حرجة جداً (Critical)" | "عالية (High)" | "متوسطة (Medium)" | "روتينية (Standard)";
  frequency: "يومي (Daily)" | "أسبوعي (Weekly)" | "شهري (Monthly)" | "ربع سنوي (Quarterly)" | "نصف سنوي (Semi-Annual)" | "سنوي (Annual)" | "عند الحدث (Ad-hoc)";
  description: string;
  requiredEvidence: string[];
  taskStatus: "مكتملة ومحققة ✓" | "قيد التنفيذ والمتابعة ⚠" | "متأخرة وبانتظار الإجراء ✗";
  completionRate: number; // 0 to 100
  remediationPlan: string;
  responsibleRole: string;
  targetQuarter: string;
  slaDays: number;
}

export interface GrcTaskToolkitDetail {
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
    operationalBenefit: string;
  }[];
  subControls: GrcTaskSubControl[];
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

export const GRC_TASK_MANAGEMENT_SPECIALIZED_TOOLKITS: GrcTaskToolkitDetail[] = [
  // ==========================================
  // 1. GRC TEAM TOOLKIT (ENGLISH EDITION)
  // ==========================================
  {
    id: "GRC-TEAM-ENG",
    code: "GRC-TEAM-ENG",
    nameArabic: "إدارة مهام فريق الحوكمة والمخاطر والالتزام (GRC Team Operations Toolkit)",
    nameEnglish: "GRC Team Operational Management Toolkit (Enterprise English Edition)",
    authority: "IIA / ISACA / OCEG GRC Capability Model 3.5 / ISO 37000",
    version: "2026 Enterprise Global Edition (v4.2)",
    scope: "إدارة العمليات التشغيلية اليومية لفرق GRC، توزيع المهام، روزنامة الامتثال، وإدارة مصفوفة RACI لفرق الحوكمة",
    domainsCount: 5,
    subControlsCount: 34,
    summary: "حقيبة تشغيلية متكاملة باللغة الإنجليزية والمترجمة لإدارة وتوجيه الأنشطة اليومية لفرق GRC، تتضمن نماذج تخطيط السبرنت الرقابي (GRC Sprints)، وتوزيع المسؤوليات RACI، وجدولة المراجعات الدورية للسياسات وسجلات المخاطر، وإدارة العلاقة مع الجهات التنظيمية والمدققين الخارجيين.",
    keyPillars: [
      {
        title: "1. تخطيط المهام والتشغيل الرقابي (GRC Ops Planning)",
        description: "جدولة أنشطة الفريق الأسبوعية وتحديد أولويات مهام الامتثال والمراجعة.",
        controlsCount: 7,
        operationalBenefit: "رفع إنتاجية فريق الحوكمة بنسبة 45% وضمان عدم إغفال أي التزام تنظيمي."
      },
      {
        title: "2. روزنامة الالتزام والتقارير التنظيمية (Regulatory Calendar)",
        description: "تتبع مواعيد تسليم التقارير الإلزامية للجهات الإشرافية والتنظيمية.",
        controlsCount: 7,
        operationalBenefit: "تجنب الغرامات المالية والعقوبات الرقابية بنسبة 100% عبر التنبيه المبكر."
      },
      {
        title: "3. مصفوفة الأدوار والمسؤوليات (GRC RACI Matrix)",
        description: "تحديد المسؤول والمساء والمستشار والمطلع لكل مهمة ونشاط رقابي.",
        controlsCount: 7,
        operationalBenefit: "وضوح الحوكمة ومنع تداخل الصلاحيات أو الفراغ الإداري في المهام الحرجة."
      },
      {
        title: "4. دورة حياة السياسات والإجراءات (Policy Management)",
        description: "متابعة تواريخ مراجعة السياسات، وتحديثها، واعتمادها من مجلس الإدارة ولجانه.",
        controlsCount: 7,
        operationalBenefit: "ضمان حداثة منظومة السياسات المؤسسية وتوافقها المستمر مع الأنظمة الحديثة."
      },
      {
        title: "5. إدارة التعهدات والجهات الرقابية (Regulatory Engagement)",
        description: "توثيق المراسلات، وتتبع الردود على الاستفسارات والتفتيشات الرقابية.",
        controlsCount: 6,
        operationalBenefit: "بناء سجل تدقيق تاريخي متكامل يعزز ثقة الجهات المنظمة في حوكمة المنشأة."
      }
    ],
    subControls: [
      {
        id: "GRC-ENG-01",
        code: "GRC-ENG-1.1",
        title: "تحديد خطة العمل التشغيلية السنوية لفريق GRC وجدولة أهداف الربع السنوي",
        titleEn: "Annual GRC Operational Workplan & Quarterly OKRs Formulation",
        standardClause: "OCEG GRC Capability Model Principle 1.2 / ISO 37000",
        domain: "التخطيط والتشغيل الرقابي (Ops Planning)",
        subDomain: "خطة العمل السنوية",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "حرجة جداً (Critical)",
        frequency: "ربع سنوي (Quarterly)",
        description: "إعداد وثيقة الأهداف والنتائج الرئيسية (OKRs) لفريق GRC وربطها بالأهداف الاستراتيجية للمنشأة وتوزيع المشاريع الرقابية على الفصول الأربعة.",
        requiredEvidence: [
          "وثيقة خطة العمل السنوية المعتمدة من رئيس قطاع GRC",
          "مصفوفة تتبع مؤشرات OKRs الربع سنوية",
          "سجل توزيع الموارد البشرية والميزانية الرقابية"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "مراجعة دورية نهاية كل ربع سنة لتحديث الأولويات وإعادة توجيه الموارد.",
        responsibleRole: "مدير عام الحوكمة والمخاطر والالتزام (Chief GRC Officer)",
        targetQuarter: "Q1 2026",
        slaDays: 14
      },
      {
        id: "GRC-ENG-02",
        code: "GRC-ENG-1.2",
        title: "إدارة سبرنت المهام الأسبوعية وتتبع التراكم الرقابي (GRC Sprint Planning)",
        titleEn: "Weekly GRC Sprint Planning & Backlog Burndown Management",
        standardClause: "Agile Governance Best Practices / IIA GIAS",
        domain: "التخطيط والتشغيل الرقابي (Ops Planning)",
        subDomain: "إدارة المهام الأسبوعية",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "عالية (High)",
        frequency: "أسبوعي (Weekly)",
        description: "عقد اجتماع تخطيط السبرنت الرقابي الأسبوعي لمراجعة المهام المنجزة، وتحديد مهام الأسبوع القادم، وإزالة أي عوائق تنفيذية تواجه الفريق.",
        requiredEvidence: [
          "لوحة مهام السبرنت الرقابي (Kanban / Backlog)",
          "محاضر اجتماعات الوقوف الأسبوعية (Weekly Standup Notes)",
          "مخطط حرق المهام (Burndown Chart)"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 95,
        remediationPlan: "أتمتة تنبيهات المهام المتأخرة عبر البريد الإلكتروني ونظام الإشعارات الفوري.",
        responsibleRole: "قائد عمليات GRC (GRC Operations Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 5
      },
      {
        id: "GRC-ENG-03",
        code: "GRC-ENG-2.1",
        title: "تحديث روزنامة المواعيد النهائية للإفصاحات والتقارير التنظيمية",
        titleEn: "Regulatory Compliance Calendar & Filing Deadlines Register",
        standardClause: "ISO 37301 Compliance Management Clause 7.3 / CMA / SAMA",
        domain: "روزنامة الالتزام (Compliance Calendar)",
        subDomain: "المواعيد التنظيمية",
        taskCategory: "متابعة الالتزام والتنظيم (Regulatory Tracking)",
        priority: "حرجة جداً (Critical)",
        frequency: "شهري (Monthly)",
        description: "تحديث روزنامة الالتزام بجميع متطلبات الرفع والإفصاح للجهات التنظيمية مع تعيين مسؤول محدد وموعد نهائي لكل متطلب وتفعيل تنبيهات 30/15/7 يوماً.",
        requiredEvidence: [
          "سجل روزنامة الالتزام التنظيمي المحدث",
          "سجل التنبيهات الاستباقية للمواعيد النهائية",
          "إيصالات استلام التقارير من البوابات التنظيمية"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "مراجعة يومية لبوابات الجهات التنظيمية لرصد أي تعاميم أو مواعيد جديدة.",
        responsibleRole: "مسؤول الالتزام التنظيمي (Regulatory Compliance Officer)",
        targetQuarter: "Q1 2026",
        slaDays: 3
      },
      {
        id: "GRC-ENG-04",
        code: "GRC-ENG-3.1",
        title: "تحديث واعتماد مصفوفة RACI لجميع العمليات والأنشطة الرقابية",
        titleEn: "Enterprise GRC RACI Responsibility Matrix Review & Sign-off",
        standardClause: "COBIT 2019 / OCEG GRC Capability Model",
        domain: "مصفوفة الأدوار والمسؤوليات (RACI Matrix)",
        subDomain: "تحديد المسؤوليات",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "عالية (High)",
        frequency: "سنوي (Annual)",
        description: "توثيق واعتماد مصفوفة RACI لجميع وظائف الحوكمة والمخاطر والالتزام لضمان وضوح المسؤوليات بين الخط الأول والثاني والثالث للدفاع.",
        requiredEvidence: [
          "جدول مصفوفة RACI الشاملة المعتمدة",
          "توقيعات رؤساء الأقسام المعنية على المصفوفة",
          "إشعارات التكليف والوصف الوظيفي المحدث"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "إعادة تقييم المصفوفة عند حدوث أي تعديل في الهيكل التنظيمي أو استحداث إدارات.",
        responsibleRole: "مستشار الحوكمة المؤسسية (Corporate Governance Specialist)",
        targetQuarter: "Q1 2026",
        slaDays: 20
      },
      {
        id: "GRC-ENG-05",
        code: "GRC-ENG-4.1",
        title: "متابعة جدول المراجعة الدورية السنوية للسياسات واللوائح المؤسسية",
        titleEn: "Annual Policy Review Lifecycle & Board Approval Tracking",
        standardClause: "ISO 9001 / ISO 27001 / CMA Corporate Governance Regulations",
        domain: "إدارة السياسات (Policy Management)",
        subDomain: "دورة حياة السياسات",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "عالية (High)",
        frequency: "ربع سنوي (Quarterly)",
        description: "فحص ومراجعة السياسات المؤسسية وفق جدول المراجعة المعتمد، والتنسيق مع ملاك الوثائق لإجراء التحديثات ورفعها للاعتماد النظامي.",
        requiredEvidence: [
          "سجل حصر السياسات وتواريخ مراجعتها (Policy Master Tracker)",
          "مسودات السياسات المعدلة مع تتبع التغييرات (Track Changes)",
          "قرارات مجلس الإدارة ولجانه باعتماد السياسات"
        ],
        taskStatus: "قيد التنفيذ والمتابعة ⚠",
        completionRate: 80,
        remediationPlan: "استكمال مراجعة سياسة المشتريات وسياسة الأمن السيبراني ورفعها للاجتماع القادم.",
        responsibleRole: "مسؤول إدارة وتطوير السياسات (Policy Manager)",
        targetQuarter: "Q2 2026",
        slaDays: 30
      },
      {
        id: "GRC-ENG-06",
        code: "GRC-ENG-5.1",
        title: "توثيق ومتابعة سجل التفتيشات والمراسلات مع الجهات الإشرافية والتنظيمية",
        titleEn: "Regulatory Inquiries, Inspections & Commitments Log",
        standardClause: "SAMA / CMA / NCA / SDAIA Regulatory Engagement Rules",
        domain: "إدارة التعهدات الرقابية (Regulatory Engagement)",
        subDomain: "سجل المراسلات والتفتيش",
        taskCategory: "متابعة الالتزام والتنظيم (Regulatory Tracking)",
        priority: "حرجة جداً (Critical)",
        frequency: "عند الحدث (Ad-hoc)",
        description: "تسجيل وحفظ كافة الاستفسارات، وملاحظات التفتيش الميداني، والتعهدات المقدمة للجهات التنظيمية ومتابعة استيفائها قبل انتهاء المهل المحددة.",
        requiredEvidence: [
          "سجل التعهدات الرقابية ومسؤولي التنفيذ (Regulatory Commitments Log)",
          "خطابات الردود الرسمية الموجهة للجهات الرقابية",
          "وثائق الإغلاق والموافقات المستلمة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "متابعة أسبوعية مع الإدارات التنفيذية المكلفة لتسريع تسليم الأدلة المطلوبة.",
        responsibleRole: "مدير شؤون العلاقات التنظيمية (Regulatory Affairs Manager)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      }
    ],
    implementationGuide: [
      {
        phase: "Phase 1: Foundation & RACI Setup",
        title: "التأسيس وحصر العمليات وتحديد الأدوار والمسؤوليات",
        tasks: [
          "حصر جميع الالتزامات والمهام الرقابية الدورية والاستثنائية في سجل موحد.",
          "صياغة واعتماد مصفوفة RACI لفريق GRC والجهات المعنية داخل المنشأة.",
          "إنشاء روزنامة الالتزام التنظيمي الشاملة للعام الحالي والقادم."
        ]
      },
      {
        phase: "Phase 2: Sprint & Workflow Automation",
        title: "تفعيل آلية إدارة السبرنت الرقابي وأتمتة التنبيهات",
        tasks: [
          "إطلاق نموذج إدارة السبرنت الأسبوعي وتوزيع المهام على أعضاء الفريق.",
          "ربط مواعيد التسليم بأنظمة التنبيه المبكر والإشعارات الذكية.",
          "تفعيل لوحات متابعة الإنجاز اليومية وتقارير التراكم (Burndown)."
        ]
      },
      {
        phase: "Phase 3: Stakeholder & Policy Rhythm",
        title: "مزامنة دورة مراجعة السياسات والتنسيق مع اللجان",
        tasks: [
          "تنفيذ جدول المراجعة الدورية للسياسات وتحديث سجل التغييرات.",
          "إعداد الحقائب والعروض الدورية المقدمة للجان المنبثقة ومجلس الإدارة.",
          "توثيق كافة التعهدات الرقابية والمراسلات في السجل المركزي."
        ]
      },
      {
        phase: "Phase 4: Optimization & Maturity Assessment",
        title: "قياس كفاءة العمليات التشغيلية وتطوير النضج",
        tasks: [
          "قياس معدل وقت إنجاز المهام (Task Lead Time) ومؤشرات الإنتاجية.",
          "إجراء مراجعة سنوية لنموذج تشغيل الفريق وتحديث الإجراءات القياسية.",
          "استخراج تقرير الحصاد السنوي لإنجازات ومساهمات قطاع GRC."
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "سجل ومصفوفة إدارة وتوزيع مهام فريق GRC (GRC Team Master Task Register)",
        extension: "xlsx",
        filename: "GRC_Team_Operations_Master_Tracker_2026.xlsx",
        description: "سجل Excel تشغيلي متكامل يضم لوحة السبرنت، مصفوفة RACI، وروزنامة الالتزام ومتابعة مؤشرات OKRs."
      },
      {
        type: "policy",
        title: "دليل إجراءات التشغيل القياسية لفرق GRC (GRC Team Operations Handbook & RACI Manual)",
        extension: "docx",
        filename: "GRC_Team_Operating_Model_and_RACI_Manual.docx",
        description: "دليل Word تنظيمي شامل يحدد نموذج تشغيل الفريق، إجراءات الوقوف الأسبوعي، ومصفوفة الصلاحيات والمسؤوليات."
      },
      {
        type: "register",
        title: "روزنامة الالتزام والمواعيد التنظيمية (Regulatory Compliance Calendar Register)",
        extension: "xlsx",
        filename: "Enterprise_Regulatory_Calendar_and_Filing_Tracker.xlsx",
        description: "مصفوفة Excel متخصصة لجدولة ومتابعة متطلبات الإفصاح والتسليم للجهات التنظيمية والإشرافية."
      },
      {
        type: "report",
        title: "تقرير الأداء التشغيلي الدوري لقطاع GRC (GRC Quarterly Operational Report)",
        extension: "docx",
        filename: "GRC_Quarterly_Operational_Executive_Report.docx",
        description: "تقرير Word تنفيذي جاهز للعرض على الإدارة العليا يوضح نسبة إنجاز المهام والالتزامات التنظيمية."
      }
    ]
  },

  // ==========================================
  // 2. GRC TASK MANAGEMENT TOOLKIT (ARABIC EDITION)
  // ==========================================
  {
    id: "GRC-TASK-AR",
    code: "GRC-TASK-AR",
    nameArabic: "مركز ومصفوفة إدارة مهام الحوكمة والمخاطر والالتزام (GRC Task Center)",
    nameEnglish: "GRC Task Management & CAP Remediation Center (Arabic Standard)",
    authority: "الهيئة العامة للمنشآت / البنك المركزي السعودي SAMA / هيئة السوق المالية CMA",
    version: "الإصدار الوطني القياسي المحدث 2026 (v3.8)",
    scope: "إدارة خطط المعالجة التصحيحية (CAP)، متابعة تكليفات اللجان، وإدارة تدفقات العمل الرقابية اليومية باللغة العربية",
    domainsCount: 5,
    subControlsCount: 36,
    summary: "المنظومة العربية المعتمدة لإدارة مهام الحوكمة، ومتابعة خطط المعالجة التصحيحية (Corrective Action Plans - CAP)، وتتبع تكليفات وتوصيات لجنة المراجعة ولجنة المخاطر، وإدارة طلبات التدقيق الميداني وجمع الأدلة الثبوتية من كافة القطاعات التنفيذية.",
    keyPillars: [
      {
        title: "1. خطط المعالجة التصحيحية (CAP Management)",
        description: "تتبع إغلاق فجوات التدقيق وملاحظات التفتيش والجهات الرقابية.",
        controlsCount: 8,
        operationalBenefit: "خفض معدل تكرار ملاحظات التدقيق بنسبة 60% وتسريع وقت المعالجة."
      },
      {
        title: "2. تكليفات وتوصيات اللجان (Board & Committee Actions)",
        description: "متابعة تنفيذ القرارات والتوصيات الصادرة من اللجان المنبثقة.",
        controlsCount: 7,
        operationalBenefit: "ضمان تنفيذ قرارات مجلس الإدارة ولجانه في المواعيد المحددة وتوثيق النتائج."
      },
      {
        title: "3. إدارة طلبات الأدلة والوثائق (Evidence Requests)",
        description: "أتمتة طلبات الوثائق الثبوتية من الإدارات ومراجعتها والتأكد من كفايتها.",
        controlsCount: 7,
        operationalBenefit: "تسريع جاهزية جولات التدقيق الخارجي والداخلي واختصار زمن جمع الأدلة بـ 50%."
      },
      {
        title: "4. سجل المهام الرقابية اليومية (Daily Tasks Register)",
        description: "توزيع المهام الروتينية على مسؤولي الحوكمة وتتبع نسب الإنجاز.",
        controlsCount: 7,
        operationalBenefit: "تحقيق الشفافية التامة في عبء العمل وتوزيع المهام بكفاءة بين أعضاء الفريق."
      },
      {
        title: "5. تصعيد المخاطر والتأخيرات (Escalation & SLA)",
        description: "تطبيق مسار تصعيد آلي للمهام المتأخرة إلى الإدارة العليا ولجنة المراجعة.",
        controlsCount: 7,
        operationalBenefit: "منع تراكم الفجوات الرقابية ومعالجة التعثرات التشغيلية بشكل حاسم."
      }
    ],
    subControls: [
      {
        id: "GRC-AR-01",
        code: "GRC-AR-1.1",
        title: "إدارة وتوثيق خطط العمل التصحيحية (CAP) لجميع ملاحظات التدقيق الداخلي والخارجي",
        titleEn: "Corrective Action Plan (CAP) Tracking & Lifecycle Management",
        standardClause: "IIA Standard 15.1 / ISO 9001 Clause 10.2 / SAMA Internal Control",
        domain: "خطط المعالجة (CAP Management)",
        subDomain: "إغلاق الملاحظات",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "حرجة جداً (Critical)",
        frequency: "شهري (Monthly)",
        description: "تسجيل كافة ملاحظات التدقيق الداخلي والخارجي في سجل CAP الموحد، وتعيين مالك الإجراء، ومتابعة التحقق من معالجة السبب الجذري قبل إغلاق الملاحظة.",
        requiredEvidence: [
          "سجل خطط المعالجة التصحيحية CAP المحدث",
          "أدلة التحقق والاختبار اللاحق لمعالجة الفجوة",
          "محضر موافقة المدقق الداخلي على إغلاق الملاحظة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 90,
        remediationPlan: "عقد جلسات متابعة تنفيذية شهرية مع مدراء العموم لمناقشة الملاحظات المتأخرة.",
        responsibleRole: "مدير متابعة الالتزام وتصحيح الملاحظات (CAP Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 15
      },
      {
        id: "GRC-AR-02",
        code: "GRC-AR-2.1",
        title: "متابعة تنفيذ قرارات وتوصيات لجنة المراجعة ولجنة المخاطر المنبثقة",
        titleEn: "Audit & Risk Committees Action Items Tracker & Status Follow-up",
        standardClause: "Corporate Governance Regulations Article 54 & 70 / SAMA Governance",
        domain: "تكليفات اللجان (Committee Actions)",
        subDomain: "قرارات اللجان",
        taskCategory: "متابعة الالتزام والتنظيم (Regulatory Tracking)",
        priority: "حرجة جداً (Critical)",
        frequency: "شهري (Monthly)",
        description: "حصر جميع التكليفات والقرارات الصادرة في محاضر اجتماعات لجنة المراجعة ولجنة المخاطر، وإرسال الإشعارات للمسؤولين ومتابعة تقديم النتائج قبل الاجتماع التالي.",
        requiredEvidence: [
          "مصفوفة تتبع قرارات وتكليفات اللجان (Action Items Matrix)",
          "مذكرات المتابعة والردود المستلمة من الإدارات التنفيذية",
          "العرض الدوري لحالة التكليفات المقدم لاجتماع اللجنة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 95,
        remediationPlan: "تجهيز تقرير المتابعة قبل موعد اجتماع اللجنة بـ 10 أيام عمل على الأقل.",
        responsibleRole: "أمين سر اللجان المنبثقة (Committee Secretary & GRC Specialist)",
        targetQuarter: "Q1 2026",
        slaDays: 10
      },
      {
        id: "GRC-AR-03",
        code: "GRC-AR-3.1",
        title: "إدارة طلبات الأدلة الثبوتية وحفظها في المستودع الرقمي المركزي الموحد",
        titleEn: "Audit Evidence Collection & Centralized Digital Repository Management",
        standardClause: "ISO 27001 / NCA ECC / SAMA CSF Evidence Quality Guidelines",
        domain: "إدارة الأدلة (Evidence Requests)",
        subDomain: "المستودع المركزي",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "عالية (High)",
        frequency: "أسبوعي (Weekly)",
        description: "إرسال طلبات الأدلة للإدارات المعنية عبر نظام التذاكر الرقابي، والتحقق من صحة واكتمال الوثائق وتشفيرها وتخزينها في المستودع الرقمي للرقابة.",
        requiredEvidence: [
          "سجل تتبع طلبات الأدلة ومواعيد الاستلام (PBC List)",
          "هيكل مجلدات المستودع الرقمي المركزي للأدلة",
          "سجل فحص جودة الأدلة وكفايتها الثبوتية"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "تطبيق معايير التسمية الموحدة لجميع الوثائق المرفوعة لسهولة الاسترجاع.",
        responsibleRole: "مسؤول توثيق وأدلة الامتثال (Compliance Evidence Custodian)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      },
      {
        id: "GRC-AR-04",
        code: "GRC-AR-4.1",
        title: "توزيع وتتبع المهام الرقابية اليومية ومراقبة مؤشرات الإنتاجية والعبء التشغيلي",
        titleEn: "Daily GRC Task Distribution & Workload Balancing Tracker",
        standardClause: "Management Operations Standard / ISO 9001",
        domain: "سجل المهام اليومية (Daily Tasks)",
        subDomain: "توزيع المهام",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "متوسطة (Medium)",
        frequency: "يومي (Daily)",
        description: "تسجيل وتعيين المهام الرقابية اليومية لأعضاء الفريق ومتابعة نسبة الإنجاز والوقت المستغرق لكل مهمة لضمان التوزيع العادل للجهد.",
        requiredEvidence: [
          "سجل المهام اليومية المحدث لفرق الحوكمة",
          "تقارير نسبة الإنجاز الفردية والجماعية",
          "مؤشر وقت الاستجابة (Mean Time to Complete Tasks)"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "إعادة توزيع المهام تلقائياً في حالات الإجازات أو ضغط المراجعات الموسمية.",
        responsibleRole: "مشرف العمليات الرقابية (GRC Operations Supervisor)",
        targetQuarter: "Q1 2026",
        slaDays: 2
      },
      {
        id: "GRC-AR-05",
        code: "GRC-AR-5.1",
        title: "تطبيق مسطرة تصعيد التأخيرات الرقابية وتفعيل مصفوفة التنبيه للإدارة العليا",
        titleEn: "Regulatory Delinquency Escalation Matrix & Executive Alerts",
        standardClause: "Enterprise Governance Best Practices / SAMA / CMA",
        domain: "تصعيد التأخيرات (Escalation & SLA)",
        subDomain: "مسار التصعيد",
        taskCategory: "متابعة الالتزام والتنظيم (Regulatory Tracking)",
        priority: "حرجة جداً (Critical)",
        frequency: "أسبوعي (Weekly)",
        description: "تطبيق آلية تصعيد متعددة المستويات (المستوى 1: مدير الإدارة، المستوى 2: النائب التنفيذي، المستوى 3: الرئيس التنفيذي ولجنة المراجعة) لأي مهمة تتجاوز مهلة SLA.",
        requiredEvidence: [
          "مصفوفة وسياسة تصعيد المهام الرقابية المعتمدة",
          "سجل إشعارات التصعيد المرسلة للإدارة العليا",
          "محاضر معالجة حالات التعثر الحرجة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "إرسال تقرير أسبوعي تلقائي للرئيس التنفيذي بجميع المهام المصعدة.",
        responsibleRole: "مدير عام الحوكمة والمخاطر والالتزام (Chief GRC Officer)",
        targetQuarter: "Q1 2026",
        slaDays: 3
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: الحصر والتكامل مع خطط التدقيق",
        title: "حصر جميع الملاحظات والتكليفات وبناء السجل الموحد",
        tasks: [
          "تجميع كافة ملاحظات التدقيق الداخلي والجهات الرقابية في سجل CAP مركزي.",
          "توثيق كافة تكليفات لجنة المراجعة والمخاطر السابقة وتحديد حالتها الراهنة.",
          "إنشاء وتدشين المستودع الرقمي المركزي الموحد للأدلة الثبوتية."
        ]
      },
      {
        phase: "المرحلة الثانية: تفعيل مسارات العمل ومصفوفة التصعيد",
        title: "تطبيق دورة معالجة الملاحظات وأتمتة مسارات التصعيد",
        tasks: [
          "اعتماد وتعميم مصفوفة تصعيد التأخيرات وآجال الاستجابة (SLA) على الإدارات.",
          "تفعيل قوالب طلب الأدلة وإجراءات الفحص والتحقق من كفايتها.",
          "إطلاق لوحة المتابعة اليومية للمهام وخطط العمل التصحيحية."
        ]
      },
      {
        phase: "المرحلة الثالثة: المراجعة الميدانية والتحقق من الإغلاق",
        title: "التحقق الميداني من معالجة الأسباب الجذرية للملاحظات",
        tasks: [
          "تنفيذ اختبارات المتابعة اللاحقة (Follow-up Testing) للتأكد من فاعلية الحلول.",
          "إعداد مذكرات الإغلاق النهائي المعتمدة من فريق التدقيق والحوكمة.",
          "تحديث التقارير المرفوعة لاجتماعات اللجان الدورية بنسب الإغلاق."
        ]
      },
      {
        phase: "المرحلة الرابعة: التقارير التنفيذية والتحسين المستمر",
        title: "استخراج مؤشرات الأداء ورفع التقارير للقيادة العليا",
        tasks: [
          "إصدار التقرير الشهري الشامل لخطط المعالجة والتكليفات التنفيذية.",
          "تحليل الأسباب الجذرية المتكررة وتقديم توصيات وقائية للإدارة العليا.",
          "مراجعة وتحديث إجراءات التشغيل القياسية لمركز إدارة المهام."
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "سجل خطط المعالجة التصحيحية CAP ومتابعة تكليفات اللجان (CAP & Committee Action Matrix)",
        extension: "xlsx",
        filename: "Master_CAP_and_Committees_Action_Tracker_2026.xlsx",
        description: "مصفوفة Excel احترافية لإدارة خطط المعالجة التصحيحية وتتبع إغلاق ملاحظات التدقيق وتكليفات اللجان."
      },
      {
        type: "policy",
        title: "دليل سياسات وإجراءات إدارة خطط المعالجة والتصعيد (CAP & Escalation Procedures Manual)",
        extension: "docx",
        filename: "CAP_Remediation_and_Escalation_SOP_Manual.docx",
        description: "دليل Word إجرائي متكامل يوضح مراحل دورة حياة ملاحظة التدقيق، شروط الإغلاق، ومصفوفة التصعيد للإدارة العليا."
      },
      {
        type: "register",
        title: "سجل حصر وطلبات الأدلة الثبوتية المركزي (PBC & Evidence Central Register)",
        extension: "xlsx",
        filename: "Centralized_Evidence_and_PBC_Master_Register.xlsx",
        description: "سجل Excel تشغيلي لجدولة وإدارة وتتبع طلبات الوثائق والأدلة الثبوتية لفرق التدقيق والامتثال."
      },
      {
        type: "report",
        title: "التقرير التنفيذي الشامل لمتابعة إغلاق الملاحظات وتكليفات اللجان (Executive CAP Status Report)",
        extension: "docx",
        filename: "Executive_CAP_and_Audit_Remediation_Report.docx",
        description: "تقرير Word تنفيذي جاهز للعرض على لجنة المراجعة يوضح معدلات الإغلاق وتصنيف الملاحظات الحرجة."
      }
    ]
  },

  // ==========================================
  // 3. CYBER SECURITY TASK TRACKER ENTERPRISE
  // ==========================================
  {
    id: "CYBER-TASK-ENT",
    code: "CYBER-TASK-ENT",
    nameArabic: "منظومة تتبع مهام الأمن السيبراني المؤسسي (Cyber Security Task Tracker Enterprise)",
    nameEnglish: "Cyber Security Task Tracker & Vulnerability SLA Enterprise Suite",
    authority: "الهيئة الوطنية للأمن السيبراني NCA / البنك المركزي SAMA / NIST CSF 2.0 / ISO 27001",
    version: "2026 Enterprise Cyber Edition (v5.0)",
    scope: "إدارة وتتبع مهام العمليات الأمنية (SecOps)، معالجة الثغرات، تمارين الاستجابة للحوادث، واختبارات الاختراق VAPT",
    domainsCount: 5,
    subControlsCount: 36,
    summary: "منظومة مؤسسية رفيعة المستوى لإدارة وجدولة مهام الأمن السيبراني، وتتبع فترات معالجة الثغرات الأمنية (Vulnerability SLA: 7/14/30 days)، ومتابعة مخرجات اختبارات الاختراق (VAPT)، وتمارين محاكاة الحوادث السيبرانية (Tabletop Drills)، ومهام إغلاق فجوات ضوابط الهيئة الوطنية للأمن السيبراني (NCA ECC / CSCC / DCC).",
    keyPillars: [
      {
        title: "1. إدارة ومعالجة الثغرات الأمنية (Vulnerability & Patch SLA)",
        description: "تتبع إغلاق الثغرات المكتشفة ومراقبة الالتزام بمهل المعالجة المحددة.",
        controlsCount: 8,
        operationalBenefit: "خفض مساحة الهجوم السيبراني بنسبة 75% وتحقيق التوافق مع ضوابط NCA و SAMA."
      },
      {
        title: "2. متابعة اختبارات الاختراق (VAPT Remediation)",
        description: "جدولة فحوصات الاختراق الدورية وتتبع إغلاق ملاحظات فرق الاختراق الأخلاقي.",
        controlsCount: 7,
        operationalBenefit: "ضمان حماية التطبيقات والشبكات والخدمات السحابية قبل الإطلاق والتشغيل."
      },
      {
        title: "3. الاستجابة للحوادث والتمارين الفرضية (Incident Response & Drills)",
        description: "تخطيط ومحاكاة تمارين الفدية وتسريب البيانات واختبار جاهزية فريق SOC.",
        controlsCount: 7,
        operationalBenefit: "تقليص زمن الاستجابة والتعافي من الحوادث السيبرانية (MTTR) بنسبة 60%."
      },
      {
        title: "4. حوكمة الحسابات المميزة والهويات (PAM & Identity Tasks)",
        description: "المراجعة الدورية لحسابات الامتياز، وسياسات MFA، والوصول عن بُعد.",
        controlsCount: 7,
        operationalBenefit: "منع الاختراقات الناتجة عن تسريب بيانات الاعتماد وإلغاء الوصول غير المصرح به فورياً."
      },
      {
        title: "5. إغلاق فجوات الضوابط الوطنية (NCA ECC / CSCC Alignment)",
        description: "تتبع مشاريع التوافق مع ضوابط الأمن السيبراني الوطنية ورفع التقارير لحصين.",
        controlsCount: 7,
        operationalBenefit: "تحقيق نسبة امتثال تتجاوز 95% في تقييمات الهيئة الوطنية للأمن السيبراني."
      }
    ],
    subControls: [
      {
        id: "CYBER-TSK-01",
        code: "CYBER-TSK-1.1",
        title: "متابعة معالجة وتصحيح الثغرات الأمنية الحرجة والعالية وفق مدد SLA المعتمدة",
        titleEn: "Critical & High Vulnerability Remediation SLA Tracking (7/14 Days)",
        standardClause: "NCA ECC-1:2018 (3-3-2) / SAMA CSF / NIST SP 800-40",
        domain: "معالجة الثغرات (Vulnerability SLA)",
        subDomain: "الثغرات الحرجة",
        taskCategory: "معالجة الثغرات والجاهزية (Vulnerability & SecOps)",
        priority: "حرجة جداً (Critical)",
        frequency: "أسبوعي (Weekly)",
        description: "رصد وتتبع إغلاق الثغرات الحرجة (CVSS >= 9.0) خلال 7 أيام، والثغرات العالية خلال 14 يوماً مع إعادة الفحص للتأكد من نجاح الترقيع.",
        requiredEvidence: [
          "سجل تتبع الثغرات وإحصائيات SLA المحدث",
          "تقارير إعادة الفحص بعد الترقيع (Rescan Reports)",
          "محاضر الاستثناءات الأمنية المؤقتة المعتمدة من CISO"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 95,
        remediationPlan: "تطبيق الترقيع التلقائي للأنظمة غير الحرجة وجدولة فترات صيانة منتظمة.",
        responsibleRole: "مدير عمليات الأمن السيبراني (SOC / SecOps Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      },
      {
        id: "CYBER-TSK-02",
        code: "CYBER-TSK-2.1",
        title: "متابعة إغلاق ملاحظات تقارير اختبارات الاختراق السنوية (VAPT Remediation)",
        titleEn: "Annual VAPT Assessment Findings Follow-up & Retesting",
        standardClause: "NCA ECC (3-3-3) / SAMA VAPT Framework",
        domain: "اختبارات الاختراق (VAPT Follow-up)",
        subDomain: "معالجة تقارير الاختراق",
        taskCategory: "معالجة الثغرات والجاهزية (Vulnerability & SecOps)",
        priority: "حرجة جداً (Critical)",
        frequency: "ربع سنوي (Quarterly)",
        description: "توزيع مخرجات تقرير اختبار الاختراق على فرق التطوير والبنية التحتية ومتابعة تطبيق المعالجات وإجراء الفحص التأكيدي المغلق.",
        requiredEvidence: [
          "مصفوفة تتبع ملاحظات VAPT وخطة المعالجة",
          "تقرير الفحص التأكيدي المغلق (Closure Report)",
          "شهادة إتمام المعالجة الأمنية المعتمدة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 90,
        remediationPlan: "التنسيق مع فريق التطوير لدمج فحوصات SAST/DAST في خط إنتاج البرمجيات CI/CD.",
        responsibleRole: "مهندس تقييم الثغرات واختبار الاختراق (VAPT Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 21
      },
      {
        id: "CYBER-TSK-03",
        code: "CYBER-TSK-3.1",
        title: "تنفيذ وتوثيق تمرين محاكاة الاستجابة لحوادث الفدية والاختراق (Cyber Tabletop Drill)",
        titleEn: "Annual Cyber Incident & Ransomware Tabletop Simulation Drill",
        standardClause: "NCA ECC (3-4-2) / ISO 27035 / NIST SP 800-61",
        domain: "الاستجابة للحوادث (Incident Response)",
        subDomain: "التمارين الفرضية",
        taskCategory: "معالجة الثغرات والجاهزية (Vulnerability & SecOps)",
        priority: "عالية (High)",
        frequency: "نصف سنوي (Semi-Annual)",
        description: "إجراء تمرين محاكاة افتراضي لحادث فدية سيبراني متقدم بمشاركة الإدارة العليا، والشؤون القانونية، والتواصل المؤسسي، وفريق SOC لتقييم الجاهزية.",
        requiredEvidence: [
          "خطة وسيناريو التمرين الفرضي المعتمد",
          "سجل الحضور والمشاركين من الإدارات القيادية",
          "تقرير الدروس المستفادة وخطة تحسين الاستجابة (After-Action Report)"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "تحديث خطة الاستجابة للحوادث وفقاً لنقاط الضعف المكتشفة في التمرين.",
        responsibleRole: "مدير الاستجابة للحوادث والأدلة الجنائية (Incident Response Manager)",
        targetQuarter: "Q1 2026",
        slaDays: 14
      },
      {
        id: "CYBER-TSK-04",
        code: "CYBER-TSK-4.1",
        title: "المراجعة الدورية الشهرية لحسابات الوصول المميز وإلغاء الصلاحيات المعطلة (PAM Review)",
        titleEn: "Monthly Privileged Access Management (PAM) & Dormant Accounts Audit",
        standardClause: "NCA ECC (2-2-3) / ISO 27001 Annex A 8.2 / SAMA CSF",
        domain: "الحسابات المميزة (PAM & Identity)",
        subDomain: "مراجعة حسابات الامتياز",
        taskCategory: "العمليات والمهام اليومية (Daily Operations)",
        priority: "حرجة جداً (Critical)",
        frequency: "شهري (Monthly)",
        description: "فحص ومراجعة كافة الحسابات ذات الصلاحيات الإدارية الفائقة (Domain Admins / Root / Cloud Admins)، والتحقق من ارتباطها بموظفين على رأس العمل وإلغاء الحسابات الراكدة.",
        requiredEvidence: [
          "سجل مراجعة حسابات PAM الموقع من مدراء الأنظمة",
          "سجل الحسابات الملغاة والمجمدة آلياً",
          "سجل مطابقة حسابات الموظفين المستقيلين مع الموارد البشرية"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "ربط نظام PAM تلقائياً بنظام إدارة الموارد البشرية لإلغاء الصلاحيات فور الاستقالة.",
        responsibleRole: "مسؤول إدارة الهويات والوصول (IAM / PAM Administrator)",
        targetQuarter: "Q1 2026",
        slaDays: 5
      },
      {
        id: "CYBER-TSK-05",
        code: "CYBER-TSK-5.1",
        title: "تتبع إغلاق فجوات ضوابط الهيئة الوطنية للأمن السيبراني وتحديث منصة حصين",
        titleEn: "NCA ECC Compliance Gap Remediation & Haseen Platform Sync",
        standardClause: "NCA ECC-1:2018 / NCA Haseen Platform Portal Directives",
        domain: "الضوابط الوطنية (NCA Alignment)",
        subDomain: "منصة حصين والتوافق",
        taskCategory: "متابعة الالتزام والتنظيم (Regulatory Tracking)",
        priority: "حرجة جداً (Critical)",
        frequency: "شهري (Monthly)",
        description: "متابعة المشاريع الفنية والإدارية المخصصة لسد فجوات ضوابط NCA ECC، وتحديث الأدلة الثبوتية، ومزامنة نسبة الامتثال الرسمية في منصة حصين.",
        requiredEvidence: [
          "مصفوفة سد فجوات ضوابط NCA ECC المحدثة",
          "تقرير الرفع السنوي في منصة حصين الوطنية",
          "محاضر مراجعة التدقيق الداخلي السيبراني"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 92,
        remediationPlan: "استكمال مشاريع تشفير البيانات في حالة السكون لرفع نسبة الامتثال لـ 98%.",
        responsibleRole: "مدير الامتثال السيبراني الوطني (Cyber GRC Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 15
      }
    ],
    implementationGuide: [
      {
        phase: "Phase 1: Baseline & Vulnerability SLA Setup",
        title: "تأسيس خط الأساس واعتماد اتفاقيات مستوى معالجة الثغرات",
        tasks: [
          "تحديد واعتماد مدد معالجة الثغرات (Critical: 7d, High: 14d, Med: 30d) وتعميمها.",
          "دمج مخرجات ماسحات الثغرات (Vulnerability Scanners) في سجل التتبع الموحد.",
          "تفعيل قنوات التواصل المباشر مع فرق البنية التحتية والتطوير."
        ]
      },
      {
        phase: "Phase 2: VAPT & Identity Controls Automation",
        title: "أتمتة تتبع مخرجات VAPT ومراجعة الحسابات المميزة",
        tasks: [
          "جدولة المراجعات الشهرية لحسابات PAM وربطها بسجلات الموارد البشرية.",
          "تأسيس دورة إغلاق ملاحظات VAPT مع فرض الفحص التأكيدي الإلزامي.",
          "إطلاق مصفوفة التنبيهات السيبرانية للإدارة العليا عند اقتراب انتهاء SLA."
        ]
      },
      {
        phase: "Phase 3: Cyber Drills & NCA Haseen Sync",
        title: "تنفيذ التمارين الفرضية وتحديث منصة حصين الوطنية",
        tasks: [
          "تخطيط وتنفيذ تمرين محاكاة الفدية والأزمة السيبرانية بمشاركة القيادة العليا.",
          "تحديث المستندات والأدلة في منصة حصين ورفع تقارير التوافق الوطنية.",
          "إجراء تدقيق سيبراني داخلي للتحقق من جاهزية أنظمة الحماية والمراقبة."
        ]
      },
      {
        phase: "Phase 4: Dashboard & Resilience Metrics",
        title: "لوحات الذكاء السيبراني وقياس مؤشرات الصمود",
        tasks: [
          "استخراج مؤشرات MTTR, MTTD, ونسبة الالتزام بـ Vulnerability SLA.",
          "إعداد التقرير ربع السنوي للجنة المخاطر ولجنة الأمن السيبراني.",
          "تحديث خطة العمل السنوية للأمن السيبراني وفق تطور المشهد التهديدي."
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "سجل تتبع ومعالجة ثغرات ومهام الأمن السيبراني (Cyber Task & Vulnerability SLA Master Tracker)",
        extension: "xlsx",
        filename: "Enterprise_Cyber_Task_and_Vulnerability_Tracker_2026.xlsx",
        description: "سجل Excel تفاعلي متقدم لتتبع مهام SecOps، الثغرات، ملاحظات VAPT، واحتساب الالتزام بـ SLA آلياً."
      },
      {
        type: "policy",
        title: "دليل إدارة معالجة الثغرات والاستجابة للحوادث السيبرانية (Vulnerability Management & IR Manual)",
        extension: "docx",
        filename: "Enterprise_Vulnerability_SLA_and_Incident_Response_Manual.docx",
        description: "دليل Word إجرائي وسياسي معتمد يحدد مساطر معالجة الثغرات، إجراءات التمارين الفرضية، ومصفوفة تصعيد الحوادث."
      },
      {
        type: "register",
        title: "سجل مراجعة الحسابات المميزة وتمارين الجاهزية (PAM Review & Cyber Drills Register)",
        extension: "xlsx",
        filename: "PAM_Audit_and_Cyber_Simulation_Drills_Log.xlsx",
        description: "مصفوفة Excel متخصصة لتوثيق المراجعات الدورية لحسابات الامتياز ونتائج التمارين الفرضية."
      },
      {
        type: "report",
        title: "التقرير التنفيذي لصمود ومؤشرات الأمن السيبراني (Cyber Security Executive Board Dashboard Report)",
        extension: "docx",
        filename: "Cyber_Security_Executive_Board_Quarterly_Report.docx",
        description: "تقرير Word تنفيذي موجه لمجلس الإدارة ولجنة المخاطر يعكس حالة الصمود ومؤشرات التهديدات والامتثال الوطني."
      }
    ]
  },

  // ==========================================
  // 4. INTERNAL AUDIT PROGRAMME
  // ==========================================
  {
    id: "IA-PROGRAM-PRO",
    code: "IA-PROGRAM-PRO",
    nameArabic: "برنامج وخطة التدقيق الداخلي الشامل المبني على المخاطر (Internal Audit Programme)",
    nameEnglish: "Risk-Based Internal Audit (RBIA) Master Programme & Working Papers Suite",
    authority: "المعهد الدولي للمدققين الداخليين IIA (معايير GIAS 2024) / معايير الهيئة السعودية للمراجعين والمحاسبين SOCPA",
    version: "إصدار معايير التدقيق الداخلي العالمية الجديدة GIAS 2024 (v4.5)",
    scope: "إدارة خطة التدقيق السنوية المبنية على المخاطر، مذكرات التخطيط، أوراق العمل الميدانية، وصياغة الملاحظات والتوصيات",
    domainsCount: 5,
    subControlsCount: 36,
    summary: "المنظومة الاحترافية الشاملة لإدارة وتسيير أعمال التدقيق الداخلي وفق أحدث المعايير العالمية (Global Internal Audit Standards - GIAS 2024)، تغطي بناء الخطة السنوية المبنية على المخاطر، وتصميم مذكرات تخطيط المهام (APM)، وتوثيق أوراق العمل الميدانية واختبارات الضوابط، وصياغة الملاحظات وفق منهجية العناصر الخمسة (5 Cs)، وإصدار التقارير الختامية للجنة المراجعة.",
    keyPillars: [
      {
        title: "1. الخطة السنوية المبنية على المخاطر (Risk-Based Audit Plan)",
        description: "تحديد نطاق مهام التدقيق السنوية بناءً على مصفوفة المخاطر المؤسسية.",
        controlsCount: 8,
        operationalBenefit: "تركيز موارد التدقيق بنسبة 100% على الأنشطة والمخاطر الأعلى أثراً على المنشأة."
      },
      {
        title: "2. مذكرات تخطيط مهام التدقيق (Audit Planning Memos - APM)",
        description: "إعداد وتوثيق نطاق وأهداف وجدول أعمال كل مهمة تدقيق ميدانية.",
        controlsCount: 7,
        operationalBenefit: "ضمان وضوح الأهداف واكتمال التغطية الرقابية والتنسيق الفعال مع الجهات المدققة."
      },
      {
        title: "3. أوراق العمل الميدانية واختبار الضوابط (Audit Workpapers)",
        description: "توثيق خطوات الفحص، العينات المختارة، ونتائج اختبارات التصميم والتشغيل.",
        controlsCount: 7,
        operationalBenefit: "توفير أدلة تدقيق كافية وموثوقة تدعم النتائج وتتحمل فحص ومراجعة الجهات التنظيمية."
      },
      {
        title: "4. صياغة الملاحظات بالعناصر الخمسة (5 Cs Finding Methodology)",
        description: "هيكلة الملاحظة: (الشرط Condition، المعيار Criteria، السبب Cause، الأثر Consequence، الإجراء التصحيحي Action).",
        controlsCount: 7,
        operationalBenefit: "تقديم ملاحظات استشارية وبناءة تعالج الأسباب الجذرية بدلاً من معالجة الأعراض السطحية."
      },
      {
        title: "5. التقارير الختامية ومتابعة التوصيات (Audit Reporting & Follow-up)",
        description: "إصدار تقرير التدقيق النهائي، وتصنيف المخاطر، ومتابعة تنفيذ التوصيات مع لجنة المراجعة.",
        controlsCount: 7,
        operationalBenefit: "تزويد لجنة المراجعة برأي مستقل وتأكيد موضوعي حول كفاية أنظمة الرقابة الداخلية."
      }
    ],
    subControls: [
      {
        id: "IA-PRO-01",
        code: "IA-PRO-1.1",
        title: "إعداد الخطة السنوية للتدقيق الداخلي المبني على المخاطر ورفعها للجنة المراجعة للاعتماد",
        titleEn: "Annual Risk-Based Internal Audit (RBIA) Plan Formulation & Approval",
        standardClause: "IIA GIAS Standard 9.1 / SOCPA Standards / Corporate Governance",
        domain: "خطة التدقيق السنوية (Audit Plan)",
        subDomain: "تخطيط الخطة السنوية",
        taskCategory: "التدقيق والفحص الميداني (Internal Audit)",
        priority: "حرجة جداً (Critical)",
        frequency: "سنوي (Annual)",
        description: "تقييم عالم التدقيق (Audit Universe)، ومواءمة الخطة مع سجل المخاطر المؤسسي، وتحديد الموارد والميزانية التقديرية، ورفعها للاعتماد من لجنة المراجعة.",
        requiredEvidence: [
          "وثيقة الخطة السنوية للتدقيق الداخلي المعتمدة",
          "مصفوفة تقييم مخاطر عالم التدقيق (Audit Universe Risk Scoring)",
          "قرار لجنة المراجعة باعتماد الخطة والموازنة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "مراجعة نصف سنوية للخطة لتعديل المهام وفق المستجدات الطارئة والمخاطر الناشئة.",
        responsibleRole: "رئيس التدقيق الداخلي (Chief Audit Executive - CAE)",
        targetQuarter: "Q1 2026",
        slaDays: 30
      },
      {
        id: "IA-PRO-02",
        code: "IA-PRO-2.1",
        title: "إعداد واعتماد مذكرة تخطيط مهمة التدقيق (Audit Planning Memorandum - APM)",
        titleEn: "Audit Planning Memorandum (APM) & Engagement Scope Definition",
        standardClause: "IIA GIAS Standard 13.1 / Engagement Planning Guidelines",
        domain: "مذكرات التخطيط (Planning Memos)",
        subDomain: "نطاق المهمة",
        taskCategory: "التدقيق والفحص الميداني (Internal Audit)",
        priority: "عالية (High)",
        frequency: "عند الحدث (Ad-hoc)",
        description: "إعداد وثيقة APM لكل مهمة تدقيق تحدد النطاق الزمني والجغرافي، والمخاطر الرئيسية المستهدفة، ومصفوفة برامج الفحص، وإخطار الإدارة المدققة.",
        requiredEvidence: [
          "مذكرة تخطيط المهمة المعتمدة (APM)",
          "إشعار بدء مهمة التدقيق المرسل للإدارة المعنية",
          "مصفوفة المخاطر والضوابط الخاصة بالمهمة (RCM)"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "عقد اجتماع تمهيدي مع الإدارة المدققة للاتفاق على المواعيد وجدول المقابلات.",
        responsibleRole: "مدير مهمة التدقيق (Audit Engagement Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      },
      {
        id: "IA-PRO-03",
        code: "IA-PRO-3.1",
        title: "توثيق أوراق العمل الميدانية واختبارات فاعلية تصميم وتشغيل الضوابط الرقابية",
        titleEn: "Fieldwork Working Papers Documentation & Control Testing Execution",
        standardClause: "IIA GIAS Standard 13.3 / Evidence Documentation Rules",
        domain: "أوراق العمل الميدانية (Workpapers)",
        subDomain: "اختبار الضوابط",
        taskCategory: "التدقيق والفحص الميداني (Internal Audit)",
        priority: "حرجة جداً (Critical)",
        frequency: "عند الحدث (Ad-hoc)",
        description: "تنفيذ اختبارات التصميم والتشغيل للضوابط، وتوثيق العينات وطريقة الاختيار، وحفظ أوراق العمل مع الإشارات المرجعية المتقاطعة (Cross-Referencing).",
        requiredEvidence: [
          "ملف أوراق العمل الميدانية الشاملة مع توقيعات المراجع",
          "جداول سحب العينات الإحصائية وتحليل البيانات",
          "مذكرات المراجعة الإشرافية الموقعة من مدير التدقيق"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 92,
        remediationPlan: "استخدام أدوات تدقيق البيانات بالذكاء الاصطناعي لفحص المجتمع الإحصائي كاملاً.",
        responsibleRole: "مدقق داخلي أول (Senior Internal Auditor)",
        targetQuarter: "Q1 2026",
        slaDays: 14
      },
      {
        id: "IA-PRO-04",
        code: "IA-PRO-4.1",
        title: "صياغة وتوثيق ملاحظات وتوصيات التدقيق وفق منهجية العناصر الخمسة (5 Cs Finding)",
        titleEn: "5 Cs Audit Findings Structuring & Management Response Alignment",
        standardClause: "IIA GIAS Standard 14.1 / Communicating Results",
        domain: "صياغة الملاحظات (5 Cs Methodology)",
        subDomain: "هيكلة الملاحظة",
        taskCategory: "التدقيق والفحص الميداني (Internal Audit)",
        priority: "حرجة جداً (Critical)",
        frequency: "عند الحدث (Ad-hoc)",
        description: "صياغة الملاحظات بدقة متناهية تشمل: الواقع الفعلي (Condition)، المتطلب النظامي (Criteria)، السبب الجذري (Cause)، الأثر والمخاطر (Consequence)، والتوصية العملية (Corrective Action)، والحصول على رد الإدارة.",
        requiredEvidence: [
          "سجل مسودة الملاحظات (Draft Findings Sheet)",
          "محضر اجتماع إغلاق المهمة الميدانية (Exit Meeting Minutes)",
          "الردود الرسمية المكتوبة وخطط العمل من الإدارة المدققة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 95,
        remediationPlan: "الاتفاق مع الإدارة المدققة على أصحاب المسؤولية والتواريخ المستهدفة للإنجاز.",
        responsibleRole: "مدير مهمة التدقيق (Audit Engagement Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      },
      {
        id: "IA-PRO-05",
        code: "IA-PRO-5.1",
        title: "إصدار تقرير التدقيق الختامي وعرض تقرير الأنشطة ربع السنوي على لجنة المراجعة",
        titleEn: "Final Audit Report Issuance & CAE Quarterly Activity Board Reporting",
        standardClause: "IIA GIAS Standard 14.2 / Corporate Governance Regulations",
        domain: "التقارير والمتابعة (Audit Reporting)",
        subDomain: "تقارير لجنة المراجعة",
        taskCategory: "التدقيق والفحص الميداني (Internal Audit)",
        priority: "حرجة جداً (Critical)",
        frequency: "ربع سنوي (Quarterly)",
        description: "إصدار التقرير النهائي للمهمة متضمناً الرأي العام، وتلخيص نتائج مهام الربع سنة في التقرير التنفيذي المرفوع لاجتماع لجنة المراجعة.",
        requiredEvidence: [
          "تقرير التدقيق الداخلي النهائي المعتمد والموزع",
          "العرض التقديمي التنفيذي لاجتماع لجنة المراجعة",
          "محضر مناقشة التقرير وقرارات وتوجيهات اللجنة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "تجهيز التقرير التنفيذي متضمناً لوحة مؤشرات بصرية توضح توزيع مستويات المخاطر.",
        responsibleRole: "رئيس التدقيق الداخلي (Chief Audit Executive - CAE)",
        targetQuarter: "Q1 2026",
        slaDays: 10
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: التقييم وبناء الخطة السنوية RBIA",
        title: "حصر عالم التدقيق وتقييم المخاطر وبناء الخطة السنوية",
        tasks: [
          "تحديث سجل عالم التدقيق وربطه مع مصفوفة المخاطر المؤسسية الشاملة.",
          "صياغة الخطة السنوية وتحديد الميزانية والموارد ورفعها للجنة المراجعة.",
          "اعتماد ميثاق التدقيق الداخلي وإجراءات العمل المحدثة وفق GIAS 2024."
        ]
      },
      {
        phase: "المرحلة الثانية: تخطيط وتنفيذ المهام الميدانية",
        title: "إعداد مذكرات APM وتنفيذ اختبارات الضوابط الميدانية",
        tasks: [
          "إعداد واعتماد مذكرات تخطيط المهام ومصفوفات المخاطر والضوابط (RCM).",
          "تنفيذ الفحص الميداني واختبارات العينات وتوثيق أوراق العمل المرجعية.",
          "عقد جلسات الوقوف المرحلية ومناقشة المؤشرات الأولية مع المدققين."
        ]
      },
      {
        phase: "المرحلة الثالثة: صياغة الملاحظات وعقد اجتماعات الإغلاق",
        title: "صياغة الملاحظات بمنهجية 5 Cs والاتفاق على خطط المعالجة",
        tasks: [
          "هيكلة الملاحظات وفق المعايير الخمسة وتحديد الأثر المالي والتشغيلي بدقة.",
          "عقد اجتماع التخارج والمناقشة النهائية (Exit Meeting) مع الإدارة المدققة.",
          "استلام وتوثيق ردود الإدارة وخطط المعالجة والمسؤولين والمدد الزمنية."
        ]
      },
      {
        phase: "المرحلة الرابعة: إصدار التقارير ومتابعة لجان المراجعة",
        title: "إصدار التقارير النهائية وتحديث مصفوفة المتابعة اللاحقة",
        tasks: [
          "إصدار التقرير النهائي للمهمة وتوزيعه على أصحاب المصلحة المعنيين.",
          "عرض التقرير الدوري على لجنة المراجعة ومناقشة الملاحظات الحرجة.",
          "إدراج الملاحظات في سجل المتابعة اللاحقة والتحقق الدوري من الإغلاق."
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "برنامج وأوراق عمل التدقيق الداخلي وسجل الملاحظات الشامل (Internal Audit Working Papers & Findings Matrix)",
        extension: "xlsx",
        filename: "Master_Internal_Audit_Programme_and_Workpapers_2026.xlsx",
        description: "برنامج تدقيق Excel متقدم يضم مصفوفة RCM، نماذج اختبار العينات، ومصفوفة صياغة الملاحظات بالعناصر الخمسة 5 Cs."
      },
      {
        type: "policy",
        title: "ميثاق ودليل إجراءات التدقيق الداخلي المعتمد (Internal Audit Charter & Methodology Manual)",
        extension: "docx",
        filename: "Internal_Audit_Charter_and_GIAS_Methodology_Manual.docx",
        description: "دليل Word تنظيمي معتمد يوضح ميثاق التدقيق، معايير السلوك المهني، ودليل التخطيط والفحص الميداني وفق GIAS 2024."
      },
      {
        type: "register",
        title: "سجل تقييم مخاطر عالم التدقيق والخطة السنوية (Audit Universe & Annual Plan Register)",
        extension: "xlsx",
        filename: "Audit_Universe_Risk_Assessment_and_Annual_Plan.xlsx",
        description: "مصفوفة Excel متخصصة لتقييم أوزان مخاطر الإدارات والأنشطة وبناء الخطة السنوية وجدولة المهام."
      },
      {
        type: "report",
        title: "تقرير التدقيق الداخلي الختامي والتقرير التنفيذي للجنة المراجعة (Audit Report & Committee Dashboard)",
        extension: "docx",
        filename: "Internal_Audit_Final_Report_and_Committee_Dashboard.docx",
        description: "نموذج تقرير Word ختامي احترافي متضمن الرأي الرقابي، ملخص الملاحظات، وجداول التوصيات وردود الإدارة."
      }
    ]
  },

  // ==========================================
  // 5. KPI-KRI DASHBOARD
  // ==========================================
  {
    id: "KPI-KRI-METRICS",
    code: "KPI-KRI-METRICS",
    nameArabic: "لوحة ومصفوفة مؤشرات الأداء والمخاطر الحرجة (KPI / KRI Dashboard Suite)",
    nameEnglish: "Enterprise KPI / KRI Metrics & Early Warning Triggers Governance Suite",
    authority: "COSO ERM 2017 / ISO 31000 / ISACA COBIT / SAMA Risk Management",
    version: "2026 Strategic Metrics Edition (v4.0)",
    scope: "حوكمة مؤشرات الأداء الرئيسية (KPIs)، مؤشرات المخاطر الحرجة (KRIs)، وحدود التحمل وعتبات الإنذار المبكر (Thresholds)",
    domainsCount: 5,
    subControlsCount: 34,
    summary: "منظومة استراتيجية رفيعة المستوى لتصميم وقياس وحوكمة مؤشرات الأداء الرئيسية (KPIs) ومؤشرات المخاطر الحرجة (KRIs)، تتضمن مصفوفات عتبات الإنذار المبكر ثلاثية المستويات (Green / Amber / Red Triggers)، ومؤشرات سرعة الاستجابة والمعالجة (MTTR & Lead Time)، ولوحات القيادة التنفيذية لمجلس الإدارة ولجنة المخاطر.",
    keyPillars: [
      {
        title: "1. مؤشرات الحوكمة والأداء المؤسسي (GRC KPIs)",
        description: "قياس كفاءة الحوكمة، معدل إنجاز الخطط، وتدريب الموظفين.",
        controlsCount: 7,
        operationalBenefit: "قياس دقيق للعائد على استثمار برامج الحوكمة ونسبة الالتزام المؤسسي."
      },
      {
        title: "2. مؤشرات المخاطر والإنذار المبكر (KRI Early Warning Triggers)",
        description: "رصد إشارات الخطر المبكرة في السيولة، والائتمان، والتشغيل، والسيبراني.",
        controlsCount: 7,
        operationalBenefit: "التنبؤ بالأزمات والمخاطر الحرجة قبل وقوعها بـ 30 إلى 60 يوماً."
      },
      {
        title: "3. عتبات وحدود التحمل ومسارات التصعيد (Thresholds & Tolerances)",
        description: "تحديد الحدود الآمنة والتحذيرية والحرجة لكل مؤشر وتفعيل الاستجابة.",
        controlsCount: 7,
        operationalBenefit: "أتمتة خطط الطوارئ وتفعيل التدخل الاستباقي عند كسر عتبات الخطر."
      },
      {
        title: "4. مؤشرات الامتثال والصمود السيبراني (Cyber & Compliance KRIs)",
        description: "مؤشرات وقت معالجة الثغرات MTTR، وحوادث الخصوصية، ومعدل الامتثال الوطني.",
        controlsCount: 7,
        operationalBenefit: "المراقبة اللحظية لصمود البنية التحتية والامتثال لضوابط NCA و SAMA."
      },
      {
        title: "5. لوحات التقارير التنفيذية ومجلس الإدارة (Executive Dashboards)",
        description: "تصميم بطاقات الأداء المتوازن وعروض لوحة القيادة البصرية للقيادة العليا.",
        controlsCount: 6,
        operationalBenefit: "تمكين مجلس الإدارة من اتخاذ قرارات استراتيجية مبنية على بيانات موثوقة ومحدثة."
      }
    ],
    subControls: [
      {
        id: "KPI-KRI-01",
        code: "KPI-KRI-1.1",
        title: "تصميم واعتماد مصفوفة مؤشرات الأداء الرئيسية (KPIs) لقطاع الحوكمة والمخاطر والالتزام",
        titleEn: "Enterprise GRC Key Performance Indicators (KPIs) Framework & Targets",
        standardClause: "COSO ERM Principle 12 / ISO 37000 / Balanced Scorecard",
        domain: "مؤشرات الحوكمة (GRC KPIs)",
        subDomain: "مؤشرات الأداء",
        taskCategory: "قياس ومؤشرات الأداء (KPI & KRI Governance)",
        priority: "حرجة جداً (Critical)",
        frequency: "ربع سنوي (Quarterly)",
        description: "تحديد المؤشرات الاستراتيجية والتشغيلية للحوكمة تشمل: نسبة إنجاز مراجعة السياسات، نسبة إغلاق ملاحظات التدقيق، ونسبة تغطية تدريب الوعي الأمني.",
        requiredEvidence: [
          "مصفوفة مؤشرات GRC KPIs المعتمدة مع خطوط الأساس والمستهدفات",
          "لوحة بطاقة الأداء المتوازن لقطاع الحوكمة",
          "تقرير نتائج القياس الربع سنوي المقدم للإدارة العليا"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "مراجعة المستهدفات سنوياً وربطها بمكافآت وحوافز فرق العمل.",
        responsibleRole: "مدير التخطيط الاستراتيجي ومؤشرات الأداء (KPI & Strategy Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 14
      },
      {
        id: "KPI-KRI-02",
        code: "KPI-KRI-2.1",
        title: "بناء وتفعيل مصفوفة مؤشرات المخاطر الحرجة (KRIs) ونقاط الإنذار المبكر الاستباقية",
        titleEn: "Key Risk Indicators (KRIs) Matrix & Early Warning Trigger Thresholds",
        standardClause: "COSO ERM / ISO 31000 Clause 6.5 / SAMA Enterprise Risk Guidelines",
        domain: "مؤشرات المخاطر (KRI Triggers)",
        subDomain: "الإنذار المبكر",
        taskCategory: "قياس ومؤشرات الأداء (KPI & KRI Governance)",
        priority: "حرجة جداً (Critical)",
        frequency: "شهري (Monthly)",
        description: "تحديد مؤشرات KRI لجميع المخاطر المؤسسية المصنفة كعالية أو حرجة، وتعيين عتبات القياس ثلاثية المستويات (أخضر / أصفر / أحمر) وتحديد مسار الإخطار.",
        requiredEvidence: [
          "سجل ومصفوفة مؤشرات المخاطر الحرجة KRIs المحدث",
          "تقرير حركة المؤشرات الشهرية (KRI Trend Analysis)",
          "سجلات إشعارات الإنذار المبكر المرفوعة للجنة المخاطر"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 95,
        remediationPlan: "ربط مؤشرات KRI بقواعد البيانات التشغيلية لتحديث القراءات بشكل فوري ومؤتمت.",
        responsibleRole: "مدير إدارة المخاطر المؤسسية (Enterprise Risk Manager)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      },
      {
        id: "KPI-KRI-03",
        code: "KPI-KRI-3.1",
        title: "تحديد ومراجعة عتبات شهية المخاطر وحدود التحمل المؤسسية (Risk Appetite Limits)",
        titleEn: "Risk Appetite Thresholds, Tolerances & Breaches Escalation Protocol",
        standardClause: "SAMA Risk Governance / CMA Corporate Governance Regulations Article 70",
        domain: "عتبات التحمل (Thresholds & Tolerances)",
        subDomain: "شهية المخاطر",
        taskCategory: "قياس ومؤشرات الأداء (KPI & KRI Governance)",
        priority: "حرجة جداً (Critical)",
        frequency: "ربع سنوي (Quarterly)",
        description: "مقارنة القراءات الفعلية للمخاطر مع حدود شهية المخاطر المعتمدة من مجلس الإدارة، وتوثيق أي تجاوز لحدود التحمل وإطلاق خطة المعالجة الفورية.",
        requiredEvidence: [
          "بيان شهية المخاطر ومصفوفة حدود التحمل المعتمدة",
          "تقرير تحليل تجاوزات حدود المخاطر (Risk Appetite Breach Log)",
          "قرارات لجنة إدارة المخاطر بشأن التجاوزات المرصودة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "رفع تقرير فوري للرئيس التنفيذي ولجنة المخاطر عند تجاوز مؤشر للمستوى الأحمر.",
        responsibleRole: "رئيس إدارة المخاطر (Chief Risk Officer - CRO)",
        targetQuarter: "Q1 2026",
        slaDays: 5
      },
      {
        id: "KPI-KRI-04",
        code: "KPI-KRI-4.1",
        title: "قياس ومراقبة مؤشرات وقت الاستجابة وحل الثغرات والحوادث (MTTR & MTTD Metrics)",
        titleEn: "Mean Time to Detect (MTTD) & Mean Time to Remediate (MTTR) Tracking",
        standardClause: "NCA ECC / SAMA CSF / ISO 27004 Metrics & Measurement",
        domain: "مؤشرات الصمود السيبراني (Cyber KRIs)",
        subDomain: "سرعة الاستجابة MTTR",
        taskCategory: "معالجة الثغرات والجاهزية (Vulnerability & SecOps)",
        priority: "عالية (High)",
        frequency: "شهري (Monthly)",
        description: "احتساب وتتبع متوسط وقت اكتشاف الحوادث السيبرانية (MTTD) ومتوسط وقت المعالجة والإغلاق (MTTR) ومقارنتها بالمستهدفات القياسية المعتمدة.",
        requiredEvidence: [
          "تقرير تحليل مؤشرات MTTD و MTTR الشهري",
          "لوحة قياس أداء مركز العمليات الأمنية SOC",
          "خطط تحسين سرعة الاستجابة والتعافي"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 90,
        remediationPlan: "تطبيق تقنيات الأتمتة والاستجابة الأمنية (SOAR) لخفض زمن الاستجابة لأقل من 30 دقيقة.",
        responsibleRole: "قائد عمليات الأمن السيبراني والمراقبة (SecOps Lead)",
        targetQuarter: "Q1 2026",
        slaDays: 7
      },
      {
        id: "KPI-KRI-05",
        code: "KPI-KRI-5.1",
        title: "إعداد وتحديث لوحة مؤشرات الأداء والمخاطر التنفيذية لمجلس الإدارة ولجنة المخاطر",
        titleEn: "Board & Risk Committee Executive KPI / KRI Dashboard & Heatmap",
        standardClause: "Corporate Governance Principles / IIA Standards / SAMA",
        domain: "لوحات التقارير التنفيذية (Executive Dashboards)",
        subDomain: "لوحة مجلس الإدارة",
        taskCategory: "قياس ومؤشرات الأداء (KPI & KRI Governance)",
        priority: "حرجة جداً (Critical)",
        frequency: "ربع سنوي (Quarterly)",
        description: "تصميم وتحديث لوحة القيادة البصرية المتضمنة الخريطة الحرارية للمخاطر (Heatmap)، ومعدلات الامتثال، والاتجاهات المستقبلية للعرض في اجتماعات المجلس.",
        requiredEvidence: [
          "ملف لوحة القيادة التنفيذية لمجلس الإدارة المحدث (Executive Dashboard)",
          "الخريطة الحرارية لمخاطر المنشأة (Enterprise Risk Heatmap)",
          "محاضر استعراض اللوحة وتوجيهات مجلس الإدارة"
        ],
        taskStatus: "مكتملة ومحققة ✓",
        completionRate: 100,
        remediationPlan: "توفير نسخة تفاعلية رقمية عبر بوابات أعضاء مجلس الإدارة الآمنة.",
        responsibleRole: "مدير عام الحوكمة والمخاطر والالتزام (Chief GRC Officer)",
        targetQuarter: "Q1 2026",
        slaDays: 10
      }
    ],
    implementationGuide: [
      {
        phase: "المرحلة الأولى: حصر وتصميم المؤشرات وعتبات القياس",
        title: "تحديد مؤشرات KPI و KRI واعتماد عتبات الإنذار المبكر",
        tasks: [
          "حصر وتحديد مؤشرات الأداء والمخاطر لجميع القطاعات الحيوية بالمنشأة.",
          "تصميم مصفوفة العتبات ثلاثية المستويات (أخضر / أصفر / أحمر) ومسارات الإخطار.",
          "اعتماد سياسة ودليل قياس وحوكمة مؤشرات الأداء والمخاطر من لجنة المخاطر."
        ]
      },
      {
        phase: "المرحلة الثانية: ربط مصادر البيانات وتفعيل القياس",
        title: "تغذية المؤشرات بالبيانات الفعلية وأتمتة سجلات التتبع",
        tasks: [
          "تحديد مصادر البيانات وملاك المؤشرات وتحديد دورية جمع البيانات.",
          "تفعيل سجل Excel التفاعلي لاحتساب المؤشرات وإصدار الخرائط الحرارية.",
          "إطلاق اختبار تجريبي لآلية الإنذار المبكر والتحقق من دقة التنبيهات."
        ]
      },
      {
        phase: "المرحلة الثالثة: لوحات القيادة والتقارير التنفيذية",
        title: "تصميم لوحات القيادة البصرية وعرضها على الإدارة واللجان",
        tasks: [
          "تصميم لوحات المؤشرات التنفيذية للرئيس التنفيذي ولجنة المخاطر والمجلس.",
          "تضمين تحليلات الاتجاهات التاريخية (Trend Analysis) والتنبؤات المستقبلية.",
          "عقد الاجتماعات الربع سنوية لمناقشة المؤشرات واتخاذ القرارات التصحيحية."
        ]
      },
      {
        phase: "المرحلة الرابعة: المراجعة والمعايرة السنوية",
        title: "معايرة دقة المؤشرات وتحديث شهية المخاطر",
        tasks: [
          "تقييم كفاءة وقدرة مؤشرات KRI على التنبؤ بالأحداث والمخاطر الفعلية.",
          "إعادة ضبط عتبات القياس وتحديث مؤشرات KPIs وفق الاستراتيجية الجديدة.",
          "استخراج تقرير النضج السنوي لمنظومة قياس الأداء والمخاطر المؤسسية."
        ]
      }
    ],
    officialDeliverables: [
      {
        type: "matrix",
        title: "سجل ومصفوفة مؤشرات الأداء والمخاطر الحرجة التفاعلية (KPI & KRI Master Matrix & Heatmap)",
        extension: "xlsx",
        filename: "Master_Enterprise_KPI_KRI_Dashboard_2026.xlsx",
        description: "مصفوفة Excel تفاعلية متقدمة تضم حسابات المؤشرات، عتبات الإنذار، بطاقة الأداء، والخريطة الحرارية التلقائية."
      },
      {
        type: "policy",
        title: "دليل حوكمة وقياس مؤشرات الأداء والمخاطر وعتبات الإنذار (KPI & KRI Governance Framework Manual)",
        extension: "docx",
        filename: "KPI_KRI_Governance_and_Early_Warning_Framework.docx",
        description: "دليل Word إجرائي واستراتيجي شامل يحدد منهجية اختيار المؤشرات، معادلات القياس، ومسارات تصعيد التجاوزات."
      },
      {
        type: "register",
        title: "سجل تتبع تجاوزات شهية المخاطر ومؤشرات MTTR (Risk Appetite Breaches & MTTR Log)",
        extension: "xlsx",
        filename: "Risk_Appetite_Breaches_and_SecOps_MTTR_Tracker.xlsx",
        description: "سجل Excel تشغيلي لتوثيق حالات خروج المؤشرات عن الحدود المسموحة ومتابعة خطط المعالجة ومؤشرات MTTR."
      },
      {
        type: "report",
        title: "التقرير التنفيذي لمؤشرات الأداء والمخاطر لمجلس الإدارة (Executive Board KPI / KRI Report)",
        extension: "docx",
        filename: "Executive_Board_Quarterly_KPI_KRI_Report.docx",
        description: "تقرير Word تنفيذي رفيع المستوى يتضمن ملخص الأداء الاستراتيجي، خريطة المخاطر، وحالة الإنذارات المبكرة."
      }
    ]
  }
];
