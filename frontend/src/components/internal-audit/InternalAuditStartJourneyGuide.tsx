// src/components/internal-audit/InternalAuditStartJourneyGuide.tsx
// Comprehensive Pedagogical Guide for Step 1: Start Your Journey (ابدأ رحلتك)
// Modules:
// 1. التعريف بالمنصة ورؤيتها وبيئة المحاكاة التفاعلية (Platform Overview & Ecosystem)
// 2. دليل الاستخدام والتنقل الذكي في الأدوات (Platform User Guide & Walkthrough)
// 3. تقييم المستوى المهني المبدئي (Diagnostic Assessment & Strengths Analysis)
// 4. تحديد أهداف التعلم والمسار المهني المخصص (Learning Goals, Roadmaps & Time Commitment)

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ENABLE_CERTIFICATE_FEATURE } from "@/config/featureFlags";
import {
  Rocket,
  Compass,
  BookOpen,
  CheckSquare,
  Target,
  Award,
  Layers,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  HelpCircle,
  Clock,
  Calendar,
  Users,
  ShieldCheck,
  SlidersHorizontal,
  FileText,
  FileCheck,
  GraduationCap,
  ExternalLink,
  Copy,
  Lightbulb,
  AlertTriangle,
  RotateCcw,
  BarChart3,
  BrainCircuit,
  TrendingUp,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import { TRAINEE_STEPS_ROADMAP } from "@/data/internalAuditMapContent";
import CosoGlassCube3D from "@/components/internal-audit/CosoGlassCube3D";

// ---------------------------------------------------------------------------
// 1. PLATFORM WINGS (أجنحة وأقسام المنصة)
// ---------------------------------------------------------------------------
export interface PlatformWing {
  id: string;
  stationNumber: number;
  title: string;
  badge: string;
  icon: React.ElementType;
  description: string;
  targetAudience: string;
  keyOutputs: string[];
  linkPath: string;
  imageUrl: string;
}

export const PLATFORM_WINGS: PlatformWing[] = [
  {
    id: "wing-onboarding",
    stationNumber: 1,
    title: "1. ابدأ رحلتك وتقييم المستوى",
    badge: "نقطة الانطلاق",
    icon: Rocket,
    description: "التعريف بالمنصة، فهم دليل الاستخدام، خوض الاختبار التشخيصي لتحديد مستواك، واختيار مسارك التدريبي المخصص.",
    targetAudience: "كافة المتدربين والمهنيين الجدد الراغبين في تقييم مستواهم وبناء خطة تعلم شخصية.",
    keyOutputs: ["تقرير تشخيص المستوى المعرفي", "خطة الأهداف والالتزام الزمني", "فهم خريطة وأدوات المنصة"],
    linkPath: "/map?level=1",
    imageUrl: "/images/audit-map/step-1-start.webp"
  },
  {
    id: "wing-knowledge",
    stationNumber: 2,
    title: "2. تأسيس المعرفة المهنية والثقافة",
    badge: "Professional Knowledge",
    icon: BrainCircuit,
    description: "المهارات والثقافة الرقابية والشك الموضوعي، المعايير العالمية IIA GIAS 2024، الحوكمة، وإدارة المخاطر والرقابة (COSO).",
    targetAudience: "المتدربون والممارسون الراغبون في ترسيخ الفهم المعياري والحوكمي والشك المهني قبل الممارسة الميدانية.",
    keyOutputs: ["استيعاب معايير GIAS 2024 الخمسة", "نموذج الخطوط الثلاثة", "إطار COSO IC & ERM والشك المهني"],
    linkPath: "/map?level=2",
    imageUrl: "/images/audit-map/step-2-knowledge.webp"
  },
  {
    id: "wing-establishment",
    stationNumber: 3,
    title: "3. تأسيس إدارة المراجعة والمعايير",
    badge: "Greenfield Setup",
    icon: BookOpen,
    description: "تعلم كيفية البدء في تأسيس إدارة المراجعة الداخلية من الصفر: صياغة الميثاق، التبعية المزدوجة، مصفوفة DOA، ومدونة الأخلاقيات.",
    targetAudience: "رؤساء المراجعة التنفيذيون (CAE)، مدراء الإدارات قيد التأسيس، والمراجعون الراغبون في فهم الحوكمة التأسيسية.",
    keyOutputs: ["ميثاق المراجعة المعتمد (Charter)", "مصفوفة الصلاحيات (DOA)", "خريطة الـ 90 يوماً للتأسيس"],
    linkPath: "/map?level=3",
    imageUrl: "/images/audit-map/step-3-charter.webp"
  },
  {
    id: "wing-planning",
    stationNumber: 4,
    title: "4. التخطيط المبني على المخاطر (RBAAP)",
    badge: "Risk-Based Planning",
    icon: Compass,
    description: "فهم المنشأة ونموذج الأعمال، حصر مجتمع المراجعة (Audit Universe)، سجل المخاطر وتقييمها، وإعداد واعتماد الخطة السنوية وحساب الساعات.",
    targetAudience: "رؤساء المراجعة (CAE)، مدراء التخطيط، والمراجعون المكلفون بإعداد خطة التدقيق السنوية وحساب الموارد.",
    keyOutputs: ["حصر مجتمع المراجعة لـ 16 كياناً", "مصفوفة ترتيب الأولويات وخريطة الحرارة", "الخطة السنوية ومذكرة الاعتماد للجنة المراجعة"],
    linkPath: "/map?level=4",
    imageUrl: "/images/audit-map/step-4-planning.webp"
  },
  {
    id: "wing-fieldwork",
    stationNumber: 5,
    title: "5. تنفيذ المهمات الميدانية",
    badge: "Fieldwork Execution",
    icon: FileText,
    description: "برامج المراجعة التفصيلية، أوراق العمل القياسية والربط التقاطعي، أساليب الاختبار الرقابي، جمع الأدلة الكافية والموثوقة، وصياغة الملاحظات (5 C's) والتوصيات.",
    targetAudience: "المراجعون الميدانيون وقادة الفرق والمشرفون المكلفون بتنفيذ واختبار وتوثيق إجراءات التدقيق.",
    keyOutputs: ["برنامج المراجعة الميداني المعتمد", "ملف أوراق العمل الموثقة WP", "سجل الملاحظات المصاغة بالأركان الخمسة"],
    linkPath: "/map?level=5",
    imageUrl: "/images/audit-map/step-5-fieldwork.webp"
  },
  {
    id: "wing-reporting",
    stationNumber: 6,
    title: "6. التقارير والمتابعة",
    badge: "Reporting & Follow-up",
    icon: FileCheck,
    description: "صياغة واستخلاص النتائج، إعداد التقرير التنفيذي ومنح الرأي الرقابي العام، متابعة الإجراءات التصحيحية (CAP)، وإعداد حزمة العرض الفصلي للجنة المراجعة.",
    targetAudience: "المراجعون الميدانيون ورؤساء الفرق ورؤساء المراجعة (CAE) الراغبون في إتقان إعداد التقارير ومتابعة المعالجات.",
    keyOutputs: ["التقرير التنفيذي والرأي الرقابي العام", "سجل متابعة خطط المعالجة CAP وتحليل التقادم", "حزمة العرض الفصلي للجنة المراجعة"],
    linkPath: "/map?level=6",
    imageUrl: "/images/audit-map/step-6-reporting.webp"
  },
  {
    id: "wing-quality",
    stationNumber: 7,
    title: "7. تقييم الجودة والاعتماد المهني",
    badge: "QAIP & Accreditation",
    icon: TrendingUp,
    description: "برنامج ضمان وتحسين الجودة (QAIP)، التقييم الداخلي المستمر والسنوي، الاستعداد للتقييم الخارجي (EQA) ونيل تصنيف التوافق العام (GC)، وخطة التحسين المستمر.",
    targetAudience: "رؤساء المراجعة التنفيذيون (CAE)، مسؤولو الجودة الرقابية، والمراجعون الساعون لنيل الاعتماد المهني الدولي.",
    keyOutputs: ["ميثاق وإجراءات برنامج QAIP", "سجل التقييم الداخلي السنوي والرقابي", "ملف الاستعداد للتقييم الخارجي EQA وخطة التحسين"],
    linkPath: "/map?level=7",
    imageUrl: "/images/audit-map/step-7-quality.webp"
  },
  {
    id: "wing-departments",
    stationNumber: 8,
    title: "8. فحص الـ 16 إدارة تشغيلية",
    badge: "Operations Audit",
    icon: Layers,
    description: "تشريح وفحص العمليات التشغيلية لـ 16 إدارة كبرى (المشتريات، المخازن، المالية، التقنية...) عبر معايير الحوكمة و SOD ومكافحة الاحتيال.",
    targetAudience: "المراجعون الميدانيون المكلفون بفحص إدارات متخصصة وفهم تدفق مسارات العمليات الواقعية.",
    keyOutputs: ["خرائط التدفق التشغيلي SOP", "مصفوفات الفصل بين المهام SOD", "سجل كشف مؤشرات الاحتيال"],
    linkPath: "/map?level=4",
    imageUrl: "/images/audit-map/step-8-operations.webp"
  },
  {
    id: "wing-lifecycle",
    stationNumber: 9,
    title: "9. دورة حياة المهمة الرقابية",
    badge: "Engagement Lifecycle",
    icon: SlidersHorizontal,
    description: "إتقان تنفيذ مهمة مراجعة متكاملة عبر 7 مراحل وبوابات الحوكمة السبع: مصفوفة RCM، الفحص الميداني، صياغة 5 C's، و QAIP.",
    targetAudience: "قادة فرق المراجعة ومدراء المهام الراغبون في إتقان دورة المهمة وفق معايير GIAS 2024.",
    keyOutputs: ["مصفوفة المخاطر والضوابط RCM", "أوراق العمل الميدانية المقفلة", "تقرير المراجعة بصيغة 5 C's"],
    linkPath: "/map?level=9",
    imageUrl: "/images/audit-map/step-9-lifecycle.webp"
  },
  {
    id: "wing-simulators",
    stationNumber: 10,
    title: "10. مختبر المحاكاة التفاعلية",
    badge: "Simulation Lab",
    icon: Target,
    description: "أدوات محاكاة عملية حية: حاسبة العينات الإحصائية، محاكي المقابلات واستقصاء المسار، ومختبر الأدلة الجنائية لكشف الاحتيال.",
    targetAudience: "المتدربون الباحثون عن ممارسة تدريبية عملية وتطبيق إجراءات الفحص على سيناريوهات واقعية.",
    keyOutputs: ["عينات إحصائية مبررة مهنياً", "محاضر مقابلات التقصي", "تقارير فحص الأدلة الجنائية"],
    linkPath: "/map?level=10",
    imageUrl: "/images/audit-map/step-10-simulators.webp"
  },
  {
    id: "wing-toolkits",
    stationNumber: 11,
    title: ENABLE_CERTIFICATE_FEATURE
      ? "11. حقيبة النماذج والشهادة المعتمدة"
      : "11. حقيبة النماذج وأوراق العمل المعتمدة",
    badge: "44 قالباً معتمداً",
    icon: FileText,
    description: ENABLE_CERTIFICATE_FEATURE
      ? "حقيبة الوثائق الرقابية الجاهزة: نماذج الميثاق، مذكرات التخطيط، أوراق العمل الميدانية، قوائم التحقق، وقوالب التقارير التنفيذية والشهادة الرقمية."
      : "حقيبة الوثائق الرقابية الجاهزة: نماذج الميثاق، مذكرات التخطيط، أوراق العمل الميدانية، قوائم التحقق، وقوالب التقارير التنفيذية.",
    targetAudience: ENABLE_CERTIFICATE_FEATURE
      ? "الممارسون الميدانيون الراغبون في تحميل نماذج جاهزة وإصدار شهادة اجتياز المسار المعتمدة."
      : "الممارسون الميدانيون الراغبون في تحميل نماذج وأوراق عمل جاهزة للتطبيق المباشر.",
    keyOutputs: ENABLE_CERTIFICATE_FEATURE
      ? ["44 قالباً تنفيذياً Word/Excel", "قوائم تحقق إجرائية تفاعلية", "شهادة الإتقان الرقمية المعتمدة"]
      : ["44 قالباً تنفيذياً Word/Excel", "قوائم تحقق إجرائية تفاعلية", "أدلة وتقارير تنفيذية معتمدة"],
    linkPath: "/map?level=11",
    imageUrl: "/images/audit-map/step-11-vault.webp"
  }
];

// ---------------------------------------------------------------------------
// 2. DIAGNOSTIC ASSESSMENT QUESTIONS (اختبار تقييم المستوى المبدئي)
// ---------------------------------------------------------------------------
export interface DiagnosticQuestion {
  id: number;
  category: string;
  question: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    category: "الحوكمة والميثاق (Governance & Charter)",
    question: "ما هي الجهة المخولة نظاماً باعتماد ميثاق المراجعة الداخلية (Audit Charter) وفق معايير IIA GIAS 2024 وأطر الحوكمة؟",
    options: [
      { id: "A", text: "الرئيس التنفيذي للشركة (CEO) منفرداً" },
      { id: "B", text: "مجلس الإدارة بناءً على توصية وموافقة لجنة المراجعة" },
      { id: "C", text: "مدير الشؤون القانونية والموارد البشرية" },
      { id: "D", text: "المراجع الخارجي المستقل في تقريره السنوي" }
    ],
    correctOptionId: "B",
    explanation: "ميثاق المراجعة الداخلية وثيقة دستورية وظيفية تمنح الإدارة شرعيتها واستقلاليتها، ولا يجوز اعتمادها إلا من مجلس الإدارة بناءً على توصية لجنة المراجعة وفق معيار GIAS 6.1 والمادة 77 من لائحة حوكمة هيئة السوق المالية."
  },
  {
    id: 2,
    category: "المعايير الدولية (IIA GIAS 2024)",
    question: "كم عدد المجالات (Domains) الرئيسية التي يقوم عليها الهيكل الجديد لمعايير المراجعة الداخلية العالمية (GIAS 2024)؟",
    options: [
      { id: "A", text: "3 مجالات رئيسية" },
      { id: "B", text: "4 مجالات رئيسية" },
      { id: "C", text: "5 مجالات رئيسية تضم 15 مبدأ" },
      { id: "D", text: "7 مجالات رئيسية" }
    ],
    correctOptionId: "C",
    explanation: "يتكون إطار المعايير العالمية الجديدة GIAS 2024 من 5 مجالات أساسية: (1) غرض المراجعة، (2) الأخلاقيات والمهنية، (3) حوكمة الوظيفة، (4) إدارة وظيفة المراجعة، و (5) تنفيذ خدمات المراجعة الداخلية، وتندرج تحتها 15 مبدأ ملزماً."
  },
  {
    id: 3,
    category: "إدارة المخاطر و RCM (Risk & Controls)",
    question: "ما هو التعريف الدقيق لـ 'الخطر المتبقي' (Residual Risk) في المنهجية الرقابية الحديثة؟",
    options: [
      { id: "A", text: "الخطر الكامن في النشاط قبل تطبيق أي ضوابط رقابية أو وقائية" },
      { id: "B", text: "الخطر الصافي القائم بعد احتساب كفاءة وفاعلية الضوابط الرقابية المطبقة" },
      { id: "C", text: "الخطر المالي الناتج حصراً عن تقلبات أسعار الصرف والتضخم" },
      { id: "D", text: "الخطر الذي تتجاهله الإدارة التنفيذية لقلة أهميته" }
    ],
    correctOptionId: "B",
    explanation: "الخطر المتبقي (Residual Risk) يمثل مستوى الخطر المتبقي الفعلي بعد تفعيل الضوابط الرقابية المانعة والكاشفة. ويحسب بالمعادلة: الخطر المتأصل × (1 - كفاءة الضوابط الرقابية)."
  },
  {
    id: 4,
    category: "الفحص الميداني وصياغة الملاحظات (Fieldwork & 5 C's)",
    question: "ما هي الأركان الخمسة الذهبية (The 5 C's) الواجب استيفاؤها لصياغة ملاحظة رقابية مهنية وفق المعايير؟",
    options: [
      { id: "A", text: "الحالة (Condition)، المعيار (Criteria)، السبب (Cause)، الأثر (Consequence)، والتوصية (Corrective Action)" },
      { id: "B", text: "الاسم، التاريخ، القسم، المبلغ، والعقوبة المقترحة" },
      { id: "C", text: "الشكوى، التحقيق، الأدلة، الإنذار، والفصل من العمل" },
      { id: "D", text: "العرض، الطلب، السعر، الفاتورة، وسند الصرف" }
    ],
    correctOptionId: "A",
    explanation: "معيار GIAS 14.4 يلزم بصياغة الملاحظات وفق المعايير الخمسة الذهبية لضمان الموضوعية المهنية وربط التوصية بالسبب الجذري بدلاً من معالجة الأعراض السطحية."
  },
  {
    id: 5,
    category: "الرقابة الداخلية COSO (Internal Controls)",
    question: "ما هو الفارق الجوهري بين الضابط الرقابي المانع (Preventive) والضابط الكاشف (Detective)؟",
    options: [
      { id: "A", text: "الضابط المانع يحول دون وقوع الخطأ أو الاحتيال قبل حدوثه، بينما الكاشف يرصده بعد وقوعه لمعالجته" },
      { id: "B", text: "الضابط المانع تقني آلي دائماً والضابط الكاشف ورقي يدوي دائماً" },
      { id: "C", text: "الضابط المانع تطبقه لجنة المراجعة، والكاشف يطبقه المراجع الخارجي فقط" },
      { id: "D", text: "لا يوجد أي فرق بينهما؛ كلاهما يهدف لتأخير الإجراءات الإدارية" }
    ],
    correctOptionId: "A",
    explanation: "الضوابط المانعة (مثل المطابقة الثلاثية الآلية قبل الصرف أو الفصل بين المهام) تمنع الخطأ استباقياً، بينما الضوابط الكاشفة (مثل التسويات البنكية الشهرية ومطابقات الجرد) تكتشف الانحراف بعد حدوثه لتصحيحه والحد من تفاقمه."
  }
];

