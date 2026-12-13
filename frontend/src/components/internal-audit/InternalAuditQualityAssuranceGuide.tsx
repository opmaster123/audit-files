// src/components/internal-audit/InternalAuditQualityAssuranceGuide.tsx
// Comprehensive Pedagogical Guide for Step 7: Quality Assurance & Professional Accreditation
// (تقييم الجودة والاعتماد المهني: برنامج ضمان وتحسين الجودة، التقييم الداخلي، الاستعداد للتقييم الخارجي، وخطة التحسين)
// Fully aligned with IIA Global Internal Audit Standards (GIAS 2024 - Domain 4: Managing the Internal Audit Function,
// Principle 12: Enhance Quality, Standards 12.1 Internal Assessment, 12.2 Performance Measurement, 12.3 External Assessment),
// and Corporate Governance & ISO 19011 Frameworks.

import React, { useState, useMemo } from "react";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  TrendingUp,
  FileText,
  Layers,
  BrainCircuit,
  AlertTriangle,
  Lightbulb,
  Copy,
  ArrowLeft,
  Target,
  Users,
  CheckSquare,
  ClipboardList,
  Calendar,
  Building2,
  BarChart3,
  Star,
  Check,
  RotateCcw,
  Scale
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// TYPES & DATA DEFINITIONS
// ---------------------------------------------------------------------------

export interface QualityAssuranceAxis {
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: React.ElementType;
  coreConcept: string;
  whyItMatters: string;
  practicalSteps: string[];
  mandatoryRequirements: string[];
  deliverable: string;
  iiaStandardRef: string;
  goldenRule: string;
}

