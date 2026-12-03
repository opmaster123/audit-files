// src/components/internal-audit/Stage2MindsetView.tsx
// Redesigned Stage 2: "عقلية المراجع الداخلي والشك المهني"
// (The Auditor Mindset & Professional Skepticism)
// Crafted by a 30-year veteran Internal Audit Expert for beginners & professionals.
// Covers the 8 core foundational topics with engaging storytelling, cognitive bias checklists,
// inquiry frameworks, gamified micro-challenge, direct artifact preview, and commercial bridges.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  Award,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  Copy,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Star,
  BookOpen,
  Check,
  Scale,
  Target,
  Layers,
  Compass,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Search,
  HelpCircle,
  Eye,
  Lock,
  UserCheck,
  Zap,
  Filter,
  CheckSquare,
  MessageSquare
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

interface Stage2MindsetViewProps {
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

export default function Stage2MindsetView({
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
}: Stage2MindsetViewProps) {
  // Micro-Challenge State (Gamified scenario on Skepticism vs Biases)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);


  // Active topic filter/tab in the 8 topics suite
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: Optional section for advanced specialists (IIA GIAS Domain II)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage2-optional-standards-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info("تمت العودة للمسار التدريبي المبسط بنجاح ✓");
  };


  // Handle micro-challenge selection
  const handleSelectOption = (idx: number) => {
    setSelectedAnswer(idx);
    setHasSubmittedAnswer(true);

    if (idx === 2) {
      toast.success("إجابة احترافية نموذجية! (+100 XP) لقد طبقت الشك المهني الموضوعي وتثليث الأدلة 🛡️");
      if (onMarkCompleted) {
        onMarkCompleted("stage_2_micro_challenge", "تحدي الشك المهني: فحص مصاريف السفر وتثليث الأدلة");
      }
      // Update progress record
      if (!progressRecord.quizPassed) {
        onUpdateProgress({
          ...progressRecord,
          quizPassed: true,
          quizScore: 100,
          isCompleted: progressRecord.explanationRead && progressRecord.templatesViewed
        });
      }
    } else {
      toast.error("إجابة غير موفقة! راجع الإضاءة المهنية واكتشف الفخ الإدراكي الذي وقعت فيه.");
    }
  };

  // Mark understanding stage
  const handleAcknowledgeBasics = () => {
    onUpdateProgress({
      ...progressRecord,
      explanationRead: true,
      templatesViewed: true,
      isCompleted: Boolean(progressRecord.quizPassed)
    });
    toast.success("تم استيعاب أساسيات المحطة الثانية بنجاح! (+50 XP)");
  };

