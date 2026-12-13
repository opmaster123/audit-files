// src/components/internal-audit/InternalAuditLifecycleGuide.tsx
// Comprehensive Pedagogical Guide for Step 3: End-to-End Internal Audit Engagement Lifecycle
// Designed for trainees to master the entire lifecycle of an internal audit engagement from start to finish
// Structured rigorously across the Triad:
// (1) المعايير الدولية (IIA Global Internal Audit Standards - GIAS 2024, Domains 4 & 5)
// (2) الحوكمة المؤسسية ولجنة المراجعة (Corporate Governance, Board Oversight & 7 Stage-Gates)
// (3) المنهجية المبنية على المخاطر (Risk-Based Planning, RCM, Fraud Risks & Residual Risk Mitigation)

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  ShieldCheck,
  Scale,
  Award,
  BookOpen,
  CheckSquare,
  Layers,
  FileText,
  ArrowRight,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Download,
  AlertTriangle,
  Lightbulb,
  Users,
  Target,
  Rocket,
  Briefcase,
  HelpCircle,
  Eye,
  Workflow,
  CheckCircle2,
  ShieldAlert,
  SlidersHorizontal,
  Lock,
  RefreshCw,
  TrendingUp,
  Gavel,
  FileCheck,
  Milestone,
  Compass,
  ListChecks,
  Activity,
  Clock,
  Flag,
  Share2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import {
  LIFECYCLE_STAGES,
  LifecycleStage,
  InternalAuditStageId,
  TRAINEE_STEPS_ROADMAP
} from "@/data/internalAuditMapContent";
import {
  ENTERPRISE_DEPARTMENTS_DATA,
  LIFECYCLE_STAGE_ARTIFACTS,
  LifecycleTemplateBundle
} from "@/data/internalAuditMasteryData";
import { DEPARTMENT_OPERATIONAL_CYCLES } from "@/data/departmentOperationalCycles";
import AuditMissionEngine from "./AuditMissionEngine";

// ---------------------------------------------------------------------------
// 7 GOVERNANCE STAGE-GATES (بوابات الحوكمة السبع)
// ---------------------------------------------------------------------------
export interface GovernanceStageGate {
  gateNumber: number;
  stageId: InternalAuditStageId;
  name: string;
  governingBody: string;
  approvalLevel: "Board / General Assembly" | "Audit Committee" | "CAE" | "Audit Manager" | "Joint (Executive & Audit)";
  primaryDocument: string;
  iiaStandardRef: string;
  governanceStandardRef: string;
  escalationRule: string;
  description: string;
  gateCriteria: string[];
}

export const SEVEN_GOVERNANCE_STAGE_GATES: GovernanceStageGate[] = [
  {
    gateNumber: 1,
    stageId: 1,
    name: "اعتماد ميثاق المراجعة ولائحة اللجنة (Audit Charter & AC Regulation)",
    governingBody: "مجلس الإدارة والجمعية العامة",
    approvalLevel: "Board / General Assembly",
    primaryDocument: "ميثاق المراجعة الداخلية المعتمد (Internal Audit Charter)",
    iiaStandardRef: "Domain 3: Governing the IA Function (Standards 6.1, 7.1, 8.1)",
    governanceStandardRef: "أطر الحوكمة المؤسسية وميثاق لجنة المراجعة الدولية (IIA Domain 3)",
    escalationRule: "في حال رفض الإدارة التنفيذية لصلاحيات الوصول، يُلزم رئيس المراجعة بالرفع الفوري لرئيس مجلس الإدارة ولجنة المراجعة.",
    description: "بوابة الشرعية القانونية والتفويض التنظيمي؛ تضمن التبعية المزدوجة وحق الاطلاع غير المقيد على كافة السجلات والأصول والأفراد دون استثناء.",
    gateCriteria: [
      "تثبيت التبعية الوظيفية للجنة المراجعة والإدارية للرئيس التنفيذي.",
      "النص الصريح على حق الوصول غير المقيد لكافة نظم ومعاملات المنشأة.",
      "حظر تولي المراجعين لأي مهام تنفيذية أو رقابية تشغيلية.",
      "توقيع واعتماد الميثاق من رئيس مجلس الإدارة ورئيس لجنة المراجعة."
    ]
  },
  {
    gateNumber: 2,
    stageId: 2,
    name: "اعتماد مجتمع المراجعة والخطة السنوية المبنية على المخاطر (RBAAP)",
    governingBody: "لجنة المراجعة (Audit Committee)",
    approvalLevel: "Audit Committee",
    primaryDocument: "وثيقة الخطة السنوية المبنية على المخاطر وموازنة الساعات (RBAAP)",
    iiaStandardRef: "Domain 4: Managing the IA Function (Standards 9.1, 9.2, 9.3)",
    governanceStandardRef: "اختصاصات ومسؤوليات لجنة المراجعة وفق معايير GIAS والممارسات الرقابية",
    escalationRule: "في حال وجود قيود في الميزانية أو الكفاءات تحول دون فحص مخاطر حرجة، يجب توثيق ذلك رسمياً في مذكرة الخطة ليتحمل المجلس مسؤولية القرار.",
    description: "بوابة توجيه الموارد الرقابية؛ تضمن أن خطة المراجعة ليست مجرد جولات روتينية مكررة، بل مرآة صادقة لأعلى المخاطر الاستراتيجية والتشغيلية والسيبرانية.",
    gateCriteria: [
      "اكتمال حصر مجتمع المراجعة (Audit Universe) لكافة الأنشطة والشركات التابعة.",
      "تحديث تقييم المخاطر المتبقية بالتشاور مع القيادة التنفيذية ولجنة المراجعة.",
      "تخصيص موازنة ساعات واقعية وكافية مع هامش احتياطي 10-15% للطوارئ.",
      "صدور محضر اجتماع رسمي موقع من رئيس لجنة المراجعة باعتماد الخطة والموازنة."
    ]
  },
  {
    gateNumber: 3,
    stageId: 3,
    name: "اعتماد مذكرة التخطيط الميداني وإشعار بدء المهمة (Engagement Memo)",
    governingBody: "رئيس المراجعة التنفيذي (CAE) مع إخطار الإدارة المعنية",
    approvalLevel: "CAE",
    primaryDocument: "إشعار بدء مهمة المراجعة ومذكرة النطاق (Engagement Notification Letter)",
    iiaStandardRef: "Domain 5: Performing IA Services (Standards 13.1, 13.3, 13.5)",
    governanceStandardRef: "الممارسات المهنية الرقابية وحوكمة التواصل الداخلي",
    escalationRule: "في حال المماطلة في تسليم البيانات المطلوبة مسبقاً، يُخطر الرئيس التنفيذي رسمياً بمهلة 48 ساعة قبل تصعيد الأمر للجنة المراجعة.",
    description: "بوابة إطلاق المهمة الفردية؛ تحدد الأهداف والنطاق الزمني وفريق العمل والمستندات المطلوبة مسبقاً، وتدشن الشراكة المهنية مع الإدارة الخاضعة للفحص.",
    gateCriteria: [
      "إصدار إشعار البدء الرسمي متضمناً أهداف الفحص وفترة التغطية وأسماء الفريق.",
      "عقد الاجتماع الافتتاحي (Opening Meeting) لشرح المنهجية وبناء الثقة.",
      "تحديد جدول زمني ملزم لتسليم المستندات وقنوات التواصل المباشرة.",
      "التحقق من عدم وجود أي تضارب مصالح لأعضاء فريق التدقيق المكلفين بالمهمة."
    ]
  },
  {
    gateNumber: 4,
    stageId: 4,
    name: "اعتماد مصفوفة المخاطر والضوابط (RCM) وبرنامج الفحص التفصيلي",
    governingBody: "مدير المراجعة المعني ورئيس المراجعة (Audit Manager / CAE)",
    approvalLevel: "Audit Manager",
    primaryDocument: "مصفوفة المخاطر والضوابط وبرنامج العمل الميداني (RCM & Audit Program)",
    iiaStandardRef: "Domain 5: Standards 13.2 (Engagement Risk Assessment) & 13.4 (Work Program)",
    governanceStandardRef: "إطار الرقابة الداخلية وإدارة المخاطر (COSO IC & ERM)",
    escalationRule: "يحظر النزول الميداني وسحب العينات قبل التوقيع المكتوب لمدير المراجعة على مصفوفة RCM وبرنامج الفحص.",
    description: "بوابة التصميم الفني؛ تضمن ربط كل إجراء فحص ميداني بخطر محدد وضابط رقابي مقابل، والتحقق من فحص مخاطر الاحتيال وتجاوز الصلاحيات.",
    gateCriteria: [
      "إجراء فحص وتتبع مسار العمليات (Walkthrough) لتوثيق الواقع الفعلي.",
      "تصميم مصفوفة RCM تربط الأهداف الرقابية بالضوابط المانعة والكاشفة.",
      "تضمين اختبارات محددة لمخاطر الاحتيال وتجاوز الإدارة للضوابط (Management Override).",
      "تحديد منهجية المعاينة الإحصائية أو الاستفهامية المبررة مهنياً."
    ]
  },
  {
    gateNumber: 5,
    stageId: 5,
    name: "اعتماد أوراق العمل الميدانية وكفاية الأدلة (Fieldwork Sign-Off)",
    governingBody: "مدير المهمة ورئيس الفريق (Audit Manager Supervisory Review)",
    approvalLevel: "Audit Manager",
    primaryDocument: "ملف أوراق العمل الميدانية المقفلة والأدلة الثبوتية (Workpapers & Evidence)",
    iiaStandardRef: "Domain 5: Standards 14.1 (Gathering Info), 14.2 (Evidence), 14.5 (Supervision)",
    governanceStandardRef: "سلامة التوثيق ومهنية التقارير الرقابية",
    escalationRule: "لا يجوز إدراج أي ملاحظة في التقرير ما لم تكن مستندة إلى ورقة عمل معتمدة إلكترونياً ومدعومة بأدلة ثبوتية دامغة.",
    description: "بوابة الإثبات والتوثيق؛ تضمن أن أوراق العمل متحدثة بذاتها (Self-Explanatory) وتستوفي معايير الكفاية والموثوقية والملائمة، وتتيح لأي مراجع مستقل الوصول لنفس النتائج.",
    gateCriteria: [
      "استيفاء كافة خطوات برنامج الفحص وتوثيق العينات المفحوصة بدقة.",
      "إرفاق الأدلة الثبوتية (صور الشاشات، العقود، كشوف الحسابات، الأختام).",
      "إجراء مراجعة إشرافية وتصفية كافة استفسارات المراجعة (Review Notes).",
      "التوقيع الإلكتروني لمدير المراجعة (Sign-Off) على كامل حزمة أوراق العمل."
    ]
  },
  {
    gateNumber: 6,
    stageId: 6,
    name: "الاجتماع الختامي والاتفاق على الملاحظات وخطة CAP",
    governingBody: "الإدارة الخاضعة للفحص ورئيس المراجعة التنفيذي",
    approvalLevel: "Joint (Executive & Audit)",
    primaryDocument: "محضر الاجتماع الختامي وسجل الردود وخطة العمل التصحيحية (Exit Minutes & CAP)",
    iiaStandardRef: "Domain 5: Standards 14.4 (Recommendations), 15.1 (Engagement Communication)",
    governanceStandardRef: "أطر الحوكمة الرقابية وقواعد التعاون الإلزامي مع المراجعة الداخلية",
    escalationRule: "في حال استمرار الخلاف الجوهري حول ملاحظة معينة، يُثبت رأي الإدارة التنفيذية ورأي المراجعة الداخلية المستقل جنباً إلى جنب في التقرير النهائي المرفوع للجنة.",
    description: "بوابة التوافق التنفيذي؛ تضمن مناقشة الملاحظات المصاغة بالمعايير الخمسة (5 C's) بلهجة مهنية محايدة، واستلام ردود الإدارة المكتوبة متضمنة مسؤول التنفيذ وتاريخ الإنجاز.",
    gateCriteria: [
      "عقد الاجتماع الختامي الرسمي (Exit Meeting) قبل إصدار التقرير النهائي.",
      "صياغة الملاحظات وفق المعايير الخمسة (الحالة، المعيار، السبب، الأثر، التوصية).",
      "استلام ردود رسمية مكتوبة بخطط عمل محددة بالاسم وتاريخ معالجة ملزم.",
      "توثيق أي ملاحظات تم علاجها فورياً أثناء المهمة والإشادة بها في التقرير."
    ]
  },
  {
    gateNumber: 7,
    stageId: 7,
    name: "إصدار التقرير النهائي للجنة المراجعة ومتابعة الإغلاق وتوكيد الجودة",
    governingBody: "لجنة المراجعة والرئيس التنفيذي (Audit Committee & CEO)",
    approvalLevel: "Audit Committee",
    primaryDocument: "تقرير المراجعة النهائي المعتمد وسجل متابعة الإغلاق وتقرير QAIP",
    iiaStandardRef: "Domain 4: Standard 8.3 (QAIP) & Domain 5: Standard 15.2 (Confirming CAP)",
    governanceStandardRef: "أطر الحوكمة وتقارير لجنة المراجعة الدورية للمجلس وفق معايير GIAS",
    escalationRule: "إذا قررت الإدارة قبول خطر ملاحظة حرجة دون علاج (Risk Acceptance)، يلزم رئيس المراجعة برفع مذكرة رسمية فورية للجنة المراجعة للبت فيها.",
    description: "بوابة المساءلة والحصاد؛ تضمن رفع النتائج لأعلى سلطة رقابية، ومتابعة التحقق الميداني من إغلاق الملاحظات، وإخضاع وظيفة المراجعة لبرنامج الجودة المستمر والتقييم الخارجي كل 5 سنوات.",
    gateCriteria: [
      "رفع التقرير النهائي التنفيذي المعتمد للجنة المراجعة والرئيس التنفيذي.",
      "إدراج الملاحظات في نظام تتبع الإغلاق (CAP Follow-up) وتحديث موقفها ربع سنوياً.",
      "فحص أدلة التطبيق الميدانية الفعلية قبل الموافقة على إغلاق أي ملاحظة.",
      "إجراء التقييم المستمر لجودة المهمة (QAIP Ongoing Review) واستبيان رضا العميل."
    ]
  }
];

