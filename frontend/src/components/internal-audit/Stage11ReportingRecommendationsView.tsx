// src/components/internal-audit/Stage11ReportingRecommendationsView.tsx
// Stage 11: "صياغة الملاحظات والتوصيات والتقارير"
// (Drafting Findings, Recommendations & Reports, Executive Communication & Management Response)
// Authored by a 30-year veteran Internal Audit Director & Board Advisor.
// Covers all 10 core topics:
// 1. عناصر الملاحظة المهنية (5 C's Framework)
// 2. الحالة والمعيار والسبب والأثر (Condition, Criteria, Cause, Effect)
// 3. تقييم أهمية الملاحظات (Finding Significance & Severity Matrix)
// 4. تحديد المخاطر المرتبطة بالملاحظة (Risk Classification & Residual Exposure)
// 5. صياغة التوصيات العملية (Actionable & Cost-Effective Recommendations)
// 6. إعداد خطط العمل التصحيحية (Corrective Action Plan - CAP: Owner, Due Date)
// 7. كتابة التقرير التنفيذي (Executive Summary for Audit Committee & Board)
// 8. إعداد التقرير التفصيلي (Detailed Audit Report Structure & Evidence Links)
// 9. عرض النتائج على الإدارة العليا (Executive Presentation & Exit Conference Strategy)
// 10. توثيق ردود الإدارة (Documenting Management Responses & Disagreements)
// Plus Advanced Level Switch (مفتاح المستوى المتقدم ⚡) with 4 specialist executive tracks:
// Agile Reporting Dashboards, Exit Meeting Negotiation Psychology, Risk Acceptance Protocol (GIAS 11.3), GenAI Finding Synthesis.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Scale,
  Sliders,
  Users,
  Building2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Download,
  Copy,
  Check,
  Target,
  Maximize2,
  CheckSquare,
  Network,
  Lightbulb,
  Zap,
  HelpCircle,
  BarChart3,
  MessageSquare,
  Presentation,
  ShieldAlert,
  Send,
  Workflow, Compass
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

interface Stage11ReportingRecommendationsViewProps {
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

// 10 Foundational Topics
interface TopicMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  badge: string;
  icon: any;
  summary: string;
  detailedPoints: string[];
  auditorProTip: string;
  redFlagWarning: string;
  iiaStandardCitation: string;
}

