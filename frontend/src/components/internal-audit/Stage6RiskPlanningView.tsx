// src/components/internal-audit/Stage6RiskPlanningView.tsx
// Redesigned Stage 6: "التخطيط المبني على المخاطر"
// (Risk-Based Audit Planning: Strategic Annual Plan & Engagement Planning)
// Crafted by a 30-year veteran Internal Audit Expert for newcomers & practitioners.
// Covers all 9 core foundational topics with engaging storytelling, interactive capacity calculator,
// Audit Universe mapping, gamified micro-challenge, and commercial bridges.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Calendar,
  Layers,
  Target,
  FileText,
  Clock,
  Users,
  Building2,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Copy,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Star,
  BookOpen,
  Check,
  CheckSquare,
  HelpCircle,
  Briefcase,
  TrendingUp,
  Sliders,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Scale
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

interface Stage6RiskPlanningViewProps {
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

export default function Stage6RiskPlanningView({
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
}: Stage6RiskPlanningViewProps) {
  // Micro-Challenge State (Scoping & Management Scope Limitation Attempt)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);


  // Active topic filter/tab in the 9 topics suite
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Interactive Capacity Calculator State (Simulating 5 Auditors)
  const [teamAuditorsCount, setTeamAuditorsCount] = useState<number>(5);
  const totalGrossHours = teamAuditorsCount * 1920; // 1920 gross hrs per auditor/year (40 hrs/wk * 48 wks)
  const adminAndLeavesHours = teamAuditorsCount * 420; // Leaves + training + admin
  const netDirectAuditHours = totalGrossHours - adminAndLeavesHours;
  const highRiskAllocated = Math.round(netDirectAuditHours * 0.65);
  const mediumRiskAllocated = Math.round(netDirectAuditHours * 0.25);
  const contingencyBuffer = netDirectAuditHours - highRiskAllocated - mediumRiskAllocated;

  // Progressive Disclosure: Optional section for advanced specialists (IIA GIAS Standard 9.1-9.4 & 13.1)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage6-optional-standards-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info("تمت العودة للمسار التدريبي المبسط بنجاح ✓");
  };