// ---------------------------------------------------------------------------
// RCM INTERACTIVE LAB DATA (مختبر مصفوفة المخاطر والضوابط الميداني)
// ---------------------------------------------------------------------------
export interface RcmLabRecord {
  id: string;
  cycleName: string;
  cycleCategory: "procurement" | "treasury" | "payroll" | "sales";
  objective: string;
  riskEvent: string;
  inherentImpact: number;
  inherentLikelihood: number;
  inherentScore: number;
  inherentLevel: "حرج" | "عالي" | "متوسط";
  controlDescription: string;
  controlType: "مانع (Preventive)" | "كاشف (Detective)";
  controlNature: "آلي (Automated)" | "يدوي (Manual)" | "هجين (IT-Dependent)";
  controlOwner: string;
  testOfDesign: string;
  testOfOperatingEffectiveness: string;
  sampleStrategy: string;
  simulatedTestResult: {
    status: "pass" | "design_failure" | "operating_failure";
    statusLabel: string;
    evidenceInspected: string;
    identifiedDeficiency: string;
    residualRiskLevel: "منخفض" | "متوسط" | "عالي" | "حرج";
    resultingFindingTitle: string;
  };
}

export const RCM_LAB_RECORDS: RcmLabRecord[] = [
  {
    id: "RCM-PROC-01",
    cycleName: "دورة المشتريات والتعاقدات الرأسمالية",
    cycleCategory: "procurement",
    objective: "ضمان عدم صرف أي مستحقات للموردين دون التحقق من مطابقة الفاتورة لأمر الشراء وسند الاستلام الفعلي (المطابقة الثلاثية).",
    riskEvent: "صرف مبالغ مالية عن بضائع أو خدمات لم تستلم أو بأسعار وكميات تفوق المعتمد تعاقدياً، مما يسبب نزيفاً نقدياً واحتيالاً.",
    inherentImpact: 5,
    inherentLikelihood: 4,
    inherentScore: 20,
    inherentLevel: "حرج",
    controlDescription: "يقوم نظام ERP آلياً بقفل الفاتورة (Automated System Block) ومنع إصدار إذن الصرف ما لم تتطابق كميات وأسعار الفاتورة بنسبة 100% مع أمر الشراء المعتمد وسند الاستلام المخزني.",
    controlType: "مانع (Preventive)",
    controlNature: "آلي (Automated)",
    controlOwner: "مدير الحسابات الدائنة ومدير النظام التقني",
    testOfDesign: "فحص إعدادات التكوين (Configuration) لنظام ERP والتحقق من عدم وجود صلاحية لتجاوز المطابقة الثلاثية دون اعتماد استثنائي من المدير المالي.",
    testOfOperatingEffectiveness: "اختبار عينة عشوائية تشمل 45 فاتورة مسددة تفوق قيمتها 100 ألف ريال والتحقق من وجود الربط الآلي لسند الاستلام وأمر الشراء في سجل النظام.",
    sampleStrategy: "معاينة إحصائية لـ 45 عملية من إجمالي 620 عملية سداد خلال الربعين الثاني والثالث.",
    simulatedTestResult: {
      status: "operating_failure",
      statusLabel: "قصور تشغيلي في التطبيق (Operating Failure)",
      evidenceInspected: "فحص أوامر الصرف وسجلات الترحيل الآلية في نظام SAP لشهر أغسطس.",
      identifiedDeficiency: "تبين وجود 4 حالات تم فيها صرف مستحقات بقيمة 1.8 مليون ريال دون إرفاق سند الاستلام المخزني الفعلي، نتيجة استخدام صلاحية تجاوز يدوية ممنوحة لمحاسب مدفوعات دون توقيع المدير المالي.",
      residualRiskLevel: "عالي",
      resultingFindingTitle: "تعطيل ضابط المطابقة الثلاثية وصرف مستحقات موردين دون إثبات استلام البضائع"
    }
  },
  {
    id: "RCM-TRSY-02",
    cycleName: "دورة المدفوعات والخزينة والتحويلات المصرفية",
    cycleCategory: "treasury",
    objective: "ضمان سلامة التحويلات البنكية الخارجية ومنع الاختلاس والتلاعب بالحسابات البنكية للمستفيدين.",
    riskEvent: "اختلاس أموال المنشأة عبر تحويل مبالغ لحسابات وهمية أو تغيير بيانات الآيبان المصرفي للموردين بالتواطؤ مع موظفي الخزينة.",
    inherentImpact: 5,
    inherentLikelihood: 4,
    inherentScore: 20,
    inherentLevel: "حرج",
    controlDescription: "تطبيق التوقيع الإلكتروني المزدوج (Dual Authorization) عبر بوابة البنك الرقمية؛ إدخال التحويل من أمين الخزينة واعتماده المنفصل برمز OTP من المدير المالي والمدير التنفيذي.",
    controlType: "مانع (Preventive)",
    controlNature: "آلي (Automated)",
    controlOwner: "أمين الخزينة والمدير المالي التنفيذي",
    testOfDesign: "فحص مصفوفة صلاحيات المنصات البنكية والتأكد من استحالة تنفيذ أي تحويل منفرد بواسطة مستخدم واحد أياً كانت رتبته.",
    testOfOperatingEffectiveness: "مطابقة كشوف الحسابات البنكية لـ 30 عملية تحويل كبرى مع سجلات الأذونات الورقية والإلكترونية ورموز التحقق الثنائية.",
    sampleStrategy: "فحص 100% من كافة التحويلات البنكية التي تجاوزت 500,000 ريال خلال العام المنصرم.",
    simulatedTestResult: {
      status: "pass",
      statusLabel: "الضابط مصمم ويعمل بكفاءة تامة (Effective)",
      evidenceInspected: "سجلات التشفير والتدقيق الرقمي لبوابة مصرف الراجحي وبنك الرياض لـ 30 تحويلاً استثمارياً.",
      identifiedDeficiency: "لا توجد انحرافات جوهرية؛ كافة العمليات استوفت التوقيع المزدوج المعتمد وفق جدول الصلاحيات DOA دون تأخير.",
      residualRiskLevel: "منخفض",
      resultingFindingTitle: "لا توجد ملاحظة - الضابط الرقابي يعمل بكفاءة تامة ومحصن ضد الاختراق"
    }
  },
  {
    id: "RCM-PAY-03",
    cycleName: "دورة الرواتب ومستحقات الموظفين والموارد البشرية",
    cycleCategory: "payroll",
    objective: "التحقق من دقة كشوف الرواتب وصرف الأجور للموظفين الفعليين فقط ومنع تسجيل موظفين وهميين (Ghost Employees).",
    riskEvent: "استمرار صرف رواتب لموظفين مستقيلين أو تسجيل عمالة وهمية واقتسام رواتبهم مع مسؤولي الرواتب بالتواطؤ.",
    inherentImpact: 4,
    inherentLikelihood: 3,
    inherentScore: 12,
    inherentLevel: "متوسط",
    controlDescription: "إجراء مطابقة شهرية إجبارية بين كشف رواتب نظام HR ومسير الرواتب المرفوع لمنصة (مدد) التابعة لوزارة الموارد البشرية مع اعتماد مدير شؤون الموظفين.",
    controlType: "كاشف (Detective)",
    controlNature: "هجين (IT-Dependent)",
    controlOwner: "مدير الرواتب ومدير الموارد البشرية",
    testOfDesign: "التحقق من وجود سياسة معتمدة تمنع صرف الرواتب ما لم يتم التحقق البنكي من رقم الآيبان المسجل باسم الموظف الفعلي ومطابقته مع رقم الهوية/الإقامة.",
    testOfOperatingEffectiveness: "مطابقة سجلات الحضور والانصراف والبصمة لـ 50 موظفاً تم اختيارهم عشوائياً مع مسير الرواتب الفعلي لثلاثة أشهر.",
    sampleStrategy: "سحب عينة طبقية من الفروع البعيدة ومواقع المشاريع الإنشائية الخارجية.",
    simulatedTestResult: {
      status: "operating_failure",
      statusLabel: "قصور تشغيلي في الرقابة الميدانية (Operating Failure)",
      evidenceInspected: "كشوف مطابقة البصمة وسجلات التأمينات الاجتماعية لمنسوبي فرع تبوك وجازان.",
      identifiedDeficiency: "استمرار صرف رواتب لـ 3 موظفين بعد انتهاء علاقتهم التعاقدية بشهرين لعدم إخطار إدارة الرواتب بمحاضر إنهاء الخدمة فورياً، بقيمة 46 ألف ريال.",
      residualRiskLevel: "متوسط",
      resultingFindingTitle: "ضعف التنسيق بين إدارة العمليات والرواتب واستمرار صرف أجور لموظفين مستقيلين"
    }
  },
  {
    id: "RCM-SALES-04",
    cycleName: "دورة المبيعات والائتمان وإدارة التحصيل",
    cycleCategory: "sales",
    objective: "حماية السيولة النقدية ومنع تراكم الديون المعدومة عبر الالتزام الصارم بالحدود الائتمانية وفترات السداد المعتمدة للعملاء.",
    riskEvent: "بيع بضائع بالأجل لعملاء ذوي ملاءة مالية ضعيفة أو متجاوزين للسقف الائتماني نتيجة ضغوط تحقيق مستهدفات البيع، مما يؤدي لخسائر مالية جسيمة.",
    inherentImpact: 4,
    inherentLikelihood: 4,
    inherentScore: 16,
    inherentLevel: "عالي",
    controlDescription: "برمجة نظام المبيعات لإيقاف إصدار أمر الشحن تلقائياً لأي عميل يتجاوز سقف الائتمان أو يتأخر عن السداد لأكثر من 60 يوماً، ولا يجوز فك الحظر إلا بموافقة لجنة الائتمان.",
    controlType: "مانع (Preventive)",
    controlNature: "آلي (Automated)",
    controlOwner: "مسؤول الائتمان والمدير التجاري",
    testOfDesign: "التحقق من وجود جدول صلاحيات ائتمانية معتمد وربطه بخصائص النظام لمنع التدخل اليدوي لمندوبي المبيعات.",
    testOfOperatingEffectiveness: "فحص كشف أعمار الديون وتحليل قائمة أكبر 20 عميل مدين ومطابقتها مع تواريخ أوامر التوريد وسقوف الائتمان.",
    sampleStrategy: "فحص كافة العملاء الذين تزيد مديونياتهم عن 200 ألف ريال بنهاية الربع الثالث.",
    simulatedTestResult: {
      status: "design_failure",
      statusLabel: "قصور في تصميم الضابط (Design Failure)",
      evidenceInspected: "شاشات إعدادات سقف الائتمان في نظام ERP وملفات كبار العملاء.",
      identifiedDeficiency: "تبين أن إعدادات النظام تسمح لمدير المبيعات بتجاوز سقف الائتمان يدوياً دون الرجوع لإدارة الائتمان أو المدير المالي، مما تسبب في شحن بضائع بقيمة 3.2 مليون ريال لعملاء متعثرين.",
      residualRiskLevel: "حرج",
      resultingFindingTitle: "خلل في تصميم ضابط السقف الائتماني ومنح صلاحية تجاوز منفردة لمدير المبيعات"
    }
  }
];

