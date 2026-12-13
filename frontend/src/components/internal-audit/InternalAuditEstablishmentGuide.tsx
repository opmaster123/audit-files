// src/components/internal-audit/InternalAuditEstablishmentGuide.tsx
// Comprehensive Pedagogical Guide for Step 1: Internal Audit Department Establishment (Greenfield IA Setup)
// Designed for trainees to learn step-by-step how to start establishing an Internal Audit Department from scratch.
// Aligned with IIA Global Internal Audit Standards (GIAS 2024), COSO Frameworks, and Corporate Governance & ISO Standards.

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
  FileSignature,
  Calculator,
  SlidersHorizontal,
  DollarSign,
  Send,
  FileSpreadsheet,
  TrendingUp,
  Plus,
  RefreshCw,
  FileDown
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

import { STANDARDS_DOMAINS } from "@/data/internalAuditMapContent";
import {
  DEFAULT_GREENFIELD_PROFILE,
  generateGreenfieldDocuments,
  INITIAL_SETUP_ROADMAP_TASKS,
  INITIAL_READINESS_CHECKLIST
} from "@/components/smart-audit/smart-audit-greenfield-generator";
import {
  GreenfieldDocument,
  SetupRoadmapTask,
  ReadinessChecklistItem
} from "@/components/smart-audit/smart-audit-types";
import IndependenceEthicsSimulator from "@/components/internal-audit/IndependenceEthicsSimulator";

interface InternalAuditEstablishmentGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  onNavigateLevel?: (lvl: number) => void;
}

// 4 Comprehensive Foundation Axes with deep educational data
interface EstablishmentAxisDetail {
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: React.ElementType;
  iiaStandard: string;
  governanceStandard: string;
  whyItMatters: string;
  establishmentRole: string;
  actionSteps: string[];
  mandatoryRequirements: string[];
  keyPitfalls: string[];
  deliverable: string;
  deliverableDocKey: string;
  goldenQuestion: {
    question: string;
    answer: string;
  };
}

const ESTABLISHMENT_AXES: EstablishmentAxisDetail[] = [
  {
    number: 1,
    title: "المعايير العالمية الجديدة (IIA GIAS 2024) وأثرها على التأسيس",
    shortTitle: "المعايير العالمية 2024",
    subtitle: "المجالات الخمسة والمبادئ الـ 15 ومسؤوليات مجلس الإدارة ولجنة المراجعة الإلزامية",
    icon: Scale,
    iiaStandard: "المجال الثالث: حوكمة وظيفة المراجعة والمعايير 6.1 إلى 8.4",
    governanceStandard: "أطر الحوكمة المؤسسية المعتمدة وميثاق لجنة المراجعة الدولية",
    whyItMatters:
      "تعتبر معايير IIA GIAS 2024 الدستور التشريعي المرجعي للمهنة عالمياً؛ وتأسيس إدارة المراجعة دون الالتزام بها يحرم المنشأة من شهادات الامتثال والاعتماد المهني ويفقد تقاريرها المصداقية أمام هيئات الرقابة والمستثمرين.",
    establishmentRole:
      "تحديد الأساس الذي تُبنى عليه كافة سياسات الإدارة، وتعريف مجلس الإدارة بمسؤولياته الإلزامية تجاه دعم استقلالية المراجعة وتمكينها بموجب المجال الثالث (Domain 3).",
    actionSteps: [
      "مراجعة معايير IIA 2024 الخمسة وتحديد متطلبات التأسيس الخاصة بحوكمة الإدارة (Domain 3).",
      "إلزام المنشأة بالنص صراحة في ميثاقها ولوائحها على تطبيق المعايير العالمية للمراجعة الداخلية.",
      "تضمين مؤشرات مطابقة المعايير ضمن برنامج توكيد وتحسين الجودة المستمر (QAIP).",
      "مطابقة سياسات التأسيس مع متطلبات أطر الحوكمة الرقابية وأفضل الممارسات الدولية ومعايير الأيزو."
    ],
    mandatoryRequirements: [
      "النص الإلزامي في ميثاق الإدارة على الالتزام بالمعايير العالمية GIAS 2024.",
      "توثيق مسؤولية مجلس الإدارة ولجنة المراجعة في تمكين الإدارة والإشراف عليها.",
      "اعتماد إطار مهني معتمد لإجراء التقييم الخارجي المستقل للجودة كل 5 سنوات (EQA)."
    ],
    keyPitfalls: [
      "الاعتماد على المعايير القديمة وتجاهل متطلبات حوكمة مجلس الإدارة الصريحة في إصدار 2024.",
      "التعامل مع المعايير كنصوص نظرية دون تضمينها في دليل الإجراءات اليومية وأوراق العمل.",
      "عدم توضيح الفارق للإدارة التنفيذية بين متطلبات التأكيد الإلزامي والاستشارات الاختيارية."
    ],
    deliverable: "وثيقة المرجعية المعيارية وقرار تبني معايير GIAS 2024",
    deliverableDocKey: "doc-greenfield-01",
    goldenQuestion: {
      question: "ما الفرق الأساسي الذي أحدثته معايير 2024 فيما يخص حوكمة وتأسيس الإدارة؟",
      answer:
        "خصصت معايير 2024 مجبراً كاملاً (المجال 3) يوضح مسؤوليات مجلس الإدارة ولجنة المراجعة تجاه تمكين ودعم وتسهيل استقلالية رئيس المراجعة التنفيذي ومساءلته، بعدما كانت تركز في الماضي على مسؤوليات المراجع الداخلي فقط."
    }
  },
  {
    number: 2,
    title: "ميثاق المراجعة والتبعية المزدوجة (Audit Charter & Dual Reporting)",
    shortTitle: "الميثاق والتبعية المزدوجة",
    subtitle: "الدستور التأسيسي للإدارة وتثبيت التبعية الوظيفية للجنة والإدارية للرئيس التنفيذي",
    icon: Building2,
    iiaStandard: "المعيار 6.1 (التفويض) والمعيار 6.2 (الاستقلالية التنظيمية)",
    governanceStandard: "أطر الحوكمة المؤسسية المعتمدة وميثاق لجنة المراجعة الدولية",
    whyItMatters:
      "الميثاق هو الصك النظامي الذي يمنح الإدارة وجودها الرسمي وسلطاتها التامة للاطلاع على المستندات ومقابلة الموظفين والاستفسار منهم؛ والتبعية المزدوجة هي الإطار الحامي لحياد وموضوعية المراجعين من أي ضغوط أو تضارب مصالح.",
    establishmentRole:
      "الفصل القاطع بين التبعية الوظيفية (Functional) للجنة المراجعة لمنع أي تدخل تنفيذي في التقارير أو النطاق أو التعيين، والتبعية الإدارية (Administrative) للرئيس التنفيذي للتسهيلات اللوجستية الروتينية.",
    actionSteps: [
      "صياغة مسودة ميثاق المراجعة الداخلية (Audit Charter) متضمناً الغرض، السلطات، المسؤوليات، ونطاق العمل.",
      "النص على حق الوصول الكامل وغير المقيد (Unrestricted Access) لكافة السجلات والأصول والأنظمة والأفراد.",
      "حظر تكليف إدارة المراجعة بأي أعمال أو لجان تشغيلية (مثل مسك الدفاتر أو لجان الشراء).",
      "عرض الميثاق على لجنة المراجعة لمناقشته، ثم رفعه لمجلس الإدارة لاعتماده رسمياً وتوقيع محضر الاعتماد."
    ],
    mandatoryRequirements: [
      "اعتماد الميثاق رسمياً بقرار من مجلس الإدارة بناءً على توصية لجنة المراجعة.",
      "تبعية الـ CAE وظيفياً للجنة المراجعة (التعيين، تقييم الأداء، المكافآت، الخطة، التقارير).",
      "المراجعة السنوية الدورية للميثاق وتحديثه وتعميمه على الإدارات التنفيذية."
    ],
    keyPitfalls: [
      "جعل تقييم أداء رئيس المراجعة أو مكافأته السنوية مرتبطة بالرئيس التنفيذي.",
      "عدم النص الصريح على حق الوصول غير المحدود مما يعطي بعض الإدارات ذريعة حجب المعلومات الحساسة.",
      "تكليف المراجعين بمهام رقابة تشغيلية يومية، مما يسقط استقلاليتهم ويجعلهم يراجعون أعمالهم مستقبلاً."
    ],
    deliverable: "ميثاق المراجعة الداخلية المعتمد بقرار مجلس الإدارة (Audit Charter)",
    deliverableDocKey: "doc-greenfield-01",
    goldenQuestion: {
      question: "ماذا تفعل إذا رفض الرئيس التنفيذي إدراج ملاحظة حرجة في التقرير المرفوع للجنة المراجعة؟",
      answer:
        "يتم رفض الشطب بحزم؛ لأن التبعية الوظيفية حصرية للجنة المراجعة. ويتم إدراج الملاحظة كاملة بصيغة العناصر الخمسة (5 C's) مع إعطاء الإدارة التنفيذية حق توثيق وجهة نظرها وخطة التصحيح المقترحة في نفس التقرير."
    }
  },
  {
    number: 3,
    title: "أطر الرقابة الداخلية وإدارة المخاطر (COSO IC & ERM والخطوط الثلاثة)",
    shortTitle: "أطر الرقابة وإدارة المخاطر",
    subtitle: "مكونات COSO الـ 5، ونموذج الخطوط الثلاثة (The Three Lines Model)، ومصفوفات RCM",
    icon: ShieldCheck,
    iiaStandard: "المجال الرابع: إدارة وظيفة المراجعة والمعيار 9.1 و 9.2",
    governanceStandard: "إطار الرقابة الداخلية كوزو (COSO IC) وإدارة المخاطر المؤسسية (ISO 31000 / ERM)",
    whyItMatters:
      "لا تستطيع المراجعة الداخلية فحص بيئة الأعمال بدون لغة رقابية معيارية موحدة؛ فإطار COSO يحدد كيفية تقييم بيئة الرقابة، ونموذج الخطوط الثلاثة يمنع التداخل والازدواجية مع إدارات الالتزام والمخاطر.",
    establishmentRole:
      "تثبيت موقع المراجعة كـ «الخط الثالث المستقل» ضمن نموذج الخطوط الثلاثة يقدم تأكيداً موضوعياً للمجلس، والاعتماد على إطار COSO لتصميم مصفوفات المخاطر والضوابط (RCM) لكل إدارة.",
    actionSteps: [
      "مواءمة منهجية التأسيس مع مكونات COSO الخمسة: بيئة الرقابة، تقييم المخاطر، أنشطة الرقابة، المعلومات والاتصال، وأنشطة المتابعة.",
      "تحديد خطوط المسؤولية وفق نموذج الخطوط الثلاثة (الخط الأول: الإدارات التنفيذية، الخط الثاني: المخاطر والامتثال والجودة، الخط الثالث: المراجعة المستقلة).",
      "إعداد مصفوفة المخاطر والضوابط الرقابية النموذجية (Standard RCM Template) لتوزيعها على الدورات التشغيلية.",
      "تنسيق العمل مع مراقبي الخط الثاني لتجنب التكرار وضمان كفاءة التغطية الرقابية المؤسسية."
    ],
    mandatoryRequirements: [
      "تقييم فاعلية نظام الرقابة الداخلية للمنشأة سنوياً ورفع التقرير للجنة المراجعة بموجب أطر الحوكمة وكوسو (COSO).",
      "الحفاظ على الفصل التام بين أنشطة الخط الثاني (وضع الضوابط ومتابعتها) وأنشطة الخط الثالث (التأكيد المستقل).",
      "استخدام نموذج منهجي موثق لقياس درجات المخاطر المتأصلة والمتبقية (Impact x Likelihood)."
    ],
    keyPitfalls: [
      "قيام المراجعة الداخلية بتصميم أو تطبيق الضوابط الرقابية نيابة عن الإدارات التنفيذية.",
      "تجاهل التنسيق مع إدارة المخاطر والامتثال مما يؤدي إلى إرهاق الإدارات التشغيلية بطلبات متكررة.",
      "حصر التدقيق في النواحي المالية والمحاسبية وتجاهل المخاطر التشغيلية والسيبرانية والاستراتيجية."
    ],
    deliverable: "مصفوفة مواءمة الحوكمة وأطر الرقابة والخطوط الثلاثة",
    deliverableDocKey: "doc-greenfield-04",
    goldenQuestion: {
      question: "هل يحق لإدارة المراجعة الداخلية وضع سياسات المشتريات أو اعتماد الموردين؟",
      answer:
        "قطعاً لا؛ وضع السياسات واعتماد الموردين هو مسؤولية تشغيلية بحتة للإدارة التنفيذية والخط الأول/الثاني. دور المراجعة ينحصر في تقييم كفاية السياسة واختبار مدى الالتزام بها وفاعلية الضوابط الموضوعة."
    }
  },
  {
    number: 4,
    title: "مدونة السلوك المهني والموضوعية والسرية (Ethics, Objectivity & Confidentiality)",
    shortTitle: "الأخلاقيات والنزاهة والسرية",
    subtitle: "المبادئ الأخلاقية الأربعة، فترات الحجر التجميدي، وإقرارات عدم تضارب المصالح",
    icon: Award,
    iiaStandard: "المجال الثاني: الأخلاقيات والمهنية (المبادئ 1 إلى 5 والمعايير 1.1 - 5.2)",
    governanceStandard: "سياسة تجنب تضارب المصالح ومدونة الأخلاقيات المهنية الصادرة عن IIA",
    whyItMatters:
      "الاستقلالية الذهنية والموضوعية والنزاهة هي رأس مال المراجع الداخلي؛ فإن لم يكن نزيهاً ومحايداً وحافظاً لسرية البيانات الحساسة، تفقد كل نتائج وتوصيات الإدارة قيمتها وثقة أصحاب المصلحة.",
    establishmentRole:
      "إلزام كادر الإدارة بالامتناع عن مراجعة أي أنشطة كان لهم بها صلة سابقة، وحفظ سرية أسرار المنشأة، والتوقيع السنوي على وثائق عدم تضارب المصالح.",
    actionSteps: [
      "إصدار مدونة قواعد السلوك المهني الخاصة بإدارة المراجعة الداخلية وتعميمها على الكادر.",
      "إلزام جميع المراجعين بتوقيع إقرار النزاهة والسرية وعدم تضارب المصالح عند التعيين وسنوياً وقبل كل مهمة فحص.",
      "تطبيق فترة الحجر التجميدي (Cooling-off Period) لمدة لا تقل عن 12 شهراً لأي مراجع كان يشغل منصباً تنفيذياً قبل مراجعة إدارته السابقة.",
      "وضع آلية إبلاغ وتصعيد محمية في حال تعرض أي مراجع لمحاولة رشوة أو ضغط أو إغراء مهني."
    ],
    mandatoryRequirements: [
      "توقيع سنوي موثق لإقرارات عدم تضارب المصالح من كافة المراجعين ورفعه للجنة المراجعة.",
      "إفصاح المراجع الفوري كتابةً عن أي شبهة تعارض مصالح قرابة أو استثمار أو عمل سابق.",
      "حظر إفشاء أي معلومات اطلعت عليها المراجعة الداخلية لأي طرف خارج قنوات الإبلاغ المعتمدة."
    ],
    keyPitfalls: [
      "مراجعة الموظف المنقول للمراجعة لأعمال إدارته السابقة قبل مرور عام كامل على الأقل.",
      "قبول هدايا أو ضيافات غير معتادة من الإدارات الخاضعة للتدقيق قد تؤثر على الحياد الذهني.",
      "تسريب مسودات التقارير أو البيانات المالية السرية قبل اعتمادها وإصدارها رسمياً."
    ],
    deliverable: "سجل إقرارات الاستقلالية والسرية ومدونة الأخلاقيات الموقعة",
    deliverableDocKey: "doc-greenfield-07",
    goldenQuestion: {
      question: "انتقل محاسب أول إلى إدارة المراجعة الداخلية، متى يحق له المشاركة في مراجعة القيود المحاسبية؟",
      answer:
        "لا يحق له مراجعة القيود أو الحسابات التي شارك في إعدادها أو اعتمادها إلا بعد مرور 12 شهراً على الأقل (Impairment Rule)، ويجب عليه الإفصاح كتابة لمدير المراجعة حتى يتم تكليفه بمهام في إدارات أخرى خلال هذه الفترة."
    }
  }
];

