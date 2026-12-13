// src/data/internalAuditMapContent.ts
// AUTO-EXTRACTED (verbatim) from src/pages/InternalAuditMastery.tsx — the read-only reference page.
// Used by the guided map page (/map). Do not edit the content here; it mirrors the reference page.

import React from "react";
import { ENABLE_CERTIFICATE_FEATURE } from "@/config/featureFlags";
import {
  ShieldCheck,
  Building2,
  BrainCircuit,
  SlidersHorizontal,
  Compass,
  Milestone,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  FileText,
  FileCheck,
  Briefcase,
  FolderOpen,
  GraduationCap,
  Scale,
  CheckSquare,
  BookOpen,
  Gavel,
  ShieldAlert,
  Flame,
  FileSearch,
  MessageSquare,
  Workflow,
  Globe,
  Award,
  Rocket,
  Target,
  Layers,
  ClipboardList,
  Clock,
  TrendingUp,
  Cpu,
  BarChart3,
  Calendar,
  Users,
  Lock,
  Eye,
  Presentation
,
  Headphones,
  Handshake,
  Radio
,
  Activity,
  RefreshCw
,
  FolderKanban,
  Terminal
} from "lucide-react";

export type InternalAuditStageId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface LifecycleStage {
  id: InternalAuditStageId;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  iiaStandardRef: string;
  iiaDomain: string;
  executiveSummary: string;
  coreObjectives: string[];
  practicalSteps: {
    stepNumber: number;
    title: string;
    description: string;
    bestPracticeTip: string;
    deliverable: string;
  }[];
  keyDeliverables: string[];
  commonPitfalls: string[];
  linkedPlatformPages: {
    title: string;
    path: string;
    description: string;
  }[];
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 1,
    title: "التأسيس والتفويض والحوكمة | Charter, Mandate & Governance",
    subtitle: "الميثاق، التبعية المزدوجة، الصلاحيات، والهيكل التنظيمي",
    icon: Building2,
    iiaStandardRef: "Domain 3: Governing the Internal Audit Function & Standard 8.1 - 9.3",
    iiaDomain: "المجال الثالث: حوكمة وظيفة المراجعة الداخلية",
    executiveSummary: "المرحلة التأسيسية التي تمنح إدارة المراجعة الداخلية شرعيتها القانونية وسلطتها التنظيمية داخل المنشأة، وترسخ استقلاليتها ومسؤوليتها أمام لجنة المراجعة ومجلس الإدارة.",
    coreObjectives: [
      "إعداد واعتماد ميثاق المراجعة الداخلية (Internal Audit Charter) من لجنة المراجعة ومجلس الإدارة.",
      "تثبيت التبعية المزدوجة (الوظيفية للجنة المراجعة والإدارية للرئيس التنفيذي).",
      "تحديد نطاق العمل والصلاحيات المطلقة للاطلاع غير المقيد على السجلات والأصول والموظفين.",
      "بناء الهيكل التنظيمي، التوصيف الوظيفي للكادر، وميثاق السلوك المهني وأخلاقيات المهنة."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "صياغة مسودة ميثاق المراجعة الداخلية",
        description: "كتابة وثيقة رسمية تحدد الغرض، السلطة، المسؤولية، والالتزام بالمعايير العالمية GIAS 2024 وأطر الحوكمة الرقابية وكوسو (COSO).",
        bestPracticeTip: "تأكد من النص الصريح على حق الوصول غير المحدود وغير المقيد لجميع النظم والبيانات والاجتماعات دون أي استثناء.",
        deliverable: "وثيقة ميثاق المراجعة الداخلية المعتمدة (Audit Charter)"
      },
      {
        stepNumber: 2,
        title: "اعتماد التبعية المزدوجة واستقلالية الوظيفة",
        description: "توثيق تبعية رئيس المراجعة التنفيذي (CAE) وظيفياً للجنة المراجعة (التعيين، التقييم، الأتعاب) وإدارياً للرئيس التنفيذي للعمليات اليومية.",
        bestPracticeTip: "لا يجوز لرئيس المراجعة تولي أي مهام تنفيذية أو رقابية تشغيلية قد تضعف حياده واستقلاليته الموضوعية.",
        deliverable: "قرار تفويض الحوكمة ومصفوفة الصلاحيات (DOA)"
      },
      {
        stepNumber: 3,
        title: "بناء الهيكل التنظيمي وخطة الكفايات المهنية",
        description: "تحديد مسميات الوظائف (مدير مراجعة، مراجع أول، مراجع، مراجع تقني)، وتحديد الشهادات المهنية المستهدفة (CIA, SOCPA, CISA).",
        bestPracticeTip: "وازن بين الكفاءات المحاسبية وكفاءات تدقيق أمن المعلومات وهندسة البيانات وسلاسل الإمداد.",
        deliverable: "الهيكل التنظيمي والتوصيف الوظيفي لكادر الإدارة"
      }
    ],
    keyDeliverables: [
      "ميثاق المراجعة الداخلية المعتمد (Audit Charter)",
      "لائحة عمل لجنة المراجعة الداخلية المعتمدة من الجمعية العامة",
      "مصفوفة الصلاحيات والاستقلالية (DOA Matrix)",
      "الهيكل التنظيمي وبطاقات الوصف الوظيفي وسجل المؤهلات"
    ],
    commonPitfalls: [
      "خضوع تقييم أو مكافأة رئيس المراجعة للرئيس التنفيذي بدلاً من لجنة المراجعة.",
      "عدم تحديث الميثاق سنوياً لمواكبة التغيرات التنظيمية ومعايير IIA 2024.",
      "تكليف المراجعين بمهام تشغيلية (مثل مسك الدفاتر أو إعداد الإقرارات الضريبية) مما ينسف الاستقلالية."
    ],
    linkedPlatformPages: [
      { title: "ميثاق وتأسيس إدارة المراجعة", path: "/audit-charter", description: "نموذج الميثاق التفاعلي ومحاكي الصلاحيات والتبعية" },
      { title: "الحوكمة والسياسات المؤسسية", path: "/governance", description: "مصفوفة تفويض الصلاحيات ولائحة لجان المجلس" },
      { title: "اجتماعات وقمرة قيادة المجلس", path: "/board-meetings", description: "جدولة وتوثيق قرارات لجنة المراجعة ومجلس الإدارة" }
    ]
  },
  {
    id: 2,
    title: "حصر مجتمع المراجعة وتقييم المخاطر | Audit Universe & Risk Assessment",
    subtitle: "Audit Universe، تقييم المخاطر المتأصلة والمتبقية، وتصنيف الوحدات",
    icon: Compass,
    iiaStandardRef: "Domain 4: Managing the Internal Audit Function & Standard 9.1 - 9.2",
    iiaDomain: "المجال الرابع: إدارة وظيفة المراجعة الداخلية",
    executiveSummary: "حصر شامل لكافة مكونات المنشأة القابلة للمراجعة، وتطبيق منهجية تقييم المخاطر المؤسسية لتحديد الأولويات الرقابية وتوجيه الموارد المحدودة نحو أعلى المخاطر.",
    coreObjectives: [
      "بناء وتحديث مجتمع المراجعة الشامل (Audit Universe) بكل الشركات التابعة والقطاعات والأنظمة.",
      "تطبيق نموذج تقييم المخاطر (الاحتمالية × الأثر) للمخاطر المتأصلة (Inherent) والمتبقية (Residual).",
      "دمج معايير إطار COSO ERM والمخاطر السيبرانية والمالية والتشغيلية والسمعة.",
      "تصنيف دورة المراجعة للوحدات (عالية المخاطر سنوياً، متوسطة كل سنتين، منخفضة كل 3 سنوات)."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "حصر وتقسيم مجتمع المراجعة (Audit Universe)",
        description: "تقسيم المنظمة إلى وحدات مراجعة (فروع، إدارات، دورات أعمال، مشاريع رأسمالية، نظم تقنية).",
        bestPracticeTip: "تأكد من عدم إسقاط الشركات التابعة، أو الخدمات الخارجية المسندة لطرف ثالث (Outsourced Services).",
        deliverable: "سجل مجتمع المراجعة الشامل المحدث (Audit Universe Inventory)"
      },
      {
        stepNumber: 2,
        title: "تحديد وتصنيف المخاطر المترتبة",
        description: "تقييم المخاطر عبر 5 أبعاد: الأثر المالي، الأثر النظامي/الامتثال، الأثر التشغيلي، السمعة المؤسسية، والأمن السيبراني.",
        bestPracticeTip: "احرص على إجراء مقابلات دورية مع الإدارة التنفيذية وقراءة تقارير المراجع الخارجي وهيئة السوق.",
        deliverable: "مصفوفة معايير قياس الأثر والاحتمالية (Risk Scoring Criteria)"
      },
      {
        stepNumber: 3,
        title: "حساب الخطر المتأصل وتقييم فاعلية الضوابط",
        description: "حساب الخطر المتبقي: (الخطر المتأصل - كفاءة الضوابط الرقابية الحالية) لتحديد الأولوية الفعلية للتدقيق.",
        bestPracticeTip: "لا تفترض أن الضوابط تعمل بكفاءة لمجرد وجود سياسة مكتوبة دون اختبار فحص أولي.",
        deliverable: "خريطة المخاطر الحرجة لكون المراجعة (Heatmap Register)"
      }
    ],
    keyDeliverables: [
      "سجل مجتمع المراجعة الشامل (Audit Universe Database)",
      "مصفوفة تقييم وتحليل المخاطر المتبقية (Residual Risk Matrix)",
      "الخريطة الحرارية للمخاطر المؤسسية (Audit Risk Heatmap)",
      "قائمة أولويات الوحدات الخاضعة للتدقيق في الدورة القادمة"
    ],
    commonPitfalls: [
      "الاعتماد على خطط مراجعة تقليدية مكررة دون تحديث تقييم المخاطر سنوياً.",
      "تجاهل مخاطر التحول الرقمي والذكاء الاصطناعي والأمن السيبراني في تقييم الكون.",
      "عدم إشراك لجنة المراجعة في مراجعة وتحدي منهجية تقييم المخاطر."
    ],
    linkedPlatformPages: [
      { title: "مجتمع المراجعة الشامل", path: "/audit-universe", description: "إدارة وحصر الكيانات والأنشطة القابلة للتدقيق" },
      { title: "سجل ومصفوفة المخاطر", path: "/risks", description: "تقييم الاحتمالية والأثر والخريطة الحرارية للمخاطر" },
      { title: "إطار الرقابة الداخلية COSO", path: "/coso", description: "المكونات الخمسة والمبادئ السبعة عشر للرقابة الداخلية" }
    ]
  },
  {
    id: 3,
    title: "التخطيط الاستراتيجي والسنوي وجدولة الموارد | Strategic & Annual Audit Planning",
    subtitle: "RBAAP، موازنة الساعات، توزيع الفريق، واعتماد لجنة المراجعة",
    icon: Milestone,
    iiaStandardRef: "Standard 9.3: Developing the Internal Audit Plan",
    iiaDomain: "المجال الرابع: إدارة وظيفة المراجعة الداخلية",
    executiveSummary: "تحويل مخرجات تقييم المخاطر إلى خطة مراجعة سنوية مرنة مبنية على المخاطر (RBAAP) ومحددة بالأهداف والموارد المتاحة، ورفعها للجنة المراجعة للاعتماد الرسمي.",
    coreObjectives: [
      "إعداد الخطة السنوية المبنية على المخاطر (Risk-Based Annual Audit Plan - RBAAP).",
      "حساب الموازنة التقديرية للساعات المتاحة للفريق (Direct vs Indirect Audit Hours).",
      "تخصيص المراجعين ذوي الخبرات المناسبة لكل مهمة مراجعة متخصصة.",
      "رفع الخطة مشفوعة بمذكرة التبرير والاحتياجات للجنة المراجعة ومجلس الإدارة للاعتماد."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "حساب الطاقة الاستيعابية وساعات العمل المتاحة (Capacity Plan)",
        description: "حساب الساعات الإنتاجية الصافية لكل مراجع بعد خصم الإجازات، التدريب المهني، والمهام الإدارية (معيار 1500-1600 ساعة مباشرة/سنة).",
        bestPracticeTip: "احتفظ بهامش طوارئ قدره 10-15% من الساعات للمهام الاستشارية الخاصة وتحقيقات الاحتيال الطارئة.",
        deliverable: "جدول موازنة الساعات والموارد البشرية (Resource Allocation Schedule)"
      },
      {
        stepNumber: 2,
        title: "صياغة وتوزيع مهام الخطة السنوية عبر الأرباع الأربعة",
        description: "تحديد نطاق كل مهمة، الفترة الزمنية المقدرة، أسماء فريق العمل، والأهداف الرقابية المتوقعة.",
        bestPracticeTip: "راعِ المواسم التشغيلية؛ لا تجدول تدقيق المخزون في ذروة المبيعات السنوية إن لم تكن هناك ضرورة رقابية.",
        deliverable: "جدول مهام خطة المراجعة السنوية الموزع ربع سنوياً"
      },
      {
        stepNumber: 3,
        title: "العرض والاعتماد من لجنة المراجعة",
        description: "تقديم عرض تفصيلي يوضح كيفية مواءمة الخطة مع أولويات الشركة واستراتيجيتها ورؤية 2030 وسجل المخاطر.",
        bestPracticeTip: "اشرح بوضوح أي قيود في الموارد تحول دون تغطية مخاطر معينة ليتحمل المجلس مسؤولية القرار.",
        deliverable: "محضر وقرار اعتماد خطة المراجعة السنوية من لجنة المراجعة"
      }
    ],
    keyDeliverables: [
      "وثيقة خطة المراجعة السنوية المبنية على المخاطر (RBAAP Document)",
      "موازنة الساعات والموارد والتكاليف التقديرية للخطة",
      "مصفوفة التغطية الرقابية السنوية ومتعددة السنوات",
      "مذكرة العرض وقرار الاعتماد الموقع من رئيس لجنة المراجعة"
    ],
    commonPitfalls: [
      "وضع خطة جامدة غير قابلة للتعديل عند حدوث مستجدات أو أزمات تشغيلية.",
      "المبالغة في تقدير ساعات المراجعين وإهمال أوقات التدريب والتطوير المهني.",
      "عدم توثيق مبررات استبعاد بعض الأنشطة عالية المخاطر عند نقص الموارد."
    ],
    linkedPlatformPages: [
      { title: "الخطة السنوية للمراجعة", path: "/audit-plan", description: "بناء وجدولة المهام والموازنات التقديرية للخطة" },
      { title: "إدارة المهام والجدولة", path: "/tasks", description: "متابعة التنفيذ وساعات العمل الفعلية للفرق" },
      { title: "تقييم ومؤشرات الأداء KPI", path: "/kpi", description: "قياس نسبة إنجاز الخطة وكفاءة إدارة الموارد" }
    ]
  },
  {
    id: 4,
    title: "التخطيط الميداني للمهمة وبرنامج الفحص | Field Engagement Planning & Audit Program (RCM)",
    subtitle: "إشعار البدء، الاجتماع الافتتاحي، فحص المسار، وتصميم مصفوفة الضوابط",
    icon: SlidersHorizontal,
    iiaStandardRef: "Standard 10.1 - 10.4: Engagement Planning & Risk Control Matrix",
    iiaDomain: "المجال الخامس: تنفيذ خدمات المراجعة الداخلية",
    executiveSummary: "التحضير الدقيق للمهمة الرقابية الفردية عبر فهم العملية الخاضعة للفحص، تحديد أهداف ونطاق المراجعة، وبناء مصفوفة المخاطر والضوابط (RCM) لتوجيه الفحص الميداني.",
    coreObjectives: [
      "إصدار إشعار بدء المهمة (Engagement Memo) وتحديد النطاق والجدول الزمني.",
      "عقد الاجتماع الافتتاحي (Opening Meeting) مع الإدارة المعنية لبناء الشراكة المهنية.",
      "فحص وتتبع مسار العمليات (Process Walkthrough) وتحديد نقاط الرقابة الرئيسية.",
      "تصميم مصفوفة المخاطر والضوابط (Risk & Control Matrix - RCM) وبرنامج الفحص المفصل."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "إشعار البدء والدراسة المسبقة للأنظمة والوثائق",
        description: "إرسال خطاب رسمي يتضمن أهداف المهمة، أعضاء الفريق، والوثائق والتقارير المطلوبة مسبقاً.",
        bestPracticeTip: "راجع نتائج تقارير التدقيق السابقة وتقارير المراجع الخارجي وسجل المخاطر قبل اللقاء.",
        deliverable: "إشعار بدء مهمة المراجعة (Engagement Notification Memo)"
      },
      {
        stepNumber: 2,
        title: "الاجتماع الافتتاحي وتتبع مسار العمليات (Walkthrough)",
        description: "الاجتماع بمسؤولي الإدارة لمناقشة الأهداف واختيار عينة تجريبية واحدة لتتبع مسار المعاملة من البداية للنهاية.",
        bestPracticeTip: "لا تكتفِ بالاستماع لما يجب أن يحدث؛ اطلب رؤية الشاشات الفعلية والسجلات الحية للمعاملة التجريبية.",
        deliverable: "محضر الاجتماع الافتتاحي وخريطة مسار العمليات المحدثة"
      },
      {
        stepNumber: 3,
        title: "بناء مصفوفة المخاطر والضوابط (RCM) وبرنامج الفحص",
        description: "ربط كل خطر رقابي بالضابط المقابل (مانع أو كاشف) وتحديد إجراءات فحص التصميم والتشغيل وطريقة المعاينة.",
        bestPracticeTip: "حدد مسبقاً ما إذا كان الاختبار سيتم عبر التدقيق الشامل (100%) بأدوات تحليل البيانات أو العينات الإحصائية.",
        deliverable: "مصفوفة RCM وبرنامج العمل الميداني المعتمد (Audit Program)"
      }
    ],
    keyDeliverables: [
      "إشعار بدء المهمة الميدانية والمستندات المطلوبة مسبقاً",
      "محضر الاجتماع الافتتاحي وقائمة الحضور",
      "مصفوفة المخاطر والضوابط المفصلة (Detailed RCM)",
      "برنامج الفحص الميداني المعتمد الموزع على أعضاء الفريق"
    ],
    commonPitfalls: [
      "البدء في الفحص الميداني دون اعتماد مصفوفة RCM من مدير المراجعة.",
      "التعامل مع الاجتماع الافتتاحي كجلسة تحقيق بدلاً من كونه جلسة شراكة مهنية.",
      "توسيع نطاق المراجعة بشكل عشوائي دون موافقة مسبقة ومبرر رقابي موثق."
    ],
    linkedPlatformPages: [
      { title: "برامج الفحص ومصفوفات RCM", path: "/audit-programs", description: "بناء وتخصيص مصفوفات المخاطر والضوابط المعيارية" },
      { title: "سجل العمليات والإجراءات SOP", path: "/processes", description: "مخططات وتدفق مسارات العمليات التشغيلية" },
      { title: "التحليلات ومؤشرات الأداء", path: "/analytics", description: "استخراج المؤشرات وسحب البيانات الأولية للفحص" }
    ]
  },
  {
    id: 5,
    title: "التنفيذ الميداني وتوثيق أوراق العمل | Fieldwork Execution & Working Papers",
    subtitle: "المعاينة، اختبارات الفاعلية، الأدلة الثبوتية، وفهرسة أوراق العمل",
    icon: FileCheck,
    iiaStandardRef: "Standard 11.1 - 12.3: Performing Fieldwork & Documenting Information",
    iiaDomain: "المجال الخامس: تنفيذ خدمات المراجعة الداخلية",
    executiveSummary: "جوهر العمل الرقابي الميداني؛ تطبيق إجراءات الفحص على العينات، جمع الأدلة الكافية والموثوقة، وتوثيق أوراق العمل بدقة تتيح لمدقق محايد الوصول لنفس النتائج.",
    coreObjectives: [
      "تنفيذ اختبارات فاعلية التصميم والتشغيل للضوابط الرقابية (Test of Design & Operating Effectiveness).",
      "تطبيق تقنيات المعاينة المهنية (Sampling) وتحليل البيانات الضخمة (Audit Data Analytics).",
      "جمع الأدلة الثبوتية الكافية والموثوقة والمقنعة (Sufficient, Reliable, and Relevant Evidence).",
      "توثيق أوراق العمل الميدانية وفهرستها ومراجعتها واعتمادها إلكترونياً."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "سحب العينات وإجراء الاختبارات الميدانية",
        description: "تطبيق المعاينة الإحصائية أو الاستفهامية وفحص المستندات، المطابقات، الصلاحيات، والتأكيدات الميدانية.",
        bestPracticeTip: "استخدم أدوات CAATs وتحليل البيانات لفحص 100% من العمليات ذات القيمة العالية أو غير المعتادة.",
        deliverable: "سجلات اختبارات العينات الميدانية (Testing Worksheets)"
      },
      {
        stepNumber: 2,
        title: "توثيق الأدلة الثبوتية والمطابقات",
        description: "إرفاق لقطات الشاشات، الفواتير، العقود، كشوف الحسابات المصرفية، وشهادات الأطراف المستقلة في أوراق العمل.",
        bestPracticeTip: "يجب أن تكون ورقة العمل متحدثة بذاتها (Self-Explanatory) ومفهرسة بروابط مرجعية واضحة.",
        deliverable: "ملف أوراق العمل الميدانية الموثقة والمفهرسة"
      },
      {
        stepNumber: 3,
        title: "المراجعة الإشرافية والاعتماد (Supervisory Review)",
        description: "مراجعة مدير المراجعة لأوراق العمل، وتوجيه استفسارات المراجعة (Review Notes)، والتأكد من كفاية الأدلة.",
        bestPracticeTip: "لا يجوز رفع أي ملاحظة في التقرير ما لم تكن مدعومة بدليل ملموس معتمد في ورقة العمل.",
        deliverable: "اعتماد أوراق العمل وتصفية كافة ملاحظات الإشراف (Sign-off)"
      }
    ],
    keyDeliverables: [
      "أوراق العمل الميدانية المفهرسة والمرقمة إلكترونياً",
      "سجل العينات المفحوصة ونتائج اختبارات الضوابط",
      "حزمة الأدلة الثبوتية المرفقة المؤيدة للنتائج",
      "سجل استفسارات ومراجعات مدير المهمة (Review Notes)"
    ],
    commonPitfalls: [
      "الاعتماد على إفادات شفهية دون الحصول على أدلة وثائقية أو نظامية مؤيدة.",
      "فقدان التسلسل المرجعي بين نتائج الفحص والملاحظات المرفوعة في المسودة.",
      "تأخر المراجعة الإشرافية حتى نهاية المهمة بدلاً من إجرائها بشكل يومي ومستمر."
    ],
    linkedPlatformPages: [
      { title: "أوراق العمل الميدانية", path: "/workpapers", description: "تحرير وتوثيق أوراق العمل واعتمادها إلكترونياً" },
      { title: "إدارة الأدلة والوثائق", path: "/evidence", description: "مستودع الأدلة الرقمية والأختام والتوثيق" },
      { title: "التحليل المالي والبيانات", path: "/financial-analysis", description: "مطابقة القيود المحاسبية وكشوفات البنوك والتحليلات" }
    ]
  },
  {
    id: 6,
    title: "صياغة الملاحظات والتقرير ومتابعة الإغلاق | Findings (5 C's), Reporting & Action Tracking",
    subtitle: "الملاحظات الخماسية، الاجتماع الختامي، التقرير المتوازن، وخطة العمل التصحيحية",
    icon: FileText,
    iiaStandardRef: "Standard 13.1 - 15.1: Communicating Results & Monitoring Progress",
    iiaDomain: "المجال الخامس: تنفيذ خدمات المراجعة الداخلية",
    executiveSummary: "صياغة نتائج المراجعة وفق معيار العناصر الخمسة الذهبية (5 C's)، عقد الاجتماع الختامي للاتفاق على خطط العمل، إصدار التقرير النهائي للجنة المراجعة، ومتابعة تنفيذ التوصيات حتى الإغلاق التام.",
    coreObjectives: [
      "صياغة الملاحظات الرقابية بالمعايير الخمسة (Condition, Criteria, Cause, Consequence, Corrective Action).",
      "عقد الاجتماع الختامي (Exit Meeting) ومناقشة المسودة والاتفاق على خطط العمل والمسؤولين والتواريخ.",
      "إصدار التقرير النهائي التنفيذي المتوازن والموجز ورفعه للجنة المراجعة والرئيس التنفيذي.",
      "إدارة نظام متابعة الإغلاق (Follow-up Tracking) والتحقق من واقعية المعالجة قبل الإغلاق."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "صياغة الملاحظات بالمعايير الخمسة (5 C's)",
        description: "توثيق: الحالة (ما هو الوضع الحالي؟)، المعيار (ما الذي يجب أن يكون؟)، السبب (لماذا حدث؟)، الأثر (ما هي المخاطر؟)، والتوصية (كيف نعالجه جذرياً؟).",
        bestPracticeTip: "ركز على السبب الجذري (Root Cause)؛ معالجة الأعراض لا تمنع تكرار الخطأ.",
        deliverable: "مسودة سجل الملاحظات الرقابية (Findings Matrix)"
      },
      {
        stepNumber: 2,
        title: "عقد الاجتماع الختامي واستلام الردود المكتوبة",
        description: "مناقشة الملاحظات مع مسؤولي الإدارة المعنية بأسلوب مهني محايد، وتضمين ردودهم المكتوبة وخطة العمل التصحيحية.",
        bestPracticeTip: "أبرز الجوانب الإيجابية والإنجازات التي حققتها الإدارة الخاضعة للتدقيق في التقرير أيضاً.",
        deliverable: "محضر الاجتماع الختامي والردود الرسمية المعتمدة"
      },
      {
        stepNumber: 3,
        title: "إصدار التقرير النهائي ومتابعة الإغلاق",
        description: "رفع التقرير النهائي للجنة المراجعة، وإدراج خطط العمل في نظام التتبع، والتحقق الدوري من أدلة الإغلاق.",
        bestPracticeTip: "لا تغلق أي ملاحظة بناءً على مجرد إفادة بريدية؛ اطلب فحص دليل التطبيق الميداني الفعلي.",
        deliverable: "تقرير المراجعة النهائي المعتمد وسجل التتبع المحدث"
      }
    ],
    keyDeliverables: [
      "مسودة التقرير والملاحظات بصيغة العناصر الخمسة (5 C's)",
      "محضر الاجتماع الختامي وردود الإدارة التنفيذية",
      "تقرير المراجعة الداخلية النهائي التنفيذي",
      "سجل متابعة خطط العمل التصحيحية (CAP Follow-up Tracker)"
    ],
    commonPitfalls: [
      "استخدام لهجة اتهامية حادة بدلاً من لغة التقييم المؤسسي المحايد.",
      "قبول ردود عامة من الإدارة دون تحديد مسؤول محدد بالاسم وتاريخ إنجاز ملزم.",
      "إغلاق الملاحظات الحرجة دون فحص أدلة الإغلاق والتأكد من فاعليتها على أرض الواقع."
    ],
    linkedPlatformPages: [
      { title: "سجل الملاحظات (5 C's)", path: "/findings", description: "صياغة الملاحظات بالأركان الخمسة وتحديد درجات الخطر" },
      { title: "خطة العمل التصحيحية CAP", path: "/action-plans", description: "متابعة تنفيذ التوصيات وتوثيق أدلة الإغلاق" },
      { title: "التقارير التنفيذية ومجلس الإدارة", path: "/board-reporting", description: "قوالب التقارير ربع السنوية المرفوعة للجنة المراجعة" }
    ]
  },
  {
    id: 7,
    title: "برنامج تأكيد وتحسين الجودة والتقييم المستمر | Quality Assurance & Improvement Program (QAIP)",
    subtitle: "التقييمات الدورية والسنوية، الفحص الخارجي المستقل، والتحسين المستمر",
    icon: ShieldCheck,
    iiaStandardRef: "Domain 4: Quality Assurance and Improvement Program & Standard 8.3 - 8.4",
    iiaDomain: "المجال الرابع: إدارة وظيفة المراجعة الداخلية",
    executiveSummary: "الإطار النظامي المستمر لضمان التزام إدارة المراجعة الداخلية بالمعايير العالمية وميثاق الأخلاقيات، وقياس كفاءتها التشغيلية، والخضوع للتقييم الخارجي المستقل كل 5 سنوات.",
    coreObjectives: [
      "تطبيق التقييمات الداخلية المستمرة (Ongoing Monitoring) لجودة كافة أوراق العمل والتقارير.",
      "تنفيذ التقييمات الدورية السنوية (Periodic Self-Assessments) ومراجعة عينات الملفات المقفلة.",
      "الاستعداد والخضوع للتقييم الخارجي المستقل لجودة المراجعة (External Quality Assessment - EQA) كل 5 سنوات.",
      "رفع التقرير السنوي لبرنامج الجودة للجنة المراجعة ومتابعة تنفيذ خطة التحسين المستمر (CIP)."
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: "الرقابة المستمرة أثناء تنفيذ المهام (Ongoing Monitoring)",
        description: "فحص الامتثال لدليل المراجعة، استخدام قوائم التحقق، واستبيانات رضا العملاء المرسلة للإدارات الخاضعة للتدقيق.",
        bestPracticeTip: "أرسل استبيان رضا الإدارة فور صدور التقرير النهائي لقياس المهنية والقيمة المضافة وموضوعية الفريق.",
        deliverable: "نتائج استبيانات الرضا والتقييم الميداني المستمر"
      },
      {
        stepNumber: 2,
        title: "التقييم الدوري السنوي الداخلي (Periodic Self-Assessment)",
        description: "مراجعة عينة من الملفات المقفلة بعد مرور فترة زمنية (Cold Review)، ومطابقة الأداء مع معايير IIA 2024 ومؤشرات KPI.",
        bestPracticeTip: "كلف مراجعاً لم يشارك في المهمة بفحص ملفها لضمان حيادية التقييم الداخلي للجودة.",
        deliverable: "تقرير التقييم الذاتي السنوي الشامل وخطة التحسين (CIP)"
      },
      {
        stepNumber: 3,
        title: "التقييم الخارجي المستقل (External Quality Assessment - EQA)",
        description: "التعاقد مع بيت خبرة مستقل ومرخص كل 5 سنوات لإجراء فحص شامل وإصدار رأي مهني حول مدى مطابقة الإدارة للمعايير.",
        bestPracticeTip: "الحصول على تصنيف 'مطابق للمعايير الدولية' يعزز ثقة مجلس الإدارة وهيئة السوق المالية والمستثمرين.",
        deliverable: "تقرير الفحص الخارجي المستقل وشهادة المطابقة الدولية (EQA Report)"
      }
    ],
    keyDeliverables: [
      "دليل برنامج تأكيد وتحسين الجودة المعتمد (QAIP Manual)",
      "تقارير التقييم الذاتي الداخلي السنوي وخطة التحسين (CIP)",
      "سجل استبيانات قياس رضا الإدارات الخاضعة للتدقيق",
      "تقرير التقييم الخارجي المستقل (EQA) وشهادة المطابقة الدولية"
    ],
    commonPitfalls: [
      "إهمال إجراء الفحص الخارجي المستقل وتجاوز المهلة النظامية (5 سنوات) مما يفقد الإدارة ترخيص الامتثال.",
      "التعامل مع برنامج الجودة كإجراء شكلي بدلاً من كونه أداة لتطوير كفاءات الفريق وتحديث الأدلة.",
      "عدم عرض نتائج برنامج الجودة وخطة التحسين المستمر على لجنة المراجعة السنوية."
    ],
    linkedPlatformPages: [
      { title: "لوحة توكيد الجودة QAIP الشاملة", path: "/quality-dashboard", description: "أبعاد الجودة التسعة وخطة التحسين المستمر CIP" },
      { title: "سجل الامتثال التنظيمي والمطابقة", path: "/compliance", description: "التحقق من الالتزام بالمعايير العالمية وأطر الحوكمة الرقابية وأيزو 19011" },
      { title: "الشهادات والاعتمادات المهنية", path: "/academy", description: "تطوير كفاءات الفريق والتدريب المهني المستمر CPE" }
    ]
  }
];

