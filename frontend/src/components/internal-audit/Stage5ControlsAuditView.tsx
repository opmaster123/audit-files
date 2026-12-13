// src/components/internal-audit/Stage5ControlsAuditView.tsx
// Redesigned Stage 5: "فحص وتقييم أنظمة الرقابة الداخلية"
// (Internal Controls Testing, Evaluation & RCM Engineering)
// Crafted by a 30-year veteran Internal Audit Expert for newcomers & practitioners.
// Covers all 8 core foundational topics with engaging storytelling, interactive RCM explorer,
// SoD conflict matrix, automated vs. manual controls testing, gamified micro-challenge,
// and commercial bridges.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ShieldAlert,
  Layers,
  Lock,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  Copy,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Star,
  BookOpen,
  Check,
  Target,
  ArrowRight,
  Cpu,
  Users,
  CheckSquare,
  HelpCircle,
  Briefcase,
  FileSpreadsheet,
  Activity,
  Zap,
  Eye,
  Scale,
  Compass
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";
import InteractiveRcmBuilder from "./InteractiveRcmBuilder";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";

interface Stage5ControlsAuditViewProps {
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

export default function Stage5ControlsAuditView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle: _nextStageTitle,
  onNavigateStage: _onNavigateStage,
  onOpenAiMentor: _onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview,
  setIsRatingModalOpen,
  renderDeepDiveContent: _renderDeepDiveContent
}: Stage5ControlsAuditViewProps) {
  // Micro-Challenge State (ToD vs. ToE vs. Rubber Stamping)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState<boolean>(false);


  // Active topic filter/tab in the 8 topics suite
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // RCM Interactive Explorer Active Filter (All, Automated, Manual)
  const [rcmFilter, setRcmFilter] = useState<"all" | "automated" | "manual">("all");
  const [rcmStudioMode, setRcmStudioMode] = useState<"builder" | "explorer">("builder");

  // Progressive Disclosure: Optional section for advanced specialists (IIA GIAS Standard 13.2 & 13.3)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage5-optional-standards-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    toast.info("تمت العودة للمسار التدريبي المبسط بنجاح ✓");
  };


  // Handle micro-challenge selection
  const handleSelectOption = (idx: number) => {
    setSelectedAnswer(idx);
    setHasSubmittedAnswer(true);

    if (idx === 1) {
      toast.success("إجابة احترافية نموذجية! (+100 XP) لقد شخصت فخ التوقيع الصوري وعيب فاعلية التشغيل ببراعة 🛡️");
      if (onMarkCompleted) {
        onMarkCompleted("stage_5_micro_challenge", "تحدي فحص الضوابط: كشف فخ التوقيع الصوري والتمييز بين ToD و ToE");
      }
      // Update progress record
      if (!progressRecord.quizPassed) {
        onUpdateProgress({
          ...progressRecord,
          quizPassed: true,
          quizScore: 100,
          isCompleted: progressRecord.explanationRead && progressRecord.templatesViewed
        });
      }
    } else {
      toast.error("إجابة غير دقيقة! راجع الفرق بين كفاية التصميم المكتوب وفاعلية تطبيقه العملي في الميدان.");
    }
  };

  // Mark understanding stage
  const handleAcknowledgeBasics = () => {
    onUpdateProgress({
      ...progressRecord,
      explanationRead: true,
      templatesViewed: true,
      isCompleted: Boolean(progressRecord.quizPassed)
    });
    toast.success("تم استيعاب منهجية فحص الرقابة وإعداد مصفوفة RCM بنجاح! (+50 XP)");
  };

  // The 8 Core Topics Data
  const stage5TopicsList = [
    {
      id: "topic-1",
      number: 1,
      title: "تقييم تصميم الضوابط الرقابية | Test of Design - ToD",
      subtitle: "هل الضابط المكتوب كافٍ منطقياً لمنع الخطر إذا طُبق كما ينبغي؟",
      icon: ShieldCheck,
      colorClass: "text-primary bg-primary/10 border-primary/20",
      content: {
        summary: "اختبار التصميم هو الخطوة الأولى الإلزامية قبل النزول للميدان؛ هدفه التحقق من أن هندسة الضابط والسياسة المكتوبة قادرة منطقياً على إغلاق باب الخطر.",
        keyPoints: [
          {
            term: "الفحص المكتبي للسياسات (Policy Adequacy)",
            desc: "قراءة صياغة الإجراء: هل يحدد الضابط بدقة من المسؤول؟ متى يتدخل؟ كيف يتحقق؟ وما هو الدليل المستندي المترتب على التدخل؟"
          },
          {
            term: "قاعدة التوقف الذكية (Stop Rule)",
            desc: "إذا كان تصميم الضابط ضعيفاً أو مفقوداً (Failed ToD)، يتوقف المراجع فوراً عن فحص التشغيل! لا معنى لاختبار تطبيق ضابط لا يحمي من الأساس."
          },
          {
            term: "الضابط الناقص مقابل الضابط المشوه",
            desc: "غياب الضابط تماماً (Missing Control) يتطلب بناء إجراء جديد؛ بينما الضابط المشوه يعطي شعوراً زائفاً بالأمان بينما الخطر يتسرب من ثغراته."
          }
        ],
        goldenPill: "إذا كان الباب مصمماً بدون قفل، فلا تضيع وقتك في فحص متانة الخشب؛ التصميم الفاشل يُسجل فوراً كملاحظة رقابية!"
      }
    },
    {
      id: "topic-2",
      number: 2,
      title: "اختبار مدى كفاية الضوابط | Control Adequacy & Coverage Testing",
      subtitle: "هل الضوابط الموضوعة تغطي كافة جوانب الخطر وحجم العمليات؟",
      icon: Target,
      colorClass: "text-sky-600 bg-sky-500/10 border-sky-500/20",
      content: {
        summary: "الخطر المؤسسي نادراً ما يكون خطياً بسيطاً؛ كفاية الضوابط تعني التأكد من وجود مظلة رقابية متكاملة تحمي العملية من كافة الزوايا (مالياً، تقنياً، ونظامياً).",
        pillars: [
          {
            title: "كفاية التكرار والتردد | Frequency Match",
            desc: "هل تكرار تطبيق الضابط يتناسب مع سرعة الخطر؟ (مثال: مطابقة الخزينة اليومية تكفي للسيولة، بينما فحص الفواتير يجب أن يكون لحظياً قبل الصرف)."
          },
          {
            title: "كفاية التغطية الشاملة | Coverage Breadth",
            desc: "هل الضابط يغطي 100% من المعاملات أم يترك مسارات استثنائية (Off-system Transactions) تسير دون أي رقابة؟"
          },
          {
            title: "الضوابط التعويضية | Compensating Controls",
            desc: "عند استحالة تطبيق فصل المهام في الفروع الصغيرة، هل صممت الإدارة ضوابط تعويضية بديلة (مثل المراجعة اللاحقة من الإدارة الإقليمية)؟"
          }
        ],
        goldenPill: "الضابط الكافي كالمظلة الواسعة؛ تحميك من المطر حتى لو هبت الرياح من اتجاهات غير متوقعة!"
      }
    },
    {
      id: "topic-3",
      number: 3,
      title: "تقييم فاعلية التطبيق | Test of Operating Effectiveness - ToE",
      subtitle: "هل يلتزم الموظفون بتطبيق الضابط طوال فترة الفحص الميداني دون تراخٍ؟",
      icon: CheckSquare,
      colorClass: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
      content: {
        summary: "وجود الضابط على الورق شيء، وتطبيقه الحي في كواليس العمل شيء آخر؛ اختبار فاعلية التشغيل هو الفحص الميداني للعينات للتأكد من أن الضابط يعمل باستمرار وبلا انقطاع.",
        testingMethods: [
          {
            method: "1. الفحص المستندي (Inspection of Evidence)",
            desc: "فحص عينات عشوائية من المعاملات للتأكد من وجود التوقيعات المعتمدة، محاضر الفحص، وأرقام السجلات."
          },
          {
            method: "2. الملاحظة الميدانية المباشرة (Observation)",
            desc: "حضور إجراء الجرد، ومراقبة كيفية تحقق الموظف من هوية المستلم وسلامة الأختام على أرض الواقع."
          },
          {
            method: "3. إعادة الأداء المستقل (Reperformance)",
            desc: "أقوى أدلة الإثبات: يقوم المراجع بإعادة إجراء المطابقة البنكية أو الحسابية بنفسه للتأكد من صحة مخرجات الموظف."
          }
        ],
        goldenPill: "الورق يتحمل أي صياغة جميلة؛ لكن عينات الفحص الميداني وسجلات النظام هي التي تكشف الحقيقة العارية!"
      }
    },
    {
      id: "topic-4",
      number: 4,
      title: "اختبار الفصل بين المهام | Segregation of Duties - SoD Testing",
      subtitle: "مصفوفة تعارض الصلاحيات وفصل المهام المتعارضة الجوهرية (SoD) لمنع الاحتيال",
      icon: Lock,
      colorClass: "text-amber-600 bg-amber-500/10 border-amber-500/20",
      content: {
        summary: "الجمع بين الصلاحيات المتعارضة هو التربة الخصبة لـ 90% من قضايا الاختلاس؛ الفصل الصارم للمهام يضمن ألا تكتمل أي معاملة مالية أو تشغيلية بيد شخص واحد.",
        sodFunctions: [
          { name: "الحيازة والعهدة (Custody)", desc: "استلام النقدية، حراسة المخزون، وتوقيع الشيكات (أمين الصندوق أو أمين المستودع)." },
          { name: "الترخيص والاعتماد (Authorization)", desc: "الموافقة على أمر الشراء، اعتماد الصرف، وإقرار منح الائتمان (صاحب الصلاحية)." },
          { name: "التسجيل المحاسبي (Recording)", desc: "إدخال القيود اليومية، وترحيل الحسابات، وتسجيل الفواتير بنظام ERP (المحاسب)." },
          { name: "التسوية والمطابقة (Reconciliation)", desc: "مطابقة كشوف البنك، ومطابقة نتائج الجرد الفعلي مع الدفتري (طرف رقابي محايد)." }
        ],
        goldenPill: "القاعدة الذهبية لفصل المهام: لا تجعل نفس الشخص يشتري، ويستلم، ويسجل، ويسدد؛ هذا ليس توفيراً بل دعوة صريحة للاختلاس!"
      }
    },
    {
      id: "topic-5",
      number: 5,
      title: "فحص الصلاحيات والاعتمادات | DOA & Access Permissions Testing",
      subtitle: "مطابقة الصلاحيات الممنوحة على أنظمة ERP مع مصفوفة الصلاحيات المعتمدة",
      icon: Users,
      colorClass: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20",
      content: {
        summary: "الصلاحية هي المفتاح الذي يفتح خزائن المنشأة؛ فحص الصلاحيات يضمن أن كل موظف يملك فقط ما يحتاجه لأداء وظيفته، ولا يتجاوز حدوده المالية المقررة.",
        checkpoints: [
          {
            title: "مطابقة مصفوفة DOA مع النظام",
            desc: "هل سقف الاعتماد الممنوح للمدير على شاشة ERP يطابق السقف المعتمد في لائحة تفويض الصلاحيات الورقية؟"
          },
          {
            title: "فحص الحسابات الممتازة | Superuser / Admin Rights",
            desc: "من يملك صلاحية SAP All أو السوبر أدمن؟ هل تُستخدم الصلاحية للتعديل المباشر في جداول البيانات وتجاوز بوابات الرقابة؟"
          },
          {
            title: "الحسابات المعلقة والموظفين المستقيلين",
            desc: "هل تُلغى صلاحيات الدخول عن بُعد (VPN) والبريد الإلكتروني والـ ERP في نفس يوم انتهاء خدمة الموظف؟"
          }
        ],
        goldenPill: "أخطر ثغرة يكتشفها المراجع في أول 10 دقائق: موظف نقل من المشتريات إلى المالية وما زال يحتفظ بصلاحياته السابقة في النظامين!"
      }
    },
    {
      id: "topic-6",
      number: 6,
      title: "فحص الضوابط اليدوية والآلية | Manual Controls vs. Automated / ITGC",
      subtitle: "الفرق الجوهري بين التدخل البشري المعرض للخطأ والأقفال البرمجية الصارمة",
      icon: Cpu,
      colorClass: "text-cyan-600 bg-cyan-500/10 border-cyan-500/20",
      content: {
        summary: "الضوابط تنقسم لنوعين رئيسيين: يدوية تعتمد على يقظة العنصر البشري، وآلية مبرمجة داخل الأنظمة لا تخضع للأهواء أو النسيان.",
        comparison: [
          {
            type: "الضوابط الآلية (Automated Controls)",
            pros: "حقول إجبارية تمنع حفظ القيد غير المتوازن، رفض تكرار رقم الفاتورة، المطابقة الثلاثية الآلية.",
            auditApproach: "فحص إعدادات البرمجة (Configuration Testing) واختبار عينة واحدة لإثبات عمل الكود."
          },
          {
            type: "الضوابط اليدوية (Manual Controls)",
            pros: "مراجعة المدير للتسوية البنكية، الفحص البصري للبضاعة المستلمة، وتوقيع محضر الاستلام.",
            auditApproach: "تتطلب سحب عينات إحصائية متعددة (25 إلى 45 معاملة) لاختبار استمرارية الالتزام البشري."
          },
          {
            type: "الضوابط العامة للتكنولوجيا (ITGC)",
            pros: "أمن كلمات المرور، إدارة التغيير في الأكواد، والنسخ الاحتياطي؛ هي الأساس الذي يحمي مصداقية الضوابط الآلية.",
            auditApproach: "إذا سقطت ضوابط الـ ITGC، سقطت الثقة تلقائياً في كافة الضوابط الآلية بنظام المنشأة!"
          }
        ],
        goldenPill: "المراجع الذكي يدفع دائماً نحو أتمتة الضوابط؛ لأن النظام لا ينسى، ولا يجامل، ولا ينام!"
      }
    },
    {
      id: "topic-7",
      number: 7,
      title: "اكتشاف الثغرات الرقابية | Control Deficiencies & Red Flags",
      subtitle: "التصنيف المعياري لأوجه القصور وكشف المؤشرات الحمراء المستترة",
      icon: AlertTriangle,
      colorClass: "text-rose-600 bg-rose-500/10 border-rose-500/20",
      content: {
        summary: "ليس كل خلل رقابي يستدعي إعلان الطوارئ؛ المعايير الدولية تصنف أوجه القصور إلى 3 مستويات دقيقة لتوجيه اهتمام القيادة ولجنة المراجعة للأولويات القصوى.",
        severityLevels: [
          {
            level: "1. قصور رقابي بسيط (Control Deficiency)",
            desc: "خلل تشغيلي فردي أو تأخر في توثيق ورقي لا يترتب عليه خطر مالي جوهري؛ يُعالج مباشرة مع مدير الإدارة المعنية."
          },
          {
            level: "2. قصور رقابي جوهري (Significant Deficiency)",
            desc: "خلل في تصميم أو تشغيل ضابط مهم يقلل من قدرة الإدارة على حماية الأصول؛ يستوجب رفعه للجنة المراجعة."
          },
          {
            level: "3. ضعف مادي حرج (Material Weakness)",
            desc: "أعلى درجات الخطر: غياب ضابط أساسي ينتج عنه احتمال معقول بوقوع تحريف مالي جسيم بالقوائم دون اكتشافه في الوقت المناسب."
          }
        ],
        goldenPill: "المراجع الصادق يحدد حجم الثغرة بدقة وموضوعية؛ لا يضخم الصغائر ليصنع بطولة وهمية، ولا يهون الكبائر مجاملة للإدارة!"
      }
    },
    {
      id: "topic-8",
      number: 8,
      title: "إعداد مصفوفة المخاطر والضوابط RCM | Risk & Control Matrix Engineering",
      subtitle: "العمود الفقري لأي مهمة مراجعة محترفة: ربط الأهداف بالمخاطر والضوابط والاختبارات",
      icon: Layers,
      colorClass: "text-teal-600 bg-teal-500/10 border-teal-500/20",
      content: {
        summary: "مصفوفة RCM هي اللوحة الهندسية المتكاملة التي تجمع كل ما درسته في مسار واحد: من الهدف الاستراتيجي إلى الخطر، فالضابط المسؤول، وصولاً لنتائج الفحص.",
        rcmColumns: [
          { col: "1. الهدف الرقابي (Objective)", desc: "ما النتيجة الإيجابية المطلوب تحقيقها في هذه العملية؟" },
          { col: "2. وصف الخطر (Risk)", desc: "ما الحدث السلبي الذي قد يمنع تحقيق هذا الهدف؟" },
          { col: "3. وصف الضابط (Control)", desc: "صياغة الضابط بدقة متناهية (من، ماذا، متى، كيف، وأين؟)." },
          { col: "4. التصنيف والنوع (Type & Nature)", desc: "وقائي أم كاشف؟ يدوي أم آلي؟ دورية التطبيق (يومي/شهري)؟" },
          { col: "5. إجراء الاختبار (Test Procedure)", desc: "كيف سيتأكد المراجع عملياً من صحة التصميم والتشغيل؟" },
          { col: "6. نتيجة التقييم (Conclusion)", desc: "حكم المراجع النهائي: سليم (Effective) أم يتضمن قصوراً (Deficient)؟" }
        ],
        goldenPill: "مصفوفة الـ RCM هي وثيقة الشرف والاحتراف للمراجع؛ إن أتقنت هندستها قادتك بسلاسة لكتابة أقوى التقارير الرقابية!"
      }
    }
  ];

  // Sample Interactive RCM Table Data
  const sampleRcmTableData = [
    {
      id: "RCM-01",
      department: "المشتريات",
      objective: "صرف المبالغ للفواتير المستحقة فقط للبضائع المستلمة والمفحوصة",
      risk: "سداد فواتير وهمية أو مكررة دون استلام بضائع بالواقع",
      control: "برمجة نظام ERP لإجراء المطابقة الثلاثية الآلية (PO + GRN + Invoice) وقفل الصرف عند أي فرق",
      type: "وقائي (Preventive)",
      nature: "آلي (Automated)",
      frequency: "لكل معاملة (Per Transaction)",
      todResult: "كافٍ وسليم (Effective)",
      toeResult: "فعال تشغيلياً (Effective)",
      isAutomated: true
    },
    {
      id: "RCM-02",
      department: "الخزينة والمالية",
      objective: "حماية النقدية والتحويلات البنكية من الاختلاس والتحويلات غير المصرح بها",
      risk: "تحويل أموال لحسابات شخصية أو تسريب سيولة دون تفويض معتمد",
      control: "تطبيق التوقيع الثنائي الإلزامي في النظام البنكي (Dual Authorization) وفق مصفوفة الصلاحيات DOA",
      type: "وقائي (Preventive)",
      nature: "نصف آلي (Hybrid)",
      frequency: "يومي / لكل تحويل",
      todResult: "كافٍ وسليم (Effective)",
      toeResult: "فعال تشغيلياً (Effective)",
      isAutomated: true
    },
    {
      id: "RCM-03",
      department: "المستودعات",
      objective: "ضمان دقة الأرصدة الدفترية ومطابقتها مع الموجودات المادية بالمستودع",
      risk: "حدوث عجز أو سرقة في المخزون وإخفاؤه بتعديلات قيود يدوية",
      control: "إجراء جرد دوري ربع سنوي بواسطة لجنة مستقلة لا تضم أمين المستودع واعتماد التسويات",
      type: "كاشف (Detective)",
      nature: "يدوي (Manual)",
      frequency: "ربع سنوي (Quarterly)",
      todResult: "كافٍ وسليم (Effective)",
      toeResult: "قصور تشغيلي: تأخر إقفال الجرد (Deficient)",
      isAutomated: false
    },
    {
      id: "RCM-04",
      department: "الموارد البشرية",
      objective: "صرف الرواتب للموظفين الفعليين النشطين فقط دون تلاعب",
      risk: "إدراج موظفين وهميين (Ghost Employees) في مسير الرواتب الشهري",
      control: "مطابقة شهرية مستقلة بين سجلات البصمة وقاعدة بيانات التأمينات الاجتماعية ومسير الرواتب قبل التحويل",
      type: "كاشف (Detective)",
      nature: "يدوي / تقرير نظام",
      frequency: "شهري (Monthly)",
      todResult: "كافٍ وسليم (Effective)",
      toeResult: "فعال تشغيلياً (Effective)",
      isAutomated: false
    }
  ];

  // Filtered RCM Table
  const filteredRcmRows = sampleRcmTableData.filter(row => {
    if (rcmFilter === "automated") return row.isAutomated;
    if (rcmFilter === "manual") return !row.isAutomated;
    return true;
  });

  return (
    <div className="space-y-1 animate-in fade-in duration-500 text-right" dir="rtl">

      {/* ========================================================================= */}
      {/* 1. HERO BANNER: 30-YEAR EXPERT MENTOR & STAGE 5 IDENTITY                  */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 via-green-50/60 to-teal-50/40 p-6 sm:p-8 shadow-xs before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-emerald-500 before:via-green-400 before:to-teal-300">
        <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-teal-200/35 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-emerald-300 bg-emerald-50 text-emerald-900 font-bold px-3 py-1 rounded-xl text-xs sm:text-sm">
                المرحلة الخامسة • هندسة الفحص الرقابي ومصفوفة RCM
              </Badge>
              <Badge variant="secondary" className="bg-success/10 text-success border-success/20 font-bold px-3 py-1 rounded-xl text-xs">
                مرحلة مستقلة متخصصة • 8 محاور فحص ميداني
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight">
              <span dir="rtl">المرحلة 5: فحص وتقييم أنظمة الرقابة الداخلية</span>
              <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Internal Control Evaluation & RCM (COSO)</span>
            </h1>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              «من واقع الممارسة الميدانية الراسخة لعمليات المراجعة، تتأكد الحكمة المهنية البالغة:
              <span className="font-bold text-foreground mx-1">
                فهم الرقابة شيء، وتطبيق منهجية فحصها وتقييمها الميداني شيء آخر تماماً!
              </span>
              في هذه المرحلة ستنتقل من التنظير إلى التشريح الميداني الصارم: اختبار كفاية التصميم (ToD)، فحص فاعلية التشغيل (ToE)، كشف تعارض الصلاحيات وفصل المهام (SoD)، وبناء مصفوفة المخاطر والضوابط RCM مثل كبار مراجعي الشركات العالمية!»
            </p>
          </div>

          {/* Quick Metrics Badge Card */}
          <div className="shrink-0 w-full md:w-auto p-4 rounded-2xl bg-secondary/50 border border-border/70 backdrop-blur-xs flex md:flex-col items-center justify-around gap-4 text-center">
            <div>
              <div className="text-2xl font-black text-primary font-mono">8</div>
              <div className="text-[11px] text-muted-foreground font-bold">محاور فحص</div>
            </div>
            <div className="h-8 md:h-px w-px md:w-full bg-border" />
            <div>
              <div className="text-2xl font-black text-sky-600 font-mono">RCM</div>
              <div className="text-[11px] text-muted-foreground font-bold">مصفوفة معتمدة</div>
            </div>
            <div className="h-8 md:h-px w-px md:w-full bg-border" />
            <div>
              <div className="text-2xl font-black text-warning font-mono">+100</div>
              <div className="text-[11px] text-muted-foreground font-bold">نقاط خبرة XP</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. REAL STORY: 30-YEAR EXPERT ANECDOTE (RUBBER STAMPING DEFECT)          */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-warning/30 bg-warning/5 p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-warning/20 border border-warning/30 flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-foreground">
              لغز الملايين التي صُرفت بتوقيع معتمد... ولكن الضابط كان مجرد حبر على ورق!
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              لماذا تسقط الشركات ضحية الاختلاس بالرغم من وجود سياسات رقابية وتوقيعات معتمدة؟
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Paper Controls vs Reality */}
          <div className="p-4 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-2">
            <div className="flex items-center gap-2 text-destructive font-black text-xs sm:text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>فخ التوقيع الصوري (Rubber-Stamping Trap)</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              شركة مقاولات عملاقة كان دليل سياساتها يشترط توقيع المدير المالي على أي صرف يتجاوز 100 ألف ريال. عندما دخلت للمراجعة، وجدت التوقيع موجوداً بالفعل على فواتير وهمية بـ 8 ملايين ريال! سألت المدير: «كيف وقعت؟»، فأجاب بصراحة: «الموظف يحضر لي 50 ملفاً كل خميس، فأوقع سريعاً دون قراءة المرفقات!» النتيجة: التصميم على الورق ممتاز، لكن فاعلية التشغيل الحقيقية تساوي صفراً!
            </p>
          </div>

          {/* Professional Testing Methodology */}
          <div className="p-4 rounded-2xl bg-success/5 border border-success/20 space-y-2">
            <div className="flex items-center gap-2 text-success font-black text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>منهجية الفاحص المحترف (ToD + ToE + SoD)</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              المراجع الداخلي المحترف لا يكتفي برؤية التوقيع؛ بل يختبر كفاية التصميم (ToD): هل يحدد النظام وقتاً كافياً للفحص؟ ثم يختبر فاعلية التشغيل (ToE): يسحب عينة ويسأل المدير عن تفاصيل المعاملة، ويطابق الصلاحيات في ERP، ويفحص مصفوفة فصل المهام SoD ليتأكد أن منشئ القيد ليس هو من يعتمده!
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-card border border-border/80 flex items-center gap-3 text-xs sm:text-sm text-foreground">
          <span className="font-bold">
            الدرس المستفاد للمراجع الداخلي: التوقيع على الورق ليس دليلاً على وجود الرقابة؛ الدليل الحقيقي هو إثبات أن الفاحص دقق وبحث واعترض قبل أن يوقع!
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. TOPIC SELECTION / SUITE TABS (THE 8 FOUNDATIONAL TOPICS)               */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-border/70 pb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-foreground">
              المحاور الـ 8 المتكاملة لفحص وتقييم الرقابة الداخلية
            </h2>
            <p className="text-xs text-muted-foreground">
              تدرج تطبيقي عملي من كفاية التصميم إلى فاعلية التشغيل وبناء مصفوفة RCM
            </p>
          </div>

          {/* Topic Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Button
              type="button"
              variant={activeTopicTab === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("all")}
              className="text-xs font-bold rounded-xl h-8 px-3 cursor-pointer"
            >
              عرض كافة المحاور (8)
            </Button>

            <Button
              type="button"
              variant={activeTopicTab === "topic-8" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("topic-8")}
              className="text-xs font-bold rounded-xl h-8 px-3 gap-1.5 cursor-pointer bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
            >
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span>مصفوفة RCM</span>
            </Button>
          </div>
        </div>

        {/* The Topics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stage5TopicsList
            .filter(t => activeTopicTab === "all" || activeTopicTab === t.id)
            .map(topic => {
              const IconComp = topic.icon;
              return (
                <div
                  key={topic.id}
                  id={topic.id}
                  className="rounded-3xl border border-border/80 bg-card p-5 transition-all space-y-4 flex flex-col justify-between hover:border-border hover:shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-7 h-7 rounded-full bg-secondary text-foreground text-xs font-mono font-black flex items-center justify-center">
                        {topic.number}
                      </span>
                      <div className={cn("p-2 rounded-2xl border", topic.colorClass)}>
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-foreground leading-snug">
                        {topic.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground font-semibold">
                        {topic.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                      {topic.content.summary}
                    </p>

                    {/* Topic 1 Specifics (ToD) */}
                    {topic.content.keyPoints && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.keyPoints.map((pt, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{pt.term}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{pt.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 2 Specifics (Adequacy) */}
                    {topic.content.pillars && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.pillars.map((pl, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{pl.title}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{pl.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 3 Specifics (ToE) */}
                    {topic.content.testingMethods && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.testingMethods.map((tm, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{tm.method}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{tm.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 4 Specifics (SoD) */}
                    {topic.content.sodFunctions && (
                      <div className="space-y-1.5 pt-2 border-t border-border/60">
                        {topic.content.sodFunctions.map((fn, idx) => (
                          <div key={idx} className="p-2 rounded-xl bg-secondary/30 text-xs space-y-0.5">
                            <span className="font-bold text-foreground text-[11px] block">{fn.name}</span>
                            <span className="text-[10px] text-muted-foreground">{fn.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 5 Specifics (Permissions) */}
                    {topic.content.checkpoints && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.checkpoints.map((cp, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{cp.title}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{cp.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 6 Specifics (Automated vs Manual) */}
                    {topic.content.comparison && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.comparison.map((cmp, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-secondary/40 text-xs space-y-0.5">
                            <span className="font-bold text-foreground block">{cmp.type}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{cmp.pros}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 7 Specifics (Deficiencies) */}
                    {topic.content.severityLevels && (
                      <div className="space-y-2 pt-2 border-t border-border/60">
                        {topic.content.severityLevels.map((sv, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-destructive/5 border border-destructive/15 text-xs space-y-0.5">
                            <span className="font-bold text-destructive block">{sv.level}</span>
                            <span className="text-[11px] text-muted-foreground leading-relaxed">{sv.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Topic 8 Specifics (RCM Columns) */}
                    {topic.content.rcmColumns && (
                      <div className="space-y-1.5 pt-2 border-t border-border/60">
                        {topic.content.rcmColumns.map((col, idx) => (
                          <div key={idx} className="p-2 rounded-xl bg-secondary/30 text-xs space-y-0.5">
                            <span className="font-bold text-primary text-[11px] block">{col.col}</span>
                            <span className="text-[10px] text-muted-foreground">{col.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Golden Pill */}
                  {topic.content.goldenPill && (
                    <div className="p-2.5 rounded-2xl bg-secondary/50 border border-border/60 text-xs text-foreground font-semibold flex items-center gap-2 mt-3">
                      <span className="text-[11px] leading-tight">{topic.content.goldenPill}</span>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. INTERACTIVE RCM MATRIX LIVE EXPLORER TABLE & BUILDER STUDIO             */}
      {/* ========================================================================= */}
      <div id="rcm-live-explorer" className="rounded-3xl border border-primary/30 bg-card p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/70 pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground font-black text-xs px-2.5 py-0.5">
                مختبر RCM الحي • المحاكي الميداني
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">Live RCM Builder & Matrix Studio</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-foreground">
              مصفوفة المخاطر والضوابط التفاعلية واختبارات ToD و ToE
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              مارس بناء وصياغة مصفوفة RCM الميدانية مباشرة، أو استكشف النموذج المعتمد الجاهز مع اختبارات التصميم والتشغيل
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-secondary/80 rounded-2xl border border-border/80 shrink-0">
            <Button
              type="button"
              variant={rcmStudioMode === "builder" ? "default" : "ghost"}
              size="sm"
              onClick={() => setRcmStudioMode("builder")}
              className={cn(
                "text-xs font-bold rounded-xl h-9 px-3.5 gap-1.5 cursor-pointer transition-all",
                rcmStudioMode === "builder" ? "shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>1. مولد مصفوفة RCM الحي</span>
              <Badge variant="outline" className="text-[10px] bg-primary/15 border-primary/30 text-primary-foreground font-mono">تفاعلي</Badge>
            </Button>
            <Button
              type="button"
              variant={rcmStudioMode === "explorer" ? "default" : "ghost"}
              size="sm"
              onClick={() => setRcmStudioMode("explorer")}
              className={cn(
                "text-xs font-bold rounded-xl h-9 px-3.5 gap-1.5 cursor-pointer transition-all",
                rcmStudioMode === "explorer" ? "shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>2. النموذج المعتمد المسبق</span>
            </Button>
          </div>
        </div>

        {/* MODE 1: INTERACTIVE RCM BUILDER STUDIO (Transferred from Stage 18) */}
        {rcmStudioMode === "builder" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <InteractiveRcmBuilder initialDeptId="procurement" />
          </div>
        )}

        {/* MODE 2: PRE-BUILT RCM EXPLORER TABLE */}
        {rcmStudioMode === "explorer" && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Filter Buttons for Explorer */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="text-xs font-bold text-muted-foreground">تصفية بنود النموذج المعتمد:</span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant={rcmFilter === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRcmFilter("all")}
                  className="text-xs font-bold rounded-xl h-8 px-3 cursor-pointer"
                >
                  كافة الضوابط (4)
                </Button>
                <Button
                  type="button"
                  variant={rcmFilter === "automated" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRcmFilter("automated")}
                  className="text-xs font-bold rounded-xl h-8 px-3 gap-1 cursor-pointer"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>الضوابط الآلية ERP</span>
                </Button>
                <Button
                  type="button"
                  variant={rcmFilter === "manual" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRcmFilter("manual")}
                  className="text-xs font-bold rounded-xl h-8 px-3 gap-1 cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>الضوابط اليدوية</span>
                </Button>
              </div>
            </div>

            {/* Live Table View */}
            <div className="overflow-x-auto rounded-2xl border border-border/80">
              <table className="w-full text-right text-xs">
                <thead className="bg-secondary/60 text-foreground font-bold border-b border-border">
                  <tr>
                    <th className="p-3.5 whitespace-nowrap">كود الضابط</th>
                    <th className="p-3.5 whitespace-nowrap">الإدارة والعملية</th>
                    <th className="p-3.5 min-w-[180px]">الخطر المستهدف</th>
                    <th className="p-3.5 min-w-[220px]">وصف الضابط الرقابي</th>
                    <th className="p-3.5 whitespace-nowrap">طبيعة الضابط</th>
                    <th className="p-3.5 whitespace-nowrap">اختبار التصميم (ToD)</th>
                    <th className="p-3.5 whitespace-nowrap">اختبار التشغيل (ToE)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredRcmRows.map(row => (
                    <tr key={row.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="p-3.5 font-mono font-bold text-primary whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="p-3.5 font-bold text-foreground whitespace-nowrap">
                        {row.department}
                      </td>
                      <td className="p-3.5 text-muted-foreground leading-relaxed">
                        {row.risk}
                      </td>
                      <td className="p-3.5 text-foreground leading-relaxed font-sans">
                        {row.control}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <Badge variant="outline" className={cn(
                          "text-[10px] font-bold px-2 py-0.5",
                          row.isAutomated ? "border-sky-500/30 text-sky-600 bg-sky-500/10" : "border-border text-muted-foreground"
                        )}>
                          {row.nature}
                        </Badge>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-success bg-success/10 px-2.5 py-1 rounded-lg border border-success/20">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {row.todResult}
                        </span>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span className={cn(
                          "inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg border",
                          row.toeResult.includes("قصور")
                            ? "text-destructive bg-destructive/10 border-destructive/20"
                            : "text-success bg-success/10 border-success/20"
                        )}>
                          {row.toeResult.includes("قصور") ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                          {row.toeResult}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/30 border border-border/80 flex items-center justify-between gap-3 flex-wrap text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>
                  لاحظ في السجل <strong>RCM-03</strong>: التصميم سليم (ToD Pass) ولكن فاعلية التشغيل رسبت (ToE Fail) لتأخر إقفال الجرد! هذا الفرق الدقيق هو ما يبحث عنه المراجع المحترف.
                </span>
              </div>
              <Badge variant="outline" className="border-border font-mono text-[11px]">
                GIAS Standard 13.2 & 13.3
              </Badge>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 5. GAMIFIED MICRO-CHALLENGE (+100 XP)                                     */}
      {/* ========================================================================= */}
      <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-7 space-y-5 shadow-xs">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  تحدي فحص الضوابط: تشخيص فخ التوقيع الصوري والتمييز بين التصميم والتشغيل
                </h3>
                <Badge className="bg-warning text-warning-foreground font-black text-xs px-2 py-0.5">
                  +100 XP
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                اختبر قدرتك المهنية على التمييز الصارم بين وجود الضابط على الورق وفاعليته في الميدان
              </p>
            </div>
          </div>

          {progressRecord.quizPassed && (
            <Badge variant="secondary" className="bg-success/10 text-success border border-success/20 text-xs font-bold gap-1 px-3 py-1 rounded-xl">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>تم اجتياز التحدي بنجاح (+100 XP)</span>
            </Badge>
          )}
        </div>

        {/* Case Scenario */}
        <div className="p-4 sm:p-5 rounded-2xl bg-secondary/30 border border-border/80 space-y-2 text-xs sm:text-sm text-foreground leading-relaxed">
          <span className="font-bold text-primary block">السيناريو الميداني:</span>
          <p>
            «تنص سياسة المشتريات المعتمدة بالشركة على: «يُحظر صرف أي فاتورة تتجاوز 100,000 ريال إلا بعد توقيع مدير التدقيق الداخلي ومدير المالية». خلال فحصك الميداني، وجدت أن كافة المعاملات السابقة تحمل توقيع المدير المالي، ولكن اتضح أن نظام الـ ERP يسمح للمحاسب بتمرير الحوالة البنكية وإرسالها للبنك فوراً حتى لو لم يوقع المدير المالي في النظام (التوقيع كان يتم ورقياً بعد الصرف بعدة أيام للتسوية الروتينية). كيف تصنف هذا الخلل الرقابي وفق المعايير؟»
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {[
            {
              text: "الضابط سليم وفعال تماماً طالما أن توقيع المدير المالي موجود على الأوراق في نهاية الشهر دون أي عجز.",
              isCorrect: false
            },
            {
              text: "الضابط يعاني من «خلل في كفاية التصميم وخلل في فاعلية التشغيل معاً»؛ لأن الضابط ورقي لاحق (Detective Workaround) ولم يُبرمج كقفل آلي وقائي (Preventive Control) في نظام الـ ERP يمنع التحويل قبل الاعتماد.",
              isCorrect: true
            },
            {
              text: "المشكلة في المحاسب فقط ويجب إنهاء خدماته، والسياسة المكتوبة مثالية لا تحتاج لأي تعديل.",
              isCorrect: false
            },
            {
              text: "إلغاء توقيع المدير المالي نهائياً لتفادي تعطيل حركة المدفوعات البنكية اليومية.",
              isCorrect: false
            }
          ].map((opt, idx) => {
            const isChosen = selectedAnswer === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={cn(
                  "w-full text-right p-4 rounded-2xl border transition-all text-xs sm:text-sm flex items-start gap-3 cursor-pointer",
                  isChosen
                    ? opt.isCorrect
                      ? "bg-success/10 border-success text-success-foreground ring-2 ring-success/20 font-bold"
                      : "bg-destructive/10 border-destructive text-destructive font-bold"
                    : "bg-card border-border hover:bg-secondary/50 text-foreground"
                )}
              >
                <span className={cn(
                  "w-6 h-6 rounded-full border flex items-center justify-center font-mono text-xs shrink-0 mt-0.5",
                  isChosen
                    ? opt.isCorrect ? "bg-success text-success-foreground border-success" : "bg-destructive text-destructive-foreground border-destructive"
                    : "border-border text-muted-foreground"
                )}>
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{opt.text}</span>
              </button>
            );
          })}
        </div>

        {hasSubmittedAnswer && (
          <div className={cn(
            "p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed",
            selectedAnswer === 1
              ? "bg-success/10 border-success/30 text-success"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          )}>
            {selectedAnswer === 1 ? (
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  <strong>إجابة استثنائية!</strong> لقد أصبت كبد الحقيقة: الاعتماد الورقي اللاحق ليس ضابطاً وقائياً، بل يجب برمجة القفل الآلي داخل الـ ERP بحيث يستحيل إصدار الحوالة إلا بعد الاعتماد الإلكتروني المسبق.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  <strong>إجابة غير دقيقة!</strong> راجع الخيار الثاني؛ وجود التوقيع الورقي بعد وقوع الصرف لا يمنع الاختلاس، بل يجب تحويل الضابط إلى قفل آلي مانع داخل النظام.
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 5. THE TWO DEDICATED OPTIONAL PATH SWITCHES (المستوى المتقدم + الاختبار)   */}
      {/* كل مفتاح هو زر تفاعلي واحد موحد بدون أي أزرار أو شارات مكررة بداخله        */}
      {/* ========================================================================= */}
      <StageOptionalPathsDualSwitch
        isAdvancedExpanded={isAdvancedExpanded}
        onToggleAdvanced={() => setIsAdvancedExpanded(!isAdvancedExpanded)}
        isQuizExpanded={isQuizExpanded}
        onToggleQuiz={() => setIsQuizExpanded(!isQuizExpanded)}
        advancedTitle="المستوى المتقدم [اختياري]"
        quizTitle="الاختبار [اختياري]"
      />

      {/* Collapsed/Expanded Advanced Content */}
      {isAdvancedExpanded && (
        <div className="p-6 sm:p-8 border-t border-border/70 bg-secondary/[0.12] space-y-6 animate-in fade-in duration-300">
          {/* Top Return Banner */}
          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-black text-foreground">
                المحاور الإثرائية المتخصصة والتطبيقات القيادية</span>
            </div>
            <Button
              type="button"
              onClick={handleCloseAdvanced}
              size="sm"
              className="bg-card text-primary border border-primary/30 hover:bg-primary/10 font-bold text-xs rounded-xl px-4 h-8 gap-2 shadow-2xs cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          {/* Grid of 4 In-Depth Advanced Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Module 1: Continuous Controls Monitoring */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 1: المراقبة المستمرة والتدقيق المؤتمت
                </Badge>
                <Cpu className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                المراقبة الرقابية المستمرة (Continuous Controls Monitoring - CCM)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">التحول من العينة الدورية إلى فحص مجتمع العمليات 100%:</strong> برمجة استعلامات رقابية مؤتمتة عبر SQL و Python تعمل على مدار الساعة للتحقق اللحظي من تطبيق الضوابط بدلاً من فحص 25 عينة عشوائية سنوياً.
                </li>
                <li>
                  <strong className="text-foreground">خوارزميات كشف الشذوذ (Anomaly Detection Rules):</strong> ضبط تنبيهات فورية للمدفوعات التي تتم خلال عطلات نهاية الأسبوع، أو الفواتير المكررة برقم مختلف قليلاً (Fuzzy Matching)، أو تغير الحساب البنكي للمورد قبل الصرف بساعات.
                </li>
                <li>
                  <strong className="text-foreground">لوحات مراقبة صحة الرقابة (Control Health Dashboards):</strong> قياس زمن استجابة الإدارة لتنبيهات الانحراف الرقابي وحساب معدل الانتكاس في فاعلية الضوابط التشغيلية.
                </li>
              </ul>
            </div>

            {/* Module 2: Advanced ITGC & PAM Audits */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 2: تدقيق ضوابط تكنولوجيا المعلومات
                </Badge>
                <Lock className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                تدقيق الصلاحيات الفائقة (PAM) ومسارات التغيير البرمجي المباشر
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">تدقيق إدارة الحسابات الفائقة (Privileged Access Management - PAM):</strong> فحص حسابات الجذر (Root / Domain Admin / SAP Basis) والتأكد من خضوعها لمصادقة متعددة العوامل وتسجيل جلسات الفيديو وعدم مشاركة كلمات المرور.
                </li>
                <li>
                  <strong className="text-foreground">رقابة مسارات النشر البرمجي (CI/CD Deployment Segregation):</strong> اختبار الفصل التام بين بيئة التطوير (Dev) والإنتاج الحي (Prod)؛ والتأكد برمجياً من أن كود التعديل لا يمكن ترقيته للإنتاج إلا باعتماد مهندس جودة مستقل.
                </li>
                <li>
                  <strong className="text-foreground">اختبار سجلات التدقيق المحصنة (Immutable Audit Trails):</strong> التحقق من إرسال سجلات النظام فورياً إلى مستودع مركزي غير قابل للحذف (WORM / SIEM) لمنع المسؤولين من محو آثار أنشطتهم.
                </li>
              </ul>
            </div>

            {/* Module 3: Toxic Combinations & Compensating Controls */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 3: هندسة التوليفات السامة في ERP
                </Badge>
                <Layers className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                تفكيك التوليفات السامة (Toxic Combinations) وهندسة الضوابط البديلة
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">مصفوفة تعارض الصلاحيات الحرج (SoD):</strong> تفكيك الصلاحيات التي تمنح مستخدماً واحداً القدرة على إنشاء وتعديل وسداد المعاملة دون رقابة (مثال: إنشاء مورد جديد + تعديل الـ IBAN + اعتماد الدفعة).
                </li>
                <li>
                  <strong className="text-foreground">تصميم الضوابط التعويضية (Compensating Controls):</strong> في الشركات التابعة الصغيرة أو الفروع النائية التي يستحيل فيها الفصل التام لمحدودية الموظفين؛ يتم تصميم ضوابط كاشفة صارمة (مثل مراجعة يومية مستقلة من المقر الرئيسي لسجل التغييرات وكشوف الحساب البنكية).
                </li>
                <li>
                  <strong className="text-foreground">حوكمة صلاحيات الإطفاء الطارئة (Firefighter IDs):</strong> فحص سجلات تفعيل الحسابات الطارئة؛ والتأكد من غلقها آلياً خلال 8 ساعات وإخضاع كل إجراء نُفذ للمراجعة والتوقيع المستقل قبل أرشفته.
                </li>
              </ul>
            </div>

            {/* Module 4: Third-Party & Cloud Attestation (SOC 1 / SOC 2) */}
            <div className="p-5 rounded-2xl bg-card border border-border/80 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
                  المحور المتقدم 4: توكيد السحابة والطرف الثالث
                </Badge>
                <ShieldCheck className="w-4 h-4 text-primary" />
              </div>
              <h4 className="text-sm font-black text-foreground">
                فحص تقارير توكيد الخدمات السحابية (SOC 1 & SOC 2 Type II)
              </h4>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pr-4 leading-relaxed">
                <li>
                  <strong className="text-foreground">قراءة تقارير SOC 1 Type II (SSAE 18 / ISAE 3402):</strong> فحص رأي مدقق الخدمة الخارجي، والتأكد من تغطية التقرير للفترة المالية كاملة (Period Covered) وعدم وجود استثناءات رقابية جوهرية لدى المزود السحابي.
                </li>
                <li>
                  <strong className="text-foreground">ضوابط المستخدم التكميلية (CUECs):</strong> تحديد الضوابط التي يفترض التقرير أن شركتك تطبقها لضمان فاعلية النظام (مثال: إدارة صلاحيات موظفيك المصرح لهم بالدخول للبوابة السحابية وتشفير البيانات المنقولة).
                </li>
                <li>
                  <strong className="text-foreground">فخ شهادات الـ ISO الشكلية:</strong> التمييز بين شهادة ISO 27001 العامة (التي تؤكد وجود إطار أمني فقط) وتقرير SOC Type II (الذي يختبر فاعلية التشغيل الفعلية لعينات الضوابط على مدار 6-12 شهراً).
                </li>
              </ul>
            </div>
          </div>

          {/* Advanced Real-World Scenario / Masterclass Dilemma */}
          <div className="p-5 sm:p-6 rounded-2xl bg-card border-2 border-primary/20 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                دراسة حالة متقدمة للمحترفين ⚡
              </Badge>
              <h5 className="text-sm sm:text-base font-black text-foreground">
                استغلال صلاحية إطفاء الحرائق (Firefighter Role) لسرقة 1.8 مليون دولار
              </h5>
            </div>

            <div className="p-4 rounded-xl bg-secondary/50 border border-border/80 text-xs sm:text-sm text-foreground/90 space-y-2 leading-relaxed">
              <p>
                <strong>السيناريو المعقد:</strong> أثناء ترقية دورية لنظام ERP في عطلة نهاية الأسبوع، طلب مدير التطبيقات التقنية تفعيل حساب طوارئ استثنائي (Firefighter ID) لحل عطل برمجي مفاجئ يمنع إقفال الدورة المحاسبية. استغل المطور هذا الحساب فائق الصلاحية لتجاوز مصفوفة SoD، فقام بإنشاء مورد وهمي في قاعدة البيانات وتعديل رقم الآيبان لأحد الموردين المعتمدين، ثم أطلق دفعة بنكية بقيمة 1.8 مليون دولار لحساب خارجي، وألغى تفعيل الحساب لإخفاء الأثر.
              </p>
              <p>
                <strong>التشخيص الرقابي المتخصص:</strong> كشف المراجع الداخلي أن الضابط الوقائي الأساسي كان يعمل بنجاح، لكن "الضابط الاستثنائي البديل" افتقر لرقابة التحقق الكاشفة؛ حيث لم يكن هناك تنبيه فوري يُرسل لمسؤول الأمن السيبراني عند تعديل جداول الموردين الرئيسية (Vendor Master Tables) بحساب طوارئ.
              </p>
              <p>
                <strong>الحل الرقابي الاستراتيجي:</strong> استخدم المراجع استعلام SQL متقدم للبحث في سجلات النظام الموازية (Change Audit Logs) وربط توقيت فتح حساب الطوارئ بتوقيت أوامر الصرف البنكية؛ مما مكن المؤسسة من تجميد التحويل في بنك المراسلة الخارجي قبل سحبه بدقائق، وتم فرض قاعدة عدم السماح بتفعيل حسابات الـ Super-User إلا بوجود مهندس ثانٍ يراقب الجلسة مباشرة (Four-Eyes Principle) وتوثيق تقرير فوري للجنة المراجعة.
              </p>
            </div>
          </div>

          {/* Bottom Return Button */}

        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={5}
          stageTitle="المرحلة 5: الرقابة الداخلية ومصفوفة المخاطر والرقابة RCM"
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

