// src/components/internal-audit/InternalAuditStandardsGovernanceRiskGuide.tsx
// Comprehensive Pedagogical Guide for Step 2: Standards, Governance & Risk-Based Audit Learning Journey
// Designed for trainees to learn how to audit enterprise operations through the Triad:
// (1) International Standards (IIA GIAS 2024 & Industry Standards)
// (2) Corporate Governance, DOA & Segregation of Duties (SOD)
// (3) Risk Assessment (Inherent vs Residual Risk, RCM) & Anti-Fraud Mitigation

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
  Calculator,
  Lock,
  DollarSign,
  ShoppingCart,
  Activity,
  RefreshCw,
  Gavel,
  FileCheck,
  Gauge,
  TrendingUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import { ENTERPRISE_DEPARTMENTS_DATA, DepartmentAuditProfile } from "@/data/internalAuditMasteryData";
import { DEPARTMENT_OPERATIONAL_CYCLES, DepartmentOperationalCycle } from "@/data/departmentOperationalCycles";
import DepartmentDossierModal from "@/components/internal-audit/DepartmentDossierModal";
import DepartmentMaturityIndex from "@/components/internal-audit/DepartmentMaturityIndex";

interface InternalAuditStandardsGovernanceRiskGuideProps {
  completedItems: Record<string, boolean>;
  onMarkCompleted: (key: string, label: string) => void;
  activeSubNode: string;
  setActiveSubNode: (sub: string) => void;
  selectedDeptId: string;
  onSelectDeptId: (deptId: string) => void;
  onOpenDeptModal: () => void;
  onNavigateLevel?: (lvl: number) => void;
}

// 4 Specialized Axes for Level 2 with enriched pedagogical content
interface Level2AxisDetail {
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: React.ElementType;
  iiaStandardRef: string;
  triadPillar: "معايير دولية" | "حوكمة مؤسسية" | "إدارة مخاطر" | "مكافحة احتيال";
  objective: string;
  actionSteps: string[];
  mandatoryRequirements: string[];
  keyPitfalls: string[];
  deliverable: string;
  goldenQuestion: {
    question: string;
    answer: string;
  };
}

