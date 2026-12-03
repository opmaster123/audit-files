// src/data/caseStudySimData.ts
// Simulation Presets linking Stage 10 Interactive Tools to Case Studies from Previous Stages (Stages 4, 5, 8, 9)

export interface SimRcmRow {
  id: string;
  deptId: string;
  objective: string;
  riskDescription: string;
  controlActivity: string;
  controlType: "مانع (Preventive)" | "كاشف (Detective)";
  nature: "آلي (Automated)" | "يدوي (Manual)" | "شبه آلي (IT-Dependent)";
  frequency: "لكل معاملة" | "يومي" | "أسبوعي" | "شهري" | "فصلي" | "لكل مهمة";
  auditTestProcedure: string;
  sampleSize: string;
  cosoPrinciple: string;
}

export interface SimSamplingPreset {
  populationSize: number;
  populationDescription: string;
  confidenceLevel: number;
  tolerableError: number;
  expectedError: number;
  frequency: "periodic" | "continuous";
  recommendedMethod: string;
  auditRationale: string;
}

export interface SimWalkthroughQuestion {
  qText: string;
  auditeeAnswer: string;
  redFlagIdentified: string;
  verificationProcedure: string;
  riskSeverity: "حرج" | "عالي" | "متوسط";
}

export interface SimWalkthroughScenario {
  id: string;
  department: string;
  auditeeRole: string;
  processName: string;
  initialContext: string;
  questions: SimWalkthroughQuestion[];
}

export interface SimForensicDocument {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  content: Record<string, string>;
}

export interface SimForensicCase {
  id: string;
  title: string;
  sourceStageNumber: number;
  sector: string;
  financialImpact: string;
  documents: SimForensicDocument[];
  correctPerpetratorId: string;
  schemeExplanation: string;
  recommendedAction: string;
}

export interface StageSimulationPreset {
  id: string;
  stageNumber: number;
  stageBadge: string;
  caseTitle: string;
  departmentId: string;
  departmentName: string;
  scenarioSummary: string;
  financialImpact: string;
  cosoPrincipleViolated: string;
  rcmRows: SimRcmRow[];
  samplingData: SimSamplingPreset;
  walkthroughScenario: SimWalkthroughScenario;
  forensicCase?: SimForensicCase;
}