// ---------------------------------------------------------------------------
// 3. LEARNING TRACKS (المسارات المهنية المخصصة)
// ---------------------------------------------------------------------------
export interface LearningTrack {
  id: string;
  title: string;
  shortDesc: string;
  targetRole: string;
  recommendedHoursPerWeek: number;
  durationWeeks: number;
  featuredStations: number[];
  outcomes: string[];
}

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: "track-greenfield",
    title: "مسار تأسيس إدارة المراجعة الداخلية (Greenfield IA Setup)",
    shortDesc: "التركيز على بناء الإدارة من الصفر، صياغة الميثاق، الهيكل التنظيمي، التبعية، وميثاق السلوك المهني.",
    targetRole: "رئيس مراجعة تنفيذي (CAE)، مستشار حوكمة، أو مراجع مكلف بتأسيس قسم جديد.",
    recommendedHoursPerWeek: 4,
    durationWeeks: 8,
    featuredStations: [1, 2, 6],
    outcomes: ["إعداد ميثاق المراجعة المعتمد", "مصفوفة تفويض الصلاحيات والاستقلالية", "خطة العمل التأسيسية لـ 90 يوماً"]
  },
  {
    id: "track-operations",
    title: "مسار فحص العمليات التشغيلية لإدارات الشركات (Enterprise Operations)",
    shortDesc: "إتقان فحص الدورات التشغيلية لـ 16 إدارة كبرى، مصفوفات الفصل بين المهام (SOD)، ورصد مؤشرات الاحتيال.",
    targetRole: "مراجع داخلي، مراجع أول، أخصائي رقابة داخلية وضبط جودة العمليات.",
    recommendedHoursPerWeek: 6,
    durationWeeks: 10,
    featuredStations: [1, 3, 5, 6],
    outcomes: ["تشريح 16 دورة تشغيلية SOP", "بناء مصفوفات منع تعارض الصلاحيات SOD", "اكتشاف الثغرات ومؤشرات الاحتيال الحمراء"]
  },
  {
    id: "track-lifecycle",
    title: "مسار قيادة مهام التدقيق الميداني وإعداد التقارير (Audit Engagement Lead)",
    shortDesc: "إتقان دورة حياة المهمة الرقابية الكاملة: الخطة السنوية RBAAP، مصفوفات RCM، صياغة 5 C's، وبوابات الحوكمة.",
    targetRole: "مدير مراجعة، قائد فريق تدقيق ميداني، ومسؤول التواصل مع لجنة المراجعة.",
    recommendedHoursPerWeek: 6,
    durationWeeks: 8,
    featuredStations: [1, 4, 5, 6],
    outcomes: ["بناء مصفوفة RCM وبرنامج الفحص", "توثيق وفهرسة أوراق العمل الميدانية", "صياغة التقرير التنفيذي بالمعايير الخمسة 5 C's"]
  },
  {
    id: "track-toolkits",
    title: "مسار التطبيق الميداني المتقدم وحقيبة النماذج (Field Toolkits & Simulation)",
    shortDesc: "التمكن من استخدام المحاكيات التفاعلية وإتقان توظيف الـ 44 قالباً ونموذجاً رقابياً في بيئة العمل الواقعية.",
    targetRole: "الممارسون الميدانيون الراغبون في تعزيز سرعة ودقة توثيق أوراق العمل واختبار العينات.",
    recommendedHoursPerWeek: 5,
    durationWeeks: 6,
    featuredStations: [1, 3, 5, 6],
    outcomes: ["احتساب العينات الإحصائية وتوثيق المبررات", "تشغيل محاكي الفحص التتبعي (Walkthrough)", "استخدام قوالب ونماذج العمل الـ 44 المعتمدة"]
  }
];

