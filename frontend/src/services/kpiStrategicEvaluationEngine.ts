// src/services/kpiStrategicEvaluationEngine.ts
// Strategic KPI Selection, Quality Filtering, Charter Documentation & Governance Engine

export type KPICategory =
  | "المالية"
  | "العملاء وأصحاب المصلحة"
  | "العمليات الداخلية"
  | "الموارد ورأس المال البشري"
  | "الجودة والامتثال"
  | "المشروعات والمبادرات";

export type KPIType = "Leading (استباقي / إنذار مبكر)" | "Lagging (نتائج تابعة / قياس بعدي)";

export interface KPIToleranceBands {
  greenBand: string; // في النطاق المستهدف
  yellowBand: string; // انحراف طفيف مقبول
  redBand: string; // انحراف حرج يستلزم تدخل
}

export interface KPIEvaluationScores {
  strategicAlignment: number; // 1-5: الارتباط بهدف استراتيجي
  valueFlow: number;          // 1-5: قياس تدفق القيمة الحقيقية
  dataReliability: number;    // 1-5: توفر وموثوقية البيانات
  influenceAbility: number;   // 1-5: قدرة الفريق على التأثير
  decisionTrigger: number;    // 1-5: القدرة على إطلاق قرار وإجراء فوري
  compositeQualityScore: number; // 0-100%
}

export interface KPIItem {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  category: KPICategory;
  type: KPIType;
  strategicObjective: string; // ما الأهداف المطلوب تحقيقها؟
  measurementScope: string;   // ما نطاق القياس؟
  desiredOutcome: string;     // ما النتائج التي نريد متابعتها؟
  formula: string;            // تعريف المؤشر وطريقة حسابه
  dataSource: string;         // مصدر البيانات
  targetValue: string;        // المستهدف Target
  targetNumber: number;
  currentActual: number;
  unit: string;
  frequency: "يومي" | "أسبوعي" | "شهري" | "ربع سنوي" | "نصف سنوي" | "سنوي"; // دورية القياس
  owner: string;              // المسؤول عن المتابعة
  tolerances: KPIToleranceBands; // حدود الأداء المقبولة
  correctiveAction: string;   // الإجراء المطلوب عند حدوث انحراف
  decisionImpact: string;     // القرار أو الإجراء المدعوم
  evaluationScores: KPIEvaluationScores;
  status: "معتمد وفعال" | "قيد المراجعة" | "مؤشر مرشح";
  notes?: string;
}