  // The 8 Core Topics Data
  const stage2TopicsList = [
    {
      id: "topic-1",
      number: 1,
      title: "كيف يفكر المراجع الداخلي؟",
      subtitle: "النظارة التحليلية التي ترى ما وراء الأرقام والعمليات الروتينية",
      icon: BrainCircuit,
      colorClass: "text-primary bg-primary/10 border-primary/20",
      content: {
        summary: "عقلية المراجع الداخلي تختلف جذرياً عن عقلية المحاسب أو الموظف التنفيذي؛ فبينما يركز الموظف على إنجاز المعاملة اليومية، ينظر المراجع إلى العملية من زاوية الأهداف والمخاطر والصمامات الوقائية.",
        keyPoints: [
          "السؤال الدائم عن الأهداف: «ما الغرض الاستراتيجي والتشغيلي من هذه العملية؟ وما القيمة التي تقدمها؟»",
          "استشعار المخاطر الكامنة: «ما الذي يمكن أن يسير بشكل خاطئ ويعطل هذا الهدف؟ (احتيال، خطأ بشري، تعطل نظام)»",
          "تقييم كفاية الصمامات: «هل الضوابط الحالية كافية لمنع أو كشف هذا الخطر في الوقت المناسب؟»",
          "النظرة للصورة الكلية (Big Picture): عدم الغرق في تفاصيل جزئية تافهة وإهمال التهديدات الجوهرية الكبرى."
        ],
        goldenPill: "المحاسب يسأل: «كيف أُقيد هذه الفاتورة في الدفتر؟».. أما المراجع فيسأل: «لماذا تم الشراء من هذا المورد تحديداً؟ وهل استلمنا البضاعة فعلاً؟»"
      }
    },
    {
      id: "topic-2",
      number: 2,
      title: "التفكير التحليلي والنقدي | Critical & Analytical Thinking",
      subtitle: "تفكيك المشكلات المعقدة والوصول إلى الأسباب الجذرية | Root Cause Analysis",
      icon: Search,
      colorClass: "text-sky-600 bg-sky-500/10 border-sky-500/20",
      content: {
        summary: "التفكير النقدي هو قدرة المراجع على التشكيك المنطقي في الافتراضات السائدة، والربط الذكي بين البيانات المتناثرة، وعدم الاكتفاء بوصف العَرَض الظاهري للمشكلة بل معالجة جذرها الأساسي.",
        technique: {
          title: "تقنية الأسئلة الخمسة (The 5 Whys Technique):",
          steps: [
            "الملاحظة الظاهرية: تأخر تسليم البضائع للعملاء لمدة 10 أيام.",
            "لماذا 1؟ لأن الشاحنات تعطلت في الطريق.",
            "لماذا 2؟ لأنها لم تخضع للصيانة الدورية المقررة.",
            "لماذا 3؟ لأن مدير الحركة ألغى عقود الصيانة لتقليل المصاريف.",
            "لماذا 4؟ لأن مكافأته السنوية مرتبطة فقط بخفض تكاليف قسمه دون النظر لرضا العملاء!",
            "السبب الجذري الحقيقي: خلل هيكلي في مؤشرات الأداء (KPIs) يشجع على سلوك يضر بالمنشأة كاملة!"
          ]
        },
        goldenPill: "المراجع السطحي يكتب: «يجب إصلاح الشاحنات!».. أما المراجع المفكر فيكتب: «يجب إعادة هيكلة مؤشرات أداء إدارة الحركة لحماية سمعة الشركة وعملائها!»"
      }
    },
    {
      id: "topic-3",
      number: 3,
      title: "الشك المهني وعدم افتراض صحة المعلومات | Professional Skepticism",
      subtitle: "القاعدة المهنية الذهبية: «نحن نحترم الجميع ونثق فيهم.. ولكن القرائن وحدها لغة الإثبات!»",
      icon: ShieldCheck,
      colorClass: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
      content: {
        summary: "الشك المهني ليس اتهاماً للناس أو سوء ظن شخصي، بل هو فضول علمي متيقظ ومنهجية عمل ترفض قبول الإفادات الشفهية أو الأوراق المنسوخة دون التحقق المستقل من صحتها ومصدرها.",
        rules: [
          "عدم افتراض الأمانة التامة ولا الخيانة التامة: التوازن العقلاني والتقييم المستمر لموثوقية الأدلة.",
          "الإفادة الشفهية ليست دليلاً: قول المدير «كل شيء مطابق وتحت السيطرة» هو مجرد نقطة انطلاق لبدء الفحص وليس نتيجة نهائية!",
          "البحث عن القرائن المستقلة: طلب كشوف الحسابات المباشرة من البنك، أو مطابقة سجلات النظام الإلكترونية المشفرة (Audit Trails).",
          "الحساسية تجاه التناقضات: عندما تتناقض إفادة مسؤول المستودع مع سجلات الحراسات الأمنية، فهذا جرس إنذار فوري."
        ],
        goldenPill: "الشك المهني هو حزام الأمان الذي يحمي ظهر المراجع وسمعة تقريره عندما يُسأل أمام لجنة المراجعة: «ما دليلك القاطع؟»"
      }
    },
    {
      id: "topic-4",
      number: 4,
      title: "الموضوعية والاستقلالية | Objectivity & Independence",
      subtitle: "الحصانة التنظيمية والحياد العقلي الخالي من المجاملات وتعارض المصالح",
      icon: Scale,
      colorClass: "text-amber-600 bg-amber-500/10 border-amber-500/20",
      content: {
        summary: "هما جناحا طائر المراجعة؛ إذا انكسر أحدهما سقطت مصداقية المراجع بالكامل؛ الاستقلالية تحميك من الضغوط الخارجية، والموضوعية تحميك من تحيزاتك الداخلية.",
        comparison: [
          {
            term: "الاستقلالية التنظيمية (Organizational Independence)",
            desc: "وضع إدارة المراجعة في الهيكل؛ التبعية المباشرة لمجلس الإدارة ولجنة المراجعة لضمان عدم خضوع المراجع لسلطة المديرين التنفيذيين الذين يفحص أعمالهم.",
            badge: "حصانة هيكلية"
          },
          {
            term: "الموضوعية الفردية (Individual Objectivity)",
            desc: "حالة ذهنية تتسم بالحياد والنزاهة والعدالة؛ عدم السماح لأي مصلحة شخصية أو علاقة قرابة أو مجاملة بالتأثير على حكم المراجع المهني.",
            badge: "حياد عقلي وأخلاقي"
          }
        ],
        goldenPill: "قاعدة الـ 12 شهراً (Cooling-off): يُحظر تماماً على أي مراجع فحص قسم كان مسؤولاً عن تشغيله قبل مرور سنة كاملة لضمان ألا يفحص ما صنعته يداه!"
      }
    },
    {
      id: "topic-5",
      number: 5,
      title: "النزاهة والسرية | Integrity & Confidentiality",
      subtitle: "الشجاعة الأخلاقية في قول الحقيقة وصيانة أسرار المنشأة كأمانة مقدسة",
      icon: Lock,
      colorClass: "text-violet-600 bg-violet-500/10 border-violet-500/20",
      content: {
        summary: "المراجع يطلع بحكم وظيفته على أخطر أسرار الشركة (بيانات مالية، رواتب، خطط توسع، وعقود سرية). النزاهة تمنعه من المساومة، والسرية تمنعه من إفشاء حرف واحد.",
        pillars: [
          {
            title: "النزاهة | Integrity",
            points: "الصدق والشجاعة في كتابة الحقائق الرقابية دون تجميل أو خوف، ورفض أي هدايا أو ضيافات مبالغ فيها قد تؤثر على الحياد."
          },
          {
            title: "السرية | Confidentiality",
            points: "كتمان أسرار المنشأة، حظر تداول التقارير خارج القنوات المصرح بها، ومنع استخدام أي معلومة داخلية لتحقيق مصالح شخصية أو أسرية."
          }
        ],
        goldenPill: "المراجع النزيه لا يُشترى بامتيازات ولا يُرهب بتهديدات؛ ولسانه مغلق تماماً عن أسرار الشركة خارج قاعات لجان المراجعة."
      }
    },
    {
      id: "topic-6",
      number: 6,
      title: "العناية المهنية الواجبة | Due Professional Care",
      subtitle: "مستوى اليقظة والحرص المتوقع من مراجع حريص ومعقول",
      icon: UserCheck,
      colorClass: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
      content: {
        summary: "العناية المهنية الواجبة لا تعني الكمال أو العصمة من الخطأ، بل تعني بذل الجهد الكافي المعقول الذي يبذله مراجع كفء في نفس الظروف لحماية المنشأة.",
        elements: [
          "تقييم مخاطر الاحتيال: الانتباه دائماً للرايات الحمراء (Red Flags) وعدم التغاضي عن أي مؤشر تلاعب.",
          "الموازنة بين التكلفة والفائدة: عدم إنفاق 50 ألف ريال لفحص عملية محتمل خطؤها 500 ريال فقط!",
          "استخدام أدوات الفحص الحديثة: توظيف تقنيات تحليل البيانات الرقمية لفحص عينات ممثلة وموثوقة.",
          "التوثيق الكامل والمقنع: كتابة أوراق عمل واضحة تمكّن أي مراجع آخر من الوصول لنفس النتيجة."
        ],
        goldenPill: "العناية المهنية الواجبة هي درعك القانوني: عندما تسألك المحكمة أو لجنة المراجعة: «هل قمت بواجبك بحرص؟» تجيبهم بأوراق عمل موثقة خطوة بخطوة."
      }
    },
    {
      id: "topic-7",
      number: 7,
      title: "تجنب التحيز والتأثر بالانطباعات الشخصية | Cognitive Biases",
      subtitle: "التحيزات الإدراكية الأربعة التي تؤثر على موضوعية المراجع",
      icon: Filter,
      colorClass: "text-rose-600 bg-rose-500/10 border-rose-500/20",
      content: {
        summary: "العقل البشري يميل للكسل والاختصارات السريعة؛ المراجع المحترف يدرك هذه الفخاخ الإدراكية ويتسلح بضوابط ذاتية للتغلب عليها.",
        biases: [
          {
            name: "1. أثر الهالة والانطباع الأول (Halo Effect)",
            trap: "الانبهار بمدير لبق، أنيق، متحدث بارع، فيفترض المراجع تلقائياً أن قسمه منضبط وخالٍ من الأخطاء!",
            defense: "الدفاع: الحكم يكون على شواهد النظام والمستندات، وليس على الكاريزما الشخصية."
          },
          {
            name: "2. التحيز التأكيدي (Confirmation Bias)",
            trap: "أن يدخل المراجع ولديه فكرة مسبقة بأن القسم فاسد، فيبحث فقط عما يؤكد ظنه ويتجاهل الأدلة النظامية!",
            defense: "الدفاع: ابحث بنشاط عن الأدلة التي تنفي فرضيتك، واسأل: «هل هناك تفسير مشروع لهذا الإجراء؟»."
          },
          {
            name: "3. تحيز الألفة والاعتياد (Familiarity Bias)",
            trap: "فحص قسم يعمل فيه أصدقاؤك أو قسم فحصته 5 مرات سابقاً، فتفحص بتكاسل وسطحية!",
            defense: "الدفاع: انظر لكل مهمة كأنك تراها لأول مرة (Fresh Eyes)، واستعن بزميل لمراجعة أوراقك."
          },
          {
            name: "4. تحيز التوفر والحدث الأخير (Availability Bias)",
            trap: "التركيز فقط على حادثة اختلاس وقعت في الأخبار بالأمس وتجاهل المخاطر التشغيلية الكبرى في الشركة!",
            defense: "الدفاع: الالتزام بمصفوفة تقييم المخاطر المنهجية المبنية على الأثر والاحتمالية."
          }
        ],
        goldenPill: "«لا تصدق كل ما تفكر فيه!».. المراجع المحترف يراجع أفكاره وتحيزاته قبل أن يراجع أوراق الآخرين."
      }
    },
    {
      id: "topic-8",
      number: 8,
      title: "مهارات طرح الأسئلة والتحقق من المعلومات | Inquiry & Triangulation",
      subtitle: "فن المقابلة الرقابية الودودة وبروتوكول تثليث الأدلة الرقمية",
      icon: HelpCircle,
      colorClass: "text-teal-600 bg-teal-500/10 border-teal-500/20",
      content: {
        summary: "المقابلة الرقابية ليست جلسة تحقيق جنائي مخيفة، بل هي حوار مهني استكشافي؛ إتقان أنواع الأسئلة وتثليث الأدلة هو مفتاح الوصول للحقائق بيسر واحترام.",
        inquiryFramework: [
          {
            type: "الأسئلة المفتوحة (Open Questions)",
            purpose: "للاستكشاف وتوسيع الحوار",
            example: "«حدثني بالتفصيل: كيف تبدأ دورة سداد فواتير الموردين لديكم خطوة بخطوة؟»"
          },
          {
            type: "الأسئلة الاستقصائية (Probing Questions)",
            purpose: "للتعمق واكتشاف الثغرات الكامنة",
            example: "«ماذا يحدث تحديداً إذا تغيب المدير المالي؟ من يملك الصلاحية البديلة في النظام؟»"
          },
          {
            type: "الأسئلة التأكيدية (Closed Questions)",
            purpose: "لحسم وقائع محددة بنعم أو لا",
            example: "«هل تم الحصول على موافقة مجلس الإدارة قبل توقيع هذا العقد؟»"
          }
        ],
        triangulation: {
          title: "بروتوكول تثليث الأدلة الذهبي (The Triangulation Triangle):",
          pillar1: "1. الإفادة الشفهية: ما صرح به الموظف في المقابلة.",
          pillar2: "2. السياسة المعتمدة: ما تنص عليه اللوائح المكتوبة رسمياً.",
          pillar3: "3. السجل الرقمي (Audit Trail): ما حدث فعلياً في قاعدة بيانات النظام والبنك."
        },
        goldenPill: "الحقيقة الرقابية تظهر فقط في نقطة التقاء الأركان الثلاثة: (القول + اللائحة + سجل النظام الرقمي)."
      }
    }
  ];

