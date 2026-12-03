// src/components/internal-audit/DedicatedStageLearningView.tsx
// Dedicated Educational Stage Learning View for /map
// Provides the 5 mandatory pedagogical pillars per stage:
// 1. شرح معمق (Explanation & Theoretical Foundation)
// 2. خطوات تنفيذ (Actionable Execution Steps)
// 3. نماذج عمل (Work Templates & Artifacts with Preview & Copy)
// 4. حالة عملية (Realistic Case Study with Tasks & Model Solution)
// 5. اختبار قصير (Interactive Mini-Quiz with validation & scoring)
// Plus:
// - دليل المتدرب (Answers: أين أنا؟ ماذا أفعل الآن؟ ما الخطوة التالية؟)
// - التقدم المرحلي ومتطلبات الإنجاز (Sequential Gating & Unlock Requirements)
// - مؤشر إنجاز المرحلة الفردي

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  ListOrdered,
  FileText,
  Briefcase,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  Lock,
  Unlock,
  Check,
  Copy,
  Download,
  Eye,
  RotateCcw,
  Award,
  Layers,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Lightbulb,
  ExternalLink,
  Target,
  ShieldCheck,
  ShieldAlert,
  Scale,
  FolderOpen,
  Building2,
  Workflow,
  Calendar,
  CheckSquare,
  Milestone,
  TrendingUp,
  BrainCircuit,
  Star,
  MessageSquareQuote,
  Printer,
  Shield,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Send,
  BarChart3,
  Cpu,
  MessageCircle,
  CreditCard,
  Compass
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import CustomerRatingModal from "@/components/reviews/CustomerRatingModal";
import { getUserReview, ReviewScope, STAGE_TITLE_MAP } from "@/services/customerReviewsService";
import Stage1BeginnerView from "./Stage1BeginnerView";
import Stage2MindsetView from "./Stage2MindsetView";
import Stage3GRCView from "./Stage3GRCView";
import Stage4ProcessView from "./Stage4ProcessView";
import Stage5ControlsAuditView from "./Stage5ControlsAuditView";
import Stage6RiskPlanningView from "./Stage6RiskPlanningView";
import Stage7FieldworkTestingView from "./Stage7FieldworkTestingView";
import Stage8DataAnalyticsView from "./Stage8DataAnalyticsView";
import Stage9FraudResponseView from "./Stage9FraudResponseView";
import Stage10RootCauseAnalysisView from "./Stage10RootCauseAnalysisView";
import Stage11ReportingRecommendationsView from "./Stage11ReportingRecommendationsView";
import Stage12CommunicationIndependenceView from "./Stage12CommunicationIndependenceView";
import Stage13FollowupImpactQualityView from "./Stage13FollowupImpactQualityView";
import Stage14CapstoneSimulationView from "./Stage14CapstoneSimulationView";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";
import StageErrorBoundary from "@/components/common/StageErrorBoundary";
import { getStageColorTheme } from "@/data/stageThemeMastery";

import {
  StagePedagogicalContent,
  StageProgressRecord,
  StageExecutionStep,
  calculateStageProgressPercent
} from "@/data/stagePedagogicalData";

interface DedicatedStageLearningViewProps {
  stageContent: StagePedagogicalContent;
  progressRecord: StageProgressRecord;
  onUpdateProgress: (updated: StageProgressRecord) => void;
  nextStageTitle?: string;
  isLocked?: boolean;
  onUnlockOverride?: () => void;
  onNavigateStage: (stageNum: number, defaultSubTab?: string) => void;
  renderDeepDiveContent?: React.ReactNode;
  onOpenAiMentor?: () => void;
  completedItems?: Record<string, boolean>;
  onMarkCompleted?: (key: string, label?: string) => void;
  initialSubTab?: StageSubTab;
  onOpenToolkit?: () => void;
}

export type StageSubTab = "explanation" | "steps" | "templates" | "case_study" | "live_tools" | "deep_dive";

function getToolIcon(iconName: string): React.ComponentType<{ className?: string }> {
  switch (iconName) {
    case "Target": return Target;
    case "Award": return Award;
    case "BookOpen": return BookOpen;
    case "ShieldCheck": return ShieldCheck;
    case "ShieldAlert": return ShieldAlert;
    case "Scale": return Scale;
    case "FileText": return FileText;
    case "FolderOpen": return FolderOpen;
    case "Building2": return Building2;
    case "Layers": return Layers;
    case "AlertTriangle": return AlertTriangle;
    case "Workflow": return Workflow;
    case "Calendar": return Calendar;
    case "CheckSquare": return CheckSquare;
    case "Milestone": return Milestone;
    case "RotateCcw": return RotateCcw;
    case "TrendingUp": return TrendingUp;
    case "BrainCircuit": return BrainCircuit;
    case "BarChart3": return BarChart3;
    case "Cpu": return Cpu;
    default: return ExternalLink;
  }
}

function getAxisPedagogicalIcon(idx: number): React.ComponentType<{ className?: string }> {
  switch (idx) {
    case 0: return Scale;
    case 1: return ShieldCheck;
    case 2: return Layers;
    case 3: return BrainCircuit;
    default: return Target;
  }
}


const ADVANCED_CAPSTONE_STAGES_TRACKS: Record<number, Array<{
  id: string;
  badge: string;
  title: string;
  summary: string;
  coreConcepts: string[];
  deliverable: string;
}>> = {
  15: [
    {
      id: "it-cobit",
      badge: "COBIT 2019 & NIST CSF",
      title: "حوكمة تقنية المعلومات وأطر الأمن السيبراني المؤسسي",
      summary: "فحص مصفوفة ضوابط الحماية الإلكترونية واستجابة الحوادث السيبرانية وإدارة الهوية والوصول المميز PAM.",
      coreConcepts: [
        "مطابقة الضوابط التقنية مع إطار NIST CSF (Identify, Protect, Detect, Respond, Recover)",
        "مراجعة سياسات التشفير وإدارة المفاتيح وحماية البيانات أثناء السكون والنقل",
        "تقييم اختبارات الاختراق المستقلة وسد الثغرات الحرجة قبل استغلالها"
      ],
      deliverable: "مصفوفة فحص ضوابط الأمن السيبراني (Cyber Audit Matrix)"
    },
    {
      id: "it-cloud",
      badge: "Cloud & DevSecOps",
      title: "تدقيق البنية السحابية وإدارة مخاطر الطرف الثالث",
      summary: "الرقابة على بيئات السحابة الهجينة (AWS/Azure) ونموذج المسؤولية المشتركة وموثوقية مزودي الخدمات.",
      coreConcepts: [
        "فحص تقارير SOC 1 & SOC 2 Type II لمزودي الخدمات السحابية",
        "التحقق من ضوابط العزل والنسخ الاحتياطي الجغرافي واستعادة البيانات",
        "مراجعة أتمتة اختبارات الأمان في دورة تطوير البرمجيات CI/CD"
      ],
      deliverable: "تقرير تقييم مخاطر السحابة والموردين (Cloud Vendor Audit Report)"
    },
    {
      id: "it-bcp",
      badge: "BCP / DRP",
      title: "مراجعة استمرارية الأعمال والجاهزية للكوارث التقنية",
      summary: "التحقق من كفاية خطط استعادة الأنظمة واختبارات المحاكاة الفعلية وتحقيق مستهدفات RTO و RPO.",
      coreConcepts: [
        "اختبار سيناريوهات انقطاع مراكز البيانات ومحاكاة هجمات الفدية Ransomware",
        "مطابقة أزمنة الاستعادة RTO وأقصى فقد للبيانات RPO مع متطلبات الأعمال الحرجة",
        "فحص سلاسل الإمداد التقنية والبدائل التشغيلية في حالات الطوارئ"
      ],
      deliverable: "محضر محاكاة واختبار خطة التعافي من الكوارث (DRP Simulation Review)"
    },
    {
      id: "it-ai-gov",
      badge: "AI Governance",
      title: "حوكمة الذكاء الاصطناعي والرقابة الخوارزمية",
      summary: "فحص نماذج الذكاء الاصطناعي التوليدي، منع تسريب البيانات الحساسة، وضمان الشفافية وقابلية التفسير.",
      coreConcepts: [
        "مراجعة سياسات استخدام الذكاء الاصطناعي ومنع إدخال بيانات العملاء الحساسة",
        "فحص تحيز الخوارزميات (Algorithmic Bias) في القرارات الائتمانية والتوظيف",
        "حوكمة أمن واجهات برمجة التطبيقات API ومخاطر استدعاء النماذج الخارجية"
      ],
      deliverable: "إطار الرقابة على نماذج الذكاء الاصطناعي (AI Governance Audit Checklist)"
    }
  ],
  16: [
    {
      id: "sc-procurement",
      badge: "Strategic Sourcing",
      title: "المشتريات الاستراتيجية والتحقق المسبق من الموردين",
      summary: "فحص مناقصات الترسية، مصفوفة المقارنة الفنية والمالية، وحماية الشركة من تضارب المصالح.",
      coreConcepts: [
        "التحقق من عدالة المنافسة واستبعاد العطاءات المشبوهة أو المتواطئة (Bid Rigging)",
        "فحص السجلات التجارية وملاك الشركات الموردة لكشف صلات القرابة والملكية الخفية",
        "مطابقة أوامر الشراء المباشر مع استثناءات اللائحة المعتمدة من مجلس الإدارة"
      ],
      deliverable: "مصفوفة فحص المناقصات والنزاهة التعاقدية (Procurement Integrity Review)"
    },
    {
      id: "sc-fidic",
      badge: "FIDIC & Capex",
      title: "عقود المشاريع الرأسمالية وإدارة أوامر التغيير",
      summary: "التدقيق الهندسي والمالي لمشاريع التشييد ومطابقة المستخلصات مع الإنجاز الميداني الفعلي.",
      coreConcepts: [
        "فحص أوامر التغيير (Variation Orders) والتحقق من أسبابها وجدواها وتسعيرها",
        "مطابقة نسب الإنجاز التراكمية مع تقارير الاستشاري المشرف والنزول الميداني",
        "مراجعة غرامات التأخير وخطابات الضمان البنكية واستقطاعات حسن التنفيذ"
      ],
      deliverable: "تقرير فحص المشاريع الرأسمالية وأوامر التغيير (Capex Audit Report)"
    },
    {
      id: "sc-logistics",
      badge: "Inventory & Logistics",
      title: "إدارة المخزون، سلاسل التوريد، وكفاءة الهدر",
      summary: "فحص سياسات التخزين، مخزون الأمان، كشف الركود، وتطبيق منهجية Lean للحد من الهدر.",
      coreConcepts: [
        "التحقق من جرد المخزون الدوري ومطابقة الأرصدة الدفترية مع الفعلية",
        "تحليل الأصناف الراكدة وبطيئة الحركة واحتساب مخصصات الهبوط في القيمة",
        "فحص أمن المستودعات وضوابط الصرف والاستلام وتتبع الشحنات بالباركود"
      ],
      deliverable: "ورقة فحص سلامة المخزون واللوجستيات (Inventory Control Sheet)"
    },
    {
      id: "sc-resilience",
      badge: "Supply Chain Resilience",
      title: "مرونة سلاسل الإمداد ومخاطر الانقطاع الجيوسياسي",
      summary: "تقييم مرونة خطوط الإمداد البديلة، مخاطر تقلب أسعار المواد الخام، واستمرارية العمليات.",
      coreConcepts: [
        "فحص استراتيجيات التوريد المزدوج Dual-Sourcing لتفادي الاحتكار وانقطاع الإمداد",
        "تقييم عقود التحوط من تقلبات أسعار السلع والعملات الأجنبية",
        "مراجعة التزام الموردين بمعايير السلامة المهنية وميثاق السلوك الأخلاقي"
      ],
      deliverable: "تقرير فحص مرونة سلاسل الإمداد (Supply Chain Resilience Assessment)"
    }
  ],
  17: [
    {
      id: "esg-gri",
      badge: "GRI & ISSB",
      title: "معايير الإفصاح عن الاستدامة IFRS S1 & S2",
      summary: "فحص دقة وموثوقية تقارير الاستدامة المفصح عنها للمستثمرين والجهات التنظيمية الدولية.",
      coreConcepts: [
        "مطابقة مؤشرات الاستدامة مع أطر GRI و ISSB وحساب الأهمية النسبية المزدوجة",
        "التحقق من سلامة البيانات المؤيدة للتقارير وعدم تضخيم الأرقام دون أدلة",
        "فحص دور مجلس الإدارة ولجنة المخاطر في الإشراف على استراتيجية الاستدامة"
      ],
      deliverable: "مصفوفة فحص تقارير الاستدامة (ESG Reporting Audit Matrix)"
    },
    {
      id: "esg-carbon",
      badge: "Carbon Footprint",
      title: "تدقيق البصمة الكربونية والمخاطر المناخية",
      summary: "التحقق من قياس الانبعاثات (Scope 1, 2, 3) ومطابقة المشاريع مع مستهدفات خفض الانبعاثات.",
      coreConcepts: [
        "فحص منهجية احتساب انبعاثات الغازات الدفيئة GHG ومعاملات التحويل المستخدمة",
        "التحقق من شهادات أرصدة الكربون وسلامة الاستثمارات الخضراء",
        "تقييم المخاطر المادية والانتقالية لتغير المناخ على أصول الشركة وسلاسل الإمداد"
      ],
      deliverable: "ورقة تدقيق الانبعاثات الكربونية (Carbon Emissions Verification Workpaper)"
    },
    {
      id: "esg-social",
      badge: "Social & Human Capital",
      title: "الحوكمة الاجتماعية ورأس المال البشري والسلامة",
      summary: "الرقابة على بيئة العمل، معايير الصحة والسلامة المهنية OHS، وحقوق العمال ومكافحة التمييز.",
      coreConcepts: [
        "فحص سجلات الحوادث المهنية ومطابقتها مع المعايير القياسية ISO 45001",
        "مراجعة عدالة الأجور وحماية سرية بيانات الموظفين وقنوات تقديم الشكاوى",
        "التحقق من برامج التدريب والتأهيل وتكافؤ الفرص في الترقيات القيادية"
      ],
      deliverable: "تقرير مراجعة المسؤولية الاجتماعية والعمالية (Social Responsibility Review)"
    },
    {
      id: "esg-greenwashing",
      badge: "Anti-Greenwashing",
      title: "مكافحة التمويه البيئي والإفصاح المضلل",
      summary: "فحص المزاعم البيئية في الحملات التسويقية وحماية السمعة المؤسسية من المساءلة القانونية.",
      coreConcepts: [
        "مطابقة الادعاءات التسويقية الخضراء مع شهادات القياس المستقلة المعتمدة",
        "فحص مخاطر الغرامات التنظيمية المرتبطة بالإفصاحات غير الدقيقة",
        "تأسيس ضوابط رقابية مسبقة لاعتماد التقارير البيئية قبل نشرها للعموم"
      ],
      deliverable: "بروتوكول فحص التمويه البيئي ومخاطر السمعة (Greenwashing Risk Protocol)"
    }
  ]};

