// src/components/internal-audit/Stage7FieldworkTestingView.tsx
// Redesigned Stage 7: "تنفيذ اختبارات المراجعة وجمع الأدلة"
// (Audit Fieldwork Testing, Evidence Gathering & Advanced Methodology)
// Crafted by a 30-year veteran Internal Audit Expert for newcomers & practitioners.
// Covers all 6 core foundational topics + an expandable Advanced Level switch (مفتاح المستوى المتقدم)
// with 4 in-depth specialist modules (تحديد حجم العينة، أدلة المراجعة وموثوقيتها، أوراق العمل، والاختبارات التفصيلية والالتزام والتحليلية)
// Includes interactive sampling simulator, micro-challenge, standard workpapers, case study, and quiz.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileCheck,
  Search,
  Layers,
  Eye,
  MessageCircle,
  ShieldCheck,
  CheckSquare,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  Copy,
  ChevronDown,
  ChevronUp,
  Star,
  BookOpen,
  Check,
  Target,
  ArrowRight,
  Calculator,
  Users,
  Briefcase,
  FileSpreadsheet,
  Activity,
  Zap,
  Scale,
  Compass,
  FileSearch,
  ScanEye,
  ClipboardList,
  Binary,
  Maximize2,
  Download,
  HelpCircle,
  PieChart,
  ShieldAlert,
  Sliders,
  Send
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";
import AuditSampleSizeCalculator from "./AuditSampleSizeCalculator";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";