export const QAIP_AXES: QualityAssuranceAxis[] = [
  {
    number: 1,
    title: "تصميم وتفعيل برنامج ضمان وتحسين الجودة (QAIP Architecture & KPIs)",
    shortTitle: "هيكل برنامج QAIP ومؤشرات الأداء",
    subtitle: "بناء إطار الجودة المتكامل ومؤشرات الأداء المتوازنة (KPIs) ومواءمته مع أهداف المنشأة",
    icon: ShieldCheck,
    coreConcept: "برنامج ضمان وتحسين الجودة (QAIP) هو المنظومة المؤسسية الشاملة التي تضمن التزام إدارة المراجعة بالمعايير العالمية GIAS 2024، مدونة السلوك، وميثاق المراجعة، وتقيس كفاءة وفاعلية العمليات الرقابية وقيمتها المضافة.",
    whyItMatters: "المراجعة الداخلية لا يمكن أن تراقب الآخرين وتطالبهم بالجودة دون أن تُخضع نفسها لأعلى معايير الحوكمة والتدقيق الذاتي؛ وغياب برنامج الجودة يسقط مصداقية الإدارة أمام المجلس ولجنة المراجعة.",
    practicalSteps: [
      "صياغة وثيقة سياسة وإجراءات برنامج QAIP واعتمادها رسمياً من لجنة المراجعة.",
      "تحديد بطاقة الأداء المتوازنة (Balanced Scorecard) بمؤشرات كمية ونوعية ملزمة.",
      "توزيع مسؤوليات الجودة بين مدراء المهام ومسؤول توكيد الجودة المعين بالإدارة.",
      "دمج بوابات الجودة الإلزامية في نظام إدارة المراجعة الآلي (Audit Management System)."
    ],
    mandatoryRequirements: [
      "إلزامية تغطية برنامج الجودة لكافة جوانب نشاط المراجعة الداخلية دون أي استثناء (معيار GIAS 12.1).",
      "إشراف رئيس المراجعة التنفيذي (CAE) المباشر على تصميم وتنفيذ البرنامج.",
      "إبلاغ لجنة المراجعة دورياً بنتائج ومؤشرات أداء البرنامج."
    ],
    deliverable: "وثيقة إطار برنامج ضمان وتحسين الجودة المعتمدة (QAIP Charter & Framework)",
    iiaStandardRef: "Domain 4: Principle 12 & Standard 12.1 (Internal Quality Assessment)",
    goldenRule: "الجودة في المراجعة الداخلية ليست تفتيشاً لاحقاً، بل ثقافة مهنية مدمجة في كل خطوة فحص."
  },
  {
    number: 2,
    title: "التقييمات الداخلية المستمرة والدورية (Ongoing Monitoring & Periodic Self-Assessment)",
    shortTitle: "التقييمات الداخلية المستمرة والسنوية",
    subtitle: "المراقبة الإشرافية المستمرة على أوراق العمل والتقييم الذاتي السنوي للمجالات الخمسة",
    icon: CheckCircle2,
    coreConcept: "التقييم الداخلي يتكون من شقين متكاملين: مراقبة مستمرة في كل مهمة (إشراف، مراجعة أوراق عمل، استبيان رضا الإدارات)، وتقييم دوري سنوي شامل لمطابقة الممارسات مع كافة معايير GIAS الـ 15 ومبادئ الحوكمة.",
    whyItMatters: "تدارك الأخطاء الرقابية فور وقوعها يمنع صدور تقارير معيبة، والتقييم السنوي يكشف الفجوات قبل وصول المقيّم الخارجي، مما يحمي سمعة الإدارة واستقلاليتها.",
    practicalSteps: [
      "تطبيق قائمة التحقق الإشرافية الإلزامية قبل قفل أوراق العمل واعتماد المسودات.",
      "توزيع استبيانات قياس رضا العميل الرقابي (Auditee Satisfaction) عقب كل مهمة وتحليل النتائج.",
      "إجراء التقييم الذاتي السنوي (Annual Self-Assessment) الشامل لكافة معايير 2024.",
      "توثيق ملف أدلة التوافق (Conformance Evidence Dossier) كمرجع دائم للتحقق."
    ],
    mandatoryRequirements: [
      "استقلالية القائم بالتقييم الدوري الداخلي عن المهمات التي يفحصها (معيار GIAS 12.1).",
      "توثيق نتائج المراقبة الإشرافية في أوراق العمل بتوقيعات رقمية مؤرخة ومؤمنة.",
      "الاحتفاظ بسجلات التقييم الداخلي لمدة لا تقل عن 5 سنوات لتقديمها للمراجع الخارجي."
    ],
    deliverable: "سجل المراقبة المستمرة وتقرير التقييم الذاتي السنوي (Annual Self-Assessment Report)",
    iiaStandardRef: "Domain 4: Standard 12.1 (Internal Assessment - Ongoing & Periodic)",
    goldenRule: "من يقوّم نفسه باستمرار بموضوعية وتجرد، لا يخشى فحص أي مقيّم خارجي مهما بلغت دقته."
  },
  {
    number: 3,
    title: "الاستعداد للتقييم الخارجي والاعتماد المهني (EQA Readiness & Accreditation)",
    shortTitle: "الاستعداد للتقييم الخارجي والاعتماد",
    subtitle: "استيفاء متطلبات الفحص الخارجي كل 5 سنوات واستحقاق شارة التوافق المهني (GC)",
    icon: Award,
    coreConcept: "التقييم الخارجي (External Quality Assessment - EQA) هو فحص مستقل وإلزامي يجريه مقيّم مؤهل ومستقل كل 5 سنوات على الأقل لتقييم مدى توافق الإدارة مع المعايير الدولية، وتتويج المنشأة برأي التوافق العام (Generally Conforms).",
    whyItMatters: "الحصول على تصنيف التوافق العام (GC) يمنح الإدارة الحق الحصري في استخدام الشارة المهنية العالمية 'Conforms with GIAS'، ويعزز ثقة مجلس الإدارة، لجان التدقيق، الجهات الرقابية والمستثمرين.",
    practicalSteps: [
      "إعداد ملف الجاهزية للتقييم الخارجي (EQA Readiness Pack) وتحديث كافة السياسات والمواثيق.",
      "اختيار فريق التقييم الخارجي المؤهل واعتماد استقلاليته وخلوه من تضارب المصالح من لجنة المراجعة.",
      "تيسير المقابلات الميدانية للمقيّم الخارجي مع رئيس لجنة المراجعة والرئيس التنفيذي ومديري القطاعات.",
      "استلام ومناقشة مسودة تقرير التقييم الخارجي واستعراض التصنيف النهائي والتوصيات."
    ],
    mandatoryRequirements: [
      "إجراء التقييم الخارجي مرة واحدة على الأقل كل 5 سنوات كحد أقصى وفق المعيار 12.3.",
      "حظر استخدام عبارة 'مطابق للمعايير الدولية' في حال الحصول على تصنيف غير متوافق (DNC).",
      "رفع التقرير النهائي للتقييم الخارجي مباشرة إلى لجنة المراجعة ومجلس الإدارة بكامل استقلالية."
    ],
    deliverable: "ملف الجاهزية للتقييم الخارجي وتقرير الاعتماد المستقل (EQA Readiness Dossier)",
    iiaStandardRef: "Domain 4: Standard 12.3 (External Quality Assessment)",
    goldenRule: "شهادة التوافق العام ليست مجرد وسام شرف، بل صك ثقة يثبت للمجلس أن الخط الثالث (المراجعة الداخلية) محصن تماماً."
  },
  {
    number: 4,
    title: "خطة التحسين المستمر والتقرير السنوي للجنة المراجعة (Remediation & Board QAIP Report)",
    shortTitle: "خطة التحسين وتقرير لجنة المراجعة",
    subtitle: "معالجة فجوات الجودة، خطة تطوير إدارة المراجعة، ورفع التقرير السنوي للمجلس",
    icon: TrendingUp,
    coreConcept: "خطة التحسين المستمر هي خارطة الطريق التصحيحية التي تترجم نتائج التقييمين الداخلي والخارجي إلى مبادرات تطويرية ملموسة (تدريب الكوادر، أتمتة الفحص، تحديث الميثاق)، ورفع تقرير الجودة السنوي للجنة المراجعة.",
    whyItMatters: "التقييم دون خطة تحسين ومتابعة تنفيذية يصبح جهداً ضائعاً؛ والمجلس يحتاج إلى الاطمئنان بأن إدارة المراجعة تطور أدواتها الرقمية وكفاءاتها لمواكبة المخاطر السيبرانية والتشغيلية المتسارعة.",
    practicalSteps: [
      "بناء مصفوفة معالجة فجوات الجودة (Remediation Action Plan) بمالك محدد وتواريخ إلزامية.",
      "وضع خطة تدريب وتطوير كفاءات كادر المراجعة وتشجيع الفريق على حيازة الشهادات المهنية (CIA, CRMA, CISA).",
      "تحديث أدوات التدقيق الرقمي ومختبرات تحليل البيانات الضخمة ونظم المراجعة المستمرة.",
      "إعداد وتقديم التقرير السنوي الشامل لبرنامج الجودة لأعضاء لجنة المراجعة ومجلس الإدارة."
    ],
    mandatoryRequirements: [
      "عرض تقرير سنوي موثق لبرنامج QAIP على لجنة المراجعة يتضمن نسب التوافق ومخرجات التحسين.",
      "الإفصاح للجنة المراجعة عن أي حالات عدم توافق جوهرية تؤثر على نطاق أو جودة المراجعة.",
      "متابعة دورية لتنفيذ توصيات المقيّم الخارجي وإغلاقها قبل التقييم الخماسي التالي."
    ],
    deliverable: "خطة التحسين المستمر والتقرير السنوي المعتمد للجنة المراجعة (Annual QAIP Board Report)",
    iiaStandardRef: "Domain 3: Standard 11.3 & Domain 4: Standard 12.1/12.3",
    goldenRule: "التميز الرقابي مسار لا يتوقف؛ وكل فجوة تكتشفها الإدارة بنفسها هي فرصة لترسيخ ريادتها."
  }
];

// EQA Conformance Classification Data
export type EqaConformanceRating = "GC" | "PC" | "DNC";

export interface EqaRatingDetail {
  id: EqaConformanceRating;
  titleAr: string;
  badgeClass: string;
  description: string;
  statementUse: string;
  actionRequired: string;
}

export const EQA_RATINGS_DATA: Record<EqaConformanceRating, EqaRatingDetail> = {
  GC: {
    id: "GC",
    titleAr: "التوافق العام (Generally Conforms - GC)",
    badgeClass: "bg-success/10 text-success border-success/30",
    description: "أعلى تصنيف مهني؛ يعني أن الهيكل والسياسات والعمليات الرقابية لإدارة المراجعة تتطابق جوهرياً مع كافة معايير GIAS 2024 ومدونة الأخلاقيات وميثاق المراجعة.",
    statementUse: "يحق للإدارة رسمياً استخدام عبارة: 'أُنجز هذا التقرير وفقاً للمعايير العالمية للمراجعة الداخلية (IIA GIAS)'.",
    actionRequired: "الاستمرار في خطة التحسين المستمر للحفاظ على التصنيف وتطوير الكفاءات الرقمية."
  },
  PC: {
    id: "PC",
    titleAr: "التوافق الجزئي (Partially Conforms - PC)",
    badgeClass: "bg-warning/10 text-warning border-warning/30",
    description: "تلتزم الإدارة بمعظم المعايير إلا أن هناك أوجه قصور جوهرية في بعض المجالات (مثل نقص توكيد الجودة، ضعف الفصل بين المهام، أو غياب التقييم المستمر).",
    statementUse: "لا يحق للإدارة استخدام عبارة المطابقة التامة للمعايير إلا مع الإفصاح الصريح عن مجالات عدم التوافق.",
    actionRequired: "إعداد خطة تصحيحية عاجلة ملزمة لمعالجة الفجوات خلال فترة لا تتجاوز 6 إلى 12 شهراً."
  },
  DNC: {
    id: "DNC",
    titleAr: "عدم التوافق (Does Not Conform - DNC)",
    badgeClass: "bg-destructive/10 text-destructive border-destructive/30",
    description: "إخفاق جوهري في الامتثال للمبادئ الأساسية والمعايير، أو وجود قيود تامة على الاستقلالية والموضوعية تنزع عن الوظيفة شرعيتها المهنية المعتمدة.",
    statementUse: "يحظر تماماً استخدام أي إشارة أو شارة تفيد بالمطابقة مع معايير معهد المراجعين الداخليين IIA.",
    actionRequired: "تدخل فوري من مجلس الإدارة ولجنة المراجعة لإعادة هيكلة الإدارة وميثاقها وسلطاتها بالكامل."
  }
};