// ---------------------------------------------------------------------------
// 1. COMPREHENSIVE STRATEGIC KPI BENCHMARK DATASET (24+ High-Caliber KPIs)
// ---------------------------------------------------------------------------
export const DEFAULT_STRATEGIC_KPIS: KPIItem[] = [
  // --- 1. المالية (Financial) ---
  {
    id: "kpi-fin-01",
    code: "FIN-KPI-01",
    nameAr: "نسبة الوفر المالي المحقق من توصيات التدقيق والرقابة",
    nameEn: "Financial Savings from Audit Recommendations",
    category: "المالية",
    type: "Lagging (نتائج تابعة / قياس بعدي)",
    strategicObjective: "تعظيم القيمة المضافة وحماية أصول المنشأة من الهدر والتسريب",
    measurementScope: "جميع تقارير المراجعة الداخلية والتحقيقات المعتمدة",
    desiredOutcome: "استرداد المبالغ غير المشروعة وتخفيض الهدر التشغيلي السنوي",
    formula: "(إجمالي الوفورات المالية المحققة فعلياً ÷ إجمالي ميزانية إدارة التدقيق) × 100",
    dataSource: "نظام ERP وسجلات التسويات المالية المعتمدة من الإدارة المالية",
    targetValue: "350%",
    targetNumber: 350,
    currentActual: 385,
    unit: "%",
    frequency: "ربع سنوي",
    owner: "مدير المراجعة المالية والمخاطر",
    tolerances: {
      greenBand: "≥ 300% (أداء استثنائي متفوق)",
      yellowBand: "200% - 299% (في الحدود المقبولة)",
      redBand: "< 200% (انحراف يستوجب مراجعة أولويات خطة التدقيق)"
    },
    correctiveAction: "إعادة توجيه مهام التدقيق نحو العمليات والمشتريات ذات القيمة المالية العالية ومخاطر الهدر.",
    decisionImpact: "قرار توسيع أو إعادة هيكلة الميزانية الاستثمارية لأنشطة التدقيق والرقابة.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 4,
      decisionTrigger: 5,
      compositeQualityScore: 96
    },
    status: "معتمد وفعال"
  },
  {
    id: "kpi-fin-02",
    code: "FIN-KPI-02",
    nameAr: "معدل انحراف المصروفات التشغيلية الفعلية عن الموازنة المعتمدة",
    nameEn: "OPEX Budget Variance Rate",
    category: "المالية",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "الانضباط المالي والالتزام بحدود الإنفاق المعتمدة",
    measurementScope: "كافة مراكز التكلفة والقطاعات التشغيلية بالشركة",
    desiredOutcome: "تجنب العجز المالي والإنفاق غير المخطط له مسبقاً",
    formula: "((المصروفات الفعلية - المصروفات المقدرة) ÷ المصروفات المقدرة) × 100",
    dataSource: "التقارير المحاسبية الشهرية لنظام تخطيط الموارد SAP / Oracle",
    targetValue: "± 3%",
    targetNumber: 3,
    currentActual: 2.1,
    unit: "%",
    frequency: "شهري",
    owner: "مدير التخطيط المالي والميزانية",
    tolerances: {
      greenBand: "ضمن نطاق ± 3%",
      yellowBand: "بين 3.1% إلى 6.0%",
      redBand: "> 6.0% (تجاوز حرج للموازنة)"
    },
    correctiveAction: "تجميد الصرف على البنود غير الحرجة وطلب مبررات فورية من مديري مراكز التكلفة المنحرفة.",
    decisionImpact: "إقرار تعديل المخصصات المالية أو إعادة توزيع السيولة بين القطاعات.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 4,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 5,
      compositeQualityScore: 94
    },
    status: "معتمد وفعال"
  },

  // --- 2. العملاء وأصحاب المصلحة (Customers & Stakeholders) ---
  {
    id: "kpi-cust-01",
    code: "CUST-KPI-01",
    nameAr: "مؤشر رضا لجنة التدقيق ومجلس الإدارة عن جودة التقارير (Audit NPS)",
    nameEn: "Audit Committee Satisfaction Score",
    category: "العملاء وأصحاب المصلحة",
    type: "Lagging (نتائج تابعة / قياس بعدي)",
    strategicObjective: "تقديم رؤى وبصيرة استراتيجية موثوقة لأعلى سلطة حوكمة بالمنشأة",
    measurementScope: "اجتماعات لجنة المراجعة الدورية وتقييم المخرجات السنوية",
    desiredOutcome: "رفع موثوقية وجودة التحليلات المقدمة لأعضاء المجلس",
    formula: "متوسط تقييم استبيان رضا أعضاء لجنة التدقيق (من 10 نقاط)",
    dataSource: "استبيان التقييم السنوي والربع سنوي للجنة التدقيق والمجلس",
    targetValue: "9.0 / 10",
    targetNumber: 9.0,
    currentActual: 9.4,
    unit: "درجة",
    frequency: "ربع سنوي",
    owner: "الرئيس التنفيذي للمراجعة الداخلية (CAE)",
    tolerances: {
      greenBand: "≥ 8.5 (ممتاز)",
      yellowBand: "7.0 - 8.4 (مقبول مع فرص تحسين)",
      redBand: "< 7.0 (قصور في تلبية تطلعات اللجنة)"
    },
    correctiveAction: "عقد جلسة مواءمة استراتيجية مع رئيس لجنة التدقيق لتحديث هيكل ومحتوى التقارير.",
    decisionImpact: "تعديل جدول أعمال اجتماعات الحوكمة ونطاق التقارير المرفوعة.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 4,
      influenceAbility: 4,
      decisionTrigger: 5,
      compositeQualityScore: 92
    },
    status: "معتمد وفعال"
  },
  {
    id: "kpi-cust-02",
    code: "CUST-KPI-02",
    nameAr: "متوسط زمن الاستجابة لشكاوى واقتراحات العملاء وأصحاب المصلحة",
    nameEn: "Stakeholder Query & Complaint Resolution Time",
    category: "العملاء وأصحاب المصلحة",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "تعزيز الشفافية وتجربة المستفيدين وسرعة معالجة الثغرات",
    measurementScope: "بوابة الشكاوى والاستفسارات وخدمة العملاء",
    desiredOutcome: "الحفاظ على سمعة المنشأة ومنع تصعيد النزاعات",
    formula: "إجمالي ساعات إغلاق التذاكر ÷ إجمالي التذاكر المستلمة",
    dataSource: "نظام إدارة علاقات العملاء CRM وبوابة العناية بالمستفيدين",
    targetValue: "≤ 4 ساعات",
    targetNumber: 4,
    currentActual: 3.2,
    unit: "ساعة",
    frequency: "أسبوعي",
    owner: "مدير تجربة العميل والاتصال المؤسسي",
    tolerances: {
      greenBand: "≤ 4 ساعات",
      yellowBand: "4.1 - 8 ساعات",
      redBand: "> 8 ساعات (تأخر غير مقبول)"
    },
    correctiveAction: "زيادة موظفي الاستجابة وتفعيل مسار التصعيد التلقائي للمشرفين.",
    decisionImpact: "قرار تحسين العمليات التشغيلية وتعديل اتفاقيات مستوى الخدمة (SLA).",
    evaluationScores: {
      strategicAlignment: 4,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 4,
      compositeQualityScore: 90
    },
    status: "معتمد وفعال"
  },

  // --- 3. العمليات الداخلية (Internal Processes) ---
  {
    id: "kpi-proc-01",
    code: "PROC-KPI-01",
    nameAr: "متوسط زمن دورة المراجعة والتدقيق الكاملة (Audit Cycle Time)",
    nameEn: "End-to-End Audit Cycle Time",
    category: "العمليات الداخلية",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "تسريع تقديم التقارير التأكيدية لتمكين الإدارة من اتخاذ القرارات في الوقت المناسب",
    measurementScope: "من تاريخ بدء التخطيط للمهمة حتى إصدار التقرير النهائي المعتمد",
    desiredOutcome: "إصدار التقارير قبل تقادم الوقائع والمخاطر",
    formula: "إجمالي أيام العمل المستغرقة في مهام التدقيق ÷ عدد المهام المكتملة",
    dataSource: "نظام إدارة التدقيق الإلكتروني (e-Audit Management System)",
    targetValue: "≤ 25 يوم عمل",
    targetNumber: 25,
    currentActual: 21,
    unit: "يوم",
    frequency: "شهري",
    owner: "مدير ضمان جودة العمليات والتدقيق",
    tolerances: {
      greenBand: "≤ 25 يوم عمل",
      yellowBand: "26 - 35 يوم عمل",
      redBand: "> 35 يوم عمل (تأخر في إصدار التقارير)"
    },
    correctiveAction: "مراجعة إجراءات الفحص الميداني واعتماد نماذج أوراق عمل آلية (5C Automated Workpapers).",
    decisionImpact: "إعادة توزيع المراجعين وتخفيف الإجراءات البيروقراطية في مراجعة المسودات.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 5,
      compositeQualityScore: 98
    },
    status: "معتمد وفعال"
  },
  {
    id: "kpi-proc-02",
    code: "PROC-KPI-02",
    nameAr: "نسبة إغلاق ومعالجة ملاحظات التدقيق الداخلي في موعدها المستهدف",
    nameEn: "On-Time Audit Finding Remediation Rate",
    category: "العمليات الداخلية",
    type: "Lagging (نتائج تابعة / قياس بعدي)",
    strategicObjective: "ضمان الفاعلية التشغيلية ومعالجة الثغرات الرقابية المكتشفة",
    measurementScope: "كافة الإدارات التنفيذية والملاحظات الصادرة",
    desiredOutcome: "تقليص المخاطر المتبقية ومنع تكرار الأخطاء النظامية",
    formula: "(عدد الملاحظات المغلقة في موعدها ÷ إجمالي الملاحظات المستحقة للإغلاق) × 100",
    dataSource: "بوابة المتابعة الآلية للنتائج (Follow-up & Findings Hub)",
    targetValue: "≥ 90%",
    targetNumber: 90,
    currentActual: 93.5,
    unit: "%",
    frequency: "شهري",
    owner: "رئيس وحدة المتابعة والالتزام",
    tolerances: {
      greenBand: "≥ 90%",
      yellowBand: "75% - 89.9%",
      redBand: "< 75% (تراكم المخاطر غير المعالجة)"
    },
    correctiveAction: "رفع تقرير تصعيدي فوري للرئيس التنفيذي ولجنة المراجعة بأسماء الإدارات المتأخرة.",
    decisionImpact: "ربط تقييم ومكافأة مديري الإدارات بنسب إغلاق ملاحظات التدقيق الخاصة بهم.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 4,
      decisionTrigger: 5,
      compositeQualityScore: 96
    },
    status: "معتمد وفعال"
  },

  // --- 4. الموارد ورأس المال البشري (Resources & Human Capital) ---
  {
    id: "kpi-hr-01",
    code: "HR-KPI-01",
    nameAr: "نسبة حصول أعضاء الفريق على الشهادات المهنية المعتمدة (CIA, CISA, CFE, SOCPA)",
    nameEn: "Professional Certification Coverage Rate",
    category: "الموارد ورأس المال البشري",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "بناء كادر بشري قيادي متمكن بمعايير عالمية",
    measurementScope: "جميع أعضاء فريق التدقيق والرقابة وإدارة المخاطر",
    desiredOutcome: "رفع كفاءة وموثوقية مخرجات المراجعة والتحقيقات",
    formula: "(عدد الموظفين الحاصلين على شهادة مهنية واحدة على الأقل ÷ إجمالي الموظفين) × 100",
    dataSource: "سجلات الموارد البشرية وإدارة التعلم والتطوير (HRIS)",
    targetValue: "≥ 80%",
    targetNumber: 80,
    currentActual: 85,
    unit: "%",
    frequency: "ربع سنوي",
    owner: "مدير تطوير المواهب والتدريب المهني",
    tolerances: {
      greenBand: "≥ 80%",
      yellowBand: "60% - 79%",
      redBand: "< 60% (ضعف التأهيل التخصصي)"
    },
    correctiveAction: "تقديم منح ورعاية رسوم الاختبارات المهنية وتوفير معسكرات تدريبية متخصصة.",
    decisionImpact: "اعتماد خطة الترقيات والمكافآت السنوية بناءً على اجتياز الشهادات المهنية.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 4,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 4,
      compositeQualityScore: 92
    },
    status: "معتمد وفعال"
  },
  {
    id: "kpi-hr-02",
    code: "HR-KPI-02",
    nameAr: "معدل استبقاء الكفاءات والمواهب الحرجة (Retention Rate)",
    nameEn: "Critical Talent Retention Rate",
    category: "الموارد ورأس المال البشري",
    type: "Lagging (نتائج تابعة / قياس بعدي)",
    strategicObjective: "الحفاظ على رأس المال المعرفي والخبرات التراكمية",
    measurementScope: "الموظفون المصنفون ككفاءات محورية وأصحاب أداء عالي",
    desiredOutcome: "تقليل تكاليف الاستبدال وضمان استمرارية الأعمال والمشاريع",
    formula: "(عدد الكفاءات المستمرة نهاية الفترة ÷ عدد الكفاءات بداية الفترة) × 100",
    dataSource: "نظام إدارة الموارد البشرية ومؤشرات دوران العمل",
    targetValue: "≥ 92%",
    targetNumber: 92,
    currentActual: 94.2,
    unit: "%",
    frequency: "نصف سنوي",
    owner: "رئيس قطاع رأس المال البشري",
    tolerances: {
      greenBand: "≥ 92%",
      yellowBand: "85% - 91.9%",
      redBand: "< 85% (تسرب معرفي حرج)"
    },
    correctiveAction: "مراجعة سلم الرواتب والبدلات ومقارنته بالسوق وتقديم حوافز استبقاء طويلة الأجل.",
    decisionImpact: "تعديل سياسات التعويضات والمزايا وبيئة العمل المؤسسية.",
    evaluationScores: {
      strategicAlignment: 4,
      valueFlow: 4,
      dataReliability: 5,
      influenceAbility: 4,
      decisionTrigger: 5,
      compositeQualityScore: 88
    },
    status: "معتمد وفعال"
  },

  // --- 5. الجودة والامتثال (Quality & Compliance) ---
  {
    id: "kpi-qc-01",
    code: "QC-KPI-01",
    nameAr: "مؤشر المطابقة لمعايير التدقيق الداخلي العالمية (Global IIA Standards 2024)",
    nameEn: "IIA 2024 Global Standards Conformance Score",
    category: "الجودة والامتثال",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "الالتزام بأعلى المعايير المهنية الدولية وضمان جودة النشاط",
    measurementScope: "برنامج ضمان وتحسين الجودة المستمر (QAIP)",
    desiredOutcome: "الحصول على تصنيف 'مطابق بوجه عام' في التقييم الخارجي المستقل (QAR)",
    formula: "نسبة استيفاء معايير IIA الخمسة عشر في التقييم الداخلي الدوري لبرنامج QAIP",
    dataSource: "سجلات مراجعات الجودة الداخلية وملفات الفحص النظير (Peer Reviews)",
    targetValue: "≥ 95%",
    targetNumber: 95,
    currentActual: 97,
    unit: "%",
    frequency: "ربع سنوي",
    owner: "مسؤول برنامج ضمان الجودة (QAIP Leader)",
    tolerances: {
      greenBand: "≥ 95%",
      yellowBand: "85% - 94.9%",
      redBand: "< 85% (عدم مطابقة للمتطلبات الدولية)"
    },
    correctiveAction: "تحديث دليل سياسات المراجعة الداخلية وإلزام الفريق بقوائم التحقق المعيارية.",
    decisionImpact: "إصدار تقرير المطابقة السنوي الموجه للجنة التدقيق والجهات التنظيمية.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 5,
      compositeQualityScore: 98
    },
    status: "معتمد وفعال"
  },
  {
    id: "kpi-qc-02",
    code: "QC-KPI-02",
    nameAr: "معدل الحوادث والمخالفات التنظيمية والسيبرانية الصفرية (Zero-Breach Rate)",
    nameEn: "Zero Regulatory & PDPL Breach Rate",
    category: "الجودة والامتثال",
    type: "Lagging (نتائج تابعة / قياس بعدي)",
    strategicObjective: "حماية سمعة المنشأة وتجنب العقوبات والغرامات النظامية (SDAIA / NCA / CMA)",
    measurementScope: "كافة العمليات وأنظمة معالجة البيانات الشخصية والأمن السيبراني",
    desiredOutcome: "سجل نظيف خالٍ من أي غرامات أو إيقافات نظامية",
    formula: "عدد المخالفات التنظيمية المرصودة من الجهات الإشرافية خلال الفترة",
    dataSource: "سجل الامتثال المؤسسي وإخطارات الجهات الحكومية والرقابية",
    targetValue: "0 مخالفة",
    targetNumber: 0,
    currentActual: 0,
    unit: "مخالفة",
    frequency: "شهري",
    owner: "مدير عام الامتثال والحوكمة ومسؤول حماية البيانات (DPO)",
    tolerances: {
      greenBand: "0 مخالفة (مطابقة مثالية)",
      yellowBand: "1 مخالفة غير جوهرية تمت معالجتها فوراً",
      redBand: "≥ 2 مخالفات أو غرامة مالية (خطر حرج)"
    },
    correctiveAction: "إجراء تحقيق عاجل وفصل الصلاحيات وتفعيل خطة تصحيحية إلزامية خلال 48 ساعة.",
    decisionImpact: "مساءلة القيادات التنفيذية المعنية وإبلاغ لجنة الحوكمة والمخاطر.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 4,
      decisionTrigger: 5,
      compositeQualityScore: 96
    },
    status: "معتمد وفعال"
  },

  // --- 6. المشروعات والمبادرات (Projects & Initiatives) ---
  {
    id: "kpi-proj-01",
    code: "PROJ-KPI-01",
    nameAr: "مؤشر كفاءة أداء الجدول الزمني للمشاريع الاستراتيجية (Schedule Performance Index - SPI)",
    nameEn: "Strategic Projects SPI",
    category: "المشروعات والمبادرات",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "تسليم المبادرات ومشاريع التحول المؤسسي في الوقت المحدد دون تأخير",
    measurementScope: "كافة المشاريع والمبادرات المدرجة في الخطة الاستراتيجية",
    desiredOutcome: "تحقيق القيمة المتوقعة من الاستثمارات دون تعطل للعمليات",
    formula: "القيمة المكتسبة (EV) ÷ القيمة المخططة (PV)",
    dataSource: "نظام إدارة المشاريع المؤسسية (EPMO Dashboard)",
    targetValue: "≥ 1.0",
    targetNumber: 1.0,
    currentActual: 1.06,
    unit: "مؤشر",
    frequency: "شهري",
    owner: "مدير مكتب إدارة المشاريع الاستراتيجية (PMO)",
    tolerances: {
      greenBand: "≥ 1.0 (متقدم على الجدول أو مطابق)",
      yellowBand: "0.85 - 0.99 (تأخر طفيف يمكن تداركه)",
      redBand: "< 0.85 (تعثر حرج في تسليم المشروع)"
    },
    correctiveAction: "إعادة تقدير المسار الحرج (Critical Path) وزيادة الموارد أو تقليص النطاق غير الضروري.",
    decisionImpact: "قرار تمديد العقود أو التدخل بإجراءات تصحيحية من اللجنة التوجيهية للمشروع.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 5,
      compositeQualityScore: 96
    },
    status: "معتمد وفعال"
  },
  {
    id: "kpi-proj-02",
    code: "PROJ-KPI-02",
    nameAr: "نسبة أتمتة الرقابة والتحول إلى التدقيق المستمر (Continuous Audit Automation)",
    nameEn: "Continuous Audit Controls Automation Rate",
    category: "المشروعات والمبادرات",
    type: "Leading (استباقي / إنذار مبكر)",
    strategicObjective: "التحول الرقمي للرقابة والانتقال من الفحص الموسمي إلى المراقبة اللحظية 24/7",
    measurementScope: "الضوابط الرقابية الحرجة في دورات المشتريات، الخزينة، الرواتب، وسلاسل الإمداد",
    desiredOutcome: "اكتشاف الاستثناءات وشبهات الاحتيال لحظة وقوعها بدلاً من اكتشافها لاحقاً",
    formula: "(عدد الضوابط الرقابية المراقبة آلياً ÷ إجمالي الضوابط الرقابية الرئيسية) × 100",
    dataSource: "منصة مراقبة الاستثناءات والذكاء الاصطناعي (AI Workbench & Continuous Monitoring)",
    targetValue: "≥ 75%",
    targetNumber: 75,
    currentActual: 82,
    unit: "%",
    frequency: "ربع سنوي",
    owner: "رئيس وحدة الابتكار والتدقيق الرقمي",
    tolerances: {
      greenBand: "≥ 75%",
      yellowBand: "50% - 74%",
      redBand: "< 50% (اعتماد مفرط على الفحص اليدوي التقليدي)"
    },
    correctiveAction: "ربط واجهات برمجة التطبيقات (APIs) مع أنظمة ERP وقواعد بيانات المشتريات والحسابات.",
    decisionImpact: "توجيه ميزانية التقنية لتوسيع منصات الفحص والتحليل التنبؤي الآلي.",
    evaluationScores: {
      strategicAlignment: 5,
      valueFlow: 5,
      dataReliability: 5,
      influenceAbility: 5,
      decisionTrigger: 5,
      compositeQualityScore: 98
    },
    status: "معتمد وفعال"
  }
];