// ---------------------------------------------------------------------------
// 5 C's GOLDEN FRAMEWORK COMPARATIVE DATA (صياغة الملاحظات بالمعايير الخمسة)
// ---------------------------------------------------------------------------
export interface Finding5CComparison {
  id: string;
  topic: string;
  riskRating: "حرج (Critical)" | "عالي (High)" | "متوسط (Medium)";
  department: string;
  badDraft: {
    title: string;
    description: string;
    critique: string;
  };
  professionalDraft5C: {
    title: string;
    condition: string;
    criteria: string;
    cause: string;
    consequence: string;
    correctiveAction: string;
    managementResponse: string;
    actionOwner: string;
    targetDate: string;
  };
}

export const FINDINGS_5C_SHOWCASE: Finding5CComparison[] = [
  {
    id: "5C-01",
    topic: "تجاوز السقف الائتماني للموزعين دون ضمانات بنكية",
    riskRating: "حرج (Critical)",
    department: "إدارة المبيعات والائتمان",
    badDraft: {
      title: "إهمال وتسيب وسوء إدارة في قطاع المبيعات وتسهيل الاستيلاء على أموال الشركة",
      description: "لاحظ المدقق أن موظفي المبيعات يبيعون البضائع لأصدقائهم بدون تحصيل وبدون سندات ولا يبالون بمصلحة الشركة، مما أضاع أموالاً طائلة على الشركة ويجب معاقبة المقصرين وفصل المسؤول فوراً.",
      critique: "صياغة صدامية وغير مهنية؛ استخدام عبارات اتهامية انفعالية، غياب الأرقام والتواريخ الدقيقة، خلوها من المرجع اللائحي، عدم تحديد السبب الجذري الفني، وتقديم توصية انتقامية بدلاً من إجراء تصحيحي مؤسسي."
    },
    professionalDraft5C: {
      title: "تجاوز الحدود الائتمانية لـ 8 موزعين بقيمة 2.15 مليون ريال دون الحصول على اعتمادات وضمانات سارية",
      condition: "أظهر فحص عينة من مبيعات الربع الثالث قيام إدارة المبيعات بشحن بضائع بالأجل لـ 8 موزعين بالرغم من تجاوزهم للسقف الائتماني المعتمد بمتوسط 42 يوماً وبإجمالي تجاوز مالي قدره 2,154,300 ريال سعودي.",
      criteria: "تنص الفقرة (4.3) من سياسة الائتمان والتحصيل المعتمدة على: 'يحظر قطعياً توريد أي بضائع بالأجل لأي عميل يتجاوز رصيده المدين السقف المصرح به أو يتأخر سداده عن 30 يوماً إلا بموافقة كتابية مسبقة من لجنة الائتمان التنفيذية مدعومة بضمان مصرفي نافذ'.",
      cause: "السبب الجذري: قيام قسم تقنية المعلومات بتعطيل ميزة الإيقاف الآلي (Automated System Credit Lock) في نظام ERP بناءً على طلب شفهي لتفادي توقف مبيعات نهاية الربع، مع نقص الكوادر المتفرغة في قسم التحصيل والمطابقة الدورية.",
      consequence: "تعريض أموال الشركة لمخاطر الديون المشكوك في تحصيلها بقيمة 2.15 مليون ريال، وتدهور دورة التدفقات النقدية التشغيلية (Operating Cash Flow)، مع احتمالية تحمل تكاليف مخصصات خسائر ائتمانية إضافية.",
      correctiveAction: "1. تفعيل خاصية القفل البرمجي التلقائي في نظام ERP فوراً وحصر صلاحية الاستثناء بلجنة الائتمان مجتمعة.\n2. التوقف الفوري عن التوريد للعملاء المتأخرين لحين تسوية المديونيات أو تقديم ضمانات مصرفية سارية.\n3. جدولة مراجعة شهرية لأعمار الديون تقدم للإدارة المالية ولجنة المراجعة.",
      managementResponse: "توافق إدارة المبيعات والمالية على الملاحظة تماماً؛ تم بالفعل إعادة ضبط إعدادات القفل البرمجي للنظام بتاريخ 15 أكتوبر، وجاري التواصل مع العملاء الثمانية لتسوية المبالغ وتقديم ضمانات بنكية بنسبة 100%.",
      actionOwner: "مدير الائتمان بالتنسيق مع المدير التجاري ومدير تقنية المعلومات",
      targetDate: "30 نوفمبر 2026 (خلال 45 يوماً)"
    }
  },
  {
    id: "5C-02",
    topic: "عدم تفعيل ضابط المطابقة الثلاثية في سداد مستحقات المقاولين",
    riskRating: "عالي (High)",
    department: "الإدارة المالية والمشاريع الرأسمالية",
    badDraft: {
      title: "الفوضى المحاسبية في سداد المقاولين ودفع فواتير وهمية",
      description: "يقوم قسم الحسابات بدفع فواتير المقاولين دون التأكد من إنجاز العمل الفعلي وهذا خطأ كبير وتصرف غير مقبول يجب محاسبة المحاسب المالي عليه.",
      critique: "عدم تحديد حجم العينة أو المبالغ المتأثرة، إهمال المعيار المحاسبي والنظامي، عدم توضيح سبب فشل الضابط، وعدم وضع تاريخ ملزم للإغلاق."
    },
    professionalDraft5C: {
      title: "صرف دفعات مستحقة لمقاولي المشاريع بقيمة 1.42 مليون ريال دون استيفاء محضر الاستلام الهندسي المعتمد",
      condition: "فحص عينة من 20 مستخلص صرف لمقاولي الإنشاءات أظهر صرف 3 مستخلصات بقيمة إجمالية 1,420,000 ريال بموجب فواتير المقاول فقط دون إرفاق شهادة الإنجاز الميداني المعتمدة من الاستشاري المشرف (IPC Certificate).",
      criteria: "المعيار 14.1 من معايير المراجعة الداخلية ولائحة المشتريات والمشاريع المادة (19): 'تخضع كافة دفعات عقود المقاولات لضابط المطابقة الثلاثية: أمر الشراء/العقد، فاتورة المقاول الضريبية، ومحضر إنجاز هندسي مصدق من مدير المشاريع'.",
      cause: "السبب الجذري: ضغط الموردين والمقاولين للمطالبة بسداد مستحقاتهم لتفادي توقف العمل بالمشاريع، مع عدم ربط بوابة الفواتير بنظام إدارة المشاريع الهندسي آلياً واعتماد المحاسب على وعود بريدية لإرسال المحاضر لاحقاً.",
      consequence: "مخاطر سداد مبالغ عن أعمال غير منفذة أو معيبة هندسياً، وصعوبة استرداد الأموال في حال تعثر المقاول أو إفلاسه قبل إتمام المشروع.",
      correctiveAction: "1. تجميد أي صرفيات مستقبلية للمقاولين إلا بعد إرفاق شهادة الإنجاز الهندسي المعتمدة إلكترونياً.\n2. تكليف الإدارة الهندسية بإجراء فحص ميداني فوري للأعمال المنفذة محل المستخلصات الثلاثة وإصدار محضر مطابقة بأثر رجعي.\n3. ربط منصة المشاريع بنظام ERP بحيث لا يمكن إنشاء أمر دفع دون شهادة الاستشاري.",
      managementResponse: "تم قبول الملاحظة؛ وقامت إدارة المشاريع بإجراء الفحص الهندسي للأعمال وأكدت سلامة التنفيذ بنسبة 100% وأرفقت المحاضر للملف، وجاري أتمتة الربط بين النظامين.",
      actionOwner: "المدير المالي ومدير إدارة المشاريع الرأسمالية",
      targetDate: "15 ديسمبر 2026"
    }
  },
  {
    id: "5C-03",
    topic: "بقاء صلاحيات الوصول للأنظمة الحساسة لموظفين انتهت علاقتهم التعاقدية",
    riskRating: "عالي (High)",
    department: "إدارة تقنية المعلومات والموارد البشرية",
    badDraft: {
      title: "إهمال أمني كارثي لتقنية المعلومات وترك كلمات السر للمفصولين",
      description: "الموظفون الذين تم طردهم ما زال بإمكانهم الدخول على نظام الشركة وسرقة أسرارنا لأن قسم الآي تي نائم ولا يعمل بكفاءة.",
      critique: "لغة مهينة تفتقر للاحترام المؤسسي، غياب الأدلة الرقمية، عدم ذكر عدد الحسابات والأنظمة المتأثرة، وتجاهل الضابط الأمني المعتمد ISO 27001."
    },
    professionalDraft5C: {
      title: "تأخر إيقاف صلاحيات الدخول لـ 11 موظفاً مستقيلاً في نظام قواعد البيانات والشبكة الرئيسية",
      condition: "أظهرت مطابقة سجلات الموارد البشرية لـ 45 موظفاً غادروا المنشأة خلال الـ 6 أشهر الماضية مع دليل المستخدمين النشطين (Active Directory) استمرار تفعيل 11 حساباً بعد تاريخ انتهاء الخدمة بمدد تراوحت بين 18 إلى 64 يوماً، من بينها حسابان يمتلكان صلاحيات إشرافية (Admin Rights).",
      criteria: "الضابط الرقابي لمعيار أمن المعلومات الوطني (NCA-ECC) ومعيار ISO/IEC 27001 (البند A.9.2.6): 'يجب إلغاء أو تعديل حقوق الوصول لكافة الأصول والمعلومات فور إنهاء أو تغيير التوظيف للموظف دون تأخير'.",
      cause: "السبب الجذري: غياب الربط الآلي بين نظام الموارد البشرية (MenaITech) ودليل المستخدمين (Active Directory)، والاعتماد على إشعار يدوي عبر البريد الإلكتروني لا يتم إرساله أحياناً إلا بعد اكتمال تسوية مستحقات نهاية الخدمة.",
      consequence: "مخاطر اختراق سيبراني خارجي، تسريب بيانات استراتيجية أو مالية سرية، واحتمالية العبث بسجلات النظام وتعديل الصلاحيات دون تتبع هوية المستخدم الفعلي.",
      correctiveAction: "1. الإيقاف الفوري لكافة الحسابات الأحد عشر النشطة ومراجعة سجلات دخولها (Access Logs) للتأكد من عدم حدوث أي نشاط مريب.\n2. إنشاء تكامل آلي (Automated API Integration) بحيث يتم تعطيل حساب الموظف فور تسجيل حركة 'إنهاء خدمة' في نظام الموارد البشرية تلقائياً.\n3. إجراء فحص دوري شهري مشترك بين تقنية المعلومات والموارد البشرية لحسابات المستخدمين.",
      managementResponse: "تم إيقاف كافة الحسابات المذكورة خلال ساعة من إخطار المراجع، وأكد فحص سجلات النظام عدم حدوث أي تسجيل دخول بعد مغادرة الموظفين. تم التعاقد مع المطور لربط النظامين آلياً خلال 30 يوماً.",
      actionOwner: "رئيس أمن المعلومات (CISO) بالتنسيق مع مدير الموارد البشرية",
      targetDate: "20 نوفمبر 2026"
    }
  }
];

// ---------------------------------------------------------------------------
// LIFECYCLE 14-POINT READINESS CHECKLIST (قائمة التحقق الميدانية الشاملة)
// ---------------------------------------------------------------------------
export interface LifecycleReadinessCheckItem {
  id: string;
  stageNumber: number;
  stageName: string;
  title: string;
  description: string;
  governingStandard: string;
  category: "standards" | "governance" | "risks";
  categoryLabel: string;
  deliverableEvidence: string;
}