export const STAGE_CASE_SIMULATION_PRESETS: Record<string, StageSimulationPreset> = {
  // -------------------------------------------------------------------------
  // PRESET 1: STAGE 8 CASE (احتيال الموردين الوهميين وصرف 12.4 مليون ريال)
  // -------------------------------------------------------------------------
  "case-stage-8": {
    id: "case-stage-8",
    stageNumber: 8,
    stageBadge: "المرحلة 8: فحص الإدارات الـ 16 و SOD",
    caseTitle: "صرف 12.4 مليون ريال لموردين وهميين نتيجة تركز الصلاحيات وغياب مصفوفة SOD",
    departmentId: "procurement",
    departmentName: "المشتريات والمدفوعات (P2P)",
    scenarioSummary: "استغل محاسب مدفوعات أول تمتعه بصلاحية إنشاء حسابات الموردين في ERP وصلاحية إدخال فواتير الخدمات ورفع ملف الدفع للبنك، فأنشأ شركة وهمية باسم قريبه وحول 12.4 مليون ريال عبر 34 دفعة مجزأة.",
    financialImpact: "12,400,000 ريال سعودي (34 دفعة مجزأة)",
    cosoPrincipleViolated: "المبدأ 10 و 11: غياب الفصل بين المهام وتعطل ضوابط نظم المعلومات العامة",
    rcmRows: [
      {
        id: "RCM-S8-01",
        deptId: "procurement",
        objective: "التحقق من سلامة تسجيل الموردين ومطابقة بياناتهم النظامية قبل منحهم حساباً في ERP",
        riskDescription: "إنشاء حساب لمورد وهمي أو تعديل الحسابات البنكية للموردين القائمين لتحويل أموال الشركة لحسابات شخصية (Ghost Vendor Fraud).",
        controlActivity: "حظر تسجيل أي مورد بالنظام إلا بعد تدقيق السجل التجاري والآيبان البنكي بواسطة موظف مستقل عن الصرف والاعتماد.",
        controlType: "مانع (Preventive)",
        nature: "آلي (Automated)",
        frequency: "لكل معاملة",
        auditTestProcedure: "فحص إعدادات الصلاحيات في ERP ومطابقة عينة من الموردين الجدد بسجلات وزارة التجارة والشهادات البنكية المعتمدة.",
        sampleSize: "40 مورداً جديداً",
        cosoPrinciple: "COSO Principle 10: Control Activities"
      },
      {
        id: "RCM-S8-02",
        deptId: "procurement",
        objective: "التحقق من صحة الفواتير قبل الصرف عبر تفعيل المطابقة الثلاثية الإلزامية",
        riskDescription: "تمرير فواتير خدمات استشارية أو توريدات وهمية دون إنجاز فعلي أو محضر استلام معتمد.",
        controlActivity: "تفعيل قيد النظام البرمجي الذي يمنع سداد الفاتورة دون إرفاق أمر شراء معتمد وسند استلام إلكتروني (Three-Way Match).",
        controlType: "مانع (Preventive)",
        nature: "آلي (Automated)",
        frequency: "لكل معاملة",
        auditTestProcedure: "اختبار فاعلية قيد النظام بمحاولة إدخال فاتورة دون أمر شراء، وفحص عينة من فواتير الخدمات الاستشارية المسددة.",
        sampleSize: "35 فاتورة خدمات",
        cosoPrinciple: "COSO Principle 11: General IT Controls"
      },
      {
        id: "RCM-S8-03",
        deptId: "procurement",
        objective: "ضمان الرقابة المزدوجة والمستقلة على التحويلات البنكية للموردين",
        riskDescription: "قيام موظف واحد بإنشاء أمر التحويل البنكي وإرساله للبنك دون مراجعة تفويض ثنائية مستقلة.",
        controlActivity: "إلزامية المصادقة الثنائية (Maker-Checker) واشتراط توقيع المدير المالي على أي تحويل يتجاوز 100 ألف ريال.",
        controlType: "مانع (Preventive)",
        nature: "شبه آلي (IT-Dependent)",
        frequency: "لكل معاملة",
        auditTestProcedure: "مطابقة سجل أوامر التحويل البنكي الإلكتروني (Audit Trail) مع توقيعات المفوضين المعتمدة وسجلات الدفع.",
        sampleSize: "45 أمر تحويل",
        cosoPrinciple: "COSO Principle 10 & 12: Policies and Procedures"
      },
      {
        id: "RCM-S8-04",
        deptId: "procurement",
        objective: "الكشف الدوري المستقل عن أي تطابق بين بيانات الموظفين وبيانات الموردين",
        riskDescription: "وجود تعاملات غير مفصح عنها مع شركات مملوكة لموظفين أو أقاربهم دون منافسة عادلة.",
        controlActivity: "تقرير تطابق آلي شهري (Fuzzy Match Report) يفحص الحسابات البنكية وأرقام الهواتف والعناوين بين سجل الرواتب وسجل الموردين.",
        controlType: "كاشف (Detective)",
        nature: "آلي (Automated)",
        frequency: "شهري",
        auditTestProcedure: "إعادة تشغيل استعلام المطابقة التقاطعية على كامل قاعدة بيانات الموردين والرواتب وفحص كافة التطابقات الناتجة.",
        sampleSize: "فحص شامل 100% (12 شهراً)",
        cosoPrinciple: "COSO Principle 16: Ongoing Evaluations"
      }
    ],
    samplingData: {
      populationSize: 18450,
      populationDescription: "إجمالي فواتير المشتريات والخدمات المسجلة بالنظام خلال فترة الاختلاس (24 شهراً) بقيمة 142 مليون ريال.",
      confidenceLevel: 95,
      tolerableError: 5,
      expectedError: 1,
      frequency: "continuous",
      recommendedMethod: "المعاينة النقدية الموزونة بالقيمة (Monetary Unit Sampling - MUS)",
      auditRationale: "نظراً لأن الاحتيال شمل 34 دفعة مجزأة بمبالغ كبيرة نسبياً (بين 300 ألف و 400 ألف ريال)، فإن أسلوب MUS يضمن تركيز الفحص تلقائياً على الفواتير ذات القيمة المرتفعة مع إتاحة الفرصة لكافة الفواتير."
    },
    walkthroughScenario: {
      id: "wt-case-s8",
      department: "إدارة المشتريات والحسابات الدائنة",
      auditeeRole: "محاسب المدفوعات الأول (المشتبه به)",
      processName: "دورة تسجيل الموردين وسداد فواتير الاستشارات الفنية",
      initialContext: "يجري المراجع الداخلي فحصاً تتبعياً لمسار فاتورة بقيمة 345,000 ريال صادرة لمؤسسة الأفق الذكي وسُددت خلال 48 ساعة من تاريخ تسجيل المورد.",
      questions: [
        {
          qText: "لاحظنا أن مؤسسة الأفق تم تسجيلها كمورد معتمد قبل 21 يوماً فقط وسُددت لها 3 فواتير بقيمة تقارب مليون ريال دون مناقصة، كيف تم اعتماد تسجيل المورد؟",
          auditeeAnswer: "الشركة كانت بحاجة عاجلة لدعم استشاري في منظومة قواعد البيانات، ولأن المدير التنفيذي طلب سرعة الإنجاز، قمت بتسجيل المورد بموجب السجل التجاري وأدخلته كحالة استثنائية طارئة لتفادي تأخير المشروع.",
          redFlagIdentified: "تسجيل مورد جديد وصرف مبالغ ضخمة له فوراً دون فحص نافٍ للجهالة أو اعتماد لجنة تسجيل الموردين المختصة.",
          verificationProcedure: "فحص سجل ERP للتحقق من هوية المستخدم الذي أدخل بيانات المورد وتاريخ تفعيل الحساب البنكي.",
          riskSeverity: "حرج"
        },
        {
          qText: "الفاتورة المسددة لا تتضمن سند استلام مخزني ولا كراسة مخرجات فنية موقعة من إدارة تقنية المعلومات، كيف تم إقرار الصرف المالي؟",
          auditeeAnswer: "هذه خدمات استشارية برمجية غير ملموسة ولا تمر بالمخازن، وقد وقعت على استلام التقرير الفني شفهياً بناء على توجيهات مدير المشروع الذي كان في إجازة.",
          redFlagIdentified: "استثناء فواتير الخدمات من التوثيق الخطي وإقرار إنجاز الخدمة بواسطة محاسب المدفوعات نفسه دون وجود المستفيد الحقيقي.",
          verificationProcedure: "مقابلة مدير تقنية المعلومات للتحقق مما إذا كان المستشار قد قدم أي خدمات فعلية واستخراج سجلات الدخول للمبنى والشبكة.",
          riskSeverity: "حرج"
        },
        {
          qText: "لماذا تم صرف الدفعات الـ 34 عبر مبالغ تتراوح بين 300 ألف إلى 390 ألف ريال على فترات متقاربة؟",
          auditeeAnswer: "المورد كان يطالب بمستحقاته على مراحل حسب تقدم الأعمال، والأنظمة لدينا تتيح صرف الدفعات المرحلية طالما اعتمدها المسؤول المباشر.",
          redFlagIdentified: "تجزئة المبالغ المصروفة للتهرب من اشتراط توقيع المدير العام أو عرضها على مجلس الإدارة.",
          verificationProcedure: "حصر كافة أوامر التحويل الصادرة لنفس المورد ومطابقتها تقاطعياً بسجل الحسابات البنكية للموظف.",
          riskSeverity: "حرج"
        }
      ]
    },
    forensicCase: {
      id: "forensic-s8-vendor-fraud",
      title: "ملف القضية الجنائية: شبكة المورد الوهمي واختلاس 12.4 مليون ريال",
      sourceStageNumber: 8,
      sector: "التصنيع والتوزيع التجاري",
      financialImpact: "12,400,000 ريال سعودي",
      documents: [
        {
          id: "doc1",
          title: "1. السجل التجاري وملف المورد في ERP",
          subtitle: "Vendor Master Data Profile",
          badge: "ملف المورد",
          content: {
            entityName: "مؤسسة الأفق الذكي للاستشارات التقنية",
            crNumber: "1010892341 (مؤسسة فردية تأسست قبل أسابيع فقط)",
            ownerName: "فهد بن عبد الله خ. (صهر محاسب المدفوعات)",
            address: "صندوق بريد 8821 الرياض • الهاتف: 0551234567",
            iban: "SA44 8000 0456 1234 5678 9001",
            bankName: "البنك الأهلي السعودي",
            activity: "استشارات تقنية وبرمجية عامة"
          }
        },
        {
          id: "doc2",
          title: "2. فواتير الخدمات الاستشارية وأوامر الشراء",
          subtitle: "Service Invoices & Retroactive POs",
          badge: "المستندات المالية",
          content: {
            invoiceNumber: "INV-0001 حتى INV-0034",
            totalAmount: "12,400,000 ريال سعودي عبر 34 دفعة",
            invoiceDates: "متتابعة على مدار 24 شهراً بمعدل دفعة كل 3 أسابيع",
            approvalSignature: "توقيع مفرد من محاسب المدفوعات (محمد خ.) كأمر طارئ",
            deliverables: "لا توجد أي وثائق مخرجات أو تقارير فنية مرفقة"
          }
        },
        {
          id: "doc3",
          title: "3. كشف مسير الرواتب وملف الموظف HR",
          subtitle: "Employee Master File & Payroll",
          badge: "بيانات الموظف",
          content: {
            employeeName: "محمد خ. (محاسب مدفوعات أول)",
            jobTitle: "إدارة الحسابات الدائنة (خدمة 4 سنوات)",
            mobilePhone: "0551234567 (مطابق تماماً لرقم هاتف المورد المسجل بالسجل التجاري!)",
            salaryIban: "SA44 8000 0456 1234 5678 9001 (نفس الحساب البنكي المحول له مبالغ المورد!)",
            erpRoles: "صلاحية إنشاء مورد + صلاحية إدخال فواتير + صلاحية إعداد ملف التحويل البنكي"
          }
        }
      ],
      correctPerpetratorId: "محمد خ. (محاسب المدفوعات الأول)",
      schemeExplanation: "استغل الموظف غياب مصفوفة الفصل بين المهام (SOD Breach)؛ فأنشأ شركة وهمية باسم صهره مستخدماً رقم هاتفه وحسابه البنكي الشخصي، ثم قام بإدخال فواتير خدمات وهمية دون فحص فني واعتمادها وتحويل الأموال مباشرة لنفس حسابه.",
      recommendedAction: "إحالة الملف للنيابة العامة بتهمة الاختلاس والاحتيال المالي، الحجز التحفظي على الحسابات لاسترداد الـ 12.4 مليون ريال، وقفل الصلاحيات المتعارضة في ERP فوراً."
    }
  },

  // -------------------------------------------------------------------------
  // PRESET 2: STAGE 9 CASE (تجاوز محافظ الاستثمار المالي وخرق بوابات الحوكمة)
  // -------------------------------------------------------------------------
  "case-stage-9": {
    id: "case-stage-9",
    stageNumber: 9,
    stageBadge: "المرحلة 9: بوابات الحوكمة السبع Stage-Gates",
    caseTitle: "تضارب نتائج تدقيق محافظ الاستثمارات وخرق بوابات حوكمة المهمة وإخفاء خسائر 8.6 مليون",
    departmentId: "treasury",
    departmentName: "الخزينة والاستثمار المالي",
    scenarioSummary: "أجرى فريق المراجعة مهمة تدقيق لإدارة الاستثمار المالي، وتجاوز المشرف البوابة 3 (مذكرة التخطيط) والبوابة 5 (مراجعة الملاحظات)، وتجاهل فحص صفقات المشتقات عالية المخاطر التي كبدت الشركة خسائر غير محققة بـ 8.6 مليون ريال بسبب علاقة وثيقة مع مدير الاستثمار.",
    financialImpact: "8,600,000 ريال سعودي خسائر غير مفصح عنها",
    cosoPrincipleViolated: "المبدأ 1 و 2 و 16: الإخلال بالنزاهة والرقابة الإشرافية المستمرة",
    rcmRows: [
      {
        id: "RCM-S9-01",
        deptId: "treasury",
        objective: "الامتثال لسياسة الاستثمار المعتمدة والحد الأقصى للأدوات المالية المشتقة",
        riskDescription: "الدخول في صفقات مشتقات مالية معقدة عالية المخاطر تتجاوز سقف تفويض الصلاحيات وتكبد المنشأة خسائر رأسمالية فادحة.",
        controlActivity: "اشتراط موافقة لجنة الاستثمار ومجلس الإدارة الخطية المسبقة على أي أداة استثمارية غير تقليدية أو تتجاوز 5 ملايين ريال.",
        controlType: "مانع (Preventive)",
        nature: "يدوي (Manual)",
        frequency: "لكل معاملة",
        auditTestProcedure: "مطابقة كافة العقود الاستثمارية الجديدة بمحاضر اجتماعات لجنة الاستثمار ولوائح تفويض الصلاحيات DOA.",
        sampleSize: "فحص شامل 100% لكافة الصفقات",
        cosoPrinciple: "COSO Principle 12: Policies and Procedures"
      },
      {
        id: "RCM-S9-02",
        deptId: "treasury",
        objective: "التقييم الدوري العادل للمحافظ الاستثمارية واحتساب مخصصات الهبوط بالقيمة السوقية",
        riskDescription: "إخفاء الخسائر الاستثمارية عبر تقييم الأوراق المالية بالتكلفة التاريخية وتجاهل الهبوط الحاد في القيمة العادلة السوقية.",
        controlActivity: "تقييم شهري مستقل من طرف وسيط مالي معتمد (Mark-to-Market Valuation) ومطابقته بدفاتر الحسابات.",
        controlType: "كاشف (Detective)",
        nature: "شبه آلي (IT-Dependent)",
        frequency: "شهري",
        auditTestProcedure: "الحصول على مصادقات مباشرة من الوسطاء الماليين والبنوك ومقارنتها بالقيم الدفترية المسجلة بالأستاذ العام.",
        sampleSize: "12 مذكرة تقييم شهرية",
        cosoPrinciple: "COSO Principle 13: Quality Information"
      },
      {
        id: "RCM-S9-03",
        deptId: "treasury",
        objective: "حوكمة بوابات مهمة المراجعة ومنع الانتقال للميدان دون مذكرة تخطيط معتمدة",
        riskDescription: "توجيه فريق التدقيق بعيداً عن العمليات الحساسة نتيجة ضغوط العلاقات الشخصية وتفادي اكتشاف التجاوزات.",
        controlActivity: "تفعيل توقيع المشرف الرقابي ومدير المراجعة (Gate 3 Sign-off) للتحقق من شمولية النطاق لكافة العمليات عالية المخاطر.",
        controlType: "مانع (Preventive)",
        nature: "يدوي (Manual)",
        frequency: "لكل مهمة",
        auditTestProcedure: "فحص أوراق عمل التخطيط والتحقق من وجود إقرار استقلالية موقع ومذكرة EPM تغطي كافة أنشطة الإدارة.",
        sampleSize: "كافة مهمات خطة التدقيق",
        cosoPrinciple: "COSO Principle 16: Ongoing Evaluations"
      }
    ],
    samplingData: {
      populationSize: 450,
      populationDescription: "إجمالي صفقات بيع وشراء الأسهم والصكوك والمشتقات المالية المنفذة خلال السنة المالية بقيمة 280 مليون ريال.",
      confidenceLevel: 95,
      tolerableError: 5,
      expectedError: 0,
      frequency: "continuous",
      recommendedMethod: "المعاينة الطبقية الموجهة بالمخاطر (Stratified Risk Sampling)",
      auditRationale: "تقسيم الصفقات إلى طبقتين: طبقة الصفقات عالية القيمة أو المشتقات (فحص شامل 100% لـ 28 صفقة)، وطبقة الأسهم القيادية والصكوك الحكومية (عينة عشوائية ممثلة بـ 35 صفقة)."
    },
    walkthroughScenario: {
      id: "wt-case-s9",
      department: "إدارة الخزينة والاستثمار المالي",
      auditeeRole: "مدير إدارة الاستثمار ومحافظ السيولة",
      processName: "دورة التعاقد على خيارات التحوط والمشتقات المالية",
      initialContext: "يجلس المراجع الداخلي لمناقشة عقد مشتقات بقيمة 25 مليون ريال مع بنك أجنبي أظهر خسارة غير محققة بـ 8.6 مليون ريال دون إثباتها بدفاتر المحاسبة.",
      questions: [
        {
          qText: "لماذا تم التعاقد على عقد المشتقات المالية دون الحصول على موافقة خطية مسبقة من لجنة الاستثمار ومجلس الإدارة؟",
          auditeeAnswer: "السوق كان يتحرك بسرعة فائقة، والفرصة كانت ستضيع لو انتظرنا انعقاد اللجنة، ولدي تفويض عام بإدارة مخاطر السيولة اعتبرته كافياً لحماية الشركة من تذبذب الفائدة.",
          redFlagIdentified: "تجاوز صارخ لمصفوفة تفويض الصلاحيات (DOA Breach) وتبرير القرارات الفردية بحجة سرعة حركة الأسواق.",
          verificationProcedure: "مراجعة ميثاق لجنة الاستثمار ولائحة الصلاحيات للتحقق من حدود التفويض المالية المفصلة.",
          riskSeverity: "حرج"
        },
        {
          qText: "المصادقة البنكية تظهر هبوطاً سوقياً بـ 8.6 مليون ريال في قيمة العقد، بينما تظهر الدفاتر المحاسبية رصيداً صفرياً؛ ما تفسير عدم إثبات الهبوط؟",
          auditeeAnswer: "هذا هبوط دفتري مؤقت ناجم عن تقلبات السوق، والعقد مستمر لمدة 3 سنوات قادمة ونتوقع تعافيه، ولذلك لم نطلب من الإدارة المالية إثبات مخصص لتفادي ترويع المساهمين.",
          redFlagIdentified: "مخالفة معايير المحاسبة الدولية (IFRS 9) وتعمد إخفاء الخسائر الرأسمالية عن مجلس الإدارة ولجنة المراجعة.",
          verificationProcedure: "إلزام الإدارة المالية بإثبات تقييم القيمة العادلة فوراً وعرض الأثر على لجنة المراجعة والمراجع الخارجي.",
          riskSeverity: "حرج"
        }
      ]
    }
  },

  // -------------------------------------------------------------------------
  // PRESET 3: STAGE 5 CASE (عجز المخزون وتزوير محاضر الجرد وشطب النحاس)
  // -------------------------------------------------------------------------
  "case-stage-5": {
    id: "case-stage-5",
    stageNumber: 5,
    stageBadge: "المرحلة 5: العمل الميداني وأوراق العمل WP-101",
    caseTitle: "اعتماد المراجع على عينات غير كافية ورفض الإدارة لملاحظة تلاعب بالمخزون بقيمة 850 ألف ريال",
    departmentId: "inventory",
    departmentName: "المخازن وإدارة المواد",
    scenarioSummary: "اكتفى مراجع أول بفحص 5 بنود مخزنية عشوائية في مستودع يضم 12,500 صنف؛ مما مكن أمين المستودع من التستر على سرقة كابلات نحاسية بـ 850 ألف ريال وشطبها كفروقات جرد طبيعية بتواطؤ مع مشرف الجرد.",
    financialImpact: "850,000 ريال مواد نحاسية مسروقة",
    cosoPrincipleViolated: "المبدأ 10 و 14: ضعف الرقابة المادية على الأصول وغياب الأدلة الموثوقة",
    rcmRows: [
      {
        id: "RCM-S5-01",
        deptId: "inventory",
        objective: "التحقق من التطابق التام بين الأرصدة الفعلية للمخزون والسجلات الدفترية بنظام ERP",
        riskDescription: "سرقة واختلاس المواد الأولية ذات القيمة العالية (مثل النحاس والمعادن) وتغطيتها بقيود تسوية جردية وهمية.",
        controlActivity: "إجراء جرد دوري ومفاجئ بواسطة لجان محايدة تضم ممثلين عن المالية والمراجعة وحظر مشاركة أمين المخزن في العد الفعلي.",
        controlType: "كاشف (Detective)",
        nature: "يدوي (Manual)",
        frequency: "فصلي",
        auditTestProcedure: "حضور الجرد الفعلي، إعادة العد لعينة ممثلة من البنود سريعة الحركة وعالية القيمة، ومطابقتها بكشوف النظام.",
        sampleSize: "60 صنفاً استراتيجياً",
        cosoPrinciple: "COSO Principle 10: Control Activities"
      },
      {
        id: "RCM-S5-02",
        deptId: "inventory",
        objective: "حوكمة إجراءات شطب العجز والتسويات الجردية للأصناف الراكدة والتالفة",
        riskDescription: "شطب عجز البضائع المسروقة بحجة أنها 'هوالك تشغيلية طبيعية' دون موافقة لجان اعتماد عليا.",
        controlActivity: "حظر إجراء أي قيد تسوية جردية يتجاوز 10,000 ريال إلا بموافقة كتابية من المدير التنفيذي للعمليات والمدير المالي.",
        controlType: "مانع (Preventive)",
        nature: "شبه آلي (IT-Dependent)",
        frequency: "لكل معاملة",
        auditTestProcedure: "فحص كافة قيود التسوية الجردية المنفذة خلال العام ومطابقتها بمحاضر اللجان الفنية المعتمدة.",
        sampleSize: "فحص شامل 100% لقيود التسوية",
        cosoPrinciple: "COSO Principle 12: Policies & Procedures"
      }
    ],
    samplingData: {
      populationSize: 12500,
      populationDescription: "إجمالي حركات الصرف والاستلام والتسويات المخزنية المنفذة بمستودعات الشركة المركزية خلال العام.",
      confidenceLevel: 95,
      tolerableError: 5,
      expectedError: 1,
      frequency: "continuous",
      recommendedMethod: "المعاينة الطبقية حسب تحليل ABC (Stratified ABC Inventory Sampling)",
      auditRationale: "تصنيف المخزون إلى أصناف A (تمثل 70% من القيمة النقدية ويتم فحصها بنسبة 100%)، وأصناف B (عينة 40 صنفاً)، وأصناف C (عينة 25 صنفاً)."
    },
    walkthroughScenario: {
      id: "wt-case-s5",
      department: "إدارة المخازن وسلاسل الإمداد",
      auditeeRole: "أمين المستودع الرئيسي",
      processName: "دورة تسوية عجز الجرد السنوي وصرف بضائع الأمانة",
      initialContext: "يجري المراجع الداخلي مطابقة ميدانية في ساحة المستودع لبند كابلات النحاس بعد اكتشاف اختفاء 40 بكرة كابلات بقيمة 850,000 ريال.",
      questions: [
        {
          qText: "سجلات النظام تظهر رصيد 55 بكرة نحاس، بينما الفحص الفعلي في الموقع لا يظهر سوى 15 بكرة فقط؛ أين ذهبت الـ 40 بكرة المتبقية؟",
          auditeeAnswer: "هذه البكرات تم صرفها الأسبوع الماضي لمشروع محطة التوليد كحالة طارئة دون انتظار أمر الصرف، وسيقوم مهندس الموقع بإرسال المستندات الورقية لاحقاً.",
          redFlagIdentified: "صرف مواد بضائع استراتيجية دون أمر صرف معتمد ولا إذن خروج بوابة (Gate Pass Bypass).",
          verificationProcedure: "مراجعة سجلات البوابة الأمنية وكاميرات المراقبة للتحقق من أرقام الشاحنات التي نقلت الكابلات وتاريخ الخروج الفعلي.",
          riskSeverity: "حرج"
        },
        {
          qText: "لماذا تم تسجيل قيد تسوية جردية في نهاية العام الماضي لشطب عجز بـ 350 ألف ريال تحت مسمى 'هوالك تلف رطوبة' دون تقرير فني؟",
          auditeeAnswer: "الكابلات تعرضت لمياه الأمطار وتأكسد النحاس، واعتمد مشرف الجرد التقرير شفهياً لتسوية الدفاتر قبل إقفال السنة المالية.",
          redFlagIdentified: "تواطؤ بين أمين المستودع ومشرف الجرد لشطب المواد المسروقة بحجة التلف دون إشراك لجان المعاينة المحايدة.",
          verificationProcedure: "فحص موقع الخردة والتحقق من وجود الكابلات التالفة المزعومة ومطابقتها بمبيعات الرجيع.",
          riskSeverity: "حرج"
        }
      ]
    }
  }
};