// 5 Chronological Foundation Phases for Blueprint Tab
interface EstablishmentPhase {
  phaseNumber: number;
  title: string;
  engTitle: string;
  duration: string;
  objective: string;
  icon: React.ElementType;
  steps: {
    title: string;
    description: string;
    keyDeliverable: string;
  }[];
  pitfalls: string[];
  successIndicator: string;
}

const ESTABLISHMENT_PHASES: EstablishmentPhase[] = [
  {
    phaseNumber: 1,
    title: "المرحلة الأولى: الشرعية والتفويض والحوكمة",
    engTitle: "Mandate, Governance & Charter",
    duration: "الأيام 1 - 20",
    objective: "انتزاع الشرعية القانونية والدستورية للإدارة من أعلى سلطة في المنشأة وضمان استقلاليتها قبل الشروع في أي عمل.",
    icon: Building2,
    steps: [
      {
        title: "استصدار قرار التكليف وتفويض الحوكمة",
        description: "صدور قرار رسمي من مجلس الإدارة ولجنة المراجعة بتأسيس الإدارة وتعيين رئيس المراجعة التنفيذي (CAE).",
        keyDeliverable: "قرار مجلس الإدارة بالتأسيس والتعيين"
      },
      {
        title: "صياغة ميثاق المراجعة الداخلية (Audit Charter)",
        description: "صياغة الميثاق وفق معايير GIAS 2024 متضمناً الغرض، السلطات، المسؤوليات، وحق الوصول غير المقيد.",
        keyDeliverable: "مسودة ميثاق المراجعة المعتمدة"
      },
      {
        title: "تثبيت خطوط التبعية المزدوجة ومصفوفة الصلاحيات",
        description: "توثيق التبعية الوظيفية للجنة المراجعة والإدارية للرئيس التنفيذي في مصفوفة تفويض الصلاحيات (DOA).",
        keyDeliverable: "مصفوفة خطوط التبعية والصلاحيات المعتمدة"
      },
      {
        title: "اعتماد ميثاق لجنة المراجعة المنبثقة عن المجلس",
        description: "التأكد من اعتماد ميثاق لجنة المراجعة من الجمعية العامة متوافقاً مع متطلبات المادة 54 من لائحة الحوكمة.",
        keyDeliverable: "ميثاق لجنة المراجعة المعتمد من الجمعية"
      }
    ],
    pitfalls: [
      "البدء في إجراء تدقيقات ميدانية قبل اعتماد الميثاق رسمياً من المجلس.",
      "جعل مسمى الوظيفة تابعاً للمدير المالي أو مدير العمليات بدلاً من الاستقلالية التامة."
    ],
    successIndicator: "توقيع رئيس مجلس الإدارة ورئيس لجنة المراجعة على ميثاق المراجعة الداخلية المعتمد."
  },
  {
    phaseNumber: 2,
    title: "المرحلة الثانية: نموذج التشغيل والهيكل التنظيمي والموازنة",
    engTitle: "Operating Model, Staffing & Budget",
    duration: "الأيام 21 - 40",
    objective: "تحديد النموذج الأنسب لتشغيل الإدارة، ورسم الهيكل الوظيفي، واستقطاب الكفاءات، واعتماد الميزانية التقديرية المستقلة.",
    icon: Users,
    steps: [
      {
        title: "اختيار نموذج التشغيل الأمثل (Operating Model)",
        description: "المفاضلة بين النموذج الداخلي الكامل (In-House)، أو النموذج المشترك (Co-Sourcing) لتغطية التخصصات النادرة، أو التعهيد.",
        keyDeliverable: "دراسة نموذج التشغيل المعتمد"
      },
      {
        title: "تصميم الهيكل التنظيمي وبطاقات الوصف الوظيفي",
        description: "رسم الهيكل (CAE، مدراء مراجعة، مراجعين ماليين وتشغيليين وتقنيين) وتحديد متطلبات المؤهلات المهنية (CIA, CISA, SOCPA).",
        keyDeliverable: "الهيكل التنظيمي وتوصيف بطاقات الوظائف"
      },
      {
        title: "إعداد الميزانية التقديرية التأسيسية والتشغيلية (Budget)",
        description: "حساب تكاليف الكوادر، الاستشارات التخصصية، الاشتراكات المهنية، والبرمجيات، وفتح مركز تكلفة مالي مستقل.",
        keyDeliverable: "الميزانية المعتمدة ورمز مركز التكلفة المستقل"
      },
      {
        title: "استقطاب الكوادر والتعاقد مع بيت الخبرة المشترك",
        description: "إجراء مقابلات الكفاءة وتعيين المراجعين وتوقيع اتفاقية الشراكة للنموذج المشترك لتغطية تدقيق الأمن السيبراني.",
        keyDeliverable: "عقود التوظيف واتفاقية الـ Co-sourcing"
      }
    ],
    pitfalls: [
      "الاستعانة بمراجعين ذوي خلفية محاسبية فقط وإغفال تدقيق أمن المعلومات وسلاسل الإمداد.",
      "عدم تخصيص ميزانية كافية للتطوير المهني المستمر وحيازة الشهادات التخصصية."
    ],
    successIndicator: "تسكين الكادر الأساسي واعتماد ميزانية الإدارة المستقلة في النظام المالي للشركة."
  },
  {
    phaseNumber: 3,
    title: "المرحلة الثالثة: الأدلة المنهجية والمعايير الأخلاقية",
    engTitle: "Methodology Manual & Ethics",
    duration: "الأيام 41 - 60",
    objective: "بناء المنظومة المعيارية الإجرائية التي يسير عليها المراجعون، وتوحيد قوالب العمل، وتأكيد قواعد النزاهة والموضوعية.",
    icon: BookOpen,
    steps: [
      {
        title: "إعداد دليل سياسات وإجراءات المراجعة (IA Manual)",
        description: "توثيق دورة المراجعة الكاملة: من التخطيط والمذكرة الافتتاحية حتى كتابة التقرير النهائي ومتابعة التوصيات.",
        keyDeliverable: "دليل المراجعة الداخلية المعتمد (Manual)"
      },
      {
        title: "تفعيل مدونة السلوك وإقرارات عدم تضارب المصالح",
        description: "إلزام جميع المراجعين بتوقيع إقرارات النزاهة والسرية السنوية وسياسة فترات الحجر التجميدي (Cooling-off).",
        keyDeliverable: "سجل إقرارات النزاهة والموضوعية الموقعة"
      },
      {
        title: "توحيد قوالب أوراق العمل ومصفوفة الـ RCM",
        description: "إعداد نماذج برامج الفحص، ومصفوفات المخاطر والضوابط (RCM)، ومحاضر المقابلات الميدانية (Walkthrough).",
        keyDeliverable: "حزمة قوالب أوراق العمل المعيارية"
      },
      {
        title: "اعتماد هيكل صياغة الملاحظات الخماسي (5 C's)",
        description: "تدريب الفريق على الصياغة الاحترافية: الحالة (Condition)، المعيار (Criteria)، السبب (Cause)، الأثر (Consequence)، والتوصية (Action).",
        keyDeliverable: "نموذج صياغة الملاحظات الخماسي المعتمد"
      }
    ],
    pitfalls: [
      "نسخ دليل إجراءات لشركة أخرى دون تخصيصه لطبيعة مخاطر ونشاط وحجم منشأتك.",
      "إغفال تدريب الفريق على كيفية استنتاج السبب الجذري (Root Cause) للملاحظات."
    ],
    successIndicator: "اعتماد الدليل الإجرائي المكتبي وتوقيع 100% من أعضاء الفريق على إقرارات النزاهة والسرية."
  },
  {
    phaseNumber: 4,
    title: "المرحلة الرابعة: البنية التقنية وأدوات الفحص والتحليل",
    engTitle: "Digital Infrastructure & CAATs",
    duration: "الأيام 61 - 75",
    objective: "تسليح الفريق بالأدوات التكنولوجية الحديثة لإدارة أوراق العمل إلكترونياً، وتحليل البيانات الشاملة، وحماية الأدلة.",
    icon: ShieldCheck,
    steps: [
      {
        title: "تهيئة نظام إدارة أوراق العمل وأدلة المراجعة (AMS)",
        description: "إعداد منصة سحابية أو داخلية مشفرة لأرشفة خطوات التدقيق، والتواقيع الإلكترونية للمشرفين، ومتابعة المهام.",
        keyDeliverable: "نظام أوراق العمل الإلكترونية المهيأ"
      },
      {
        title: "تفعيل أدوات فحص وتحليل البيانات الشاملة (CAATs)",
        description: "ربط أدوات تحليل البيانات (SQL, Python, Power BI, ACL) بقواعد بيانات المنشأة لفحص 100% من العمليات بدلاً من العينات العشوائية.",
        keyDeliverable: "محرك تحليلات البيانات وفحص الاستثناءات"
      },
      {
        title: "إنشاء خزينة الأدلة الرقمية المشفرة (Evidence Vault)",
        description: "تأمين بيئة لحفظ المستندات الثبوتية وأدلة الفحص الجنائي ببصمات SHA-256 وسجل حيازة الأدلة (Chain of Custody).",
        keyDeliverable: "بوابة الأدلة الرقمية المشفرة المعتمدة"
      },
      {
        title: "برمجة اختبارات قانون بنفورد ومؤشرات الاحتيال الحمراء",
        description: "تطبيق خوارزميات رصد الشذوذ في أرقام الفواتير وأوامر الشراء لتحديد مؤشرات التلاعب المالي قبل بدء النزول الميداني.",
        keyDeliverable: "محاكي كشف الاحتيال وقانون بنفورد الرقمي"
      }
    ],
    pitfalls: [
      "الاستمرار في استخدام ملفات Excel الورقية غير المحمية وسهلة التعديل لحفظ أوراق العمل.",
      "فشل الحصول على صلاحيات قراءة مباشرة (Read-Only) لقواعد بيانات ERP من إدارة التقنية."
    ],
    successIndicator: "إجراء أول اختبار فحص بيانات آلي واستخراج استثناءات بنجاح في بيئة اختبار مشفرة."
  },
  {
    phaseNumber: 5,
    title: "المرحلة الخامسة: مجتمع المراجعة والخطة السنوية والإطلاق",
    engTitle: "Audit Universe, Annual Plan & Launch",
    duration: "الأيام 76 - 90",
    objective: "حصر الكون الشامل، وبناء الخطة المبنية على المخاطر، وعقد ورش التوعية التنفيذية، وتدشين أول مهمة تجريبية.",
    icon: Rocket,
    steps: [
      {
        title: "حصر وتقسيم مجتمع المراجعة الشامل (Audit Universe)",
        description: "توثيق كافة الوحدات، الإدارات، الفروع، الشركات التابعة، والأنظمة التقنية القابلة للمراجعة دون أي استثناء.",
        keyDeliverable: "سجل مجتمع المراجعة الشامل الموثق"
      },
      {
        title: "تنفيذ التقييم الأولي للمخاطر وإعداد مصفوفة الأولويات",
        description: "حساب درجات المخاطر المتأصلة والمتبقية وترتيب الوحدات عبر الخريطة الحرارية (Heatmap 5x5).",
        keyDeliverable: "مصفوفة تصنيف المخاطر والخريطة الحرارية"
      },
      {
        title: "صياغة الخطة السنوية الأولى القائمة على المخاطر",
        description: "تحديد المهام المجدولة للعام الأول، وعدد الساعات التقديرية، وتوزيع الموارد، وعرضها على لجنة المراجعة للاعتماد.",
        keyDeliverable: "الخطة السنوية الأولى المعتمدة من اللجنة"
      },
      {
        title: "عقد ورش العمل التعريفية مع القيادة التنفيذية (Roadshow)",
        description: "الاجتماع بالرئيس التنفيذي ومدراء القطاعات لترسيخ مفهوم المراجعة كشريك قيمة مضافة استراتيجي وتوضيح بروتوكول التواصل.",
        keyDeliverable: "محاضر ورش العمل التمهيدية وبروتوكول التواصل"
      },
      {
        title: "إطلاق أول مهمة مراجعة استطلاعية تجريبية (Pilot Engagement)",
        description: "تنفيذ مهمة استطلاعية لاختبار الأدوات وقوالب التقرير والتواصل، وتوقيع محضر الجاهزية التشغيلية الرسمية.",
        keyDeliverable: "تقرير المهمة الاستطلاعية ومحضر الجاهزية"
      }
    ],
    pitfalls: [
      "إعداد خطة مراجعة عشوائية مكررة دون ربطها المباشر بتقييم المخاطر الاستراتيجية والتشغيلية.",
      "دخول الإدارات بعقلية البوليس السري بدلاً من الشراكة المهنية، مما يولد مقاومة وإخفاء للمعلومات."
    ],
    successIndicator: "اعتماد الخطة السنوية رسمياً من لجنة المراجعة وإصدار أول تقرير استطلاعي بنجاح."
  }
];

