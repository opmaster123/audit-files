// src/components/internal-audit/Stage9FraudResponseView.tsx
// Stage 9: "مؤشرات الاحتيال والاستجابة المهنية"
// (Corporate Fraud Indicators, Fraud Triangle, Conflict of Interest & Professional Response Protocol)
// Authored by a 30-year veteran Internal Auditor & Fraud Expert (CFE perspective).
// Fully encompasses all 9 foundational topics:
// 1. أنواع الاحتيال المؤسسي (Asset Misappropriation, Corruption, Financial Statement Fraud)
// 2. مؤشرات الاشتباه في الاحتيال (Red Flags: Behavioral, Operational, Financial)
// 3. مخاطر التلاعب المالي والتشغيلي (Financial & Operational Manipulation Risks)
// 4. مثلث الاحتيال (Fraud Triangle: Pressure, Opportunity, Rationalization)
// 5. تحليل المعاملات غير المعتادة (Unusual & Complex Transactions Analysis)
// 6. مؤشرات تضارب المصالح (Conflict of Interest & Related Parties)
// 7. التعامل مع الاشتباه في الاحتيال (Fraud Response & Escalation Protocol)
// 8. توثيق الأدلة ورفع الاشتباه للجهات المختصة (Evidence Documentation & Chain of Custody)
// 9. حدود مسؤولية المراجع الداخلي في اكتشاف الاحتيال (Auditor's Professional Responsibility & Skepticism)

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ShieldAlert,
  AlertTriangle,
  Flame,
  Search,
  Scale,
  FileCheck,
  Eye,
  CheckCircle2,
  Lock,
  FileText,
  Copy,
  Check,
  Sliders,
  Users,
  Building2,
  Clock,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Zap,
  Fingerprint,
  Gavel,
  Layers,
  ChevronDown,
  ChevronUp,
  Download,
  Terminal,
  FileSearch,
  KeyRound,
  Maximize2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import StageOptionalQuizSwitch from "./StageOptionalQuizSwitch";
import StageOptionalPathsDualSwitch from "./StageOptionalPathsDualSwitch";
import FraudForensicsCaseLab from "./FraudForensicsCaseLab";
import {
  StagePedagogicalContent,
  StageProgressRecord
} from "@/data/stagePedagogicalData";