const LEVEL_2_AXES: Level2AxisDetail[] = [
  {
    number: 1,
    title: "الدورات التشغيلية المعتمدة ونقاط الرقابة (Operational Cycles)",
    shortTitle: "الدورات التشغيلية القياسية",
    subtitle: "تدفق العمليات من البداية حتى النهاية، تسلسل المهام، ونقاط الرقابة الحرجة في 16 إدارة",
    icon: Workflow,
    iiaStandardRef: "IIA Standard 13.1 (Engagement Objectives & Scope) & COSO Internal Control",
    triadPillar: "معايير دولية",
    objective: "فهم كيف تتدفق أنشطة الإدارة التشغيلية بصورة نمطية محكمة وتحديد نقاط الرقابة التلقائية واليدوية في كل مرحلة.",
    actionSteps: [
      "رسم وتوثيق مسار تدفق الدورة التشغيلية (Process Flowchart) من مدخلات البداية حتى المخرجات النهائية.",
      "تحديد نقاط الرقابة الحرجة (Key Control Points) التي تمنع أو تكتشف الأخطاء الجوهرية والانحرافات.",
      "مطابقة خطوات الدورة مع المعايير الدولية التخصصية المنظمة لها (مثل CIPS للمشتريات، IFRS للمالية).",
      "إجراء اختبار الفحص التتبعي (Walkthrough Test) لمعاملة واحدة للتحقق من أن الدورة تعمل كما هو موثق بالسياسات."
    ],
    mandatoryRequirements: [
      "توثيق أهداف الرقابة الداخلية لكل دورة تشغيلية في أوراق العمل الرسمية.",
      "التحقق من وجود مسار تدقيق موثق (Audit Trail) يتيح تتبع أي معاملة من نشأتها حتى إقفالها.",
      "تحديد الأدوار المسؤولة عن كل خطوة لمنع ضياع المسؤولية بين الإدارات."
    ],
    keyPitfalls: [
      "البدء في فحص عينات عشوائية قبل فهم المراجع للدورة التشغيلية ومراحل اعتمادها الفعلية.",
      "الاعتماد على دليل السياسات النظري دون التحقق من الممارسة الميدانية اليومية عبر الـ Walkthrough."
    ],
    deliverable: "خريطة التدفق التشغيلي وسجل نقاط الرقابة الحرجة",
    goldenQuestion: {
      question: "ما الفرق بين الفحص التتبعي (Walkthrough) واختبار فاعلية الرقابة (Test of Controls)؟",
      answer: "الفحص التتبعي يهدف إلى فهم الدورة والتحقق من وجود الضابط الرقابي المكتوب وتطبيقه على معاملة واحدة، بينما اختبار فاعلية الضوابط يهدف إلى قياس ما إذا كان الضابط يعمل باستمرار وكفاءة عبر فحص عينة كافية على مدار العام."
    }
  },
  {
    number: 2,
    title: "الحوكمة المؤسسية والفصل بين المهام المتعارضة (Governance & SOD)",
    shortTitle: "الحوكمة ومصفوفة SOD",
    subtitle: "مصفوفات تفويض الصلاحيات (DOA)، نموذج الخطوط الثلاثة، ومنع تركز السلطات المنفردة",
    icon: Scale,
    iiaStandardRef: "IIA Domain 3 (Governance) & Corporate Governance Frameworks",
    triadPillar: "حوكمة مؤسسية",
    objective: "حماية أصول المنشأة عبر فرض الرقابة الثنائية، وتحديد سقف الصلاحيات، وحظر الجمع بين المهام المتعارضة.",
    actionSteps: [
      "مراجعة مصفوفة تفويض الصلاحيات (DOA) المعتمدة من مجلس الإدارة والتحقق من تطابقها مع حدود النظام التقني ERP.",
      "تطبيق قاعدة الحظر الرباعي لفصل المهام: عدم جمع موظف واحد بين (التفويض، الحيازة، التسجيل، والمطابقة).",
      "فحص مصفوفة التعارضات الوظيفية (SOD Conflict Matrix) وتحديد المستخدمين الذين يملكون صلاحيات متقاطعة بالنظام.",
      "تحديد الضوابط المعوضة (Compensating Controls) في الفروع الصغيرة التي يتعذر فيها الفصل التام للمهام."
    ],
    mandatoryRequirements: [
      "حظر قيام الموظف باعتماد أي معاملة يستفيد منها شخصياً أو يكون له بها مصلحة قرابة.",
      "إجراء مطابقة دورية مستقلة لكافة الحسابات والأرصدة من قِبل شخص لا يملك صلاحية القيد أو الصرف.",
      "توثيق اعتمادات التجاوز الاستثنائي للصلاحيات والحصول على موافقة خطية مسبقة من المستوى الأعلى."
    ],
    keyPitfalls: [
      "منح صلاحية 'Super User' لمدير النظام أو مدير الحسابات تتيح له إدخال القيود واعتمادها في آن واحد.",
      "قبول الجمع بين حيازة العهد النقدية ومسك سجلات الصندوق دون جرد مفاجئ مستقل."
    ],
    deliverable: "مصفوفة فحص التعارضات الوظيفية (SOD Matrix) وتفويض الصلاحيات",
    goldenQuestion: {
      question: "إذا كانت الشركة تمتلك فرعاً صغيراً يعمل به موظفان فقط ويتعذر تطبيق فصل المهام التام، ماذا توصي؟",
      answer: "نوصي بتطبيق 'ضوابط رقابية معوضة' (Compensating Controls)، مثل قيام الإدارة المالية بالمركز الرئيسي بإجراء مراجعة ومطابقة يومية مستقلة لجميع العمليات، وفرض جرد مفاجئ دوري، وإلزامية الحصول على اعتماد إلكتروني مركزي لأي عملية تتجاوز حداً مالياً معيناً."
    }
  },
  {
    number: 3,
    title: "منهجية تقييم المخاطر المتأصلة والمتبقية (Inherent vs Residual Risk)",
    shortTitle: "تقييم المخاطر و RCM",
    subtitle: "أطر COSO ERM، مصفوفات المخاطر والرقابة (RCM)، واحتساب درجات الأثر والاحتمالية",
    icon: ShieldCheck,
    iiaStandardRef: "IIA Standard 9.2 (Risk-based Plan) & COSO ERM 2017 Framework",
    triadPillar: "إدارة مخاطر",
    objective: "تحديد المخاطر الجوهرية المهددة لتحقيق أهداف الإدارة، وتقييم كفاية الضوابط الوقائية والكاشفة لتخفيض الخطر.",
    actionSteps: [
      "حصر المخاطر المتأصلة (Inherent Risks) في كل عملية دون افتراض وجود أي ضوابط رقابية.",
      "تقييم شدة الأثر (Impact) واحتمالية الحدوث (Likelihood) على مقياس خماسي موحد (1 إلى 5).",
      "حصر الضوابط الرقابية الحالية وتصنيفها إلى ضوابط وقائية (Preventive) وضوابط كاشفة (Detective).",
      "احتساب الخطر المتبقي (Residual Risk) ومقارنته بنطاق تقبل المخاطر المؤسسي (Risk Appetite) لتحديد أولويات الفحص."
    ],
    mandatoryRequirements: [
      "بناء مصفوفة المخاطر والضوابط (RCM) لكل مهمة تدقيقية وتحديثها سنوياً.",
      "التركيز في خطة الفحص على العمليات ذات الخطر المتبقي المرتفع والحرج.",
      "عدم الاكتفاء بالوجود النظري للضابط دون اختبار فاعلية تشغيله الميداني الفعلي."
    ],
    keyPitfalls: [
      "الخلط بين الخطر المتأصل والخطر المتبقي، وافتراض انخفاض الخطر بمجرد وجود سياسة غير مطبقة.",
      "إغفال المخاطر الرقمية والسيبرانية ومخاطر السمعة في تقييم العمليات التشغيلية التقليدية."
    ],
    deliverable: "مصفوفة تقييم المخاطر والضوابط المعتمدة (Risk & Control Matrix - RCM)",
    goldenQuestion: {
      question: "ما الفرق الجوهري بين الضابط الوقائي (Preventive) والضابط الكاشف (Detective)؟",
      answer: "الضابط الوقائي يمنع وقوع الخطأ أو الاحتيال من الأساس (مثل المطابقة التلقائية الثلاثية في النظام قبل الصرف، أو القفل الآلي عند تجاوز السقف الائتماني). بينما الضابط الكاشف يرصد الخطأ بعد وقوعه للحد من أثره ومعالجته (مثل مذكرات التسوية البنكية الشهرية أو الجرد الفعلي للمخزون)."
    }
  },
  {
    number: 4,
    title: "مكافحة الاحتيال والمؤشرات الحمراء والتحقيق الجنائي (Fraud Risk Mitigation)",
    shortTitle: "مكافحة الاحتيال والـ Red Flags",
    subtitle: "مثلث الاحتيال، مخططات التلاعب، الرشاوى وتضارب المصالح، وإجراءات الشك المهني",
    icon: ShieldAlert,
    iiaStandardRef: "IIA Standard 13.2 (Fraud Risks) & ACFE Global Fraud Standards",
    triadPillar: "مكافحة احتيال",
    objective: "تسليح المراجع بعقلية الشك المهني لكشف الثغرات المستغلة، وتحديد المؤشرات الحمراء، ورصد مخططات التلاعب المالي.",
    actionSteps: [
      "تحليل بيئة العمل بموجب أضلاع مثلث الاحتيال الثلاثة: الدافع/الضغط، الفرصة المتاحة، والتبرير الأخلاقي.",
      "رصد المؤشرات الحمراء السلوكية والتشغيلية (Red Flags) مثل رفض الموظف أخذ إجازاته، أو التعامل مع مورد وحيد دون منافسة.",
      "تطبيق تقنيات الفحص الرقمي الجنائي (Forensic Analytics) وقانون بنفورد لفحص الشذوذ في الأرقام والمبالغ.",
      "وضع بروتوكول حماية الأدلة الثبوتية وسلسلة الحيازة (Chain of Custody) عند الاشتباه في واقعة احتيال."
    ],
    mandatoryRequirements: [
      "مراعاة مخاطر الاحتيال وتضارب المصالح في كل مهمة مراجعة إلزامياً بموجب معايير IIA 2024.",
      "السرية التامة في التعامل مع بلاغات وشبهات الاحتيال لحماية سمعة المنشأة وسير التحقيق.",
      "رفع تقرير فوري مستقل لرئيس لجنة المراجعة عند اكتشاف مؤشرات احتيال تمس الإدارة التنفيذية العليا."
    ],
    keyPitfalls: [
      "التعامل مع المستندات المزورة بحسن نية دون مطابقتها مع مصادرها الخارجية المستقلة (Third-Party Confirmation).",
      "إجراء تحقيقات عشوائية تنبه المشتبه به وتمكنه من إتلاف الأدلة الرقمية أو الورقية."
    ],
    deliverable: "سجل تقييم مخاطر الاحتيال وخطة إجراءات الفحص الجنائي",
    goldenQuestion: {
      question: "إذا لاحظ المراجع تكرار أوامر شراء مبرمة لمورد مسجل حديثاً بسجلات تجارية متطابقة مع عنوان أحد موظفي المشتريات، كيف يتصرف؟",
      answer: "يُعد هذا مؤشراً أحمر حرجاً على تضارب مصالح واحتيال (Ghost Vendor / Shell Company). يجب على المراجع التحفظ فوراً على الأدلة الرقمية وسجلات الدفع، والتحقق السري من السجل التجاري والبيانات البنكية، وإخطار رئيس المراجعة (CAE) لبدء تحقيق جنائي رسمي متكامل وسري دون مواجهة الموظف في هذه المرحلة."
    }
  }
];