export interface TraineeStepAxis {
  number: number;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  deliverable: string;
}

export interface TraineeRoadmapTheme {
  name: string;
  activeClass: string;
  inactiveClass: string;
  iconBgActive: string;
  iconBgInactive: string;
  pillBg: string;
  accentText: string;
}

export interface TraineeRoadmapStep {
  stepNumber: number;
  tabKey: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: React.ElementType;
  badge: string;
  targetOutcome: string;
  colorName: string;
  theme: TraineeRoadmapTheme;
  specializedAxes: TraineeStepAxis[];
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  imageDetails: string;
}

export const TRAINEE_STEPS_ROADMAP: TraineeRoadmapStep[] = [
  {
    stepNumber: 1,
    tabKey: "start_journey",
    title: "المحطة 1: التأسيس المعرفي وبناء العقلية المهنية | Foundational Knowledge & Mindset",
    shortTitle: "1. التأسيس المعرفي وبناء العقلية | Foundation & Mindset",
    colorName: "الزمردي التأسيسي",
    theme: {
      name: "الزمردي التأسيسي",
      activeClass: "bg-primary text-primary-foreground border-primary shadow-md ring-2 ring-primary/40 font-black",
      inactiveClass: "border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/50",
      iconBgActive: "bg-primary-foreground/20 text-primary-foreground",
      iconBgInactive: "bg-primary/20 text-primary",
      pillBg: "bg-primary/20 text-primary",
      accentText: "text-primary"
    },
    tagline: ENABLE_CERTIFICATE_FEATURE
      ? "الهدف: تأسيس عقلية المراجع والتأسيس المعرفي.. المراجعة وصناعة القيمة، الفروق الجوهرية، حماية الأصول، الشراكة مع GRC، ونماذج وقوالب العمل المهنية المعتمدة وشهادة الإتقان."
      : "الهدف: تأسيس عقلية المراجع والتأسيس المعرفي.. المراجعة وصناعة القيمة، الفروق الجوهرية، حماية الأصول، الشراكة مع GRC، ونماذج وقوالب العمل المهنية المعتمدة.",
    icon: Rocket,
    badge: ENABLE_CERTIFICATE_FEATURE
      ? "التأسيس المعرفي • عقلية المراجع • صناعة القيمة • نماذج العمل المعتمدة • شهادة الإتقان 🎓"
      : "التأسيس المعرفي • عقلية المراجع • صناعة القيمة • نماذج العمل المعتمدة 🎓",
    targetOutcome: "تأسيس عقلية المراجع وصناعة القيمة، التمييز الدقيق بين المراجعة والرقابة والتفتيش، استيعاب خدمات التأكيد والاستشارات، والشراكة مع الحوكمة وإدارة المخاطر.",
    imageUrl: "/images/audit-map/step-1-start.webp",
    imageAlt: "محطة التأسيس وبناء العقلية المهنية: المراجعة وصناعة القيمة",
    imageCaption: "قمرة التأسيس وبناء العقلية المهنية: عقلية المراجع، صناعة القيمة، وثلاثية الحوكمة والمخاطر",
    imageDetails: "بيئة الانطلاق التأسيسية التي تبني العقلية المهنية للمراجع الداخلي كشريك استراتيجي ومستشار موثوق يصنع القيمة ويحمي الأصول ويميز بوضوح بين المراجعة والرقابة والتفتيش.",
    specializedAxes: [
      {
        number: 1,
        title: "مفهوم المراجعة الداخلية وتطور المهنة وصناعة القيمة | Concept & Evolution of Internal Audit",
        subtitle: "التحول من التدقيق الحسابي التاريخي إلى شريك الأعمال الاستراتيجي ومستشار الثقة وصانع القيمة",
        icon: ShieldCheck,
        deliverable: "مصفوفة العقلية المهنية وميثاق صناعة القيمة للمنشأة"
      },
      {
        number: 2,
        title: "الفروق الجوهرية (المراجعة والرقابة والتفتيش) | Core Differences: Internal/External Audit, Control & Inspection",
        subtitle: "التمييز الحاسم بين المراجعة الداخلية والخارجية، والفرق بين الرقابة الذاتية والتفتيش التحقيقي",
        icon: Award,
        deliverable: "جدول المقارنة المعياري وحدود الصلاحيات والمسؤوليات"
      },
      {
        number: 3,
        title: "حماية الأصول وتحسين الأداء وثنائية التأكيد والاستشارات",
        subtitle: "حماية الأصول المادية والرقمية والسمعة، وتقديم خدمات التأكيد المستقل والاستشارات الاستراتيجية",
        icon: Layers,
        deliverable: "دليل حماية الأصول وإطار خدمات التأكيد والاستشارات"
      },
      {
        number: 4,
        title: "العلاقة التكاملية بين المراجعة الداخلية والحوكمة وإدارة المخاطر (GRC)",
        subtitle: "تموضع المراجعة في الخط الثالث المستقل ودورها في تقييم نضج الحوكمة وفاعلية إدارة المخاطر",
        icon: Target,
        deliverable: "خريطة مواءمة ثلاثية الحوكمة والمخاطر والرقابة (GRC Synergy)"
      }
    ]
  },
  {
    stepNumber: 2,
    tabKey: "professional_knowledge",
    title: "المحطة 2: عقلية المراجع الداخلي والشك المهني | Auditor Mindset & Professional Skepticism",
    shortTitle: "2. عقلية المراجع والشك المهني | Auditor Mindset & Professional Skepticism",
    colorName: "البنفسجي المعرفي",
    theme: {
      name: "البنفسجي المعرفي",
      activeClass: "bg-primary text-primary-foreground border-primary shadow-md ring-2 ring-primary/40 font-black",
      inactiveClass: "border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/50",
      iconBgActive: "bg-primary-foreground/20 text-primary-foreground",
      iconBgInactive: "bg-primary/20 text-primary",
      pillBg: "bg-primary/20 text-primary",
      accentText: "text-primary"
    },
    tagline: "كيف يفكر المراجع الداخلي؟ التفكير التحليلي والنقدي، الشك المهني وعدم افتراض صحة المعلومات، الموضوعية والاستقلالية، النزاهة والسرية، العناية المهنية الواجبة، تجنب التحيز، ومهارات طرح الأسئلة والتحقق.",
    icon: BrainCircuit,
    badge: "عقلية المراجع • الشك المهني • التفكير النقدي • النزاهة والموضوعية • المستوى المتقدم ⚡",
    targetOutcome: "بناء التفكير النقدي والتحليلي للمراجع، ممارسة الشك المهني الذكي، صيانة النزاهة والموضوعية والاستقلالية، وتجنب التحيز وإتقان مهارات طرح الأسئلة وتثليث الأدلة.",
    imageUrl: "/images/audit-map/step-2-knowledge.webp",
    imageAlt: "عقلية المراجع الداخلي والشك المهني: التفكير النقدي، النزاهة، ومهارات التحقق",
    imageCaption: "قمرة عقلية المراجع والشك المهني: كيف يفكر المراجع؟ التفكير النقدي، وتثليث الأدلة والتحقق",
    imageDetails: "بيئة بناء العقلية المهنية للمراجع الداخلي؛ التفكير النقدي والتحليلي، الشك المهني الموضوعي، صيانة النزاهة والسرية، وتجنب الفخاخ العقلية والانطباعات الشخصية.",
    specializedAxes: [
      {
        number: 1,
        title: "كيف يفكر المراجع والتفكير التحليلي والنقدي | Auditor Mindset, Analytical & Critical Thinking",
        subtitle: "تفكيك العمليات المعقدة، تحليل الأسباب الجذرية (Root Cause)، والربط المنطقي بين الأنشطة والمخاطر",
        icon: BrainCircuit,
        deliverable: "دليل التفكير التحليلي والنقدي ونموذج تحليل الأسباب الجذرية"
      },
      {
        number: 2,
        title: "الشك المهني والتحقق المستمر | Professional Skepticism (Trust, but Verify)",
        subtitle: "تقييم مصداقية الأدلة، عدم الاكتفاء بالإفادات الشفهية، وتثليث القرائن المستقلة",
        icon: ShieldCheck,
        deliverable: "مصفوفة ممارسة الشك المهني وبروتوكول تثليث الأدلة"
      },
      {
        number: 3,
        title: "الموضوعية والاستقلالية والنزاهة والسرية والعناية الواجبة",
        subtitle: "المبادئ الأخلاقية الصارمة لمعايير GIAS 2024 وحماية السمعة والمصداقية المهنية",
        icon: Scale,
        deliverable: "إقرار الالتزام بالسلوك المهني وميثاق حماية النزاهة والسرية"
      },
      {
        number: 4,
        title: "تجنب التحيز ومهارات طرح الأسئلة والتحقق من المعلومات",
        subtitle: "التحرر من فخاخ الانطباعات الأولية وفن الاستجواب الرقابي الودود والأسئلة الاستكشافية",
        icon: Target,
        deliverable: "دليل تجنب الفخاخ الإدراكية وقائمة الأسئلة الرقابية الفعالة"
      }
    ]
  },
  {
    stepNumber: 3,
    tabKey: "standards_map",
    title: "المحطة 3: الحوكمة وإدارة المخاطر والرقابة الداخلية | Governance, Risk Management & Internal Control (GRC)",
    shortTitle: "3. الحوكمة وإدارة المخاطر والرقابة | Governance, Risk & Internal Control (GRC)",
    colorName: "الأزرق المعياري",
    theme: {
      name: "الأزرق المعياري",
      activeClass: "bg-info text-info-foreground border-info shadow-md ring-2 ring-info/40 font-black",
      inactiveClass: "border-info/30 bg-info/5 text-info hover:bg-info/10 hover:border-info/50",
      iconBgActive: "bg-info-foreground/20 text-info-foreground",
      iconBgInactive: "bg-info/20 text-info",
      pillBg: "bg-info/20 text-info",
      accentText: "text-info"
    },
    tagline: "مفهوم الحوكمة وأدوار المجلس والإدارة التنفيذية، خطوط الدفاع وتوزيع المسؤوليات، تصنيف المخاطر وشهية المخاطر، الرقابة الداخلية وإطار COSO، الضوابط الوقائية والكاشفة، والفرق بين كفاية التصميم وفاعلية التشغيل.",
    icon: Building2,
    badge: "الحوكمة المؤسسية • خطوط الدفاع • مكعب COSO • هندسة الضوابط • المستوى المتقدم ⚡",
    targetOutcome: "استيعاب أدوار الحوكمة وفصل السلطات، نموذج الخطوط الثلاثة، قياس المخاطر وشهية المخاطر، تشخيص مكونات مكعب COSO، والتمييز الدقيق بين كفاية تصميم الرقابة وفاعلية تشغيلها الميداني.",
    imageUrl: "/images/audit-map/step-3-charter.webp",
    imageAlt: "الحوكمة وإدارة المخاطر والرقابة الداخلية: مكعب COSO ونموذج الخطوط الثلاثة",
    imageCaption: "قمرة الحوكمة وإدارة المخاطر والرقابة: خطوط الدفاع، مكونات COSO، وهندسة الضوابط",
    imageDetails: "بيئة تشريح منظومة الحوكمة وإدارة المخاطر والرقابة الداخلية (GRC)؛ أدوار مجلس الإدارة والإدارة التنفيذية، نموذج خطوط الدفاع، أطر COSO، والتمييز بين كفاية التصميم وفاعلية التشغيل.",
    specializedAxes: [
      {
        number: 1,
        title: "مفهوم الحوكمة وأدوار المجلس والإدارة | Governance Concept & Board/Management Roles",
        subtitle: "توجه القيادة العليا (Tone at the Top)، فصل السلطات والمسؤوليات، ونموذج الخطوط الثلاثة لتوزيع الأدوار الرقابية",
        icon: Building2,
        deliverable: "مصفوفة حوكمة الأدوار وتوزيع مسؤوليات نموذج الخطوط الثلاثة"
      },
      {
        number: 2,
        title: "مفهوم المخاطر وتصنيفاتها وشهية المخاطر | Risk Taxonomy & Risk Appetite",
        subtitle: "المخاطر الاستراتيجية والتشغيلية والمالية والامتثال، ومعادلة شهية المخاطر (Risk Appetite)",
        icon: ShieldAlert,
        deliverable: "سجل تصنيف المخاطر وبيان شهية وتحمل المخاطر المعتمد"
      },
      {
        number: 3,
        title: "مفهوم الرقابة الداخلية وأهدافها ومكونات إطار COSO",
        subtitle: "المكونات الخمسة لمكعب COSO والمبادئ الـ 17 للرقابة لتحقيق الأهداف وحماية الأصول",
        icon: Layers,
        deliverable: "خريطة مواءمة مكونات مكعب COSO ومصفوفة الأهداف الرقابية"
      },
      {
        number: 4,
        title: "أنواع الضوابط (وقائية، كاشفة، تصحيحية) والتصميم مقابل التشغيل",
        subtitle: "هندسة الضوابط الرقابية، وفحص كفاية التصميم (Design) واختبار فاعلية التشغيل (Operating Effectiveness)",
        icon: SlidersHorizontal,
        deliverable: "مصفوفة اختبار الضوابط وتقييم كفاية التصميم وفاعلية التشغيل"
      }
    ]
  },
  {
    stepNumber: 4,
    tabKey: "process_flow",
    title: "المرحلة 4: فهم العمليات ورسم تدفق العمل وتشغيل الإدارات الـ 16 | Process Understanding, 16 Depts & SOD",
    shortTitle: "4. فهم العمليات وتشغيل الإدارات | Process Flow, 16 Depts & SOD",
    colorName: "الزمردي التخطيطي",
    theme: {
      name: "الزمردي التخطيطي",
      activeClass: "bg-success text-success-foreground border-success shadow-md ring-2 ring-success/40 font-black",
      inactiveClass: "border-success/30 bg-success/5 text-success hover:bg-success/10 hover:border-success/50",
      iconBgActive: "bg-success-foreground/20 text-success-foreground",
      iconBgInactive: "bg-success/20 text-success",
      pillBg: "bg-success/20 text-success",
      accentText: "text-success"
    },
    tagline: "فهم الهيكل التنظيمي، دورات العمل الشاملة للـ 16 إدارة، رسم خرائط العمليات (BPMN)، مصفوفة الفصل بين المهام (SOD)، وبنك الثغرات ومكافحة الاحتيال",
    icon: Workflow,
    badge: "الهيكل التنظيمي • تشغيل الـ 16 إدارة • خرائط BPMN • مصفوفة SOD • بنك الثغرات • المستوى المتقدم ⚡",
    targetOutcome: "إتقان تشريح المؤسسة، فهم الدورات التشغيلية للـ 16 إدارة، رسم خرائط العمليات (Flowcharts)، تطبيق مصفوفة الفصل بين المهام (SOD)، استكشاف بنك الـ 60 ثغرة تشغيلية، وتتبع مؤشرات الاحتيال الميداني.",
    imageUrl: "/images/audit-map/step-4-processes.webp",
    imageAlt: "فهم العمليات ورسم تدفق العمل وتشغيل الـ 16 إدارة مؤسسية ومصفوفة SOD",
    imageCaption: "تشريح دورات الأعمال للـ 16 إدارة، خرائط التدفق (BPMN Swimlanes)، مصفوفة الفصل بين المهام (SOD)، واختبارات السير الميداني (Walkthroughs)",
    imageDetails: "فريق المراجعة يرسم خرائط تدفق العمليات (Swimlane Process Maps)، يحلل المدخلات والمخرجات وبوابات القرار، يفحص تعارض الصلاحيات (SOD) عبر الـ 16 إدارة تنفيذية، ويكتشف الثغرات ومؤشرات الاحتيال.",
    specializedAxes: [
      {
        number: 1,
        title: "فهم الهيكل التنظيمي ودورات العمل الشاملة للـ 16 إدارة | Organizational Structure & 16 Departments Cycles",
        subtitle: "تحليل الهياكل الرأسية والأفقية وربط سلاسل العمليات (P2P, O2C, H2R, R2R, IT, Inventory, QHSE...)",
        icon: Building2,
        deliverable: "وثيقة تحليل الهيكل التنظيمي وسلاسل العمليات للـ 16 إدارة"
      },
      {
        number: 2,
        title: "تحديد المدخلات والمخرجات ونقاط القرار وبوابات تفويض الصلاحيات (SIPOC & DOA)",
        subtitle: "إطار SIPOC المعياري، بوابات الاعتماد الحرجة، ومصفوفة تفويض الصلاحيات المالية والإدارية (DOA)",
        icon: Target,
        deliverable: "مصفوفة مدخلات ومخرجات العمليات وبوابات القرار"
      },
      {
        number: 3,
        title: "رسم خرائط العمليات وتدفق المستندات (BPMN / ANSI Symbols & Swimlanes)",
        subtitle: "الرموز المعيارية، مسارات السباحة الوظيفية (Swimlanes)، ومسار المراجعة والتوثيق الرقابي (Audit Trail)",
        icon: Workflow,
        deliverable: "خرائط تدفق العمليات والمستندات المعتمدة"
      },
      {
        number: 4,
        title: "الفحص التتبعي (Walkthrough)، مصفوفة الفصل بين المهام (SOD)، وبنك الثغرات ومكافحة الاحتيال",
        subtitle: "منهجية الفحص التتبعي الميداني، حصر تضارب الصلاحيات الأربعة، بنك الـ 60 ثغرة، وسيناريوهات كشف الاحتيال",
        icon: ShieldAlert,
        deliverable: "دليل المقابلات الميدانية ومصفوفة SOD وسجل الثغرات التشغيلية"
      }
    ]
  },
  {
    stepNumber: 5,
    tabKey: "controls_testing",
    title: "المرحلة 5: فحص وتقييم أنظمة الرقابة الداخلية | Internal Control Evaluation & RCM (COSO)",
    shortTitle: "5. فحص الرقابة الداخلية | Internal Control Evaluation (COSO)",
    colorName: "الأزرق الميداني",
    theme: {
      name: "الأزرق الميداني",
      activeClass: "bg-info text-info-foreground border-info shadow-md ring-2 ring-info/40 font-black",
      inactiveClass: "border-info/30 bg-info/5 text-info hover:bg-info/10 hover:border-info/50",
      iconBgActive: "bg-info-foreground/20 text-info-foreground",
      iconBgInactive: "bg-info/20 text-info",
      pillBg: "bg-info/20 text-info",
      accentText: "text-info"
    },
    tagline: "تقييم التصميم، اختبار الكفاية، فاعلية التطبيق، الفصل بين المهام، فحص الصلاحيات، الضوابط اليدوية والآلية، واكتشاف الثغرات وبناء مصفوفة RCM",
    icon: ShieldCheck,
    badge: "تقييم التصميم • فاعلية التشغيل • فصل المهام SoD • مصفوفة RCM • المستوى المتقدم ⚡",
    targetOutcome: "إتقان منهجية الفحص الرقابي الميداني المتكامل: التمييز بين كفاية التصميم (ToD) وفاعلية التشغيل (ToE)، كشف تعارض الصلاحيات وفصل المهام (SoD)، اختبار الضوابط الآلية واليدوية، تشخيص الثغرات وأوجه القصور، وبناء مصفوفة المخاطر والضوابط (RCM) المعتمدة.",
    imageUrl: "/images/audit-map/step-5-controls.webp",
    imageAlt: "فحص وتقييم أنظمة الرقابة الداخلية واختبار التصميم والتشغيل وبناء مصفوفة RCM",
    imageCaption: "فحص وتقييم كفاية تصميم وفاعلية تشغيل الضوابط الرقابية وبناء مصفوفة RCM",
    imageDetails: "فريق المراجعة يختبر فاعلية تطبيق الضوابط الوقائية والكاشفة، يفحص مصفوفة فصل المهام والصلاحيات في نظام ERP، ويبني مصفوفة المخاطر والضوابط RCM.",
    specializedAxes: [
      {
        number: 1,
        title: "تقييم تصميم وكفاية الضوابط | Test of Design (ToD)",
        subtitle: "التحقق من كفاية الضابط المكتوب لمنع أو كشف الخطر منطقياً قبل اختباره ميدانياً",
        icon: ShieldCheck,
        deliverable: "ورقة عمل اختبار كفاية التصميم الرقابي (ToD Sheet)"
      },
      {
        number: 2,
        title: "اختبار فاعلية التشغيل الميداني | Test of Operating Effectiveness (ToE)",
        subtitle: "فحص العينات وسجلات النظام للتأكد من التزام الموظفين بتطبيق الضابط طوال الفترة",
        icon: CheckSquare,
        deliverable: "سجل نتائج اختبارات فاعلية التشغيل الرقابي (ToE Log)"
      },
      {
        number: 3,
        title: "اختبار الفصل بين المهام وفحص الصلاحيات (SoD & Permissions Audit)",
        subtitle: "كشف تعارض الصلاحيات في ERP ومطابقة تفويض الصلاحيات (DOA) وفحص حسابات السوبر أدمن",
        icon: Lock,
        deliverable: "مصفوفة تعارض الصلاحيات وفصل المهام (SoD Conflict Matrix)"
      },
      {
        number: 4,
        title: "فحص الضوابط الآلية واليدوية وبناء مصفوفة RCM",
        subtitle: "تقييم ضوابط التطبيقات والـ ITGC، تصنيف أوجه القصور، وصياغة مصفوفة RCM الشاملة",
        icon: Layers,
        deliverable: "مصفوفة المخاطر والضوابط المعتمدة (Risk & Control Matrix - RCM)"
      }
    ]
  },
  {
    stepNumber: 6,
    tabKey: "risk_planning",
    title: "المرحلة 6: دورة حياة مهمة المراجعة والتخطيط بالمخاطر | Audit Engagement Lifecycle (7 Stage-Gates) & RBAP",
    shortTitle: "6. دورة حياة المهمة والتخطيط بالمخاطر | Lifecycle & RBAP",
    colorName: "الزمردي التخطيطي",
    theme: {
      name: "الزمردي التخطيطي",
      activeClass: "bg-success text-success-foreground border-success shadow-md ring-2 ring-success/40 font-black",
      inactiveClass: "border-success/30 bg-success/5 text-success hover:bg-success/10 hover:border-success/50",
      iconBgActive: "bg-success-foreground/20 text-success-foreground",
      iconBgInactive: "bg-success/20 text-success",
      pillBg: "bg-success/20 text-success",
      accentText: "text-success"
    },
    tagline: "بوابات الحوكمة السبع (Stage-Gates 1-7) لدورة حياة مهمة التدقيق، التمييز بين الخطة السنوية وخطة المهمة، مجتمع المراجعة، تقييم المخاطر 5x5، أهداف ونطاق المهمة EPM، وبرامج الفحص وتخصيص الموارد.",
    icon: Compass,
    badge: "بوابات الحوكمة السبع • الخطة السنوية وخطة المهمة • مجتمع المراجعة • مصفوفة الأولويات • المستوى المتقدم ⚡",
    targetOutcome: "إتقان دورة حياة مهمة المراجعة الداخلية عبر بوابات الحوكمة السبع (Stage-Gates 1-7) والتخطيط المبني على المخاطر بشقيه الاستراتيجي والتكتيكي: من إصدار التكليف والمجتمع الرقابي وحساب الخطر المتأصل والمتبقي، إلى المسح التمهيدي والاجتماع الافتتاحي وبناء مذكرة التخطيط EPM ومصفوفة RCM وبرنامج العمل، وحتى تنفيذ الفحص، وصياغة التقرير التنفيذي، وعقد الاجتماع الختامي، وإطلاق خطط المتابعة CAP.",
    imageUrl: "/images/audit-map/step-4-planning.webp",
    imageAlt: "دورة حياة مهمة التدقيق والتخطيط المبني على المخاطر وبوابات الحوكمة السبع",
    imageCaption: "دورة حياة مهمة المراجعة وبوابات الحوكمة السبع مع التخطيط السنوي والتكتيكي بالمخاطر (RBAP)",
    imageDetails: "مسار متكامل يدمج بوابات الحوكمة السبع لحياة المهمة الميدانية مع إعداد الخطة السنوية RBAAP، حصر مجتمع المراجعة، تقييم مخاطر الكيانات 5x5، وصياغة مذكرات تخطيط المهام EPM وبرامج الفحص وتوزيع ساعات العمل.",
    specializedAxes: [
      {
        number: 1,
        title: "الخطة السنوية وخطة المهمة ومجتمع المراجعة | Annual Plan vs Engagement Plan",
        subtitle: "الفرق الجوهري بين التخطيط الاستراتيجي الكلي ومذكرة تخطيط المهمة الفردية (EPM) وحصر الكيانات في مجتمع المراجعة",
        icon: Building2,
        deliverable: "سجل مجتمع المراجعة وميثاق المقارنة بين الخطتين"
      },
      {
        number: 2,
        title: "بوابات الحوكمة السبع لدورة حياة المهمة | The 7 Stage-Gates Governance",
        subtitle: "إتقان محطات الفحص: التكليف، المسح والاجتماع الافتتاحي، مصفوفة RCM، الفحص والأدلة، صياغة 5 C's، الاجتماع الختامي، والتقرير النهائي مع خطة CAP",
        icon: Compass,
        deliverable: "سجل بوابات الجودة ومحطات الاعتماد الرقابي (Stage-Gates Signoffs)"
      },
      {
        number: 3,
        title: "تقييم المخاطر وترتيب الأولويات ومذكرة التخطيط (EPM)",
        subtitle: "احتساب الخطر المتأصل والمتبقي، خريطة الحرارة 5x5، وصياغة حدود الفحص ومعايير التقييم بمذكرة تخطيط المهمة",
        icon: Target,
        deliverable: "مصفوفة أولويات الفحص ومذكرة تخطيط المهمة المعتمدة (EPM)"
      },
      {
        number: 4,
        title: "إعداد برنامج المراجعة وتخصيص الموارد والجدول الزمني",
        subtitle: "تحويل المخاطر إلى خطوات فحص تفصيلية، حساب الطاقة الاستيعابية للساعات، وتوزيع المراجعين والجدول الزمني",
        icon: FileText,
        deliverable: "برنامج المراجعة الميداني التفصيلي وجدول الموارد"
      }
    ]
  },
  {
    stepNumber: 7,
    tabKey: "fieldwork_execution",
    title: "المرحلة 7: تنفيذ اختبارات المراجعة وجمع الأدلة | Audit Testing & Evidence Gathering (5 C's)",
    shortTitle: "7. تنفيذ اختبارات المراجعة وجمع الأدلة | Audit Testing & Evidence Gathering",
    colorName: "الأزرق الميداني",
    theme: {
      name: "الأزرق الميداني",
      activeClass: "bg-info text-info-foreground border-info shadow-md ring-2 ring-info/40 font-black",
      inactiveClass: "border-info/30 bg-info/5 text-info hover:bg-info/10 hover:border-info/50",
      iconBgActive: "bg-info-foreground/20 text-info-foreground",
      iconBgInactive: "bg-info/20 text-info",
      pillBg: "bg-info/20 text-info",
      accentText: "text-info"
    },
    tagline: "إجراءات الفحص والمراجعة، الفحص المستندي، الملاحظة والمعاينة، الاستفسار والمقابلات، المصادقات والتحقق، وأساليب اختيار العينات (مع مفتاح المستوى المتقدم ⚡)",
    icon: FileCheck,
    badge: "إجراءات الفحص • الفحص المستندي • المصادقات • العينات • المستوى المتقدم ⚡",
    targetOutcome: "إتقان تنفيذ اختبارات المراجعة الميدانية وجمع الأدلة: تصميم إجراءات الفحص، الفحص المستندي (Vouching & Tracing)، الملاحظة والمعاينة المادية، الاستفسار والمقابلات، المصادقات والتحقق، واختيار العينات؛ بالإضافة للمستوى المتقدم: تحديد حجم العينة، موثوقية وكفاية الأدلة، أوراق العمل، والاختبارات التفصيلية والالتزام والتحليلية.",
    imageUrl: "/images/audit-map/step-5-fieldwork.webp",
    imageAlt: "تنفيذ اختبارات المراجعة وجمع الأدلة والفحص الميداني والمستوى المتقدم",
    imageCaption: "تنفيذ اختبارات الفحص والمراجعة، الفحص المستندي، المصادقات، العينات، وأوراق العمل القياسية",
    imageDetails: "الميدان الرقابي العملي حيث يطبق المراجعون إجراءات الفحص المعتمدة، الفحص المستندي، الملاحظة الميدانية، المقابلات الاستقصائية، المصادقات الخارجية المستقلة، وأساليب المعاينة الإحصائية والحكمية.",
    specializedAxes: [
      {
        number: 1,
        title: "إجراءات الفحص والمراجعة الميدانية | Audit Fieldwork Testing Procedures",
        subtitle: "ترجمة مخاطر RCM إلى خطوات فحص إجرائية محددة وتطبيق اختبارات التصميم TOD والتشغيل TOE",
        icon: FileText,
        deliverable: "برنامج المراجعة الميداني المعتمد"
      },
      {
        number: 2,
        title: "الفحص المستندي والتحقق من المسار | Vouching & Tracing Documentation",
        subtitle: "التتبع للأمام للتحقق من الاكتمال والتحقق للخلف لإثبات الوجود، والمطابقة الثلاثية للمستندات",
        icon: Layers,
        deliverable: "سجل أوراق عمل الفحص المستندي والمطابقة"
      },
      {
        number: 3,
        title: "الملاحظة والمعاينة (Observation & Physical Inspection)",
        subtitle: "المعاينة المادية المباشرة للأصول والمخزون وملاحظة سير العمليات الميدانية والتعامل مع أثر هاوثورن",
        icon: Eye,
        deliverable: "محاضر الجرد الفعلي وملاحظة العمليات"
      },
      {
        number: 4,
        title: "الاستفسار والمقابلات (Inquiry & Interviews)",
        subtitle: "المقابلات الاستقصائية مع المسؤولين، الأسئلة المفتوحة والمغلقة، وتدعيم الإفادات بالأدلة الثبوتية",
        icon: Users,
        deliverable: "سجلات محاضر المقابلات وتدعيم الإفادات"
      },
      {
        number: 5,
        title: "المصادقات والتحقق (External Confirmations & Verification)",
        subtitle: "المصادقات البنكية ومصادقات العملاء والموردين (إيجابية وسلبية وعمياء) والرقابة الصارمة على الإرسال والاستلام",
        icon: ShieldCheck,
        deliverable: "ملف المصادقات الخارجية المستقلة وجدول التسويات"
      },
      {
        number: 6,
        title: "أساليب اختيار العينات (Audit Sampling Selection Methods)",
        subtitle: "المعاينة الإحصائية والحكمية: العشوائية، المنتظمة، الطبقية، العرضية، ومعاينة وحدة النقد (MUS)",
        icon: CheckSquare,
        deliverable: "مذكرة خطة سحب العينات ومبرراتها الرقابية"
      }
    ]
  },
  {
    stepNumber: 8,
    tabKey: "data_analytics_indicators",
    title: "المرحلة 8: تحليل البيانات والمؤشرات الرقابية | Data Analytics & Key Risk Indicators (KRI/KPI)",
    shortTitle: "8. تحليل البيانات والمؤشرات الرقابية | Data Analytics & Risk Indicators",
    colorName: "الأزرق الرقمي",
    theme: {
      name: "الأزرق الرقمي",
      activeClass: "bg-primary text-primary-foreground border-primary shadow-md ring-2 ring-primary/40 font-black",
      inactiveClass: "border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/50",
      iconBgActive: "bg-primary-foreground/20 text-primary-foreground",
      iconBgInactive: "bg-primary/20 text-primary",
      pillBg: "bg-primary/20 text-primary",
      accentText: "text-primary"
    },
    tagline: "تحليل البيانات المالية والتشغيلية، استخراج وتنظيف البيانات، اكتشاف الشذوذ، مؤشرات KPI/KRI، والمراجعة المستمرة بالذكاء الاصطناعي",
    icon: BarChart3,
    badge: "تحليل البيانات • استخراج وتنظيف • اكتشاف الشذوذ • مؤشرات KPI وKRI • المستوى المتقدم ⚡",
    targetOutcome: "إتقان فحص وتدقيق مجتمع العمليات كاملاً بنسبة 100%، استخراج وتنظيف البيانات من أنظمة ERP، استخدام Excel وPower Query وSQL، تطبيق قانون بنفورد لكشف المعاملات الشاذة وتجزئة أوامر الشراء، بناء ومراقبة مؤشرات الأداء (KPI) ومؤشرات المخاطر (KRI)، وتأسيس بنية المراجعة المستمرة وتوظيف الذكاء الاصطناعي في التدقيق.",
    imageUrl: "/images/audit-map/step-8-analytics.webp",
    imageAlt: "تحليل البيانات والمؤشرات الرقابية وكشف المعاملات الشاذة",
    imageCaption: "لوحة تحليلات البيانات الرقمية، كشف الشواذ الإحصائية بقانون بنفورد، ومؤشرات الإنذار المبكر (KRI)",
    imageDetails: "بيئة تحليلات رقمية متطورة توضح الفحص الشامل لـ 100% من القيود، كشف تجزئة أوامر الشراء، مراقبة عتبات مؤشرات KRI، وتوظيف الذكاء الاصطناعي في التدقيق المستمر.",
    specializedAxes: [
      {
        number: 1,
        title: "تحليل البيانات المالية والتشغيلية | Financial & Operational Data Analytics",
        subtitle: "الربط بين الأرقام المحاسبية الصامتة والواقع الميداني الفعلي للعمليات لاكتشاف التناقضات غير المرئية",
        icon: Scale,
        deliverable: "تقرير التحليل المالي والتشغيلي المتقاطع"
      },
      {
        number: 2,
        title: "استخراج وتنظيف البيانات | Data Extraction & Cleansing (ETL)",
        subtitle: "إتقان سحب الجداول من ERP وتطهير الشوائب وتوحيد السجلات ومطابقة الاكتمال بنسبة 100%",
        icon: FolderOpen,
        deliverable: "مستند مطابقة اكتمال وجودة البيانات المستخرجة"
      },
      {
        number: 3,
        title: "استخدام Excel وأدوات التحليل (Excel Power Tools & Audit Software)",
        subtitle: "توظيف Power Query، الجداول المحورية، DAX، وأدوات المراجعة المؤتمتة لفحص العمليات",
        icon: FileText,
        deliverable: "نموذج التحليل المؤتمت عبر Power Query ومصنف الفحص"
      },
      {
        number: 4,
        title: "تحليل الاتجاهات والانحرافات (Trend & Variance Analysis)",
        subtitle: "التحليل الأفقي والرأسي ومقارنة الموازنة التقديرية وتفكيك انحرافات السعر والحجم",
        icon: TrendingUp,
        deliverable: "مصفوفة تحليل الاتجاهات التاريخية وتفسير الانحرافات الجوهرية"
      },
      {
        number: 5,
        title: "اكتشاف المعاملات غير الطبيعية (Anomaly & Outlier Detection)",
        subtitle: "صيد الشواذ بقانون بنفورد، مقياس Z-score، كشف تجزئة الفواتير، ومعاملات عطلات نهاية الأسبوع",
        icon: AlertTriangle,
        deliverable: "سجل المعاملات الشاذة المؤكدة وشبهات التحايل"
      },
      {
        number: 6,
        title: "مؤشرات الأداء KPI في المراجعة (Key Performance Indicators)",
        subtitle: "مراقبة مؤشرات نجاح الأعمال، التحقق من نزاهة احتساب المؤشر، وتقييم أداء نشاط المراجعة",
        icon: Target,
        deliverable: "لوحة مؤشرات الأداء التشغيلي ونزاهة القياس"
      },
      {
        number: 7,
        title: "مؤشرات المخاطر KRI والإنذار المبكر (Key Risk Indicators)",
        subtitle: "بناء مؤشرات استباقية وتحديد عتبات التحمل ونظام إشارات المرور (أخضر/أصفر/أحمر)",
        icon: Clock,
        deliverable: "مصفوفة مؤشرات المخاطر الحرجة (KRI Dashboard) وعتبات التحمل"
      },
      {
        number: 8,
        title: "المراجعة المستمرة وتحليل البيانات (Continuous Auditing & Monitoring)",
        subtitle: "التحول من المراجعة الدورية إلى الرقابة اللحظية المستمرة المؤتمتة (CCM)",
        icon: BrainCircuit,
        deliverable: "ميثاق وقواعد المراجعة المستمرة وبروتوكول الإنذار اللحظي"
      },
      {
        number: 9,
        title: "توظيف الذكاء الاصطناعي في أعمال المراجعة (AI & Machine Learning in Audit)",
        subtitle: "تسخير خوارزميات التعلم الآلي ونماذج اللغة الكبيرة في فحص العقود وكشف الأنماط المعقدة",
        icon: BrainCircuit,
        deliverable: "إطار حوكمة وتوظيف نماذج الذكاء الاصطناعي في التدقيق"
      }
    ]
  },
    {
    stepNumber: 9,
    tabKey: "fraud_indicators_response",
    title: "المرحلة 9: مؤشرات الاحتيال والاستجابة المهنية | Fraud Indicators & Professional Response",
    shortTitle: "9. مؤشرات الاحتيال والاستجابة المهنية | Fraud Indicators & Response",
    colorName: "الأحمر القرمزي",
    theme: {
      name: "الأحمر القرمزي",
      activeClass: "bg-destructive text-white border-destructive shadow-md ring-2 ring-destructive/40 font-black",
      inactiveClass: "border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/10 hover:border-destructive/50",
      iconBgActive: "bg-white/20 text-white",
      iconBgInactive: "bg-destructive/20 text-destructive",
      pillBg: "bg-destructive/20 text-destructive",
      accentText: "text-destructive"
    },
    tagline: "أنواع الاحتيال المؤسسي، مؤشرات الاشتباه، مثلث الاحتيال، وتوثيق الأدلة ورفعها للجهات المختصة",
    icon: ShieldAlert,
    badge: "أنواع الاحتيال • مؤشرات الاشتباه • مثلث الاحتيال • تضارب المصالح • المستوى المتقدم ⚡",
    targetOutcome: "تمكين المراجع الداخلي من فهم آليات الاحتيال المؤسسي، رصد مؤشرات الخطر الحمراء (Red Flags)، تحليل دوافع مثلث الاحتيال، توثيق قرائن الاشتباه باحترافية، وإدارة بروتوكول الإبلاغ والرفع للجنة المراجعة والجهات القضائية دون الإخلال بحدود المسؤولية المهنية.",
    imageUrl: "/images/audit-map/step-9-fraud.webp",
    imageAlt: "مؤشرات الاحتيال ومثلث الاحتيال وسلسلة حيازة الأدلة",
    imageCaption: "لوحة مؤشرات الاحتيال المؤسسي، رصد تضارب المصالح، وسلسلة حيازة الأدلة الجنائية (Chain of Custody)",
    imageDetails: "بيئة فحص جنائي ورقابي متقدمة توضح تصنيف أنواع الاحتيال، تحليل عناصر مثلث الاحتيال، مطابقة تعارض المصالح بين سجلات الموظفين والموردين، وبروتوكول التحريز وسلسلة الحيازة.",
    specializedAxes: [
      {
        number: 1,
        title: "أنواع الاحتيال المؤسسي | Corporate Fraud Taxonomy",
        subtitle: "اختلاس الأصول، الفساد المالي، الرشوة، والاحتيال في القوائم المالية وفق تصنيف ACFE",
        icon: Layers,
        deliverable: "مصفوفة تصنيف مخاطر الاحتيال المؤسسي"
      },
      {
        number: 2,
        title: "مؤشرات الاشتباه في الاحتيال (Fraud Red Flags)",
        subtitle: "المؤشرات السلوكية ونمط الحياة، والمؤشرات المالية والمستندية للعمليات المشبوهة",
        icon: ShieldAlert,
        deliverable: "سجل مؤشرات الخطر الحمراء وقائمة التحقق"
      },
      {
        number: 3,
        title: "مخاطر التلاعب المالي والتشغيلي (Financial & Operational Manipulation)",
        subtitle: "التلاعب بالاعتراف بالإيراد، تضخيم الأصول، تزييف قيود التسوية، وتأجيل تكاليف الصيانة",
        icon: AlertTriangle,
        deliverable: "تقرير فحص قيود التسوية الاستثنائية وفجوات الإيراد"
      },
      {
        number: 4,
        title: "مثلث الاحتيال (The Fraud Triangle)",
        subtitle: "تحليل الضغط المالي، الفرصة المتاحة، والتبرير الأخلاقي، وإغلاق منافذ الفرصة",
        icon: Flame,
        deliverable: "نموذج تقييم أضلاع مثلث الاحتيال لبيئة العمل"
      },
      {
        number: 5,
        title: "تحليل المعاملات غير المعتادة (Unusual & Complex Transactions)",
        subtitle: "فحص الصفقات المعقدة، المعاملات في نهاية العام، والمدفوعات لجهات استشارية مجهولة",
        icon: FileSearch,
        deliverable: "ملف فحص الصفقات غير ذات الجدوى الاقتصادية الواضحة"
      },
      {
        number: 6,
        title: "مؤشرات تضارب المصالح (Conflict of Interest & Related Parties)",
        subtitle: "المطابقة الرقمية بين سجلات الموظفين والموردين، وكشف الحسابات البنكية المشتركة",
        icon: Users,
        deliverable: "تقرير رادار تعارض المصالح ومطابقة الآيبان"
      },
      {
        number: 7,
        title: "التعامل مع الاشتباه في الاحتيال (Fraud Response Protocol)",
        subtitle: "بروتوكول الاستجابة الفورية، كتمان السرية، وتفادي تنبيه المشتبه بهم (No Tipping-Off)",
        icon: Lock,
        deliverable: "خطة الاستجابة الفورية وتجميد الصلاحيات الاحترازي"
      },
      {
        number: 8,
        title: "توثيق الأدلة ورفع الاشتباه للجهات المختصة (Evidence & Chain of Custody)",
        subtitle: "تحريز الأدلة، سلسلة حيازة الدليل (Chain of Custody)، وصياغة مذكرة إخطار الاشتباه",
        icon: Scale,
        deliverable: "مذكرة إخطار الاشتباه وسجل سلسلة الحيازة الجنائية"
      },
      {
        number: 9,
        title: "حدود مسؤولية المراجع الداخلي في اكتشاف الاحتيال (Auditor's Responsibility)",
        subtitle: "معايير GIAS 2024: التأكيد المعقول، الشك المهني، والحد الفاصل مع التحقيق الجنائي",
        icon: ShieldCheck,
        deliverable: "ميثاق التنسيق المهني مع الشؤون القانونية ولجنة المراجعة"
      }
    ]
  },
  {
    stepNumber: 10,
    tabKey: "root_cause_analysis",
    title: "المرحلة 10: تحليل النتائج والأسباب الجذرية | Root Cause Analysis (5 Whys & Fishbone)",
    shortTitle: "10. تحليل الأسباب الجذرية | Root Cause Analysis (5 Whys & Fishbone)",
    colorName: "الكهرماني الذهبي",
    theme: {
      name: "الكهرماني الذهبي",
      activeClass: "bg-warning text-white border-warning shadow-md ring-2 ring-warning/40 font-black",
      inactiveClass: "border-warning/30 bg-warning/5 text-warning hover:bg-warning/10 hover:border-warning/50",
      iconBgActive: "bg-white/20 text-white",
      iconBgInactive: "bg-warning/20 text-warning",
      pillBg: "bg-warning/20 text-warning",
      accentText: "text-warning"
    },
    tagline: "الانتقال من مجرد اكتشاف الخطأ إلى فهم سبب حدوثه الحقيقي وصياغة التوصيات المعالجة للجذور",
    icon: Target,
    badge: "تحليل الانحرافات • الحالة والمعيار • 5 Whys • عظمة السمكة • المستوى المتقدم ⚡",
    targetOutcome: "تمكين المراجع الداخلي من الانتقال النوعي من دور 'راصد الأخطاء' إلى 'مهندس الحلول المستدامة': إتقان صياغة عناصر الملاحظة الخمسة (5 C's)، التمييز الدقيق بين العرض السطحي والسبب الجذري الكامن، تطبيق منهجيات 5 Whys ومخطط إيشيكاوا (عظمة السمكة)، قياس الأثر المالي والتشغيلي المتراكم، وتحويل النتائج الرقابية إلى فرص تحسين استراتيجية تضيف قيمة حقيقية للمؤسسة.",
    imageUrl: "/images/audit-map/step-10-rootcause.webp",
    imageAlt: "تحليل النتائج والأسباب الجذرية، مخطط عظمة السمكة، ومنهجية 5 Whys",
    imageCaption: "منصة تحليل الأسباب الجذرية (RCA)، تفكيك الانحرافات، وصياغة الملاحظات ذات القيمة المضافة",
    imageDetails: "بيئة عمل استشارية ورقابية متقدمة تجسد تفكيك الانحرافات التشغيلية والمالية عبر شجرة الأسباب ومخطط عظمة السمكة لإيشيكاوا، للوصول إلى الخلل الهيكلي وصياغة توصيات SMART جذرية.",
    specializedAxes: [
      {
        number: 1,
        title: "تحليل الانحرافات والمخالفات | Deviation & Non-Compliance Analysis",
        subtitle: "تفكيك التباين بين الأداء الفعلي والمخطط، وتصنيف الانحرافات الجوهرية والتشغيلية",
        icon: SlidersHorizontal,
        deliverable: "سجل تحليل وتصنيف الانحرافات والمخالفات الجوهرية"
      },
      {
        number: 2,
        title: "تحديد الحالة والمعيار (Condition vs. Criteria Formulation)",
        subtitle: "التأصيل المهني للملاحظة: توثيق 'ما هو كائن' مقابل 'ما ينبغي أن يكون' بدقة واستناد رسمي",
        icon: Scale,
        deliverable: "مصفوفة توثيق الحالة والمعيار المستندي (Condition vs Criteria)"
      },
      {
        number: 3,
        title: "تحديد السبب الجذري (Root Cause Identification - RCA)",
        subtitle: "الغوص عميقاً لتشخيص الخلل الهيكلي والرقابي الذي سمح بحدوث الانحراف ومنع تكراره",
        icon: Target,
        deliverable: "تقرير تشخيص الأسباب الجذرية الكامنة (RCA Dossier)"
      },
      {
        number: 4,
        title: "استخدام أسلوب 5 Whys (The 5 Whys Technique)",
        subtitle: "سلسلة التساؤلات المتتابعة لاختراق الطبقات السطحية والوصول للمنبع المؤسسي للمشكلة",
        icon: BrainCircuit,
        deliverable: "شجرة أسئلة وتفريعات الأسباب الخمسة (5-Whys Tree)"
      },
      {
        number: 5,
        title: "تحليل عظمة السمكة Fishbone (Ishikawa Diagram)",
        subtitle: "تصنيف المسببات عبر أبعاد 6Ms: الأفراد، العمليات، النظم، السياسات، البيئة، والإدارة",
        icon: Workflow,
        deliverable: "مخطط هيكل عظمة السمكة التفاعلي المتكامل (Ishikawa Map)"
      },
      {
        number: 6,
        title: "تحديد الأثر المالي والتشغيلي (Financial & Operational Impact)",
        subtitle: "قياس الخسائر المباشرة والفرص البديلة ومخاطر السمعة والانقطاع التشغيلي بدقة كمية",
        icon: TrendingUp,
        deliverable: "مصفوفة قياس الأثر المالي والتشغيلي والمخاطر المتبقية"
      },
      {
        number: 7,
        title: "تقييم مدى تكرار المشكلة (Recurrence & Pattern Analysis)",
        subtitle: "فحص الاتجاهات التاريخية وتقارير السنوات السابقة لكشف المشكلات المزمنة والمتكررة",
        icon: Clock,
        deliverable: "سجل تحليل الاتجاهات التاريخية وتكرار الملاحظات"
      },
      {
        number: 8,
        title: "التمييز بين العرض والسبب الحقيقي (Symptom vs. Root Cause)",
        subtitle: "تجنب المعالجات التجميلية السطحية والتركيز على مكامن الخلل الرقابي والسياساتي العميق",
        icon: Eye,
        deliverable: "جدول المقارنة الثنائية: الأعراض السطحية مقابل الأسباب الجذرية"
      },
      {
        number: 9,
        title: "تحديد فرص التحسين وصياغة التوصيات (SMART Value-Add Actions)",
        subtitle: "تحويل الملاحظات إلى مبادرات استراتيجية تضيف قيمة وقائية ومستدامة وقابلة للقياس",
        icon: Target,
        deliverable: "حزمة خطة العمل التصحيحية الذكية (SMART Remediation Plan)"
      }
    ]
  },
  {
    stepNumber: 11,
    tabKey: "reporting_recommendations",
    title: "المرحلة 11: صياغة الملاحظات والتوصيات والتقارير | Findings, Recommendations & Reporting (5 C's)",
    shortTitle: "11. الملاحظات والتوصيات والتقارير | Findings, Recommendations & Reporting",
    colorName: "الأزرق النيلي الاستراتيجي",
    theme: {
      name: "الأزرق النيلي الاستراتيجي",
      activeClass: "bg-info text-white border-info shadow-md ring-2 ring-info/40 font-black",
      inactiveClass: "border-info/30 bg-info/5 text-info hover:bg-info/10 hover:border-info/50",
      iconBgActive: "bg-white/20 text-white",
      iconBgInactive: "bg-info/20 text-info",
      pillBg: "bg-info/20 text-info",
      accentText: "text-info"
    },
    tagline: "صياغة الملاحظات الخماسية، التوصيات الذكية، الملخص التنفيذي، وإدارة الاجتماع الختامي وردود الإدارة",
    icon: Presentation,
    badge: "عناصر الملاحظة • التقرير التنفيذي • الرأي الرقابي • ردود الإدارة • المستوى المتقدم ⚡",
    targetOutcome: "تمكين المراجع الداخلي من تتويج جهود الفحص الميداني بصياغة تقارير رقابية استراتيجية ذات هيبة ومصداقية: إتقان أركان الملاحظة الخمسة (5 C's)، تصنيف المخاطر كمياً، صياغة توصيات SMART معالجة للجذور، إبداء الرأي الرقابي العام وفق GIAS 14.5، قيادة الاجتماع الختامي باحترافية، وتوثيق ردود الإدارة الملزمة.",
    imageUrl: "/images/audit-map/step-11-reporting.webp",
    imageAlt: "صياغة الملاحظات والتوصيات وكتابة التقارير التنفيذية وعرض النتائج",
    imageCaption: "منظومة إعداد التقارير التنفيذية والملخص الاستراتيجي للجنة المراجعة ومجلس الإدارة",
    imageDetails: "بيئة عرض وقيادة رقابية متقدمة تجسد عرض نتائج التدقيق على الإدارة العليا، مصفوفة توزيع خطورة الملاحظات، وإلزام الإدارة التنفيذية بخطط معالجة SMART.",
    specializedAxes: [
      {
        number: 1,
        title: "عناصر الملاحظة المهنية (Professional Audit Finding Architecture)",
        subtitle: "الهيكل الخماسي المعتمد (5 C's): الحالة، المعيار، السبب، الأثر، والتوصية",
        icon: FileText,
        deliverable: "بطاقة صياغة الملاحظة الرقابية الخماسية"
      },
      {
        number: 2,
        title: "الحالة والمعيار والسبب والأثر | Condition, Criteria, Cause & Effect",
        subtitle: "التأصيل المهني: توثيق الوقائع، إسناد اللائحة، تشخيص السبب، وتقدير الأثر المالي",
        icon: Scale,
        deliverable: "مصفوفة الربط السببي المحكم لأركان الملاحظة"
      },
      {
        number: 3,
        title: "تقييم أهمية الملاحظات (Finding Significance & Severity Matrix)",
        subtitle: "تصنيف الملاحظات موضوعياً (حرج، مرتفع، متوسط، منخفض) وتحديد أولويات التصعيد",
        icon: AlertTriangle,
        deliverable: "مصفوفة تصنيف خطورة الملاحظات المعتمدة"
      },
      {
        number: 4,
        title: "تحديد المخاطر المرتبطة بالملاحظة (Risk Classification & Residual Exposure)",
        subtitle: "ربط الملاحظات بسجل المخاطر المؤسسية (ERM) وقياس حجم الخطر المتبقي",
        icon: Target,
        deliverable: "جدول تقييم وتصنيف المخاطر المتبقية للملاحظات"
      },
      {
        number: 5,
        title: "صياغة التوصيات العملية (Practical & Actionable Recommendations)",
        subtitle: "صياغة حلول تنفيذية وقائية ذكية (SMART) تعالج الجذور وتوازن بين التكلفة والعائد",
        icon: Lightbulb,
        deliverable: "قائمة التوصيات الاستشارية والوقائية الذكية"
      },
      {
        number: 6,
        title: "إعداد خطط العمل التصحيحية (Corrective Action Plans - CAP)",
        subtitle: "تحديد مالك الإجراء المسمى، التواريخ القطعية للإنجاز، ومؤشرات التحقق المستندي",
        icon: CheckSquare,
        deliverable: "سجل خطة العمل التصحيحية الملزمة (CAP Matrix)"
      },
      {
        number: 7,
        title: "كتابة التقرير التنفيذي (Executive Summary Drafting)",
        subtitle: "صياغة الملخص الاستراتيجي للجنة المراجعة والمجلس وإبداء الرأي الرقابي العام",
        icon: Presentation,
        deliverable: "الملخص التنفيذي القيادي في صفحة واحدة"
      },
      {
        number: 8,
        title: "إعداد التقرير التفصيلي (Comprehensive Detailed Audit Report)",
        subtitle: "هيكلة وثيقة التقرير الميداني الكامل، الجداول الإحصائية، وربط أوراق العمل",
        icon: FileCheck,
        deliverable: "مسودة التقرير الرقابي الميداني التفصيلي الكامل"
      },
      {
        number: 9,
        title: "عرض النتائج على الإدارة العليا (Executive Presentation & Exit Conference)",
        subtitle: "استراتيجية قيادة الاجتماع الختامي، عرض العرض التقديمي، وإدارة الحوار الهادف",
        icon: Users,
        deliverable: "العرض التقديمي لمحضر الاجتماع الختامي (Exit Deck)"
      },
      {
        number: 10,
        title: "توثيق ردود الإدارة وإدارة الخلاف المهني (Management Responses & Disagreements)",
        subtitle: "توثيق ردود الإدارة الرسمية، صياغة تعقيب المراجع، وبروتوكول عدم الاتفاق",
        icon: MessageSquare,
        deliverable: "سجل ردود الإدارة وتعقيب المراجع المستقل"
      }
    ]
  },
    {
    stepNumber: 12,
    tabKey: "communication_independence",
    title: "المرحلة 12: التواصل والاستقلالية وإدارة الاعتراضات | Communication, Independence & Objection Handling",
    shortTitle: "12. التواصل والاستقلالية وإدارة الاعتراضات | Communication & Independence",
    colorName: "الزمردي الدبلوماسي",
    theme: {
      name: "الزمردي الدبلوماسي",
      activeClass: "bg-brand-600 text-white border-brand-600 shadow-md ring-2 ring-brand-500/40 font-black",
      inactiveClass: "border-brand-500/30 bg-brand-500/5 text-brand-600 hover:bg-brand-500/10 hover:border-brand-500/50",
      iconBgActive: "bg-white/20 text-white",
      iconBgInactive: "bg-brand-500/20 text-brand-600",
      pillBg: "bg-brand-500/20 text-brand-600",
      accentText: "text-brand-600"
    },
    tagline: "التواصل الفعال مع الإدارات، إدارة الاجتماعات الرقابية، تفكيك الاعتراضات، والمحافظة الصارمة على الاستقلالية والموضوعية",
    icon: MessageSquare,
    badge: "التواصل الرقابي • إدارة الاعتراضات • بروتوكول الاستقلالية • الاجتماعات الرقابية • المستوى المتقدم ⚡",
    targetOutcome: "تمكين المراجع الداخلي من احتراف التواصل المهني وإدارة العلاقات والقيادة التأثيرية: إدارة التواصل التفاعلي طوال دورة المهمة، قيادة الاجتماعات الافتتاحية والختامية بمهارة، تفكيك مقاومة الفحص والاعتراضات بأسلوب توماس-كيلمان المبني على الأدلة، التفاوض البناء على خطط المعالجة دون المساس بالموضوعية، والحماية الصارمة للاستقلالية التنظيمية والمهنية وفق متطلبات المجال الثاني من معايير GIAS 2024.",
    imageUrl: "/images/audit-map/step-12-communication.webp",
    imageAlt: "مهارات التواصل وإدارة الاعتراضات والمحافظة على الاستقلالية الرقابية",
    imageCaption: "إدارة الحوار الرقابي والتواصل المهني وحماية استقلالية المراجعة الداخلية",
    imageDetails: "جلسة نقاش وحوار تنفيذي رفيعة المستوى تجسد مهارات الاستماع الفعال وإدارة الاجتماع الختامي، تفكيك اعتراضات الإدارة بالأدلة والبراهين، والتمسك بالاستقلالية والموضوعية وفق معايير GIAS 2024.",
    specializedAxes: [
      {
        number: 1,
        title: "مهارات التواصل مع الإدارات | Interdepartmental Communication Skills",
        subtitle: "التواصل البنّاء، لغة الجسد الاحترافية، وإزالة حواجز التشكيك والخوف الرقابي",
        icon: Users,
        deliverable: "مصفوفة مواءمة استراتيجيات الاتصال حسب الإدارات الخاضعة"
      },
      {
        number: 2,
        title: "إدارة الاجتماعات الافتتاحية والختامية | Opening & Exit Meetings Management",
        subtitle: "قيادة الجلسات الرقابية ببروتوكول احترافي: تحديد التوقعات وعرض النتائج دون صدام",
        icon: Presentation,
        deliverable: "حزمة ومحاضر الاجتماع الافتتاحي والختامي الرسمية"
      },
      {
        number: 3,
        title: "مهارات الاستماع والاستفسار (Active Listening & Inquiry Techniques)",
        subtitle: "تقنيات الإنصات النشط، صياغة الأسئلة المفتوحة، وفحص المؤشرات غير اللفظية",
        icon: Headphones,
        deliverable: "دليل المقابلات الاستقصائية ونموذج الإنصات الفعال"
      },
      {
        number: 4,
        title: "التعامل مع مقاومة المراجعة (Overcoming Audit Resistance & Mistrust)",
        subtitle: "تفكيك المماطلة وتأخير المستندات والتعامل مع الإدارات الدفاعية بحكمة وحزم",
        icon: ShieldAlert,
        deliverable: "بروتوكول تصعيد وإدارة مقاومة الفحص الميداني"
      },
      {
        number: 5,
        title: "إدارة الاعتراضات المهنية (Professional Objection Handling)",
        subtitle: "تفنيد الاعتراضات الخمسة الشائعة بالأدلة الرقمية وتجريد النقاش من الشخصنة",
        icon: Flame,
        deliverable: "سجل تفكيك وإدارة الاعتراضات الرقابية (Objection Log)"
      },
      {
        number: 6,
        title: "التفاوض دون المساس بالموضوعية (Principled Negotiation & Objectivity)",
        subtitle: "منهجية هارفارد للتفاوض الرقابي: الفصل بين الأشخاص والملاحظة، والتمسك بالمعايير",
        icon: Handshake,
        deliverable: "ميثاق التفاوض الرقابي المتوازن والحلول التوافقية"
      },
      {
        number: 7,
        title: "التعامل مع اختلاف وجهات النظر (Managing Professional Disagreements)",
        subtitle: "إدارة الفجوة الإدراكية وتوثيق وجهة نظر الإدارة بأمانة مع صون الرأي الرقابي",
        icon: Scale,
        deliverable: "نموذج توثيق التباين المهني وتعقيب المراجع المستقل"
      },
      {
        number: 8,
        title: "المحافظة على الاستقلالية (Preserving Independence & Neutrality)",
        subtitle: "المجال الثاني لمعايير GIAS 2024: التبعية المزدوجة، فحص تضارب المصالح، ومقاومة الضغوط",
        icon: ShieldCheck,
        deliverable: "إقرار الاستقلالية السنوي وبروتوكول التصعيد للجنة المراجعة"
      },
      {
        number: 9,
        title: "التواصل الفعال طوال دورة المهمة (Continuous & Transparent Lifecycle Communication)",
        subtitle: "سياسة «لا مفاجآت No Surprises»، الإحاطات الدورية، وتحديثات الحالة المستمرة",
        icon: Radio,
        deliverable: "سجل الإحاطة الأسبوعية وجدول المواءمة الرقابية المستمرة"
      }
    ]
  },
  {
    stepNumber: 13,
    tabKey: "followup_impact_quality",
    title: "المرحلة 13: المتابعة وقياس الأثر وضمان الجودة | Follow-up, Impact Assessment & QAIP",
    shortTitle: "13. المتابعة وقياس الأثر وضمان الجودة | Follow-up, Impact & Quality (QAIP)",
    colorName: "الزمردي القيادي",
    theme: {
      name: "الزمردي القيادي",
      activeClass: "bg-brand-600 text-white border-brand-600 shadow-md ring-2 ring-brand-500/40 font-black",
      inactiveClass: "border-brand-500/30 bg-brand-500/5 text-brand-600 hover:bg-brand-500/10 hover:border-brand-500/50",
      iconBgActive: "bg-white/20 text-white",
      iconBgInactive: "bg-brand-500/20 text-brand-600",
      pillBg: "bg-brand-500/20 text-brand-600",
      accentText: "text-brand-600"
    },
    tagline: "متابعة تنفيذ التوصيات، التحقق من فاعلية خطط العمل، إغلاق الملاحظات، قياس الأثر والوفر المالي، وبرنامج ضمان الجودة",
    icon: TrendingUp,
    badge: "متابعة التوصيات • التحقق من المعالجة • إغلاق الملاحظات • قياس الأثر المالي • برنامج QAIP • المستوى المتقدم ⚡",
    targetOutcome: "تمكين المراجع الداخلي من قيادة دورة المتابعة الرقابية الشاملة وقياس الأثر الاستراتيجي: التحقق الميداني من تنفيذ خطط العمل التصحيحية (CAP)، تقييم فاعلية الضوابط المصححة لمنع الانتكاس الرقابي، تطبيق المعايير الصارمة للإغلاق الرسمي للملاحظات، قياس الوفر المالي والمكاسب التشغيلية، ومتابعة مؤشرات الأداء المتوازنة لنشاط المراجعة وتطبيق برنامج ضمان وتحسين الجودة (QAIP) وفق معايير GIAS 2024 (المعايير 12.1، 14.6، 15.1، و 15.2).",
    imageUrl: "/images/audit-map/step-13-followup.webp",
    imageAlt: "المتابعة وقياس الأثر وضمان جودة أعمال المراجعة الداخلية",
    imageCaption: "لوحة مؤشرات متابعة التوصيات وقياس الأثر المالي والتحسين المستمر",
    imageDetails: "بيئة عمل رقابية متقدمة تجسد اجتماع لجنة المراجعة لمراجعة نسب إغلاق الملاحظات، قياس الأثر والوفر المالي المحقق، ونتائج التقييم الدوري لجودة أعمال التدقيق.",
    specializedAxes: [
      {
        number: 1,
        title: "متابعة تنفيذ التوصيات | Recommendation Follow-up Architecture",
        subtitle: "بناء جدول زمني ملزم، دورية الإحاطة الشهرية، وتصنيف حالات التوصيات ومستويات الإنجاز",
        icon: Clock,
        deliverable: "سجل متابعة التوصيات الرقابي المركزي (Recommendation Tracking Log)"
      },
      {
        number: 2,
        title: "التحقق من تنفيذ خطط العمل | Verification of Corrective Actions (CAP)",
        subtitle: "الفحص الموضوعي للأدلة الثبوتية واختبار العينات بعد التصحيح وتجنب الاعتماد على الإفادات الشفهية",
        icon: CheckCircle2,
        deliverable: "ورقة عمل اختبار التحقق الميداني من المعالجة (CAP Verification Workpaper)"
      },
      {
        number: 3,
        title: "تقييم فاعلية الإجراءات التصحيحية (Remediation Effectiveness Evaluation)",
        subtitle: "التفريق الحاسم بين الإغلاق الإجرائي والعلاج الجذري المستدام لمنع الانتكاس الرقابي",
        icon: ShieldCheck,
        deliverable: "مصفوفة اختبار الفاعلية المستدامة للضوابط (Sustainability Matrix)"
      },
      {
        number: 4,
        title: "إغلاق الملاحظات (Criteria & Protocol for Formal Finding Closure)",
        subtitle: "شروط وضوابط الإغلاق الرسمي: اكتمال الأدلة، اعتماد رئيس المهمة وموافقة الـ CAE",
        icon: FileCheck,
        deliverable: "نموذج اعتماد إغلاق الملاحظة الرقابية (Formal Finding Closure Sign-off)"
      },
      {
        number: 5,
        title: "قياس أثر المراجعة الداخلية (Measuring Internal Audit Business Impact)",
        subtitle: "التحول من قياس عدد التقارير إلى قياس خفض المخاطر والحصانة المؤسسية واستقرار العمليات",
        icon: TrendingUp,
        deliverable: "تقرير الأثر الاستراتيجي السنوي للجنة المراجعة (Audit Value Impact Report)"
      },
      {
        number: 6,
        title: "قياس التحسينات التشغيلية والمالية (Operational & Financial Impact)",
        subtitle: "قياس وفر التكاليف المباشرة، المبالغ المستردة، تقليص فترات الدورات التشغيلية، وحماية الأصول",
        icon: BarChart3,
        deliverable: "بطاقة قياس الوفر المالي والمكاسب التشغيلية المحققة (Financial ROI Tracker)"
      },
      {
        number: 7,
        title: "مؤشرات أداء إدارة المراجعة الداخلية (Audit Department KPIs - GIAS 12.1)",
        subtitle: "بطاقة الأداء المتوازن لإدارة المراجعة: إنجاز الخطة، زمن التقارير، ونسب التنفيذ ورضا القيادة",
        icon: Activity,
        deliverable: "لوحة مؤشرات الأداء المتوازنة لنشاط المراجعة (Audit Balanced Scorecard)"
      },
      {
        number: 8,
        title: "تقييم جودة أعمال المراجعة (Quality Assessment & QAIP Reviews)",
        subtitle: "المراقبة الإشرافية المستمرة والتقييمات الذاتية الدورية لكل مهمة وفق معيار GIAS 12.2",
        icon: Award,
        deliverable: "قائمة مراجعة جودة أوراق العمل والمهمة الرقابية (Engagement QA Checklist)"
      },
      {
        number: 9,
        title: "التحسين المستمر (Continuous Improvement & Innovation)",
        subtitle: "توظيف أدوات الأتمتة والذكاء الاصطناعي وتحديث أدلة العمل وتطوير مهارات الفريق الرقابي",
        icon: RefreshCw,
        deliverable: "خطة التحسين والتطوير السنوية المعتمدة (QAIP Continuous Improvement Plan)"
      }
    ]
  },
  {
    stepNumber: 14,
    tabKey: "capstone_simulation",
    title: "المرحلة 14: المشروع التطبيقي المتكامل ومختبر المحاكاة التفاعلية | Integrated Capstone Project & Field Simulators Lab",
    shortTitle: "14. المشروع التطبيقي ومختبر المحاكاة | Capstone & Simulators",
    colorName: "الأزرق الملكي التطبيقي",
    theme: {
      name: "الأزرق الملكي التطبيقي",
      activeClass: "bg-info text-white border-info shadow-md ring-2 ring-info/40 font-black",
      inactiveClass: "border-info/30 bg-info/5 text-info hover:bg-info/10 hover:border-info/50",
      iconBgActive: "bg-white/20 text-white",
      iconBgInactive: "bg-info/20 text-info",
      pillBg: "bg-info/20 text-info",
      accentText: "text-info"
    },
    tagline: "مشروع تطبيقي متكامل لممارسة المهنة عبر 14 خطوة إجرائية مع مختبر تفاعلي حي لأدوات الفحص الميداني: بناء RCM، احتساب العينات الإحصائية، محاكي المقابلات، مختبر مكافحة الاحتيال، صائغ الملاحظات الخماسية، ومحاكاة شركة الأمل الافتراضية (Digital Twin).",
    icon: Briefcase,
    badge: "المشروع التطبيقي الشامل • مختبر المحاكاة التفاعلي • حاسبة العينات • محاكي RCM والمقابلات • المستوى المتقدم ⚡",
    targetOutcome: "تمكين المراجع الداخلي من خوض تجربة الممارسة المهنية الحقيقية المتكاملة: من خلال الجمع الفريد بين خطوات المشروع التطبيقي الـ 14 لإعداد ملف المراجعة الشامل (Master Dossier) وبين مركز مختبرات المحاكاة الميدانية الحية (بناء RCM، حساب حجم العينات، محاكاة المقابلات والفحص التتبعي، كشف أدلة الاحتيال الرقمية، صياغة الملاحظات الخماسية، واحتساب الرأي الرقابي العام وفق معايير GIAS).",
    imageUrl: "/images/audit-map/step-14-capstone.webp",
    imageAlt: "المشروع التطبيقي المتكامل ومختبر المحاكاة التفاعلية الميدانية",
    imageCaption: "المشروع التطبيقي الشامل ومختبر الأدوات والمحاكاة التفاعلية للمراجعة الداخلية",
    imageDetails: "بيئة تدريب وتطبيق مهنية استثنائية تجمع بين ملف المشروع التطبيقي المتكامل (14 خطوة) وحزمة أدوات ومختبرات المحاكاة الحية لإتقان مهارات الفحص وإعداد أوراق العمل والتقارير التنفيذية.",
    specializedAxes: [
      {
        number: 1,
        title: "استلام التكليف ودراسة المنشأة ورسم دورة العمل | Mandate, Context & Process Mapping",
        subtitle: "استلام خطاب التكليف، تحليل نموذج وسياق الأعمال، ورسم خريطة تدفق الإجراءات (Flowcharts) وتوثيق جولة المسح الشامل",
        icon: Briefcase,
        deliverable: "خطاب التكليف ومذكرة سياق الأعمال وخريطة تدفق دورة العمل"
      },
      {
        number: 2,
        title: "بناء مصفوفة RCM وبرنامج التدقيق ومختبر المحاكاة | RCM Formulation & Simulators Lab",
        subtitle: "صياغة مصفوفة RCM المتكاملة عبر المولد التفاعلي، تقييم ملاءمة التصميم، وتصميم خطوات برنامج التدقيق الميداني",
        icon: SlidersHorizontal,
        deliverable: "مصفوفة المخاطر والرقابة الحية (Enterprise RCM) وبرنامج الفحص"
      },
      {
        number: 3,
        title: "تنفيذ الاختبارات وفحص العينات واكتشاف الاحتيال | Sampling, Testing & Fraud Forensics",
        subtitle: "احتساب حجم العينات الإحصائية بالحاسبة، إجراء اختبارات TOD/TOE، تحليل البيانات CAATs، ومحاكاة التحقيق الجنائي الرقمي",
        icon: Target,
        deliverable: "أوراق عمل فحص العينات وتقرير مختبر التحقيق الجنائي"
      },
      {
        number: 4,
        title: "صياغة الملاحظات الخماسية والتقرير الختامي والمتابعة | 5 C's Findings, Opinion & CAP",
        subtitle: "صياغة أركان الملاحظة الخمسة بالصائغ الذكي، احتساب الرأي الرقابي العام، قيادة الاجتماع الختامي، وإطلاق خطة المتابعة والأثر المالي",
        icon: Award,
        deliverable: "ملف المراجعة الشامل (Master Dossier) وتقرير المراجعة النهائي"
      }
    ]
  },
  {
    stepNumber: 15,
    tabKey: "quality_assurance",
    title: "المرحلة 15: تقييم الجودة والاعتماد المهني | Quality Assessment & Accreditation (QAIP & EQA)",
    shortTitle: "15. تقييم الجودة والاعتماد المهني | Quality Assessment & QAIP",
    colorName: "الزمردي للجودة والاعتماد",
    theme: {
      name: "الزمردي للجودة والاعتماد",
      activeClass: "bg-success text-success-foreground border-success shadow-md ring-2 ring-success/40 font-black",
      inactiveClass: "border-success/30 bg-success/5 text-success hover:bg-success/10 hover:border-success/50",
      iconBgActive: "bg-success-foreground/20 text-success-foreground",
      iconBgInactive: "bg-success/20 text-success",
      pillBg: "bg-success/20 text-success",
      accentText: "text-success"
    },
    tagline: "المحطة الختامية لمسار التأهيل المهني: برنامج ضمان وتحسين الجودة (QAIP)، التقييم الذاتي المستمر، الاستعداد للتقييم الخارجي المستقل (EQA)، استحقاق شارة التوافق العام (Generally Conforms)، ورفع التقرير النهائي للجنة المراجعة.",
    icon: Award,
    badge: "إطار برنامج QAIP • التقييم الداخلي المستمر • جاهزية فحص EQA • شارة التوافق GC • محطة الختام والتقييم 🏆",
    targetOutcome: "تتويج مسار التأهيل المهني بإتقان حوكمة جودة المراجعة الداخلية ونيل الاعتماد: تأسيس ومتابعة مؤشرات أداء برنامج QAIP، قيادة التقييمات الذاتية الدورية والمستمرة وفق معايير GIAS 2024 (المجال 4 المبدأ 12)، استيفاء شروط الفحص الخارجي EQA لنيل تصنيف التوافق العام (Generally Conforms)، وتأكيد القيمة المضافة لنشاط المراجعة أمام لجنة المراجعة ومجلس الإدارة.",
    imageUrl: "/images/audit-map/step-7-quality.webp",
    imageAlt: "تقييم الجودة والاعتماد المهني وبرنامج QAIP ومحطة الختام",
    imageCaption: "تقييم الجودة والاعتماد المهني (QAIP & EQA) – المحطة الختامية الكبرى لمسار المراجعة الداخلية",
    imageDetails: ENABLE_CERTIFICATE_FEATURE
      ? "المحطة الختامية رقم 15 لمسار التأهيل المهني الشامل: تقييم وضمان جودة أعمال المراجعة، استعراض درع التوافق العام (Generally Conforms)، واستلام الشهادة المهنية المعتمدة لختام المسار."
      : "المحطة الختامية رقم 15 لمسار التأهيل المهني الشامل: تقييم وضمان جودة أعمال المراجعة، واستعراض درع التوافق العام (Generally Conforms) لختام المسار.",
    specializedAxes: [
      {
        number: 1,
        title: "تصميم وتفعيل برنامج ضمان الجودة | Designing & Activating QAIP Framework",
        subtitle: "بناء إطار الجودة المتكامل ومؤشرات الأداء المتوازنة (KPIs) وتقييم العمليات",
        icon: ShieldCheck,
        deliverable: "وثيقة إطار برنامج ضمان وتحسين الجودة المعتمدة"
      },
      {
        number: 2,
        title: "التقييمات الداخلية المستمرة والدورية | Ongoing & Periodic Internal Quality Assessments",
        subtitle: "المراقبة الإشرافية المستمرة على أوراق العمل والتقييم الذاتي السنوي للمجالات الخمسة",
        icon: CheckCircle2,
        deliverable: "سجل المراقبة المستمرة وتقرير التقييم الذاتي السنوي"
      },
      {
        number: 3,
        title: "الاستعداد للتقييم الخارجي والاعتماد (EQA Readiness & Accreditation)",
        subtitle: "استيفاء متطلبات الفحص الخارجي كل 5 سنوات واستحقاق شارة التوافق المهني (GC)",
        icon: Award,
        deliverable: "ملف الجاهزية للتقييم الخارجي المستقل (EQA Readiness Pack)"
      },
      {
        number: 4,
        title: "خطة التحسين المستمر والتقرير السنوي للجنة المراجعة (Remediation & Board QAIP Report)",
        subtitle: "معالجة فجوات الجودة، خطة تطوير وتحديث إدارة المراجعة، ورفع التقرير السنوي للمجلس",
        icon: TrendingUp,
        deliverable: "خطة التحسين المستمر والتقرير السنوي المعتمد للجنة المراجعة"
      }
    ]
  }

];

