// src/components/internal-audit/InternalAuditFieldworkExecutionGuide.tsx
// Comprehensive Pedagogical Guide for Step 5: Fieldwork Execution
// (تنفيذ المهمات الميدانية: برامج المراجعة، أوراق العمل، الاختبارات، الأدلة، الملاحظات، والتوصيات)
// Fully aligned with IIA Global Internal Audit Standards (GIAS 2024 - Domain 5: Performing Internal Audit Services,
// Standards 13.1, 13.2, 14.1, 14.2, 14.4), COSO Internal Control Framework, and Corporate Governance Frameworks.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileCheck,
  CheckCircle2,
  FileText,
  Layers,
  BrainCircuit,
  Search,
  Scale,
  Award,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  Copy,
  Download,
  ArrowRight,
  ArrowLeft,
  Check,
  Target,
  Users,
  Eye,
  Workflow,
  ClipboardList,
  FolderOpen,
  Calendar,
  Clock,
  Briefcase,
  ExternalLink,
  Plus,
  RotateCcw,
  FileSpreadsheet,
  Zap,
  HelpCircle,
  Hash,
  Paperclip,
  BookmarkCheck,
  Percent
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import AuditSampleSizeCalculator from "./AuditSampleSizeCalculator";
import WalkthroughInterviewSimulator from "./WalkthroughInterviewSimulator";

// ---------------------------------------------------------------------------
// TYPES & DATA DEFINITIONS
// ---------------------------------------------------------------------------

