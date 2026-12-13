// src/components/internal-audit/Stage10RootCauseAnalysisView.tsx
// Stage 10: "تحليل النتائج والأسباب الجذرية"
// (Root Cause Analysis - RCA, 5 Whys, Fishbone / Ishikawa, 5 C's Findings & Advanced Systemic Modeling)
// Crafted by a 30-year veteran Internal Audit Director & Quality Specialist.
// Covers all 9 foundational topics:
// 1. تحليل الانحرافات والمخالفات (Deviation & Non-Compliance Analysis)
// 2. تحديد الحالة والمعيار (Condition vs. Criteria in Audit Findings)
// 3. تحديد السبب الجذري (Root Cause Analysis - RCA)
// 4. استخدام أسلوب 5 Whys (The 5 Whys Technique in Internal Audit)
// 5. تحليل عظمة السمكة (Ishikawa / Fishbone Diagram)
// 6. تحديد الأثر المالي والتشغيلي (Financial & Operational Impact / Consequence)
// 7. تقييم مدى تكرار المشكلة (Recurrence & Pattern Analysis)
// 8. التمييز بين العرض والسبب الحقيقي (Symptom vs. Underlying Root Cause)
// 9. تحديد فرص التحسين (Value-Add Improvement Opportunities & Corrective Actions)
// Plus Advanced Level Switch (مفتاح المستوى المتقدم ⚡) with 4 specialist tracks:
// TapRooT & Bow-Tie, Pareto 80/20 RCA, System Dynamics, Human Error Categorization (Swiss Cheese Model).

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  GitCommit,
  GitBranch,
  Split,
  Layers,
  Search,
  Scale,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Copy,
  Check,
  Sliders,
  Users,
  Building2,
  Clock,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Download,
  Flame,
  Zap,
  Target,
  Maximize2,
  Network,
  Activity,
  Lightbulb,
  Workflow,
  Crosshair,
  Compass,
  FileSpreadsheet
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";

interface Stage10RootCauseAnalysisViewProps {
  stageContent: StagePedagogicalContent;
  progressRecord: StageProgressRecord;
  onUpdateProgress: (updated: StageProgressRecord) => void;
  nextStageTitle?: string;
  onNavigateStage: (stageNum: number, defaultSubTab?: string) => void;
  onOpenAiMentor?: () => void;
  completedItems?: Record<string, boolean>;
  onMarkCompleted?: (key: string, label: string) => void;
  handlePrintFullStageDossier?: () => void;
  existingReview?: any;
  setIsRatingModalOpen: (open: boolean) => void;
  renderDeepDiveContent?: React.ReactNode;
}