// ---------------------------------------------------------------------------
// 2. 5-FILTER STRATEGIC KPI EVALUATION QUALITY GATE
// ---------------------------------------------------------------------------
export interface FilterTestResult {
  filterName: string;
  question: string;
  passed: boolean;
  score: number; // 1-5
  rationaleAr: string;
}

export interface KPIQualityGateAssessment {
  compositeScore: number; // 0-100%
  overallVerdict: "مؤشر استراتيجي ممتاز وموصى باعتماده" | "مؤشر صالح مع حاجة لتدقيق التوثيق" | "مؤشر ضعيف لا يدعم القرار ويجب استبعاده";
  passedFiltersCount: number;
  filterResults: FilterTestResult[];
  recommendedImprovements: string[];
  leadingLaggingType: KPIType;
}

export function evaluateKPIWithFiveFilters(kpi: {
  strategicObjective: string;
  desiredOutcome: string;
  dataSource: string;
  formula: string;
  owner: string;
  decisionImpact: string;
  type: KPIType;
  scores?: Partial<KPIEvaluationScores>;
}): KPIQualityGateAssessment {
  const s = kpi.scores || {};
  const scoreStrat = s.strategicAlignment || (kpi.strategicObjective.length > 15 ? 5 : 3);
  const scoreValue = s.valueFlow || (kpi.desiredOutcome.length > 15 ? 5 : 3);
  const scoreData = s.dataReliability || (kpi.dataSource.length > 10 ? 5 : 3);
  const scoreInfluence = s.influenceAbility || (kpi.owner.length > 5 ? 5 : 3);
  const scoreDecision = s.decisionTrigger || (kpi.decisionImpact.length > 15 ? 5 : 3);

  const filters: FilterTestResult[] = [
    {
      filterName: "1. الارتباط الاستراتيجي (Strategic Alignment)",
      question: "هل هذا المؤشر مرتبط فعلياً بهدف استراتيجي واضح للمنظمة؟",
      passed: scoreStrat >= 4,
      score: scoreStrat,
      rationaleAr: scoreStrat >= 4 
        ? "المؤشر مستمد مباشرة من الغايات الاستراتيجية ويقيس تحقيق الهدف المحدد."
        : "الارتباط الاستراتيجي غير كافٍ، وقد يكون مجرد مقياس تشغيلي روتيني."
    },
    {
      filterName: "2. قياس تدفق القيمة (Value Flow Measurement)",
      question: "هل يساعد المؤشر على قياس القيمة المضافة الحقيقية وليس مجرد حجم نشاط؟",
      passed: scoreValue >= 4,
      score: scoreValue,
      rationaleAr: scoreValue >= 4
        ? "يقيس النتيجة النهائية أو الأثر المالي/التشغيلي المباشر على تدفق القيمة."
        : "المؤشر يركز على المدخلات أو عد الأنشطة دون قياس العائد والقيمة."
    },
    {
      filterName: "3. موثوقية وتوفر البيانات (Data Reliability)",
      question: "هل البيانات المطلوبة لحساب المؤشر متاحة، موثوقة ومؤتمتة؟",
      passed: scoreData >= 4,
      score: scoreData,
      rationaleAr: scoreData >= 4
        ? "مصدر البيانات محدد وموثق ويمكن التحقق منه آلياً عبر الأنظمة الرسمية."
        : "مصدر البيانات غير واضح أو يعتمد على تجميع يدوي عرضة للأخطاء."
    },
    {
      filterName: "4. قابلية التأثير والتحكم (Influence & Actionability)",
      question: "هل يستطيع مالك المؤشر والفريق التأثير في نتائجه وتغيير مساره؟",
      passed: scoreInfluence >= 4,
      score: scoreInfluence,
      rationaleAr: scoreInfluence >= 4
        ? "الفريق يمتلك الصلاحيات والموارد اللازمة للتحكم في مدخلات ومخرجات المؤشر."
        : "المؤشر يعتمد على عوامل خارجية خارجة عن سيطرة الفريق المسؤول."
    },
    {
      filterName: "5. دعم اتخاذ القرار (Decision & Action Trigger)",
      question: "هل سيؤدي تغير قيمة المؤشر إلى اتخاذ قرار أو إجراء تصحيحي فوري؟",
      passed: scoreDecision >= 4,
      score: scoreDecision,
      rationaleAr: scoreDecision >= 4
        ? "كل انحراف في المؤشر مرتبط بإجراء وبروتوكول تنفيذي محدد بوضوح."
        : "المؤشر للعلم فقط (Vanity Metric) ولن يغير من مسار القرارات الإدارية."
    }
  ];

  const totalPoints = scoreStrat + scoreValue + scoreData + scoreInfluence + scoreDecision;
  const compositeScore = Math.round((totalPoints / 25) * 100);
  const passedCount = filters.filter(f => f.passed).length;

  let overallVerdict: KPIQualityGateAssessment["overallVerdict"] = "مؤشر استراتيجي ممتاز وموصى باعتماده";
  if (compositeScore < 70 || passedCount < 3) {
    overallVerdict = "مؤشر ضعيف لا يدعم القرار ويجب استبعاده";
  } else if (compositeScore < 85 || passedCount < 5) {
    overallVerdict = "مؤشر صالح مع حاجة لتدقيق التوثيق";
  }

  const improvements: string[] = [];
  if (scoreStrat < 4) improvements.push("اربط المؤشر بمستهدف واضح في وثيقة الخطة الاستراتيجية.");
  if (scoreValue < 4) improvements.push("أعد صياغة المؤشر ليقيس الأثر والقيمة (Impact) بدلاً من حجم المهام (Output).");
  if (scoreData < 4) improvements.push("حدد نظام المصدر (ERP/CRM) وأتمت استخراج البيانات لمنع التلاعب.");
  if (scoreInfluence < 4) improvements.push("عين مالكاً محدداً يملك الصلاحيات الإدارية لتحسين النتيجة.");
  if (scoreDecision < 4) improvements.push("حدد حدود أداء مقبولة (Tolerances) وإجراءات تصحيحية ملزمة عند الانحراف.");

  if (improvements.length === 0) {
    improvements.push("المؤشر مستوفٍ لجميع معايير الجودة الاستراتيجية ومؤهل للإدراج في بطاقة الأداء المتوازن (BSC).");
  }

  return {
    compositeScore,
    overallVerdict,
    passedFiltersCount: passedCount,
    filterResults: filters,
    recommendedImprovements: improvements,
    leadingLaggingType: kpi.type
  };
}