// ---------------------------------------------------------------------------
// 4. AXIS PRACTICAL & REGULATORY DETAILS (STAGE 1)
// ---------------------------------------------------------------------------
export interface AxisPracticalDetail {
  standardsRef: string;
  governanceLaw: string;
  keyActionPoints: string[];
  associatedTemplate: string;
  directActionLabel?: string;
  directActionTab?: string;
}

export const STAGE_1_AXES_DETAILS: Record<number, AxisPracticalDetail> = {
  1: {
    standardsRef: "معايير IIA GIAS 2024: المجال 1 (المعيار 1.1) والمجال 3 (المعايير 6.1، 7.1، 8.1)",
    governanceLaw: "أطر الحوكمة المؤسسية المعتمدة وميثاق لجنة المراجعة الدولية (IIA Domain 3)",
    keyActionPoints: [
      "تثبيت التبعية الوظيفية الحصرية للجنة المراجعة ومجلس الإدارة والإدارية للرئيس التنفيذي.",
      "صياغة الغرض والسلطة والمسؤولية وحظر تولي أي مهام تشغيلية أو إدارية تنفيذية.",
      "إقرار حق الوصول التام وغير المشروط لكافة السجلات والأنظمة والأصول والموظفين.",
      "مراجعة واعتماد الميثاق سنوياً من مجلس الإدارة بناءً على توصية لجنة المراجعة."
    ],
    associatedTemplate: "وثيقة ميثاق إدارة المراجعة الداخلية المعتمدة وقرار التفويض (Charter)"
  },
  2: {
    standardsRef: "معايير IIA GIAS 2024: المجال 2 (المبادئ 1 إلى 5: النزاهة والموضوعية والعناية المهنية)",
    governanceLaw: "مدونة السلوك الأخلاقي وسياسة حظر وتعارض المصالح",
    keyActionPoints: [
      "ممارسة الشك المهني الموضوعي (Professional Skepticism) والتحقق النقدي من القرائن.",
      "فترة تهدئة إلزامية (Cooling-off) مدتها 12 شهراً قبل فحص أي قسم كان المراجع مسؤولاً عنه.",
      "الإفصاح الفوري للجنة المراجعة عن أي ضغوط أو محاولات لتقييد نطاق التدقيق المستقل.",
      "الالتزام الصارم بسرية المعلومات وحماية المستندات وقواعد الحفاظ على أسرار العمل."
    ],
    associatedTemplate: "إقرار الالتزام بالسلوك الأخلاقي ومصفوفة الإفصاح عن تعارض المصالح"
  },
  3: {
    standardsRef: "نموذج الخطوط الثلاثة IIA 2020 • إطار COSO للرقابة الداخلية 2013 • إطار COSO ERM 2017",
    governanceLaw: "أطر لجان المراجعة وإدارة المخاطر المؤسسية (COSO ERM & ISO 31000)",
    keyActionPoints: [
      "الفصل الدقيق بين الخط الأول (التشغيل) والخط الثاني (المخاطر والالتزام) والخط الثالث (المراجعة).",
      "استيعاب المكونات الخمسة لمكعب COSO والمبادئ الـ 17 للرقابة الداخلية المتكاملة.",
      "تصنيف الضوابط الرقابية إلى ضوابط مانعة (Preventive) وضوابط كاشفة (Detective).",
      "احتساب الخطر المتبقي: الخطر المتأصل × (1 - فاعلية الضوابط الرقابية المطبقة)."
    ],
    associatedTemplate: "مصفوفة حوكمة الخطوط الثلاثة ومواءمة إطار COSO للرقابة والمخاطر",
    directActionLabel: "استكشاف واستعراض مكعب COSO ثلاثي الأبعاد المباشر (3D Live)",
    directActionTab: "coso_cube"
  },
  4: {
    standardsRef: "إطار الكفاءات المهنية العالمي IIA Competency Framework • متطلبات ساعات التعليم CPE",
    governanceLaw: "متطلبات التطوير المهني المستمر والتأهيل لزمالة المراجع الداخلي المعتمد (CIA)",
    keyActionPoints: [
      "خوض الاختبار التشخيصي لقياس الفجوات المعرفية في المعايير والحوكمة و COSO والميدان.",
      "تحديد المستوى المهني ونقاط القوة والفرص الرقابية المستهدفة.",
      "اختيار المسار التخصصي وتحديد جدول الساعات والالتزام الأسبوعي.",
      "إصدار واعتماد خطة التطوير المهني الشخصية ومشاركتها مع المشرف الرقابي."
    ],
    associatedTemplate: "استمارة التقييم التشخيصي الذاتي وخطة التطوير المهني المعتمدة",
    directActionLabel: "خوض الاختبار التشخيصي الآن (5 أسئلة معيارية)",
    directActionTab: "diagnostic"
  }
};