export interface FieldworkAxis {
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

export const FIELDWORK_AXES: FieldworkAxis[] = [
  {
    number: 1,
    title: "برامج المراجعة التفصيلية وتصميم إجراءات الفحص (Audit Programs & Procedures)",
    shortTitle: "برامج المراجعة وتصميم الفحص",
    subtitle: "ترجمة مخاطر RCM إلى خطوات تدقيق إجرائية واضحة ومحددة المعايير والمسؤوليات",
    icon: ClipboardList,
    coreConcept: "برنامج المراجعة هو خارطة الطريق التنفيذية للمهمة؛ يحدد الأهداف الرقابية، الخطوات الإجرائية التفصيلية، مصادر البيانات، حجم العينات، ونوع الاختبار (تصميم TOD أو فاعلية TOE).",
    whyItMatters: "النزول الميداني دون برنامج عمل معتمد يؤدي إلى تشتت فريق التدقيق، إغفال نقاط رقابية جوهرية، وهدر الوقت في فحوصات شكلية لا تعالج المخاطر المستهدفة.",
    practicalSteps: [
      "اشتقاق إجراءات الفحص مباشرة من الضوابط المحددة في مصفوفة المخاطر والرقابة (RCM).",
      "تحديد نوع الفحص: اختبار ملائمة التصميم (TOD) أو اختبار الفاعلية التشغيلية (TOE).",
      "تحديد مجتمع الفحص، أسلوب المعاينة، وحجم العينة المبرر إحصائياً.",
      "توزيع المهام بين أعضاء الفريق وربط كل إجراء بتاريخ استحقاق ومراجع مسؤول."
    ],
    mandatoryRequirements: [
      "إلزامية اعتماد برنامج العمل من مدير المهمة قبل بدء الفحص الميداني وفق معيار GIAS 13.2.",
      "توثيق أي تعديل يطرأ على برنامج العمل أثناء الميدان مع بيان المبرر المهني.",
      "مواءمة الإجراءات مع نطاق المهمة وأهدافها المصرح بها في إشعار التدقيق."
    ],
    deliverable: "برنامج المراجعة الميداني المعتمد (Detailed Audit Program)",
    iiaStandardRef: "Domain 5: Standard 13.2 (Engagement Work Program)",
    goldenRule: "برنامج المراجعة المتقن يحمي الفريق من التشتت ويضمن عدم سقوط أي خطر جوهري من الفحص."
  },
  {
    number: 2,
    title: "أوراق العمل والتوثيق والربط التقاطعي (Workpapers & Cross-Referencing)",
    shortTitle: "أوراق العمل والتوثيق الميداني",
    subtitle: "هيكلة أدلة الفحص، الترقيم القياسي، وتوثيق الاستنتاجات لضمان قابلية إعادة الأداء",
    icon: FileText,
    coreConcept: "أوراق العمل هي السجل التاريخي والقانوني الموثق لكافة الإجراءات المنفذة والأدلة المتحصل عليها والاستنتاجات التي بُني عليها التقرير، وهي ملكية حصرية لإدارة المراجعة الداخلية.",
    whyItMatters: "إذا لم يُوثّق الإجراء، فيُعد مهنياً وقانونياً كأنه لم يُنفّذ؛ كما أن أوراق العمل الضعيفة تُسقط مصداقية الملاحظات وتُعرّض الإدارة لانتقادات لجان المراجعة والمراجع الخارجي.",
    practicalSteps: [
      "استخدام هيكل الترقيم القياسي المعتمد للملفات (مثل: WP-PR-01 لإجراءات المشتريات).",
      "توثيق كافة عناصر ورقة العمل: الهدف، النطاق، مصدر البيانات، الخطوات، والنتائج.",
      "الربط التقاطعي (Cross-Referencing) الدقيق بين العينات والمستندات الثبوتية ومسودة الملاحظات.",
      "إتمام التوقيع الرقمي للمعد (Prepared by) والمشرف المعتمد (Reviewed by)."
    ],
    mandatoryRequirements: [
      "توثيق أوراق العمل بدقة تتيح لمراجع كفء آخر إعادة تنفيذ الإجراء والوصول لنفس النتيجة وفق معيار GIAS 13.1.",
      "حماية سرية أوراق العمل وأرشفتها بنظام آمن يمنع التعديل غير المصرح به بعد الإغلاق.",
      "إلزامية مراجعة المشرف وتوقيعه على كل ورقة عمل قبل إصدار المسودة."
    ],
    deliverable: "ملف أوراق العمل الميدانية المقفلة والمفهرسة (Indexed Working Papers File)",
    iiaStandardRef: "Domain 5: Standard 13.1 (Engagement Documentation)",
    goldenRule: "ما لم يُوثّق، لم يُراجع (If it wasn't documented, it wasn't done)."
  },
  {
    number: 3,
    title: "أساليب الاختبار الرقابي وجمع الأدلة الموثوقة (Testing Methods & Evidence)",
    shortTitle: "أساليب الاختبار والأدلة الرقابية",
    subtitle: "تطبيق أساليب الفحص الأربعة، تقييم موثوقية وكفاية الأدلة، وكشف الانحرافات",
    icon: Scale,
    coreConcept: "تنفيذ اختبارات التصميم والتشغيل عبر الأساليب الأربعة (الاستفسار، الملاحظة، الفحص المستندي، وإعادة الأداء) لجمع أدلة كافية وموثوقة وذات صلة تثبت كفاءة أو ضعف الضابط.",
    whyItMatters: "الاعتماد على إفادات شفهية فقط دون فحص مستندي أو إعادة أداء يوقع المراجع في فخ التضليل وتبرئة ضوابط معطلة فعلياً تتسبب لاحقاً في احتيال أو خسائر.",
    practicalSteps: [
      "المقابلة والاستفسار (Inquiry) مع الممارسين لفهم مسار المعاملات الواقعي.",
      "الملاحظة المباشرة (Observation) لحضور لجان المظاريف أو الجرد المفاجئ بالعين المجردة.",
      "الفحص المستندي (Inspection) لعينة المعاملات بمطابقة الفاتورة مع أمر الشراء وسند الاستلام.",
      "إعادة الأداء المستقل (Reperformance) لحسابات المخصصات، والرواتب، والضرائب."
    ],
    mandatoryRequirements: [
      "التأكد من استيفاء الأدلة لخصائصها الأربع: كافية (Sufficient)، موثوقة (Reliable)، ذات صلة (Relevant)، ومفيدة (Useful) وفق معيار GIAS 14.2.",
      "إعطاء الأولوية للأدلة المستخرجة مباشرة من النظم الآلية والأطراف الخارجية المستقلة.",
      "تبرير حجم العينات ونتائج الاختبار الإحصائي وتوثيق معدل الانحراف المقبول."
    ],
    deliverable: "سجل نتائج اختبارات الضوابط والأدلة الثبوتية (Control Testing Matrix & Evidence)",
    iiaStandardRef: "Domain 5: Standard 14.2 (Analyses and Potential Engagement Findings)",
    goldenRule: "الدليل الأقوى هو الذي يتحقق منه المراجع بنفسه أو يستقيه من مصدر مستقل عن الخاضع للفحص."
  },
  {
    number: 4,
    title: "صياغة الملاحظات (5 C's) والتوصيات وخطط المعالجة (Findings & Recommendations)",
    shortTitle: "صياغة الملاحظات والتوصيات (5 C's)",
    subtitle: "بناء الملاحظة بأركانها الخمسة الذهبية وتحليل السبب الجذري وربطها بخطة عمل تنفيذية",
    icon: Award,
    coreConcept: "صياغة كل فجوة أو انحراف رقابي وفق الهيكل الخماسي القياسي: الحالة (Condition)، المعيار (Criteria)، السبب الجذري (Cause)، الأثر (Consequence)، والتوصية الذكية (Corrective Action).",
    whyItMatters: "الملاحظة الضعيفة غير مكتملة الأركان تثير الجدل العقيم مع الإدارة التنفيذية، وتغفل معالجة الجذور الحقيقية للمشكلة، مما يؤدي لتكرار نفس الخطأ مستقبلاً.",
    practicalSteps: [
      "وصف الحالة الواقعية المرصودة بدقة دون مبالغة مع ذكر حجم العينة وقيمة الانحراف.",
      "الاستناد إلى معيار صريح ومعتمد (لائحة، سياسة داخلية، معيار محاسبي، أو نظام حكومي).",
      "استخدام تقنية 'لماذا الخماسية' (5 Whys) للوصول للسبب الجذري الحقيقي وتجاوز الأعراض.",
      "قياس الأثر المالي والتشغيلي المحتمل أو الفعلي لبيان خطورة الملاحظة.",
      "صياغة توصية ذكية محددة، قابلة للقياس، واقعية، ومرتبطة بمسؤول وتاريخ إغلاق محدد."
    ],
    mandatoryRequirements: [
      "الالتزام بالأركان الخمسة الذهبية وفق معيار GIAS 14.4 في كافة الملاحظات المقدمة.",
      "مناقشة الملاحظة مع الإدارة الخاضعة للفحص وأخذ ردهم وخطة عملهم قبل التقرير النهائي.",
      "تحديد مسؤول تنفيذي صريح وتاريخ مستهدف للإغلاق لكل توصية معتمدة."
    ],
    deliverable: "سجل الملاحظات الرقابية المصاغة بالأركان الخمسة ومصفوفة CAP المعتمدة",
    iiaStandardRef: "Domain 5: Standard 14.4 (Recommendation or Action Plan Formulation)",
    goldenRule: "المراجع المحترف لا يكتفي بالإشارة إلى المرض، بل يشخص سببه الجذري ويصف العلاج الحاسم."
  }
];

// ---------------------------------------------------------------------------
// INTERACTIVE AUDIT PROGRAM PROCEDURES DATA
// ---------------------------------------------------------------------------
export interface ProgramProcedureItem {
  id: string;
  stepNumber: number;
  area: string;
  controlObjective: string;
  auditProcedure: string;
  testType: "اختبار ملائمة التصميم (TOD)" | "اختبار فاعلية التشغيل (TOE)" | "فحص تحليلي جوهري" | "إعادة أداء مستقل";
  samplingMethod: string;
  sampleSize: number;
  status: "completed" | "in_progress" | "finding_noted" | "pending";
  assignedAuditor: string;
  findingDraftSnippet?: string;
}

export const INITIAL_AUDIT_PROGRAM: ProgramProcedureItem[] = [
  {
    id: "PR-01",
    stepNumber: 1,
    area: "المشتريات وسلاسل الإمداد",
    controlObjective: "التحقق من حظر الشراء المباشر دون منافسة نظامية وتطبيق حدود التفويض المعتمدة.",
    auditProcedure: "فحص عينة من أوامر الشراء التي تتجاوز 100,000 ريال والتحقق من وجود 3 عروض أسعار ومحضر ترسية معتمد.",
    testType: "اختبار فاعلية التشغيل (TOE)",
    samplingMethod: "عينة عشوائية طبقية",
    sampleSize: 25,
    status: "finding_noted",
    assignedAuditor: "مراجع أول / سارة العتيبي",
    findingDraftSnippet: "رصد إصدار أوامر شراء تجاوزت 100 ألف ريال دون استيفاء عروض أسعار تنافسية مخالفة للائحة المشتريات."
  },
  {
    id: "PR-02",
    stepNumber: 2,
    area: "المشتريات وسلاسل الإمداد",
    controlObjective: "التحقق من عدم تجزئة أوامر الشراء للالتفاف على صلاحيات الاعتماد (Order Splitting).",
    auditProcedure: "استخراج تقرير أوامر الشراء الصادرة لنفس المورد خلال فترات متقاربة (أقل من 15 يوماً) وتحليلها برمجياً.",
    testType: "فحص تحليلي جوهري",
    samplingMethod: "فحص المجتمع الكامل (100% CAATs)",
    sampleSize: 412,
    status: "completed",
    assignedAuditor: "مراجع أول / سارة العتيبي"
  },
  {
    id: "PR-03",
    stepNumber: 3,
    area: "الخزينة والمدفوعات",
    controlObjective: "التحقق من وجود المطابقة الثلاثية الآلية قبل صرف أي مستحقات للموردين.",
    auditProcedure: "فحص الربط الآلي في نظام ERP للتأكد من مطابقة (أمر الشراء + إشعار الاستلام المخزني + فاتورة المورد) قبل الصرف.",
    testType: "اختبار ملائمة التصميم (TOD)",
    samplingMethod: "فحص تتبعي (Walkthrough - معاملة واحدة)",
    sampleSize: 1,
    status: "completed",
    assignedAuditor: "مراجع عمليات / خالد الشمري"
  },
  {
    id: "PR-04",
    stepNumber: 4,
    area: "الخزينة والمدفوعات",
    controlObjective: "التحقق من التسوية البنكية الشهرية واعتمادها من مسؤول مستقل عن منفذي التحويلات.",
    auditProcedure: "مطابقة كشوف حسابات البنوك مع دفاتر الأستاذ العام واختبار بنود التسوية المعلقة لأكثر من 30 يوماً.",
    testType: "اختبار فاعلية التشغيل (TOE)",
    samplingMethod: "عينة دورية (12 شهراً لكافة الحسابات)",
    sampleSize: 36,
    status: "completed",
    assignedAuditor: "مراجع عمليات / خالد الشمري"
  },
  {
    id: "PR-05",
    stepNumber: 5,
    area: "المستودعات والمخزون",
    controlObjective: "التحقق من وجود جرد فعلي دوري ومفاجئ ومطابقة الرصيد الدفتري مع الفعلي.",
    auditProcedure: "حضور لجان الجرد المفاجئ وإعادة عد عينة من الأصناف الراكدة وسريعة الحركة ومطابقتها بالنظام.",
    testType: "اختبار فاعلية التشغيل (TOE)",
    samplingMethod: "عينة حكمية حسب الأهمية النسبية",
    sampleSize: 40,
    status: "in_progress",
    assignedAuditor: "مراجع ميداني / فهد الدوسري"
  },
  {
    id: "PR-06",
    stepNumber: 6,
    area: "صلاحيات النظم الرقمية (ERP)",
    controlObjective: "التحقق من التعطيل الفوري لحسابات الموظفين المنتهية خدماتهم ومنع تضارب الصلاحيات (SOD).",
    auditProcedure: "مطابقة قائمة الموظفين المفصولين خلال العام مع سجل المستخدمين النشطين في نظام ERP وصلاحيات الصرف.",
    testType: "فحص تحليلي جوهري",
    samplingMethod: "مطابقة تقاطعية شاملة (100%)",
    sampleSize: 68,
    status: "finding_noted",
    assignedAuditor: "مراجع تقنية ونظم / م. عمر فاروق",
    findingDraftSnippet: "استمرار 7 حسابات مستخدمين نشطة لموظفين منتهية خدماتهم يمتلكون صلاحيات صرف مالي على نظام SAP."
  },
  {
    id: "PR-07",
    stepNumber: 7,
    area: "المبيعات والإيرادات",
    controlObjective: "التحقق من تطبيق السقوف الائتمانية والاعتراف بالإيرادات وفق معيار IFRS 15.",
    auditProcedure: "فحص عينة من فواتير المبيعات الآجلة ومطابقة السقوف الائتمانية المعتمدة مع أرصدة العملاء الحالية.",
    testType: "اختبار فاعلية التشغيل (TOE)",
    samplingMethod: "عينة احتمالية تناسب الحجم (MUS)",
    sampleSize: 30,
    status: "completed",
    assignedAuditor: "مراجع عمليات / نورة القحطاني"
  },
  {
    id: "PR-08",
    stepNumber: 8,
    area: "الموارد البشرية والرواتب",
    controlObjective: "التحقق من سلامة احتساب مكافأة نهاية الخدمة ومطابقة مسيرات الرواتب بالتأمينات الاجتماعية.",
    auditProcedure: "إعادة احتساب مخصص نهاية الخدمة لعينة من الموظفين المنتهية خدماتهم ومطابقة مسيرات الرواتب بنظام مدد/GOSI.",
    testType: "إعادة أداء مستقل",
    samplingMethod: "عينة عشوائية طبقية",
    sampleSize: 20,
    status: "completed",
    assignedAuditor: "مراجع أول / سارة العتيبي"
  }
];

// ---------------------------------------------------------------------------
// THE 5 C'S PRESET TEMPLATES
// ---------------------------------------------------------------------------
export interface FindingPreset {
  id: string;
  title: string;
  area: string;
  condition: string;
  criteria: string;
  cause: string;
  consequence: string;
  recommendation: string;
  actionOwner: string;
  targetTimeline: string;
  financialExposureSAR: number;
  severity: "حرج" | "مرتفع" | "متوسط" | "منخفض";
}

export const FINDINGS_PRESETS: FindingPreset[] = [
  {
    id: "fnd-split",
    title: "تجزئة أوامر الشراء للالتفاف على سقف صلاحيات الترسية والمنافسة العامة",
    area: "إدارة المشتريات وسلاسل الإمداد",
    condition: "رصد إصدار 14 أمر شراء متزامناً لنفس المورد (شركة الأفق للتقنية) خلال شهر واحد بقيمة إجمالية بلغت 1.38 مليون ريال، حيث حُددت قيمة كل أمر بما يقل عن 100,000 ريال لتفادي سقف المنافسة العامة المحدد بلائحة المشتريات.",
    criteria: "تنص المادة 18 من لائحة المشتريات المعتمدة على حظر تجزئة أوامر الشراء بقصد الالتفاف على الصلاحيات أو تجاوز متطلبات المنافسة الرسمية المعتمدة من لجنة المناقصات.",
    cause: "غياب الفلترة والرقابة الآلية بنظام ERP لمنع إصدار أوامر متعددة لنفس المورد متقاربة التواريخ، بالإضافة إلى ضغط إدارات الطلب لتسريع التوريد دون انتظار دورة المنافسة النظامية.",
    consequence: "حرمان الشركة من الحصول على وفورات الحجم والخصومات التنافسية (تُقدّر بـ 120 ألف ريال)، ونشوء خطر تركيز المشتريات وشبهات التواطؤ والمحاباة مع موردين محددين.",
    recommendation: "تفعيل الرقابة التلقائية المانعة في نظام ERP لدمج الطلبات وتنبيه إدارة المراجعة عند تكرار الشراء من نفس المورد خلال 30 يوماً، والالتزام برفع أي احتياج مجمع يزيد عن 100 ألف ريال للجنة المناقصات.",
    actionOwner: "مدير المشتريات العام بالتنسيق مع مدير النظم والتقنية",
    targetTimeline: "2026-06-30",
    financialExposureSAR: 1380000,
    severity: "مرتفع"
  },
  {
    id: "fnd-erp",
    title: "استمرار صلاحيات دخول نشطة لموظفين مستقيلين على نظام ERP المالي",
    area: "تقنية المعلومات والأمن السيبراني / المالية",
    condition: "تبين من فحص قائمة الموظفين المنتهية خدماتهم خلال الربع الثاني (23 موظفاً) استمرار تفعيل 7 حسابات مستخدمين نشطة على نظام SAP المالي، من بينهم محاسب رئيسي ومسؤول مشتريات يمتلكان صلاحيات تعديل بيانات الموردين وإنشاء سندات الصرف.",
    criteria: "معيار أمن المعلومات الوطني (ECC-1:2018) وسياسة الأمن السيبراني الداخلية (البند 6.4) تلزم بتعطيل حسابات الموظفين المنتهية خدماتهم فورياً وبحد أقصى نهاية يوم العمل الأخير للموظف.",
    cause: "عدم وجود ربط آلي بين نظام شؤون الموظفين (HRMS) ونظام الهويات والصلاحيات (Active Directory / SAP)، والاعتماد على إشعار يدوي عبر البريد الإلكتروني لم يُرسل بسبب غياب الإجراء المنظم لمخالصة الموظف.",
    consequence: "خطر جسيم يتمثل في إمكانية اختراق النظام أو تمرير عمليات مالية غير مصرح بها أو تعديل أرقام الحسابات البنكية للموردين، وانكشاف الشركة لمخالفات تنظيمية مع جهات الرقابة ومعايير أمن المعلومات (ISO 27001 & NCA).",
    recommendation: "أتمتة عملية إيقاف الحسابات فور اعتماد المخالصة بنظام HRMS آلياً، وتطبيق مراجعة دورية ربع سنوية لحسابات المستخدمين النشطين ومطابقتها مع قائمة الموارد البشرية الفعلية.",
    actionOwner: "رئيس تقنية المعلومات بالتنسيق مع مدير الموارد البشرية",
    targetTimeline: "2026-05-15",
    financialExposureSAR: 2500000,
    severity: "حرج"
  },
  {
    id: "fnd-advance",
    title: "تراكم السلف المؤقتة العالقة دون تسوية نظامية تتجاوز المدد المعتمدة",
    area: "الإدارة المالية والخزينة",
    condition: "وجود سلف مالية مؤقتة عالقة بذمة 12 موظفاً بإجمالي 485,000 ريال تجاوزت مدة صرفها 90 يوماً دون تقديم فواتير ومستندات التسوية، ومنح سلف جديدة لموظفين لم يقوموا بتسوية سلفهم السابقة.",
    criteria: "المادة 22 من اللائحة المالية المعتمدة تقضي بوجوب تسوية السلفة المؤقتة خلال 15 يوماً من انتهاء الغرض منها، وتمنع صراحة صرف أي سلفة جديدة لنفس الشخص قبل إقفال وتصفية السلفة السابقة بالكامل.",
    cause: "غياب المتابعة الدورية من قسم الحسابات، واستثناء الصرف بتوجيهات شفهية دون اعتراض نظامي من المراقب المالي، مع عدم تفعيل خاصية حظر الصرف التلقائي في النظام.",
    consequence: "تجميد سيولة مالية للشركة دون عائد، وصعوبة استرداد الأموال في حال انتهاء خدمات بعض الموظفين، مع احتمالية استخدام أموال المنشأة في أغراض شخصية غير مصرح بها.",
    recommendation: "تفعيل قفل النظام لعدم صرف أي سلفة جديدة آلياً قبل إغلاق السابقة، وخصم السلف العالقة المتجاوزة لـ 60 يوماً من الرواتب الشهرية بموجب المادة 24 من اللائحة المالية.",
    actionOwner: "المدير المالي بالتنسيق مع مدير الموارد البشرية",
    targetTimeline: "2026-05-30",
    financialExposureSAR: 485000,
    severity: "متوسط"
  },
  {
    id: "fnd-credit",
    title: "تجاوز السقوف الائتمانية للعملاء دون موافقة لجنة الائتمان",
    area: "المبيعات وإدارة الإيرادات",
    condition: "شحن بضائع لـ 5 عملاء تجاوزت مديونياتهم السقوف الائتمانية المعتمدة بإجمالي 2.1 مليون ريال، دون الحصول على استثناء معتمد من لجنة الائتمان أو ضمانات بنكية كافية.",
    criteria: "المادة 14 من لائحة الائتمان تلزم بإيقاف الشحن التلقائي فور وصول العميل لـ 100% من سقفه أو تأخره عن السداد لأكثر من 45 يوماً.",
    cause: "تعطيل ميزة الوقف الآلي في نظام ERP وصلاحية التجاوز اليدوي الممنوحة لمدير المبيعات دون مراجعة ائتمانية مستقلة.",
    consequence: "تعثر تحصيل 1.4 مليون ريال وزيادة مخصص الديون المشكوك في تحصيلها بموجب معيار IFRS 9.",
    recommendation: "إلغاء خاصية التجاوز اليدوي وحظر الشحن التلقائي في النظام إلا بعد إرفاق موافقة خطية من لجنة الائتمان والمدير المالي.",
    actionOwner: "مدير عام المبيعات بالتنسيق مع المدير المالي",
    targetTimeline: "2026-06-15",
    financialExposureSAR: 2100000,
    severity: "مرتفع"
  }
];

// CSV Utility with UTF-8 BOM for Arabic compatibility in Excel
function downloadCsvWithBom(filename: string, headers: string[], rows: (string | number)[][]) {
  const csvContent =
    "\uFEFF" +
    [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    ].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ---------------------------------------------------------------------------
// PROPS INTERFACE
// ---------------------------------------------------------------------------
interface InternalAuditFieldworkExecutionGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (lvl: number) => void;
}

export default function InternalAuditFieldworkExecutionGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditFieldworkExecutionGuideProps) {
  // Audit Program State
  const [auditProgram, setAuditProgram] = useState<ProgramProcedureItem[]>(INITIAL_AUDIT_PROGRAM);

  // Selected 5 C's Preset
  const [selectedPresetId, setSelectedPresetId] = useState<string>("fnd-split");
  const currentPreset = useMemo(() => {
    return FINDINGS_PRESETS.find(p => p.id === selectedPresetId) || FINDINGS_PRESETS[0];
  }, [selectedPresetId]);

  // Interactive 5 C's Customizer State
  const [fndTitle, setFndTitle] = useState(currentPreset.title);
  const [fndArea, setFndArea] = useState(currentPreset.area);
  const [fndCondition, setFndCondition] = useState(currentPreset.condition);
  const [fndCriteria, setFndCriteria] = useState(currentPreset.criteria);
  const [fndCause, setFndCause] = useState(currentPreset.cause);
  const [fndConsequence, setFndConsequence] = useState(currentPreset.consequence);
  const [fndRecommendation, setFndRecommendation] = useState(currentPreset.recommendation);
  const [fndActionOwner, setFndActionOwner] = useState(currentPreset.actionOwner);
  const [fndTimeline, setFndTimeline] = useState(currentPreset.targetTimeline);
  const [fndSeverity, setFndSeverity] = useState<"حرج" | "مرتفع" | "متوسط" | "منخفض">(currentPreset.severity);
  const [fndExposureSAR, setFndExposureSAR] = useState<number>(currentPreset.financialExposureSAR);

  // Synchronize when preset changes
  const handleSelectPreset = (preset: FindingPreset) => {
    setSelectedPresetId(preset.id);
    setFndTitle(preset.title);
    setFndArea(preset.area);
    setFndCondition(preset.condition);
    setFndCriteria(preset.criteria);
    setFndCause(preset.cause);
    setFndConsequence(preset.consequence);
    setFndRecommendation(preset.recommendation);
    setFndActionOwner(preset.actionOwner);
    setFndTimeline(preset.targetTimeline);
    setFndSeverity(preset.severity);
    setFndExposureSAR(preset.financialExposureSAR);
    toast.info(`تم تحميل نموذج الملاحظة: "${preset.title}"`);
  };

  // Toggle procedure status in Audit Program
  const cycleProcedureStatus = (procId: string) => {
    setAuditProgram(prev => prev.map(item => {
      if (item.id !== procId) return item;
      const nextStatusMap: Record<string, ProgramProcedureItem["status"]> = {
        pending: "in_progress",
        in_progress: "completed",
        completed: "finding_noted",
        finding_noted: "pending"
      };
      const nextStatus = nextStatusMap[item.status] || "pending";
      toast.info(`تحديث حالة الإجراء ${item.id} إلى: ${
        nextStatus === "completed" ? "مكتمل ✓" :
        nextStatus === "finding_noted" ? "رُصدت ملاحظة ⚠️" :
        nextStatus === "in_progress" ? "قيد الفحص" : "معلق"
      }`);

      // If user marks as finding noted, offer instant transition to 5 C's
      if (nextStatus === "finding_noted" && item.findingDraftSnippet) {
        setFndTitle(`ملاحظة رقابية ناتجة عن إجراء [${item.id}]: ${item.controlObjective}`);
        setFndCondition(item.findingDraftSnippet);
        setFndArea(item.area);
      }

      return { ...item, status: nextStatus };
    }));
  };

  // Workpaper interactive state
  const [wpRef, setWpRef] = useState("WP-PROC-2026-01");
  const [wpTitle, setWpTitle] = useState("فحص عينات أوامر الشراء المباشرة ومطابقة عروض الأسعار التنافسية");
  const [wpDepartment, setWpDepartment] = useState("إدارة المشتريات وسلاسل الإمداد");
  const [wpAuditor, setWpAuditor] = useState("سارة العتيبي (مراجع أول)");
  const [wpReviewer, setWpReviewer] = useState("عبدالله الشريف (مدير المراجعة)");
  const [wpSampleSize, setWpSampleSize] = useState(25);
  const [wpExceptionsFound, setWpExceptionsFound] = useState(3);
  const [wpDataSource, setWpDataSource] = useState("نظام SAP ERP - تقرير سجل أوامر الشراء ME2M لعام 2026");
  const [wpConclusion, setWpConclusion] = useState("الضابط غير فعال جزئياً؛ تم رصد 3 حالات تجزئة لأوامر الشراء بهدف الالتفاف على سقف الصلاحيات والمنافسة العامة، مما يستوجب قيد ملاحظة رقابية وصياغتها وفق الأركان الخمسة.");

  // Evidence Cross-Referencing Table State
  const [crossRefEvidences, setCrossRefEvidences] = useState([
    { refCode: "REF-PO-8821", docTitle: "أمر شراء مباشر رقم PO-8821 بقيمة 94,000 ريال", verified: true, source: "نظام المشتريات SAP" },
    { refCode: "REF-PO-8829", docTitle: "أمر شراء مباشر رقم PO-8829 لنفس المورد بعد 4 أيام بقيمة 96,000 ريال", verified: true, source: "نظام المشتريات SAP" },
    { refCode: "REF-GRN-4412", docTitle: "محضر استلام مستودعي وإدخال البضاعة للمخزن الرئيسي", verified: true, source: "نظام المخازن WMS" },
    { refCode: "REF-INV-9930", docTitle: "فاتورة ضريبية إلكترونية من منصة فاتورة (ZATCA)", verified: true, source: "بوابة زاتكا الإلكترونية" }
  ]);

  // Evidence Quality Calculator State
  const [pillarSufficient, setPillarSufficient] = useState(90);
  const [pillarReliable, setPillarReliable] = useState(95);
  const [pillarRelevant, setPillarRelevant] = useState(90);
  const [pillarUseful, setPillarUseful] = useState(85);

  const evidenceOverallScore = Math.round((pillarSufficient + pillarReliable + pillarRelevant + pillarUseful) / 4);
  const evidenceGrade = useMemo(() => {
    if (evidenceOverallScore >= 90) return { label: "ممتاز (AAA)", color: "text-success", desc: "أدلة قطعية ومستقلة تدعم الملاحظة بقوة أمام لجنة المراجعة" };
    if (evidenceOverallScore >= 75) return { label: "جيد جداً (AA)", color: "text-primary", desc: "أدلة موثوقة ومقبولة مع الحاجة لتعزيز بعض المستندات" };
    if (evidenceOverallScore >= 60) return { label: "مقبول (A)", color: "text-warning", desc: "أدلة تحتاج لمزيد من الفحص المستندي وإعادة الأداء" };
    return { label: "يحتاج تدعيم", color: "text-destructive", desc: "الأدلة غير كافية ويجب استكمال فحص العينات" };
  }, [evidenceOverallScore]);

  // Export Workpaper to /workpapers
  const handleExportWorkpaperToLiveModule = () => {
    const payload = {
      id: `WP-${Date.now()}`,
      code: wpRef,
      title: wpTitle,
      department: wpDepartment,
      preparedBy: wpAuditor,
      reviewedBy: wpReviewer,
      datePrepared: new Date().toISOString().split("T")[0],
      sampleSize: wpSampleSize,
      exceptionsFound: wpExceptionsFound,
      objective: "فحص ومطابقة كفاءة الضوابط الرقابية واستيفاء عروض الأسعار والتفويض",
      scope: wpDataSource,
      criteria: "المادة 18 من لائحة المشتريات المعتمدة وحدود تفويض الصلاحيات DOA",
      condition: `تم فحص عينة من ${wpSampleSize} أمر شراء ورصد ${wpExceptionsFound} حالات تجزئة غير نظامية.`,
      cause: "عدم تفعيل الرقابة التلقائية المانعة بنظام ERP وضغط سرعة التوريد.",
      consequence: "خسارة وفورات الحجم ونشوء خطر التواطؤ ومحاباة الموردين.",
      correctiveAction: "تفعيل القفل الآلي للتجزئة في النظام ودمج الطلبات في منافسات عامة.",
      status: "معتمد",
      riskRating: "مرتفع",
      financialExposureSAR: 1380000,
      evidenceIds: crossRefEvidences.map(e => e.refCode),
      exportedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("ia_workpaper_imported_from_map", JSON.stringify(payload));
      toast.success("تم تصدير ورقة العمل بنجاح إلى نظام أوراق العمل الميداني (/workpapers)!", {
        description: `تم حفظ [${wpRef}] بربطها التقاطعي مع ${crossRefEvidences.length} أدلة ثبوتية.`,
        action: {
          label: "فتح أوراق العمل",
          onClick: () => {
            window.location.href = "/workpapers";
          }
        }
      });
    } catch {
      toast.error("حدث خطأ أثناء تصدير ورقة العمل");
    }
  };

  // Export Finding to /findings
  const handleExportFindingToLiveRegister = () => {
    const findingItem = {
      id: `F-MAP-${Math.floor(Math.random() * 900) + 100}`,
      title: fndTitle,
      department: fndArea.split("/")[0].trim(),
      auditor: wpAuditor,
      auditRef: wpRef,
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
      dueDate: fndTimeline,
      currentState: fndCondition,
      criteria: fndCriteria,
      rootCause: fndCause,
      impact: fndConsequence,
      recommendation: fndRecommendation,
      impactScore: fndSeverity === "حرج" ? 5 : fndSeverity === "مرتفع" ? 4 : 3,
      likelihoodScore: fndSeverity === "حرج" ? 5 : fndSeverity === "مرتفع" ? 4 : 3,
      riskLevel: fndSeverity === "حرج" ? "حرج" : fndSeverity === "مرتفع" ? "عالي" : "متوسط",
      riskScore: fndSeverity === "حرج" ? 25 : fndSeverity === "مرتفع" ? 16 : 9,
      status: "مسودة",
      actionPlans: [
        {
          id: `AP-${Date.now().toString().slice(-4)}`,
          action: fndRecommendation,
          owner: fndActionOwner,
          dueDate: fndTimeline,
          status: "قيد التنفيذ",
          comments: "تم توليد خطة العمل آلياً من ورقة الفحص الميداني"
        }
      ],
      evidenceCount: crossRefEvidences.length,
      category: "عمليات وتشغيل"
    };

    try {
      const existingRaw = localStorage.getItem("audit_findings_imported");
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem("audit_findings_imported", JSON.stringify([...existing, findingItem]));
      toast.success("تم تصدير الملاحظة بنجاح إلى سجل الملاحظات المؤسسي (/findings)!", {
        description: `تم حفظ الملاحظة [${findingItem.id}] بمستوى خطورة: ${fndSeverity}.`,
        action: {
          label: "فتح سجل الملاحظات",
          onClick: () => {
            window.location.href = "/findings";
          }
        }
      });
    } catch {
      toast.error("حدث خطأ أثناء تصدير الملاحظة");
    }
  };

  // CSV Downloads
  const handleDownloadProgramCSV = () => {
    const headers = ["الرمز", "الخطوة", "المجال والهدف الرقابي", "إجراء الفحص الميداني", "نوع الاختبار", "طريقة وسحب العينة", "حجم العينة", "المراجع المسؤول", "الحالة الميدانية"];
    const rows = auditProgram.map(p => [
      p.id,
      p.stepNumber,
      `${p.area} - ${p.controlObjective}`,
      p.auditProcedure,
      p.testType,
      p.samplingMethod,
      p.sampleSize,
      p.assignedAuditor,
      p.status
    ]);
    downloadCsvWithBom(`Detailed_Audit_Program_2026_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
    toast.success("تم تنزيل برنامج المراجعة الميداني المعتمد (CSV) بنجاح ✓");
  };

  const handleDownloadWorkpaperCSV = () => {
    const headers = ["حقل التوثيق", "القيمة / البيان الميداني", "المعيار الرقابي"];
    const rows = [
      ["رمز ورقة العمل (WP Ref)", wpRef, "GIAS 13.1"],
      ["موضوع الفحص والنطاق", wpTitle, "Domain 5 Standard 14.1"],
      ["الإدارة الخاضعة للمراجعة", wpDepartment, "مصفوفة مجتمع المراجعة"],
      ["المراجع المعد (Prepared By)", wpAuditor, "فريق المهمة"],
      ["المراجع المشرف (Reviewed By)", wpReviewer, "مدير المراجعة"],
      ["مصدر البيانات والأنظمة", wpDataSource, "نظم ERP والسجلات الرسمية"],
      ["حجم العينة المفحوصة", `${wpSampleSize} معاملة`, "العينة الإحصائية المبررة"],
      ["الانحرافات المرصودة", `${wpExceptionsFound} حالات تجاوز`, "معدل الانحراف"],
      ["نسبة الانحراف بالعينة", `${Math.round((wpExceptionsFound / Math.max(1, wpSampleSize)) * 100)}%`, "مؤشر فاعلية الضابط"],
      ["الاستنتاج المهني", wpConclusion, "GIAS 14.2 الخلاصة الرقابية"],
      ["الأدلة الثبوتية المفهرسة", crossRefEvidences.map(e => `${e.refCode}: ${e.docTitle}`).join(" | "), "الربط التقاطعي Cross-Referencing"]
    ];
    downloadCsvWithBom(`Standard_Workpaper_${wpRef}_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
    toast.success("تم تنزيل ملف ورقة العمل القياسية (CSV) بنجاح ✓");
  };

  const handleDownloadFindingCSV = () => {
    const headers = ["ركن الملاحظة الخماسية", "النص المصاغ", "التحليل المهني"];
    const rows = [
      ["العنوان الرئيسي للملاحظة", fndTitle, "صياغة تنفيذية مباشرة"],
      ["1. الحالة الواقعية (Condition)", fndCondition, "ماذا وجد المراجع بالأرقام؟"],
      ["2. المعيار الحاكم (Criteria)", fndCriteria, "المادة النظامية أو السياسة المعتمدة"],
      ["3. السبب الجذري (Root Cause)", fndCause, "لماذا حدث ذلك؟ (5 Whys)"],
      ["4. الأثر والمخاطر (Consequence)", fndConsequence, `خسائر مالية متوقعة: ${fndExposureSAR.toLocaleString()} ريال`],
      ["5. التوصية التصحيحية (Recommendation)", fndRecommendation, "توصية SMART لمعالجة الجذر"],
      ["المسؤول التنفيذي (Action Owner)", fndActionOwner, "الجهة الملزمة بالمعالجة"],
      ["الجدول الزمني للإغلاق (Target Timeline)", fndTimeline, "تاريخ الاستحقاق"],
      ["مستوى الخطورة", fndSeverity, "مصفوفة تقييم المخاطر 5×5"]
    ];
    downloadCsvWithBom(`Audit_Finding_5C_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
    toast.success("تم تنزيل مذكرة الملاحظة الرقابية الخماسية (CSV) بنجاح ✓");
  };

  // Copy helper
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`تم نسخ ${label} إلى الحافظة بنجاح ✓`);
  };

  // Completed Axes Count for Level 5
  const axesDoneCount = [1, 2, 3, 4].filter(n => completedItems[`level_5_axis_${n}`]).length;

  // Active Axis selection for sub=axes
  const [selectedAxisNum, setSelectedAxisNum] = useState<number>(1);
  const currentAxis = useMemo(() => {
    return FIELDWORK_AXES.find(a => a.number === selectedAxisNum) || FIELDWORK_AXES[0];
  }, [selectedAxisNum]);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ========================================================================= */}
      {/* 1. COCKPIT HEADER: SUMMARY & STATS BAR */}
      {/* ========================================================================= */}
      <div className="p-5 md:p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-bold gap-1 bg-primary/5">
                <FileCheck className="w-3.5 h-3.5" />
                <span>المحطة الخامسة في رحلة التعلم الرقابي</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono">
                Fieldwork Execution • المعايير الدولية GIAS Domain 5 • أوراق العمل • الأركان الخمسة 5 C's
              </Badge>
            </div>

            <h2 className="text-lg md:text-xl font-black text-foreground">
              05 — تنفيذ المهمات الميدانية: برامج المراجعة، أوراق العمل، الاختبارات، الأدلة، الملاحظات، والتوصيات
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              التعلم العملي والتطبيقي لإجراءات الفحص الميداني: ترجمة المخاطر لبرامج تدقيق مفصلة، توثيق أوراق العمل
              بالربط التقاطعي، تطبيق أساليب الاختبار الأربعة وجمع الأدلة الكافية والموثوقة، صياغة الملاحظات بالأركان الخمسة
              الذهبية (The 5 C's)، وربطها بتوصيات وخطط عمل تصحيحية (CAP) ملزمة للإدارة.
            </p>

            {/* Quick KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">المعيار الحاكم:</span>
                <strong className="text-foreground text-sm font-mono font-bold">GIAS 2024 (Domain 5)</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">أساليب الاختبار:</span>
                <strong className="text-foreground text-sm font-mono font-bold">4 أساليب معتمدة عالمياً</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">صياغة الملاحظة:</span>
                <strong className="text-primary text-sm font-mono font-bold">الأركان الخمسة (The 5 C's)</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-xs">
                <span className="text-muted-foreground block text-[10px]">نقاط الخبرة المتاحة:</span>
                <strong className="text-success text-sm font-mono font-bold">+200 XP إتقان ميداني</strong>
              </div>
            </div>
          </div>

          {/* Gamified Progress Box */}
          <div className="shrink-0 flex flex-col items-center justify-center p-5 rounded-2xl bg-secondary/30 border border-border text-center space-y-3 min-w-[210px]">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-xl font-black text-foreground font-mono">
                {axesDoneCount} / 4 مكتمل
              </div>
              <p className="text-xs text-muted-foreground">محاور الفحص الميداني</p>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden border border-border">
              <div
                className="bg-primary h-full transition-all duration-500 rounded-full"
                style={{ width: `${(axesDoneCount / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LIVE PLATFORM BRIDGES (كسر الجزر المنعزلة وربط المرحلة بالنظام الحي) */}
        {/* ========================================================================= */}
        <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary shrink-0" />
            <div>
              <span className="font-bold text-foreground block">منظومة الفحص الميداني المترابطة (Live Fieldwork Ecosystem):</span>
              <p className="text-muted-foreground text-[11px]">
                ترتبط هذه المرحلة مباشرة بمنظومة أوراق العمل الإلكترونية وخزانة الأدلة وسجل الملاحظات الفعلي للمنصة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to="/workpapers"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-bold transition-all"
              title="الانتقال إلى نظام أوراق العمل الميدانية الحية"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>أوراق العمل الحية (/workpapers)</span>
            </Link>

            <Link
              to="/audit-programs"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-[11px] font-bold transition-all"
              title="الانتقال للبرامج الرقابية"
            >
              <ClipboardList className="w-3.5 h-3.5 text-primary" />
              <span>برامج التدقيق (/audit-programs)</span>
            </Link>

            <Link
              to="/findings"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-[11px] font-bold transition-all"
              title="الانتقال لسجل الملاحظات المؤسسي"
            >
              <Award className="w-3.5 h-3.5 text-warning" />
              <span>سجل الملاحظات (/findings)</span>
            </Link>

            <Link
              to="/evidence"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-[11px] font-bold transition-all"
              title="الانتقال لخزانة الأدلة الثبوتية"
            >
              <FolderOpen className="w-3.5 h-3.5 text-info" />
              <span>خزانة الأدلة (/evidence)</span>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SUB-NAVIGATION TABS (Gradual Revelation) */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-border">
          <Button
            type="button"
            onClick={() => setActiveSubNode("programs")}
            variant={activeSubNode === "programs" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>1. برامج المراجعة الميدانية</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("workpapers")}
            variant={activeSubNode === "workpapers" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>2. أوراق العمل والتوثيق والربط</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("testing_evidence")}
            variant={activeSubNode === "testing_evidence" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>3. أساليب الاختبار والأدلة</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("findings_recommendations")}
            variant={activeSubNode === "findings_recommendations" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <Award className="w-3.5 h-3.5" />
            <span>4. صياغة الملاحظات (5 C's) والتوصيات</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("sample_calculator")}
            variant={activeSubNode === "sample_calculator" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0 border-primary/30"
          >
            <Scale className="w-3.5 h-3.5 text-primary" />
            <span>5. حاسبة العينات الإحصائية</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("walkthrough_simulator")}
            variant={activeSubNode === "walkthrough_simulator" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0 border-primary/30"
          >
            <BrainCircuit className="w-3.5 h-3.5 text-primary" />
            <span>6. محاكي المقابلات وفحص المسار</span>
          </Button>

          <Button
            type="button"
            onClick={() => setActiveSubNode("axes")}
            variant={activeSubNode === "axes" ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
          >
            <Target className="w-3.5 h-3.5" />
            <span>7. المحاور التخصصية الأربعة (+200 XP)</span>
          </Button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: برامج المراجعة الميدانية (AUDIT PROGRAMS) */}
      {/* ========================================================================= */}
      {activeSubNode === "programs" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="text-xs font-mono text-primary font-bold">Audit Engagement Work Program</span>
                <h3 className="text-base md:text-lg font-black text-foreground">
                  برنامج المراجعة الميداني التفاعلي (معيار GIAS 13.2)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  خريطة الإجراءات التفصيلية للمهمة؛ اضغط على زر حالة أي إجراء لتحديث تقدم التنفيذ الميداني أو توليد ملاحظة فورية.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  onClick={handleDownloadProgramCSV}
                  variant="outline"
                  size="sm"
                  className="text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل البرنامج (CSV)</span>
                </Button>

                <Button
                  type="button"
                  onClick={() => {
                    const summary = auditProgram.map(p => `[${p.id}] ${p.controlObjective} -> ${p.status}`).join("\n");
                    copyToClipboard(summary, "ملخص برنامج المراجعة");
                  }}
                  variant="outline"
                  size="sm"
                  className="text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ ملخص البرنامج</span>
                </Button>
              </div>
            </div>

            {/* Program Procedures Interactive Table */}
            <div className="overflow-x-auto border border-border rounded-xl">
              <table className="w-full text-right text-xs">
                <thead className="bg-secondary/60 text-foreground font-bold border-b border-border">
                  <tr>
                    <th className="p-3 w-16">الرمز</th>
                    <th className="p-3">المجال والهدف الرقابي</th>
                    <th className="p-3">إجراء الفحص الميداني التفصيلي</th>
                    <th className="p-3 w-32">نوع الاختبار</th>
                    <th className="p-3 w-28">العينة المختارة</th>
                    <th className="p-3 w-32">المراجع المسؤول</th>
                    <th className="p-3 w-28 text-center">الحالة (انقر للتغيير)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {auditProgram.map((item) => (
                    <tr key={item.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="p-3 font-mono font-bold text-primary">
                        {item.id}
                      </td>
                      <td className="p-3 space-y-1">
                        <Badge variant="outline" className="text-[10px] font-bold">
                          {item.area}
                        </Badge>
                        <p className="text-[11px] text-foreground font-semibold leading-snug">
                          {item.controlObjective}
                        </p>
                      </td>
                      <td className="p-3 text-[11px] text-muted-foreground leading-relaxed">
                        {item.auditProcedure}
                      </td>
                      <td className="p-3">
                        <Badge variant="secondary" className="text-[10px] font-bold">
                          {item.testType}
                        </Badge>
                      </td>
                      <td className="p-3 text-[10px] space-y-0.5">
                        <span className="font-mono font-bold text-foreground block">{item.sampleSize} مفردة</span>
                        <span className="text-muted-foreground block text-[9px]">{item.samplingMethod}</span>
                      </td>
                      <td className="p-3 text-[10px] text-muted-foreground">
                        {item.assignedAuditor}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          type="button"
                          onClick={() => cycleProcedureStatus(item.id)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer border",
                            item.status === "completed" && "bg-success/20 text-success border-success/40 hover:bg-success/30",
                            item.status === "in_progress" && "bg-primary/20 text-primary border-primary/40 hover:bg-primary/30",
                            item.status === "finding_noted" && "bg-destructive/20 text-destructive border-destructive/40 hover:bg-destructive/30",
                            item.status === "pending" && "bg-secondary text-muted-foreground border-border hover:bg-secondary/80"
                          )}
                          title="اضغط لتغيير حالة الإجراء"
                        >
                          {item.status === "completed" && "مكتمل ✓"}
                          {item.status === "in_progress" && "قيد الفحص ⏳"}
                          {item.status === "finding_noted" && "ملاحظة ⚠️"}
                          {item.status === "pending" && "معلق"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Audit Program Best Practices Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-secondary/30 border border-border space-y-1.5 text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  1. الربط بمصفوفة RCM
                </span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  يجب أن يكون لكل إجراء فحص مرجعية واضحة لخطر رقابي مسجل في مصفوفة المخاطر والرقابة؛ تجنب الفحوصات العشوائية.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/30 border border-border space-y-1.5 text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-primary" />
                  2. التمييز بين TOD و TOE
                </span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  اختبر أولاً ملاءمة تصميم الضابط (TOD)، فإذا كان التصميم فاشلاً، فلا داعي لهدر الوقت في اختبار فاعلية تشغيله (TOE).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/30 border border-border space-y-1.5 text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <Workflow className="w-4 h-4 text-primary" />
                  3. التوثيق الميداني الفوري
                </span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  سجل الاستنتاجات والملاحظات فور الانتهاء من الفحص، مع إرفاق أرقام المستندات الثبوتية في خانة المرجع التقاطعي.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: أوراق العمل والتوثيق الميداني (WORKPAPERS) */}
      {/* ========================================================================= */}
      {activeSubNode === "workpapers" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="text-xs font-mono text-primary font-bold">Standardized Working Paper Model</span>
                <h3 className="text-base md:text-lg font-black text-foreground">
                  نموذج ورقة العمل الميدانية القياسية والربط التقاطعي (GIAS 13.1)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  أوراق العمل هي الدليل القانوني والمهني على سلامة الفحص؛ تتيح إعادة أداء الإجراء من أي طرف رقابي مستقل.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  onClick={handleExportWorkpaperToLiveModule}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>تصدير لنظام أوراق العمل (/workpapers)</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleDownloadWorkpaperCSV}
                  variant="outline"
                  size="sm"
                  className="text-xs font-bold gap-1.5 h-8 rounded-xl border-border cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل كملف (CSV)</span>
                </Button>

                <Button
                  type="button"
                  onClick={() => {
                    const wpText = `ورقة عمل: ${wpRef}\nالعنوان: ${wpTitle}\nالإدارة: ${wpDepartment}\nالمعد: ${wpAuditor}\nالمشرف: ${wpReviewer}\nالمصدر: ${wpDataSource}\nحجم العينة: ${wpSampleSize}\nالانحرافات: ${wpExceptionsFound}\nالاستنتاج: ${wpConclusion}`;
                    copyToClipboard(wpText, "ورقة العمل القياسية");
                  }}
                  variant="outline"
                  size="sm"
                  className="text-xs font-bold gap-1.5 h-8 rounded-xl border-border cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ النموذج</span>
                </Button>
              </div>
            </div>

            {/* Interactive Workpaper Sheet */}
            <div className="border border-border rounded-2xl bg-secondary/15 p-5 space-y-4 text-xs">
              {/* Workpaper Header Block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 border-b border-border pb-4">
                <div>
                  <label className="text-[11px] font-bold text-muted-foreground block mb-1">المرجع التقاطعي (WP Ref):</label>
                  <Input
                    value={wpRef}
                    onChange={(e) => setWpRef(e.target.value)}
                    className="font-mono text-xs font-bold text-primary h-8.5 bg-card"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-muted-foreground block mb-1">الإدارة الخاضعة للمراجعة:</label>
                  <Input
                    value={wpDepartment}
                    onChange={(e) => setWpDepartment(e.target.value)}
                    className="text-xs h-8.5 bg-card"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-muted-foreground block mb-1">المراجع المعد (Prepared By):</label>
                  <Input
                    value={wpAuditor}
                    onChange={(e) => setWpAuditor(e.target.value)}
                    className="text-xs h-8.5 bg-card"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-muted-foreground block mb-1">المشرف المعتمد (Reviewed By):</label>
                  <Input
                    value={wpReviewer}
                    onChange={(e) => setWpReviewer(e.target.value)}
                    className="text-xs h-8.5 bg-card"
                  />
                </div>
              </div>

              {/* Title & Scope */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-foreground block">موضوع ورقة العمل ونطاق الفحص:</label>
                <Input
                  value={wpTitle}
                  onChange={(e) => setWpTitle(e.target.value)}
                  className="text-xs font-semibold h-9 bg-card"
                />
              </div>

              {/* Source of Data */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-foreground block">مصدر البيانات المستخرجة والأنظمة المستخدمة:</label>
                <Input
                  value={wpDataSource}
                  onChange={(e) => setWpDataSource(e.target.value)}
                  className="text-xs h-8.5 bg-card"
                />
              </div>

              {/* Sample & Exceptions Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-card border border-border space-y-1">
                  <span className="text-[10px] text-muted-foreground block font-bold">حجم العينة المفحوصة:</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={wpSampleSize}
                      onChange={(e) => setWpSampleSize(Number(e.target.value))}
                      className="font-mono text-xs font-bold text-foreground h-8 w-24 bg-secondary/30"
                    />
                    <span className="text-[10px] text-muted-foreground">مفردة من مجتمع 412</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border space-y-1">
                  <span className="text-[10px] text-destructive block font-bold">الانحرافات المرصودة:</span>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={wpExceptionsFound}
                      onChange={(e) => setWpExceptionsFound(Number(e.target.value))}
                      className="font-mono text-xs font-bold text-destructive h-8 w-24 bg-destructive/10"
                    />
                    <span className="text-[10px] text-destructive">حالات تجاوز غير مبررة</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border space-y-1">
                  <span className="text-[10px] text-muted-foreground block font-bold">معدل الانحراف بالعينة:</span>
                  <div className="text-sm font-black font-mono text-destructive pt-1">
                    {Math.round((wpExceptionsFound / Math.max(1, wpSampleSize)) * 100)}% (يتجاوز سقف 0%)
                  </div>
                </div>
              </div>

              {/* Evidence Cross-Referencing Sub-Table */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-foreground flex items-center gap-1.5">
                    <Paperclip className="w-3.5 h-3.5 text-primary" />
                    <span>فهرس الربط التقاطعي بالأدلة الثبوتية (Cross-Referencing Index):</span>
                  </label>
                  <Badge variant="outline" className="text-[10px]">مطابقة المعيار GIAS 13.1</Badge>
                </div>

                <div className="border border-border rounded-xl overflow-hidden bg-card">
                  <table className="w-full text-right text-[11px]">
                    <thead className="bg-secondary/50 border-b border-border font-bold text-muted-foreground">
                      <tr>
                        <th className="p-2.5">رمز الدليل (Cross-Ref)</th>
                        <th className="p-2.5">بيان الوثيقة أو المستند الثبوتي</th>
                        <th className="p-2.5">مصدر الاستخراج</th>
                        <th className="p-2.5 text-center">حالة التحقق</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {crossRefEvidences.map((ev, idx) => (
                        <tr key={idx} className="hover:bg-secondary/20">
                          <td className="p-2.5 font-mono font-bold text-primary">{ev.refCode}</td>
                          <td className="p-2.5 text-foreground">{ev.docTitle}</td>
                          <td className="p-2.5 text-muted-foreground text-[10px]">{ev.source}</td>
                          <td className="p-2.5 text-center">
                            <Badge className="bg-success text-success-foreground text-[9px] font-bold">
                              مرفق ومطابق ✓
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Auditor Conclusion */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-foreground block">
                  الاستنتاج المهني وخلاصة الفحص الميداني:
                </label>
                <Textarea
                  value={wpConclusion}
                  onChange={(e) => setWpConclusion(e.target.value)}
                  className="text-xs leading-relaxed min-h-[90px] bg-card"
                />
              </div>
            </div>

            {/* Workpaper Structure Anatomy */}
            <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-2 text-xs">
              <span className="font-bold text-foreground flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-primary" />
                الأركان الإلزامية لأي ورقة عمل وفق معيار GIAS 13.1:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px] text-muted-foreground pt-1">
                <li className="p-2 rounded-lg bg-card border border-border">
                  <strong className="text-foreground block">1. الفهرسة والترقيم:</strong>
                  رمز وحيد يربط الورقة ببرنامج العمل والتقرير النهائي.
                </li>
                <li className="p-2 rounded-lg bg-card border border-border">
                  <strong className="text-foreground block">2. مصدر البيانات:</strong>
                  تحديد اسم النظام، رقم التقرير، وتاريخ استخراجه.
                </li>
                <li className="p-2 rounded-lg bg-card border border-border">
                  <strong className="text-foreground block">3. الخطوات المنفذة:</strong>
                  وصف دقيق لما تم فحصه دون غموض أو اختصار مخل.
                </li>
                <li className="p-2 rounded-lg bg-card border border-border">
                  <strong className="text-foreground block">4. التوقيع والاعتماد:</strong>
                  توقيع المراجع المنفذ واعتماد المشرف المسؤول رسمياً.
                </li>
              </ul>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: أساليب الاختبار والأدلة (TESTING & EVIDENCE) */}
      {/* ========================================================================= */}
      {activeSubNode === "testing_evidence" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div>
                <span className="text-xs font-mono text-primary font-bold">Testing Techniques & Evidence Hierarchy</span>
                <h3 className="text-base md:text-lg font-black text-foreground">
                  أساليب الاختبار الرقابي الأربعة وهرمية موثوقية الأدلة (GIAS 14.1 & 14.2)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  تعتمد قوة استنتاجات المراجعة على نوعية أسلوب الاختبار المتبع ومستوى موثوقية الأدلة الثبوتية المتحصل عليها.
                </p>
              </div>

              <Link
                to="/evidence"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-all shrink-0"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>خزانة الأدلة الرقمية (/evidence)</span>
              </Link>
            </div>

            {/* The 4 Testing Methods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-sm flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    1. الاستفسار والمقابلة (Inquiry)
                  </span>
                  <Badge variant="outline" className="text-[10px]">مستوى موثوقية: استرشادي</Badge>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  توجيه أسئلة لموظفي الإدارة المعنية لفهم سير العمل ومبررات الإجراءات.
                </p>
                <div className="p-2.5 rounded-lg bg-card text-[10px] space-y-1 border border-border">
                  <strong className="text-primary block">تنبيه مهني:</strong>
                  <span>الاستفسار بمفرده لا يشكل دليلاً كافياً إطلاقاً؛ يجب تعزيزه بفحص مستندي أو ملاحظة مباشرة.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-sm flex items-center gap-2">
                    <Eye className="w-4 h-4 text-primary" />
                    2. الملاحظة والمعاينة (Observation)
                  </span>
                  <Badge variant="outline" className="text-[10px]">مستوى موثوقية: متوسط إلى مرتفع</Badge>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  حضور المراجع شخصياً لمشاهدة تنفيذ الضابط الرقابي وقت حدوثه الفعلي.
                </p>
                <div className="p-2.5 rounded-lg bg-card text-[10px] space-y-1 border border-border">
                  <strong className="text-primary block">مثال ميداني:</strong>
                  <span>حضور جلسات فتح مظاريف العطاءات، أو حضور الجرد الفعلي للمخازن وصناديق النقدية.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-sm flex items-center gap-2">
                    <Search className="w-4 h-4 text-primary" />
                    3. الفحص المستندي والتفتيش (Inspection)
                  </span>
                  <Badge variant="outline" className="text-[10px]">مستوى موثوقية: مرتفع</Badge>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  فحص السجلات، العقود، الفواتير، التقارير الرقمية، والتأكد من استيفاء شروط الاعتماد والتطابق.
                </p>
                <div className="p-2.5 rounded-lg bg-card text-[10px] space-y-1 border border-border">
                  <strong className="text-primary block">مثال ميداني:</strong>
                  <span>فحص المطابقة الثلاثية لأمر الشراء وسند الاستلام المخزني وفاتورة المورد قبل الصرف.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-sm flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-primary" />
                    4. إعادة الأداء المستقل (Reperformance)
                  </span>
                  <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/30">مستوى موثوقية: حاسم وأعلى موثوقية</Badge>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  إعادة تنفيذ الضابط أو إعادة احتساب العمليات الحسابية بواسطة المراجع بشكل مستقل تماماً.
                </p>
                <div className="p-2.5 rounded-lg bg-card text-[10px] space-y-1 border border-border">
                  <strong className="text-primary block">مثال ميداني:</strong>
                  <span>إعادة احتساب مخصص الديون المشكوك فيها (IFRS 9) أو مكافأة نهاية الخدمة، أو مضاهاة خوارزميات التسعير.</span>
                </div>
              </div>
            </div>

            {/* Evidence Quality Pillars Interactive Evaluator */}
            <div className="p-5 rounded-2xl bg-secondary/20 border border-border space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-success" />
                    مقياس جودة الأدلة الرقابية الأربعة (Evidence Quality Pillars Evaluator):
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    تقييم استيفاء الدليل الرقابي للمعاير الأربعة المعتمدة وفق معيار GIAS 14.2
                  </p>
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-muted-foreground block">التقييم الإجمالي للأدلة:</span>
                  <strong className={cn("text-base font-black font-mono block", evidenceGrade.color)}>
                    {evidenceGrade.label} ({evidenceOverallScore}%)
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs">1. كافٍ (Sufficient)</span>
                    <strong className="font-mono text-primary">{pillarSufficient}%</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={pillarSufficient}
                    onChange={(e) => setPillarSufficient(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <p className="text-[10px] text-muted-foreground">كمية الأدلة كافية لإقناع أي طرف مهني محايد بصحة النتيجة.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs">2. موثوق (Reliable)</span>
                    <strong className="font-mono text-success">{pillarReliable}%</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={pillarReliable}
                    onChange={(e) => setPillarReliable(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <p className="text-[10px] text-muted-foreground">مستمد من مصادر مستقلة أو نظم مؤمنة قوية الرقابة.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs">3. ذو صلة (Relevant)</span>
                    <strong className="font-mono text-warning">{pillarRelevant}%</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={pillarRelevant}
                    onChange={(e) => setPillarRelevant(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <p className="text-[10px] text-muted-foreground">يرتبط مباشرة بالهدف الرقابي المحدد وإجراء الفحص.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs">4. مفيد (Useful)</span>
                    <strong className="font-mono text-foreground">{pillarUseful}%</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={pillarUseful}
                    onChange={(e) => setPillarUseful(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <p className="text-[10px] text-muted-foreground">يساعد المنظمة على تحقيق أهدافها وحماية أصولها من الهدر.</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border text-[11px] text-muted-foreground">
                <strong className="text-foreground block mb-0.5">الرأي الاستشاري لجودة الأدلة:</strong>
                {evidenceGrade.desc}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: صياغة الملاحظات (5 C's) والتوصيات (FINDINGS & RECOMMENDATIONS) */}
      {/* ========================================================================= */}
      {activeSubNode === "findings_recommendations" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-2xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="text-xs font-mono text-primary font-bold">The Golden 5 C's Architecture</span>
                <h3 className="text-base md:text-lg font-black text-foreground">
                  صائغ الملاحظات الرقابية الخماسية وخطة العمل التصحيحية (CAP)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  معيار GIAS 14.4 يلزم بصياغة كل ملاحظة بأركانها الخمسة الكاملة مع تحليل السبب الجذري وتحديد خطة الإغلاق.
                </p>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  onClick={handleExportFindingToLiveRegister}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8 rounded-xl cursor-pointer shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>تصدير لسجل الملاحظات (/findings)</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleDownloadFindingCSV}
                  variant="outline"
                  size="sm"
                  className="text-xs font-bold gap-1.5 h-8 rounded-xl border-border cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل الملاحظة (CSV)</span>
                </Button>
              </div>
            </div>

            {/* Presets Selector Bar */}
            <div className="flex items-center gap-2 flex-wrap p-3 rounded-xl bg-secondary/30 border border-border">
              <span className="text-xs font-bold text-foreground">نماذج ملاحظات واقعية معتمدة:</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {FINDINGS_PRESETS.map((p) => (
                  <Button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPreset(p)}
                    variant={selectedPresetId === p.id ? "default" : "outline"}
                    size="sm"
                    className="text-[11px] h-7.5 rounded-lg cursor-pointer"
                  >
                    {p.area.split("/")[0]}
                  </Button>
                ))}
              </div>
            </div>

            {/* Finding Severity & Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-muted-foreground block mb-1">الإدارة / المجال المعني:</label>
                <Input
                  value={fndArea}
                  onChange={(e) => setFndArea(e.target.value)}
                  className="text-xs h-8.5 bg-card"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-muted-foreground block mb-1">مستوى خطورة الملاحظة:</label>
                <select
                  value={fndSeverity}
                  onChange={(e) => setFndSeverity(e.target.value as any)}
                  className="w-full text-xs font-bold px-3 py-1.5 rounded-lg border border-border bg-card cursor-pointer focus:outline-hidden"
                >
                  <option value="حرج">حرج (Critical)</option>
                  <option value="مرتفع">مرتفع (High)</option>
                  <option value="متوسط">متوسط (Medium)</option>
                  <option value="منخفض">منخفض (Low)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-muted-foreground block mb-1">الأثر المالي التقديري (بالريال):</label>
                <Input
                  type="number"
                  value={fndExposureSAR}
                  onChange={(e) => setFndExposureSAR(Number(e.target.value))}
                  className="font-mono text-xs font-bold text-foreground h-8.5 bg-card"
                />
              </div>
            </div>

            {/* The 5 C's Interactive Form Editor */}
            <div className="space-y-4">
              {/* Finding Title */}
              <div>
                <label className="text-xs font-bold text-foreground block mb-1">عنوان الملاحظة الرقابية الرئيسي:</label>
                <Input
                  value={fndTitle}
                  onChange={(e) => setFndTitle(e.target.value)}
                  className="font-bold text-xs h-9 bg-secondary/30"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* 1. Condition */}
                <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center font-mono">1</span>
                      الحالة المرصودة (Condition)
                    </span>
                    <Badge variant="outline" className="text-[10px]">ماذا وجدنا؟</Badge>
                  </div>
                  <Textarea
                    value={fndCondition}
                    onChange={(e) => setFndCondition(e.target.value)}
                    className="text-xs min-h-[85px] bg-card leading-relaxed"
                  />
                  <span className="text-[10px] text-muted-foreground block">
                    بيان الوقائع الميدانية بالأرقام والتواريخ وقيم العينات المرصودة دون تكهن.
                  </span>
                </div>

                {/* 2. Criteria */}
                <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center font-mono">2</span>
                      المعيار الحاكم (Criteria)
                    </span>
                    <Badge variant="outline" className="text-[10px]">ماذا كان يجب أن يكون؟</Badge>
                  </div>
                  <Textarea
                    value={fndCriteria}
                    onChange={(e) => setFndCriteria(e.target.value)}
                    className="text-xs min-h-[85px] bg-card leading-relaxed"
                  />
                  <span className="text-[10px] text-muted-foreground block">
                    الاستناد للمادة النظامية، السياسة الداخلية، اللائحة المالية، أو معيار الرقابة.
                  </span>
                </div>

                {/* 3. Cause */}
                <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center font-mono">3</span>
                      السبب الجذري (Root Cause)
                    </span>
                    <Badge variant="outline" className="text-[10px]">لماذا حدث ذلك؟ (5 Whys)</Badge>
                  </div>
                  <Textarea
                    value={fndCause}
                    onChange={(e) => setFndCause(e.target.value)}
                    className="text-xs min-h-[85px] bg-card leading-relaxed"
                  />
                  <span className="text-[10px] text-muted-foreground block">
                    تجاوز الأعراض السطحية لتحديد الخلل في السياسات أو النظم أو الإشراف.
                  </span>
                </div>

                {/* 4. Consequence */}
                <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-destructive/20 text-destructive text-[10px] font-bold flex items-center justify-center font-mono">4</span>
                      الأثر والمخاطر (Consequence)
                    </span>
                    <Badge variant="outline" className="text-[10px] text-destructive border-destructive/30">ما هو الضرر المتوقع؟</Badge>
                  </div>
                  <Textarea
                    value={fndConsequence}
                    onChange={(e) => setFndConsequence(e.target.value)}
                    className="text-xs min-h-[85px] bg-card leading-relaxed"
                  />
                  <span className="text-[10px] text-muted-foreground block">
                    تقدير الخسائر المالية، تعطيل العمليات، أو مخالفة الأنظمة التنظيمية.
                  </span>
                </div>
              </div>

              {/* 5. Corrective Action & CAP */}
              <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground text-sm flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center font-mono">5</span>
                    التوصية التصحيحية وخطة العمل (Corrective Action & CAP)
                  </span>
                  <Badge className="bg-primary text-primary-foreground text-[10px]">علاج السبب الجذري</Badge>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-foreground block mb-1">التوصية المهنية الذكية (SMART Recommendation):</label>
                  <Textarea
                    value={fndRecommendation}
                    onChange={(e) => setFndRecommendation(e.target.value)}
                    className="text-xs min-h-[75px] bg-card leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-[11px] font-bold text-muted-foreground block mb-1">المسؤول التنفيذي عن المعالجة (Action Owner):</label>
                    <Input
                      value={fndActionOwner}
                      onChange={(e) => setFndActionOwner(e.target.value)}
                      className="text-xs h-8.5 bg-card"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-muted-foreground block mb-1">التاريخ المستهدف للإغلاق النهائي (Target Date):</label>
                    <Input
                      value={fndTimeline}
                      onChange={(e) => setFndTimeline(e.target.value)}
                      className="text-xs h-8.5 bg-card"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[11px] text-muted-foreground">
                    تُرفع الملاحظة بهذا النموذج المتكامل للجنة المراجعة لضمان المتابعة والإلزام.
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button
                      type="button"
                      onClick={handleExportFindingToLiveRegister}
                      size="sm"
                      className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>قيد الملاحظة في السجل المؤسسي</span>
                    </Button>

                    <Button
                      type="button"
                      onClick={() => {
                        const fullReport = `الملاحظة الرقابية: ${fndTitle}\nالمجال: ${fndArea}\nمستوى الخطورة: ${fndSeverity}\nالأثر المالي: ${fndExposureSAR.toLocaleString()} ريال\n\n1. الحالة (Condition):\n${fndCondition}\n\n2. المعيار (Criteria):\n${fndCriteria}\n\n3. السبب الجذري (Cause):\n${fndCause}\n\n4. الأثر والمخاطر (Consequence):\n${fndConsequence}\n\n5. التوصية التصحيحية (Corrective Action):\n${fndRecommendation}\n\nالمسؤول التنفيذي: ${fndActionOwner}\nالجدول الزمني للإغلاق: ${fndTimeline}`;
                        copyToClipboard(fullReport, "الملاحظة المصاغة بالأركان الخمسة");
                      }}
                      variant="outline"
                      size="sm"
                      className="text-xs font-bold gap-1.5 h-8.5 rounded-xl border-border cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ نص الملاحظة الكامل (5 C's)</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: المحاور التخصصية الأربعة (+200 XP) */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-2xl space-y-5">
            <div className="border-b border-border pb-3">
              <span className="text-xs font-mono text-primary font-bold">Fieldwork Execution Specialized Axes</span>
              <h3 className="text-base md:text-lg font-black text-foreground">
                المحاور التخصصية الأربعة لتنفيذ المهمات الميدانية (+200 XP)
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                استوعب عناصر كل محور وضع علامة إتمام لكسب 50 XP لكل محور تخصصي.
              </p>
            </div>

            {/* 4 Axes Nav Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {FIELDWORK_AXES.map((axis) => {
                const Icon = axis.icon;
                const itemKey = `level_5_axis_${axis.number}`;
                const isCompleted = !!completedItems[itemKey];
                const isSelected = selectedAxisNum === axis.number;

                return (
                  <button
                    key={axis.number}
                    type="button"
                    onClick={() => setSelectedAxisNum(axis.number)}
                    className={cn(
                      "p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 cursor-pointer text-xs",
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/30"
                        : isCompleted
                        ? "bg-success/10 border-success/30 text-foreground"
                        : "bg-secondary/40 border-border text-foreground hover:bg-secondary/70"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={cn(
                        "w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center",
                        isSelected
                          ? "bg-primary-foreground text-primary"
                          : isCompleted
                          ? "bg-success text-success-foreground"
                          : "bg-primary/20 text-primary"
                      )}>
                        {isCompleted ? "✓" : axis.number}
                      </span>
                      <Icon className={cn("w-4 h-4", isSelected ? "text-primary-foreground" : "text-primary")} />
                    </div>

                    <div>
                      <strong className={cn("block text-xs font-bold truncate", isSelected ? "text-primary-foreground" : "text-foreground")}>
                        {axis.shortTitle}
                      </strong>
                      <span className={cn("text-[10px] block truncate", isSelected ? "text-primary-foreground/80" : "text-muted-foreground")}>
                        {axis.deliverable}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Axis Detailed Card */}
            <div className="p-5 rounded-2xl bg-secondary/20 border border-border space-y-4 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary">
                      المحور {currentAxis.number} من 4
                    </Badge>
                    <Badge variant="secondary" className="text-[10px] font-mono">
                      {currentAxis.iiaStandardRef}
                    </Badge>
                  </div>
                  <h4 className="text-sm md:text-base font-black text-foreground">
                    {currentAxis.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {currentAxis.subtitle}
                  </p>
                </div>

                {/* Mark as Completed Button */}
                <Button
                  type="button"
                  onClick={() => onMarkCompleted(`level_5_axis_${currentAxis.number}`, currentAxis.shortTitle)}
                  variant={completedItems[`level_5_axis_${currentAxis.number}`] ? "outline" : "default"}
                  size="sm"
                  className={cn(
                    "text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shrink-0",
                    completedItems[`level_5_axis_${currentAxis.number}`]
                      ? "border-success/40 text-success hover:bg-success/10"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {completedItems[`level_5_axis_${currentAxis.number}`]
                      ? "تم استيعاب المحور بنجاح (✓ 50 XP)"
                      : "تأشير كمكتمل (+50 XP)"}
                  </span>
                </Button>
              </div>

              {/* Core Concept & Golden Rule */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-primary block text-xs">المفهوم الجوهري (Core Concept):</span>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {currentAxis.coreConcept}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="font-bold text-warning block text-xs">القاعدة الذهبية (Golden Rule):</span>
                  <p className="text-[11px] text-foreground font-semibold leading-relaxed">
                    "{currentAxis.goldenRule}"
                  </p>
                </div>
              </div>

              {/* Practical Steps & Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                  <span className="font-bold text-foreground block text-xs">الخطوات التنفيذية الميدانية:</span>
                  <ul className="space-y-1 text-[11px] text-muted-foreground">
                    {currentAxis.practicalSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-primary font-bold">←</span>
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
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: حاسبة العينات الإحصائية الرقابية (SAMPLE SIZE CALCULATOR) */}
      {/* ========================================================================= */}
      {activeSubNode === "sample_calculator" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 p-5 md:p-6 rounded-2xl shadow-xs space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Scale className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-black text-foreground">
                    حاسبة حجم عينات المراجعة الإحصائية الميدانية (Statistical Sample Size Calculator)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    وفق معايير IIA Global GIAS Domain 5 (Standard 14.1) وأساليب المعاينة التمثيلية
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={() => setActiveSubNode("testing_evidence")}
                variant="ghost"
                size="sm"
                className="text-xs font-bold text-primary hover:bg-primary/10"
              >
                <span>العودة لأساليب الاختبار والأدلة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
          <AuditSampleSizeCalculator />
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: محاكي المقابلات وفحص المسار (WALKTHROUGH SIMULATOR) */}
      {/* ========================================================================= */}
      {activeSubNode === "walkthrough_simulator" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 p-5 md:p-6 rounded-2xl shadow-xs space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <BrainCircuit className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-black text-foreground">
                    محاكي المقابلات الاستكشافية وفحص المسار التتبعي (Walkthrough Interview Simulator)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    محاكاة حوار استكشافي واقعي مع مسؤولي الإدارات لتوثيق نقاط الرقابة والتحقق من فهم تدفق العمليات
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={() => setActiveSubNode("testing_evidence")}
                variant="ghost"
                size="sm"
                className="text-xs font-bold text-primary hover:bg-primary/10"
              >
                <span>العودة لأساليب الاختبار والأدلة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
          <WalkthroughInterviewSimulator />
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 5 DELIVERABLES HUB (خزانة مخرجات الفحص الميداني) */}
      {/* ========================================================================= */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-3 text-xs">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Download className="w-4 h-4 text-primary" />
            <h4 className="font-bold text-foreground text-xs">
              مخرجات ووثائق المرحلة الخامسة الرسمية (Stage 5 Deliverables Hub):
            </h4>
          </div>
          <Badge variant="outline" className="text-[10px]">جاهزة للتنزيل والتطبيق الميداني</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <Button
            type="button"
            onClick={handleDownloadProgramCSV}
            variant="outline"
            className="rounded-xl p-3 h-auto flex flex-col items-start gap-1 text-right border-border hover:border-primary/40 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-primary font-bold text-xs">
              <ClipboardList className="w-4 h-4" />
              <span>برنامج المراجعة الميداني المعتمد</span>
            </div>
            <span className="text-[10px] text-muted-foreground">
              تنزيل ملف CSV بجميع إجراءات الفحص وأنواع الاختبار والعينات
            </span>
          </Button>

          <Button
            type="button"
            onClick={handleDownloadWorkpaperCSV}
            variant="outline"
            className="rounded-xl p-3 h-auto flex flex-col items-start gap-1 text-right border-border hover:border-primary/40 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-foreground font-bold text-xs">
              <FileText className="w-4 h-4 text-primary" />
              <span>ورقة العمل الميدانية القياسية</span>
            </div>
            <span className="text-[10px] text-muted-foreground">
              تنزيل ملف CSV موثق بالأدلة الثبوتية والربط التقاطعي
            </span>
          </Button>

          <Button
            type="button"
            onClick={handleDownloadFindingCSV}
            variant="outline"
            className="rounded-xl p-3 h-auto flex flex-col items-start gap-1 text-right border-border hover:border-primary/40 cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-foreground font-bold text-xs">
              <Award className="w-4 h-4 text-warning" />
              <span>مذكرة الملاحظة الخماسية (5 C's)</span>
            </div>
            <span className="text-[10px] text-muted-foreground">
              تنزيل بطاقة الملاحظة بالأركان الخمسة وخطة المعالجة CAP
            </span>
          </Button>
        </div>
      </div>

      {/* Guided Next Step Recommendation */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-primary font-bold block text-xs">الخطوة التالية في مسار التعلم الرقابي:</span>
          <p className="text-muted-foreground text-xs">
            بعد إتقان تنفيذ المهمات الميدانية وأوراق العمل والملاحظات الخماسية، انتقل إلى{" "}
            <strong>المحطة 06: التقارير والمتابعة (صياغة النتائج، التقارير التنفيذية، متابعة الإجراءات التصحيحية، ورفع التقارير للقيادة)</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(6)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال للتقارير والمتابعة (المحطة 06)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
