// src/data/lmsCoursesDataset.ts
// Comprehensive Knowledge Base & Dataset for Patent-Grade Interactive LMS, Micro-Learning, CPE Credits & Gamification

export interface MicroLearningModule {
  id: string;
  courseId: string;
  title: string;
  durationMinutes: number; // 5 to 15 min
  cpeCredits: number; // e.g. 0.25, 0.5 CPE
  format: "interactive_scenario" | "video_brief" | "case_study" | "smart_quiz" | "flashcards";
  level: "مبتدئ" | "متوسط" | "متقدم" | "تنفيذي";
  summary: string;
  keyTakeaways: string[];
  scenarioContent?: {
    context: string;
    decisionPrompt: string;
    options: { text: string; isCorrect: boolean; feedback: string }[];
  };
  quizQuestions?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  saudiRegulatoryRef?: string;
  completed?: boolean;
}

export interface LMSCourseCategory {
  id: "iia_2024" | "coso_framework" | "saudi_pdpl" | "vision_2030" | "ai_audit" | "cognitive_gov";
  nameAr: string;
  nameEn: string;
  badgeTitle: string;
  iconName: string;
  color: string;
  bgColor: string;
  totalCPEHours: number;
  description: string;
  targetAudiences: string[];
  modules: MicroLearningModule[];
}

export interface GamificationBadge {
  id: string;
  titleAr: string;
  titleEn: string;
  description: string;
  icon: string;
  category: string;
  requiredXP: number;
  requiredCPE: number;
  unlocked: boolean;
  unlockedDate?: string;
  rarity: "شائع" | "نادر" | "ملحمي" | "أسطوري";
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  role: string;
  organization: string;
  totalCPE: number;
  totalXP: number;
  streakDays: number;
  badgesCount: number;
  completionRate: number;
}