export const LIFECYCLE_14_CHECKLIST_ITEMS: LifecycleReadinessCheckItem[] = [
  {
    id: "CHK-LIFECYCLE-01",
    stageNumber: 1,
    stageName: "التأسيس والتفويض",
    title: "اعتماد ميثاق المراجعة ولائحة اللجنة من مجلس الإدارة",
    description: "التحقق من توقيع الميثاق من رئيس المجلس والنص على التبعية المزدوجة وحق الوصول غير المقيد.",
    governingStandard: "IIA Domain 3: Standard 6.1 & Governance Framework",
    category: "governance",
    categoryLabel: "الحوكمة المؤسسية",
    deliverableEvidence: "ميثاق المراجعة الداخلية المعتمد والموقع رسمياً"
  },
  {
    id: "CHK-LIFECYCLE-02",
    stageNumber: 1,
    stageName: "التأسيس والتفويض",
    title: "ميثاق الأخلاقيات واستقلالية أعضاء الفريق والإفصاح السنوي",
    description: "توقيع كافة المراجعين على إقرار الحيادية وتجنب تضارب المصالح وحماية سرية بيانات المنشأة.",
    governingStandard: "IIA Domain 2: Ethics and Professionalism",
    category: "standards",
    categoryLabel: "المعايير الدولية",
    deliverableEvidence: "سجل إقرارات النزاهة وتضارب المصالح السنوية للكادر"
  },
  {
    id: "CHK-LIFECYCLE-03",
    stageNumber: 2,
    stageName: "مجتمع المراجعة والمخاطر",
    title: "حصر وتقسيم مجتمع المراجعة الشامل (Audit Universe)",
    description: "حصر 100% من الأنشطة والوحدات والشركات التابعة والنظم التقنية والخدمات المسندة لطرف ثالث.",
    governingStandard: "IIA Domain 4: Standard 9.1",
    category: "risks",
    categoryLabel: "إدارة المخاطر",
    deliverableEvidence: "قاعدة بيانات مجتمع المراجعة المحدثة (Universe Inventory)"
  },
  {
    id: "CHK-LIFECYCLE-04",
    stageNumber: 2,
    stageName: "مجتمع المراجعة والمخاطر",
    title: "بناء نموذج احتساب الخطر المتبقي والخريطة الحرارية للمنشأة",
    description: "تطبيق معايير قياس الأثر والاحتمالية وتقييم فاعلية الضوابط لحساب الخطر المتبقي وتلوين الخريطة.",
    governingStandard: "IIA Domain 4: Standard 9.2 & COSO ERM",
    category: "risks",
    categoryLabel: "إدارة المخاطر",
    deliverableEvidence: "مصفوفة الخطر المتبقي والخريطة الحرارية (Heatmap)"
  },
  {
    id: "CHK-LIFECYCLE-05",
    stageNumber: 3,
    stageName: "الخطة السنوية والموازنة",
    title: "موازنة ساعات العمل المباشرة والاحتياطي للطوارئ (10-15%)",
    description: "احتساب الساعات الإنتاجية الصافية لكل مدقق وخصم الإجازات والتدريب وحجز رصيد للتحقيقات الخاصة.",
    governingStandard: "IIA Domain 4: Standard 9.3 & 9.4",
    category: "standards",
    categoryLabel: "المعايير الدولية",
    deliverableEvidence: "جدول موازنة وتخصيص ساعات الفريق (Capacity Budget)"
  },
  {
    id: "CHK-LIFECYCLE-06",
    stageNumber: 3,
    stageName: "الخطة السنوية والموازنة",
    title: "اعتماد الخطة السنوية (RBAAP) رسمياً من لجنة المراجعة",
    description: "عرض الخطة مشفوعة بمذكرة الاحتياجات وتوثيق قرار الاعتماد في محضر رسمي للجنة قبل بدء العام.",
    governingStandard: "IIA Domain 4: Standard 9.3 & Governance Oversight",
    category: "governance",
    categoryLabel: "الحوكمة المؤسسية",
    deliverableEvidence: "محضر وقرار اعتماد الخطة السنوية من رئيس لجنة المراجعة"
  },
  {
    id: "CHK-LIFECYCLE-07",
    stageNumber: 4,
    stageName: "التخطيط الميداني و RCM",
    title: "إصدار إشعار البدء الرسمي وعقد الاجتماع الافتتاحي (Opening Meeting)",
    description: "إخطار الإدارة المعنية بالنطاق والجدول وتوضيح أهداف الشراكة المهنية وطلب المستندات مسبقاً.",
    governingStandard: "IIA Domain 5: Standard 13.1 & 13.3",
    category: "governance",
    categoryLabel: "الحوكمة المؤسسية",
    deliverableEvidence: "إشعار البدء الرسمي ومحضر الاجتماع الافتتاحي المعتمد"
  },
  {
    id: "CHK-LIFECYCLE-08",
    stageNumber: 4,
    stageName: "التخطيط الميداني و RCM",
    title: "تصميم مصفوفة RCM وبرنامج الفحص واختبار مخاطر الاحتيال",
    description: "ربط كل خطر رقابي بالضابط المقابل وتحديد اختبارات التصميم (ToD) والتشغيل (ToE) ومؤشرات الاحتيال.",
    governingStandard: "IIA Domain 5: Standard 13.2 & 13.4",
    category: "risks",
    categoryLabel: "إدارة المخاطر",
    deliverableEvidence: "مصفوفة RCM وبرنامج العمل الميداني المعتمد من مدير المراجعة"
  },
  {
    id: "CHK-LIFECYCLE-09",
    stageNumber: 5,
    stageName: "التنفيذ الميداني وأوراق العمل",
    title: "تطبيق المعاينة الإحصائية وتحليل البيانات الشامل (CAATs)",
    description: "سحب عينات ممثلة إحصائياً وتطبيق أدوات فحص البيانات لكشف العمليات الشاذة والتكرارات المشبوهة.",
    governingStandard: "IIA Domain 5: Standard 14.1 & 14.2",
    category: "standards",
    categoryLabel: "المعايير الدولية",
    deliverableEvidence: "سجلات فحص العينات وأوراق تحليل البيانات الميدانية"
  },
  {
    id: "CHK-LIFECYCLE-10",
    stageNumber: 5,
    stageName: "التنفيذ الميداني وأوراق العمل",
    title: "كفاية وموثوقية الأدلة الثبوتية والمراجعة الإشرافية (Sign-Off)",
    description: "فهرسة أوراق العمل وربط كل ملاحظة بدليل قاطع، مع توقيع مدير المراجعة الإشرافي على كافة الأوراق.",
    governingStandard: "IIA Domain 5: Standard 14.2 & 14.5",
    category: "standards",
    categoryLabel: "المعايير الدولية",
    deliverableEvidence: "ملف أوراق العمل المقفلة وتوقيع المراجعة الإشرافية"
  },
  {
    id: "CHK-LIFECYCLE-11",
    stageNumber: 6,
    stageName: "التقرير التنفيذي ومتابعة الإغلاق",
    title: "صياغة الملاحظات وفق المعايير الخمسة الذهبية (The 5 C's)",
    description: "صياغة: الحالة الواقعية، المعيار الحاكم، السبب الجذري، الأثر المقاس، والتوصية التصحيحية بلهجة محايدة.",
    governingStandard: "IIA Domain 5: Standard 14.4 & 15.1",
    category: "standards",
    categoryLabel: "المعايير الدولية",
    deliverableEvidence: "سجل الملاحظات الرقابية بصيغة العناصر الخمسة 5 C's"
  },
  {
    id: "CHK-LIFECYCLE-12",
    stageNumber: 6,
    stageName: "التقرير التنفيذي ومتابعة الإغلاق",
    title: "عقد الاجتماع الختامي واستلام ردود الإدارة وخطة العمل CAP",
    description: "مناقشة المسودة مع مسؤولي الإدارة وتضمين خطط عمل ملزمة ومحددة بالمسؤول بالاسم وتاريخ الإنجاز.",
    governingStandard: "IIA Domain 5: Standard 15.1 & Governance Oversight",
    category: "governance",
    categoryLabel: "الحوكمة المؤسسية",
    deliverableEvidence: "محضر الاجتماع الختامي وسجل الردود وخطة العمل المعتمدة"
  },
  {
    id: "CHK-LIFECYCLE-13",
    stageNumber: 7,
    stageName: "توكيد الجودة والتقييم المستمر",
    title: "تفعيل نظام متابعة الإغلاق (CAP Tracker) والتحقق الميداني",
    description: "متابعة موقف الملاحظات ربع سنوياً وعدم إغلاق أي ملاحظة دون فحص أدلة المعالجة الميدانية الفعلية.",
    governingStandard: "IIA Domain 5: Standard 15.2",
    category: "governance",
    categoryLabel: "الحوكمة المؤسسية",
    deliverableEvidence: "سجل متابعة خطة العمل التصحيحية وتقارير المتابعة الدورية"
  },
  {
    id: "CHK-LIFECYCLE-14",
    stageNumber: 7,
    stageName: "توكيد الجودة والتقييم المستمر",
    title: "تطبيق برنامج تأكيد وتحسين الجودة (QAIP) والفحص الخارجي (EQA)",
    description: "إجراء الفحوصات البعدية للملفات (Cold Reviews) واستبيانات الرضا، والاستعداد للفحص الخارجي كل 5 سنوات.",
    governingStandard: "IIA Domain 4: Standard 8.3 & 8.4",
    category: "standards",
    categoryLabel: "المعايير الدولية",
    deliverableEvidence: "التقرير السنوي لبرنامج توكيد وتحسين الجودة (QAIP Report)"
  }
];

// ---------------------------------------------------------------------------
// PROPS INTERFACE
// ---------------------------------------------------------------------------
interface InternalAuditLifecycleGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  activeStageId: InternalAuditStageId;
  setActiveStageId: (stageId: InternalAuditStageId) => void;
  onNavigateLevel?: (lvl: number) => void;
}