export default function DedicatedStageLearningView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle,
  isLocked = false,
  onUnlockOverride,
  onNavigateStage,
  renderDeepDiveContent,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  initialSubTab,
  onOpenToolkit
}: DedicatedStageLearningViewProps) {
  // Active Sub-Tab
  const [activeTab, setActiveTab] = useState<StageSubTab>(((initialSubTab as any) === "quiz" || initialSubTab === "templates") ? "explanation" : (initialSubTab || "explanation"));
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  React.useEffect(() => {
    if (initialSubTab) {
      setActiveTab(((initialSubTab as any) === "quiz" || initialSubTab === "templates") ? "explanation" : initialSubTab);
    }
  }, [initialSubTab]);


  // Selected Step for Detailed Explanation Modal / Drawer
  const [selectedStepForDetail, setSelectedStepForDetail] = useState<StageExecutionStep | null>(null);

  // Active Deep-Dive Module in Tab 1 (Explanation)
  const [activeDeepDiveId, setActiveDeepDiveId] = useState<string>("");

  const deepDiveSections = stageContent.explanation.deepDiveSections || [];
  const currentDeepSection =
    deepDiveSections.find(s => s.id === activeDeepDiveId) || deepDiveSections[0] || null;
  const currentDeepSectionIdx = currentDeepSection
    ? deepDiveSections.findIndex(s => s.id === currentDeepSection.id)
    : -1;

  const consultant = stageContent.consultantFramework;
  const stageTheme = getStageColorTheme(stageContent.stageNumber);

  // Helper to check if an axis is marked completed
  const isAxisCompleted = (axisNum: number) => {
    const k1 = `level_${stageContent.stageNumber}_axis_${axisNum}`;
    const k2 = stageContent.stageNumber === 1 ? `step_1_axis_${axisNum}` : "";
    return !!completedItems[k1] || (!!k2 && !!completedItems[k2]);
  };

  const handleMarkAxisCompleted = (axisNum: number, axisTitle: string) => {
    const itemKey = `level_${stageContent.stageNumber}_axis_${axisNum}`;
    if (onMarkCompleted) {
      onMarkCompleted(itemKey, axisTitle);
      if (stageContent.stageNumber === 1) {
        onMarkCompleted(`step_1_axis_${axisNum}`, axisTitle);
      }
    }
    toast.success(`تم إتقان المحور ${axisNum}: ${axisTitle} بنجاح! (+50 XP)`);

    // Check if all 4 axes are completed
    const allAxesKeys = [1, 2, 3, 4].map(n => `level_${stageContent.stageNumber}_axis_${n}`);
    const areAllDone = allAxesKeys.every(k => k === itemKey || !!completedItems[k] || (stageContent.stageNumber === 1 && !!completedItems[`step_1_axis_${k.slice(-1)}`]));
    if (areAllDone && !progressRecord.explanationRead) {
      handleToggleRequirement("explanationRead", "استيعاب محاور الشرح المعرفي");
    }
  };

  // Interactive Trainee Field Checklist tracking per step
  const [checkedChecklistItems, setCheckedChecklistItems] = useState<Record<string, boolean>>({});
  const toggleChecklistItem = (itemKey: string) => {
    setCheckedChecklistItems(prev => ({
      ...prev,
      [itemKey]: !prev[itemKey]
    }));
  };

  // Helper to extract or generate rich detailed guidance for any step
  const getStepDetailedContent = (step: StageExecutionStep) => {
    const detailedExplanation = step.detailedExplanation || `يعد إجراء "${step.title}" ركيزة محورية في ${stageContent.shortTitle}.

1. السند والتأصيل المعياري (${stageContent.iiaStandardRef}):
يتطلب هذا الإجراء مواءمة الفحص الميداني مع المعايير المهنية الدولية للمراجعة الداخلية، والتحقق المستقل من كفاية وملائمة الأدلة، ومطابقة التطبيق الفعلي للسياسات واللوائح المعتمدة.

2. خطوات التنفيذ الميداني الإجرائية:
• جمع المستندات والبيانات الأولية من الأنظمة الإلكترونية المعتمدة.
• إجراء المقابلات الاستقصائية مع المسؤولين التنفيذيين وسؤالهم عن الضوابط المطبقة.
• تنفيذ اختبارات التتبع (Walkthrough Tests) واختبارات فاعلية التشغيل للضوابط الرقابية.
• توثيق عينات الفحص والقرائن في أوراق العمل الرقمية واستخراج المخرج الرقابي: "${step.deliverable}".

3. معايير تقييم جودة المخرج:
يجب ألا يُعتمد المخرج الرقابي إلا بعد التأكد من وضوح التوصيات وقابليتها للتطبيق واحتوائها على الأركان الخمسة للملاحظة (المعيار، الحالة، السبب، الأثر، والتوصية).`;

    const standardsReference = step.standardsReference || stageContent.iiaStandardRef;
    const checklists = step.checklists && step.checklists.length > 0 ? step.checklists : [
      `مراجعة المتطلبات النظامية والمعيارية المقترنة بإجراء: ${step.title}.`,
      `فحص عينات عشوائية أو موجهة من السجلات والبيانات الرقمية المؤيدة.`,
      `التحقق من كفاية وفاعلية الضوابط المانعة والكاشفة واحتساب المخاطر المتبقية.`,
      `مطابقة الإجراءات مع مصفوفة الصلاحيات (DOA) والسياسات الداخلية المعتمدة.`,
      `توثيق النتائج والملاحظات الرقابية بصيغة الأركان الخمسة (5 C's).`,
      `اعتماد واستخراج المخرج المهني النهائي: ${step.deliverable}.`
    ];
    const practicalGuidance = step.practicalGuidance || `عند تنفيذ خطوة "${step.title}"، احرص على ممارسة الشك المهني الموضوعي (Professional Skepticism)، ولا تقبل التفسيرات الشفهية دون فحص القرائن والوثائق المؤيدة المستقلة.`;
    const commonPitfalls = step.commonPitfalls && step.commonPitfalls.length > 0 ? step.commonPitfalls : [
      `الاعتماد على إفادات شفهية دون الحصول على أدلة ومستندات وقرائن رقمية مؤيدة.`,
      `إغفال توثيق المبررات ومنهجية الفحص في أوراق العمل وفق متطلبات الجودة (QAIP).`,
      `التأخر في مناقشة الملاحظات مع مديري الإدارات الخاضعة للمراجعة قبل إصدار المسودة.`,
      `تجاوز نطاق المهمة المحدد في البرنامج دون اعتماد مسبق من المشرف الرقابي.`
    ];

    return {
      detailedExplanation,
      standardsReference,
      checklists,
      practicalGuidance,
      commonPitfalls
    };
  };

  // High-Grade Executive Print Engine
  const handlePrintDocument = ({
    documentTitle,
    stageBadge,
    standardsRef,
    overview,
    sections,
    tableHtml,
    deliverable,
    proTip,
    pitfalls,
    checklist
  }: {
    documentTitle: string;
    stageBadge: string;
    standardsRef: string;
    overview: string;
    sections?: { title: string; content: string }[];
    tableHtml?: string;
    deliverable?: string;
    proTip?: string;
    pitfalls?: string[];
    checklist?: string[];
  }) => {
    const printWindow = window.open("", "_blank", "width=850,height=900");
    if (!printWindow) {
      toast.error("يرجى السماح بالنوافذ المنبثقة لطباعة ملف الشرح");
      return;
    }

    const sectionsHtml = (sections || [])
      .map(
        s => `
        <div class="section">
          <h3>${s.title}</h3>
          <p>${s.content.replace(/\n/g, "<br/>")}</p>
        </div>
      `
      )
      .join("");

    const checklistHtml = checklist && checklist.length > 0
      ? `
        <div class="section">
          <h3>قائمة التحقق الميدانية للمتدرب (Trainee Field Checklist)</h3>
          <ul class="checklist">
            ${checklist.map(item => `<li><span class="box-check">☐</span> ${item}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const pitfallsHtml = pitfalls && pitfalls.length > 0
      ? `
        <div class="pitfalls">
          <strong>⚠️ محاذير وأخطاء شائعة يجب تجنبها:</strong>
          <ul>
            ${pitfalls.map(p => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const proTipHtml = proTip
      ? `
        <div class="pro-tip">
          <strong>💡 نصيحة الممارسة الفضلى (Pro Tip):</strong>
          <p style="margin: 4px 0 0 0;">${proTip}</p>
        </div>
      `
      : "";

    const deliverableHtml = deliverable
      ? `
        <div class="deliverable">
          <strong>📁 المخرج المهني المستهدف:</strong> ${deliverable}
        </div>
      `
      : "";

    printWindow.document.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
        <head>
          <meta charset="utf-8" />
          <title>${documentTitle} - مسار المراجعة الداخلية</title>
          <style>
            @page { size: A4; margin: 15mm; }
            * { box-sizing: border-box; }
            body {
              font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
              color: hsl(var(--foreground));
              background: hsl(var(--background));
              line-height: 1.6;
              margin: 0;
              padding: 24px;
              direction: rtl;
              font-size: 13px;
            }
            .header-banner {
              border-bottom: 2px solid hsl(var(--primary));
              padding-bottom: 12px;
              margin-bottom: 20px;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .brand {
              font-size: 16px;
              font-weight: 900;
              color: hsl(var(--primary));
            }
            .tagline {
              font-size: 11px;
              color: hsl(var(--muted-foreground));
            }
            .badges {
              display: flex;
              gap: 8px;
              align-items: center;
            }
            .badge {
              background: hsl(var(--secondary));
              color: hsl(var(--primary));
              border: 1px solid hsl(var(--border));
              padding: 3px 8px;
              border-radius: 6px;
              font-size: 11px;
              font-weight: bold;
            }
            h1 {
              font-size: 18px;
              color: hsl(var(--foreground));
              margin: 0 0 6px 0;
              font-weight: 800;
            }
            .overview {
              background: hsl(var(--card));
              border: 1px solid hsl(var(--border));
              border-right: 4px solid hsl(var(--primary));
              padding: 12px 14px;
              border-radius: 6px;
              margin-bottom: 16px;
              color: hsl(var(--foreground));
              font-size: 13px;
            }
            .section {
              margin-bottom: 16px;
            }
            h3 {
              font-size: 14px;
              color: hsl(var(--primary));
              margin: 0 0 6px 0;
              border-bottom: 1px solid hsl(var(--border));
              padding-bottom: 4px;
              font-weight: 700;
            }
            p { margin: 0 0 8px 0; }
            .checklist {
              list-style: none;
              padding: 0;
              margin: 0;
            }
            .checklist li {
              padding: 4px 0;
              display: flex;
              align-items: center;
              gap: 8px;
            }
            .box-check {
              font-size: 14px;
              color: hsl(var(--primary));
              font-weight: bold;
            }
            .pro-tip {
              background: hsl(var(--accent));
              border: 1px solid hsl(var(--border));
              border-right: 4px solid hsl(var(--warning));
              border-radius: 6px;
              padding: 10px 12px;
              margin-bottom: 14px;
              color: hsl(var(--foreground));
              font-size: 12px;
            }
            .pitfalls {
              background: hsl(var(--destructive) / 0.1);
              border: 1px solid hsl(var(--destructive) / 0.3);
              border-right: 4px solid hsl(var(--destructive));
              border-radius: 6px;
              padding: 10px 12px;
              margin-bottom: 14px;
              color: hsl(var(--destructive));
              font-size: 12px;
            }
            .pitfalls ul { margin: 4px 0 0 0; padding-right: 18px; }
            .deliverable {
              background: hsl(var(--primary) / 0.1);
              border: 1px solid hsl(var(--primary) / 0.3);
              border-right: 4px solid hsl(var(--primary));
              border-radius: 6px;
              padding: 10px 12px;
              margin-bottom: 14px;
              color: hsl(var(--primary));
              font-size: 12px;
            }
            .signoff-box {
              margin-top: 24px;
              border-top: 1px dashed hsl(var(--border));
              padding-top: 14px;
              display: grid;
              grid-template-columns: 1fr 1fr 1fr;
              gap: 16px;
              font-size: 11px;
              color: hsl(var(--muted-foreground));
            }
            .signoff-item {
              border: 1px solid hsl(var(--border));
              padding: 8px;
              border-radius: 6px;
              background: hsl(var(--card));
            }
            .footer-info {
              margin-top: 20px;
              border-top: 1px solid hsl(var(--border));
              padding-top: 8px;
              display: flex;
              justify-content: space-between;
              font-size: 10px;
              color: hsl(var(--muted-foreground));
            }
            .print-table {
              width: 100%;
              border-collapse: collapse;
              margin: 16px 0;
              font-size: 11px;
            }
            .print-table th, .print-table td {
              border: 1px solid hsl(var(--border));
              padding: 6px 8px;
              text-align: right;
            }
            .print-table th {
              background: hsl(var(--muted));
              color: hsl(var(--foreground));
              font-weight: bold;
            }
            .print-table tr:nth-child(even) {
              background: hsl(var(--card));
            }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header-banner">
            <div>
              <div class="brand">منصة مسار المراجعة الداخلية • دليل المتدرب الميداني</div>
              <div class="tagline">وثيقة تدريب مهني معتمدة مستندة إلى معايير IIA GIAS 2024 وإطار COSO</div>
            </div>
            <div class="badges">
              <span class="badge">${stageBadge}</span>
              <span class="badge">${standardsRef}</span>
            </div>
          </div>

          <h1>${documentTitle}</h1>
          <div class="overview">${overview}</div>

          ${deliverableHtml}
          ${sectionsHtml}
          ${tableHtml || ""}
          ${checklistHtml}
          ${proTipHtml}
          ${pitfallsHtml}

          <div class="signoff-box">
            <div class="signoff-item">
              <strong>اسم المتدرب:</strong> _____________________<br/>
              <strong>التوقيع:</strong> _____________________
            </div>
            <div class="signoff-item">
              <strong>تاريخ الاستيفاء:</strong> ____ / ____ / 2026<br/>
              <strong>الحالة:</strong> [ ] مكتمل ومستوفى
            </div>
            <div class="signoff-item">
              <strong>اعتماد المشرف الرقابي:</strong> _____________________<br/>
              <strong>ملاحظات التقييم:</strong> _____________________
            </div>
          </div>

          <div class="footer-info">
            <span>تاريخ الطباعة: ${new Date().toLocaleDateString("ar-SA")}</span>
            <span>وثيقة مخصصة للتأهيل والتدريب الرقابي • سرية ومحمية</span>
          </div>

          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() { window.close(); };
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handlePrintStep = (step: StageExecutionStep) => {
    const details = getStepDetailedContent(step);
    handlePrintDocument({
      documentTitle: `دليل الخطوة التنفيذية ${step.stepNumber}: ${step.title}`,
      stageBadge: stageContent.badge,
      standardsRef: details.standardsReference,
      overview: `الخطوة ${step.stepNumber} من مراحل مسار المراجعة الداخلية (${stageContent.shortTitle}).\nالإجراء المطلوب: ${step.action}`,
      deliverable: step.deliverable,
      sections: [
        {
          title: "الشرح التفصيلي والتأصيل المعرفي للمتدرب (Trainee Field Breakdown)",
          content: details.detailedExplanation
        },
        {
          title: "المرجعية المعيارية والحوكمية (Standards & Legal Compliance)",
          content: details.standardsReference
        },
        {
          title: "التوجيه الميداني والتطبيق العملي (Practical Guidance)",
          content: details.practicalGuidance
        }
      ],
      checklist: details.checklists,
      proTip: step.tip,
      pitfalls: details.commonPitfalls
    });
  };

  const handlePrintAllSteps = () => {
    const stepsSections = stageContent.executionSteps.map(step => {
      const details = getStepDetailedContent(step);
      return {
        title: `الخطوة ${step.stepNumber}: ${step.title} (المخرج: ${step.deliverable})`,
        content: `<strong>الإجراء التنفيذي:</strong> ${step.action}<br/><br/><strong>الشرح الميداني والتأصيل:</strong><br/>${details.detailedExplanation.replace(/\n/g, "<br/>")}<br/><br/><strong>المرجعية المعيارية:</strong> ${details.standardsReference}<br/><br/><strong>التوجيه الميداني:</strong> ${details.practicalGuidance}<br/><br/><strong>نصيحة الممارسة الفضلى:</strong> ${step.tip}`
      };
    });

    handlePrintDocument({
      documentTitle: `دليل خطوات التنفيذ الميدانية الشاملة • ${stageContent.title}`,
      stageBadge: stageContent.badge,
      standardsRef: stageContent.iiaStandardRef,
      overview: `دليل إجرائي موجه للمتدربين والممارسين يتضمن الخطوات التنفيذية المعتمدة (${stageContent.executionSteps.length} خطوات) ومخرجاتها الرقابية وقوائم التحقق الميدانية.`,
      sections: stepsSections
    });
  };

  const handlePrintStageExplanation = () => {
    const deepSections = stageContent.explanation.deepDiveSections || [];

    const sections: { title: string; content: string }[] = [
      {
        title: "المدخل الاستراتيجي والأساس الفكري للمرحلة (Strategic Context & Theoretical Basis)",
        content: `<strong>الأساس الفكري والمعياري:</strong><br/>${stageContent.explanation.theoreticalBasis}<br/><br/><strong>الأثر الميداني على بيئة الأعمال:</strong><br/>${stageContent.explanation.realWorldImpact}`
      }
    ];

    deepSections.forEach((sec, idx) => {
      sections.push({
        title: `المحور ${idx + 1}: ${sec.title.includes("|") ? (
                                <>
                                  <span>{sec.title.split("|")[0].trim()}</span>
                                  <span className="block text-[11px] font-sans font-bold text-primary/80 mt-0.5" dir="ltr">
                                    {sec.title.split("|")[1].trim()}
                                  </span>
                                </>
                              ) : sec.title} ${sec.badge ? `(${sec.badge})` : ""}`,
        content: `<strong>الملخص التأسيسي:</strong><br/>${sec.summary}<br/><br/>` +
          `<strong>الشرح المعرفي والتطبيقي المفصل:</strong><br/>${sec.detailedContent.map(p => p.replace(/\n/g, "<br/>")).join("<br/><br/>")}<br/><br/>` +
          (sec.standardsCitation ? `<strong>المرجعية المعيارية والنظامية:</strong> ${sec.standardsCitation}<br/><br/>` : "") +
          (sec.practicalApplication ? `<strong>التطبيق الميداني والسيناريو العملي:</strong><br/>${sec.practicalApplication}<br/><br/>` : "") +
          (sec.commonMisconception ? `<strong>الفهم الخاطئ الشائع والحقيقة المهنية:</strong><br/>${sec.commonMisconception}<br/><br/>` : "") +
          (sec.auditTakeaway ? `<strong>الرسالة الرقابية للمتدرب:</strong><br/>${sec.auditTakeaway}` : "")
      });
    });

    sections.push({
      title: "المبادئ والمفاهيم الجوهرية الأربعة الواجب استيعابها",
      content: stageContent.explanation.keyPrinciples.map((p, i) => `${i + 1}. ${p}`).join("\n\n")
    });

    let tableHtml = "";
    if (stageContent.explanation.comparisonTable) {
      const t = stageContent.explanation.comparisonTable;
      tableHtml = `
        <div class="section">
          <h3>${t.title}</h3>
          <p style="color: hsl(var(--muted-foreground)); font-size: 11px; margin-bottom: 8px;">${t.description}</p>
          <table class="print-table">
            <thead>
              <tr>
                ${t.headers.map(h => `<th>${h}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${t.rows.map(r => `
                <tr>
                  <td><strong>${r.role}</strong></td>
                  <td>${r.reportingLine}</td>
                  <td>${r.primaryObjective}</td>
                  <td>${r.operatingScope}</td>
                  <td>${r.standardsAndGuidance}</td>
                  <td>${r.keyDeliverable}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    handlePrintDocument({
      documentTitle: `دليل الشرح والتأسيس المعرفي الرصين الشامل • ${stageContent.title}`,
      stageBadge: stageContent.badge,
      standardsRef: stageContent.iiaStandardRef,
      overview: stageContent.explanation.overview,
      sections,
      tableHtml
    });
  };

  const handlePrintFullStageDossier = () => {
    const deepSections = stageContent.explanation.deepDiveSections || [];

    const sections: { title: string; content: string }[] = [
      {
        title: "المدخل الاستراتيجي والأساس الفكري للمرحلة",
        content: `<strong>الأساس الفكري والمعياري:</strong><br/>${stageContent.explanation.theoreticalBasis}<br/><br/><strong>الأثر الميداني على بيئة الأعمال:</strong><br/>${stageContent.explanation.realWorldImpact}`
      }
    ];

    deepSections.forEach((sec, idx) => {
      sections.push({
        title: `المحور المعرفي ${idx + 1}: ${sec.title.includes("|") ? (
                                <>
                                  <span>{sec.title.split("|")[0].trim()}</span>
                                  <span className="block text-[11px] font-sans font-bold text-primary/80 mt-0.5" dir="ltr">
                                    {sec.title.split("|")[1].trim()}
                                  </span>
                                </>
                              ) : sec.title} ${sec.badge ? `(${sec.badge})` : ""}`,
        content: `<strong>الملخص التأسيسي:</strong><br/>${sec.summary}<br/><br/>` +
          `<strong>الشرح التطبيقي المفصل:</strong><br/>${sec.detailedContent.map(p => p.replace(/\n/g, "<br/>")).join("<br/><br/>")}<br/><br/>` +
          (sec.standardsCitation ? `<strong>المرجعية المعيارية:</strong> ${sec.standardsCitation}<br/><br/>` : "") +
          (sec.practicalApplication ? `<strong>التطبيق الميداني:</strong><br/>${sec.practicalApplication}<br/><br/>` : "") +
          (sec.auditTakeaway ? `<strong>الرسالة الرقابية للمتدرب:</strong><br/>${sec.auditTakeaway}` : "")
      });
    });

    (stageContent.executionSteps || []).forEach(step => {
      const details = getStepDetailedContent(step);
      sections.push({
        title: `خطوة التنفيذ ${step.stepNumber}: ${step.title} (المخرج: ${step.deliverable})`,
        content: `<strong>الإجراء التنفيذي:</strong> ${step.action}<br/><br/><strong>الشرح الميداني:</strong><br/>${details.detailedExplanation.replace(/\n/g, "<br/>")}<br/><br/><strong>المرجعية:</strong> ${details.standardsReference}<br/><br/><strong>نصيحة الممارسة:</strong> ${step.tip}`
      });
    });

    if (stageContent.caseStudy) {
      const ms = stageContent.caseStudy.modelSolution;
      const modelSolutionFormatted = typeof ms === "string"
        ? (ms as string).replace(/\n/g, "<br/>")
        : `<strong>النتائج المكتشفة:</strong><br/>${(ms?.findings || []).map(f => `• ${f}`).join("<br/>")}<br/><br/><strong>السبب الجذري:</strong> ${ms?.rootCause || ""}<br/><br/><strong>خطة العمل:</strong> ${ms?.actionPlan || ""}<br/><br/><strong>الخلاصة المستفادة:</strong> ${ms?.keyTakeaway || ""}`;

      sections.push({
        title: `الحالة العملية التطبيقية: ${stageContent.caseStudy.title} (${stageContent.caseStudy.organizationType})`,
        content: `<strong>سيناريو الواقع الميداني:</strong><br/>${stageContent.caseStudy.scenarioText.replace(/\n/g, "<br/>")}<br/><br/>` +
          `<strong>المهام الرقابية المطلوبة:</strong><br/>${(stageContent.caseStudy.auditTasks || []).map((t, i) => `${i + 1}. ${t}`).join("<br/>")}<br/><br/>` +
          `<strong>الحل النموذجي المعتمد:</strong><br/>${modelSolutionFormatted}`
      });
    }

    handlePrintDocument({
      documentTitle: `الحقيبة التدريبية المهنية الشاملة • المحطة ${stageContent.stageNumber}: ${stageContent.title}`,
      stageBadge: stageContent.badge,
      standardsRef: stageContent.iiaStandardRef,
      overview: `حقيبة تدريبية مهنية متكاملة تتضمن الشرح المعرفي التأسيسي، والدليل الإجرائي لخطوات التنفيذ، وسيناريو الحالة العملية التطبيقية والحل النموذجي، مستندة إلى معايير IIA GIAS 2024 وأطر COSO.`,
      sections
    });
  };

  // Case study interactive toggle for model solution
  const [isSolutionRevealed, setIsSolutionRevealed] = useState<boolean>(false);

  // Mini-Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);

  // Customer Stage Rating State (Required by prompt: تقييم لكل مرحلة مع خانة المقترحات)
  const { user } = useAuth();
  const [isRatingModalOpen, setIsRatingModalOpen] = useState<boolean>(false);
  const [reviewVersion, setReviewVersion] = useState<number>(0);
  const stageScope = `stage_${stageContent.stageNumber}` as ReviewScope;
  const existingReview = React.useMemo(() => {
    return getUserReview(user?.email || "", stageScope, reviewVersion);
  }, [user?.email, stageScope, reviewVersion]);

  // Stage progress calculation
  const stagePercent = calculateStageProgressPercent(progressRecord);

  // Copy helper
  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`تم نسخ ${label} إلى الحافظة بنجاح ✓`);
  };

  // Toggle individual requirement
  const handleToggleRequirement = (key: keyof StageProgressRecord, label: string) => {
    const currentVal = Boolean(progressRecord[key]);
    const updated = {
      ...progressRecord,
      [key]: !currentVal
    };

    // Check if all 5 are completed
    const allDone =
      (key === "explanationRead" ? !currentVal : updated.explanationRead) &&
      (key === "stepsReviewed" ? !currentVal : updated.stepsReviewed) &&
      (key === "templatesViewed" ? !currentVal : updated.templatesViewed) &&
      (key === "caseStudyCompleted" ? !currentVal : updated.caseStudyCompleted) &&
      (key === "quizPassed" ? !currentVal : updated.quizPassed);

    updated.isCompleted = allDone;
    if (allDone && !progressRecord.isCompleted) {
      updated.completedAt = new Date().toISOString();
      toast.success(`تهانينا! اكتملت متطلبات المرحلة ${stageContent.stageNumber} بالكامل (+170 XP) 🎓 وتم فتح المرحلة التالية!`);
    } else if (!currentVal) {
      toast.success(`تم استيفاء متطلب: ${label} ✓`);
    }

    onUpdateProgress(updated);
  };

  // Mini-quiz submission handler
  const handleSelectQuizOption = (questionId: string, optionIdx: number) => {
    if (isQuizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleGradeQuiz = () => {
    const totalQuestions = stageContent.miniQuiz.length;
    let correctCount = 0;

    stageContent.miniQuiz.forEach(q => {
      if (quizAnswers[q.id] === q.correctOptionIndex) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= 66; // 2 out of 3 or 3 out of 3 is passing

    setIsQuizSubmitted(true);

    const updated: StageProgressRecord = {
      ...progressRecord,
      quizScore: score,
      quizPassed: passed
    };

    if (passed) {
      toast.success(`تهانينا! اجتزت اختبار تقييم المرحلة بنجاح بنتيجة ${score}% (${correctCount}/${totalQuestions}) (+50 XP) 🎉`);

      // check if all done
      if (updated.explanationRead && updated.stepsReviewed && updated.templatesViewed && updated.caseStudyCompleted) {
        updated.isCompleted = true;
        updated.completedAt = new Date().toISOString();
      }
    } else {
      toast.error(`حصلت على ${score}% (${correctCount}/${totalQuestions}). الحد الأدنى المطلوب للاجتياز هو 66%. حاول مجدداً!`);
    }

    onUpdateProgress(updated);
  };

  const handleResetQuiz = () => {
    setIsQuizSubmitted(false);
    setQuizAnswers({});
  };

  // If Stage is locked by sequential progression
  if (isLocked) {
    return (
      <div className="bg-card border-2 border-warning/40 rounded-3xl p-4 md:p-5 space-y-6 shadow-sm text-center">
        <div className="w-16 h-16 rounded-2xl bg-warning/15 text-warning border border-warning/30 flex items-center justify-center mx-auto shadow-inner">
          <Lock className="w-8 h-8 text-warning animate-pulse" />
        </div>

        <div className="space-y-2.5 max-w-xl mx-auto">
          <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-sm font-bold px-3.5 py-1.5">
            التقدم المرحلي الإلزامي (Sequential Gating)
          </Badge>
          <h2 className="text-2xl md:text-3xl font-black text-foreground">
            المرحلة {stageContent.stageNumber}: {stageContent.shortTitle} (مقيدة حالياً)
          </h2>
          <p className="text-base text-muted-foreground leading-[1.8]">
            لضمان التدرج المعرفي الرصين، لا يمكن فتح هذه المرحلة بوصفها مكتملة إلا بعد استيفاء متطلبات إنجاز
            <span className="font-bold text-foreground mx-1">المرحلة السابقة ({stageContent.stageNumber - 1})</span>
            واجتياز اختبارها القصير.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border/80 text-sm text-right max-w-lg mx-auto space-y-2.5">
          <span className="font-bold text-foreground block flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            متطلبات فك القفل التلقائي:
          </span>
          <ul className="space-y-1.5 text-muted-foreground pr-4 list-disc leading-[1.75]">
            <li>إكمال مراجعة الشرح وخطوات التنفيذ للمرحلة السابقة.</li>
            <li>الاطلاع على نماذج العمل وحل الحالة العملية المقترنة بها.</li>
            <li>اجتياز الاختبار القصير للمرحلة السابقة بنتيجة 66% فأعلى.</li>
          </ul>
        </div>

        <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
          <Button
            onClick={() => onNavigateStage(stageContent.stageNumber - 1)}
            className="bg-primary text-primary-foreground font-bold text-sm gap-2 h-11 px-5 rounded-xl shadow-sm hover:bg-primary/90"
          >
            <ArrowRight className="w-4 h-4" />
            <span>الرجوع إلى المرحلة {stageContent.stageNumber - 1} لاستكمال متطلباتها</span>
          </Button>

          {onUnlockOverride && (
            <Button
              onClick={onUnlockOverride}
              variant="outline"
              className="text-sm border-border hover:bg-secondary font-bold text-muted-foreground gap-2 h-11 px-4 rounded-xl"
              title="تفعيل وضع الاستعراض الحر للمشرفين أو المراجعة السريعة"
            >
              <Unlock className="w-4 h-4" />
              <span>استعراض المحتوى بوضع الاستطلاع الحر</span>
            </Button>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 1: DEDICATED STREAMLINED BEGINNER-FRIENDLY & HIGH-CONVERSION VIEW
  // Tailored by 30-year expert persona for newcomers without academic labyrinth
  // =========================================================================
  if (stageContent.stageNumber === 1) {
    return (
      <StageErrorBoundary stageName="المرحلة 1: التأسيس وبناء العقلية المهنية">
        <>
          <Stage1BeginnerView
          stageContent={stageContent}
          progressRecord={progressRecord}
          onUpdateProgress={onUpdateProgress}
          nextStageTitle={nextStageTitle}
          onNavigateStage={onNavigateStage}
          onOpenAiMentor={onOpenAiMentor}
          completedItems={completedItems}
          onMarkCompleted={onMarkCompleted}
          handlePrintFullStageDossier={handlePrintFullStageDossier}
          existingReview={existingReview}
          setIsRatingModalOpen={setIsRatingModalOpen}
          renderDeepDiveContent={renderDeepDiveContent}
          onOpenToolkit={onOpenToolkit}
        />

        

        {/* Stage-bound Customer Rating Modal */}
        <CustomerRatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          initialScope={stageScope}
          initialStageNumber={stageContent.stageNumber}
          onReviewSubmitted={() => {
            setReviewVersion(v => v + 1);
          }}
        />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 2: DEDICATED AUDITOR MINDSET & PROFESSIONAL SKEPTICISM VIEW
  // =========================================================================
  if (stageContent.stageNumber === 2) {
    return (
      <StageErrorBoundary stageName="المرحلة 2: عقلية المراجع الداخلي والشك المهني">
        <>
          <Stage2MindsetView
          stageContent={stageContent}
          progressRecord={progressRecord}
          onUpdateProgress={onUpdateProgress}
          nextStageTitle={nextStageTitle}
          onNavigateStage={onNavigateStage}
          onOpenAiMentor={onOpenAiMentor}
          completedItems={completedItems}
          onMarkCompleted={onMarkCompleted}
          handlePrintFullStageDossier={handlePrintFullStageDossier}
          existingReview={existingReview}
          setIsRatingModalOpen={setIsRatingModalOpen}
          renderDeepDiveContent={renderDeepDiveContent}
          />

        {/* Stage-bound Customer Rating Modal */}
        <CustomerRatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          initialScope={stageScope}
          initialStageNumber={stageContent.stageNumber}
          onReviewSubmitted={() => {
            setReviewVersion(v => v + 1);
          }}
        />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 3: DEDICATED GRC & COSO CONTROLS ARCHITECTURE VIEW
  // =========================================================================
  if (stageContent.stageNumber === 3) {
    return (
      <StageErrorBoundary stageName="المرحلة 3: الحوكمة المؤسسية وإدارة المخاطر والالتزام GRC">
        <>
          <Stage3GRCView
          stageContent={stageContent}
          progressRecord={progressRecord}
          onUpdateProgress={onUpdateProgress}
          nextStageTitle={nextStageTitle}
          onNavigateStage={onNavigateStage}
          onOpenAiMentor={onOpenAiMentor}
          completedItems={completedItems}
          onMarkCompleted={onMarkCompleted}
          handlePrintFullStageDossier={handlePrintFullStageDossier}
          existingReview={existingReview}
          setIsRatingModalOpen={setIsRatingModalOpen}
          renderDeepDiveContent={renderDeepDiveContent}
          />

        {/* Stage-bound Customer Rating Modal */}
        <CustomerRatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          initialScope={stageScope}
          initialStageNumber={stageContent.stageNumber}
          onReviewSubmitted={() => {
            setReviewVersion(v => v + 1);
          }}
        />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 4: DEDICATED PROCESS UNDERSTANDING & WORKFLOW FLOWCHARTING VIEW
  // =========================================================================
  if (stageContent.stageNumber === 4) {
    return (
      <StageErrorBoundary stageName="المرحلة 4: فهم وتوثيق العمليات ورسم الخرائط">
        <>
          <Stage4ProcessView
          stageContent={stageContent}
          progressRecord={progressRecord}
          onUpdateProgress={onUpdateProgress}
          nextStageTitle={nextStageTitle}
          onNavigateStage={onNavigateStage}
          onOpenAiMentor={onOpenAiMentor}
          completedItems={completedItems}
          onMarkCompleted={onMarkCompleted}
          handlePrintFullStageDossier={handlePrintFullStageDossier}
          existingReview={existingReview}
          setIsRatingModalOpen={setIsRatingModalOpen}
          renderDeepDiveContent={renderDeepDiveContent}
          />

        

        {/* Stage-bound Customer Rating Modal */}
        <CustomerRatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          initialScope={stageScope}
          initialStageNumber={stageContent.stageNumber}
          onReviewSubmitted={() => {
            setReviewVersion(v => v + 1);
          }}
        />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 5: DEDICATED CONTROLS TESTING & RCM ENGINEERING VIEW
  // =========================================================================
  if (stageContent.stageNumber === 5) {
    return (
      <StageErrorBoundary stageName="المرحلة 5: الرقابة الداخلية ومصفوفة المخاطر والضوابط RCM">
        <>
          <Stage5ControlsAuditView
          stageContent={stageContent}
          progressRecord={progressRecord}
          onUpdateProgress={onUpdateProgress}
          nextStageTitle={nextStageTitle}
          onNavigateStage={onNavigateStage}
          onOpenAiMentor={onOpenAiMentor}
          completedItems={completedItems}
          onMarkCompleted={onMarkCompleted}
          handlePrintFullStageDossier={handlePrintFullStageDossier}
          existingReview={existingReview}
          setIsRatingModalOpen={setIsRatingModalOpen}
          renderDeepDiveContent={renderDeepDiveContent}
          />

        

        {/* Stage-bound Customer Rating Modal */}
        <CustomerRatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          initialScope={stageScope}
          initialStageNumber={stageContent.stageNumber}
          onReviewSubmitted={() => {
            setReviewVersion(v => v + 1);
          }}
        />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 6: DEDICATED RISK-BASED AUDIT PLANNING & EPM VIEW
  // =========================================================================
  if (stageContent.stageNumber === 6) {
    return (
      <StageErrorBoundary stageName="المرحلة 6: التخطيط السنوي للمراجعة المبني على المخاطر">
        <>
          <Stage6RiskPlanningView
          stageContent={stageContent}
          progressRecord={progressRecord}
          onUpdateProgress={onUpdateProgress}
          nextStageTitle={nextStageTitle}
          onNavigateStage={onNavigateStage}
          onOpenAiMentor={onOpenAiMentor}
          completedItems={completedItems}
          onMarkCompleted={onMarkCompleted}
          handlePrintFullStageDossier={handlePrintFullStageDossier}
          existingReview={existingReview}
          setIsRatingModalOpen={setIsRatingModalOpen}
          renderDeepDiveContent={renderDeepDiveContent}
          />

        

        {/* Stage-bound Customer Rating Modal */}
        <CustomerRatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          initialScope={stageScope}
          initialStageNumber={stageContent.stageNumber}
          onReviewSubmitted={() => {
            setReviewVersion(v => v + 1);
          }}
        />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 7: DEDICATED AUDIT FIELDWORK TESTING & EVIDENCE VIEW
  // =========================================================================
  if (stageContent.stageNumber === 7) {
    return (
      <StageErrorBoundary stageName="المرحلة 7: تنفيذ اختبارات المراجعة وجمع الأدلة">
        <>
          <Stage7FieldworkTestingView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 8: DEDICATED AUDIT DATA ANALYTICS & INDICATORS VIEW
  // =========================================================================
  if (stageContent.stageNumber === 8) {
    return (
      <StageErrorBoundary stageName="المرحلة 8: تحليل البيانات والمؤشرات">
        <>
          <Stage8DataAnalyticsView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  // =========================================================================
  // STAGE 9: DEDICATED FRAUD INDICATORS & PROFESSIONAL RESPONSE VIEW
  // =========================================================================
  if (stageContent.stageNumber === 9) {
    return (
      <StageErrorBoundary stageName="المرحلة 9: مؤشرات الاحتيال والاستجابة المهنية">
        <>
          <Stage9FraudResponseView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  
  // =========================================================================
  // STAGE 10: DEDICATED ROOT CAUSE ANALYSIS VIEW
  // =========================================================================
  if (stageContent.stageNumber === 10) {
    return (
      <StageErrorBoundary stageName="المرحلة 10: تحليل النتائج والأسباب الجذرية">
        <>
          <Stage10RootCauseAnalysisView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  
  // =========================================================================
  // STAGE 11: DEDICATED REPORTING & RECOMMENDATIONS VIEW
  // =========================================================================
  if (stageContent.stageNumber === 11) {
    return (
      <StageErrorBoundary stageName="المرحلة 11: صياغة الملاحظات والتوصيات والتقارير">
        <>
          <Stage11ReportingRecommendationsView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  // ========================================================================
  // STAGE 12: التواصل والاستقلالية وإدارة الاعتراضات
  // ========================================================================
  if (stageContent.stageNumber === 12) {
    return (
      <StageErrorBoundary stageName="المرحلة 12: التواصل والاستقلالية وإدارة الاعتراضات">
        <>
          <Stage12CommunicationIndependenceView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  // ========================================================================
  // STAGE 13: المتابعة وقياس الأثر وضمان الجودة
  // ========================================================================
  if (stageContent.stageNumber === 13) {
    return (
      <StageErrorBoundary stageName="المرحلة 13: المتابعة وقياس الأثر وضمان الجودة">
        <>
          <Stage13FollowupImpactQualityView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }

  // ========================================================================
  // STAGE 14: المشروع التطبيقي المتكامل ومختبر المحاكاة
  // ========================================================================
  if (stageContent.stageNumber === 14) {
    return (
      <StageErrorBoundary stageName="المرحلة 14: المشروع التطبيقي المتكامل ومختبر المحاكاة">
        <>
          <Stage14CapstoneSimulationView
            stageContent={stageContent}
            progressRecord={progressRecord}
            onUpdateProgress={onUpdateProgress}
            nextStageTitle={nextStageTitle}
            onNavigateStage={onNavigateStage}
            onOpenAiMentor={onOpenAiMentor}
            completedItems={completedItems}
            onMarkCompleted={onMarkCompleted}
            handlePrintFullStageDossier={handlePrintFullStageDossier}
            existingReview={existingReview}
            setIsRatingModalOpen={setIsRatingModalOpen}
            renderDeepDiveContent={renderDeepDiveContent}
          />

          {/* Stage-bound Customer Rating Modal */}
          <CustomerRatingModal
            isOpen={isRatingModalOpen}
            onClose={() => setIsRatingModalOpen(false)}
            initialScope={stageScope}
            initialStageNumber={stageContent.stageNumber}
            onReviewSubmitted={() => {
              setReviewVersion(v => v + 1);
            }}
          />
        </>
      </StageErrorBoundary>
    );
  }







  return (
    <div className="space-y-1">

      {/* ========================================================================= */}
      {/* 5-PILLARS TAB NAVIGATION BAR */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-border/80">
        <button
          type="button"
          onClick={() => setActiveTab("explanation")}
          className={cn(
            "px-4 py-3 rounded-t-xl text-sm font-bold transition-all flex items-center gap-2 shrink-0 border-t border-x cursor-pointer min-h-[44px]",
            activeTab === "explanation"
              ? "bg-card border-border border-b-2 font-black shadow-xs border-b-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          <BookOpen className="w-4 h-4 text-primary" />
          <span>1. الشرح والتأسيس المعرفي | Core Knowledge & Theory</span>
          {progressRecord.explanationRead ? (
            <span className="w-5 h-5 rounded-full bg-success/20 text-success text-xs font-bold inline-flex items-center justify-center">✓</span>
          ) : (
            <span className="w-5 h-5 rounded-full bg-muted text-muted-foreground text-[11px] font-mono inline-flex items-center justify-center">1</span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("steps")}
          className={cn(
            "px-4 py-3 rounded-t-xl text-sm font-bold transition-all flex items-center gap-2 shrink-0 border-t border-x cursor-pointer min-h-[44px]",
            activeTab === "steps"
              ? "bg-card border-border border-b-2 font-black shadow-xs border-b-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          <ListOrdered className="w-4 h-4 text-primary" />
          <span>2. خطوات التنفيذ الميدانية | Field Execution Steps</span>
          {progressRecord.stepsReviewed ? (
            <span className="w-5 h-5 rounded-full bg-success/20 text-success text-xs font-bold inline-flex items-center justify-center">✓</span>
          ) : (
            <span className="w-5 h-5 rounded-full bg-muted text-muted-foreground text-[11px] font-mono inline-flex items-center justify-center">2</span>
          )}
        </button>


        <button
          type="button"
          onClick={() => setActiveTab("case_study")}
          className={cn(
            "px-4 py-3 rounded-t-xl text-sm font-bold transition-all flex items-center gap-2 shrink-0 border-t border-x cursor-pointer min-h-[44px]",
            activeTab === "case_study"
              ? "bg-card border-border border-b-2 font-black shadow-xs border-b-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          <Briefcase className="w-4 h-4 text-primary" />
          <span>4. حالة عملية تطبيقية | Practical Case Study</span>
          {progressRecord.caseStudyCompleted ? (
            <span className="w-5 h-5 rounded-full bg-success/20 text-success text-xs font-bold inline-flex items-center justify-center">✓</span>
          ) : (
            <span className="w-5 h-5 rounded-full bg-muted text-muted-foreground text-[11px] font-mono inline-flex items-center justify-center">4</span>
          )}
        </button>



        <button
          type="button"
          onClick={() => setActiveTab("live_tools")}
          className={cn(
            "px-4 py-3 rounded-t-xl text-sm font-bold transition-all flex items-center gap-2 shrink-0 border-t border-x cursor-pointer min-h-[44px]",
            activeTab === "live_tools"
              ? "bg-card border-border border-b-2 font-black shadow-xs border-b-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
        >
          <Workflow className="w-4 h-4 text-primary" />
          <span>5. أدوات المنصة الميدانية | Live Field Tools ({stageContent.linkedLiveTools?.length || 0})</span>
          <Badge variant="outline" className="text-xs px-2 py-0.5 font-bold border-primary/40 bg-primary/10 text-primary">
            بوابة التطبيق
          </Badge>
        </button>

        {renderDeepDiveContent && (
          <button
            type="button"
            onClick={() => setActiveTab("deep_dive")}
            className={cn(
              "px-4 py-3 rounded-t-xl text-sm font-bold transition-all flex items-center gap-2 shrink-0 border-t border-x cursor-pointer min-h-[44px]",
              activeTab === "deep_dive"
                ? "bg-card border-border border-b-2 font-black shadow-xs border-b-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
          >
            <Layers className="w-4 h-4 text-primary" />
            <span>7. الأدوات التفاعلية والمحتوى الموسع | Interactive Simulators & Extended Content</span>
            <Badge variant="secondary" className="text-xs px-2 py-0.5 font-bold">شامل</Badge>
          </button>
        )}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: الشرح والتأسيس المعرفي (EXPLANATION) */}
      {/* ========================================================================= */}
      {activeTab === "explanation" && (
        <div className="space-y-3 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 rounded-3xl p-4 md:p-5 space-y-6 shadow-sm">
            {/* Consultant Signature Banner & Pillar 1 (Learning Outcome & Immediate Capabilities) */}
            {consultant?.pillar1_outcome && (
              <div className={cn("rounded-3xl border p-5 sm:p-6 space-y-4 shadow-sm relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r", stageTheme.viewHeroGradient, stageTheme.viewHeroBorder, stageTheme.viewTopAccent)}>
                <div className={cn("absolute -top-16 -left-16 w-80 h-80 rounded-full blur-3xl pointer-events-none", stageTheme.glow1)} />
                <div className={cn("absolute -bottom-16 -right-16 w-72 h-72 rounded-full blur-3xl pointer-events-none", stageTheme.glow2)} />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 shadow-2xs", stageTheme.contextIconBg, stageTheme.contextIconColor, stageTheme.contextBoxBorder)}>
                      <Award className={cn("w-6 h-6", stageTheme.contextIconColor)} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base sm:text-lg font-black text-foreground">
                          {consultant.brandName}
                        </span>
                        <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold px-2.5 py-0.5">
                          خبرة استشارية وتطبيقية رائدة
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                        {consultant.consultantTitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="border border-border/80 text-foreground font-mono text-xs px-3 py-1">
                      الاعتماد الدولي: IIA-GIAS-2024
                    </Badge>
                  </div>
                </div>

                {/* Pillar 1: العنوان ونطاق التنفيذ المباشر (Scope & Execution) */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-primary font-black text-sm sm:text-base">
                    <Target className="w-4 h-4 text-primary" />
                    <span>1. العنوان ونطاق التنفيذ المباشر (Scope & Execution):</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-foreground leading-snug">
                    {consultant.pillar1_outcome.stageTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium bg-background/80 p-3.5 rounded-xl border border-border/70">
                    {consultant.pillar1_outcome.learningOutcome}
                  </p>

                  {/* Immediate Execution Capabilities */}
                  <div className="space-y-2 pt-1">
                    <span className="text-xs font-bold text-muted-foreground block">
                      الجدارات والقدرات التطبيقية التي ستنفذها فوراً بعد إتمام هذه المحطة:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(consultant.pillar1_outcome.immediateCapabilities || []).map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2 p-2.5 rounded-xl bg-card border border-border/80 text-xs sm:text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-foreground/90 font-medium">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pillar 2: بيئة العمل والممارسة الواقعية والتحديات الميدانية (The Reality & Business Case) */}
            {consultant?.pillar2_businessReality && (
              <div className="space-y-4 pt-2 border-t border-border/70">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                      <Building2 className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-foreground">
                        2. بيئة العمل والممارسة الواقعية (The Reality & Business Case)
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        إسقاط المعايير الدولية على أرض الواقع التشغيلي ورصد التحديات الميدانية وحلولها الاستشارية
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-border text-xs font-bold text-muted-foreground px-2.5 py-1">
                    3 قطاعات تشغيلية حية
                  </Badge>
                </div>

                {/* Sectors Operational Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {(consultant.pillar2_businessReality.sectors || []).map((sec, sIdx) => (
                    <div key={sIdx} className="p-4 rounded-2xl bg-card border border-border/80 space-y-3 flex flex-col justify-between shadow-2xs hover:border-primary/40 transition-colors">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                            {sIdx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-black text-foreground line-clamp-1">
                            {sec.sector}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <strong className="text-foreground/90 block mb-1">السيناريو التشغيلي:</strong>
                          {sec.operationalScenario}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-destructive/5 border border-destructive/20 text-xs">
                        <span className="font-bold text-destructive flex items-center gap-1.5 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          مكمن الخطر الرقابي:
                        </span>
                        <p className="text-foreground/80 leading-relaxed font-medium">
                          {sec.riskPoint}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Operational Challenge vs Consulting Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 sm:p-3.5 rounded-2xl bg-card border border-destructive/30 space-y-2 shadow-2xs">
                    <span className="text-sm font-bold text-destructive block flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-destructive" />
                      التحدي أو المشكلة العملية الأكثر شيوعاً في المنشآت:
                    </span>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                      {consultant.pillar2_businessReality.operationalChallenge}
                    </p>
                  </div>

                  <div className="p-4 sm:p-3.5 rounded-2xl bg-primary/[0.04] border border-primary/30 space-y-2 shadow-2xs">
                    <span className="text-sm font-bold text-primary block flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      المعالجة والحل الاستشاري المتخصص (خُطى للاستشارات):
                    </span>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                      {consultant.pillar2_businessReality.consultingSolution}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Theoretical Foundation & Real-World Impact (Direct, High-Impact Briefing) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-3.5 rounded-2xl bg-card border border-border/80 space-y-2 shadow-2xs">
                <span className="text-sm font-bold text-foreground block flex items-center gap-2">
                  <Scale className="w-4 h-4 text-primary" />
                  الأساس الفكري والمعياري (Theoretical Basis):
                </span>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                  {stageContent.explanation.theoreticalBasis}
                </p>
              </div>

              <div className="p-4 sm:p-3.5 rounded-2xl bg-primary/[0.04] border border-primary/20 space-y-2">
                <span className="text-sm font-bold text-primary block flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  الأثر الميداني على بيئة الأعمال (Real-World Impact):
                </span>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                  {stageContent.explanation.realWorldImpact}
                </p>
              </div>
            </div>

            {/* The 4 Specialized Axes (Unified 4-Card Selector & In-Depth Active View) */}
            {deepDiveSections.length > 0 && (
              <div className="space-y-4 pt-2 border-t border-border/70">
                <div className="flex items-center justify-between flex-wrap gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                      <Layers className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-foreground">
                        المحاور التخصصية الأربعة للمرحلة | 4 Specialized Stage Axes
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        انقر على أي محور لاستعراض تفاصيله الميدانية والمعيارية وتطبيقاته العملية
                      </p>
                    </div>
                  </div>

                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-mono font-bold px-3 py-1">
                    4 محاور تخصصية معتمدة
                  </Badge>
                </div>

                {/* 4-Card Interactive Selector Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {deepDiveSections.map((sec, idx) => {
                    const isSelected = (currentDeepSection?.id || "") === sec.id;
                    const isDone = isAxisCompleted(idx + 1);
                    const AxisIcon = getAxisPedagogicalIcon(idx);

                    return (
                      <div
                        key={sec.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveDeepDiveId(sec.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setActiveDeepDiveId(sec.id);
                          }
                        }}
                        className={cn(
                          "p-4 rounded-2xl border text-right transition-all duration-200 flex flex-col justify-between gap-3 cursor-pointer group relative overflow-hidden select-none",
                          isSelected
                            ? "bg-primary/[0.06] border-primary shadow-sm ring-2 ring-primary/30"
                            : isDone
                              ? "bg-card border-success/40 hover:border-success/70 hover:bg-success/[0.04]"
                              : "bg-card border-border/80 hover:border-primary/50 hover:bg-secondary/40"
                        )}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className={cn(
                              "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors",
                              isSelected
                                ? "bg-primary text-primary-foreground border-primary"
                                : isDone
                                  ? "bg-success/15 text-success border-success/30"
                                  : "bg-primary/10 text-primary border-primary/20 group-hover:bg-primary/20"
                            )}>
                              <AxisIcon className="w-4 h-4" />
                            </div>

                            <Badge
                              variant="outline"
                              className={cn(
                                "text-[11px] font-bold px-2 py-0.5",
                                isDone
                                  ? "border-success/40 bg-success/10 text-success"
                                  : isSelected
                                    ? "border-primary/40 bg-primary/15 text-primary"
                                    : "border-border text-muted-foreground"
                              )}
                            >
                              {isDone ? "مكتمل ✓" : `المحور ${idx + 1}`}
                            </Badge>
                          </div>

                          <div>
                            <h4 className={cn(
                              "text-xs sm:text-sm font-black leading-snug transition-colors line-clamp-2",
                              isSelected
                                ? "text-primary"
                                : "text-foreground group-hover:text-primary"
                            )}>
                              {sec.title.includes("|") ? (
                                <>
                                  <span>{sec.title.split("|")[0].trim()}</span>
                                  <span className="block text-[11px] font-sans font-bold text-primary/80 mt-0.5" dir="ltr">
                                    {sec.title.split("|")[1].trim()}
                                  </span>
                                </>
                              ) : sec.title}
                            </h4>
                            {sec.subtitle && (
                              <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 font-medium leading-relaxed">
                                {sec.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Interactive Status & XP Indicator */}
                        <div className="flex items-center justify-between pt-2 border-t border-border/60 text-[11px]">
                          <span className={cn(
                            "font-bold",
                            isDone ? "text-success" : "text-muted-foreground"
                          )}>
                            {isDone ? "+50 XP معتمد" : "+50 XP عند الإتقان"}
                          </span>
                          <span className={cn(
                            "font-bold",
                            isSelected ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                          )}>
                            {isSelected ? "المحور النشط ●" : "استعراض ←"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Active Axis Full Deep-Dive Canvas */}
                {currentDeepSection && (
                  <div className="p-3.5 md:p-4 rounded-3xl bg-card border-2 border-primary/25 space-y-5 shadow-sm animate-in fade-in duration-150">
                    {/* Active Axis Title Header */}
                    <div className="flex items-start justify-between border-b border-border/70 pb-4 flex-wrap gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-primary/15 text-primary text-xs font-black flex items-center justify-center">
                            {currentDeepSectionIdx + 1}
                          </span>
                          <h4 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2 flex-wrap">
                            <span>{currentDeepSection.title.split("|")[0].trim()}</span>
                            {currentDeepSection.title.includes("|") && (
                              <span className="text-xs sm:text-sm font-sans font-bold text-primary px-2.5 py-0.5 rounded-lg bg-primary/10 border border-primary/20" dir="ltr">
                                {currentDeepSection.title.split("|")[1].trim()}
                              </span>
                            )}
                          </h4>
                        </div>
                        {currentDeepSection.subtitle && (
                          <p className="text-xs sm:text-sm text-muted-foreground font-medium pr-9">
                            {currentDeepSection.subtitle}
                          </p>
                        )}
                      </div>

                      {currentDeepSection.badge && (
                        <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold px-3 py-1">
                          {currentDeepSection.badge}
                        </Badge>
                      )}
                    </div>

                    {/* Summary Callout */}
                    <div className="p-4 rounded-2xl bg-secondary/50 border-r-4 border-r-primary border border-border/80 text-xs sm:text-sm text-foreground/90 font-medium leading-[1.8]">
                      <strong className="text-primary font-bold">خلاصة المحور: </strong> {currentDeepSection.summary}
                    </div>

                    {/* Detailed Content Paragraphs */}
                    <div className="space-y-3 pt-1">
                      {(currentDeepSection.detailedContent || []).map((para, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-4 sm:p-3.5 rounded-2xl bg-secondary/20 border border-border/60 text-xs sm:text-sm text-foreground leading-[1.85] whitespace-pre-wrap font-normal"
                        >
                          {para}
                        </div>
                      ))}
                    </div>

                    {/* Practical Application & Scenario */}
                    {currentDeepSection.practicalApplication && (
                      <div className="p-4 sm:p-3.5 rounded-2xl bg-primary/[0.04] border border-primary/25 space-y-2 text-foreground">
                        <span className="text-xs sm:text-sm font-bold text-primary block flex items-center gap-2">
                          <Workflow className="w-4 h-4 text-primary" />
                          التطبيق الميداني والسيناريو العملي للمدقق:
                        </span>
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                          {currentDeepSection.practicalApplication}
                        </p>
                      </div>
                    )}

                    {/* Common Misconception vs Reality */}
                    {currentDeepSection.commonMisconception && (
                      <div className="p-4 sm:p-3.5 rounded-2xl bg-warning/[0.05] border border-warning/25 space-y-2 text-foreground">
                        <span className="text-xs sm:text-sm font-bold text-warning block flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-warning" />
                          الفهم الخاطئ الشائع والحقيقة المهنية:
                        </span>
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                          {currentDeepSection.commonMisconception}
                        </p>
                      </div>
                    )}

                    {/* Audit Takeaway */}
                    {currentDeepSection.auditTakeaway && (
                      <div className="p-4 sm:p-3.5 rounded-2xl bg-success/[0.05] border border-success/25 space-y-2 text-foreground">
                        <span className="text-xs sm:text-sm font-bold text-success block flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          الرسالة الرقابية للمتدرب (Key Audit Takeaway):
                        </span>
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-bold">
                          {currentDeepSection.auditTakeaway}
                        </p>
                      </div>
                    )}

                    {/* Standards Citation */}
                    {currentDeepSection.standardsCitation && (
                      <div className="pt-2 text-xs text-muted-foreground flex items-center gap-2 font-mono">
                        <Scale className="w-3.5 h-3.5 text-primary" />
                        <span>المرجع: {currentDeepSection.standardsCitation}</span>
                      </div>
                    )}

                    {/* Pillar 3: المنهجية التطبيقية خطوة بخطوة للمحور (Step-by-Step Execution) */}
                    {consultant?.pillar3_stepByStep?.[currentDeepSectionIdx] && (() => {
                      const stepItem = consultant.pillar3_stepByStep[currentDeepSectionIdx];
                      return (
                        <div className="p-4 sm:p-3.5 rounded-2xl bg-card border-2 border-primary/30 space-y-3.5 shadow-2xs">
                          <div className="flex items-center justify-between border-b border-border/60 pb-2.5 flex-wrap gap-2">
                            <div className="flex items-center gap-2 text-primary font-black text-xs sm:text-sm">
                              <ListOrdered className="w-4 h-4 text-primary" />
                              <span>3. المنهجية التطبيقية خطوة بخطوة للمحور: {stepItem.title}</span>
                            </div>
                            <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-mono font-bold px-2 py-0.5">
                              الخطوة الميدانية #{stepItem.stepNum}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 space-y-1">
                              <span className="text-xs font-bold text-foreground block flex items-center gap-1.5">
                                <ArrowLeft className="w-3.5 h-3.5 text-primary" />
                                كيف تبدأ الفحص الميداني (Starting Action):
                              </span>
                              <p className="text-xs text-foreground/90 font-medium leading-relaxed">
                                {stepItem.startingAction}
                              </p>
                            </div>

                            <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 space-y-1">
                              <span className="text-xs font-bold text-foreground block flex items-center gap-1.5">
                                <FileSpreadsheet className="w-3.5 h-3.5 text-primary" />
                                النموذج والأداة المستخدمة (Used Template):
                              </span>
                              <p className="text-xs text-primary font-bold leading-relaxed">
                                {stepItem.usedTemplate}
                              </p>
                            </div>
                          </div>

                          {/* Investigative Questions */}
                          <div className="p-3 rounded-xl bg-background/80 border border-border/80 space-y-2">
                            <span className="text-xs font-bold text-foreground block flex items-center gap-1.5">
                              <HelpCircle className="w-3.5 h-3.5 text-primary" />
                              الأسئلة الرقابية الاستقصائية التي يطرحها المراجع:
                            </span>
                            <ul className="space-y-1.5 text-xs text-foreground/90 font-medium">
                              {(stepItem.investigativeQuestions || []).map((q, qIdx) => (
                                <li key={qIdx} className="flex items-start gap-2">
                                  <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 text-2xs font-bold">
                                    {qIdx + 1}
                                  </span>
                                  <span>{q}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Evidence Documentation */}
                          <div className="p-3 rounded-xl bg-primary/[0.04] border border-primary/20 space-y-1">
                            <span className="text-xs font-bold text-primary block flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                              توثيق أدلة الإثبات الكافية (Evidence Documentation):
                            </span>
                            <p className="text-xs text-foreground/90 font-medium leading-relaxed">
                              {stepItem.evidenceDocumentation}
                            </p>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Sub-navigation Controls + Interactive Axis Completion Button */}
                    <div className="flex items-center justify-between border-t border-border/70 pt-4 flex-wrap gap-2.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={currentDeepSectionIdx <= 0}
                        onClick={() => setActiveDeepDiveId(deepDiveSections[currentDeepSectionIdx - 1]?.id || "")}
                        className="text-xs font-bold rounded-xl h-10 px-3.5 border-border gap-1.5 cursor-pointer disabled:opacity-40"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>المحور السابق</span>
                      </Button>

                      {/* Axis Position Indicator */}
                      <span className="text-xs font-mono font-bold text-muted-foreground px-3">
                        المحور {currentDeepSectionIdx + 1} من {deepDiveSections.length}
                      </span>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={currentDeepSectionIdx >= deepDiveSections.length - 1}
                        onClick={() => setActiveDeepDiveId(deepDiveSections[currentDeepSectionIdx + 1]?.id || "")}
                        className="text-xs font-bold rounded-xl h-10 px-3.5 border-border gap-1.5 cursor-pointer disabled:opacity-40"
                      >
                        <span>المحور التالي</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Pillar 4: بصمة المستشار وخبرة البراند (The Consultant's Edge) */}
            {consultant?.pillar4_consultantEdge && (
              <div className="space-y-4 pt-3 border-t border-border/70">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-foreground">
                      4. بصمة المستشار وخبرة البراند (The Consultant's Edge)
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      إضاءات استشارية ونمذجة ذهبية مع محاذير وأفخاخ مهنية مستخلصة من واقع الممارسة والخبرة الميدانية المتقدمة
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Pro Tips */}
                  <div className="p-3.5 rounded-2xl bg-primary/[0.03] border border-primary/30 space-y-3.5 shadow-2xs">
                    <div className="flex items-center gap-2 text-primary font-black text-sm">
                      <Lightbulb className="w-4 h-4 text-primary" />
                      <span>الإضاءات والنصائح الذهبية (Pro Tips):</span>
                    </div>
                    <div className="space-y-1">
                      {(consultant.pillar4_consultantEdge.proTips || []).map((tip, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-card border border-border/70 text-xs sm:text-sm">
                          <span className="w-5 h-5 rounded-md bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            ★
                          </span>
                          <p className="text-foreground/90 font-medium leading-relaxed">
                            {tip}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Critical Pitfalls to Avoid */}
                  <div className="p-3.5 rounded-2xl bg-destructive/[0.03] border border-destructive/30 space-y-3.5 shadow-2xs">
                    <div className="flex items-center gap-2 text-destructive font-black text-sm">
                      <AlertTriangle className="w-4 h-4 text-destructive" />
                      <span>المحاذير والأفخاخ المهنية القاتلة (Pitfalls to Avoid):</span>
                    </div>
                    <div className="space-y-1">
                      {(consultant.pillar4_consultantEdge.criticalPitfalls || []).map((pitfall, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-card border border-destructive/20 text-xs sm:text-sm">
                          <span className="w-5 h-5 rounded-md bg-destructive/10 text-destructive font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            ✕
                          </span>
                          <p className="text-foreground/90 font-medium leading-relaxed">
                            {pitfall}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}



            {/* Governance Comparison Table */}
            {stageContent.explanation.comparisonTable && (
              <div className="space-y-3.5 pt-3 border-t border-border/70">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Workflow className="w-5 h-5 text-primary" />
                    <h3 className="text-base sm:text-lg font-black text-foreground">
                      {stageContent.explanation.comparisonTable.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {stageContent.explanation.comparisonTable.description}
                  </p>
                </div>

                <div className="border border-border/80 rounded-2xl overflow-x-auto shadow-2xs">
                  <table className="w-full text-right text-xs sm:text-sm border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-secondary/70 border-b border-border/80 text-foreground font-black">
                        {stageContent.explanation.comparisonTable.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-3 sm:p-3.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {stageContent.explanation.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={cn("hover:bg-secondary/30 transition-colors", rIdx % 2 === 1 && "bg-secondary/15")}>
                          <td className="p-3 sm:p-3.5 font-bold text-primary whitespace-nowrap">
                            {row.role}
                          </td>
                          <td className="p-3 sm:p-3.5 text-foreground/90 font-medium">
                            {row.reportingLine}
                          </td>
                          <td className="p-3 sm:p-3.5 text-foreground/90 font-medium">
                            {row.primaryObjective}
                          </td>
                          <td className="p-3 sm:p-3.5 text-foreground/80 text-xs">
                            {row.operatingScope}
                          </td>
                          <td className="p-3 sm:p-3.5 text-foreground/80 text-xs font-mono">
                            {row.standardsAndGuidance}
                          </td>
                          <td className="p-3 sm:p-3.5 text-foreground/90 font-medium text-xs">
                            {row.keyDeliverable}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Key Principles Checklist */}
            <div className="space-y-3.5 pt-3 border-t border-border/70">
              <span className="text-sm sm:text-base font-black text-foreground block">
                المبادئ والمفاهيم الجوهرية الأربعة الواجب استيعابها:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {stageContent.explanation.keyPrinciples.map((principle, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-card border border-border/80 flex items-start gap-3 shadow-xs">
                    <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs sm:text-sm">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-foreground leading-[1.8]">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* COSO 17 Principles Field Audit Application Section */}
            {stageContent.cosoMapping && (() => {
              const coso = stageContent.cosoMapping as any;
              const principlesList: any[] = coso.principles || coso.relevantPrinciples || [];
              const componentBadgeText = coso.componentCode
                ? `مكوّن: ${coso.component} (${coso.componentCode})`
                : (coso.componentBadge || coso.primaryComponent || "COSO 2013");
              const summaryText = coso.summary || coso.deficiencyEvaluationGuidance || "";

              return (
                <div className="p-5 sm:p-4 rounded-2xl bg-card border-2 border-primary/30 shadow-xs space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border/80 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm sm:text-base font-black text-foreground">
                            مصفوفة التطبيق الميداني لمبادئ كوزو الـ 17 (COSO 17 Principles Field Audit)
                          </h4>
                          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary font-bold text-xs">
                            {componentBadgeText}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          معالجة فجوة التطبيق العملي: كيفية ترجمة مبادئ كوزو النظرية إلى إجراءات فحص واختبار ميدانية واقعية
                        </p>
                      </div>
                    </div>
                  </div>

                  {summaryText && (
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
                      {summaryText}
                    </p>
                  )}

                  {principlesList.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {principlesList.map((pr: any, pIdx: number) => {
                        const appText = pr.fieldApplication || pr.fieldAuditApplication || "";
                        return (
                          <div key={pIdx} className="p-4 rounded-xl bg-secondary/40 border border-border/80 space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black text-foreground flex items-center gap-1.5">
                                <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/30 font-mono font-bold">
                                  المبدأ {pr.principleNumber}
                                </Badge>
                                {pr.principleName}
                              </span>
                            </div>

                            <div className="space-y-2 text-xs">
                              {appText && (
                                <div>
                                  <span className="font-bold text-primary block text-[11px]">التطبيق الميداني في تدقيق المنشأة:</span>
                                  <p className="text-muted-foreground leading-relaxed">{appText}</p>
                                </div>
                              )}

                              {pr.testedDeficiencies && (
                                <div>
                                  <span className="font-bold text-destructive block text-[11px]">مظاهر الخلل والقصور الواجب اختبارها:</span>
                                  <p className="text-muted-foreground leading-relaxed">{pr.testedDeficiencies}</p>
                                </div>
                              )}

                              {pr.verificationTest && (
                                <div className="p-2.5 rounded-lg bg-card border border-border/60">
                                  <span className="font-bold text-foreground block text-[11px]">إجراء التحقق الرقابي المعتمد:</span>
                                  <p className="text-foreground/90 leading-relaxed font-mono text-[11px]">{pr.verificationTest}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Bottom Navigation & Actions Bar */}
            <div className="pt-5 border-t border-border/70 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>أكملت استيعاب الشرح المعرفي؟ انتقل للتطبيق الميداني:</span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <Button
                  onClick={() => setActiveTab("live_tools")}
                  variant="outline"
                  size="default"
                  className="text-sm font-bold border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 rounded-xl gap-2 h-11 px-4 cursor-pointer"
                >
                  <Workflow className="w-4 h-4 text-primary" />
                  <span>بوابة الأدوات الميدانية ({stageContent.linkedLiveTools?.length || 0})</span>
                </Button>

                <Button
                  onClick={() => {
                    if (!progressRecord.explanationRead) {
                      handleToggleRequirement("explanationRead", "قراءة واستيعاب الشرح");
                    }
                    setActiveTab("steps");
                  }}
                  variant="ghost"
                  size="default"
                  className="text-sm font-bold text-primary hover:bg-primary/10 rounded-xl gap-1.5 h-11 px-4 cursor-pointer"
                >
                  <span>الانتقال لخطوات التنفيذ الميدانية</span>
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: خطوات التنفيذ الميدانية (EXECUTION STEPS) */}
      {/* ========================================================================= */}
      {activeTab === "steps" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 rounded-3xl p-4 md:p-5 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-border/70 pb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2.5 text-primary font-black text-base md:text-lg">
                <ListOrdered className="w-5 h-5 text-primary" />
                <span>خارطة طريق وخطوات التنفيذ الميدانية خطوة بخطوة</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="border-border text-xs sm:text-sm font-bold px-3 py-1 text-muted-foreground">
                  {stageContent.executionSteps.length} خطوات إجرائية محددة
                </Badge>
              </div>
            </div>

            <div className="space-y-4 pt-1">
              {(stageContent.executionSteps || []).map((step) => (
                <div
                  key={step.stepNumber}
                  onClick={() => setSelectedStepForDetail(step)}
                  className="p-3.5 md:p-4 rounded-2xl bg-secondary/30 border border-border/80 space-y-3.5 transition-all hover:bg-secondary/50 hover:border-primary/50 shadow-xs hover:shadow-md cursor-pointer group relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-primary text-primary-foreground font-black text-sm flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                        {step.stepNumber}
                      </span>
                      <h3 className="text-sm sm:text-base font-black text-foreground group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary text-xs sm:text-sm font-bold px-3 py-1">
                        مخرج معتمد: {step.deliverable}
                      </Badge>

                      <Button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedStepForDetail(step);
                        }}
                        size="sm"
                        variant="outline"
                        className="text-xs font-bold h-8 px-3 rounded-lg border-primary/30 text-primary bg-primary/5 hover:bg-primary/15 gap-1.5 cursor-pointer"
                        title="عرض الشرح التفصيلي للمتدرب"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>الشرح التفصيلي</span>
                      </Button>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-foreground/90 leading-[1.8] pr-11">
                    {step.action}
                  </p>

                  <div className="flex items-center justify-between gap-3 mr-11 flex-wrap pt-1">
                    <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border/70 text-xs sm:text-sm text-foreground/80 flex items-start gap-2.5 flex-1 leading-[1.75]">
                      <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground font-bold">نصيحة الممارسة الفضلى (Pro Tip):</strong> {step.tip}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-primary font-bold pt-1 mr-11 group-hover:underline">
                    <span className="flex items-center gap-1.5">
                      <span>اضغط لعرض الشرح التفصيلي، المرجعية المعيارية، وقائمة التحقق الميدانية</span>
                    </span>
                    <ArrowLeft className="w-3.5 h-3.5 -translate-x-1 opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-border/70 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>أكملت مراجعة الخطوات الإجرائية؟ انتقل إلى الحالة العملية التطبيقية:</span>
              </div>

              <Button
                onClick={() => {
                  if (!progressRecord.stepsReviewed) {
                    handleToggleRequirement("stepsReviewed", "مراجعة خطوات التنفيذ");
                  }
                  setActiveTab("case_study");
                }}
                variant="ghost"
                size="default"
                className="text-sm font-bold text-primary hover:bg-primary/10 rounded-xl gap-1.5 h-11 px-4 cursor-pointer"
              >
                <span>الانتقال للحالة العملية</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: حالة عملية تطبيقية (CASE STUDY) */}
      {/* ========================================================================= */}
      {activeTab === "case_study" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 rounded-3xl p-4 md:p-5 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-border/70 pb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2.5 text-primary font-black text-base md:text-lg">
                <Briefcase className="w-5 h-5 text-primary" />
                <span>دراسة حالة واقعية من بيئة الأعمال (Real-World Case Study)</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="border-border text-xs sm:text-sm font-bold px-3 py-1 text-muted-foreground">
                  {stageContent.caseStudy.organizationType} • {stageContent.caseStudy.sector}
                </Badge>
              </div>
            </div>

            {/* Scenario Header */}
            <div className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-black text-foreground">
                {stageContent.caseStudy.title}
              </h3>
              <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                {stageContent.caseStudy.scenarioText}
              </p>
            </div>

            {/* Context Data Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(stageContent.caseStudy.contextData || []).map((ctx, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-secondary/50 border border-border/70 text-xs sm:text-sm">
                  <span className="text-xs text-muted-foreground block font-bold mb-0.5">{ctx.label}:</span>
                  <span className="text-foreground font-black text-sm sm:text-base block">{ctx.value}</span>
                </div>
              ))}
            </div>

            {/* Interactive Simulation Bridge to Stage 10 */}
            <div className="p-4 sm:p-3.5 rounded-2xl bg-gradient-to-r from-primary/[0.08] via-card to-secondary border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-warning/40 bg-warning/15 text-warning text-xs font-bold gap-1">
                    <Cpu className="w-3.5 h-3.5" />
                    المحاكاة التفاعلية المباشرة
                  </Badge>
                  <span className="text-xs sm:text-sm font-black text-foreground">
                    تطبيق بيانات الحالة في مختبر المرحلة 10
                  </span>
                </div>
                <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
                  يمكنك تحميل بيانات هذه الحالة العملية مباشرة في أدوات المحاكاة التفاعلية (مبني RCM، حاسبة حجم العينات، محاكي المقابلات الرقابية، مختبر الفحص الجنائي) لتطبيق إجراءات الفحص عليها خطوة بخطوة.
                </p>
              </div>

              <Button
                type="button"
                onClick={() => {
                  toast.success(`جاري نقلك إلى مختبر المحاكاة التفاعلية (المرحلة 10) مع تفعيل دراسات الحالة...`);
                  onNavigateStage(10, "deep_dive");
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm font-bold gap-2 h-10 px-4 rounded-xl cursor-pointer shrink-0 shadow-xs"
              >
                <span>فتح أدوات المحاكاة (المرحلة 10)</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>

            {/* Required Audit Tasks */}
            <div className="p-3.5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-xs">
              <span className="text-sm sm:text-base font-black text-foreground block flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                المطلوب منك كمراجع داخلي مهني (Audit Tasks):
              </span>
              <ul className="space-y-2.5 pr-5 text-sm sm:text-base text-foreground/90 list-disc leading-[1.8]">
                {(stageContent.caseStudy.auditTasks || []).map((task, idx) => (
                  <li key={idx}>
                    {task}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Model Solution Toggle */}
            <div className="pt-2">
              <Button
                onClick={() => {
                  setIsSolutionRevealed(!isSolutionRevealed);
                  if (!progressRecord.caseStudyCompleted) {
                    handleToggleRequirement("caseStudyCompleted", "حل الحالة العملية");
                  }
                }}
                variant="outline"
                className="w-full justify-between h-12 rounded-xl text-sm font-bold border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 px-4"
              >
                <span className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  <span>{isSolutionRevealed ? "إخفاء الحل المهني والتوصيات النموذجية" : "عرض الحل المهني والتوصيات النموذجية للحالة"}</span>
                </span>
                {isSolutionRevealed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </Button>

              {isSolutionRevealed && (
                <div className="mt-3.5 p-3.5 md:p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-4 animate-in fade-in duration-200 text-sm sm:text-base">
                  <div className="space-y-2">
                    <span className="font-bold text-foreground block">النتائج والملاحظات الرقابية الجوهرية:</span>
                    <ul className="space-y-1.5 pr-5 list-disc text-foreground/90 leading-[1.8]">
                      {(stageContent.caseStudy.modelSolution.findings || []).map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-bold text-foreground block">السبب الجذري الكامن (Root Cause):</span>
                    <p className="text-foreground/90 leading-[1.8] pr-2">
                      {stageContent.caseStudy.modelSolution.rootCause}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-bold text-foreground block">خطة العمل التصحيحية المقترحة (Action Plan):</span>
                    <p className="text-foreground/90 leading-[1.8] pr-2">
                      {stageContent.caseStudy.modelSolution.actionPlan}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold text-sm sm:text-base leading-[1.8]">
                    الدرس المستفاد الأهم (Key Takeaway): {stageContent.caseStudy.modelSolution.keyTakeaway}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-border/70 flex items-center justify-between flex-wrap gap-3">
              <Button
                onClick={() => setActiveTab("steps")}
                variant="outline"
                size="default"
                className="text-sm font-bold border-border text-foreground hover:bg-secondary rounded-xl gap-1.5 h-11 px-4 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>الرجوع لخطوات التنفيذ</span>
              </Button>

              <Button
                onClick={() => {
                  if (!progressRecord.caseStudyCompleted) {
                    handleToggleRequirement("caseStudyCompleted", "حل الحالة العملية");
                  }
                  setActiveTab("live_tools");
                }}
                variant="ghost"
                size="default"
                className="text-sm font-bold text-primary hover:bg-primary/10 rounded-xl gap-1.5 h-11 px-4 cursor-pointer"
              >
                <span>الانتقال لأدوات المنصة الميدانية</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: أدوات المنصة الميدانية المرتبطة (LIVE ENTERPRISE TOOLS BRIDGE) */}
      {/* ========================================================================= */}
      {activeTab === "live_tools" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 rounded-3xl p-4 md:p-5 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-b border-border/70 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-inner">
                  <Workflow className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-black text-foreground">
                    بوابة التطبيق الميداني المباشر في المنصة (Live Enterprise Action Bridge)
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/80 mt-0.5">
                    المحطة {stageContent.stageNumber}: الأدوات المؤسسية الحقيقية بالمنصة التي تطبق مخرجات هذه المحطة عملياً
                  </p>
                </div>
              </div>

              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs sm:text-sm font-bold px-3.5 py-1.5 self-start sm:self-auto">
                {stageContent.linkedLiveTools?.length || 0} أدوات مؤسسية متصلة
              </Badge>
            </div>

            {/* Educational Alert */}
            <div className="p-3.5 md:p-4 rounded-2xl bg-secondary/50 border border-border flex items-start gap-3.5">
              <div className="text-xs sm:text-sm space-y-1.5">
                <p className="font-bold text-foreground text-sm sm:text-base">
                  جسر التكامل بين التأصيل النظري والممارسة الميدانية الحقيقية:
                </p>
                <p className="text-foreground/85 leading-[1.8]">
                  تم ربط كل محطة من محطات التعلم بالأدوات والأنظمة الرقمية المقابلة لها في المنصة. يمكنك الانتقال مباشرة لإدخال بياناتك، ممارسة الفحص، إعداد أوراق العمل، أو محاكاة المقابلات ولجان المراجعة الواقعية لربط التعلم بالتطبيق الميداني.
                </p>
              </div>
            </div>

            {/* Grid of Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
              {stageContent.linkedLiveTools && stageContent.linkedLiveTools.length > 0 ? (
                stageContent.linkedLiveTools.map((tool) => {
                  const IconComponent = getToolIcon(tool.iconName);
                  return (
                    <div
                      key={tool.id}
                      className="group p-3.5 md:p-4 rounded-2xl border border-border/80 bg-gradient-to-br from-card to-secondary/30 hover:border-primary/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4 relative overflow-hidden"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="outline" className="border-border text-xs font-bold px-2.5 py-1 text-muted-foreground group-hover:border-primary/40 group-hover:text-primary transition-colors">
                            {tool.badge}
                          </Badge>
                          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-2xs">
                            <IconComponent className="w-5 h-5 text-primary" />
                          </div>
                        </div>

                        <h4 className="text-sm sm:text-base font-black text-foreground group-hover:text-primary transition-colors leading-snug">
                          {tool.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-foreground/80 leading-[1.75]">
                          {tool.description}
                        </p>
                      </div>

                      <Link
                        to={tool.path}
                        className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground text-xs sm:text-sm font-bold transition-all shadow-xs group/btn cursor-pointer min-h-[44px]"
                      >
                        <span className="flex items-center gap-2">
                          <span>فتح الأداة والتطبيق الميداني</span>
                        </span>
                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full p-8 text-center border border-dashed border-border rounded-2xl text-muted-foreground text-sm">
                  لا توجد أدوات ميدانية محددة حالياً لهذه المرحلة.
                </div>
              )}
            </div>

            {/* Navigation Helpers */}
            <div className="pt-5 border-t border-border/70 flex items-center justify-between flex-wrap gap-3">
              <Button
                onClick={() => setActiveTab("case_study")}
                variant="outline"
                size="default"
                className="text-sm font-bold border-border rounded-xl gap-2 h-11 px-4 cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-primary" />
                <span>الرجوع للحالة العملية</span>
              </Button>

              <Button
                onClick={() => setActiveTab("explanation")}
                variant="ghost"
                size="default"
                className="text-sm font-bold text-muted-foreground hover:text-foreground rounded-xl gap-2 h-11 px-4"
              >
                <BookOpen className="w-4 h-4" />
                <span>مراجعة الشرح النظري والتأسيس</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 7: الأدوات التفاعلية والمحتوى الموسع (DEEP DIVE CONTENT) */}
      {/* ========================================================================= */}
      {activeTab === "deep_dive" && renderDeepDiveContent && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="rounded-3xl p-5 md:p-7 shadow-sm transition-all bg-card border border-border/80">
            <div className="flex items-center gap-2.5 font-black text-base md:text-lg border-b border-border/70 pb-3 mb-5 text-primary">
              <Layers className="w-5 h-5 text-primary" />
              <span>المحتوى الموسع والأدوات التفاعلية الميدانية للمرحلة {stageContent.stageNumber}</span>
            </div>

            {renderDeepDiveContent}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. SINGLE PRINT KEY & COMPLETE DOSSIER WHATSAPP ADVISORY (مفتاح واحد وتواصل) */}
      {/* ========================================================================= */}
      <div className="pt-4 border-t border-border/70">
        <div className="rounded-2xl border border-primary/25 bg-gradient-to-r from-card via-card to-primary/[0.04] p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            {/* Stage Title and Summary */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0 shadow-2xs">
                <Printer className="w-5 h-5 text-primary" />
              </div>
              <div className="space-y-0.5 text-right">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold px-2.5 py-0.5 rounded-lg">
                    توثيق المحطة {stageContent.stageNumber}
                  </Badge>
                  <h4 className="text-sm sm:text-base font-black text-foreground">
                    وثائق ومخرجات المرحلة: {stageContent.shortTitle}
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground">
                  تصدير ملفات وأوراق عمل المرحلة بصيغة A4 معتمدة للاحتفاظ المهني المرجعي
                </p>
              </div>
            </div>

            {/* Actions: Toolkit Checkout + Print + Optional Consultation */}
            <div className="flex items-center gap-2.5 flex-wrap self-stretch lg:self-auto justify-end">
              {onOpenToolkit && (
                <Button
                  type="button"
                  onClick={onOpenToolkit}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-600 text-xs sm:text-sm font-black text-white transition-all shadow-xs cursor-pointer hover:-translate-y-0.5"
                  title="شراء وترخيص الحقيبة الكاملة (+1000 ملف) بالدفع الرقمي الفوري"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>ترخيص الحقيبة الكاملة (+1000 ملف)</span>
                </Button>
              )}

              <a
                href="https://wa.me/201208550139?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%B5%D9%88%D9%84%20%D8%B9%D9%84%D9%89%20%D8%AD%D9%82%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl bg-card border border-border/80 hover:bg-secondary/70 text-xs font-bold text-muted-foreground hover:text-foreground transition-all shadow-2xs"
                title="تواصل استشاري مخصص عبر واتساب"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>استشارة مخصصة</span>
              </a>

              {/* Single Print Button */}
              <Button
                type="button"
                onClick={handlePrintFullStageDossier}
                size="default"
                className="text-xs sm:text-sm font-black rounded-xl gap-2 h-10 px-5 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer shadow-xs transition-all hover:-translate-y-0.5"
                title="طباعة وثائق المرحلة بصيغة A4"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة وثائق المرحلة (A4)</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      

      {/* Stage-bound Customer Rating Modal */}
      <CustomerRatingModal
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        initialScope={stageScope}
        initialStageNumber={stageContent.stageNumber}
        onReviewSubmitted={() => {
          setReviewVersion(v => v + 1);
        }}
      />

      {/* ========================================================================= */}
      {/* DETAILED STEP EXPLANATION & PRINT MODAL FOR TRAINEES                      */}
      {/* ========================================================================= */}
      <Dialog
        open={!!selectedStepForDetail}
        onOpenChange={(open) => !open && setSelectedStepForDetail(null)}
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 rounded-3xl border-border shadow-2xl">
          {selectedStepForDetail && (() => {
            const details = getStepDetailedContent(selectedStepForDetail);
            const stepNum = selectedStepForDetail.stepNumber;
            const currentStepIdx = (stageContent.executionSteps || []).findIndex(
              s => s.stepNumber === selectedStepForDetail.stepNumber
            );
            const totalSteps = (stageContent.executionSteps || []).length;

            return (
              <div className="space-y-6 p-6 sm:p-8">
                {/* Modal Header */}
                <DialogHeader className="space-y-3 border-b border-border/70 pb-5 text-right">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <Badge className="bg-primary text-primary-foreground font-black text-xs sm:text-sm px-3 py-1 shadow-2xs">
                        الخطوة {stepNum} من {totalSteps}
                      </Badge>
                      <Badge variant="outline" className="border-border text-xs font-mono text-muted-foreground px-2.5 py-0.5">
                        {stageContent.shortTitle}
                      </Badge>
                    </div>

                    {/* Actions: Copy */}
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        onClick={() => handleCopyText(
                          `الخطوة ${stepNum}: ${selectedStepForDetail.title}\nالمخرج: ${selectedStepForDetail.deliverable}\nالإجراء: ${selectedStepForDetail.action}\nالشرح: ${details.detailedExplanation}\nالمعايير: ${details.standardsReference}`,
                          "شرح الخطوة"
                        )}
                        size="sm"
                        variant="outline"
                        className="font-bold text-xs h-9 px-3 rounded-xl border-border hover:bg-secondary gap-1.5 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>نسخ</span>
                      </Button>
                    </div>
                  </div>

                  <DialogTitle className="text-xl sm:text-2xl font-black text-foreground leading-snug">
                    {selectedStepForDetail.title}
                  </DialogTitle>

                  <DialogDescription className="text-sm text-foreground/80 leading-relaxed font-medium">
                    {selectedStepForDetail.action}
                  </DialogDescription>
                </DialogHeader>

                {/* Target Deliverable Banner */}
                <div className="p-4 rounded-2xl bg-primary/[0.06] border border-primary/25 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0 border border-primary/30 mt-0.5">
                    <CheckSquare className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <strong className="text-primary text-xs sm:text-sm block font-bold">
                      المخرج المهني المعتمد للخطوة (Deliverable):
                    </strong>
                    <span className="text-foreground text-sm font-bold mt-0.5 block">
                      {selectedStepForDetail.deliverable}
                    </span>
                  </div>
                </div>

                {/* 1. Detailed Trainee Field Breakdown */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-primary font-black text-base border-b border-border/60 pb-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span>الشرح التفصيلي والتأصيل المعرفي للمتدرب (Trainee Field Breakdown)</span>
                  </div>
                  <div className="p-4 sm:p-3.5 rounded-2xl bg-secondary/30 border border-border/70 text-sm sm:text-base text-foreground/90 leading-[1.8] whitespace-pre-wrap">
                    {details.detailedExplanation}
                  </div>
                </div>

                {/* 2. Standards & Legal Compliance */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-primary font-black text-base border-b border-border/60 pb-2">
                    <Scale className="w-4 h-4 text-primary" />
                    <span>المرجعية المعيارية والحوكمية والسند النظامي</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-card border border-border/80 text-sm text-foreground/90 leading-relaxed font-mono">
                    {details.standardsReference}
                  </div>
                </div>

                {/* 3. Trainee Field Action Checklist (Interactive) */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between border-b border-border/60 pb-2 flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-primary font-black text-base">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span>قائمة التحقق الميدانية خطوة بخطوة (Trainee Action Checklist)</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      تأشير إنجاز المتطلبات الإجرائية
                    </span>
                  </div>

                  <div className="space-y-2">
                    {details.checklists.map((checkItem, idx) => {
                      const itemKey = `step_${stepNum}_check_${idx}`;
                      const isItemChecked = !!checkedChecklistItems[itemKey];

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => toggleChecklistItem(itemKey)}
                          className={cn(
                            "w-full text-right p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer",
                            isItemChecked
                              ? "bg-success/[0.08] border-success/40 text-foreground"
                              : "bg-secondary/40 border-border/70 text-foreground/90 hover:bg-secondary/70 hover:border-primary/40"
                          )}
                        >
                          <span className={cn(
                            "w-5 h-5 rounded-md flex items-center justify-center shrink-0 border text-xs font-bold mt-0.5 transition-colors",
                            isItemChecked
                              ? "bg-success text-success-foreground border-success"
                              : "border-muted-foreground/40 bg-card text-transparent"
                          )}>
                            ✓
                          </span>
                          <span className={cn("leading-relaxed", isItemChecked && "line-through opacity-80")}>
                            {checkItem}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Practical Guidance & Pro Tip Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 sm:p-3.5 rounded-2xl bg-card border border-border/80 space-y-2">
                    <span className="text-xs sm:text-sm font-bold text-foreground block flex items-center gap-1.5">
                      التوجيه الميداني والتطبيق العملي:
                    </span>
                    <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                      {details.practicalGuidance}
                    </p>
                  </div>

                  <div className="p-4 sm:p-3.5 rounded-2xl bg-warning/[0.06] border border-warning/25 space-y-2 text-foreground">
                    <span className="text-xs sm:text-sm font-bold text-warning block flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-warning" />
                      نصيحة الممارسة الفضلى (Pro Tip):
                    </span>
                    <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                      {selectedStepForDetail.tip}
                    </p>
                  </div>
                </div>

                {/* 5. Common Pitfalls to Avoid */}
                {details.commonPitfalls && details.commonPitfalls.length > 0 && (
                  <div className="p-4 sm:p-3.5 rounded-2xl bg-destructive/[0.04] border border-destructive/20 space-y-2.5">
                    <span className="text-xs sm:text-sm font-bold text-destructive block flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-destructive" />
                      محاذير وأخطاء شائعة يجب تجنبها في هذه الخطوة:
                    </span>
                    <ul className="space-y-1.5 pr-4 list-disc text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      {details.commonPitfalls.map((pitfall, pIdx) => (
                        <li key={pIdx}>{pitfall}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Modal Footer Controls */}
                <div className="flex items-center justify-between border-t border-border/70 pt-5 flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    {currentStepIdx > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedStepForDetail(stageContent.executionSteps[currentStepIdx - 1])}
                        className="text-xs font-bold rounded-xl h-10 px-3.5 border-border gap-1.5 cursor-pointer"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>الخطوة السابقة ({stageContent.executionSteps[currentStepIdx - 1]?.stepNumber || currentStepIdx})</span>
                      </Button>
                    )}

                    {currentStepIdx >= 0 && currentStepIdx < totalSteps - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedStepForDetail(stageContent.executionSteps[currentStepIdx + 1])}
                        className="text-xs font-bold rounded-xl h-10 px-3.5 border-border gap-1.5 cursor-pointer"
                      >
                        <span>الخطوة التالية ({stageContent.executionSteps[currentStepIdx + 1]?.stepNumber || currentStepIdx + 2})</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      onClick={() => {
                        setSelectedStepForDetail(null);
                        toast.success(`تم استيعاب الخطوة ${stepNum}: ${selectedStepForDetail.title} ✓`);
                      }}
                      className="text-xs font-bold rounded-xl h-10 px-4 bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>إغلاق وحفظ التقدم</span>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })()}
        </DialogContent>
            </Dialog>

      {/* ========================================================================= */}
      {/* 5. THE TWO DEDICATED OPTIONAL PATH SWITCHES (المستوى المتقدم + الاختبار)   */}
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
                المحاور الإثرائية المتخصصة والتطبيقات القيادية للمحترفين ⚡
              </span>
            </div>
            <Button
              type="button"
              onClick={() => setIsAdvancedExpanded(false)}
              size="sm"
              className="bg-card text-primary border border-primary/30 hover:bg-primary/10 font-bold text-xs rounded-xl px-4 h-8 gap-2 shadow-2xs cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(ADVANCED_CAPSTONE_STAGES_TRACKS[stageContent.stageNumber] || ADVANCED_CAPSTONE_STAGES_TRACKS[15]).map((track) => (
              <div
                key={track.id}
                className="rounded-2xl border border-primary/25 bg-card/90 p-5 space-y-3 hover:border-primary/50 transition-all shadow-2xs hover:shadow-xs group"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="text-[11px] font-bold border-primary/30 bg-primary/10 text-primary">
                    {track.badge}
                  </Badge>
                  <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  </div>
                </div>

                <h3 className="text-sm font-black text-foreground">
                  {track.title}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {track.summary}
                </p>

                <div className="space-y-1.5 pt-1 border-t border-border/60">
                  <span className="text-[11px] font-bold text-foreground block">محاور التطبيق القيادي:</span>
                  {track.coreConcepts.map((concept, cIdx) => (
                    <div key={cIdx} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{concept}</span>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/15 flex items-center justify-between text-xs font-bold text-primary">
                  <span className="text-[11px] text-muted-foreground">المخرج العملي:</span>
                  <span className="text-[11px] font-mono text-primary font-bold">{track.deliverable}</span>
                </div>
              </div>
            ))}
          </div>

          
        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={stageContent.stageNumber}
          stageTitle={stageContent.title}
          defaultExpanded={true}
          hideHeader={true}
          className="mt-2"
          onClose={() => setIsQuizExpanded(false)}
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