export interface StandardsDomain {
  domain: string;
  eng: string;
  principles: string;
  stages: string;
}

export const STANDARDS_DOMAINS: StandardsDomain[] = [
  {
    domain: "المجال الأول والثاني: الأخلاقيات والمهنية",
    eng: "Domain 1 & 2: Purpose & Ethics",
    principles: "المبادئ 1 - 5: النزاهة، الاستقلالية والموضوعية، الكفاءة والعناية المهنية الواجبة، والسرية.",
    stages: "المرحلة 1: التأسيس والحوكمة • كافة إدارات التدقيق"
  },
  {
    domain: "المجال الثالث: حوكمة وظيفة المراجعة الداخلية",
    eng: "Domain 3: Governing the Function",
    principles: "المبادئ 6 - 8: تفويض الصلاحيات، مسؤوليات المجلس ولجنة المراجعة، وميثاق المراجعة.",
    stages: "المرحلة 1: التأسيس والتفويض • لجنة المراجعة"
  },
  {
    domain: "المجال الرابع: إدارة وظيفة المراجعة الداخلية",
    eng: "Domain 4: Managing the Function",
    principles: "المبادئ 9 - 12: إدارة الموارد، التخطيط السنوي المبني على المخاطر، التنسيق وتوكيد الجودة QAIP.",
    stages: "المرحلة 2 و 3 و 7: مجتمع المراجعة، الخطة، والجودة"
  },
  {
    domain: "المجال الخامس: تنفيذ خدمات المراجعة الداخلية",
    eng: "Domain 5: Performing Services",
    principles: "المبادئ 13 - 15: التخطيط الميداني، أوراق العمل والأدلة، صياغة الملاحظات، والتقارير ومتابعة الإغلاق.",
    stages: "المراحل 4 و 5 و 6: التخطيط، الميداني، والتقارير"
  },
  {
    domain: "إطار إدارة المخاطر المؤسسية: COSO ERM 2017",
    eng: "Enterprise Risk Management Framework",
    principles: "الحوكمة والثقافة، الاستراتيجية، الأداء، المراجعة والتقييم، والمعلومات والتواصل المستمر.",
    stages: "المرحلة 2 و 3: تقييم المخاطر والمجتمع ومصفوفة RCM"
  },
  {
    domain: "أطر الحوكمة المؤسسية ومعايير الأيزو (ISO 19011 / ISO 31000)",
    eng: "Corporate Governance & ISO Internal Audit Guidelines",
    principles: "ميثاق واختصاصات لجنة المراجعة، إدارة المخاطر، سياسة تعارض المصالح، وإرشادات تدقيق أنظمة الإدارة الرقابية.",
    stages: "المرحلة 1 و 6: الحوكمة، تقارير المجلس، واجتماعات اللجان"
  }
];