const STAGE_11_TOPICS: TopicMeta[] = [
  {
    id: "topic-1-finding-elements",
    number: 1,
    title: "عناصر الملاحظة المهنية | Professional Audit Finding Architecture",
    subtitle: "الهيكل الخماسي القياسي المعتمد عالمياً لصياغة وتأصيل الملاحظة الرقابية",
    badge: "معيار GIAS 14.3 • الهيكل الخماسي 5 C's",
    icon: FileText,
    summary: "الملاحظة الرقابية ليست مجرد شكوى أو سرد لخطأ؛ بل هي وثيقة استشارية وقانونية محكمة تتكون من خمسة أركان إلزامية (5 C's): الحالة، المعيار، السبب، الأثر، والتوصية. غياب أي ركن يضعف الملاحظة ويفقدها مصداقيتها وقوة إلزامها أمام الإدارة العليا.",
    detailedPoints: [
      "1. تكامل الأركان الخمسة: Condition (ما حدث فعلياً بالدليل)، Criteria (ما يجب أن يكون نظاماً)، Cause (لماذا وقع الخلل)، Consequence (ما الخطر والخسارة المترتبة)، و Corrective Action (كيف يُعالج الخلل لمنع تكراره).",
      "2. الحياد والموضوعية التامة: الابتعاد التام عن العبارات العاطفية أو الهجومية، واستبدالها بحقائق ملموسة وأرقام موثقة (مثل: استبدال 'تقاعس الإدارة' بـ 'لوحظ تأخر المعاملات لـ 45 يوماً دون مبرر نظامي').",
      "3. وحدة الموضوع (Finding Atomicity): تخصيص كل بطاقة ملاحظة لموضوع رقابي واحد محدد؛ تجنب دمج ملاحظات متباينة في قالب واحد حتى لا تتشتت خطة العمل ومسؤولية المعالجة.",
      "4. خط النسب المستندي (Audit Trail Lineage): ربط كل كلمة في الملاحظة برقم ورقة العمل الميدانية المقابلة (WP-Ref) لتمكين المراجع المستقل أو لجنة المراجعة من التحقق الفوري."
    ],
    auditorProTip: "قاعدة الـ 30 ثانية: اختبر ملاحظتك بعرضها على زميل لم يشارك في الفحص؛ إذا لم يستوعب الخلل والمطلوب خلال 30 ثانية، فأعد صياغتها باختصار وتركيز.",
    redFlagWarning: "صياغة الملاحظة بأسلوب الاتهام الشخصي للموظفين؛ الملاحظة الرقابية المهنية تُشخّص فشل النظام والضوابط، ولا تهاجم الأفراد.",
    iiaStandardCitation: "IIA GIAS 2024: المعيار 14.3 (Communicating Findings and Recommendations) • إطار كوزو للرقابة الداخلية."
  },
  {
    id: "topic-2-condition-criteria-cause-effect",
    number: 2,
    title: "الحالة والمعيار والسبب والأثر | Condition, Criteria, Cause & Effect Synthesis",
    subtitle: "تفكيك المعادلة الرقابية: ما هو كائن مقابل ما ينبغي أن يكون، والأثر المتراكم",
    badge: "التأصيل المهني • الربط السببي المحكم",
    icon: Scale,
    summary: "التشريح المنهجي العميق لأركان الملاحظة الأربعة الأولى: توثيق الحالة بالأرقام والعينات، إسناد المعيار للائحة أو سياسة نافذة، تشخيص السبب الجذري الفعلي، وتقدير الأثر المالي والتشغيلي المحقق والمتوقع بدقة كمية.",
    detailedPoints: [
      "1. صياغة الحالة (Condition): توثيق الواقع المادي المرصود بحجم المجتمع والعينة (مثل: 'فحص عينة من 50 عقد توريد أظهر توقيع 14 عقداً بقيمة 6.2 مليون ريال دون تقديم خطاب الضمان البنكي النهائي').",
      "2. إسناد المعيار (Criteria): ذكر رقم المادة والفقرة وتاريخ اعتماد السياسة (مثل: 'المادة 18-ب من لائحة المشتريات المعتمدة تلزم بتقديم ضمان بنكي بنسبة 10% قبل توقيع العقد').",
      "3. تشخيص السبب (Cause): الإجابة القطعية عن سبب الفجوة؛ هل هو خلل في تصميم الضابط، ضعف في كفاءة المنفذ، أم تجاوز متعمد للصلاحيات؟",
      "4. تقدير الأثر (Effect / Consequence): ترجمة الخلل إلى أثر مالي (خسارة محققة أو معرضة للخطر)، أثر تشغيلي (تأخر تسليم)، أو خطر نظامي وسمعة."
    ],
    auditorProTip: "احرص على ألا يكون 'السبب' مجرد إعادة صياغة للحالة؛ فقولك 'السبب هو عدم إرفاق الضمان' تكرار للحالة! السبب الحقيقي هو 'غياب التحقق التلقائي في نظام SAP قبل إصدار أمر الشراء'.",
    redFlagWarning: "الاستناد إلى 'أعراف العمل' أو 'الممارسات الشائعة' كمعيار؛ المعيار الرقابي يجب أن يستند إلى نص مكتوب ومعتمد ومُلزم نظاماً.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.3 (Evaluation Criteria and Methodological Rigor)."
  },
  {
    id: "topic-3-severity-rating",
    number: 3,
    title: "تقييم أهمية الملاحظات | Finding Significance & Severity Matrix",
    subtitle: "مصفوفة تصنيف الملاحظات الرقابية (حرج، مرتفع، متوسط، منخفض) وتحديد الأولويات",
    badge: "مصفوفة الخطورة 4x4 • معايير التصنيف الموضوعي",
    icon: AlertTriangle,
    summary: "تطبيق مصفوفة تصنيف موضوعية وموحدة لتحديد مستوى خطورة كل ملاحظة (Critical / High / Medium / Low). هذا التصنيف يحدد مباشرة مسار التصعيد، والمهلة الزمنية الممنوحة للإدارة للمعالجة، ومستوى إبراز الملاحظة في الملخص التنفيذي.",
    detailedPoints: [
      "1. الملاحظة الحرجة (Critical): تهديد مباشر لاستمرارية المنشأة، مخالفة نظامية جسيمة تعرض المنشأة لعقوبات أو سحب ترخيص، خسائر مالية تفوق حد الأهمية النسبية، أو مؤشرات احتيال وتواطؤ.",
      "2. الملاحظة المرتفعة (High): ثغرة جوهرية في الضوابط الرقابية الرئيسية، تجاوزات مالية ملموسة، أو غياب تام للفصل بين المهام الحساسة (SOD) دون وجود ضوابط تعويضية.",
      "3. الملاحظة المتوسطة (Medium): قصور تشغيلي أو إجرائي محدود لا يهدد الأهداف الرئيسية، انحرافات عن أفضل الممارسات يمكن تداركها، أو ضعف في كفاءة التوثيق وحفظ السجلات.",
      "4. الملاحظة المنخفضة (Low): فرص تحسين إجرائية وطفيفة، أخطاء كتابية روتينية، أو توصيات لزيادة كفاءة وسرعة الدورة المستندية دون مخاطر مالية ملموسة."
    ],
    auditorProTip: "لا تفرط في تصنيف الملاحظات كـ 'حرجة' لكي تلفت انتباه الإدارة؛ الإفراط في التهويل يفقد تقاريرك مصداقيتها ويصيب لجنة المراجعة بظاهرة 'تبلد الإنذار' (Alarm Fatigue).",
    redFlagWarning: "ترك تحديد درجة الخطورة للاجتهاد الفردي للمراجع دون مصفوفة قياس رقمية معتمدة تحدد الحدود المالية والتشغيلية لكل مستوى.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.2 (Analyses and Potential Engagement Findings)."
  },
  {
    id: "topic-4-risk-classification",
    number: 4,
    title: "تحديد المخاطر المرتبطة بالملاحظة | Risk Classification & Residual Exposure",
    subtitle: "ربط النتائج الرقابية بمصفوفة المخاطر المؤسسية وسجل مخاطر الشركة | ERM Alignment",
    badge: "ربط ERM • الخطر المتأصل والمتبقي",
    icon: Target,
    summary: "الربط الاستراتيجي بين الملاحظة وسجل المخاطر المؤسسية للمنظمة (Enterprise Risk Register): تصنيف نوع الخطر (مالي، تشغيلي، استراتيجي، امتثال، سيبراني، أو سمعة)، وقياس حجم الخطر المتبقي (Residual Risk) حال استمرار الخلل دون تصحيح.",
    detailedPoints: [
      "1. مواءمة لغة المراجعة مع لغة المخاطر المؤسسية: استخدام نفس مصفوفة تقييم المخاطر المعتمدة في إدارة الـ ERM ولجنة المخاطر التابعة للمجلس لتوحيد فهم الخطر.",
      "2. قياس الأثر التراكمي (Compounding Risk): تحليل كيفية تفاعل الملاحظة قيد الفحص مع ملاحظات أخرى في إدارات مختلفة لخلق ثغرة شاملة في المنشأة.",
      "3. الخطر المقبول مقابل غير المقبول: تحديد ما إذا كان الخطر الناتج عن الملاحظة يقع ضمن شهية المخاطر المعتمدة (Risk Appetite) أم يتجاوزها ويستوجب تصعيداً عاجلاً.",
      "4. تسليط الضوء على المخاطر الناشئة (Emerging Risks): كشف المخاطر الجديدة الناتجة عن التحول الرقمي أو التعديلات التشريعية الحديثة."
    ],
    auditorProTip: "عند تقديم الملاحظة للرئيس التنفيذي، ركز على 'الخطر المستقبلي الكامن' أكثر من تركيزك على 'الخطأ الماضي'؛ فالإدارة التنفيذية تدير المستقبل وتبحث عن وقاية استباقية.",
    redFlagWarning: "إغفال تصنيف مخاطر الامتثال التنظيمي في القطاعات شديدة التنظيم (مثل البنوك والتأمين والاتصالات)، حيث قد تؤدي الملاحظة الإجرائية لغرامات نظامية باهظة.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.1 (Engagement Risk Assessment & Fieldwork Alignment)."
  },
  {
    id: "topic-5-actionable-recommendations",
    number: 5,
    title: "صياغة التوصيات العملية | Practical & Actionable Recommendations Formulation",
    subtitle: "تحويل الملاحظات إلى حلول تنفيذية وقائية ذات جدوى اقتصادية وقابلة للتطبيق الواقعي",
    badge: "توصيات SMART • القيمة المضافة المحققة",
    icon: Lightbulb,
    summary: "التوصية هي المخرج الأهم في عمل المراجع؛ حيث تحول الملاحظة من تقرير إدانة إلى استشارة تطويرية. يجب أن تكون التوصية ذكية (SMART)، موجهة للسبب الجذري، مجدية اقتصادياً (Cost-Beneficial)، وتضع حلاً نظامياً مؤتمتاً يمنع تكرار الخطأ نهائياً.",
    detailedPoints: [
      "1. معايير التوصية الذكية (SMART Criteria): محددة (Specific)، قابلة للقياس (Measurable)، قابلة للتطبيق وواقعية (Achievable)، ذات صلة مباشرة بالسبب الجذري (Relevant)، ومحددة بجدول زمني (Time-bound).",
      "2. التوصيات الوقائية مقابل التصحيحية: الجمع بين إجراء علاجي فوري للحالة القائمة (Corrective) وضابط رقابي وقائي دائم يمنع تكرارها في المستقبل (Preventive).",
      "3. التوازن بين التكلفة والعائد (Cost-Benefit Balance): التأكد من أن تكلفة تطبيق التوصية لا تتجاوز حجم الخسارة المتوقعة من الخطر؛ تجنب التوصيات التعجيزية.",
      "4. استقلالية المراجع في صياغة الحل: تقديم التوصية بما يحدد الضابط المطلوب تحقيقه دون التدخل في القرارات التشغيلية التنفيذية اليومية حفاظاً على الموضوعية."
    ],
    auditorProTip: "تجنب تماماً التوصيات الإنشائية مثل: 'يجب مراعاة الدقة' أو 'تشديد الرقابة'؛ استبدلها بإجراء تنفيذي محدد: 'تفعيل التحقق الآلي في شاشة إدخال الفواتير لمنع تكرار رقم الفاتورة'.",
    redFlagWarning: "اقتراح شراء برمجيات باهظة الثمن أو استحداث إدارات جديدة لمعالجة ملاحظة بسيطة يمكن حلها بتحديث سياسة أو تفعيل صلاحية قائمة.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.3 (Actionable, Feasible Recommendations)."
  },
  {
    id: "topic-6-corrective-action-plans",
    number: 6,
    title: "إعداد خطط العمل التصحيحية | Corrective Action Plans - CAP Formulation",
    subtitle: "إعداد خطة العمل التصحيحية الملزمة: تحديد مالك الإجراء، التواريخ القطعية، ومحطات المتابعة",
    badge: "سجل خطة المعالجة CAP • التزام الإدارة",
    icon: CheckSquare,
    summary: "خطة العمل التصحيحية (CAP) هي العقد التنفيذي بين الإدارة والمراجعة ولجنة المراجعة. تتضمن الخطوات الإجرائية التي تعهدت الإدارة بتنفيذها، المسمى الوظيفي للمسؤول المباشر (Action Owner)، التاريخ النهائي للإنجاز (Target Date)، والمستندات الثبوتية المطلوبة للإغلاق.",
    detailedPoints: [
      "1. المالك المسمى للإجراء (Dedicated Action Owner): تحديد المسمى الوظيفي الدقيق للمسؤول (مثل: 'مدير الحسابات الدائنة') وحظر تسجيل 'الإدارة المالية' كجهة هلامية مجهولة.",
      "2. التواريخ القطعية للإنجاز (Realistic Hard Deadlines): تحديد تاريخ يوم وشهر وسنة محدد، وتجنب العبارات الفضفاضة مثل 'خلال العام القادم' أو 'في أقرب وقت ممكن'.",
      "3. معايير الإغلاق والتحقق (Verification Milestones): توضيح المستند أو الدليل الذي سيفحصه المراجع لاحقاً لإغلاق الملاحظة (مثل: محضر فحص النظام المحدث، عينة فواتير جديدة).",
      "4. خطط المعالجة المرحلية للمشاريع الكبرى: للملاحظات المعقدة، تقسيم الخطة إلى مراحل ربع سنوية لمتابعة نسبة الإنجاز وضمان عدم التعثر."
    ],
    auditorProTip: "اتفق مع الإدارة التنفيذية على مالك الإجراء والجدول الزمني خلال الاجتماع الختامي وقبل إصدار التقرير النهائي؛ تجنب وضع خطة عمل دون مصادقة كتابية من الإدارة.",
    redFlagWarning: "قبول خطط عمل تتضمن تواريخ إنجاز تتجاوز 12 شهراً للملاحظات الحرجة أو المرتفعة دون تصعيد كتابي لرئيس لجنة المراجعة.",
    iiaStandardCitation: "GIAS 2024: المعيار 15.1 (Managing the Tracking and Follow-up of Findings)."
  },
  {
    id: "topic-7-executive-summary",
    number: 7,
    title: "كتابة التقرير التنفيذي | Executive Summary Drafting for Board & Audit Committee",
    subtitle: "فن صياغة الملخص الاستراتيجي للقيادة: الرأي الرقابي العام، لوحة المؤشرات، والرسائل الجوهرية",
    badge: "الملخص التنفيذي • الرأي الرقابي العام GIAS 14.5",
    icon: Presentation,
    summary: "الملخص التنفيذي هو الجزء الأكثر قراءة وتأثيراً في تقرير المراجعة، وغالباً ما يكون الجزء الوحيد الذي يطلع عليه أعضاء مجلس الإدارة واللجنة. يتطلب صياغة مكثفة في صفحة واحدة تعكس: الهدف، النطاق، الرأي الرقابي العام، مصفوفة توزيع الملاحظات، والمخاطر الاستراتيجية الجوهرية.",
    detailedPoints: [
      "1. هيكل الملخص في صفحة واحدة: الهدف والنطاق (سطران)، الرأي الرقابي العام والدرجة، لوحة ألوان الملاحظات (حرجة/مرتفعة/متوسطة)، وخلاصة أهم 3 ملاحظات جوهرية وتأثيرها.",
      "2. إبداء الرأي الرقابي العام (Overall Engagement Opinion): تصنيف بيئة الرقابة وفق معيار GIAS 14.5 (تأكيد جوهري / تأكيد معقول مع تحفظات / تأكيد محدود / غير مرضٍ).",
      "3. الإبراز المتوازن للإيجابيات (Balanced Tone): ذكر الضوابط القوية والإنجازات التي حققتها الإدارة المفحوصة لبناء الثقة وتفادي النبرة التفتيشية السلبية.",
      "4. العرض البصري البياني: استخدام الرسوم البيانية والجداول الملونة بدلاً من الفقرات النصية الطويلة لتمكين القيادة من مسح النتائج في 60 ثانية."
    ],
    auditorProTip: "اكتب الملخص التنفيذي بعد الانتهاء التام من التقرير التفصيلي والاتفاق مع الإدارة؛ الملخص هو عصارة الفحص الاستراتيجية وليس مجرد نسخ ولصق لمقدمة التقرير.",
    redFlagWarning: "إغراق الملخص التنفيذي في تفاصيل تشغيلية أو أرقام قيود محاسبية هامشية لا تهم صناع القرار الاستراتيجي في المجلس.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.4 (Communicating Results) والمعيار 14.5 (Overall Engagement Opinion)."
  },
  {
    id: "topic-8-detailed-audit-report",
    number: 8,
    title: "إعداد التقرير التفصيلي | Comprehensive Detailed Audit Report Structure",
    subtitle: "هيكلة التقرير الميداني الكامل: المنهجية، النطاق، جداول الفحص، ومصفوفة الـ 5 C's",
    badge: "التقرير التفصيلي • المنهجية وأوراق العمل",
    icon: FileCheck,
    summary: "التقرير التفصيلي هو المرجع التشغيلي الموجه للإدارة التنفيذية ومديري الإدارات المعنية بتنفيذ المعالجات. يتضمن توثيقاً شاملاً لكافة المهمات: خلفية الإدارة، النطاق الزمني والمكاني، المنهجية والعينات الإحصائية، بطاقات الملاحظات المفصلة، والملاحق الفنية.",
    detailedPoints: [
      "1. تبويب التقرير القياسي: الغلاف والمعلومات المرجعية، جدول المحتويات، الملخص التنفيذي، خلفية العمليات والنطاق، جدول ملخص النتائج، بطاقات الملاحظات الخماسية، والملاحق.",
      "2. التوثيق المستندي الدقيق: إدراج جداول المقارنة بين الأنظمة والمستندات، صور الشاشات (Screenshots)، ومحاضر الجرد والفحص الميداني في الملاحق الفنية.",
      "3. لغة التقارير الفنية: الوضوح، الاختصار، الدقة اللغوية، وتجنب المصطلحات الغامضة أو التأويلات المزدوجة لضمان الفهم الموحد.",
      "4. الإحالات المرجعية لأوراق العمل: ترقيم وتكويد كل ملاحظة بمرجع فريد (مثل: AUD-2026-IT-01) يربطها بملف التوثيق الإلكتروني في منصة المراجعة."
    ],
    auditorProTip: "احرص على مراجعة التقرير لغوياً وفنياً (Cold Review) بواسطة مراجع مستقل من خارج فريق المهمة لاكتشاف أي غموض أو تناقض قبل الإرسال للإدارة.",
    redFlagWarning: "إصدار تقارير ممتلئة بأخطاء لغوية أو أرقام حسابات غير متطابقة مع الجداول؛ هذا ينسف الهيبة المهنية لنشاط المراجعة ويشجع الإدارة على التشكيك في النتائج.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.4 (Quality of Communications: Accurate, Objective, Clear, Concise, Constructive, Complete, Timely)."
  },
  {
    id: "topic-9-executive-presentation-exit-conference",
    number: 9,
    title: "عرض النتائج على الإدارة العليا | Executive Presentation & Exit Conference Strategy",
    subtitle: "استراتيجية إدارة الاجتماع الختامي، عرض العرض التقديمي (Slide Deck)، وفن الإقناع الرقابي",
    badge: "الاجتماع الختامي • مهارات العرض والإقناع",
    icon: Users,
    summary: "الاجتماع الختامي (Exit Conference) هو اللحظة الفارقة لتحقيق التوافق المهني بين المراجعة والإدارة المفحوصة. يتطلب قيادة احترافية لعرض النتائج عبر عرض تقديمي مرئي ومختصر، وإدارة الحوار الهادف، وتثبيت الحقائق، وإزالة أي سوء فهم قبل رفع التقرير النهائي للجنة المراجعة.",
    detailedPoints: [
      "1. التحضير المسبق للاجتماع الختامي: إرسال مسودة التقرير التفصيلي قبل الاجتماع بـ 3 إلى 5 أيام عمل لإعطاء الإدارة فرصة كافية لدراسة الأدلة.",
      "2. تصميم العرض التقديمي (Presentation Slide Deck): عرض من 8 إلى 12 شريحة يركز على الرأي العام، المخاطر الجوهرية، وفرص التحسين الاستراتيجية دون الخوض في الجزئيات.",
      "3. إدارة الاعتراضات والنقاش الفني: الاستماع الفعال لملاحظات الإدارة، والترحيب بأي أدلة جديدة تثبت معالجة الخلل، والتمسك بالحقائق الموضوعية دون انفعال.",
      "4. توثيق محضر الاجتماع الختامي: تحرير محضر رسمي يوقع عليه الطرفان يثبت الملاحظات المتفق عليها، والتواريخ المعتمدة لتقديم ردود الإدارة المكتوبة."
    ],
    auditorProTip: "قاعدة 'لا مفاجآت في الختام' (No Surprises Rule): يجب ألا يسمع مدير الإدارة المفحوصة أي ملاحظة لأول مرة في الاجتماع الختامي؛ بل يجب مناقشة كل ملاحظة ميدانياً فور ثبوتها.",
    redFlagWarning: "تحويل الاجتماع الختامي إلى جلسة محاكمة أو جدال شخصي حاد؛ المراجع قائد تفاوض استشاري يبني جسور التحسين المؤسسي.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.4 (Communicating Results with Clients)."
  },
  {
    id: "topic-10-documenting-management-responses",
    number: 10,
    title: "توثيق ردود الإدارة وإدارة الخلاف المهني | Management Responses & Disagreement Protocol",
    subtitle: "بروتوكول التعامل مع عدم الاتفاق، توثيق تعقيب المراجع المستقل، والإبلاغ الشفاف للجنة المراجعة",
    badge: "تعقيب الإدارة المكتوب • بروتوكول عدم الاتفاق",
    icon: MessageSquare,
    summary: "حق الرد مكفول للإدارة التنفيذية بموجب المعايير الدولية لضمان العدالة والموضوعية. يتعلم المتدرب كيفية توثيق ردود الإدارة كما وردت حرفياً، صياغة تعقيب المراجع الداخلي (Auditor's Rejoinder) حال استمرار الخلل، وبروتوكول رفع الخلاف غير المحسوم للجنة المراجعة للبت فيه.",
    detailedPoints: [
      "1. الشروط الفنية لرد الإدارة المقبول: يجب أن يكون الرد مكتوباً ورسمياً، يتناول جوهر الملاحظة والسبب الجذري، ويحدد بوضوح الإجراء التصحيحي والتاريخ والمسؤول.",
      "2. صياغة تعقيب المراجع (Auditor's Evaluation / Rejoinder): في حال كان رد الإدارة غير كافٍ أو يرفض الملاحظة دون سند مقنع، يعقب المراجع بمهنية موضحاً سبب بقاء الخطر قائماً.",
      "3. بروتوكول عدم الاتفاق المهني (Professional Disagreement): عدم إجبار الإدارة على الاعتراف بالقوة، بل إدراج وجهة نظر الإدارة وتعقيب المراجعة معاً بشفافية أمام لجنة المراجعة.",
      "4. النسخة النهائية المعتمدة: إدراج ردود الإدارة وخطط العمل بالكامل داخل التقرير النهائي قبل اعتماده من رئيس المراجعة وإرساله لرئيس لجنة المراجعة والرئيس التنفيذي."
    ],
    auditorProTip: "عندما ترفض الإدارة ملاحظة بدعوى 'أن الخطر مقبول تشغيلياً'، اطلب منهم توقيع نموذج قبول المخاطر الرسمي (Risk Acceptance Form) لعرضه على لجنة المراجعة؛ غالباً ما تتراجع الإدارة وتلتزم بالمعالجة فور علمها بأن المجلس سيناقش قبول الخطر.",
    redFlagWarning: "تعديل نص رد الإدارة أو اختصاره بطريقة مخلة دون موافقة كتابية؛ أو حذف ملاحظة صحيحة بناءً على ضغوط شفهية من الإدارة التنفيذية.",
    iiaStandardCitation: "GIAS 2024: المعيار 14.4 والمعيار 11.3 (Communicating the Acceptance of Risks)."
  }
];