// Dual-Reporting Comparison Details
interface ReportingComparisonRow {
  aspect: string;
  functional: string;
  administrative: string;
  whyCrucial: string;
}

const DUAL_REPORTING_ROWS: ReportingComparisonRow[] = [
  {
    aspect: "الجهة المسؤولة المباشرة",
    functional: "لجنة المراجعة (Audit Committee) ومجلس الإدارة",
    administrative: "الرئيس التنفيذي (Chief Executive Officer)",
    whyCrucial: "يمنع أي تداخل بين الرقابة المستقلة والإدارة التنفيذية."
  },
  {
    aspect: "تعيين وإنهاء خدمات الـ CAE",
    functional: "صلاحية حصرية للجنة المراجعة ومجلس الإدارة (التعيين، التوصية بالعزل)",
    administrative: "لا يملك الرئيس التنفيذي أي سلطة لعزل أو تعيين رئيس المراجعة",
    whyCrucial: "حماية رئيس المراجعة من التهديد بالطرد عند كشفه لمخالفات تنفيذية جسيمة."
  },
  {
    aspect: "تقييم الأداء والمكافآت السنوية",
    functional: "تقييم الأداء المهني وتحديد الحوافز والزيادات بيد لجنة المراجعة فقط",
    administrative: "إبداء رأي استشاري غير ملزم بخصوص الالتزام بالنظم الإدارية العامة",
    whyCrucial: "منع استخدام المكافآت كأداة ضغط لتليين لهجة التقارير أو شطب الملاحظات."
  },
  {
    aspect: "ميثاق المراجعة الداخلية (Charter)",
    functional: "مراجعة واعتماد الميثاق وتعديلاته سنوياً من المجلس واللجنة",
    administrative: "الاطلاع وإبداء الملاحظات التشغيلية والتنسيقية فقط",
    whyCrucial: "ضمان بقاء صلاحيات الوصول المطلقة دون قيود تنفيذية."
  },
  {
    aspect: "خطة المراجعة السنوية المبنية على المخاطر",
    functional: "مناقشة واعتماد الخطة السنوية وأي تعديل جوهري يطرأ عليها",
    administrative: "التشاور ومشاركة أولويات العمل دون فرض أو إلغاء أي مهمة",
    whyCrucial: "منع الإدارة التنفيذية من توجيه المراجعة بعيداً عن مناطق الفساد أو الإخفاق."
  },
  {
    aspect: "تقارير المراجعة والملاحظات (Reports)",
    functional: "رفع التقارير الدورية ونتائج الفحص كاملة دون أي تعديل أو حجب",
    administrative: "استلام نسخة للمتابعة وتصحيح الملاحظات وتوثيق خطط العمل",
    whyCrucial: "الشفافية المطلقة أمام المجلس في الوقت المناسب."
  },
  {
    aspect: "الميزانية والموارد المالية",
    functional: "اعتماد الميزانية التقديرية التشغيلية المستقلة للإدارة",
    administrative: "تسهيل إجراءات الصرف المالي والمشتريات ضمن الموازنة المعتمدة",
    whyCrucial: "منع تجويع الإدارة مالياً لتعطيل استعانتها بالخبراء أو الأنظمة."
  },
  {
    aspect: "العمليات اللوجستية واليومية",
    functional: "لا تتدخل في الأمور الإدارية اليومية الروتينية",
    administrative: "اعتماد الإجازات الروتينية، تجهيز المكاتب، وتكنولوجيا الحاسوب",
    whyCrucial: "ضمان سلاسة التنسيق اليومي للعمل داخل مبنى المنشأة."
  }
];