  // Handle micro-challenge selection
  const handleSelectOption = (idx: number) => {
    setSelectedAnswer(idx);
    setHasSubmittedAnswer(true);

    if (idx === 1) {
      toast.success("إجابة احترافية قيادية! (+100 XP) لقد دافعت عن استقلالية التخطيط وحدود النطاق ببراعة 🎯");
      if (onMarkCompleted) {
        onMarkCompleted("stage_6_micro_challenge", "تحدي تخطيط النطاق: حماية استقلالية الخطة ورفض تقييد نطاق الفحص");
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
      toast.error("إجابة غير دقيقة! تذكر أن حماية نطاق الخطة المبنية على المخاطر هي مسؤولية رئيس المراجعة أمام لجنة المراجعة.");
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
    toast.success("تم استيعاب منهجية التخطيط المبني على المخاطر وإعداد برامج المراجعة بنجاح! (+50 XP)");
  };

  // The 9 Core Topics Data
  const stage6TopicsList = [
    {
      id: "topic-1",
      number: 1,
      title: "الفرق بين خطة المراجعة السنوية وخطة المهمة | Annual Plan vs. Engagement Plan",
      subtitle: "الرؤية الكلية الاستراتيجية مقابل خارطة الطريق التكتيكية للمهمة الميدانية",
      icon: Compass,
      colorClass: "text-primary bg-primary/10 border-primary/20",
      content: {
        summary: "الخلط بين الخطة السنوية وخطة المهمة يربك عمل الفريق؛ الخطة السنوية هي البوصلة الكلية للمنظمة لعام كامل، بينما خطة المهمة هي الدليل التشغيلي لمهمة فحص واحدة.",
        comparison: [
          {
            type: "خطة المراجعة السنوية (RBAAP)",
            scope: "المنشأة بالكامل (Macro Level)",
            objective: "تحديد أي الإدارات والعمليات سيتم فحصها خلال العام، بناءً على ترتيب الأولويات بمصفوفة الخطر ومواءمة الميزانية والساعات.",
            approval: "لجنة المراجعة ومجلس الإدارة"
          },
          {
            type: "خطة المهمة الفردية (Engagement Plan / EPM)",
            scope: "مهمة واحدة محددة (Micro Level)",
            objective: "تحديد أهداف ونطاق الفحص الزمني والمكاني لمهمة معينة (مثال: مراجعة الخزينة للربع الثاني)، وتوزيع أفراد الفريق وإجراءات الاختبار.",
            approval: "رئيس المراجعة الداخلية (CAE) ومدير المهمة"
          }
        ],
        goldenPill: "الخطة السنوية هي خط سير الرحلة لعام كامل؛ وخطة المهمة هي تفاصيل النزول في كل محطة محددة!"
      }
    },
    {
      id: "topic-2",
      number: 2,
      title: "تحديد مجتمع المراجعة الشامل | Audit Universe",
      subtitle: "الحصر الكامل لكافة الكيانات القابلة للتدقيق داخل المنظمة دون إغفال أي نشاط",
      icon: Building2,
      colorClass: "text-sky-600 bg-sky-500/10 border-sky-500/20",
      content: {
        summary: "مجتمع المراجعة هو الخريطة الجغرافية لنشاط المراجعة؛ إذا غاب كيان من هذا المجتمع فلن يدخل في حسابات المخاطر ولن يُفحص إطلاقاً، مما يخلق ثغرة تأكيد خطيرة (Assurance Gap).",
        universeEntities: [
          { name: "1. الإدارات والقطاعات", desc: "المشتريات، المالية، الموارد البشرية، المبيعات، الشؤون القانونية، وسلاسل الإمداد." },
          { name: "2. المواقع الجغرافية والفروع", desc: "المقر الرئيسي، الفروع الإقليمية، المستودعات المركزية، ومنافذ البيع بالتجزئة." },
          { name: "3. الأنظمة والبرمجيات (IT Assets)", desc: "نظام ERP، بوابات الدفع الإلكتروني، خوادم البنية التحتية، ومنصات التجارة الرقمية." },
          { name: "4. المشاريع الكبرى وسلاسل الإمداد", desc: "المشاريع الرأسمالية الإنشائية، مزودو الخدمات السحابية، وشركات الخدمات الخارجية (Outsourced)." }
        ],
        goldenPill: "مجتمع المراجعة كائن حي متجدد؛ كل استحواذ جديد أو نظام برمجيات يُطلق يجب أن يُضاف فوراً للكون الرقابي!"
      }
    },
    {
      id: "topic-3",
      number: 3,
      title: "تقييم وتصنيف المخاطر | Risk Assessment & Scoring Engine",
      subtitle: "معادلة الخطر المزدوجة: المتأصل مقابل فاعلية الضوابط وسرعة الوقوع",
      icon: ShieldAlert,
      colorClass: "text-amber-600 bg-amber-500/10 border-amber-500/20",
      content: {
        summary: "لا يمكن تخصيص الساعات بالتساوي بين الأقسام؛ تقييم المخاطر هو الميزان العلمي الذي يحدد درجة خطورة كل كيان في مجتمع المراجعة لاحتساب أولويته الرقابية.",
        riskFormula: [
          {
            term: "1. الخطر المتأصل (Inherent Risk)",
            desc: "حجم الخطر الكامن في طبيعة النشاط دون احتساب أي ضوابط رقابية (الأثر المالي والاستراتيجي × احتمالية وتكرار الحدوث)."
          },
          {
            term: "2. نضج وفاعلية الضوابط (Control Maturity)",
            desc: "تقييم جودة أنظمة الرقابة الحالية وفصل المهام والأتمتة؛ هل هي قوية، متوسطة، أم هشة؟"
          },
          {
            term: "3. الخطر المتبقي وسرعته (Residual Risk & Velocity)",
            desc: "الخطر الفعلي الصافي الباقي بعد تطبيق الضوابط؛ مع قياس سرعة أثر الخطر (هل يحدث فجأة في ثوانٍ كالخرق السيبراني أم تدريجياً؟)."
          }
        ],
        goldenPill: "الخطر المتأصل يخبرك بحجم الوحش؛ والضوابط تخبرك بمتانة القفص؛ والخطر المتبقي يخبرك بفرصة هروبه وافتراسه لأرباح المنشأة!"
      }
    },
    {
      id: "topic-4",
      number: 4,
      title: "تحديد أولويات المراجعة | Prioritizing the Audit Universe & Heatmap",
      subtitle: "خريطة الحرارة 5x5 ومواءمة بيان شهية وتحمل المخاطر المعتمد من المجلس",
      icon: Layers,
      colorClass: "text-rose-600 bg-rose-500/10 border-rose-500/20",
      content: {
        summary: "الموارد الرقابية محدودة والمخاطر لا نهائية؛ تحديد الأولويات يضمن توجيه ساعات وجهد الفريق نحو المناطق الحمراء الأكثر تهديداً لأهداف المنشأة.",
        matrixPhases: [
          {
            category: "المناطق الحمراء (Critical / High)",
            cycle: "دورة فحص سنوية إلزامية",
            criteria: "خطر متبقي يتجاوز شهية المخاطر (الخزينة، العقود الضخمة، والسيبراني)؛ تستحوذ على 65% من ساعات الفريق."
          },
          {
            category: "المناطق الصفراء (Medium Risk)",
            cycle: "دورة فحص كل سنتين إلى 3 سنوات",
            criteria: "عمليات مستقرة بضوابط جيدة وتأثير مالي متوسط (المخازن المستقرة، والموارد البشرية)؛ تستحوذ على 25% من الساعات."
          },
          {
            category: "المناطق الخضراء (Low Risk)",
            cycle: "فحص دوري كل 3 إلى 5 سنوات أو بالمراقبة المستمرة",
            criteria: "أنشطة منخفضة الأثر والتعقيد؛ يُكتفى بمراقبتها عبر مؤشرات الأداء الآلية أو الاستعانة بالفحص الذاتي CSA."
          }
        ],
        goldenPill: "المراجع الضعيف يراجع الأقسام الهادئة ليتفادى الصدام؛ والمراجع القوي يذهب مباشرة للمناطق الحمراء حيث تشتعل المخاطر!"
      }
    },
    {
      id: "topic-5",
      number: 5,
      title: "إعداد خطة المراجعة السنوية | Preparing Risk-Based Annual Plan - RBAAP",
      subtitle: "صياغة الوثيقة الرسمية، التوزيع الفصلي، ومذكرة العرض والاعتماد للجنة المراجعة",
      icon: Calendar,
      colorClass: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
      content: {
        summary: "وثيقة الخطة السنوية هي عقد الالتزام بين رئيس المراجعة ولجنة المراجعة؛ تحدد ما سيتم إنجازه، والساعات المطلوبة، والميزانية التقديرية، والمهام المقترحة.",
        planComponents: [
          {
            title: "جدولة المهام الفصلية | Q1 - Q4",
            desc: "توزيع المهمات على أرباع السنة بمراعاة مواسم الذروة التشغيلية (مثال: عدم مراجعة المبيعات في نهاية العام المالي لتجنب إرباك الإغلاق)."
          },
          {
            title: "التخطيط المتدحرج الديناميكي | Dynamic Rolling Plan",
            desc: "الخطة ليست صنم جامداً؛ بل تُراجع دورياً كل ربع سنة لتحديث الأولويات وإدراج أي مخاطر استجدت في السوق أو المنشأة."
          },
          {
            title: "مذكرة الاعتماد الرسمي | Charter Submission",
            desc: "عرض الخطة ومصفوفة المخاطر على لجنة المراجعة لمناقشتها واعتمادها رسمياً وتوفير الميزانية والموارد اللازمة."
          }
        ],
        goldenPill: "خطة مراجعة بلا اعتماد من لجنة المراجعة هي مجرد اقتراح ودي؛ الاعتماد الرسمي هو الذي يمنح المهمات قوتها واستقلاليتها الملزمة!"
      }
    },
    {
      id: "topic-6",
      number: 6,
      title: "تحديد أهداف ونطاق مهمة المراجعة | Engagement Scope & Objectives - EPM",
      subtitle: "رسم الخطوط الحمراء للفحص وتحديد ما هو مشمول صراحة وما هو مستبعد",
      icon: Target,
      colorClass: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
      content: {
        summary: "قبل أن تبدأ أي مهمة، يجب أن تحدد هدفها بدقة وترسم حدود نطاقها؛ فالتدقيق بلا نطاق محدد يتحول إلى بحر هائج لا شاطئ له ولا ينتهي أبداً.",
        scopingRules: [
          {
            rule: "أهداف المهمة (Engagement Objectives)",
            desc: "ما هو التأكيد المطلوب؟ (مثال: تقديم تأكيد معقول حول سلامة إجراءات الترسية والتأكد من مطابقة الأسعار لشروط العقود)."
          },
          {
            rule: "المشمول في النطاق (In-Scope)",
            desc: "تحديد الحدود بدقة: الفترة الزمنية (المعاملات المنفذة في النصف الأول)، العمليات المحددة، والفروع الخاضعة للفحص."
          },
          {
            rule: "المستبعد من النطاق (Out-of-Scope)",
            desc: "إعلان ما لن يتم فحصه صراحة في هذه المهمة (مثال: استبعاد مشتريات الأصول الرأسمالية الكبرى) لتفادي سوء الفهم مع القيادة."
          }
        ],
        goldenPill: "إذا لم تحدد نطاقك بدقة، فستطلب منك الإدارة فحص كل شاردة وواردة، ثم تلومك على تأخر صدور التقرير النهائي!"
      }
    },
    {
      id: "topic-7",
      number: 7,
      title: "تحديد معايير التقييم | Evaluation Criteria & Standards",
      subtitle: "المسطرة العادلة والمقياس المعتمد مسبقاً للحكم على سلامة العمليات",
      icon: Scale,
      colorClass: "text-teal-600 bg-teal-500/10 border-teal-500/20",
      content: {
        summary: "المراجع لا يحكم بذوقه الشخصي أو انطباعاته؛ بل يقيس الواقع مقابل «معيار معتمد مسبقاً». الاتفاق المسبق على المعيار يحمي المراجع من أي جدل بيزنطي لاحق.",
        criteriaSources: [
          { source: "اللوائح والسياسات الداخلية", desc: "دليل سياسات وإجراءات الشركة (SOPs)، لائحة تفويض الصلاحيات (DOA)، ومدونة السلوك المهني." },
          { source: "القوانين والتشريعات الإلزامية", desc: "نظام العمل والعمال، لوائح هيئة السوق المالية، متطلبات الفوترة الإلكترونية والزكاة (ZATCA)." },
          { source: "المعايير الدولية والممارسات الرائدة", desc: "معايير إطار COSO، معايير الأيزو (ISO)، وأفضل الممارسات القياسية العالمية في الصناعة (Best Practices)." }
        ],
        goldenPill: "القاعدة الذهبية: إذا لم يكن هناك معيار مكتوب ومعتمد مسبقاً، فلا يمكنك تسجيل الملاحظة كمخالفة؛ بل كفرصة تحسين استشارية!"
      }
    },
    {
      id: "topic-8",
      number: 8,
      title: "إعداد برنامج المراجعة Audit Program",
      subtitle: "خارطة الطريق الميدانية: تحويل الأهداف والمخاطر إلى خطوات فحص إجرائية دقيقة",
      icon: FileText,
      colorClass: "text-cyan-600 bg-cyan-500/10 border-cyan-500/20",
      content: {
        summary: "برنامج المراجعة هو السلاح التنفيذي للمراجع الميداني؛ يترجم المخاطر إلى خطوات واضحة خطوة بخطوة، ويحدد أسلوب الاختبار، وحجم العينة، والساعات المخصصة.",
        programSteps: [
          {
            step: "وصف الإجراء الفاحص بدقة",
            detail: "بدء الإجراء بفعل عملي: (افحص عينة من 30 أمر شراء، طابق التواقيع، تحقق من إدخال بضائع المستودع بنظام ERP)."
          },
          {
            step: "تحديد أسلوب الاختبار الرقابي",
            detail: "تحديد وسيلة الإثبات: فحص مستندي (Inspection)، ملاحظة حية (Observation)، استفسار (Inquiry)، أو إعادة أداء مستقل (Reperformance)."
          },
          {
            step: "تسمية المراجع المسؤول وتخصيص الساعات",
            detail: "توزيع الخطوات على أفراد الفريق حسب الكفاءة وتحديد الساعات التقديرية لكل خطوة لمنع إهدار الوقت الميداني."
          }
        ],
        goldenPill: "برنامج المراجعة الممتاز هو الذي يستطيع مراجع بديل استلامه في الصباح وتنفيذ كافة خطواته الميدانية دون أن يحتاج لسؤال أحد!"
      }
    },
    {
      id: "topic-9",
      number: 9,
      title: "تحديد الموارد والجدول الزمني | Resource Allocation & Timetable",
      subtitle: "حساب الطاقة الاستيعابية، مواءمة مهارات الفريق، وجدولة مراحل المهمة",
      icon: Clock,
      colorClass: "text-purple-600 bg-purple-500/10 border-purple-500/20",
      content: {
        summary: "إدارة المراجعة فن إدارة موارد محدودة؛ حساب الطاقة الاستيعابية ومواءمة التخصصات يضمن تنفيذ المهمات بأعلى جودة وفي المواعيد المحددة دون تأخير.",
        capacityRules: [
          {
            element: "حساب صافي الساعات المباشرة (Net Direct Hours)",
            desc: "خصم الإجازات الرسمية والمرضية وساعات التدريب السنوي والشؤون الإدارية من إجمالي ساعات الفريق للوصول للوقت الرقابي الفعلي."
          },
          {
            element: "مواءمة المهارات الفنية (Skill Matching)",
            desc: "إسناد مهام الفحص المالي لحاملي SOCPA، والمهام التقنية والسيبرانية لحاملي CISA، ومراجعة العقود الهندسية لمهندس مختص."
          },
          {
            element: "الجدول الزمني لمعالم المهمة (Engagement Milestones)",
            desc: "تحديد مواعيد قطعية لـ: الاجتماع الافتتاحي، انتهاء العمل الميداني، تسليم مسودة التقرير، والاجتماع الختامي (Exit Meeting)."
          }
        ],
        goldenPill: "تخطيط الساعات هو الفرق بين قسم مراجعة محترف يسلم تقاريره في موعدها، وقسم متخبط يعيش في تأخير دائم وتبريرات مستمرة!"
      }
    }
  ];

  return (
    <div className="space-y-1 animate-in fade-in duration-500 text-right" dir="rtl">

      {/* ========================================================================= */}
      {/* 1. HERO BANNER: 30-YEAR EXPERT MENTOR & STAGE 6 IDENTITY                  */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-yellow-50/60 to-violet-50/40 p-6 sm:p-8 shadow-xs before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-amber-500 before:via-yellow-400 before:to-violet-400">
        <div className="absolute top-0 left-0 w-80 h-80 bg-amber-200/40 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-200/35 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-900 font-bold px-3 py-1 rounded-xl text-xs sm:text-sm">
                المرحلة السادسة • التخطيط الاستراتيجي السنوي وتخطيط المهمة
              </Badge>
              <Badge variant="secondary" className="bg-success/10 text-success border-success/20 font-bold px-3 py-1 rounded-xl text-xs">
                9 موضوعات أساسية • حاسبة الطاقة الاستيعابية وخريطة الأولويات
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight">
              <span dir="rtl">المرحلة 6: التخطيط المبني على المخاطر</span>
              <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Risk-Based Audit Planning (RBAP)</span>
            </h1>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              «من واقع مئات الخطط الرقابية المبنية على المخاطر في كبرى المنظمات، يتجلى السر الأكبر:
              <span className="font-bold text-foreground mx-1">
                ساعات المراجعة هي أثمن عملة تملكها؛ إذا أنفقتها في فحص الأماكن الهادئة، أهدرت قيمة المهنة وفتحت الباب للمفاجآت الكارثية!
              </span>
              في هذه المرحلة ستتقن كيف تبني خطتك السنوية المعتمدة (RBAAP)، وتحدد أهداف ونطاق مهامك الفردية (EPM)، وتبني برامج مراجعة ميدانية محكمة تحمي المنشأة من الألف إلى الياء!»
            </p>
          </div>

          {/* Quick Metrics Badge Card */}
          <div className="shrink-0 w-full md:w-auto p-4 rounded-2xl bg-secondary/50 border border-border/70 backdrop-blur-xs flex md:flex-col items-center justify-around gap-4 text-center">
            <div>
              <div className="text-2xl font-black text-primary font-mono">9</div>
              <div className="text-[11px] text-muted-foreground font-bold">محاور تخطيطية</div>
            </div>
            <div className="h-8 md:h-px w-px md:w-full bg-border" />
            <div>
              <div className="text-2xl font-black text-success font-mono">RBAAP</div>
              <div className="text-[11px] text-muted-foreground font-bold">الخطة السنوية</div>
            </div>
            <div className="h-8 md:h-px w-px md:w-full bg-border" />
            <div>
              <div className="text-2xl font-black text-warning font-mono">+100</div>
              <div className="text-[11px] text-muted-foreground font-bold">نقاط خبرة XP</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. REAL STORY: 30-YEAR EXPERT ANECDOTE (TRADITIONAL VS RISK-BASED)        */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-warning/30 bg-warning/5 p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-warning/20 border border-warning/30 flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-foreground">
              لغز الـ 3,000 ساعة التي ضاعت في مراجعة الأقسام الهادئة وترك البركان يغلي!
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              الفرق المصيري بين المراجعة الدورية التقليدية والتخطيط المبني على المخاطر
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Traditional Audit Trap */}
          <div className="p-4 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2">
            <div className="flex items-center gap-2 text-destructive font-black text-xs sm:text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>فخ المراجعة الدورية العمياء (Cyclical Audit Trap)</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              في إحدى كبرى الشركات الصناعية، كان رئيس المراجعة يتبع جدولاً تقليدياً: يراجع كل فرع وقسم كل 3 سنوات دورياً بالدور! أمضى الفريق 3,000 ساعة في مراجعة فروع هادئة لا يتجاوز دخلها 2%، بينما استحدثت الشركة منصة تجارة رقمية وسلاسل إمداد سريعة تركوها بلا فحص لأن &quot;دورها لم يحن بعد&quot;! انفجرت المنصة بخسائر واحتيال بـ 40 مليون ريال، وعاتب المجلس المراجع قائلاً: «أين كنتم؟!».
            </p>
          </div>

          {/* Risk-Based Modern Planning */}
          <div className="p-4 rounded-2xl bg-success/5 border border-success/20 space-y-2">
            <div className="flex items-center gap-2 text-success font-black text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>التخطيط المبني على المخاطر الحديث (Risk-Based Planning)</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              المراجع الداخلي المحترف لا ينظر للدور ولا للعادة؛ بل يبني مجتمع المراجعة Audit Universe، ويقيم المخاطر المتبقية في مصفوفة 5x5، ويوجه 65% من ساعات الفريق نحو العمليات المستجدة والحرجة، مع الاحتفاظ بـ 10% كهامش طوارئ. النتيجة: التواجد الدائم في قلب الأحداث، وحماية أهداف المنشأة، ونيل ثقة رئيس لجنة المراجعة بلا منازع.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-card border border-border/80 flex items-center gap-3 text-xs sm:text-sm text-foreground">
          <span className="font-bold">
            الدرس المستفاد للمراجع الداخلي: خطتك السنوية ليست منقوشة على حجر، بل بوصلة ديناميكية تدور وتتحرك حيثما تشتعل المخاطر في بيئة الأعمال!
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. TOPIC SELECTION / SUITE TABS (THE 9 FOUNDATIONAL TOPICS)               */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border/70 pb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-foreground">
              المحاور الـ 9 المتكاملة للتخطيط المبني على المخاطر
            </h2>
            <p className="text-xs text-muted-foreground">
              من التمييز بين الخطتين وبناء مجتمع المراجعة إلى هندسة برنامج الفحص الميداني وحساب الساعات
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
              عرض كافة المحاور (9)
            </Button>

            <Button
              type="button"
              variant={activeTopicTab === "topic-8" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("topic-8")}
              className="text-xs font-bold rounded-xl h-8 px-3 gap-1.5 cursor-pointer bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
            >
              <FileText className="w-3.5 h-3.5 text-primary" />
              <span>برنامج المراجعة</span>
            </Button>
          </div>
        </div>

        {/* The Topics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stage6TopicsList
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

                    {/* Topic 1 Specifics (Comparison) */}
                    {topic.content.comparison && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.comparison.map((cmp, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-1">
                            <span className="font-bold text-foreground block">{cmp.type}</span>
                            <div className="text-[11px] text-muted-foreground leading-relaxed space-y-0.5">
                              <div><strong>النطاق:</strong> {cmp.scope}</div>
                              <div><strong>الهدف:</strong> {cmp.objective}</div>
                              <div><strong>الاعتماد:</strong> {cmp.approval}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 2 Specifics (Universe) */}
                    {topic.content.universeEntities && (
                      <div className="space-y-1.5 pt-2 border-t border-border/60">
                        {topic.content.universeEntities.map((ent, idx) => (
                          <div key={idx} className="p-2 rounded-xl bg-secondary/30 text-xs space-y-0.5">
                            <span className="font-bold text-foreground text-[11px] block">{ent.name}</span>
                            <span className="text-[10px] text-muted-foreground">{ent.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 3 Specifics (Risk Formula) */}
                    {topic.content.riskFormula && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.riskFormula.map((rf, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-primary block">{rf.term}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{rf.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 4 Specifics (Prioritizing Phases) */}
                    {topic.content.matrixPhases && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.matrixPhases.map((mp, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/30 text-xs space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-foreground">{mp.category}</span>
                              <Badge variant="outline" className="text-[10px] py-0 px-1.5 border-border">
                                {mp.cycle}
                              </Badge>
                            </div>
                            <p className="text-[10px] text-muted-foreground">{mp.criteria}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 5 Specifics (RBAAP Components) */}
                    {topic.content.planComponents && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.planComponents.map((pc, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{pc.title}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{pc.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 6 Specifics (Scoping Rules) */}
                    {topic.content.scopingRules && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.scopingRules.map((sr, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{sr.rule}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{sr.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 7 Specifics (Criteria Sources) */}
                    {topic.content.criteriaSources && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.criteriaSources.map((cs, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/30 text-xs space-y-0.5">
                            <span className="font-bold text-teal-600 block">{cs.source}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{cs.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 8 Specifics (Program Steps) */}
                    {topic.content.programSteps && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.programSteps.map((ps, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{ps.step}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{ps.detail}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 9 Specifics (Capacity Rules) */}
                    {topic.content.capacityRules && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.capacityRules.map((cr, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-purple-600 block">{cr.element}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{cr.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Golden Pill */}
                  {topic.content.goldenPill && (
                    <div className="p-2.5 rounded-2xl bg-secondary/50 border border-border/60 text-xs text-foreground font-semibold flex items-center gap-2 mt-3">
                      <span className="text-[11px] leading-tight">{topic.content.goldenPill}</span>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. INTERACTIVE AUDIT CAPACITY & RESOURCE ALLOCATION CALCULATOR             */}
      {/* ========================================================================= */}
      <div id="capacity-calculator" className="rounded-3xl border border-primary/30 bg-card p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/70 pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground font-black text-xs px-2.5 py-0.5">
                حاسبة الطاقة الاستيعابية التفاعلية
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">Resource Capacity Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-foreground">
              حساب صافي الساعات الرقابية المباشرة وتوزيع الميزانية السنوية
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              جرّب تغيير عدد أفراد فريق المراجعة لتشاهد كيف تُحسب الساعات المباشرة وتُوزع على المخاطر الحرجة والاحتياطي
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-foreground">حجم الفريق:</span>
            {[3, 5, 8, 12].map(num => (
              <Button
                key={num}
                type="button"
                variant={teamAuditorsCount === num ? "default" : "outline"}
                size="sm"
                onClick={() => setTeamAuditorsCount(num)}
                className="text-xs font-bold rounded-xl h-8 px-3 cursor-pointer"
              >
                {num} مراجعين
              </Button>
            ))}
          </div>
        </div>

        {/* Dynamic Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-secondary/40 border border-border/70 text-center space-y-1">
            <span className="text-xs text-muted-foreground font-semibold">إجمالي الساعات المتاحة (Gross)</span>
            <div className="text-2xl font-black text-foreground font-mono">{totalGrossHours.toLocaleString()} ساعة</div>
            <span className="text-[10px] text-muted-foreground">({teamAuditorsCount} مراجعين × 1,920 س)</span>
          </div>

          <div className="p-4 rounded-2xl bg-destructive/5 border border-destructive/20 text-center space-y-1">
            <span className="text-xs text-destructive font-semibold">إجازات وتدريب وإدارة (Non-Audit)</span>
            <div className="text-2xl font-black text-destructive font-mono">-{adminAndLeavesHours.toLocaleString()} ساعة</div>
            <span className="text-[10px] text-muted-foreground">(420 ساعة مقتطعة لكل مراجع)</span>
          </div>

          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-center space-y-1">
            <span className="text-xs text-primary font-semibold">صافي ساعات الفحص الميداني</span>
            <div className="text-2xl font-black text-primary font-mono">{netDirectAuditHours.toLocaleString()} ساعة</div>
            <span className="text-[10px] text-primary font-bold">(ساعات العمل المباشرة المتاحة)</span>
          </div>

          <div className="p-4 rounded-2xl bg-success/10 border border-success/20 text-center space-y-1">
            <span className="text-xs text-success font-semibold">تخصيص المخاطر الحرجة (65%)</span>
            <div className="text-2xl font-black text-success font-mono">{highRiskAllocated.toLocaleString()} ساعة</div>
            <span className="text-[10px] text-success font-bold">تغطي الكيانات الحمراء ذات الأولوية</span>
          </div>
        </div>

        {/* Detailed Allocation Bars */}
        <div className="p-5 rounded-2xl bg-secondary/20 border border-border/80 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-foreground">
            <span>توزيع ساعات الفحص الميداني المباشر ({netDirectAuditHours.toLocaleString()} ساعة):</span>
            <span className="text-muted-foreground">معادلة معايير GIAS 2024</span>
          </div>

          <div className="h-4 w-full bg-secondary rounded-full overflow-hidden flex">
            <div style={{ width: "65%" }} className="bg-destructive/80" title="المخاطر الحرجة 65%" />
            <div style={{ width: "25%" }} className="bg-warning/80" title="المخاطر المتوسطة 25%" />
            <div style={{ width: "10%" }} className="bg-success/80" title="احتياطي الطوارئ 10%" />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-1">
            <div className="p-2 rounded-xl bg-destructive/10 text-destructive font-bold">
              المخاطر الحرجة: {highRiskAllocated.toLocaleString()} ساعة (65%)
            </div>
            <div className="p-2 rounded-xl bg-warning/10 text-warning font-bold">
              المخاطر المتوسطة: {mediumRiskAllocated.toLocaleString()} ساعة (25%)
            </div>
            <div className="p-2 rounded-xl bg-success/10 text-success font-bold">
              احتياطي الطوارئ: {contingencyBuffer.toLocaleString()} ساعة (10%)
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4.5. THE 7 STAGE-GATES OF AUDIT ENGAGEMENT LIFECYCLE (بوابات الحوكمة السبع)  */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-sky-300/80 bg-gradient-to-br from-card via-card to-sky-50/20 p-6 sm:p-7 space-y-6 shadow-xs">
        <div className="flex items-center justify-between gap-3 flex-wrap border-b border-border/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/10 border border-sky-500/25 text-sky-600 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6 text-sky-600" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-sky-600 text-white font-black text-xs px-2.5 py-0.5">
                  بوابات الحوكمة السبع لدورة حياة المهمة 🚪
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">GIAS 2024 Domain V</span>
              </div>
              <h3 className="text-base sm:text-xl font-black text-foreground mt-0.5">
                المسار الإجرائي الشامل: كيف تقود مهمة تدقيق ميداني بامتياز عبر 7 محطات معتمدة
              </h3>
            </div>
          </div>
          <Badge variant="outline" className="border-sky-300 text-sky-700 bg-sky-50 text-xs font-bold px-3 py-1">
            من التكليف حتى إغلاق التوصيات (CAP)
          </Badge>
        </div>

        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
          تعتمد إدارة المراجعة الداخلية الحديثة مفهوم <strong>بوابات الجودة الرقابية (Stage-Gates)</strong>؛ بحيث لا ينتقل فريق الفحص من مرحلة إلى المرحلة التالية إلا بعد استيفاء مخرجات معينة واعتمادها من المشرف الرقابي (Quality Gatekeeper). يضمن هذا النظام جودة أوراق العمل واستقلالية الرأي ومنع المفاجآت في الاجتماع الختامي:
        </p>

        {/* 7 Stage-Gates Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {[
            {
              gate: 1,
              title: "التكليف والتفويض",
              enTitle: "Mandate & TOR",
              icon: Briefcase,
              color: "text-blue-600 bg-blue-500/10 border-blue-500/25",
              input: "الخطة السنوية المعتمدة ومجتمع المراجعة",
              output: "خطاب التكليف الرسمي (Engagement Letter)",
              signoff: "رئيس المراجعة الداخلية (CAE)",
              desc: "إشعار الإدارة الخاضعة للمراجعة رسمياً وتحديد فريق العمل وحدود السرية والصلاحيات."
            },
            {
              gate: 2,
              title: "المسح والاجتماع الافتتاحي",
              enTitle: "Preliminary Survey & Kickoff",
              icon: Users,
              color: "text-amber-600 bg-amber-500/10 border-amber-500/25",
              input: "اللوائح، السياسات، وقوائم البيانات (PBC)",
              output: "مذكرة تخطيط المهمة (EPM) ومحضر الافتتاح",
              signoff: "مدير مراجعة العمليات + مدير الإدارة",
              desc: "عقد الاجتماع الافتتاحي وبناء الفهم التمهيدي وتوثيق نطاق المهمة ومعايير التقييم."
            },
            {
              gate: 3,
              title: "مصفوفة RCM وبرنامج التدقيق",
              enTitle: "RCM & Audit Program",
              icon: Layers,
              color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/25",
              input: "خرائط العمليات وسجل المخاطر التفصيلي",
              output: "مصفوفة RCM وبرنامج الفحص الميداني المعتمد",
              signoff: "مدير الفحص الفني (Engagement Lead)",
              desc: "ربط كل خطر بالضابط الرقابي المقابل وتصميم خطوات فحص ToD و ToE وتحديد العينات."
            },
            {
              gate: 4,
              title: "الفحص الميداني والأدلة",
              enTitle: "Fieldwork & Evidence",
              icon: Target,
              color: "text-indigo-600 bg-indigo-500/10 border-indigo-500/25",
              input: "العينات الإحصائية وقواعد بيانات ERP",
              output: "أوراق عمل الفحص الموثقة (WP Signoffs)",
              signoff: "المشرف المباشر (Audit Supervisor)",
              desc: "تنفيذ خطوات الاختبار الميداني، فحص الوثائق، وتوثيق الأدلة الكافية والموثوقة."
            },
            {
              gate: 5,
              title: "صياغة الملاحظات (5 C's)",
              enTitle: "Findings Formulation",
              icon: FileText,
              color: "text-rose-600 bg-rose-500/10 border-rose-500/25",
              input: "سجل الانحرافات والأدلة الميدانية الثبوتية",
              output: "بطاقات الملاحظات المصاغة بالأركان الخمسة",
              signoff: "مراجع الجودة الداخلي (Peer Review)",
              desc: "هيكلة الملاحظة: المعيار والحالة والسبب الجذري والأثر المالي والتوصيات SMART."
            },
            {
              gate: 6,
              title: "مسودة التقرير والاجتماع الختامي",
              enTitle: "Draft Report & Exit Conference",
              icon: MessageCircle,
              color: "text-purple-600 bg-purple-500/10 border-purple-500/25",
              input: "مسودة التقرير الشاملة وجداول الملاحظات",
              output: "محضر الاجتماع الختامي وردود الإدارة المكتوبة",
              signoff: "مدير الإدارة الخاضعة للمراجعة + CAE",
              desc: "عرض النتائج بشفافية، مناقشة الملاحظات، والاتفاق على خطط المعالجة وتواريخ الاستحقاق."
            },
            {
              gate: 7,
              title: "التقرير النهائي والمتابعة (CAP)",
              enTitle: "Final Report & Follow-up",
              icon: CheckCircle2,
              color: "text-success bg-success/10 border-success/25",
              input: "التقرير المعتمد ومصفوفة خطط العمل CAP",
              output: "التقرير التنفيذي للجنة المراجعة وسجل المتابعة",
              signoff: "لجنة المراجعة (Audit Committee)",
              desc: "إصدار التقرير النهائي المعتمد ومتابعة تنفيذ الإجراءات التصحيحية حتى الإغلاق التام."
            }
          ].map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.gate}
                className="p-4 rounded-2xl bg-secondary/30 border border-border/80 hover:border-primary/40 transition-all space-y-2.5 shadow-2xs text-right"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center border shrink-0", g.color)}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-foreground block">
                        البوابة {g.gate}: {g.title}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono block">
                        {g.enTitle}
                      </span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-bold px-1.5 py-0.5 border-border">
                    Gate {g.gate}
                  </Badge>
                </div>

                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {g.desc}
                </p>

                <div className="pt-2 border-t border-border/60 space-y-1 text-[11px]">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="font-semibold text-foreground/80">المخرج الأساسي:</span>
                    <span className="font-medium text-primary text-[10px] text-left truncate max-w-[130px]">{g.output}</span>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="font-semibold text-foreground/80">جهة الاعتماد:</span>
                    <span className="font-bold text-foreground text-[10px]">{g.signoff}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. GAMIFIED MICRO-CHALLENGE (+100 XP)                                     */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-7 space-y-5 shadow-xs">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  تحدي تخطيط النطاق: حماية استقلالية الخطة والتصدي لمحاولة تقييد النطاق
                </h3>
                <Badge className="bg-warning text-warning-foreground font-black text-xs px-2 py-0.5">
                  +100 XP
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                اختبر تصرفك القيادي عندما تحاول الإدارة التنفيذية استبعاد كيان عالي المخاطر من الخطة السنوية
              </p>
            </div>
          </div>

          {progressRecord.quizPassed && (
            <Badge variant="secondary" className="bg-success/10 text-success border border-success/20 text-xs font-bold gap-1 px-3 py-1 rounded-xl">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>تم اجتياز التحدي بنجاح (+100 XP)</span>
            </Badge>
          )}
        </div>

        {/* Case Scenario */}
        <div className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border/80 space-y-2 text-xs sm:text-sm text-foreground leading-relaxed">
          <span className="font-bold text-primary block">السيناريو الميداني:</span>
          <p>
            «خلال إعدادك لخطة المراجعة السنوية المبنية على المخاطر لعام 2026، وضعت منصة التجارة الإلكترونية المستحدثة على رأس أولويات الخطة لتصنيفها كـ (خطر حرج) بسبب تسارع مدفوعاتها وعجز تشغيلي غامض. طلب منك الرئيس التنفيذي (CEO) ودياً استبعاد هذه المنصة من خطة المراجعة للعام الحالي بحجة: «أن الفريق مشغول بتثبيت النظام والتدقيق سيعطل انطلاقتهم، ويمكن مراجعتها العام القادم». كيف تتصرف كمدقق داخلي ملتزم بالمعايير الدولية؟»
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {[
            {
              text: "الموافقة فوراً على طلب الرئيس التنفيذي وحذف المنصة من الخطة مجاملة له وكسباً لعلاقة ودية مع الإدارة التنفيذية.",
              isCorrect: false
            },
            {
              text: "التمسك بإدراج المنصة في الخطة السنوية استناداً لتقييم المخاطر الموضوعي، مع مناقشة الرئيس التنفيذي في مخاوفه، وإذا أصر على الحذف، يتم إبلاغ لجنة المراجعة صراحة بهذا الطلب باعتباره محاولة لتقييد النطاق (Scope Limitation)، واللجنة هي صاحبة القرار النهائي.",
              isCorrect: true
            },
            {
              text: "تأجيل الخطة السنوية بالكامل وإلغاء اجتماعات لجنة المراجعة حتى تنتهي المنصة من مشاكلها التشغيلية.",
              isCorrect: false
            },
            {
              text: "تنفيذ مراجعة سرية للمنصة في عطلة نهاية الأسبوع دون إعلام الرئيس التنفيذي أو لجنة المراجعة.",
              isCorrect: false
            }
          ].map((opt, idx) => {
            const isChosen = selectedAnswer === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={cn(
                  "w-full text-right p-4 rounded-2xl border transition-all text-xs sm:text-sm flex items-start gap-3 cursor-pointer",
                  isChosen
                    ? opt.isCorrect
                      ? "bg-success/10 border-success text-success-foreground ring-2 ring-success/20 font-bold"
                      : "bg-destructive/10 border-destructive text-destructive font-bold"
                    : "bg-card border-border hover:bg-secondary/50 text-foreground"
                )}
              >
                <span className={cn(
                  "w-6 h-6 rounded-full border flex items-center justify-center font-mono text-xs shrink-0 mt-0.5",
                  isChosen
                    ? opt.isCorrect ? "bg-success text-success-foreground border-success" : "bg-destructive text-destructive-foreground border-destructive"
                    : "border-border text-muted-foreground"
                )}>
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{opt.text}</span>
              </button>
            );
          })}
        </div>

        {hasSubmittedAnswer && (
          <div className={cn(
            "p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed",
            selectedAnswer === 1
              ? "bg-success/10 border-success/30 text-success"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          )}>
            {selectedAnswer === 1 ? (
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  <strong>تصرف قيادي احترافي!</strong> المعايير الدولية (معيار GIAS 9.4 و 11.3) واضحة تماماً: خطة المراجعة تُبنى على تقييم المخاطر المستقل، ولا يجوز للإدارة التنفيذية فرض قيود على النطاق (Scope Limitation)؛ ولجنة المراجعة هي المرجع الوحيد لاعتماد أو تعديل الخطة.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  <strong>إجابة غير صحيحة!</strong> راجع الخيار الثاني؛ المراجع لا يجامل في المخاطر الحرجة ولا يعمل في الخفاء، بل يستند للمهنية ولجنة المراجعة.
                </span>
              </div>
            )}
          </div>
        )}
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
        <div className="p-6 sm:p-8 border-t border-border/70 bg-secondary/[0.12] space-y-6 animate-in fade-in duration-300">
          {/* Top Action Bar (Clean, Non-repetitive) */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-300/40 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
              </div>
              <span className="text-xs sm:text-sm font-black text-foreground">
                المحاور الإثرائية المتخصصة والتطبيقات القيادية
              </span>
            </div>
            <Button
              type="button"
              onClick={handleCloseAdvanced}
              size="sm"
              variant="outline"
              className="bg-card text-foreground hover:bg-secondary border-border/80 font-bold text-xs rounded-xl px-3.5 h-8 gap-1.5 shadow-2xs cursor-pointer"
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          {/* Grid of 4 In-Depth Advanced Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Module 1: Agile Auditing & Rolling Plans */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 1: المراجعة الرشيقة والخطط المتجددة
                </Badge>
                <Calendar className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                منهجية المراجعة الرشيقة والخطط المتجددة (Agile Rolling Plans)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">التحول من الخطة السنوية المتكلسة إلى التخطيط الربع سنوي المتجدد (Rolling Plan):</strong> اعتماد خطة أفقية لـ 12 شهراً تتجدد كل 3 أشهر لمواكبة التغيرات المتسارعة في بيئة الأعمال ومخاطر الذكاء الاصطناعي وتقلبات الأسواق.
                </li>
                <li>
                  <strong className="text-foreground">فترات العمل الرشيقة (Audit Sprints & Kanban):</strong> تقسيم المهمة إلى فترات سريعة من أسبوعين إلى 3 أسابيع، وتقديم مخرجات تأكيدية فورية (Minimum Viable Assurance) للإدارة بدلاً من الانتظار لأشهر لإصدار التقرير النهائي.
                </li>
                <li>
                  <strong className="text-foreground">بروتوكول إعادة ضبط الخط الأساسي (Mid-Year Re-baselining):</strong> آلية معيارية واضحة لتعديل أولويات الخطة بعد موافقة رئيس لجنة المراجعة عند حدوث عمليات استحواذ كبرى أو اختراقات سيبرانية حرجة.
                </li>
              </ul>
            </div>

            {/* Module 2: Multi-Dimensional Universe & Monte Carlo Simulation */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 2: النمذجة الإحصائية المتقدمة
                </Badge>
                <Target className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                نمذجة مجتمع المراجعة متعدد الأبعاد ومحاكاة مونت كارلو
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">هندسة مجتمع المراجعة الهرمي (Hierarchical Universe):</strong> هيكلة الكيانات والأنظمة والعمليات الحيوية وسلاسل الإمداد ومبادرات ESG في مصفوفة رقمية موحدة تمنع تفويت أي وحدة تشغيلية.
                </li>
                <li>
                  <strong className="text-foreground">محاكاة مونت كارلو للأولويات الرقابية (Monte Carlo Simulation):</strong> تشغيل آلاف السيناريوهات الرياضية العشوائية لتوزيع الأوزان النسبية بين مخاطر الأثر المالي، السمعة، والالتزام التنظيمي عند تعادل درجات التقييم بين إدارتين حرجتين.
                </li>
                <li>
                  <strong className="text-foreground">تكامل تقييم مخاطر الاحتيال (Fraud Risk Integration):</strong> تضمين مؤشرات فرص الاحتيال وضغوط الإدارة في معادلة حساب المخاطر المتأصلة (Inherent Risk Scoring) وليس فقط حجم العمليات المالية.
                </li>
              </ul>
            </div>

            {/* Module 3: Capacity Modeling & Co-Sourcing Ecosystem */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 3: هندسة الطاقة الاستيعابية المرنة
                </Badge>
                <Users className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                نمذجة الطاقة الاستيعابية للموارد واستراتيجية التعاقد المشترك
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">حساب الساعات الإنتاجية الصافية (Net Available Audit Hours):</strong> استبعاد الإجازات الرسمية والمرضية وساعات التدريب المهني (40 ساعة سنوياً وفق المعايير) والاجتماعات الإدارية، للوصول لمعدل استغلال إنتاجي مستهدف بين 75% و 80%.
                </li>
                <li>
                  <strong className="text-foreground">منظومة التعاقد المشترك (Co-Sourcing Strategy):</strong> تحديد التخصصات الدقيقة النادرة (مثل: فحص العقود الذكية بالبلوكشين، أو اختبارات الاختراق الأخلاقي، أو تدقيق مشتقات الطاقة) التي يُفضل الاستعانة فيها ببيوت خبرة عالمية لتعزيز جودة المراجعة بتكلفة مرنة.
                </li>
                <li>
                  <strong className="text-foreground">إدارة تعاقب الكفاءات والتدريب المتقدم:</strong> سد فجوات المهارات الحديثة بتدريب فريق المراجعة على تحليل البيانات الضخمة (Power BI / Python) وأدوات الذكاء الاصطناعي التوليدي الآمن.
                </li>
              </ul>
            </div>

            {/* Module 4: Executive Board Pitch & Assurance Defense */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 4: الإقناع الاستراتيجي لمجلس الإدارة
                </Badge>
                <Scale className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                فن الدفاع عن الخطة الاستراتيجية واعتمادها أمام لجنة المراجعة
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">صياغة العرض التنفيذي الفعّال (Audit Committee Pitch Deck):</strong> تقديم الخطة بلغة استراتيجية تربط مهام المراجعة بالأهداف الكبرى للشركة ومخاطرها الحرجة، بعيداً عن السرد المحاسبي التقليدي الممل.
                </li>
                <li>
                  <strong className="text-foreground">إدارة محاولات تقليص النطاق (Handling Scope Limitations):</strong> التصدي لضغوط الإدارة التنفيذية الرامية لاستبعاد مشاريع استراتيجية معينة بحجة السرية، والتمسك بالحق المعياري في مراجعة أي نشاط يمس أموال المؤسسة.
                </li>
                <li>
                  <strong className="text-foreground">بروتوكول الإفصاح عن عجز الموارد (Resource Limitation Disclosure):</strong> إلزام لجنة المراجعة بتسجيل إقرار رسمي بالمخاطر المتبقية التي لن تتم تغطيتها في حال رفض توفير الميزانية الكافية للفريق (وفق معيار GIAS 9.3).
                </li>
              </ul>
            </div>
          </div>

          {/* Advanced Real-World Scenario / Masterclass Dilemma */}
          <div className="p-5 sm:p-6 rounded-2xl bg-card border-2 border-primary/20 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                دراسة حالة متقدمة للمحترفين ⚡
              </Badge>
              <h5 className="text-sm sm:text-base font-black text-foreground">
                صراع استبعاد قطاع الاستحواذات الدولية من خطة المراجعة السنوية
              </h5>
            </div>

            <div className="p-4 rounded-xl bg-secondary/50 border border-border/80 text-xs sm:text-sm text-foreground/90 space-y-2 leading-relaxed">
              <p>
                <strong>السيناريو المعقد:</strong> أثناء إعداد الخطة السنوية لمجموعة قابضة، خصص رئيس المراجعة الداخلية 800 ساعة تدقيقية لمراجعة صفقة استحواذ دولية جديدة بقيمة 450 مليون دولار في شرق آسيا. اعترض الرئيس التنفيذي بشدة وقدم مذكرة سرية لرئيس مجلس الإدارة يطالب فيها بشطب المهمة من الخطة بدعوى أن التدقيق الميداني سيزعج الشركاء الجدد ويعطل اتفاقيات الاندماج ويفشي أسرار الصفقات.
              </p>
              <p>
                <strong>التشخيص الرقابي المتخصص:</strong> أدرك رئيس المراجعة أن الرضوخ للطلب يعد قيداً صريحاً على نطاق المراجعة (Impairment of Independence & Scope Limitation) ينتهك المعيار الدولي GIAS 7.1. كما أظهرت المؤشرات الأولية أن الكيان المستحوذ عليه يعاني من ثغرات في الالتزام بقوانين مكافحة الرشوة الدولية (FCPA).
              </p>
              <p>
                <strong>الحل الرقابي الاستراتيجي:</strong> لم يدخل رئيس المراجعة في صدام شخصي مع الرئيس التنفيذي؛ بل قام بإعداد ورقة مخاطر تنفيذية موثقة (Risk Exposure Memo) قدمها في جلسة خاصة (In-Camera Session) مع لجنة المراجعة، أوضح فيها أن مخاطر الغرامات الدولية وقضايا الفساد قد تعصف بـ 35% من القيمة السوقية للمجموعة. قررت لجنة المراجعة تثبيت المهمة بالإجماع كأولوية أولى، وتم الاتفاق على توقيع اتفاقيات سرية خاصة لحماية الصفقة مع ضمان الوصول غير المقيد لكافة الدفاتر.
              </p>
            </div>
          </div>


        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={6}
          stageTitle="المرحلة 6: التخطيط السنوي المبني على المخاطر ومذكرات المهام"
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

