// src/components/internal-audit/Stage14CapstoneSimulationView.tsx
// Stage 14: "المشروع التطبيقي المتكامل – مختبر المحاكاة"
// (Integrated Capstone Audit Simulation Lab & Master Engagement Dossier)
// Authored by a 30-year veteran Chief Audit Executive (CAE) & Engagement Partner.
// Hands-on practical simulation covering all 14 lifecycle steps:
// 1. استلام تكليف بمراجعة إدارة أو عملية (Engagement Charter & Mandate)
// 2. دراسة المنشأة وفهم نشاطها (Entity Understanding & Business Context)
// 3. رسم دورة العمل (Process Flowcharting & Narrative)
// 4. تحديد المخاطر والضوابط (Risk & Control Identification)
// 5. تقييم الرقابة الداخلية (Internal Control Design Evaluation - COSO)
// 6. إعداد مصفوفة المخاطر والضوابط (RCM Formulation)
// 7. إعداد برنامج المراجعة (Audit Program Development)
// 8. تنفيذ الاختبارات واختيار العينات (Sampling & Test of Controls / Substantive)
// 9. تحليل البيانات واكتشاف الاستثناءات (Data Analytics & Exception Extraction)
// 10. تحديد الأسباب الجذرية (Root Cause Analysis - 5 Whys & Fishbone)
// 11. صياغة الملاحظات والتوصيات (5 C's Findings & SMART Recommendations)
// 12. إعداد التقرير النهائي (Final Audit Report & Executive Summary)
// 13. مناقشة النتائج مع الإدارة (Exit Meeting & Management Objections)
// 14. إعداد خطة المتابعة وقياس الأثر (Remediation Tracking & Value ROI)
// Deliverable: ملف مراجعة داخلية متكامل (Master Engagement Dossier)
// Plus Advanced Level Switch (مفتاح المستوى المتقدم ⚡) with 4 specialist tracks.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Layers,
  Target,
  ShieldCheck,
  Scale,
  FileText,
  CheckCircle2,
  Activity,
  TrendingUp,
  Award,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Download,
  Copy,
  Check,
  Zap,
  AlertTriangle,
  HelpCircle,
  RefreshCw,
  SlidersHorizontal,
  Eye,
  Workflow,
  FolderKanban,
  FileSpreadsheet,
  CheckSquare,
  FileCheck,
  Terminal,
  Cpu
} from "lucide-react";
import { StageOptionalQuizSwitch } from "@/components/internal-audit/StageOptionalQuizSwitch";
import { StageOptionalPathsDualSwitch } from "@/components/internal-audit/StageOptionalPathsDualSwitch";
import { CapstoneStepDetailModal } from "./CapstoneStepDetailModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";
import CustomerRatingModal from "@/components/reviews/CustomerRatingModal";

interface Stage14CapstoneSimulationViewProps {
  stageContent: StagePedagogicalContent;
  progressRecord: StageProgressRecord;
  onUpdateProgress: (updated: StageProgressRecord) => void;
  nextStageTitle?: string;
  onNavigateStage?: (stageNumber: number) => void;
  onOpenAiMentor?: (query: string) => void;
  completedItems?: Record<string, boolean>;
  onMarkCompleted?: (key: string, label?: string) => void;
  handlePrintFullStageDossier?: () => void;
  existingReview?: any;
  setIsRatingModalOpen?: (open: boolean) => void;
  renderDeepDiveContent?: React.ReactNode;
}