// ---------------------------------------------------------------------------
// DOA QUIZ & BENCHMARK QUESTIONS
// ---------------------------------------------------------------------------
export interface DoaQuizQuestion {
  id: number;
  scenario: string;
  context: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const DOA_QUIZ_QUESTIONS: DoaQuizQuestion[] = [
  {
    id: 1,
    scenario: "اعتماد خطة المراجعة الداخلية السنوية والموازنة التقديرية للإدارة",
    context: "أعد رئيس المراجعة الداخلية (CAE) الخطة المبنية على المخاطر لعام 2026، وحدد احتياج الإدارة لـ 4 مراجعين جدد ورخصة برمجيات متخصصة.",
    options: [
      {
        id: "A",
        text: "لجنة المراجعة (Audit Committee) حصراً بصفتها المرجع الوظيفي الأعلى",
        isCorrect: true,
        explanation: "صحيح! وفق المعيار 6.1 ولائحة حوكمة الشركات (م 77)، تختص لجنة المراجعة باعتماد خطة المراجعة السنوية وموازنتها لضمان عدم تقليص موارد الفحص من قبل الإدارة التنفيذية."
      },
      {
        id: "B",
        text: "الرئيس التنفيذي (CEO) لاعتبارات موازنة التشغيل",
        isCorrect: false,
        explanation: "غير صحيح! إذا امتلك الرئيس التنفيذي صلاحية رفض أو اعتماد الخطة، فإنه يستطيع حرمان المراجعة من فحص إدارات معينة مما ينسف الاستقلالية."
      },
      {
        id: "C",
        text: "مدير عام الموارد البشرية والمالية",
        isCorrect: false,
        explanation: "غير صحيح! الإدارات المساندة لا تملك أي ولاية اعتمادية على خطة أو موازنة المراجعة الداخلية."
      }
    ]
  },
  {
    id: 2,
    scenario: "التوصية بتعيين أو عزل رئيس المراجعة الداخلية (CAE) وتحديد مكافآته السنوية",
    context: "قدم أحد أعضاء الإدارة التنفيذية شكوى ضد رئيس المراجعة بعد إصداره تقريراً يكشف تجاوزات مالية في إدارة سلاسل الإمداد، وطلب استبداله.",
    options: [
      {
        id: "A",
        text: "لجنة المراجعة ترفع توصيتها لمجلس الإدارة وهو صاحب القرار النهائي",
        isCorrect: true,
        explanation: "صحيح! تنص المادة 55 من لائحة حوكمة الشركات ومعايير GIAS 2024 على أن عزل أو تعيين رئيس المراجعة وتحديد مكافآته هو اختصاص أصيل للجنة المراجعة ومجلس الإدارة حمايةً له من الضغوط التنفيذية."
      },
      {
        id: "B",
        text: "الرئيس التنفيذي بقرار إداري مباشر باعتباره المسؤول الإداري المباشر",
        isCorrect: false,
        explanation: "خطأ جسيم! منح الرئيس التنفيذي حق إقالة المراجع الداخلي يجعله تحت التهديد المباشر ويعطل مبدأ الحوكمة."
      },
      {
        id: "C",
        text: "الجمعية العامة للمساهمين في الاجتماع السنوي فقط",
        isCorrect: false,
        explanation: "غير دقيق! الجمعية تعين مراجع الحسابات الخارجي، بينما رئيس المراجعة الداخلية يتبع لمجلس الإدارة ولجنته."
      }
    ]
  },
  {
    id: 3,
    scenario: "الموافقة على طلبات الإجازات السنوية ومصروفات الانتدابات الإدارية لرئيس المراجعة",
    context: "تقدم رئيس المراجعة بطلب إجازة اعتيادية لمدة 10 أيام وطلب استرداد نفقات سفر لحضور مؤتمر مهني دولي.",
    options: [
      {
        id: "A",
        text: "الرئيس التنفيذي (CEO) أو من يفوضه إدارياً",
        isCorrect: true,
        explanation: "صحيح! هذه تبعية إدارية بحتة (Administrative Reporting) لتسيير الشؤون الروتينية دون المساس بالمسائل المهنية أو نتائج الفحص."
      },
      {
        id: "B",
        text: "لجنة المراجعة في اجتماعها الدوري القادم",
        isCorrect: false,
        explanation: "غير صحيح! لجنة المراجعة لا تنشغل بالمسائل الإدارية واللوجستية اليومية كمتابعة الإجازات والمطالبات النثرية."
      },
      {
        id: "C",
        text: "رئيس مجلس الإدارة شخصياً",
        isCorrect: false,
        explanation: "غير عملي! مجلس الإدارة يتولى الإشراف الاستراتيجي ولا يوقع الإجازات الإدارية."
      }
    ]
  },
  {
    id: 4,
    scenario: "طلب الإدارة التنفيذية استبعاد أحد القطاعات أو العمليات من نطاق الفحص الرقابي",
    context: "أبلغ الرئيس التنفيذي رئيس المراجعة بأن 'مشروع التحول الرقمي الجديد حساس للغاية ولا يحتمل أي تدقيق داخلي خلال الربع الحالي'.",
    options: [
      {
        id: "A",
        text: "رفض الطلب واعتباره قيداً على النطاق (Scope Limitation) وإبلاغ لجنة المراجعة فوراً",
        isCorrect: true,
        explanation: "صحيح! وفق المعيار 7.1، لا يجوز للإدارة التنفيذية فرض أي قيود على وصول المراجع للبيانات أو العمليات، ويجب توثيق أي قيد وإبلاغ اللجنة به."
      },
      {
        id: "B",
        text: "الامتثال الفوري للطلب لتجنب الصدام مع القيادة التنفيذية",
        isCorrect: false,
        explanation: "خطأ مهني فادح! المراجع الذي يقبل تقييد نطاقه دون إفصاح للجنة يعتبر شريكاً في تعطيل الرقابة."
      },
      {
        id: "C",
        text: "تأجيل المشروع سراً إلى العام القادم دون إخطار اللجنة",
        isCorrect: false,
        explanation: "غير صحيح! تعديل الخطة المعتمدة يستلزم موافقة لجنة المراجعة."
      }
    ]
  },
  {
    id: 5,
    scenario: "تكليف مراجع داخلي بتدقيق ومراجعة حسابات إدارة كان يتولى إدارتها قبل 8 أشهر",
    context: "انتقل موظف متميز من إدارة المشتريات إلى إدارة المراجعة الداخلية حديثاً، واقترح رئيس الفريق تكليفه بمراجعة عقود المشتريات لخبرته العميقة فيها.",
    options: [
      {
        id: "A",
        text: "منع تكليفه بالمهمة فوراً لمرور أقل من 12 شهراً والإفصاح عن تعارض المصالح الذاتي",
        isCorrect: true,
        explanation: "صحيح! تنص المعايير الدولية IIA GIAS (المعيار 2.2) وقواعد السلوك المهني على منع المراجع من تدقيق أي عملية كان مسؤولاً عنها خلال فترة لا تقل عن سنة كاملة لحماية الموضوعية (Objectivity)."
      },
      {
        id: "B",
        text: "الموافقة على تكليفه لأنه أكثر أعضاء الفريق دراية بالثغرات الخفية",
        isCorrect: false,
        explanation: "خطأ جسيم! لا يمكن لشخص أن يدقق على أعمال وقرارات اتخذها بنفسه قبل أشهر معدودة دون انحياز ذاتي."
      },
      {
        id: "C",
        text: "تكليفه بفحص العقود بشرط ألا يكتب التقرير النهائي بنفسه",
        isCorrect: false,
        explanation: "غير كافٍ! مشاركته في الفحص وجمع الأدلة تشكل بذاتها إخلالاً بمبدأ الموضوعية."
      }
    ]
  }
];

export const INDUSTRY_BUDGET_PROFILES: Record<string, { label: string; riskFactor: number; itFactor: number; description: string }> = {
  financial: { label: "القطاع المالي والمصرفي والتأمين (SAMA)", riskFactor: 1.45, itFactor: 1.5, description: "رقابة نظامية صارمة ومتطلبات امتثال معقدة ومخاطر سيبرانية حرجة." },
  listed_corporate: { label: "الشركات المساهمة والمؤسسات الكبرى", riskFactor: 1.25, itFactor: 1.3, description: "حوكمة إلزامية ومسؤولية أمام مجلس الإدارة والمساهمين ولجان المراجعة." },
  industrial_commercial: { label: "القطاع الصناعي والتجاري وسلاسل الإمداد", riskFactor: 1.0, itFactor: 1.0, description: "مخاطر تشغيلية ومخزون ومشتريات وفروع متعددة." },
  healthcare: { label: "الرعاية الصحية والمستشفيات", riskFactor: 1.15, itFactor: 1.2, description: "سلاسل إمداد طبية ولوائح سرية بيانات المرضى وسلامة العمليات." },
  government_nonprofit: { label: "القطاع الحكومي والهيئات والقطاع غير الربحي", riskFactor: 0.95, itFactor: 0.9, description: "تركيز على الأنظمة المالية الحكومية ونظام المنافسات والمشتريات." },
  tech_telecom: { label: "التقنية والاتصالات والأمن السيبراني", riskFactor: 1.35, itFactor: 1.6, description: "مخاطر البرمجيات السحابية، أمن البيانات، واستمرارية الأعمال." }
};

export default function InternalAuditEstablishmentGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  onNavigateLevel
}: InternalAuditEstablishmentGuideProps) {
  // Expanded axis state for sub=axes
  const [expandedAxis, setExpandedAxis] = useState<number | null>(1);

  // Active Phase for sub=blueprint
  const [selectedPhaseNum, setSelectedPhaseNum] = useState<number>(1);

  // Selected Document preview modal state for sub=documents
  const [selectedDoc, setSelectedDoc] = useState<GreenfieldDocument | null>(null);
  const [isDocModalOpen, setIsDocModalOpen] = useState<boolean>(false);

  // Dynamic Greenfield Documents Generated
  const greenfieldDocs = useMemo(() => {
    return generateGreenfieldDocuments(DEFAULT_GREENFIELD_PROFILE);
  }, []);

  // Readiness Checklist Local State (for sub=checklist)
  const STORAGE_KEY_CHECKLIST = "ia_greenfield_readiness_checklist_v1";
  const [checklistItems, setChecklistItems] = useState<ReadinessChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHECKLIST);
      return saved ? JSON.parse(saved) : INITIAL_READINESS_CHECKLIST;
    } catch {
      return INITIAL_READINESS_CHECKLIST;
    }
  });

  const toggleChecklistItem = (id: string) => {
    setChecklistItems(prev => {
      const updated = prev.map(item =>
        item.id === id ? { ...item, isMet: !item.isMet } : item
      );
      try {
        localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const completedChecklistCount = useMemo(() => {
    return checklistItems.filter(i => i.isMet).length;
  }, [checklistItems]);

  const checklistReadinessPercent = Math.round(
    (completedChecklistCount / checklistItems.length) * 100
  );

  // Helper copy
  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`تم نسخ ${label} إلى الحافظة بنجاح ✓`);
  };

  // Helper download document
  const handleDownloadDoc = (doc: GreenfieldDocument) => {
    const element = document.createElement("a");
    const file = new Blob([doc.content], { type: "text/markdown;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `${doc.title.replace(/[^\w\u0600-\u06FF]/g, "_")}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success(`تم تحميل وثيقة "${doc.title}" بنجاح ✓`);
  };

  const openDocumentViewer = (docKey: string) => {
    const found = greenfieldDocs.find(d => d.id === docKey) || greenfieldDocs[0];
    setSelectedDoc(found);
    setIsDocModalOpen(true);
  };

  const selectedPhase = useMemo(() => {
    return ESTABLISHMENT_PHASES.find(p => p.phaseNumber === selectedPhaseNum) || ESTABLISHMENT_PHASES[0];
  }, [selectedPhaseNum]);

  // Interactive Custom Charter State
  const [customCharter, setCustomCharter] = useState({
    companyName: "شركة أفق المتقدمة للصناعات (ش.م.س)",
    auditCommitteeChair: "أ.د. عبد الله بن خالد آل تركي",
    caeName: "أ. محمد بن سعود العتيبي",
    boardChair: "م. فيصل بن إبراهيم الراجحي",
    resolutionDate: "2026/01/15م",
    resolutionNumber: "AC-RES-2026/04",
    charterScope: "كافة الشركات التابعة والعمليات والأنظمة والبيانات دون أي استثناء"
  });

  // Export Custom Charter to Platform (/audit-charter)
  const handleExportCharterToPlatform = () => {
    try {
      localStorage.setItem("audit_charter_customized_payload", JSON.stringify({
        ...customCharter,
        exportedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    toast.success("تم تصدير ميثاق المراجعة المخصص بنجاح إلى منظومة الميثاق الرسمية (/audit-charter)!", {
      description: `تم حفظ ميثاق [${customCharter.companyName}] وجاهز للعرض والاعتماد.`,
      action: {
        label: "فتح أداة الميثاق",
        onClick: () => {
          window.location.href = "/audit-charter?tab=charter";
        }
      }
    });
  };

  // Download Custom Charter Document
  const handleDownloadCustomCharter = () => {
    const content = `# ميثاق إدارة المراجعة الداخلية
## ${customCharter.companyName}
**رقم قرار الاعتماد:** ${customCharter.resolutionNumber} | **تاريخ الاعتماد:** ${customCharter.resolutionDate}

---

### 1. الغرض والرسالة
تأسست إدارة المراجعة الداخلية في **${customCharter.companyName}** كنشاط تأكيدي واستشاري مستقل وموضوعي مصمم لإضافة قيمة للمنشأة وتحسين عملياتها، ومساعدة المنشأة في تحقيق أهدافها الاستراتيجية والتشغيلية عبر تقييم وتحسين فاعلية عمليات الحوكمة، وإدارة المخاطر، والرقابة الداخلية.

### 2. خطوط التبعية والاستقلالية
- **التبعية الوظيفية (Functional):** يرتبط رئيس المراجعة الداخلية (**${customCharter.caeName}**) وظيفياً بـ **لجنة المراجعة** برئاسة **${customCharter.auditCommitteeChair}**، وتختص اللجنة باعتماد الخطة والموازنة وتقييم الأداء.
- **التبعية الإدارية (Administrative):** يرتبط رئيس المراجعة إدارياً بالرئيس التنفيذي لتسيير الأمور الروتينية واللوجستية.

### 3. نطاق العمل والصلاحيات
يخول كادر المراجعة الداخلية الصلاحية الكاملة وغير المقيدة في الوصول إلى:
${customCharter.charterScope}
ويحظر على الإدارة التنفيذية فرض أي قيد مباشر أو غير مباشر على نطاق الفحص.

### 4. حظر المهام التنفيذية
يحظر على مراجعي الإدارة تولي أي مسؤوليات تشغيلية أو إدارية أو تصميم أنظمة الرقابة أو التوقيع على القيود المالية والشيكات، لضمان المحافظة التامة على الموضوعية.

---
**اعتماد رئيس مجلس الإدارة:** ${customCharter.boardChair}
**اعتماد رئيس لجنة المراجعة:** ${customCharter.auditCommitteeChair}
**إقرار رئيس المراجعة الداخلية:** ${customCharter.caeName}
`;
    const element = document.createElement("a");
    const file = new Blob([content], { type: "text/markdown;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `ميثاق_المراجعة_${customCharter.companyName.replace(/\s+/g, "_")}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("تم تحميل ميثاق المراجعة الداخلية المخصص بنجاح ✓");
  };

  // Interactive Budget & Headcount Estimator State
  const [budgetInputs, setBudgetInputs] = useState({
    industry: "listed_corporate",
    revenueMillion: 650,
    branchesCount: 16,
    itComplexity: "high"
  });

  const selectedBudgetProfile = INDUSTRY_BUDGET_PROFILES[budgetInputs.industry] || INDUSTRY_BUDGET_PROFILES.listed_corporate;

  // Headcount breakdown calculations
  const calcSeniorAuditors = useMemo(() => {
    return Math.max(1, Math.round((budgetInputs.revenueMillion / 350) + (budgetInputs.branchesCount / 12)));
  }, [budgetInputs.revenueMillion, budgetInputs.branchesCount]);

  const calcStaffAuditors = useMemo(() => {
    return Math.max(1, Math.round(budgetInputs.branchesCount / 5));
  }, [budgetInputs.branchesCount]);

  const calcItAuditors = useMemo(() => {
    return budgetInputs.itComplexity === "critical" ? 2 : 1;
  }, [budgetInputs.itComplexity]);

  const calcDataAnalysts = useMemo(() => {
    return budgetInputs.revenueMillion >= 400 || budgetInputs.itComplexity === "critical" ? 1 : 0;
  }, [budgetInputs.revenueMillion, budgetInputs.itComplexity]);

  const totalHeadcount = 1 + calcSeniorAuditors + calcStaffAuditors + calcItAuditors + calcDataAnalysts;

  // Financial costs (SAR / Year)
  const caeSalaryYear = 540000;
  const seniorSalaryYear = calcSeniorAuditors * 300000;
  const staffSalaryYear = calcStaffAuditors * 192000;
  const itSalaryYear = calcItAuditors * 336000;
  const dataAnalystSalaryYear = calcDataAnalysts * 240000;
  const totalSalaries = caeSalaryYear + seniorSalaryYear + staffSalaryYear + itSalaryYear + dataAnalystSalaryYear;

  const trainingAndCpe = totalHeadcount * 18000;
  const caatsSoftware = 95000 + (totalHeadcount * 8500);
  const travelAndLogistics = budgetInputs.branchesCount * 8000;
  const coSourcingBudget = Math.round(totalSalaries * 0.12 * selectedBudgetProfile.riskFactor);

  const totalEstimatedBudget = totalSalaries + trainingAndCpe + caatsSoftware + travelAndLogistics + coSourcingBudget;
  const budgetPercentOfRevenue = Number(((totalEstimatedBudget / (budgetInputs.revenueMillion * 1000000)) * 100).toFixed(3));

  // Export Budget Study CSV
  const handleExportBudgetStudyCSV = () => {
    const headers = ["البند / التكلفة التقديرية", "العدد / النطاق", "التكلفة السنوية (ر.س)", "المسؤولية / التبرير المعياري"];
    const rows = [
      ["رئيس المراجعة الداخلية (CAE)", "1", caeSalaryYear.toLocaleString(), "المعيار 6.1 وقيادة النشاط والارتباط باللجنة"],
      ["المراجعون الأوائل (Senior Auditors)", calcSeniorAuditors.toString(), seniorSalaryYear.toLocaleString(), "إدارة مهام الفحص الميداني وأوراق العمل"],
      ["مراجعو الكادر التشغيلي (Staff Auditors)", calcStaffAuditors.toString(), staffSalaryYear.toLocaleString(), "تنفيذ إجراءات التدقيق وفحص العينات"],
      ["مراجعو النظم والأمن السيبراني (IT/Cyber)", calcItAuditors.toString(), itSalaryYear.toLocaleString(), "مراجعة الضوابط العامة والسيبرانية ITGC"],
      ["محلل البيانات والتحقيقات الجنائية", calcDataAnalysts.toString(), dataAnalystSalaryYear.toLocaleString(), "تحليلات البيانات الكبيرة وكشف الاحتيال CAATs"],
      ["موازنة التدريب والشهادات المهنية (CPE)", `${totalHeadcount} مراجعين`, trainingAndCpe.toLocaleString(), "المعيار 3.1: الحفاظ على الكفاءة والتطوير المستمر"],
      ["برمجيات وتراخيص أوراق العمل وتحليل البيانات", "منظومة تقنية متكاملة", caatsSoftware.toLocaleString(), "أتمتة أوراق العمل ومصفوفات RCM"],
      ["بدلات السفر والانتداب للمواقع والفروع", `${budgetInputs.branchesCount} فرعاً`, travelAndLogistics.toLocaleString(), "الفحص الميداني للمواقع والأصول والمخازن"],
      ["الاستعانة الخارجية المتخصصة (Co-Sourcing)", "عقود استشارية متخصصة", coSourcingBudget.toLocaleString(), "المهام المعقدة: الاكتواري، الذكاء الاصطناعي، والطب الشرعي"],
      ["إجمالي الموازنة السنوية المقترحة", `كادر إجمالي: ${totalHeadcount}`, totalEstimatedBudget.toLocaleString(), `نسبة من الإيرادات: ${budgetPercentOfRevenue}%`]
    ];
    const csv = "\uFEFF" + [headers.join(","), ...rows.map(r => r.map(c => `"${c}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `دراسة_تقدير_كادر_وموازنة_المراجعة_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تصدير دراسة الكادر والموازنة التأسيسية بنجاح بصيغة CSV!");
  };

  // Export Budget Allocation to Platform Annual Plan (/audit-plan)
  const handleExportBudgetToPlan = () => {
    try {
      localStorage.setItem("audit_plan_budget_allocation", JSON.stringify({
        totalHeadcount,
        totalEstimatedBudget,
        budgetPercentOfRevenue,
        budgetInputs,
        exportedAt: new Date().toISOString()
      }));
    } catch {
      // ignore
    }
    toast.success("تم ترحيل موازنة الكادر والموارد بنجاح إلى أداة الخطة السنوية بالمنصة (/audit-plan)!", {
      description: `الكادر المعتمد: ${totalHeadcount} مراجعين، الموازنة: ${totalEstimatedBudget.toLocaleString()} ر.س.`,
      action: {
        label: "فتح خطة المراجعة",
        onClick: () => {
          window.location.href = "/audit-plan";
        }
      }
    });
  };

  // DOA Quiz State
  const [selectedDoaOptions, setSelectedDoaOptions] = useState<Record<number, string>>({});
  const handleSelectDoaOption = (questionId: number, optionId: string, isCorrect: boolean) => {
    setSelectedDoaOptions(prev => ({ ...prev, [questionId]: optionId }));
    if (isCorrect) {
      toast.success("إجابة صحيحة ومطابقة لمصفوفة الصلاحيات والحوكمة! ✓ (+25 XP)");
    } else {
      toast.error("قرار حوكمة غير صحيح يمس الاستقلالية، راجع السند المعياري.");
    }
  };

  // Download DOA Matrix CSV
  const handleDownloadDoaCSV = () => {
    const headers = ["مجال الصلاحية والمسؤولية", "التبعية الوظيفية (لجنة المراجعة)", "التبعية الإدارية (الرئيس التنفيذي)", "الأثر المعياري والحوكمة"];
    const rows = DUAL_REPORTING_ROWS.map(r => [
      `"${r.aspect}"`,
      `"${r.functional.replace(/"/g, '""')}"`,
      `"${r.administrative.replace(/"/g, '""')}"`,
      `"${r.whyCrucial.replace(/"/g, '""')}"`
    ]);
    const csv = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `مصفوفة_الصلاحيات_والتبعية_المزدوجة_DOA_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تحميل مصفوفة تفويض الصلاحيات DOA بنجاح بصيغة CSV!");
  };

  // Download 90 Days Roadmap CSV
  const handleDownloadRoadmapCSV = () => {
    const headers = ["اليوم / المرحلة", "رقم المهمة", "عنوان المهمة التأسيسية", "الهدف والمخرج الإلزامي", "مسؤول الاعتماد"];
    const rows = INITIAL_SETUP_ROADMAP_TASKS.map(t => [
      `"${(t as any).phase || t.dayWindow}"`,
      `"${t.id}"`,
      `"${t.title.replace(/"/g, '""')}"`,
      `"${((t as any).deliverable || t.keyDeliverable || "").replace(/"/g, '""')}"`,
      `"${(t as any).targetRole || t.owner || ""}"`
    ]);
    const csv = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `خطة_الـ_90_يوما_لتأسيس_إدارة_المراجعة_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تحميل خطة الـ 90 يوماً للتأسيس بنجاح بصيغة CSV!");
  };

  return (
    <div className="space-y-6 font-sans text-right" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. MASTER TRAINEE ORIENTATION COCKPIT BANNER */}
      {/* ========================================================================= */}
      <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-info/40 bg-info/10 text-info text-xs font-bold gap-1 px-3 py-1">
                <Rocket className="w-3.5 h-3.5 text-info" />
                <span>المستوى 1: التأسيس المهني لإدارة المراجعة الداخلية (Greenfield IA Setup)</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono font-bold">
                IIA GIAS 2024 • Domain 3 • COSO & Governance Standards
              </Badge>
              <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold gap-1">
                <span>جاهزية التأسيس التشغيلية: {checklistReadinessPercent}%</span>
              </Badge>
            </div>

            <h2 className="text-xl md:text-2xl font-black text-foreground tracking-tight flex items-center gap-2.5">
              <Building2 className="h-6 w-6 text-primary shrink-0" />
              <span>دليل المتدرب الشامل: كيف تبدأ تأسيس إدارة المراجعة الداخلية من الصفر</span>
            </h2>

            <p className="text-xs md:text-sm text-muted-foreground max-w-4xl leading-relaxed">
              عند تكليفك بتأسيس إدارة مراجعة داخلية جديدة، لا تبدأ بالفحص الميداني فوراً! التأسيس السليم يبدأ بانتزاع الشرعية القانونية والدستورية عبر ميثاق معتمد، تثبيت التبعية المزدوجة المستقلة، اختيار نموذج التشغيل، إعداد الميزانية والهيكل، وبناء الأدلة والمعايير المهنية قبل تدشين أول مهمة فحص.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 shrink-0">
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">المسار التأسيسي</span>
              <span className="text-sm font-black text-foreground font-mono">5 مراحل</span>
            </div>
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">المحاور المعيارية</span>
              <span className="text-sm font-black text-info font-mono">4 محاور</span>
            </div>
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">الوثائق الرسمية</span>
              <span className="text-sm font-black text-primary font-mono">11 وثيقة</span>
            </div>
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">خطة التدشين</span>
              <span className="text-sm font-black text-warning font-mono">90 يوماً</span>
            </div>
          </div>
        </div>

        {/* Quick Trainee Tip Alert */}
        <div className="p-3 rounded-xl bg-info/5 border border-info/20 flex items-start gap-2.5 text-xs text-foreground">
          <Lightbulb className="w-4 h-4 text-info shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <strong className="text-info font-bold">وصية ذهبية لكل رئيس مراجعة مؤسس (CAE):</strong>
            <p className="text-muted-foreground leading-relaxed">
              إذا باشرت عملك وبدأت المراجعة دون ميثاق موقع من رئيس مجلس الإدارة ودون خط تبعية وظيفي صريح للجنة المراجعة، فأنت مهدد بفقدان استقلاليتك مع أول تقرير يكشف مخالفة للإدارة التنفيذية. اجعل أول 30 يوماً لحوكمة التأسيس أولاً.
            </p>
          </div>
        </div>

        {/* Live Platform Bridges */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground text-[10px]">ربط مباشر مع أدوات المنصة</Badge>
              <h4 className="font-bold text-foreground text-xs">المنظومة التأسيسية الميدانية الكاملة</h4>
            </div>
            <p className="text-muted-foreground text-[11px]">
              انتقل مباشرة إلى محرر الميثاق الرسمي، معالج التأسيس الـ 11 وثيقة، أو منظومة اجتماعات لجنة المراجعة.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <Button
              asChild
              size="sm"
              className="gap-1.5 font-bold text-xs h-8 rounded-xl bg-primary text-primary-foreground"
            >
              <Link to="/audit-charter">
                <FileSignature className="w-3.5 h-3.5" />
                <span>أداة الميثاق والتأسيس (/audit-charter)</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="gap-1.5 font-bold text-xs h-8 rounded-xl border-border"
            >
              <Link to="/board-meetings">
                <Users className="w-3.5 h-3.5 text-primary" />
                <span>اجتماعات لجنة المراجعة (/board-meetings)</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. LEVEL 1 INTEGRATED SUB-NAVIGATION BAR */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-border">
        <Button
          type="button"
          onClick={() => setActiveSubNode("axes")}
          variant={activeSubNode === "axes" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Scale className="w-3.5 h-3.5" />
          <span>المحاور الأربعة الأساسية للتأسيس</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("budget_charter")}
          variant={activeSubNode === "budget_charter" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0 border-primary/40 text-primary bg-primary/5"
        >
          <Calculator className="w-3.5 h-3.5 text-primary" />
          <span>حاسبة الكادر والموازنة ومخصص الميثاق</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("blueprint")}
          variant={activeSubNode === "blueprint" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Workflow className="w-3.5 h-3.5 text-info" />
          <span>مسار البدء الخماسي (من التكليف إلى الإطلاق)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("reporting")}
          variant={activeSubNode === "reporting" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Building2 className="w-3.5 h-3.5 text-primary" />
          <span>التبعية المزدوجة (وظيفية vs إدارية)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("roadmap")}
          variant={activeSubNode === "roadmap" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Target className="w-3.5 h-3.5 text-warning" />
          <span>خطة الـ 90 يوماً الأولى للتأسيس</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("checklist")}
          variant={activeSubNode === "checklist" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <CheckSquare className="w-3.5 h-3.5 text-success" />
          <span>قائمة التحقق التأسيسية (12 معياراً)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("documents")}
          variant={activeSubNode === "documents" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <FileText className="w-3.5 h-3.5 text-primary" />
          <span>الوثائق التأسيسية الـ 11 الرسمية</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("domains")}
          variant={activeSubNode === "domains" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>مجالات IIA 2024 و COSO والأيزو (ISO)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("simulator")}
          variant={activeSubNode === "simulator" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-warning" />
          <span>محاكي قرارات الاستقلالية والأخلاقيات</span>
        </Button>
      </div>

      {/* ========================================================================= */}
      {/* 3. SUB-VIEW: AXES (THE 4 FOUNDATION AXES DEEP DIVE) */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Quick Step-by-Step Trainee Guidance Header */}
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                المحاور الأربعة الحاكمة لتأسيس إدارة المراجعة الداخلية
              </span>
              <p className="text-muted-foreground leading-relaxed">
                اضغط على أي محور من المحاور الأربعة أدناه لفتح تفاصيله التنفيذية: الخطوات العملية، الشروط الإلزامية، المخرجات المطلوبة، الأخطاء المهنية الجسيمة، والسؤال الذهبي.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                onClick={() => setActiveSubNode("blueprint")}
                size="sm"
                className="bg-primary text-primary-foreground text-xs font-bold gap-1 h-8 rounded-xl cursor-pointer"
              >
                <span>استكشاف مسار البدء الخماسي</span>
                <ArrowLeft className="w-3 h-3" />
              </Button>
            </div>
          </div>

          {/* 4 Interactive Expandable Axis Cards */}
          <div className="space-y-4">
            {ESTABLISHMENT_AXES.map((axis) => {
              const AxisIcon = axis.icon;
              const key = `level_1_axis_${axis.number}`;
              const isDone = !!completedItems[key];
              const isExpanded = expandedAxis === axis.number;

              return (
                <Card
                  key={axis.number}
                  className={cn(
                    "border transition-all rounded-2xl overflow-hidden",
                    isDone ? "border-success/40 bg-success/5" : "border-border bg-card hover:border-primary/40",
                    isExpanded && "ring-1 ring-primary/30"
                  )}
                >
                  {/* Axis Header Bar */}
                  <div
                    onClick={() => setExpandedAxis(isExpanded ? null : axis.number)}
                    className="p-4 sm:p-5 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 select-none"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                          isDone ? "bg-success/20 text-success" : "bg-primary/10 text-primary"
                        )}
                      >
                        <AxisIcon className="w-5 h-5" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[10px] font-mono font-bold px-2 py-0.5",
                              isDone ? "border-success/40 text-success" : "border-primary/30 text-primary"
                            )}
                          >
                            المحور التأسيسي {axis.number} من 4
                          </Badge>
                          <Badge variant="secondary" className="text-[10px] font-mono">
                            {axis.iiaStandard}
                          </Badge>
                          {isDone && (
                            <Badge className="bg-success text-success-foreground text-[10px] font-bold gap-1">
                              <Check className="w-3 h-3" />
                              <span>مستوعب بالكامل (+50 XP)</span>
                            </Badge>
                          )}
                        </div>

                        <h3 className="text-base font-black text-foreground">
                          {axis.title}
                        </h3>

                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {axis.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
                      <Button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkCompleted(key, axis.title);
                        }}
                        variant={isDone ? "outline" : "default"}
                        size="sm"
                        className={cn(
                          "text-xs font-bold h-8 rounded-xl gap-1.5 cursor-pointer",
                          isDone ? "border-success/40 bg-success/10 text-success hover:bg-success/20" : ""
                        )}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : null}
                        <span>{isDone ? "مكتمل ✓" : "تأشير كمستوعب"}</span>
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground rounded-xl"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  {/* Expanded Detailed Content */}
                  {isExpanded && (
                    <div className="border-t border-border p-4 sm:p-6 bg-card space-y-5 animate-in fade-in duration-200 text-xs">
                      {/* Why it Matters & Establishment Role */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <div className="p-3.5 rounded-xl bg-secondary/50 border border-border space-y-1.5">
                          <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                            <Target className="w-3.5 h-3.5 text-primary" />
                            لماذا هذا المحور مصيري في التأسيس؟
                          </span>
                          <p className="text-muted-foreground leading-relaxed text-[11px]">
                            {axis.whyItMatters}
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-secondary/50 border border-border space-y-1.5">
                          <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-info" />
                            دوره في الهيكل المؤسسي:
                          </span>
                          <p className="text-muted-foreground leading-relaxed text-[11px]">
                            {axis.establishmentRole}
                          </p>
                        </div>
                      </div>

                      {/* Action Steps & Mandatory Requirements */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Action Steps */}
                        <div className="space-y-2.5">
                          <h4 className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                            <Workflow className="w-3.5 h-3.5 text-primary" />
                            الخطوات التنفيذية العملية خطوة بخطوة:
                          </h4>
                          <ul className="space-y-2">
                            {axis.actionSteps.map((step, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 p-2.5 rounded-xl bg-secondary/30 border border-border leading-relaxed"
                              >
                                <span className="w-5 h-5 rounded-md bg-primary/10 text-primary font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-mono">
                                  {idx + 1}
                                </span>
                                <span className="text-foreground">{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Mandatory Requirements */}
                        <div className="space-y-2.5">
                          <h4 className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                            <Scale className="w-3.5 h-3.5 text-info" />
                            الشروط والمتطلبات المهنية الإلزامية (IIA / COSO / ISO):
                          </h4>
                          <ul className="space-y-2">
                            {axis.mandatoryRequirements.map((req, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 p-2.5 rounded-xl bg-info/5 border border-info/20 leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-info shrink-0 mt-0.5" />
                                <span className="text-foreground">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Critical Pitfalls & Golden Question */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        {/* Critical Pitfalls */}
                        <div className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-2">
                          <span className="font-bold text-destructive text-xs flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            أخطاء قاتلة يقع فيها المؤسسون احذرها:
                          </span>
                          <ul className="space-y-1.5 text-[11px] text-muted-foreground">
                            {axis.keyPitfalls.map((pit, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-destructive font-black">•</span>
                                <span>{pit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Golden Trainee Question */}
                        <div className="p-3.5 rounded-xl bg-warning/5 border border-warning/20 space-y-2">
                          <span className="font-bold text-warning text-xs flex items-center gap-1.5">
                            <HelpCircle className="w-3.5 h-3.5" />
                            سؤال المقابلة الذهبي للمتدرب:
                          </span>
                          <p className="text-foreground font-semibold text-[11px]">
                            {axis.goldenQuestion.question}
                          </p>
                          <div className="p-2 rounded-lg bg-card/80 border border-warning/20 text-[10px] text-muted-foreground leading-relaxed">
                            <strong className="text-warning">الإجابة المهنية النموذجية: </strong>
                            {axis.goldenQuestion.answer}
                          </div>
                        </div>
                      </div>

                      {/* Deliverable Action Bar */}
                      <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground font-bold">المخرج النهائي المعتمد:</span>
                          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary font-bold">
                            {axis.deliverable}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            onClick={() => openDocumentViewer(axis.deliverableDocKey)}
                            variant="outline"
                            size="sm"
                            className="text-xs font-bold gap-1.5 h-8 rounded-xl border-border cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-primary" />
                            <span>معاينة النموذج التأسيسي المعتمد</span>
                          </Button>

                          <Link
                            to="/audit-charter?tab=greenfield"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors h-8"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>فتح معالج التأسيس الكامل (Greenfield)</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Quick Step-by-Step Blueprint Teaser Banner */}
          <div className="bg-primary/5 border border-primary/20 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm flex items-center gap-1.5">
                <Workflow className="w-4 h-4" />
                <span>هل تريد رؤية التسلسل الزمني الكامل للبدء خطوة بخطوة؟</span>
              </span>
              <p className="text-muted-foreground leading-relaxed">
                اطلع على المسار الخماسي للبدء: من أول يوم تكليف وحتى صدور أول تقرير مراجعة استطلاعي معتمد، بالإضافة لخطة الـ 90 يوماً وقائمة التحقق التأسيسية.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                onClick={() => setActiveSubNode("blueprint")}
                className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer"
              >
                <span>فتح المسار الخماسي الكامل</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SUB-VIEW: BLUEPRINT (THE 5-PHASE STARTUP BLUEPRINT) */}
      {/* ========================================================================= */}
      {activeSubNode === "blueprint" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                المسار الخماسي لتأسيس إدارة المراجعة الداخلية من الصفر (The 5-Phase Blueprint)
              </span>
              <p className="text-muted-foreground leading-relaxed">
                مسار زمني ومنهجي متسلسل يوضح للمتدرب كيف ينتقل رئيس المراجعة من لحظة صدور قرار التكليف وحتى تدشين العمليات الميدانية الرسمية.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Badge variant="outline" className="border-info/40 bg-info/10 text-info text-xs font-mono font-bold">
                إجمالي المدة: 90 يوماً تشغيلية
              </Badge>
            </div>
          </div>

          {/* 5 Phase Selection Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {ESTABLISHMENT_PHASES.map((phase) => {
              const PhaseIcon = phase.icon;
              const isSelected = selectedPhaseNum === phase.phaseNumber;

              return (
                <button
                  key={phase.phaseNumber}
                  type="button"
                  onClick={() => setSelectedPhaseNum(phase.phaseNumber)}
                  className={cn(
                    "p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-2 cursor-pointer text-xs",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-black ring-2 ring-primary/30"
                      : "bg-secondary/40 border-border text-foreground hover:bg-secondary/70 hover:border-primary/40"
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={cn(
                        "w-5 h-5 rounded-md text-[10px] font-mono font-bold flex items-center justify-center",
                        isSelected ? "bg-primary-foreground text-primary" : "bg-primary/10 text-primary"
                      )}
                    >
                      {phase.phaseNumber}
                    </span>
                    <PhaseIcon className={cn("w-4 h-4", isSelected ? "text-primary-foreground" : "text-primary")} />
                  </div>

                  <div>
                    <span className="text-xs font-bold block truncate">{phase.title}</span>
                    <span
                      className={cn(
                        "text-[10px] block mt-0.5",
                        isSelected ? "text-primary-foreground/80" : "text-muted-foreground"
                      )}
                    >
                      {phase.duration}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Details Card */}
          <Card className="border-border bg-card p-5 sm:p-6 rounded-2xl space-y-5 text-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary text-primary-foreground text-xs font-bold">
                    المرحلة {selectedPhase.phaseNumber} من 5
                  </Badge>
                  <Badge variant="outline" className="border-border text-muted-foreground text-xs font-mono">
                    {selectedPhase.duration}
                  </Badge>
                  <Badge variant="secondary" className="text-xs font-mono">
                    {selectedPhase.engTitle}
                  </Badge>
                </div>

                <h3 className="text-lg font-black text-foreground mt-1">
                  {selectedPhase.title}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">الهدف الاستراتيجي للمرحلة: </strong>
                  {selectedPhase.objective}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-success/10 border border-success/30 text-xs shrink-0 max-w-xs">
                <span className="text-success font-bold block text-[11px] mb-0.5">مؤشر النجاح واكتمال المرحلة:</span>
                <span className="text-foreground text-[11px]">{selectedPhase.successIndicator}</span>
              </div>
            </div>

            {/* Steps in this phase */}
            <div className="space-y-3">
              <h4 className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <Workflow className="w-4 h-4 text-primary" />
                الخطوات الإجرائية التفصيلية للمرحلة {selectedPhase.phaseNumber}:
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedPhase.steps.map((st, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-secondary/40 border border-border space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center font-mono">
                          {selectedPhase.phaseNumber}.{i + 1}
                        </span>
                        <h5 className="font-bold text-foreground text-xs">{st.title}</h5>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{st.description}</p>
                    </div>

                    <div className="pt-2 border-t border-border mt-2 text-[10px] text-foreground font-medium flex items-center justify-between">
                      <span className="text-muted-foreground font-bold">المخرج المطلوب:</span>
                      <Badge variant="outline" className="border-primary/30 text-primary text-[10px]">
                        {st.keyDeliverable}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pitfalls in this phase */}
            <div className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1.5">
              <span className="font-bold text-destructive text-xs flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                أخطاء شائعة تقع في المرحلة {selectedPhase.phaseNumber}:
              </span>
              <ul className="space-y-1 text-[11px] text-muted-foreground">
                {selectedPhase.pitfalls.map((pit, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-destructive font-black">•</span>
                    <span>{pit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. SUB-VIEW: REPORTING (FUNCTIONAL VS ADMINISTRATIVE REPORTING) */}
      {/* ========================================================================= */}
      {activeSubNode === "reporting" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                مصفوفة التبعية المزدوجة والاستقلالية: التبعية الوظيفية مقابل التبعية الإدارية
              </span>
              <p className="text-muted-foreground leading-relaxed">
                التبعية المزدوجة (Dual-Reporting Structure) هي حجر الزاوية الذي يضمن عدم قدرة أي مدير تنفيذي على التدخل في عمل المراجعة أو ترهيبها، مع المحافظة على التنسيق الإداري واللوجستي اليومي.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-mono font-bold">
                IIA Standard 6.2 & Governance Framework
              </Badge>
            </div>
          </div>

          {/* The Detailed Comparison Table */}
          <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-secondary/70 border-b border-border">
                    <th className="p-3.5 font-bold text-foreground">مجال الصلاحية والمسؤولية</th>
                    <th className="p-3.5 font-bold text-primary">
                      التبعية الوظيفية (Functional) • لجنة المراجعة
                    </th>
                    <th className="p-3.5 font-bold text-info">
                      التبعية الإدارية (Administrative) • الرئيس التنفيذي
                    </th>
                    <th className="p-3.5 font-bold text-muted-foreground">أهمية هذا الفصل للمتدرب</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {DUAL_REPORTING_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-secondary/20 transition-colors">
                      <td className="p-3.5 font-bold text-foreground whitespace-nowrap">
                        {row.aspect}
                      </td>
                      <td className="p-3.5 text-foreground leading-relaxed font-medium">
                        <span className="inline-block w-2 h-2 rounded-full bg-primary ml-1.5" />
                        {row.functional}
                      </td>
                      <td className="p-3.5 text-muted-foreground leading-relaxed">
                        <span className="inline-block w-2 h-2 rounded-full bg-info ml-1.5" />
                        {row.administrative}
                      </td>
                      <td className="p-3.5 text-[11px] text-muted-foreground">
                        {row.whyCrucial}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3 Golden Rules for Independence Protection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
            <Card className="border-border bg-card p-4 space-y-2 rounded-xl">
              <div className="flex items-center gap-2 text-primary font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>قاعدة الحماية 1: حق الوصول المباشر</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                يحق لرئيس المراجعة التنفيذي التواصل المباشر والانفرادي مع رئيس لجنة المراجعة ورئيس مجلس الإدارة في أي وقت دون إذن مسبق من الرئيس التنفيذي.
              </p>
            </Card>

            <Card className="border-border bg-card p-4 space-y-2 rounded-xl">
              <div className="flex items-center gap-2 text-info font-bold">
                <Users className="w-4 h-4" />
                <span>قاعدة الحماية 2: الجلسات السرية المستقلة</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                تخصيص جلسة مغلقة (Executive In-Camera Session) في نهاية كل اجتماع للجنة المراجعة تضم اللجنة والـ CAE فقط دون حضور أي مسؤول تنفيذي لمناقشة المخاوف الحساسة.
              </p>
            </Card>

            <Card className="border-border bg-card p-4 space-y-2 rounded-xl">
              <div className="flex items-center gap-2 text-warning font-bold">
                <AlertTriangle className="w-4 h-4" />
                <span>قاعدة الحماية 3: بروتوكول حظر النطاق</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                أي امتناع من أي إدارة تنفيذية عن تقديم سجلات أو حجب معلومات يعد تقييداً خطيراً للنطاق (Scope Limitation) يجب رفعه فوراً ومباشرة للجنة المراجعة بتقرير عاجل.
              </p>
            </Card>
          </div>

          {/* DOA Action Bar & CSV Download */}
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <h4 className="font-bold text-foreground text-xs">
                مصفوفة تفويض الصلاحيات والحوكمة المعتمدة (DOA Matrix)
              </h4>
              <p className="text-muted-foreground text-[11px]">
                احصل على جدول الصلاحيات الكامل موزعاً بين لجنة المراجعة والرئيس التنفيذي ورئيس المراجعة بصيغة CSV.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDownloadDoaCSV}
                className="gap-1.5 font-bold text-xs h-8 rounded-xl cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span>تحميل مصفوفة الصلاحيات (CSV)</span>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="sm"
                className="gap-1.5 font-bold text-xs h-8 rounded-xl border border-border"
              >
                <Link to="/board-meetings">
                  <ExternalLink className="w-3.5 h-3.5 text-primary" />
                  <span>اجتماعات لجنة المراجعة</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Interactive DOA Governance Quiz */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-primary" />
                  <h4 className="font-bold text-foreground text-sm">
                    تحدي الحوكمة التفاعلي: من صاحب الصلاحية في هذه المواقف؟
                  </h4>
                </div>
                <p className="text-muted-foreground text-xs">
                  5 معضلات حقيقية تواجه رؤساء المراجعة: اختبر قدرتك على تحديد المرجع الصائب وحماية استقلاليتك (+25 XP لكل إجابة صحيحة)
                </p>
              </div>
              <Badge variant="outline" className="text-xs font-mono font-bold text-primary border-primary/30">
                5 سيناريوهات حوكمة
              </Badge>
            </div>

            <div className="space-y-4">
              {DOA_QUIZ_QUESTIONS.map((q) => {
                const selectedOptId = selectedDoaOptions[q.id];
                const selectedOpt = q.options.find(o => o.id === selectedOptId);

                return (
                  <div key={q.id} className="p-4 rounded-xl border border-border bg-secondary/20 space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-[10px] font-mono font-bold">
                          الموقف #{q.id}
                        </Badge>
                        {selectedOpt && (
                          <Badge
                            className={cn(
                              "text-[10px] font-bold",
                              selectedOpt.isCorrect
                                ? "bg-success text-success-foreground"
                                : "bg-destructive text-destructive-foreground"
                            )}
                          >
                            {selectedOpt.isCorrect ? "قرار صحيح ومطابق للحوكمة ✓" : "قرار مخالف لمعايير الاستقلالية ✕"}
                          </Badge>
                        )}
                      </div>
                      <h5 className="font-bold text-foreground text-xs">{q.scenario}</h5>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{q.context}</p>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-1 gap-2 pt-1">
                      {q.options.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectDoaOption(q.id, opt.id, opt.isCorrect)}
                          className={cn(
                            "p-2.5 rounded-xl border text-right transition-all cursor-pointer text-xs flex items-start gap-2",
                            selectedOptId === opt.id
                              ? opt.isCorrect
                                ? "border-success bg-success/10 text-foreground font-bold"
                                : "border-destructive bg-destructive/10 text-foreground"
                              : "border-border bg-card text-foreground hover:bg-secondary/60"
                          )}
                        >
                          <span
                            className={cn(
                              "w-5 h-5 rounded-md flex items-center justify-center shrink-0 font-mono text-[10px] font-bold mt-0.5",
                              selectedOptId === opt.id
                                ? opt.isCorrect
                                  ? "bg-success text-success-foreground"
                                  : "bg-destructive text-destructive-foreground"
                                : "bg-secondary text-muted-foreground"
                            )}
                          >
                            {opt.id}
                          </span>
                          <span className="leading-snug">{opt.text}</span>
                        </button>
                      ))}
                    </div>

                    {/* Feedback explanation */}
                    {selectedOpt && (
                      <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/20 text-[11px] text-muted-foreground leading-relaxed">
                        <strong className="text-primary block mb-0.5 font-bold">التفسير المهني والسند النظامي:</strong>
                        {selectedOpt.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* NEW SUB-VIEW: BUDGET & CHARTER CUSTOMIZER (budget_charter) */}
      {/* ========================================================================= */}
      {activeSubNode === "budget_charter" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Header Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary text-primary-foreground text-[10px]">أدوات التأسيس التفاعلية</Badge>
                <h3 className="font-bold text-foreground text-sm">
                  حاسبة تقدير الكادر والموازنة التأسيسية ومحرر الميثاق المخصص
                </h3>
              </div>
              <p className="text-muted-foreground text-xs">
                احسب احتياج إدارة المراجعة من الكادر والموازنة بحسب حجم منشأتك وقطاعها، وخصص ميثاق عمل الإدارة وصدره فوراً.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleExportBudgetStudyCSV}
                className="gap-1.5 font-bold text-xs h-8 rounded-xl cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span>دراسة الموازنة (CSV)</span>
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleExportCharterToPlatform}
                className="gap-1.5 font-bold text-xs h-8 rounded-xl bg-primary text-primary-foreground cursor-pointer"
              >
                <span>تصدير الميثاق للمنصة</span>
              </Button>
            </div>
          </div>

          {/* PART 1: Headcount & Budget Estimator */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-5 text-xs">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                <div>
                  <h4 className="font-bold text-foreground text-sm">
                    حاسبة الكادر والموازنة التأسيسية (Headcount & Budget Estimator)
                  </h4>
                  <p className="text-muted-foreground text-xs">
                    مبنية على المعايير العالمية لحجم إدارات المراجعة وفق معايير IIA Global Benchmark
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="font-mono text-xs font-bold">
                نموذج التقدير الذكي
              </Badge>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Industry Select */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground text-xs block">قطاع ونشاط المنشأة:</label>
                <select
                  value={budgetInputs.industry}
                  onChange={(e) => setBudgetInputs(prev => ({ ...prev, industry: e.target.value }))}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-border bg-background text-foreground"
                >
                  {Object.entries(INDUSTRY_BUDGET_PROFILES).map(([key, val]) => (
                    <option key={key} value={key}>{val.label}</option>
                  ))}
                </select>
                <span className="text-[10px] text-muted-foreground block">{selectedBudgetProfile.description}</span>
              </div>

              {/* Revenue / Assets Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-foreground">الإيرادات / الأصول السنوية:</label>
                  <span className="font-mono font-bold text-primary">{budgetInputs.revenueMillion} مليون ر.س</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={5000}
                  step={50}
                  value={budgetInputs.revenueMillion}
                  onChange={(e) => setBudgetInputs(prev => ({ ...prev, revenueMillion: Number(e.target.value) }))}
                  className="w-full accent-primary cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">يحدد نطاق العمليات الرقابية السنوية</span>
              </div>

              {/* Operating Units / Branches */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-foreground">عدد الفروع والمواقع التشغيلية:</label>
                  <span className="font-mono font-bold text-primary">{budgetInputs.branchesCount} فرعاً / إدارة</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={60}
                  step={1}
                  value={budgetInputs.branchesCount}
                  onChange={(e) => setBudgetInputs(prev => ({ ...prev, branchesCount: Number(e.target.value) }))}
                  className="w-full accent-primary cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">يحدد احتياج الزيارات الميدانية والتفتيش</span>
              </div>

              {/* IT Complexity */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground text-xs block">تعقيد النظم والبيئة الرقمية:</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["medium", "high", "critical"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setBudgetInputs(prev => ({ ...prev, itComplexity: lvl }))}
                      className={cn(
                        "py-1.5 px-2 rounded-lg border text-center text-[10px] font-bold cursor-pointer transition-all",
                        budgetInputs.itComplexity === lvl
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      {lvl === "medium" ? "متوسط" : lvl === "high" ? "عالي (ERP/Cloud)" : "حرج (Banking/FinTech)"}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-muted-foreground block">يحدد الحاجة لمراجعي النظم والأمن السيبراني</span>
              </div>
            </div>

            {/* Results Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/30 text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">الكادر الموصى به:</span>
                <span className="text-2xl font-black font-mono text-primary">{totalHeadcount} مراجعين</span>
                <span className="text-[10px] text-primary/80 block">فريق رقابي متوازن</span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/40 border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">الموازنة التقديرية السنوية:</span>
                <span className="text-xl font-black font-mono text-foreground">{totalEstimatedBudget.toLocaleString()}</span>
                <span className="text-[10px] text-muted-foreground block">ريال سعودي / سنوياً</span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/40 border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">النسبة من الإيرادات:</span>
                <span className="text-xl font-black font-mono text-foreground">{budgetPercentOfRevenue}%</span>
                <span className="text-[10px] text-success font-bold block">ضمن المعدل العالمي (0.15% - 0.45%)</span>
              </div>

              <div className="p-3.5 rounded-xl bg-secondary/40 border border-border text-center space-y-1">
                <span className="text-[10px] text-muted-foreground block font-bold">تغطية الخطة الاستراتيجية:</span>
                <span className="text-xl font-black font-mono text-foreground">100%</span>
                <span className="text-[10px] text-muted-foreground block">دورة 3 سنوات كاملة</span>
              </div>
            </div>

            {/* Detailed Headcount Breakdown */}
            <div className="p-4 rounded-xl bg-secondary/20 border border-border space-y-3">
              <h5 className="font-bold text-foreground text-xs flex items-center gap-1.5">
                <Users className="w-4 h-4 text-primary" />
                توزيع كادر الإدارة المقترح وفق أفضل الممارسات:
              </h5>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
                <div className="p-2.5 rounded-lg bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block">رئيس المراجعة (CAE)</span>
                  <strong className="text-sm font-mono text-foreground">1</strong>
                  <span className="text-[9px] text-muted-foreground block">قيادة النشاط واللجنة</span>
                </div>
                <div className="p-2.5 rounded-lg bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block">مراجع أول (Senior)</span>
                  <strong className="text-sm font-mono text-foreground">{calcSeniorAuditors}</strong>
                  <span className="text-[9px] text-muted-foreground block">إدارة مهام الفحص</span>
                </div>
                <div className="p-2.5 rounded-lg bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block">مراجع كادر (Staff)</span>
                  <strong className="text-sm font-mono text-foreground">{calcStaffAuditors}</strong>
                  <span className="text-[9px] text-muted-foreground block">تنفيذ اختبارات العينات</span>
                </div>
                <div className="p-2.5 rounded-lg bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block">مراجع نظم (IT/Cyber)</span>
                  <strong className="text-sm font-mono text-foreground">{calcItAuditors}</strong>
                  <span className="text-[9px] text-muted-foreground block">الضوابط العامة والسيبرانية</span>
                </div>
                <div className="p-2.5 rounded-lg bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block">محلل بيانات (CAATs)</span>
                  <strong className="text-sm font-mono text-foreground">{calcDataAnalysts}</strong>
                  <span className="text-[9px] text-muted-foreground block">كشف الاحتيال والتحليلات</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-[11px] text-muted-foreground">
                  يمكنك تصدير هذه الدراسة الفنية كاملة للجنة المراجعة أو ترحيلها إلى مسودة خطة المراجعة السنوية.
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleExportBudgetStudyCSV}
                    className="gap-1.5 font-bold text-xs h-8 rounded-xl cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-primary" />
                    <span>تحميل دراسة الكادر (CSV)</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleExportBudgetToPlan}
                    className="gap-1.5 font-bold text-xs h-8 rounded-xl bg-primary text-primary-foreground cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>ترحيل الموازنة للخطة السنوية (/audit-plan)</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* PART 2: Interactive Charter Customizer */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <FileSignature className="w-5 h-5 text-primary" />
                <div>
                  <h4 className="font-bold text-foreground text-sm">
                    محرر ومخصص ميثاق المراجعة الداخلية التفاعلي (Charter Customizer)
                  </h4>
                  <p className="text-muted-foreground text-xs">
                    قم بتخصيص ميثاق المراجعة باسم منشأتك ورئيس لجنتك واستخرجه فوراً كوثيقة نظامية جاهزة للاعتماد
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs font-mono font-bold text-primary border-primary/30">
                المعيار 6.1 و 7.1
              </Badge>
            </div>

            {/* Customizer Form Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-foreground text-xs">اسم المنشأة / الشركة:</label>
                <input
                  type="text"
                  value={customCharter.companyName}
                  onChange={(e) => setCustomCharter(prev => ({ ...prev, companyName: e.target.value }))}
                  className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                  placeholder="شركة ..."
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground text-xs">رئيس لجنة المراجعة:</label>
                <input
                  type="text"
                  value={customCharter.auditCommitteeChair}
                  onChange={(e) => setCustomCharter(prev => ({ ...prev, auditCommitteeChair: e.target.value }))}
                  className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                  placeholder="أ.د. ..."
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground text-xs">رئيس المراجعة الداخلية (CAE):</label>
                <input
                  type="text"
                  value={customCharter.caeName}
                  onChange={(e) => setCustomCharter(prev => ({ ...prev, caeName: e.target.value }))}
                  className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                  placeholder="أ. ..."
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground text-xs">رئيس مجلس الإدارة:</label>
                <input
                  type="text"
                  value={customCharter.boardChair}
                  onChange={(e) => setCustomCharter(prev => ({ ...prev, boardChair: e.target.value }))}
                  className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                  placeholder="م. ..."
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground text-xs">رقم قرار الاعتماد:</label>
                <input
                  type="text"
                  value={customCharter.resolutionNumber}
                  onChange={(e) => setCustomCharter(prev => ({ ...prev, resolutionNumber: e.target.value }))}
                  className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                  placeholder="AC-RES-..."
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-foreground text-xs">تاريخ الاعتماد:</label>
                <input
                  type="text"
                  value={customCharter.resolutionDate}
                  onChange={(e) => setCustomCharter(prev => ({ ...prev, resolutionDate: e.target.value }))}
                  className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                  placeholder="2026/01/15م"
                />
              </div>
            </div>

            {/* Scope input */}
            <div className="space-y-1">
              <label className="font-bold text-foreground text-xs">نطاق الفحص والصلاحيات المطلقة:</label>
              <input
                type="text"
                value={customCharter.charterScope}
                onChange={(e) => setCustomCharter(prev => ({ ...prev, charterScope: e.target.value }))}
                className="w-full text-xs px-3 py-1.5 rounded-xl border border-border bg-background text-foreground"
                placeholder="كافة العمليات والسجلات والموظفين..."
              />
            </div>

            {/* Live Preview Box */}
            <div className="p-4 rounded-xl bg-secondary/30 border border-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary">المعاينة الحية للميثاق المخصص:</span>
                <Badge variant="outline" className="text-[10px] font-mono">معاينة مباشرة</Badge>
              </div>
              <div className="p-3 rounded-lg bg-card border border-border text-[11px] leading-relaxed text-foreground space-y-1.5 font-mono">
                <p><strong>المنشأة:</strong> {customCharter.companyName}</p>
                <p><strong>التبعية الوظيفية:</strong> للجنة المراجعة برئاسة ({customCharter.auditCommitteeChair})</p>
                <p><strong>المسؤول المهني:</strong> رئيس المراجعة الداخلية ({customCharter.caeName})</p>
                <p><strong>حق النفاذ:</strong> {customCharter.charterScope}</p>
                <p><strong>قرار الاعتماد:</strong> {customCharter.resolutionNumber} بتاريخ {customCharter.resolutionDate}</p>
              </div>
            </div>

            {/* Charter Actions */}
            <div className="pt-2 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <span className="text-[11px] text-muted-foreground">
                يمكنك الآن حفظ الميثاق ونقله لمنظومة الميثاق الرسمية بالمنصة أو تحميله كملف Markdown.
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadCustomCharter}
                  className="gap-1.5 font-bold text-xs h-8 rounded-xl cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل الميثاق (MD)</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleExportCharterToPlatform}
                  className="gap-1.5 font-bold text-xs h-8 rounded-xl bg-primary text-primary-foreground cursor-pointer"
                >
                  <span>تصدير الميثاق لمنظومة المنصة (/audit-charter)</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. SUB-VIEW: ROADMAP (90-DAY SETUP ROADMAP) */}
      {/* ========================================================================= */}
      {activeSubNode === "roadmap" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                خريطة طريق الـ 90 يوماً الأولى لتأسيس إدارة المراجعة (Setup Roadmap)
              </span>
              <p className="text-muted-foreground leading-relaxed">
                10 مهام تأسيسية حرجة مقسمة على ثلاث نوافذ زمنية متتالية لضمان تدشين الإدارة بكفاءة ودون تعثر.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDownloadRoadmapCSV}
                className="gap-1.5 font-bold text-xs h-8 rounded-xl cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span>تحميل خطة الـ 90 يوماً (CSV)</span>
              </Button>
              <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-xs font-mono font-bold">
                خطة الـ 90 يوماً التنفيذية
              </Badge>
            </div>
          </div>

          {/* Time Windows (Days 1-30, 31-60, 61-90) */}
          <div className="space-y-5">
            {[
              {
                id: "DAYS_1_30",
                title: "المرحلة الأولى: الأيام 1 إلى 30 • التأسيس والشرعية والميثاق",
                badgeClass: "bg-primary text-primary-foreground",
                tasks: INITIAL_SETUP_ROADMAP_TASKS.filter(t => t.dayWindow === "DAYS_1_30")
              },
              {
                id: "DAYS_31_60",
                title: "المرحلة الثانية: الأيام 31 إلى 60 • مجتمع المراجعة، تقييم المخاطر، والأدلة",
                badgeClass: "bg-info text-info-foreground",
                tasks: INITIAL_SETUP_ROADMAP_TASKS.filter(t => t.dayWindow === "DAYS_31_60")
              },
              {
                id: "DAYS_61_90",
                title: "المرحلة الثالثة: الأيام 61 إلى 90 • الخطة السنوية والأنظمة والتدشين",
                badgeClass: "bg-warning text-warning-foreground",
                tasks: INITIAL_SETUP_ROADMAP_TASKS.filter(t => t.dayWindow === "DAYS_61_90")
              }
            ].map((window) => (
              <div key={window.id} className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge className={cn("text-xs font-bold px-3 py-1", window.badgeClass)}>
                    {window.title}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {window.tasks.map((task) => (
                    <Card
                      key={task.id}
                      className="border-border bg-card p-4 rounded-xl flex flex-col justify-between space-y-3 text-xs"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="border-border text-[10px] font-mono">
                            يوم {task.deadlineDay}
                          </Badge>
                          <Badge
                            variant={task.status === "COMPLETED" ? "default" : "secondary"}
                            className={cn(
                              "text-[10px] font-bold",
                              task.status === "COMPLETED" ? "bg-success text-success-foreground" : ""
                            )}
                          >
                            {task.status === "COMPLETED" ? "منجز ✓" : task.status === "IN_PROGRESS" ? "جارٍ التنفيذ" : "مجدول"}
                          </Badge>
                        </div>

                        <h5 className="font-bold text-foreground text-xs leading-snug">
                          {task.title}
                        </h5>

                        <div className="text-[11px] text-muted-foreground space-y-1">
                          <p>
                            <span className="font-bold text-foreground">المسؤول: </span>
                            {task.owner}
                          </p>
                          <p>
                            <span className="font-bold text-foreground">المجال: </span>
                            {task.category}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-border text-[10px] flex items-center justify-between text-muted-foreground">
                        <span className="font-bold">المخرج:</span>
                        <span className="text-foreground font-mono">{task.keyDeliverable}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. SUB-VIEW: CHECKLIST (12-POINT READINESS CHECKLIST) */}
      {/* ========================================================================= */}
      {activeSubNode === "checklist" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                قائمة التحقق التأسيسية للجاهزية التشغيلية (12 معياراً إلزامياً للانطلاق)
              </span>
              <p className="text-muted-foreground leading-relaxed">
                استخدم هذه القائمة التفاعلية كمتدرب أو كرئيس مراجعة للتحقق من استيفاء كافة المتطلبات المؤسسية والمهنية قبل إعلان جاهزية الإدارة للعمل الميداني.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-left font-mono">
                <span className="text-[10px] text-muted-foreground block">نسبة الاستيفاء:</span>
                <span className="text-base font-black text-success">{checklistReadinessPercent}%</span>
              </div>
              <Badge className="bg-success text-success-foreground font-bold text-xs">
                {completedChecklistCount} من 12 معياراً
              </Badge>
            </div>
          </div>

          {/* Checklist Items Table / Cards */}
          <div className="space-y-2.5">
            {checklistItems.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                className={cn(
                  "p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 text-xs cursor-pointer select-none",
                  item.isMet
                    ? "bg-success/5 border-success/40"
                    : "bg-card border-border hover:border-primary/40"
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border",
                      item.isMet
                        ? "bg-success border-success text-success-foreground"
                        : "border-border bg-secondary"
                    )}
                  >
                    {item.isMet && <Check className="w-3.5 h-3.5" />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-foreground text-xs">{item.requirement}</span>
                      <Badge variant="outline" className="border-border text-[10px] font-mono">
                        {item.mandatoryStandard}
                      </Badge>
                      <Badge variant="secondary" className="text-[9px]">
                        {item.category}
                      </Badge>
                    </div>

                    <p className="text-[11px] text-muted-foreground">
                      <strong className="text-foreground">سند التحقق المقبول: </strong>
                      {item.verificationEvidence}
                    </p>

                    {item.notes && (
                      <p className="text-[10px] text-muted-foreground/80">
                        ملاحظات: {item.notes} • تم التحقق بواسطة: {item.verifiedBy}
                      </p>
                    )}
                  </div>
                </div>

                <Badge
                  variant={item.isMet ? "default" : "outline"}
                  className={cn(
                    "text-[10px] font-bold shrink-0",
                    item.isMet ? "bg-success text-success-foreground" : "border-border text-muted-foreground"
                  )}
                >
                  {item.isMet ? "مستوفى ✓" : "قيد الاستيفاء"}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. SUB-VIEW: DOCUMENTS (THE 11 OFFICIAL GREENFIELD DOCUMENTS) */}
      {/* ========================================================================= */}
      {activeSubNode === "documents" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                خزينة الوثائق التأسيسية الـ 11 الرسمية لإدارة المراجعة الداخلية
              </span>
              <p className="text-muted-foreground leading-relaxed">
                تم توليد هذه الوثائق الرسمية الـ 11 بالكامل لخدمة تأسيس الإدارة؛ يمكنك معاينة أي وثيقة، قراءتها، نسخها، أو تنزيلها لاستخدامها المباشر في المنشأة.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/audit-charter?tab=greenfield"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors h-8"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>فتح صفحة الميثاق وتأسيس الإدارة</span>
              </Link>
            </div>
          </div>

          {/* 11 Document Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {greenfieldDocs.map((doc) => (
              <Card
                key={doc.id}
                className="border-border bg-card p-4 rounded-xl flex flex-col justify-between space-y-3 text-xs hover:border-primary/40 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-primary/30 text-primary text-[10px] font-mono">
                      وثيقة #{doc.docNumber}
                    </Badge>
                    <Badge variant="secondary" className="text-[9px]">
                      {doc.category}
                    </Badge>
                  </div>

                  <h5 className="font-bold text-foreground text-xs leading-snug">
                    {doc.title}
                  </h5>

                  <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                    {doc.description}
                  </p>

                  <div className="text-[10px] text-muted-foreground space-y-0.5 pt-1">
                    <p>
                      <span className="font-bold text-foreground">جهة الاعتماد: </span>
                      {doc.approvedBy || "لجنة المراجعة ومجلس الإدارة"}
                    </p>
                    <p>
                      <span className="font-bold text-foreground">المخرج المستهدف: </span>
                      {doc.deliverableTarget}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    onClick={() => {
                      setSelectedDoc(doc);
                      setIsDocModalOpen(true);
                    }}
                    variant="default"
                    size="sm"
                    className="w-full text-xs font-bold h-7.5 rounded-lg gap-1.5 cursor-pointer bg-primary text-primary-foreground"
                  >
                    <Eye className="w-3 h-3" />
                    <span>معاينة الوثيقة كاملة</span>
                  </Button>

                  <Button
                    type="button"
                    onClick={() => handleCopyText(doc.content, doc.title)}
                    variant="outline"
                    size="sm"
                    className="h-7.5 px-2.5 rounded-lg text-xs border-border"
                    title="نسخ محتوى الوثيقة"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>

                  <Button
                    type="button"
                    onClick={() => handleDownloadDoc(doc)}
                    variant="outline"
                    size="sm"
                    className="h-7.5 px-2.5 rounded-lg text-xs border-border"
                    title="تنزيل كملف Markdown"
                  >
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Stage 3 Deliverables Hub */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                <div>
                  <h4 className="font-bold text-foreground text-sm">
                    حقيبة مخرجات ونماذج التأسيس المعتمدة للتحميل المباشر
                  </h4>
                  <p className="text-muted-foreground text-xs">
                    4 وثائق تأسيسية معتمدة وفق أطر الحوكمة الرقابية والمعايير العالمية (GIAS 2024)
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="text-[10px] font-mono font-bold text-primary">
                4 نماذج مهنية
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <Badge variant="secondary" className="text-[9px] font-bold">Markdown وثيقة</Badge>
                  <h5 className="font-bold text-foreground text-xs">ميثاق المراجعة المخصص</h5>
                  <p className="text-[11px] text-muted-foreground">
                    ميثاق عمل الإدارة الرسمي مخصصاً باسم منشأتك ورئيس لجنتك.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadCustomCharter}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (MD)</span>
                </Button>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <Badge variant="secondary" className="text-[9px] font-bold">CSV جدول بيانات</Badge>
                  <h5 className="font-bold text-foreground text-xs">مصفوفة تفويض الصلاحيات (DOA)</h5>
                  <p className="text-[11px] text-muted-foreground">
                    فصل الصلاحيات الوظيفية والإدارية بين اللجنة والرئيس التنفيذي.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadDoaCSV}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (CSV)</span>
                </Button>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <Badge variant="secondary" className="text-[9px] font-bold">CSV جدول بيانات</Badge>
                  <h5 className="font-bold text-foreground text-xs">دراسة الكادر والموازنة</h5>
                  <p className="text-[11px] text-muted-foreground">
                    تقدير حجم الفريق المطلوب وتوزيع الموازنة التشغيلية والبرمجيات.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleExportBudgetStudyCSV}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (CSV)</span>
                </Button>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <Badge variant="secondary" className="text-[9px] font-bold">CSV جدول بيانات</Badge>
                  <h5 className="font-bold text-foreground text-xs">خطة الـ 90 يوماً للتأسيس</h5>
                  <p className="text-[11px] text-muted-foreground">
                    جدول المهام التأسيسية العشر مقسمة على النوافذ الزمنية الثلاث.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadRoadmapCSV}
                  className="w-full gap-1.5 font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>تحميل (CSV)</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. SUB-VIEW: DOMAINS (STANDARDS DOMAINS GRID) */}
      {/* ========================================================================= */}
      {activeSubNode === "domains" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="p-3.5 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <span className="text-foreground font-bold">
              مجالات المعايير الدولية IIA GIAS 2024 الخمسة وتطبيقاتها في حوكمة المنشأة
            </span>
            <Badge variant="outline" className="border-info/40 text-info font-mono text-[10px]">
              15 مبدأ معيارياً ملزماً
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {STANDARDS_DOMAINS.map((dom, i) => (
              <Card key={i} className="border-border bg-card p-4 space-y-2.5 rounded-xl text-xs">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-primary/30 text-primary text-[10px] font-mono">
                    {dom.eng}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground font-mono">نطاق {i + 1}</span>
                </div>
                <h4 className="text-xs font-bold text-foreground">{dom.domain}</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{dom.principles}</p>
                <div className="pt-2 border-t border-border">
                  <Badge variant="secondary" className="text-[9px] font-bold">
                    {dom.stages}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 10. SUB-VIEW: SIMULATOR (ETHICS & INDEPENDENCE LAB) */}
      {/* ========================================================================= */}
      {activeSubNode === "simulator" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <IndependenceEthicsSimulator />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 11. DOCUMENT PREVIEW DIALOG MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isDocModalOpen} onOpenChange={setIsDocModalOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col text-right font-sans" dir="rtl">
          <DialogHeader className="border-b border-border pb-3">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-mono">
                وثيقة معتمدة #{selectedDoc?.docNumber}
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono">
                {selectedDoc?.englishTitle}
              </Badge>
            </div>
            <DialogTitle className="text-base md:text-lg font-black text-foreground mt-1">
              {selectedDoc?.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {selectedDoc?.description}
            </DialogDescription>
          </DialogHeader>

          {/* Document Content View */}
          <div className="overflow-y-auto flex-1 p-4 rounded-xl bg-secondary/20 border border-border my-2 font-mono text-xs text-foreground leading-relaxed whitespace-pre-wrap select-text">
            {selectedDoc?.content}
          </div>

          <DialogFooter className="border-t border-border pt-3 flex items-center justify-between gap-2 flex-wrap sm:flex-row-reverse">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                onClick={() => selectedDoc && handleCopyText(selectedDoc.content, selectedDoc.title)}
                variant="outline"
                size="sm"
                className="text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ النص كاملاً</span>
              </Button>

              <Button
                type="button"
                onClick={() => selectedDoc && handleDownloadDoc(selectedDoc)}
                variant="default"
                size="sm"
                className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تنزيل كملف Markdown</span>
              </Button>
            </div>

            <Button
              type="button"
              onClick={() => setIsDocModalOpen(false)}
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-foreground h-8.5"
            >
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Guided Next Step Recommendation */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-primary font-bold block text-xs">الخطوة التالية في مسار التعلم الرقابي:</span>
          <p className="text-muted-foreground text-xs">
            بعد استكمال تأسيس الإدارة والميثاق والاستقلالية، انتقل إلى <strong>المحطة 4: التخطيط المبني على المخاطر وإعداد الخطة السنوية (RBAAP)</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(4)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال للتخطيط بالمخاطر (المحطة 4)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