// ---------------------------------------------------------------------------
// 1. THE 6 CORE CONTENT DOMAINS & MICRO-LEARNING MODULES
// ---------------------------------------------------------------------------
export const LMS_COURSE_CATEGORIES: LMSCourseCategory[] = [
  {
    id: "iia_2024",
    nameAr: "المعايير الدولية الجديدة للتدقيق الداخلي (IIA GIAS 2024)",
    nameEn: "IIA Global Internal Audit Standards 2024",
    badgeTitle: "خبير معايير IIA 2024",
    iconName: "BookOpen",
    color: "text-emerald-600",
    bgColor: "bg-emerald-500/10 border-emerald-500/20",
    totalCPEHours: 6.5,
    description: "استيعاب الهيكل الجديد للمعايير الدولية الصادرة في 2024 والمجالات الخمسة والشروط الإلزامية للمهنة.",
    targetAudiences: ["كافة المدققين", "مدراء التدقيق", "لجان المراجعة"],
    modules: [
      {
        id: "IIA-M1",
        courseId: "iia_2024",
        title: "المجال 1: الغرض من التدقيق الداخلي وميثاق العمل المحدث",
        durationMinutes: 10,
        cpeCredits: 0.25,
        format: "interactive_scenario",
        level: "مبتدئ",
        summary: "فهم بيان الغرض الرسمي الجديد وكيفية صياغة ميثاق تدقيق داخلي متوافق مع معايير 2024.",
        keyTakeaways: [
          "التدقيق الداخلي يقوي قدرة المنظمة على خلق القيمة والحفاظ عليها وحمايتها.",
          "وجوب اعتماد ميثاق التدقيق سنوياً من لجنة المراجعة ومجلس الإدارة.",
          "التركيز على الخدمات التأكيدية والاستشارية المبنية على المخاطر."
        ],
        scenarioContent: {
          context: "طلب الرئيس التنفيذي من مدير التدقيق الداخلي استبعاد فرع معين من خطة التدقيق السنوية بدعوى حساسية العمليات.",
          decisionPrompt: "بموجب معايير IIA 2024 والمجال الأول، ما هو الإجراء المهني الصحيح؟",
          options: [
            { text: "الموافقة على طلب الرئيس التنفيذي لتجنب النزاع الإداري.", isCorrect: false, feedback: "غير صحيح: هذا يخل باستقلالية وموضوعية وظيفة التدقيق الداخلي." },
            { text: "إحاطة لجنة المراجعة كتابياً بهذا القيد على نطاق العمل وطلب توجيه اللجنة.", isCorrect: true, feedback: "صحيح تماماً: معايير IIA تلزم مدير التدقيق بإبلاغ لجنة المراجعة بأي قيود على النطاق." },
            { text: "إلغاء الخطة السنوية بالكامل وإعادة طرحها.", isCorrect: false, feedback: "غير مبرر ولا يحل مشكلة تقييد النطاق." }
          ]
        },
        saudiRegulatoryRef: "معايير IIA 2024 المعيار 1.1 + لائحة حوكمة الشركات CMA المادة 54"
      },
      {
        id: "IIA-M2",
        courseId: "iia_2024",
        title: "المجال 2 و 3: الأخلاقيات والاستقلالية ودعم لجنة المراجعة",
        durationMinutes: 12,
        cpeCredits: 0.3,
        format: "case_study",
        level: "متوسط",
        summary: "ضوابط التبعية المزدوجة (Dual Reporting) والإفصاح عن تعارض المصالح الشخصي والمهني.",
        keyTakeaways: [
          "التبعية الإدارية للرئيس التنفيذي والتبعية الوظيفية المباشرة للجنة المراجعة.",
          "حظر مراجعة أي نشاط كان المدقق مسؤولاً عنه تشغيلياً خلال آخر 12 شهراً.",
          "تقييم كفاية الموارد وميزانية إدارة التدقيق الداخلي سنوياً."
        ],
        saudiRegulatoryRef: "معايير IIA 2024 المجال الثالث + نظام الشركات السعودي المادة 76"
      },
      {
        id: "IIA-M3",
        courseId: "iia_2024",
        title: "المجال 4 و 5: برنامج ضمان الجودة (QAIP) وأوراق العمل الذكية",
        durationMinutes: 15,
        cpeCredits: 0.4,
        format: "smart_quiz",
        level: "متقدم",
        summary: "متطلبات التقييم الداخلي السنوي والتقييم الخارجي المستقل كل 5 سنوات وأرشفة الأدلة.",
        keyTakeaways: [
          "إجراء تقييمات داخلية مستمرة ودورية لأداء فريق التدقيق.",
          "إجراء فحص خارجي مستقل للجودة (External QAIP) كل 5 سنوات كحد أقصى.",
          "توثيق كافة أوراق العمل إلكترونياً مع طوابع زمنية مشفرة."
        ],
        quizQuestions: [
          {
            question: "ما هي المدة القصوى الإلزامية لإجراء تقييم جودة خارجي مستقل (External Quality Assessment) وفق معايير IIA 2024؟",
            options: ["كل سنتين", "كل 3 سنوات", "كل 5 سنوات", "كل 7 سنوات"],
            correctIndex: 2,
            explanation: "تلزم المعايير الدولية بإجراء فحص خارجي مستقل كل خمس سنوات على الأقل لضمان الالتزام بالمعايير."
          }
        ]
      }
    ]
  },
  {
    id: "coso_framework",
    nameAr: "إطار الرقابة الداخلية المتكامل (COSO Internal Control)",
    nameEn: "COSO Framework Implementation Guide",
    badgeTitle: "محترف إطار COSO للرقابة",
    iconName: "Shield",
    color: "text-blue-600",
    bgColor: "bg-blue-500/10 border-blue-500/20",
    totalCPEHours: 7.0,
    description: "دليل التطبيق العملي لمكونات COSO الخمسة والمبادئ الـ17 لتقييم نضج الرقابة المؤسسية.",
    targetAudiences: ["مسؤولو الرقابة الداخلية", "مدراء المخاطر", "المدققون الماليون"],
    modules: [
      {
        id: "COSO-M1",
        courseId: "coso_framework",
        title: "بيئة الرقابة (Control Environment) وتكريس النزاهة المؤسسية",
        durationMinutes: 10,
        cpeCredits: 0.25,
        format: "interactive_scenario",
        level: "متوسط",
        summary: "بناء نبرة القيادة (Tone at the Top) وتفعيل ميثاق السلوك المهني ومصفوفة الصلاحيات.",
        keyTakeaways: [
          "بيئة الرقابة هي الأساس الذي تبنى عليه كافة مكونات COSO الأخرى.",
          "الالتزام بالنزاهة والقيم الأخلاقية وتحديد الهيكل التنظيمي ومستويات المسؤولية.",
          "جذب الكفاءات وتطبيق مبدأ المساءلة الفردية والمؤسسية."
        ],
        scenarioContent: {
          context: "لاحظ المدقق أن مدونة السلوك المهني غير موقعة من الموظفين الجدد ولم يتم تحديثها منذ 4 سنوات.",
          decisionPrompt: "ما هو الأثر الرقابي بموجب مبادئ COSO لبيئة الرقابة؟",
          options: [
            { text: "لا يوجد أثر جوهري طالما أن العمليات المالية تسير بشكل منتظم.", isCorrect: false, feedback: "غير صحيح: غياب الوعي الأخلاقي يضعف بيئة الرقابة بالكامل." },
            { text: "فجوة رقابية حرجة في المبدأ الأول لـ COSO تتطلب تحديث المدونة وإلزام التوقيع الإلكتروني.", isCorrect: true, feedback: "صحيح: المبدأ 1 يوجب تكريس النزاهة والتزام الموظفين الموثق." },
            { text: "تحويل الأمر للنيابة العامة فوراً.", isCorrect: false, feedback: "إجراء غير متناسب مع طبيعة الملاحظة في هذه المرحلة." }
          ]
        }
      },
      {
        id: "COSO-M2",
        courseId: "coso_framework",
        title: "تقييم المخاطر وتصميم أنشطة الرقابة الوقائية والكاشفة",
        durationMinutes: 14,
        cpeCredits: 0.35,
        format: "case_study",
        level: "متقدم",
        summary: "تحديد المخاطر التشغيلية والمالية ومخاطر الاحتيال وتصميم ضوابط SOD الآلية.",
        keyTakeaways: [
          "تحديد أهداف واضحة لتمكين التعرف على المخاطر وتقييمها.",
          "تقييم مخاطر الاحتيال واحتمالية التلاعب بالقوائم المالية.",
          "تصميم أنشطة رقابة وقائية تمنع الخطأ قبل حدوثه وأنشطة كاشفة ترصده فوراً."
        ]
      }
    ]
  },
  {
    id: "saudi_pdpl",
    nameAr: "نظام حماية البيانات الشخصية السعودي (Saudi PDPL)",
    nameEn: "Saudi Personal Data Protection Law Compliance",
    badgeTitle: "مستشار امتثال PDPL و SDAIA",
    iconName: "Lock",
    color: "text-purple-600",
    bgColor: "bg-purple-500/10 border-purple-500/20",
    totalCPEHours: 5.5,
    description: "متطلبات الامتثال لنظام حماية البيانات الشخصية الصادر بالمرسوم الملكي م/19 واللوائح التنفيذية لسدايا.",
    targetAudiences: ["مدققو تقنية المعلومات", "مسؤولو الامتثال", "مدراء الأمن السيبراني"],
    modules: [
      {
        id: "PDPL-M1",
        courseId: "saudi_pdpl",
        title: "المبادئ الأساسية لنظام PDPL وحقوق أصحاب البيانات في المملكة",
        durationMinutes: 8,
        cpeCredits: 0.2,
        format: "interactive_scenario",
        level: "مبتدئ",
        summary: "مبدأ تقليل جمع البيانات، مشروعية الغرض، ضوابط الحصول على الموافقة الصريحة.",
        keyTakeaways: [
          "حظر معالجة البيانات الشخصية دون سند نظامي أو موافقة صريحة من صاحب البيانات.",
          "حق صاحب البيانات في الوصول، التصحيح، والإتلاف فور انتهاء الغرض.",
          "حفظ وتخزين البيانات الشخصية للمواطنين والمقيمين داخل حدود المملكة العربية السعودية."
        ],
        scenarioContent: {
          context: "تقوم إحدى الإدارات بجمع أرقام الهويات الوطنية والحسابات البنكية للمشاركين في استبيان تسويقي عام.",
          decisionPrompt: "كيف يقيم المدقق هذا الإجراء وفق نظام PDPL السعودي ولائحة سدايا؟",
          options: [
            { text: "إجراء مقبول طالما أن الاستبيان تم بموافقة المشاركين.", isCorrect: false, feedback: "غير صحيح: يمنع جمع بيانات حساسة دون وجود غرض مشروع مباشر (مبدأ تقليل البيانات)." },
            { text: "مخالفة نظامية صريحة لمبدأ تقليل البيانات وعدم وجود ضرورة تشغيلية لجمع الهويات والحسابات.", isCorrect: true, feedback: "صحيح تماماً: تنص المادة 3 على قصر الجمع على الحد الأدنى الضروري لتحقيق الغرض." },
            { text: "فرض غرامة مالية فورية من المدقق الداخلي.", isCorrect: false, feedback: "المدقق يرفع الملاحظة والتوصية للجهة المختصة ولا يفرض الغرامات بنفسه." }
          ]
        },
        saudiRegulatoryRef: "نظام حماية البيانات الشخصية السعودي (المرسوم الملكي م/19) المواد 3-7"
      },
      {
        id: "PDPL-M2",
        courseId: "saudi_pdpl",
        title: "إجراءات الإشعار بحوادث تسريب البيانات خلال 72 ساعة وتعيين DPO",
        durationMinutes: 12,
        cpeCredits: 0.3,
        format: "smart_quiz",
        level: "متقدم",
        summary: "بروتوكول التعامل مع الحوادث السيبرانية والإشعار الإلزامي للهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).",
        keyTakeaways: [
          "وجوب إشعار سدايا خلال 72 ساعة من العلم بالحادثة إذا ترتب عليها ضرر أو مخاطر جسيمة.",
          "إلزامية تعيين مسؤول حماية بيانات شخصية (DPO) في المنشآت المحددة نظاماً.",
          "إجراء تقييم الأثر على حماية البيانات (DPIA) قبل إطلاق أي نظام أو خدمة رقمية جديدة."
        ],
        quizQuestions: [
          {
            question: "ما هي المهلة الزمنية النظامية لإشعار سدايا عند وقوع حادثة تسريب بيانات شخصية عالية الخطورة؟",
            options: ["خلال 24 ساعة", "خلال 72 ساعة", "خلال 7 أيام", "خلال 30 يوماً"],
            correctIndex: 1,
            explanation: "تنص اللائحة التنفيذية لنظام PDPL على وجوب إشعار جهة الرقابة خلال مدة لا تتجاوز 72 ساعة من وقت العلم بالحادثة."
          }
        ]
      }
    ]
  },
  {
    id: "vision_2030",
    nameAr: "مواءمة التدقيق مع مستهدفات رؤية السعودية 2030",
    nameEn: "Saudi Vision 2030 Strategic Alignment",
    badgeTitle: "قائد مواءمة الرؤية 2030",
    iconName: "Target",
    color: "text-amber-600",
    bgColor: "bg-amber-500/10 border-amber-500/20",
    totalCPEHours: 6.0,
    description: "توجيه خطط المراجعة نحو كفاءة الإنفاق، برامج تحقيق الرؤية (VRPs)، والحوكمة التنموية المستدامة.",
    targetAudiences: ["القيادات التنفيذية", "رؤساء التدقيق CAE", "مدراء الاستراتيجية"],
    modules: [
      {
        id: "V2030-M1",
        courseId: "vision_2030",
        title: "تدقيق كفاءة الإنفاق الحكومي والرأسمالي وبرنامج شريك",
        durationMinutes: 11,
        cpeCredits: 0.3,
        format: "case_study",
        level: "متقدم",
        summary: "تطبيق معايير هيئة كفاءة الإنفاق والمشروعات الحكومية (إكسبرو) في تقييم المشتريات والمشاريع.",
        keyTakeaways: [
          "التركيز على تحقيق القيمة مقابل التكلفة (Value for Money - VFM).",
          "فحص دراسات الجدوى والالتزام بالأسقف المالية ومؤشرات الأداء الاستراتيجية (KPIs).",
          "مراجعة سلاسل القيمة وتحفيز المحتوى المحلي (Local Content Score)."
        ]
      },
      {
        id: "V2030-M2",
        courseId: "vision_2030",
        title: "الحوكمة المؤسسية وتنمية القطاع غير الربحي والاستدامة ESG",
        durationMinutes: 9,
        cpeCredits: 0.25,
        format: "interactive_scenario",
        level: "متوسط",
        summary: "مؤشرات رفع مساهمة القطاع الثالث إلى 5% من الناتج المحلي وتدقيق معايير الاستدامة.",
        keyTakeaways: [
          "تطبيق معايير الحوكمة والشفافية الصادرة عن المركز الوطني للقطاع غير الربحي.",
          "تدقيق الأثر الاجتماعي والعائد على الاستثمار الاجتماعي (SROI).",
          "دمج معايير الاستدامة البيئية والاجتماعية في مصفوفة المخاطر السنوية."
        ]
      }
    ]
  },
  {
    id: "ai_audit",
    nameAr: "الذكاء الاصطناعي والتحليلات المتقدمة في التدقيق الداخلي",
    nameEn: "AI & Advanced Analytics in Internal Audit",
    badgeTitle: "خبير الذكاء الاصطناعي في التدقيق",
    iconName: "BrainCircuit",
    color: "text-emerald-600",
    bgColor: "bg-emerald-500/10 border-emerald-500/20",
    totalCPEHours: 8.0,
    description: "استخدام خوارزميات التعلم الآلي، النماذج اللغوية الكبيرة (LLMs)، وتحليلات قانون بنفورد في فحص المعاملات.",
    targetAudiences: ["المدققون الرقميون", "مدققو تقنية المعلومات", "محللو البيانات"],
    modules: [
      {
        id: "AI-M1",
        courseId: "ai_audit",
        title: "كشف الاحتيال وتجزئة المشتريات باستخدام خوارزميات ML وبنفورد",
        durationMinutes: 15,
        cpeCredits: 0.4,
        format: "interactive_scenario",
        level: "متقدم",
        summary: "تطبيق التوزيع الإحصائي لقانون بنفورد لكشف التلاعب بالأرقام وأوامر الشراء المجزأة.",
        keyTakeaways: [
          "فحص الأرقام الأولى والثانية ومطابقتها مع معادلة log10(1 + 1/d).",
          "كشف أنماط تجزئة أوامر الشراء بالقرب من حدود الاعتماد المالي (Split POs).",
          "فحص العمليات المسجلة خارج أوقات العمل الرسمية وعطلات نهاية الأسبوع."
        ],
        scenarioContent: {
          context: "أظهر تحليل بنفورد انحرافاً كبيراً في تكرار الرقم 9 بنسبة +14% في مدفوعات الموردين خلال الربع الثالث.",
          decisionPrompt: "ما هو المسار المهني لاختبار هذه العينة المشبوهة؟",
          options: [
            { text: "اعتبار الانحراف صدفة إحصائية وإغلاق الفحص.", isCorrect: false, feedback: "غير صحيح: الانحراف يتجاوز معامل كاي تربيع المعياري ويشير لاحتمال احتيال." },
            { text: "استخراج كافة العمليات التي تبدأ بالرقم 9 وتحليل المبالغ الواقعة بين 90,000 و 99,000 ريال ومطابقتها مع هوية الموردين.", isCorrect: true, feedback: "صحيح جداً: هذه الخطوة ترصد فوراً التجزئة بالقرب من سقف 100 ألف ريال." },
            { text: "إلغاء كافة العقود مع جميع الموردين فوراً.", isCorrect: false, feedback: "إجراء عشوائي يضر بالعمليات التشغيلية دون إثبات الأدلة أولاً." }
          ]
        }
      },
      {
        id: "AI-M2",
        courseId: "ai_audit",
        title: "المعالجة اللغوية الطبيعية للسياسات والعقود وتوليد صياغات 5C",
        durationMinutes: 10,
        cpeCredits: 0.25,
        format: "case_study",
        level: "متقدم",
        summary: "استخدام خوارزميات NLP لمقارنة السياسات مع الأنظمة السعودية وصياغة الملاحظات تلقائياً.",
        keyTakeaways: [
          "استخراج الفجوات التنظيمية من الوثائق والعقود في ثوانٍ معدودة.",
          "توليد صياغة 5C معتمدة: المعيار، الواقع، السبب، الأثر، والتوصية.",
          "تكامل الوكلاء الذاتيين (Multi-Agent System) للرقابة اللحظية المستمرة (CCM)."
        ]
      }
    ]
  },
  {
    id: "cognitive_gov",
    nameAr: "إطار التحول المعرفي الحكومي والرقابة الرقمية",
    nameEn: "Cognitive Government Transformation Framework",
    badgeTitle: "أخصائي الرقابة الحكومية الرقمية",
    iconName: "Landmark",
    color: "text-slate-700",
    bgColor: "bg-slate-500/10 border-slate-500/20",
    totalCPEHours: 6.0,
    description: "نماذج الرقابة الذكية المتكاملة مع المنصات الوطنية (اعتماد، منصة فاتورة زاتكا، سبل، ونزاهة).",
    targetAudiences: ["مدققو القطاع العام", "مسؤولو الرقابة والتفتيش", "لجان حماية النزاهة"],
    modules: [
      {
        id: "GOV-M1",
        courseId: "cognitive_gov",
        title: "الرقابة اللحظية على مسارات منصة اعتماد والمنافسات الحكومية",
        durationMinutes: 12,
        cpeCredits: 0.3,
        format: "interactive_scenario",
        level: "متوسط",
        summary: "ضوابط المنافسات والمشتريات الحكومية، أوامر الدفع الإلكترونية، وتدقيق المستخلصات.",
        keyTakeaways: [
          "التحقق من سلامة إجراءات الطرح والترسية عبر منصة اعتماد.",
          "مطابقة أوامر الدفع مع الإنجاز الفعلي على الأرض ومحاضر الاستلام.",
          "منع تعارض المصالح وتعزيز الشفافية والمنافسة العادلة."
        ]
      },
      {
        id: "GOV-M2",
        courseId: "cognitive_gov",
        title: "مؤشرات النزاهة والامتثال المؤسسي وتكامل البيانات الوطنية",
        durationMinutes: 8,
        cpeCredits: 0.2,
        format: "smart_quiz",
        level: "متقدم",
        summary: "بناء مؤشرات استباقية لمكافحة الفساد المالي والإداري بالتكامل مع قواعد البيانات الوطنية.",
        keyTakeaways: [
          "تفعيل قنوات البلاغات السرية وحماية المبلغين وفق الأنظمة السعودية.",
          "الربط اللحظي بين سجلات العقارات والشركات والرواتب لكشف التواطؤ.",
          "قياس مؤشر النضج الرقابي والامتثال الحكومي سنوياً."
        ]
      }
    ]
  }
];