interface Stage9FraudResponseViewProps {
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

// Conflict of Interest Sample Records (Cross-matching Employee & Vendor Master Data)
const CONFLICT_RECORDS = [
  { id: "VND-401", vendorName: "شركة الروافد للمقاولات", regNum: "1010884920", address: "شارع التخصصي - مكتب 12", iban: "SA44800002194829100293", matchTarget: "مدير إدارة المشتريات (نفس الحساب البنكي المشترك)", flagType: "تطابق الحساب البنكي (IBAN Match)", severity: "critical" },
  { id: "VND-402", vendorName: "مؤسسة الأفق للخدمات الفنية", regNum: "1010394821", address: "حي العليا - ص.ب 4402", iban: "SA92100004928190293812", matchTarget: "أحد أقارب مدير المستودعات من الدرجة الأولى", flagType: "تطابق العنوان ورقم السجل التجاري", severity: "high" },
  { id: "VND-403", vendorName: "الشركة الدولية للاستيراد", regNum: "1010294819", address: "الدمام - المدينة الصناعية", iban: "SA11200003948291029384", matchTarget: "لا يوجد تطابق مسجل", flagType: "مورد معتمد طبيعي", severity: "normal" },
  { id: "VND-404", vendorName: "مكتب الإسناد اللوجستي", regNum: "1010594833", address: "جدة - طريق الملك فهد", iban: "SA55300004928192039481", matchTarget: "تطابق رقم الجوال المسجل مع مسؤول التوريد", flagType: "تطابق بيانات الاتصال الشخصية", severity: "high" }
];

export default function Stage9FraudResponseView({
  stageContent,
  progressRecord,
  onUpdateProgress,
  nextStageTitle: _nextStageTitle,
  onNavigateStage,
  onOpenAiMentor,
  completedItems = {},
  onMarkCompleted,
  handlePrintFullStageDossier: _handlePrintFullStageDossier,
  existingReview: _existingReview,
  setIsRatingModalOpen: _setIsRatingModalOpen,
  renderDeepDiveContent: _renderDeepDiveContent
}: Stage9FraudResponseViewProps) {
  // Micro-Challenge State (Suspected Kickback & Unregistered Vendor Scenario)
  const [selectedChallengeAnswer, setSelectedChallengeAnswer] = useState<number | null>(null);
  const [hasSubmittedChallenge, setHasSubmittedChallenge] = useState<boolean>(false);


  // Active topic filter
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: "مفتاح المستوى المتقدم" (Advanced Level Switch)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);
  const [activeAdvancedTab, setActiveAdvancedTab] = useState<string>("all");

  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage9-topics-navigation");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.info("تمت العودة للمسار التدريبي الأساسي لمؤشرات الاحتيال ✓");
  };

  // Interactive Lab State:
  const [labMode, setLabMode] = useState<"triangle" | "conflict_radar" | "forensics" | "custody_protocol">("triangle");

  // 1. Fraud Triangle Diagnostic Sliders
  const [pressureScore, setPressureScore] = useState<number>(75);
  const [opportunityScore, setOpportunityScore] = useState<number>(85);
  const [rationalizationScore, setRationalizationScore] = useState<number>(60);

  // 2. Conflict of Interest Matcher Search
  const [conflictSearchFilter, setConflictSearchFilter] = useState<"all" | "flagged_matches">("all");

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Dynamic Composite Fraud Risk Score
  const fraudRiskIndex = useMemo(() => {
    return Math.round((pressureScore * 0.3) + (opportunityScore * 0.45) + (rationalizationScore * 0.25));
  }, [pressureScore, opportunityScore, rationalizationScore]);

  const fraudRiskTier = useMemo(() => {
    if (fraudRiskIndex >= 70) {
      return {
        label: "خطر احتيال حرج ومحتمل بشدة (High Fraud Exposure)",
        color: "text-red-700 bg-red-50 border-red-300 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800",
        action: "بيئة عالية الخطر! الفرصة متاحة وضعف الرقابة يسمح بتمرير العمليات دون كشف. يُوصى بتجميد صلاحيات الدخول، إشعار رئيس المراجعة CAE، وبدء فحص تفصيلي مع جهات التحقيق القانونية."
      };
    }
    if (fraudRiskIndex >= 40) {
      return {
        label: "خطر احتيال متوسط (Medium Alert)",
        color: "text-amber-700 bg-amber-50 border-amber-300 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800",
        action: "توجد مؤشرات ضغط وفرص محتملة؛ يلزم تشديد الرقابة المزدوجة، مراجعة مصفوفة الصلاحيات (DOA)، وفحص استثنائي لعينات موجهة."
      };
    }
    return {
      label: "خطر احتيال منخفض ومحكم الرقابة (Low Fraud Risk)",
      color: "text-emerald-700 bg-emerald-50 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800",
      action: "الضوابط الوقائية والكاشفة تعمل بكفاءة مع وجود فصل سليم للمهام (SOD). استمرار المراقبة الدورية."
    };
  }, [fraudRiskIndex]);

  const filteredConflicts = useMemo(() => {
    if (conflictSearchFilter === "flagged_matches") {
      return CONFLICT_RECORDS.filter(r => r.severity !== "normal");
    }
    return CONFLICT_RECORDS;
  }, [conflictSearchFilter]);

  // 9 Core Foundational Topics Data
  const coreTopics = [
    {
      id: "topic-1-fraud-types",
      number: 1,
      title: "أنواع الاحتيال المؤسسي | Corporate Fraud Types & ACFE Taxonomy",
      englishTitle: "Corporate Fraud Taxonomy (ACFE Framework)",
      icon: Layers,
      badge: "شجرة الاحتيال المهنية • ACFE",
      summary: "فهم الفئات الثلاث الكبرى للاحتيال المؤسسي: اختلاس الأصول، الفساد المالي وتضارب المصالح، والتلاعب بالقوائم المالية.",
      methodology: [
        "اختلاس الأصول (Asset Misappropriation): الأكثر شيوعاً (86% من الحالات)؛ يشمل سرقة النقدية، تزوير الفواتير، التلاعب بالشيكات، والموظفين الوهميين (Ghost Employees).",
        "الفساد المالي وتضارب المصالح (Corruption): يشمل الرشوة (Bribery)، العمولات السرية (Kickbacks)، واستغلال النفوذ الوظيفي لتمرير صفقات لأطراف مرتبطة.",
        "الاحتيال في القوائم المالية (Financial Statement Fraud): الأقل تكراراً لكنه الأكثر تدميراً مالياً؛ يشمل التبكير بتسجيل الإيرادات، إخفاء الالتزامات والديون، وتضخيم الأصول."
      ],
      practicalExample: "في شركة صناعية، اتفق مسؤول المشتريات مع مورد على إضافة 15% عمولة سرية فوق كل فاتورة وتوريد بضائع دون الجودة المطلوبة، مما شكل فساداً وتضارب مصالح كبّد الشركة 4.2 مليون ريال خسائر سنوية.",
      commonPitfall: "حصر مفهوم الاحتيال في سرقة الخزينة النقدية وتجاهل صور الفساد المستتر والعمولات والمنافع غير النقدية.",
      expertAdvice: "اختلاس الأصول يستنزف السيولة كقطرات ماء متسربة، بينما الاحتيال في القوائم المالية يسقط الشركة كصاعقة مفاجئة. افهم الشجرة كاملة لتحمي الجذع والفروع."
    },
    {
      id: "topic-2-red-flags",
      number: 2,
      title: "مؤشرات الاشتباه والتحذير المبكر | Fraud Red Flags & Indicators",
      englishTitle: "Fraud Red Flags: Behavioral & Financial",
      icon: ShieldAlert,
      badge: "الرادار السلوكي والمالي",
      summary: "رصد إشارات الخطر المبكرة التي تنبئ بوجود ممارسات احتيالية على الصعيدين السلوكي والمستندي.",
      methodology: [
        "المؤشرات السلوكية (Behavioral Red Flags): نمط حياة يفوق الدخل المعروف للموظف، رفض أخذ الإجازات الدورية، الهيمنة الحصرية على المعاملات ورفض مشاركة العمل، والعلاقة غير الطبيعية الحميمة مع مورد محدد.",
        "المؤشرات المالية والمستندية: مستندات مصورة بدلاً من الأصول، كشط وتعديل في التواريخ، تسويات يدوية متكررة في نهاية الفترات، وتكرار تواريخ الصرف في عطلات نهاية الأسبوع.",
        "مؤشرات العمليات: تجاوز الضوابط بنظام ERP، أوامر شراء بأرقام متسلسلة لنفس المورد، وزيادة غير مبررة في نسب الهدر أو التالف."
      ],
      practicalExample: "لاحظ مراجع داخلي أن أمين الصندوق لم يحصل على أي إجازة سنوية طوال 4 سنوات، ويرفض تدريب بديل له. وعند إلزامه بإجازة إجبارية من إدارة الموارد البشرية، تبيّن وجود عجز متراكم في العهدة بقيمة 850 ألف ريال كان يغطيه بتدوير المقبوضات (Lapping).",
      commonPitfall: "تجاهل المؤشرات السلوكية للموظفين واعتبارها شؤوناً شخصية؛ فمعظم جرائم الاحتيال تسبقها علامات واضحة في سلوك ونمط حياة الجاني.",
      expertAdvice: "المستندات تكذب أحياناً، لكن سلوك الإنسان يفضح دوافعه دائماً. الموظف الذي يرفض أخذ إجازته ليس بالضرورة مخلصاً... قد يكون مرعوباً من أن يفتح غيره خزانته أو سجلاته."
    },
    {
      id: "topic-3-manipulation-risks",
      number: 3,
      title: "مخاطر التلاعب المالي والتشغيلي | Financial & Operational Manipulation Risks",
      englishTitle: "Financial & Operational Manipulation Risks",
      icon: AlertTriangle,
      badge: "التلاعب في عرض القوائم المالية • فجوات التشغيل",
      summary: "تحليل أساليب التلاعب في القيود المحاسبية وعرض القوائم المالية لتحقيق أهداف الموازنة وتضخيم المكافآت التنفيذية.",
      methodology: [
        "التلاعب بالاعتراف بالإيراد (Revenue Recognition Schemes): تسجيل مبيعات صورية، فواتير قبل التسليم الفعلي (Bill and Hold)، وتأخير تسجيل مرتجعات المبيعات.",
        "التلاعب بالمصروفات والمخصصات: رسملة المصروفات الإيرادية التشغيلية لتخفيض خسائر العام، والتلاعب بحساب مخصص الديون المشكوك فيها (Cookie Jar Reserves).",
        "التلاعب التشغيلي: ترحيل تكاليف الإنتاج للفترات اللاحقة، وتأجيل تكاليف الصيانة الحتمية لرفع أرباح الفرع بشكل مصطنع قبل تقييم المكافآت."
      ],
      practicalExample: "قامت إدارة فرع مبيعات بتسجيل مبيعات بـ 6 ملايين ريال في 30 ديسمبر لموزعين مع وعود شفهية بإمكانية الإرجاع الكامل في يناير دون قيد أو شرط، بهدف تحقيق مستهدف الـ KPI السنوي وصرف مكافأة الإدارة.",
      commonPitfall: "فحص قيود الإيراد المستوفية للتواقيع المحاسبية دون مطابقة سندات التسليم الموقعة من العميل المستقل وتتبع حركات الخروج من المستودع.",
      expertAdvice: "الإيراد لا يتحقق بتوقيع الفاتورة، بل بانتقال المنفعة والمخاطر للعميل واستلام المقابل. دائماً تتبع البضاعة من باب المستودع حتى يد المشتري."
    },
    {
      id: "topic-4-fraud-triangle",
      number: 4,
      title: "مثلث الاحتيال | The Fraud Triangle (Pressure, Opportunity, Rationalization)",
      englishTitle: "Cressey's Fraud Triangle: Pressure, Opportunity & Rationalization",
      icon: Flame,
      badge: "الضغط • الفرصة • التبرير",
      summary: "النموذج العلمي الكلاسيكي لدونالد كريسي لتفسير الأسباب والدوافع النفسية التي تدفع الموظف النزيه لارتكاب الاحتيال.",
      methodology: [
        "الضغط المالي أو الشخصي (Pressure / Incentive): ديون شخصية، ضغوط تحقيق مستهدفات موازنة غير واقعية، إدمان أو ظروف عائلية قاهرة.",
        "الفرصة المتاحة (Perceived Opportunity): ضعف الرقابة الداخلية، غياب الفصل بين المهام (SOD)، عدم مراجعة السجلات، وثقة الإدارة المفرطة دون تحقق.",
        "التبرير الأخلاقي (Rationalization): تبرير الجاني لفعلته داخلياً: 'الشركة تحقق مليارات وأنا أتقاضى ملاليم'، 'أنا فقط أقترض وسأعيد المال لاحقاً'، 'الجميع يفعل ذلك'.",
        "مثلث الاحتيال المطور (Fraud Diamond): إضافة عنصر 'القدرة الفنية والسلطة' (Capability) لتنفيذ الاحتيال وإخفائه ومواجهة الضغوط."
      ],
      practicalExample: "محاسب ذو سمعة ممتازة واجه ديوناً طبية طارئة (ضغط)، واكتشف أنه يملك بمفرده صلاحية إنشاء مورد واعتماد الدفع دون مراجع ثانٍ (فرصة)، وبرر لنفسه أنه سيعيد المبلغ عند تسوية ديونه (تبرير)، فاختلس 700 ألف ريال خلال 6 أشهر.",
      commonPitfall: "التركيز على محاربة التبرير النفسي فقط وترك 'الفرصة' مفتوحة؛ فالرقابة الداخلية لا تستطيع تغيير نوايا البشر لكنها تستطيع سد فجوات الفرصة بالكامل.",
      expertAdvice: "لا يمكنك التحكم في الديون الشخصية للموظفين ولا في ضمائرهم الخفية؛ لكنك تملك 100% من السيطرة على عنصر 'الفرصة'. اسحب المفاتيح المزدوجة وافصل الصلاحيات تسقط الجريمة."
    },
    {
      id: "topic-5-unusual-transactions",
      number: 5,
      title: "تحليل المعاملات غير المعتادة | Analysis of Unusual & Suspicious Transactions",
      englishTitle: "Unusual & Complex Transactions Analysis",
      icon: FileSearch,
      badge: "المعاملات المعقدة • قيود نهاية العام",
      summary: "فحص الصفقات غير ذات الجدوى الاقتصادية الواضحة والقيود المحاسبية اليدوية المركبة المنفذة في تواريخ حساسة.",
      methodology: [
        "الصفقات ذات الهياكل المعقدة (Complex Business Arrangements): المعاملات التي تنطوي على شركات متعددة في ملاذات ضريبية دون غرض تجاري صريح.",
        "معاملات نهاية العام (Year-End Unusual Entries): فحص قيود اليومية اليدوية المسجلة في آخر 72 ساعة من السنة المالية مباشرة قبل إغلاق الحسابات.",
        "دفعات الخدمات الاستشارية غير الملموسة: سداد مبالغ ضخمة لشركات استشارية حديثة التأسيس دون تسليم مخرجات دراسات أو تقارير عمل معتمدة."
      ],
      practicalExample: "رصد المراجع الداخلي صرف 1.5 مليون ريال لمكتب دراسات جدوى غير معروف تم التعاقد معه قبل نهاية العام المالي بيومين. أظهر التدقيق خلو الملف من أي دراسة مكتوبة، وتبيّن أن المكتب واجهة وسيطة لتحويل أموال لمسؤول تنفيذي سابق.",
      commonPitfall: "تمرير فواتير الخدمات والاستشارات لمجرد استيفائها شكليات الفاتورة وأمر الشراء دون التحقق من وجود مخرج مهني حقيقي مسلّم للشركة.",
      expertAdvice: "كلما تعقدت صياغة العقد وتعددت أسماء الوسطاء وغابت النتائج الملموسة، اقتربت أكثر من مسرح الاحتيال. اسأل ببساطة: ما هي القيمة الاقتصادية الحقيقية التي دخلت خزينة الشركة مقابل هذا الشيك؟"
    },
    {
      id: "topic-6-conflict-of-interest",
      number: 6,
      title: "مؤشرات تضارب المصالح",
      englishTitle: "Conflict of Interest & Related Parties",
      icon: Users,
      badge: "إفصاح المصالح • صفقات ذوي العلاقة",
      summary: "كشف العلاقات الخفية والملكيات غير المعلنة بين موظفي المنشأة والموردين ومقدمي الخدمات.",
      methodology: [
        "سجل الإفصاح السنوي (Annual Conflict Disclosure): إلزام الموظفين في المواقع الحساسة بالإفصاح عن أي ملكيات أو علاقات قرابة مع الموردين والعملاء.",
        "المطابقة المتقاطعة للبيانات (Cross-Matching Data): مطابقة أرقام الحسابات البنكية (IBAN)، وأرقام الهويات، والعناوين وأرقام الهواتف بين جدول الموظفين وجدول الموردين.",
        "مؤشرات تضارب المصالح في المشتريات: إصرار مدير إدارة على مورد وحيد، تفضيل مورد رغم ارتفاع سعره وضعف جودته، وتلقي هدايا ودعوات سفر دون إفصاح."
      ],
      practicalExample: "أظهر استعلام مطابقة بيانات نظام الموارد البشرية مع سجل الموردين أن رقم السجل التجاري لشركة توريد ورق مملوك لزوجة مدير المطبعة بالشركة، وكان يمنحها كافة أوامر الشراء المباشر دون منافسين.",
      commonPitfall: "الاعتماد فقط على إقرارات الإفصاح الذاتية دون إجراء مطابقة رقمية مستقلة لقواعد البيانات والسجلات التجارية.",
      expertAdvice: "تضارب المصالح هو الباب الخلفي للرشوة والفساد؛ الموظف الذي يضع مصلحته أو مصلحة أقاربه فوق مصلحة منشأته لن يتردد في تبرير التنازل عن معايير الجودة والأسعار العادلة."
    },
    {
      id: "topic-7-fraud-response",
      number: 7,
      title: "التعامل مع الاشتباه في الاحتيال",
      englishTitle: "Fraud Response Protocol & Escalation",
      icon: Lock,
      badge: "بروتوكول الاستجابة الفورية • السرية",
      summary: "إدارة اللحظات الحرجة عند ظهور قرائن الاحتيال: بروتوكول التصعيد، كتمان السرية، وتفادي تنبيه المشتبه بهم (No Tipping-Off).",
      methodology: [
        "الحفاظ الصارم على السرية (Strict Confidentiality): حصر العلم بالاشتباه في أضيق نطاق ممكن (Need-to-Know Basis) لحماية سمعة الأفراد وسلامة الأدلة.",
        "بروتوكول التصعيد الفوري (Escalation Path): إخطار رئيس المراجعة الداخلية (CAE) فوراً، والذي بدوره يخطر لجنة المراجعة والرئيس التنفيذي (إلا إذا كان أحدهما مشتبهاً به).",
        "تجميد الصلاحيات وحماية السجلات: التحفظ اللحظي على حسابات الـ ERP، وسحب نسخ احتياطية لقواعد البيانات والبريد الإلكتروني قبل أن يعبث بها الجاني.",
        "حظر مواجهة المشتبه به مبكراً: عدم استدعاء أو استجواب الموظف المشتبه به قبل استكمال جمع وتوثيق كافة الأدلة المستندية المستقلة."
      ],
      practicalExample: "عندما اكتشف مراجع تحويلاً مالياً مشبوهاً، لم يناقش المحاسب ولم يبلغه بالشك، بل أبلغ رئيس المراجعة الذي نسق مع الأمن السيبراني لحفظ سجلات الخادم، ثم تمت مباغتة الجاني بالأدلة الرقمية الدامغة.",
      commonPitfall: "التسرع في مواجهة المشتبه به أو مناقشة الأمر مع زملاء العمل، مما يتيح للجاني مسح الأدلة وإتلاف المستندات وتنسيق الروايات مع المتواطئين.",
      expertAdvice: "في قضايا الاحتيال، الثانية الواحدة تصنع فارقاً؛ خطأ واحد في تسريب الشك قد يؤدي لتدمير سيرفرات أو هروب متهمين. احفظ صمتك وتحفظ على الأدلة فوراً."
    },
    {
      id: "topic-8-evidence-documentation",
      number: 8,
      title: "توثيق الأدلة ورفع الاشتباه للجهات المختصة",
      englishTitle: "Evidence Documentation & Chain of Custody",
      icon: Scale,
      badge: "سلسلة الحيازة • الأدلة القضائية",
      summary: "توثيق القرائن المادية والرقمية وفق معايير الإثبات القانوني وضمان سلامة سلسلة حيازة الأدلة (Chain of Custody).",
      methodology: [
        "سلسلة حيازة الأدلة (Chain of Custody): توثيق خطي دقيق يوضح: من جمع الدليل؟ متى؟ أين؟ وكيف تم حفظه؟ ومن قام بنقله؟ لمنع الطعن في سلامة المستندات أمام المحاكم.",
        "تحريز الأدلة الرقمية (Digital Forensics Preservation): أخذ صور مطابقة للأقراص الصلبة (Bit-Stream Image) وحساب التشفير الرياضي (Hash Value) لضمان عدم التعديل.",
        "صياغة مذكرة الاشتباه (Fraud Referral Memorandum): تقرير مهني محايد يسرد الوقائع المثبتة والأدلة المؤيدة دون توجيه اتهامات جنائية قاطعة، ورفعها للمستشار القانوني ولجنة المراجعة.",
        "الإحالة للجهات القضائية والأمنية: تتم حصرياً عبر السلطة المخولة رسمياً (مجلس الإدارة / الممثل النظامي) وليس بواسطة مراجع الحسابات منفرداً."
      ],
      practicalExample: "وثق فريق المراجعة واقعة تزوير فواتير بإرفاق النسخ الأصلية المحرزة وسجل الدخول لنظام الـ ERP مع Hash Value معتمد، مما مكّن المحكمة والنيابة من قبول الأدلة دون أي طعن بالبطلان الإجرائي.",
      commonPitfall: "التحفظ على المستندات في أدراج غير مقفلة أو العبث بالملفات الرقمية للمشتبه به، مما يسقط حجيتها القانونية ويؤدي لبراءة المتهم لخلل في سلسلة الحيازة.",
      expertAdvice: "الدليل الذي لا تحميه بسلسلة حيازة محكمة يصبح ورقة بلا قيمة في قاعة المحكمة. عامل كل مستند تجمعه كأنه سيُعرض على منصة القضاء غداً."
    },
    {
      id: "topic-9-auditor-responsibility",
      number: 9,
      title: "حدود مسؤولية المراجع الداخلي في اكتشاف الاحتيال",
      englishTitle: "Internal Auditor's Responsibility & Professional Skepticism",
      icon: ShieldCheck,
      badge: "معايير GIAS 2024 • الشك المهني",
      summary: "تأصيل المعايير العالمية للمراجعة في التفرقة بين مسؤولية المراجع ومسؤولية المحقق الجنائي، وممارسة الشك المهني الموضوعي.",
      methodology: [
        "التأكيد المعقول وليس المطلق (Reasonable, Not Absolute Assurance): المراجعة الداخلية ليست بوليسية، والهدف الأساسي هو تقييم كفاية الضوابط الوقائية والكاشفة وليس كشف كل تحايل خفي متواطأ عليه.",
        "ممارسة الشك المهني الموضوعي (Professional Skepticism): عقل متسائل، وتقييم نقدي للأدلة، وعدم افتراض الأمانة المطلقة ولا الخيانة المسبقة للإدارة.",
        "معايير GIAS 2024 (المعيار 10.3 و 13.1): إلزام المراجع بامتلاك المعرفة الكافية بمؤشرات الاحتيال الرئيسية، وتقييم مخاطر الاحتيال في كل مرحلة تخطيط لمهمة رقابية.",
        "حدود الصلاحية: المراجع يكتشف المؤشرات ويثبت الوقائع ويقيم الضوابط، بينما التحقيق الجنائي وتوجيه الاتهام وإصدار الأحكام يخص إدارات التحقيق المتخصصة والقضاء."
      ],
      practicalExample: "أكد تقرير المراجع الداخلي وجود ثغرة جسيمة في صلاحيات اعتماد الدفع سمحت بحدوث اختلاس، وأوصى بسد الثغرة فوراً وإحالة الملف للشؤون القانونية للتحقيق الجنائي مع الأطراف، ملتزماً تماماً بحدود صلاحياته المهنية.",
      commonPitfall: "تقمص المراجع لدور المحقق الجنائي وتوجيه اتهامات بالخيانة والتزوير للأشخاص، مما يعرضه لمساءلة قانونية بتهمة القذف والتشهير قبل اكتمال التحقيقات الرسمية.",
      expertAdvice: "المراجع الداخلي ليس قاضياً ولا محقق شرطة؛ مهمتك هي تشخيص الخلل الرقابي وتوثيق الوقائع بحياد تام ودقة باردة. دع الأدلة هي التي تتحدث ولا تجعل حماسك يستدرجك خارج حدود المعايير."
    }
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "ما هي الأضلاع الثلاثة المكونة لـ 'مثلث الاحتيال' (Fraud Triangle) الكلاسيكي لدونالد كريسي؟",
      options: [
        "الراتب المنخفض، غياب الكاميرات، وسوء الإدارة.",
        "الضغط المالي/الحافز (Pressure)، الفرصة المتاحة (Opportunity)، والتبرير الأخلاقي (Rationalization).",
        "السرقة، الرشوة، وتزوير التواقيع.",
        "الشك المهني، التواطؤ، وغياب مراجع الحسابات الخارجي."
      ],
      correctAnswer: 1,
      explanation: "يتكون مثلث الاحتيال من ثلاثة عناصر متزامنة: الضغط (الدافع الشخصي أو المالي)، الفرصة (ضعف الضوابط والرقابة)، والتبرير (الحيلة النفسية لإقناع الجاني لنفسه بصحة فعلته)."
    },
    {
      id: 2,
      question: "أثناء تنفيذ فحص رقابي، اكتشفت أدلة قوية تشير إلى قيام مدير الحسابات باختلاس مالي متكرر. ما هو التصرف المهني السليم فوراً؟",
      options: [
        "مواجهة مدير الحسابات فوراً في مكتبه ومطالبته بإعادة الأموال المسروقة قبل إبلاغ الإدارة.",
        "الحفاظ التام على السرية، وتفادي تنبيه المشتبه به (No Tipping-Off)، وإخطار رئيس المراجعة (CAE) والتحفظ على الأدلة.",
        "نشر تفاصيل الواقعة في مجموعة واتساب الإدارة لتحذير بقية الموظفين.",
        "الانتظار حتى انتهاء السنة المالية ومراجعة القوائم السنوية للتأكد من حجم الخسارة."
      ],
      correctAnswer: 1,
      explanation: "القاعدة الذهبية عند الاشتباه في الاحتيال هي كتمان السرية وتفادي تنبيه الجاني (No Tipping-Off) لمنع إتلاف الأدلة الرقمية، وتصعيد الأمر فوراً لرئيس المراجعة CAE ولجنة المراجعة."
    },
    {
      id: 3,
      question: "وفقاً لمعايير المراجعة العالمية (GIAS 2024)، ما هي الحدود المهنية لمسؤولية المراجع الداخلي تجاه الاحتيال؟",
      options: [
        "المراجع الداخلي هو محقق جنائي مسؤول مسؤولية مطلقة عن كشف أي عملية احتيال تحدث في الشركة.",
        "المراجع الداخلي يقدم تأكيداً معقولاً (Reasonable Assurance) عبر تقييم الضوابط الوقائية والكاشفة والشك المهني، ولا يقدم تأكيداً مطلقاً ولا يحل محل المحقق الجنائي.",
        "المراجع الداخلي غير معني إطلاقاً بمخاطر الاحتيال ومسؤوليته تنحصر في مطابقة التواقيع فقط.",
        "المراجع مسؤول فقط إذا طلبت منه الشرطة فتح تحقيق رسمي."
      ],
      correctAnswer: 1,
      explanation: "المراجع الداخلي يمارس الشك المهني ويقيم كفاية نظم الرقابة لمنع ورصد الاحتيال، لكنه لا يقدم تأكيداً مطلقاً لتعذر كشف التواطؤ المعقد وتزوير المستندات المحكم دون وجود قرائن."
    },
    {
      id: 4,
      question: "ماذا يقصد بمصطلح 'سلسلة حيازة الأدلة' (Chain of Custody) في قضايا الاحتيال المالي؟",
      options: [
        "قائمة بالموظفين الذين يحق لهم صرف الشيكات البنكية.",
        "السجل التوثيقي الخطي المحكم الذي يثبت حركة الدليل وحفظه ومن تعامل معه منذ لحظة ضبطه حتى تقديمه للقضاء لمنع الطعن في سلامته.",
        "تسلسل القيود المحاسبية من دفتر اليومية إلى ميزان المراجعة.",
        "مصفوفة التدرج الوظيفي في قسم المراجعة الجنائية."
      ],
      correctAnswer: 1,
      explanation: "سلسلة الحيازة (Chain of Custody) هي السجل الحاسم لضمان قبول الأدلة قانونياً وقضائياً، وتثبت خلو الدليل من أي عبث أو تعديل طوال فترة التحريز."
    },
    {
      id: 5,
      question: "أي من الحالات التالية يمثل مؤشراً سلوكياً خطيراً للاشتباه في الاحتيال (Behavioral Red Flag)؟",
      options: [
        "موظف يحرص على استنفاد رصيد إجازاته السنوية بانتظام في مواعيدها.",
        "مسؤول مشتريات يعيش بنمط حياة باذخ يفوق دخله المعروف ويرفض بشدة تدريب موظف بديل أو تمكين غيره من مراجعة ملفاته.",
        "محاسب يطلب حضور دورات تدريبية مهنية في مكافحة الاحتيال.",
        "أمين مستودع يقدم تقارير أسبوعية مفصلة عن حركة البضائع التالفة."
      ],
      correctAnswer: 1,
      explanation: "العيش بنمط حياة يفوق القدرة المالية والحرص المفرط على حجب العمليات ورفض الإجازات هي من أبرز المؤشرات السلوكية المشهود لها في تقارير منظمة ACFE لكشف الجناة."
    }
  ];

  const handleSelectQuiz = (qId: number, optIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const handleGradeQuiz = () => {
    if (Object.keys(quizAnswers).length < quizQuestions.length) {
      toast.warning("يرجى الإجابة على كافة الأسئلة الـ 5 قبل التحكيم النهائي.");
      return;
    }
    setQuizSubmitted(true);
    let correctCount = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswer) correctCount++;
    });

    if (correctCount >= 4) {
      toast.success(`ممتاز! حققت ${correctCount} من ${quizQuestions.length}. اجتزت اختبار مؤشرات الاحتيال والاستجابة المهنية بنجاح.`);
      onMarkCompleted?.("stage_9_quiz", "اختبار المرحلة 9: مؤشرات الاحتيال والاستجابة المهنية | Fraud Indicators & Professional Response");
      onUpdateProgress({
        ...progressRecord,
        quizScore: Math.round((correctCount / quizQuestions.length) * 100),
        quizPassed: true
      });
    } else {
      toast.error(`حصلت على ${correctCount} من ${quizQuestions.length}. راجع الموضوعات ونماذج العمل وحاول مجدداً.`);
    }
  };


  return (
    <div className="space-y-1 animate-in fade-in duration-300" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. MENTOR HERO BANNER (30-Year Veteran & CFE Persona) */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-card via-card/95 to-red-500/5 p-6 md:p-8 shadow-sm">
        <div className="absolute top-0 left-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-red-600 hover:bg-red-700 text-white font-black px-3 py-1 text-xs gap-1.5 shadow-sm">
                <ShieldAlert className="w-3.5 h-3.5" />
                المحطة التاسعة: درع حماية المنشأة من الاحتيال
              </Badge>
              <Badge variant="outline" className="border-red-500/30 text-red-600 dark:text-red-400 font-semibold text-xs">
                معيار GIAS 2024: المعيار 10.3 و 13.1 (مخاطر الاحتيال والشك المهني)
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                زمن الإتقان التقديري: 50 دقيقة
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
              المرحلة 9: مؤشرات الاحتيال والاستجابة المهنية
            </h1>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-4xl">
              إتقان رصد إشارات الخطر الحمراء (Red Flags)، تحليل أضلاع مثلث الاحتيال، كشف تضارب المصالح والمعاملات المعقدة، وإدارة بروتوكول الاستجابة والتحريز وتوثيق الأدلة وسلسلة الحيازة ورفعها للجنة المراجعة والجهات القضائية دون الإخلال بحدود المسؤولية المهنية.
            </p>

            {/* Mentor Quote Quote Box */}
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 mt-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 font-black text-sm shadow-xs">
                  CFE
                </div>
                <div className="text-xs md:text-sm text-foreground/90 leading-relaxed italic">
                  <span className="font-bold text-red-600 dark:text-red-400 not-italic block mb-0.5">
                    الإرشاد الرقابي المعتمد لمكافحة الاحتيال المؤسسي (CFE Best Practices):
                  </span>
                  "المحتال لا يرتدي شارة تحذير على صدره؛ بل غالباً ما يكون الموظف الأكثر ابتساماً، والأكثر حرصاً على إظهار الإخلاص، والأول حضوراً والأخير انصرافاً!
                  مهمتك كمراجع محترف ليست مطاردة النوايا أو تقمص دور ضابط الشرطة، بل إغلاق أبواب 'الفرصة' بالكامل، واليقظة لأي إشارة خطر حمراء، وتوثيق القرائن ببرود ودقة قضائية تجعل أدلتك غير قابلة للطعن أو الإفلات."
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto">
            <Button
              onClick={() => {
                const el = document.getElementById("interactive-fraud-lab");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-red-600 hover:bg-red-700 text-white font-bold shadow-md gap-2"
            >
              <Flame className="w-4 h-4" />
              مختبر مثلث الاحتيال وتضارب المصالح
            </Button>
          </div>
        </div>

        {/* 4 Fraud Strategic Dimension Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-border/60">
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الوقاية وسد الفجوات</div>
            <div className="text-xl font-black text-red-600 dark:text-red-400">إغلاق الفرصة</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">الفصل الصارم للمهام (SOD)</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الرصد والمؤشرات</div>
            <div className="text-xl font-black text-amber-600 dark:text-amber-400">Red Flags</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">إشارات سلوكية ومستندية مبكرة</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الاستجابة والسرية</div>
            <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">No Tipping-Off</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">كتمان وحفظ فوري للأدلة</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الحجية القضائية</div>
            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">سلسلة الحيازة</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">Chain of Custody غير قابلة للنقض</div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MICRO-CHALLENGE (Interactive Practitioner Scenario) */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-5 h-5 text-red-600" />
          <h2 className="text-lg font-bold text-foreground">
            تحدي الموقف الرقابي السريع: التعامل مع بلاغ سري عن عمولات موردين
          </h2>
          <Badge variant="outline" className="mr-auto border-red-500/40 text-red-600 text-xs">
            اختبر حسك الجنائي
          </Badge>
        </div>

        <p className="text-sm text-foreground/90 leading-relaxed mb-4">
          تلقيت في قطاع المراجعة الداخلية إيميل إبلاغ سري (Whistleblower Tip) يفيد بقيام مشرف مشتريات كبير باستلام عمولات نقدية منتظمة من شركة مقاولات لتمرير مناقصات بدون منافسة.
          كيف تبدأ تعاملك المهني مع هذا الاشتباه فوراً وفق معايير الحوكمة؟
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {[
            {
              id: 0,
              text: "استدعاء مشرف المشتريات ومواجهته بالإيميل وسؤاله عن صحة تلقيه عمولات ومطالبته بتفسير.",
              isCorrect: false,
              feedback: "خطأ مهني جسيم! مواجهة المشتبه به تنبهه وتمنحه الفرصة لإتلاف الأدلة والمراسلات والتنسيق مع المورد (Tipping-Off)."
            },
            {
              id: 1,
              text: "الحفاظ التام على سرية البلاغ، وإخطار رئيس المراجعة CAE، والبدء في سحب نسخة احتياطية لسجلات الدخول وفحص فواتير المورد ومطابقة الآيبان وعناوين المورد مع بيانات المشرف دون إشعاره.",
              isCorrect: true,
              feedback: "إجراء احترافي نموذجي! الحفاظ على السرية وتثبيت الأدلة الرقمية وسحب السجلات المستقلة قبل أي مواجهة يضمن عدم طمس الوقائع."
            },
            {
              id: 2,
              text: "تجاهل البلاغ تماماً لكونه مجهول المصدر ولا يستند لأوراق رسمية موقعة.",
              isCorrect: false,
              feedback: "تجاهل البلاغات قد يتسبب في استمرار نزيف مالي جسيم؛ معايير المراجعة تقتضي فحص جدية البلاغ ومطابقته مع البيانات الموضوعية."
            },
            {
              id: 3,
              text: "الاتصال المباشر بالشرطة المحلية وتقديم بلاغ رسمي ضد مشرف المشتريات فور استلام الإيميل.",
              isCorrect: false,
              feedback: "تجاوز خطير للصلاحيات؛ رفع القضايا للجهات الأمنية اختصاص حصري للإدارة القانونية والممثل النظامي بعد التحقق وجمع القرائن."
            }
          ].map((option) => (
            <button
              key={option.id}
              disabled={hasSubmittedChallenge}
              onClick={() => setSelectedChallengeAnswer(option.id)}
              className={cn(
                "p-3.5 rounded-xl border text-right text-xs md:text-sm transition-all flex items-start gap-2.5",
                selectedChallengeAnswer === option.id
                  ? "border-red-500 bg-red-500/10 font-bold text-foreground shadow-sm ring-1 ring-red-500"
                  : "border-border/80 bg-card hover:bg-muted/40 text-muted-foreground",
                hasSubmittedChallenge && option.isCorrect && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold",
                hasSubmittedChallenge && selectedChallengeAnswer === option.id && !option.isCorrect && "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full border flex items-center justify-center shrink-0 text-xs mt-0.5",
                selectedChallengeAnswer === option.id ? "border-red-500 bg-red-500 text-white" : "border-muted-foreground/40"
              )}>
                {String.fromCharCode(65 + option.id)}
              </div>
              <span className="leading-relaxed">{option.text}</span>
            </button>
          ))}
        </div>

        {!hasSubmittedChallenge ? (
          <Button
            onClick={() => {
              if (selectedChallengeAnswer === null) {
                toast.warning("يرجى اختيار إجابة أولاً.");
                return;
              }
              setHasSubmittedChallenge(true);
              if (selectedChallengeAnswer === 1) {
                toast.success("إجابة محكمة! هذا هو التصرف الرقابي الحكيم في مواقف الاحتيال.");
                onMarkCompleted?.("stage_9_challenge", "تحدي الموقف الرقابي: التعامل مع بلاغ الاحتيال السري");
              } else {
                toast.error("إجراء غير موفق؛ راجع التوجيه الرقابي لمعرفة السبب.");
              }
            }}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            تأكيد الإجابة واعتماد الحل
          </Button>
        ) : (
          <div className="rounded-xl border border-red-500/30 bg-background/80 p-4 text-xs md:text-sm space-y-2 animate-in fade-in">
            <div className="flex items-center gap-2 font-bold text-red-600 dark:text-red-400">
              التعقيب الرقابي المنهجي (معايير CFE):
            </div>
            <p className="text-foreground/90 leading-relaxed">
              أكبر هدية تقدمها للمحتال هي أن 'تواجهه مبكراً' قبل أن تضع يدك على الأدلة الرقمية غير القابلة للحذف!
              بمجرد أن يشعر بالشك، سيقوم بحذف رسائل البريد، والتخلص من الهاتف، والتواصل مع المورد لضبط الروايات.
              المراجع المحترف يتحفظ على الخوادم وقواعد البيانات، ويقارن الأرقام والحسابات، وحينما تصبح الأدلة قاطعة، يتم إشعار القيادة لاتخاذ الإجراء النظامي المناسب.
            </p>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE FRAUD LAB (Workbench: Triangle & Conflict Radar) */}
      {/* ========================================================================= */}
      <div id="interactive-fraud-lab" className="rounded-2xl border border-red-500/30 bg-card p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/70">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-600 flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-black text-foreground">
                المختبر التفاعلي الحي لتحليل مثلث الاحتيال ورادار تضارب المصالح
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              أدوات تشخيصية تطبيقية: محاكي أضلاع مثلث الاحتيال الثلاثة، ورادار كشف الحسابات المشتركة وتضارب المصالح.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-muted/60 rounded-xl border border-border/80">
            <button
              onClick={() => setLabMode("triangle")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "triangle" ? "bg-red-600 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Flame className="w-3.5 h-3.5" />
              محاكي مثلث الاحتيال
            </button>
            <button
              onClick={() => setLabMode("conflict_radar")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "conflict_radar" ? "bg-red-600 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Users className="w-3.5 h-3.5" />
              رادار تضارب المصالح
            </button>
            <button
              onClick={() => setLabMode("forensics")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "forensics" ? "bg-red-600 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              مختبر التحقيق الجنائي الرقمي
              <Badge variant="outline" className="text-[10px] bg-red-500/20 text-white border-none font-mono">تفاعلي</Badge>
            </button>
          </div>
        </div>

        {/* MODE 1: FRAUD TRIANGLE SIMULATOR */}
        {labMode === "triangle" && (
          <div className="space-y-6 animate-in fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Slider 1: Pressure */}
              <div className="rounded-xl border border-border/80 bg-background/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-600" />
                    الضغط / الحافز (Pressure)
                  </span>
                  <span className="text-red-600 font-mono text-sm">{pressureScore}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={pressureScore}
                  onChange={(e) => setPressureScore(parseInt(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  ديون شخصية، أهداف موازنة غير واقعية، مكافآت مرتبطة بمؤشرات صعبة، أو أزمات معيشية طارئة.
                </p>
              </div>

              {/* Slider 2: Opportunity */}
              <div className="rounded-xl border border-border/80 bg-background/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-red-600" />
                    الفرصة المتاحة (Opportunity)
                  </span>
                  <span className="text-red-600 font-mono text-sm">{opportunityScore}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={opportunityScore}
                  onChange={(e) => setOpportunityScore(parseInt(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  ضعف الرقابة، غياب الفصل بين المهام (SOD)، عدم مراجعة السجلات، وثقة مطلقة بدون تدقيق.
                </p>
              </div>

              {/* Slider 3: Rationalization */}
              <div className="rounded-xl border border-border/80 bg-background/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-indigo-600" />
                    التبرير الأخلاقي (Rationalization)
                  </span>
                  <span className="text-red-600 font-mono text-sm">{rationalizationScore}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={rationalizationScore}
                  onChange={(e) => setRationalizationScore(parseInt(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  الحيل النفسية: 'أنا أستحق راتباً أعلى'، 'الشركة غنية ولن تتأثر'، 'سأعيد المال بعد فترة'.
                </p>
              </div>
            </div>

            {/* Composite Risk Gauge Output */}
            <div className={cn("p-5 rounded-2xl border transition-all space-y-3", fraudRiskTier.color)}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <span className="text-base font-black">مؤشر قابلية بيئة العمل للاحتيال: {fraudRiskTier.label}</span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    النتيجة التراكمية لمثلث الاحتيال: <strong>{fraudRiskIndex} من 100</strong>
                  </p>
                </div>
                <div className="w-full md:w-48 bg-background/40 h-4 rounded-full overflow-hidden border border-current/20">
                  <div
                    style={{ width: `${fraudRiskIndex}%` }}
                    className={cn(
                      "h-full transition-all duration-300",
                      fraudRiskIndex >= 70 ? "bg-red-600" : fraudRiskIndex >= 40 ? "bg-amber-500" : "bg-emerald-500"
                    )}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-current/20 text-xs leading-relaxed">
                <strong>التوجيه الرقابي الموصى به: </strong> {fraudRiskTier.action}
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: CONFLICT OF INTEREST RADAR */}
        {labMode === "conflict_radar" && (
          <div className="space-y-4 animate-in fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-foreground">
                المطابقة الرقمية بين سجلات الموظفين وسجلات الموردين (Cross-Matching Engine):
              </span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={conflictSearchFilter === "all" ? "default" : "outline"}
                  onClick={() => setConflictSearchFilter("all")}
                  className="text-xs"
                >
                  كافة السجلات (4)
                </Button>
                <Button
                  size="sm"
                  variant={conflictSearchFilter === "flagged_matches" ? "default" : "outline"}
                  onClick={() => setConflictSearchFilter("flagged_matches")}
                  className="text-xs text-red-600 dark:text-red-400"
                >
                  <AlertTriangle className="w-3.5 h-3.5 ml-1" />
                  حالات الاشتباه وتضارب المصالح (3)
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-border/80 overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-muted/70 text-foreground font-bold border-b border-border/80">
                  <tr>
                    <th className="p-3">رقم المورد</th>
                    <th className="p-3">اسم المورد</th>
                    <th className="p-3">رقم السجل التجاري</th>
                    <th className="p-3">الحساب البنكي (IBAN)</th>
                    <th className="p-3">نتيجة مطابقة بيانات الموظفين</th>
                    <th className="p-3 text-center">حالة الرادار</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredConflicts.map((rec) => (
                    <tr
                      key={rec.id}
                      className={cn(
                        "hover:bg-muted/30 transition-colors",
                        rec.severity === "critical" && "bg-red-500/10",
                        rec.severity === "high" && "bg-amber-500/10"
                      )}
                    >
                      <td className="p-3 font-mono font-bold text-foreground">{rec.id}</td>
                      <td className="p-3 font-semibold text-foreground">{rec.vendorName}</td>
                      <td className="p-3 font-mono text-muted-foreground">{rec.regNum}</td>
                      <td className="p-3 font-mono text-xs">{rec.iban}</td>
                      <td className="p-3 text-foreground/90 font-medium">{rec.matchTarget}</td>
                      <td className="p-3 text-center">
                        {rec.severity === "critical" ? (
                          <Badge variant="destructive" className="text-[11px] font-bold">
                            ⛔ تضارب مصالح قطعي (IBAN)
                          </Badge>
                        ) : rec.severity === "high" ? (
                          <Badge variant="outline" className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[11px] font-bold">
                            ⚠️ شبهة صلة قرابة / عنوان
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[11px]">
                            ✓ معتمد وسليم
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-xs leading-relaxed space-y-1">
              <span className="font-bold text-red-600 dark:text-red-400 block">التشخيص الرقابي المتقدم:</span>
              <p className="text-foreground/90">
                أظهر فحص البيانات المتقاطع أن "شركة الروافد" تستخدم نفس رقم الحساب البنكي (IBAN) الشخصي لمدير المشتريات بالشركة! 
                هذه واقعة تضارب مصالح واختلاس مكتملة الأركان تستوجب التحفظ الفوري على أوراق المناقصات وتجميد التحويلات وإشعار الشؤون القانونية.
              </p>
            </div>
          </div>
        )}

        {/* MODE 3: FRAUD FORENSICS CASE LAB (Transferred from Stage 18) */}
        {labMode === "forensics" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <FraudForensicsCaseLab />
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 4. THE 9 CORE FOUNDATIONAL TOPICS (الموضوعات الأساسية التسعة) */}
      {/* ========================================================================= */}
      <div id="stage9-topics-navigation" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="bg-red-500/20 text-red-600 border-red-500/30 font-bold text-xs">
                المحاور التسعة الحتمية
              </Badge>
              <h2 className="text-xl md:text-2xl font-black text-foreground">
                الموضوعات الأساسية: مؤشرات الاحتيال والاستجابة المهنية
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              منهجية علمية وعملية متكاملة وفق معايير جمعية فاحصي الاحتيال (ACFE) لتسليح المراجع الداخلي بالوعي الجنائي والمهني الرصين.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <Button
              variant={activeTopicTab === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("all")}
              className="text-xs font-bold"
            >
              جميع الموضوعات (9)
            </Button>
            <Button
              variant={activeTopicTab === "types_flags" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("types_flags")}
              className="text-xs"
            >
              الأنواع والمؤشرات (1-3)
            </Button>
            <Button
              variant={activeTopicTab === "triangle_conflicts" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("triangle_conflicts")}
              className="text-xs"
            >
              المثلث وتضارب المصالح (4-6)
            </Button>
            <Button
              variant={activeTopicTab === "response_legal" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("response_legal")}
              className="text-xs"
            >
              الاستجابة والتوثيق والمسؤولية (7-9)
            </Button>
          </div>
        </div>

        {/* The 9 Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreTopics
            .filter(t => {
              if (activeTopicTab === "types_flags") return t.number <= 3;
              if (activeTopicTab === "triangle_conflicts") return t.number >= 4 && t.number <= 6;
              if (activeTopicTab === "response_legal") return t.number >= 7;
              return true;
            })
            .map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.id}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm hover:border-red-500/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center font-black shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="border-red-500/30 text-red-600 text-[11px] font-semibold">
                        المحور {topic.number}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-foreground">{topic.title}</h3>
                      <span className="text-[11px] text-muted-foreground block font-mono mt-0.5">{topic.englishTitle}</span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {topic.summary}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-border/60">
                      <span className="text-[11px] font-bold text-foreground block">الأبعاد والمنهجية الفنية:</span>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        {topic.methodology.map((m, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-red-600 font-bold shrink-0">•</span>
                            <span className="leading-relaxed">{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-muted bg-muted/30 p-3 text-xs space-y-1">
                      <span className="font-bold text-foreground flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-red-600" />
                        حالة تطبيقية واقعية:
                      </span>
                      <p className="text-muted-foreground leading-relaxed">{topic.practicalExample}</p>
                    </div>

                    <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-xs space-y-1">
                      <span className="font-bold text-red-600 dark:text-red-400 flex items-center gap-1">
                        إضاءة مهنية تطبيقية:
                      </span>
                      <p className="text-foreground/90 italic leading-relaxed">{topic.expertAdvice}</p>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 6. REAL-WORLD CASE STUDY (دراسة الحالة العملية الشاملة) */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 md:p-8 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-red-600" />
          <h2 className="text-xl font-black text-foreground">
            دراسة حالة تطبيقية: كشف تواطؤ اختلاس عبر عقود مقاولات باطن وهمية بقيمة 3.4 مليون ريال
          </h2>
          <Badge className="mr-auto bg-red-500/20 text-red-600 border-red-500/30 text-xs">
            واقعة من واقع سجلات التحقيق
          </Badge>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          في إحدى كبرى شركات التطوير العقاري، لاحظ فريق المراجعة صدور 16 دفعة صرف لمؤسسة مقاولات باطن حديثة التأسيس خلال 5 أشهر بمبالغ إجمالية بلغت 3.4 مليون ريال، بموجب شهادات إنجاز أعمال صادرة ومعتمدة من مدير المشروع.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-amber-600" />
              1. رصد مؤشرات الشبهة (Red Flags):
            </span>
            <p className="text-muted-foreground leading-relaxed">
              المؤسسة تأسست قبل شهر واحد فقط من أول دفعة، وعنوانها شقة سكنية، وجميع فواتيرها بتسلسل رقمي مستمر، ومدير المشروع يرفض فحص المراجع الميداني للموقع بحجة 'دواعي السلامة الصارمة'.
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <FileSearch className="w-4 h-4 text-red-600" />
              2. المعاينة الميدانية ومطابقة البيانات:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              أجرى الفريق معاينة ميدانية فجائية برفقة مهندس استشاري مستقل، وتبيّن أن الأعمال المزعومة لم تنفذ إطلاقاً! كما أظهرت مطابقة السجلات التجارية أن المؤسسة مملوكة لشقيق زوجة مدير المشروع.
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-emerald-600" />
              3. الاستجابة وسلسلة التحريز:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              تم تحريز أصول المعاملات في خزانة مقفلة وتوثيق سلسلة الحيازة، وإخطار CAE ولجنة المراجعة بمذكرة سرية، مما أدى لإيقاف صرف 1.2 مليون ريال متبقية وإحالة المتورطين للنيابة العامة لاسترداد الأموال.
            </p>
          </div>
        </div>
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

      {/* المحتوى المتوسع للمستوى المتقدم */}
      {isAdvancedExpanded && (
        <div className="p-6 sm:p-8 rounded-3xl border border-red-500/30 bg-card space-y-6 animate-in fade-in duration-300 shadow-sm">
          <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
              <span className="text-xs sm:text-sm font-black text-foreground">
                المحاسبة الجنائية المتقدمة، الفحص الرقمي، وسيكولوجية المقابلات التحقيقية ⚡
              </span>
            </div>
            <Button
              type="button"
              onClick={handleCloseAdvanced}
              size="sm"
              className="bg-card text-red-600 border border-red-500/30 hover:bg-red-500/10 font-bold text-xs rounded-xl px-4 h-8 gap-2 shadow-2xs cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>طي المحتوى المتقدم</span>
            </Button>
          </div>

          {isAdvancedExpanded && (
          <div className="mt-8 pt-8 border-t border-red-500/30 space-y-8 animate-in fade-in duration-300">
            {/* Advanced Sub-Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-border/80">
              {[
                { id: "all", label: "كافة المسارات المتقدمة (4)" },
                { id: "forensic_accounting", label: "المحاسبة الجنائية وتتبع الأموال" },
                { id: "digital_forensics", label: "الفحص الرقمي والتحريز الإلكتروني" },
                { id: "interview_psych", label: "سيكولوجية الاستجواب وكشف الخداع" },
                { id: "asset_recovery", label: "استرداد الأصول والأوامر القضائية" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveAdvancedTab(tab.id)}
                  className={cn(
                    "px-4 py-2 text-xs md:text-sm font-bold rounded-t-xl transition-all border-b-2 whitespace-nowrap",
                    activeAdvancedTab === tab.id
                      ? "border-red-600 text-red-600 dark:text-red-400 bg-red-500/10"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* MODULE 1: FORENSIC ACCOUNTING & MONEY TRACING */}
            {(activeAdvancedTab === "all" || activeAdvancedTab === "forensic_accounting") && (
              <div className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center font-bold">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">
                      المسار 1: تقنيات المحاسبة الجنائية وتتبع الأموال المخفية (Tracing Illicit Money)
                    </h4>
                    <span className="text-xs text-muted-foreground font-mono">
                      Net Worth Method & Source and Application of Funds
                    </span>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-foreground/90 leading-relaxed">
                  عندما يرفض المشتبه به الإفصاح عن مصدر أمواله أو يستخدم شركات وهمية وحسابات عائلية لإخفاء الرشاوى والعمولات، يعتمد المحققون الجنائيون على طريقتين رياضيتين معتمدتين قضائياً لإثبات الدخل غير المشروع (Illicit Income):
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-muted bg-muted/40 space-y-2">
                    <span className="font-bold text-foreground block">1. طريقة صافي الثروة الجنائية (Net Worth Method):</span>
                    <div className="font-mono text-red-600 dark:text-red-400 text-xs bg-background p-2.5 rounded-lg border border-border/80">
                      الدخل غير المبرر = (صافي ثروة نهاية العام - صافي ثروة بداية العام) + مصاريف المعيشة - الدخل المشروع المعتمد
                    </div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      إذا زادت أصول المشتبه به بـ 3 ملايين ريال، ومصاريف معيشته 500 ألف، وراتبه المشروع 600 ألف ريال؛ فإن الفرق البالغ 2.9 مليون ريال يعتبر قانونياً دخلاً غير مبرر يقع عليه عبء إثبات مشروعيته.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-muted bg-muted/40 space-y-2">
                    <span className="font-bold text-foreground block">2. فحص الشركات الصورية والملاذات الضريبية (Shell Companies):</span>
                    <div className="font-mono text-red-600 dark:text-red-400 text-xs bg-background p-2.5 rounded-lg border border-border/80">
                      المؤشرات: عنوان صندوق بريد مشترك • عدم وجود موظفين فعليين • تحويلات سريعة فور الإيداع (Pass-Through)
                    </div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      تتبع الحسابات الوسيطة (Pass-through Accounts) يثبت أن الشركة الموردة لا تمارس أي نشاط صناعي وإنما تعمل كقناة لغسل الأموال وتحويل العمولات لحساب المشتبه به.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* MODULE 2: DIGITAL FORENSICS */}
            {(activeAdvancedTab === "all" || activeAdvancedTab === "digital_forensics") && (
              <div className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center font-bold">
                    <Fingerprint className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">
                      المسار 2: الفحص الجنائي الرقمي وتحليل السجلات الوصفية للوثائق (Digital Forensics & Metadata)
                    </h4>
                    <span className="text-xs text-muted-foreground font-mono">
                      Bit-Stream Imaging, SHA-256 Hashes & Document MAC Timestamps
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-border/80 bg-background/50 space-y-1.5">
                    <Badge variant="outline" className="text-[10px]">التحريز الرقمي</Badge>
                    <div className="font-bold text-foreground">الاستنساخ الجنائي (Bit-Stream)</div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      حظر تشغيل أو فحص حاسوب المشتبه به مباشرة؛ بل يُؤخذ استنساخ قطاعي كامل (Bit-by-Bit Image) مع تشغيل مانع الكتابة (Write Blocker) لضمان عدم تغيير ثانية واحدة في التواريخ.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/5 space-y-1.5">
                    <Badge className="bg-red-600 text-white text-[10px]">البصمة المشفرة</Badge>
                    <div className="font-bold text-red-700 dark:text-red-400">قيمة التجزئة (SHA-256 Hash)</div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      بصمة رياضية فريدة تُحسب للملف؛ إذا تم تعديل نقطة واحدة أو حرف في الفاتورة يتغير رقم الـ Hash بالكامل، مما يثبت أمام القضاء أصالة الملف وعدم العبث به.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/80 bg-background/50 space-y-1.5">
                    <Badge variant="outline" className="text-[10px]">فحص التزوير</Badge>
                    <div className="font-bold text-foreground">تحليل البيانات الوصفية (Metadata)</div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      فحص تواريخ إنشاء وتعديل ملفات PDF (تواريخ MAC)؛ أظهر فحص فاتورة مؤرخة في 2021 أن تاريخ إنشائها الفعلي ببيانات الـ Metadata هو 2024 بواسطة موظف المشتريات!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* MODULE 3: INTERVIEW PSYCHOLOGY */}
            {(activeAdvancedTab === "all" || activeAdvancedTab === "interview_psych") && (
              <div className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center font-bold">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">
                      المسار 3: سيكولوجية المقابلات التحقيقية وتقنيات الاستجواب وكشف الخداع
                    </h4>
                    <span className="text-xs text-muted-foreground font-mono">
                      PEACE Model, Cognitive Load & Behavioral Deception Clues
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl border border-muted bg-muted/30 space-y-2">
                    <span className="font-bold text-foreground block">نموذج PEACE للمقابلات التحقيقية المؤسسية:</span>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• <strong>P - الإعداد والتخطيط (Preparation):</strong> حصر الأدلة الثبوتية وصياغة الأسئلة المحورية.</li>
                      <li>• <strong>E - التفاعل والتوضيح (Engage & Explain):</strong> كسر الحاجز وتحديد سبب الجلسة دون عدائية.</li>
                      <li>• <strong>A - الرواية والاستيضاح (Account & Clarify):</strong> ترك المستجوب يسرد قصته بحرية لرصد التناقضات.</li>
                      <li>• <strong>C - الإغلاق والتلخيص (Closure):</strong> تثبيت الوقائع المتفق عليها في محضر رسمي.</li>
                      <li>• <strong>E - التقييم المستقل (Evaluation):</strong> مطابقة أقوال المستجوب مع الأدلة الرقمية.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl border border-muted bg-muted/30 space-y-2">
                    <span className="font-bold text-foreground block">مؤشرات الخداع وزيادة الحمل المعرفي (Cognitive Load):</span>
                    <p className="text-muted-foreground leading-relaxed">
                      الكاذب يستهلك طاقة ذهنية مضاعفة لاختلاق الرواية وتذكر تفاصيلها؛ يظهر الخداع في: الإفراط في التفاصيل الهامشية غير المطلوبة، تكرار السؤال لكسب الوقت، تجنب استخدام الضمائر الشخصية ('أنا')، وتناقض التعبيرات الحركية مع الكلام المنطوق.
                    </p>
                    <div className="pt-2 border-t border-border/60 text-[11px] text-red-600 dark:text-red-400 font-semibold">
                      تنبيه نظامي: لا يجوز ممارسة أي إكراه أو تهديد أو وعود بالعفو، لضمان صحة وقبول الاعتراف أمام المحكمة.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MODULE 4: ASSET RECOVERY & LEGAL REMEDIES */}
            {(activeAdvancedTab === "all" || activeAdvancedTab === "asset_recovery") && (
              <div className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center font-bold">
                    <Gavel className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">
                      المسار 4: استراتيجيات استرداد الأصول المسروقة والأوامر القضائية العاجلة
                    </h4>
                    <span className="text-xs text-muted-foreground font-mono">
                      Asset Tracing, Freezing Orders & Fidelity Insurance Claims
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-border/80 bg-background/50 space-y-1.5">
                    <Badge variant="outline" className="text-[10px]">الحجز التحفظي</Badge>
                    <div className="font-bold text-foreground">أوامر التجميد القضائية العاجلة</div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      طلب أمر حجز تحفظي فوري ومستعجل من قاضي التنفيذ على الحسابات المصرفية والعقارات للمشتبه بهم لمنع تهريب أو تسييل الأصول أثناء سير الدعوى.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border/80 bg-background/50 space-y-1.5">
                    <Badge variant="outline" className="text-[10px]">الغطاء التأميني</Badge>
                    <div className="font-bold text-foreground">مطالبات تأمين خيانة الأمانة</div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      تفعيل وثيقة التأمين ضد خيانة الأمانة والاحتيال (Fidelity Guarantee Policy)؛ يتطلب تقديم تقرير فحص جنائي معتمد يثبت وقوع الاختلاس خلال مدة التغطية.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/5 space-y-1.5">
                    <Badge className="bg-red-600 text-white text-[10px]">مكافحة الفساد</Badge>
                    <div className="font-bold text-red-700 dark:text-red-400">التنسيق مع جهات الرقابة ومكافحة الفساد</div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      إحالة الوقائع التي تنطوي على رشوة أو استغلال نفوذ أو إضرار بالمال العام للجهات الوطنية المختصة (مثل هيئة الرقابة ومكافحة الفساد 'نزاهة') عبر القنوات الرسمية.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Close / Return to Basic Path Button */}
            <div className="pt-4 flex justify-end">
              <Button
                variant="outline"
                onClick={handleCloseAdvanced}
                className="text-xs border-red-400 text-red-700 dark:text-red-300 hover:bg-red-500/10"
              >
                العودة للمسار الأساسي للمرحلة 9
              </Button>
            </div>
          </div>
        )}
        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={9}
          stageTitle="المرحلة 9: مؤشرات الاحتيال والاستجابة المهنية"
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

      {/* ========================================================================= */}
    </div>
  );
}