export default function InternalAuditStandardsGovernanceRiskGuide({
  completedItems,
  onMarkCompleted,
  activeSubNode,
  setActiveSubNode,
  selectedDeptId,
  onSelectDeptId,
  onOpenDeptModal,
  onNavigateLevel
}: InternalAuditStandardsGovernanceRiskGuideProps) {
  // Current Department Profile
  const currentDept = useMemo(() => {
    return ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === selectedDeptId) || ENTERPRISE_DEPARTMENTS_DATA[0];
  }, [selectedDeptId]);

  // Current Operational Cycle
  const currentDeptCycle = useMemo(() => {
    return DEPARTMENT_OPERATIONAL_CYCLES[currentDept.id] || DEPARTMENT_OPERATIONAL_CYCLES["procurement"];
  }, [currentDept.id]);

  // Expanded Axis state in sub=axes
  const [expandedAxisNum, setExpandedAxisNum] = useState<number | null>(1);

  // Residual Risk Simulator Local State (inside sub=triad or sub=risks_fraud)
  const [simImpact, setSimImpact] = useState<number>(4);
  const [simLikelihood, setSimLikelihood] = useState<number>(4);
  const [simControlStrength, setSimControlStrength] = useState<number>(65);

  const calcInherentRisk = simImpact * simLikelihood; // 1 to 25
  const calcResidualRisk = Math.round(calcInherentRisk * (1 - simControlStrength / 100) * 10) / 10;

  const getRiskLevelBadge = (val: number) => {
    if (val >= 16) {
      return <Badge variant="destructive" className="font-bold font-mono text-xs">خطر حرج (Critical) - غير مقبول</Badge>;
    }
    if (val >= 10) {
      return <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning font-bold font-mono text-xs">خطر مرتفع (High) - يستلزم تدخلاً</Badge>;
    }
    if (val >= 5) {
      return <Badge variant="outline" className="border-info/40 bg-info/10 text-info font-bold font-mono text-xs">خطر متوسط (Medium) - تحت المراقبة</Badge>;
    }
    return <Badge variant="outline" className="border-success/40 bg-success/10 text-success font-bold font-mono text-xs">خطر منخفض (Low) - مقبول</Badge>;
  };

  // Checklist Checkbox State for current dept
  const STORAGE_KEY_DEPT_CHECKLIST = `ia_dept_chk_${currentDept.id}_v1`;
  const [checkedChecklist, setCheckedChecklist] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DEPT_CHECKLIST);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleChecklistItem = (itemNum: string) => {
    setCheckedChecklist(prev => {
      const updated = { ...prev, [itemNum]: !prev[itemNum] };
      try {
        localStorage.setItem(STORAGE_KEY_DEPT_CHECKLIST, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const checklistDoneCount = useMemo(() => {
    return Object.values(checkedChecklist).filter(Boolean).length;
  }, [checkedChecklist]);

  const checklistCompletionPercent = Math.min(
    100,
    Math.round((checklistDoneCount / Math.max(1, currentDept.auditChecklist.length)) * 100)
  );

  return (
    <div className="space-y-6 font-sans text-right" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. MASTER LEVEL 2 COCKPIT BANNER: STANDARDS, GOVERNANCE & RISK */}
      {/* ========================================================================= */}
      <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-destructive text-xs font-bold gap-1 px-3 py-1">
                <ShieldAlert className="w-3.5 h-3.5 text-destructive" />
                <span>المستوى 2: رحلة الفحص المبنية على المعايير الدولية والحوكمة والمخاطر</span>
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono font-bold">
                16 إدارة كبرى • أطر IIA & COSO & ISO
              </Badge>
              <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold gap-1">
                <span>المثلث الرقابي الحديث للمراجعة الداخلية</span>
              </Badge>
            </div>

            <h2 className="text-xl md:text-2xl font-black text-foreground tracking-tight flex items-center gap-2.5">
              <Layers className="h-6 w-6 text-primary shrink-0" />
              <span>الخطوة 2: رحلة التعلم المهنية المبنية على المعايير الدولية والحوكمة والمخاطر</span>
            </h2>

            <p className="text-xs md:text-sm text-muted-foreground max-w-4xl leading-relaxed">
              بعد استكمال التأسيس، يتعلم المتدرب هنا كيفية فحص وتشريح أي إدارة تنفيذية عبر الأركان الثلاثة المتكاملة:
              <strong className="text-foreground mx-1">1. المعايير الدولية</strong> الحاكمة للمهنة والعمليات،
              <strong className="text-foreground mx-1">2. الحوكمة المؤسسية</strong> ومصفوفات الصلاحيات وفصل المهام (SOD)،
              و <strong className="text-foreground mx-1">3. تقييم المخاطر المتأصلة والمتبقية</strong> ومكافحة الاحتيال وبناء مصفوفات RCM.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 shrink-0">
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">الإدارات القابلة للفحص</span>
              <span className="text-sm font-black text-foreground font-mono">16 إدارة</span>
            </div>
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">الأركان الرقابية</span>
              <span className="text-sm font-black text-info font-mono">3 أركان</span>
            </div>
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">قواعد SOD للإدارة</span>
              <span className="text-sm font-black text-destructive font-mono">
                {currentDeptCycle.segregationOfDuties.length} قواعد
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-center">
              <span className="text-[10px] text-muted-foreground block font-bold">مخططات الاحتيال</span>
              <span className="text-sm font-black text-warning font-mono">
                {currentDept.topFraudSchemes.length} قضايا
              </span>
            </div>
          </div>
        </div>

        {/* Guidance Alert */}
        <div className="p-3 rounded-xl bg-info/5 border border-info/20 flex items-start gap-2.5 text-xs text-foreground">
          <Lightbulb className="w-4 h-4 text-info shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <strong className="text-info font-bold">القاعدة الذهبية للمتدرب في فحص الإدارات:</strong>
            <p className="text-muted-foreground leading-relaxed">
              لا تفحص أي إدارة بعين المحاسب المالي فقط! انظر إليها من خلال: المعايير المنظمة للدورة التشغيلية، حوكمة الصلاحيات ومنع تعارض المهام، والمخاطر المترتبة التي تهدد استدامة الأعمال أو تفتح ثغرات للاحتيال.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. ACTIVE DEPARTMENT SELECTION COCKPIT */}
      {/* ========================================================================= */}
      <div className="p-4 rounded-2xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
            <Building2 className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-[10px] font-bold">
                الإدارة التشغيلية النشطة للفحص
              </Badge>
              <Badge variant="secondary" className="text-[10px] font-mono">
                {currentDept.category}
              </Badge>
              <Badge variant="outline" className="border-border text-[10px] font-mono">
                كود الدورة: {currentDeptCycle.cycleCode}
              </Badge>
            </div>

            <h3 className="text-base font-black text-foreground">
              {currentDept.name} <span className="text-xs text-muted-foreground font-mono">({currentDept.englishName})</span>
            </h3>

            <p className="text-[11px] text-muted-foreground line-clamp-1 max-w-2xl">
              {currentDept.scopeSummary}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <DepartmentDossierModal
            dept={currentDept}
            cycle={currentDeptCycle}
            triggerButton={
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs font-bold gap-1.5 h-8.5 rounded-xl border-border cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-primary" />
                <span>الدوسييه الشامل للإدارة</span>
              </Button>
            }
          />

          <Button
            type="button"
            onClick={onOpenDeptModal}
            size="sm"
            className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>تغيير الإدارة (16 إدارة)</span>
            <ChevronDown className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. STEP 2 SUB-NAVIGATION TABS */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-border">
        <Button
          type="button"
          onClick={() => setActiveSubNode("triad")}
          variant={activeSubNode === "triad" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Layers className="w-3.5 h-3.5 text-info" />
          <span>المثلث الرقابي الثلاثي (معايير • حوكمة • مخاطر)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("axes")}
          variant={activeSubNode === "axes" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Scale className="w-3.5 h-3.5" />
          <span>المحاور الأربعة للمستوى 2</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("cycle")}
          variant={activeSubNode === "cycle" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Workflow className="w-3.5 h-3.5 text-primary" />
          <span>الدورة التشغيلية ({currentDeptCycle.steps.length} مراحل)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("governance_sod")}
          variant={activeSubNode === "governance_sod" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <Scale className="w-3.5 h-3.5 text-destructive" />
          <span>الحوكمة ومصفوفة فصل المهام ({currentDeptCycle.segregationOfDuties.length} SOD)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("risks_fraud")}
          variant={activeSubNode === "risks_fraud" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <ShieldAlert className="w-3.5 h-3.5 text-warning" />
          <span>تقييم المخاطر والاحتيال ({currentDept.topFraudSchemes.length} قضايا)</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("workpaper")}
          variant={activeSubNode === "workpaper" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <FileCheck className="w-3.5 h-3.5 text-primary" />
          <span>أوراق العمل ودراسة الحالة الواقعية</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("checklist")}
          variant={activeSubNode === "checklist" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0"
        >
          <CheckSquare className="w-3.5 h-3.5 text-success" />
          <span>قائمة التحقق الميدانية ({currentDept.auditChecklist.length})</span>
        </Button>

        <Button
          type="button"
          onClick={() => setActiveSubNode("maturity")}
          variant={activeSubNode === "maturity" ? "default" : "outline"}
          size="sm"
          className="rounded-xl text-xs font-bold gap-1.5 h-8.5 cursor-pointer shrink-0 border-primary/30"
        >
          <Gauge className="w-3.5 h-3.5 text-primary" />
          <span>مؤشر النضج الرقابي للإدارة (Maturity Index)</span>
        </Button>
      </div>

      {/* ========================================================================= */}
      {/* 4. SUB-VIEW: TRIAD (THE AUDIT TRIAD: STANDARDS, GOVERNANCE, RISKS) */}
      {/* ========================================================================= */}
      {activeSubNode === "triad" && (
        <div className="space-y-6 animate-in fade-in duration-200 text-xs">
          {/* Orientation Banner for Triad */}
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                المثلث الرقابي الثلاثي الموحد لإدارة {currentDept.name}
              </span>
              <p className="text-muted-foreground leading-relaxed">
                لكل إدارة بالشركة، تنطلق المراجعة الداخلية من تقاطع الأركان الثلاثة: ما هي المعايير المنظمة؟ كيف تحكم الصلاحيات وتفصل المهام؟ وما هي المخاطر المتأصلة والمتبقية؟
              </p>
            </div>

            <Badge variant="outline" className="border-info/40 bg-info/10 text-info text-xs font-mono font-bold shrink-0">
              Standards • Governance • Risks
            </Badge>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Pillar 1: International Standards */}
            <Card className="border-border bg-card p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-info/40 bg-info/10 text-info font-bold text-[10px]">
                    الركن الأول
                  </Badge>
                  <BookOpen className="w-5 h-5 text-info" />
                </div>

                <h3 className="text-sm font-black text-foreground">
                  المعايير الدولية الحاكمة لإدارة {currentDept.name}
                </h3>

                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  المرجعية المعيارية التي تقيس المراجعة الداخلية مدى التزام الإدارة بها لضمان الامتثال والمهنية العالية.
                </p>

                {/* List of Applicable International Standards */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <span className="text-[10px] font-bold text-foreground block">المعايير الدولية المنظمة:</span>
                  <div className="space-y-2">
                    {currentDeptCycle.internationalStandards.map((std, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-secondary/50 border border-border space-y-1 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-info font-mono">{std.code}</span>
                          <span className="text-[9px] text-muted-foreground truncate max-w-[120px]">{std.issuer}</span>
                        </div>
                        <span className="font-bold text-foreground block text-[11px]">{std.name}</span>
                        <p className="text-muted-foreground text-[10px] leading-relaxed">{std.scope}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <Button
                  type="button"
                  onClick={() => setActiveSubNode("cycle")}
                  variant="outline"
                  size="sm"
                  className="w-full text-xs font-bold gap-1 h-7.5 rounded-lg border-border"
                >
                  <span>استعراض تدفق المعايير بالدورة</span>
                  <ArrowLeft className="w-3 h-3" />
                </Button>
              </div>
            </Card>

            {/* Pillar 2: Corporate Governance & SOD */}
            <Card className="border-border bg-card p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-destructive font-bold text-[10px]">
                    الركن الثاني
                  </Badge>
                  <Scale className="w-5 h-5 text-destructive" />
                </div>

                <h3 className="text-sm font-black text-foreground">
                  الحوكمة ومصفوفة الصلاحيات وفصل المهام (SOD)
                </h3>

                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  تنظيم خطوط السلطة وتفويض الصلاحيات (DOA) ومنع تركز المهام المتعارضة لحماية أصول الشركة من إساءة الاستخدام.
                </p>

                {/* Highlight SOD Rules */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <span className="text-[10px] font-bold text-foreground block">
                    أهم قواعد فصل المهام المتعارضة ({currentDeptCycle.segregationOfDuties.length} قواعد):
                  </span>
                  <div className="space-y-2">
                    {currentDeptCycle.segregationOfDuties.slice(0, 2).map((sod, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1 text-[11px]">
                        <span className="font-bold text-foreground block text-[11px]">
                          قاعدة {idx + 1}: {sod.rule}
                        </span>
                        <p className="text-destructive text-[10px] leading-relaxed">
                          <strong>الخطر عند المخالفة: </strong>{sod.riskIfNotApplied}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <Button
                  type="button"
                  onClick={() => setActiveSubNode("governance_sod")}
                  variant="outline"
                  size="sm"
                  className="w-full text-xs font-bold gap-1 h-7.5 rounded-lg border-border text-destructive hover:bg-destructive/10"
                >
                  <span>استعراض مصفوفة SOD الكاملة</span>
                  <ArrowLeft className="w-3 h-3" />
                </Button>
              </div>
            </Card>

            {/* Pillar 3: Risk Assessment & Anti-Fraud */}
            <Card className="border-border bg-card p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning font-bold text-[10px]">
                    الركن الثالث
                  </Badge>
                  <ShieldAlert className="w-5 h-5 text-warning" />
                </div>

                <h3 className="text-sm font-black text-foreground">
                  تقييم المخاطر المتأصلة والمتبقية ومكافحة الاحتيال
                </h3>

                <p className="text-muted-foreground text-[11px] leading-relaxed">
                  تحديد نقاط الضعف ومخططات التلاعب، وقياس كفاءة الضوابط لتخفيض الخطر المتأصل إلى مستوى متبقٍ مقبول.
                </p>

                {/* Fraud Schemes Snapshot */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <span className="text-[10px] font-bold text-foreground block">
                    مخططات الاحتيال الميدانية ({currentDept.topFraudSchemes.length} مخططات موثقة):
                  </span>
                  <div className="space-y-2">
                    {currentDept.topFraudSchemes.slice(0, 2).map((frd, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-warning/5 border border-warning/20 space-y-1 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-foreground text-[11px]">{frd.title}</span>
                          <Badge variant="secondary" className="text-[8px]">{frd.schemeType}</Badge>
                        </div>
                        <p className="text-muted-foreground text-[10px] line-clamp-1">{frd.mechanism}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <Button
                  type="button"
                  onClick={() => setActiveSubNode("risks_fraud")}
                  variant="outline"
                  size="sm"
                  className="w-full text-xs font-bold gap-1 h-7.5 rounded-lg border-border text-warning hover:bg-warning/10"
                >
                  <span>استعراض بنك المخاطر والاحتيال</span>
                  <ArrowLeft className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          </div>

          {/* ========================================================================= */}
          {/* INTERACTIVE RESIDUAL RISK SIMULATOR LAB */}
          {/* ========================================================================= */}
          <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div className="space-y-1">
                <h4 className="text-sm font-black text-foreground flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-primary" />
                  <span>محاكي تقييم الخطر المتبقي التفاعلي (Residual Risk Calculator)</span>
                </h4>
                <p className="text-[11px] text-muted-foreground">
                  جرب بنفسك كمتدرب: كيف تنقل الضوابط الرقابية كفاءة المنشأة من خطر متأصل حرج إلى خطر متبقٍ تحت السيطرة؟
                </p>
              </div>

              <Badge variant="secondary" className="text-xs font-mono font-bold self-start sm:self-auto">
                المعادلة: Residual = Inherent × (1 - Control Strength)
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              {/* Slider 1: Inherent Impact */}
              <div className="space-y-2 p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-foreground">شدة الأثر المتأصل (Impact):</span>
                  <span className="text-xs font-black text-primary font-mono">{simImpact} / 5</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={simImpact}
                  onChange={(e) => setSimImpact(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  {simImpact >= 4 ? "أثر مالي أو نظامي جسيم يهدد استمرارية المنشأة" : simImpact === 3 ? "أثر مالي وتشغيلي متوسط يمكن تحمله" : "أثر محدود وهامشي"}
                </span>
              </div>

              {/* Slider 2: Likelihood */}
              <div className="space-y-2 p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-foreground">احتمالية الحدوث (Likelihood):</span>
                  <span className="text-xs font-black text-info font-mono">{simLikelihood} / 5</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={simLikelihood}
                  onChange={(e) => setSimLikelihood(Number(e.target.value))}
                  className="w-full accent-info cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  {simLikelihood >= 4 ? "تكرار شبه مؤكد في ظل غياب الرقابة" : simLikelihood === 3 ? "حدوث محتمل على فترات دورية" : "نادر الحدوث"}
                </span>
              </div>

              {/* Slider 3: Control Strength */}
              <div className="space-y-2 p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-foreground">فاعلية الضوابط الرقابية (Controls):</span>
                  <span className="text-xs font-black text-success font-mono">{simControlStrength}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={simControlStrength}
                  onChange={(e) => setSimControlStrength(Number(e.target.value))}
                  className="w-full accent-success cursor-pointer"
                />
                <span className="text-[10px] text-muted-foreground block">
                  {simControlStrength >= 75 ? "ضوابط آلية وقائية محكمة مع فصل تام للمهام" : simControlStrength >= 40 ? "ضوابط يدوية كاشفة جزئية" : "غياب شبه تام للضوابط أو تعطيلها"}
                </span>
              </div>
            </div>

            {/* Results Cockpit */}
            <div className="p-4 rounded-xl bg-secondary/60 border border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[10px] text-muted-foreground block font-bold">الخطر المتأصل (Inherent):</span>
                  <span className="text-lg font-black text-foreground font-mono">{calcInherentRisk} / 25</span>
                </div>

                <div className="text-muted-foreground font-mono font-bold text-lg">➔</div>

                <div>
                  <span className="text-[10px] text-muted-foreground block font-bold">الخطر المتبقي الفعلي (Residual):</span>
                  <span className="text-xl font-black text-primary font-mono">{calcResidualRisk} / 25</span>
                </div>

                <div className="pr-4 border-r border-border">
                  <span className="text-[10px] text-muted-foreground block font-bold">تصنيف أولوية المراجعة:</span>
                  {getRiskLevelBadge(calcResidualRisk)}
                </div>
              </div>

              <div className="text-xs text-muted-foreground max-w-sm leading-relaxed">
                <strong className="text-foreground">قرار المراجع: </strong>
                {calcResidualRisk >= 10
                  ? "يجب إدراج هذه العملية ضمن أولويات خطة المراجعة السنوية الحالية وإصدار توصيات ملزمة لتقوية الضوابط."
                  : "مستوى الخطر يقع ضمن النطاق المقبول؛ يتم الاكتفاء بمراقبة دورية ومطابقة العينات."}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. SUB-VIEW: AXES (THE 4 SPECIALIZED AXES EXPANDABLE CARDS) */}
      {/* ========================================================================= */}
      {activeSubNode === "axes" && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                المحاور الأربعة الحاكمة للمستوى 2 (الفهم التشغيلي، الحوكمة، والمخاطر)
              </span>
              <p className="text-muted-foreground leading-relaxed">
                اضغط على أي محور لاستعراض تفاصيله الإجرائية، الخطوات التنفيذية، المتطلبات الإلزامية، والسؤال الذهبي.
              </p>
            </div>

            <Button
              type="button"
              onClick={() => setActiveSubNode("triad")}
              size="sm"
              className="bg-primary text-primary-foreground text-xs font-bold gap-1 h-8 rounded-xl cursor-pointer shrink-0"
            >
              <span>المثلث الرقابي الثلاثي</span>
              <ArrowLeft className="w-3 h-3" />
            </Button>
          </div>

          <div className="space-y-3.5">
            {LEVEL_2_AXES.map((axis) => {
              const AxisIcon = axis.icon;
              const key = `level_2_axis_${axis.number}`;
              const isDone = !!completedItems[key];
              const isExpanded = expandedAxisNum === axis.number;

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
                    onClick={() => setExpandedAxisNum(isExpanded ? null : axis.number)}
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
                            المحور {axis.number} من 4
                          </Badge>
                          <Badge variant="secondary" className="text-[10px] font-mono">
                            {axis.triadPillar}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground font-mono">
                            {axis.iiaStandardRef}
                          </span>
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

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="border-t border-border p-4 sm:p-6 bg-card space-y-5 animate-in fade-in duration-200">
                      {/* Objective */}
                      <div className="p-3.5 rounded-xl bg-secondary/50 border border-border space-y-1">
                        <span className="font-bold text-foreground text-xs flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-primary" />
                          الهدف المعرفي والمهني للمحور:
                        </span>
                        <p className="text-muted-foreground leading-relaxed text-[11px]">
                          {axis.objective}
                        </p>
                      </div>

                      {/* Action Steps & Mandatory Requirements */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2.5">
                          <h4 className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                            <Workflow className="w-3.5 h-3.5 text-primary" />
                            الخطوات التنفيذية العملية للمراجع:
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

                        <div className="space-y-2.5">
                          <h4 className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                            <Scale className="w-3.5 h-3.5 text-info" />
                            المتطلبات الإلزامية وفق المعايير:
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                        <div className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1.5">
                          <span className="font-bold text-destructive text-xs flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            أخطاء مهنية شائعة يقع فيها المراجع:
                          </span>
                          <ul className="space-y-1 text-[11px] text-muted-foreground">
                            {axis.keyPitfalls.map((pit, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-destructive font-black">•</span>
                                <span>{pit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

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

                      {/* Deliverable Footer */}
                      <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground font-bold">المخرج النهائي المعتمد:</span>
                          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary font-bold">
                            {axis.deliverable}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. SUB-VIEW: CYCLE (OPERATIONAL CYCLE STEPS & CONTROLS) */}
      {/* ========================================================================= */}
      {activeSubNode === "cycle" && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs">
          {/* Overview Card */}
          <div className="p-4 rounded-xl bg-card border border-border space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-primary text-sm">
                كيف تعمل إدارة {currentDept.name} ({currentDeptCycle.cycleName})
              </span>
              <Badge variant="outline" className="border-primary/30 text-primary font-mono text-[10px]">
                {currentDeptCycle.cycleCode}
              </Badge>
            </div>
            <p className="text-muted-foreground leading-relaxed text-[11px]">
              {currentDeptCycle.overview}
            </p>
          </div>

          {/* Steps Timeline */}
          <div className="space-y-3">
            <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5">
              <Workflow className="w-3.5 h-3.5 text-primary" />
              مراحل الدورة التشغيلية ونقاط الرقابة الحرجة ({currentDeptCycle.steps.length} مراحل):
            </h4>

            <div className="space-y-2.5">
              {currentDeptCycle.steps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="p-4 rounded-xl bg-card border border-border space-y-2.5 text-xs hover:border-primary/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-primary text-primary-foreground font-black text-xs flex items-center justify-center font-mono">
                        {st.stepNumber}
                      </span>
                      <span className="font-bold text-foreground text-sm">{st.title}</span>
                      <span className="text-[10px] text-muted-foreground font-mono">({st.stageName})</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px] font-medium">
                        المسؤول: {st.responsibleRole}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    <strong className="text-foreground">الهدف التشغيلي: </strong>{st.objective}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                    {/* Key Control Point */}
                    <div className="p-2.5 rounded-xl bg-warning/10 border border-warning/30 text-[11px] text-foreground space-y-0.5">
                      <span className="font-bold text-warning flex items-center gap-1 text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        نقطة الرقابة الحرجة (Key Control Point):
                      </span>
                      <p className="leading-relaxed">{st.keyControlPoint}</p>
                    </div>

                    {/* Standard Practice & Document */}
                    <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-[11px] text-foreground space-y-0.5">
                      <span className="font-bold text-info flex items-center gap-1 text-[11px]">
                        <BookOpen className="w-3.5 h-3.5" />
                        المرجعية المعيارية والمستند القياسي:
                      </span>
                      <p className="text-muted-foreground text-[10px] leading-relaxed">
                        {st.governingStandardPractice} • <span className="font-mono text-foreground font-bold">{st.standardDocument}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. SUB-VIEW: GOVERNANCE & SOD (SEGREGATION OF DUTIES) */}
      {/* ========================================================================= */}
      {activeSubNode === "governance_sod" && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                مصفوفة الفصل بين المهام المتعارضة (SOD Matrix) لإدارة {currentDept.name}
              </span>
              <p className="text-muted-foreground leading-relaxed">
                تحديد الصلاحيات المتقاطعة التي يُحظر جمعها لدى موظف واحد، وبيان الخطر الجسيم الناتج عن المخالفة.
              </p>
            </div>

            <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-destructive text-xs font-mono font-bold shrink-0">
              {currentDeptCycle.segregationOfDuties.length} قواعد SOD إلزامية
            </Badge>
          </div>

          {/* SOD Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {currentDeptCycle.segregationOfDuties.map((sod, idx) => (
              <Card
                key={idx}
                className="border-border bg-card p-4 rounded-2xl space-y-3 text-xs flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-destructive/30 text-destructive text-[10px] font-mono">
                      تعارض رقابي #{idx + 1}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {sod.internationalBenchmark}
                    </span>
                  </div>

                  <h5 className="font-bold text-foreground text-xs leading-snug flex items-start gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-destructive/10 text-destructive font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      !
                    </span>
                    <span>{sod.rule}</span>
                  </h5>

                  <div className="p-2.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1 text-[11px]">
                    <span className="font-bold text-destructive flex items-center gap-1 text-[10px]">
                      <AlertTriangle className="w-3 h-3" />
                      الخطر المترتب في حال عدم الفصل:
                    </span>
                    <p className="text-muted-foreground leading-relaxed">
                      {sod.riskIfNotApplied}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border text-[10px] text-muted-foreground flex items-center justify-between">
                  <span className="font-bold">المعيار المقارن:</span>
                  <span className="text-foreground font-mono">{sod.internationalBenchmark}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Standard Department KPIs */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
            <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              مؤشرات الأداء الرقابية والحوكمية القياسية (Standard Audit KPIs):
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentDeptCycle.standardKpis.map((kpi, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-secondary/40 border border-border space-y-1 text-[11px]">
                  <span className="font-bold text-foreground block">{kpi.metric}</span>
                  <Badge variant="outline" className="border-primary/30 text-primary text-[10px] font-mono">
                    المعيار المستهدف: {kpi.benchmark}
                  </Badge>
                  <p className="text-muted-foreground text-[10px] leading-relaxed pt-1">
                    {kpi.importance}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. SUB-VIEW: RISKS & FRAUD (OPERATIONAL VULNERABILITIES & FRAUD SCHEMES) */}
      {/* ========================================================================= */}
      {activeSubNode === "risks_fraud" && (
        <div className="space-y-6 animate-in fade-in duration-200 text-xs">
          {/* Key Vulnerabilities Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-warning" />
                <span>بنك الثغرات التشغيلية الميدانية الشائعة في إدارة {currentDept.name}:</span>
              </h4>
              <Badge variant="outline" className="border-warning/40 text-warning text-[10px] font-mono">
                {currentDept.keyVulnerabilities.length} ثغرات حرجة
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentDept.keyVulnerabilities.map((vul, idx) => (
                <Card key={idx} className="border-border bg-card p-4 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground text-xs">{vul.title}</span>
                    <Badge
                      variant={vul.impactLevel === "حرج" ? "destructive" : "secondary"}
                      className="text-[9px]"
                    >
                      أثر {vul.impactLevel}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{vul.description}</p>
                  <div className="p-2 rounded-lg bg-secondary/50 border border-border text-[10px] text-foreground">
                    <span className="text-muted-foreground font-bold">السبب الجذري (Root Cause): </span>
                    {vul.rootCause}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Fraud Schemes Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-foreground text-xs flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-destructive" />
                <span>مخططات الاحتيال المالي والمؤشرات الحمراء (Red Flags):</span>
              </h4>
              <Badge variant="outline" className="border-destructive/40 text-destructive text-[10px] font-mono">
                {currentDept.topFraudSchemes.length} قضايا احتيال
              </Badge>
            </div>

            <div className="space-y-3.5">
              {currentDept.topFraudSchemes.map((frd) => (
                <Card key={frd.id} className="border-border bg-card p-4 sm:p-5 rounded-2xl space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-destructive/10 text-destructive font-black text-xs flex items-center justify-center">
                        ⚡
                      </span>
                      <h5 className="font-black text-foreground text-sm">{frd.title}</h5>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">{frd.schemeType}</Badge>
                  </div>

                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    <strong className="text-foreground">آلية تنفيذ الاحتيال: </strong>
                    {frd.mechanism}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {/* Red Flags */}
                    <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1.5">
                      <span className="font-bold text-destructive flex items-center gap-1 text-[11px]">
                        <AlertTriangle className="w-3 h-3" />
                        المؤشرات الحمراء (Red Flags) التي يلاحظها المراجع:
                      </span>
                      <ul className="space-y-1 text-[10px] text-muted-foreground">
                        {frd.redFlags.map((rf, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-destructive font-black">•</span>
                            <span>{rf}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Audit Procedures */}
                    <div className="p-3 rounded-xl bg-info/5 border border-info/20 space-y-1.5">
                      <span className="font-bold text-info flex items-center gap-1 text-[11px]">
                        <ShieldCheck className="w-3 h-3" />
                        إجراءات الفحص والتحقيق التدقيقية:
                      </span>
                      <ul className="space-y-1 text-[10px] text-muted-foreground">
                        {frd.auditTestProcedures.map((ap, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-info font-black">•</span>
                            <span>{ap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>
                      <strong className="text-foreground">الضوابط الوقائية: </strong>
                      {frd.preventiveControls.join(" • ")}
                    </span>
                    <Badge variant="outline" className="border-destructive/30 text-destructive text-[10px] font-mono">
                      الأثر المالي: {frd.estimatedImpact}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. SUB-VIEW: WORKPAPER & CASE STUDY */}
      {/* ========================================================================= */}
      {activeSubNode === "workpaper" && (
        <div className="space-y-6 animate-in fade-in duration-200 text-xs">
          {/* Sample Workpaper Card */}
          <Card className="border-border bg-card p-5 rounded-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary font-mono text-[10px]">
                    ورقة عمل نموذجية معتمدة
                  </Badge>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    Ref: {currentDept.workpaperExample.refNumber}
                  </span>
                </div>
                <h4 className="text-sm font-black text-foreground">
                  {currentDept.workpaperExample.title}
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div>
                  <span className="text-muted-foreground font-bold block text-[10px]">هدف الاختبار (Objective):</span>
                  <p className="text-foreground text-[11px] leading-relaxed">{currentDept.workpaperExample.objective}</p>
                </div>

                <div>
                  <span className="text-muted-foreground font-bold block text-[10px]">نطاق العينة (Sample Scope):</span>
                  <p className="text-foreground text-[11px] leading-relaxed font-mono">{currentDept.workpaperExample.sampleScope}</p>
                </div>

                <div>
                  <span className="text-muted-foreground font-bold block text-[10px]">منهجية الفحص (Methodology):</span>
                  <p className="text-foreground text-[11px] leading-relaxed">{currentDept.workpaperExample.testingMethodology}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1">
                  <span className="font-bold text-destructive text-[11px]">ملخص الملاحظات المكتشفة (Findings):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{currentDept.workpaperExample.findingsSummary}</p>
                </div>

                <div className="p-3 rounded-xl bg-success/10 border border-success/30 space-y-1">
                  <span className="font-bold text-success text-[11px]">استنتاج وخلاصة رأي المراجع (Conclusion):</span>
                  <p className="text-foreground text-[11px] leading-relaxed">{currentDept.workpaperExample.auditConclusion}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Corporate Case Study */}
          <Card className="border-border bg-card p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="space-y-1">
                <Badge variant="outline" className="border-warning/40 text-warning text-[10px]">
                  دراسة حالة واقعية من كبرى الشركات
                </Badge>
                <h4 className="text-sm font-black text-foreground">
                  شركة خاضعة للفحص: {currentDept.caseStudy.companyType}
                </h4>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                <span className="font-bold text-destructive text-xs">السيناريو والمشكلة الميدانية:</span>
                <p className="text-muted-foreground text-[11px] leading-relaxed">{currentDept.caseStudy.problemScenario}</p>
              </div>

              <div className="p-3 rounded-xl bg-info/5 border border-info/20 space-y-1">
                <span className="font-bold text-info text-xs">إجراءات التحقيق والتقصي التي قادتها المراجعة:</span>
                <p className="text-foreground text-[11px] leading-relaxed">{currentDept.caseStudy.auditInvestigation}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                  <span className="font-bold text-foreground text-xs">الإجراء التصحيحي المتخذ (Corrective Action):</span>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{currentDept.caseStudy.correctiveAction}</p>
                </div>

                <div className="p-3 rounded-xl bg-success/10 border border-success/30 space-y-1">
                  <span className="font-bold text-success text-xs">الأثر المالي والمؤسسي المحقق:</span>
                  <p className="text-foreground text-[11px] leading-relaxed">{currentDept.caseStudy.businessOutcome}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 10. SUB-VIEW: CHECKLIST (INTERACTIVE FIELDWORK AUDIT CHECKLIST) */}
      {/* ========================================================================= */}
      {activeSubNode === "checklist" && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-primary font-bold block text-sm">
                قائمة التحقق الميدانية لإدارة {currentDept.name} ({currentDept.auditChecklist.length} بنود فحص)
              </span>
              <p className="text-muted-foreground leading-relaxed">
                قائمة الفحص القياسية التي يعتمد عليها المراجع أثناء التدقيق الميداني؛ حدد البنود للتحقق من استيفائها.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-left font-mono">
                <span className="text-[10px] text-muted-foreground block">نسبة إنجاز الفحص:</span>
                <span className="text-base font-black text-success">{checklistCompletionPercent}%</span>
              </div>
              <Badge className="bg-success text-success-foreground font-bold text-xs">
                {checklistDoneCount} من {currentDept.auditChecklist.length}
              </Badge>
            </div>
          </div>

          <div className="space-y-2.5">
            {currentDept.auditChecklist.map((item) => {
              const isChecked = !!checkedChecklist[item.itemNumber];

              return (
                <div
                  key={item.itemNumber}
                  onClick={() => toggleChecklistItem(item.itemNumber)}
                  className={cn(
                    "p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer select-none text-xs",
                    isChecked ? "bg-success/5 border-success/40" : "bg-card border-border hover:border-primary/40"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border",
                        isChecked ? "bg-success border-success text-success-foreground" : "border-border bg-secondary"
                      )}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-foreground text-xs">{item.controlRequirement}</span>
                        <Badge variant="outline" className="border-border text-[10px] font-mono">
                          بند #{item.itemNumber}
                        </Badge>
                      </div>

                      <p className="text-[11px] text-muted-foreground">
                        <strong className="text-foreground">المعيار الحاكم: </strong>{item.governingCriteria}
                      </p>

                      <p className="text-[10px] text-muted-foreground">
                        <strong className="text-foreground">طريقة التحقق الميداني: </strong>{item.verificationMethod}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant={isChecked ? "default" : "outline"}
                    className={cn(
                      "text-[10px] font-bold shrink-0",
                      isChecked ? "bg-success text-success-foreground" : "border-border text-muted-foreground"
                    )}
                  >
                    {isChecked ? "مكتمل ✓" : "قيد الفحص"}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. SUB-VIEW: DEPARTMENT MATURITY INDEX (مؤشر النضج الرقابي) */}
      {/* ========================================================================= */}
      {activeSubNode === "maturity" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border/80 p-5 rounded-2xl shadow-xs space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Gauge className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-black text-foreground">
                    مؤشر النضج الرقابي والتشغيلي لإدارة {currentDept.name} ({currentDept.englishName})
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    تقييم نضج الضوابط الرقابية والسياسات وفصل المهام والأتمتة وفق نموذج النضج المهني المعتمد
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={onOpenDeptModal}
                size="sm"
                className="bg-primary text-primary-foreground text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>تبديل الإدارة المستهدفة (16 إدارة)</span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <DepartmentMaturityIndex initialDeptId={currentDept.id} />
        </div>
      )}

      {/* Guided Next Step Recommendation */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs mt-4">
        <div className="space-y-0.5">
          <span className="text-primary font-bold block text-xs">الخطوة التالية في مسار التعلم الرقابي:</span>
          <p className="text-muted-foreground text-xs">
            بعد استيعاب فحص العمليات لـ 16 إدارة تشغيلية ومصفوفات SOD، انتقل إلى{" "}
            <strong>المحطة 09: دورة حياة المهمة الرقابية وبوابات الحوكمة السبع (من التخطيط حتى التقرير وتوكيد الجودة QAIP)</strong>.
          </p>
        </div>

        {onNavigateLevel && (
          <Button
            type="button"
            onClick={() => onNavigateLevel(9)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-8.5 rounded-xl cursor-pointer shadow-xs shrink-0"
          >
            <span>الانتقال لدورة حياة المهمة (المحطة 09)</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