  const filteredTopics = activeTopicTab === "all"
    ? stage2TopicsList
    : stage2TopicsList.filter(t => t.id === activeTopicTab);

  return (
    <div className="space-y-1 text-foreground">

      {/* ========================================================================= */}
      {/* 1. HERO & 30-YEAR EXPERT WELCOME BANNER                                   */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-br from-blue-50/90 via-slate-50/60 to-sky-50/40 p-6 sm:p-8 shadow-sm relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-blue-500 before:via-slate-400 before:to-sky-400">
        {/* Soft decorative background glow */}
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-slate-200/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          {/* Top badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-blue-600 text-white font-black text-xs sm:text-sm px-3.5 py-1.5 shadow-2xs gap-1.5">
              <span>المحطة الثانية من 11 • التدرج المنطقي لبناء عقلية المراجع</span>
            </Badge>
            <Badge variant="outline" className="border-blue-300 bg-blue-50 text-blue-900 text-xs font-bold px-3 py-1">
              المحور: عقلية المراجع والشك المهني
            </Badge>
            <Badge variant="secondary" className="border border-border/80 text-foreground font-mono text-xs px-3 py-1 bg-white/80">
              الهدف: التفكير النقدي وتثليث الأدلة
            </Badge>
          </div>

          {/* Expert Signature Intro */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 pt-1">
            <div className="w-14 h-14 rounded-2xl bg-blue-100/90 border border-blue-300 text-blue-800 flex items-center justify-center shrink-0 shadow-2xs">
              <BrainCircuit className="w-7 h-7 text-blue-700" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-black text-foreground">
                  <span dir="rtl">المرحلة 2: عقلية المراجع الداخلي والشك المهني</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Auditor Mindset & Professional Skepticism</span>
                </h3>
                <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-xs font-bold px-2.5 py-0.5">
                  تأهيل تطبيقي معتمد • معايير GIAS 2024 الدولية
                </Badge>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
                التوجيه المهني للمحطة: أهلاً بك زميلي في المحطة الثانية.. بعد أن عرفت في المحطة الأولى دورك كصانع قيمة ومستشار ثقة، حان الوقت لتسليح عقلك بأهم مهارة في عالم التدقيق: <strong className="text-foreground">كيف يفكر المراجع؟ وكيف يمارس الشك المهني الذكي؟</strong> الشك المهني ليس سوء ظن بالناس، بل منهجية علمية تقول: <em>«نحن نحترم الجميع ونثق فيهم، لكن وظيفتنا تقتضي التحقق المستقل من كل معلومة وقيد!»</em>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE STORY: THE NAIVE AUDITOR VS THE SKEPTICAL PROFESSIONAL              */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2 border-b border-border/60 pb-4">
          <div className="flex items-center gap-2 text-primary font-black text-base">
            <Compass className="w-5 h-5 text-primary" />
            <span>حالة واقعية من الميدان: فخ الانطباعات الأولية مقابل الشك المهني الذكي</span>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            تأمل هذين السيناريوهين الواقعيين في مراجعة قسم الخزينة والعهد المالية:
          </p>
        </div>

        {/* 2-Side Visual Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Situation A: Naive & Gullible */}
          <div className="rounded-2xl border border-destructive/25 bg-destructive/[0.03] p-5 sm:p-6 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-destructive/15 pb-2.5">
              <div className="flex items-center gap-2 text-destructive font-black text-sm sm:text-base">
                <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                <span>المشهد الأول: المراجع الساذج (ضحية الانطباعات)</span>
              </div>
              <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-[11px] font-bold">
                غياب الشك المهني
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              دخل على مدير الخزينة، استقبله بابتسامة دافئة وقهوة، وقال له:
              <br />
              <strong className="text-destructive mt-1 block">
                «يا أخي نحن نجرد الصندوق يومياً والفلوس كالشمس في وضح النهار.. صدقني لا داعي لعدّ الأوراق النقدية وإضاعة وقتك الثمين!»
              </strong>
              المراجع ابتسم بكسل، ولم يفتح الخزنة واكتفى بكتابة: «تمت المطابقة شفهياً».
            </p>
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs text-destructive font-medium">
              الكارثة: بعد شهرين اكتُشف عجز بقيمة 800 ألف ريال! تم فصل المراجع فوراً وتشويه سمعته لغياب العناية المهنية الواجبة.
            </div>
          </div>

          {/* Situation B: Sharp Professional Skepticism */}
          <div className="rounded-2xl border border-success/30 bg-success/[0.04] p-5 sm:p-6 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-success/20 pb-2.5">
              <div className="flex items-center gap-2 text-success font-black text-sm sm:text-base">
                <ShieldCheck className="w-5 h-5 text-success shrink-0" />
                <span>المشهد الثاني: المراجع المحترف (المسلح بالشك المهني)</span>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[11px] font-bold">
                شك مهني راقٍ
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              استمع للمدير بكل احترام وشرب القهوة معه، ثم ابتسم وقال بدبلوماسية:
              <br />
              <strong className="text-success mt-1 block">
                «ثقتنا بك كبيرة وأمانتك معروفة.. ولكن لإثبات هذا الانضباط المالي المشرف في تقريرنا لمجلس الإدارة، سنقوم فوراً بالجرد الفعلي للنقدية ومطابقة كشف البنك المباشر!»
              </strong>
              قام بالجرد، اكتشف قيداً معلقاً منذ أسبوع وتم تصحيحه فوراً قبل أن يتحول إلى أزمة!
            </p>
            <div className="p-3 rounded-xl bg-success/10 border border-success/20 text-xs text-success font-medium">
              النتيجة: إشادة رسمية من لجنة المراجعة، واحترام مضاعف من مدير الخزينة الذي رأى مراجعاً يحميه بأعلى مهنية.
            </div>
          </div>
        </div>

        {/* Conclusion Callout */}
        <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 flex items-center gap-3">
          <Lightbulb className="w-5 h-5 text-warning shrink-0" />
          <p className="text-xs sm:text-sm text-foreground/90 font-medium">
            <strong>القاعدة المهنية:</strong> الشك المهني ليس اتهاماً للآخرين.. بل هو <strong>«الاطمئنان القاطع بالقرائن المستقلة»</strong> التي تصنع تقريراً موثوقاً يحمي الجميع.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. THE 8 FOUNDATIONAL TOPICS FOR THE AUDITOR MINDSET & SKEPTICISM         */}
      {/* ========================================================================= */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <span>الموضوعات الثمانية لعقلية المراجع والشك المهني</span>
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground">
              المنظومة المعرفية المتكاملة التي تبني طريقة تفكيرك وتحميك من الفخاخ والانطباعات:
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            <button
              type="button"
              onClick={() => setActiveTopicTab("all")}
              className={cn(
                "px-3 py-1 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer",
                activeTopicTab === "all"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              )}
            >
              عرض الكل (8)
            </button>
            {stage2TopicsList.map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTopicTab(t.id)}
                className={cn(
                  "px-2.5 py-1 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1",
                  activeTopicTab === t.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                <span>#{t.number}</span>
                <span className="hidden md:inline">{t.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* The 8 Topics Cards Grid */}
        <div className="grid grid-cols-1 gap-1.5">
          {filteredTopics.map((topic) => {
            const IconComp = topic.icon;

            return (
              <div
                key={topic.id}
                className="rounded-3xl border border-border/80 bg-card p-5 sm:p-6 space-y-4 shadow-sm hover:border-primary/40 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3">
                  <div className="flex items-start gap-3">
                    <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border mt-0.5", topic.colorClass)}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                          الموضوع {topic.number} من 8
                        </span>
                        <h5 className="text-base sm:text-lg font-black text-foreground">
                          {topic.title}
                        </h5>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                        {topic.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                  {topic.content.summary}
                </p>

                {/* Dynamic Content Based on Topic */}
                {/* 1. Key Points */}
                {"keyPoints" in topic.content && topic.content.keyPoints && (
                  <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2">
                    <span className="text-xs font-bold text-primary block">ركائز التفكير الرقابي الذكي:</span>
                    <ul className="text-xs sm:text-sm space-y-1.5 pr-4 list-disc text-foreground/90 leading-relaxed">
                      {topic.content.keyPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 2. Root Cause 5 Whys */}
                {"technique" in topic.content && topic.content.technique && (
                  <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2">
                    <span className="text-xs font-black text-foreground flex items-center gap-1.5 text-primary">
                      <Search className="w-4 h-4 text-primary" />
                      <span>{topic.content.technique.title}</span>
                    </span>
                    <div className="space-y-1.5 pr-2 border-r-2 border-primary/40 text-xs sm:text-sm text-foreground/90">
                      {topic.content.technique.steps.map((st, i) => (
                        <div key={i} className="py-0.5">
                          {st}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Rules of Skepticism */}
                {"rules" in topic.content && topic.content.rules && (
                  <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2">
                    <span className="text-xs font-bold text-primary block">قواعد الشك المهني التطبيقية:</span>
                    <ul className="text-xs sm:text-sm space-y-1.5 pr-4 list-disc text-foreground/90 leading-relaxed">
                      {topic.content.rules.map((rl, i) => (
                        <li key={i}>{rl}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 4. Comparison (Objectivity vs Independence) */}
                {"comparison" in topic.content && topic.content.comparison && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.content.comparison.map((cmp, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2">
                        <div className="flex items-center justify-between gap-1">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{cmp.term}</strong>
                          <Badge variant="outline" className="text-[10px] font-bold border-primary/30 text-primary">
                            {cmp.badge}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{cmp.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 5. Integrity & Confidentiality Pillars */}
                {"pillars" in topic.content && topic.content.pillars && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.content.pillars.map((pl, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <strong className="text-xs sm:text-sm font-black text-foreground block text-primary">{pl.title}</strong>
                        <p className="text-xs text-muted-foreground leading-relaxed">{pl.points}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 6. Due Professional Care Elements */}
                {"elements" in topic.content && topic.content.elements && (
                  <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2">
                    <span className="text-xs font-bold text-primary block">معايير ممارسة العناية الواجبة:</span>
                    <ul className="text-xs sm:text-sm space-y-1.5 pr-4 list-disc text-foreground/90 leading-relaxed">
                      {topic.content.elements.map((el, i) => (
                        <li key={i}>{el}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 7. Cognitive Biases */}
                {"biases" in topic.content && topic.content.biases && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {topic.content.biases.map((b, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-secondary/30 border border-border/70 space-y-1.5">
                        <strong className="text-xs font-black text-foreground block text-destructive">{b.name}</strong>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <strong className="text-foreground">الفخ:</strong> {b.trap}
                        </p>
                        <p className="text-xs text-primary font-medium bg-primary/5 p-2 rounded-xl border border-primary/15">
                          {b.defense}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 8. Inquiry Framework & Triangulation */}
                {"inquiryFramework" in topic.content && topic.content.inquiryFramework && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                      {topic.content.inquiryFramework.map((inq, idx) => (
                        <div key={idx} className="p-3.5 rounded-2xl bg-secondary/30 border border-border/70 space-y-1">
                          <strong className="text-xs font-black text-foreground block text-primary">{inq.type}</strong>
                          <span className="text-[11px] text-muted-foreground block">{inq.purpose}</span>
                          <p className="text-xs font-mono text-foreground/90 bg-background/80 p-2 rounded-lg border border-border/70">
                            {inq.example}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Triangulation Box */}
                    {topic.content.triangulation && (
                      <div className="p-4 rounded-2xl bg-primary/[0.04] border border-primary/20 space-y-2">
                        <span className="text-xs font-black text-primary block">
                          {topic.content.triangulation.title}
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-foreground/90">
                          <div className="p-2.5 rounded-xl bg-card border border-border/70 font-medium">
                            {topic.content.triangulation.pillar1}
                          </div>
                          <div className="p-2.5 rounded-xl bg-card border border-border/70 font-medium">
                            {topic.content.triangulation.pillar2}
                          </div>
                          <div className="p-2.5 rounded-xl bg-card border border-border/70 font-medium">
                            {topic.content.triangulation.pillar3}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Golden Pill */}
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-2 text-xs font-bold text-primary">
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>{topic.content.goldenPill}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. 30-YEAR EXPERT COACHING CAPSULE (GOLDEN PRO-TIP)                       */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-warning/30 bg-gradient-to-r from-card via-card to-warning/[0.05] p-5 sm:p-6 space-y-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warning/15 text-warning flex items-center justify-center shrink-0 border border-warning/25">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-black text-foreground">
                كبسولة الممارسة الميدانية الرصينة في كبرى لجان المراجعة والشركات
              </h4>
              <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-xs font-bold px-2 py-0.5">
                Pro Tip
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              القاعدة الذهبية التي تحمي مصداقيتك وتجعلك رقماً صعباً أمام مجالس الإدارة
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed bg-background/80 p-3.5 rounded-xl border border-border/80">
          «المراجع الذي يكتفي بما يُقال له شفهياً في الاجتماعات هو مراجع يوقع شهادة وفاته المهنية بيده! اجعل شعارك الدائم في كل مهمة: <strong className="text-foreground">«كلامك على الرأس والعين.. ولكن ورقتي تثبت وأريد أن أرى الدليل المستقل»</strong>. الإفادات الشفهية تزول مع الرياح عند وقوع الأزمات، والقرائن الرقمية والمستندية وحدها هي التي تحمي الشركة وتحميك شخصياً أمام لجنة المراجعة.»
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 5. GAMIFIED MICRO-CHALLENGE (INTERACTIVE TRAINEE SCENARIO)                */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border/60 pb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary font-black text-base">
              <span>تحدي الميدان التفاعلي: سيناريو فحص مصاريف سفر المدير التنفيذي</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              اختبر مهارات الشك المهني وتجنب الفخاخ الإدراكية لتربح 100 نقطة خبرة (XP):
            </p>
          </div>

          <Badge className="bg-primary/10 text-primary border border-primary/25 text-xs font-bold px-3 py-1">
            +100 XP نقطة مهارة
          </Badge>
        </div>

        {/* Question Situation */}
        <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 text-xs sm:text-sm font-medium leading-relaxed">
          <strong>الموقف الميداني الواقعي:</strong>
          <br />
          أثناء مراجعة مصاريف السفر والانتدابات، وجدت فاتورة فندق بقيمة 45,000 ريال باسم الرئيس التنفيذي دون إرفاق تذاكر السفر أو جدول أعمال المؤتمر. ذهبت لمدير مكتبه، فقال لك بابتسامة عريضة:
          <br />
          <span className="text-foreground font-bold text-sm block mt-1">
            «أنت تعرف معالي الرئيس ومكانته الرفيعة.. لقد كانت رحلة سرية لجلب استثمار بـ 50 مليوناً للشركة! عيب أن نطلب منه أوراق صعود الطائرة وفواتير تفصيلية، وقع الفاتورة وتوكل على الله!»
          </span>
          <br />
          <strong>كيف تتصرف كمدقق داخلي محترف يمارس الشك المهني والموضوعية والعناية الواجبة دون تصادم؟</strong>
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {[
            {
              text: "أعتمد الفاتورة وأغلق الملاحظة فوراً احتراماً لمكانة الرئيس وسرية الصفقة الاستثمارية الضخمة.",
              isCorrect: false,
              feedback: "خطأ مهني جسيم! لقد وقعت في «فخ الهالة والسلطة» وأسقطت العناية المهنية الواجبة؛ لا أحد فوق سياسات الرقابة المعتمدة."
            },
            {
              text: "أتوجه فوراً لمكتب الرئيس التنفيذي وأتهمه باختلاس أموال الشركة والتهرب من تقديم الفواتير.",
              isCorrect: false,
              feedback: "خطأ في السلوك المهني! الشك المهني ليس اتهاماً عشوائياً، والصدام المباشر دون أدلة ينسف الشراكة المهنية ويفقدك هيبتك."
            },
            {
              text: "أشكر مدير المكتب على التوضيح، وأشير بلباقة إلى أن لائحة السفر المعتمدة من مجلس الإدارة تلزم بإرفاق إثباتات السفر لكافة المستويات دون استثناء لحماية الجميع، وأطلب التنسيق للحصول على تأكيد خطي رسمي وتذاكر الرحلة أو إثباتها من وكالة السفر المعتمدة.",
              isCorrect: true,
              feedback: "صحيح 100%! هذا هو التطبيق النموذجي للشك المهني: دبلوماسية راقية، تمسك صارم باللائحة، وممارسة التثليث عبر وكالة السفر لحماية الرئيس والشركة معاً."
            }
          ].map((option, idx) => {
            const isSelected = selectedAnswer === idx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={cn(
                  "w-full text-right p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer text-foreground",
                  isSelected && option.isCorrect
                    ? "bg-success/10 border-success/40 shadow-xs"
                    : isSelected && !option.isCorrect
                      ? "bg-destructive/10 border-destructive/40"
                      : "bg-card border-border/80 hover:bg-secondary/60 hover:border-primary/40"
                )}
              >
                <span className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold mt-0.5 border transition-colors",
                  isSelected && option.isCorrect
                    ? "bg-success text-success-foreground border-success"
                    : isSelected && !option.isCorrect
                      ? "bg-destructive text-destructive-foreground border-destructive"
                      : "border-muted-foreground/30 bg-secondary text-muted-foreground"
                )}>
                  {isSelected ? (option.isCorrect ? "✓" : "✗") : idx + 1}
                </span>

                <div className="space-y-1">
                  <span>{option.text}</span>
                  {hasSubmittedAnswer && isSelected && (
                    <p className={cn(
                      "text-xs font-bold pt-1",
                      option.isCorrect ? "text-success" : "text-destructive"
                    )}>
                      {option.feedback}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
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

      {/* Collapsed/Expanded Advanced Content */}
      {isAdvancedExpanded && (
        <div className="p-6 border-t border-border/70 space-y-6 bg-secondary/[0.12] animate-in fade-in duration-200">
          {/* Top Navigation Banner with Prominent Return Button */}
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

          {/* Grid of 4 In-Depth Advanced Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Module 1: Cognitive Biases */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 1: علم النفس الإدراكي
                </Badge>
                <BrainCircuit className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                فخاخ التحيز اللاواعي وعمى المراجع في فحص الأدلة الرقابية
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                دراسة العوامل النفسية التي تؤدي إلى فشل المراجع في كشف التجاوزات الصريحة:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>الانحياز التأكيدي (Confirmation Bias):</strong> البحث عن مستندات تدعم صحة المعاملة وإهمال القرائن السلبية.</li>
                <li><strong>أثر الهالة والمكانة (Halo Effect):</strong> الاقتناع بإفادة مسؤول رفيع لمجرد سمعته المؤسسية دون فحص الأدلة.</li>
                <li><strong>فخ الإرهاق الذهني (Decision Fatigue):</strong> تمرير عينات التدقيق المتأخرة دون فحص دقيق بسبب استنزاف التركيز.</li>
              </ul>
            </div>

            {/* Module 2: Forensic Interviewing */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-info/10 text-info border border-info/20 text-xs font-bold">
                  المحور المتقدم 2: المقابلات الاستقصائية
                </Badge>
                <MessageSquare className="w-4 h-4 text-info" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                تكتيكات المقابلات الاستقصائية المتقدمة وتحليل الإفادات (SCAN Method)
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                تحويل جلسة الاستفسار الرقابي إلى أداة لكشف الحقائق دون إثارة العداء:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>تحليل بنية العبارات (Statement Analysis):</strong> رصد قفزات الزمن غير المبررة واستخدام صيغ المبني للمجهول.</li>
                <li><strong>المقابلة المعرفية (Cognitive Interviewing):</strong> إعادة بناء السياق الحسي للموظف لاسترجاع الوقائع غير المدونة.</li>
                <li><strong>تثليث الأقوال:</strong> مقارنة إفادات 3 موظفين في نفس العملية لرصد التناقضات والفجوات التفسيرية.</li>
              </ul>
            </div>

            {/* Module 3: Skepticism Calibration */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-success/10 text-success border border-success/20 text-xs font-bold">
                  المحور المتقدم 3: معايرة الشك
                </Badge>
                <Scale className="w-4 h-4 text-success" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                مصفوفة معايرة الشك المهني (Skepticism Calibration: Constructive vs Paranoia)
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                ضبط بوصلة الشك المهني لتجنب التعطيل وبناء شراكة مبنية على الاحترام والمصداقية:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>الشك الصحي (Constructive Skepticism):</strong> الاستفسار الممنهج وطلب الأدلة بحياد وتواضع معرفي.</li>
                <li><strong>الشك المعطّل (Destructive Paranoia):</strong> افتراض سوء النية المسبق مما يؤدي لانغلاق الإدارات ورفض التعاون.</li>
                <li><strong>إدارة المقاومة:</strong> بروتوكول تحويل الموظف الدفاعي إلى شريك يشارك طوعاً في كشف ثغرات نظامه.</li>
              </ul>
            </div>

            {/* Module 4: Evidence Triangulation */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-warning/10 text-warning border border-warning/20 text-xs font-bold">
                  المحور المتقدم 4: تثليث الأدلة
                </Badge>
                <ShieldCheck className="w-4 h-4 text-warning" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                بروتوكول تثليث الأدلة المتناقضة والقرائن الظرفية (Circumstantial Corroboration)
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                بناء ملف إثبات لا يقبل الدحض عند تعارض الإفادات الشفهية مع سجلات النظام:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>الأدلة الرقمية المستقلة:</strong> مطابقة سجلات البصمة، وكاميرات المراقبة، وحركات بطاقات الدخول (Access Logs).</li>
                <li><strong>تأكيدات الأطراف الخارجية (Third-Party Confirmations):</strong> طلب مصادقات مستقلة من البنوك والموردين والعملاء.</li>
                <li><strong>مذكرة الشبهات المبررة:</strong> صياغة تقرير أولي متوازن يمهد للتحقيق الجنائي عند رصد قرائن احتيال حقيقية.</li>
              </ul>
            </div>
          </div>

          {/* Complex Scenario */}
          <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-primary" />
              <h4 className="text-sm sm:text-base font-black text-foreground">
                سيناريو معقد للمحترفين: الجرد الدفتري السليم مع عجز فعلي مدفون في المستودعات
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong>الموقف:</strong> قدم مدير المستودع تقارير جرد دورية تظهر مطابقة تامة 100% بين الرصيد الدفتري والفعلي لمدة 3 سنوات. مارس المراجع الشك المهني المتقدم ولاحظ أن نسبة التلف صفر، وهو أمر غير واقعي في قطاع التجزئة. أجرى فحصاً تتبعياً مفاجئاً خارج أوقات الدوام وطلب فتح الصناديق في الرفوف الخلفية العالية.
            </p>
            <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/25 text-xs text-foreground space-y-1">
              <span className="font-bold text-destructive block">النتيجة والتحليل الرقابي:</span>
              <p>
                اكتشاف صناديق فارغة معبأة بالرمل للحفاظ على الوزن في الرفوف العالية لتغطية عجز بقيمة 1.8 مليون ريال ناتج عن سرقة منظمة. الشك المهني وعدم افتراض صحة السجلات الورقية أنقذ المنشأة من تفاقم الخسائر وأثبت أن التطابق التام غير المبرر مؤشر خطر حرج (Red Flag).
              </p>
            </div>
          </div>

          {/* Bottom Return Button */}

        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={2}
          stageTitle="المرحلة 2: عقلية المراجع والشك المهني"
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