// Advanced Level Tracks
interface AdvancedTrack {
  id: string;
  title: string;
  badge: string;
  icon: any;
  summary: string;
  coreConcepts: string[];
  deliverable: string;
}

const ADVANCED_REPORTING_TRACKS: AdvancedTrack[] = [
  {
    id: "adv-1-agile-dashboards",
    title: "التقرير الاستراتيجي الرشيق للوحة القيادة | Agile Executive Dashboards & Visual Storytelling",
    badge: "المسار المتقدم 1 • التقارير الرشيقة",
    icon: BarChart3,
    summary: "التحول من التقارير السردية النمطية الطويلة (PDFs من 50 صفحة) إلى بطاقات التقرير الرشيقة (Agile One-Pagers) ولوحات المعلومات الرقمية التفاعلية التي تمكّن لجنة المراجعة من رؤية مؤشرات الرقابة والاتجاهات اللحظية بضغطة زر.",
    coreConcepts: [
      "منهجية السرد القصصي البصري (Data & Risk Visual Storytelling) لربط الملاحظات باستراتيجية المنظمة وحماية القيمة.",
      "بطاقات النتائج الرشيقة (Sprint Audit Memorandums) التي تصدر كل أسبوعين خلال المهمة بدلاً من الانتظار لنهاية المشروع.",
      "لوحات تحكم Power BI و Tableau التفاعلية المدمجة مع منصات الحوكمة لمتابعة الإغلاقات لحظياً."
    ],
    deliverable: "نموذج لوحة القيادة التنفيذية الرشيقة للمهمات الرقابية (Agile One-Pager Dashboard)"
  },
  {
    id: "adv-2-exit-meeting-psychology",
    title: "مصفوفة التفاوض وإدارة الخلاف المهني في الاجتماع الختامي | Exit Meeting Psychology & Negotiation",
    badge: "المسار المتقدم 2 • إدارة الحوار والخلاف المهني",
    icon: Users,
    summary: "تطبيق استراتيجيات التفاوض المتقدمة ونموذج هارفارد لحل النزاعات (Principled Negotiation) في الاجتماعات الختامية العاصفة؛ تحويل مقاومة الإدارة التنفيذية إلى شراكة واقتناع بالحلول الجذرية دون التنازل عن معايير الاستقلالية والحقائق.",
    coreConcepts: [
      "فصل الأشخاص عن المشكلة (Separating People from the Problem) وإزالة نبرة اللوم الشخصي.",
      "التركيز على المصالح المشتركة (Focusing on Interests, Not Positions) كحماية أصول الشركة وتقليل التكاليف.",
      "تقنيات الإنزال الآمن للإدارة التنفيذية والاتفاق المسبق على التوصيات القابلة للإنجاز الفعلي."
    ],
    deliverable: "دليل المراجع القيادي لإدارة الاجتماعات الختامية العاصفة وحل النزاعات المهنية"
  },
  {
    id: "adv-3-risk-acceptance-protocol",
    title: "بروتوكول تصعيد قبول المخاطر للجنة المراجعة | Acceptance of Risks Protocol - IIA GIAS 11.3",
    badge: "المسار المتقدم 3 • معيار GIAS 11.3 الإلزامي",
    icon: ShieldAlert,
    summary: "التطبيق الصارم للبروتوكول النظامي لمعيار GIAS 11.3 عندما تقرر الإدارة التنفيذية عدم معالجة ملاحظة حرجة وقبول الخطر المترتب عليها؛ آليات التوثيق، مصفوفة التصعيد للـ CAE، والرفع الإلزامي لمجلس الإدارة ولجنة المراجعة لإخلاء المسؤولية المهنية.",
    coreConcepts: [
      "الحد الفاصل بين السلطة التنفيذية للـ CEO والسلطة الإشرافية للجنة المراجعة في قبول المخاطر.",
      "مصفوفة تقييم ما إذا كان الخطر المقبول يتجاوز شهية المخاطر المؤسسية المعتمدة (Risk Appetite Breach).",
      "صياغة مذكرة تصعيد قبول المخاطر الرسمية للجنة المراجعة وإدراجها في التقرير ربع السنوي للمجلس."
    ],
    deliverable: "ميثاق ونموذج إخطار تصعيد قبول المخاطر غير المقبولة (GIAS 11.3 Formal Protocol)"
  },
  {
    id: "adv-4-genai-finding-synthesis",
    title: "الذكاء الاصطناعي التوليدي في صياغة الملاحظات والتقارير التنفيذية | GenAI Finding Synthesis & Polish",
    badge: "المسار المتقدم 4 • الذكاء الاصطناعي الرقابي",
    icon: Zap,
    summary: "توظيف نماذج الذكاء الاصطناعي التوليدي والوكلاء الأذكياء (Audit Copilots) في تحويل أوراق العمل الميدانية ومسوّدات الملاحظات غير المترابطة إلى بطاقات ملاحظات خماسية (5 C's) محكمة لغوياً ومنطقياً ومتوافقة مع المعايير الدولية في ثوانٍ معدودة.",
    coreConcepts: [
      "هندسة الأوامر الرقابية المتخصصة (Prompt Engineering for 5 C's Synthesis) الموجهة لأوراق العمل.",
      "الفحص الآلي لتناسق السبب الجذري مع التوصية (Cause-Recommendation Alignment Check) بواسطة LLMs.",
      "ضوابط الأمان والسرية المؤسسية وحظر رفع البيانات السرية وأسماء العملاء للنماذج العامة (Private LLMs Only)."
    ],
    deliverable: "حزمة موجهات الذكاء الاصطناعي (Prompt Library) لصياغة ومراجعة تقارير المراجعة التنفيذية"
  }
];