export interface VaultTemplate {
  id: string;
  title: string;
  stage: string;
  format: string;
  desc: string;
}

export const VAULT_TEMPLATES: VaultTemplate[] = [
  { id: "TMP-01", title: "ميثاق المراجعة الداخلية النموذجي", stage: "المرحلة 1", format: "DOCX / PDF", desc: "صيغة ميثاق معتمدة تضمن التبعية المزدوجة والحق المطلق في الاطلاع." },
  { id: "TMP-02", title: "سجل حصر مجتمع المراجعة (Audit Universe)", stage: "المرحلة 2", format: "XLSX", desc: "جدول بيانات لحصر الكيانات والأنشطة والأنظمة وتصنيف دورية التدقيق." },
  { id: "TMP-03", title: "مصفوفة تقييم وتحليل المخاطر المؤسسية", stage: "المرحلة 2", format: "XLSX", desc: "معادلات حساب الخطر المتأصل والمتبقي مع تلوين الخريطة الحرارية آلياً." },
  { id: "TMP-04", title: "وثيقة خطة المراجعة السنوية (RBAAP)", stage: "المرحلة 3", format: "DOCX / PPTX", desc: "قالب العرض التنفيذي السنوي المرفوع للجنة المراجعة مشفوعاً بمذكرة التبرير." },
  { id: "TMP-05", title: "موازنة ساعات وموارد فريق التدقيق", stage: "المرحلة 3", format: "XLSX", desc: "حاسبة الطاقة الاستيعابية السنوية وتوزيع الساعات على المهام والاحتياط." },
  { id: "TMP-06", title: "إشعار بدء المهمة الميدانية (Engagement Memo)", stage: "المرحلة 4", format: "DOCX", desc: "خطاب رسمي للإدارة المعنية بتحديد النطاق والفريق والجدول الزمني." },
  { id: "TMP-07", title: "مصفوفة المخاطر والضوابط المعيارية (RCM)", stage: "المرحلة 4", format: "XLSX", desc: "ربط الأهداف بالمخاطر وتحديد فحص التصميم والتشغيل وطريقة المعاينة." },
  { id: "TMP-08", title: "ورقة العمل الميدانية النموذجية (Audit Workpaper)", stage: "المرحلة 5", format: "DOCX / XLSX", desc: "هيكل توثيق الفحص: الهدف، النطاق، الإجراء، النتيجة، والاستنتاج المعتمد." },
  { id: "TMP-09", title: "محضر الاجتماع الختامي (Exit Conference)", stage: "المرحلة 6", format: "DOCX", desc: "توثيق مناقشة الملاحظات مع الإدارة وحصر ردودهم المكتوبة والمواعيد." },
  { id: "TMP-10", title: "تقرير المراجعة الداخلية النهائي التنفيذي", stage: "المرحلة 6", format: "DOCX / PPTX", desc: "صياغة التقرير المتوازن مع تصنيف المخاطر وخطة العمل التصحيحية." },
  { id: "TMP-11", title: "سجل متابعة إغلاق الملاحظات (Follow-up Tracker)", stage: "المرحلة 6", format: "XLSX", desc: "تتبع حالة تنفيذ خطط العمل وتوثيق أدلة الإغلاق ونسب الإنجاز." },
  { id: "TMP-12", title: "دليل فحص برنامج ضمان الجودة (QAIP Manual)", stage: "المرحلة 7", format: "DOCX / PDF", desc: "إجراءات التقييم الدوري الداخلي وخطة التحسين المستمر CIP بأبعادها التسعة." }
];

