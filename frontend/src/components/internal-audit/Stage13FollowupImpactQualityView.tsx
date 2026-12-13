// src/components/internal-audit/Stage13FollowupImpactQualityView.tsx
// Stage 13: "المتابعة وقياس الأثر وضمان الجودة"
// (Audit Recommendation Follow-up, Remediation Verification, Business Impact & Quality Assurance)
// Authored by a 30-year veteran Chief Audit Executive (CAE) & QAIP Director.
// Covers all 9 foundational topics:
// 1. متابعة تنفيذ التوصيات (Recommendation Follow-up Architecture & Cadence)
// 2. التحقق من تنفيذ خطط العمل (Verification of CAP Implementation & Substantive Re-testing)
// 3. تقييم فاعلية الإجراءات التصحيحية (Remediation Effectiveness Evaluation - beyond paper closure)
// 4. إغلاق الملاحظات (Criteria & Protocol for Formal Finding Closure)
// 5. قياس أثر المراجعة الداخلية (Measuring Internal Audit Business Impact & Strategic Value)
// 6. قياس التحسينات التشغيلية والمالية (Quantifying Operational & Financial Improvements, Cost Savings & Fraud Recoveries)
// 7. مؤشرات أداء إدارة المراجعة الداخلية (Audit Department Balanced Scorecard & KPIs - GIAS 12.1)
// 8. تقييم جودة أعمال المراجعة (Quality Assessment of Audit Engagements & Ongoing QAIP Reviews)
// 9. التحسين المستمر (Continuous Improvement, Automation & Innovation in Audit Operations)
// Plus Advanced Level Switch (مفتاح المستوى المتقدم ⚡) with 4 specialist executive tracks:
// 1. مؤشرات العائد على استثمار نشاط المراجعة الداخلية وقياس القيمة المضافة (Internal Audit ROI & Value Quantification)
// 2. مصفوفة اختبار استدامة الضوابط وإعادة الفحص اللاحق (Sustainability Testing & Post-Remediation Re-Audit)
// 3. لوحة مؤشرات الأداء المتوازنة لإدارة المراجعة (Audit Balanced Scorecard - GIAS 12.1 Metrics)
// 4. بروتوكول قبول المخاطر المتبقية والتصعيد للجنة المراجعة (Residual Risk Acceptance & Board Escalation - GIAS Standard 15.2)

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  BarChart3,
  CheckCircle2,
  Award,
  ShieldCheck,
  Activity,
  FileCheck,
  Layers,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Download,
  Copy,
  Check,
  Target,
  Zap,
  AlertTriangle,
  Briefcase,
  HelpCircle,
  RefreshCw,
  SlidersHorizontal,
  Eye,
  Scale,
  FileText,
  BadgeCheck,
  ShieldAlert,
  PieChart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { StageOptionalQuizSwitch } from "@/components/internal-audit/StageOptionalQuizSwitch";
import { StageOptionalPathsDualSwitch } from "@/components/internal-audit/StageOptionalPathsDualSwitch";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";
import CustomerRatingModal from "@/components/reviews/CustomerRatingModal";

interface Stage13FollowupImpactQualityViewProps {
  stageContent: StagePedagogicalContent;
  progressRecord: StageProgressRecord;
  onUpdateProgress: (updated: StageProgressRecord) => void;
  nextStageTitle?: string;
  onNavigateStage?: (stageNumber: number) => void;
  onOpenAiMentor?: (query: string) => void;
  completedItems?: Record<string, boolean>;
  onMarkCompleted?: (key: string, label?: string) => void;
  handlePrintFullStageDossier?: () => void;
  existingReview?: any;
  setIsRatingModalOpen?: (open: boolean) => void;
  renderDeepDiveContent?: React.ReactNode;
}