// ---------------------------------------------------------------------------
// 2. GAMIFICATION BADGES & ACHIEVEMENTS DATASET
// ---------------------------------------------------------------------------
export const GAMIFICATION_BADGES: GamificationBadge[] = [
  {
    id: "badge-iia-master",
    titleAr: "خبير معايير IIA 2024",
    titleEn: "IIA 2024 Standards Master",
    description: "إتمام كافة الوحدات التدريبية للمعايير الدولية للتدقيق الداخلي 2024 بنسبة نجاح 100%.",
    icon: "Award",
    category: "معايير مهنية",
    requiredXP: 1200,
    requiredCPE: 6.0,
    unlocked: true,
    unlockedDate: "2026-02-15",
    rarity: "نادر"
  },
  {
    id: "badge-pdpl-champion",
    titleAr: "رائد الامتثال لنظام PDPL",
    titleEn: "Saudi PDPL Privacy Champion",
    description: "اجتياز محاكاة سيناريوهات حماية البيانات الشخصية المعتمدة من سدايا بنجاح تام.",
    icon: "ShieldCheck",
    category: "امتثال وتشريعات",
    requiredXP: 800,
    requiredCPE: 4.5,
    unlocked: true,
    unlockedDate: "2026-03-01",
    rarity: "نادر"
  },
  {
    id: "badge-fraud-hunter",
    titleAr: "محارب الاحتيال وقانون بنفورد",
    titleEn: "Fraud Hunter & Benford Specialist",
    description: "كشف 5 حالات تجزئة مشتريات وشذوذ إحصائي في مختبر المحاكاة الجنائية.",
    icon: "Zap",
    category: "ذكاء اصطناعي واحتيال",
    requiredXP: 1800,
    requiredCPE: 8.0,
    unlocked: false,
    rarity: "ملحمي"
  },
  {
    id: "badge-coso-architect",
    titleAr: "مهندس الرقابة الداخلية COSO",
    titleEn: "COSO Control Architect",
    description: "تصميم وتقييم المبادئ الـ17 لبيئة الرقابة وإدارة المخاطر المؤسسية.",
    icon: "Layers",
    category: "رقابة داخلية",
    requiredXP: 1500,
    requiredCPE: 7.0,
    unlocked: true,
    unlockedDate: "2026-01-20",
    rarity: "شائع"
  },
  {
    id: "badge-vision-leader",
    titleAr: "قائد مواءمة رؤية 2030",
    titleEn: "Vision 2030 Audit Strategist",
    description: "مواءمة خطة التدقيق السنوية مع برامج كفاءة الإنفاق وبرنامج شريك بنجاح.",
    icon: "Target",
    category: "استراتيجية وقيادة",
    requiredXP: 2000,
    requiredCPE: 10.0,
    unlocked: false,
    rarity: "أسطوري"
  }
];

