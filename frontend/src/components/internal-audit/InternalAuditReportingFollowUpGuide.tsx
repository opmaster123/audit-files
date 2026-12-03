// src/components/internal-audit/InternalAuditReportingFollowUpGuide.tsx
// Comprehensive Pedagogical Guide for Step 6: Reporting & Follow-up
// (التقارير والمتابعة: صياغة النتائج، التقارير التنفيذية، متابعة الإجراءات التصحيحية، ورفع التقارير للقيادة)
// Fully aligned with IIA Global Internal Audit Standards (GIAS 2024 - Domain 5: Performing Internal Audit Services,
// Standards 15.1, 15.2, and Domain 3/4 Standards 11.3 & 11.4), COSO Internal Control Framework, and Corporate Governance Frameworks.

import React, { useState, useMemo } from "react";
import {
  FileText,
  FileCheck,
  CheckCircle2,
  Clock,
  Layers,
  BrainCircuit,
  Award,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  Copy,
  ArrowLeft,
  Target,
  Users,
  Eye,
  Workflow,
  ClipboardList,
  FolderOpen,
  Calendar,
  Building2,
  Briefcase,
  TrendingUp,
  AlertOctagon,
  ChevronDown,
  CheckSquare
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

export interface ReportingFollowUpAxis {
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

export const REPORTING_FOLLOWUP_AXES: ReportingFollowUpAxis[] = [
  {
    number: 1,
    title: "صياغة واستخلاص النتائج والتعقيب (Findings Synthesis & Management Responses)",
    shortTitle: "صياغة النتائج وردود الإدارة",
    subtitle: "تحويل الملاحظات الفردية إلى استنتاجات جوهرية ذات قيمة مضافة مع تعقيب إدارة ملزم ومحدد",
    icon: FileText,
    coreConcept: "استخلاص النتائج هو فن الربط بين الملاحظات التفصيلية لتشخيص الخلل الهيكلي والأنماط المتكررة في بيئة الرقابة، وإلزام الإدارة التنفيذية بردود رسمية تعالج الأسباب الجذرية بدلاً من الاكتفاء بالتبرير السطحي.",
    whyItMatters: "التقارير التي تقتصر على سرد أخطاء إجرائية معزولة تفقد تأثيرها الإستراتيجي؛ بينما ربط النتائج بآثارها المالية والتشغيلية يفرض على القيادة اتخاذ قرارات تصحيحية حاسمة.",
    practicalSteps: [
      "تجميع الملاحظات المتشابهة لتشخيص القصور المؤسسي (Systemic Weakness) بدلاً من معالجة أعراض معزولة.",
      "عقد الاجتماع الختامي (Exit Conference) مع مديري الإدارات لمناقشة النتائج ومطابقة الوقائع والأدلة.",
      "مراجعة تعقيب الإدارة والتأكد من استيفاء: مسؤول المعالجة (Action Owner)، تاريخ الإنجاز، وخطة العمل.",
      "رفض الردود الإنشائية العامة مثل 'تم الإحاطة وسوف يتم التلافي مستقبلاً' ومطالبة الإدارة بإجراء ملموس."
    ],
    mandatoryRequirements: [
      "إتاحة فرصة عادلة للإدارة الخاضعة للمراجعة للرد الكتابي وتوثيق وجهة نظرها في التقرير (معيار GIAS 15.1).",
      "توثيق أي خلاف مهني جوهري بين المراجع والإدارة حول خطورة الملاحظة أو جدوى المعالجة.",
      "مواءمة لغة التقرير لتكون بنّاءة وموضوعية وموجهة نحو الحلول والتحسين المؤسسي المستمر."
    ],
    deliverable: "مصفوفة النتائج الرقابية المجمعة وتعقيبات الإدارة المعتمدة (Findings Synthesis Matrix)",
    iiaStandardRef: "Domain 5: Standard 15.1 (Final Engagement Communication)",
    goldenRule: "التقرير المتميز لا يكتفي بإخبار القيادة أين أخطأت الإدارة، بل ينير لها الطريق لإصلاح الخلل جذرياً."
  },
  {
    number: 2,
    title: "إعداد التقرير التنفيذي والرأي الرقابي العام (Executive Audit Report & Overall Opinion)",
    shortTitle: "التقرير التنفيذي والرأي العام",
    subtitle: "هيكلة الملخص التنفيذي وتحديد الرأي العام الرقابي ومخاطبة الإدارة العليا ولجنة المراجعة",
    icon: FileCheck,
    coreConcept: "التقرير التنفيذي هو الوثيقة الرسمية الأهم التي تعكس حصيلة المهمة الرقابية؛ ويتوج بمنح رأي رقابي عام (مُرضٍ، مُرضٍ بتحفظ، غير مُرضٍ) يلخص سلامة منظومة الضوابط الداخلية وكفاءة الحوكمة وإدارة المخاطر.",
    whyItMatters: "أعضاء لجنة المراجعة والإدارة التنفيذية ليس لديهم الوقت لقراءة مئات الصفحات؛ فالملخص التنفيذي المركز والرأي الرقابي الواضح هما ما يحددان استجابة القيادة وتخصيص الموارد للمعالجة.",
    practicalSteps: [
      "صياغة الملخص التنفيذي (Executive Summary) في صفحة واحدة تركز على الأثر الاستراتيجي والمخاطر الجوهرية.",
      "احتساب وتحديد الرأي الرقابي العام (Overall Audit Rating) وفق معايير موضوعية واضحة ومقاسة.",
      "تصنيف الملاحظات وفق مقياس الخطورة المعتمد: حرجة (Critical)، عالية (High)، متوسطة (Medium)، منخفضة (Low).",
      "إصدار التقرير النهائي بتوقيع رئيس المراجعة التنفيذي (CAE) وتوزيعه على أصحاب المصلحة المخولين."
    ],
    mandatoryRequirements: [
      "إلزامية النص الصريح على أهداف ونطاق المهمة والقيود التي واجهت الفريق إن وجدت (معيار GIAS 15.1).",
      "بيان أن الفحص نُفّذ وفق المعايير العالمية للمراجعة الداخلية (GIAS 2024).",
      "إرسال نسخ التقرير المعتمدة مباشرة إلى لجنة المراجعة والرئيس التنفيذي في آنٍ واحد."
    ],
    deliverable: "تقرير المراجعة الداخلي التنفيذي النهائي المعتمد (Executive Internal Audit Report)",
    iiaStandardRef: "Domain 5: Standard 15.1 (Engagement Communication & Opinions)",
    goldenRule: "الرأي الرقابي العام يجب أن يستند إلى أدلة فحص كمية ونوعية كافية ولا يخضع لأي ضغوط أو مجاملات."
  },
  {
    number: 3,
    title: "متابعة الإجراءات التصحيحية وتقادم الملاحظات (CAP Follow-up & Aging Analysis)",
    shortTitle: "متابعة الإجراءات وتقادم الملاحظات",
    subtitle: "مصفوفة تتبع خطط المعالجة، التحقق من الإغلاق الفعلي بالأدلة، وتصعيد التأخيرات",
    icon: Clock,
    coreConcept: "المتابعة الرقابية هي عملية منهجية مستمرة للتأكد من قيام الإدارة بتنفيذ خطط العمل المصححة (Corrective Action Plans) في مواعيدها المحددة، والتحقق الميداني المستقل من فاعلية الحل قبل إغلاق الملاحظة نهائياً.",
    whyItMatters: "بدون متابعة حازمة، تصبح تقارير المراجعة مجرد حبر على ورق وتتكرر الثغرات ذاتها سنوياً، مما يفاقم الخسائر ويعرض المنشأة لمخاطر تشغيلية وتنظيمية مدمرة.",
    practicalSteps: [
      "قيد وتحديث كافة الملاحظات والتوصيات في سجل المتابعة المركزي (CAP Tracking Log).",
      "إجراء تحليل تقادم الملاحظات (Aging Analysis) وتصنيفها: جارية (<30 يوماً)، متأخرة (30-90 يوماً)، حرجة (>90 يوماً).",
      "تنفيذ الفحص اللاحق (Follow-up Testing) ومطابقة الأدلة الثبوتية قبل اعتماد إغلاق الملاحظة في السجل.",
      "تطبيق سياسة التصعيد (Escalation Protocol) وإبلاغ لجنة المراجعة بالملاحظات المتأخرة دون مبرر مقبول."
    ],
    mandatoryRequirements: [
      "لا يجوز إغلاق أي ملاحظة بناءً على إفادة شفهية أو إيميل دون فحص دليل المعالجة الفعلي (معيار GIAS 15.2).",
      "رفع تقرير فصلي دوري بموقف تنفيذ التوصيات ونسب الإغلاق إلى لجنة المراجعة والإدارة التنفيذية.",
      "توثيق وقائع قبول الإدارة للمخاطر (Management Risk Acceptance) وإحالتها للمجلس للبت فيها."
    ],
    deliverable: "سجل متابعة خطط المعالجة وتحليل التقادم (CAP Tracker & Aging Report)",
    iiaStandardRef: "Domain 5: Standard 15.2 (Confirming Implementation of Recommendations)",
    goldenRule: "الملاحظة الرقابية لا تُغلق لأن الإدارة وعدت بالحل، بل تُغلق عندما يتأكد المراجع بأم عينيه أن الخطر قد زال."
  },
  {
    number: 4,
    title: "رفع التقارير الدورية للقيادة ولجنة المراجعة (Quarterly Board & Audit Committee Reporting)",
    shortTitle: "حزمة تقارير لجنة المراجعة والقيادة",
    subtitle: "حزمة العرض الفصلي للـ CAE: مؤشرات الخطة السنوية، المخاطر المتبقية، والملاحظات الحرجة",
    icon: Building2,
    coreConcept: "حزمة تقارير لجنة المراجعة (CAE Board Pack) هي العرض الاستراتيجي الدوري الذي يقدمه رئيس المراجعة التنفيذي لأعضاء المجلس ولجنة المراجعة لتقييم كفاءة الرقابة الداخلية وموقف إنجاز الخطة السنوية.",
    whyItMatters: "هذا التقرير هو قناة الاتصال المباشرة التي تكرس استقلالية وظيفة المراجعة الداخلية وتضمن إشراف المجلس الفعلي على تصحيح الانحرافات وحماية حقوق المساهمين وأصحاب المصلحة.",
    practicalSteps: [
      "عرض نسبة إنجاز الخطة السنوية المبنية على المخاطر (Audit Plan Delivery Rate) ومبررات أي تعديل.",
      "تقديم لوحة مؤشرات الأداء الرقابي (Internal Audit KPIs): إنتاجية الفريق، متوسط أيام إصدار التقارير، ونسب الإغلاق.",
      "استعراض خريطة اتجاهات المخاطر المتبقية والملاحظات الجوهرية العالقة التي تهدد تحقيق أهداف المنشأة.",
      "إحاطة اللجنة بأي قيود فُرضت على نطاق المراجعة أو استقلالية الوظيفة أو شح الموارد المتاحة."
    ],
    mandatoryRequirements: [
      "الالتزام برفع تقرير ربع سنوي شامل للجنة المراجعة وفق أطر الحوكمة الرقابية ومعيار GIAS 11.3.",
      "إتاحة جلسة مغلقة (Executive In-Camera Session) بين رئيس المراجعة ولجنة المراجعة دون حضور الإدارة التنفيذية.",
      "الإفصاح السنوي للجنة المراجعة عن مدى توافق الإدارة مع ميثاق المراجعة ومدونة السلوك الأخلاقي."
    ],
    deliverable: "حزمة العرض الفصلي الشاملة للجنة المراجعة (Quarterly CAE Board Pack)",
    iiaStandardRef: "Domain 3: Standard 11.3 & Domain 4: Standard 11.4 (Reporting to the Board)",
    goldenRule: "العرض الفصلي للجنة المراجعة هو اختبار الشجاعة المهنية للـ CAE لنقل الصورة الحقيقية للرقابة دون رتوش."
  }
];

// Interactive Audit Opinion Levels
export type AuditOpinionLevel = "satisfactory" | "qualified" | "unsatisfactory";

export interface OpinionMetadata {
  id: AuditOpinionLevel;
  titleAr: string;
  badgeClass: string;
  description: string;
  implications: string;
  cosoAlignment: string;
}

export const OPINION_LEVELS_DATA: Record<AuditOpinionLevel, OpinionMetadata> = {
  satisfactory: {
    id: "satisfactory",
    titleAr: "مُرضٍ (Satisfactory Controls)",
    badgeClass: "bg-success/10 text-success border-success/30",
    description: "منظومة الضوابط الداخلية مصممة وتعمل بفاعلية مقبولة وتقدم تأكيداً معقولاً على تحقيق الأهداف الرقابية، مع وجود ملاحظات تشغيلية محدودة لا تمس جوهر العمليات.",
    implications: "استمرار خطط العمل الاعتيادية ومتابعة الملاحظات الطفيفة ضمن دورات المراجعة الدورية.",
    cosoAlignment: "المكونات الخمسة لإطار COSO تعمل بتناغم وفاعلية ملائمة."
  },
  qualified: {
    id: "qualified",
    titleAr: "مُرضٍ بتحفظ / بحاجة لتحسين (Needs Improvement)",
    badgeClass: "bg-warning/10 text-warning border-warning/30",
    description: "توجد ضوابط رقابية قائمة إلا أنها تشهد فجوات تشغيلية أو ثغرات في التصميم تؤدي إلى تعرض المنشأة لمخاطر متوسطة إلى عالية، وتتطلب تدخلاً تصحيحياً منظماً من الإدارة.",
    implications: "إلزام الإدارة بخطط معالجة عاجلة خلال 30 إلى 60 يوماً مع متابعة شهرية من إدارة المراجعة الداخلية.",
    cosoAlignment: "ضعف في مكون أو أكثر من مكونات COSO (مثل أنشطة الرقابة أو نظم المعلومات)."
  },
  unsatisfactory: {
    id: "unsatisfactory",
    titleAr: "غير مُرضٍ / عجز رقابي جوهري (Unsatisfactory Controls)",
    badgeClass: "bg-destructive/10 text-destructive border-destructive/30",
    description: "إخفاق جوهري في الضوابط الداخلية أو غياب الفصل الأساسي بين المهام أو مؤشرات احتيال أو مخالفات نظامية تعرض المنشأة لخسائر مالية فادحة أو أضرار بالغة بالسمعة.",
    implications: "تصعيد فوري للرئيس التنفيذي ولجنة المراجعة وإيقاف الصلاحيات المخترقة وتشكيل لجنة تحقيق أو معالجة طارئة.",
    cosoAlignment: "انهيار أو غياب منظومة الرقابة الداخلية COSO مما يهدد استمرارية العمليات."
  }
};

// Interactive CAP Sample Items for the Tracker
export interface CapItem {
  id: string;
  findingTitle: string;
  department: string;
  severity: "high" | "medium" | "low";
  actionOwner: string;
  targetDate: string;
  daysAging: number;
  status: "in_progress" | "verified_closed" | "overdue" | "risk_accepted";
  remedialAction: string;
}

export const INITIAL_CAP_ITEMS: CapItem[] = [
  {
    id: "CAP-2026-001",
    findingTitle: "تجاوز صلاحيات التعميد وتجزئة أوامر الشراء لعدد 14 معاملة",
    department: "إدارة المشتريات وسلاسل الإمداد",
    severity: "high",
    actionOwner: "مدير عام المشتريات والمدير المالي",
    targetDate: "2026-11-15",
    daysAging: 12,
    status: "in_progress",
    remedialAction: "إعادة ضبط مصفوفة الصلاحيات (DOA) آلياً على نظام ERP وحظر إصدار أوامر شراء مجزأة لنفس المورد خلال 30 يوماً."
  },
  {
    id: "CAP-2026-002",
    findingTitle: "عدم إيقاف حسابات مستخدمين مستقيلين بنظام الفواتير (18 حساباً)",
    department: "إدارة تقنية المعلومات والموارد البشرية",
    severity: "high",
    actionOwner: "مدير أمن المعلومات (CISO) ومدير الموارد البشرية",
    targetDate: "2026-09-30",
    daysAging: 95,
    status: "overdue",
    remedialAction: "الربط الآلي الفوري بين بوابة إنهاء الخدمة في نظام HR وإلغاء تنشيط حسابات Active Directory تلقائياً خلال 60 دقيقة."
  },
  {
    id: "CAP-2026-003",
    findingTitle: "غياب المطابقات الشهرية لحسابات البنوك والعهد النقدية المؤقتة",
    department: "الإدارة المالية والمحاسبة العامة",
    severity: "medium",
    actionOwner: "رئيس الحسابات والمدير المالي",
    targetDate: "2026-10-10",
    daysAging: 35,
    status: "verified_closed",
    remedialAction: "إجراء تسويات بنكية شهرية معتمدة ومطابقة رصيد العهد النقدية مع إقفال القيود في أول 5 أيام عمل من كل شهر."
  },
  {
    id: "CAP-2026-004",
    findingTitle: "نقص التغطية التأمينية الشاملة على مخازن المواد الخام والمنتج التام",
    department: "إدارة المخازن والمخاطر التشغيلية",
    severity: "medium",
    actionOwner: "مدير إدارة المخاطر ومدير سلاسل الإمداد",
    targetDate: "2026-10-25",
    daysAging: 40,
    status: "risk_accepted",
    remedialAction: "وافقت الإدارة التنفيذية كتابياً على تحمل المخاطر الجزئية للمخازن الطرفية دون زيادة بوليصة التأمين مع إحاطة لجنة المراجعة."
  }
];

// ---------------------------------------------------------------------------
// COMPONENT PROPS
// ---------------------------------------------------------------------------

export interface InternalAuditReportingFollowUpGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (level: number) => void;
}

export default function InternalAuditReportingFollowUpGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditReportingFollowUpGuideProps) {
  // Navigation tabs for Step 6
  const validSubTabs = [
    { id: "executive_reports", label: "1. التقرير التنفيذي والرأي الرقابي", icon: FileCheck },
    { id: "findings_synthesis", label: "2. صياغة النتائج وردود الإدارة", icon: FileText },
    { id: "cap_followup", label: "3. متابعة الإجراءات والتقادم (CAP)", icon: Clock },
    { id: "board_reporting", label: "4. تقارير القيادة ولجنة المراجعة", icon: Building2 },
    { id: "axes", label: "5. المحاور التخصصية الأربعة (+200 XP)", icon: Layers }
  ];

  // Active Sub-Tab
  const currentTab = useMemo(() => {
    return validSubTabs.some(t => t.id === activeSubNode) ? activeSubNode : "executive_reports";
  }, [activeSubNode]);

  // Selected Axis within Axes tab (1 to 4)
  const [selectedAxisNum, setSelectedAxisNum] = useState<number>(1);
  const currentAxis = useMemo(() => {
    return REPORTING_FOLLOWUP_AXES.find(a => a.number === selectedAxisNum) || REPORTING_FOLLOWUP_AXES[0];
  }, [selectedAxisNum]);

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 1: EXECUTIVE AUDIT REPORT STUDIO STATE
  // -------------------------------------------------------------------------
  const [repEngagementTitle, setRepEngagementTitle] = useState("مهمة مراجعة دورة المشتريات وإدارة العقود وسلاسل الإمداد");
  const [repAuditedEntity, setRepAuditedEntity] = useState("قطاع العمليات وسلاسل الإمداد وإدارة العقود");
  const [repPeriod, setRepPeriod] = useState("الربع الثالث 2026 (الفترة من 01-07-2026 إلى 30-09-2026)");
  const [repOpinion, setRepOpinion] = useState<AuditOpinionLevel>("qualified");
  const [repExecutiveSummary, setRepExecutiveSummary] = useState(
    "أنجزت إدارة المراجعة الداخلية مهمة الفحص الدوري للضوابط التشغيلية والمالية والامتثالية لدورة المشتريات وسلاسل الإمداد وفق خطة المراجعة السنوية المعتمدة لعام 2026 والمعايير الدولية GIAS 2024.\n\nتخلص نتائج الفحص الميداني إلى أن منظومة الضوابط الداخلية مصممة بشكل ملائم جزئياً، إلا أنها تعاني من فجوات تشغيلية في فاعلية التطبيق تؤدي إلى تعرض المنشأة لمخاطر تجاوز الصلاحيات والتعميد الفردي وتجزئة أوامر الشراء، وبناءً عليه تم منح رأي رقابي عام (مُرضٍ بتحفظ / بحاجة لتحسين)."
  );
  const [repHighestFinding, setRepHighestFinding] = useState("تجزئة 14 أمر شراء لتفادي صلاحيات التعميد المعتمدة بمبلغ إجمالي 3.2 مليون ريال.");
  const [repMgmtCommitment, setRepMgmtCommitment] = useState("التزمت الإدارة بخطة معالجة تقنية ملزمة تنفذ عبر نظام ERP خلال 45 يوماً مع تعيين مالك محدد للمهمة.");

  const handleCopyExecutiveReport = () => {
    const opinionInfo = OPINION_LEVELS_DATA[repOpinion];
    const text = `=====================================================
تقرير المراجعة الداخلية التنفيذي (Executive Audit Report)
=====================================================
عنوان المهمة: ${repEngagementTitle}
الجهة الخاضعة للمراجعة: ${repAuditedEntity}
فترة الفحص ونطاق التغطية: ${repPeriod}
تاريخ الإصدار: 21 أكتوبر 2026 | رقم المرجع: IA-REP-2026-Q3-04
الرأي الرقابي العام (Overall Opinion): ${opinionInfo.titleAr}
بيان المعايير: أُنجزت هذه المهمة وفقاً للمعايير العالمية للمراجعة الداخلية (IIA GIAS 2024).

1. الملخص التنفيذي للإدارة العليا (Executive Summary):
${repExecutiveSummary}

2. ملخص أبرز النتائج الرقابية الجوهرية (Key Highlights):
- الملاحظة الأبرز: ${repHighestFinding}
- خطورة الملاحظة: عالية (High Severity)
- تعهد الإدارة التنفيذية: ${repMgmtCommitment}

3. جدول تصنيف الملاحظات وفق مقياس الخطورة:
- ملاحظات حرجة (Critical): 0
- ملاحظات عالية الخطورة (High): 2
- ملاحظات متوسطة الخطورة (Medium): 4
- ملاحظات منخفضة الخطورة (Low): 3
- إجمالي الملاحظات: 9 ملاحظات معتمدة بخطط معالجة (CAP).

4. اعتماد التقرير:
المُعد: مدير إدارة المراجعة الداخلية الميدانية
الاعتماد: رئيس المراجعة التنفيذي (CAE)
نسخة إلى: رئيس لجنة المراجعة • الرئيس التنفيذي • الإدارة المعنية
=====================================================`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ مسودة التقرير التنفيذي الكامل إلى الحافظة بنجاح ✓");
  };

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 2: FINDINGS SYNTHESIS & MANAGEMENT RESPONSE VALIDATOR
  // -------------------------------------------------------------------------
  const [testedResponseOwner, setTestedResponseOwner] = useState("مدير المشتريات العام بالتنسيق مع مدير تقنية المعلومات");
  const [testedResponseDate, setTestedResponseDate] = useState("2026-11-30");
  const [testedResponseAction, setTestedResponseAction] = useState(
    "تمت مراجعة الحالة والاتفاق مع المراجعين؛ وسيتم إغلاق صلاحيات التجاوز اليدوي بنظام ERP، وتفعيل إشعار آلي فوري للرئيس التنفيذي في حال تكرار طلبات لنفس المورد خلال 30 يوماً."
  );

  const evaluationResult = useMemo(() => {
    const hasOwner = testedResponseOwner.trim().length >= 4;
    const hasDate = testedResponseDate.trim().length >= 8;
    const hasAction = testedResponseAction.trim().length >= 25;
    const isVague = testedResponseAction.includes("سيتم الإحاطة") || testedResponseAction.includes("مستقبلاً") && !hasDate;

    const isValid = hasOwner && hasDate && hasAction && !isVague;
    return {
      isValid,
      hasOwner,
      hasDate,
      hasAction,
      score: (hasOwner ? 35 : 0) + (hasDate ? 35 : 0) + (hasAction ? 30 : 0)
    };
  }, [testedResponseOwner, testedResponseDate, testedResponseAction]);

  // Pre-load response templates
  const loadResponsePreset = (type: "strong" | "weak" | "delayed") => {
    if (type === "strong") {
      setTestedResponseOwner("المدير المالي التنفيذي (CFO) ورئيس الحسابات");
      setTestedResponseDate("2026-11-15");
      setTestedResponseAction(
        "نقر بصحة الملاحظة؛ تم تكليف فريق المحاسبة بإجراء تسوية بنكية فورية وإرفاق إشعار القفل للمراجعين، مع تعديل إجراءات إقفال نهاية الشهر لتكون إلزامية قبل اليوم الخامس."
      );
      toast.success("تم تحميل نموذج تعقيب إدارة قوي ومكتمل الأركان");
    } else if (type === "weak") {
      setTestedResponseOwner("الإدارة");
      setTestedResponseDate("");
      setTestedResponseAction("تم أخذ العلم وسوف نراعي ذلك مستقبلاً بحسب ظروف العمل وضغط التشغيل.");
      toast.warning("تم تحميل نموذج تعقيب ضعيف ومرفوض رقابياً");
    } else {
      setTestedResponseOwner("مدير الأمن السيبراني");
      setTestedResponseDate("2027-06-30");
      setTestedResponseAction(
        "الملاحظة وجيهة ولكن تنفيذ الربط الآلي يستلزم ترقية خوادم الشركة وهي خارج ميزانية العام الحالي، لذلك نطلب تأجيل المعالجة إلى ميزانية العام القادم."
      );
      toast.info("تم تحميل نموذج طلب تأجيل مشروط");
    }
  };

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 3: CAP FOLLOW-UP TRACKER & AGING STATE
  // -------------------------------------------------------------------------
  const [capList, setCapList] = useState<CapItem[]>(INITIAL_CAP_ITEMS);
  const [capFilter, setCapFilter] = useState<string>("all");

  const cycleCapStatus = (id: string) => {
    setCapList(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextStatus: Record<CapItem["status"], CapItem["status"]> = {
          in_progress: "verified_closed",
          verified_closed: "overdue",
          overdue: "risk_accepted",
          risk_accepted: "in_progress"
        };
        const updated = nextStatus[item.status];
        const statusLabel =
          updated === "verified_closed"
            ? "مغلق بعد التحقق الفعلي ✓"
            : updated === "overdue"
            ? "متأخر ومصعد ⚠️"
            : updated === "risk_accepted"
            ? "تم قبول الخطر كتابياً 📋"
            : "قيد التنفيذ ⏳";
        toast.info(`تحديث حالة (${item.id}): ${statusLabel}`);
        return { ...item, status: updated };
      })
    );
  };

  const filteredCapList = useMemo(() => {
    if (capFilter === "all") return capList;
    return capList.filter(item => item.status === capFilter);
  }, [capList, capFilter]);

  const capStats = useMemo(() => {
    const total = capList.length;
    const closed = capList.filter(i => i.status === "verified_closed").length;
    const inProgress = capList.filter(i => i.status === "in_progress").length;
    const overdue = capList.filter(i => i.status === "overdue").length;
    const riskAccepted = capList.filter(i => i.status === "risk_accepted").length;
    const closureRate = total > 0 ? Math.round((closed / total) * 100) : 0;
    return { total, closed, inProgress, overdue, riskAccepted, closureRate };
  }, [capList]);

  // -------------------------------------------------------------------------
  // INTERACTIVE TAB 4: CAE QUARTERLY BOARD PACK SIMULATOR
  // -------------------------------------------------------------------------
  const [boardAnnualPlanProgress, setBoardAnnualPlanProgress] = useState(78);
  const [boardSelectedDeckSection, setBoardSelectedDeckSection] = useState<string>("plan_delivery");

  const handleCopyBoardDeckSummary = () => {
    const text = `=====================================================
حزمة العرض الفصلي للجنة المراجعة (Quarterly CAE Board Pack)
=====================================================
المقدم: رئيس المراجعة التنفيذي (Chief Audit Executive - CAE)
الجهة المستلمة: لجنة المراجعة المنبثقة عن مجلس الإدارة
الربع المالي: الربع الثالث 2026 | التاريخ: أكتوبر 2026

1. موقف إنجاز الخطة السنوية المبنية على المخاطر (RBAAP):
- نسبة الإنجاز التراكمية: ${boardAnnualPlanProgress}%
- المهمات المكتملة: 14 مهمة معتمدة
- المهمات قيد الفحص الميداني: 3 مهمات
- المهمات المجدولة للربع الرابع: 5 مهمات
- التعديلات الطارئة على الخطة: تكليفان استثنائيان بتوجيه من لجنة المراجعة.

2. ملخص موقف معالجة الملاحظات الرقابية (CAP Status):
- إجمالي التوصيات الصادرة: ${capStats.total}
- التوصيات المغلقة بعد الفحص اللاحق: ${capStats.closed} (نسبة الإغلاق: ${capStats.closureRate}%)
- التوصيات الجارية ضمن المهلة: ${capStats.inProgress}
- التوصيات المتأخرة المستوجبة للتصعيد: ${capStats.overdue}
- التوصيات المقبولة مخاطرها من الإدارة: ${capStats.riskAccepted}

3. خريطة اتجاهات المخاطر والإنذار المبكر:
- تصاعد مخاطر الأمن السيبراني وسلاسل الإمداد بنسبة 15%.
- استقرار مخاطر التقارير المالية والضريبية.
- انخفاض مخاطر الامتثال مع لوائح هيئة السوق المالية.

4. إقرار الاستقلالية والموضوعية:
يؤكد رئيس المراجعة التنفيذي عدم وجود أي قيود تنظيمية أو تدخلات تنفيذية تحد من استقلالية إدارة المراجعة الداخلية أو نطاق فحصها خلال هذا الربع.
=====================================================`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ ملخص العرض الفصلي للجنة المراجعة بنجاح ✓");
  };

  return (
    <div className="space-y-6 font-sans text-right animate-in fade-in duration-300" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. COCKPIT HEADER WITH GIAS 2024 FIELDWORK & REPORTING METRICS */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-card via-card/95 to-primary/5 border border-border p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-primary text-primary-foreground font-black text-xs px-3 py-1">
                المحطة 06 من مسار التعلم
              </Badge>
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1">
                <FileCheck className="w-3.5 h-3.5" />
                <span>المعايير الدولية: GIAS 15.1, 15.2, 11.3 & Governance</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono font-bold text-muted-foreground">
                المجال الخامس: أداء خدمات المراجعة الداخلية
              </Badge>
            </div>

            <h1 className="text-xl md:text-2xl font-black text-foreground flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                <FileText className="w-6 h-6" />
              </span>
              <span>الخطوة رقم 06 — التقارير والمتابعة</span>
            </h1>

            <p className="text-xs md:text-sm text-muted-foreground max-w-3xl leading-relaxed">
              <strong>صياغة النتائج، التقارير التنفيذية، متابعة الإجراءات التصحيحية، ورفع التقارير للقيادة.</strong>{" "}
              إتقان مرحلة تتويج المهمة الرقابية: تحويل الملاحظات الفردية إلى استنتاجات استراتيجية، منح الرأي الرقابي العام، إلزام الإدارة بتعهدات CAP، ومتابعة التحقق حتى زوال الخطر، ورفع العرض الفصلي للجنة المراجعة.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="p-3 rounded-xl bg-card border border-border text-center min-w-[130px] shadow-2xs">
              <span className="text-[10px] text-muted-foreground block font-bold">نقاط الخبرة للمستوى:</span>
              <span className="text-xl font-black font-mono text-primary">+200 XP</span>
              <span className="text-[10px] text-success block font-bold mt-0.5">4 محاور معتمدة</span>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Navigation for Level 6 */}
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
                    ? "bg-primary text-primary-foreground shadow-xs font-black ring-2 ring-primary/30"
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
      {/* TAB 1: EXECUTIVE AUDIT REPORT STUDIO & OPINION SELECTOR */}
      {/* ========================================================================= */}
      {currentTab === "executive_reports" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                    معيار GIAS 15.1
                  </Badge>
                  <CardTitle className="text-base font-black text-foreground">
                    محرر التقرير التنفيذي والرأي الرقابي العام (Executive Report Studio)
                  </CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  صياغة هيكل التقرير النهائي ومنح الرأي الرقابي وفق مقياس الخطورة المعتمد للجنة المراجعة
                </CardDescription>
              </div>

              <Button
                type="button"
                onClick={handleCopyExecutiveReport}
                size="sm"
                className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ مسودة التقرير التنفيذي الكامل</span>
              </Button>
            </div>

            {/* Opinion Selector Radio Cards */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-foreground block">
                تحديد الرأي الرقابي العام للمهمة (Overall Engagement Audit Opinion):
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(Object.keys(OPINION_LEVELS_DATA) as AuditOpinionLevel[]).map((opKey) => {
                  const item = OPINION_LEVELS_DATA[opKey];
                  const isSelected = repOpinion === opKey;
                  return (
                    <div
                      key={opKey}
                      onClick={() => setRepOpinion(opKey)}
                      className={cn(
                        "p-4 rounded-xl border cursor-pointer transition-all space-y-2 relative text-right flex flex-col justify-between",
                        isSelected
                          ? "bg-card border-primary shadow-xs ring-2 ring-primary/30"
                          : "bg-secondary/20 border-border hover:bg-secondary/40 hover:border-border/80"
                      )}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <Badge className={cn("text-[11px] font-bold px-2 py-0.5", item.badgeClass)}>
                            {item.titleAr}
                          </Badge>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-border/60 text-[10px] text-muted-foreground font-mono space-y-0.5">
                        <span className="text-primary font-bold block">مواءمة COSO:</span>
                        <span>{item.cosoAlignment}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Engagement Details Form */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground block">عنوان المهمة الرقابية:</label>
                <Input
                  value={repEngagementTitle}
                  onChange={(e) => setRepEngagementTitle(e.target.value)}
                  className="text-xs h-9 bg-secondary/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground block">القطاع / الإدارة الخاضعة للفحص:</label>
                <Input
                  value={repAuditedEntity}
                  onChange={(e) => setRepAuditedEntity(e.target.value)}
                  className="text-xs h-9 bg-secondary/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground block">نطاق وفترة التغطية:</label>
                <Input
                  value={repPeriod}
                  onChange={(e) => setRepPeriod(e.target.value)}
                  className="text-xs h-9 bg-secondary/30 font-mono"
                />
              </div>
            </div>

            {/* Executive Summary Textarea */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-foreground block">
                  الملخص التنفيذي للإدارة العليا ولجنة المراجعة (Executive Summary):
                </label>
                <span className="text-[11px] text-muted-foreground font-mono">
                  {repExecutiveSummary.length} حرفاً
                </span>
              </div>
              <Textarea
                rows={4}
                value={repExecutiveSummary}
                onChange={(e) => setRepExecutiveSummary(e.target.value)}
                className="text-xs bg-secondary/30 leading-relaxed font-sans"
              />
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground block">أبرز ملاحظة جوهرية مستوجبة للعرض:</label>
                <Input
                  value={repHighestFinding}
                  onChange={(e) => setRepHighestFinding(e.target.value)}
                  className="text-xs h-9 bg-secondary/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground block">خلاصة تعهد الإدارة التنفيذية بخطة العمل:</label>
                <Input
                  value={repMgmtCommitment}
                  onChange={(e) => setRepMgmtCommitment(e.target.value)}
                  className="text-xs h-9 bg-secondary/30"
                />
              </div>
            </div>

            {/* Report Governance Guidelines */}
            <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 space-y-1.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                <Lightbulb className="w-4 h-4 text-primary shrink-0" />
                <span>قواعد الحوكمة الذهبية لإصدار التقرير النهائي (معيار GIAS 15.1):</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                <li className="flex items-start gap-1.5">
                  <span className="text-primary font-bold">1.</span>
                  <span><strong>وضوح الرأي الرقابي:</strong> لا تترك لجنة المراجعة تخمن؛ حدد بوضوح هل الرقابة مقبولة أم لا.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-primary font-bold">2.</span>
                  <span><strong>لغة موضوعية بنّاءة:</strong> ركز على تحسين العمليات والضوابط وتجنب توجيه اللوم الشخصي.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-primary font-bold">3.</span>
                  <span><strong>التوقيع الرسمي:</strong> التقرير النهائي يصدر حصرياً بتوقيع رئيس المراجعة التنفيذي (CAE).</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-primary font-bold">4.</span>
                  <span><strong>التوزيع المتوازي:</strong> يُرسل التقرير إلى رئيس لجنة المراجعة والرئيس التنفيذي بالتزامن.</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: FINDINGS SYNTHESIS & MANAGEMENT RESPONSE VALIDATOR */}
      {/* ========================================================================= */}
      {currentTab === "findings_synthesis" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left: Professional Synthesis vs Weak Reporting */}
            <Card className="border-border bg-card p-5 space-y-3 rounded-2xl shadow-xs">
              <div className="border-b border-border pb-2.5">
                <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
                  <span>مقارنة الصياغة: السرد السطحي مقابل الاستخلاص الاستراتيجي</span>
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  كيف تحول الملاحظة من مجرد خطأ محاسبي إلى قضية حوكمة تهم القيادة التنفيذية
                </CardDescription>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1.5">
                  <div className="flex items-center justify-between text-destructive font-bold text-xs">
                    <span>❌ صياغة سطحية ضعيفة (سرد إجرائي معزول):</span>
                    <Badge variant="outline" className="border-destructive/30 text-destructive text-[10px]">
                      مرفوضة مهنياً
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    "لوحظ أثناء الفحص أن فاتورة رقم 412 لم ترفق بها شهادة الاستلام، وأن الموظف خالد قام بإنشاء أمر الشراء واعتماده بنفسه دون توقيع المدير."
                  </p>
                  <span className="text-[10px] text-destructive/80 font-mono block">
                    الخلل: تشخيص فردي، تركيز على الأشخاص، غياب السبب الجذري، وتجاهل الأثر الكلي على المنشأة.
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-success/5 border border-success/20 space-y-1.5">
                  <div className="flex items-center justify-between text-success font-bold text-xs">
                    <span>✅ صياغة تنفيذية محترفة (استخلاص الأثر والسبب الجذري):</span>
                    <Badge variant="outline" className="border-success/30 text-success text-[10px]">
                      معتمدة بالمعايير
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    "خلل في مصفوفة الفصل بين المهام (SOD) بنظام ERP سمح بتمرير 14 معاملة شراء بإجمالي 3.2 مليون ريال دون اعتماد مستقل، مما يرفع مخاطر الشراء الوهمي والاختلاس المالي بنسبة عالية."
                  </p>
                  <span className="text-[10px] text-success font-mono block">
                    الميزة: رصد الخلل الهيكلي، تقدير الأثر المالي، تحديد الخطر الاستراتيجي، ومخاطبة صانع القرار.
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-secondary/30 border border-border space-y-1 text-xs">
                <span className="font-bold text-foreground block text-xs">الأركان الثلاثة لاستخلاص النتائج:</span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  1. الربط بين الملاحظات المتكررة • 2. تحليل السبب الجذري عبر أسلوب (5 Whys) • 3. تحديد الأثر المالي والتشغيلي الملموس.
                </p>
              </div>
            </Card>

            {/* Right: Interactive Management Response Validator */}
            <Card className="border-border bg-card p-5 space-y-3.5 rounded-2xl shadow-xs">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <div>
                  <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-primary" />
                    <span>فاحص ردود الإدارة (Management Response Validator)</span>
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    اختبار استيفاء تعقيب الإدارة لمعايير القبول الرقابي (مالك محدد، موعد ملزم، إجراء واضح)
                  </CardDescription>
                </div>

                <Badge
                  className={cn(
                    "text-xs font-bold px-2.5 py-0.5",
                    evaluationResult.isValid
                      ? "bg-success text-success-foreground"
                      : "bg-destructive text-destructive-foreground"
                  )}
                >
                  {evaluationResult.isValid ? "رد مقبول ومعتمد ✅" : "رد ناقص ومرفوض ❌"}
                </Badge>
              </div>

              {/* Presets buttons */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-muted-foreground font-bold text-[11px]">نماذج جاهزة:</span>
                <Button
                  type="button"
                  onClick={() => loadResponsePreset("strong")}
                  variant="outline"
                  size="sm"
                  className="h-7 text-[10px] rounded-lg cursor-pointer"
                >
                  رد قوي مكتمل
                </Button>
                <Button
                  type="button"
                  onClick={() => loadResponsePreset("weak")}
                  variant="outline"
                  size="sm"
                  className="h-7 text-[10px] rounded-lg cursor-pointer text-destructive border-destructive/30"
                >
                  رد إنشائي ضعيف
                </Button>
                <Button
                  type="button"
                  onClick={() => loadResponsePreset("delayed")}
                  variant="outline"
                  size="sm"
                  className="h-7 text-[10px] rounded-lg cursor-pointer text-warning border-warning/30"
                >
                  طلب تأجيل مشروط
                </Button>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <label className="text-[11px] font-bold text-foreground">1. المسؤول عن المعالجة (Action Owner):</label>
                    <span className={cn("text-[10px] font-bold", evaluationResult.hasOwner ? "text-success" : "text-destructive")}>
                      {evaluationResult.hasOwner ? "✓ محدد بالاسم والمنصب" : "✗ مجهول أو عام"}
                    </span>
                  </div>
                  <Input
                    value={testedResponseOwner}
                    onChange={(e) => setTestedResponseOwner(e.target.value)}
                    className="text-xs h-8 bg-secondary/30"
                    placeholder="مثال: مدير عام سلاسل الإمداد والمدير المالي"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <label className="text-[11px] font-bold text-foreground">2. التاريخ المستهدف للإنجاز (Target Date):</label>
                    <span className={cn("text-[10px] font-bold", evaluationResult.hasDate ? "text-success" : "text-destructive")}>
                      {evaluationResult.hasDate ? "✓ تاريخ محدد وملزم" : "✗ تاريخ غائب أو غير واضح"}
                    </span>
                  </div>
                  <Input
                    type="date"
                    value={testedResponseDate}
                    onChange={(e) => setTestedResponseDate(e.target.value)}
                    className="text-xs h-8 bg-secondary/30 font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <label className="text-[11px] font-bold text-foreground">3. الإجراء المصحح المفصل (Action Steps):</label>
                    <span className={cn("text-[10px] font-bold", evaluationResult.hasAction ? "text-success" : "text-destructive")}>
                      {evaluationResult.hasAction ? "✓ خطوات قابلة للقياس" : "✗ رد إنشائي عام"}
                    </span>
                  </div>
                  <Textarea
                    rows={3}
                    value={testedResponseAction}
                    onChange={(e) => setTestedResponseAction(e.target.value)}
                    className="text-xs bg-secondary/30 leading-relaxed font-sans"
                    placeholder="اشرح الخطوات الإجرائية الملموسة لمعالجة السبب الجذري للملاحظة..."
                  />
                </div>
              </div>

              {/* Assessment Card */}
              <div className="p-3 rounded-xl bg-card border border-border flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-foreground block text-xs">درجة اكتمال التعقيب:</span>
                  <span className="text-[11px] text-muted-foreground">
                    {evaluationResult.isValid
                      ? "الرد يستوفي معايير المعيار 15.1 ومؤهل للإدراج في التقرير النهائي."
                      : "يجب إعادة الرد إلى الإدارة لاستكمال المالك أو التاريخ أو تفصيل خطوات المعالجة."}
                  </span>
                </div>
                <span className={cn("text-lg font-black font-mono", evaluationResult.isValid ? "text-success" : "text-destructive")}>
                  {evaluationResult.score}%
                </span>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: CAP FOLLOW-UP TRACKER & AGING DASHBOARD */}
      {/* ========================================================================= */}
      {currentTab === "cap_followup" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Metrics Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">إجمالي التوصيات:</span>
              <span className="text-xl font-black font-mono text-foreground">{capStats.total}</span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">في السجل المركزي</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-success/30 bg-success/5 text-center shadow-xs">
              <span className="text-[10px] text-success block font-bold">مغلقة بعد التحقق:</span>
              <span className="text-xl font-black font-mono text-success">{capStats.closed}</span>
              <span className="text-[10px] text-success font-bold block mt-0.5">{capStats.closureRate}% نسبة الإغلاق</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-info/30 bg-info/5 text-center shadow-xs">
              <span className="text-[10px] text-info block font-bold">قيد التنفيذ (ضمن المهلة):</span>
              <span className="text-xl font-black font-mono text-info">{capStats.inProgress}</span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">متابعة شهرية</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-destructive/30 bg-destructive/5 text-center shadow-xs">
              <span className="text-[10px] text-destructive block font-bold">متأخرة ومصعدة:</span>
              <span className="text-xl font-black font-mono text-destructive">{capStats.overdue}</span>
              <span className="text-[10px] text-destructive font-bold block mt-0.5">تستوجب إخطار اللجنة</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-warning/30 bg-warning/5 text-center shadow-xs">
              <span className="text-[10px] text-warning block font-bold">مخاطر قبلتها الإدارة:</span>
              <span className="text-xl font-black font-mono text-warning">{capStats.riskAccepted}</span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">إقرار كتابي للمجلس</span>
            </div>

            <div className="p-3.5 rounded-xl bg-card border border-border text-center shadow-xs">
              <span className="text-[10px] text-muted-foreground block font-bold">دورة المتابعة:</span>
              <span className="text-sm font-black text-primary block mt-1">ربع سنوية</span>
              <span className="text-[10px] text-muted-foreground block">معيار GIAS 15.2</span>
            </div>
          </div>

          {/* CAP Tracker Interactive Table */}
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <CardTitle className="text-base font-black text-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>سجل متابعة خطط المعالجة والتحقق الميداني (CAP Tracker)</span>
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  اضغط على حالة الملاحظة لتبديل حالتها دورياً ومحاكاة التحقق من الإغلاق أو التصعيد
                </CardDescription>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                <Button
                  type="button"
                  onClick={() => setCapFilter("all")}
                  variant={capFilter === "all" ? "default" : "outline"}
                  size="sm"
                  className="h-7 text-[11px] rounded-lg cursor-pointer"
                >
                  الكل ({capList.length})
                </Button>
                <Button
                  type="button"
                  onClick={() => setCapFilter("in_progress")}
                  variant={capFilter === "in_progress" ? "default" : "outline"}
                  size="sm"
                  className="h-7 text-[11px] rounded-lg cursor-pointer text-info border-info/30"
                >
                  جارية
                </Button>
                <Button
                  type="button"
                  onClick={() => setCapFilter("overdue")}
                  variant={capFilter === "overdue" ? "default" : "outline"}
                  size="sm"
                  className="h-7 text-[11px] rounded-lg cursor-pointer text-destructive border-destructive/30"
                >
                  متأخرة
                </Button>
                <Button
                  type="button"
                  onClick={() => setCapFilter("verified_closed")}
                  variant={capFilter === "verified_closed" ? "default" : "outline"}
                  size="sm"
                  className="h-7 text-[11px] rounded-lg cursor-pointer text-success border-success/30"
                >
                  مغلقة
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right border-collapse">
                <thead>
                  <tr className="border-b border-border bg-secondary/30 text-muted-foreground font-bold">
                    <th className="p-2.5">رقم المرجع</th>
                    <th className="p-2.5">الملاحظة الرقابية والإجراء المصحح</th>
                    <th className="p-2.5">الإدارة والمسؤول</th>
                    <th className="p-2.5">المهلة والتقادم</th>
                    <th className="p-2.5">الخطورة</th>
                    <th className="p-2.5 text-center">حالة المتابعة (انقر للتبديل)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredCapList.map((item) => {
                    const statusBadgeClass =
                      item.status === "verified_closed"
                        ? "bg-success text-success-foreground"
                        : item.status === "overdue"
                        ? "bg-destructive text-destructive-foreground animate-pulse"
                        : item.status === "risk_accepted"
                        ? "bg-warning text-warning-foreground"
                        : "bg-info text-info-foreground";

                    const statusText =
                      item.status === "verified_closed"
                        ? "مغلق بعد التحقق ✅"
                        : item.status === "overdue"
                        ? "متأخر ومصعد ⚠️"
                        : item.status === "risk_accepted"
                        ? "خطر مقبول كتابياً 📋"
                        : "قيد المعالجة ⏳";

                    return (
                      <tr key={item.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="p-2.5 font-mono font-bold text-primary whitespace-nowrap">
                          {item.id}
                        </td>
                        <td className="p-2.5 space-y-1">
                          <span className="font-bold text-foreground block">{item.findingTitle}</span>
                          <span className="text-[11px] text-muted-foreground block line-clamp-2">
                            {item.remedialAction}
                          </span>
                        </td>
                        <td className="p-2.5 space-y-0.5 whitespace-nowrap">
                          <span className="font-bold text-foreground block">{item.department}</span>
                          <span className="text-[11px] text-muted-foreground block">{item.actionOwner}</span>
                        </td>
                        <td className="p-2.5 whitespace-nowrap space-y-0.5">
                          <span className="font-mono text-xs block">{item.targetDate}</span>
                          <span
                            className={cn(
                              "text-[10px] font-mono font-bold block",
                              item.daysAging > 60 ? "text-destructive" : "text-muted-foreground"
                            )}
                          >
                            التقادم: {item.daysAging} يوماً
                          </span>
                        </td>
                        <td className="p-2.5 whitespace-nowrap">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px] font-bold px-2 py-0.5",
                              item.severity === "high"
                                ? "border-destructive/40 text-destructive bg-destructive/10"
                                : item.severity === "medium"
                                ? "border-warning/40 text-warning bg-warning/10"
                                : "border-info/40 text-info bg-info/10"
                            )}
                          >
                            {item.severity === "high" ? "عالية الخطورة" : item.severity === "medium" ? "متوسطة" : "منخفضة"}
                          </Badge>
                        </td>
                        <td className="p-2.5 text-center whitespace-nowrap">
                          <Button
                            type="button"
                            onClick={() => cycleCapStatus(item.id)}
                            size="sm"
                            className={cn("text-xs font-bold h-7 px-2.5 rounded-lg cursor-pointer transition-all", statusBadgeClass)}
                          >
                            <span>{statusText}</span>
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Protocol of Verification Banner */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-2 text-xs">
              <span className="font-bold text-foreground block">
                بروتوكول التحقق المستقل لإغلاق الملاحظات (Standard 15.2):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-muted-foreground pt-1">
                <div className="p-2.5 rounded-lg bg-secondary/30 border border-border space-y-1">
                  <span className="font-bold text-foreground block">المرحلة 1: إشعار الإدارة</span>
                  <span>استلام إشعار رسمي من مالك الإجراء باكتمال المعالجة مصحوباً بالأدلة الداعمة.</span>
                </div>
                <div className="p-2.5 rounded-lg bg-secondary/30 border border-border space-y-1">
                  <span className="font-bold text-foreground block">المرحلة 2: الفحص اللاحق (Re-testing)</span>
                  <span>نزول مراجع ميداني لاختبار فاعلية الضابط الجديد وسحب عينة تأكيدية مستقلة.</span>
                </div>
                <div className="p-2.5 rounded-lg bg-secondary/30 border border-border space-y-1">
                  <span className="font-bold text-foreground block">المرحلة 3: الإقفال والتوثيق</span>
                  <span>توقيع مدير المراجعة على ورقة عمل المتابعة وتحديث السجل المركزي للجنة المراجعة.</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: QUARTERLY BOARD & AUDIT COMMITTEE CAE PACK SIMULATOR */}
      {/* ========================================================================= */}
      {currentTab === "board_reporting" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 space-y-4 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold">
                    معيار GIAS 11.3 & 11.4
                  </Badge>
                  <CardTitle className="text-base font-black text-foreground">
                    محاكي حزمة تقارير لجنة المراجعة الفصلية (Quarterly CAE Board Pack)
                  </CardTitle>
                </div>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  العرض الدوري الذي يقدمه رئيس المراجعة التنفيذي لأعضاء المجلس للإفصاح عن موقف الرقابة واستقلالية الوظيفة
                </CardDescription>
              </div>

              <Button
                type="button"
                onClick={handleCopyBoardDeckSummary}
                size="sm"
                className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ محاور العرض الفصلي للجنة المراجعة</span>
              </Button>
            </div>

            {/* Deck Navigation Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {[
                { id: "plan_delivery", label: "1. إنجاز الخطة السنوية", icon: Target },
                { id: "critical_findings", label: "2. الملاحظات الجوهرية العالقة", icon: AlertOctagon },
                { id: "risk_trends", label: "3. خريطة اتجاهات المخاطر", icon: TrendingUp },
                { id: "independence_charter", label: "4. إقرار الاستقلالية والميثاق", icon: ShieldCheck }
              ].map((section) => {
                const Icon = section.icon;
                const isSelected = boardSelectedDeckSection === section.id;
                return (
                  <Button
                    key={section.id}
                    type="button"
                    onClick={() => setBoardSelectedDeckSection(section.id)}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    className={cn(
                      "h-9 rounded-xl text-xs font-bold gap-1.5 cursor-pointer",
                      isSelected ? "bg-primary text-primary-foreground shadow-xs font-black" : "border-border text-muted-foreground"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{section.label}</span>
                  </Button>
                );
              })}
            </div>

            {/* Deck Content Area */}
            {boardSelectedDeckSection === "plan_delivery" && (
              <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-3 text-xs animate-in fade-in duration-150">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground block text-xs">
                    موقف تنفيذ الخطة السنوية المبنية على المخاطر لعام 2026:
                  </span>
                  <span className="font-mono font-black text-primary text-sm">
                    {boardAnnualPlanProgress}% مكتمل
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="w-full bg-secondary h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full transition-all duration-300 rounded-full"
                      style={{ width: `${boardAnnualPlanProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                    <span>14 مهمة مكتملة</span>
                    <span>3 مهمات قيد الفحص</span>
                    <span>5 مهمات مجدولة للربع الرابع</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-card border border-border space-y-1">
                    <span className="text-[10px] text-muted-foreground block font-bold">التكليفات الطارئة:</span>
                    <span className="text-sm font-black text-foreground">2 مهمة استثنائية</span>
                    <span className="text-[10px] text-muted-foreground block">بطلب مباشر من لجنة المراجعة</span>
                  </div>

                  <div className="p-3 rounded-lg bg-card border border-border space-y-1">
                    <span className="text-[10px] text-muted-foreground block font-bold">متوسط وقت إصدار التقرير:</span>
                    <span className="text-sm font-black text-foreground font-mono">14 يوم عمل</span>
                    <span className="text-[10px] text-success block font-bold">ضمن مؤشر الأداء المستهدف (15 يوماً)</span>
                  </div>

                  <div className="p-3 rounded-lg bg-card border border-border space-y-1">
                    <span className="text-[10px] text-muted-foreground block font-bold">كفاية الموارد والساعات:</span>
                    <span className="text-sm font-black text-foreground">مستقرة (92%)</span>
                    <span className="text-[10px] text-muted-foreground block">استهلاك 3,420 ساعة من 3,800</span>
                  </div>
                </div>
              </div>
            )}

            {boardSelectedDeckSection === "critical_findings" && (
              <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-3 text-xs animate-in fade-in duration-150">
                <span className="font-bold text-foreground block text-xs">
                  الملاحظات عالية الخطورة التي تستوجب إخطار المجلس (High Severity Issues):
                </span>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/20 flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-destructive/30 text-destructive text-[10px] font-bold">
                          متأخرة 95 يوماً
                        </Badge>
                        <span className="font-bold text-foreground text-xs">عدم إيقاف حسابات مستخدمين مستقيلين بنظام الفواتير</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        الإدارة المسؤولة: تقنية المعلومات والموارد البشرية • السبب: تأخر اعتماد الترقية التقنية للربط الآلي مع الدليل النشط.
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => toast.info("تم إدراج التوصية في مذكرة التصعيد الرسمية للجنة المراجعة")}
                      className="bg-destructive text-destructive-foreground text-[10px] font-bold h-7 rounded-lg cursor-pointer shrink-0"
                    >
                      تصعيد رسمي
                    </Button>
                  </div>

                  <div className="p-3 rounded-lg bg-card border border-border flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-warning/30 text-warning text-[10px] font-bold">
                          خطر مقبول كتابياً
                        </Badge>
                        <span className="font-bold text-foreground text-xs">نقص التغطية التأمينية على المخازن الطرفية</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        وافقت الإدارة التنفيذية على تحمل المخاطر؛ ويجب على لجنة المراجعة اعتماد قبول الخطر أو إلزام الإدارة بالتأمين.
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-[10px] font-mono shrink-0">
                      للمناقشة في الاجتماع
                    </Badge>
                  </div>
                </div>
              </div>
            )}

            {boardSelectedDeckSection === "risk_trends" && (
              <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-3 text-xs animate-in fade-in duration-150">
                <span className="font-bold text-foreground block text-xs">
                  خريطة اتجاهات المخاطر المؤسسية المستجدة (Risk Trends & Horizon Scanning):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-card border border-destructive/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">الأمن السيبراني والذكاء الاصطناعي</span>
                      <span className="text-destructive font-mono font-bold text-xs">↑ متصاعد</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      زيادة هجمات التصيد الاحتيالي ومخاطر تسريب البيانات عند استخدام أدوات الذكاء الاصطناعي العامة.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-card border border-warning/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">سلاسل الإمداد وموردي الطرف الثالث</span>
                      <span className="text-warning font-mono font-bold text-xs">↔ مستقر مرتفع</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      تذبذب أسعار الشحن البحري واعتماد المنشأة على موردين منفردين في قطع الغيار الاستراتيجية.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-card border border-success/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">الامتثال والحوكمة وضريبة القيمة المضافة</span>
                      <span className="text-success font-mono font-bold text-xs">↓ منخفض وتحت السيطرة</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      اكتمال الفوترة الإلكترونية ومواءمة كافة الإقرارات الضريبية والزكوية دون تسجيل أي غرامات.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {boardSelectedDeckSection === "independence_charter" && (
              <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-2.5 text-xs animate-in fade-in duration-150">
                <span className="font-bold text-foreground block text-xs">
                  إقرار الاستقلالية والموضوعية والالتزام بميثاق المراجعة:
                </span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  "يقر رئيس المراجعة التنفيذي (CAE) بكامل استقلالية إدارة المراجعة الداخلية أمام لجنة المراجعة ومجلس الإدارة؛ ويؤكد عدم وجود أي قيود تنظيمية، أو حجب للمعلومات، أو تضارب للمصالح لدى فريق العمل أعاق أداء مهام الفحص الرقابي باستقلالية وتجرد مهني تام خلال هذه الفترة."
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-border/80 text-[10px] text-muted-foreground font-mono">
                  <span>المعيار الدولي GIAS: Domain 3 (Standard 11.1 & 11.3)</span>
                  <span className="text-success font-bold">✓ الاستقلالية موثقة ومعتمدة</span>
                </div>
              </div>
            )}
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
                  المحاور التخصصية الأربعة لمرحلة التقارير والمتابعة (+200 XP)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                  انقر على كل محور لاستيعاب أركانه، مخرجه العملي، وتأشيره كمكتمل لاكتساب نقاط الخبرة
                </CardDescription>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-muted-foreground">
                <span>المحاور المكتملة:</span>
                <Badge variant="outline" className="border-primary/30 text-primary font-mono text-xs">
                  {[1, 2, 3, 4].filter(n => completedItems[`level_6_axis_${n}`]).length} / 4
                </Badge>
              </div>
            </div>

            {/* Axes Selector Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {REPORTING_FOLLOWUP_AXES.map((axis) => {
                const isSelected = selectedAxisNum === axis.number;
                const isCompleted = !!completedItems[`level_6_axis_${axis.number}`];
                const Icon = axis.icon;

                return (
                  <button
                    key={axis.number}
                    type="button"
                    onClick={() => setSelectedAxisNum(axis.number)}
                    className={cn(
                      "p-3 rounded-xl border text-right transition-all cursor-pointer space-y-1 relative",
                      isSelected
                        ? "bg-card border-primary shadow-xs ring-2 ring-primary/30"
                        : "bg-secondary/20 border-border hover:bg-secondary/40 hover:border-border/80"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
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
                    <Badge variant="outline" className="border-primary/40 text-primary text-xs font-bold">
                      {currentAxis.iiaStandardRef}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">المحور {currentAxis.number} من 4</span>
                  </div>
                  <h3 className="text-base font-black text-foreground">{currentAxis.title}</h3>
                  <p className="text-xs text-muted-foreground">{currentAxis.subtitle}</p>
                </div>

                <Button
                  type="button"
                  onClick={() => onMarkCompleted(`level_6_axis_${currentAxis.number}`, currentAxis.shortTitle)}
                  size="sm"
                  className={cn(
                    "text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0 transition-all",
                    completedItems[`level_6_axis_${currentAxis.number}`]
                      ? "bg-success text-success-foreground hover:bg-success/90"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {completedItems[`level_6_axis_${currentAxis.number}`] ? "تم إتقان المحور (مكتمل ✓)" : "تأشير كمكتمل (+50 XP)"}
                  </span>
                </Button>
              </div>

              {/* Core Concept & Golden Rule */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-primary block text-xs">المفهوم الجوهري (Core Concept):</span>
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
                        <span className="text-primary font-bold">{idx + 1}.</span>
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
              <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-2.5 text-xs">
                <Award className="w-4 h-4 text-primary shrink-0" />
                <span className="text-foreground">
                  <strong className="text-primary ml-1">القاعدة الذهبية:</strong>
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
            بعد إتقان صياغة التقارير التنفيذية ومتابعة خطط المعالجة ورفع التقارير للقيادة، انتقل إلى{" "}
            <strong>المحطة 07: تقييم الجودة والاعتماد المهني (برنامج ضمان وتحسين الجودة QAIP، التقييم الداخلي والخارجي، وخطة التحسين)</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(7)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال لتقييم الجودة والاعتماد (المحطة 07)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