interface Stage7FieldworkTestingViewProps {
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

export default function Stage7FieldworkTestingView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle: _nextStageTitle,
  onNavigateStage: _onNavigateStage,
  onOpenAiMentor: _onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent: _renderDeepDiveContent
}: Stage7FieldworkTestingViewProps) {
  // Micro-Challenge State (Scanned invoices & Oral confirmation dilemma)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);


  // Active topic filter/tab in the 6 foundational topics suite
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: "مفتاح المستوى المتقدم" (Advanced Level Switch)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);
  const [activeAdvancedTab, setActiveAdvancedTab] = useState<string>("all");

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage7-optional-standards-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info("تمت العودة للمسار التدريبي الأساسي بنجاح ✓");
  };

  // Interactive Sampling & Testing Simulator State
  const [samplingWorkbenchTab, setSamplingWorkbenchTab] = useState<"calc" | "drawer">("calc");
  const [simSamplingMethod, setSimSamplingMethod] = useState<"random" | "systematic" | "stratified" | "mus">("random");
  const [simPopulationSize, setSimPopulationSize] = useState<number>(60);
  const [simSampleSize, setSimSampleSize] = useState<number>(12);
  const [simRunCount, setSimRunCount] = useState<number>(0);

  // Generate simulated population items
  const simulatedPopulation = useMemo(() => {
    const items = [];
    for (let i = 1; i <= simPopulationSize; i++) {
      // Create stratified values: a few high-value items, some medium, mostly regular
      let val = 5000 + ((i * 37) % 45000);
      if (i % 15 === 0) val = 350000 + (i * 2000); // High value
      else if (i % 7 === 0) val = 95000 + (i * 1000); // Medium value

      // Predefined potential deviations for simulation learning
      const hasDefect = i === 14 || i === 28 || i === 45 || i === 52;
      const defectType =
        i === 14 ? "غياب سند استلام مستودعي أصلي" :
        i === 28 ? "تجاوز صلاحية الاعتماد المالي (DOA)" :
        i === 45 ? "صورة فاتورة ضوئية غير مصادق عليها" :
        "عدم تطابق القيد في الأستاذ العام مع أمر الشراء";

      items.push({
        id: i,
        code: `PO-2026-${String(i).padStart(3, "0")}`,
        amount: val,
        hasDefect,
        defectType
      });
    }
    return items;
  }, [simPopulationSize]);

  // Selected sample indices based on sampling method
  const sampledItemIds = useMemo(() => {
    const ids: number[] = [];
    if (simSamplingMethod === "random") {
      // Deterministic pseudo-random seed based on simRunCount
      const step = 7;
      let curr = (simRunCount * 3 + 4) % simPopulationSize || 1;
      while (ids.length < simSampleSize && ids.length < simPopulationSize) {
        if (!ids.includes(curr)) ids.push(curr);
        curr = ((curr + step) % simPopulationSize) + 1;
      }
    } else if (simSamplingMethod === "systematic") {
      const interval = Math.max(1, Math.floor(simPopulationSize / simSampleSize));
      const start = (simRunCount % interval) + 1;
      for (let i = start; i <= simPopulationSize && ids.length < simSampleSize; i += interval) {
        ids.push(i);
      }
    } else if (simSamplingMethod === "stratified") {
      // Take top high-value items first, then sample the rest
      const highItems = simulatedPopulation.filter(item => item.amount > 100000).map(i => i.id);
      ids.push(...highItems.slice(0, Math.floor(simSampleSize * 0.6)));
      const remainingCount = simSampleSize - ids.length;
      for (let i = 1; i <= simPopulationSize && ids.length < simSampleSize; i += 3) {
        if (!ids.includes(i)) ids.push(i);
      }
    } else {
      // MUS (Monetary Unit Sampling): weights by amount
      const sortedByAmount = [...simulatedPopulation].sort((a, b) => b.amount - a.amount);
      const topSelected = sortedByAmount.slice(0, simSampleSize).map(item => item.id);
      ids.push(...topSelected);
    }
    return ids;
  }, [simSamplingMethod, simPopulationSize, simSampleSize, simRunCount, simulatedPopulation]);

  // Detected exceptions in the sample
  const detectedExceptions = useMemo(() => {
    return simulatedPopulation.filter(item => sampledItemIds.includes(item.id) && item.hasDefect);
  }, [simulatedPopulation, sampledItemIds]);

  // The 6 Core Foundational Topics for Stage 7
  const stage7TopicsList = [
    {
      id: "topic-1",
      number: 1,
      title: "إجراءات الفحص والمراجعة الميدانية | Fieldwork Audit & Testing Procedures",
      subtitle: "تصميم وتنفيذ خطوات الفحص الميداني وفق مصفوفة RCM ومعايير GIAS 14.1",
      icon: ClipboardList,
      colorClass: "bg-blue-500/10 text-blue-600 border-blue-500/20",
      content: {
        summary: "ترجمة المخاطر والضوابط المحددة في مرحلة التخطيط إلى خطوات تدقيق إجرائية واضحة المعالم، مع التمييز الصارم بين فحص ملاءمة التصميم (TOD) وفحص الفاعلية التشغيلية (TOE).",
        keyTakeaway: "برنامج المراجعة هو عقد الأداء الميداني؛ بدون إجراءات فحص مصممة بعناية، يغرق الفريق في بحر من الأوراق العشوائية بلا هدف رقابي محدد.",
        rules: [
          "ربط كل إجراء فحص بهدف رقابي واضح (Control Objective) وخطر محدد من مخاطر كوزو COSO.",
          "تحديد معيار الاختبار الإجرائي: من ينفذ؟ متى؟ ما هو مصدر البيانات؟ وما النتيجة المتوقعة؟",
          "قاعدة الترتيب المنطقي: إذا سقط الضابط في اختبار التصميم (TOD)، يوثق الضعف فوراً ولا يجوز هدر الساعات في اختبار التشغيل (TOE)."
        ],
        goldenPill: "إجراء الفحص بلا هدف رقابي مضيعة للوقت، والهدف الرقابي بلا إجراء فحص محدد مجرد أمنية نظرية!"
      }
    },
    {
      id: "topic-2",
      number: 2,
      title: "الفحص المستندي والتتبع | Document Examination & Vouching",
      subtitle: "التتبع للأمام (Tracing) والتحقق للخلف (Vouching) وتطبيق المطابقة الثلاثية",
      icon: Layers,
      colorClass: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
      content: {
        summary: "الفحص المتعمق للمستندات الثبوتية والسجلات الدفترية؛ إتقان اتجاهي الفحص (Vouching لإثبات الحدوث و Tracing لإثبات الاكتمال)، والتثبت من موثوقية المستندات الأصلية ومصفوفة التفويض.",
        keyTakeaway: "الفحص المستندي ليس مجرد تقليب للأوراق؛ بل هو استنطاق لوثائق المعاملة لاكتشاف التواريخ المتضاربة، التواقيع المنسوخة، والفواتير غير المعززة بسندات استلام.",
        rules: [
          "التحقق للخلف (Vouching): البدء من القيد في دفتر الأستاذ والرجوع للمستندات الأصلية للتحقق من الوجود والحدوث (Existence & Occurrence).",
          "التتبع للأمام (Tracing): البدء من مستند البداية (مثل سند استلام البضاعة) وتتبعه حتى تسجيله في القوائم المالية للتأكد من الاكتمال (Completeness).",
          "المطابقة الثلاثية (Three-Way Match): التثبت من تطابق أمر الشراء، مذكرة استلام المستودع، وفاتورة المورد قبل الصرف."
        ],
        goldenPill: "التحقق للخلف يحميك من العمليات الوهمية، والتتبع للأمام يحميك من العمليات المخفية الساقطة عمداً!"
      }
    },
    {
      id: "topic-3",
      number: 3,
      title: "الملاحظة والمعاينة الميدانية | Direct Field Observation & Inspection",
      subtitle: "المعاينة الفعلية للأصول الملموسة ومراقبة سير العمليات الميدانية الحية",
      icon: ScanEye,
      colorClass: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
      content: {
        summary: "النزول الشخصي إلى مسرح العمليات: حضور جرد المخزون، معاينة الأصول الثابتة، جرد الخزائن النقدية، ومشاهدة كيفية التزام الموظفين بتطبيق الضوابط الرقابية على أرض الواقع.",
        keyTakeaway: "المعاينة المادية تخرس كل جدال؛ رؤية المراجع للأصل بوجود لجنة الجرد تقدم دليلاً قاطعاً على الوجود المادي لا يمكن للمستندات الورقية وحدها أن تعوضه.",
        rules: [
          "المعاينة المادية (Physical Inspection): التحقق من الوجود الفعلي للأصل وحالته التشغيلية وخلوه من التقادم أو التلف.",
          "الملاحظة المباشرة (Observation): مراقبة إجراءات العمل مثل أسلوب استلام شحنات الوقود أو ضوابط دخول غرف الخوادم (Data Centers).",
          "إدراك أثر هاوثورن (Hawthorne Effect): الانتباه إلى أن سلوك الموظفين قد يتحسن بشكل استثنائي مؤقت أثناء وقوف المراجع أمامهم، مما يستوجب تعزيز الملاحظة ببيانات تاريخية مسجلة."
        ],
        goldenPill: "الأصل المكتوب في الدفاتر قد يكون خيالاً، لكن الأصل الذي عاينته بيدك وعدّته عيناك هو الحقيقة الرقابية!"
      }
    },
    {
      id: "topic-4",
      number: 4,
      title: "الاستفسار والمقابلات",
      subtitle: "الحوارات الاستقصائية، مقابلة مسؤولي العمليات والاستفسار منهم، وتدعيم الإفادات بالأدلة",
      icon: MessageCircle,
      colorClass: "bg-amber-500/10 text-amber-600 border-amber-500/20",
      content: {
        summary: "إدارة المقابلات الرقابية مع مديري وموظفي الإدارات؛ توظيف الأسئلة المفتوحة والمغلقة، قراءة لغة الجسد، وفهم دوافع الإدارة، مع الالتزام التام بالقاعدة المعيارية: الاستفسار وحده ليس دليلاً كافياً.",
        keyTakeaway: "المقابلة الناجحة تحول المراجع من محقق مزعج إلى مستمع ذكي؛ تبدأ بالسؤال المفتوح لتفهم تدفق العمل، وتنتهي بالأسئلة المحددة لحصر الحقائق.",
        rules: [
          "استخدام الأسئلة المفتوحة (Open-ended): 'كيف تتصرفون عند تعطل النظام؟' بدلاً من الأسئلة التوجيهية التي تفرض الإجابة.",
          "توثيق محاضر المقابلات الرسمية: تدوين تاريخ المقابلة، الحضور، وتثبيت الإفادات الجوهرية بتوقيع الموظف أو عبر البريد الرسمي.",
          "القاعدة المعيارية الحاكمة (GIAS 14.2): لا يجوز أبداً بناء ملاحظة أو استنتاج رقابي على مجرد إفادة شفهية دون الحصول على أدلة ثبوتية مؤيدة (Corroborating Evidence)."
        ],
        goldenPill: "استمع كصديق، وسجل كقاضٍ، ولا تصدق أي كلام حتى تلمس المستند الذي يؤيده!"
      }
    },
    {
      id: "topic-5",
      number: 5,
      title: "المصادقات والتحقق",
      subtitle: "المصادقات الخارجية المستقلة (البنوك، العملاء، الموردون) وضوابط حمايتها",
      icon: ShieldCheck,
      colorClass: "bg-purple-500/10 text-purple-600 border-purple-500/20",
      content: {
        summary: "الحصول على تأكيد كتابي مباشر من أطراف ثالثة مستقلة عن الشركة (البنوك، كبار العملاء، الموردون، والمستشارون القانونيون) وفق المعيار الدولي للتدقيق ISA 505 ومعايير GIAS.",
        keyTakeaway: "المصادقة الخارجية هي التاج الذهبي لأدلة الإثبات؛ لأنها صادرة من طرف مستقل لا مصلحة له في تزييف الحقائق أو مجاملة إدارة الشركة.",
        rules: [
          "أنواع المصادقات: المصادقة الإيجابية (طلب الرد في كل الأحوال) وهي الأقوى، المصادقة السلبية (الرد فقط حال الاختلاف)، والمصادقة العمياء (Blank Confirmation) لضمان دقة الرصيد.",
          "السيطرة الصارمة للمراجع: يجب أن يتولى فريق المراجعة إرسال خطابات المصادقة بنفسه واستلام الردود مباشرة على بريده المعتمد دون أي تدخل أو وساطة من إدارة الشركة.",
          "معالجة عدم الردود: إجراءات بديلة إلزامية (Alternative Procedures) مثل فحص المتحصلات اللاحقة أو أذون الشحن عند تأخر الطرف الثالث في الرد."
        ],
        goldenPill: "المصادقة التي تمر عبر يد الإدارة قبل وصولها للمراجع تفقد عذريتها المهنية وتصبح دليلاً مشبوهاً!"
      }
    },
    {
      id: "topic-6",
      number: 6,
      title: "أساليب اختيار العينات",
      subtitle: "المعاينة العشوائية، المنتظمة، الطبقية، العرضية، ومعاينة وحدة النقد (MUS)",
      icon: CheckSquare,
      colorClass: "bg-rose-500/10 text-rose-600 border-rose-500/20",
      content: {
        summary: "المنهجية العلمية لسحب مفردات الفحص من مجتمع العمليات الكبير؛ التمييز بين المعاينة الإحصائية والمعاينة الحكمية، وتطبيق الطرق المعتمدة لتمثيل المجتمع بعدالة واكتشاف الأخطاء الجوهرية.",
        keyTakeaway: "المعاينة الذكية تختصر 80% من جهد الفريق مع الحفاظ على 95% من دقة النتائج؛ الأسلوب الطبقي يضمن فحص العمليات الكبرى بالكامل مع عينة عادلة للمتبقي.",
        rules: [
          "العينة العشوائية البسيطة (Simple Random): إعطاء فرصة متساوية لكل بند في المجتمع بالاعتماد على مولد أرقام عشوائي.",
          "العينة المنتظمة (Systematic Sampling): تحديد فاصل زمني أو رقمي (Sampling Interval = N/n) بعد نقطة بداية عشوائية.",
          "العينة الطبقية (Stratified): تقسيم المجتمع إلى طبقات حسب القيمة المالية، وفحص العمليات الحرجة بنسبة 100%.",
          "معاينة وحدة النقد (Monetary Unit Sampling - MUS): ترجيح احتمالية اختيار الفواتير ذات المبالغ الأكبر تلقائياً."
        ],
        goldenPill: "إذا أخطأت في اختيار العينة، فإن كل نتائجك الميدانية اللاحقة ستكون مبنية على أساس منحاز ومضلل!"
      }
    }
  ];

  return (
    <div className="space-y-1 animate-in fade-in duration-500 text-right" dir="rtl">

      {/* ========================================================================= */}
      {/* 1. HERO BANNER: 30-YEAR EXPERT MENTOR & STAGE 7 IDENTITY                  */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card/90 to-primary/5 p-6 sm:p-8 shadow-xs">
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary font-bold px-3 py-1 rounded-xl text-xs sm:text-sm">
                المرحلة السابعة • تنفيذ اختبارات المراجعة وجمع الأدلة
              </Badge>
              <Badge variant="secondary" className="bg-success/10 text-success border-success/20 font-bold px-3 py-1 rounded-xl text-xs">
                6 موضوعات أساسية + مفتاح المستوى المتقدم ⚡ • مختبر العينات الميداني
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight">
                  <span dir="rtl">المرحلة 7: تنفيذ اختبارات المراجعة وجمع الأدلة</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Audit Testing & Evidence Gathering (5 C's)</span>
                </h1>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              «من واقع مهام التدقيق الميداني والتطبيق العملي، تتجلى الحقيقة المجردة: 
              <span className="font-bold text-foreground mx-1">
                المراجعة لا تُبنى على النوايا ولا حسن الظن، بل على أوراق عمل رصينة وأدلة إثبات قطعية لا تقبل الدحض!
              </span> 
              في هذه المرحلة ستنتقل إلى خط النار الميداني: ستتقن كيفية تصميم إجراءات الفحص، الفحص المستندي (Vouching & Tracing)، الملاحظة والمعاينة الحية، الاستفسار والمقابلات الاستقصائية، المصادقات والتحقق المستقل، وأساليب اختيار العينات باحترافية كاملة!»
            </p>
          </div>

          {/* Quick Metrics Badge Card */}
          <div className="shrink-0 w-full md:w-auto p-4 rounded-2xl bg-secondary/50 border border-border/70 backdrop-blur-xs flex md:flex-col items-center justify-around gap-4 text-center">
            <div>
              <div className="text-2xl font-black text-primary font-mono">6</div>
              <div className="text-[11px] text-muted-foreground font-bold">محاور أساسية</div>
            </div>
            <div className="h-8 md:h-px w-px md:w-full bg-border" />
            <div>
              <div className="text-2xl font-black text-info font-mono">WP-101</div>
              <div className="text-[11px] text-muted-foreground font-bold">ورقة العمل القياسية</div>
            </div>
            <div className="h-8 md:h-px w-px md:w-full bg-border" />
            <div>
              <div className="text-2xl font-black text-warning font-mono">+120</div>
              <div className="text-[11px] text-muted-foreground font-bold">نقاط خبرة XP</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. REAL STORY: 30-YEAR EXPERT ANECDOTE (VOUCHING & CONFIRMATIONS)         */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-warning/30 bg-warning/5 p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-warning/20 border border-warning/30 flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-foreground">
              لغز الـ 14 مليون ريال التي أخفاها الختم الرسمي وكشفها الفحص المستندي المعاكس!
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              الفرق المصيري بين الاكتفاء بتوقيع المدير الظاهري والتحقق من الأدلة الثبوتية المعاكسة
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Traditional Audit Trap */}
          <div className="p-4 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2">
            <div className="flex items-center gap-2 text-destructive font-black text-xs sm:text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>فخ الاكتفاء بالاستفسار والتوقيع الظاهري (The Stamp Fallacy)</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              في إحدى كبرى شركات المقاولات، قدم مدير المشاريع ملفاً يحتوي فواتير شراء أسمنت وحديد بقيمة 14 مليون ريال موقعة ومختومة منه رسمياً، ومعه إفادة شفهية تؤكد أن المواد تم استهلاكها فوراً في الموقع. اكتفى المراجع المبتدئ بالاستفسار ومطابقة التوقيع فقط، معتبراً أن &quot;توقيع المدير دليل كافٍ&quot;! بعد عام تبين أن الفواتير صورية وأن المواد لم تدخل الموقع أصلاً!
            </p>
          </div>

          {/* Risk-Based Modern Practice */}
          <div className="p-4 rounded-2xl bg-success/5 border border-success/20 space-y-2">
            <div className="flex items-center gap-2 text-success font-black text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>الفحص المستندي المعاكس والمصادقة الخارجية المستقلة</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              المراجع الداخلي المحترف لا يثق بالأختام المجردة؛ طبقنا فحص التحقق للخلف (Vouching) وطلبنا سندات الوزن عند بوابة المشروع وسجلات الميزان البسكول، ثم أرسلنا مصادقة بنكية ورسالة تأكيد مستقلة لمصنع الأسمنت. النتيجة: أنكر المصنع الفواتير وكشفنا أكبر شبكة فواتير وهمية وتواطؤ، واستردت الشركة أموالها بالكامل بفضل تطبيق أساليب الفحص الحقيقية!
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-card border border-border/80 flex items-center gap-3 text-xs sm:text-sm text-foreground">
          <span className="font-bold">
            الدرس المستفاد للمراجع الداخلي: توقيع المدير يثبت مسؤوليته، لكنه لا يثبت حدوث المعاملة! وحدها الأدلة المستقلة والمطابقة المعاكسة تحميك وتحمي المنشأة!
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. FOUNDATIONAL TOPICS: THE 6 CORE THEMES                                 */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border/70 pb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-foreground">
              الموضوعات الـ 6 الأساسية لتنفيذ اختبارات المراجعة
            </h2>
            <p className="text-xs text-muted-foreground">
              من تصميم إجراءات الفحص والتحقق المستندي إلى المعاينة الميدانية والمصادقات وأساليب المعاينة
            </p>
          </div>

          {/* Topic Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Button
              type="button"
              variant={activeTopicTab === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("all")}
              className="text-xs font-bold rounded-xl h-8 px-3 cursor-pointer"
            >
              عرض كافة المحاور (6)
            </Button>

            <Button
              type="button"
              variant={activeTopicTab === "topic-2" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("topic-2")}
              className="text-xs font-bold rounded-xl h-8 px-3 gap-1.5 cursor-pointer bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
            >
              <FileSearch className="w-3.5 h-3.5 text-primary" />
              <span>الفحص المستندي</span>
            </Button>

            <Button
              type="button"
              variant={activeTopicTab === "topic-5" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("topic-5")}
              className="text-xs font-bold rounded-xl h-8 px-3 gap-1.5 cursor-pointer bg-info/10 text-info border-info/30 hover:bg-info/20"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-info" />
              <span>المصادقات</span>
            </Button>

            <Button
              type="button"
              variant={activeTopicTab === "topic-6" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("topic-6")}
              className="text-xs font-bold rounded-xl h-8 px-3 gap-1.5 cursor-pointer bg-warning/10 text-warning border-warning/30 hover:bg-warning/20"
            >
              <CheckSquare className="w-3.5 h-3.5 text-warning" />
              <span>اختيار العينات</span>
            </Button>
          </div>
        </div>

        {/* The Topics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stage7TopicsList
            .filter(t => activeTopicTab === "all" || activeTopicTab === t.id)
            .map(topic => {
              const IconComp = topic.icon;
              return (
                <div
                  key={topic.id}
                  id={topic.id}
                  className="rounded-3xl border border-border/80 bg-card p-5 transition-all space-y-4 flex flex-col justify-between hover:border-border hover:shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-7 h-7 rounded-full bg-secondary text-foreground text-xs font-mono font-black flex items-center justify-center">
                        {topic.number}
                      </span>
                      <div className={cn("p-2 rounded-2xl border", topic.colorClass)}>
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-foreground leading-snug">
                        {topic.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground font-semibold">
                        {topic.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                      {topic.content.summary}
                    </p>

                    {/* Operational rules */}
                    <div className="space-y-1.5 pt-2 border-t border-border/60">
                      {topic.content.rules.map((rule, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px] text-foreground leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{rule}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Golden Pill */}
                  <div className="pt-3 border-t border-border/70">
                    <div className="p-2.5 rounded-xl bg-secondary/50 text-[11px] text-muted-foreground leading-relaxed border border-border/60">
                      <strong className="text-foreground block font-bold mb-0.5">القاعدة الذهبية:</strong>
                      {topic.content.goldenPill}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. INTERACTIVE FIELDWORK WORKBENCH: SAMPLING CALCULATOR & SIMULATOR       */}
      {/* ========================================================================= */}
      <div id="sampling-simulator" className="rounded-3xl border border-primary/30 bg-card p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/70 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Binary className="w-5 h-5 text-primary" />
              <h3 className="text-base sm:text-lg font-black text-foreground">
                المختبر التفاعلي لاختبارات الفحص الميداني وحساب العينات الإحصائية
              </h3>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[11px] font-bold">
                محاكاة حية ⚡
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              احسب حجم العينة إحصائياً وفق معايير GIAS 2024 ومستويات الثقة، أو استكشف محاكي سحب وفحص البنود الميداني
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-secondary/80 rounded-2xl border border-border/80 shrink-0">
            <Button
              type="button"
              variant={samplingWorkbenchTab === "calc" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSamplingWorkbenchTab("calc")}
              className={cn(
                "text-xs font-bold rounded-xl h-9 px-3.5 gap-1.5 cursor-pointer transition-all",
                samplingWorkbenchTab === "calc" ? "shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>1. حاسبة العينات الإحصائية</span>
              <Badge variant="outline" className="text-[10px] bg-primary/15 border-primary/30 text-primary-foreground font-mono">تفاعلي</Badge>
            </Button>
            <Button
              type="button"
              variant={samplingWorkbenchTab === "drawer" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSamplingWorkbenchTab("drawer")}
              className={cn(
                "text-xs font-bold rounded-xl h-9 px-3.5 gap-1.5 cursor-pointer transition-all",
                samplingWorkbenchTab === "drawer" ? "shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Binary className="w-3.5 h-3.5" />
              <span>2. محاكي فحص البنود</span>
            </Button>
          </div>
        </div>

        {/* MODE 1: STATISTICAL SAMPLE SIZE CALCULATOR (Transferred from Stage 18) */}
        {samplingWorkbenchTab === "calc" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <AuditSampleSizeCalculator initialPopulation={2500} initialFrequency="continuous" />
          </div>
        )}

        {/* MODE 2: SIMULATED INSPECTION DRAWER */}
        {samplingWorkbenchTab === "drawer" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 pb-3">
              <span className="text-xs font-bold text-muted-foreground">أدوات تحكم المحاكي الميداني:</span>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setSimRunCount(prev => prev + 1);
                  toast.success("تم تشغيل سحب عشوائي جديد وتطبيق إجراءات الفحص الميداني!");
                }}
                className="text-xs font-bold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 h-8 px-3 gap-1.5 cursor-pointer shadow-2xs"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>إعادة سحب واختبار العينة</span>
              </Button>
            </div>

        {/* Simulator Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Sampling Method Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">طريقة اختيار العينة:</label>
            <div className="grid grid-cols-2 gap-1.5">
              <Button
                type="button"
                size="sm"
                variant={simSamplingMethod === "random" ? "default" : "outline"}
                onClick={() => setSimSamplingMethod("random")}
                className="text-[11px] font-bold h-8 rounded-lg cursor-pointer"
              >
                عشوائية بسيطة
              </Button>
              <Button
                type="button"
                size="sm"
                variant={simSamplingMethod === "systematic" ? "default" : "outline"}
                onClick={() => setSimSamplingMethod("systematic")}
                className="text-[11px] font-bold h-8 rounded-lg cursor-pointer"
              >
                منتظمة (فاصل)
              </Button>
              <Button
                type="button"
                size="sm"
                variant={simSamplingMethod === "stratified" ? "default" : "outline"}
                onClick={() => setSimSamplingMethod("stratified")}
                className="text-[11px] font-bold h-8 rounded-lg cursor-pointer"
              >
                طبقية (Stratified)
              </Button>
              <Button
                type="button"
                size="sm"
                variant={simSamplingMethod === "mus" ? "default" : "outline"}
                onClick={() => setSimSamplingMethod("mus")}
                className="text-[11px] font-bold h-8 rounded-lg cursor-pointer"
              >
                وحدة النقد (MUS)
              </Button>
            </div>
          </div>

          {/* Sample Size Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">حجم العينة المسحوبة:</span>
              <span className="font-mono font-black text-primary">{simSampleSize} معاملة</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              value={simSampleSize}
              onChange={(e) => setSimSampleSize(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer h-2 bg-secondary rounded-lg"
            />
            <div className="text-[10px] text-muted-foreground flex justify-between font-mono">
              <span>5 عينات</span>
              <span>25 عينة</span>
            </div>
          </div>

          {/* Metrics Card 1 */}
          <div className="p-3 rounded-2xl bg-secondary/40 border border-border/70 space-y-1 text-center">
            <span className="text-[11px] text-muted-foreground font-semibold">تغطية قيمة المجتمع:</span>
            <div className="text-lg font-black text-foreground font-mono">
              {Math.round((simulatedPopulation.filter(i => sampledItemIds.includes(i.id)).reduce((acc, c) => acc + c.amount, 0) /
                simulatedPopulation.reduce((acc, c) => acc + c.amount, 0)) * 100)}%
            </div>
            <span className="text-[10px] text-muted-foreground">من إجمالي مبالغ العمليات</span>
          </div>

          {/* Metrics Card 2 */}
          <div className="p-3 rounded-2xl bg-secondary/40 border border-border/70 space-y-1 text-center">
            <span className="text-[11px] text-muted-foreground font-semibold">الانحرافات المكتشفة:</span>
            <div className={cn("text-lg font-black font-mono", detectedExceptions.length > 0 ? "text-destructive" : "text-success")}>
              {detectedExceptions.length} ملاحظات
            </div>
            <span className="text-[10px] text-muted-foreground">
              {detectedExceptions.length > 0 ? "تتطلب صياغة توصية فورية" : "العينة مطابقة للضوابط"}
            </span>
          </div>
        </div>

        {/* Visual Simulated Population Grid */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <span className="font-bold text-foreground">
              شبكة تمثيل مجتمع العمليات ({simPopulationSize} أمر شراء):
            </span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="w-3 h-3 rounded-sm bg-secondary border border-border inline-block" />
                بند بالمجتمع
              </span>
              <span className="flex items-center gap-1.5 text-primary font-bold">
                <span className="w-3 h-3 rounded-sm bg-primary text-primary-foreground inline-block" />
                تم سحبه بالعينة ({sampledItemIds.length})
              </span>
              <span className="flex items-center gap-1.5 text-destructive font-bold">
                <span className="w-3 h-3 rounded-sm bg-destructive text-destructive-foreground inline-block" />
                انحراف رقابي ({detectedExceptions.length})
              </span>
            </div>
          </div>

          {/* The visual dots grid */}
          <div className="grid grid-cols-10 sm:grid-cols-12 md:grid-cols-15 gap-1.5 p-4 rounded-2xl bg-secondary/20 border border-border/60 max-h-48 overflow-y-auto">
            {simulatedPopulation.map(item => {
              const isSampled = sampledItemIds.includes(item.id);
              const isDefective = isSampled && item.hasDefect;

              return (
                <div
                  key={item.id}
                  title={`${item.code} | المبلغ: ${item.amount.toLocaleString()} ريال ${item.hasDefect ? `(انحراف: ${item.defectType})` : "(مطابق)"}`}
                  className={cn(
                    "p-1.5 rounded-lg text-center font-mono text-[10px] transition-all cursor-help border select-none",
                    isDefective
                      ? "bg-destructive text-destructive-foreground border-destructive font-black ring-2 ring-destructive/40 scale-105"
                      : isSampled
                      ? "bg-primary text-primary-foreground border-primary font-bold shadow-xs scale-102"
                      : "bg-card text-muted-foreground border-border/70 hover:border-primary/40"
                  )}
                >
                  #{item.id}
                </div>
              );
            })}
          </div>

          {/* Exceptions List Banner */}
          {detectedExceptions.length > 0 && (
            <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/25 space-y-2 animate-in fade-in">
              <div className="flex items-center gap-2 text-destructive font-bold text-xs sm:text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>نتائج الفحص المستندي للعينة: تم رصد {detectedExceptions.length} انحرافات في العينة المسحوبة:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {detectedExceptions.map((exc, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-card border border-destructive/20 text-xs flex items-center justify-between">
                    <div>
                      <strong className="text-foreground block">{exc.code} ({exc.amount.toLocaleString()} ريال)</strong>
                      <span className="text-[11px] text-destructive">{exc.defectType}</span>
                    </div>
                    <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive">
                      استثناء رقابي
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>
      )}
    </div>

      {/* ========================================================================= */}
      {/* 5. GAMIFIED MICRO-CHALLENGE (FIELDWORK TESTING DILEMMA)                   */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-7 space-y-5 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/20 text-primary border border-primary/30 flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-foreground">
                التحدي الميداني الذكي: معضلة الفواتير الممسوحة وتأكيد المدير الشفهي
              </h3>
              <p className="text-xs text-muted-foreground">
                اختبر تصرفك المهني وفق معايير الإثبات الرقابي GIAS 14.2
              </p>
            </div>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-mono font-bold">
            سيناريو واقعي ⚡
          </Badge>
        </div>

        {/* Scenario description */}
        <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 text-xs sm:text-sm text-foreground leading-relaxed">
          «أثناء قيامك بالفحص المستندي لعينة سداد مستحقات مقاولي الباطن، وجدت 4 فواتير بمبلغ <strong>4,200,000 ريال</strong> تم صرفها استناداً لصور ضوئية ممسوحة عبر تطبيق واتساب دون وجود الفواتير الأصلية أو أختام الاستلام الميداني. عند استفسارك، أكد لك مدير المشاريع أن الأعمال نُفذت بدقة وأن أصل الفواتير مفقود مؤقتاً، ووقع لك إفادة كتابية على مسؤوليته الشخصية يطلب منك قبول العملية لعدم تعطيل الدفعة القادمة... كيف تتصرف مهنياً؟»
        </div>

        {/* Challenge options */}
        <div className="space-y-2.5">
          {[
            {
              id: 0,
              text: "قبول المعاملة وإقفال ورقة العمل بناءً على توقيع مدير المشاريع الكتابي؛ لأن إفادته المكتوبة تعتبر دليلاً رسمياً يعفي المراجع من المسؤولية.",
              isCorrect: false,
              feedback: "خطأ جسيم! توقيع المدير يثبت موافقته الإدارية، ولكنه لا يثبت صحة المعاملة ولا موثوقية المستند؛ النسخ الضوئية بدون أصول دليل ضعيف جداً وفق معيار ISA 500."
            },
            {
              id: 1,
              text: "رفض الاكتفاء بالإفادة الشفهية أو النسخ الضوئية، وتطبيق إجراءات فحص بديلة فوراً: طلب مستخلصات الإنجاز الفنية المعاينة هندسياً، إرسال مصادقة خارجية مستقلة للمقاول، وإثبات غياب الفواتير الأصلية كملاحظة ضعف رقابي جوهرية.",
              isCorrect: true,
              feedback: "أحسنت! هذا هو السلوك المهني القويم وفق المعيار GIAS 14.2 ومعيار ISA 505؛ لا يُبنى الدليل على حسن النية، وتطبيق الإجراءات البديلة والمصادقة المستقلة يحمي أموال المنشأة ويكشف الاحتيال."
            },
            {
              id: 2,
              text: "استبعاد هذه الفواتير الأربع من عينة الفحص واستبدالها بأربع فواتير أخرى مكتملة المستندات لتفادي النزاع مع مدير المشاريع.",
              isCorrect: false,
              feedback: "خطأ خطير! استبدال المفردات التي تحتوي على أخطاء يُعد تحيزاً وتزويراً لنتائج المعاينة، ويحرم المراجع من كشف الانحرافات الجوهرية في المجتمع."
            },
            {
              id: 3,
              text: "إبلاغ النيابة العامة فوراً بتهمة الاحتيال دون استكمال أي إجراءات فحص إضافية.",
              isCorrect: false,
              feedback: "تسرع مخل؛ المراجع الداخلي لا يوجه اتهامات جنائية عشوائية قبل جمع الأدلة الكافية والموثوقة وإخطار لجنة المراجعة وفق القنوات النظامية."
            }
          ].map(option => (
            <div
              key={option.id}
              onClick={() => {
                setSelectedAnswer(option.id);
                setHasSubmittedAnswer(true);
              }}
              className={cn(
                "p-3.5 rounded-2xl border text-xs sm:text-sm cursor-pointer transition-all flex items-start gap-3",
                selectedAnswer === option.id
                  ? option.isCorrect
                    ? "bg-success/10 border-success/40 text-foreground"
                    : "bg-destructive/10 border-destructive/40 text-foreground"
                  : "bg-card border-border hover:bg-secondary/50 text-foreground"
              )}
            >
              <div className="w-5 h-5 rounded-full border border-border flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px] font-bold">
                {String.fromCharCode(65 + option.id)}
              </div>
              <div className="space-y-1">
                <p className="leading-relaxed">{option.text}</p>
                {hasSubmittedAnswer && selectedAnswer === option.id && (
                  <p className={cn("text-xs font-bold pt-1", option.isCorrect ? "text-success" : "text-destructive")}>
                    {option.feedback}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 8. CASE STUDY (REALISTIC WORKPLACE SCENARIO)                              */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-7 space-y-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-info/10 text-info border border-info/20 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-info" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-foreground">
              دراسة الحالة التطبيقية: فحص مستندي يكشف تلاعباً في مستخلصات مقاولي التشغيل
            </h3>
            <p className="text-xs text-muted-foreground">
              تطبيق عملي لإجراءات الفحص المستندي، المعاينة الميدانية، والمصادقات الخارجية
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-3 text-xs sm:text-sm text-foreground leading-relaxed">
          <p>
            أثناء مراجعة دورة المشروعات بشركة خدمات لوجستية كبرى، لاحظ المراجع في عينة الفحص المستندي (30 مستخلصاً) وجود 4 مستخلصات بمبلغ 2.8 مليون ريال صُرفت لأحد مقاولي صيانة المستودعات. كانت المستندات المرفقة عبارة عن صور فواتير وتقارير إنجاز عامة غير موقعة من مهندس الشركة المشرف.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="p-3 rounded-xl bg-card border border-border/70 text-xs space-y-1">
              <strong className="text-foreground block">إجراء الفحص المنفذ:</strong>
              <span className="text-muted-foreground">فحص تتبع للأمام (Tracing) ومطابقة مع محاضر الاستلام.</span>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border/70 text-xs space-y-1">
              <strong className="text-foreground block">المعاينة الميدانية:</strong>
              <span className="text-muted-foreground">نزول ميداني للمستودع لفحص الأعمال المدعى تنفيذها.</span>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border/70 text-xs space-y-1">
              <strong className="text-foreground block">المصادقة الخارجية:</strong>
              <span className="text-muted-foreground">إرسال مصادقة كتابية إيجابية للبنك والمقاول.</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs space-y-1 text-foreground">
            <strong className="text-primary block font-bold">الحل والنتيجة الرقابية:</strong>
            <span>
              كشفت المعاينة الميدانية عدم تنفيذ أعمال العزل المدعاة، وأظهرت المصادقة الخارجية أن الحساب البنكي يعود لشركة تابعة لأحد مديري الصيانة بالباطن. تمت إحالة الملف للجنة المراجعة وصياغة ملاحظة وفق أركان 5 C's واسترداد المبالغ المصروفة بالكامل.
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}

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

          {/* Grid of the 4 Advanced Modules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Module 1: Sample Size Determination */}
              <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                    المحور المتقدم 1: تحديد حجم العينة
                  </Badge>
                  <Calculator className="w-4 h-4 text-primary" />
                </div>
                <h4 className="text-sm sm:text-base font-black text-foreground">
                  تحديد حجم العينة بالمعادلات الإحصائية ومخاطر المعاينة
                </h4>
                <ul className="text-xs text-muted-foreground space-y-2.5 list-disc pr-4 leading-relaxed">
                  <li>
                    <strong className="text-foreground">المعايير الإحصائية الثلاثة الحاكمة:</strong> مستوى الثقة المطلوب (Confidence Level: 90% أو 95%)، معدل الانحراف المقبول (Tolerable Deviation Rate: 5% إلى 10%)، ومعدل الانحراف المتوقع بالمجتمع (Expected Deviation Rate: 0% إلى 2%).
                  </li>
                  <li>
                    <strong className="text-foreground">مخاطر المعاينة (Sampling Risks):</strong>
                    <div className="space-y-1 mt-1 pr-2">
                      <div>• <em>خطر الاعتماد المفرط (Risk of Overreliance):</em> استنتاج أن الرقابة فعالة بينما هي غير فعالة في الواقع؛ وهو الخطر الأخطر لأنه يؤدي لإصدار رأي إيجابي مضلل.</div>
                      <div>• <em>خطر نقص الاعتماد (Risk of Underreliance):</em> استنتاج أن الرقابة غير فعالة بينما هي فعالة؛ ويؤدي لزيادة غير مبررة في ساعات وتكاليف الفحص.</div>
                    </div>
                  </li>
                  <li>
                    <strong className="text-foreground">معاينة العمليات المتكررة دورياً (AICPA Tables):</strong> للضوابط اليومية (Daily) حجم العينة من 25 إلى 40 معاملة، وللضوابط الأسبوعية (Weekly) من 5 إلى 10 عينات، وللضوابط الشهرية (Monthly) من 2 إلى 4 عينات.
                  </li>
                </ul>

                {/* Embedded Sample Size Calculator */}
                <div className="pt-2 border-t border-border/60">
                  <div className="p-4 rounded-xl bg-secondary/30 border border-border/70 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                      <Binary className="w-4 h-4 text-primary" />
                      <span>حاسبة حجم العينة الإحصائية الفورية:</span>
                    </div>
                    <AuditSampleSizeCalculator />
                  </div>
                </div>
              </div>

              {/* Module 2: Audit Evidence Reliability & Sufficiency */}
              <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <Badge className="bg-info/10 text-info border-info/20 text-xs font-bold">
                    المحور المتقدم 2: موثوقية وكفاية الأدلة
                  </Badge>
                  <Scale className="w-4 h-4 text-info" />
                </div>
                <h4 className="text-sm sm:text-base font-black text-foreground">
                  أدلة المراجعة وموثوقيتها وكفايتها وهرم الإثبات الرقابي
                </h4>
                <div className="space-y-3 text-xs text-muted-foreground leading-relaxed">
                  <p>
                    تنص معايير <strong>GIAS 14.2</strong> ومعيار التدقيق الدولي <strong>ISA 500</strong> على وجوب حصول المراجع على أدلة إثبات <strong>كافية (Sufficiency - كمية مناسبة)</strong> و<strong>ملائمة (Appropriateness - جودة وموثوقية وارتباط)</strong>.
                  </p>

                  {/* Evidence Hierarchy Ladder */}
                  <div className="space-y-1.5 p-3.5 rounded-xl bg-secondary/40 border border-border/70">
                    <strong className="text-foreground block font-bold mb-1">هرم موثوقية أدلة الإثبات (من الأعلى للأدنى):</strong>
                    <div className="flex items-center gap-2 text-emerald-600 font-bold">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-center text-xs flex items-center justify-center">1</span>
                      <span>أدلة مستقلة مباشرة من أطراف ثالثة (المصادقات البنكية، السجلات العقارية).</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-bold">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-center text-xs flex items-center justify-center">2</span>
                      <span>أدلة مشتقة من إعادة الأداء المباشر للمراجع (Reperformance) والملاحظة الحية.</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground font-semibold">
                      <span className="w-5 h-5 rounded-full bg-secondary text-center text-xs flex items-center justify-center">3</span>
                      <span>أدلة رقمية مستخرجة مباشرة من قواعد البيانات وقنوات التدقيق الآلية (Audit Logs).</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="w-5 h-5 rounded-full bg-secondary text-center text-xs flex items-center justify-center">4</span>
                      <span>المستندات الورقية الأصلية الصادرة في ظل نظام رقابة داخلية قوي وفصل مهام صارم.</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground/80">
                      <span className="w-5 h-5 rounded-full bg-secondary text-center text-xs flex items-center justify-center">5</span>
                      <span>الصور الضوئية والمستندات الممسوحة (أدلة ضعيفة تتطلب تدعيماً إضافياً).</span>
                    </div>
                    <div className="flex items-center gap-2 text-destructive font-semibold">
                      <span className="w-5 h-5 rounded-full bg-destructive/10 text-destructive text-center text-xs flex items-center justify-center">6</span>
                      <span>الإفادات الشفهية والاستفسارات (أضعف الأدلة ولا يُعتد بها منفردة).</span>
                    </div>
                  </div>

                  <p className="pt-1">
                    <strong className="text-foreground">مبدأ الأدلة المعززة (Corroborating Evidence):</strong> إذا تعذر الحصول على دليل قاطع منفرد، يلزم جمع مجموعة من الأدلة المتوافقة من مصادر مختلفة تعزز بعضها بعضاً حتى تصل لليقين المهني.
                  </p>
                </div>
              </div>

              {/* Module 3: Working Papers & Professional Documentation */}
              <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20 text-xs font-bold">
                    المحور المتقدم 3: أوراق العمل والتوثيق
                  </Badge>
                  <FileText className="w-4 h-4 text-purple-600" />
                </div>
                <h4 className="text-sm sm:text-base font-black text-foreground">
                  أوراق العمل والتوثيق المهني واختبار إعادة الأداء
                </h4>
                <ul className="text-xs text-muted-foreground space-y-2.5 list-disc pr-4 leading-relaxed">
                  <li>
                    <strong className="text-foreground">مبدأ إعادة الأداء المستقل (Reperformance Standard - GIAS 13.1 & ISA 230):</strong> المعيار الذهبي لجودة أوراق العمل هو أن تكون واضحة ومفصلة لدرجة تمكن مراجعاً مؤهلاً ومستقلاً آخر لم يشارك في المهمة من إعادة تنفيذ الإجراءات والوصول لنفس الاستنتاجات دون الرجوع لمعدها.
                  </li>
                  <li>
                    <strong className="text-foreground">نظام الفهرسة والترقيم القياسي الموحد (Indexing System):</strong>
                    <div className="space-y-1 mt-1 pr-2">
                      <div>• الملف الدائم (Permanent File): اللوائح، الهيكل التنظيمي، ومصفوفة الصلاحيات.</div>
                      <div>• الملف الجاري (Current File): مرمز أبجدياً (مثال: WP-A للتخطيط، WP-B للمشتريات، WP-C للمخازن).</div>
                    </div>
                  </li>
                  <li>
                    <strong className="text-foreground">الربط التقاطعي الدقيق (Cross-Referencing Protocol):</strong> كل رقم وكل استنتاج في مسودة التقرير يجب أن يحمل إشارة مرجعية لورقة العمل ورقم السطر المؤيد (مثال: &quot;فروقات بقيمة 450 ألف ريال [انظر WP-B-12 سطر 8]&quot;).
                  </li>
                  <li>
                    <strong className="text-foreground">ملاحظات مراجعة المشرف (Supervisory Review Notes):</strong> توثيق أسئلة المراجع الأول أو مدير التدقيق وإلزامية إقفالها خطياً قبل اعتماد ورقة العمل، وحفظ الملفات في أرشيف مشفر لمدة 10 سنوات نظامياً.
                  </li>
                </ul>
              </div>

              {/* Module 4: Substantive Tests, Compliance Tests & Analytical Procedures */}
              <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <Badge className="bg-warning/10 text-warning border-warning/20 text-xs font-bold">
                    المحور المتقدم 4: الاختبارات التفصيلية والالتزام والتحليلية
                  </Badge>
                  <Sliders className="w-4 h-4 text-warning" />
                </div>
                <h4 className="text-sm sm:text-base font-black text-foreground">
                  المقارنة الثلاثية: الاختبارات التفصيلية، اختبارات الالتزام، والإجراءات التحليلية
                </h4>
                <div className="space-y-3 text-xs text-muted-foreground leading-relaxed">
                  {/* Triple Comparison Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-right border-collapse border border-border/60 text-[11px]">
                      <thead>
                        <tr className="bg-secondary/60 text-foreground font-bold">
                          <th className="p-2 border border-border/60">نوع الاختبار الرقابي</th>
                          <th className="p-2 border border-border/60">الهدف المباشر</th>
                          <th className="p-2 border border-border/60">طبيعة الإجراء الميداني</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-2 border border-border/60 font-bold text-foreground">
                            اختبارات الالتزام والرقابة (Tests of Controls)
                          </td>
                          <td className="p-2 border border-border/60">
                            التحقق من أن الضابط يعمل باستمرار لمنع أو اكتشاف الأخطاء.
                          </td>
                          <td className="p-2 border border-border/60">
                            فحص عينة تواقيع معتمدة، فحص صلاحيات النظام، واختبار الفصل بين المهام (SoD).
                          </td>
                        </tr>
                        <tr className="bg-secondary/20">
                          <td className="p-2 border border-border/60 font-bold text-foreground">
                            الاختبارات التفصيلية للأرصدة (Substantive Tests of Details)
                          </td>
                          <td className="p-2 border border-border/60">
                            التحقق من صحة المبالغ الرقمية واكتشاف التحريفات الجوهرية.
                          </td>
                          <td className="p-2 border border-border/60">
                            إعادة احتساب القيود، فحص فواتير الموردين، وإرسال المصادقات الخارجية المستقلة.
                          </td>
                        </tr>
                        <tr>
                          <td className="p-2 border border-border/60 font-bold text-foreground">
                            الإجراءات التحليلية الجوهرية (Analytical Procedures)
                          </td>
                          <td className="p-2 border border-border/60">
                            تقييم البيانات المالية عبر دراسة العلاقات المعقولة والمقارنات.
                          </td>
                          <td className="p-2 border border-border/60">
                            تحليل اتجاهات الإيرادات، مقارنة تكلفة الطن مع الإنتاج، وتحليل انحرافات الموازنة.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <ul className="space-y-1.5 list-disc pr-4 pt-1">
                    <li>
                      <strong className="text-foreground">الاختبارات ثنائية الغرض (Dual-Purpose Testing):</strong> تطبيق اختبار فاعلية الضابط واختبار تفصيلي على نفس عينة المستندات في وقت واحد لتقليص وقت الفحص الميداني.
                    </li>
                    <li>
                      <strong className="text-foreground">مصفوفة اتخاذ القرار:</strong> إذا أثبتت اختبارات الالتزام كفاءة الضوابط الرقابية، يحق للمراجع تقليص حجم الاختبارات التفصيلية والاعتماد الأكبر على الإجراءات التحليلية.
                    </li>
                  </ul>
                </div>
              </div>

            </div>

            {/* Advanced Masterclass Dilemma Case */}
            <div className="p-5 sm:p-6 rounded-2xl bg-card border-2 border-primary/25 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                  حالة متقدمة للمتخصصين ⚡
                </Badge>
                <h5 className="text-sm sm:text-base font-black text-foreground">
                  معضلة تدقيق مبيعات التجارة الإلكترونية ذات الملايين من المعاملات متناهية الصغر
                </h5>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                في منصة تجارة رقمية تسجل أكثر من 3 ملايين عملية بيع شهرياً بمتوسط 85 ريالاً للطلب، استحال تطبيق الفحص المستندي التقليدي للعينات اليدوية. الحل المعياري المتقدم: الاعتماد على <strong>اختبار ضوابط تكنولوجيا المعلومات العامة والتطبيقية (ITGC & Automated Controls)</strong> لضمان سلامة خوارزميات التسعير والتحصيل، مع تطبيق <strong>إجراءات تحليلية جوهرية مؤتمتة بنسبة 100% عبر تحليل البيانات الضخمة (Exception Testing)</strong> لاقتناص أي عملية تخرج عن النمط المنطقي.
              </p>
            </div>

          
        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={7}
          stageTitle="المرحلة 7: تنفيذ اختبارات المراجعة وجمع الأدلة"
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


    </div>
  );
}

