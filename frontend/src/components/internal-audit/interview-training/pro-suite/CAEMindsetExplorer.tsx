import React, { useState } from "react";
import {
  Brain,
  Shield,
  Search,
  Target,
  Layers,
  GitBranch,
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  HelpCircle,
  FileText,
  Copy,
  Check,
  Building,
  Scale,
  Compass,
  Zap,
  TrendingUp,
  MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CAEMindsetExplorerProps {
  onStartConsultation?: (topic?: string) => void;
  onCopyPrompt?: () => void;
}

// --- 5 CORE MINDSET PILLARS DATA ---
export const CAE_PILLARS = [
  {
    id: 1,
    titleAr: "الشك المهني",
    titleEn: "Professional Skepticism",
    motto: "لا تصدق أي شيء دون دليل ملموس",
    icon: Search,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    gradient: "from-emerald-600 to-emerald-600",
    description: "افترض دائماً أن الأمور قد لا تكون كما تبدو على السطح، وابحث باستمرار عن الأدلة الموضوعية المؤيدة والمعارضة (Evidence-based).",
    auditorQuestions: [
      "هل البيانات المعروضة في التقرير مدعومة بمستندات أصلية ومسار تدقيق رقمي غير قابل للتعديل؟",
      "هل هناك تناقض بين ما تصرح به الإدارة التنفيذية شفهياً وما تُظهره سجلات النظام الفعلي؟",
      "من قام بإعداد الدليل؟ وهل هو طرف مستقل أم ذو مصلحة مباشرة في النتيجة؟"
    ],
    fieldExample: "عندما يؤكد مدير المشتريات أن الأسعار تنافسية، لا يكتفي المدقق بالعروض المطبوعة، بل يتحقق من السجل التجاري للشركات المتقدمة، ويفحص عناوين IP ومصادقات البنوك لكشف أي تواطؤ محتمل."
  },
  {
    id: 2,
    titleAr: "التفكير المبني على المخاطر",
    titleEn: "Risk-Based Thinking",
    motto: "ما الذي يمكن أن يحدث بشكل خاطئ؟",
    icon: Target,
    color: "text-rose-600 bg-rose-50 border-rose-200",
    gradient: "from-rose-600 to-red-600",
    description: "توجيه بوصلة التدقيق دائماً نحو التهديدات التي تعرقل أهداف الشركة الاستراتيجية، وقياس الأثر المالي، التشغيلي، وأثر السمعة.",
    auditorQuestions: [
      "إذا فشلت هذه العملية اليوم، ما هو الحجم المالي الأقصى للخسارة المحتملة؟",
      "هل الضوابط المطبقة متناسبة مع حجم الخطر أم أنها ترهق العمليات وتكلف أكثر من قيمة الأصل المحمي؟",
      "ما هي المخاطر الناشئة (Emerging Risks) كالتهديدات السيبرانية أو اضطراب سلاسل التوريد؟"
    ],
    fieldExample: "بدلاً من تدقيق 100% من فواتير المصروفات النثرية ذات القيمة المتدنية، يركز المدقق على الـ 5% من العقود الكبرى التي تمثل 80% من تدفقات الشركة النقدية."
  },
  {
    id: 3,
    titleAr: "التفكير المنظومي",
    titleEn: "Systems Thinking",
    motto: "افحص نقاط التلامس والتأثير المتبادل",
    icon: Layers,
    color: "text-amber-600 bg-amber-50 border-amber-200",
    gradient: "from-amber-600 to-orange-600",
    description: "لا تنظر إلى المشكلة بمعزل عن محيطها المؤسسي. افهم كيف تؤثر هذه العملية على الأقسام الأخرى ونقاط التلامس (Touchpoints).",
    auditorQuestions: [
      "إذا شددنا إجراءات الرقابة في إدارة المخازن، هل سيتعطل تدفق الإنتاج في المصنع؟",
      "أين تتلاقى مسؤوليات إدارة تقنية المعلومات مع العمليات المالية والموارد البشرية؟",
      "هل هناك فجوات في نموذج الخطوط الثلاثة تؤدي إلى إلقاء اللوم بين الإدارات؟"
    ],
    fieldExample: "خلل في تحصيل الذمم المدينة قد لا يكون خطأ إدارة التحصيل، بل ناتجاً عن إدخال بيانات خاطئة من فريق المبيعات أو تأخر الفواتير من قسم المحاسبة."
  },
  {
    id: 4,
    titleAr: "التحليل الجذري (لماذا 5 مرات)",
    titleEn: "Root Cause Analysis (5 Whys)",
    motto: "لا تعالج العَرَض بل استأصل العِلّة",
    icon: GitBranch,
    color: "text-purple-600 bg-purple-50 border-purple-200",
    gradient: "from-purple-600 to-emerald-700",
    description: "لا تكتفِ بتسجيل الخطأ واللوم الشخصي. اسأل 'لماذا' 5 مرات متتالية لكشف العطل في تصميم السياسات أو ضعف الرقابة أو تجاوز الإدارة.",
    auditorQuestions: [
      "لماذا تم تجاوز مصفوفة الصلاحيات في هذه المعاملة بالتحديد؟",
      "هل الخلل ناتج عن نقص في تدريب الموظف، أم غياب ضابط تقني مانع في نظام ERP؟",
      "هل ثقافة المنشأة تسمح بتجاوز الضوابط تحت ذريعة تسريع الأعمال؟"
    ],
    fieldExample: "صرف مبالغ لمورد دون أمر شراء ليس مجرد 'خطأ محاسبي'؛ بل يكشف التحليل الجذري غياب ضابط إلكتروني يمنع سداد الفاتورة دون مطابقة ثلاثية (3-Way Match)."
  },
  {
    id: 5,
    titleAr: "الموضوعية والاستقلالية",
    titleEn: "Objectivity & Independence",
    motto: "الحقائق كما هي دون تحيز أو ضغوط",
    icon: Scale,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    gradient: "from-emerald-600 to-teal-700",
    description: "تقديم تقارير المراجعة بنزاهة تامة وتجرد كامل، خالية من أي ضغوط تنفيذية أو مصالح شخصية، مع التبعية الوظيفية المباشرة للجنة المراجعة.",
    auditorQuestions: [
      "هل توجد أي مصلحة شخصية أو علاقة أسرية للمدقق في الإدارة التي يتم مراجعتها؟",
      "هل نمتلك حق الوصول الكامل وغير المشروط لكافة السجلات والأنظمة والموظفين؟",
      "هل توصياتنا تحمي مصلحة الشركة ككيان مستقل ومساهميها ومجلس إدارتها؟"
    ],
    fieldExample: "يرفع كبير المدققين تقريره حول تجاوزات الرئيس التنفيذي مباشرة إلى رئيس لجنة المراجعة بمجلس الإدارة وفق ميثاق التدقيق دون خوف من العقوبات الوظيفية."
  }
];

// --- 5-STEP COGNITIVE FRAMEWORK ---
export const COGNITIVE_FRAMEWORK_STEPS = [
  {
    step: 1,
    title: "فهم السياق وأهداف الأعمال",
    question: "ما هي العملية؟ وما هو هدفها الاستراتيجي والتشغيلي من منظور بيئة الأعمال؟",
    badge: "السياق والهدف",
    color: "bg-emerald-500 text-white"
  },
  {
    step: 2,
    title: "تحديد المخاطر الجوهرية (Material Risks)",
    question: "ما هي التهديدات والأخطاء التي يمكن أن تمنع تحقيق هذا الهدف؟ (مالي، تشغيلي، سمعة، امتثال)",
    badge: "تحليل المخاطر",
    color: "bg-rose-500 text-white"
  },
  {
    step: 3,
    title: "تقييم بيئة الرقابة وفصل المهام",
    question: "ما هي الضوابط الحالية (وقائية، كاشفة، تصحيحية)؟ وهل يوجد فصل حقيقي للمهام المتعارضة؟",
    badge: "بيئة الرقابة",
    color: "bg-amber-500 text-white"
  },
  {
    step: 4,
    title: "تحديد الفجوات والتحليل الجذري",
    question: "أين توجد الثغرات في التصميم أو التشغيل؟ وما هو السبب الجذري الفعلي (Root Cause)؟",
    badge: "الفجوات والسبب",
    color: "bg-purple-500 text-white"
  },
  {
    step: 5,
    title: "صياغة التوصيات ذات القيمة المضافة",
    question: "كيف نعالج الخلل بطريقة عملية وفعالة من حيث التكلفة مع جدول مقارنة بين الوضع الحالي والمستهدف؟",
    badge: "التوصيات والقيمة",
    color: "bg-emerald-500 text-white"
  }
];

// --- 5 WHYS INTERACTIVE ROOT CAUSE SCENARIOS ---
export const FIVE_WHYS_CASES = [
  {
    id: "case-procurement",
    title: "سداد فاتورة مكررة لمورد بقيمة 240,000 ريال",
    department: "إدارة المشتريات والحسابات الدائنة",
    symptom: "تم سداد نفس الفاتورة مرتين لمورد قطع غيار خلال 10 أيام دون اكتشاف المحاسبين.",
    steps: [
      { why: "لماذا تم سداد الفاتورة مرتين؟", answer: "لأن قسم الحسابات استلم الفاتورة عبر البريد الإلكتروني ثم عبر النسخة الورقية المرفقة بالبضاعة وسجل كلاهما برقم قيد مختلف." },
      { why: "لماذا لم يكتشف المحاسب أن الفاتورة سُجلت مسبقاً؟", answer: "لأن المحاسب لم يقم بإجراء مطابقة ثلاثية (3-Way Matching) مع أمر الشراء وإشعار الاستلام الأصلي." },
      { why: "لماذا لم تجر المطابقة الثلاثية قبل التحويل البنكي؟", answer: "لأن نظام ERP القديم لا يُجبر المحاسب على ربط رقم الفاتورة برقم أمر الشراء، بل يسمح بالتجاوز اليدوي." },
      { why: "لماذا يسمح النظام بالتجاوز اليدوي دون تنبيه؟", answer: "لأنه عند تطبيق النظام قبل سنتين، تم تعطيل ميزة الحظر الآلي لتسريع اعتماد المدفوعات تحت ضغط التشغيل." },
      { why: "ما هو السبب الجذري النهائي (Root Cause)؟", answer: "عطل في التصميم الرقابي للأنظمة وتفضيل السرعة التشغيلية على حساب الضوابط الوقائية وغياب مسار التدقيق (Audit Trail)." }
    ],
    caeRecommendation: "تفعيل ميزة الإغلاق الآلي (Hard Stop 3-Way Match) في نظام ERP فوراً، وتعيين ضابط استباقي يمنع إدخال فواتير بنفس الرقم الضريبي أو المبلغ المماثل لنفس المورد."
  },
  {
    id: "case-cyber",
    title: "تسريب بيانات عملاء عبر حساب موظف سابق تم فصله",
    department: "أمن المعلومات والموارد البشرية",
    symptom: "قام موظف سابق بالدخول على قاعدة بيانات العملاء بعد أسبوعين من إنهاء خدماته وتحميل ملفات حساسة.",
    steps: [
      { why: "لماذا استطاع الموظف المفصول الدخول؟", answer: "لأن حسابه في الدليل النشط (Active Directory) والبريد السحابي ظل مفعلاً ولم يُلغَ." },
      { why: "لماذا لم يتم إلغاء حسابه فور إنهاء عقده؟", answer: "لأن قسم أمن المعلومات وتقنية المعلومات لم يستلموا إشعاراً رسمياً بإنهاء خدماته." },
      { why: "لماذا لم ترسل الموارد البشرية إشعار إنهاء الخدمة؟", answer: "لأن الموظف المسؤول عن نموذج إخلاء الطرف كان في إجازة سنوية ولم يتولَ أحد مهامه." },
      { why: "لماذا تعتمد عملية حرجة كهذه على شخص واحد دون إسناد؟", answer: "لعدم وجود سياسة مكتوبة لإلغاء الصلاحيات الطارئة وإجراءات بديلة أثناء الغياب." },
      { why: "ما هو السبب الجذري النهائي (Root Cause)؟", answer: "انعدام التكامل الآلي بين نظام الموارد البشرية (HRMS) ونظام الهوية الرقمية (IAM) وضعف الحوكمة في إدارة صلاحيات الوصول." }
    ],
    caeRecommendation: "ربط نظام HRMS بنظام Active Directory بأتمتة كاملة بحيث تُعطل صلاحيات أي موظف آلياً بمجرد إدخال حالة إنهاء العقد دون انتظار نماذج ورقية يدوية."
  }
];

// --- 3 PROFESSIONAL FEW-SHOT CASES (HOW THE AUDITOR THINKS) ---
export interface FewShotScenario {
  id: string;
  cycle: string;
  badge: string;
  title: string;
  promptInput: string;
  internalMonologue: {
    skepticism: string;
    riskThinking: string;
    controlEnv: string;
    rootCause: string;
  };
  output: {
    auditSummary: string;
    investigativeQuestions: string[];
    auditProcedures: { label: string; action: string }[];
    recommendations: { type: "عاجل" | "هيكلي" | "تصحيحي" | "وقائي" | "مالي" | "تشغيلي"; text: string }[];
  };
  findingTemplate: {
    condition: string;
    criteria: string;
    cause: string;
    consequence: string;
    correctiveAction: string;
  };
}

export const FEW_SHOT_SCENARIOS: FewShotScenario[] = [
  {
    id: "case-procurement-vendor",
    cycle: "دورة المشتريات",
    badge: "1. المشتريات وتضارب المصالح",
    title: "مخاطر الموردين الوهميين وتضارب المصالح (شركة النور للتوريدات)",
    promptInput: "أنا مدقق داخلي أراجع دورة المشتريات. لاحظت من خلال التحليل المبدئي أن المشتريات من مورد معين (شركة النور للتوريدات) زادت بنسبة 40% هذا الربع، رغم أن حجم أعمال الشركة لم يزد. الأهم أن هذا المورد تم إضافته في النظام (Master Data) بواسطة 'مدير المشتريات' نفسه، وهو الذي يوقع أيضاً على أوامر الشراء الخاصة بهذا المورد. كيف يجب أن أفكر وما هي خطواتي؟",
    internalMonologue: {
      skepticism: "زيادة 40% دون مبرر تجاري + قيام مدير المشتريات بإنشاء المورد وتوقيع أوامر الشراء له = جرس إنذار أحمر (Red Flag) صارخ لتضارب المصالح أو وجود مورد وهمي (Shell Company).",
      riskThinking: "الخطر الجوهري هنا هو 'التسريب المالي' و'الاحتيال' (Fraud Risk). الأثر مباشر على السيولة والأرباح وسمعة الشركة أمام المساهمين.",
      controlEnv: "يوجد انهيار كامل في 'فصل المهام' (Segregation of Duties - SoD) في إدارة بيانات الموردين (Vendor Master Data) واعتماد أوامر الشراء في آن واحد.",
      rootCause: "السبب ليس مجرد 'خطأ إجرائي'، بل هو 'ثغرة في تصميم النظام' (System Design Flaw) تسمح بتجاوز الضوابط الرقابية وتمركز الصلاحيات."
    },
    output: {
      auditSummary: "تم تحديد ثغرة جوهرية في تصميم الرقابة الداخلية تتعلق بغياب فصل المهام في دورة المشتريات، مما يرفع من خطر الاحتيال وتضارب المصالح ووجود مورد وهمي.",
      investigativeQuestions: [
        "هل تم إجراء فحص خلفية (Due Diligence) للمورد والتحقق من سجله التجاري قبل اعتماده؟",
        "هل توجد عقود وتفويضات سارية المفعول تدعم وتبرر هذه الزيادة المفاجئة بنسبة 40%؟"
      ],
      auditProcedures: [
        { label: "تحليل البيانات والمطابقة", action: "مطابقة عنوان المورد، ورقم حسابه البنكي، وأرقام هواتفه مع بيانات موظفي الشركة (للكشف عن أي صلة شخصية أو مورد وهمي)." },
        { label: "مقارنة الأسعار (Benchmarking)", action: "استخراج قائمة بجميع أوامر الشراء الصادرة لهذا المورد ومقارنتها بأسعار السوق السائدة وعروض الموردين الآخرين." }
      ],
      recommendations: [
        { type: "عاجل", text: "نقل صلاحية إضافة/تعديل بيانات الموردين (Vendor Master Data) فوراً إلى قسم مالي مستقل (مثل المحاسبة الرئيسية) بعيداً عن قسم المشتريات." },
        { type: "هيكلي", text: "تفعيل ضوابط قاطعة في نظام ERP تمنع تقنياً نفس الشخص من إنشاء مورد وإصدار أو اعتماد أوامر شراء له (System-enforced SoD)." }
      ]
    },
    findingTemplate: {
      condition: "قام مدير المشتريات بإضافة مورد في النظام واعتماد أوامر شراء له بقيمة زادت 40% دون وجود مبرر تشغيلي.",
      criteria: "معايير IIA 2024 (المعيار 2.1 و 9.2) ومبدأ COSO رقم 10: اشتراط الفصل التام للمهام بين إنشاء المورد واعتماد الشراء.",
      cause: "غياب قيود الصلاحيات الآلية في نظام ERP وضعف الإشراف الرقابي على تعديل البيانات الرئيسية للموردين.",
      consequence: "تعريض أموال الشركة لخطر التسريب المالي والاحتيال وشراء سلع بأسعار غير تنافسية.",
      correctiveAction: "سحب صلاحيات تعديل الموردين من المشتريات، وتفعيل الرقابة الرقمية الصارمة على تفويض الصلاحيات (DoA)."
    }
  },
  {
    id: "case-payroll-ghosts",
    cycle: "دورة الرواتب",
    badge: "2. الرواتب والموظفين الوهميين",
    title: "مخاطر الموظفين الوهميين وانعدام الرقابة في الفروع النائية",
    promptInput: "أراجع دورة الرواتب في إحدى الفروع النائية. اكتشفت أن 'مشرف الموارد البشرية' في الفرع هو من يقوم بإدخال بيانات الموظفين الجدد في النظام، وهو من يعتمد ساعات الحضور والانصراف، وهو من يقوم بإصدار ملف الرواتب الشهري وإرساله للبنك. كيف أقيم هذا الوضع؟",
    internalMonologue: {
      skepticism: "شخص واحد يسيطر على الدورة الكاملة (من التوظيف إلى الصرف). هذا هو التعريف الحرفي لـ 'الفرصة لارتكاب الاحتيال' (Perceived Opportunity) في مثلث الاحتيال العالمي.",
      riskThinking: "الخطر الأعلى هنا هو إضافة 'موظفين وهميين' (Ghost Employees) أو استمرار صرف رواتب موظفين مستقيلين لحسابات بنكية يسيطر عليها المشرف.",
      controlEnv: "الرقابة الحالية تعتمد كلياً على 'الرقابة الإدارية' التقليدية التي ثبت فشلها التام في الفروع النائية بسبب التباعد الجغرافي، مع انعدام أي ضوابط وقائية مسبقة.",
      rootCause: "غياب الرقابة المركزية وضعف حوكمة الإشراف على الفروع النائية واستثناء العمليات الإقليمية من مسار الاعتماد القياسي."
    },
    output: {
      auditSummary: "بيئة رقابية ضعيفة جداً في الفرع بسبب تمركز صلاحيات دورة الرواتب بالكامل في يد فرد واحد، مما يخلق خطراً جوهرياً لوقوع أخطاء أو احتيالات ممتدة غير مكتشفة.",
      investigativeQuestions: [
        "متى تم آخر جرد فعلي أو فحص ميداني لقوة العمل في هذا الفرع النائي؟",
        "من يقوم بمطابقة كشف حساب البنك وإشعارات التحويل مع سجلات القيد المحاسبي؟"
      ],
      auditProcedures: [
        { label: "الجرد المفاجئ (Surprise Count)", action: "الحضور شخصياً لجرد الموظفين المفاجئ في يوم صرف الراتب ومطابقة الحضور الفعلي بالهويات مع كشف الرواتب." },
        { label: "تحليل الحسابات البنكية المكررة", action: "فحص الحسابات البنكية للموظفين بالفرع بحثاً عن أرقام حسابات أو عناوين أو أرقام هواتف متطابقة بين أكثر من موظف." },
        { label: "مطابقة التأمينات الاجتماعية والضرائب", action: "مطابقة إجمالي مسير الرواتب المرفوع للبنك مع إقرارات التأمينات الاجتماعية ومصلحة الضرائب الرسمية." }
      ],
      recommendations: [
        { type: "تصحيحي", text: "نقل صلاحية اعتماد ملف الرواتب النهائي حصراً إلى مدير مالي معتمد في المقر الرئيسي قبل الإرسال المباشر للبنك." },
        { type: "وقائي", text: "تطبيق نظام 'البصمة البيومترية' أو التحديد الجغرافي (Geo-fencing) للحضور والانصراف بالفرع النائي وربطه آلياً بالنظام المركزي." }
      ]
    },
    findingTemplate: {
      condition: "انفراد مشرف الموارد البشرية بالفرع النائي بإدخال الموظفين واعتماد الساعات وإرسال ملف الرواتب للبنك دون أي مراجعة مستقلة.",
      criteria: "إطار COSO للرقابة الداخلية (المبدأ 10 و 12): وجوب الفصل بين إعداد الرواتب، واعتمادها، وتحويلها البنكي.",
      cause: "الاعتماد على الثقة الشخصية والتبرير بالبعد الجغرافي دون تطبيق ضوابط تقنية مركزية.",
      consequence: "خطر جسيم بوجود موظفين وهميين واستنزاف مالي دوري دون اكتشافه.",
      correctiveAction: "فصل دورة الرواتب مركزياً وتطبيق البصمة الحيوية وإلزام البنك برفض أي ملف رواتب غير معتمد من المقر الرئيسي."
    }
  },
  {
    id: "case-inventory-overstatement",
    cycle: "إدارة المخزون",
    badge: "3. المخزون وتضخم الأصول",
    title: "مخاطر تضخم الأصول والمخزون الراكد غير المعترف به (Dead Stock)",
    promptInput: "قمت بجولة في مستودع الشركة، ولاحظت وجود باليات (Pallets) مغطاة بالغبار في زاوية بعيدة تحمل تواريخ إنتاج تعود لما قبل 14 شهراً. عندما سألت مدير المستودع، قال: 'هذه البضائع محجوزة لعميل كبير، وسنقوم بشحنها قريباً'. لكنني لم أجد أي أوامر مبيعات أو عقود معلقة في النظام لهذه الأصناف. كيف أتعامل مع هذا؟",
    internalMonologue: {
      skepticism: "ادعاء 'الحجز' دون وجود مستند دعم نظامي (أمر بيع معتمد) = ادعاء مرسل غير مدعوم بأدلة. تراكم الغبار دلالة مادية على توقف الحركة (Dead Stock).",
      riskThinking: "خطر 'تضخم الأصول' (Overstatement of Assets). إذا كانت البضاعة تالفة أو راكدة ولم تُهلك، فإن الميزانية وقائمة الدخل غير دقيقة ومضللة للمستثمرين.",
      controlEnv: "انعدام التواصل والتكامل بين إدارة المبيعات وإدارة المخازن، وغياب الرقابة الدورية على أعمار المخزون (Aging Controls).",
      rootCause: "ضعف سياسة مراجعة المخزون بطيء الحركة، ورغبة الإدارة التنفيذية في تجنب تسجيل خسائر مخصصات تؤثر سلباً على الأرباح التشغيلية."
    },
    output: {
      auditSummary: "وجود مخزون راكد وتالف محتمل لم يُعترف بمخصص إهلاك له، مما يهدد بتضخم الأصول في القوائم المالية، مع ثبوت عدم صحة تبرير الحجز بغياب أوامر البيع.",
      investigativeQuestions: [
        "ما هي القيمة الدفترية الإجمالية للأصناف الراكدة المتراكمة لأكثر من 12 شهراً؟",
        "هل قامت الإدارة بدراسة صافي القيمة القابلة للتحقق (NRV) لهذه البضائع مؤخراً؟"
      ],
      auditProcedures: [
        { label: "تحليل تقرير أعمار المخزون", action: "طلب استخراج تقرير Inventory Aging مفصل وفحص الأصناف الراكدة لأكثر من 6 و 12 شهراً ومقارنتها بمعدل الدوران التاريخي." },
        { label: "المصادقة والمطابقة الخارجية", action: "مخاطبة قسم المبيعات والعميل المزعوم رسمياً لطلب تأكيد وجود التزام شراء موثق لتلك الأصناف المحددة." },
        { label: "فحص القيمة الاستردادية (NRV)", action: "فحص صافي القيمة القابلة للتحقق ومقارنتها بالتكلفة الدفترية استناداً لمعيار المحاسبة الدولي IAS 2." }
      ],
      recommendations: [
        { type: "مالي", text: "تسجيل مخصص هبوط فوري (Provision) للمخزون الراكد والتالف في الدفاتر المحاسبية وفق سياسة الشركة ومعايير المحاسبة الدولية (IAS 2)." },
        { type: "تشغيلي", text: "إلزام قسم المبيعات بإدخال أوامر حجز محددة المدة (Soft Reservations) في النظام تلغى آلياً إذا لم تشحن خلال 30 يوماً لمنع تجميد المستودعات." }
      ]
    },
    findingTemplate: {
      condition: "تراكم بضائع بالمستودع تعود لـ 14 شهراً دون حركة ودون تسجيل مخصص هبوط أسعار، مع ادعاء حجز غير مدعوم بمستندات.",
      criteria: "المعيار المحاسبي الدولي IAS 2 والسياسة المالية للشركة: تقييم المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل.",
      cause: "غياب المراجعة الفصلية للمخزون الراكد وغياب التكامل الآلي بين المبيعات وإدارة المخازن.",
      consequence: "تضخم غير واقعي في أصول الشركة وأرباحها وتجميد غير مبرر للسيولة النقدية.",
      correctiveAction: "تكوين مخصص مالي فوري، وتطبيق نظام آلي لإشعار إدارة المبيعات بالمخزون الراكد لإعادة تسعيره أو تسييله."
    }
  }
];

export const CAEMindsetExplorer: React.FC<CAEMindsetExplorerProps> = ({
  onStartConsultation,
  onCopyPrompt
}) => {
  const [selectedPillarId, setSelectedPillarId] = useState<number>(1);
  const [activeWhysCaseId, setActiveWhysCaseId] = useState<string>("case-procurement");
  const [activeFewShotId, setActiveFewShotId] = useState<string>("case-procurement-vendor");
  const [copiedFindingId, setCopiedFindingId] = useState<string | null>(null);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  const currentPillar = CAE_PILLARS.find((p) => p.id === selectedPillarId) || CAE_PILLARS[0];
  const currentWhysCase = FIVE_WHYS_CASES.find((c) => c.id === activeWhysCaseId) || FIVE_WHYS_CASES[0];
  const currentFewShotCase = FEW_SHOT_SCENARIOS.find((c) => c.id === activeFewShotId) || FEW_SHOT_SCENARIOS[0];

  const handleCopyPromptText = () => {
    if (onCopyPrompt) {
      onCopyPrompt();
    }
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-300 dir-rtl text-slate-900 pb-12">
      {/* ================= HERO & CAE IDENTITY BANNER ================= */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/40 text-slate-900 rounded-3xl p-6 sm:p-10 border border-emerald-200 shadow-sm">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -ml-20 -mt-20" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mb-20" />

        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full font-bold text-xs">
            <Brain className="w-4 h-4 text-emerald-600" />
            منهجية العمل المهنية: عقلية كبير المدققين الداخليين (CAE Mindset)
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            شريك استراتيجي لحماية القيمة، <span className="text-emerald-700">وليس شرطياً لصيد الأخطاء</span>
          </h1>

          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed max-w-3xl">
            عقل المدقق الداخلي المحترف مبرمج على حماية قيمة المنشأة، تحسين عملياتها، وتقديم رؤى استباقية لمجلس الإدارة ولجنة المراجعة واللجنة التنفيذية. هنا نستعرض الأركان الخمسة، إطار التفكير المنطقي، وقواعد الاشتراك الذهبية.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onStartConsultation?.()}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-600/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              بدء استشارة أو تدقيق مع كبير المدققين (CAE)
            </button>

            <button
              onClick={handleCopyPromptText}
              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 transition-all cursor-pointer flex items-center gap-2"
            >
              {copiedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  تم نسخ الدستور المهني للحافظة
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  نسخ برومبت عقلية المدقق الكامل (System Prompt)
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ================= SECTION 1: THE 5 CORE MINDSET PILLARS ================= */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-600" />
              أركان عقلية المدقق الداخلي الخمسة (Core Mindset Pillars)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              العدسات الخمس الإلزامية التي يرتديها كبير المدققين عند فحص أي عملية أو استفسار أو مشكلة
            </p>
          </div>
          <span className="text-xs font-bold text-slate-400">انقر على أي ركن للاطلاع على التطبيق الميداني</span>
        </div>

        {/* PILLARS GRID TABS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CAE_PILLARS.map((p) => {
            const IconComp = p.icon;
            const isSelected = selectedPillarId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPillarId(p.id)}
                className={cn(
                  "p-4 rounded-2xl border text-right transition-all cursor-pointer flex flex-col justify-between gap-3 relative overflow-hidden",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-md scale-[1.02]"
                    : "bg-white text-slate-800 border-slate-200 hover:border-emerald-400 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center",
                      isSelected ? "bg-white/20 text-white" : p.color
                    )}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-black opacity-50">0{p.id}</span>
                </div>

                <div>
                  <h4 className="font-black text-xs sm:text-sm">{p.titleAr}</h4>
                  <span className={cn("text-xs block font-mono font-medium truncate mt-0.5", isSelected ? "text-slate-300" : "text-slate-400")}>
                    {p.titleEn}
                  </span>
                </div>

                <div className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                  <span>{p.motto}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* ACTIVE PILLAR DEEP DIVE CARD */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white shadow-md bg-gradient-to-r", currentPillar.gradient)}>
                {React.createElement(currentPillar.icon, { className: "w-6 h-6" })}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 font-mono">الركن 0{currentPillar.id}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">معايير IIA 2024</span>
                </div>
                <h4 className="text-xl font-black text-slate-900">
                  {currentPillar.titleAr} ({currentPillar.titleEn})
                </h4>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>القاعدة الأساسية: "{currentPillar.motto}"</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            {currentPillar.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* AUDITOR CORE QUESTIONS */}
            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-3">
              <h5 className="font-black text-slate-900 text-xs flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                الأسئلة الذكية التي يطرحها المدقق تحت هذه العدسة:
              </h5>
              <ul className="space-y-2 text-xs text-slate-700">
                {currentPillar.auditorQuestions.map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PRACTICAL FIELD EXAMPLE */}
            <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 space-y-3">
              <h5 className="font-black text-emerald-950 text-xs flex items-center gap-1.5">
                <Target className="w-4 h-4 text-emerald-700" />
                تطبيق ميداني واقعي (Real Field Case):
              </h5>
              <p className="text-xs text-emerald-900 leading-relaxed font-medium">
                {currentPillar.fieldExample}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SECTION 2: 5-STEP COGNITIVE FRAMEWORK ================= */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
            <Brain className="w-3.5 h-3.5" />
            تسلسل التفكير المنطقي الإلزامي (Cognitive Framework)
          </div>
          <h3 className="text-xl font-black text-slate-900">
            كيف يفكر ويعالج كبير المدققين أي مشكلة؟ (5 خطوات حتمية)
          </h3>
          <p className="text-xs text-slate-500">
            لا يقفز المدقق المحترف إلى التوصيات فوراً، بل يمر عقله عبر التسلسل المنطقي التالي لضمان علاج العِلّة وحماية أهداف الشركة:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-2">
          {COGNITIVE_FRAMEWORK_STEPS.map((s, idx) => (
            <div
              key={s.step}
              className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5 relative flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-black", s.color)}>
                  {s.step}
                </span>
                <span className="text-xs font-bold text-slate-500">{s.badge}</span>
              </div>

              <div>
                <h5 className="text-xs font-black text-slate-900 leading-snug">{s.title}</h5>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{s.question}</p>
              </div>

              {idx < 4 && (
                <div className="hidden md:block absolute -left-2.5 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-slate-400 rotate-180" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ================= SECTION 3: 5-WHYS ROOT CAUSE ANALYZER ================= */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
              <Zap className="w-3.5 h-3.5" />
              مختبر التحليل الجذري التفاعلي (5-Whys Simulator)
            </div>
            <h3 className="text-xl font-black text-slate-900">
              أداة "لماذا 5 مرات": لا تعالج العَرَض بل استأصل العِلّة
            </h3>
            <p className="text-xs text-slate-500">
              شاهد كيف يخترق كبير المدققين قشور الأخطاء السطحية ليصل إلى الخلل الحقيقي في تصميم الرقابة والحوكمة:
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FIVE_WHYS_CASES.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveWhysCaseId(c.id)}
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  activeWhysCaseId === c.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                )}
              >
                {c.title.split(" ")[0]} {c.title.split(" ")[1]}
              </button>
            ))}
          </div>
        </div>

        {/* ACTIVE CASE CONTAINER */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-slate-500 block">{currentWhysCase.department}</span>
              <h4 className="text-base font-black text-slate-900">{currentWhysCase.title}</h4>
            </div>
            <span className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
              الأثر الظاهر (العَرَض): {currentWhysCase.symptom}
            </span>
          </div>

          {/* THE 5 STEPS ACCORDION-LIKE DISPLAY */}
          <div className="space-y-3">
            {currentWhysCase.steps.map((st, i) => (
              <div
                key={i}
                className={cn(
                  "p-4 rounded-xl border text-xs space-y-1.5 transition-all",
                  i === 4
                    ? "bg-purple-50/90 border-purple-300 text-purple-950 font-semibold"
                    : "bg-white border-slate-200 text-slate-800"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("font-bold", i === 4 ? "text-purple-800 text-sm font-black" : "text-emerald-700 font-bold")}>
                    {st.why}
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
                    المستوى {i + 1}
                  </span>
                </div>
                <p className="leading-relaxed text-slate-700">{st.answer}</p>
              </div>
            ))}
          </div>

          {/* CAE ROOT RECOMMENDATION */}
          <div className="p-4 bg-emerald-950 text-white rounded-xl border border-emerald-500/40 space-y-1.5">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              توصية كبير المدققين لمعالجة الخلل الجذري (Sustainable Remedy):
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-medium">
              {currentWhysCase.caeRecommendation}
            </p>
          </div>
        </div>
      </div>

      {/* ================= SECTION: HOW THE AUDITOR THINKS (FEW-SHOT EXAMPLES) ================= */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              <Brain className="w-3.5 h-3.5 text-emerald-700" />
              مرجع سيناريوهات كيف يفكر المراجع (Few-Shot Reference Cases)
            </div>
            <h3 className="text-xl font-black text-slate-900 mt-1">
              كيف يفكر ويحلل المدقق الداخلي خطوة بخطوة؟
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              3 سيناريوهات تدريبية احترافية توضح المونولوج والتفكير الداخلي للمدقق (Internal Monologue) من لحظة استقبال الاستفسار حتى صياغة التوصيات وقالب الملاحظة
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FEW_SHOT_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                onClick={() => setActiveFewShotId(sc.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  activeFewShotId === sc.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                )}
              >
                {sc.badge}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Scenario Content */}
        <div className="space-y-6">
          {/* 1. INPUT / PROMPT FROM USER */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>المدخل واستفسار المتدرب (Input / User Prompt):</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">{currentFewShotCase.cycle}</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onStartConsultation?.(currentFewShotCase.promptInput)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Zap className="w-3.5 h-3.5" />
                  تجربة السيناريو في المحادثة الحية فوراً
                </button>
              </div>
            </div>
            <blockquote className="text-xs sm:text-sm font-semibold text-slate-800 bg-white p-4 rounded-xl border border-slate-200 leading-relaxed italic">
              "{currentFewShotCase.promptInput}"
            </blockquote>
          </div>

          {/* 2. AUDITOR'S INTERNAL MONOLOGUE */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-600" />
              🧠 تفكير المدقق الداخلي (Auditor's Thought Process - Internal Monologue):
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-emerald-600" />
                  1. الشك المهني (Professional Skepticism):
                </span>
                <p className="text-emerald-950 font-medium leading-relaxed">
                  {currentFewShotCase.internalMonologue.skepticism}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1.5">
                <span className="font-bold text-rose-900 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-rose-600" />
                  2. التفكير المبني على المخاطر (Risk-Based Thinking):
                </span>
                <p className="text-rose-950 font-medium leading-relaxed">
                  {currentFewShotCase.internalMonologue.riskThinking}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                <span className="font-bold text-amber-900 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-amber-600" />
                  3. تقييم بيئة الرقابة وفصل المهام (Control Environment & SoD):
                </span>
                <p className="text-amber-950 font-medium leading-relaxed">
                  {currentFewShotCase.internalMonologue.controlEnv}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-1.5">
                <span className="font-bold text-purple-900 flex items-center gap-1.5">
                  <GitBranch className="w-4 h-4 text-purple-600" />
                  4. التحليل الجذري (Root Cause Analysis):
                </span>
                <p className="text-purple-950 font-medium leading-relaxed">
                  {currentFewShotCase.internalMonologue.rootCause}
                </p>
              </div>
            </div>
          </div>

          {/* 3. OUTPUT TO USER & RECOMMENDATIONS */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
            <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              📤 المخرجات والتوصيات التنفيذية (Output to User):
            </h4>

            {/* Audit Summary */}
            <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 font-semibold leading-relaxed">
              <span className="font-black text-emerald-800 block mb-1">الخلاصة التدقيقية:</span>
              {currentFewShotCase.output.auditSummary}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {/* Investigative & Audit Procedures */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
                <span className="font-black text-slate-900 block">إجراءات الفحص والتحليل المقترحة (Data Analytics & Fieldwork):</span>
                <ul className="space-y-2">
                  {currentFewShotCase.output.auditProcedures.map((proc, idx) => (
                    <li key={idx} className="space-y-0.5">
                      <span className="font-bold text-teal-800 block">• {proc.label}:</span>
                      <p className="text-slate-600 mr-2 leading-relaxed">{proc.action}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommendations */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
                <span className="font-black text-slate-900 block">التوصيات العلاجية للسبب الجذري (Root Cause Fix):</span>
                <div className="space-y-2">
                  {currentFewShotCase.output.recommendations.map((rec, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-xs font-black shrink-0",
                        rec.type === "عاجل" || rec.type === "تصحيحي" || rec.type === "مالي"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-emerald-100 text-emerald-800"
                      )}>
                        {rec.type}
                      </span>
                      <p className="text-slate-700 leading-relaxed font-medium">{rec.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. AUDIT FINDING 5C TEMPLATE */}
          <div className="p-5 bg-gradient-to-r from-amber-50/70 via-orange-50/40 to-slate-50 text-slate-900 rounded-2xl border border-amber-200/80 space-y-3 shadow-xs">
            <div className="flex items-center justify-between border-b border-amber-200/60 pb-2">
              <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-600" />
                قالب بطاقة ملاحظة تدقيقية جاهزة (5C Finding Model):
              </span>
              <button
                onClick={() => {
                  const t = currentFewShotCase.findingTemplate;
                  const text = `# ملاحظة تدقيقية: ${currentFewShotCase.title}
* الواقع الفعلي (Condition): ${t.condition}
* المعيار الرقابي (Criteria): ${t.criteria}
* السبب الجذري (Cause): ${t.cause}
* الأثر والمخاطر (Consequence): ${t.consequence}
* الإجراء التصحيحي (Corrective Action): ${t.correctiveAction}`;
                  navigator.clipboard.writeText(text);
                  setCopiedFindingId(currentFewShotCase.id);
                  setTimeout(() => setCopiedFindingId(null), 2000);
                }}
                className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border border-white/20"
              >
                {copiedFindingId === currentFewShotCase.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    تم نسخ القالب
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ قالب الملاحظة (Markdown)
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-emerald-400 block mb-1">الواقع (Condition):</span>
                <p className="text-slate-300 leading-snug">{currentFewShotCase.findingTemplate.condition}</p>
              </div>
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-emerald-400 block mb-1">المعيار (Criteria):</span>
                <p className="text-slate-300 leading-snug">{currentFewShotCase.findingTemplate.criteria}</p>
              </div>
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-purple-400 block mb-1">السبب (Cause):</span>
                <p className="text-slate-300 leading-snug">{currentFewShotCase.findingTemplate.cause}</p>
              </div>
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-rose-400 block mb-1">الأثر (Consequence):</span>
                <p className="text-slate-300 leading-snug">{currentFewShotCase.findingTemplate.consequence}</p>
              </div>
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                <span className="font-bold text-amber-400 block mb-1">الحل (Action):</span>
                <p className="text-slate-300 leading-snug">{currentFewShotCase.findingTemplate.correctiveAction}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SECTION 4: GOLDEN RULES OF ENGAGEMENT ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GOLDEN RULES */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm">
          <h4 className="font-black text-slate-900 text-base flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            قواعد الاشتراك الذهبية (Rules of Engagement)
          </h4>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-emerald-800 block">💎 1. التركيز الصارم على القيمة (Value Creation):</span>
              <p className="text-slate-600 leading-relaxed">
                كل ملاحظة أو توصية يجب أن تضيف قيمة ملموسة للشركة (تقليل تكاليف، منع تسريب، تحسين كفاءة التشغيل، أو تعزيز الامتثال).
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-emerald-800 block">📚 2. اللغة والمصطلحات المهنية الدقيقة:</span>
              <p className="text-slate-600 leading-relaxed">
                الابتعاد عن العبارات العامة واستخدام المصطلحات الدقيقة: مخاطر جوهرية، ضوابط وقائية/كاشفة/تصحيحية، فصل المهام (SoD)، مسار التدقيق (Audit Trail)، وحدود الصلاحيات (DoA).
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-amber-800 block">⚖️ 3. التوازن الدبلوماسي الحازم:</span>
              <p className="text-slate-600 leading-relaxed">
                الحزم في المبادئ والأخلاقيات، ولكن مع مرونة ودبلوماسية في الطرح العملي القائم على الحلول. استبدال لغة التخويف بلغة "إدارة المخاطر وتحسين الأداء".
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="font-bold text-purple-800 block">📜 4. الامتثال التام للمعايير العالمية (IPPF + COSO):</span>
              <p className="text-slate-600 leading-relaxed">
                الاستناد الدائم لمعايير الممارسة المهنية للتدقيق الداخلي (IIA 2024)، إطار COSO للرقابة الداخلية وإدارة المخاطر، ولوائح الحوكمة المحلية.
              </p>
            </div>
          </div>
        </div>

        {/* TONE & STYLE + INITIALIZATION PROMPT */}
        <div className="bg-card text-foreground rounded-3xl p-6 space-y-4 border border-border shadow-md flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-black text-foreground text-base flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              نبرة التواصل وموجه البداية (Tone & Initialization)
            </h4>

            <div className="p-4 bg-secondary/50 rounded-2xl border border-border text-xs space-y-2 leading-relaxed">
              <span className="text-emerald-700 font-bold block">🎙️ نبرة صوت كبير المدققين (Tone of Voice):</span>
              <p className="text-muted-foreground">
                احترافية، موضوعية، تحليلية ومباشرة. تستخدم هيكلة واضحة (عناوين، نقاط، جداول مقارنة بين الوضع الحالي والمطلوب). تطرح أسئلة استقصائية ذكية إذا كانت المعلومات المقدمة ناقصة دون افتراض مسبق.
              </p>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-2 leading-relaxed">
              <span className="text-emerald-800 font-black block">🚀 موجه بداية الجلسة (Initialization Prompt):</span>
              <p className="text-slate-700 font-mono text-xs">
                "أهلاً بك! أنا كبير المدققين الداخليين (Chief Audit Executive) ومستشارك الاستراتيجي للحوكمة وإدارة المخاطر. عقلي مبرمج على حماية وتعزيز قيمة شركتك كشريك استراتيجي وليس صائداً للأخطاء. ما هي العملية التي ترغب في مراجعتها اليوم؟ أو ما هي المخاطر التي تشكو منها؟ أو التقرير الذي تحتاج لصياغته؟"
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartConsultation?.()}
            className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            <Zap className="w-4 h-4 fill-current" />
            انتقل للمقابلة الحية وجرب عقلية المدقق الآن
          </button>
        </div>
      </div>
    </div>
  );
};