export default function Stage11ReportingRecommendationsView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle = "المرحلة 12: تقييم الجودة والاعتماد المهني",
  onNavigateStage,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent
}: Stage11ReportingRecommendationsViewProps) {
  // Active Topic Tab
  const [selectedTopicId, setSelectedTopicId] = useState<string>(STAGE_11_TOPICS[0].id);

  // Advanced Level Switch state
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Interactive 5 C's Lab state
  const [labCondition, setLabCondition] = useState<string>("فحص 60 عملية دفع للموردين أظهر سداد 12 فاتورة بقيمة 3.8 مليون ريال دون إرفاق محضر استلام فني معتمد.");
  const [labCriteria, setLabCriteria] = useState<string>("المادة 24 من اللائحة المالية تشترط مصادقة إدارة المستودعات على محضر الاستلام الفني قبل أمر الصرف.");
  const [labCause, setLabCause] = useState<string>("غياب المطابقة الثلاثية الآلية (3-Way Matching) في نظام SAP، والاعتماد على الاستثناءات اليدوية غير المراقبة.");
  const [labEffect, setLabEffect] = useState<string>("مخاطر سداد مبالغ عن خدمات وبضائع غير مستلمة، واحتمالية تكرار هدر مالي يقدر بـ 7 ملايين ريال سنوياً.");
  const [labRec, setLabRec] = useState<string>("تفعيل قفل المطابقة الثلاثية الآلي في نظام SAP بحلول 30 أبريل القادم بواسطة مدير تقنية المعلومات، ومنع التجاوز اليدوي إلا بموافقة المدير المالي.");
  const [labSeverity, setLabSeverity] = useState<"حرج" | "مرتفع" | "متوسط">("مرتفع");
  const [labOwner, setLabOwner] = useState<string>("مدير عام تقنية المعلومات بالتعاون مع المدير المالي");
  const [labDueDate, setLabDueDate] = useState<string>("2026-04-30");

  // Copy State
  const [copiedKey, setCopiedKey] = useState<string | null>(null);


  // Current selected topic
  const activeTopic = useMemo(() => {
    return STAGE_11_TOPICS.find(t => t.id === selectedTopicId) || STAGE_11_TOPICS[0];
  }, [selectedTopicId]);

  // Copy helper
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success("تم النسخ إلى الحافظة بنجاح!");
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Completion calculation
  const completedCount = useMemo(() => {
    return STAGE_11_TOPICS.filter(t => completedItems[`stage_11_topic_${t.number}`]).length;
  }, [completedItems]);

  const progressPercentage = Math.round((completedCount / STAGE_11_TOPICS.length) * 100);

  return (
    <div className="space-y-1 animate-in fade-in duration-300">

      {/* ========================================================================= */}
      {/* 1. HERO HEADER: STAGE 11 IDENTIFIER & STRATEGIC VALUE */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/5 p-6 md:p-8 shadow-xs">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Badge className="bg-primary text-primary-foreground font-black px-3.5 py-1 text-xs shadow-2xs">
                المحطة 11 من مسار التأهيل المهني
              </Badge>
              <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary font-bold text-xs">
                صياغة الملاحظات • التوصيات الذكية • التقارير التنفيذية • الاجتماع الختامي
              </Badge>
              <Badge className="bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-mono text-xs">
                معيار GIAS 14.3 و 14.4 و 14.5
              </Badge>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-snug">
                  <span dir="rtl">المرحلة 11: صياغة الملاحظات والتوصيات والتقارير</span>
                  <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Findings, Recommendations & Reporting (5 C's)</span>
                </h1>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-balance">
              لحظة تتويج الجهد الرقابي وصناعة القيمة الحقيقية: تحويل أوراق العمل إلى وثائق استشارية واستراتيجية محكمة تخاطب صناع القرار، إتقان الهيكل الخماسي القياسي للملاحظة (5 C's)، إبداء الرأي الرقابي العام، قيادة الاجتماع الختامي باحترافية، وإلزام الإدارة بخطط معالجة (CAP) ذات أثر وقائي مستدام.
            </p>

            <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1.5 font-bold text-foreground">
                <Clock className="w-4 h-4 text-primary" />
                <span>الوقت المقدر: 55 دقيقة</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-bold text-foreground">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span>10 موضوعات تأسيسية + 4 مسارات متقدمة ⚡</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-bold text-primary">
                <Presentation className="w-4 h-4" />
                <span>تقرير تنفيذي ومحاكي للاجتماع الختامي</span>
              </span>
            </div>
          </div>

          {/* Mentor Actions & Progress Indicator */}
          <div className="flex flex-col items-end gap-3 w-full lg:w-auto shrink-0">
            <div className="p-4 rounded-2xl bg-secondary/60 border border-border/80 w-full lg:w-64 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-muted-foreground">نسبة إنجاز المرحلة 11:</span>
                <span className="text-primary font-mono font-black">{progressPercentage}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-[11px] text-muted-foreground text-center pt-0.5">
                أكملت {completedCount} من أصل 10 موضوعات مهنية
              </p>
            </div>

            <div className="flex items-center gap-2 w-full lg:w-auto">
              {onOpenAiMentor && (
                <Button
                  type="button"
                  onClick={onOpenAiMentor}
                  variant="outline"
                  className="gap-2 text-xs font-bold h-10 rounded-xl border-primary/30 hover:bg-primary/10 hover:border-primary/50 flex-1 lg:flex-initial"
                >
                  <span>اسأل المرشد الرقابي</span>
                </Button>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. THE 10 FOUNDATIONAL TOPICS TABS & IN-DEPTH VIEWER */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-lg md:text-xl font-black text-foreground">
              المحاور المهنية العشرة لصياغة الملاحظات والتقارير
            </h2>
            <p className="text-xs text-muted-foreground">
              استكشف المنهجيات المعيارية العشرة لصياغة النتائج وإعداد التقارير التنفيذية وإدارة ردود الإدارة
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            10 موضوعات تأسيسية
          </span>
        </div>

        {/* 10 Topic Pills Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {STAGE_11_TOPICS.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            const isDone = !!completedItems[`stage_11_topic_${topic.number}`];
            const IconC = topic.icon;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopicId(topic.id)}
                className={cn(
                  "p-3 rounded-2xl border text-right transition-all flex flex-col justify-between gap-2 cursor-pointer shadow-2xs group relative overflow-hidden",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/40 font-black"
                    : "bg-card border-border/80 hover:bg-secondary/70 hover:border-primary/40 text-foreground"
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={cn(
                    "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold transition-transform group-hover:scale-105",
                    isSelected ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                  )}>
                    <IconC className="w-3.5 h-3.5" />
                  </div>
                  {isDone ? (
                    <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono px-1.5 py-0 h-5 border-none">
                      مكتمل ✓
                    </Badge>
                  ) : (
                    <span className={cn(
                      "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md",
                      isSelected ? "bg-white/15 text-white" : "bg-secondary text-muted-foreground"
                    )}>
                      محور {topic.number}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={cn(
                    "text-xs font-black line-clamp-2 leading-snug",
                    isSelected ? "text-white" : "text-foreground"
                  )}>
                    {topic.number}. {topic.title.split("(")[0]}
                  </h3>
                  <p className={cn(
                    "text-[10px] line-clamp-1 mt-0.5",
                    isSelected ? "text-white/80" : "text-muted-foreground"
                  )}>
                    {topic.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Topic Detailed Card */}
        <div className="rounded-3xl border border-border/80 bg-card p-6 md:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/80 pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary/10 text-primary border-primary/25 text-xs font-bold">
                  {activeTopic.badge}
                </Badge>
                <Badge variant="outline" className="text-xs font-mono font-bold text-muted-foreground">
                  المحور {activeTopic.number} من 10
                </Badge>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-foreground">
                {activeTopic.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                {activeTopic.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                onClick={() => {
                  const key = `stage_11_topic_${activeTopic.number}`;
                  if (onMarkCompleted) {
                    onMarkCompleted(key, activeTopic.title);
                  }
                  toast.success(`تم تمييز المحور ${activeTopic.number} كمكتمل! 🎯`);
                }}
                variant={completedItems[`stage_11_topic_${activeTopic.number}`] ? "secondary" : "default"}
                className={cn(
                  "gap-2 text-xs font-bold h-10 px-4 rounded-xl shadow-2xs",
                  completedItems[`stage_11_topic_${activeTopic.number}`]
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {completedItems[`stage_11_topic_${activeTopic.number}`] ? "تم إنجاز هذا المحور ✓" : "تحديد كمكتمل"}
                </span>
              </Button>
            </div>
          </div>

          {/* Overview text */}
          <div className="p-4 sm:p-5 rounded-2xl bg-secondary/50 border border-border/80 text-xs sm:text-sm text-foreground/90 leading-relaxed">
            {activeTopic.summary}
          </div>

          {/* Detailed Points */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-foreground flex items-center gap-2">
              <Workflow className="w-4 h-4 text-primary" />
              <span>القواعد والمنهجيات التفصيلية للمحور:</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {activeTopic.detailedPoints.map((point, pIdx) => {
                const parts = point.split(":");
                const heading = parts[0];
                const rest = parts.slice(1).join(":");
                return (
                  <div key={pIdx} className="p-4 rounded-2xl border border-border/70 bg-card/60 space-y-1.5 shadow-2xs">
                    <span className="text-xs font-black text-primary block">
                      {heading}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {rest || heading}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Auditor Pro-Tip & Red Flag */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl border border-primary/25 bg-primary/5 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <span>إضاءة مهنية للمراجع الداخلي (Senior Auditor's Pro-Tip):</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {activeTopic.auditorProTip}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-destructive/25 bg-destructive/5 space-y-2">
              <div className="flex items-center gap-2 text-destructive font-bold text-xs">
                <AlertTriangle className="w-4 h-4" />
                <span>المحظور المهني والخطأ الشائع (Red Flag):</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {activeTopic.redFlagWarning}
              </p>
            </div>
          </div>

          {/* Standards Citation Footer */}
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/80 flex-wrap gap-2">
            <span className="font-mono text-[11px]">
              المرجع المعياري: {activeTopic.iiaStandardCitation}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleCopy(`${activeTopic.title}\n\n${activeTopic.summary}\n\n${activeTopic.detailedPoints.join('\n')}`, `topic-${activeTopic.number}`)}
              className="text-xs gap-1.5 h-8 text-primary hover:bg-primary/10"
            >
              {copiedKey === `topic-${activeTopic.number}` ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
              <span>نسخ خلاصة المحور</span>
            </Button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. INTERACTIVE LAB: 5 C's AUDIT FINDING & SEVERITY BUILDER */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-primary/30 bg-card p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/80 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground font-bold text-xs">
                مختبر تطبيقي تفاعلي
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-bold">
                محاكي بطاقة الملاحظة الخماسية (5 C's Builder)
              </Badge>
            </div>
            <h3 className="text-lg md:text-xl font-black text-foreground">
              مختبر صياغة الملاحظة الرقابية وتقييم درجة الخطورة وخطة العمل SMART
            </h3>
            <p className="text-xs text-muted-foreground">
              جرب صياغة أركان الملاحظة الخمسة بنفسك وتحديد مستوى الخطورة ومالك الإجراء وتاريخ الاستحقاق الملزم
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge className={cn(
              "font-mono font-bold text-xs px-3 py-1",
              labSeverity === "حرج" ? "bg-red-600 text-white" : labSeverity === "مرتفع" ? "bg-amber-600 text-white" : "bg-sky-600 text-white"
            )}>
              تصنيف الخطورة: {labSeverity}
            </Badge>
          </div>
        </div>

        {/* 5 C's Form Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-foreground block mb-1">
                1. الحالة الواقعية الملموسة (Condition - ما حدث بالدليل):
              </label>
              <textarea
                value={labCondition}
                onChange={(e) => setLabCondition(e.target.value)}
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/40 font-sans"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-foreground block mb-1">
                2. المعيار النظامي المعتمد (Criteria - ما ينبغي أن يكون):
              </label>
              <textarea
                value={labCriteria}
                onChange={(e) => setLabCriteria(e.target.value)}
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/40 font-sans"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-foreground block mb-1">
                3. السبب الجذري الكامن (Cause - لماذا وقع الخلل وفشل الضابط):
              </label>
              <textarea
                value={labCause}
                onChange={(e) => setLabCause(e.target.value)}
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/40 font-sans"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-foreground block mb-1">
                4. الأثر المالي والتشغيلي (Effect / Consequence - الخسائر والمخاطر):
              </label>
              <textarea
                value={labEffect}
                onChange={(e) => setLabEffect(e.target.value)}
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/40 font-sans"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-foreground block mb-1">
                5. التوصية الذكية الوقائية (Corrective Action / Recommendation):
              </label>
              <textarea
                value={labRec}
                onChange={(e) => setLabRec(e.target.value)}
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/40 font-sans"
              />
            </div>
          </div>

          {/* Resulting Audit Finding Card Preview */}
          <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-primary/5 p-5 space-y-4 flex flex-col justify-between shadow-2xs">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-border/80 pb-3">
                <span className="text-xs font-mono font-bold text-primary">بطاقة الملاحظة الرقابية: AUD-2026-FIN-01</span>
                <div className="flex items-center gap-1.5">
                  {(["حرج", "مرتفع", "متوسط"] as const).map((sev) => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setLabSeverity(sev)}
                      className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-lg border cursor-pointer transition-all",
                        labSeverity === sev
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary text-muted-foreground border-border"
                      )}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-bold text-primary block">الحالة (Condition):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{labCondition}</p>
                </div>
                <div>
                  <span className="font-bold text-primary block">المعيار (Criteria):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{labCriteria}</p>
                </div>
                <div>
                  <span className="font-bold text-primary block">السبب الجذري (Cause):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{labCause}</p>
                </div>
                <div>
                  <span className="font-bold text-primary block">الأثر والمخاطر (Effect):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{labEffect}</p>
                </div>
                <div>
                  <span className="font-bold text-primary block">التوصية المقترحة (Recommendation):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{labRec}</p>
                </div>
              </div>

              {/* CAP Fields */}
              <div className="mt-3 pt-3 border-t border-border/80 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-[11px] font-bold text-foreground block mb-0.5">مالك الإجراء (Action Owner):</label>
                  <input
                    type="text"
                    value={labOwner}
                    onChange={(e) => setLabOwner(e.target.value)}
                    className="w-full text-[11px] p-2 rounded-lg border border-border bg-card"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-foreground block mb-0.5">تاريخ الإنجاز القطعي (Due Date):</label>
                  <input
                    type="date"
                    value={labDueDate}
                    onChange={(e) => setLabDueDate(e.target.value)}
                    className="w-full text-[11px] p-2 rounded-lg border border-border bg-card font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border/80 flex items-center justify-between gap-2">
              <span className="text-[11px] text-muted-foreground font-mono">
                صيغة معتمدة متوافقة مع IIA GIAS 2024
              </span>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  const fullCard = `[بطاقة ملاحظة رقابية قياسية 5 C's]\nالحالة: ${labCondition}\nالمعيار: ${labCriteria}\nالسبب: ${labCause}\nالأثر: ${labEffect}\nالتوصية: ${labRec}\nالخطورة: ${labSeverity}\nمالك الإجراء: ${labOwner}\nتاريخ الاستحقاق: ${labDueDate}`;
                  handleCopy(fullCard, "finding-card-export");
                }}
                className="gap-1.5 text-xs font-bold h-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {copiedKey === "finding-card-export" ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                <span>نسخ بطاقة الملاحظة</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. REAL-WORLD CASE STUDY: THE LOGISTICS MULTI-MILLION EXIT MEETING */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-border/80 bg-card p-6 md:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <Badge variant="outline" className="text-xs font-bold border-primary/30 text-primary">
              دراسة حالة تطبيقية واقعية
            </Badge>
            <h3 className="text-base md:text-lg font-black text-foreground">
              ملاحظة تحويلات بـ 42 مليون ريال في شركة لوجستية: كواليس الاجتماع الختامي وصياغة التقرير للجنة المراجعة
            </h3>
          </div>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          خلال مراجعة حسابات الخزينة وسلاسل الإمداد لشركة نقل وإمداد مدرجة، اكتشف الفريق تحويلات نقدية عاجلة بقيمة 42 مليون ريال تمت دون مصادقة المدير المالي المسبقة، مستندة إلى إيميلات سريعة بدعوى 'تسيير أسطول الشاحنات'. واجه الفريق اعتراضاً شرساً من الرئيس التنفيذي في الاجتماع الختامي قائلاً: 'أنتم تعطلون العمليات التشغيلية!'.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-1.5">
            <span className="text-xs font-black text-primary block">1. إدارة الخلاف المهني:</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              لم يدخل المراجع في سجال عاطفي؛ بل عرض كشفاً رقمياً يوضح أن 18 مليوناً من التحويلات تمت في عطلات نهاية الأسبوع لموردين غير معتمدين، مما أثبت الخطر الجوهري.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-1.5">
            <span className="text-xs font-black text-primary block">2. صياغة التوصية البديلة:</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              بدلاً من إيقاف العمليات، اقترحت المراجعة استحداث حساب مدفوعات للطوارئ (Fleet Fuel Account) بسقف 2 مليون ريال محكوم ببطاقات وقود ذكية ومراقبة لحظية.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-secondary/50 border border-border/80 space-y-1.5">
            <span className="text-xs font-black text-primary block">3. النتيجة أمام اللجنة:</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              وافق الرئيس التنفيذي كتابياً على خطة العمل (CAP)، ورُفع التقرير للجنة المراجعة برأي رقابي 'تأكيد معقول مع تحفظات'، وأشادت اللجنة بموضوعية الطرح.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 6. NEXT STAGE PROGRESSION & COMPLETION BAR */}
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
                المحاور الإثرائية المتخصصة والتطبيقات القيادية</span>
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
            {ADVANCED_REPORTING_TRACKS.map((track) => {
              const IconComp = track.icon;
              return (
                <div
                  key={track.id}
                  className="rounded-2xl border border-primary/25 bg-card/90 p-5 space-y-3 hover:border-primary/50 transition-all shadow-2xs hover:shadow-xs group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px] font-bold border-primary/30 bg-primary/10 text-primary">
                      {track.badge}
                    </Badge>
                    <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <IconComp className="w-4 h-4" />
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
              );
            })}
          </div>

          
        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={11}
          stageTitle="المرحلة 11: صياغة الملاحظات والتوصيات والتقارير"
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