export const Stage14CapstoneSimulationView: React.FC<Stage14CapstoneSimulationViewProps> = ({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle,
  onNavigateStage,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent
}) => {
  // Advanced Level Switch State
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "steps" | "simulator" | "case_study" | "quiz">("overview");

  // Capstone Simulator State
  const [activeSimulationPhase, setActiveSimulationPhase] = useState<number>(1);
  const [completedSimulationPhases, setCompletedSimulationPhases] = useState<Record<number, boolean>>({ 1: true });
  const [simulationDecisions, setSimulationDecisions] = useState<Record<number, string>>({});
  const [showPhaseFeedback, setShowPhaseFeedback] = useState<boolean>(false);


  // Mini-Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [selectedDetailedStepNumber, setSelectedDetailedStepNumber] = useState<number | null>(null);

  // The 14 Integrated Capstone Project Steps
  const capstoneSteps = [
    {
      id: 1,
      number: 1,
      title: "1. استلام تكليف بمراجعة إدارة أو عملية | Audit Engagement Charter",
      short: "التكليف والنطاق",
      desc: "استلام إشعار التكليف الرسمي، وتحديد نطاق المهمة وأهدافها، وتشكيل الفريق وتحديد ضابط الاتصال.",
      deliverable: "خطاب التكليف وميثاق المهمة (Engagement Letter & Mandate)"
    },
    {
      id: 2,
      number: 2,
      title: "2. دراسة المنشأة وفهم نشاطها | Entity Understanding & Context",
      short: "فهم بيئة الأعمال",
      desc: "تحليل نموذج الأعمال، ومراجعة الهيكل التنظيمي، والسياسات واللوائح المعتمدة، وسجلات الفحص السابقة.",
      deliverable: "مذكرة الفهم وسياق الأعمال (Business Understanding Memo)"
    },
    {
      id: 3,
      number: 3,
      title: "3. رسم دورة العمل | Process Flowcharting & Narrative",
      short: "توثيق دورة العمل",
      desc: "رسم مخططات التدفق (Flowcharts) وسرد خطوات مسار المعاملة من النشأة حتى الترحيل المالي.",
      deliverable: "خريطة تدفق دورة العمل والسرد الإجرائي (Process Map & Walkthrough)"
    },
    {
      id: 4,
      number: 4,
      title: "4. تحديد المخاطر والضوابط | Risk & Control Identification",
      short: "حصر المخاطر والضوابط",
      desc: "تحديد ما يمكن أن يسوء في كل مرحلة (What Could Go Wrong - WCGW) وحصر الضوابط الوقائية والكاشفة.",
      deliverable: "سجل حصر المخاطر والضوابط التشغيلية (Risk & Control Register)"
    },
    {
      id: 5,
      number: 5,
      title: "5. تقييم الرقابة الداخلية | Internal Control Design Evaluation",
      short: "تقييم التصميم الرقابي",
      desc: "فحص ملاءمة تصميم الضوابط وفق إطار COSO: هل يمنع الضابط الخطأ أو يكشفه حال حدوثه؟",
      deliverable: "مذكرة تقييم ملاءمة التصميم الرقابي (Design Adequacy Memo)"
    },
    {
      id: 6,
      number: 6,
      title: "6. إعداد مصفوفة المخاطر والضوابط | RCM Formulation",
      short: "مصفوفة RCM",
      desc: "بناء مصفوفة RCM المؤسسية وربط الأهداف بالمخاطر والضوابط وأنشطة الاختبار المعتمدة.",
      deliverable: "مصفوفة المخاطر والرقابة المتكاملة (Risk & Control Matrix - RCM)"
    },
    {
      id: 7,
      number: 7,
      title: "7. إعداد برنامج المراجعة | Audit Program Development",
      short: "برنامج المراجعة",
      desc: "تصميم خطوات الاختبار الميداني التفصيلية، وأدلة الإثبات المطلوبة، ومسؤوليات أعضاء الفريق.",
      deliverable: "برنامج المراجعة الميداني المعتمد (Detailed Audit Program)"
    },
    {
      id: 8,
      number: 8,
      title: "8. تنفيذ الاختبارات واختيار العينات | Sampling & Testing",
      short: "اختبار العينات",
      desc: "اختيار حجم العينة المناسب، وتنفيذ اختبارات التصميم والتشغيل (TOD & TOE) وفحص الوثائق الثبوتية.",
      deliverable: "أوراق عمل اختبار العينات الميدانية (Sampling & Testing Workpapers)"
    },
    {
      id: 9,
      number: 9,
      title: "9. تحليل البيانات واكتشاف الاستثناءات | Data Analytics & Anomalies",
      short: "تحليل البيانات الشامل",
      desc: "استخراج مجموعات البيانات، وتطبيق معادلات Excel و CAATs لفحص 100% من السجلات وكشف الشذوذ.",
      deliverable: "سجل نتائج تحليل البيانات والانحرافات (Data Analytics Exception Sheet)"
    },
    {
      id: 10,
      number: 10,
      title: "10. تحديد الأسباب الجذرية | Root Cause Analysis - RCA",
      short: "السبب الجذري",
      desc: "تطبيق تقنيات 5 Whys وعظمة السمكة (Fishbone) للتمييز بين أعراض المشكلة وسببها الحقيقي.",
      deliverable: "شجرة تحليل الأسباب الجذرية (Root Cause Fishbone Diagram)"
    },
    {
      id: 11,
      number: 11,
      title: "11. صياغة الملاحظات والتوصيات | 5 C's Findings & Recommendations",
      short: "صياغة الملاحظات",
      desc: "صياغة أركان الملاحظة الخمسة (الحالة، المعيار، السبب، الأثر، التوصية SMART) وتصنيف المخاطر كمياً.",
      deliverable: "بطاقات صياغة الملاحظات الخماسية (Audit Finding Sheets)"
    },
    {
      id: 12,
      number: 12,
      title: "12. إعداد التقرير النهائي | Final Audit Report",
      short: "التقرير النهائي",
      desc: "صياغة التقرير الرقابي التنفيذي والتفصيلي، وتحديد الرأي الرقابي العام وفق GIAS 14.5.",
      deliverable: "تقرير المراجعة الداخلية التنفيذي النهائي (CAE Final Report)"
    },
    {
      id: 13,
      number: 13,
      title: "13. مناقشة النتائج مع الإدارة | Exit Meeting & Resolution",
      short: "الاجتماع الختامي",
      desc: "قيادة الاجتماع الختامي، وتفكيك الاعتراضات المهنية، والاتفاق على خطط العمل التصحيحية (CAP).",
      deliverable: "محضر الاجتماع الختامي وخطة العمل المعتمدة (Exit Minutes & CAP)"
    },
    {
      id: 14,
      number: 14,
      title: "14. إعداد خطة المتابعة وقياس الأثر | Follow-up & Impact Measurement",
      short: "المتابعة والأثر",
      desc: "تأسيس سجل المتابعة الزمني، وتحديد مواعيد التحقق الميداني، وتكميم الأثر المالي والوفر المحقق.",
      deliverable: "سجل المتابعة وبطاقة الأثر المالي (Follow-up & Value Tracker)"
    }
  ];

  // 4 Advanced Executive Tracks
  const advancedTracks = [
    {
      id: "adv_dossier_arch",
      title: "1. هندسة وتوثيق ملف المراجعة الإلكتروني الشامل | CAATs & e-Audit Architecture - GIAS 11.2",
      subtitle: "بناء شجرة الفهرسة الرقمية والمرجعيات المتبادلة (Cross-referencing) بين كافة أوراق العمل",
      metrics: [
        "الفهرسة القياسية لملف المهمة: الملف الدائم (Permanent File) والملف الجاري (Current Audit File).",
        "الربط المرجعي الصارم (Cross-referencing): كل رقم في التقرير التنفيذي يرتبط برمز ورقة العمل الميدانية ومستند الإثبات.",
        "التوقيع الإلكتروني لمراجعة المشرف (Supervisory Sign-off) وتوثيق استيفاء معايير الكفاية والموثوقية.",
        "أرشفة الأدلة الرقمية المشفرة وتطبيق ضوابط عدم القابلية للتعديل بعد اعتماد التقرير."
      ],
      mentorInsight: "ملف المراجعة المتكامل هو درع المراجع أمام لجان التفتيش والتقييم الخارجي (EQA)؛ إذا لم يُوثق الإجراء بدقة في ورقة العمل، فكأنه لم يُنفذ مهنياً على الإطلاق."
    },
    {
      id: "adv_sampling_strat",
      title: "2. مصفوفة النضج المهني وتوزيع العينات الإحصائية المتقدمة | Monetary Unit Sampling - MUS",
      subtitle: "توظيف عينات الوحدات النقدية والفرز الطبقي للمخاطر في المشاريع المعقدة",
      metrics: [
        "معادلة حجم العينة بناءً على مستوى الأهمية النسبية المقبولة (Tolerable Misstatement) ومخاطر الفحص.",
        "تقنية العينات الطبقية (Stratified Sampling): فحص 100% من المعاملات فوق حد الأهمية وسحب عشوائي للطبقات الأدنى.",
        "توثيق أساس الاختيار وتبرير تمثيل العينة لمجتمع الفحص لضمان قانونية الاستنتاجات الرقابية.",
        "معالجة الانحرافات الاستثنائية وتقييم ما إذا كان الخطأ نظامياً متكرراً أم عارضاً منفرداً."
      ],
      mentorInsight: "المراجع المحترف لا يختار عيناته عشوائياً بدون معادلة؛ اختيار العينات المبني على الوزن المالي ومستوى المخاطر يحميك من الطعن في مصداقية نتائج الفحص."
    },
    {
      id: "adv_board_defense",
      title: "3. محاكاة الدفاع عن نتائج الفحص أمام لجنة المراجعة | Defending Audit Dossier to Audit Committee",
      subtitle: "مهارات العرض القيادي وإدارة تساؤلات أعضاء مجلس الإدارة حول الملاحظات الحرجة",
      metrics: [
        "هندسة العرض التنفيذي للجنة (Audit Committee Deck): التركيز على المخاطر الاستراتيجية والحلول وليس السرد الإجرائي.",
        "إدارة المواجهة الثلاثية: المراجع المستقل، الإدارة التنفيذية، ولجنة المراجعة.",
        "عرض الرأي الرقابي العام حول كفاءة منظومة الرقابة الداخلية (Overall Assurance Rating).",
        "تأطير التوصيات كفرص لتعظيم القيمة وحماية استدامة الأعمال بدلاً من لغة الاتهام والقصور."
      ],
      mentorInsight: "في اجتماع لجنة المراجعة، تمتلك 15 دقيقة فقط لتوصيل رسالتك الرقابية؛ القيادة تتطلب اختزال مئات ساعات الفحص في 3 شرائح استراتيجية حاسمة."
    },
    {
      id: "adv_continuous_ai",
      title: "4. أتمتة الفحص المستمر والذكاء الاصطناعي في توثيق أوراق العمل | Continuous Auditing & AI Trails",
      subtitle: "توظيف نصوص بايثون ومؤشرات الرقابة الآلية في إعداد الملف الرقابي الذكي",
      metrics: [
        "برمجة اختبارات الرقابة الآلية المستمرة (Continuous Control Monitoring - CCM) على قواعد بيانات ERP.",
        "توليد أوراق العمل الآلية ومسارات المراجعة الرقمية المحدثة لحظياً.",
        "استخدام نماذج التعلم الآلي للكشف المبكر عن الأنماط المشبوهة وتضارب المصالح الخفي.",
        "الارتقاء من التدقيق بأثر رجعي (Retrospective) إلى التدقيق التنبؤي الاستباقي (Predictive Auditing)."
      ],
      mentorInsight: "المستقبل للمراجع الذي يوظف التكنولوجيا ليجعل الرقابة تعمل على مدار الساعة؛ الملف الرقابي الحديث لم يعد أوراقاً بل خوارزميات فحص ذكية مستمرة."
    }
  ];

  // Simulation Lab: Real Project Milestones for Decision Making
  const simulationLabPhases = [
    {
      phaseNumber: 1,
      title: "المحطة 1: التكليف وفهم سياق الأعمال لشركة 'أفق اللوجستية'",
      context: "كُلفت بمهمة مراجعة دورة المشتريات والتعاقدات التقنية بشركة أفق (حجم المعاملات: 85 مليون ريال). الشركة نمت بنسبة 200% خلال عامين، وهناك ضغوط لسرعة إنجاز المشاريع التقنية دون الالتزام بالدورة المستندية.",
      decisionPrompt: "بصفتك رئيس فريق المراجعة، ما هي أول خطوة منهجية تتخذها قبل النزول للميدان؟",
      options: [
        {
          id: "opt_1_a",
          label: "النزول فوراً لمكاتب المشتريات وسحب عينات عشوائية من الفواتير والبدء في استجواب الموظفين مباشرة دون إشعار مسبق.",
          isCorrect: false,
          feedback: "❌ خطأ مهني فادح؛ النزول دون تكليف رسمي ومذكرة فهم يولد مقاومة فورية وينتهك معايير GIAS في التخطيط والتواصل."
        },
        {
          id: "opt_1_b",
          label: "إعداد مذكرة فهم سياق الأعمال، وطلب اللوائح وقوائم الصلاحيات، وإصدار إشعار بدء المهمة الرسمي وتحديد موعد الاجتماع الافتتاحي.",
          isCorrect: true,
          feedback: "✅ تصرف مهني نموذجي! التأسيس الرصين وفهم سياق المنشأة وعقد الاجتماع الافتتاحي يضع الإطار الحاكم للمهمة وفق المعايير الدولية."
        },
        {
          id: "opt_1_c",
          label: "الاعتماد على تقارير مراجع الحسابات الخارجي للعام الماضي فقط وتفويض أحد المتدربين لنسخ ملاحظاته.",
          isCorrect: false,
          feedback: "❌ قصور مهني؛ أهداف المراجعة الداخلية تختلف جوهرياً عن المراجع الخارجي وتركز على العمليات التشغيلية والحوكمة والمخاطر."
        }
      ]
    },
    {
      phaseNumber: 2,
      title: "المحطة 2: رسم دورة العمل وبناء مصفوفة المخاطر والضوابط | RCM",
      context: "أظهر الفحص الأولي أن طلبات شراء البرمجيات تبدأ من مدراء المشاريع، ثم تُرسل للموردين بالبريد دون مناقصات، وتُعتمد الفواتير شفهياً دون مطابقة مع سندات التسليم التقنية.",
      decisionPrompt: "كيف تصيغ مصفوفة RCM لتقييم الرقابة الداخلية على هذه الدورة؟",
      options: [
        {
          id: "opt_2_a",
          label: "تحديد خطر 'التواطؤ وتضخم أسعار الشراء المباشر' وربطه بضابط 'وجوب عروض الأسعار الثلاثية واعتماد لجنة المناقصات والمطابقة الثلاثية'، وتصميم اختبار لفحص العينات.",
          isCorrect: true,
          feedback: "✅ إعداد احترافي لمصفوفة RCM! تم الربط المحكم بين الهدف التشغيلي، والخطر الكامن، والضابط الوقائي المطلوب، وخطوة الاختبار الميداني."
        },
        {
          id: "opt_2_b",
          label: "كتابة ملاحظة فورية بإلغاء إدارة المشتريات بالكامل دون دراسة الأثر أو رسم دورة العمل.",
          isCorrect: false,
          feedback: "❌ تطرف غير واقعي يفتقر للمنهجية المهنية في تشخيص وتوثيق الضوابط والمخاطر."
        },
        {
          id: "opt_2_c",
          label: "تجاهل الشراء المباشر والتركيز فقط على الأخطاء الحسابية في جمع الفواتير.",
          isCorrect: false,
          feedback: "❌ سطحية رقابية؛ الأخطار الجوهرية تكمن في تجاوز الصلاحيات وتفادي المناقصات وليس في مجرد الجمع الحسابي."
        }
      ]
    },
    {
      phaseNumber: 3,
      title: "المحطة 3: الاختبار الميداني وتحليل البيانات واكتشاف الاستثناءات",
      context: "قمت بتحليل قاعدة بيانات أوامر الشراء لـ 450 عملية بقيمة 85 مليون ريال عبر Excel. كشف التحليل عن 18 أمر شراء متتالي لمورد واحد (تقنية الغد) بـ 14.8 مليون ريال صادرة في تواريخ متقاربة بحدود أقل من 250 ألف ريال لكل أمر.",
      decisionPrompt: "ما هو الإجراء الرقابي الميداني الواجب تنفيذه فور اكتشاف هذا النمط المشبوه؟",
      options: [
        {
          id: "opt_3_a",
          label: "إغلاق الاختبار واعتبار أن الأوامر نظامية طالما أن قيمة كل أمر على حدة تقع ضمن صلاحية مدير المشتريات.",
          isCorrect: false,
          feedback: "❌ عمى رقابي؛ هذا النمط يمثل مؤشراً كلاسيكياً لتجزئة المشتريات (Contract Splitting) لتفادي الصلاحيات ولجنة المناقصات."
        },
        {
          id: "opt_3_b",
          label: "سحب عينة العقود الكاملة، ومقارنة عناوين وسجلات الشركة الموردة بسجلات الموظفين (فحص تضارب المصالح)، وتطبيق تقنية 5 Whys لمعرفة السبب الجذري، وتكميم الأثر المالي.",
          isCorrect: true,
          feedback: "✅ كفاءة تحقيق رقابي عالية! الربط بين تحليل البيانات وفحص أوراق العمل وفحص السجل التجاري كشف تضارب المصالح وتجزئة العقود بالأدلة الدامغة."
        },
        {
          id: "opt_3_c",
          label: "الاتصال بمدير المشتريات هاتفياً وتنبيهه بأن نظامه مكشوف ومطالبته بحذف السجلات.",
          isCorrect: false,
          feedback: "❌ انتهاك جسيم لقواعد السلوك المهني ومعايير المراجعة الداخلية وتستر على مخالفات جوهرية."
        }
      ]
    },
    {
      phaseNumber: 4,
      title: "المحطة 4: التقرير النهائي والاجتماع الختامي والمتابعة",
      context: "ثبت بالأدلة أن شركة 'تقنية الغد' مملوكة لشقيق مدير المشتريات، وتم تضخيم الأسعار بنسبة 35% بفارق 5.2 مليون ريال عن السوق. في الاجتماع الختامي اعترض المدير مدعياً أن 'المهمة استهدفته شخصياً'.",
      decisionPrompt: "كيف تتصرف لإتمام مخرج المشروع وإصدار التقرير وفق معايير GIAS؟",
      options: [
        {
          id: "opt_4_a",
          label: "الاستجابة لضغوط المدير وحذف الملاحظة مقابل وعده بعدم تكرار التعامل مع شركة شقيقه.",
          isCorrect: false,
          feedback: "❌ مساومة غير مشروعة تخل بالموضوعية والاستقلالية وتعرض المراجع للمساءلة القانونية والتأديبية."
        },
        {
          id: "opt_4_b",
          label: "تجريد النقاش من الشخصنة وعرض الأدلة الرقمية والعقود وسجلات السجل التجاري، وإثبات الملاحظة بأركانها الخمسة، ورفع التقرير النهائي للجنة المراجعة، وفتح سجل متابعة لاسترداد المبالغ.",
          isCorrect: true,
          feedback: "✅ إنجاز ختامي استثنائي! توظيف الأدلة القاطعة وصياغة التقرير الرقابي الرصين يفرض هيبة المراجعة ويحمي أموال الشركة ويحقق مخرج الملف المتكامل بنجاح."
        },
        {
          id: "opt_4_c",
          label: "الانسحاب من الاجتماع وعدم إصدار أي تقرير نهائي.",
          isCorrect: false,
          feedback: "❌ تخلي عن الواجب المهني ومسؤوليات المهمة الرقابية المعتمدة."
        }
      ]
    }
  ];

  const currentLabPhase = simulationLabPhases.find(p => p.phaseNumber === activeSimulationPhase) || simulationLabPhases[0];

  const handleSelectDecision = (optId: string) => {
    setSimulationDecisions(prev => ({ ...prev, [activeSimulationPhase]: optId }));
    setShowPhaseFeedback(true);
    const chosen = currentLabPhase.options.find(o => o.id === optId);
    if (chosen?.isCorrect) {
      setCompletedSimulationPhases(prev => ({ ...prev, [activeSimulationPhase]: true, [activeSimulationPhase + 1]: true }));
    }
  };

  // Mini-Quiz Submission
  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    const quizQuestions = stageContent.quiz || stageContent.miniQuiz || [];
    quizQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const passed = correctCount >= 4;
    onUpdateProgress({
      ...progressRecord,
      quizScore: correctCount * 20,
      quizPassed: passed,
      isCompleted: passed || progressRecord.isCompleted
    });
    if (passed) {
      toast.success(`مبروك! اجتزت اختبار المرحلة 15 بنجاح واستكملت متطلبات المشروع التطبيقي (${correctCount}/5)`);
    } else {
      toast.error(`حصلت على (${correctCount}/5) - يلزم 4 إجابات صحيحة للاجتياز. راجع المراحل وأعد المحاولة.`);
    }
  };


  return (
    <div className="space-y-1 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO BANNER: STAGE 14 COCKPIT                                         */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-blue-500/5 p-4 md:p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 text-right max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-3 py-1">
                المرحلة 14 من 15
              </Badge>
              <Badge variant="outline" className="border-blue-600/30 text-blue-700 dark:text-blue-400 bg-blue-500/10 text-xs font-bold">
                المشروع التطبيقي المتكامل • مختبر المحاكاة الشامل
              </Badge>
              <Badge variant="secondary" className="text-xs font-bold">
                مخرج عملي: ملف مراجعة داخلية متكامل (Master Engagement Dossier)
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-tight">
                  <span dir="rtl">المرحلة 15: المشروع التطبيقي المتكامل – مختبر المحاكاة</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Integrated Capstone Project & Simulation Lab</span>
                </h1>

            <p className="text-sm sm:text-base text-foreground/85 leading-relaxed">
              هنا لا نريد أن تشاهد محاضرات إضافية، بل نريدك أن تمارس المهنة بنفسك كقائد مهمة تدقيق ميداني. ستخوض محاكاة حية متكاملة لـ 14 خطوة إجرائية من استلام التكليف ودراسة المنشأة، مروراً برسم دورة العمل ومصفوفة RCM وتحليل البيانات، وصولاً لإعداد التقرير ومناقشة الإدارة وخطة قياس الأثر.
            </p>

            <div className="flex items-center gap-4 pt-2 flex-wrap text-xs text-muted-foreground font-medium">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-600" />
                المدة المقدرة: 60 دقيقة
              </span>
              <span className="flex items-center gap-1.5">
                <Target className="w-4 h-4 text-blue-600" />
                14 خطوة إجرائية متكاملة للمشروع
              </span>
              <span className="flex items-center gap-1.5">
                <FolderKanban className="w-4 h-4 text-blue-600" />
                مختبر محاكاة تفاعلي • ملف التدقيق الكامل
              </span>
            </div>
          </div>

          {/* Action & Mentor Dock */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
            {onOpenAiMentor && (
              <Button
                type="button"
                onClick={() => onOpenAiMentor("اشرح لي كيف أنفذ المشروع التطبيقي المتكامل للمراجعة الداخلية وكيف أبني ملف المراجعة الكامل (Master Dossier) خطوة بخطوة وفق معايير GIAS")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-black text-sm h-11 px-5 rounded-2xl shadow-sm gap-2 cursor-pointer transition-all"
              >
                <Zap className="w-4 h-4 text-yellow-300" />
                <span>استشر مرشد المشروع التطبيقي</span>
              </Button>
            )}


            
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. NAVIGATION DOCK                                                        */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 border-b border-border/80 pb-3 overflow-x-auto scrollbar-none">
        {[
          { id: "overview", label: "مراحل المشروع الـ 14", icon: Layers },
          { id: "simulator", label: "مختبر المحاكاة التفاعلي الحي", icon: Terminal },
          { id: "steps", label: "خطوات التنفيذ والإسناد الميداني", icon: CheckCircle2 },
          { id: "case_study", label: "مشروع مراجعة مشتريات الـ 85 مليون", icon: Briefcase },
          { id: "quiz", label: "اختبار المحاكاة الشامل (5 أسئلة)", icon: HelpCircle }
        ].map(tab => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
                isActive
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-card hover:bg-secondary/80 text-muted-foreground hover:text-foreground border border-border/70"
              )}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 3. TAB 1: 14 PROJECT PHASES OVERVIEW                                      */}
      {/* ========================================================================= */}
      {activeTab === "overview" && (
        <div className="space-y-3">
          <div className="text-right space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <span>خريطة خطوات المشروع التطبيقي الـ 14 لبناء ملف المراجعة الشامل</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-medium">
              المسار الإجرائي المتكامل لممارسة مهنة التدقيق الداخلي من خطوة التكليف وحتى قياس الأثر النهائي • <strong className="text-blue-600 dark:text-blue-400 font-bold underline decoration-blue-500/40">انقر على أي محطة للاطلاع على ماذا ستفعل بالتفصيل خطوة بخطوة بالمدخلات والمخرجات</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {capstoneSteps.map(step => (
              <div
                key={step.id}
                onClick={() => setSelectedDetailedStepNumber(step.number)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedDetailedStepNumber(step.number);
                  }
                }}
                className="p-4 rounded-2xl bg-card border border-border/80 hover:border-blue-500 hover:shadow-md transition-all text-right space-y-2.5 flex flex-col justify-between cursor-pointer group hover:-translate-y-0.5 relative"
                title="اضغط لمعرفة ماذا ستفعل في هذه المحطة بالتفصيل"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge className="bg-blue-600/10 text-blue-700 dark:text-blue-400 font-bold text-xs border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      محطة المشروع #{step.number}
                    </Badge>
                    <span className="text-[11px] font-mono text-muted-foreground">{step.short}</span>
                  </div>

                  <h3 className="font-black text-xs sm:text-sm text-foreground leading-snug group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-border/70 flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1.5 truncate">
                    <Target className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">المخرج: {step.deliverable}</span>
                  </span>
                  <Badge variant="outline" className="text-[10px] font-black text-blue-700 dark:text-blue-300 border-blue-400/40 bg-blue-50/70 dark:bg-blue-950/40 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                    اضغط للشرح التفصيلي 🔍
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          {/* Master Dossier Deliverable Highlight */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-card to-card border border-blue-500/30 space-y-3 text-right">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-blue-600 text-white shadow-xs">
                <FolderKanban className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-base text-foreground">
                  المخرج النهائي للمشروع: ملف مراجعة داخلية متكامل (Master Engagement Dossier)
                </h3>
                <p className="text-xs text-muted-foreground">
                  ملف تنفيذي موحد يجمع أوراق العمل، الأدلة الثبوتية، الخرائط الإجرائية، مصفوفة RCM، برنامج المراجعة، والتقرير النهائي
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB 2: INTERACTIVE SIMULATION LAB                                      */}
      {/* ========================================================================= */}
      {activeTab === "simulator" && (
        <div className="space-y-3 text-right">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <Terminal className="w-5 h-5 text-blue-600" />
              <span>مختبر المحاكاة الميداني التفاعلي (Interactive Simulation Lab)</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              تقمص دور قائد مهمة مراجعة دورة المشتريات بشركة 'أفق اللوجستية' واتخذ القرارات الرقابية الميدانية لبناء ملف الفحص
            </p>
          </div>

          {/* Milestone Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {simulationLabPhases.map(phase => {
              const isUnlocked = completedSimulationPhases[phase.phaseNumber];
              const isCurrent = activeSimulationPhase === phase.phaseNumber;
              return (
                <button
                  key={phase.phaseNumber}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    setActiveSimulationPhase(phase.phaseNumber);
                    setShowPhaseFeedback(!!simulationDecisions[phase.phaseNumber]);
                  }}
                  className={cn(
                    "p-3.5 rounded-2xl border text-right transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed space-y-1",
                    isCurrent
                      ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                      : isUnlocked
                      ? "bg-card border-border/80 hover:bg-secondary/70 text-foreground"
                      : "bg-secondary/30 border-border/40 text-muted-foreground"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black">المحطة {phase.phaseNumber}</span>
                    {completedSimulationPhases[phase.phaseNumber + 1] && (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </div>
                  <h4 className="font-bold text-xs line-clamp-1">
                    {phase.title.split(":")[1] || phase.title}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Active Phase Workspace */}
          <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-5 shadow-sm">
            <div className="space-y-3 border-b border-border/70 pb-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <Badge className="bg-blue-600 text-white font-bold text-xs">
                  {currentLabPhase.title}
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">
                  شركة أفق اللوجستية • دورة المشتريات (85 مليون ريال)
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border/80 space-y-1 text-xs sm:text-sm">
                <strong className="text-foreground block">سياق المهمة والواقع التشغيلي:</strong>
                <p className="text-foreground/90 leading-relaxed">{currentLabPhase.context}</p>
              </div>
            </div>

            {/* Prompt & Decisions */}
            <div className="space-y-3">
              <span className="font-black text-sm text-foreground block">
                {currentLabPhase.decisionPrompt}
              </span>

              <div className="space-y-2.5">
                {currentLabPhase.options.map(opt => {
                  const isSelected = simulationDecisions[activeSimulationPhase] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectDecision(opt.id)}
                      className={cn(
                        "w-full text-right p-4 rounded-2xl border transition-all cursor-pointer text-xs sm:text-sm font-medium leading-relaxed flex items-start gap-3",
                        isSelected
                          ? "border-blue-600 bg-blue-500/10 text-foreground ring-2 ring-blue-500/30"
                          : "border-border/80 bg-card hover:bg-secondary/60 text-foreground/90"
                      )}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5",
                        isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-border/80"
                      )}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phase Feedback */}
            {showPhaseFeedback && (
              <div className={cn(
                "p-4 rounded-2xl border animate-in fade-in duration-200 text-xs sm:text-sm leading-relaxed",
                currentLabPhase.options.find(o => o.id === simulationDecisions[activeSimulationPhase])?.isCorrect
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100"
                  : "bg-red-500/10 border-red-500/40 text-red-950 dark:text-red-100"
              )}>
                <div className="font-bold mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>توجيه الشريك الرقابي المشرف (CAE Guidance):</span>
                </div>
                <p>{currentLabPhase.options.find(o => o.id === simulationDecisions[activeSimulationPhase])?.feedback}</p>

                {currentLabPhase.options.find(o => o.id === simulationDecisions[activeSimulationPhase])?.isCorrect && activeSimulationPhase < 4 && (
                  <div className="pt-3">
                    <Button
                      type="button"
                      onClick={() => {
                        setActiveSimulationPhase(prev => prev + 1);
                        setShowPhaseFeedback(false);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold h-9 rounded-xl"
                    >
                      الانتقال للمحطة التالية #{activeSimulationPhase + 1}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: EXECUTION STEPS                                                 */}
      {/* ========================================================================= */}
      {activeTab === "steps" && (
        <div className="space-y-3 text-right">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <span>خطوات التنفيذ والإسناد الميداني لملف المهمة الكامل</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              المسار العملي المتدرج لإنجاز وتوثيق أوراق العمل الميدانية ومصفوفات الرقابة
            </p>
          </div>

          <div className="space-y-4">
            {stageContent.executionSteps.map((step, idx) => (
              <div
                key={step.stepNumber}
                className="p-3.5 md:p-4 rounded-2xl bg-card border border-border/80 hover:border-blue-500/40 transition-all space-y-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className="bg-blue-600 text-white font-black text-xs px-2.5 py-0.5">
                        المرحلة التنفيذية {step.stepNumber}
                      </Badge>
                      <Badge variant="outline" className="text-xs font-bold border-border/80">
                        {step.phase}
                      </Badge>
                    </div>
                    <h3 className="text-base font-black text-foreground mt-1">
                      {step.title}
                    </h3>
                  </div>

                  <div className="text-xs font-bold text-blue-700 dark:text-blue-400 bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/25">
                    المخرج: {step.deliverable}
                  </div>
                </div>

                <div className="space-y-2 border-t border-border/70 pt-3">
                  <span className="text-xs font-bold text-foreground">الإجراءات التنفيذية الإلزامية:</span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-foreground/90">
                    {step.actionItems.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 bg-secondary/30 p-2.5 rounded-xl">
                        <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20 text-xs text-foreground/90 flex items-start gap-2">
                    <Zap className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-blue-700 dark:text-blue-400 block mb-0.5">إضاءة الشريك الرقابي:</strong>
                      {step.professionalTip}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-foreground/90 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-700 dark:text-amber-400 block mb-0.5">خطأ شائع في إعداد الملف:</strong>
                      {step.commonMistake}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB 5: REALISTIC CASE STUDY                                            */}
      {/* ========================================================================= */}
      {activeTab === "case_study" && (
        <div className="space-y-3 text-right">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <span>الحالة العملية للمشروع التطبيقي (Capstone Real Case)</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              مشروع مراجعة مشتريات وتعاقدات تقنية بقيمة 85 مليون ريال وكشف تضارب المصالح وتحقيق وفر 14 مليون ريال
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-6 shadow-sm">
            <div className="space-y-2 border-b border-border/70 pb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-blue-600 text-white font-bold text-xs">
                  مشروع تطبيقي كامل
                </Badge>
                <Badge variant="outline" className="text-xs font-mono">
                  {stageContent.caseStudy.id}
                </Badge>
              </div>
              <h3 className="text-lg font-black text-foreground">
                {stageContent.caseStudy.title}
              </h3>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1 text-xs sm:text-sm leading-relaxed">
                <strong className="text-blue-700 dark:text-blue-400 block mb-1">سياق المنشأة وبيئة الأعمال:</strong>
                <p className="text-foreground/90">{stageContent.caseStudy.companyContext}</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 space-y-1 text-xs sm:text-sm leading-relaxed">
                <strong className="text-blue-700 dark:text-blue-400 block mb-1">السيناريو والاختناق الرقابي المكتشف:</strong>
                <p className="text-foreground/90">{stageContent.caseStudy.scenario}</p>
              </div>
            </div>

            {/* Required Tasks */}
            <div className="space-y-3 border-t border-border/70 pt-4">
              <span className="font-black text-sm text-foreground block">
                المهام والتكليفات المطلوبة لبناء ملف المراجعة الكامل:
              </span>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-foreground/90">
                {stageContent.caseStudy.tasks.map((task, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2 bg-secondary/30 p-3 rounded-xl">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {tIdx + 1}
                    </span>
                    <span className="leading-relaxed">{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Model Solution */}
            {stageContent.caseStudy.modelSolution && (
              <div className="border-t border-border/70 pt-4 space-y-4">
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 space-y-2">
                  <span className="font-black text-sm text-blue-800 dark:text-blue-200 block">
                    نموذج الحل والإنجاز المتكامل لملف المشروع (Model Solution):
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {Array.isArray(stageContent.caseStudy.modelSolution.analysis)
                      ? stageContent.caseStudy.modelSolution.analysis.join(" ")
                      : stageContent.caseStudy.modelSolution.analysis}
                  </p>
                </div>

                {stageContent.caseStudy.modelSolution.actionPlan && (
                  <div className="space-y-2">
                    <span className="font-bold text-xs text-foreground block">خطة بناء الملف والتقرير النهائي:</span>
                    <ul className="space-y-2 text-xs text-foreground/90">
                      {(Array.isArray(stageContent.caseStudy.modelSolution.actionPlan)
                        ? stageContent.caseStudy.modelSolution.actionPlan
                        : [stageContent.caseStudy.modelSolution.actionPlan]
                      ).map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 bg-card p-3 rounded-xl border border-border/70">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB 6: MINI-QUIZ                                                       */}
      {/* ========================================================================= */}
      {activeTab === "quiz" && (
        <div className="space-y-3 text-right">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-600" />
              <span>اختبار المحاكاة الشامل لمراحل المشروع (5 أسئلة سيناريوهات متقدمة)</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              اختبر قدرتك على قيادة دورة حياة المهمة الرقابية الشاملة من التكليف إلى المتابعة وتوثيق الملف
            </p>
          </div>

          <div className="space-y-3">
            {(stageContent.quiz || stageContent.miniQuiz || []).map((q, qIdx) => (
              <div
                key={q.id}
                className="p-3.5 md:p-4 rounded-2xl bg-card border border-border/80 space-y-3.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <Badge variant="outline" className="text-xs font-mono border-blue-500/40 text-blue-700 dark:text-blue-400">
                    سؤال سيناريو #{qIdx + 1}
                  </Badge>
                  {quizSubmitted && (
                    <Badge className={selectedAnswers[q.id] === q.correctAnswer ? "bg-blue-600 text-white" : "bg-red-600 text-white"}>
                      {selectedAnswers[q.id] === q.correctAnswer ? "إجابة صحيحة ✓" : "إجابة غير دقيقة ✗"}
                    </Badge>
                  )}
                </div>

                <h3 className="font-black text-sm md:text-base text-foreground leading-relaxed">
                  {q.question}
                </h3>

                <div className="space-y-2 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[q.id] === optIdx;
                    const isCorrect = q.correctAnswer === optIdx;
                    let optionStyle = "border-border/80 bg-card hover:bg-secondary/60 text-foreground/90";

                    if (quizSubmitted) {
                      if (isCorrect) {
                        optionStyle = "border-blue-600 bg-blue-500/15 text-blue-950 dark:text-blue-100 font-bold";
                      } else if (isSelected && !isCorrect) {
                        optionStyle = "border-red-600 bg-red-500/15 text-red-950 dark:text-red-100";
                      }
                    } else if (isSelected) {
                      optionStyle = "border-blue-600 bg-blue-500/10 text-foreground font-bold ring-2 ring-blue-500/30";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                        className={cn(
                          "w-full text-right p-3.5 rounded-xl border transition-all text-xs sm:text-sm flex items-start gap-2.5 cursor-pointer disabled:cursor-default",
                          optionStyle
                        )}
                      >
                        <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center shrink-0 mt-0.5 text-xs">
                          {["أ", "ب", "ج", "د"][optIdx]}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="p-3.5 rounded-xl bg-secondary/60 border border-border/80 text-xs text-foreground/90 leading-relaxed mt-2">
                    <strong className="text-blue-700 dark:text-blue-400 block mb-0.5">الشرح والتأصيل المهني:</strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            ))}

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-border/80 flex-wrap">
              {!quizSubmitted ? (
                <Button
                  type="button"
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(selectedAnswers).length < (stageContent.quiz || stageContent.miniQuiz || []).length}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black text-sm h-11 px-8 rounded-2xl cursor-pointer disabled:opacity-50"
                >
                  اعتماد إجابات اختبار المشروع
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => {
                    setQuizSubmitted(false);
                    setSelectedAnswers({});
                  }}
                  variant="outline"
                  className="font-bold text-xs h-10 rounded-xl gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>إعادة المحاولة من جديد</span>
                </Button>
              )}

              
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DUAL OPTIONAL SWITCHES: ADVANCED LEVEL & QUIZ (مفتاحا المستوى المتقدم والاختبار) */}
      {/* ========================================================================= */}
      <StageOptionalPathsDualSwitch
        stageNumber={14}
        isAdvancedExpanded={isAdvancedExpanded}
        onToggleAdvanced={() => setIsAdvancedExpanded(prev => !prev)}
        isQuizExpanded={isQuizExpanded}
        onToggleQuiz={() => setIsQuizExpanded(prev => !prev)}
        advancedTitle="المستوى المتقدم [اختياري]"
        quizTitle="الاختبار [اختياري]"
      />

      {/* Advanced Expandable Container */}
      {isAdvancedExpanded && (
        <div className="space-y-6 pt-2 animate-in fade-in-50 duration-300">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-600" />
              <div>
                <h4 className="text-sm font-black text-foreground">
                  المستوى المتقدم: هندسة ملف المراجعة الشامل، العينات الإحصائية، وأتمتة الفحص الذكي ⚡
                </h4>
                <p className="text-xs text-muted-foreground">
                  4 مسارات قيادية متقدمة: الفهرسة الرقمية، عينات MUS، الدفاع أمام لجنة المراجعة، وأتمتة مسارات المراجعة
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAdvancedExpanded(false)}
              className="text-xs font-bold border-amber-500/30 text-amber-700 hover:bg-amber-500/10 gap-1.5"
            >
              <span>طي المحتوى المتقدم</span>
              <ChevronUp className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {advancedTracks.map(track => (
              <div
                key={track.id}
                className="p-3.5 rounded-2xl bg-card border border-primary/25 hover:border-primary/50 transition-all shadow-xs space-y-3 text-right"
              >
                <div className="space-y-1">
                  <h4 className="font-black text-sm text-foreground">
                    {track.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {track.subtitle}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-foreground/90 border-t border-border/60 pt-2.5">
                  {track.metrics.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                      <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-2.5 rounded-xl bg-secondary/50 border border-border/80 text-[11px] text-muted-foreground leading-relaxed flex items-start gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <span>{track.mentorInsight}</span>
                </div>
              </div>
            ))}
          </div>

          
        </div>
      )}

      {/* Quiz Expandable Container */}
      {isQuizExpanded && (
        <div className="mt-4 animate-in fade-in-50 duration-300">
          <StageOptionalQuizSwitch stageNumber={14} hideHeader={true} defaultExpanded={true} onClose={() => setIsQuizExpanded(false)} />
        </div>
      )}


      {/* Capstone 14 Steps Interactive Detail Modal */}
      <CapstoneStepDetailModal
        isOpen={selectedDetailedStepNumber !== null}
        stepNumber={selectedDetailedStepNumber}
        onClose={() => setSelectedDetailedStepNumber(null)}
        onSelectStep={(num) => setSelectedDetailedStepNumber(num)}
      />

      {/* Render Deep Dive Content if present */}
      {renderDeepDiveContent}
    </div>
  );
};

export default Stage14CapstoneSimulationView;