// ---------------------------------------------------------------------------
// COMPONENT PROPS
// ---------------------------------------------------------------------------

export interface InternalAuditQualityAssuranceGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (level: number) => void;
}

export default function InternalAuditQualityAssuranceGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditQualityAssuranceGuideProps) {
  // Navigation tabs for Step 7
  const validSubTabs = [
    { id: "qaip_framework", label: "1. إطار برنامج QAIP ومؤشرات الأداء", icon: ShieldCheck },
    { id: "internal_assessment", label: "2. التقييم الداخلي المستمر والسنوي", icon: CheckCircle2 },
    { id: "external_assessment", label: "3. الاستعداد للتقييم الخارجي (EQA)", icon: Award },
    { id: "improvement_plan", label: "4. خطة التحسين وتقرير لجنة المراجعة", icon: TrendingUp },
    { id: "axes", label: "5. المحاور التخصصية الأربعة (+200 XP)", icon: Layers }
  ];

  // Active Sub-Tab
  const currentTab = useMemo(() => {
    return validSubTabs.some(t => t.id === activeSubNode) ? activeSubNode : "qaip_framework";
  }, [activeSubNode]);

  // Selected Axis within Axes tab (1 to 4)
  const [selectedAxisNum, setSelectedAxisNum] = useState<number>(1);
  const currentAxis = useMemo(() => {
    return QAIP_AXES.find(a => a.number === selectedAxisNum) || QAIP_AXES[0];
  }, [selectedAxisNum]);

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 1: QAIP BALANCED SCORECARD & KPIS STATE
  // -------------------------------------------------------------------------
  const [kpiPlanDelivery, setKpiPlanDelivery] = useState<number>(94);
  const [kpiClientSatisfaction, setKpiClientSatisfaction] = useState<number>(91);
  const [kpiReportDays, setKpiReportDays] = useState<number>(13);
  const [kpiCpeHours, setKpiCpeHours] = useState<number>(44);
  const [kpiStaffCertRatio, setKpiStaffCertRatio] = useState<number>(75);

  const overallQualityHealth = useMemo(() => {
    const score =
      (Math.min(100, kpiPlanDelivery) * 0.25) +
      (Math.min(100, kpiClientSatisfaction) * 0.25) +
      (Math.max(0, 100 - (kpiReportDays - 10) * 5) * 0.2) +
      (Math.min(100, (kpiCpeHours / 40) * 100) * 0.15) +
      (Math.min(100, kpiStaffCertRatio) * 0.15);
    return Math.round(score);
  }, [kpiPlanDelivery, kpiClientSatisfaction, kpiReportDays, kpiCpeHours, kpiStaffCertRatio]);

  const handleCopyQaipFramework = () => {
    const text = `=====================================================
إطار برنامج ضمان وتحسين الجودة (QAIP Governance Charter)
=====================================================
المنشأة: شركة المنظومة الرقابية المتكاملة | إدارة المراجعة الداخلية
المرجع المعياري: IIA GIAS 2024 - Domain 4: Managing the Internal Audit Function
المبدأ 12: تعزيز الجودة والمعايير 12.1، 12.2، 12.3

1. بطاقة الأداء المتوازنة لمؤشرات الجودة الرقابية (IA Balanced Scorecard):
- نسبة إنجاز الخطة السنوية المبنية على المخاطر: ${kpiPlanDelivery}% (المستهدف: >= 90%)
- مؤشر رضا أصحاب المصلحة والإدارات الخاضعة للفحص: ${kpiClientSatisfaction}% (المستهدف: >= 85%)
- متوسط زمن إصدار التقرير النهائي: ${kpiReportDays} يوم عمل (المستهدف: <= 15 يوماً)
- متوسط ساعات التدريب المتخصص لكادر المراجعة: ${kpiCpeHours} ساعة/سنة (المستهدف: 40 ساعة)
- نسبة الكادر الحاصل على شهادات مهنية دولية (CIA/CISA): ${kpiStaffCertRatio}% (المستهدف: >= 70%)
- مؤشر صحة الجودة الكلي للإدارة: ${overallQualityHealth}% (حالة ممتازة ومطابقة للمعايير)

2. مكونات برنامج الجودة الثلاثة:
- المراقبة الإشرافية المستمرة (Ongoing Supervision) في كل مهمة ميدانية.
- التقييم الذاتي السنوي الدوري (Annual Periodic Self-Assessment).
- التقييم الخارجي المستقل (EQA) مرة كل 5 سنوات بواسطة جهة مهنية معتمدة ومستقلة.

3. الاعتماد:
رئيس المراجعة التنفيذي (CAE) • رئيس لجنة المراجعة
=====================================================`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ وثيقة إطار برنامج QAIP وبطاقة الأداء بنجاح ✓");
  };

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 2: AUDITEE SATISFACTION SURVEY SIMULATOR
  // -------------------------------------------------------------------------
  const [surveyProfessionalism, setSurveyProfessionalism] = useState<number>(5);
  const [surveyValueAdded, setSurveyValueAdded] = useState<number>(5);
  const [surveyCommunication, setSurveyCommunication] = useState<number>(4);
  const [surveyObjectivity, setSurveyObjectivity] = useState<number>(5);
  const [surveyNotes, setSurveyNotes] = useState(
    "فريق المراجعة تميز بالاحترافية العالية وفهم طبيعة العمل، وقدم توصيات عملية ساعدتنا في أتمتة المطابقات دون تعطيل التشغيل."
  );

  const averageSurveyScore = useMemo(() => {
    return Math.round(((surveyProfessionalism + surveyValueAdded + surveyCommunication + surveyObjectivity) / 4) * 20);
  }, [surveyProfessionalism, surveyValueAdded, surveyCommunication, surveyObjectivity]);

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 3: EQA READINESS CHECKLIST STATE
  // -------------------------------------------------------------------------
  const [eqaChecklist, setEqaChecklist] = useState<Record<string, boolean>>({
    charter_updated: true,
    independence_confirmed: true,
    workpaper_standardized: true,
    annual_plan_approved: true,
    internal_review_documented: true,
    remediation_active: false
  });

  const [selectedEqaScenario, setSelectedEqaScenario] = useState<EqaConformanceRating>("GC");

  const toggleEqaCheck = (key: string) => {
    setEqaChecklist(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      const completedCount = Object.values(updated).filter(Boolean).length;
      if (completedCount === 6) {
        toast.success("تهانينا! استوفيت 100% من جاهزية التقييم الخارجي المستقل (EQA) 🏆");
      }
      return updated;
    });
  };

  const eqaReadinessScore = useMemo(() => {
    const done = Object.values(eqaChecklist).filter(Boolean).length;
    return Math.round((done / 6) * 100);
  }, [eqaChecklist]);

  const handleCopyEqaReadinessDossier = () => {
    const text = `=====================================================
ملف الجاهزية للتقييم الخارجي المستقل (EQA Readiness Dossier)
=====================================================
المرجع المعياري: IIA GIAS 2024 - Standard 12.3 (External Quality Assessment)
الهدف: التحقق من استيفاء متطلبات الفحص الخارجي لنيل تصنيف التوافق العام (GC)

1. قائمة التحقق الاستباقية للجاهزية (نسبة الجاهزية: ${eqaReadinessScore}%):
- ميثاق المراجعة محدث ومعتمد من المجلس وفق معايير 2024: ${eqaChecklist.charter_updated ? "نعم ✓" : "قيد الاستكمال ✗"}
- إقرار استقلالية الوظيفة والتبعية المزدوجة موثق رسمياً: ${eqaChecklist.independence_confirmed ? "نعم ✓" : "قيد الاستكمال ✗"}
- أوراق العمل مفهرسة وتخضع للرقابة والإشراف الإلكتروني: ${eqaChecklist.workpaper_standardized ? "نعم ✓" : "قيد الاستكمال ✗"}
- الخطة السنوية مبنية على تقييم مخاطر موثق ومعتمدة من اللجنة: ${eqaChecklist.annual_plan_approved ? "نعم ✓" : "قيد الاستكمال ✗"}
- التقييم الدوري الداخلي السنوي منجز وموثق بملف الأدلة: ${eqaChecklist.internal_review_documented ? "نعم ✓" : "قيد الاستكمال ✗"}
- خطة معالجة الملاحظات السابقة مفعلة ومقيدة بالسجل المركزي: ${eqaChecklist.remediation_active ? "نعم ✓" : "قيد الاستكمال ✗"}

2. التصنيف المهني المستهدف: التوافق العام (Generally Conforms - GC)
3. الشارة المهنية المستحقة: Conforms with the Global Internal Audit Standards
=====================================================`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ ملف جاهزية التقييم الخارجي EQA بنجاح ✓");
  };

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 4: ANNUAL QAIP BOARD REPORT SIMULATOR
  // -------------------------------------------------------------------------
  const [qaipReportExecutiveSummary, setQaipReportExecutiveSummary] = useState(
    "يسر إدارة المراجعة الداخلية أن ترفع إلى لجنة المراجعة الموقرة تقرير برنامج ضمان وتحسين الجودة (QAIP) لعام 2026 وفقاً للمعيار الدولي GIAS 12.1 ولائحة حوكمة الشركات.\n\nأظهرت نتائج المراقبة الإشرافية المستمرة والتقييم الذاتي السنوي أن ممارسات الإدارة تتطابق بشكل عام (Generally Conforms) مع المعايير الدولية ومدونة السلوك الأخلاقي بنسبة إنجاز بلغت 94%، مع إحراز تقدم ملموس في أتمتة أوراق العمل وبرامج التطوير المهني المستمر لكادر الإدارة."
  );

  const handleCopyBoardQaipReport = () => {
    const text = `=====================================================
التقرير السنوي لبرنامج ضمان وتحسين الجودة (Annual QAIP Board Report)
=====================================================
مرفوع إلى: لجنة المراجعة المنبثقة عن مجلس الإدارة
مقدم من: رئيس المراجعة التنفيذي (Chief Audit Executive - CAE)
الفترة: العام المالي 2026 | المرجع: IA-QAIP-ANNUAL-2026-01

1. الملخص التنفيذي ومستوى التوافق المهني:
${qaipReportExecutiveSummary}

2. نتائج قياس مؤشرات الأداء الرقابي (Balanced Scorecard):
- التوافق المعياري العام: 94% (Generally Conforms)
- إنجاز الخطة السنوية: ${kpiPlanDelivery}%
- رضا العملاء الرقابيين: ${kpiClientSatisfaction}%
- التزام الكادر بساعات التدريب الرقابي المتخصص: ${kpiCpeHours} ساعة/مراجع
- نسبة حاملي الشهادات المهنية (CIA/CRMA/CISA): ${kpiStaffCertRatio}%

3. خطة التحسين والتطوير المستمر للعام القادم:
- استكمال الاستعداد النهائي للتقييم الخارجي الخماسي (EQA).
- إطلاق مختبر تدقيق الذكاء الاصطناعي وتحليل البيانات الفورية.
- دعم حصول 2 من مراجعي الفريق على شهادة CIA المعتمدة.

4. إقرار رئيس المراجعة:
يؤكد رئيس المراجعة التنفيذي أن نشاط المراجعة الداخلية يعمل باستقلالية تامة وبما يتوافق مع ميثاق المراجعة والمعايير الدولية.
=====================================================`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ التقرير السنوي لبرنامج QAIP بنجاح ✓");
  };

  return (
    <div className="space-y-6 font-sans text-right animate-in fade-in duration-300" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. COCKPIT HEADER WITH GIAS 2024 QAIP & ACCREDITATION METRICS */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-card via-card/95 to-success/5 border border-border p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-success text-success-foreground font-black text-xs px-3 py-1">
                المرحلة 14 من مسار التعلم الرقابي
              </Badge>
              <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>المعايير الدولية: GIAS 12.1, 12.2, 12.3 & ISO 19011</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono font-bold text-muted-foreground">
                المجال الرابع: إدارة وظيفة المراجعة الداخلية (المبدأ 12: تعزيز الجودة)
              </Badge>
            </div>

            <h1 className="text-xl md:text-2xl font-black text-foreground flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-success/10 text-success border border-success/20">
                <Award className="w-6 h-6" />
              </span>
              <span>الخطوة رقم 07 — تقييم الجودة والاعتماد المهني</span>
            </h1>

            <p className="text-xs md:text-sm text-muted-foreground max-w-3xl leading-relaxed">
              <strong>برنامج ضمان وتحسين الجودة (QAIP)، التقييم الداخلي المستمر، الاستعداد للتقييم الخارجي (EQA)، وخطة التحسين.</strong>{" "}
              إتقان صمام الأمان المهني لوظيفة المراجعة الداخلية: المراقبة الإشرافية المستمرة، التقييم الذاتي السنوي للمجالات الخمسة لمعايير GIAS 2024، قياس رضا أصحاب المصلحة، استحقاق شارة التوافق المهني العام (Generally Conforms)، ورفع تقرير الجودة السنوي للمجلس.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="p-3 rounded-xl bg-card border border-success/30 bg-success/5 text-center min-w-[130px] shadow-2xs">
              <span className="text-[10px] text-muted-foreground block font-bold">نقاط الخبرة للمستوى:</span>
              <span className="text-xl font-black font-mono text-success">+200 XP</span>
              <span className="text-[10px] text-success font-bold block mt-0.5">4 محاور معتمدة</span>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Navigation for Level 7 */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-2 border-t border-border">
          {validSubTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <Button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubNode(tab.id)}
                variant={isActive ? "default" : "outline"}
                size="sm"
                className={cn(
                  "rounded-xl text-xs font-bold gap-1.5 h-9 shrink-0 cursor-pointer transition-all",
                  isActive
                    ? "bg-success text-success-foreground shadow-xs font-black ring-2 ring-success/30"
                    : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: QAIP FRAMEWORK & BALANCED SCORECARD */}
      {/* ========================================================================= */}
      {currentTab === "qaip_framework" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Quality Health Cockpit */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3.5 rounded-xl bg-card border border-success/30 bg-success/5 text-center shadow-xs">
              <span className="text-[10px] text-success font-bold block">مؤشر صحة الجودة العام:</span>
              <span className="text-2xl font-black font-mono text-success">{overallQualityHealth}%</span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">تصنيف ممتاز (GC)</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">إنجاز الخطة السنوية:</span>
              <span className="text-xl font-black font-mono text-foreground">{kpiPlanDelivery}%</span>
              <span className="text-[10px] text-success block font-bold mt-0.5">المستهدف: &gt;= 90%</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">رضا أصحاب المصلحة:</span>
              <span className="text-xl font-black font-mono text-foreground">{kpiClientSatisfaction}%</span>
              <span className="text-[10px] text-success block font-bold mt-0.5">المستهدف: &gt;= 85%</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">زمن إصدار التقرير:</span>
              <span className="text-xl font-black font-mono text-foreground">{kpiReportDays} يوم</span>
              <span className="text-[10px] text-info block font-bold mt-0.5">المستهدف: &lt;= 15 يوم</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">ساعات تدريب الكادر:</span>
              <span className="text-xl font-black font-mono text-foreground">{kpiCpeHours} س/سنة</span>
              <span className="text-[10px] text-success block font-bold mt-0.5">المستهدف: 40 ساعة</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">الكادر المعتمد مهنياً:</span>
              <span className="text-xl font-black font-mono text-foreground">{kpiStaffCertRatio}%</span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">CIA / CISA / SOCPA</span>
            </div>
          </div>

          {/* Interactive Balanced Scorecard Controls */}
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold">
                    معيار GIAS 12.2
                  </Badge>
                  <CardTitle className="text-base font-black text-foreground">
                    بطاقة الأداء المتوازنة ومحاكي مؤشرات الجودة (QAIP Balanced Scorecard)
                  </CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  حرك المؤشرات التفاعلية أدناه لاختبار تأثير كفاءة العمليات ورضا العملاء على تقييم جودة الإدارة
                </CardDescription>
              </div>

              <Button
                type="button"
                onClick={handleCopyQaipFramework}
                size="sm"
                className="bg-success text-success-foreground hover:bg-success/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ إطار برنامج QAIP وبطاقة الأداء</span>
              </Button>
            </div>

            {/* Sliders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1 text-xs">
              <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-2">
                <div className="flex justify-between font-bold">
                  <span>1. نسبة إنجاز الخطة السنوية:</span>
                  <span className="font-mono text-success font-black">{kpiPlanDelivery}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="1"
                  value={kpiPlanDelivery}
                  onChange={(e) => setKpiPlanDelivery(Number(e.target.value))}
                  className="w-full accent-success cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  تقيس فاعلية الالتزام بالجدول الزمني واعتمادات لجنة المراجعة.
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-2">
                <div className="flex justify-between font-bold">
                  <span>2. رضا الإدارات الخاضعة للمراجعة:</span>
                  <span className="font-mono text-success font-black">{kpiClientSatisfaction}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="1"
                  value={kpiClientSatisfaction}
                  onChange={(e) => setKpiClientSatisfaction(Number(e.target.value))}
                  className="w-full accent-success cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  نتائج استبيانات ما بعد المهمة (Post-Audit Auditee Feedback).
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-2">
                <div className="flex justify-between font-bold">
                  <span>3. متوسط زمن إصدار التقرير:</span>
                  <span className="font-mono text-primary font-black">{kpiReportDays} يوم عمل</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="35"
                  step="1"
                  value={kpiReportDays}
                  onChange={(e) => setKpiReportDays(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  من تاريخ الاجتماع الختامي حتى التوزيع المعتمد (الهدف &lt;= 15 يوماً).
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-2">
                <div className="flex justify-between font-bold">
                  <span>4. ساعات التدريب الرقابي المتخصص للكادر:</span>
                  <span className="font-mono text-success font-black">{kpiCpeHours} ساعة/سنة</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="2"
                  value={kpiCpeHours}
                  onChange={(e) => setKpiCpeHours(Number(e.target.value))}
                  className="w-full accent-success cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  الحد الأدنى الإلزامي لمعهد IIA هو 40 ساعة تدريبية معتمدة سنوياً.
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/20 border border-border space-y-2">
                <div className="flex justify-between font-bold">
                  <span>5. نسبة الشهادات المهنية للكادر:</span>
                  <span className="font-mono text-success font-black">{kpiStaffCertRatio}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={kpiStaffCertRatio}
                  onChange={(e) => setKpiStaffCertRatio(Number(e.target.value))}
                  className="w-full accent-success cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  نسبة المراجعين الحاصلين على زمالات مهنية (CIA, CISA, SOCPA, CRMA).
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-success/10 border border-success/30 flex flex-col justify-between space-y-1">
                <div>
                  <span className="font-bold text-success block text-xs">تقييم الجودة الإجمالي:</span>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {overallQualityHealth >= 90
                      ? "أداء رقابي ريادي يستحق التوافق العام (Generally Conforms)."
                      : overallQualityHealth >= 75
                      ? "أداء مقبول مع حاجة لتحسين زمن التقارير أو ساعات التدريب."
                      : "قصور رقابي يستدعي خطة معالجة فورية وتدخل المشرفين."}
                  </p>
                </div>
                <div className="text-left font-mono font-black text-2xl text-success">
                  {overallQualityHealth} / 100
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: ONGOING MONITORING & AUDITEE SATISFACTION SURVEY */}
      {/* ========================================================================= */}
      {currentTab === "internal_assessment" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left: Engagement Supervision Checklist */}
            <Card className="border-border bg-card p-5 space-y-3.5 rounded-2xl shadow-xs">
              <div className="border-b border-border pb-2.5">
                <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span>المراقبة الإشرافية المستمرة على مستوى المهمة (Ongoing Supervision)</span>
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  بوابات التحقق الإلزامية التي يطبقها المشرف الميداني قبل إغلاق ملف التدقيق
                </CardDescription>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
                  {
                    title: "مواءمة خطوات الفحص مع برنامج العمل المعتمد (Work Program Alignment)",
                    desc: "التحقق من أن كل إجراء فُحص وله ورقة عمل موثقة ومطابقة للأهداف الرقابية المصرح بها."
                  },
                  {
                    title: "كفاية وموثوقية الأدلة الثبوتية (Sufficient & Reliable Evidence)",
                    desc: "التأكد من أن عينات الاختبار موثقة بمستندات أصلية وقابلة لإعادة الأداء المستقل (Reperformance)."
                  },
                  {
                    title: "اكتمال أركان الملاحظات الخمسة (The 5 C's Completeness)",
                    desc: "مراجعة صياغة كل ملاحظة والتأكد من تحديد المعيار، الحالة، السبب الجذري، الأثر، والتوصية."
                  },
                  {
                    title: "التوقيع الإشرافي والمراجعة المتقاطعة (Sign-offs & Cross-Referencing)",
                    desc: "إتمام توقيع المراجع المعد (Prepared by) وتوقيع المشرف المعتمد (Reviewed by) بتاريخ محدد."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-secondary/20 border border-border space-y-1">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <span className="w-5 h-5 rounded-md bg-success/10 text-success flex items-center justify-center font-mono text-[10px]">
                        ✓
                      </span>
                      <span>{item.title}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed pr-7">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-success/5 border border-success/20 space-y-1 text-xs">
                <span className="font-bold text-success block">قاعدة المعيار 12.1 الإلزامية:</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  لا يجوز إصدار مسودة أي تقرير للإدارة التنفيذية قبل إتمام كافة توقيعات المراجعة الإشرافية على أوراق العمل.
                </p>
              </div>
            </Card>

            {/* Right: Auditee Satisfaction Survey Simulator */}
            <Card className="border-border bg-card p-5 space-y-3.5 rounded-2xl shadow-xs">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <div>
                  <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
                    <Star className="w-4 h-4 text-warning" />
                    <span>محاكي استبيان رضا الإدارة الخاضعة للمراجعة (Auditee Survey)</span>
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    أداة قياس انطباع العملاء الرقابيين لتعزيز التعاون والقيمة المضافة
                  </CardDescription>
                </div>

                <Badge className="bg-success text-success-foreground text-xs font-bold font-mono px-2.5 py-0.5">
                  النتيجة: {averageSurveyScore}%
                </Badge>
              </div>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>1. مهنية وسلوك فريق المراجعة والشك الموضوعي:</span>
                    <span className="font-mono text-warning font-bold">{surveyProfessionalism} من 5 نجوم</span>
                  </div>
                  <div className="flex gap-1.5 pt-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSurveyProfessionalism(star)}
                        className={cn(
                          "w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-xs cursor-pointer transition-all",
                          surveyProfessionalism >= star
                            ? "bg-warning text-warning-foreground border-warning shadow-xs"
                            : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary"
                        )}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>2. القيمة المضافة للتوصيات وعملية خطط المعالجة:</span>
                    <span className="font-mono text-warning font-bold">{surveyValueAdded} من 5 نجوم</span>
                  </div>
                  <div className="flex gap-1.5 pt-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSurveyValueAdded(star)}
                        className={cn(
                          "w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-xs cursor-pointer transition-all",
                          surveyValueAdded >= star
                            ? "bg-warning text-warning-foreground border-warning shadow-xs"
                            : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary"
                        )}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>3. وضوح وشفافية التواصل خلال الاجتماعات:</span>
                    <span className="font-mono text-warning font-bold">{surveyCommunication} من 5 نجوم</span>
                  </div>
                  <div className="flex gap-1.5 pt-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSurveyCommunication(star)}
                        className={cn(
                          "w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-xs cursor-pointer transition-all",
                          surveyCommunication >= star
                            ? "bg-warning text-warning-foreground border-warning shadow-xs"
                            : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary"
                        )}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground block text-[11px]">
                    ملاحظات ومقترحات مدير الإدارة الخاضعة للفحص:
                  </label>
                  <Textarea
                    rows={3}
                    value={surveyNotes}
                    onChange={(e) => setSurveyNotes(e.target.value)}
                    className="text-xs bg-secondary/30 leading-relaxed font-sans"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground text-[11px]">
                  معدل الرضا يسجل مباشرة في سجل مؤشرات الأداء الفصلي للجنة المراجعة.
                </span>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => toast.success("تم تسجيل استبيان الرضا بنجاح وإدراجه في لوحة QAIP")}
                  className="bg-primary text-primary-foreground text-xs font-bold h-7.5 rounded-lg cursor-pointer"
                >
                  حفظ الاستبيان
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: EQA READINESS CHECKLIST & ACCREDITATION */}
      {/* ========================================================================= */}
      {currentTab === "external_assessment" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold">
                    معيار GIAS 12.3 (كل 5 سنوات)
                  </Badge>
                  <CardTitle className="text-base font-black text-foreground">
                    ملف الجاهزية للتقييم الخارجي والاعتماد المستقل (EQA Readiness Dossier)
                  </CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  انقر لتأشير المتطلبات الستة الأساسية للتأكد من استحقاق تصنيف التوافق العام (Generally Conforms)
                </CardDescription>
              </div>

              <Button
                type="button"
                onClick={handleCopyEqaReadinessDossier}
                size="sm"
                className="bg-success text-success-foreground hover:bg-success/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ ملف الجاهزية للتقييم الخارجي</span>
              </Button>
            </div>

            {/* Readiness Progress Bar */}
            <div className="p-3.5 rounded-xl bg-secondary/30 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-foreground">
                  مستوى جاهزية الإدارة للتقييم الخارجي:{" "}
                  <span className="text-success font-mono font-black">{eqaReadinessScore}%</span>
                </span>
                <p className="text-[11px] text-muted-foreground">
                  استيفاء {Object.values(eqaChecklist).filter(Boolean).length} من أصل 6 متطلبات إلزامية لمعيار 12.3.
                </p>
              </div>

              <div className="w-full sm:w-60 bg-secondary h-2.5 rounded-full overflow-hidden border border-border">
                <div
                  className="bg-success h-full transition-all duration-300 rounded-full"
                  style={{ width: `${eqaReadinessScore}%` }}
                />
              </div>
            </div>

            {/* 6 Interactive Checklist Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {[
                {
                  key: "charter_updated",
                  title: "1. ميثاق المراجعة محدث ومعتمد وفق معايير 2024",
                  desc: "ميثاق معتمد من لجنة المراجعة ينص على الاستقلالية والصلاحيات الكاملة ومواءمة GIAS 2024."
                },
                {
                  key: "independence_confirmed",
                  title: "2. التبعية المزدوجة وإقرار الاستقلالية السنوي",
                  desc: "توثيق تبعية الـ CAE الوظيفية للجنة المراجعة والإدارية للرئيس التنفيذي دون تضارب مصالح."
                },
                {
                  key: "workpaper_standardized",
                  title: "3. أوراق العمل الميدانية المقفلة والمفهرسة",
                  desc: "ملفات تدقيق كاملة تتضمن الربط التقاطعي، التوقيعات الإشرافية، وأدلة الفحص القابلة لإعادة الأداء."
                },
                {
                  key: "annual_plan_approved",
                  title: "4. الخطة السنوية المبنية على المخاطر (RBAAP)",
                  desc: "سجل مجتمع المراجعة، مصفوفة أولويات المخاطر، ومحضر اعتماد الخطة من لجنة المراجعة."
                },
                {
                  key: "internal_review_documented",
                  title: "5. التقييم الذاتي السنوي الدوري لبرنامج QAIP",
                  desc: "تقرير تقييم ذاتي مكتمل وموثق لجميع المعايير الـ 15 مع استبيانات رضا الإدارات."
                },
                {
                  key: "remediation_active",
                  title: "6. مصفوفة متابعة خطط المعالجة وإغلاق الفجوات",
                  desc: "سجل نشط لمتابعة ملاحظات التقييمات السابقة والتحقق الميداني من زوال أسبابها الجذرية."
                }
              ].map((item) => {
                const isChecked = !!eqaChecklist[item.key];
                return (
                  <div
                    key={item.key}
                    onClick={() => toggleEqaCheck(item.key)}
                    className={cn(
                      "p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 select-none text-right",
                      isChecked
                        ? "bg-success/5 border-success/40 shadow-xs"
                        : "bg-card border-border hover:bg-secondary/40 hover:border-border/80"
                    )}
                  >
                    <div
                      className={cn(
                        "w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                        isChecked
                          ? "bg-success text-success-foreground border-success"
                          : "border-muted-foreground/40 bg-secondary"
                      )}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>

                    <div className="space-y-0.5">
                      <span className={cn("font-bold block text-xs", isChecked ? "text-foreground" : "text-muted-foreground")}>
                        {item.title}
                      </span>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* EQA Conformance Classification Cards */}
            <div className="space-y-2 pt-2 border-t border-border">
              <span className="text-xs font-bold text-foreground block">
                مستويات نتائج التقييم الخارجي الثلاثة المعتمدة دولياً (EQA Conformance Ratings):
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(Object.keys(EQA_RATINGS_DATA) as EqaConformanceRating[]).map((ratingKey) => {
                  const detail = EQA_RATINGS_DATA[ratingKey];
                  const isSelected = selectedEqaScenario === ratingKey;
                  return (
                    <div
                      key={ratingKey}
                      onClick={() => setSelectedEqaScenario(ratingKey)}
                      className={cn(
                        "p-4 rounded-xl border cursor-pointer transition-all space-y-2 relative text-right flex flex-col justify-between",
                        isSelected
                          ? "bg-card border-success shadow-xs ring-2 ring-success/30"
                          : "bg-secondary/20 border-border hover:bg-secondary/40"
                      )}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <Badge className={cn("text-[11px] font-bold px-2 py-0.5", detail.badgeClass)}>
                            {detail.titleAr}
                          </Badge>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-success shrink-0" />}
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {detail.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-border/60 text-[10px] text-muted-foreground font-mono space-y-0.5">
                        <span className="text-foreground font-bold block">استخدام الشارة:</span>
                        <span>{detail.statementUse}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: REMEDIATION ACTION PLAN & ANNUAL QAIP BOARD REPORT */}
      {/* ========================================================================= */}
      {currentTab === "improvement_plan" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold">
                    معيار GIAS 11.3 & 12.1
                  </Badge>
                  <CardTitle className="text-base font-black text-foreground">
                    التقرير السنوي لبرنامج الجودة المرفوع للجنة المراجعة (Annual QAIP Report)
                  </CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  توثيق مخرجات الجودة السنوية، نسب التوافق، وخطة التحسين المستمر لأعضاء المجلس
                </CardDescription>
              </div>

              <Button
                type="button"
                onClick={handleCopyBoardQaipReport}
                size="sm"
                className="bg-success text-success-foreground hover:bg-success/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ مسودة تقرير الجودة للجنة المراجعة</span>
              </Button>
            </div>

            {/* Editable Executive Statement */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground block">
                نص الملخص التنفيذي لتقرير الجودة الموجه للجنة المراجعة:
              </label>
              <Textarea
                rows={4}
                value={qaipReportExecutiveSummary}
                onChange={(e) => setQaipReportExecutiveSummary(e.target.value)}
                className="text-xs bg-secondary/30 leading-relaxed font-sans"
              />
            </div>

            {/* Quality Remediation Action Items Table */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-foreground block">
                مصفوفة مبادرات التحسين المستمر المعتمدة للعام القادم (Continuous Improvement Plan):
              </span>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-secondary/30 text-muted-foreground font-bold">
                      <th className="p-2.5">المجال والفجوة المرصودة</th>
                      <th className="p-2.5">الإجراء التطويري المعتمد</th>
                      <th className="p-2.5">المسؤول عن التنفيذ</th>
                      <th className="p-2.5">الموعد المستهدف</th>
                      <th className="p-2.5 text-center">حالة الإنجاز</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      {
                        area: "الأتمتة وأوراق العمل (Domain 4)",
                        gap: "استخدام أوراق عمل ورقية جزئياً في بعض الفروع الطرفية.",
                        action: "التحول الرقمي الكامل لبرنامج إدارة التدقيق السحابي بنسبة 100%.",
                        owner: "مدير تقنية المراجعة والمراجع التقني",
                        target: "2026-12-31",
                        status: "قيد التنفيذ (70%)"
                      },
                      {
                        area: "التطوير المهني والكفاءات (Domain 2)",
                        gap: "حاجة اثنين من أعضاء الفريق لاستيفاء ساعات التدريب في تدقيق الأمن السيبراني.",
                        action: "إلحاق المراجعين ببرنامج شهادة CISA أو التدريب المكثف على معايير NIST.",
                        owner: "مسؤول التدريب ورئيس المراجعة",
                        target: "2026-11-30",
                        status: "مجدول"
                      },
                      {
                        area: "استبيانات رضا العملاء (Domain 4)",
                        gap: "تأخر استلام بعض استبيانات التقييم من الإدارات الخاضعة للمراجعة.",
                        action: "ربط إرسال الاستبيان آلياً بالبوابة الداخلية فور توقيع التقرير النهائي.",
                        owner: "مسؤول الجودة وضمان الأداء",
                        target: "2026-10-31",
                        status: "مكتمل ومفعل ✓"
                      }
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-secondary/20 transition-colors">
                        <td className="p-2.5 space-y-0.5">
                          <span className="font-bold text-foreground block">{row.area}</span>
                          <span className="text-[11px] text-muted-foreground block">{row.gap}</span>
                        </td>
                        <td className="p-2.5 text-[11px] font-medium text-foreground">
                          {row.action}
                        </td>
                        <td className="p-2.5 text-[11px] text-muted-foreground whitespace-nowrap">
                          {row.owner}
                        </td>
                        <td className="p-2.5 font-mono text-[11px] whitespace-nowrap">
                          {row.target}
                        </td>
                        <td className="p-2.5 text-center whitespace-nowrap">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px] font-bold px-2 py-0.5",
                              row.status.includes("مكتمل")
                                ? "border-success/40 text-success bg-success/10"
                                : "border-info/40 text-info bg-info/10"
                            )}
                          >
                            {row.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: 4 SPECIALIZED AXES (+200 XP) */}
      {/* ========================================================================= */}
      {currentTab === "axes" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <CardTitle className="text-base font-black text-foreground">
                  المحاور التخصصية الأربعة لتقييم الجودة والاعتماد المهني (+200 XP)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  انقر على كل محور لاستيعاب أركانه، مخرجه العملي، وتأشيره كمكتمل لاكتساب نقاط الخبرة
                </CardDescription>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-muted-foreground">
                <span>المحاور المكتملة:</span>
                <Badge variant="outline" className="border-success/30 text-success font-mono text-xs">
                  {[1, 2, 3, 4].filter(n => completedItems[`level_7_axis_${n}`]).length} / 4
                </Badge>
              </div>
            </div>

            {/* Axes Selector Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {QAIP_AXES.map((axis) => {
                const isSelected = selectedAxisNum === axis.number;
                const isCompleted = !!completedItems[`level_7_axis_${axis.number}`];
                const Icon = axis.icon;

                return (
                  <button
                    key={axis.number}
                    type="button"
                    onClick={() => setSelectedAxisNum(axis.number)}
                    className={cn(
                      "p-3 rounded-xl border text-right transition-all cursor-pointer space-y-1 relative",
                      isSelected
                        ? "bg-card border-success shadow-xs ring-2 ring-success/30"
                        : "bg-secondary/20 border-border hover:bg-secondary/40 hover:border-border/80"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-success bg-success/10 px-2 py-0.5 rounded">
                        المحور {axis.number}
                      </span>
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                      ) : (
                        <Icon className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      )}
                    </div>
                    <span className="font-bold text-foreground block text-xs truncate">
                      {axis.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Axis Detail Display */}
            <div className="p-4 rounded-xl bg-secondary/15 border border-border space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="border-success/40 text-success text-xs font-bold">
                      {currentAxis.iiaStandardRef}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">المحور {currentAxis.number} من 4</span>
                  </div>
                  <h3 className="text-base font-black text-foreground">{currentAxis.title}</h3>
                  <p className="text-xs text-muted-foreground">{currentAxis.subtitle}</p>
                </div>

                <Button
                  type="button"
                  onClick={() => onMarkCompleted(`level_7_axis_${currentAxis.number}`, currentAxis.shortTitle)}
                  size="sm"
                  className={cn(
                    "text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0 transition-all",
                    completedItems[`level_7_axis_${currentAxis.number}`]
                      ? "bg-success text-success-foreground hover:bg-success/90"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {completedItems[`level_7_axis_${currentAxis.number}`] ? "تم إتقان المحور (مكتمل ✓)" : "تأشير كمكتمل (+50 XP)"}
                  </span>
                </Button>
              </div>

              {/* Core Concept & Golden Rule */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-success block text-xs">المفهوم الجوهري (Core Concept):</span>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{currentAxis.coreConcept}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-warning block text-xs">لماذا هذا المحور حاسم (Why It Matters):</span>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{currentAxis.whyItMatters}</p>
                </div>
              </div>

              {/* Practical Steps & Mandatory Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <span className="font-bold text-foreground block text-xs">الخطوات العملية للتنفيذ (Practical Steps):</span>
                  <ul className="space-y-1 text-[11px] text-muted-foreground">
                    {currentAxis.practicalSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-success font-bold">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <span className="font-bold text-foreground block text-xs">المتطلبات الإلزامية للمعايير:</span>
                  <ul className="space-y-1 text-[11px] text-muted-foreground">
                    {currentAxis.mandatoryRequirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-success font-bold">✓</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Golden Rule Banner */}
              <div className="p-3 rounded-xl bg-success/5 border border-success/20 flex items-center gap-2.5 text-xs">
                <Award className="w-4 h-4 text-success shrink-0" />
                <span className="text-foreground">
                  <strong className="text-success ml-1">القاعدة الذهبية:</strong>
                  {currentAxis.goldenRule}
                </span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* GUIDED NEXT STEP RECOMMENDATION */}
      {/* ========================================================================= */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-primary font-bold block text-xs">الخطوة التالية في مسار التعلم الرقابي:</span>
          <p className="text-muted-foreground text-xs">
            بعد استيعاب منظومة توكيد الجودة QAIP والاعتماد المهني، انتقل إلى{" "}
            <strong>المرحلة 15: المشروع التطبيقي المتكامل – مختبر المحاكاة الميدانية</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(15)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال إلى المشروع التطبيقي (المرحلة 15)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