// ---------------------------------------------------------------------------
// 3. NATIONAL LEADERBOARD DATASET
// ---------------------------------------------------------------------------
export const SAUDI_AUDIT_LEADERBOARD: LeaderboardUser[] = [
  {
    rank: 1,
    name: "أحمد الشريف، CIA",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    role: "رئيس فريق التدقيق الميداني",
    organization: "شركة أرامكو السعودية / سابك",
    totalCPE: 48.5,
    totalXP: 4250,
    streakDays: 24,
    badgesCount: 8,
    completionRate: 98
  },
  {
    rank: 2,
    name: "سارة القحطاني، CRMA",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    role: "مدير مراجعة تقنية المعلومات (IT Audit)",
    organization: "مصرف الراجحي",
    totalCPE: 44.0,
    totalXP: 3890,
    streakDays: 19,
    badgesCount: 7,
    completionRate: 94
  },
  {
    rank: 3,
    name: "د. عمر الصالح، SOCPA",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    role: "كبير المدققين الداخليين (CAE)",
    organization: "صندوق الاستثمارات العامة (PIF)",
    totalCPE: 41.5,
    totalXP: 3640,
    streakDays: 14,
    badgesCount: 6,
    completionRate: 91
  },
  {
    rank: 4,
    name: "عبدالله العتيبي، CISA",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    role: "أخصائي رقابة مستمرة وذكاء اصطناعي",
    organization: "هيئة السوق المالية (CMA)",
    totalCPE: 37.0,
    totalXP: 3200,
    streakDays: 11,
    badgesCount: 5,
    completionRate: 88
  },
  {
    rank: 5,
    name: "نورة الدوسري، CFE",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    role: "محقق احتيال وفاحص جنائي",
    organization: "هيئة الرقابة ومكافحة الفساد (نزاهة)",
    totalCPE: 33.5,
    totalXP: 2980,
    streakDays: 8,
    badgesCount: 4,
    completionRate: 82
  }
];