export const Stage13FollowupImpactQualityView: React.FC<Stage13FollowupImpactQualityViewProps> = ({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle,
  onNavigateStage,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent
}) => {
  // Advanced Level Switch State
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "steps" | "simulator" | "case_study" | "quiz">("overview");

  // Remediation Simulator State
  const [activeScenarioId, setActiveScenarioId] = useState<string>("scen_1");
  const [selectedDecision, setSelectedDecision] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);

  // Workpaper Modal State

  // Mini-Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // 9 Core Foundation Topics
  const foundationTopics = [
    {
      id: 1,
      title: "متابعة تنفيذ التوصيات | Recommendation Follow-up Architecture",
      desc: "بناء جدول زمني ملزم، دورية الإحاطة الشهرية، وتصنيف حالات التوصيات (منفذة، قيد التنفيذ، متأخرة، مقبولة المخاطر).",
      icon: Clock,
      deliverable: "سجل متابعة التوصيات الرقابية المركزي (Recommendation Tracking Log)"
    },
    {
      id: 2,
      title: "التحقق من تنفيذ خطط العمل | Verification of CAP Implementation",
      desc: "الفحص الموضوعي للأدلة الثبوتية، واختبار العينات بعد التصحيح، وتجنب الاعتماد على الإفادات الشفهية أو البريد الإلكتروني.",
      icon: CheckCircle2,
      deliverable: "ورقة عمل اختبار التحقق الميداني من المعالجة (CAP Verification Workpaper)"
    },
    {
      id: 3,
      title: "تقييم فاعلية الإجراءات التصحيحية | Remediation Effectiveness Evaluation",
      desc: "التفريق الحاسم بين 'الإغلاق الإجرائي' و'العلاج الجذري'؛ هل تم القضاء على السبب الجذري أم تم ترقيع العرض ظاهرياً؟",
      icon: ShieldCheck,
      deliverable: "مصفوفة اختبار الفاعلية المستدامة للضوابط (Sustainability Matrix)"
    },
    {
      id: 4,
      title: "إغلاق الملاحظات | Criteria & Protocol for Formal Finding Closure",
      desc: "شروط وضوابط الإغلاق الرسمي: اكتمال الأدلة، اعتماد رئيس المهمة وموافقة CAE، وبروتوكول رفض طلبات الإغلاق غير المستوفاة.",
      icon: BadgeCheck,
      deliverable: "نموذج اعتماد إغلاق الملاحظة الرقابية (Formal Finding Closure Sign-off)"
    },
    {
      id: 5,
      title: "قياس أثر المراجعة الداخلية | Measuring Internal Audit Business Impact",
      desc: "التحول من قياس 'النشاط' (عدد التقارير) إلى قياس 'الأثر' (حجم المخاطر المخفضة، الحصانة المؤسسية، واستقرار العمليات).",
      icon: TrendingUp,
      deliverable: "تقرير الأثر الاستراتيجي السنوي للجنة المراجعة (Audit Value Impact Report)"
    },
    {
      id: 6,
      title: "قياس التحسينات التشغيلية والمالية | Operational & Financial Impact",
      desc: "قياس وفر التكاليف المباشرة، المبالغ المستردة من الاحتيال، تقليص فترات الدورات التشغيلية، ورفع كفاءة رأس المال العامل.",
      icon: BarChart3,
      deliverable: "بطاقة قياس الوفر المالي والمكاسب التشغيلية المحققة (Financial ROI Tracker)"
    },
    {
      id: 7,
      title: "مؤشرات أداء إدارة المراجعة الداخلية | Audit Department KPIs - GIAS 12.1",
      desc: "بطاقة الأداء المتوازن لإدارة المراجعة: نسبة إنجاز الخطة، زمن إصدار التقارير، نسبة التوصيات المنفذة، ورضا أصحاب المصلحة.",
      icon: Activity,
      deliverable: "لوحة مؤشرات الأداء المتوازنة لنشاط المراجعة (Audit Balanced Scorecard)"
    },
    {
      id: 8,
      title: "تقييم جودة أعمال المراجعة | Quality Assessment & QAIP Reviews",
      desc: "المراقبة الإشرافية المستمرة (Ongoing Monitoring)، والتقييمات الذاتية الدورية لكل مهمة وفق معيار GIAS 12.2.",
      icon: Award,
      deliverable: "قائمة مراجعة جودة أوراق العمل والمهمة الرقابية (Engagement QA Checklist)"
    },
    {
      id: 9,
      title: "التحسين المستمر | Continuous Improvement & Innovation",
      desc: "توظيف أدوات الأتمتة والذكاء الاصطناعي، تحديث أدلة العمل، وبرامج تدريب الفريق الرقابي لمواكبة التغيرات المعيارية والتقنية.",
      icon: RefreshCw,
      deliverable: "خطة التحسين والتطوير السنوية المعتمدة (QAIP Continuous Improvement Plan)"
    }
  ];

  // 4 Advanced Executive Tracks
  const advancedTracks = [
    {
      id: "adv_roi",
      title: "1. إطار قياس القيمة والعائد من نشاط المراجعة الداخلية | Internal Audit ROI & Value Framework",
      subtitle: "حساب نسبة العائد المالي المباشر وغير المباشر لقاء ميزانية نشاط المراجعة",
      icon: BarChart3,
      badge: "قياس القيمة الاستراتيجية",
      metrics: [
        "معادلة احتساب العائد المالي لنشاط المراجعة (ROI): (الوفر المالي المحقق + المبالغ المستردة) ÷ ميزانية إدارة المراجعة السنوية.",
        "تقدير «الخسائر التي تم تجنّبها» (Loss Avoidance): احتساب أثر سد ثغرات الاحتيال وحماية التدفقات النقدية قبل تسربها.",
        "مؤشر سرعة استجابة الإدارة لمعالجة الملاحظات الحرجة (Mean Time to Remediate - MTTR).",
        "توزيع قيمة التوصيات: 40% وفر مالي، 35% حماية أصول وامتثال، 25% تسريع عمليات تشغيلية."
      ],
      mentorInsight: "المراجعة الداخلية ليست مركز تكلفة (Cost Center)؛ عندما تعرض على مجلس الإدارة أن كل ريال أنفقته المراجعة حقق عائداً ووفرًا وحماية أصول بقيمة 4.8 ريال، تكتسب المراجعة المكانة الاستثمارية الاستراتيجية الأرفع."
    },
    {
      id: "adv_sustainability",
      title: "2. مصفوفة اختبار استدامة الضوابط وإعادة الفحص اللاحق | Sustainability Testing Protocol",
      subtitle: "التحقق الميداني العميق بعد 90 يوماً من إغلاق الملاحظة لضمان عدم انتكاس الرقابة",
      icon: ShieldCheck,
      badge: "منع الانتكاس الرقابي",
      metrics: [
        "فحص استدامة الضابط (Sustainability Testing): سحب عينة تشغيلية بعد 3 أشهر من إغلاق الملاحظة للتأكد من استمرار العمل بالضابط الجديد.",
        "معدل الانتكاس الرقابي (Control Relapse Rate): قياس نسبة الملاحظات التي عاودت الظهور في الدورات التالية.",
        "فحص أثر التغيير التنظيمي: هل تسبب تغيير المدير أو الموظف المسؤول في إلغاء الضابط المصحح؟",
        "التحول من الضوابط اليدوية (Manual) المعرضة للنسيان إلى الضوابط المبرمجة آلياً في ERP لمنع التكرار نهائياً."
      ],
      mentorInsight: "أخطر ما يواجه المراجع هو 'الإغلاق الوهمي'؛ حيث ترسل الإدارة تعميماً بالبريد، فتغلق الملاحظة، وبعد 6 أشهر تجد أن الموظفين عادوا للممارسات القديمة. الإغلاق المهني لا يعتمد الورق بل يختبر مخرجات النظام بعد الممارسة الفعلية."
    },
    {
      id: "adv_kpi_dashboard",
      title: "3. لوحة مؤشرات الأداء المتوازنة لنشاط المراجعة | Audit Balanced Scorecard - GIAS 12.1",
      subtitle: "الأبعاد الأربعة لقياس كفاءة وجودة قسم التدقيق الداخلي أمام لجنة المراجعة",
      icon: Activity,
      badge: "معايير GIAS 12.1",
      metrics: [
        "البعد الداخلي (Internal Processes): نسبة إنجاز الخطة السنوية (المستهدف > 90%) ومتوسط وقت إصدار التقرير بعد الفحص (< 15 يوم عمل).",
        "بعد أصحاب المصلحة (Stakeholders): مؤشر رضا لجنة المراجعة والإدارة التنفيذية عبر استطلاعات ما بعد المهمة (Post-Audit Survey > 85%).",
        "بعد التعلم والنمو (Innovation & Learning): ساعات التدريب المهني للمراجعين (CPE > 40 ساعة) ونسبة الحاصلين على شهادات CIA/CRMA/CISA.",
        "بعد الفاعلية الرقابية (Impact): نسبة إغلاق الملاحظات في موعدها المحدد (CAP On-Time Closure Rate > 85%)."
      ],
      mentorInsight: "وفق معيار GIAS 12.1، يلتزم الـ CAE بتطوير وقياس مؤشرات أداء سنوية متوازنة ومشاركتها مع لجنة المراجعة. هذه اللوحة هي شهادة نضج نشاط المراجعة وكفاءته التشغيلية."
    },
    {
      id: "adv_risk_escalation",
      title: "4. بروتوكول قبول المخاطر المتبقية والتصعيد للجنة المراجعة | GIAS Standard 15.2",
      subtitle: "إدارة رفض الإدارة للمعالجة وتوثيق قبول المخاطر أمام مجلس الإدارة",
      icon: AlertTriangle,
      badge: "إدارة المخاطر المتبقية",
      metrics: [
        "تحديد مستويات تحمل المخاطر (Risk Appetite Thresholds) للشركة وفرز الملاحظات غير القابلة للقبول الإداري.",
        "خطوات تفعيل معيار GIAS 15.2 عند إصرار الإدارة التنفيذية على عدم تنفيذ التوصية بدعوى التكلفة.",
        "عقد جلسة حوار رسمية بين الـ CAE والرئيس التنفيذي (CEO) لعرض التداعيات الكارثية للمخاطر غير المعالجة.",
        "في حال عدم الاتفاق: رفع مذكرة سرية رسمية عاجلة لرئيس لجنة المراجعة لنقل المسؤولية بالكامل إلى مجلس الإدارة."
      ],
      mentorInsight: "المراجع الداخلي لا يملك سلطة إجبار الإدارة على التنفيذ، لكنه يملك الواجب المهني والأخلاقي لمنع دفن المخاطر الجوهرية. عندما تقبل الإدارة خطراً يفوق شهية المخاطر، فإن وجهتها الوحيدة هي طاولة لجنة المراجعة."
    }
  ];

  // Remediation Simulator Scenarios
  const simulatorScenarios = [
    {
      id: "scen_1",
      title: "الحالة 1: طلب إغلاق ورقي بموجب تعميم إداري دون تعديل الصلاحيات في النظام",
      findingTitle: "غياب الفصل بين المهام (SOD): مسؤول الخزينة يملك صلاحية إنشاء الموردين واعتماد التحويلات",
      department: "الإدارة المالية والخزينة",
      managementClaim: "أرسل مدير المالية تعميماً بالبريد الإلكتروني يمنع موظف الخزينة من إنشاء الموردين، وطلب إغلاق الملاحظة رسمياً معتبراً أن الإجراء اكتمل.",
      evidenceSubmitted: "صورة من البريد الإلكتروني المرسل للموظفين + مذكرة توجيهية داخلية.",
      options: [
        {
          id: "opt_a",
          label: "الموافقة على إغلاق الملاحظة فوراً لأن التعميم الإداري يمثل وثيقة رسمية ملزمة للموظفين.",
          isCorrect: false,
          feedback: "❌ خطأ فادح! التعاميم الإدارية تمثل ضوابط توجيهية هشة (Directive Controls) لا تمنع ارتكاب التلاعب عملياً إذا ظلت الصلاحية التقنية مفتوحة في ERP. قبول الإغلاق هنا يمثل إغلاقاً ورقياً شكلياً خطيراً."
        },
        {
          id: "opt_b",
          label: "رفض الإغلاق، ومطالبة إدارة تقنية المعلومات بحذف صلاحية إنشاء الموردين من شاشة الخزينة، وإجراء فحص عينة لاحقة للتحقق من عدم إنشاء أي مورد.",
          isCorrect: true,
          feedback: "✅ تصرف مهني نموذجي! الملاحظة لا تُغلق إلا بإلغاء الصلاحية التقنية من جذورها (Preventive Automated Control) وفحص سجلات النظام (Audit Trail) للتأكد من انعدام المعاملات بعد تاريخ التعديل."
        },
        {
          id: "opt_c",
          label: "تعديل تصنيف الملاحظة من 'عالية الخطورة' إلى 'منخفضة' وتركها مفتوحة لأجل غير مسمى.",
          isCorrect: false,
          feedback: "❌ خطأ! مخاطر تضارب الصلاحيات وسرقة الأموال تظل عالية الخطورة طالما أن الصلاحية التقنية لم تسحب برمجياً."
        }
      ]
    },
    {
      id: "scen_2",
      title: "الحالة 2: إغلاق معالجة ثغرة الفاقد المستودعي وقياس وفر تشغيلي بـ 4.2 مليون ريال",
      findingTitle: "هدر وفروقات جرد مستودعي سنوية بمبلغ 6 ملايين ريال نتيجة غياب الباركود وضعف الرقابة على بوابات الصرف",
      department: "إدارة سلاسل الإمداد والمستودعات",
      managementClaim: "قامت الإدارة بتركيب نظام ماسحات الباركود الرقمي (WMS)، وتعيين حراسة أمنية ببوابات الإخراج، وتقديم نتائج جرد دوري لثلاثة أشهر تظهر انخفاض الفاقد بنسبة 92%.",
      evidenceSubmitted: "سجلات نظام WMS، تقارير الجرد الفعلي الربعي المدققة، وعقود أجهزة التتبع.",
      options: [
        {
          id: "opt_a",
          label: "رفض الإغلاق بدعوى ضرورة الانتظار لمدة 3 سنوات للتأكد الكامل من عدم حدوث أي اختلاس في المستقبل.",
          isCorrect: false,
          feedback: "❌ تصرف غير واقعي ويعطل قياس مؤشرات الإنجاز الرقابي؛ المراجعة تعتمد على أدلة كافية وملائمة خلال دورة تشغيلية كاملة."
        },
        {
          id: "opt_b",
          label: "إجراء اختبار تحقق ميداني مستقل على عينة من بوابات الصرف والباركود، والتأكد من انخفاض الفروقات، واعتماد إغلاق الملاحظة مع توثيق الأثر المالي بـ 4.2 مليون ريال سنوياً.",
          isCorrect: true,
          feedback: "✅ قرار احترافي متميز! تم التحقق من سلامة الضابط عملياً، والتأكد من انخفاض الخسائر، وحساب الأثر المالي كقيمة مضافة للمراجعة الداخلية."
        },
        {
          id: "opt_c",
          label: "إغلاق الملاحظة شفهياً دون توثيق أوراق عمل التحقق أو تسجيل الوفر المالي في تقرير لجنة المراجعة.",
          isCorrect: false,
          feedback: "❌ إغفال لإجراءات التوثيق المهني ولمعايير GIAS التي تلزم بتوثيق الفحص وإبراز القيمة المضافة المحققة."
        }
      ]
    },
    {
      id: "scen_3",
      title: "الحالة 3: رفض الإدارة لمعالجة ثغرة فحص أمني للمتعاقدين وتبريرها بقبول المخاطر",
      findingTitle: "عدم إجراء التحريات الأمنية والجنائية على موظفي شركات الحراسة ونظافة مراكز البيانات الحساسة",
      department: "إدارة المرافق والأمن والسلامة",
      managementClaim: "رفض مدير الأمن تنفيذ التوصية بدعوى أن التحريات الأمنية ستزيد تكلفة عقود المقاولين بنسبة 15%، وقدم خطاباً يفيد بقبوله للمخاطر نيابة عن الشركة.",
      evidenceSubmitted: "خطاب مذيل بتوقيع مدير الأمن يفيد بتحمل إدارته للمسؤولية عن أي تسريب.",
      options: [
        {
          id: "opt_a",
          label: "قبول الخطاب وإغلاق الملاحظة فوراً باعتبار أن مدير الأمن مخول بقبول مخاطر إدارته.",
          isCorrect: false,
          feedback: "❌ انتهاك جسيم للحوكمة! مدير إدارة تشغيلية لا يملك صلاحية قبول مخاطر سيبرانية ومادية حرجة قد تؤدي لتدمير مراكز بيانات المنشأة بالكامل."
        },
        {
          id: "opt_b",
          label: "تصعيد الملاحظة وفق معيار GIAS 15.2 للـ CAE للاجتماع بالرئيس التنفيذي، وإذا تم الإصرار، رفع تقرير عاجل للجنة المراجعة ومجلس الإدارة للبت في قبول المخاطر.",
          isCorrect: true,
          feedback: "✅ الإجراء القانوني والمهني الصحيح تماماً! مخاطر أمن مراكز البيانات تتجاوز شهية المخاطر ولا يملك قبولها إلا مجلس الإدارة أو لجنة المراجعة المفوضة."
        },
        {
          id: "opt_c",
          label: "الدخول في تراشق إعلامي داخلي وتوبيخ مسؤولي الأمن في الاجتماعات العامة.",
          isCorrect: false,
          feedback: "❌ سلوك غير مهني يضر بسمعة المراجعة؛ المعايير وضعت قنوات حوكمة واضحة للتصعيد الرقابي الرصين."
        }
      ]
    }
  ];

  const currentScenario = simulatorScenarios.find(s => s.id === activeScenarioId) || simulatorScenarios[0];

  // Handle Scenario Choice
  const handleSelectDecision = (optId: string) => {
    setSelectedDecision(optId);
    setShowFeedback(true);
  };

  // Mini-Quiz Submission
  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    stageContent.quiz.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const passed = correctCount >= 4;
    onUpdateProgress({
      ...progressRecord,
      quizScore: correctCount * 20,
      quizPassed: passed,
      isCompleted: passed || progressRecord.isCompleted
    });
    if (passed) {
      toast.success(`مبروك! اجتزت اختبار المرحلة 13 بنجاح (${correctCount}/5)`);
    } else {
      toast.error(`حصلت على (${correctCount}/5) - يلزم 4 إجابات صحيحة للاجتياز. راجع المفاهيم وحاول مجدداً.`);
    }
  };


  return (
    <div className="space-y-1 animate-in fade-in duration-300">

      {/* ========================================================================= */}
      {/* 1. HERO BANNER: STAGE 13 COCKPIT                                         */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card to-emerald-500/5 p-3 md:p-3.5 shadow-2xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="space-y-1.5 text-right max-w-3xl">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[11px] px-2.5 py-0.5">
                المرحلة 13 من 15
              </Badge>
              <Badge variant="outline" className="border-emerald-600/30 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 text-[11px] font-bold px-2.5 py-0.5">
                دورة حياة المهمة الرقابية • الحصاد وقياس الأثر
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-bold px-2.5 py-0.5">
                GIAS 2024: المجال الرابع والخامس (Standards 12.1, 14.6, 15.1, 15.2)
              </Badge>
            </div>

            <h1 className="text-lg sm:text-xl lg:text-2xl font-black text-foreground tracking-tight leading-tight">
              <span dir="rtl">المرحلة 13: المتابعة وقياس الأثر وضمان الجودة</span>
              <span dir="ltr" className="text-primary font-sans font-bold text-xs sm:text-sm mr-2 inline-block">| Follow-up, Impact Assessment & QAIP</span>
            </h1>

            <p className="text-xs sm:text-sm text-foreground/85 leading-snug">
              مرحلة المتابعة الرقابية وقياس الأثر: التحقق الميداني من تنفيذ خطط المعالجة الجذرية، تقييم فاعلية الضوابط المصححة لمنع الانتكاس، قياس الوفر المالي والأثر الاستراتيجي المضاف، وإدارة منظومة ضمان جودة أعمال المراجعة (QAIP) للتحسين المستمر.
            </p>

            <div className="flex items-center gap-3 pt-0.5 flex-wrap text-[11px] text-muted-foreground font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                المدة المقدرة: 50 دقيقة
              </span>
              <span className="flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-emerald-600" />
                9 محاور تأسيسية • 4 مسارات متقدمة
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                محاكي إغلاق الملاحظات • قالبا عمل معتمدان
              </span>
            </div>
          </div>

          {/* Action & Mentor Dock */}
          <div className="flex flex-wrap lg:flex-col gap-1.5 w-full lg:w-auto shrink-0">
            {onOpenAiMentor && (
              <Button
                type="button"
                onClick={() => onOpenAiMentor("اشرح لي منهجية التحقق من فاعلية الإجراءات التصحيحية وكيفية احتساب العائد المالي لنشاط المراجعة الداخلية (ROI) وفق معايير GIAS")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs h-8.5 px-3.5 rounded-xl shadow-2xs gap-1.5 cursor-pointer transition-all"
              >
                <Zap className="w-3.5 h-3.5 text-yellow-300" />
                <span>استشر مرشد المراجعة والجودة</span>
              </Button>
            )}


            
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. NAVIGATION DOCK                                                        */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-1.5 border-b border-border/80 pb-2 overflow-x-auto scrollbar-none">
        {[
          { id: "overview", label: "المحاور الـ 9 التأسيسية", icon: Layers },
          { id: "steps", label: "خطوات التنفيذ الـ 5 المعتمدة", icon: CheckCircle2 },
          { id: "simulator", label: "محاكي التحقق وإغلاق الملاحظات", icon: Activity },
          { id: "case_study", label: "الحالة العملية الواقعية", icon: Briefcase },
          { id: "quiz", label: "الاختبار القصير (5 أسئلة)", icon: HelpCircle }
        ].map(tab => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
                isActive
                  ? "bg-emerald-600 text-white shadow-2xs"
                  : "bg-card hover:bg-secondary/80 text-muted-foreground hover:text-foreground border border-border/70"
              )}
            >
              <TabIcon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 3. TAB 1: 9 FOUNDATION TOPICS                                             */}
      {/* ========================================================================= */}
      {activeTab === "overview" && (
        <div className="space-y-2">
          <div className="text-right space-y-0.5">
            <h2 className="text-base sm:text-lg font-black text-foreground flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>الموضوعات الـ 9 الأساسية لمرحلة المتابعة والأثر وضمان الجودة</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              المرتكزات المهنية لتحويل الملاحظات الرقابية من حبر على ورق إلى مناعة مؤسسية مستدامة وقيمة مضافة قابلة للقياس
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {foundationTopics.map(topic => {
              const TopicIcon = topic.icon;
              return (
                <div
                  key={topic.id}
                  className="p-3 rounded-xl bg-card border border-border/80 hover:border-emerald-500/50 hover:shadow-2xs transition-all text-right space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600">
                        <TopicIcon className="w-4 h-4" />
                      </div>
                      <Badge variant="outline" className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 border-emerald-500/30 px-2 py-0">
                        محور #{topic.id}
                      </Badge>
                    </div>

                    <h3 className="font-black text-xs sm:text-sm text-foreground leading-snug">
                      {topic.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-snug">
                      {topic.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border/70">
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                      <Target className="w-3 h-3 shrink-0" />
                      <span>المخرج: {topic.deliverable}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Deep Explanation Summary */}
          <div className="p-3 rounded-xl bg-card border border-border/80 space-y-1.5 text-right">
            <h3 className="font-black text-sm text-foreground flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>منهجية المتابعة وقياس الأثر وضمان الجودة (QAIP) وفق معايير GIAS 2024</span>
            </h3>
            <div className="space-y-1 text-xs text-foreground/85 leading-snug">
              <p>
                تنص معايير المراجعة الداخلية العالمية (GIAS 2024 - المعيار 15.1) على أن الرئيس التنفيذي للمراجعة (CAE) ملزم بإنشاء منهجية واضحة لمتابعة النتائج التي تم إبلاغ الإدارة بها والتحقق من قيام الإدارة بتنفيذ إجراءات فعالة لمعالجة المخاطر. لا تنتهي مسؤولية المراجع بمجرد إصدار التقرير؛ بل تبدأ مرحلة الاختبار الحقيقي لقيمة عمله.
              </p>
              <p>
                كما يلزم المعيار 12.1 و 12.2 بتأسيس والحفاظ على برنامج لضمان وتحسين الجودة (QAIP) يتضمن التقييمات المستمرة لأداء المهمة ومراقبة مؤشرات الأداء المتوازنة لرفع تقارير دورية للجنة المراجعة، لضمان استمرار ممارسة المهنة بأعلى درجات المهنية والمصداقية.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB 2: EXECUTION STEPS                                                 */}
      {/* ========================================================================= */}
      {activeTab === "steps" && (
        <div className="space-y-2 text-right">
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>خطوات التنفيذ الإجرائية الخمس المعتمدة (Execution Steps)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              دليل عملي متدرج للمراجع الداخلي لإدارة عملية المتابعة الميدانية والتحقق من المعالجة وإصدار تقرير الجودة
            </p>
          </div>

          <div className="space-y-2.5">
            {stageContent.executionSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="p-3 rounded-xl bg-card border border-border/80 hover:border-emerald-500/40 transition-all space-y-2.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2.5 flex-wrap">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className="bg-emerald-600 text-white font-black text-xs px-2 py-0.5">
                        الخطوة الإجرائية {step.stepNumber}
                      </Badge>
                      <Badge variant="outline" className="text-xs font-bold border-border/80">
                        {step.phase}
                      </Badge>
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-foreground mt-0.5">
                      {step.title}
                    </h3>
                  </div>

                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/25">
                    المخرج: {step.deliverable}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-border/70 pt-2">
                  <span className="text-xs font-bold text-foreground">الإجراءات التنفيذية الإلزامية:</span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs text-foreground/90">
                    {step.actionItems.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 bg-secondary/30 p-2 rounded-lg">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs text-foreground/90 flex items-start gap-2">
                    <Zap className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">نصيحة المراجع المخضرم:</strong>
                      {step.professionalTip}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs text-foreground/90 flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-700 dark:text-amber-400 block mb-0.5">خطأ شائع يجب تفاديه:</strong>
                      {step.commonMistake}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: REMEDIATION SIMULATOR                                           */}
      {/* ========================================================================= */}
      {activeTab === "simulator" && (
        <div className="space-y-2 text-right">
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span>محاكي التحقق من فاعلية المعالجة وإغلاق الملاحظات (Remediation Lab)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              اختبر مهاراتك الرقابية في فحص ادعاءات الإدارة، كشف الإغلاقات الورقية الشكلية، وحساب الأثر المالي الحقيقي
            </p>
          </div>

          {/* Scenario Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {simulatorScenarios.map((scen, idx) => (
              <button
                key={scen.id}
                type="button"
                onClick={() => {
                  setActiveScenarioId(scen.id);
                  setSelectedDecision(null);
                  setShowFeedback(false);
                }}
                className={cn(
                  "p-2.5 rounded-xl border text-right transition-all cursor-pointer space-y-1",
                  activeScenarioId === scen.id
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                    : "bg-card border-border/80 hover:bg-secondary/70 text-foreground"
                )}
              >
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={cn("text-[10px] font-bold", activeScenarioId === scen.id ? "text-white border-white/40" : "")}>
                    حالة عمل #{idx + 1}
                  </Badge>
                  <Activity className="w-3.5 h-3.5 opacity-80" />
                </div>
                <h4 className="font-black text-xs line-clamp-2 leading-snug">
                  {scen.title}
                </h4>
              </button>
            ))}
          </div>

          {/* Active Scenario Card */}
          <div className="p-3 rounded-xl bg-card border border-border/80 space-y-3 shadow-2xs">
            <div className="space-y-2 border-b border-border/70 pb-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <Badge className="bg-emerald-600 text-white font-bold text-xs">
                  {currentScenario.department}
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">
                  معرف الحالة: {currentScenario.id}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">الملاحظة الرقابية الأصلية:</span>
                <p className="font-black text-xs sm:text-sm text-foreground">
                  {currentScenario.findingTitle}
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-secondary/50 border border-border/80 space-y-0.5 text-xs">
                <span className="font-bold text-foreground block">ادعاء الإدارة الخاضعة وطلب الإغلاق:</span>
                <p className="text-muted-foreground leading-snug">
                  "{currentScenario.managementClaim}"
                </p>
              </div>

              <div className="text-xs text-foreground/80 flex items-center gap-2">
                <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>المستندات والأدلة المرفقة مع الطلب: <strong>{currentScenario.evidenceSubmitted}</strong></span>
              </div>
            </div>

            {/* Decision Prompt */}
            <div className="space-y-2">
              <span className="font-black text-xs sm:text-sm text-foreground block">
                ما هو قرارك المهني كمسؤول متابعة وجودة التدقيق؟
              </span>

              <div className="space-y-1.5">
                {currentScenario.options.map(opt => {
                  const isSelected = selectedDecision === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectDecision(opt.id)}
                      className={cn(
                        "w-full text-right p-2.5 rounded-xl border transition-all cursor-pointer text-xs sm:text-sm font-medium leading-snug flex items-start gap-2.5",
                        isSelected
                          ? "border-emerald-600 bg-emerald-500/10 text-foreground ring-1 ring-emerald-500/30"
                          : "border-border/80 bg-card hover:bg-secondary/60 text-foreground/90"
                      )}
                    >
                      <div className={cn(
                        "w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5",
                        isSelected ? "border-emerald-600 bg-emerald-600 text-white" : "border-border/80"
                      )}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback Box */}
            {showFeedback && (
              <div className={cn(
                "p-3 rounded-xl border animate-in fade-in duration-200 text-xs sm:text-sm leading-snug",
                currentScenario.options.find(o => o.id === selectedDecision)?.isCorrect
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100"
                  : "bg-red-500/10 border-red-500/40 text-red-950 dark:text-red-100"
              )}>
                <div className="font-bold mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>التقييم والتحليل المهني للقرار:</span>
                </div>
                <p>{currentScenario.options.find(o => o.id === selectedDecision)?.feedback}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB 5: REALISTIC CASE STUDY                                            */}
      {/* ========================================================================= */}
      {activeTab === "case_study" && (
        <div className="space-y-2 text-right">
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-600" />
              <span>الحالة العملية الواقعية (Real-World Case Study)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              محاكاة عملية لمتابعة معالجة ثغرات سلاسل الإمداد وقياس أثر وفر 24 مليون ريال وتقييم جودة المهمة
            </p>
          </div>

          <div className="p-3 rounded-xl bg-card border border-border/80 space-y-3 shadow-2xs">
            <div className="space-y-1.5 border-b border-border/70 pb-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-emerald-600 text-white font-bold text-xs">
                  دراسة حالة متقدمة
                </Badge>
                <Badge variant="outline" className="text-xs font-mono">
                  {stageContent.caseStudy.id}
                </Badge>
              </div>
              <h3 className="text-base font-black text-foreground">
                {stageContent.caseStudy.title}
              </h3>
            </div>

            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 space-y-0.5 text-xs sm:text-sm leading-snug">
                <strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">سياق المنشأة وبيئة الأعمال:</strong>
                <p className="text-foreground/90">{stageContent.caseStudy.companyContext}</p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-0.5 text-xs sm:text-sm leading-snug">
                <strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">السيناريو والمأزق الرقابي:</strong>
                <p className="text-foreground/90">{stageContent.caseStudy.scenario}</p>
              </div>
            </div>

            {/* Required Tasks */}
            <div className="space-y-2 border-t border-border/70 pt-2.5">
              <span className="font-black text-xs sm:text-sm text-foreground block">
                المهام والتكليفات المطلوبة من فريق المتابعة والجودة:
              </span>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-foreground/90">
                {stageContent.caseStudy.tasks.map((task, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2 bg-secondary/30 p-2 rounded-lg">
                    <span className="w-4 h-4 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {tIdx + 1}
                    </span>
                    <span className="leading-snug">{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Model Solution Accordion */}
            {stageContent.caseStudy.modelSolution && (
              <div className="border-t border-border/70 pt-2.5 space-y-2.5">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                  <span className="font-black text-xs sm:text-sm text-emerald-800 dark:text-emerald-200 block">
                    خطة الحل والتحقق النموذجية المعتمدة (Model Solution):
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-snug">
                    {stageContent.caseStudy.modelSolution.analysis}
                  </p>
                </div>

                {stageContent.caseStudy.modelSolution.actionPlan && (
                  <div className="space-y-1.5">
                    <span className="font-bold text-xs text-foreground block">خطوات التحقق الميداني وقياس الأثر:</span>
                    <ul className="space-y-1.5 text-xs text-foreground/90">
                      {(Array.isArray(stageContent.caseStudy.modelSolution.actionPlan)
                        ? stageContent.caseStudy.modelSolution.actionPlan
                        : [stageContent.caseStudy.modelSolution.actionPlan]
                      ).map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 bg-card p-2 rounded-lg border border-border/70">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB 6: MINI-QUIZ                                                       */}
      {/* ========================================================================= */}
      {activeTab === "quiz" && (
        <div className="space-y-2 text-right">
          <div className="space-y-0.5">
            <h2 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-emerald-600" />
              <span>الاختبار القصير لتقييم استيعاب المرحلة 13 (5 أسئلة سيناريوهات)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              اختبر استيعابك لمعايير المتابعة (GIAS 15.1)، قياس القيمة المضافة، وبروتوكول ضمان الجودة (QAIP)
            </p>
          </div>

          <div className="space-y-2.5">
            {stageContent.quiz.map((q, qIdx) => (
              <div
                key={q.id}
                className="p-3 rounded-xl bg-card border border-border/80 space-y-2.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="outline" className="text-xs font-mono border-emerald-500/40 text-emerald-700 dark:text-emerald-400">
                    سؤال #{qIdx + 1}
                  </Badge>
                  {quizSubmitted && (
                    <Badge className={selectedAnswers[q.id] === q.correctAnswer ? "bg-emerald-600 text-white" : "bg-red-600 text-white"}>
                      {selectedAnswers[q.id] === q.correctAnswer ? "إجابة صحيحة ✓" : "إجابة غير دقيقة ✗"}
                    </Badge>
                  )}
                </div>

                <h3 className="font-black text-xs sm:text-sm text-foreground leading-snug">
                  {q.question}
                </h3>

                <div className="space-y-1.5 pt-0.5">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[q.id] === optIdx;
                    const isCorrect = q.correctAnswer === optIdx;
                    let optionStyle = "border-border/80 bg-card hover:bg-secondary/60 text-foreground/90";

                    if (quizSubmitted) {
                      if (isCorrect) {
                        optionStyle = "border-emerald-600 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 font-bold";
                      } else if (isSelected && !isCorrect) {
                        optionStyle = "border-red-600 bg-red-500/15 text-red-950 dark:text-red-100";
                      }
                    } else if (isSelected) {
                      optionStyle = "border-emerald-600 bg-emerald-500/10 text-foreground font-bold ring-1 ring-emerald-500/30";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                        className={cn(
                          "w-full text-right p-2.5 rounded-lg border transition-all text-xs sm:text-sm flex items-start gap-2 cursor-pointer disabled:cursor-default",
                          optionStyle
                        )}
                      >
                        <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center shrink-0 mt-0.5 text-[11px]">
                          {["أ", "ب", "ج", "د"][optIdx]}
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="p-2.5 rounded-lg bg-secondary/60 border border-border/80 text-xs text-foreground/90 leading-snug mt-1">
                    <strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">الشرح والتأصيل المعياري:</strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            ))}

            <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-border/80 flex-wrap">
              {!quizSubmitted ? (
                <Button
                  type="button"
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(selectedAnswers).length < stageContent.quiz.length}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm h-9 px-6 rounded-xl cursor-pointer disabled:opacity-50"
                >
                  اعتماد الإجابات وتقييم النتيجة
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => {
                    setQuizSubmitted(false);
                    setSelectedAnswers({});
                  }}
                  variant="outline"
                  className="font-bold text-xs h-8 rounded-lg gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>إعادة المحاولة من جديد</span>
                </Button>
              )}

              
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      <StageOptionalPathsDualSwitch
        stageNumber={13}
        isAdvancedExpanded={isAdvancedExpanded}
        onToggleAdvanced={() => setIsAdvancedExpanded(prev => !prev)}
        isQuizExpanded={isQuizExpanded}
        onToggleQuiz={() => setIsQuizExpanded(prev => !prev)}
        advancedTitle="المستوى المتقدم [اختياري]"
        quizTitle="الاختبار [اختياري]"
      />

      {/* Advanced Expandable Container */}
      {isAdvancedExpanded && (
        <div className="space-y-3 pt-1 animate-in fade-in-50 duration-300">
          <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
            <div className="flex items-center gap-2.5">
              <Zap className="w-4 h-4 text-amber-600" />
              <div>
                <h4 className="text-xs sm:text-sm font-black text-foreground">
                  المستوى المتقدم: المتابعة التنفيذية، العائد الرقابي، وضمان الجودة ⚡
                </h4>
                <p className="text-[11px] text-muted-foreground">
                  4 مسارات استراتيجية: قياس العائد المالي (ROI)، اختبار الاستدامة، بطاقة الأداء المتوازن، وبروتوكول قبول المخاطر (GIAS 15.2)
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAdvancedExpanded(false)}
              className="text-xs font-bold border-amber-500/30 text-amber-700 hover:bg-amber-500/10 gap-1.5 h-8"
            >
              <span>طي المحتوى المتقدم</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {advancedTracks.map(track => {
              const TrackIcon = track.icon;
              return (
                <div
                  key={track.id}
                  className="p-3 rounded-xl bg-card border border-primary/25 hover:border-primary/50 transition-all shadow-2xs space-y-2 text-right"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="p-1.5 rounded-lg bg-primary/10 text-primary shrink-0">
                      <TrackIcon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h4 className="font-black text-xs sm:text-sm text-foreground">
                          {track.title}
                        </h4>
                        <Badge variant="outline" className="text-[10px] font-bold border-primary/40 text-primary bg-primary/5">
                          {track.badge}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {track.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1 text-xs text-foreground/90 border-t border-border/60 pt-2">
                    {track.metrics.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-2 rounded-lg bg-secondary/50 border border-border/80 text-[11px] text-muted-foreground leading-snug flex items-start gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>{track.mentorInsight}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quiz Expandable Container */}
      {isQuizExpanded && (
        <div className="mt-2 animate-in fade-in-50 duration-300">
          <StageOptionalQuizSwitch stageNumber={13} hideHeader={true} defaultExpanded={true} onClose={() => setIsQuizExpanded(false)} />
        </div>
      )}

      {/* ========================================================================= */}
      {/* DUAL OPTIONAL SWITCHES: ADVANCED LEVEL & QUIZ (مفتاحا المستوى المتقدم والاختبار) */}
      {/* ====={/* Render Deep Dive Content if present */}
      {renderDeepDiveContent}
    </div>
  );
};

export default Stage13FollowupImpactQualityView;