export default function Stage10RootCauseAnalysisView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle: _nextStageTitle,
  onNavigateStage,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview: _existingReview,
  setIsRatingModalOpen: _setIsRatingModalOpen,
  renderDeepDiveContent: _renderDeepDiveContent
}: Stage10RootCauseAnalysisViewProps) {
  // Micro-Challenge State (Warehouse Missing Signatures: Symptom vs Root Cause)
  const [selectedChallengeAnswer, setSelectedChallengeAnswer] = useState<number | null>(null);
  const [hasSubmittedChallenge, setHasSubmittedChallenge] = useState<boolean>(false);


  // Active topic filter tab in the 9 foundational topics
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: "مفتاح المستوى المتقدم" (Advanced Level Switch)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);
  const [activeAdvancedTab, setActiveAdvancedTab] = useState<string>("all");

  // Interactive Lab State:
  const [labMode, setLabMode] = useState<"fishbone" | "five_whys" | "recurrence_matrix">("fishbone");

  // 1. Fishbone Selected Bone Category
  const [selectedFishboneBone, setSelectedFishboneBone] = useState<"people" | "process" | "systems" | "policy">("process");

  // 2. 5-Whys Active Step Level (1 to 5)
  const [fiveWhysStep, setFiveWhysStep] = useState<number>(1);

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage10-topics-navigation");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.info("تمت العودة للمسار التدريبي الأساسي لتحليل الأسباب الجذرية ✓");
  };

  // Fishbone Data Categories
  const fishboneCategories = {
    people: {
      title: "عنصر الأفراد والكفاءات | People & Competence",
      color: "border-sky-500/40 bg-sky-500/5 text-sky-700 dark:text-sky-300",
      causes: [
        "ضعف التدريب التأسيسي للمهندسين على شروط الدفع التعاقدية.",
        "ارتفاع معدل دوران الموظفين في قسم مراجعة الفواتير.",
        "غياب الوعي بالأركان القانونية لمستندات الاستلام المالي."
      ],
      symptom: "تأخر مهندسي الموقع في اعتماد مستخلصات المقاولين.",
      rootCauseTakeaway: "السبب الجذري ليس 'إهمال الموظف'، بل غياب دليل تدريبي إلزامي واختبار كفاءة قبل تفويضهم بالاعتماد."
    },
    process: {
      title: "عنصر الإجراءات والعمليات | Process & Workflow",
      color: "border-amber-500/40 bg-amber-500/5 text-amber-700 dark:text-amber-300",
      causes: [
        "تعدد دوائر التوقيع الورقية (7 توقيعات متتالية دون قيمة مضافة).",
        "تضارب المسارات الإجرائية بين إدارة المشاريع والإدارة المالية.",
        "عدم وجود مسار سريع (Fast-Track) للفواتير الروتينية المتكررة."
      ],
      symptom: "تراكم الفواتير غير المعتمدة لأكثر من 45 يوماً في الأدراج.",
      rootCauseTakeaway: "السبب الجذري هو 'بيروقراطية وتكرار التواقيع الرقابية' التي تعطل السداد دون رفع فاعلية الضوابط."
    },
    systems: {
      title: "عنصر الأنظمة والتكنولوجيا | Systems & Technology",
      color: "border-indigo-500/40 bg-indigo-500/5 text-indigo-700 dark:text-indigo-300",
      causes: [
        "عدم تكامل نظام إدارة المشاريع مع نظام الـ ERP المحاسبي (انعزال الأنظمة).",
        "غياب ميزة التنبيهات الآلية قبل استحقاق المدد الزمنية للغرامات.",
        "إدخال البيانات يدوياً مرتين مما يولد أخطاء في أرقام الحسابات."
      ],
      symptom: "سداد مكرر لفاتورة صيانة أو تأخر إشعار الإدارة المالية بتسليم الأعمال.",
      rootCauseTakeaway: "السبب الجذري هو فجوة الربط البرمجي (API Gap) والاعتماد على إدخال البيانات يدوياً."
    },
    policy: {
      title: "عنصر السياسات والحوكمة | Policy & Governance",
      color: "border-emerald-500/40 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300",
      causes: [
        "عدم تحديث مصفوفة الصلاحيات (DOA) منذ 4 سنوات لمواكبة التضخم.",
        "غياب اتفاقية مستوى خدمة محددة (SLA) ملزمة للأطراف الداخلية.",
        "ضعف توجه القيادة العليا (Tone at the Top) في محاسبة المتأخرين عن السداد."
      ],
      symptom: "تحميل الشركة غرامات تأخير تعاقدية بقيمة 2.8 مليون ريال.",
      rootCauseTakeaway: "السبب الجذري هو غياب سياسة حوكمة تضع أوقاتاً إلزامية ملزمة لكل مدير، وتحدد آلية تصعيد واضحة."
    }
  };

  // 5 Whys Chain Data
  const fiveWhysChain = [
    {
      level: 1,
      whyQuestion: "لماذا تم سداد فاتورة صيانة بمبلغ 120,000 ريال للمرة الثانية بالخطأ؟",
      answer: "لأن محاسب الحسابات الدائنة اعتمد سند الصرف دون أن يلاحظ وجود صرف سابق لنفس العملية.",
      note: "هذا يمثل 'الحالة السطحية' (Symptom / The Error Event). التوقف هنا ينتج توصية فاشلة مثل: 'نوصي المحاسب بالانتباه'."
    },
    {
      level: 2,
      whyQuestion: "لماذا لم يلاحظ المحاسب سداد الفاتورة سابقاً بنظام الـ ERP؟",
      answer: "لأن الفاتورة الأولى سُجلت برقم مختلف قليلاً (مع إضافة نقطة وفراغ)، فقبلها النظام كمعاملة جديدة.",
      note: "هذا يكشف ثغرة في 'بيئة الإدخال' (Input Field Vulnerability)."
    },
    {
      level: 3,
      whyQuestion: "لماذا يقبل نظام الـ ERP إدخال نفس الفاتورة مع وجود مسافات أو رموز مختلفة؟",
      answer: "لأن النظام يطابق رقم الفاتورة النصي فقط، ولا يطابق الرقم الضريبي للمورد وتاريخ العملية والمبلغ معاً.",
      note: "هذا يكشف خللاً في 'تصميم الضابط الرقابي الآلي' (Automated Control Design Defect)."
    },
    {
      level: 4,
      whyQuestion: "لماذا لم يتم تفعيل خاصية المطابقة الثلاثية الذكية (Smart Duplicate Check) في النظام؟",
      answer: "لأن إدارة تقنية المعلومات لم تقم بتهيئة وتحديث ضوابط الرقابة في الـ ERP بعد ترقية النظام الأخيرة.",
      note: "هذا يكشف إخفاقاً في 'حوكمة التغييرات التقنية' (Change Management Failure)."
    },
    {
      level: 5,
      whyQuestion: "لماذا لم تطلب الإدارة المالية تفعيل هذه الضوابط أثناء اختبارات قبول المستخدم (UAT)؟",
      answer: "لغياب مصفوفة المخاطر والرقابة (RCM) المعتمدة أثناء مشاريع ترقية الأنظمة، وعدم إشراك قطاع الرقابة في لجان الترقية.",
      note: "هذا هو 'السبب الجذري الحقيقي' (True Root Cause)! التوصية هنا هي إلزامية مشاركة المراجعة في UAT واعتماد ضوابط الفحص المزدوج."
    }
  ];

  // The 9 Core Foundational Topics Data
  const coreTopics = [
    {
      id: "topic-1-deviations-analysis",
      number: 1,
      title: "تحليل الانحرافات والمخالفات الرقابية | Deviation & Non-Compliance Analysis",
      englishTitle: "Deviation & Non-Compliance Analysis",
      icon: Split,
      badge: "تحليل الانحراف • فحص الأنماط",
      summary: "فهم الفارق بين الخطأ الإجرائي المعزول والانحراف المنهجي المتجذر في بيئة العمل.",
      methodology: [
        "الانحراف المعزول (Isolated Incident): خطأ بشري نادر الحدوث ناجم عن ضغط استثنائي أو زلة عابرة لا تعكس خللاً في النظام.",
        "الانحراف المتجذر (Systemic Deviation): مخالفة متكررة في أكثر من فرع أو قسم تشير إلى فشل في تصميم الضابط الرقابي نفسه.",
        "التصنيف الثلاثي للانحرافات: انحرافات امتثال نظامية، انحرافات مالية ومحاسبية، وانحرافات تشغيلية في جودة ومعدلات الأداء."
      ],
      practicalExample: "في فحص 12 فرعاً لبنك، تبيّن عدم استيفاء توقيع العميل على نموذج اعرف عميلك (KYC) في فرع واحد بنسبة 1% (معزول)، بينما تبيّن في 9 فروع عدم حفظ صورة الهوية بنسبة 45%؛ هنا الانتقال من ملاحظة فرع إلى خلل منهجي في نظام الأرشفة الآلي.",
      commonPitfall: "معاملة الانحرافات المتجذرة كأنها أخطاء فردية وتوجيه لفت نظر للموظفين بدلاً من إعادة هندسة الإجراء الشامل.",
      expertAdvice: "إذا أخطأ موظف واحد، فقد تكون المشكلة في الموظف؛ أما إذا أخطأ عشرة موظفين في نفس الإجراء، فالمشكلة حتماً في تصميم النظام! لا تلم الأفراد إذا كان النظام يدفعهم للخطأ."
    },
    {
      id: "topic-2-condition-criteria",
      number: 2,
      title: "تحديد الحالة والمعيار (Condition vs. Criteria)",
      englishTitle: "Condition vs. Criteria in Audit Findings",
      icon: Scale,
      badge: "المعيار والحالة • الركنان الأساسيان",
      summary: "بناء الأساس الموضوعي للنتيجة الرقابية: ما هو المطبق فعلياً (الحالة) مقارنة بما يجب أن يكون (المعيار).",
      methodology: [
        "المعيار الرقابي (Criteria): المرجع المهني الملزم: نص المادة في اللائحة، السياسة المعتمدة، القرار الإداري، أو معيار المحاسبة والمراجعة.",
        "الحالة الواقعية (Condition): الواقع الميداني الفعلي المثبت بالأدلة الثبوتية: الأرقام، التواريخ، المستندات المفحوصة، ونسب العينات.",
        "فجوة الانحراف (The Gap): الفارق المحسوب بدقة بين المعيار والحالة، وهو الذي يبرر استحقاق الملاحظة وتدخل المراجعة."
      ],
      practicalExample: "المعيار: تنص المادة 14 من لائحة المشتريات على إرفاق 3 عروض أسعار للمشتريات التي تتجاوز 20,000 ريال. الحالة: أظهر فحص 30 أمر شراء تتجاوز قيمتها 500,000 ريال اقتصار الإدارة على عرض وحيد دون مسوغ معتمد. الفجوة: خرق بنسبة 100% لمتطلب العروض التنافسية.",
      commonPitfall: "صياغة الحالة بعبارات إنشائية فضفاضة (مثل: 'لوحظ ضعف في الفواتير') دون ذكر رقم المادة المعيارية وتحديد الأرقام والنسب بدقة.",
      expertAdvice: "المعيار هو مسطرتك، والحالة هي ما قسته بالمسطرة. بدون معيار ملزم ومكتوب، تظل ملاحظتك مجرد وجهة نظر شخصية يمكن للإدارة دحضها بكلمة واحدة."
    },
    {
      id: "topic-3-root-cause-rca",
      number: 3,
      title: "تحديد السبب الجذري (Root Cause Analysis)",
      englishTitle: "Root Cause Identification (RCA Methodology)",
      icon: Target,
      badge: "السبب الجذري • جوهر القيمة",
      summary: "الإجابة العميقة عن سؤال 'لماذا حدث الخلل؟' لمنع تكراره واستئصاله من جذوره المؤسسية.",
      methodology: [
        "تعريف السبب الجذري: الخلل الهيكلي أو الإجرائي أو السلوكي الكامن الذي لو أُصلح لامتنع حدوث الخطأ نهائياً.",
        "المستويات الثلاثة للأسباب: (1) السبب المباشر/المادي (Direct Cause)، (2) السبب الوسيط/التشغيلي (Contributing Cause)، و(3) السبب الجذري المؤسسي (Root Cause).",
        "اختبار التحقق من الجذر (The Acid Test): إذا أزلنا هذا السبب، هل يمكن للخلل أن يتكرر؟ إذا كان الجواب 'نعم'، فأنت ما زلت في مستوى الأعراض!"
      ],
      practicalExample: "الحدث: غرامة جمركية بـ 300 ألف ريال لتأخر فسح شحنة. السبب المباشر: تأخر تسليم بوليصة الشحن. السبب الجذري: غياب الربط الإلكتروني بين منصة 'فسح' ونظام ERP بالشركة، وعدم وجود تنبيه آلي للمخلص الجمركي قبل موعد رسو السفينة.",
      commonPitfall: "التوقف عند الموظف المسؤول واعتباره سبباً جذرياً؛ فالأفراد يتغيرون، وإذا بقي النظام كما هو فسيعيد الموظف الجديد ارتكاب نفس الخطأ.",
      expertAdvice: "التوصية التي لا تعالج السبب الجذري هي شهادة ضمان بتكرار الخطأ! اجعل هدفك دائماً معالجة التربة التي أنبتت الخطأ لا قطف الأوراق الصفراء فقط."
    },
    {
      id: "topic-4-five-whys",
      number: 4,
      title: "استخدام أسلوب الـ 5 Whys في المراجعة",
      englishTitle: "The 5 Whys Technique in Internal Audit",
      icon: GitBranch,
      badge: "أسلوب الأسئلة الخمسة (5 Whys)",
      summary: "أداة التساؤل التتابعي المتسلسل للغوص خمس طبقات تحت سطح المشكلة للوصول إلى منبعها الأصلي.",
      methodology: [
        "مبدأ الأداة: طرح سؤال 'لماذا؟' على كل إجابة يتم الوصول إليها حتى يتوقف السرد عند سياسة أو نظام أو تصميم رقابي.",
        "قواعد التطبيق المهني: تجنب القفز للاستنتاجات المسبقة، والاعتماد على الأدلة والوقائع المثبتة في كل إجابة وليس التخمينات.",
        "نقطة التوقف الصحيحة: يتوقف التساؤل عندما تصبح الإجابة تشير إلى ضابط وقائي أو سياسة حوكمة يمكن للإدارة العليا تغييرها وتعديلها."
      ],
      practicalExample: "لماذا يوجد عجز بالمخزون؟ -> لأن المواد تخرج دون إذن. لماذا؟ -> لأن أمين المستودع مشغول بالتسليم. لماذا؟ -> لعدم وجود مساعد له. لماذا؟ -> لعدم اعتماد خطة القوى العاملة. لماذا؟ -> لغياب دراسة تحليل أعباء العمل وربطها بحجم التوريدات.",
      commonPitfall: "التوقف عند 'لماذا' الثانية أو الثالثة والاكتفاء بإلقاء اللوم على ضغط العمل أو نقص الموظفين دون الوصول للخلل التخطيطي.",
      expertAdvice: "لا تتعجل في إنهاء السلسلة؛ السحر الحقيقي لأسلوب 5 Whys يحدث غالباً في السؤاليْن الرابع والخامس حيث تظهر عيوب السياسات وقرارات القيادة العليا."
    },
    {
      id: "topic-5-fishbone-diagram",
      number: 5,
      title: "تحليل عظمة السمكة (Ishikawa / Fishbone)",
      englishTitle: "Ishikawa Fishbone Diagram (Cause & Effect)",
      icon: GitCommit,
      badge: "مخطط إيشيكاوا • 4Ms / 4Ps",
      summary: "التشريح البصري الشامل لكافة الأبعاد المحتملة للمشكلة: السياسات، الإجراءات، الأنظمة، والأفراد.",
      methodology: [
        "هيكل المخطط: رأس السمكة يمثل (المشكلة/الانحراف الرقابي)، والعمود الفقري يتفرع إلى عظام رئيسية تمثل بيئات العمل.",
        "أبعاد الفحص الأربعة (4 Ps للمراجعة الإدارية): السياسات (Policies)، الإجراءات (Procedures)، الأفراد (People)، والنظم والتكنولوجيا (Plant/Systems).",
        "تكامل السمكة مع 5 Whys: بعد توزيع الأسباب المحتملة على العظام، يُطبق أسلوب 5 Whys داخل كل عظمة للوصول للأصل."
      ],
      practicalExample: "في دراسة مشكلة 'ارتفاع الديون المعدومة بـ 15 مليون ريال': فرع الأفراد (عمولات التحصيل غير مرتبطة بجودة الائتمان)، فرع السياسات (سقف الائتمان لا يُحدث سنوياً)، فرع النظم (النظام يسمح بالبيع للعميل المتعثر دون حظر آلي).",
      commonPitfall: "التركيز على عظمة واحدة (مثل الأفراد) وإهمال بقية العظام كالنظم والسياسات؛ فالأخطاء نادراً ما تنشأ من سبب أحادي معزول.",
      expertAdvice: "مخطط عظمة السمكة هو طاولة التشريح الجنائي لعمليات شركتك؛ إذا وزعت الفحص على كافة الأبعاد فستفهم التشابك العضوي الذي سمح بحدوث الانهيار الرقابي."
    },
    {
      id: "topic-6-impact-consequence",
      number: 6,
      title: "تحديد الأثر المالي والتشغيلي (Consequence)",
      englishTitle: "Impact Quantification: Financial & Strategic",
      icon: Activity,
      badge: "حساب الأثر • لغة المال والأعمال",
      summary: "ترجمة الملاحظة الرقابية إلى لغة الأثر المالي والمخاطر الاستراتيجية التي تجبر القيادة على التحرك الفوري.",
      methodology: [
        "الأثر المالي المباشر (Direct Financial Impact): الخسائر النقدية، المبالغ المهدرة، الغرامات المدفوعة، والمستحقات المفقودة.",
        "الأثر التشغيلي والاستراتيجي: تعطل سلاسل الإمداد، فقدان العملاء، تراجع الحصة السوقية، ومخاطر السمعة وتصنيف الائتمان.",
        "الأثر الكامن والمستقبلي (Potential Exposure): حساب القيمة المعرضة للخطر (Value at Risk) حال استمرار الثغرة لمدة 12 شهراً إضافية."
      ],
      practicalExample: "بدلاً من القول: 'يوجد تأخير في استلام البضائع'، يصيغ المراجع الأثر: 'تسبب تأخر فحص الشحنات في تلف بضائع بقيمة 1.2 مليون ريال، وتحميل الشركة رسوم أرضيات بالميناء بلغت 450 ألف ريال، وتأخر تشغيل 3 مصانع لمدة 10 أيام'.",
      commonPitfall: "إغفال حساب الأثر المالي والاكتفاء بعبارات عامة (مثل: 'مما قد يؤثر سلباً على الشركة')، مما يدفع الإدارة لإهمال الملاحظة وتأجيل علاجها.",
      expertAdvice: "الإدارة العليا لا تتحمس للسياسات النظرية؛ كلمهم بلغة الريال والأثر التشغيلي. الرقم الدقيق في خانة 'الأثر' هو المحرك الأساسي لاعتماد التوصيات والموازنات."
    },
    {
      id: "topic-7-recurrence-patterns",
      number: 7,
      title: "تقييم مدى تكرار المشكلة (Recurrence & Patterns)",
      englishTitle: "Recurrence & Systemic Pattern Analysis",
      icon: Workflow,
      badge: "تحليل التقادم • الأخطاء المتكررة",
      summary: "تتبع السجل التاريخي للملاحظات وتحديد مدى تجذر الخلل وفشل خطط المعالجة السابقة (CAP Failure).",
      methodology: [
        "تحليل التكرار التاريخي: مقارنة نتائج الفحص الحالي بتقارير المراجعة الداخلية والخارجية الصادرة خلال آخر 3 سنوات.",
        "تشخيص أسباب تكرار الملاحظة: هل فشلت الإدارة في التطبيق؟ أم أن التوصية السابقة كانت سطحية عالجت العرض وتركت الجذر؟",
        "تصنيف شدة الملاحظة (Finding Severity): رفع تصنيف الملاحظة المتكررة من 'متوسطة' إلى 'عالية الخطورة' لكونها تعكس تهاوناً في الحوكمة وثقافة الامتثال."
      ],
      practicalExample: "تكرار ملاحظة 'عدم مطابقة أرصدة العهد النقدية' في 4 تقارير متتالية رغم تعهد الإدارة بالإغلاق؛ أثبت الفحص أن السبب هو أن التوصية السابقة كانت تطلب 'إعادة المطابقة'، بدلاً من 'إلغاء العهد النقدية والتحول للبطاقات الائتمانية للشركات'.",
      commonPitfall: "إعادة نسخ نفس التوصية السابقة الفاشلة دون تحليل سبب فشل الإدارة في الالتزام بها طوال الدورات الماضية.",
      expertAdvice: "الملاحظة المتكررة ليست مجرد خطأ تشغيلي، بل هي مؤشر صريح على ضعف توجه القيادة العليا وثقافة الشركة. إذا تكررت الملاحظة 3 مرات، فالعلاج ليس توصية جديدة، بل تصعيد مباشر للجنة المراجعة."
    },
    {
      id: "topic-8-symptom-vs-cause",
      number: 8,
      title: "التمييز بين العرض والسبب الحقيقي",
      englishTitle: "Symptom vs. Underlying Root Cause",
      icon: Crosshair,
      badge: "الأعراض والأمراض • التشخيص الدقيق",
      summary: "إتقان البوصلة التشخيصية للتفرقة القاطعة بين المظهر الخارجي للمشكلة والمرض الكامن في النظام.",
      methodology: [
        "العَرَض (Symptom): هو النتيجة المرئية التي نراها ونلمسها (مثل: تراكم الفواتير، نقص النقدية، تكرار الأخطاء، أو غضب العملاء).",
        "السبب الجذري (Root Cause): هو الآلية أو الثغرة غير المرئية التي سمحت بولادة هذا العرض واستمراره.",
        "عواقب علاج الأعراض: إهدار موارد الشركة في حلول ترقيعية مؤقتة سرعان ما تنهار وتعود المشكلة للظهور مجدداً بصورة أشد شراسة."
      ],
      practicalExample: "العَرَض: ارتفاع معدل استقالات محاسبي الفروع بنسبة 40%. العلاج السطحي للأعراض: رفع الرواتب بنسبة 10%. السبب الجذري الحقيقي: احتكار مدير المنطقة لكافة الصلاحيات واستخدامه أسلوب الإدارة التفصيلية المتعسفة والعمل الإضافي غير المعوض.",
      commonPitfall: "الخلط الدائم بين العرض والسبب؛ فكثير من المراجعين يعتبرون 'نقص التوقيع' هو السبب، بينما نقص التوقيع هو الحالة والعرض الظاهري فقط!",
      expertAdvice: "مثلما يصف الطبيب الفاشل خافضاً للحرارة لمريض يعاني من التهاب رئوي حاد؛ المراجع الذي يوصي بـ 'ضرورة التوقيع والالتزام' يصف مسكناً لمرض عضال. عالج المرض تسقط الحرارة تلقائياً."
    },
    {
      id: "topic-9-improvement-opportunities",
      number: 9,
      title: "تحديد فرص التحسين (Improvement & SMART Actions)",
      englishTitle: "Value-Add Opportunities & SMART Corrective Actions",
      icon: Target,
      badge: "صناعة القيمة • التوصيات الذكية SMART",
      summary: "تحويل الملاحظات والنتائج إلى فرص تحسين استراتيجية تضيف قيمة ملموسة وتحقق وفورات للمنشأة.",
      methodology: [
        "معايير التوصية الرقابية الذكية (SMART Corrective Action): محددة (Specific)، قابلة للقياس (Measurable)، قابلة للتطبيق عملياً (Achievable)، واقعية وذات صلة (Relevant)، ومحددة بتاريخ استحقاق ملزم (Time-bound).",
        "التوصية الوقائية vs التوصية التصحيحية: التصحيحية تعالج العينة المفحوصة في الماضي، والوقائية تغلق الثغرة وتمنع تكرارها نهائياً في المستقبل.",
        "تحليل التكلفة مقابل العائد (Cost-Benefit Analysis): التأكد من أن تكلفة تطبيق التوصية لا تتجاوز قيمة الخطر المحتمل أو الوفورات المحققة."
      ],
      practicalExample: "بدلاً من التوصية بتوظيف 5 مراجعين إضافيين لمراجعة فواتير الشحن يدوياً (تكلفة 400 ألف ريال)، أوصى المراجع بالربط الآلي بين بوابات الشاحنات وميزان الشحن الإلكتروني بنظام ERP بتكلفة 40 ألف ريال لمرة واحدة، مما حقق وفراً سنوياً بـ 800 ألف ريال.",
      commonPitfall: "تقديم توصيات عامة فضفاضة (مثل: 'العمل على تحسين الرقابة') دون تحديد الإجراءات الدقيقة ومالك المهمة والجدول الزمني المعتمد.",
      expertAdvice: "التوصية هي مسك ختام عملك وبصمتك التي يتذكرها مجلس الإدارة. لا تكن مراجعاً ينثر الشكاوى ويغادر؛ كن شريكاً استراتيجياً يقدم حلولاً هندسية تحمي وتنمي ثروة المنشأة."
    }
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "ما هو الفارق الجوهري بين 'العَرَض' (Symptom) و'السبب الجذري' (Root Cause) في فحص المراجعة الداخلية؟",
      options: [
        "العرض يخص الإدارة المالية فقط، بينما السبب الجذري يخص إدارة المراجعة.",
        "العَرَض هو المظهر الخارجي أو الحدث المرئي للانحراف (مثل نقص التوقيع أو تكرار الصرف)، بينما السبب الجذري هو الخلل الهيكلي الكامن في السياسات أو النظم الذي سمح بحدوثه.",
        "السبب الجذري هو اسم الموظف الذي ارتكب الخطأ، والعرض هو قيمة الخسارة المالية.",
        "لا يوجد فارق وكلاهما يعبر عن نفس الواقعة الرقابية."
      ],
      correctAnswer: 1,
      explanation: "الأعراض هي المظاهر والنتائج السطحية للأخطاء؛ الاكتفاء بعلاجها يشبه إعطاء مسكن لمرض خطير. السبب الجذري هو الثغرة العميقة في النظام أو السياسة التي يجب استئصالها لمنع تكرار الخطأ."
    },
    {
      id: 2,
      question: "عند استخدام أسلوب الـ 5 Whys للوصول للسبب الجذري لمشكلة تأخر توريد المواد، متى يجب على المراجع التوقف عن التساؤل؟",
      options: [
        "بمجرد اعتراف أمين المستودع بأنه أهمل الاتصال بالمورد.",
        "عندما يصل إلى قرار أو سياسة أو تصميم رقابي تملكه الإدارة العليا ويمكن تعديله لمنع تكرار المشكلة جذرياً.",
        "دائماً عند السؤال الثالث بالضبط لأن المعايير تمنع طرح السؤال الرابع.",
        "عندما ترفض الإدارة التنفيذية تقديم إجابات إضافية."
      ],
      correctAnswer: 1,
      explanation: "الهدف من أسلوب 5 Whys ليس حصر عدد الأسئلة بخمسة بالضبط، بل الاستمرار في التساؤل حتى الوصول إلى خلل في الحوكمة أو السياسة أو الأنظمة يقع تحت سيطرة الإدارة العليا ويمكن علاجه."
    },
    {
      id: 3,
      question: "في نموذج الأركان الخمسة للملاحظة الرقابية (The 5 C's)، ماذا يمثل ركن 'المعيار' (Criteria)؟",
      options: [
        "المبلغ المالي الذي خسره القسم بسبب المخالفة.",
        "المرجع والمسند النظامي الملزم (نص اللائحة، السياسة، القانون، أو أفضل ممارسات الحوكمة) الذي يحدد 'ما يجب أن يكون'.",
        "اسم المشرف الذي قام باعتماد الملاحظة.",
        "الخطة التصحيحية المقترحة من الإدارة الخاضعة للفحص."
      ],
      correctAnswer: 1,
      explanation: "المعيار (Criteria) هو الأساس الشرعي والنظامي للملاحظة؛ وهو يحدد الوضع المثالي والواجب اتباعه بموجب اللوائح والسياسات المعتمدة، وبدونه تكون الملاحظة مجرد رأي شخصي."
    },
    {
      id: 4,
      question: "ما هو الخطر الأكبر المترتب على تكرار رصد نفس الملاحظة الرقابية في تقارير المراجعة لعدة سنوات متتالية دون إغلاق؟",
      options: [
        "أن مراجع الحسابات يضطر لإعادة طباعة أوراق العمل القديمة.",
        "تآكل ثقافة الامتثال وتوجه القيادة العليا، وتفاقم الأثر المالي المتراكم، وإشارة واضحة إلى أن التوصيات السابقة كانت سطحية تعالج الأعراض فقط.",
        "حرمان المراجع الداخلي من أخذ إجازته السنوية.",
        "إلغاء المعايير الدولية للتدقيق في تلك المنشأة."
      ],
      correctAnswer: 1,
      explanation: "الملاحظات المزمنة المتكررة تدل على فشل علاجي هيكلي؛ إما لضعف التوصيات وسطحيتها، أو لتقاعس الإدارة التنفيذية وتهاون توجه القيادة العليا، مما يستوجب التصعيد المباشر للجنة المراجعة."
    },
    {
      id: 5,
      question: "أي من التوصيات التالية تعتبر توصية رقابية ذكية ومستدامة (SMART Corrective Action) لعلاج مشكلة صرف مستحقات دون تدقيق؟",
      options: [
        "نوصي المحاسبين بضرورة الانتباه والحرص الشديد أثناء مراجعة الفواتير مستقبلاً.",
        "برمجة ضابط مانع آلي بنظام ERP يمنع إنشاء أمر الصرف ما لم تكن وثائق الإنجاز مرفوعة ومعتمدة، مع وضع اتفاقية SLA بـ 5 أيام واعتماد الدليل المحدث بنهاية الشهر.",
        "العمل على بذل العناية المهنية الممكنة وتفادي التأخير قدر المستطاع.",
        "تحويل كافة موظفي الحسابات للتحقيق الإداري دون تعديل الأنظمة."
      ],
      correctAnswer: 1,
      explanation: "التوصية الذكية تكون محددة، قابلة للقياس، قابلة للتطبيق، مرتبطة بالسبب الجذري، ومحددة بجدول زمني ومسؤول تنفيذي، مع الاعتماد على الضوابط الآلية في الأنظمة بدلاً من مجرد النوايا البشرية."
    }
  ];

  const handleSelectQuiz = (qId: number, optIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const handleGradeQuiz = () => {
    if (Object.keys(quizAnswers).length < quizQuestions.length) {
      toast.warning("يرجى الإجابة على كافة الأسئلة الـ 5 قبل التحكيم النهائي.");
      return;
    }
    setQuizSubmitted(true);
    let correctCount = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswer) correctCount++;
    });

    if (correctCount >= 4) {
      toast.success(`ممتاز! حققت ${correctCount} من ${quizQuestions.length}. أتقنت مهارات تحليل النتائج والأسباب الجذرية بنجاح.`);
      onMarkCompleted?.("stage_10_quiz", "اختبار المرحلة 10: تحليل النتائج والأسباب الجذرية");
      onUpdateProgress({
        ...progressRecord,
        quizScore: Math.round((correctCount / quizQuestions.length) * 100),
        quizPassed: true
      });
    } else {
      toast.error(`حصلت على ${correctCount} من ${quizQuestions.length}. راجع الموضوعات وأدوات التحليل وحاول مجدداً.`);
    }
  };


  return (
    <div className="space-y-1 animate-in fade-in duration-300" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. MENTOR HERO BANNER (30-Year Veteran Quality Director Persona) */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card/95 to-primary/5 p-6 md:p-8 shadow-sm">
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary hover:bg-primary/90 text-primary-foreground font-black px-3 py-1 text-xs gap-1.5 shadow-sm">
                <Target className="w-3.5 h-3.5" />
                المحطة العاشرة: من رصد الخطأ إلى استئصال الجذور
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-primary font-semibold text-xs">
                معيار GIAS 2024: المعيار 14.2 (تحليل الأسباب الجذرية وصياغة النتائج)
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                زمن الإتقان التقديري: 50 دقيقة
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
                  <span dir="rtl">المرحلة 10: تحليل النتائج والأسباب الجذرية</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Root Cause Analysis (5 Whys & Fishbone)</span>
                </h1>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-4xl">
              هذه المرحلة هي جوهر النضج الرقابي؛ لأنها تنقلك من مجرد مراجع سطحي يكتفي بتسجيل الأخطاء والعثرات إلى مستشار استراتيجي يشخص <strong>'لماذا حدث الخطأ؟'</strong> عبر أدوات الـ 5 Whys ومخطط هيكل السمكة، ويصيغ الملاحظات بأركانها الخمسة (5 C's)، ويقدم حلولاً وقائية ذكية تستأصل الخلل المؤسسي من منابعه.
            </p>

            {/* Mentor Quote Quote Box */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 mt-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 font-black text-sm">
                  <Target className="w-4 h-4 text-primary" />
                </div>
                <div className="text-xs md:text-sm text-foreground/90 leading-relaxed italic">
                  <span className="font-bold text-primary not-italic block mb-0.5">
                    إرشاد رقابي في جودة التقارير وصناعة الأثر:
                  </span>
                  "المراجع البارع لا يكتفي بملء تقريره بملاحظات سطحية تلوم صغار الموظفين، بل يدرك أن التقرير الذي لا يحتوي على تحليل رصين للسبب الجذري لا يصنع أثراً حقيقياً؛ فالموظفون يتغيرون وإذا لم تُعالج العلة الهيكلية في السياسات والأنظمة فستتكرر المشكلة غداً. كن طبيباً بارعاً يعالج الفيروس ولا تكن مراجعاً سطحياً يوزع مسكنات للأعراض."
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto">
            <Button
              onClick={() => {
                const el = document.getElementById("interactive-rca-lab");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md gap-2"
            >
              <Workflow className="w-4 h-4" />
              مختبر عظمة السمكة وشجرة 5 Whys
            </Button>
          </div>
        </div>

        {/* 4 Strategic Value Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-border/60">
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">العمق التشخيصي</div>
            <div className="text-xl font-black text-primary">استئصال الجذور</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">منع تكرار الخطأ بنسبة 90%</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">هيكلة النتائج</div>
            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">الأركان الخمسة</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">Condition, Criteria, Cause...</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الأثر المالي</div>
            <div className="text-xl font-black text-amber-600 dark:text-amber-400">لغة الأرقام</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">حساب التعرض المالي الفعلي</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الحلول المستدامة</div>
            <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">توصيات SMART</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">أتمتة الضوابط المانعة بنظام ERP</div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MICRO-CHALLENGE (Interactive Practitioner Scenario) */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Crosshair className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">
            تحدي الموقف الرقابي السريع: التمييز بين العرض الظاهري والسبب الحقيقي
          </h2>
          <Badge variant="outline" className="mr-auto border-primary/40 text-primary text-xs">
            اختبر حدسك التشخيصي
          </Badge>
        </div>

        <p className="text-sm text-foreground/90 leading-relaxed mb-4">
          أثناء مراجعة مستودع رئيسي لشركة تجزئة، تبيّن وجود عجز مخزني متراكم بقيمة <strong>450,000 ريال</strong> ناتج عن صرف بضائع لسيارات التوزيع دون توقيع السائقين على سندات الاستلام الورقية لعدة أشهر.
          عند سؤال أمين المستودع برر ذلك قائلاً: <em>'السائقون يتعجلون لتفادي زحام المرور، والطابعة الورقية تتعطل باستمرار، وضغط العمل لا يسمح بمطاردتهم!'</em>
          ما هو التحليل الرقابي السليم للسبب الجذري والتوصية المستدامة؟
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {[
            {
              id: 0,
              text: "توجيه لفت نظر وإنذار خطي لأمين المستودع وإلزامه بحظر خروج أي شاحنة دون توقيع ورقي، وخصم قيمة العجز من راتبه.",
              isCorrect: false,
              feedback: "علاج سطحي للأعراض! لوم الموظف لن يحل المشكلة وسرعان ما يتكرر العجز مع أول تعطل للطابعة أو عند استبدال أمين المستودع."
            },
            {
              id: 1,
              text: "الغوص في دورة العمل بالـ 5 Whys وتشخيص الخلل الهيكلي: الاعتماد على التوقيع الورقي اليدوي بدلاً من الأتمتة؛ والتوصية بتزويد المستودع بأجهزة لوحية ذكية (Handhelds) تلزم السائق بالتوقيع الرقمي والبصمة قبل أن يفتح حاجز البوابة آلياً بنظام WMS.",
              isCorrect: true,
              feedback: "إجابة مهنية متقدمة! تحويل الضابط من توقيع ورقي عاجز إلى ضابط مانع آلي (Automated Hard-Stop) يستأصل المشكلة جذرياً ويحمي المخزون للأبد."
            },
            {
              id: 2,
              text: "شطب العجز المالي واعتباره تالفاً تشغيلياً طبيعياً لتفادي الخلافات مع إدارة سلاسل الإمداد.",
              isCorrect: false,
              feedback: "تهاون رقابي جسيم يشرعن الهدر المالي ويفتح باب الاختلاس والسرقة على مصراعيه."
            },
            {
              id: 3,
              text: "تعيين موظف حراسة إضافي عند بوابة المستودع لمراقبة التواقيع الورقية والتأكد من إمضاء كل سائق.",
              isCorrect: false,
              feedback: "زيادة تكاليف تشغيلية دون معالجة السبب الجذري؛ فالخطأ البشري وارد، وكان الأولى استثمار التكلفة في أتمتة البوابة."
            }
          ].map((option) => (
            <button
              key={option.id}
              disabled={hasSubmittedChallenge}
              onClick={() => setSelectedChallengeAnswer(option.id)}
              className={cn(
                "p-3.5 rounded-xl border text-right text-xs md:text-sm transition-all flex items-start gap-2.5",
                selectedChallengeAnswer === option.id
                  ? "border-primary bg-primary/10 font-bold text-foreground shadow-sm ring-1 ring-primary"
                  : "border-border/80 bg-card hover:bg-muted/40 text-muted-foreground",
                hasSubmittedChallenge && option.isCorrect && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold",
                hasSubmittedChallenge && selectedChallengeAnswer === option.id && !option.isCorrect && "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full border flex items-center justify-center shrink-0 text-xs mt-0.5",
                selectedChallengeAnswer === option.id ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/40"
              )}>
                {String.fromCharCode(65 + option.id)}
              </div>
              <span className="leading-relaxed">{option.text}</span>
            </button>
          ))}
        </div>

        {!hasSubmittedChallenge ? (
          <Button
            onClick={() => {
              if (selectedChallengeAnswer === null) {
                toast.warning("يرجى اختيار إجابة أولاً.");
                return;
              }
              setHasSubmittedChallenge(true);
              if (selectedChallengeAnswer === 1) {
                toast.success("إجابة استثنائية! هذا هو التفكير الهندسي لتحليل الأسباب الجذرية.");
                onMarkCompleted?.("stage_10_challenge", "تحدي الموقف الرقابي: تشخيص السبب الجذري لعجز المستودع");
              } else {
                toast.error("إجابة ركزت على العرض؛ طالع التعقيب المهني لمعرفة السبب الجذري.");
              }
            }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            تأكيد الإجابة واعتماد الحل
          </Button>
        ) : (
          <div className="rounded-xl border border-primary/30 bg-background/80 p-4 text-xs md:text-sm space-y-2 animate-in fade-in">
            <div className="flex items-center gap-2 font-bold text-primary">
              <Lightbulb className="w-4 h-4 shrink-0" />
              التعقيب والتحليل المهني الموجه:
            </div>
            <p className="text-foreground/90 leading-relaxed">
              المراجع المبتدئ يكتفي برؤية 'غياب التوقيع' فيعتبره سبباً ويوصي بـ 'ضرورة التوقيع والالتزام'.
              أما المراجع المخضرم فيسأل: 'لماذا لا يوقعون؟' فيكتشف أن الإجراء الورقي بطيء ومعطل للعمليات، وأن الحل الحقيقي يكمن في تفعيل التكنولوجيا (WMS Handhelds) والتوقيع الرقمي الذي يربط فتح البوابة بتسجيل الاستلام برمجياً.
              بهذا التحليل، وفر المراجع خسائر العجز، وسرّع حركة الشاحنات، وأغلق الثغرة للأبد.
            </p>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE RCA & FISHBONE LAB (Interactive Workbench) */}
      {/* ========================================================================= */}
      <div id="interactive-rca-lab" className="rounded-2xl border border-primary/30 bg-card p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/70">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                <Workflow className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-black text-foreground">
                المختبر التفاعلي الحي: تشريح عظمة السمكة وسلسلة الـ 5 Whys
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              أدوات تشخيصية تطبيقية: محاكي عظمة السمكة (Ishikawa) ومولد سلسلة التساؤل الخماسي للوصول لأعماق الخلل الرقابي.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-muted/60 rounded-xl border border-border/80">
            <button
              onClick={() => setLabMode("fishbone")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "fishbone" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <GitCommit className="w-3.5 h-3.5" />
              مخطط عظمة السمكة
            </button>
            <button
              onClick={() => setLabMode("five_whys")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "five_whys" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <GitBranch className="w-3.5 h-3.5" />
              سلسلة 5 Whys
            </button>
          </div>
        </div>

        {/* MODE 1: FISHBONE DIAGRAM */}
        {labMode === "fishbone" && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-foreground">
                حالة التحليل: تأخر سداد مستحقات المقاولين وتكبد غرامات بـ 3.4 مليون ريال (اختر البعد لتشريحه):
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "process", label: "1. الإجراءات (Process)" },
                  { key: "systems", label: "2. الأنظمة (Systems)" },
                  { key: "people", label: "3. الأفراد (People)" },
                  { key: "policy", label: "4. السياسات (Policy)" }
                ].map((item) => (
                  <Button
                    key={item.key}
                    size="sm"
                    variant={selectedFishboneBone === item.key ? "default" : "outline"}
                    onClick={() => setSelectedFishboneBone(item.key as any)}
                    className="text-xs font-bold"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Fishbone Visual Card */}
            <div className={cn("p-5 rounded-2xl border transition-all space-y-4", fishboneCategories[selectedFishboneBone].color)}>
              <div className="flex items-center justify-between border-b border-current/20 pb-3">
                <div className="flex items-center gap-2">
                  <GitCommit className="w-5 h-5 shrink-0" />
                  <h3 className="text-base font-black">{fishboneCategories[selectedFishboneBone].title}</h3>
                </div>
                <Badge variant="outline" className="text-xs bg-background/50 border-current/30">
                  تشريح العظام الفرعية
                </Badge>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold block">العوامل والمسببات الفرعية المرصودة:</span>
                <ul className="space-y-1.5 text-xs">
                  {fishboneCategories[selectedFishboneBone].causes.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-bold text-primary shrink-0">•</span>
                      <span className="leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-background/60 border border-current/20 text-xs space-y-1">
                <span className="font-bold block">العرض الظاهري المقابل:</span>
                <p className="text-muted-foreground">{fishboneCategories[selectedFishboneBone].symptom}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-background/90 border border-current/30 text-xs leading-relaxed space-y-1 shadow-2xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  الاستنتاج الرقابي للسبب الجذري:
                </span>
                <p className="text-foreground/90 font-medium">{fishboneCategories[selectedFishboneBone].rootCauseTakeaway}</p>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: 5 WHYS DRILLER */}
        {labMode === "five_whys" && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-foreground">
                حالة: سداد فاتورة صيانة مكررة بمبلغ 120,000 ريال (انقر للغوص في مستويات الـ 5 Whys):
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <Button
                    key={lvl}
                    size="sm"
                    variant={fiveWhysStep === lvl ? "default" : "outline"}
                    onClick={() => setFiveWhysStep(lvl)}
                    className={cn(
                      "w-8 h-8 p-0 text-xs font-black rounded-lg",
                      fiveWhysStep === lvl ? "shadow-sm" : ""
                    )}
                  >
                    {lvl}
                  </Button>
                ))}
              </div>
            </div>

            {/* Stepped Timeline */}
            <div className="space-y-3">
              {fiveWhysChain.slice(0, fiveWhysStep).map((item, idx) => (
                <div
                  key={item.level}
                  className={cn(
                    "p-4 rounded-xl border transition-all animate-in fade-in slide-in-from-top-2 space-y-2",
                    idx === fiveWhysStep - 1
                      ? "bg-primary/10 border-primary shadow-sm"
                      : "bg-muted/30 border-border/70 opacity-80"
                  )}
                >
                  <div className="flex items-center justify-between text-xs">
                    <Badge className={cn(
                      "font-bold text-[11px]",
                      item.level === 5 ? "bg-emerald-600 text-white" : "bg-primary text-primary-foreground"
                    )}>
                      المستوى {item.level} من 5 {item.level === 5 && "⭐ (السبب الجذري النهائي)"}
                    </Badge>
                    <span className="font-mono text-muted-foreground text-[11px]">Why #{item.level}</span>
                  </div>

                  <div className="text-sm font-bold text-foreground leading-relaxed">
                    {item.whyQuestion}
                  </div>

                  <div className="text-xs text-foreground/90 bg-background/80 p-3 rounded-lg border border-border/80 leading-relaxed">
                    <span className="font-bold text-primary block mb-0.5">الإجابة والواقعة المثبتة:</span>
                    {item.answer}
                  </div>

                  <p className="text-[11px] text-muted-foreground italic">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-muted-foreground">
                المستوى الحالي: {fiveWhysStep} من 5
              </span>
              {fiveWhysStep < 5 ? (
                <Button
                  size="sm"
                  onClick={() => setFiveWhysStep(prev => Math.min(prev + 1, 5))}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold gap-1"
                >
                  <span>اطرح الـ "لماذا" التالية</span>
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                </Button>
              ) : (
                <Badge variant="outline" className="border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold text-xs p-2">
                  ✓ تم الوصول للسبب الجذري المؤسسي الكامل بنجاح!
                </Badge>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 4. THE 9 CORE FOUNDATIONAL TOPICS (الموضوعات الأساسية التسعة) */}
      {/* ========================================================================= */}
      <div id="stage10-topics-navigation" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/20 text-primary border-primary/30 font-bold text-xs">
                المحاور التسعة الحتمية
              </Badge>
              <h2 className="text-xl md:text-2xl font-black text-foreground">
                الموضوعات الأساسية: تحليل النتائج والأسباب الجذرية
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              المنهجية الفنية الشاملة لبناء وتوثيق الملاحظات الرقابية بالأركان الخمسة، واستئصال الخلل المؤسسي من منابعه.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <Button
              variant={activeTopicTab === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("all")}
              className="text-xs font-bold"
            >
              جميع الموضوعات (9)
            </Button>
            <Button
              variant={activeTopicTab === "deviations_rca" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("deviations_rca")}
              className="text-xs"
            >
              الانحرافات والجذور (1-3)
            </Button>
            <Button
              variant={activeTopicTab === "tools_methods" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("tools_methods")}
              className="text-xs"
            >
              الأدوات والأثر (4-6)
            </Button>
            <Button
              variant={activeTopicTab === "symptoms_smart" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("symptoms_smart")}
              className="text-xs"
            >
              التكرار والحلول (7-9)
            </Button>
          </div>
        </div>

        {/* The 9 Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreTopics
            .filter(t => {
              if (activeTopicTab === "deviations_rca") return t.number <= 3;
              if (activeTopicTab === "tools_methods") return t.number >= 4 && t.number <= 6;
              if (activeTopicTab === "symptoms_smart") return t.number >= 7;
              return true;
            })
            .map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.id}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="border-primary/30 text-primary text-[11px] font-semibold">
                        المحور {topic.number}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-foreground">{topic.title}</h3>
                      <span className="text-[11px] text-muted-foreground block font-mono mt-0.5">{topic.englishTitle}</span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {topic.summary}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-border/60">
                      <span className="text-[11px] font-bold text-foreground block">الأبعاد والمنهجية الفنية:</span>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        {topic.methodology.map((m, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-primary font-bold shrink-0">•</span>
                            <span className="leading-relaxed">{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-muted bg-muted/30 p-3 text-xs space-y-1">
                      <span className="font-bold text-foreground flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        حالة تطبيقية واقعية:
                      </span>
                      <p className="text-muted-foreground leading-relaxed">{topic.practicalExample}</p>
                    </div>

                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs space-y-1">
                      <span className="font-bold text-primary flex items-center gap-1">
                        إضاءة مهنية تطبيقية:
                      </span>
                      <p className="text-foreground/90 italic leading-relaxed">{topic.expertAdvice}</p>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 6. REAL-WORLD CASE STUDY (دراسة الحالة العملية الشاملة) */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 md:p-8 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-black text-foreground">
            دراسة حالة تطبيقية: معالجة غرامات تأخير بقيمة 14 مليون ريال في شركة بنية تحتية كبرى
          </h2>
          <Badge className="mr-auto bg-primary/20 text-primary border-primary/30 text-xs">
            تشخيص RCA واقعي
          </Badge>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          تكبدت شركة إنشاءات كبرى 14 مليون ريال غرامات تأخير لصالح جهات حكومية في 8 مشروعات بنية تحتية متعثرة. وجهت الإدارة التنفيذية اللوم لمهندسي المواقع بدعوى تقاعسهم عن إنجاز الأعمال في مواعيدها.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <Search className="w-4 h-4 text-amber-600" />
              1. الفحص السطحي vs الحقيقة:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              أظهر الفحص السطحي تأخر تسليم المخططات التنفيذية، لكن تحليل الـ 5 Whys أثبت أن المهندسين ينتظرون موافقة الإدارة المركزية على أوامر التغيير (Change Orders) لمدة تتجاوز 90 يوماً!
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <GitCommit className="w-4 h-4 text-primary" />
              2. تشريح عظمة السمكة للخلل:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              كشف المخطط أن مصفوفة الصلاحيات (DOA) تشترط موافقة مجلس الإدارة على أي أمر تغيير يتجاوز 100 ألف ريال مهما كانت قيمته طفيفة مقارنة بعقد المشروع البالغ 200 مليون ريال.
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              3. التوصية الجذرية والأثر:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              تم تعديل مصفوفة التفويض ورفع سقف صلاحية مدير المشروع لأوامر التغيير العاجلة إلى 2% من قيمة المشروع، مما قلص زمن الاعتماد من 90 يوماً إلى 5 أيام، وأوقف نزيف الغرامات بنسبة 100%.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. THE TWO DEDICATED OPTIONAL PATH SWITCHES (المستوى المتقدم + الاختبار)   */}
      {/* كل مفتاح هو زر تفاعلي واحد موحد بدون أي أزرار أو شارات مكررة بداخله        */}
      {/* ========================================================================= */}
      <StageOptionalPathsDualSwitch
        isAdvancedExpanded={isAdvancedExpanded}
        onToggleAdvanced={() => setIsAdvancedExpanded(!isAdvancedExpanded)}
        isQuizExpanded={isQuizExpanded}
        onToggleQuiz={() => setIsQuizExpanded(!isQuizExpanded)}
        advancedTitle="المستوى المتقدم [اختياري]"
        quizTitle="الاختبار [اختياري]"
      />

      {/* المحتوى المتوسع للمستوى المتقدم */}
      {isAdvancedExpanded && (
        <div className="p-6 sm:p-8 rounded-3xl border border-primary/25 bg-secondary/[0.12] space-y-6 animate-in fade-in duration-300">
          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-black text-foreground">
                المحاور الإثرائية المتخصصة والتطبيقات القيادية</span>
            </div>
            <Button
              type="button"
              onClick={handleCloseAdvanced}
              size="sm"
              className="bg-card text-primary border border-primary/30 hover:bg-primary/10 font-bold text-xs rounded-xl px-4 h-8 gap-2 shadow-2xs cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          

          
        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={10}
          stageTitle="المرحلة 10: تحليل النتائج والأسباب الجذرية"
          defaultExpanded={true} onClose={() => setIsQuizExpanded(false)}
          hideHeader={true}
          className="mt-2"
          onCompleted={(score) => {
            onUpdateProgress({
              ...progressRecord,
              quizPassed: score >= 70,
              quizScore: score
            });
          }}
        />
      )}

      {/* ========================================================================= */}
    </div>
  );
}