// ---------------------------------------------------------------------------
// PROPS INTERFACE
// ---------------------------------------------------------------------------
interface InternalAuditStartJourneyGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (lvl: number) => void;
}

export default function InternalAuditStartJourneyGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditStartJourneyGuideProps) {
  // Axis Deep-dive accordion state
  const [expandedAxis, setExpandedAxis] = useState<number | null>(1);

  // Diagnostic Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);

  // Selected Track State
  const [selectedTrackId, setSelectedTrackId] = useState<string>("track-operations");
  const [weeklyCommitmentHours, setWeeklyCommitmentHours] = useState<number>(6);

  const activeTrack = useMemo(() => {
    return LEARNING_TRACKS.find(t => t.id === selectedTrackId) || LEARNING_TRACKS[0];
  }, [selectedTrackId]);

  // Quiz Score Calculation
  const quizScore = useMemo(() => {
    let score = 0;
    DIAGNOSTIC_QUESTIONS.forEach(q => {
      if (quizAnswers[q.id] === q.correctOptionId) {
        score += 1;
      }
    });
    return score;
  }, [quizAnswers]);

  const quizPercentage = Math.round((quizScore / DIAGNOSTIC_QUESTIONS.length) * 100);

  const competencyLevel = useMemo(() => {
    if (!isQuizSubmitted) return null;
    if (quizScore >= 5) {
      return {
        level: "متقدم (Advanced Practitioner) 🏆",
        colorClass: "text-success border-success/30 bg-success/10",
        recommendation: "لديك استيعاب ممتاز للمفاهيم الأساسية والمعايير العالمية! نوصيك بالتركيز على محطة دورة حياة المهمة (المحطة 4) وحقيبة النماذج الـ 44 (المحطة 6)."
      };
    }
    if (quizScore >= 3) {
      return {
        level: "ممارس ميداني (Field Practitioner) ★",
        colorClass: "text-primary border-primary/30 bg-primary/10",
        recommendation: "مستواك واعد وتمتلك خلفية رقابية جيدة. نوصيك بتمكين أدوات فحص الإدارات الـ 16 (المحطة 3) ومختبر محاكاة RCM (المحطة 5)."
      };
    }
    return {
      level: "مستكشف مبتدئ (Audit Explorer) 🚀",
      colorClass: "text-warning border-warning/30 bg-warning/10",
      recommendation: "نقطة بداية ممتازة لبناء الأساس المهني الصحيح! نوصيك بالبدء فوراً بالمحطة 2 (التأسيس وبناء الإدارة والمعايير) لترسيخ المفاهيم."
    };
  }, [isQuizSubmitted, quizScore]);

  // Handle quiz option select
  const handleSelectOption = (questionId: number, optionId: string) => {
    if (isQuizSubmitted) return; // locked after submission
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  // Submit diagnostic quiz
  const handleSubmitQuiz = () => {
    const answeredCount = Object.keys(quizAnswers).length;
    if (answeredCount < DIAGNOSTIC_QUESTIONS.length) {
      toast.warning(`يرجى الإجابة على كافة الأسئلة الـ 5 (أجبت على ${answeredCount} فقط)`);
      return;
    }
    setIsQuizSubmitted(true);
    onMarkCompleted("step_1_axis_3", "تقييم المستوى المهني المبدئي");
    toast.success(`تم تقييم مستواك بنجاح! النتيجة: ${quizScore} من 5 (${quizPercentage}%) ✓ (+50 XP)`);
  };

  // Reset diagnostic quiz
  const handleResetQuiz = () => {
    setQuizAnswers({});
    setIsQuizSubmitted(false);
    toast.info("تمت إعادة ضبط التقييم التشخيصي");
  };

  // Save selected learning plan
  const handleSaveLearningPlan = () => {
    onMarkCompleted("step_1_axis_4", "تحديد أهداف ومسار التعلم المخصص");
    toast.success(`تم تثبيت خطة التعلم المخصصة لمسار "${activeTrack.title}" بنجاح! (+50 XP)`);
  };

  // Copy learning pledge
  const handleCopyPledge = () => {
    const pledgeText = `خطة أهداف التعلم المخصصة للمراجعة الداخلية:\nالمسار المختار: ${activeTrack.title}\nالالتزام الأسبوعي: ${weeklyCommitmentHours} ساعات أسبوعياً\nالمدة المقدرة: ${activeTrack.durationWeeks} أسابيع\nالمحطات المستهدفة: ${activeTrack.featuredStations.join("، ")}\nالمخرجات المتوقعة:\n${activeTrack.outcomes.map(o => "- " + o).join("\n")}`;
    navigator.clipboard.writeText(pledgeText);
    toast.success("تم نسخ وثيقة أهداف التعلم إلى الحافظة بنجاح!");
  };

  // Sub-Navigation Tabs (Prioritizing Professional Specialized Axes)
  const SUB_TABS = [
    { id: "axes", label: "المحاور التخصصية الأربعة", icon: Award, badge: "XP +200" },
    { id: "coso_cube", label: "مكعب COSO الرقابي 3D", icon: Layers, badge: "3D Live" },
    { id: "diagnostic", label: "التقييم التشخيصي وتحديد المستوى", icon: CheckSquare, badge: isQuizSubmitted ? `${quizScore}/5 تم التقييم` : "5 أسئلة معيارية" },
    { id: "learning_goals", label: "خطة التعلم وجدولة الساعات (CPE)", icon: Target, badge: activeTrack.title.split(" ")[1] },
    { id: "overview", label: "المرجعية المعيارية والحوكمة", icon: Compass, badge: "GIAS 2024 & COSO" },
    { id: "user_guide", label: "دليل الأدوات وبيئة المحاكاة", icon: BookOpen, badge: "دليل استرشادي" }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ========================================================================= */}
      {/* 1. COCKPIT ORIENTATION HEADER                                             */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-sky-200/90 bg-gradient-to-br from-white via-sky-50/70 to-blue-50/50 p-6 md:p-8 shadow-md shadow-sky-100/50">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-gradient-to-r from-sky-500 to-blue-600 text-white font-black text-xs sm:text-sm px-3.5 py-1.5 shadow-sm border-0 flex items-center gap-1.5">
                <Rocket className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>المرحلة 1: الانطلاقة والتأسيس المهني والدستوري</span>
              </Badge>
              <Badge variant="outline" className="border-sky-300 bg-sky-50 text-sky-800 text-xs sm:text-sm font-bold px-3 py-1.5">
                IIA GIAS 2024 Global Standards
              </Badge>
              <Badge variant="outline" className="border-slate-200 bg-white text-slate-800 text-xs sm:text-sm font-mono px-3 py-1.5">
                ميثاق المراجعة • السلوك المهني • خطوط الدفاع • إطار COSO 3D
              </Badge>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              التأسيس المهني والدستوري لنشاط{" "}
              <span className="text-sky-700">
                المراجعة الداخلية
              </span>{" "}
              وأطر الحوكمة والرقابة
            </h1>

            <p className="text-base text-slate-600 font-medium leading-[1.8]">
              المرحلة التأسيسية التي ترسي السند النظامي والدستوري لوظيفة المراجعة الداخلية، ميثاق العمل،
              التبعية المزدوجة، ممارسة الشك المهني، استيعاب نموذج الخطوط الثلاثة، ومكونات إطار COSO
              للرقابة والمخاطر، مع تحديد خط الأساس بالتقييم التشخيصي وبناء خطة التطوير المهني.
            </p>

            {/* Quick Metrics Bar (WCAG 2.2 Legible Typography) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-sky-50 to-white border border-sky-200 space-y-1 shadow-2xs">
                <div className="flex items-center gap-1.5 text-slate-600 text-xs sm:text-[13px] font-medium">
                  <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                  <span>المرجعية الدولية:</span>
                </div>
                <strong className="text-slate-900 text-base font-mono font-bold block">GIAS 2024</strong>
              </div>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-50/70 to-white border border-indigo-200 space-y-1 shadow-2xs">
                <div className="flex items-center gap-1.5 text-slate-600 text-xs sm:text-[13px] font-medium">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>أطر الرقابة والمخاطر:</span>
                </div>
                <strong className="text-slate-900 text-base font-mono font-bold block">COSO IC & ERM</strong>
              </div>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-50/70 to-white border border-emerald-200 space-y-1 shadow-2xs">
                <div className="flex items-center gap-1.5 text-slate-600 text-xs sm:text-[13px] font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>نموذج الحوكمة:</span>
                </div>
                <strong className="text-slate-900 text-base font-mono font-bold block">3 Lines Model</strong>
              </div>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-50/70 to-white border border-amber-200 space-y-1 shadow-2xs">
                <div className="flex items-center gap-1.5 text-slate-600 text-xs sm:text-[13px] font-medium">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
                  <span>التبعية التنظيمية:</span>
                </div>
                <strong className="text-slate-900 text-base font-mono font-bold block">Dual Reporting</strong>
              </div>
            </div>
          </div>

          {/* Gamification Progress Box */}
          <div className="shrink-0 flex flex-col items-center justify-center p-6 rounded-3xl bg-gradient-to-b from-white via-sky-50/60 to-blue-50/40 border-2 border-sky-200 text-center space-y-3.5 min-w-[220px] shadow-md shadow-sky-100/50">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 border border-sky-200 flex items-center justify-center shadow-xs">
              <Rocket className="w-7 h-7 text-sky-600 animate-pulse" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 font-mono">
                المرحلة 1 من 11
              </div>
              <p className="text-sm text-sky-800 font-bold">التأسيس والدستور الرقابي</p>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
              <div
                className="bg-gradient-to-r from-sky-500 to-blue-600 h-full transition-all duration-500 rounded-full"
                style={{ width: `${isQuizSubmitted ? 100 : 50}%` }}
              />
            </div>
            <Badge className="bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold px-2.5 py-1 flex items-center gap-1 shadow-2xs">
              <span>+200 XP عند إتمام محاور المرحلة</span>
            </Badge>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-NAVIGATION TABS (WCAG 2.2 Target Size & Contrast)                  */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/80 scrollbar-none">
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubNode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubNode(tab.id)}
              className={cn(
                "flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer border min-h-[44px]",
                isActive
                  ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white border-sky-400 shadow-md shadow-sky-600/25 font-black"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-sky-50/60 hover:text-slate-900 hover:border-sky-300 shadow-2xs"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-sky-600")} />
              <span>{tab.label}</span>
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-md font-mono font-bold",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600 border border-slate-200"
                )}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: التعريف بالمنصة ورؤيتها (OVERVIEW)                                 */}
      {/* ========================================================================= */}
      {activeSubNode === "overview" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-2 border-sky-200/90 bg-gradient-to-b from-white via-sky-50/40 to-blue-50/30 p-5 md:p-6 rounded-3xl space-y-6 shadow-md shadow-sky-100/60 relative overflow-hidden">
            <div className="border-b border-slate-200/80 pb-4">
              <span className="text-xs font-mono text-sky-700 font-bold flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-sky-600" />
                <span>Platform Vision &amp; Ecosystem Architecture • الرؤية المؤسسية للمنصة</span>
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                التعريف بالمنصة ورؤيتها التدريبية والرقابية الشاملة
              </h2>
              <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-1">
                صُممت هذه المنصة لتكون البيئة الرقمية والميدانية الرائدة في العالم العربي لتأهيل وتمكين مراجعي الحسابات
                والمدققين الداخليين، عبر سد الفجوة بين النظريات الأكاديمية والتطبيق العملي الحقيقي داخل كبرى الشركات المساهمة والمؤسسات المالية.
              </p>
            </div>

            {/* The 3 Guiding Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-50/80 via-white to-blue-50/40 border-2 border-sky-200/80 space-y-2 text-xs shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 border border-sky-200 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">1. المواءمة مع المعايير الدولية</h3>
                <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                  تلتزم المنصة حرفياً بإطار المعايير العالمية الجديدة للمراجعة الداخلية (IIA GIAS 2024)،
                  مع تسليط الضوء على المتطلبات الإلزامية والإرشادات التطبيقية في كل خطوة.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/40 border-2 border-indigo-200/80 space-y-2 text-xs shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center font-bold">
                  <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">2. أطر الحوكمة المؤسسية والرقابة (COSO & Governance)</h3>
                <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                  تطبيق ممارسات الحوكمة المؤسسية المعتمدة، أطر لجان المراجعة وإدارة المخاطر وكوسو (COSO & ISO)،
                  ونموذج الخطوط الثلاثة لترسيخ استقلالية المراجع وحياده.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/40 border-2 border-emerald-200/80 space-y-2 text-xs shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold">
                  <BarChart3 className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">3. الممارسة الميدانية القائمة على المخاطر</h3>
                <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                  الابتعاد عن التلقين النظري والتدقيق الميكانيكي؛ التدريب على مصفوفات RCM،
                  واختبارات العينات الإحصائية، وكشف مؤشرات الاحتيال والتواطؤ (Red Flags).
                </p>
              </div>
            </div>

            {/* 11 Platform Stations Grid */}
            <div className="space-y-3 pt-3 border-t border-slate-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-sky-600" />
                  <span>أجنحة ومحطات المنصة الـ 11 (The 11 Platform Stations):</span>
                </span>
                <span className="text-xs font-mono text-sky-700 font-bold">خريطة المنظومة الرقابية المتكاملة</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {PLATFORM_WINGS.map((wing) => {
                  const Icon = wing.icon;
                  return (
                    <div
                      key={wing.id}
                      className="p-3.5 rounded-2xl border-2 border-slate-200/80 bg-white space-y-3 text-xs flex flex-col justify-between hover:border-sky-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group shadow-sm"
                    >
                      {/* Visual Image Header */}
                      <div className="w-full h-32 rounded-xl overflow-hidden relative border border-slate-200 shrink-0 bg-slate-100">
                        <img
                          src={wing.imageUrl}
                          alt={wing.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                          loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <span className="w-6 h-6 rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-xs font-mono font-black flex items-center justify-center absolute top-2 right-2 shadow-xs ring-1 ring-white/20">
                          {wing.stationNumber}
                        </span>
                        <Badge variant="outline" className="text-[10px] font-mono border-white/20 bg-black/60 backdrop-blur-xs text-white absolute top-2 left-2">
                          {wing.badge}
                        </Badge>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 group-hover:text-sky-700 transition-colors">
                          <Icon className="w-4 h-4 text-sky-600 shrink-0" />
                          <span>{wing.title}</span>
                        </h4>
                        <p className="text-[11px] text-slate-600 font-medium leading-relaxed line-clamp-2">{wing.description}</p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-200/80">
                        <div className="text-[10px] text-slate-600 font-medium">
                          <strong className="text-slate-900 block font-bold">الفئة المستهدفة:</strong>
                          <span>{wing.targetAudience}</span>
                        </div>

                        <div className="p-2.5 rounded-xl bg-sky-50/70 text-[10px] space-y-0.5 border border-sky-100">
                          <strong className="text-sky-800 block font-mono font-bold">أهم المخرجات:</strong>
                          <ul className="list-disc list-inside text-slate-700 space-y-0.5 font-medium">
                            {wing.keyOutputs.map((out, i) => (
                              <li key={i}>{out}</li>
                            ))}
                          </ul>
                        </div>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onNavigateLevel?.(wing.stationNumber)}
                          className="w-full text-xs font-bold border-sky-300 bg-sky-50/60 text-sky-700 hover:bg-sky-600 hover:text-white gap-1.5 h-8 mt-1 rounded-xl transition-all cursor-pointer shadow-2xs"
                        >
                          <span>انتقال للمحطة</span>
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Gamification Ranks Guide */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-blue-50/70 border-2 border-sky-200/80 space-y-3 text-xs shadow-sm">
              <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <span>منظومة الرتب المهنية ونقاط الخبرة (XP Career Progression):</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                {[
                  { rank: "مستكشف مبتدئ (Audit Trainee)", xp: "0 - 350 XP", desc: "استكشاف المنصة والميثاق والتعرف على المعايير" },
                  { rank: "ممارس ميداني (Field Practitioner)", xp: "400 - 800 XP", desc: "إتقان فحص الإدارات الـ 16 وبناء مصفوفات RCM" },
                  { rank: "مراجع أول متقدم (Senior Auditor)", xp: "850 - 1200 XP", desc: "قيادة مهام التدقيق الميداني وصياغة الملاحظات الخماسية" },
                  { rank: "خبير مراجعة معتمد (Auditor Fellow)", xp: "1250+ XP 🏆", desc: "إتقان الدورة كاملة والجاهزية التامة لاجتياز زمالة CIA" }
                ].map((r, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white border border-sky-200/80 space-y-1.5 shadow-2xs">
                    <strong className="text-sky-700 block text-xs font-bold">{r.rank}</strong>
                    <span className="text-[10px] font-mono text-slate-600 block font-bold">{r.xp}</span>
                    <p className="text-[10px] text-slate-600 font-medium leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: دليل الاستخدام والتنقل الذكي (USER GUIDE)                          */}
      {/* ========================================================================= */}
      {activeSubNode === "user_guide" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-2 border-sky-200/90 bg-gradient-to-b from-white via-sky-50/40 to-blue-50/30 p-5 md:p-6 rounded-3xl space-y-6 shadow-md shadow-sky-100/60 relative overflow-hidden">
            <div className="border-b border-slate-200/80 pb-4">
              <span className="text-xs font-mono text-sky-700 font-bold flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-sky-600" />
                <span>Platform Walkthrough &amp; Navigation Guide • دليل الاستخدام والتنقل</span>
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                دليل الاستخدام والتنقل الذكي في أدوات المنصة
              </h2>
              <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-1">
                دليل تطبيقي يوضح لك خطوة بخطوة كيف تتفاعل مع مكونات المنصة، كيف تُسجل إنجازاتك تلقائياً،
                وكيف تستفيد من المحاكيات وأوراق العمل الحية لدعم مسيرتك المهنية.
              </p>
            </div>

            {/* How-to Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  step: 1,
                  title: "التنقل التفاعلي عبر شريط المحطات",
                  desc: "يمكنك في أي وقت الضغط على أي محطة من المحطات السبع أعلى الصفحة للانتقال الفوري إليها، أو استخدام أزرار 'المحطة التالية' و 'المحطة السابقة'.",
                  tip: "المحطة النشطة تبرز بإطار مضيء، والمحطات المكتملة تظهر بعلامة صح خضراء."
                },
                {
                  step: 2,
                  title: "تأشير المحاور وكسب نقاط الخبرة (XP)",
                  desc: "كل محطة تحتوي على 4 محاور تخصصية أساسية. اضغط على زر 'تأكيد إتقان المحور' لتكسب +50 XP وترفع نسبة إنجازك في شريط التقدم.",
                  tip: "تقدمك يُحفظ تلقائياً في المتصفح محلياً (LocalStorage) دون الحاجة لتسجيل دخول."
                },
                {
                  step: 3,
                  title: "استخدام مختبرات المحاكاة الحية",
                  desc: "في المحطة 5 والمحطات التخصصية، يمكنك تجربة حساب العينات الإحصائية بمستويات ثقة 90% و 95%، وبناء مصفوفات RCM، ومحاكاة المقابلات الميدانية.",
                  tip: "المحاكيات مصممة بالمعادلات المعيارية المعتمدة في كبرى مكاتب التدقيق العالمية Big 4."
                },
                {
                  step: 4,
                  title: "تنزيل ونسخ الوثائق الرسمية والمواثيق",
                  desc: "استفد من مستودع الـ 44 قالباً في المحطة 6؛ يمكنك معاينة أي نموذج وقراءته ونسخه بنقرة واحدة إلى حافظتك أو تنزيله كملف نصي قابل للتعديل.",
                  tip: "جميع الوثائق مجهزة بصيغ معتمدة ومتوافقة مع أطر الحوكمة الرقابية ومعايير الأيزو و COSO."
                }
              ].map((item) => (
                <div key={item.step} className="p-4 rounded-2xl bg-white border-2 border-slate-200/90 space-y-2 text-xs shadow-sm hover:border-sky-300 transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-black text-xs font-mono flex items-center justify-center shadow-xs">
                      {item.step}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                  </div>
                  <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{item.desc}</p>
                  <div className="p-2 rounded-lg bg-sky-50 border border-sky-200 text-[10px] text-slate-700 flex items-center gap-1.5 font-medium">
                    <Lightbulb className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span><strong className="text-sky-800 font-bold">تلميح ذكي:</strong> {item.tip}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-blue-50/70 border-2 border-sky-200/80 space-y-3 text-xs shadow-sm">
              <span className="font-bold text-slate-900 text-xs block">
                روابط الانتقال السريع للأقسام الأكثر استخداماً:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <Button
                  variant="outline"
                  onClick={() => onNavigateLevel?.(2)}
                  className="text-xs justify-between h-9 border-sky-200 bg-white text-slate-800 hover:bg-sky-50 hover:border-sky-300 rounded-xl cursor-pointer shadow-2xs font-semibold"
                >
                  <span>محطة تأسيس الإدارة (المحطة 2)</span>
                  <ArrowLeft className="w-3.5 h-3.5 text-sky-600" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onNavigateLevel?.(3)}
                  className="text-xs justify-between h-9 border-sky-200 bg-white text-slate-800 hover:bg-sky-50 hover:border-sky-300 rounded-xl cursor-pointer shadow-2xs font-semibold"
                >
                  <span>فحص الـ 16 إدارة تشغيلية (المرحلة 4)</span>
                  <ArrowLeft className="w-3.5 h-3.5 text-sky-600" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onNavigateLevel?.(4)}
                  className="text-xs justify-between h-9 border-sky-200 bg-white text-slate-800 hover:bg-sky-50 hover:border-sky-300 rounded-xl cursor-pointer shadow-2xs font-semibold"
                >
                  <span>دورة حياة المهمة الرقابية (المحطة 4)</span>
                  <ArrowLeft className="w-3.5 h-3.5 text-sky-600" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: تقييم المستوى المهني المبدئي (DIAGNOSTIC ASSESSMENT)               */}
      {/* ========================================================================= */}
      {activeSubNode === "diagnostic" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-2 border-sky-200/90 bg-gradient-to-b from-white via-sky-50/40 to-blue-50/30 p-5 md:p-6 rounded-3xl space-y-6 shadow-md shadow-sky-100/60 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
              <div>
                <span className="text-xs font-mono text-sky-700 font-bold flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-sky-600" />
                  <span>Diagnostic Competency Assessment • تقييم الجدارات المبدئية</span>
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                  تقييم المستوى المهني المبدئي (اختبار تشخيصي سريع)
                </h2>
                <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-1">
                  أجب عن الأسئلة الخمسة التالية لتحديد مستواك المعرفي المبدئي (مبتدئ، ممارس، متقدم)
                  وتلقي توصية مخصصة بنقطة الانطلاق المثالية لمسارك المهني.
                </p>
              </div>

              {isQuizSubmitted && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleResetQuiz}
                  className="text-xs gap-1.5 h-9 border-sky-300 bg-white text-sky-700 hover:bg-sky-50 rounded-xl cursor-pointer shadow-2xs font-bold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة خوض التقييم</span>
                </Button>
              )}
            </div>

            {/* Diagnostic Score Card (Shown after submit) */}
            {competencyLevel && (
              <div className={cn("p-5 rounded-2xl border space-y-3 animate-in fade-in duration-300 shadow-md", competencyLevel.colorClass)}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/40 pb-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-sky-700" />
                    <h3 className="font-black text-sm md:text-base text-slate-900">نتيجة التقييم التشخيصي: {competencyLevel.level}</h3>
                  </div>
                  <Badge variant="outline" className="font-mono text-xs font-bold border-slate-300 bg-white text-slate-900 shadow-2xs">
                    الدرجة: {quizScore} من 5 ({quizPercentage}%)
                  </Badge>
                </div>
                <p className="text-xs leading-relaxed font-medium text-slate-800">
                  <strong className="text-slate-900">التوصية المهنية:</strong> {competencyLevel.recommendation}
                </p>
              </div>
            )}

            {/* 5 Questions List */}
            <div className="space-y-5">
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                const selectedOption = quizAnswers[q.id];
                const isAnswered = !!selectedOption;
                const isCorrect = isQuizSubmitted && selectedOption === q.correctOptionId;
                const isWrong = isQuizSubmitted && selectedOption && selectedOption !== q.correctOptionId;

                return (
                  <div
                    key={q.id}
                    className="p-4 md:p-5 rounded-2xl border-2 border-slate-200/80 bg-white space-y-3 text-xs shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-700 border border-sky-200 text-xs font-mono font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 font-medium">{q.category}</span>
                      </div>
                      {isQuizSubmitted && (
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] font-bold",
                            isCorrect ? "border-emerald-300 text-emerald-800 bg-emerald-50" : "border-rose-300 text-rose-800 bg-rose-50"
                          )}
                        >
                          {isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✗"}
                        </Badge>
                      )}
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm leading-relaxed">{q.question}</h4>

                    {/* Options */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {q.options.map((opt) => {
                        const isThisSelected = selectedOption === opt.id;
                        const isThisCorrect = isQuizSubmitted && opt.id === q.correctOptionId;

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={isQuizSubmitted}
                            onClick={() => handleSelectOption(q.id, opt.id)}
                            className={cn(
                              "p-3 rounded-xl border-2 text-right transition-all cursor-pointer text-xs flex items-center gap-2.5",
                              isThisCorrect
                                ? "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-1 ring-emerald-400 shadow-2xs"
                                : isThisSelected && isWrong
                                ? "bg-rose-50 border-rose-400 text-rose-900 line-through"
                                : isThisSelected
                                ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white border-sky-500 font-bold shadow-md shadow-sky-600/20"
                                : "bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-sky-50/50 hover:border-sky-300 font-medium",
                              isQuizSubmitted && !isThisSelected && !isThisCorrect && "opacity-60 cursor-default"
                            )}
                          >
                            <span
                              className={cn(
                                "w-5 h-5 rounded-md text-[10px] font-mono font-bold flex items-center justify-center shrink-0",
                                isThisCorrect
                                  ? "bg-emerald-600 text-white"
                                  : isThisSelected
                                  ? "bg-white text-sky-800"
                                  : "bg-slate-200 text-slate-700"
                              )}
                            >
                              {opt.id}
                            </span>
                            <span className="leading-relaxed">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation after submit */}
                    {isQuizSubmitted && (
                      <div className="p-3 rounded-xl bg-sky-50/80 border border-sky-200 text-[11px] text-slate-700 space-y-1 mt-2 font-medium">
                        <strong className="text-sky-800 block font-bold">التفسير المهني والمعياري:</strong>
                        <p className="leading-relaxed">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quiz Submit Bar */}
            {!isQuizSubmitted && (
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-600 font-mono font-medium">
                  تمت الإجابة على {Object.keys(quizAnswers).length} من 5 أسئلة
                </span>
                <Button
                  onClick={handleSubmitQuiz}
                  className="text-xs font-bold gap-2 px-6 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white shadow-md shadow-sky-600/20 border-0 h-10 rounded-xl cursor-pointer"
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>اعتماد الإجابات واستخراج النتيجة (+50 XP)</span>
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: تحديد أهداف التعلم والمسار المهني (LEARNING GOALS)                  */}
      {/* ========================================================================= */}
      {activeSubNode === "learning_goals" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-2 border-sky-200/90 bg-gradient-to-b from-white via-sky-50/40 to-blue-50/30 p-5 md:p-6 rounded-3xl space-y-6 shadow-md shadow-sky-100/60 relative overflow-hidden">
            <div className="border-b border-slate-200/80 pb-4">
              <span className="text-xs font-mono text-sky-700 font-bold flex items-center gap-1.5">
                <Target className="w-4 h-4 text-sky-600" />
                <span>Custom Learning Goals &amp; Career Roadmaps • المسار المهني المخصص</span>
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                تحديد أهداف التعلم وبناء المسار المهني المخصص
              </h2>
              <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-1">
                لا تناسب خطة التعلم الواحدة كافة المتدربين؛ حدد هدفك المهني الحالي والالتزام الزمني الأسبوعي
                لبناء خطة تدريبية مخصصة تركز على المحطات الأكثر أهمية لمسارك.
              </p>
            </div>

            {/* Track Selector */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-900 block">
                1. اختر المسار المهني المستهدف:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {LEARNING_TRACKS.map((track) => {
                  const isSelected = track.id === selectedTrackId;
                  return (
                    <div
                      key={track.id}
                      onClick={() => setSelectedTrackId(track.id)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all cursor-pointer space-y-2 text-xs flex flex-col justify-between",
                        isSelected
                          ? "bg-gradient-to-b from-sky-50/90 via-white to-blue-50/40 border-2 border-sky-500 ring-2 ring-sky-400/20 shadow-md shadow-sky-100"
                          : "bg-white border-2 border-slate-200/90 hover:bg-sky-50/40 hover:border-sky-300 shadow-xs"
                      )}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-slate-900 text-sm">{track.title}</h3>
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px] font-mono font-bold",
                              isSelected ? "border-sky-300 text-sky-800 bg-sky-50" : "border-slate-200 text-slate-600 bg-slate-50"
                            )}
                          >
                            {track.durationWeeks} أسابيع
                          </Badge>
                        </div>
                        <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{track.shortDesc}</p>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-slate-200/80 text-[10px]">
                        <div className="text-slate-600 font-medium">
                          <strong className="text-slate-900">المسمى المستهدف:</strong> {track.targetRole}
                        </div>
                        <div className="flex items-center gap-1.5 text-sky-700 font-mono font-bold">
                          <span>المحطات ذات الأولوية:</span>
                          <span>المحطات ({track.featuredStations.join("، ")})</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Time Commitment Slider */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-blue-50/70 border-2 border-sky-200/80 space-y-3 text-xs shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-600" />
                  <span>2. حدد عدد الساعات الأسبوعية المتاحة للتدريب:</span>
                </span>
                <span className="font-mono text-sky-700 font-black text-sm">
                  {weeklyCommitmentHours} ساعات / أسبوعياً
                </span>
              </div>

              <input
                type="range"
                min="2"
                max="15"
                step="1"
                value={weeklyCommitmentHours}
                onChange={(e) => setWeeklyCommitmentHours(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />

              <div className="flex justify-between text-[10px] text-slate-600 font-mono font-medium">
                <span>مسار هادئ (2 - 4 ساعات)</span>
                <span>مسار قياسي (5 - 8 ساعات)</span>
                <span>مسار مكثف (10+ ساعات)</span>
              </div>
            </div>

            {/* Personalized Plan Blueprint Card */}
            <div className="p-5 rounded-2xl bg-white border-2 border-sky-200/90 space-y-4 text-xs shadow-md shadow-sky-100/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-[10px] font-mono border-sky-300 text-sky-800 bg-sky-50 font-bold">
                    وثيقة إقرار خطة التعلم الشخصية
                  </Badge>
                  <h3 className="font-black text-slate-900 text-sm md:text-base">{activeTrack.title}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyPledge}
                    className="text-xs gap-1.5 h-8 border-sky-300 bg-white text-sky-700 hover:bg-sky-50 rounded-xl cursor-pointer shadow-2xs font-bold"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ وثيقة الخطة</span>
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSaveLearningPlan}
                    className="text-xs gap-1.5 h-8 font-bold bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white rounded-xl shadow-md shadow-sky-600/20 border-0 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>تثبيت واعتماد الخطة (+50 XP)</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                <div className="p-2.5 rounded-xl bg-sky-50/70 space-y-0.5 border border-sky-100">
                  <span className="text-slate-500 block text-[10px] font-medium">الالتزام الأسبوعي:</span>
                  <strong className="text-slate-900 font-bold">{weeklyCommitmentHours} ساعات / أسبوعياً</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-sky-50/70 space-y-0.5 border border-sky-100">
                  <span className="text-slate-500 block text-[10px] font-medium">المدة المقدرة للإنجاز:</span>
                  <strong className="text-slate-900 font-bold">
                    {Math.max(2, Math.round((activeTrack.durationWeeks * activeTrack.recommendedHoursPerWeek) / weeklyCommitmentHours))} أسابيع
                  </strong>
                </div>
                <div className="p-2.5 rounded-xl bg-sky-50/70 space-y-0.5 border border-sky-100">
                  <span className="text-slate-500 block text-[10px] font-medium">المحطات الأساسية:</span>
                  <strong className="text-sky-700 font-mono font-bold">المحطات ({activeTrack.featuredStations.join("، ")})</strong>
                </div>
              </div>

              <div className="space-y-1.5">
                <strong className="text-slate-900 block text-[11px] font-bold">المخرجات المهنية المعتمدة للمسار:</strong>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeTrack.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-slate-800">{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: المحاور التخصصية الأربعة للمرحلة 1 (AXES)                           */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-2 border-sky-200/90 bg-gradient-to-b from-white via-sky-50/50 to-blue-50/30 p-5 md:p-6 rounded-3xl space-y-6 shadow-md shadow-sky-100/50 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
              <div>
                <span className="text-xs font-mono text-sky-700 font-bold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-sky-600" />
                  <span>Trainee Core Learning Axes (Stage 1) • المعايير الدولية والحوكمة والمخاطر</span>
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                  المحاور التخصصية الأربعة للمرحلة 1: التأسيس والمعايير المهنية والحوكمة والمخاطر
                </h2>
                <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-1">
                  المحاور الأربعة المعتمدة لترسيخ الميثاق الرقابي، الاستقلالية والتبعية المزدوجة، قواعد السلوك الأخلاقي والشك المهني،
                  وأطر COSO ونموذج خطوط الدفاع والتقييم التشخيصي؛ اضغط "تأكيد إتقان المحور" لكسب 50 XP لكل محور منجز.
                </p>
              </div>

              <Badge className="bg-sky-100 border border-sky-300 text-sky-800 text-xs font-mono font-bold px-3 py-1.5 self-start sm:self-auto shrink-0 flex items-center gap-1.5 shadow-2xs">
                <span>
                  {[1, 2, 3, 4].filter(n => !!completedItems[`step_1_axis_${n}`] || !!completedItems[`level_1_axis_${n}`]).length} / 4 محاور منجزة
                </span>
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRAINEE_STEPS_ROADMAP[0].specializedAxes.map((axis) => {
                const itemKey = `step_1_axis_${axis.number}`;
                const isCompleted = !!completedItems[itemKey] || !!completedItems[`level_1_axis_${axis.number}`];
                const Icon = axis.icon;
                const details = STAGE_1_AXES_DETAILS[axis.number];
                const isExpanded = expandedAxis === axis.number;

                return (
                  <div
                    key={axis.number}
                    className={cn(
                      "p-5 rounded-2xl border transition-all space-y-4 text-xs flex flex-col justify-between shadow-2xs group relative overflow-hidden",
                      isCompleted
                        ? "bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/50 border-emerald-300 shadow-sm ring-1 ring-emerald-200"
                        : "bg-white border-slate-200 hover:border-sky-300 hover:shadow-md"
                    )}
                  >
                    {/* Top hairline gradient accent */}
                    <div className={cn(
                      "h-1.5 w-full absolute top-0 right-0 left-0 transition-opacity",
                      isCompleted
                        ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                        : "bg-gradient-to-r from-sky-500 to-blue-600 opacity-70 group-hover:opacity-100"
                    )} />

                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center font-bold border transition-colors shadow-2xs",
                          isCompleted
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : "bg-sky-100 text-sky-700 border-sky-200 group-hover:bg-sky-200/60"
                        )}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs font-mono font-bold px-2.5 py-0.5",
                            isCompleted ? "border-emerald-300 text-emerald-800 bg-emerald-50" : "border-sky-200 text-sky-800 bg-sky-50"
                          )}
                        >
                          {isCompleted ? "تم الإتقان ✓ (+50 XP)" : "المحور " + axis.number}
                        </Badge>
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900 text-sm md:text-base leading-snug group-hover:text-sky-700 transition-colors">
                          {axis.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                          {axis.subtitle}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-gradient-to-r from-sky-50 via-white to-blue-50/40 border border-sky-200 text-xs text-slate-800 leading-relaxed shadow-2xs">
                        <strong className="text-sky-700 block font-bold mb-0.5">المخرج التدريبي المستهدف:</strong>
                        <span>{axis.deliverable}</span>
                      </div>

                      {/* Expandable Deep-Dive Details Drawer */}
                      {details && (
                        <div className="space-y-2 pt-1 border-t border-slate-200">
                          <button
                            type="button"
                            onClick={() => setExpandedAxis(isExpanded ? null : axis.number)}
                            className="flex items-center justify-between w-full text-xs font-bold text-sky-700 hover:text-sky-800 transition-colors py-1 cursor-pointer"
                          >
                            <span className="flex items-center gap-1.5">
                              {isExpanded ? "إخفاء التفاصيل المعيارية والإجرائية" : "عرض التفاصيل المعيارية وإجراءات التحقق"}
                            </span>
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>

                          {isExpanded && (
                            <div className="p-3.5 rounded-xl bg-gradient-to-b from-sky-50/70 via-white to-slate-50 border border-sky-200 space-y-2.5 text-xs animate-in fade-in duration-200">
                              <div className="space-y-1">
                                <span className="text-[11px] font-bold text-sky-800 block">المرجعية الدولية الحاكمة:</span>
                                <p className="text-slate-800 font-medium text-[11px] leading-relaxed">
                                  {details.standardsRef}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <span className="text-[11px] font-bold text-sky-800 block">السند النظامي والحوكمي:</span>
                                <p className="text-slate-800 font-medium text-[11px] leading-relaxed">
                                  {details.governanceLaw}
                                </p>
                              </div>

                              <div className="space-y-1.5 pt-1 border-t border-slate-200">
                                <span className="text-[11px] font-bold text-slate-900 block">إجراءات التحقق والتطبيق الميداني:</span>
                                <ul className="space-y-1 text-slate-700 text-[11px] pr-2">
                                  {details.keyActionPoints.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="p-2.5 rounded-lg bg-white border border-sky-200 text-[11px] space-y-0.5">
                                <strong className="text-sky-700 block font-bold">النموذج المعتمد المقترن:</strong>
                                <span className="text-slate-800">{details.associatedTemplate}</span>
                              </div>

                              {axis.number === 3 && (
                                <div className="pt-2">
                                  <CosoGlassCube3D compact={true} className="border-sky-200 bg-white/90 backdrop-blur-md shadow-xs" />
                                </div>
                              )}

                              {details.directActionLabel && details.directActionTab && (
                                <Button
                                  size="sm"
                                  onClick={() => setActiveSubNode(details.directActionTab!)}
                                  className="w-full text-xs font-bold bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white h-8 gap-1.5 rounded-lg mt-1 cursor-pointer shadow-sm border-0"
                                >
                                  <span>{details.directActionLabel}</span>
                                  <ArrowLeft className="w-3.5 h-3.5" />
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <Button
                      size="sm"
                      variant={isCompleted ? "outline" : "default"}
                      onClick={() => {
                        onMarkCompleted(itemKey, axis.title);
                        onMarkCompleted(`level_1_axis_${axis.number}`, axis.title);
                      }}
                      className={cn(
                        "w-full text-xs sm:text-sm font-bold h-10 rounded-xl gap-2 cursor-pointer transition-all mt-2",
                        isCompleted
                          ? "border-emerald-300 text-emerald-800 bg-emerald-50 hover:bg-emerald-100"
                          : "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold shadow-sm border-0"
                      )}
                    >
                      {isCompleted ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>إلغاء التأشير (تم الإتقان)</span>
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
      {/* TAB: مكعب COSO الرقابي ثلاثي الأبعاد                                      */}
      {/* ========================================================================= */}
      {activeSubNode === "coso_cube" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border-2 border-sky-200/90 bg-gradient-to-b from-white via-sky-50/40 to-blue-50/30 p-5 md:p-6 rounded-3xl space-y-5 shadow-md shadow-sky-100/60 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
              <div>
                <span className="text-xs font-mono text-sky-700 font-bold flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-sky-600" />
                  <span>COSO Internal Control 3D Interactive Lab • المحور 3: الحوكمة وأطر الرقابة والمخاطر</span>
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-0.5">
                  مكعب COSO ثلاثي الأبعاد لنظام الرقابة الداخلية المتكامل
                </h2>
                <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-1">
                  المختبر التفاعلي لاستكشاف المكونات الخمسة لنظام الرقابة الداخلية وفق أحدث معايير COSO 2013 &amp; ERM 2017،
                  وتحديد كيفية عمل بيئة الرقابة، تقييم المخاطر، الأنشطة الرقابية، نظم المعلومات والاتصال، وأنشطة المتابعة والمراقبة.
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveSubNode("axes")}
                className="gap-1.5 text-xs font-bold border-sky-300 bg-white text-sky-700 hover:bg-sky-50 shrink-0 self-start sm:self-auto rounded-xl cursor-pointer shadow-2xs"
              >
                <span>العودة للمحاور الأربعة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>

            <CosoGlassCube3D compact={false} className="border-sky-200 bg-white/90 backdrop-blur-md shadow-md shadow-sky-100/50 rounded-2xl" />
          </Card>
        </div>
      )}
    </div>
  );
}
