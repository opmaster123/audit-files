// src/components/internal-audit/Stage1BeginnerView.tsx
// Redesigned Stage 1: "التأسيس وبناء العقلية المهنية - المراجعة الداخلية وصناعة القيمة"
// Crafted by a 30-year veteran Internal Audit Expert for beginners & professionals alike.
// Upgraded with Competitor-Grade Visual Architecture (Editorial Hero, Arched Visual Frame,
// Rotating Stamp Badge, Connected Dotted Journey Strip, 60-Second Curiosity Hook,
// Interactive Mindset Gauges, and Numbered Bento Mastery Cards) using 100% Tailwind Config Tokens.

import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  Copy,
  BookOpen,
  Check,
  Scale,
  Target,
  Layers,
  Compass,
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  Briefcase,
  Eye,
  Building2,
  Zap,
  HelpCircle,
  FolderOpen,
  Download,
  Search,
  Rocket,
  Clock,
  ZoomIn,
  Play,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import AuditorToolkitSheet from "./AuditorToolkitSheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";

interface Stage1BeginnerViewProps {
  stageContent: StagePedagogicalContent;
  progressRecord: StageProgressRecord;
  onUpdateProgress: (updated: StageProgressRecord) => void;
  nextStageTitle?: string;
  onNavigateStage: (stageNum: number, defaultSubTab?: string) => void;
  onOpenAiMentor?: () => void;
  completedItems?: Record<string, boolean>;
  onMarkCompleted?: (key: string, label: string) => void;
  handlePrintFullStageDossier?: () => void;
  existingReview?: unknown;
  setIsRatingModalOpen: (open: boolean) => void;
  renderDeepDiveContent?: React.ReactNode;
  onOpenToolkit?: () => void;
}