export interface CiaQuizItem {
  id: number;
  cat: string;
  q: string;
  opts: string[];
  correct: number;
  explain: string;
}

export const CIA_QUIZ: CiaQuizItem[] = [
  {
    id: 1,
    cat: "الحوكمة والتبعية",
    q: "1. لمن يتبع رئيس المراجعة التنفيذي (CAE) وظيفياً وإدارياً وفق المعايير العالمية ومعايير الحوكمة؟",
    opts: ["وظيفياً وإدارياً للرئيس التنفيذي للشركة (CEO)", "وظيفياً للجنة المراجعة ومجلس الإدارة، وإدارياً للرئيس التنفيذي", "وظيفياً للمدير المالي التنفيذي (CFO)", "وظيفياً للمراجع الخارجي المستقل"],
    correct: 1,
    explain: "التبعية الوظيفية للجنة المراجعة تضمن الاستقلالية والموضوعية الكاملة، بينما التبعية الإدارية للرئيس التنفيذي تقتصر على العمليات التشغيلية اليومية."
  },
  {
    id: 2,
    cat: "الحوكمة والتبعية",
    q: "2. ما هو المستند الرسمي المعتمد الذي يمنح إدارة المراجعة الداخلية شرعيتها وسلطتها وحق الاطلاع غير المقيد على السجلات؟",
    opts: ["ميثاق المراجعة الداخلية (Audit Charter) المعتمد من مجلس الإدارة", "الهيكل التنظيمي للموارد البشرية", "مذكرة التفاهم السنوية مع الإدارة التنفيذية", "خطة العمليات التشغيلية"],
    correct: 0,
    explain: "الميثاق (Audit Charter) هو الوثيقة الأساسية المُلزمة التي تحدد الغرض والسلطة والمسؤولية وحق الوصول غير المقيد لكافة الأصول والسجلات."
  },
  {
    id: 3,
    cat: "الفحص الميداني والضوابط",
    q: "3. ما هي المعادلة الأساسية المعتمدة لتقدير الخطر المتبقي (Residual Risk) بعد فحص واختبار الضوابط الرقابية؟",
    opts: ["الخطر المتبقي = الأثر + الاحتمالية", "الخطر المتبقي = الخطر المتأصل - كفاءة الضوابط الرقابية", "الخطر المتبقي = حجم العينة × عدد الانحرافات", "الخطر المتبقي = ساعات الفحص / عدد المراجعين"],
    correct: 1,
    explain: "الخطر المتبقي هو الخطر الصافي الذي تظل المنشأة معرضة له بعد أخذ الضوابط الرقابية القائمة وفاعليتها في الحسبان."
  },
  {
    id: 4,
    cat: "الفحص الميداني والضوابط",
    q: "4. في مجتمع مشتريات يتجاوز 10,000 أمر شراء سنوياً ومستوى ثقة مطلوب 95%، ما المنهجية الأنسب لاختبار الضوابط؟",
    opts: ["عينة إحصائية عشوائية أو طبقية (25 إلى 45 مفردة) تُمثل المجتمع تمثيلاً إحصائياً", "فحص شامل 100% لكافة الـ 10,000 أمر شراء", "فحص أول 3 أوامر شراء من بداية السنة فقط", "فحص المعاملات التي يحددها مدير المشتريات بنفسه"],
    correct: 0,
    explain: "تعتمد المعايير العينات الإحصائية التي توفر تأكيداً معقولاً بمستوى ثقة 95% دون الحاجة لتكلفة وجهد فحص المجتمع بالكامل."
  },
  {
    id: 5,
    cat: "الاحتيال والجرائم المالية",
    q: "5. عند رصد قيام موظف بإنشاء شركة موردة صورية باسم قريبه وترسية عقود عليها بأسعار مضاعفة، ما التصنيف الرقابي للمخطط؟",
    opts: ["تعارض مصالح واحتيال فواتير وشركات وهمية (Billing Scheme / Shell Company)", "خطأ محاسبي غير مقصود في قيد اليومية", "انخفاض عام في كفاءة سلاسل الإمداد", "تأخر عادي في الإقفال المالي"],
    correct: 0,
    explain: "تعتبر الشركات الوهمية وتعارض المصالح من أشهر جرائم الاحتيال المالي (ACFE) وتتطلب تحقيقاً جنائياً وإحالة للجهات المختصة."
  },
  {
    id: 6,
    cat: "الاحتيال والجرائم المالية",
    q: "6. ما هو المؤشر الأحمر (Red Flag) الأبرز في صلاحيات نظام ERP الذي ينبئ باختلاس محتمل غير مكتشف؟",
    opts: ["صلاحية مدمجة لمستخدم واحد تتيح له إضافة المورد واعتماد أمر الصرف والدفع (تضارب SOD)", "تغيير كلمة المرور بشكل دوري كل 90 يوماً", "حفظ النسخ الاحتياطية خارج المنشأة", "استخدام خاصية الدخول الموحد SSO"],
    correct: 0,
    explain: "جمع صلاحية إنشاء المورد مع اعتماد الدفع يُعد انتهاكاً خطيراً للفصل بين المهام المتعارضة (SOD) ويمثل نافذة احتيال كبرى."
  },
  {
    id: 7,
    cat: "التقارير وتوكيد الجودة",
    q: "7. ما هي العناصر الخمسة الذهبية الإلزامية لصياغة الملاحظة الرقابية المعيارية (The 5 C's)؟",
    opts: ["Condition (الحالة), Criteria (المعيار), Cause (السبب), Consequence (الأثر), Corrective Action (التوصية)", "Cost, Company, Capital, Cash, Compliance", "Charter, Committee, Chief, Controls, Checks", "Code, Category, Class, Count, Currency"],
    correct: 0,
    explain: "أركان الملاحظة الخمسة تضمن صياغة مقنعة تبين الفجوة بين الواقع والمأمول وجذر المشكلة والضرر وخطة المعالجة."
  },
  {
    id: 8,
    cat: "التقارير وتوكيد الجودة",
    q: "8. ما هي الدورية الإلزامية للخضوع للتقييم الخارجي المستقل لجودة المراجعة (EQA) وفق المعايير الدولية؟",
    opts: ["كل سنة مرة واحدة", "كل سنتين", "مرة واحدة على الأقل كل 5 سنوات بواسطة مقيم خارجي مؤهل ومستقل", "إجراء اختياري وليس إلزامي"],
    correct: 2,
    explain: "ينص معيار IIA 1312 والمجال الرابع على وجوب إجراء الفحص الخارجي المستقل كل 5 سنوات على الأقل للحفاظ على ترخيص الامتثال."
  }
];