// ---------------------------------------------------------------------------
// 3. LEADING VS LAGGING BALANCE ANALYZER
// ---------------------------------------------------------------------------
export interface LeadingLaggingBalanceReport {
  leadingCount: number;
  laggingCount: number;
  totalCount: number;
  leadingPercentage: number;
  laggingPercentage: number;
  balanceScore: number; // 0-100
  healthStatus: "توازن مثالي (Balanced)" | "اعتماد مفرط على النتائج اللاحقة (Lagging-Heavy)" | "اعتماد مفرط على المؤشرات المبكرة (Leading-Heavy)";
  strategicRecommendation: string;
}

export function analyzeLeadingLaggingPortfolio(kpis: KPIItem[]): LeadingLaggingBalanceReport {
  const totalCount = kpis.length;
  if (totalCount === 0) {
    return {
      leadingCount: 0,
      laggingCount: 0,
      totalCount: 0,
      leadingPercentage: 0,
      laggingPercentage: 0,
      balanceScore: 0,
      healthStatus: "توازن مثالي (Balanced)",
      strategicRecommendation: "أضف مؤشرات لبدء تحليل التوازن الاستراتيجي."
    };
  }

  const leadingCount = kpis.filter(k => k.type.startsWith("Leading")).length;
  const laggingCount = kpis.filter(k => k.type.startsWith("Lagging")).length;

  const leadingPercentage = Math.round((leadingCount / totalCount) * 100);
  const laggingPercentage = Math.round((laggingCount / totalCount) * 100);

  // Ideal ratio is roughly 40%-60% for both
  let healthStatus: LeadingLaggingBalanceReport["healthStatus"] = "توازن مثالي (Balanced)";
  let strategicRecommendation = "محفظة المؤشرات تتمتع بتوازن صحي بين استشراف المستقبل (Leading) والتأكد من النتائج (Lagging).";
  let balanceScore = 95;

  if (laggingPercentage > 70) {
    healthStatus = "اعتماد مفرط على النتائج اللاحقة (Lagging-Heavy)";
    balanceScore = 65;
    strategicRecommendation = "المنظومة تنظر للمرآة الخلفية وتقيس ما حدث بعد فوات الأوان! أضف مؤشرات استباقية (Leading) مثل معدلات التدريب والجاهزية وأتمتة العمليات لاكتشاف الاتجاهات مبكراً.";
  } else if (leadingPercentage > 70) {
    healthStatus = "اعتماد مفرط على المؤشرات المبكرة (Leading-Heavy)";
    balanceScore = 70;
    strategicRecommendation = "المنظومة تركز على التوقعات دون التأكد من تحقيق العوائد المالية والنتائج الملموسة. أضف مؤشرات نتائج (Lagging) للتأكد من انعكاس الجهود على الأداء الفعلي.";
  }

  return {
    leadingCount,
    laggingCount,
    totalCount,
    leadingPercentage,
    laggingPercentage,
    balanceScore,
    healthStatus,
    strategicRecommendation
  };
}