export default function Stage1BeginnerView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle: _nextStageTitle,
  onNavigateStage: _onNavigateStage,
  onOpenAiMentor: _onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview: _existingReview,
  setIsRatingModalOpen: _setIsRatingModalOpen,
  renderDeepDiveContent: _renderDeepDiveContent,
  onOpenToolkit
}: Stage1BeginnerViewProps) {
  const [isLocalToolkitOpen, setIsLocalToolkitOpen] = useState<boolean>(false);
  const [isHeroImageModalOpen, setIsHeroImageModalOpen] = useState<boolean>(false);

  // Interactive Mindset Lens Filter ("both" | "police" | "partner")
  const [mindsetLens, setMindsetLens] = useState<"both" | "police" | "partner">("both");

  // Track mastered topics out of 7 for interactive curiosity & gamified progression
  const [masteredTopics, setMasteredTopics] = useState<Record<string, boolean>>(() => ({
    "topic-1": Boolean(completedItems["stage_1_topic_1"]),
    "topic-2": Boolean(completedItems["stage_1_topic_2"]),
    "topic-3": Boolean(completedItems["stage_1_topic_3"]),
    "topic-4": Boolean(completedItems["stage_1_topic_4"]),
    "topic-5": Boolean(completedItems["stage_1_topic_5"]),
    "topic-6": Boolean(completedItems["stage_1_topic_6"]),
    "topic-7": Boolean(completedItems["stage_1_topic_7"]),
  }));

  const masteredCount = useMemo(
    () => Object.values(masteredTopics).filter(Boolean).length,
    [masteredTopics]
  );

  const handleToggleTopicMastery = (topicId: string, topicTitle: string, topicNum: number) => {
    const nextState = !masteredTopics[topicId];
    const nextMap = { ...masteredTopics, [topicId]: nextState };
    setMasteredTopics(nextMap);

    if (onMarkCompleted) {
      onMarkCompleted(`stage_1_topic_${topicNum}`, topicTitle);
    }

    if (nextState) {
      toast.success(`تم إتقان الركيزة #${topicNum}: "${topicTitle.split("|")[0].trim()}" (+25 XP) ✓`);
      const countNow = Object.values(nextMap).filter(Boolean).length;
      if (countNow === 7 && !progressRecord.explanationRead) {
        onUpdateProgress({
          ...progressRecord,
          explanationRead: true,
          isCompleted: Boolean(progressRecord.quizPassed && progressRecord.templatesViewed)
        });
      }
    }
  };

  const handleOpenToolkit = () => {
    if (onOpenToolkit) {
      onOpenToolkit();
    } else {
      setIsLocalToolkitOpen(true);
    }
  };



  // Micro-Challenge State (Gamified question on the Auditor Mindset)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);


  // Active topic filter/tab in the 7 topics suite
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: Optional section for advanced specialists (IIA GIAS 2024 / COSO)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Smooth scroll helper for Connected Dotted Journey Strip
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage1-optional-standards-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info("تمت العودة للمسار التدريبي المبسط بنجاح ✓");
  };


  // Handle micro-challenge selection
  const handleSelectOption = (idx: number) => {
    setSelectedAnswer(idx);
    setHasSubmittedAnswer(true);

    if (idx === 2) {
      toast.success("إجابة احترافية نموذجية! (+100 XP) لقد جسدت عقلية المراجع الشريك المستقل 🛡️");
      if (onMarkCompleted) {
        onMarkCompleted("stage_1_micro_challenge", "تحدي العقلية المهنية: حماية الاستقلالية وصناعة القيمة");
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
      toast.error("إجابة غير موفقة! راجع التوجيه المهني واكتشف لماذا تُعد هذه الإجابة فخاً مهنياً.");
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
    toast.success("تم استيعاب أساسيات المحطة الأولى بنجاح! (+50 XP)");
  };

  // The 7 Topics Data (100% preserved content + unified Tailwind config color tokens)
  const coreTopicsList = [
    {
      id: "topic-1",
      number: 1,
      code: "01",
      title: "مفهوم المراجعة الداخلية وتطور المهنة | Internal Audit Concept & Evolution",
      subtitle: "من تدقيق الدفاتر وكشف السرقات إلى الشريك الاستراتيجي ومستشار القيمة",
      icon: Compass,
      colorClass: "text-sky-700 bg-sky-600/10 border-sky-500/30",
      theme: {
        cardGradient: "bg-gradient-to-br from-sky-50/90 via-card to-card",
        border: "border-sky-200/90 hover:border-sky-500/60",
        badge: "bg-sky-100 text-sky-900 border-sky-300/80",
        innerBox: "bg-sky-50/70 border-sky-200/80 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-sky-600/10 text-sky-700 border-sky-500/30",
        filterActive: "bg-sky-600 text-sky-700-foreground shadow-xs",
        filterInactive: "bg-sky-50/80 text-sky-900 hover:bg-sky-100 border border-sky-200/80"
      },
      content: {
        summary: "المراجعة الداخلية اليوم لم تعد تدقيقاً محاسبياً تقليدياً في فواتير قديمة، بل أصبحت نشاطاً مستقلاً وموضوعياً يقدم تأكيداً واستشارات لحماية وتعزيز القيمة المؤسسية ومساعدة الإدارة على تحقيق أهدافها.",
        keyPoints: [
          "القرن الماضي (البدايات): كانت تقتصر على المطابقة الحسابية للقيود وكشف الاختلاسات اليدوية.",
          "المرحلة الانتقالية: التركيز على مراجعة الامتثال للسياسات الورقية والقوانين الشكلية.",
          "عصر المعايير الحديثة (IIA 2024): مراجعة مبنية على المخاطر (Risk-Based)، تقييم الاستراتيجية والحوكمة، واستخدام أدوات تحليل البيانات والذكاء الاصطناعي لخلق قيمة للمنشأة."
        ],
        goldenPill: "المراجع الحديث لا يسأل: «هل التوقيع موجود على الورقة؟» بل يسأل: «هل هذه العملية تساعد المنشأة على تحقيق أهدافها بأمان ودون هدر؟»"
      }
    },
    {
      id: "topic-2",
      number: 2,
      code: "02",
      title: "الفرق بين المراجعة الداخلية والخارجية | Internal vs External Audit",
      subtitle: "مقارنة عملية حاسمة بين النظرة الداخلية التشغيلية والنظرة الخارجية المالية",
      icon: Scale,
      colorClass: "text-info bg-info/10 border-info/30",
      theme: {
        cardGradient: "bg-gradient-to-br from-info/5 via-card to-card",
        border: "border-info/30 hover:border-info/60",
        badge: "bg-info/10 text-info border-info/30",
        innerBox: "bg-info/5 border-info/25 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-info/15 text-info border-info/30",
        filterActive: "bg-info text-info-foreground shadow-xs",
        filterInactive: "bg-info/10 text-info hover:bg-info/20 border border-info/30"
      },
      content: {
        summary: "كلاهما مراجع، لكن الأهداف والجمهور والنطاق مختلفان تماماً؛ المراجع الداخلي شريك حماية وتطوير من داخل المنشأة، بينما الخارجي مدقق مستقل لإبداء الرأي في القوائم المالية لصالح المساهمين والجمهور.",
        tableData: [
          { aspect: "الجمهور المستهدف", internal: "مجلس الإدارة، لجنة المراجعة، والإدارة التنفيذية", external: "المساهمون، البنوك، المستثمرون، والجهات الرقابية" },
          { aspect: "الهدف الرئيسي", internal: "تحسين العمليات، إدارة المخاطر، وحماية الأصول", external: "إبداء رأي فني محايد في عدالة القوائم المالية" },
          { aspect: "نطاق الفحص", internal: "شامل: تشغيلي، استراتيجي، سيبراني، مالي، وموارد بشرية", external: "مالي ومحاسبي (العمليات ذات الأثر المالي الجوهري)" },
          { aspect: "التوقيت والنظرة", internal: "مستمر واستباقي للمستقبل (Proactive & Forward-looking)", external: "دوري وسنوي يركز على أحداث ماضية (Historical)" }
        ],
        goldenPill: "المراجع الخارجي يشبه الفاحص السنوي لسيارتك ليعطيك رخصة السير، بينما المراجع الداخلي هو مهندس الصيانة المرافق لك في الرحلة لحمايتك من الأعطال المفاجئة."
      }
    },
    {
      id: "topic-3",
      number: 3,
      code: "03",
      title: "الفرق بين المراجعة والرقابة والتفتيش | Audit vs Control vs Inspection",
      subtitle: "الثلاثية التي يخلط فيها 90% من المبتدئين.. كيف تميز بينهم بدقة؟",
      icon: HelpCircle,
      colorClass: "text-warning bg-warning/15 border-warning/30",
      theme: {
        cardGradient: "bg-gradient-to-br from-warning/10 via-card to-card",
        border: "border-warning/35 hover:border-warning/70",
        badge: "bg-warning/15 text-foreground border-warning/40",
        innerBox: "bg-warning/10 border-warning/30 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-warning/15 text-warning border-warning/35",
        filterActive: "bg-warning text-warning-foreground shadow-xs",
        filterInactive: "bg-warning/10 text-foreground hover:bg-warning/20 border border-warning/30"
      },
      content: {
        summary: "الخلط بين هذه المفاهيم هو السبب الرئيسي لنفور الموظفين من المراجع؛ فهم الفرق يمنحك الهيبة والاحترام والقبول في كافة الإدارات.",
        definitions: [
          {
            term: "1. الرقابة الداخلية (Internal Control)",
            desc: "السياسات والصمامات التي تضعها وتطبقها الإدارة التنفيذية نفسها لمنع الأخطاء وضبط الأعمال (مثل: طلب توقيعين على الشيكات، كلمات المرور، وفصل المهام). الإدارة هي من تملك الرقابة.",
            badge: "تملكها الإدارة التنفيذية"
          },
          {
            term: "2. التفتيش (Inspection)",
            desc: "إجراء إداري وتحقيقي يبحث في واقعة محددة للبحث عن مذنب أو مخالفة وتوقيع الجزاء والعقوبة. نظرته ضيقة وتصيدية ولحظية تركز على إدانة الأشخاص.",
            badge: "إجراء تصيدي وعقابي"
          },
          {
            term: "3. المراجعة الداخلية (Internal Audit)",
            desc: "تقييم موضوعي ومستقل لمنظومة الرقابة بأكملها؛ هل تعمل بكفاءة؟ وهل تعالج المخاطر؟ دورها تشخيصي وقائي لبناء الحلول ومعالجة الأسباب الجذرية، ولا تملك سلطة عقابية.",
            badge: "تقييم مستقل وقائي وبناء"
          }
        ],
        goldenPill: "المفتش يبحث عن: «من أخطأ لمعاقبته؟».. أما المراجع الداخلي فيبحث عن: «لماذا سمح النظام بحدوث هذا الخطأ؟ وكيف نحمي المنشأة من تكراره؟»"
      }
    },
    {
      id: "topic-4",
      number: 4,
      code: "04",
      title: "دور المراجع في حماية الأصول وتحسين الأداء | Safeguarding Assets & Performance Improvement",
      subtitle: "المعادلة المزدوجة: صمام أمان وقائي ومحرك لرفع الكفاءة والإنتاجية",
      icon: ShieldCheck,
      colorClass: "text-success bg-success/10 border-success/30",
      theme: {
        cardGradient: "bg-gradient-to-br from-sky-50/90 via-card to-card",
        border: "border-sky-300/80 hover:border-success/60",
        badge: "bg-sky-100 text-sky-900 border-sky-300/80",
        innerBox: "bg-sky-50/70 border-sky-200/80 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-success/15 text-success border-success/30",
        filterActive: "bg-success text-success-foreground shadow-xs",
        filterInactive: "bg-sky-50/80 text-sky-900 hover:bg-sky-100 border border-sky-200/80"
      },
      content: {
        summary: "المراجع الداخلي المحترف لا يكتفي بحماية الخزينة والمخازن، بل يمتد دوره لحماية كافة أصول المنشأة والمساهمة الفاعلة في ترشيد التكاليف ورفع كفاءة العمليات.",
        dimensions: [
          {
            title: "حماية الأصول الشاملة (Asset Safeguarding)",
            items: [
              "الأصول المادية: المخزون، المعدات، النقدية، والأصول الثابتة من السرقة والتلف والهدر.",
              "الأصول الرقمية والمعلوماتية: بيانات العملاء الحساسة، أمن الأنظمة السحابية، والملكية الفكرية.",
              "أصل السمعة المؤسسية: حماية العلامة التجارية من الغرامات التنظيمية والفضائح الإدارية."
            ]
          },
          {
            title: "تحسين الأداء التشغيلي (Performance Improvement)",
            items: [
              "كشف الهدر والوقت الضائع في سلاسل الإمداد ومسارات الموافقات البيروقراطية.",
              "إلغاء التكرار والازدواجية بين الإدارات في مراجعة البيانات والفواتير.",
              "اقتراح أتمتة العمليات اليدوية لتسريع خدمة العملاء وتقليل التكاليف التشغيلية."
            ]
          }
        ],
        goldenPill: "حماية الأصول تبني الجدران العازلة للمنشأة، وتحسين الأداء يفتح الأبواب لزيادة الأرباح والنمو."
      }
    },
    {
      id: "topic-5",
      number: 5,
      code: "05",
      title: "خدمات التأكيد والاستشارات | Assurance vs Consulting Services",
      subtitle: "الخدمتان الأساسيتان للمراجعة وفق المعايير الدولية IIA GIAS",
      icon: Briefcase,
      colorClass: "text-indigo-700 bg-sky-100 border-sky-300",
      theme: {
        cardGradient: "bg-gradient-to-br from-accent/60 via-card to-card",
        border: "border-sky-300/80 hover:border-sky-500/60",
        badge: "bg-accent text-accent-foreground border-sky-300/80",
        innerBox: "bg-accent/50 border-sky-200/80 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-sky-600/10 text-sky-700 border-sky-500/30",
        filterActive: "bg-sky-600 text-sky-700-foreground shadow-xs",
        filterInactive: "bg-accent/70 text-accent-foreground hover:bg-accent border border-sky-200/80"
      },
      content: {
        summary: "تقدم المراجعة نوعين من الخدمات لكل منهما طبيعته الخاصة؛ والسر يكمن في تقديم الاستشارة المفيدة دون التورط في اتخاذ قرارات تنفيذية تفقدك الاستقلالية.",
        services: [
          {
            name: "خدمات التأكيد (Assurance Services)",
            type: "علاقة ثلاثية الأطراف",
            parties: "1. المراجع الداخلي • 2. الإدارة المفحوصة • 3. لجنة المراجعة ومجلس الإدارة (المستفيد)",
            desc: "فحص موضوعي مستقل للأدلة لتقديم تقييم موثق حول كفاية الضوابط وفاعلية إدارة المخاطر.",
            example: "مثال: مراجعة دورة المشتريات للتأكد من تطبيق سياسة المناقصات المعتمدة ورفع تقرير للجنة التدقيق."
          },
          {
            name: "خدمات الاستشارات (Consulting Services)",
            type: "علاقة ثنائية الأطراف",
            parties: "1. المراجع الداخلي • 2. الإدارة المستفيدة (التي طلبت النصح والمشورة)",
            desc: "خدمات استشارية مبنية على طلب الإدارة لتقديم الرأي والتدريب وتسهيل تقييم المخاطر دون إصدار تأكيد رسمي.",
            example: "مثال: تقديم النصح والمشورة في تصميم الضوابط الرقابية عند تطبيق برنامج ERP جديد، دون إدارة المشروع."
          }
        ],
        goldenPill: "القاعدة المهنية الذهبية: «انصح، أرشد، درّب، ولكن إياك أن تتخذ القرار التنفيذي أو توقع نيابة عن الإدارة!»"
      }
    },
    {
      id: "topic-6",
      number: 6,
      code: "06",
      title: "العلاقة بين المراجعة والحوكمة وإدارة المخاطر | GRC Integration",
      subtitle: "المراجعة كخط ثالث مستقل يراقب تكامل منظومة الحوكمة والمخاطر",
      icon: Layers,
      colorClass: "text-info bg-info/10 border-info/30",
      theme: {
        cardGradient: "bg-gradient-to-br from-info/5 via-sky-50/40 to-card",
        border: "border-info/30 hover:border-info/60",
        badge: "bg-info/10 text-info border-info/30",
        innerBox: "bg-info/5 border-info/25 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-info/15 text-info border-info/30",
        filterActive: "bg-info text-info-foreground shadow-xs",
        filterInactive: "bg-info/10 text-info hover:bg-info/20 border border-info/30"
      },
      content: {
        summary: "المراجعة الداخلية لا تعمل في جزيرة منعزلة، بل هي الركيزة الثالثة في مثلث الحوكمة والمخاطر والالتزام (GRC)؛ تراقب وتطمئن المجلس أن الجميع يلتزم بدوره.",
        elements: [
          { role: "الحوكمة (Governance)", desc: "تحدد الاتجاه والسياسات وتوزيع السلطات من مجلس الإدارة." },
          { role: "إدارة المخاطر (Risk Management)", desc: "ترصد وتقيم التهديدات التي قد تعيق تحقيق أهداف المنشأة." },
          { role: "الرقابة الداخلية (Internal Control)", desc: "الإجراءات العملية لمنع وضبط تلك المخاطر في العمليات." },
          { role: "المراجعة الداخلية (Internal Audit)", desc: "التقييم المستقل الشامل: هل الحوكمة والمخاطر والرقابة تعمل بكفاءة؟" }
        ],
        goldenPill: "المراجعة الداخلية هي مرآة الحوكمة النزيهة؛ تكشف للإدارة العليا حقيقة ما يدور في أرض الميدان دون رتوش."
      }
    },
    {
      id: "topic-7",
      number: 7,
      code: "07",
      title: "ركائز صناعة القيمة المضافة | Value Creation Pillars",
      subtitle: "كيف تقيس لجنة المراجعة العائد الحقيقي على الاستثمار في إدارة المراجعة (ROI)؟",
      icon: Zap,
      colorClass: "text-warning bg-warning/15 border-warning/35",
      theme: {
        cardGradient: "bg-gradient-to-br from-warning/10 via-sky-50/35 to-card",
        border: "border-warning/35 hover:border-warning/70",
        badge: "bg-warning/15 text-foreground border-warning/40",
        innerBox: "bg-warning/10 border-warning/30 text-foreground",
        goldenPill: "bg-warning/15 border-warning/40 text-foreground",
        iconBg: "bg-warning/15 text-warning border-warning/35",
        filterActive: "bg-warning text-warning-foreground shadow-xs",
        filterInactive: "bg-warning/10 text-foreground hover:bg-warning/20 border border-warning/30"
      },
      content: {
        summary: "المراجعة التي تكتفي بملء نماذج روتينية عبء وتكلفة إضافية على الشركة؛ أما المراجعة الحديثة فهي استثمار يدر عائداً يفوق ميزانيتها بأضعاف عبر 3 ركائز أساسية.",
        valuePillars: [
          { title: "1. حماية القيمة (Value Preservation)", points: "منع الخسائر، كشف الاحتيال قبل تفاقمه، وتجنب الغرامات التنظيمية الصادمة." },
          { title: "2. تعزيز القيمة (Value Enhancement)", points: "ترشيد النفقات، تسريع إنجاز المعاملات، وزيادة كفاءة استغلال أصول الشركة." },
          { title: "3. إلهام التطوير (Value Enablement)", points: "مساعدة الإدارات على ابتكار حلول ذكية تواكب التحول الرقمي وتغيرات السوق." }
        ],
        goldenPill: "المراجعة الداخلية ليست بند مصروفات في ميزانية الشركة، بل هي خط دفاع استثماري يحمي الأرباح ويصنع القيمة."
      }
    }
  ];

  const filteredTopics = activeTopicTab === "all"
    ? coreTopicsList
    : coreTopicsList.filter(t => t.id === activeTopicTab);

  // Journey Strip Nodes for Stage 1
  const stageJourneyNodes = [
    {
      id: "stage1-hero-studio",
      step: "01",
      title: "مسرح الانطلاق والميثاق",
      sub: "فلسفة البداية السليمة",
      icon: Rocket,
      isDone: Boolean(progressRecord.explanationRead)
    },
    {
      id: "stage1-curiosity-hook",
      step: "02",
      title: "خطاف الفضول (+100 XP)",
      sub: "تحدي الرئيس التنفيذي",
      icon: Target,
      isDone: Boolean(progressRecord.quizPassed || selectedAnswer === 2)
    },
    {
      id: "stage1-mindset-simulator",
      step: "03",
      title: "الشرطي مقابل الشريك",
      sub: "مقارنة الأثر الواقعي",
      icon: Compass,
      isDone: mindsetLens !== "both" || Boolean(progressRecord.explanationRead)
    },
    {
      id: "stage1-seven-pillars",
      step: "04",
      title: "الركائز التأسيسية (7)",
      sub: `تم إتقان ${masteredCount} من 7`,
      icon: Target,
      isDone: masteredCount === 7
    }
  ];

  return (
    <div className="space-y-3 text-foreground">

      {/* ========================================================================= */}
      {/* 0. CONNECTED DOTTED JOURNEY STRIP (مستوحى من MeDu & Mesio)                 */}
      {/* مسار أفقي متصل بنقاط تفاعلية يثير شغف المتدرب ويكشف خريطة المحطة بنظرة واحدة */}
      {/* ========================================================================= */}
      <div className="p-3 sm:p-3.5 rounded-2xl bg-card border border-border/80 shadow-2xs relative overflow-hidden">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2.5 pb-2 border-b border-border/60">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-sky-600 text-sky-700-foreground flex items-center justify-center font-mono font-black text-xs shadow-2xs">
              01
            </span>
            <div>
              <h3 className="text-xs sm:text-sm font-black text-foreground">
                خريطة التدفق التفاعلي للمحطة الأولى (Interactive Station Flow)
              </h3>
              <p className="text-[11px] text-muted-foreground">
                اضغط على أي ركن للانتقال الفوري واستكشاف المحتوى بشغف
              </p>
            </div>
          </div>

          {/* Mesio-Inspired Progress Dots & XP Pill */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-secondary/70 px-3 py-1.5 rounded-full border border-border/80">
              {stageJourneyNodes.map((node, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    node.isDone
                      ? "w-5 bg-success"
                      : i === 0
                      ? "w-4 bg-warning"
                      : "w-2 bg-muted-foreground/30"
                  )}
                />
              ))}
            </div>
            <Badge className="bg-warning text-warning-foreground font-black text-xs px-3 py-1 shadow-2xs border-0">
              مكافأة المحطة: +250 XP
            </Badge>
          </div>
        </div>

        {/* 5 Connected Nodes with Dotted Path Line */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Horizontal Dotted Line Connector on Desktop (MeDu Inspiration) */}
          <div className="hidden lg:block absolute top-1/2 inset-x-10 -translate-y-1/2 border-t-2 border-dashed border-sky-300/70 pointer-events-none z-0" />

          {stageJourneyNodes.map((node) => {
            const NodeIcon = node.icon;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => scrollToSection(node.id)}
                className={cn(
                  "relative z-10 p-3.5 rounded-2xl border text-right transition-all duration-300 flex items-center gap-3 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md",
                  node.isDone
                    ? "bg-sky-50/90 border-success/40 text-foreground"
                    : "bg-card hover:bg-sky-50/50 border-border/90 hover:border-sky-500/50 text-foreground"
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105 shadow-2xs",
                    node.isDone
                      ? "bg-success text-success-foreground border-success"
                      : "bg-sky-100/80 text-sky-700 border-sky-300/80 group-hover:bg-sky-600 group-hover:text-sky-700-foreground"
                  )}
                >
                  {node.isDone ? <Check className="w-5 h-5" /> : <NodeIcon className="w-5 h-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono font-black text-sky-700">
                      STEP {node.step}
                    </span>
                    <Plus className="w-3 h-3 text-muted-foreground group-hover:text-sky-700 transition-colors" />
                  </div>
                  <strong className="text-xs font-black text-foreground block truncate">
                    {node.title}
                  </strong>
                  <span className="text-[11px] text-muted-foreground block truncate">
                    {node.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. ASYMMETRIC EDITORIAL & VISUAL HERO STUDIO                              */}
      {/* مستوحى من PetZo (Inline Pill Headline + Circular Counters) + MeDu (Arch   */}
      {/* Frame & Rotating Stamp) + foxden (Editorial Quote) + Mesio (Emerald+Gold) */}
      {/* ========================================================================= */}
      <div
        id="stage1-hero-studio"
        className="rounded-2xl border border-sky-200/90 bg-gradient-to-br from-sky-50/95 via-card to-accent/35 p-3.5 sm:p-4 lg:p-5 shadow-xs relative overflow-hidden scroll-mt-4"
      >
        {/* Ambient Brand & Warning Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-warning/15 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative Geometric Plus Signs (MeDu Inspiration) */}
        <div className="hidden lg:flex items-center justify-center absolute top-8 left-[44%] text-sky-400/60 pointer-events-none select-none">
          <Plus className="w-7 h-7 stroke-[2.5]" />
        </div>
        <div className="hidden lg:flex items-center justify-center absolute bottom-10 left-[48%] text-warning/50 pointer-events-none select-none">
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-center">

          {/* RIGHT COLUMN (7 COLS): Editorial Headline, Foxden Quote, Philosophy Box & Mesio CTAs */}
          <div className="lg:col-span-7 space-y-3">

            {/* Top Status & Milestone Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-sky-600 text-sky-700-foreground font-black text-xs sm:text-sm px-3.5 py-1.5 shadow-xs border-0 flex items-center gap-1.5">
                <Rocket className="w-4 h-4 text-warning" />
                <span>بوابة الانطلاق الرسمية • استهلال الرحلة للمبتدئين</span>
              </Badge>

              <Badge variant="outline" className="border-sky-300 bg-sky-50 text-sky-900 font-black text-xs sm:text-sm px-3 py-1.5">
                المحطة الأولى من 11 • نقطة الانطلاق الرسمية
              </Badge>

              <Badge variant="outline" className="border-border/80 bg-card/90 text-foreground font-mono font-bold text-xs px-3 py-1.5 flex items-center gap-1.5 shadow-2xs">
                <Clock className="w-3.5 h-3.5 text-sky-700" />
                <span>الوقت المقدر: 15 دقيقة مبسطة</span>
              </Badge>
            </div>

            {/* PetZo-Inspired Editorial Headline with Inline Visual Pill */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="border-sky-500/40 bg-sky-600/10 text-sky-700 text-xs font-bold px-3 py-1">
                  الهدف: تأسيس عقلية المراجع
                </Badge>
                <Badge variant="secondary" className="border border-border/80 text-foreground font-mono text-xs px-3 py-1">
                  المحور: المراجعة وصناعة القيمة
                </Badge>
                <Badge variant="outline" className="border-warning/40 bg-warning/15 text-foreground text-xs font-bold px-3 py-1">
                  خبير معتمد • خبرة 30 عاماً في كبرى الشركات
                </Badge>
              </div>

              <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black text-foreground tracking-tight leading-[1.35]">
                <span>المرحلة 1: التأسيس وبناء </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 mx-1 rounded-full bg-warning/25 border-2 border-warning/60 text-foreground align-middle shadow-2xs">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-sky-700 shrink-0" />
                  <span className="text-lg sm:text-2xl font-black">عقلية القيمة</span>
                </span>
                <span> المهنية</span>
                <span dir="ltr" className="block text-sky-700 font-sans font-bold text-sm sm:text-base mt-1.5">
                  Foundation & Professional Mindset • IIA GIAS 2024
                </span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground font-medium leading-[1.8]">
                الهدف: تأسيس عقلية المراجع.. رحلتك الاستكشافية لفهم حقيقة المراجعة وتطورها، الفرق بين الرقابة والتفتيش، دور المراجع في حماية الأصول، وكيف تضيف المراجعة قيمة حقيقية للمنشأة.
              </p>
            </div>

            {/* Foxden-Inspired Editorial Expert Quote Card with Stylish Signature */}
            <div className="p-5 sm:p-4 rounded-2xl bg-card/95 border border-sky-200/90 shadow-xs space-y-3 relative">
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-sky-600 text-sky-700-foreground flex items-center justify-center shrink-0 shadow-xs">
                  <Award className="w-6 h-6 text-warning" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-black text-sky-700 uppercase tracking-wider block">
                    رسالة ترحيبية من خبير المراجعة (30 عاماً من الممارسة الميدانية)
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-[1.85]">
                    «أهلاً بك زميلي.. في أول خطوة لك في مهنة المراجعة الداخلية، السر الأكبر لا يكمن في حفظ نصوص المعايير الجافة، بل في{" "}
                    <strong className="text-foreground font-black underline decoration-warning decoration-2 underline-offset-4">
                      بناء عقلية المراجع المحترف (The Auditor Mindset)
                    </strong>
                    . كيف تنتقل من فكرة «صائد الأخطاء والشرطي» إلى «الشريك الاستراتيجي ومستشار الثقة وصانع القيمة» الذي تتسابق إدارات الشركة لطلب مشورته؟»
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-border/60 flex items-center justify-between flex-wrap gap-2 text-xs">
                <span className="font-bold text-muted-foreground">
                  تأسيس عقلية المراجع • صناعة القيمة • التأكيد والاستشارات • ثلاثية GRC
                </span>
                <span className="font-mono font-black text-sky-700 italic">
                  — CAE Master Mentor
                </span>
              </div>
            </div>

            {/* Workplace Philosophy Callout (لماذا تبدأ بهذه المحطة تحديداً؟) */}
            <div className="p-4 sm:p-3.5 rounded-2xl bg-sky-50/90 border border-sky-200/90 flex items-start gap-3.5 shadow-2xs">
              <div className="p-2.5 rounded-xl bg-card text-sky-700 border border-sky-200 shrink-0 mt-0.5 shadow-2xs">
              </div>
              <div className="space-y-1">
                <strong className="text-foreground text-sm sm:text-base block font-black">
                  لماذا تبدأ بهذه المحطة تحديداً؟ (فلسفة البداية السليمة):
                </strong>
                <p className="text-xs sm:text-sm text-foreground/85 leading-[1.8] font-medium">
                  قبل أن تفتح أي سجل محاسبي أو تفحص إدارة، يجب أن تضمن أن لديك تفويضاً رسمياً معتمداً من أعلى سلطة في الشركة (مجلس الإدارة ولجنة التدقيق). بدون هذا الميثاق، لا يملك المراجع أي سلطة نظامية، وقد يمنعه أي مدير من الفحص.
                </p>
              </div>
            </div>

            {/* Mesio & Sitech-Inspired High-Contrast Action Bar */}
            <div className="flex items-center gap-3 flex-wrap pt-1">
              <Button
                type="button"
                onClick={() => scrollToSection("stage1-curiosity-hook")}
                className="h-12 px-6 rounded-full bg-warning text-warning-foreground hover:bg-warning/90 font-black text-xs sm:text-sm gap-2.5 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>اختبر حدسك في تحدي الرئيس التنفيذي (+100 XP)</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => scrollToSection("stage1-seven-pillars")}
                className="h-12 px-5 rounded-full border-sky-500/40 bg-card hover:bg-sky-50 text-sky-700 font-black text-xs sm:text-sm gap-2 cursor-pointer shadow-2xs"
              >
                <Target className="w-4 h-4" />
                <span>استكشف الركائز السبع (7)</span>
              </Button>

            </div>

          </div>

          {/* LEFT COLUMN (5 COLS): MeDu Arched Frame + Rotating Stamp + PetZo Circular Stats */}
          <div className="lg:col-span-5 space-y-5">

            {/* Arched Visual Container with Floating Micro-Cards */}
            <div className="relative mx-auto max-w-md lg:max-w-none pt-3 pb-4 px-2">

              {/* Decorative Background Arch Offset (MeDu & PetZo Organic Backdrop) */}
              <div className="absolute inset-x-6 top-0 bottom-6 rounded-t-[4rem] rounded-b-3xl bg-gradient-to-b from-warning/30 via-sky-200/40 to-primary/20 -rotate-2 pointer-events-none" />

              {/* Floating Top-Right Glass Pill (Sitech Inspiration) */}
              <div className="absolute -top-1 right-0 z-20 px-3.5 py-2 rounded-2xl bg-card/95 backdrop-blur-md border border-sky-200 shadow-md flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                <span className="text-[11px] font-black text-foreground">
                  السلطة النظامية • ميثاق المجلس
                </span>
              </div>

              {/* Main Arched Portrait Image Card */}
              <div
                onClick={() => setIsHeroImageModalOpen(true)}
                className="relative z-10 rounded-t-[3.75rem] rounded-b-3xl overflow-hidden border-4 border-card bg-card shadow-xl group cursor-pointer aspect-[4/3]"
                title="اضغط لتكبير الصورة وقراءة الشرح المهني"
              >
                <img
                  src="/images/audit-map/step-1-start.webp"
                  alt="المحطة 1: التأسيس وبناء العقلية المهنية"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" decoding="async" fetchPriority="high" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent pointer-events-none" />

                {/* Hover Zoom Pill */}
                <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-xs text-foreground px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-sm">
                  <ZoomIn className="w-3.5 h-3.5 text-sky-700" />
                  <span>تكبير المشهد</span>
                </div>

                {/* Bottom Caption Inside Arch */}
                <div className="absolute bottom-3 right-4 left-16 text-right text-sky-700-foreground">
                  <span className="text-[11px] font-mono text-warning font-bold block">
                    STATION 01 • AUDITOR MINDSET
                  </span>
                  <p className="text-xs sm:text-sm font-black leading-snug drop-shadow-xs">
                    الميثاق المعتمد: رخصتك وسلاحك لدخول الأنظمة وفحص العمليات بأمان
                  </p>
                </div>
              </div>

              {/* MeDu & PetZo-Inspired Rotating Circular Stamp Badge on Corner */}
              <button
                type="button"
                onClick={() => setIsHeroImageModalOpen(true)}
                className="absolute -bottom-2 -left-2 z-20 w-24 h-24 rounded-full bg-card border-2 border-warning shadow-xl flex items-center justify-center cursor-pointer group hover:scale-105 transition-transform"
                title="معاينة بيئة العمل والميثاق"
              >
                <svg viewBox="0 0 100 100" className="w-20 h-20 animate-spin" style={{ animationDuration: "18s" }}>
                  <defs>
                    <path
                      id="stage1CirclePath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="text-[9.5px] font-mono font-black fill-foreground tracking-widest">
                    <textPath href="#stage1CirclePath">
                      • IIA GIAS 2024 • VALUE CREATOR
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-sky-600 text-sky-700-foreground flex items-center justify-center shadow-xs group-hover:bg-warning group-hover:text-warning-foreground transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </button>

            </div>

            {/* PetZo-Inspired 3 Circular Stat Counters */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-3xl bg-card border border-sky-200/90 shadow-2xs text-center space-y-1 hover:border-sky-500/50 transition-colors">
                <div className="w-11 h-11 rounded-full bg-sky-100/80 border border-sky-300 text-sky-700 font-mono font-black text-base flex items-center justify-center mx-auto">
                  96%
                </div>
                <span className="text-xs font-black text-foreground block">ثقة الإدارات</span>
                <span className="text-[10px] text-muted-foreground block">بعقلية الشريك</span>
              </div>

              <div className="p-3.5 rounded-3xl bg-card border border-warning/40 shadow-2xs text-center space-y-1 hover:border-warning transition-colors">
                <div className="w-11 h-11 rounded-full bg-warning/20 border border-warning/50 text-foreground font-mono font-black text-base flex items-center justify-center mx-auto">
                  07
                </div>
                <span className="text-xs font-black text-foreground block">ركائز تأسيسية</span>
                <span className="text-[10px] text-muted-foreground block">شاملة ومبسطة</span>
              </div>

              <div className="p-3.5 rounded-3xl bg-card border border-sky-200/90 shadow-2xs text-center space-y-1 hover:border-sky-500/50 transition-colors">
                <div className="w-11 h-11 rounded-full bg-sky-600/10 border border-sky-500/30 text-sky-700 font-mono font-black text-base flex items-center justify-center mx-auto">
                  44+
                </div>
                <span className="text-xs font-black text-foreground block">قالب عمل</span>
                <span className="text-[10px] text-muted-foreground block">جاهز للتطبيق</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE 60-SECOND CURIOSITY HOOK: GAMIFIED CEO BOARDROOM CHALLENGE         */}
      {/* وضعنا التحدي التفاعلي في الصدارة لإثارة الفضول والشغف قبل القراءة النظرية   */}
      {/* ========================================================================= */}
      <div
        id="stage1-curiosity-hook"
        className="rounded-2xl border border-warning/50 bg-gradient-to-br from-warning/10 via-card to-sky-50/50 p-3.5 sm:p-4 space-y-3 shadow-2xs relative overflow-hidden scroll-mt-4"
      >
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-warning/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-warning text-warning-foreground flex items-center justify-center shrink-0 shadow-xs">
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-sky-600 text-sky-700-foreground text-[11px] font-black px-2.5 py-0.5">
                  خطاف الفضول التفاعلي • فكّر كمدقق محترف في 60 ثانية
                </Badge>
                <span className="text-xs font-mono font-bold text-sky-700">
                  Interactive Boardroom Dilemma
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-foreground">
                تحدي الميدان التفاعلي: سيناريو اختبار عقلية المراجع الشريك
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                اختبر قدرتك على تطبيق عقلية المراجع المحترف في هذا الموقف العملي لتربح 100 نقطة خبرة (XP):
              </p>
            </div>
          </div>

          <Badge className="bg-warning/20 text-foreground border border-warning/50 text-xs sm:text-sm font-black px-4 py-1.5 shadow-2xs">
            🏆 +100 XP نقطة مهارة
          </Badge>
        </div>

        {/* Question Situation */}
        <div className="p-3.5 rounded-2xl bg-card border-2 border-sky-200/90 text-xs sm:text-sm font-medium leading-relaxed shadow-2xs space-y-2">
          <div className="flex items-center gap-2 text-sky-700 font-black text-sm">
            <Briefcase className="w-4 h-4" />
            <span>الموقف الميداني الواقعي:</span>
          </div>
          <p className="text-muted-foreground">
            خلال اجتماع مهم، قال لك الرئيس التنفيذي (CEO):
          </p>
          <blockquote className="p-3.5 rounded-xl bg-sky-50/80 border-r-4 border-r-primary text-foreground font-black text-sm sm:text-base">
            «بما أنك مراجع داخلي متخصص وتفهم الثغرات، نريد منك أن تتولى إدارة قسم المشتريات وتوقع اعتمادات أوامر الشراء لمدة شهر فقط حتى نوظف مديراً جديداً، وذلك لضمان عدم حدوث أي سرقات!»
          </blockquote>
          <strong className="text-foreground block pt-1 text-sm">
            كيف تتصرف كمدقق داخلي محترف يفهم عقلية المهنة وقواعد الاستقلالية وصناعة القيمة؟
          </strong>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3">
          {[
            {
              text: "أوافق فوراً بحماس لأثبت للرئيس التنفيذي أنني موظف مرن ومتعاون وقادر على حماية أموال المشتريات بنفسي.",
              isCorrect: false,
              feedback: "خطأ مهني فادح! تولي إدارة تنفيذية وتوقيع أوامر شراء يجعلك جزءاً من العمليات (الخط الأول)، مما يسلبك استقلاليتك وموضوعيتك؛ فكيف ستراجع غداً المعاملات التي وقعتها بنفسك؟"
            },
            {
              text: "أرفض بحدة وأهدد الرئيس التنفيذي برفع شكوى عاجلة ضده إلى لجنة المراجعة بتهمة التدخل في شؤون المراجعة.",
              isCorrect: false,
              feedback: "تصرف انفعالي يدمر علاقة الشراكة! الرئيس التنفيذي هنا يثق بك ويطلب المساعدة بحسن نية؛ التصعيد العنيف يخلق عداءً غير مبرر ويهدم جسور التواصل."
            },
            {
              text: "أعتذر بلباقة موضحاً أن المعايير الدولية وميثاق المراجعة يحظران تولي أي مسؤولية تشغيلية لحماية الحياد والموضوعية، وأعرض فوراً تقديم دعم استشاري في فحص واعتماد ضوابط الرقابة البديلة وتدريب الفريق المؤقت.",
              isCorrect: true,
              feedback: "صحيح 100%! هذه هي العقلية الاحترافية: صيانة صارمة للاستقلالية والحياد، مع تقديم قيمة استشارية داعمة وعملية تحل مشكلة المنشأة دون أي تصادم."
            }
          ].map((option, idx) => {
            const isSelected = selectedAnswer === idx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={cn(
                  "w-full text-right p-4 sm:p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-medium transition-all flex items-start gap-3.5 cursor-pointer text-foreground",
                  isSelected && option.isCorrect
                    ? "bg-success/10 border-success shadow-sm"
                    : isSelected && !option.isCorrect
                      ? "bg-destructive/10 border-destructive"
                      : "bg-card border-border/90 hover:bg-sky-50/60 hover:border-sky-500/50 shadow-2xs"
                )}
              >
                <span className={cn(
                  "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-mono font-black mt-0.5 border transition-colors",
                  isSelected && option.isCorrect
                    ? "bg-success text-success-foreground border-success"
                    : isSelected && !option.isCorrect
                      ? "bg-destructive text-destructive-foreground border-destructive"
                      : "border-sky-300 bg-sky-50 text-sky-700"
                )}>
                  {isSelected ? (option.isCorrect ? "✓" : "✗") : `0${idx + 1}`}
                </span>

                <div className="space-y-1.5 flex-1">
                  <span className="font-bold leading-relaxed block">{option.text}</span>
                  {hasSubmittedAnswer && isSelected && (
                    <div className={cn(
                      "p-3 rounded-xl text-xs font-bold mt-2 border",
                      option.isCorrect
                        ? "bg-success/15 text-success border-success/30"
                        : "bg-destructive/15 text-destructive border-destructive/30"
                    )}>
                      {option.feedback}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. THE STORY: THE POLICE DETECTIVE VS THE TRUSTED VALUE CREATOR            */}
      {/* مدعوم بمحاكي أثر تفاعلي (Interactive Mindset Lens & Impact Meter)          */}
      {/* ========================================================================= */}
      <div
        id="stage1-mindset-simulator"
        className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-card via-sky-50/35 to-card p-3.5 sm:p-4 space-y-3 shadow-2xs scroll-mt-4"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/70 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sky-700 font-black text-base sm:text-lg">
              <Compass className="w-5 h-5 text-sky-700" />
              <span>حالة واقعية من الميدان: عقلية صائد الأخطاء مقابل عقلية صانع القيمة</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              تأمل هذين المشهدين من واقع الشركات الكبرى.. كلاهما يحمل مسمى مراجع داخلي، ولكن الفارق في النتيجة هائل:
            </p>
          </div>

          {/* Interactive Lens Switcher */}
          <div className="p-1 rounded-2xl bg-secondary/80 border border-border/80 flex items-center gap-1 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setMindsetLens("both")}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                mindsetLens === "both"
                  ? "bg-sky-600 text-sky-700-foreground shadow-2xs font-black"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              مقارنة المشهدين
            </button>
            <button
              type="button"
              onClick={() => setMindsetLens("police")}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                mindsetLens === "police"
                  ? "bg-destructive text-destructive-foreground shadow-2xs font-black"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              عدسة الشرطي ❌
            </button>
            <button
              type="button"
              onClick={() => setMindsetLens("partner")}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                mindsetLens === "partner"
                  ? "bg-success text-success-foreground shadow-2xs font-black"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              عدسة الشريك ✓
            </button>
          </div>
        </div>

        {/* Live Visual Impact Comparison Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-secondary/40 border border-border/70">
          <div className="space-y-1.5 p-3 rounded-xl bg-card border border-border/60">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-muted-foreground">شفافية الإدارات معك:</span>
              <span className="font-mono font-black text-success">96% مقابل 18%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-destructive/20 overflow-hidden flex">
              <div className="bg-success h-full rounded-full" style={{ width: "84%" }} />
            </div>
            <span className="text-[11px] text-muted-foreground block">
              الشريك تُفتح له الملفات طواعية دون إخفاء
            </span>
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-card border border-border/60">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-muted-foreground">تنفيذ التوصيات الرقابية:</span>
              <span className="font-mono font-black text-sky-700">92% مقابل 25%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-destructive/20 overflow-hidden flex">
              <div className="bg-sky-600 h-full rounded-full" style={{ width: "80%" }} />
            </div>
            <span className="text-[11px] text-muted-foreground block">
              لأن توصيات الشريك تعالج الجذور وتدعم الأهداف
            </span>
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-card border border-border/60">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-muted-foreground">تقدير لجنة المراجعة:</span>
              <span className="font-mono font-black text-warning">مستشار ثقة أول</span>
            </div>
            <div className="w-full h-2 rounded-full bg-warning/25 overflow-hidden flex">
              <div className="bg-warning h-full rounded-full" style={{ width: "95%" }} />
            </div>
            <span className="text-[11px] text-muted-foreground block">
              انتقال من تصيد الشكليات إلى حماية ملايين الريالات
            </span>
          </div>
        </div>

        {/* 2-Side Visual Comparison Cards */}
        <div className={cn(
          "grid grid-cols-1 gap-4 sm:gap-6",
          mindsetLens === "both" ? "md:grid-cols-2" : "md:grid-cols-1"
        )}>
          {/* Situation A: The Police Mentality */}
          {(mindsetLens === "both" || mindsetLens === "police") && (
            <div className="rounded-2xl border-2 border-destructive/30 bg-gradient-to-br from-destructive/[0.06] via-card to-card p-5 sm:p-6 space-y-3 relative overflow-hidden shadow-xs">
              <div className="flex items-center justify-between gap-2 border-b border-destructive/15 pb-2.5">
                <div className="flex items-center gap-2 text-destructive font-black text-sm sm:text-base">
                  <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                  <span>المشهد الأول: عقلية صائد الأخطاء (الشرطي)</span>
                </div>
                <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-[11px] font-bold">
                  عقلية قديمة منفرة
                </Badge>
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                يدخل الإدارات بنية التفتيش وتصيد الزلات التافهة.. يفرح عندما يجد ورقة ينقصها ختم، ويكتب تقارير هجومية مليئة باللوم دون أي حلول!
                <br />
                <strong className="text-destructive mt-1.5 block">
                  «الموظفون يغلقون الملفات فور دخوله، يخفون عنه الحقائق، وتعتبره الإدارة عائقاً يعطل العمل دون فائدة!»
                </strong>
              </p>
              <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-xs text-destructive font-bold">
                النتيجة: نفور كامل، عداء بين المراجعة والإدارات، وفشل ذريع في حماية المنشأة أو خلق أي قيمة.
              </div>
            </div>
          )}

          {/* Situation B: The Value-Driver Mentality */}
          {(mindsetLens === "both" || mindsetLens === "partner") && (
            <div className="rounded-2xl border-2 border-success/40 bg-gradient-to-br from-success/[0.08] via-card to-card p-5 sm:p-6 space-y-3 relative overflow-hidden shadow-xs">
              <div className="flex items-center justify-between gap-2 border-b border-success/20 pb-2.5">
                <div className="flex items-center gap-2 text-success font-black text-sm sm:text-base">
                  <ShieldCheck className="w-5 h-5 text-success shrink-0" />
                  <span>المشهد الثاني: عقلية مراجع القيمة (الشريك الاستراتيجي)</span>
                </div>
                <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[11px] font-bold">
                  عقلية المراجع الحديث
                </Badge>
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                يدخل الإدارات كطبيب استشاري يفهم أهداف العمل.. يستمع للمديرين، يحدد المخاطر التي تهدد خططهم، ويقترح حلولاً ذكية تحمي الأصول وتوفر التكاليف وترفع الأرباح!
                <br />
                <strong className="text-success mt-1.5 block">
                  «المديرون يرحبون به، يستشيرونه قبل اتخاذ القرارات الكبرى، ولجنة المراجعة تعتبره صمام أمان الشركة الأول!»
                </strong>
              </p>
              <div className="p-3 rounded-xl bg-success/10 border border-success/20 text-xs text-success font-bold">
                النتيجة: احترام متبادل، تمكين كامل، ومراجعة تصنع قيمة مالية واستراتيجية يراها الجميع.
              </div>
            </div>
          )}
        </div>

        {/* Conclusion Callout */}
        <div className="p-4 rounded-2xl bg-warning/15 border border-warning/40 flex items-center gap-3">
          <Lightbulb className="w-5 h-5 text-warning shrink-0" />
          <p className="text-xs sm:text-sm text-foreground font-medium">
            <strong>خلاصة القصة:</strong> المراجع الداخلي الناجح لا يبحث عن الإدانة.. بل يقدم <strong>حلولاً جذرية تحمي الكيان المؤسسي وتزيد من فاعليته وأرباحه</strong>.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. THE 7 FOUNDATIONAL TOPICS FOR BUILDING THE AUDITOR MINDSET             */}
      {/* تصميم Sitech & PetZo المرقم مع شريط إتقان تفاعلي للموضوعات السبعة         */}
      {/* ========================================================================= */}
      <div id="stage1-seven-pillars" className="space-y-3 scroll-mt-4">

        {/* Section Header + Mastery Progress Bar */}
        <div className="p-3.5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-sky-600 text-sky-700-foreground font-mono text-xs px-2.5 py-0.5">
                  7 CORE PILLARS
                </Badge>
                <span className="text-xs font-bold text-sky-700">
                  الموسوعة التفاعلية المبسطة للمحطة الأولى
                </span>
              </div>
              <h4 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
                <Target className="w-5 h-5 text-sky-700" />
                <span>الموضوعات السبعة لتأسيس عقلية المراجع وصناعة القيمة</span>
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground">
                الركائز السبع التي تبني فهمك المهني للمراجعة وتجعلك تتحدث لغة الخبراء ومجالس الإدارة:
              </p>
            </div>

            {/* Interactive Mastery Counter Box */}
            <div className="p-3.5 rounded-2xl bg-sky-50/90 border border-sky-200/90 flex items-center gap-4 shrink-0">
              <div className="space-y-1 min-w-[160px]">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-foreground">مؤشر إتقان الركائز:</span>
                  <span className="font-mono text-sky-700">{masteredCount} / 7</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-sky-200/60 overflow-hidden">
                  <div
                    className="h-full bg-sky-600 transition-all duration-500 rounded-full"
                    style={{ width: `${Math.round((masteredCount / 7) * 100)}%` }}
                  />
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  const allTrue: Record<string, boolean> = {};
                  coreTopicsList.forEach(t => { allTrue[t.id] = true; });
                  setMasteredTopics(allTrue);
                  handleAcknowledgeBasics();
                }}
                className="h-9 px-3.5 rounded-xl bg-sky-600 text-sky-700-foreground hover:bg-sky-600/90 font-black text-xs gap-1.5 cursor-pointer shrink-0"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>إتقان الكل</span>
              </Button>
            </div>
          </div>

          {/* Sitech-Inspired Numbered Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-border/60 pb-1">
            <button
              type="button"
              onClick={() => setActiveTopicTab("all")}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 cursor-pointer shadow-2xs",
                activeTopicTab === "all"
                  ? "bg-sky-600 text-sky-700-foreground shadow-xs"
                  : "bg-secondary/80 text-muted-foreground hover:bg-secondary border border-border/70"
              )}
            >
              عرض الكل (7)
            </button>
            {coreTopicsList.map(t => {
              const isDone = Boolean(masteredTopics[t.id]);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTopicTab(t.id)}
                  className={cn(
                    "px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 shadow-2xs",
                    activeTopicTab === t.id
                      ? t.theme.filterActive
                      : t.theme.filterInactive
                  )}
                >
                  <span className="font-mono font-black">
                    {isDone ? "✓" : `#${t.number}`}
                  </span>
                  <span>{t.title.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* The 7 Topics Cards Grid (Sitech Numbered Watermark + PetZo Golden Strip) */}
        <div className="grid grid-cols-1 gap-3">
          {filteredTopics.map((topic) => {
            const IconComp = topic.icon;
            const isTopicMastered = Boolean(masteredTopics[topic.id]);

            return (
              <div
                key={topic.id}
                className={cn(
                  "rounded-2xl border p-3 sm:p-3.5 space-y-2.5 shadow-2xs hover:shadow-sm transition-all duration-300 relative overflow-hidden",
                  topic.theme.cardGradient,
                  isTopicMastered ? "border-success/50" : topic.theme.border
                )}
              >
                {/* Sitech-Inspired Giant Geometric Number Watermark */}
                <span className="absolute -top-4 left-4 text-6xl sm:text-7xl font-mono font-black text-foreground/[0.04] pointer-events-none select-none">
                  {topic.code}
                </span>

                {/* Header */}
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-border/60 pb-4">
                  <div className="flex items-start gap-3.5">
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border mt-0.5 shadow-2xs", topic.theme.iconBg)}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={cn("text-xs font-mono font-black px-2.5 py-0.5 rounded-lg border", topic.theme.badge)}>
                          الموضوع {topic.number} من 7
                        </span>
                        <h5 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2 flex-wrap">
                          <span>{topic.title.split("|")[0].trim()}</span>
                          {topic.title.includes("|") && (
                            <span className={cn("text-xs sm:text-sm font-sans font-bold px-2.5 py-0.5 rounded-lg border", topic.theme.badge)} dir="ltr">
                              {topic.title.split("|")[1].trim()}
                            </span>
                          )}
                        </h5>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
                        {topic.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Mastery Check Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleTopicMastery(topic.id, topic.title, topic.number)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-xl text-xs font-black border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 self-start",
                      isTopicMastered
                        ? "bg-success text-success-foreground border-success shadow-2xs"
                        : "bg-card hover:bg-sky-50 text-foreground border-border/90"
                    )}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isTopicMastered ? "ركيزة متقنة ✓" : "تأشير كمتقن"}</span>
                  </button>
                </div>

                {/* Summary */}
                <p className="relative z-10 text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                  {topic.content.summary}
                </p>

                {/* Detailed Topic Content Based on Type */}
                {/* 1. Evolution Points */}
                {"keyPoints" in topic.content && topic.content.keyPoints && (
                  <div className={cn("relative z-10 p-4 rounded-2xl space-y-2 border", topic.theme.innerBox)}>
                    <span className="text-xs font-black text-foreground block">مسار التحول والتطور التاريخي للمهنة:</span>
                    <ul className="text-xs sm:text-sm space-y-1.5 pr-4 list-disc text-foreground/90 leading-relaxed">
                      {topic.content.keyPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 2. Comparison Table (Internal vs External) */}
                {"tableData" in topic.content && topic.content.tableData && (
                  <div className="relative z-10 overflow-x-auto rounded-2xl border border-info/30 shadow-2xs">
                    <table className="w-full text-right text-xs sm:text-sm">
                      <thead className="bg-info/10 border-b border-info/25">
                        <tr>
                          <th className="p-3 font-black text-foreground">وجه المقارنة</th>
                          <th className="p-3 font-black text-sky-700">المراجعة الداخلية (Internal Audit)</th>
                          <th className="p-3 font-black text-muted-foreground">المراجعة الخارجية (External Audit)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/70 bg-card">
                        {topic.content.tableData.map((row, idx) => (
                          <tr key={idx} className="hover:bg-sky-50/40 transition-colors">
                            <td className="p-3 font-bold text-foreground bg-secondary/40">{row.aspect}</td>
                            <td className="p-3 text-foreground/90 font-medium">{row.internal}</td>
                            <td className="p-3 text-muted-foreground">{row.external}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 3. Definitions (Audit vs Control vs Inspection) */}
                {"definitions" in topic.content && topic.content.definitions && (
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {topic.content.definitions.map((def, idx) => (
                      <div key={idx} className={cn("p-4 rounded-2xl border space-y-2",
                        idx === 0 ? "bg-info/5 border-info/30 text-foreground" :
                          idx === 1 ? "bg-destructive/5 border-destructive/30 text-foreground" :
                            "bg-sky-50/90 border-sky-300/80 text-foreground"
                      )}>
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{def.term}</strong>
                          <Badge variant="outline" className={cn("text-[10px] font-bold border",
                            idx === 0 ? "border-info/40 bg-info/10 text-info" :
                              idx === 1 ? "border-destructive/40 bg-destructive/10 text-destructive" :
                                "border-sky-300 bg-sky-100 text-sky-900"
                          )}>
                            {def.badge}
                          </Badge>
                        </div>
                        <p className="text-xs text-foreground/85 leading-relaxed font-medium">
                          {def.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 4. Dimensions (Asset Protection & Performance) */}
                {"dimensions" in topic.content && topic.content.dimensions && (
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.content.dimensions.map((dim, idx) => (
                      <div key={idx} className={cn("p-4 rounded-2xl border space-y-2",
                        idx === 0 ? "bg-sky-50/80 border-sky-200/90" : "bg-accent/50 border-sky-300/70"
                      )}>
                        <strong className="text-xs sm:text-sm font-black text-foreground flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          <span>{dim.title}</span>
                        </strong>
                        <ul className="text-xs space-y-1.5 pr-4 list-disc text-foreground/85 leading-relaxed font-medium">
                          {dim.items.map((it, i) => (
                            <li key={i}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* 5. Services (Assurance vs Consulting) */}
                {"services" in topic.content && topic.content.services && (
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.content.services.map((srv, idx) => (
                      <div key={idx} className={cn("p-4 rounded-2xl border space-y-2",
                        idx === 0 ? "bg-sky-50/80 border-sky-200/90" : "bg-info/5 border-info/25"
                      )}>
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <strong className="text-xs sm:text-sm font-black text-foreground">{srv.name}</strong>
                          <Badge variant="outline" className={cn("text-[10px] font-bold border",
                            idx === 0 ? "border-sky-300 bg-sky-100 text-sky-900" : "border-info/30 bg-info/10 text-info"
                          )}>
                            {srv.type}
                          </Badge>
                        </div>
                        <p className={cn("text-[11px] font-mono p-2 rounded-xl border",
                          idx === 0 ? "text-slate-900 bg-sky-100/70 border-sky-200" : "text-foreground bg-info/10 border-info/25"
                        )}>
                          {srv.parties}
                        </p>
                        <p className="text-xs text-foreground/85 leading-relaxed font-medium">{srv.desc}</p>
                        <div className="text-[11px] font-medium text-foreground bg-card p-2.5 rounded-xl border border-border/80 shadow-2xs">
                          {srv.example}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 6. GRC Elements */}
                {"elements" in topic.content && topic.content.elements && (
                  <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {topic.content.elements.map((elem, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-200/80 space-y-1.5">
                        <strong className="text-xs font-black text-sky-700 block">{elem.role}</strong>
                        <p className="text-xs text-foreground/85 leading-relaxed font-medium">{elem.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 7. Value Pillars */}
                {"valuePillars" in topic.content && topic.content.valuePillars && (
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {topic.content.valuePillars.map((vp, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-warning/10 border border-warning/35 space-y-1.5">
                        <strong className="text-xs sm:text-sm font-black text-foreground block">{vp.title}</strong>
                        <p className="text-xs text-foreground/85 leading-relaxed font-medium">{vp.points}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* PetZo-Inspired Warm Golden Pill */}
                <div className={cn("relative z-10 p-3.5 rounded-2xl border flex items-center gap-2.5 text-xs font-bold shadow-2xs", topic.theme.goldenPill)}>
                  <div className="w-7 h-7 rounded-xl bg-warning text-warning-foreground flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <span>{topic.content.goldenPill}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. 30-YEAR EXPERT COACHING CAPSULE (GOLDEN PRO-TIP)                       */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border-2 border-warning/40 border-r-8 border-r-warning bg-gradient-to-r from-warning/15 via-card to-sky-50/40 p-3.5 sm:p-5 space-y-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-warning text-warning-foreground flex items-center justify-center shrink-0 shadow-2xs">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm sm:text-base font-black text-foreground">
                كبسولة الممارسة الميدانية الرصينة في كبرى لجان المراجعة والشركات
              </h4>
              <Badge variant="outline" className="border-warning/40 bg-warning/15 text-foreground text-xs font-bold px-2.5 py-0.5">
                Pro Tip
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              نصيحة ثمينة تغنيك عن أخطاء يقع فيها 80% من المراجعين في بداية مسيرتهم
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed bg-card p-4 rounded-2xl border border-border/80 shadow-2xs">
          «المراجع العظيم ليس من يكتب تقريراً فيه 50 ملاحظة شكلية تافهة تستفز مديري الإدارات، بل من يقدم <strong className="text-foreground">3 ملاحظات جوهرية تعالج الأسباب الجذرية للمخاطر وتوفر على الشركة ملايين!</strong> لا تدخل المنشأة بعباءة القاضي الذي يبحث عن الإدانة والعقوبة، بل ادخل بعقلية الطبيب الاستشاري الذي يشخص مسببات العلة ويكتب الدواء الذي يقوي مناعة الكيان المؤسسي. بهذه العقلية وحدها ستصبح المستشار الموثوق (Trusted Advisor) لرئيس مجلس الإدارة والرئيس التنفيذي.»
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 7. THE TWO DEDICATED OPTIONAL PATH SWITCHES (المستوى المتقدم + الاختبار)   */}
      {/* ========================================================================= */}
      <div id="stage1-optional-standards-section">
        <StageOptionalPathsDualSwitch
          isAdvancedExpanded={isAdvancedExpanded}
          onToggleAdvanced={() => setIsAdvancedExpanded(!isAdvancedExpanded)}
          isQuizExpanded={isQuizExpanded}
          onToggleQuiz={() => setIsQuizExpanded(!isQuizExpanded)}
          advancedTitle="المستوى المتقدم [اختياري]"
          quizTitle="الاختبار [اختياري]"
        />
      </div>

      {/* المحتوى المتوسع للمستوى المتقدم */}
      {isAdvancedExpanded && (
        <div className="p-4 rounded-2xl border border-border/80 space-y-6 bg-secondary/20 animate-in fade-in duration-200">
          {/* Top Navigation Banner with Prominent Return Button */}
          <div className="p-4 rounded-2xl bg-sky-600/10 border border-sky-500/25 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-sky-700 shrink-0" />
              <span className="text-xs sm:text-sm font-black text-foreground">
                المحاور الإثرائية المتخصصة والتطبيقات القيادية
              </span>
            </div>
            <Button
              type="button"
              onClick={handleCloseAdvanced}
              size="sm"
              className="bg-card text-sky-700 border border-sky-500/30 hover:bg-sky-600/10 font-bold text-xs rounded-xl px-4 h-8 gap-2 shadow-2xs cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          {/* Grid of 4 In-Depth Advanced Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Module 1: Executive Pressures */}
            <div className="p-3.5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-sky-600/10 text-sky-700 border border-sky-500/20 text-xs font-bold">
                  المحور المتقدم 1: إدارة الضغوط وتعارض المصالح
                </Badge>
                <Scale className="w-4 h-4 text-sky-700" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                بروتوكولات إدارة ضغوط الإدارة التنفيذية وعقد الجلسات المغلقة (In-Camera Sessions)
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                معالجة أصعب المواقف القيادية عندما يحاول الرئيس التنفيذي (CEO) تقليص نطاق المراجعة أو تخفيف لهجة ملاحظة حرجة:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>جلسات In-Camera:</strong> الآلية النظامية لاجتماع رئيس المراجعة (CAE) منفرداً مع لجنة المراجعة بدون أي مسؤول تنفيذي.</li>
                <li><strong>توثيق محاولات تقييد النطاق (Scope Limitation):</strong> إشعار رئيس اللجنة كتابياً فور الامتناع عن تقديم بيانات.</li>
                <li><strong>حماية المراجعين:</strong> تأمين استقلالية المكافآت والتقييم السنوي عبر اختصاص لجنة المراجعة حصراً.</li>
              </ul>
            </div>

            {/* Module 2: Group Charter */}
            <div className="p-3.5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-info/10 text-info border border-info/20 text-xs font-bold">
                  المحور المتقدم 2: حوكمة الشركات القابضة
                </Badge>
                <Building2 className="w-4 h-4 text-info" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                صياغة ميثاق المراجعة للمجموعات القابضة والشركات الدولية التابعة
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                هندسة الصلاحيات الرقابية في الكيانات الاستثمارية والشركات المشتركة (JVs):
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>الشركات التابعة غير المملوكة كلياً:</strong> تضمين بند الفحص الإلزامي في اتفاقية الشركاء وعقد التأسيس.</li>
                <li><strong>البيئات متعددة الاختصاصات (Multi-Jurisdiction):</strong> مواءمة قوانين حماية البيانات والسرية مع معايير IIA.</li>
                <li><strong>خطوط التقارير المتقاطعة:</strong> علاقة مديري تدقيق الشركات التابعة برئيس تدقيق المجموعة (Group CAE).</li>
              </ul>
            </div>

            {/* Module 3: IA ROI & Value */}
            <div className="p-3.5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-success/10 text-success border border-success/20 text-xs font-bold">
                  المحور المتقدم 3: النمذجة المالية للقيمة
                </Badge>
                <TrendingUp className="w-4 h-4 text-success" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                احتساب العائد المالي والاستراتيجي لنشاط المراجعة الداخلية (Audit Value ROI)
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                تحويل المراجعة الداخلية من مركز تكلفة (Cost Center) إلى صانع قيمة كمية مثبتة:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>الأموال المستردة والوفر المحقق:</strong> كشف المبالغ المدفوعة بالخطأ وغرامات التوريد غير المحصلة.</li>
                <li><strong>القيمة المعرضة للخطر المحمية (Value at Risk Protected):</strong> قياس الخسائر المالية التي تم منعها بضوابط استباقية.</li>
                <li><strong>تخفيض تكاليف التدقيق الخارجي:</strong> اعتماد المراجع الخارجي على أوراق عمل المراجعة الداخلية لتقليص الأتعاب.</li>
              </ul>
            </div>

            {/* Module 4: Ambition Model */}
            <div className="p-3.5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-warning/15 text-foreground border border-warning/40 text-xs font-bold">
                  المحور المتقدم 4: نموذج النضج المهني
                </Badge>
                <Target className="w-4 h-4 text-warning" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                نموذج طموح المراجعة الداخلية (IIA Internal Audit Ambition Model)
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                خارطة الطريق لنقل وظيفة المراجعة عبر المراحل الخمس:
              </p>
              <ul className="text-xs text-foreground/90 space-y-1 list-disc list-inside">
                <li><strong>مستوى التوافق (Conformity):</strong> التركيز فقط على الالتزام بالقوانين ومراجعة القيود التاريخية.</li>
                <li><strong>مستوى التأكيد المؤسسي (Assurance):</strong> تقييم شامل لفاعلية إدارة المخاطر وتغطية مجتمع المراجعة.</li>
                <li><strong>المستوى الاستشاري والتحويلي (Transformational Partner):</strong> شريك موثوق يشارك في استشراف المخاطر المستقبلية.</li>
              </ul>
            </div>
          </div>

          {/* Complex Scenario */}
          <div className="p-3.5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-sky-700" />
              <h4 className="text-sm sm:text-base font-black text-foreground">
                سيناريو معقد للمحترفين: التعامل مع طلب الرئيس التنفيذي إخفاء صفقة مع طرف ذي علاقة
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              <strong>الموقف:</strong> اكتشف المراجع الداخلي أثناء فحص المدفوعات تحويل مبلغ 1.2 مليون ريال لشركة استشارية مملوكة لشقيق الرئيس التنفيذي دون منافسة ودون إفصاح مسبق للجنة المراجعة. طلب الرئيس التنفيذي سحب الملاحظة قائلاً إنها صفقة استراتيجية عاجلة وأن إثارتها ستعطل الصفقة.
            </p>
            <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/25 text-xs text-foreground space-y-1">
              <span className="font-bold text-destructive block">بروتوكول التصرف المعياري (Standard 8.1 & Ethics):</span>
              <p>
                1. رفض سحب الملاحظة بشكل قاطع لصيانة النزاهة والموضوعية. 2. توثيق رد الرئيس التنفيذي كتابياً كتعقيب رسمي في مسودة التقرير. 3. إدراج الملاحظة كملاحظة حرجة (Critical Finding) ورفعها مباشرة للجنة المراجعة دون تعديل. 4. طلب جلسة مغلقة (In-Camera) مع رئيس لجنة المراجعة لشرح ملابسات الضغوط.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={1}
          stageTitle="المرحلة 1: التأسيس وبناء العقلية المهنية"
          defaultExpanded={true}
          onClose={() => setIsQuizExpanded(false)}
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
      {/* 8. HERO IMAGE LIGHTBOX DIALOG                                             */}
      {/* ========================================================================= */}
      <Dialog open={isHeroImageModalOpen} onOpenChange={setIsHeroImageModalOpen}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl">
          <div className="space-y-0 text-right font-sans" dir="rtl">
            <DialogHeader className="sr-only">
              <DialogTitle>المحطة 1: التأسيس وبناء العقلية المهنية</DialogTitle>
              <DialogDescription>الميثاق المعتمد: رخصتك وسلاحك لدخول الأنظمة وفحص العمليات بأمان</DialogDescription>
            </DialogHeader>
            <div className="relative aspect-video w-full bg-muted overflow-hidden">
              <img
                src="/images/audit-map/step-1-start.webp"
                alt="المحطة 1: التأسيس وبناء العقلية المهنية"
                className="w-full h-full object-cover" loading="lazy" decoding="async" />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-sky-600 text-sky-700-foreground text-xs font-black">
                  المحطة 1 من 15
                </Badge>
                <Badge variant="outline" className="text-xs font-mono">
                  IIA GIAS 2024 • Domain 1 & 2
                </Badge>
              </div>
              <h3 className="text-lg font-black text-foreground">
                الميثاق المعتمد: رخصتك وسلاحك لدخول الأنظمة وفحص العمليات بأمان
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                قبل أن تفتح أي سجل محاسبي أو تفحص إدارة، يجب أن تضمن أن لديك تفويضاً رسمياً معتمداً من أعلى سلطة في الشركة (مجلس الإدارة ولجنة التدقيق). بدون هذا الميثاق، لا يملك المراجع أي سلطة نظامية، وقد يمنعه أي مدير من الفحص.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>


      {/* Auditor Toolkit Sheet (44 Templates) */}
      <AuditorToolkitSheet
        isOpen={isLocalToolkitOpen}
        onClose={() => setIsLocalToolkitOpen(false)}
      />

    </div>
  );
}