export default function InternalAuditLifecycleGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  activeStageId,
  setActiveStageId,
  onNavigateLevel
}: InternalAuditLifecycleGuideProps) {
  // Active selected stage metadata
  const currentStage = useMemo(() => {
    return LIFECYCLE_STAGES.find(s => s.id === activeStageId) || LIFECYCLE_STAGES[0];
  }, [activeStageId]);

  const currentStageArtifacts = useMemo(() => {
    return LIFECYCLE_STAGE_ARTIFACTS[activeStageId] || LIFECYCLE_STAGE_ARTIFACTS[1];
  }, [activeStageId]);

  // Governance Stage-Gate for current stage
  const currentGate = useMemo(() => {
    return SEVEN_GOVERNANCE_STAGE_GATES.find(g => g.stageId === activeStageId) || SEVEN_GOVERNANCE_STAGE_GATES[0];
  }, [activeStageId]);

  // Modals state for artifact preview
  const [selectedArtifactModal, setSelectedArtifactModal] = useState<{
    isOpen: boolean;
    bundle: LifecycleTemplateBundle | null;
  }>({
    isOpen: false,
    bundle: null
  });

  // RCM lab selected category
  const [rcmCycleFilter, setRcmCycleFilter] = useState<string>("all");
  const [simulatedResultsState, setSimulatedResultsState] = useState<Record<string, boolean>>({});

  // 5 C's comparison selected case
  const [selected5CCaseId, setSelected5CCaseId] = useState<string>("5C-01");
  const active5CCase = useMemo(() => {
    return FINDINGS_5C_SHOWCASE.find(c => c.id === selected5CCaseId) || FINDINGS_5C_SHOWCASE[0];
  }, [selected5CCaseId]);

  // Filtered RCM records
  const filteredRcmRecords = useMemo(() => {
    if (rcmCycleFilter === "all") return RCM_LAB_RECORDS;
    return RCM_LAB_RECORDS.filter(r => r.cycleCategory === rcmCycleFilter);
  }, [rcmCycleFilter]);

  // Gamification progress calculation for Step 3
  const step3ChecklistCompletedCount = useMemo(() => {
    return LIFECYCLE_14_CHECKLIST_ITEMS.filter(it => !!completedItems[it.id]).length;
  }, [completedItems]);

  const step3TotalItems = LIFECYCLE_14_CHECKLIST_ITEMS.length;
  const step3ProgressPct = Math.round((step3ChecklistCompletedCount / step3TotalItems) * 100);

  // Toggle RCM simulation test
  const toggleRcmTest = (recordId: string) => {
    setSimulatedResultsState(prev => {
      const nextState = !prev[recordId];
      if (nextState) {
        toast.success("تم تشغيل فحص الضابط واختبار الفاعلية الميدانية بنجاح!");
      }
      return { ...prev, [recordId]: nextState };
    });
  };

  // Copy template text
  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`تم نسخ ${label} إلى الحافظة بنجاح!`);
  };

  // Download template simulation
  const handleDownloadText = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`تم بدء تنزيل ملف "${filename}" بنجاح!`);
  };

  // Navigation tabs configuration
  const SUB_TABS = [
    { id: "stages", label: "المراحل السبع للمهمة", icon: Compass, badge: "7 مراحل متسلسلة" },
    { id: "triad", label: "المثلث الرقابي لدورة الحياة", icon: Layers, badge: "المعايير • الحوكمة • المخاطر" },
    { id: "gateways", label: "بوابات الحوكمة السبع", icon: Gavel, badge: "بوابات الاعتماد 1-7" },
    { id: "rcm_lab", label: "مختبر مصفوفة RCM", icon: SlidersHorizontal, badge: "مصفوفة الضوابط الحية" },
    { id: "findings_5c", label: "صياغة الملاحظات (5 C's)", icon: FileCheck, badge: "العناصر الخمسة الذهبية" },
    { id: "artifacts", label: "الحقيبة الوثائقية والنماذج", icon: FileText, badge: "7 وثائق رسمية" },
    { id: "checklist", label: "قائمة الجاهزية الميدانية", icon: ListChecks, badge: `${step3ChecklistCompletedCount}/${step3TotalItems} مكتمل` },
    { id: "axes", label: "المحاور التخصصية الأربعة", icon: Target, badge: "XP +200" },
    { id: "mission_engine", label: "محرك المهمة الافتراضية الميدانية", icon: Workflow, badge: "محاكاة تفاعلية حية" }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ========================================================================= */}
      {/* 1. COCKPIT ORIENTATION HEADER                                             */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-6 md:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-primary/40 text-primary bg-primary/10 text-xs font-bold px-3 py-1">
                الخطوة 3: دورة حياة مهمة المراجعة الداخلية الكاملة (Lifecycle)
              </Badge>
              <Badge variant="outline" className="border-border bg-secondary/40 text-foreground text-xs font-mono">
                IIA GIAS 2024 • Domains 4 & 5
              </Badge>
              <Badge variant="outline" className="border-border bg-secondary/40 text-foreground text-xs font-mono">
                أطر الحوكمة وكوسو (COSO & ISO)
              </Badge>
              <Badge variant="outline" className="border-border bg-secondary/40 text-foreground text-xs font-mono">
                Risk-Based Lifecycle & RCM
              </Badge>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight">
              إتقان دورة حياة مهمة المراجعة الداخلية وفق المعايير والحوكمة والمخاطر
            </h1>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              دليلك التنفيذي الشامل للتدريب على تنفيذ مهمة مراجعة متكاملة من الألف إلى الياء. ستتعلم في هذه الخطوة
              كيف تقاد المهمة بالمخاطر بدءاً من الخطة السنوية (RBAAP)، وكيف تحكمها بوابات الاعتماد مع لجنة المراجعة (Governance Stage-Gates)،
              وكيف تُبنى مصفوفات RCM وتُفحص الضوابط في الميدان وتوثق أوراق العمل، وصولاً لصياغة الملاحظات بالمعايير الخمسة (5 C's) وتوكيد الجودة (QAIP).
            </p>

            {/* Triad Badges Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/40 border border-border text-xs">
                <BookOpen className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <strong className="text-foreground block font-bold">المعايير الدولية (GIAS 2024):</strong>
                  <span className="text-muted-foreground text-[11px]">المجال 4 (إدارة الوظيفة) والمجال 5 (تنفيذ الخدمات)</span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/40 border border-border text-xs">
                <Scale className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <strong className="text-foreground block font-bold">الحوكمة ولجنة المراجعة:</strong>
                  <span className="text-muted-foreground text-[11px]">بوابات الاعتماد السبع وبروتوكول التواصل وحل النزاعات</span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/40 border border-border text-xs">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <strong className="text-foreground block font-bold">المنهجية المبنية على المخاطر:</strong>
                  <span className="text-muted-foreground text-[11px]">حصر الكون، مصفوفة RCM، ومؤشرات كشف الاحتيال</span>
                </div>
              </div>
            </div>
          </div>

          {/* Gamification Tracker Box */}
          <div className="shrink-0 flex flex-col items-center justify-center p-5 rounded-2xl bg-secondary/30 border border-border text-center space-y-3 min-w-[200px]">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
              <Compass className="w-6 h-6 text-primary animate-pulse" />
            </div>
            <div>
              <div className="text-2xl font-black text-foreground font-mono">
                {step3ChecklistCompletedCount} / {step3TotalItems}
              </div>
              <p className="text-xs text-muted-foreground">بنود الجاهزية الميدانية المنجزة</p>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden border border-border">
              <div
                className="bg-primary h-full transition-all duration-500 rounded-full"
                style={{ width: `${step3ProgressPct}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-primary font-bold">
              +{step3ChecklistCompletedCount * 50} XP مكتسبة في الخطوة 3
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-NAVIGATION TABS                                                     */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border scrollbar-none">
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubNode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubNode(tab.id)}
              className={cn(
                "flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border",
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-xs font-black"
                  : "bg-secondary/40 text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-md font-mono",
                  isActive
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: المراحل السبع لدورة حياة المهمة (STAGES)                           */}
      {/* ========================================================================= */}
      {activeSubNode === "stages" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Guided Stage Selector Ribbon */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground flex items-center gap-2">
                <Compass className="w-4 h-4 text-primary" />
                اختر المرحلة الرقابية لاستعراض تفاصيلها المعيارية والحوكمية:
              </span>
              <span className="text-xs font-mono text-muted-foreground">
                المرحلة النشطة: {activeStageId} من 7
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {LIFECYCLE_STAGES.map((st) => {
                const isActive = st.id === activeStageId;
                const Icon = st.icon;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStageId(st.id)}
                    className={cn(
                      "p-3 rounded-2xl border text-right transition-all cursor-pointer flex flex-col justify-between gap-2 text-xs",
                      isActive
                        ? "bg-primary text-primary-foreground border-primary shadow-sm ring-2 ring-primary/30 font-black"
                        : "bg-card border-border text-muted-foreground hover:bg-secondary hover:text-foreground hover:border-primary/40"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono font-bold",
                        isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-secondary text-primary"
                      )}>
                        {st.id}
                      </span>
                      <Icon className={cn("w-4 h-4", isActive ? "text-primary-foreground" : "text-muted-foreground")} />
                    </div>
                    <div>
                      <span className="text-[10px] opacity-75 font-mono block">المرحلة {st.id}</span>
                      <span className="font-bold line-clamp-1 text-xs">{st.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detailed Card */}
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6 shadow-sm">
            {/* Stage Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10 text-xs font-mono font-bold">
                    المرحلة {currentStage.id} من 7
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">{currentStage.iiaDomain}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-foreground">{currentStage.title}</h2>
                <p className="text-xs md:text-sm text-muted-foreground">{currentStage.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="text-xs font-mono border-primary/30 text-primary">
                  {currentStage.iiaStandardRef}
                </Badge>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSelectedArtifactModal({ isOpen: true, bundle: currentStageArtifacts })}
                  className="gap-2 text-xs border-primary/30 hover:bg-primary/10"
                >
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  <span>استعراض ورقة العمل ونموذج المرحلة</span>
                </Button>
              </div>
            </div>

            {/* Triad Anchors for this Stage */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <BookOpen className="w-4 h-4" />
                  <span>المعيار الدولي الحاكم:</span>
                </div>
                <p className="text-foreground leading-relaxed text-[11px] font-mono">{currentStage.iiaStandardRef}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Gavel className="w-4 h-4" />
                  <span>بوابة الحوكمة ومستوى الاعتماد:</span>
                </div>
                <p className="text-foreground leading-relaxed text-[11px]">
                  <strong>بوابة {currentGate.gateNumber}:</strong> {currentGate.approvalLevel} ({currentGate.governingBody})
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>محرك المخاطر والرقابة:</span>
                </div>
                <p className="text-foreground leading-relaxed text-[11px]">
                  {currentStageArtifacts.checklist.governingStandard}
                </p>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="p-4 rounded-2xl bg-secondary/20 border border-border text-xs md:text-sm text-foreground leading-relaxed">
              <strong className="text-primary block mb-1 font-bold text-xs">الملخص التنفيذي للمرحلة:</strong>
              {currentStage.executiveSummary}
            </div>

            {/* Core Objectives */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Target className="w-4 h-4 text-primary" />
                الأهداف الرقابية الأساسية للمرحلة:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {currentStage.coreObjectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-secondary/30 border border-border text-xs">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                    <span className="text-foreground leading-relaxed">{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Execution Steps */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Workflow className="w-4 h-4 text-primary" />
                الخطوات التنفيذية الميدانية (Step-by-Step Practical Blueprint):
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {currentStage.practicalSteps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="p-4 rounded-2xl border border-border bg-secondary/20 space-y-3 text-xs flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="w-6 h-6 rounded-lg bg-primary text-primary-foreground font-black flex items-center justify-center text-xs font-mono">
                          {step.stepNumber}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-mono">إجراء تطبيقي</span>
                      </div>
                      <h4 className="font-bold text-foreground text-sm">{step.title}</h4>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-border">
                      <div className="p-2 rounded-lg bg-secondary/40 text-[10px] space-y-1">
                        <strong className="text-primary flex items-center gap-1">
                          <Lightbulb className="w-3 h-3" />
                          إضاءة مهنية:
                        </strong>
                        <span className="text-muted-foreground">{step.bestPracticeTip}</span>
                      </div>

                      <div className="text-[10px] text-muted-foreground">
                        <strong className="text-foreground block font-bold">المخرج النهائي الملموس:</strong>
                        <span className="font-mono text-primary">{step.deliverable}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage Artifacts Bundle Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              {/* Real Case Study */}
              <div className="p-4 rounded-2xl bg-card border border-border space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                    <ShieldAlert className="w-4 h-4 text-destructive" />
                    حالة واقعية معتمدة من الميدان:
                  </span>
                  <Badge variant="outline" className="text-[10px] font-mono border-destructive/30 text-destructive">
                    واقعة رقابية حقيقية
                  </Badge>
                </div>
                <h4 className="font-bold text-foreground text-sm">{currentStageArtifacts.caseStudy.title}</h4>
                <div className="space-y-1.5 text-[11px] text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground">السيناريو المشاهد:</strong> {currentStageArtifacts.caseStudy.scenario}</p>
                  <p><strong className="text-primary">إجراء الفحص:</strong> {currentStageArtifacts.caseStudy.investigation}</p>
                  <p><strong className="text-success">المعالجة الرقابية:</strong> {currentStageArtifacts.caseStudy.correctiveAction}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-success/10 border border-success/30 text-[11px] text-success font-medium">
                  <strong>النتيجة النهائية:</strong> {currentStageArtifacts.caseStudy.outcome}
                </div>
              </div>

              {/* Standard Workpaper */}
              <div className="p-4 rounded-2xl bg-card border border-border space-y-3 text-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-border pb-2">
                    <span className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                      <FileCheck className="w-4 h-4 text-primary" />
                      ورقة العمل الميدانية النموذجية:
                    </span>
                    <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary">
                      {currentStageArtifacts.workpaper.ref}
                    </Badge>
                  </div>
                  <h4 className="font-bold text-foreground text-sm">{currentStageArtifacts.workpaper.title}</h4>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">الهدف من الفحص:</strong> {currentStageArtifacts.workpaper.objective}
                  </p>
                  <div className="p-2.5 rounded-xl bg-secondary/30 border border-border text-[11px] space-y-1">
                    <strong className="text-primary block">عينة من الملاحظة المرصودة:</strong>
                    <span className="text-muted-foreground">{currentStageArtifacts.workpaper.sampleFinding}</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  onClick={() => setSelectedArtifactModal({ isOpen: true, bundle: currentStageArtifacts })}
                  className="w-full mt-2 gap-2 text-xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>فتح ورقة العمل الكاملة وقالب الوثيقة</span>
                </Button>
              </div>
            </div>

            {/* Deliverables & Common Pitfalls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-border">
              <div className="p-3.5 rounded-2xl bg-secondary/20 border border-border space-y-2 text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-success" />
                  المخرجات الإلزامية للمرحلة (Key Deliverables):
                </span>
                <ul className="space-y-1.5 text-[11px] text-muted-foreground">
                  {currentStage.keyDeliverables.map((del, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-3 h-3 text-success shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2 text-xs">
                <span className="font-bold text-destructive flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  محاذير وأخطاء قاتلة يجب تجنبها:
                </span>
                <ul className="space-y-1.5 text-[11px] text-muted-foreground">
                  {currentStage.commonPitfalls.map((pit, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                      <span>{pit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Platform Linked Pages */}
            <div className="pt-2 border-t border-border space-y-2">
              <span className="text-xs font-bold text-foreground block">
                أدوات المنصة الميدانية المرتبطة بالمرحلة {currentStage.id}:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {currentStage.linkedPlatformPages.map((pg, i) => (
                  <Link
                    key={i}
                    to={pg.path}
                    className="p-3 rounded-xl border border-border bg-secondary/30 hover:bg-secondary hover:border-primary/40 transition-all text-xs flex flex-col justify-between gap-1 group"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <strong className="text-foreground group-hover:text-primary transition-colors font-bold">
                          {pg.title}
                        </strong>
                        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-[10px] text-muted-foreground line-clamp-2 mt-1">{pg.description}</p>
                    </div>
                    <span className="text-[10px] font-mono text-primary mt-2">انتقال للأداة ←</span>
                  </Link>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: المثلث الرقابي لدورة حياة المهمة (TRIAD)                           */}
      {/* ========================================================================= */}
      {activeSubNode === "triad" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div>
              <span className="text-xs font-mono text-primary font-bold">
                The Triad of the Engagement Lifecycle
              </span>
              <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                المثلث الرقابي لدورة حياة مهمة المراجعة: المعايير • الحوكمة • المخاطر
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                لا تُنفذ مهمة المراجعة الداخلية في فراغ إجرائي، بل تحكمها ثلاثة محاور أساسية متزامنة في كل مرحلة من مراحلها السبع.
                أي خلل في أحد أضلاع هذا المثلث يفقد المهمة قيمتها ويضعف مصداقية الإدارة أمام لجنة المراجعة.
              </p>
            </div>

            {/* The 3 Pillars Deep Dive Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Pillar 1 */}
              <div className="p-5 rounded-2xl bg-secondary/20 border border-border space-y-3 text-xs">
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">1. المعايير الدولية (GIAS 2024)</h3>
                  <span className="text-[10px] font-mono text-primary">Domains 4 & 5 (Standards 8.1 - 15.2)</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  تحدد المعايير العالمية كيفية إدارة الوظيفة وتنفيذ الخدمات بدقة: كفاية الأدلة (Standard 14.2)،
                  التخطيط الميداني (Standard 13.1)، مصفوفات RCM، صياغة الملاحظات بالمعايير الخمسة (Standard 14.4)،
                  وتوكيد الجودة المستمر QAIP (Standard 8.3). لا يحق للمراجع تجاوز المعايير أو استخدام أساليب عشوائية.
                </p>
                <div className="p-2.5 rounded-xl bg-secondary/40 text-[10px] text-muted-foreground space-y-1">
                  <strong className="text-foreground block">الأثر على المهمة:</strong>
                  <span>حماية المراجع من التشكيك المهني، وضمان الاتساق والموثوقية القانونية لأوراق العمل.</span>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="p-5 rounded-2xl bg-secondary/20 border border-border space-y-3 text-xs">
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">
                  <Scale className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">2. الحوكمة المؤسسية ولجنة المراجعة</h3>
                  <span className="text-[10px] font-mono text-primary">Corporate Governance Frameworks & Stage-Gates</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  الحوكمة تمنح المراجع الحصانة والاستقلالية والمسار الرسمي للتواصل: ميثاق المراجعة المعتمد من المجلس،
                  التبعية الوظيفية للجنة المراجعة، بوابات الاعتماد السبع (Stage-Gates)، بروتوكول الاجتماع الافتتاحي والختامي،
                  وحق العرض المباشر على مجلس الإدارة في حال اكتشاف احتيال أو قيود على النطاق.
                </p>
                <div className="p-2.5 rounded-xl bg-secondary/40 text-[10px] text-muted-foreground space-y-1">
                  <strong className="text-foreground block">الأثر على المهمة:</strong>
                  <span>منع التدخل التنفيذي في الملاحظات، وضمان إلزامية خطط العمل التصحيحية (CAP) ومساءلة الإدارة.</span>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="p-5 rounded-2xl bg-secondary/20 border border-border space-y-3 text-xs">
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">3. المنهجية المبنية على المخاطر</h3>
                  <span className="text-[10px] font-mono text-primary">Risk-Based Audit Planning & RCM & Fraud</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  لا تدقيق عشوائي؛ المخاطر هي التي تقود كل خطوة: حصر الكون واحتساب الخطر المتبقي (Residual Risk) في الخطة السنوية،
                  تقييم مخاطر العملية وتصميم مصفوفة RCM، اختبار مخاطر الاحتيال وتجاوز الإدارة للضوابط،
                  وتصنيف خطورة الملاحظات وفق أثرها المالي والتشغيلي المباشر على المنشأة.
                </p>
                <div className="p-2.5 rounded-xl bg-secondary/40 text-[10px] text-muted-foreground space-y-1">
                  <strong className="text-foreground block">الأثر على المهمة:</strong>
                  <span>تركيز وقت المراجع المحدود على الثغرات الجوهرية وتفادي إضاعة الساعات في تدقيق شكليات عديمة القيمة.</span>
                </div>
              </div>
            </div>

            {/* Matrix Across All 7 Stages */}
            <div className="space-y-3 pt-4 border-t border-border">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-primary" />
                المصفوفة التكاملية للأضلاع الثلاثة عبر كافة مراحل دورة الحياة:
              </span>

              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border bg-secondary/40 text-muted-foreground text-[11px]">
                      <th className="p-3">المرحلة</th>
                      <th className="p-3">1. المعيار الدولي (GIAS 2024)</th>
                      <th className="p-3">2. ضابط الحوكمة ومستوى الاعتماد</th>
                      <th className="p-3">3. محرك المخاطر وأداة الفحص</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {LIFECYCLE_STAGES.map((st) => {
                      const gate = SEVEN_GOVERNANCE_STAGE_GATES.find(g => g.stageId === st.id) || SEVEN_GOVERNANCE_STAGE_GATES[0];
                      const isCurrent = st.id === activeStageId;
                      return (
                        <tr
                          key={st.id}
                          onClick={() => setActiveStageId(st.id)}
                          className={cn(
                            "cursor-pointer transition-colors",
                            isCurrent ? "bg-primary/10 font-bold" : "hover:bg-secondary/30"
                          )}
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-md bg-primary/20 text-primary text-[10px] font-mono flex items-center justify-center font-bold">
                                {st.id}
                              </span>
                              <span className="text-foreground">{st.title}</span>
                            </div>
                          </td>
                          <td className="p-3 text-muted-foreground font-mono text-[11px]">
                            {st.iiaStandardRef}
                          </td>
                          <td className="p-3">
                            <span className="text-foreground block text-[11px]">بوابة {gate.gateNumber}: {gate.approvalLevel}</span>
                            <span className="text-[10px] text-muted-foreground">{gate.primaryDocument}</span>
                          </td>
                          <td className="p-3 text-[11px] text-muted-foreground">
                            {st.id === 1 && "مخاطر غياب الاستقلالية والتبعية المعيبة"}
                            {st.id === 2 && "Audit Universe والخريطة الحرارية للمخاطر المتبقية"}
                            {st.id === 3 && "خطة RBAAP وموازنة الساعات وهامش طوارئ 15%"}
                            {st.id === 4 && "مصفوفة RCM واختبارات فحص التصميم ToD والتشغيل ToE"}
                            {st.id === 5 && "فحص العينات بأدوات CAATs والأدلة الثبوتية الكافية"}
                            {st.id === 6 && "صياغة 5 C's وربط التوصية بالسبب الجذري وخطة CAP"}
                            {st.id === 7 && "برنامج QAIP الدوري والفحص الخارجي EQA كل 5 سنوات"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: بوابات الحوكمة السبع (GATEWAYS)                                     */}
      {/* ========================================================================= */}
      {activeSubNode === "gateways" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div>
              <span className="text-xs font-mono text-primary font-bold">
                The 7 Governance Stage-Gates
              </span>
              <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                بوابات الحوكمة السبع ومصفوفة الموافقات الملزمة لمهمة المراجعة
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                تخضع مهمة المراجعة الداخلية في كل مرحلة من مراحلها إلى "بوابة حوكمة" (Stage-Gate) تفصل بين المراجع
                والإدارة التنفيذية ولجنة المراجعة. لا يجوز الانتقال من مرحلة إلى تاليتها دون استيفاء معايير البوابة وتوثيق الاعتماد الرسمي.
              </p>
            </div>

            {/* Stage-Gates List */}
            <div className="space-y-4">
              {SEVEN_GOVERNANCE_STAGE_GATES.map((gate) => {
                const isCurrent = gate.stageId === activeStageId;
                return (
                  <div
                    key={gate.gateNumber}
                    className={cn(
                      "p-4 md:p-5 rounded-2xl border transition-all space-y-3",
                      isCurrent
                        ? "bg-primary/5 border-primary shadow-xs ring-1 ring-primary/30"
                        : "bg-secondary/20 border-border hover:bg-secondary/40"
                    )}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-primary text-primary-foreground font-black flex items-center justify-center text-sm font-mono shadow-xs">
                          {gate.gateNumber}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-black text-foreground text-sm md:text-base">{gate.name}</h3>
                            <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary">
                              المرحلة {gate.stageId}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{gate.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center">
                        <Badge variant="outline" className="text-xs font-bold border-border bg-card text-foreground">
                          سلطة الاعتماد: {gate.approvalLevel}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="space-y-1">
                        <strong className="text-foreground block text-[11px]">الجهة الحاكمة:</strong>
                        <span className="text-muted-foreground">{gate.governingBody}</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-foreground block text-[11px]">المستند الإلزامي المعتمد:</strong>
                        <span className="text-primary font-mono text-[11px]">{gate.primaryDocument}</span>
                      </div>
                      <div className="space-y-1">
                        <strong className="text-foreground block text-[11px]">أطر الحوكمة والمعايير الرقابية:</strong>
                        <span className="text-muted-foreground text-[11px]">{gate.governanceStandardRef}</span>
                      </div>
                    </div>

                    {/* Gate Criteria Checklist */}
                    <div className="p-3 rounded-xl bg-card border border-border space-y-1.5 text-xs">
                      <strong className="text-primary block text-[11px] font-bold">شروط اجتياز البوابة (Gate Criteria):</strong>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {gate.gateCriteria.map((crit, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                            <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                            <span>{crit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Escalation Rule */}
                    <div className="p-2.5 rounded-xl bg-destructive/5 border border-destructive/20 text-[11px] text-destructive flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong>قاعدة التصعيد والنزاع:</strong> {gate.escalationRule}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Governance Escalation Protocols Guide */}
            <div className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-3 text-xs">
              <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <Gavel className="w-4 h-4 text-primary" />
                بروتوكولات الحوكمة في فض النزاعات الرقابية وإدارة الاختلاف مع الإدارة التنفيذية:
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                  <strong className="text-foreground block text-xs">1. النزاع حول نتيجة الملاحظة:</strong>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    إذا رفضت الإدارة التنفيذية التوقيع على مسودة التقرير، لا يجوز حذف الملاحظة. يتم تثبيت رد الإدارة المكتوب بحياد،
                    مع إضافة تعقيب رئيس المراجعة المستقل، وعرض الخلاف أمام لجنة المراجعة للبت فيه بصفتها المرجع الأعلى.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                  <strong className="text-foreground block text-xs">2. اكتشاف واقعة احتيال أو تزوير:</strong>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    يتم تفعيل بروتوكول التصعيد الفوري (Immediate Interim Escalation)؛ يخطر رئيس المراجعة رئيس لجنة المراجعة والرئيس التنفيذي
                    خلال 24 ساعة بمذكرة سرية، دون انتظار اكتمال التقرير النهائي، مع التحفظ على الأدلة الرقمية وأوراق العمل.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                  <strong className="text-foreground block text-xs">3. قبول الإدارة لمخاطر حرجة (Risk Acceptance):</strong>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    طبقاً للمعيار الدولي GIAS 15.2، إذا قررت الإدارة عدم معالجة ملاحظة عالية الخطورة وتحمل الخطر،
                    يلزم رئيس المراجعة بإحاطة لجنة المراجعة رسمياً لتتولى اللجنة تقييم مدى توافق هذا القرار مع شهية مخاطر مجلس الإدارة.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: مختبر مصفوفة المخاطر والضوابط RCM (RCM LAB)                        */}
      {/* ========================================================================= */}
      {activeSubNode === "rcm_lab" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-primary font-bold">
                  Interactive RCM Field Simulator
                </span>
                <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                  مختبر مصفوفة المخاطر والضوابط الميداني (RCM Laboratory)
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                  تطبيق حي على بناء مصفوفة RCM لربط أهداف العمليات بالمخاطر والضوابط المانعة والكاشفة،
                  وتنفيذ اختبارات فحص التصميم (ToD) والتشغيل (ToE) لاحتساب الخطر المتبقي واستخراج الملاحظة.
                </p>
              </div>

              {/* Cycle Filter Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { id: "all", label: "كافة الدورات" },
                  { id: "procurement", label: "المشتريات" },
                  { id: "treasury", label: "الخزينة والمدفوعات" },
                  { id: "payroll", label: "الرواتب و HR" },
                  { id: "sales", label: "المبيعات والائتمان" }
                ].map((flt) => (
                  <Button
                    key={flt.id}
                    size="sm"
                    variant={rcmCycleFilter === flt.id ? "default" : "outline"}
                    onClick={() => setRcmCycleFilter(flt.id)}
                    className="text-xs h-8 whitespace-nowrap"
                  >
                    {flt.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* RCM Records Cards */}
            <div className="space-y-4">
              {filteredRcmRecords.map((rcm) => {
                const isTested = !!simulatedResultsState[rcm.id];
                return (
                  <div
                    key={rcm.id}
                    className="p-5 rounded-2xl border border-border bg-secondary/20 space-y-4 text-xs transition-all"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary">
                            {rcm.id}
                          </Badge>
                          <span className="font-bold text-foreground text-sm">{rcm.cycleName}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          <strong className="text-foreground">هدف العملية:</strong> {rcm.objective}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs font-bold",
                            rcm.inherentLevel === "حرج"
                              ? "bg-destructive/10 text-destructive border-destructive/30"
                              : "bg-warning/10 text-warning border-warning/30"
                          )}
                        >
                          خطر متأصل: {rcm.inherentLevel} ({rcm.inherentScore}/25)
                        </Badge>
                        <Button
                          size="sm"
                          variant={isTested ? "secondary" : "default"}
                          onClick={() => toggleRcmTest(rcm.id)}
                          className="text-xs gap-1.5 h-8"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>{isTested ? "إخفاء نتائج الفحص" : "تشغيل فحص الضابط الميداني"}</span>
                        </Button>
                      </div>
                    </div>

                    {/* Risk & Control Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Risk Side */}
                      <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <strong className="text-destructive flex items-center gap-1.5 font-bold">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            الحدث والمخاطر المهددة (Risk Event):
                          </strong>
                          <span className="text-[10px] font-mono text-muted-foreground">
                            الأثر: {rcm.inherentImpact} × الاحتمالية: {rcm.inherentLikelihood}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">{rcm.riskEvent}</p>
                      </div>

                      {/* Control Side */}
                      <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <strong className="text-primary flex items-center gap-1.5 font-bold">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            الضابط الرقابي المقابل (Control):
                          </strong>
                          <Badge variant="outline" className="text-[10px] font-mono border-primary/20 text-primary">
                            {rcm.controlType} • {rcm.controlNature}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-foreground leading-relaxed">{rcm.controlDescription}</p>
                        <div className="text-[10px] text-muted-foreground pt-1 border-t border-border">
                          <strong>المالك التنفيذي:</strong> {rcm.controlOwner}
                        </div>
                      </div>
                    </div>

                    {/* Audit Testing Procedures */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
                      <div className="p-2.5 rounded-xl bg-secondary/40 border border-border space-y-1">
                        <strong className="text-foreground block font-bold">اختبار فحص التصميم (ToD):</strong>
                        <span className="text-muted-foreground">{rcm.testOfDesign}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-secondary/40 border border-border space-y-1">
                        <strong className="text-foreground block font-bold">اختبار الفاعلية التشغيلية (ToE):</strong>
                        <span className="text-muted-foreground">{rcm.testOfOperatingEffectiveness}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-secondary/40 border border-border space-y-1">
                        <strong className="text-foreground block font-bold">استراتيجية وحجم العينة:</strong>
                        <span className="text-muted-foreground">{rcm.sampleStrategy}</span>
                      </div>
                    </div>

                    {/* Simulated Fieldwork Results (Revealed on click) */}
                    {isTested && (
                      <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-3 animate-in fade-in duration-200">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-primary/20 pb-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            <strong className="text-foreground text-xs font-bold">
                              نتائج الفحص الميداني المحاكي:
                            </strong>
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-[10px] font-bold",
                                rcm.simulatedTestResult.status === "pass"
                                  ? "bg-success/10 text-success border-success/30"
                                  : "bg-destructive/10 text-destructive border-destructive/30"
                              )}
                            >
                              {rcm.simulatedTestResult.statusLabel}
                            </Badge>
                          </div>

                          <span className="text-[11px] font-mono text-muted-foreground">
                            الخطر المتبقي الصافي: <strong className="text-foreground">{rcm.simulatedTestResult.residualRiskLevel}</strong>
                          </span>
                        </div>

                        <div className="space-y-1.5 text-[11px]">
                          <p><strong className="text-foreground">الأدلة المفحوصة:</strong> <span className="text-muted-foreground">{rcm.simulatedTestResult.evidenceInspected}</span></p>
                          <p><strong className="text-destructive">القصور المكتشف:</strong> <span className="text-foreground">{rcm.simulatedTestResult.identifiedDeficiency}</span></p>
                        </div>

                        <div className="p-2.5 rounded-lg bg-card border border-border text-[11px] flex items-center justify-between gap-2">
                          <div>
                            <strong className="text-primary block">عنوان الملاحظة الرقابية المستخرجة:</strong>
                            <span className="text-foreground font-bold">{rcm.simulatedTestResult.resultingFindingTitle}</span>
                          </div>
                          <Badge variant="outline" className="text-[10px] font-mono border-border bg-secondary">
                            جاهزة للصياغة بـ 5 C's
                          </Badge>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: صياغة الملاحظات بالمعايير الخمسة (FINDINGS 5 C'S)                   */}
      {/* ========================================================================= */}
      {activeSubNode === "findings_5c" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div>
              <span className="text-xs font-mono text-primary font-bold">
                The 5 C's Golden Framework
              </span>
              <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                صياغة الملاحظات الرقابية بالمعايير الخمسة الذهبية (Condition, Criteria, Cause, Consequence, Action)
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                التقرير الرقابي المتميز هو الذي يقنع الإدارة التنفيذية بالمعالجة بدلاً من الدخول في صراعات دفاعية.
                تعلم هنا كيف تحول الملاحظة من صياغة صدامية ضعيفة إلى صياغة مهنية محكمة تستوفي الأركان الخمسة لمعيار GIAS 14.4.
              </p>
            </div>

            {/* The 5 Golden Elements Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {[
                { label: "1. الحالة (Condition)", desc: "ما هو الواقع المشاهد الفعلي بالأدلة والأرقام؟", icon: Eye },
                { label: "2. المعيار (Criteria)", desc: "ما هي اللائحة أو السياسة التي تم خرقها؟", icon: Scale },
                { label: "3. السبب (Cause)", desc: "لماذا حدث الانحراف؟ (السبب الجذري 5 Whys)", icon: AlertTriangle },
                { label: "4. الأثر (Consequence)", desc: "ما هي المخاطر المالية أو التشغيلية المترتبة؟", icon: TrendingUp },
                { label: "5. التوصية (Action)", desc: "كيف نعالج السبب الجذري لمنع التكرار؟", icon: CheckCircle2 }
              ].map((c, i) => {
                const Icon = c.icon;
                return (
                  <div key={i} className="p-3 rounded-2xl bg-secondary/30 border border-border space-y-1 text-center">
                    <div className="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center mx-auto">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <strong className="text-foreground text-xs block font-bold">{c.label}</strong>
                    <p className="text-[10px] text-muted-foreground">{c.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Case Selector Tabs */}
            <div className="space-y-2 pt-2 border-t border-border">
              <span className="text-xs font-bold text-foreground block">
                اختر دراسة حالة لمقارنة الصياغة الضعيفة بالصياغة المهنية المعتمدة 5 C's:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {FINDINGS_5C_SHOWCASE.map((caseItem) => (
                  <Button
                    key={caseItem.id}
                    size="sm"
                    variant={selected5CCaseId === caseItem.id ? "default" : "outline"}
                    onClick={() => setSelected5CCaseId(caseItem.id)}
                    className="text-xs h-8 whitespace-nowrap"
                  >
                    <span>{caseItem.topic}</span>
                    <Badge variant="outline" className="text-[10px] font-mono mr-1">
                      {caseItem.riskRating}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            {/* Active Case Comparative Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Bad Combative Draft */}
              <div className="p-5 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-3 text-xs flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between border-b border-destructive/20 pb-2">
                    <span className="font-bold text-destructive flex items-center gap-1.5 text-xs">
                      <AlertTriangle className="w-4 h-4" />
                      الصياغة الركيكة / الصدامية (تجنبها تماماً):
                    </span>
                    <Badge variant="outline" className="text-[10px] font-mono border-destructive/30 text-destructive">
                      مرفوضة مهنياً
                    </Badge>
                  </div>
                  <h4 className="font-bold text-destructive text-sm">{active5CCase.badDraft.title}</h4>
                  <div className="p-3 rounded-xl bg-card/60 border border-destructive/10 text-[11px] text-foreground leading-relaxed italic">
                    "{active5CCase.badDraft.description}"
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-[11px] text-destructive space-y-1 mt-3">
                  <strong className="block font-bold">لماذا تفشل هذه الصياغة؟ (نقد فني):</strong>
                  <span>{active5CCase.badDraft.critique}</span>
                </div>
              </div>

              {/* Professional 5 C's Draft */}
              <div className="p-5 rounded-2xl bg-success/5 border border-success/30 space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-success/20 pb-2">
                  <span className="font-bold text-success flex items-center gap-1.5 text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    الصياغة المهنية بالمعايير الخمسة (The 5 C's):
                  </span>
                  <Badge variant="outline" className="text-[10px] font-mono border-success/30 text-success">
                    معيار GIAS 14.4
                  </Badge>
                </div>

                <h4 className="font-bold text-foreground text-sm">{active5CCase.professionalDraft5C.title}</h4>

                <div className="space-y-2 text-[11px] leading-relaxed">
                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <strong className="text-primary block font-bold">1. الحالة الواقعية (Condition):</strong>
                    <span className="text-foreground">{active5CCase.professionalDraft5C.condition}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <strong className="text-primary block font-bold">2. المعيار والسياسة (Criteria):</strong>
                    <span className="text-foreground">{active5CCase.professionalDraft5C.criteria}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <strong className="text-primary block font-bold">3. السبب الجذري (Cause):</strong>
                    <span className="text-foreground">{active5CCase.professionalDraft5C.cause}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <strong className="text-destructive block font-bold">4. الأثر والمخاطر المترتبة (Consequence):</strong>
                    <span className="text-foreground">{active5CCase.professionalDraft5C.consequence}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    <strong className="text-success block font-bold">5. التوصية التصحيحية (Corrective Action):</strong>
                    <span className="text-foreground whitespace-pre-line">{active5CCase.professionalDraft5C.correctiveAction}</span>
                  </div>
                </div>

                {/* Management Response & Action Plan */}
                <div className="p-3 rounded-xl bg-secondary/40 border border-border space-y-2 text-[11px]">
                  <strong className="text-foreground block font-bold">رد الإدارة التنفيذية وخطة المعالجة:</strong>
                  <p className="text-muted-foreground">{active5CCase.professionalDraft5C.managementResponse}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border text-[10px]">
                    <span className="text-muted-foreground">
                      <strong>مسؤول المعالجة:</strong> {active5CCase.professionalDraft5C.actionOwner}
                    </span>
                    <span className="font-mono text-primary font-bold">
                      <strong>تاريخ الإنجاز:</strong> {active5CCase.professionalDraft5C.targetDate}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: الحقيبة الوثائقية والنماذج الرسمية (ARTIFACTS)                      */}
      {/* ========================================================================= */}
      {activeSubNode === "artifacts" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div>
              <span className="text-xs font-mono text-primary font-bold">
                Engagement Working Papers & Official Templates
              </span>
              <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                الحقيبة الوثائقية لأوراق العمل والنماذج الرسمية للمهمة (المراحل 1 - 7)
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                استعرض النماذج وأوراق العمل المعتمدة لكل مرحلة من مراحل المراجعة الداخلية.
                يمكنك معاينة النموذج، قراءة سيناريو ورقة العمل والحالة الميدانية، ونسخ المحتوى للاستخدام التطبيقي.
              </p>
            </div>

            {/* Artifacts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {LIFECYCLE_STAGES.map((st) => {
                const bundle = LIFECYCLE_STAGE_ARTIFACTS[st.id] || LIFECYCLE_STAGE_ARTIFACTS[1];
                const Icon = st.icon;
                return (
                  <div
                    key={st.id}
                    className="p-5 rounded-2xl border border-border bg-secondary/20 space-y-4 text-xs flex flex-col justify-between hover:border-primary/40 hover:bg-secondary/30 transition-all"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-lg bg-primary/20 text-primary flex items-center justify-center font-bold text-xs font-mono">
                          {st.id}
                        </span>
                        <Badge variant="outline" className="text-[10px] font-mono border-border bg-card">
                          {bundle.template.format}
                        </Badge>
                      </div>

                      <h3 className="font-bold text-foreground text-sm line-clamp-1">{bundle.template.name}</h3>
                      <p className="text-[11px] text-muted-foreground line-clamp-2">{bundle.template.purpose}</p>

                      <div className="p-2.5 rounded-xl bg-card border border-border text-[10px] space-y-1">
                        <strong className="text-primary block font-mono">ورقة العمل: {bundle.workpaper.ref}</strong>
                        <span className="text-muted-foreground line-clamp-2">{bundle.workpaper.title}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-border">
                      <Button
                        size="sm"
                        onClick={() => setSelectedArtifactModal({ isOpen: true, bundle })}
                        className="w-full text-xs gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>معاينة ورقة العمل والنموذج</span>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 7: قائمة الجاهزية الميدانية الشاملة (CHECKLIST)                       */}
      {/* ========================================================================= */}
      {activeSubNode === "checklist" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-primary font-bold">
                  Engagement Readiness Verification Checklist
                </span>
                <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                  قائمة التحقق الميدانية الشاملة لدورة حياة مهمة المراجعة (14 معياراً)
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                  تأكد من اجتياز كافة متطلبات الجودة والمعايير المهنية والحوكمة عبر المراحل السبع.
                  كل بند تجتازه يمنحك +50 XP ويتم حفظه تلقائياً في سجل تقدمك.
                </p>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/40 border border-border shrink-0">
                <CheckSquare className="w-5 h-5 text-success" />
                <div className="text-right">
                  <div className="text-lg font-black text-foreground font-mono">
                    {step3ChecklistCompletedCount} / {step3TotalItems}
                  </div>
                  <span className="text-[10px] text-muted-foreground">نسبة الجاهزية: {step3ProgressPct}%</span>
                </div>
              </div>
            </div>

            {/* Checklist Items */}
            <div className="space-y-3">
              {LIFECYCLE_14_CHECKLIST_ITEMS.map((item) => {
                const isChecked = !!completedItems[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => onMarkCompleted(item.id, item.title)}
                    className={cn(
                      "p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 text-xs",
                      isChecked
                        ? "bg-success/5 border-success/30 shadow-2xs"
                        : "bg-secondary/20 border-border hover:bg-secondary/40"
                    )}
                  >
                    <div
                      className={cn(
                        "w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                        isChecked
                          ? "bg-success text-success-foreground border-success"
                          : "border-muted-foreground/40 bg-card"
                      )}
                    >
                      {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] font-mono border-border bg-card">
                            المرحلة {item.stageNumber}: {item.stageName}
                          </Badge>
                          <h4 className={cn("font-bold text-sm", isChecked ? "text-success line-through opacity-80" : "text-foreground")}>
                            {item.title}
                          </h4>
                        </div>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] font-mono",
                            item.category === "governance" && "border-primary/30 text-primary",
                            item.category === "standards" && "border-info/30 text-info",
                            item.category === "risks" && "border-warning/30 text-warning"
                          )}
                        >
                          {item.categoryLabel}
                        </Badge>
                      </div>

                      <p className="text-[11px] text-muted-foreground leading-relaxed">{item.description}</p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-[10px]">
                        <span className="text-muted-foreground font-mono">
                          <strong>المعيار:</strong> {item.governingStandard}
                        </span>
                        <span className="text-primary font-mono font-medium">
                          <strong>دليل التحقق:</strong> {item.deliverableEvidence}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 8: المحاور التخصصية الأربعة للمتدرب (AXES)                             */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-border bg-card p-5 md:p-6 rounded-3xl space-y-6">
            <div>
              <span className="text-xs font-mono text-primary font-bold">
                Trainee Core Learning Axes (Step 3)
              </span>
              <h2 className="text-xl md:text-2xl font-black text-foreground mt-0.5">
                المحاور التخصصية الأربعة لإتقان دورة حياة مهمة المراجعة
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mt-1">
                المحاور الأربعة الأساسية المعتمدة في منهجية التدريب؛ يركز كل محور على حزمة من المهارات الميدانية
                ويتيح لك كسب 50 XP عند إتمام الفحص.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(TRAINEE_STEPS_ROADMAP.find(s => s.tabKey === "lifecycle") || TRAINEE_STEPS_ROADMAP[0]).specializedAxes.map((axis) => {
                const itemKey = `level_6_axis_${axis.number}`;
                const isCompleted = !!(completedItems[itemKey] || completedItems[`step_3_axis_${axis.number}`]);
                const Icon = axis.icon;
                return (
                  <div
                    key={axis.number}
                    className={cn(
                      "p-5 rounded-2xl border transition-all space-y-4 text-xs flex flex-col justify-between",
                      isCompleted
                        ? "bg-success/5 border-success/30 shadow-xs"
                        : "bg-secondary/20 border-border hover:bg-secondary/40"
                    )}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs font-mono font-bold",
                            isCompleted ? "border-success/30 text-success bg-success/10" : "border-border text-muted-foreground"
                          )}
                        >
                          {isCompleted ? "تم الإتقان ✓ (+50 XP)" : "المحور " + axis.number}
                        </Badge>
                      </div>

                      <div>
                        <h3 className="font-bold text-foreground text-sm md:text-base">{axis.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{axis.subtitle}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-card border border-border text-[11px] text-muted-foreground">
                        <strong className="text-primary block font-bold mb-0.5">المخرج التدريبي:</strong>
                        <span>{axis.deliverable}</span>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      variant={isCompleted ? "secondary" : "default"}
                      onClick={() => onMarkCompleted(itemKey, axis.title)}
                      className="w-full text-xs gap-2"
                    >
                      {isCompleted ? (
                        <>
                          <Check className="w-4 h-4 text-success" />
                          <span>إلغاء التأشير</span>
                        </>
                      ) : (
                        <>
                          <CheckSquare className="w-4 h-4" />
                          <span>تأكيد إتقان المحور (+50 XP)</span>
                        </>
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB: محرك المهمة الافتراضية الميدانية (AUDIT MISSION ENGINE) */}
      {/* ========================================================================= */}
      {activeSubNode === "mission_engine" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-card border border-primary/30 p-5 md:p-6 rounded-2xl shadow-xs space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Workflow className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-black text-foreground">
                    محرك المهمة الرقابية الافتراضية الشاملة (Audit Mission Simulation Engine)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    محاكاة تفاعلية حية لدورة حياة مهمة التدقيق الميداني عبر المفاتيح الخمسة: من التأسيس حتى إصدار التقرير والاعتماد
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={() => setActiveSubNode("stages")}
                variant="ghost"
                size="sm"
                className="text-xs font-bold text-primary hover:bg-primary/10"
              >
                <span>العودة للمراحل السبع</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          <AuditMissionEngine
            currentDept={ENTERPRISE_DEPARTMENTS_DATA[0]}
            currentDeptCycle={DEPARTMENT_OPERATIONAL_CYCLES["procurement"]}
            onSelectDept={() => {}}
            onOpenDeptSelector={() => {}}
            onOpenToolkit={() => {}}
            onSwitchToProMode={() => {}}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* ARTIFACT PREVIEW DIALOG MODAL                                             */}
      {/* ========================================================================= */}
      <Dialog
        open={selectedArtifactModal.isOpen}
        onOpenChange={(open) => setSelectedArtifactModal(prev => ({ ...prev, isOpen: open }))}
      >
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-card border-border text-foreground">
          {selectedArtifactModal.bundle && (
            <div className="space-y-5 text-xs">
              <DialogHeader className="border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs font-mono border-primary/30 text-primary">
                    {selectedArtifactModal.bundle.template.id}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">
                    المرحلة {selectedArtifactModal.bundle.stageId} • {selectedArtifactModal.bundle.template.format}
                  </span>
                </div>
                <DialogTitle className="text-lg md:text-xl font-black text-foreground">
                  {selectedArtifactModal.bundle.template.name}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  {selectedArtifactModal.bundle.template.purpose}
                </DialogDescription>
              </DialogHeader>

              {/* Template Fields */}
              <div className="p-3.5 rounded-xl bg-secondary/30 border border-border space-y-2">
                <strong className="text-primary block text-xs font-bold">الحقول الأساسية المضمنة في النموذج:</strong>
                <div className="flex flex-wrap gap-1.5">
                  {selectedArtifactModal.bundle.template.keyFields.map((f, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-card border border-border text-[11px] text-foreground font-mono">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Workpaper Showcase */}
              <div className="p-4 rounded-xl bg-card border border-border space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <strong className="text-foreground text-xs font-bold">
                    ورقة العمل المعتمدة: {selectedArtifactModal.bundle.workpaper.title}
                  </strong>
                  <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary">
                    {selectedArtifactModal.bundle.workpaper.ref}
                  </Badge>
                </div>
                <div className="space-y-2 text-[11px] leading-relaxed">
                  <p><strong className="text-foreground">الهدف من الفحص:</strong> {selectedArtifactModal.bundle.workpaper.objective}</p>
                  <p><strong className="text-foreground">نطاق الفحص:</strong> {selectedArtifactModal.bundle.workpaper.scope}</p>
                  <div>
                    <strong className="text-foreground block mb-1">خطوات الفحص الميدانية:</strong>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground pr-2">
                      {selectedArtifactModal.bundle.workpaper.testingSteps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-2.5 rounded-lg bg-secondary/40 text-muted-foreground">
                    <strong className="text-destructive block">عينة من الملاحظة المرصودة:</strong>
                    {selectedArtifactModal.bundle.workpaper.sampleFinding}
                  </div>
                  <div className="p-2.5 rounded-lg bg-success/10 border border-success/30 text-success">
                    <strong className="block">استنتاج المدقق النهائي:</strong>
                    {selectedArtifactModal.bundle.workpaper.conclusion}
                  </div>
                </div>
              </div>

              {/* Case Study */}
              <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-2 text-[11px] leading-relaxed">
                <strong className="text-foreground text-xs font-bold block">
                  الحالة الواقعية: {selectedArtifactModal.bundle.caseStudy.title}
                </strong>
                <p><strong className="text-muted-foreground">السيناريو:</strong> {selectedArtifactModal.bundle.caseStudy.scenario}</p>
                <p><strong className="text-primary">التحري الرقابي:</strong> {selectedArtifactModal.bundle.caseStudy.investigation}</p>
                <p><strong className="text-success">الإجراء التصحيحي:</strong> {selectedArtifactModal.bundle.caseStudy.correctiveAction}</p>
                <div className="pt-1 text-foreground font-medium">
                  <strong>النتيجة النهائية:</strong> {selectedArtifactModal.bundle.caseStudy.outcome}
                </div>
              </div>

              {/* Checklist */}
              <div className="p-3.5 rounded-xl bg-card border border-border space-y-2 text-[11px]">
                <strong className="text-foreground block text-xs font-bold">
                  قائمة تحقق المرحلة ({selectedArtifactModal.bundle.checklist.governingStandard}):
                </strong>
                <div className="space-y-1.5 text-muted-foreground">
                  {selectedArtifactModal.bundle.checklist.items.map((it, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{it}</span>
                    </div>
                  ))}
                </div>
              </div>

              <DialogFooter className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-border">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const textContent = `${selectedArtifactModal.bundle?.template.name}\n${selectedArtifactModal.bundle?.template.purpose}\n\nWorkpaper: ${selectedArtifactModal.bundle?.workpaper.title}\nRef: ${selectedArtifactModal.bundle?.workpaper.ref}\nObjective: ${selectedArtifactModal.bundle?.workpaper.objective}\nConclusion: ${selectedArtifactModal.bundle?.workpaper.conclusion}`;
                    handleCopyText(textContent, selectedArtifactModal.bundle?.template.name || "النموذج");
                  }}
                  className="text-xs gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>نسخ ملخص النموذج</span>
                </Button>

                <Button
                  size="sm"
                  onClick={() => {
                    const textContent = `${selectedArtifactModal.bundle?.template.name}\n${selectedArtifactModal.bundle?.template.purpose}\n\nWorkpaper: ${selectedArtifactModal.bundle?.workpaper.title}\nRef: ${selectedArtifactModal.bundle?.workpaper.ref}\nObjective: ${selectedArtifactModal.bundle?.workpaper.objective}\nConclusion: ${selectedArtifactModal.bundle?.workpaper.conclusion}\n\nCase Study: ${selectedArtifactModal.bundle?.caseStudy.title}\nScenario: ${selectedArtifactModal.bundle?.caseStudy.scenario}\nOutcome: ${selectedArtifactModal.bundle?.caseStudy.outcome}`;
                    handleDownloadText(`${selectedArtifactModal.bundle?.template.id}.txt`, textContent);
                  }}
                  className="text-xs gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل ملف النموذج (.txt)</span>
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
