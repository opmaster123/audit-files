// src/components/internal-audit/Stage8DataAnalyticsView.tsx
// Redesigned Stage 8: "تحليل البيانات والمؤشرات"
// (Financial & Operational Data Analysis, Anomaly Detection, KPIs/KRIs, Continuous Auditing & AI)
// Authored by a 30-year veteran Internal Audit Leader for the next generation of digital auditors.
// Fully encompasses all 9 foundational topics + an expandable Advanced Level switch (مفتاح المستوى المتقدم).
// Features interactive Anomaly & Benford's Law Lab, KRI Threshold Simulator, SQL/Python script packs, case study, and quiz.

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  TrendingUp,
  Database,
  Filter,
  BrainCircuit,
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  FileSpreadsheet,
  Cpu,
  Code2,
  Terminal,
  Sliders,
  FileSearch,
  Search,
  Zap,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  BookOpen,
  Target,
  ArrowRight,
  Calculator,
  Download,
  HelpCircle,
  PieChart,
  FileText,
  Clock,
  Layers,
  Building2,
  Scale,
  Maximize2,
  FileCheck,
  Flame,
  Binary,
  Lightbulb, Compass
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

interface Stage8DataAnalyticsViewProps {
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

export default function Stage8DataAnalyticsView({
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
}: Stage8DataAnalyticsViewProps) {
  // Micro-Challenge State (Suspicious split invoices & Benford anomaly scenario)
  const [selectedChallengeAnswer, setSelectedChallengeAnswer] = useState<number | null>(null);
  const [hasSubmittedChallenge, setHasSubmittedChallenge] = useState<boolean>(false);


  // Active topic filter tab in the 9 foundational topics
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");

  // Progressive Disclosure: "مفتاح المستوى المتقدم" (Advanced Level Switch)
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState<boolean>(false);
  const [isQuizExpanded, setIsQuizExpanded] = useState<boolean>(false);
  const [activeAdvancedTab, setActiveAdvancedTab] = useState<string>("all");

  // Interactive Lab State:
  const [labMode, setLabMode] = useState<"benford" | "duplicate_split" | "kri_simulator">("benford");

  // 1. Benford's Law Simulator State
  const [benfordDataset, setBenfordDataset] = useState<"normal_invoices" | "manipulated_travel" | "petty_cash">("manipulated_travel");

  // 2. Duplicate / Split PO Scanner Filter
  const [transactionFilter, setTransactionFilter] = useState<"all" | "flagged_split" | "flagged_duplicate">("all");

  // 3. KRI Threshold Simulator Sliders
  const [kriWeekendEntries, setKriWeekendEntries] = useState<number>(6.8); // Percentage
  const [kriPettyCashDays, setKriPettyCashDays] = useState<number>(45); // Days
  const [kriNoPoMatch, setKriNoPoMatch] = useState<number>(12); // Percentage

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Close advanced view and return to simplified stage
  const handleCloseAdvanced = () => {
    setIsAdvancedExpanded(false);
    const el = document.getElementById("stage8-topics-navigation");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.info("تمت العودة للمسار التدريبي الأساسي لتحليل البيانات والمؤشرات ✓");
  };

  // Benford distributions
  const benfordTheoretical = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
  const benfordDatasets = {
    normal_invoices: {
      name: "فواتير التوريد الطبيعية (12,500 فاتورة معتمدة)",
      data: [30.4, 17.2, 12.8, 9.5, 7.8, 6.9, 5.7, 5.0, 4.7],
      isAnomalous: false,
      chiSquareP: 0.88,
      conclusion: "البيانات متطابقة مع التوزيع الطبيعي لقانون بنفورد (P-value > 0.05). لا توجد مؤشرات تلاعب بالأرقام الأولى."
    },
    manipulated_travel: {
      name: "مطالبات مصروفات السفر والضيافة (شبهة احتيال متكرر)",
      data: [14.2, 11.5, 9.1, 8.4, 12.2, 10.1, 22.8, 7.2, 4.5], // Spike at digit 7 (e.g. 780 SAR claims under 800 SAR ceiling)
      isAnomalous: true,
      chiSquareP: 0.001,
      conclusion: "شذوذ إحصائي حاد عند الرقم 7 (22.8% مقارنة بالطبيعي 5.8%). هناك تركيز غير طبيعي للمطالبات عند 750-790 ريال لتفادي سقف التدقيق الإلزامي عند 800 ريال!"
    },
    petty_cash: {
      name: "سندات صرف العهد النقدية (تجزئة المبالغ دون السقف)",
      data: [18.0, 13.0, 10.0, 8.0, 24.5, 9.5, 7.0, 6.0, 4.0], // Spike at digit 5 (e.g. 4,950 SAR under 5,000 SAR)
      isAnomalous: true,
      chiSquareP: 0.003,
      conclusion: "شذوذ إحصائي ملحوظ عند الأرقام 4 و 5. يُظهر فحص البيانات تجزئة متعمدة لسندات الصرف بمبالغ 4,800 - 4,990 ريال للتهرب من اشتراط اعتماد المدير المالي عند 5,000 ريال."
    }
  };

  // Transactions for Duplicate / Split PO Simulator
  const sampleTransactions = [
    { id: "TX-1001", vendor: "شركة الأفق التقنية", amount: 49500, date: "2024-03-10", desc: "توريد شاشات تفاعلية - الدفعة الأولى", splitFlag: true, dupFlag: false },
    { id: "TX-1002", vendor: "شركة الأفق التقنية", amount: 49200, date: "2024-03-11", desc: "توريد كابلات وملحقات شاشات - الدفعة الثانية", splitFlag: true, dupFlag: false },
    { id: "TX-1003", vendor: "مؤسسة الرواد للقرطاسية", amount: 15400, date: "2024-03-12", desc: "أدوات مكتبية ومطبوعات للفرع الرئيسي", splitFlag: false, dupFlag: false },
    { id: "TX-1004", vendor: "شركة الصيانة المتقدمة", amount: 32000, date: "2024-03-14", desc: "صيانة دورية لأنظمة التكييف المركزي - فاتورة 8821", splitFlag: false, dupFlag: true },
    { id: "TX-1005", vendor: "شركة الصيانة المتقدمة", amount: 32000, date: "2024-03-16", desc: "صيانة دورية لأنظمة التكييف المركزي - فاتورة 8821 (مطابقة مكررة)", splitFlag: false, dupFlag: true },
    { id: "TX-1006", vendor: "شركة الأفق التقنية", amount: 48900, date: "2024-03-16", desc: "أعمال تركيب وبرمجة الشاشات - الدفعة الثالثة", splitFlag: true, dupFlag: false },
    { id: "TX-1007", vendor: "مكتب الخليج للاستشارات", amount: 85000, date: "2024-03-18", desc: "استشارة قانونية ربع سنوية (معتمدة من مجلس الإدارة)", splitFlag: false, dupFlag: false },
    { id: "TX-1008", vendor: "مؤسسة النور للنقليات", amount: 9800, date: "2024-03-20", desc: "شحن وتوصيل قطع غيار لمستودع جدة", splitFlag: false, dupFlag: false }
  ];

  const filteredTransactions = useMemo(() => {
    if (transactionFilter === "flagged_split") {
      return sampleTransactions.filter(t => t.splitFlag);
    }
    if (transactionFilter === "flagged_duplicate") {
      return sampleTransactions.filter(t => t.dupFlag);
    }
    return sampleTransactions;
  }, [transactionFilter]);

  // Composite Risk Score for KRI Simulator
  const compositeRiskScore = useMemo(() => {
    // Weekend entries: normal < 2%, medium 2-5%, high > 5%
    const weekendScore = Math.min(kriWeekendEntries * 5, 35);
    // Petty cash days: normal < 15, medium 15-30, high > 30
    const pettyCashScore = Math.min((kriPettyCashDays / 60) * 35, 35);
    // No PO match: normal < 3%, medium 3-8%, high > 8%
    const noPoScore = Math.min((kriNoPoMatch / 15) * 30, 30);

    return Math.round(weekendScore + pettyCashScore + noPoScore);
  }, [kriWeekendEntries, kriPettyCashDays, kriNoPoMatch]);

  const riskTier = useMemo(() => {
    if (compositeRiskScore >= 65) return { label: "مخاطر حرجة (منطقة حمراء)", color: "text-red-600 bg-red-50 border-red-300 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800", action: "تفعيل فحص تدقيق فوري، إيقاف صرف العهد المعلقة، ومراجعة سجلات دخول مدخلي القيود بالـ ERP." };
    if (compositeRiskScore >= 35) return { label: "مخاطر متوسطة (منطقة صفراء - إنذار مبكر)", color: "text-amber-600 bg-amber-50 border-amber-300 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800", action: "إرسال استفسار آلي لمديري الإدارات المعنية وطلب إرفاق مسوغات استثنائية للقيود المتأخرة." };
    return { label: "مخاطر مقبولة (منطقة خضراء)", color: "text-emerald-600 bg-emerald-50 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800", action: "العمليات ضمن نطاق التحمل الطبيعي (Tolerance Zone). استمرار الرقابة الآلية المجدولة." };
  }, [compositeRiskScore]);

  // 9 Core Foundational Topics Data
  const coreTopics = [
    {
      id: "topic-1-financial-operational",
      number: 1,
      title: "تحليل البيانات المالية والتشغيلية | Financial & Operational Data Analytics",
      englishTitle: "Financial & Operational Data Analysis",
      icon: Scale,
      badge: "التحليل المالي والتشغيلي المتقاطع",
      summary: "الربط بين الأرقام المحاسبية الصامتة والواقع الميداني الفعلي للعمليات لاكتشاف التناقضات غير المرئية.",
      methodology: [
        "التحليل المالي: فحص سلامة الحسابات، تسويات البنوك، مخصصات الديون، هوامش الربحية، وتدفقات النقد التراكمية.",
        "التحليل التشغيلي: تتبع مؤشرات حركة المستودعات، زمن الاستجابة للعملاء، استهلاك الوقود للأسطول، وساعات التشغيل للآلات.",
        "التحليل المتقاطع (Cross-Dimensional Matching): مطابقة البيانات المالية مع البيانات التشغيلية غير المالية (مثل: مقارنة إيرادات النقل مع استهلاك الديزل الفعلي بالكيلومتر)."
      ],
      practicalExample: "في مراجعة شركة تأجير سيارات، أظهر التحليل المالي زيادة إيرادات فرع بنسبة 35%، لكن التحليل التشغيلي كشف أن حركة خروج السيارات من بوابات الفرع المسجلة في نظام الحساسات انخفضت 20%! قاد هذا التناقض إلى كشف عقود تأجير صورية لتسجيل إيرادات وهمية قبل نهاية الربع.",
      commonPitfall: "فحص الأرقام المحاسبية بمعزل عن مؤشرات التشغيل؛ فالقيد المحاسبي قد يبدو متوازناً ومستوفياً للتواقيع بينما العملية وهمية بالكامل في أرض الواقع.",
      expertAdvice: "الأرقام المالية تحكي ما تدّعي الإدارة حدوثه، والبيانات التشغيلية تكشف ما حدث بالفعل على الأرض. دائماً اربط الريال بالمتر أو اللتر أو الكيلوجرام."
    },
    {
      id: "topic-2-data-cleaning",
      number: 2,
      title: "استخراج البيانات وتنظيفها وإعدادها | Data Extraction, Cleansing & ETL",
      englishTitle: "Data Extraction & Cleansing (ETL for Audit)",
      icon: Database,
      badge: "جودة ونظافة البيانات الرقابية",
      summary: "إتقان دورة حياة استخراج البيانات من قواعد ERP وتنظيف الشوائب ومعالجة الفراغات والازدواجية.",
      methodology: [
        "الاستخراج (Extract): سحب الجداول الصامتة (Raw Tables) من Oracle أو SAP عبر SQL أو ODBC بدلاً من التقارير المجمعة مسبقاً (Aggregated Reports).",
        "التحويل والتنظيف (Transform & Scrub): إزالة المسافات الزائدة (TRIM)، توحيد صيغ التواريخ (YYYY-MM-DD)، وتنسيق أرقام الهويات والسجلات الضريبية.",
        "معالجة القيم المفقودة (Nulls/Missing Data): تصنيف الفراغات هل هي نتيجة خطأ إدخال أم تعمد إخفاء هوية المستخدم (User ID) في القيود الحساسة."
      ],
      practicalExample: "استخرج فريق المراجعة 85,000 عملية صرف للموردين. أظهر التنظيف وجود مورد مسجل بثلاث صيغ مختلفة: 'شركة الأمل'، 'شركة الامل لتقنية المعلومات'، و'Al Amal Co.' بنفس السجل الضريبي. مكّن توحيد الاسم من اكتشاف أن حجم التعامل مع هذا المورد تجاوز حد المناقصة الإلزامية.",
      commonPitfall: "الشروع في تطبيق المعادلات والتحليلات فور استلام الملف قبل التأكد من خلوه من الفراغات والمسافات الخفية وتطابق إجمالي الجدول المستخرج مع ميزان المراجعة (Completeness & Reconciliation).",
      expertAdvice: "قاعدة Garbage In, Garbage Out تنطبق بحذافيرها على المراجعة. لا تبدأ فحصك قبل مطابقة إجمالي ملف البيانات المنظف مع القوائم المالية المعتمدة بنسبة 100%."
    },
    {
      id: "topic-3-excel-analytical-tools",
      number: 3,
      title: "استخدام Excel وأدوات التحليل المتقدمة | Excel, SQL & Analytics Tools in Audit",
      englishTitle: "Excel Power Tools & Audit Software",
      icon: FileSpreadsheet,
      badge: "Power Query • Pivot • DAX • Power BI",
      summary: "تسخير القدرات الجبارة لأدوات التحليل اليومية لتحويل المراجع من مستهلك يدوي إلى محلل بيانات محترف.",
      methodology: [
        "إكسيل المتقدم للمراجعين: إتقان الدوال الحتمية XLOOKUP, INDEX/MATCH, SUMIFS, UNIQUE, FILTER, ومصفوفات الجداول المحورية الديناميكية.",
        "أداة Power Query الرقابية: بناء تدفق تحويل وتطهير آلي يتكرر شهرياً بضغطة زر (Refresh) دون الحاجة لإعادة كتابة المعادلات.",
        "أدوات المراجعة المتخصصة (CAATs): استخدام IDEA و ACL و Alteryx لتشغيل اختبارات المطابقة الشاملة وفحص التكرار غير المتطابق تماماً (Fuzzy Matching)."
      ],
      practicalExample: "بنى المراجع نموذجاً في Power Query يسحب يومياً ملف مبيعات الفروع ويطابقه تلقائياً مع الإيداعات البنكية الفعلية ويسلط الضوء فوراً باللون الأحمر على أي تأخير في الإيداع يتجاوز 24 ساعة، مما وفر 15 ساعة فحص أسبوعياً.",
      commonPitfall: "الاعتماد على النسخ واللصق اليدوي كل شهر؛ فالأخطاء اليدوية في إكسيل كانت سبباً في فضائح مالية كبرى عالمياً.",
      expertAdvice: "إذا كررت خطوة يدوية مرتين في إكسيل، فتوقف فوراً وأتمتها في Power Query. وقت المراجع أثمن من أن يضيع في نسخ الأعمدة وتنسيق التواريخ."
    },
    {
      id: "topic-4-trend-variance",
      number: 4,
      title: "تحليل الاتجاهات والانحرافات الإحصائية | Trend & Variance Anomaly Analysis",
      englishTitle: "Trend & Variance Analysis",
      icon: TrendingUp,
      badge: "التحليل الأفقي والرأسي والانحرافات",
      summary: "قراءة لغة المسار الزمني والنسب الهيكلية لاكتشاف القفزات غير المبررة والانحرافات الصامتة.",
      methodology: [
        "التحليل الأفقي (Horizontal Trend Analysis): قياس نسبة التغير لبنود المصروفات والإيرادات عبر 12 إلى 36 شهراً واكتشاف التغيرات الشاذة مقارنة بالسنة الأساس.",
        "التحليل الرأسي (Vertical / Common-Size Analysis): تنسيب كافة بنود قائمة الدخل كنسبة مئوية من المبيعات، ومقارنة تكلفة النشاط بنظيراتها في القطاع.",
        "تحليل انحرافات الموازنة (Budget Variance Analysis): تفكيك الانحراف إلى انحراف حجم (Volume) وانحراف سعر (Rate) لبيان أسباب التجاوز أو التوفير المصطنع."
      ],
      practicalExample: "بإجراء تحليل أفقي لمصروفات الصيانة على مدار 3 سنوات، تبيّن انخفاض تكلفة الصيانة لفرع ناءٍ بنسبة 70% فجأة في الربع الأخير. بالمعاينة الميدانية تبيّن أن مدير الفرع أوقف الصيانة الدورية لتخفيض المصاريف ورفع مكافأته الشخصية، مما تسبب في تلف مفاجئ للمعدات.",
      commonPitfall: "اعتبار الانحرافات الإيجابية (توفير في المصاريف) دليلاً مؤكداً على كفاءة الإدارة دون التحقق من أثرها على جودة وسلامة العمليات.",
      expertAdvice: "الانحراف المفاجئ للأفضل يستحق الفحص تماماً كالانحراف للأسوأ؛ فخلف كل توفير غير مبرر في الميزانية تكمن مخاطر تشغيلية مؤجلة قد تنفجر لاحقاً."
    },
    {
      id: "topic-5-anomaly-detection",
      number: 5,
      title: "اكتشاف المعاملات الشاذة والاستثناءات | Outlier & Exception Detection",
      englishTitle: "Anomaly & Outlier Detection",
      icon: AlertTriangle,
      badge: "قانون بنفورد • Z-Score • العمليات الشاذة",
      summary: "صيد الشواذ الإحصائية والأنماط الاحتيالية الخفية وتجزئة أوامر الشراء ومعاملات عطلات نهاية الأسبوع.",
      methodology: [
        "قانون بنفورد (Benford's Law): فحص تكرار الرقم الأول في المعاملات المالية الحرة ومقارنته بالتوزيع الرياضي المتوقع لكشف الأرقام المصطنعة بشرياً.",
        "القيم المتطرفة إحصائياً (Statistical Outliers): حساب الانحراف المعياري ومقياس Z-score لرصد المعاملات التي تبعد أكثر من 3 انحرافات معيارية عن المتوسط.",
        "كشف تجزئة المبالغ (Split Transactions): رصد الفواتير المتعددة لنفس المورد الصادرة في تواريخ متقاربة بمبالغ تقع مباشرة تحت سقف التفويض المالي (مثل 49,500 ريال)."
      ],
      practicalExample: "بتطبيق اختبار العمليات في غير أوقات الدوام، اكتشف المراجع الداخلي 14 قيد تسوية دائن لمخزون المستودعات بقيمة 1.8 مليون ريال تم إدخالها يوم الجمعة في الساعة 2 صباحاً بواسطة مستخدم يملك صلاحية مدير النظام وليس محاسب المخزن.",
      commonPitfall: "فحص العمليات الكبيرة فقط (High Value Testing) وتجاهل المعاملات المتكررة ذات المبالغ المتوسطة التي تتسلل عمداً تحت رادارات التدقيق.",
      expertAdvice: "المختلسون يخشون الفواتير الكبيرة؛ لذلك يلجؤون لتفتيت المبالغ إلى أرقام متكررة تحت سقف الاعتماد. إذا وجدت فاتورتين بنفس القيمة خلال 48 ساعة لنفس المورد، فضع أصابعك على موضع الخطر فوراً."
    },
    {
      id: "topic-6-kpi-analysis",
      number: 6,
      title: "مؤشرات الأداء KPI في المراجعة",
      englishTitle: "Key Performance Indicators (KPIs)",
      icon: Target,
      badge: "مؤشرات أداء العمليات وإدارة المراجعة",
      summary: "تقييم كفاءة وفاعلية العمليات بناءً على المؤشرات الاستراتيجية، ومتابعة جودة نشاط المراجعة ذاته.",
      methodology: [
        "مؤشرات العمليات الخاضعة للمراجعة: فحص مؤشرات مثل: معدل دوران المخزون، زمن معالجة طلبات الشراء، نسبة الهدر، ومعدل تحصيل الذمم (DSO).",
        "تقييم دقة القياس (KPI Integrity): التحقق من صحة طريقة احتساب المؤشر وعدم التلاعب بمعادلاته لإظهار أداء غير حقيقي للإدارة.",
        "مؤشرات أداء إدارة المراجعة الداخلية (Internal Audit KPIs): نسبة إنجاز خطة المراجعة المعتمدة، متوسط أيام إصدار التقارير، ونسبة التوصيات المنفذة فعلياً."
      ],
      practicalExample: "أعلنت إدارة التحصيل تحقيق نسبة إنجاز KPI بلغت 98% في تحصيل الديون. كشف فحص المراجع المستند إلى البيانات أن الإدارة قامت بإعادة جدولة الديون المتعثرة وتغيير تاريخ استحقاقها بدلاً من تحصيلها فعلياً، لكي تتجنب ظهورها كديون متأخرة في المؤشر!",
      commonPitfall: "قبول تقارير الـ KPIs الجاهزة الصادرة من الإدارات التنفيذية دون سحب البيانات الخام وإعادة احتساب المؤشر بشكل مستقل.",
      expertAdvice: "حيثما يوجد حافز مالي مرتبط بمؤشر أداء (KPI)، يوجد حافز للتلاعب به! لا تكتفِ بقراءة الرقم، بل دقق في المعادلة التي أنجبته."
    },
    {
      id: "topic-7-kri-analysis",
      number: 7,
      title: "مؤشرات المخاطر KRI والإنذار المبكر",
      englishTitle: "Key Risk Indicators & Early Warnings",
      icon: Activity,
      badge: "الرادار الاستباقي • عتبات التحمل",
      summary: "بناء مؤشرات كمية استباقية تقرع جرس الإنذار قبل تحول المخاطر الكامنة إلى خسائر كارثية محققة.",
      methodology: [
        "الفرق بين KPI و KRI: مؤشر KPI يقيس ما حدث في الماضي (Lagging)، بينما مؤشر KRI يتنبأ بما قد يحدث مستقبلاً (Leading Indicator).",
        "تحديد عتبات الإنذار (Risk Thresholds): وضع نطاقات الأمان (أخضر)، منطقة التحذير المبكر (أصفر)، ومنطقة الخرق الحرج (أحمر) وفقاً لشهية المخاطر المعتمدة.",
        "أمثلة KRIs عملية: نسبة دوران الموظفين في الوظائف الحرجة، نسبة القيود اليدوية المتأخرة، عدد استثناءات الصلاحيات الممنوحة، ومعدل فشل مطابقة الفواتير."
      ],
      practicalExample: "صممت المراجعة مؤشر KRI لمراقبة 'نسبة الفواتير المصروفة دون أمر شراء معتمد مسبقاً'. عندما تجاوز المؤشر 8% (المنطقة الصفراء)، أصدرت المراجعة تنبيهاً فورياً، مما منع توقيع التزامات غير مدرجة في الموازنة بقيمة 12 مليون ريال.",
      commonPitfall: "وضع مؤشرات KRI وصفية عامة لا يمكن قياسها آلياً أو التأخر في قراءة بيانات المؤشر حتى بعد وقوع الخسارة.",
      expertAdvice: "مؤشر الـ KRI هو صفارة الإنذار في لوحة قيادتك. إذا صممته بدقة وربطته ببيانات الأنظمة اللحظية، فستحمي منشأتك من الكوارث قبل أن تتصدر عناوين الأخبار."
    },
    {
      id: "topic-8-continuous-auditing",
      number: 8,
      title: "المراجعة والمراقبة المستمرة (CCM)",
      englishTitle: "Continuous Auditing & Monitoring",
      icon: Zap,
      badge: "التدقيق اللحظي • استعلامات الأتمتة",
      summary: "التحول من المراجعة الدورية بأثر رجعي إلى التدقيق الرقمي المستمر الذي يفحص المعاملات لحظة حدوثها.",
      methodology: [
        "المراجعة المستمرة (Continuous Auditing): برمجة استعلامات آلية تعمل دورياً (يومياً/أسبوعياً) لفحص 100% من العمليات وإرسال تقارير الشذوذ فوراً للمراجع.",
        "المراقبة المستمرة (Continuous Monitoring): ضوابط رقابية آلية تملكها الإدارة التنفيذية داخل نظام الـ ERP تمنع أو تنبه على المعاملات غير النظامية في حينه.",
        "هيكلية تدفق البيانات: ربط بيئة المراجعة ببحيرة البيانات (Audit Data Lake) واستخدام التنبيهات المؤتمتة (Automated Trigger Alerts)."
      ],
      practicalExample: "برمج قطاع المراجعة استعلاماً مستمراً يفحص كل 6 ساعات أي إضافة لحساب بنكي لمورد تم تفعيله دون مرور 72 ساعة على اعتماد المستندات، ويجمد التحويل تلقائياً، مما أحبط محاولة اختراق لتغيير الآيبان البنكي لأحد كبار الموردين.",
      commonPitfall: "الخلط بين دور المراجعة ودور الإدارة في المراقبة، أو إغراق بريد المراجع بآلاف التنبيهات الإيجابية الخاطئة (False Positives) لعدم ضبط معايير الفلترة.",
      expertAdvice: "المراجعة المستمرة لا تعني أن تجلس طوال اليوم أمام الشاشة، بل أن تبني نظاماً ذكياً يوقظك فقط عندما تحدث معاملة تكسر القواعد الجوهرية للشركة."
    },
    {
      id: "topic-9-ai-in-audit",
      number: 9,
      title: "توظيف الذكاء الاصطناعي في المراجعة",
      englishTitle: "AI, Machine Learning & GenAI in Audit",
      icon: BrainCircuit,
      badge: "الذكاء الاصطناعي التوليدي والتعلم الآلي",
      summary: "تسخير خوارزميات الذكاء الاصطناعي ونماذج اللغة الكبيرة لفحص العقود المعقدة وكشف الأنماط الخفية.",
      methodology: [
        "معالجة اللغة الطبيعية (NLP): فحص مئات العقود ومحاضر الاجتماعات واستخراج الشروط الجزائية وتناقضات العقود في دقائق معدودة.",
        "التعلم الآلي غير الخاضع للإشراف (Unsupervised ML): استخدام خوارزميات مثل Isolation Forest لتجميع المعاملات المشبوهة التي يصعب تحديد قواعد لها مسبقاً.",
        "الذكاء الاصطناعي التوليدي في صياغة التقارير: مساعدة المراجع في بلورة الأثر والمخاطر وصياغة توصيات تنفيذية قوية وفق الأركان الخمسة للملاحظة.",
        "حوكمة الذكاء الاصطناعي (AI Governance): التأكد من عدم انتهاك خصوصية البيانات، والتحقق البشري المستقل من مخرجات الذكاء الاصطناعي (Human-in-the-loop)."
      ],
      practicalExample: "استخدم فريق المراجعة أداة ذكاء اصطناعي لقراءة 1,400 عقد توريد معقد، ونجحت الخوارزمية في رصد 18 عقداً تحتوي على بند جزائي يفرض غرامة تأخير لم تطبقها إدارة المشاريع، مما مكن المنشأة من استرداد 3.2 مليون ريال غرامات مستحقة.",
      commonPitfall: "الاعتماد الأعمى على مخرجات الذكاء الاصطناعي دون فحص وتدقيق مهني (Hallucinations) أو تغذية أدوات عامة ببيانات سرية للعملاء.",
      expertAdvice: "الذكاء الاصطناعي لن يلغي وظيفة المراجع الداخلي، لكن المراجع الذي يوظف أدوات الذكاء الاصطناعي سيحل حتماً محل المراجع الذي يتجاهلها. احتفظ دائماً باللمسة المهنية والشك المحترف."
    }
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "ما هو الفارق الجوهري بين مؤشر الأداء (KPI) ومؤشر المخاطر (KRI) في أعمال المراجعة والرقابة؟",
      options: [
        "مؤشر KPI مالي فقط، بينما مؤشر KRI تشغيلي فقط.",
        "مؤشر KPI يقيس ما تحقق في الماضي بأثر رجعي (Lagging)، بينما مؤشر KRI يتنبأ باحتمالية وقوع الخطر مستقبلاً كإنذار مبكر (Leading).",
        "مؤشر KRI يخص الإدارة المالية فقط، بينما مؤشر KPI يخص إدارة المراجعة الداخلية.",
        "لا يوجد أي فارق جوهري بينهما وكلاهما مسميات لنفس المفهوم الرقابي."
      ],
      correctAnswer: 1,
      explanation: "مؤشرات الأداء (KPIs) بطبيعتها تقيس الإنجاز المحقق تاريخياً (Lagging Indicators)، بينما مؤشرات المخاطر (KRIs) هي أدوات إنذار مبكر استباقية (Leading Indicators) تقيس مؤشرات تسبق وقوع الخطر."
    },
    {
      id: 2,
      question: "وفقاً لقانون بنفورد (Benford's Law)، ما هو السلوك الطبيعي المتوقع للرقم الأول (First Digit) في البيانات المالية الناتجة عن معاملات حرة؟",
      options: [
        "تتوزع الأرقام من 1 إلى 9 بالتساوي بنسبة 11.1% لكل رقم.",
        "الرقم 1 يظهر بالتردد الأعلى بنسبة تقارب 30.1% وتتناقص النسبة تدريجياً حتى تصل إلى 4.6% للرقم 9.",
        "الرقم 9 يظهر بالتردد الأكبر بنسبة 45% نظراً لأن المعاملات تكون كبيرة الحجم.",
        "الرقم 5 يظهر بالتردد الأكبر لأنه يمثل نقطة المنتصف الرياضي."
      ],
      correctAnswer: 1,
      explanation: "ينص قانون بنفورد على أن الرقم 1 يظهر كرقم أول بنسبة 30.1%، والرقم 2 بنسبة 17.6%، متناقصاً حتى الرقم 9 (4.6%). أي انحراف حاد عن هذا المنحنى يشير إلى توليد أرقام مصطنعة بشرياً أو تجزئة معاملات."
    },
    {
      id: 3,
      question: "ما هي أول وأهم خطوة يجب على مراجع الحسابات القيام بها فور استخراج ملف بيانات العمليات من نظام ERP وقبل تطبيق أي تحليل؟",
      options: [
        "البدء فوراً في فرز أكبر 10 مبالغ وفحصها مستندياً.",
        "تنظيف البيانات والتحقق من اكتمالها ومطابقة إجمالي قيمتها مع ميزان المراجعة أو سجل الأستاذ العام (Completeness Reconciliation).",
        "حذف جميع السجلات التي تقل قيمتها عن 1,000 ريال دون توثيق.",
        "إرسال الملف فوراً للجنة المراجعة للاطلاع على النتائج الأولية."
      ],
      correctAnswer: 1,
      explanation: "لا يجوز فحص بيانات مشوهة؛ فالمطابقة والتحقق من اكتمال مجتمع البيانات (Completeness) ومطابقته 100% مع ميزان المراجعة هي الضمانة لصحة وموثوقية كافة المخرجات الرقابية اللاحقة."
    },
    {
      id: 4,
      question: "عند اكتشاف قيام إدارة المشتريات بإصدار عدة أوامر شراء لنفس المورد بمبالغ (49,200 و 49,500 و 48,900 ريال) خلال 48 ساعة، علماً بأن سقف اعتماد المدير التنفيذي 50,000 ريال، ما هو الاستنتاج الرقابي؟",
      options: [
        "إجراء طبيعي يعكس حرص الإدارة على تلبية احتياجات الفروع بسرعة.",
        "مؤشر قوي على تجزئة أوامر الشراء (Split Purchase Orders) للالتفاف على الصلاحيات وتفادي العرض على مجلس الإدارة.",
        "خطأ تقني في خادم قاعدة البيانات تسبب في تكرار أوامر الشراء.",
        "دليل على حصول الشركة على خصم نقدي مجزٍ من المورد."
      ],
      correctAnswer: 1,
      explanation: "تجزئة أوامر الشراء (Split POs) هي أحد أشهر أشكال التحايل على مصفوفة الصلاحيات (DOA) لإبقاء المبالغ تحت سقف الاعتماد الأعلى، وتعتبر ملاحظة جوهرية تنطوي على مخاطر احتيال وسوء إدارة."
    },
    {
      id: 5,
      question: "ما هو المحذور الرقابي الأخطر عند توظيف أدوات الذكاء الاصطناعي التوليدي (GenAI) في أعمال المراجعة الداخلية؟",
      options: [
        "أن الذكاء الاصطناعي يستغرق وقتاً طويلاً في قراءة العقود مقارنة بالبشر.",
        "الاعتماد الأعمى وتصديق مخرجات النموذج دون مراجعة مهنية مستقلة، أو تغذية النماذج العامة غير المحمية ببيانات سرية للشركة (Data Privacy Breach).",
        "أن الذكاء الاصطناعي يرفض قراءة الملفات بصيغة PDF.",
        "عدم وجود كود SQL متوافق مع خوارزميات الذكاء الاصطناعي."
      ],
      correctAnswer: 1,
      explanation: "المحذور الأكبر هو الهلوسة والاعتماد الأعمى دون مراجعة بشرية (Human-in-the-loop)، وانتهاك سرية وخصوصية بيانات المنشأة عبر رفع ملفات مالية أو هويات عملاء على منصات ذكاء اصطناعي عامة ومفتوحة."
    }
  ];

  const handleSelectQuiz = (qId: number, optIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const handleGradeQuiz = () => {
    if (Object.keys(quizAnswers).length < quizQuestions.length) {
      toast.warning("يرجى الإجابة على جميع الأسئلة الـ 5 قبل التحكيم النهائي.");
      return;
    }
    setQuizSubmitted(true);
    let correctCount = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswer) correctCount++;
    });

    if (correctCount >= 4) {
      toast.success(`ممتاز! حققت ${correctCount} من ${quizQuestions.length}. اجتزت اختبار تحليل البيانات والمؤشرات بنجاح.`);
      onMarkCompleted?.("stage_8_quiz", "اختبار المرحلة 8: تحليل البيانات والمؤشرات");
      onUpdateProgress({
        ...progressRecord,
        quizScore: Math.round((correctCount / quizQuestions.length) * 100),
        quizPassed: true
      });
    } else {
      toast.error(`حصلت على ${correctCount} من ${quizQuestions.length}. راجع التوجيهات المهنية والموضوعات الأساسية وحاول مجدداً.`);
    }
  };


  return (
    <div className="space-y-1 animate-in fade-in duration-300" dir="rtl">
      {/* ========================================================================= */}
      {/* 1. MENTOR HERO BANNER (30-Year Veteran Persona) */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card/95 to-primary/5 p-6 md:p-8 shadow-sm">
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary hover:bg-primary/90 text-primary-foreground font-black px-3 py-1 text-xs gap-1.5 shadow-sm">
                <BarChart3 className="w-3.5 h-3.5" />
                المحطة الثامنة من رحلة الاحتراف الرقابي
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-primary font-semibold text-xs">
                معيار GIAS 2024: الموضوع 12.2 (تحليلات البيانات والتكنولوجيا)
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                زمن الإتقان التقديري: 50 دقيقة
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
              <span dir="rtl">المرحلة 8: تحليل البيانات والمؤشرات الرقابية</span>
              <span dir="ltr" className="text-primary font-sans font-bold text-sm sm:text-base mr-2 inline-block">| Data Analytics & Key Risk Indicators (KRI/KPI)</span>
            </h1>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-4xl">
              الانتقال الاستراتيجي من "فحص العينات المحدودة" إلى فحص وتدقيق مجتمع العمليات كاملاً بنسبة 100%.
              هنا تتعلم كيف تنظف البيانات، وتوظف إكسيل وSQL، وتكتشف المعاملات الشاذة بقانون بنفورد، وتبني لوحات مؤشرات الأداء (KPI) والمخاطر (KRI)، وتؤسس للمراجعة المستمرة اللحظية بدعم الذكاء الاصطناعي.
            </p>

            {/* Mentor Quote Quote Box */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 mt-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 font-black text-sm">
                </div>
                <div className="text-xs md:text-sm text-foreground/90 leading-relaxed italic">
                  <span className="font-bold text-primary not-italic block mb-0.5">إضاءة تحليل البيانات والتدقيق الذكي:</span>
                  "سابقاً، كانت لجان المراجعة تقضي أسابيع في فحص عينات ورقية محدودة تُختار عشوائياً مع احتمالية بقاء الثغرات في المعاملات غير المفحوصة! اليوم، بفضل تحليلات البيانات والذكاء الاصطناعي، يمكنك فحص مجتمع المعاملات بنسبة 100% في ثوانٍ وكشف التواطؤ وتجزئة العقود بدقة متناهية دون ترك أي زاوية عمياء. المراجع الذي لا يجيد استنطاق البيانات اليوم... سيتجاوزه قطار المهنة غداً."
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto">
            <Button
              onClick={() => {
                const el = document.getElementById("interactive-anomaly-lab");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-md gap-2"
            >
              <Cpu className="w-4 h-4" />
              تجربة مختبر البيانات التفاعلي
            </Button>
          </div>
        </div>

        {/* 4 Pillar Value Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-border/60">
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">تغطية مجتمع العمليات</div>
            <div className="text-xl font-black text-primary">100% الشاملة</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">تجاوز قيود العينات التقليدية</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">كشف الشواذ والاحتيال</div>
            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">قانون بنفورد</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">رصد التلاعب الرياضي بالأرقام</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">الإنذار الرقابي المبكر</div>
            <div className="text-xl font-black text-amber-600 dark:text-amber-400">مؤشرات KRI</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">التنبؤ قبل وقوع الخسارة</div>
          </div>
          <div className="rounded-xl border border-border/80 bg-background/50 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1 font-medium">التدقيق الفوري</div>
            <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">CCM & AI</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">مراجعة مستمرة مؤتمتة</div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MICRO-CHALLENGE (Interactive Practitioner Scenario) */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-lg font-bold text-foreground">
            تحدي الموقف الرقابي السريع: صيد تجزئة الفواتير والشذوذ في المشتريات
          </h2>
          <Badge variant="outline" className="mr-auto border-amber-500/40 text-amber-600 dark:text-amber-400 text-xs">
            اختبر حدسك الرقمي
          </Badge>
        </div>

        <p className="text-sm text-foreground/90 leading-relaxed mb-4">
          أثناء مراجعة مدفوعات الموردين في شركة مقاولات كبرى (تتجاوز 140,000 عملية دفع سنوياً)، ينص نظام الصلاحيات المعتمد على أن أي شراء يتجاوز <strong>50,000 ريال</strong> يتطلب موافقة خطية مسبقة من لجنة المناقصات ومجلس الإدارة.
          كيف توظف تقنيات تحليل البيانات لاكتشاف أي محاولة للتحايل على هذا الضابط؟
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {[
            {
              id: 0,
              text: "سحب عينة عشوائية ممثلة مكونة من 40 فاتورة ومطابقتها يدوياً مع أصول أوامر الشراء واعتماداتها.",
              isCorrect: false,
              feedback: "خيار غير فعال؛ ففرصة العثور على المعاملات المجزأة عبر عينة عشوائية من بين 140,000 حركة لا تتعدى 0.03% وتترك زوايا عمياء هائلة!"
            },
            {
              id: 1,
              text: "تشغيل استعلام آلي (SQL / Power Query) يفحص 100% من المدفوعات ويبحث عن فواتير لنفس المورد بمبالغ بين 47,000 و 49,999 ريال صادرة خلال 72 ساعة، مع تطبيق اختبار بنفورد على الأرقام الأولى.",
              isCorrect: true,
              feedback: "إجابة مهنية متقدمة! فحص 100% من المجتمع واستهداف نطاق الشبهة (تحت سقف الاعتماد مباشرة) مع البعد الزمني يضمن كشف التجزئة المتعمدة بدقة 100%."
            },
            {
              id: 2,
              text: "مراجعة كشف الحساب البنكي الرئيسي ومطابقة إجمالي المدفوعات الشهرية مع إجمالي ميزان المراجعة فقط.",
              isCorrect: false,
              feedback: "المطابقة الإجمالية تؤكد فقط التوازن الحسابي، لكنها لا تكشف أي تحايل على الصلاحيات أو تجزئة للمعاملات الفردية."
            },
            {
              id: 3,
              text: "الاكتفاء بطلب إفادة شفهية من مدير المشتريات للتأكد من التزامه بعدم تجزئة أوامر الشراء.",
              isCorrect: false,
              feedback: "خطأ مهني فادح؛ الشك المهني يقتضي ألا يعتمد المراجع على الإفادات الشفهية دون اختبار البيانات والقرائن الرقمية المستقلة."
            }
          ].map((option) => (
            <button
              key={option.id}
              disabled={hasSubmittedChallenge}
              onClick={() => setSelectedChallengeAnswer(option.id)}
              className={cn(
                "p-3.5 rounded-xl border text-right text-xs md:text-sm transition-all flex items-start gap-2.5",
                selectedChallengeAnswer === option.id
                  ? "border-amber-500 bg-amber-500/10 font-bold text-foreground shadow-sm ring-1 ring-amber-500"
                  : "border-border/80 bg-card hover:bg-muted/40 text-muted-foreground",
                hasSubmittedChallenge && option.isCorrect && "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold",
                hasSubmittedChallenge && selectedChallengeAnswer === option.id && !option.isCorrect && "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-full border flex items-center justify-center shrink-0 text-xs mt-0.5",
                selectedChallengeAnswer === option.id ? "border-amber-500 bg-amber-500 text-white" : "border-muted-foreground/40"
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
                toast.success("إجابة ممتازة! هذا هو التفكير الرقمي للمراجع المعاصر.");
                onMarkCompleted?.("stage_8_challenge", "تحدي الموقف الرقابي: كشف تجزئة الفواتير");
              } else {
                toast.error("إجابة تقليدية تترك ثغرات؛ راجع التفسير والتحليل المهني المعتمد.");
              }
            }}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            تأكيد الإجابة واعتماد الحل
          </Button>
        ) : (
          <div className="rounded-xl border border-amber-500/30 bg-background/80 p-4 text-xs md:text-sm space-y-2 animate-in fade-in">
            <div className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400">
              <Lightbulb className="w-4 h-4 shrink-0" />
              التعقيب والتحليل المهني الموجه:
            </div>
            <p className="text-foreground/90 leading-relaxed">
              عندما يريد موظف أو مورد تمرير صفقة دون رقابة مجلس الإدارة، فإنه يقوم بـ "تفتيت" الفاتورة إلى أجزاء تقع تحت سقف الـ 50,000 ريال مباشرة (مثلاً 49,500 ريال).
              العينة العشوائية تفشل حتماً في كشفها، بينما بناء استعلام آلي مخصص (Targeted Query) يفحص المجتمع بنسبة 100% ويستخرج هذه العمليات في رمشة عين. هذا هو جوهر المراجعة المبنية على البيانات.
            </p>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE DATA ANALYTICS & ANOMALY LAB (Interactive Workbench) */}
      {/* ========================================================================= */}
      <div id="interactive-anomaly-lab" className="rounded-2xl border border-primary/30 bg-card p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/70">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                <Binary className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-black text-foreground">
                المختبر التفاعلي الحي لتحليل البيانات وكشف المعاملات الشاذة
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              جرب بنفسك أدوات فحص الشذوذ الرقمي: قانون بنفورد، كاشف الفواتير المتكررة، ومحاكي عتبات الإنذار المبكر (KRIs).
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-muted/60 rounded-xl border border-border/80">
            <button
              onClick={() => setLabMode("benford")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "benford" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              قانون بنفورد
            </button>
            <button
              onClick={() => setLabMode("duplicate_split")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "duplicate_split" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileSearch className="w-3.5 h-3.5" />
              تجزئة وتكرار الفواتير
            </button>
            <button
              onClick={() => setLabMode("kri_simulator")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                labMode === "kri_simulator" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Activity className="w-3.5 h-3.5" />
              محاكي عتبات KRI
            </button>
          </div>
        </div>

        {/* MODE 1: BENFORD'S LAW SIMULATOR */}
        {labMode === "benford" && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-foreground">اختر مجتمع البيانات لاختباره ضد منحنى بنفورد:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "normal_invoices", label: "فواتير طبيعية (توزيع متوافق)" },
                  { key: "manipulated_travel", label: "مصروفات سفر مشبوهة (شذوذ عند الرقم 7)" },
                  { key: "petty_cash", label: "سندات عهد مجزأة (شذوذ عند الرقم 4 و 5)" }
                ].map((item) => (
                  <Button
                    key={item.key}
                    variant={benfordDataset === item.key ? "default" : "outline"}
                    size="sm"
                    onClick={() => setBenfordDataset(item.key as any)}
                    className="text-xs font-semibold"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Benford Bar Chart Visualizer */}
            <div className="rounded-xl border border-border/80 bg-background/50 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">
                  مقارنة تكرار الرقم الأول الفعلي (الأزرق) مع التوزيع الرياضي الطبيعي لبنفورد (الرمادي المتوقع)
                </span>
                <Badge variant={benfordDatasets[benfordDataset].isAnomalous ? "destructive" : "outline"} className="text-xs">
                  {benfordDatasets[benfordDataset].isAnomalous ? "⚠️ شذوذ إحصائي مؤكد" : "✓ توزيع طبيعي سليم"}
                </Badge>
              </div>

              {/* Chart Grid */}
              <div className="grid grid-cols-9 gap-2 items-end h-52 pt-6 pb-2 border-b border-border/80">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit, idx) => {
                  const expected = benfordTheoretical[idx];
                  const actual = benfordDatasets[benfordDataset].data[idx];
                  const isSpike = Math.abs(actual - expected) > 6;

                  return (
                    <div key={digit} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                      <span className="text-[10px] text-muted-foreground group-hover:text-foreground font-semibold">
                        {actual}%
                      </span>
                      <div className="w-full flex items-end justify-center gap-1 h-36">
                        {/* Expected Bar */}
                        <div
                          style={{ height: `${(expected / 35) * 100}%` }}
                          className="w-2.5 md:w-3.5 bg-muted-foreground/30 rounded-t-sm"
                          title={`النسبة المتوقعة لبنفورد للرقم ${digit}: ${expected}%`}
                        />
                        {/* Actual Bar */}
                        <div
                          style={{ height: `${(actual / 35) * 100}%` }}
                          className={cn(
                            "w-3 md:w-4 rounded-t-sm transition-all",
                            isSpike ? "bg-red-500 shadow-sm shadow-red-500/50" : "bg-primary"
                          )}
                          title={`النسبة الفعلية في العينة للرقم ${digit}: ${actual}%`}
                        />
                      </div>
                      <span className="text-xs font-bold text-foreground bg-muted/60 px-2 py-0.5 rounded">
                        {digit}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground pt-1">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-muted-foreground/30 rounded-sm" />
                    <span>توزيع بنفورد الطبيعي (Ideal Benford)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-primary rounded-sm" />
                    <span>توزيع المجتمع المفحوص (Actual Data)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-red-500 rounded-sm" />
                    <span>انحراف حرج يستدعي التحقيق الفوري</span>
                  </div>
                </div>

                <div className="font-mono text-[11px]">
                  مستوى الدلالة (Chi-Square P-Value): <strong className="text-foreground">{benfordDatasets[benfordDataset].chiSquareP}</strong>
                </div>
              </div>
            </div>

            {/* Benford Conclusion Box */}
            <div className={cn(
              "p-4 rounded-xl border text-xs md:text-sm leading-relaxed",
              benfordDatasets[benfordDataset].isAnomalous
                ? "bg-red-500/10 border-red-500/30 text-red-900 dark:text-red-300"
                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-300"
            )}>
              <strong>الاستنتاج والتشخيص الرقابي: </strong>
              {benfordDatasets[benfordDataset].conclusion}
            </div>
          </div>
        )}

        {/* MODE 2: DUPLICATE & SPLIT PO DETECTOR */}
        {labMode === "duplicate_split" && (
          <div className="space-y-4 animate-in fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-foreground">
                جدول فحص المعاملات المباشر (سقف الاعتماد المالي: 50,000 ريال):
              </span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={transactionFilter === "all" ? "default" : "outline"}
                  onClick={() => setTransactionFilter("all")}
                  className="text-xs"
                >
                  كافة الحركات (8)
                </Button>
                <Button
                  size="sm"
                  variant={transactionFilter === "flagged_split" ? "default" : "outline"}
                  onClick={() => setTransactionFilter("flagged_split")}
                  className="text-xs text-amber-600 dark:text-amber-400"
                >
                  <AlertTriangle className="w-3.5 h-3.5 ml-1" />
                  شبهة تجزئة أوامر الشراء (3)
                </Button>
                <Button
                  size="sm"
                  variant={transactionFilter === "flagged_duplicate" ? "default" : "outline"}
                  onClick={() => setTransactionFilter("flagged_duplicate")}
                  className="text-xs text-red-600 dark:text-red-400"
                >
                  <Copy className="w-3.5 h-3.5 ml-1" />
                  مدفوعات مكررة (2)
                </Button>
              </div>
            </div>

            {/* Interactive Transactions Table */}
            <div className="rounded-xl border border-border/80 overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-muted/70 text-foreground font-bold border-b border-border/80">
                  <tr>
                    <th className="p-3">رقم العملية</th>
                    <th className="p-3">اسم المورد</th>
                    <th className="p-3">المبلغ (ريال)</th>
                    <th className="p-3">التاريخ</th>
                    <th className="p-3">بيان العملية</th>
                    <th className="p-3 text-center">الرادار الرقابي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className={cn(
                        "hover:bg-muted/30 transition-colors",
                        tx.splitFlag && "bg-amber-500/5",
                        tx.dupFlag && "bg-red-500/5"
                      )}
                    >
                      <td className="p-3 font-mono font-bold text-foreground">{tx.id}</td>
                      <td className="p-3 font-medium text-foreground">{tx.vendor}</td>
                      <td className="p-3 font-mono font-black text-foreground">
                        {tx.amount.toLocaleString("ar-SA")} ر.س
                      </td>
                      <td className="p-3 text-muted-foreground">{tx.date}</td>
                      <td className="p-3 text-foreground/90 max-w-xs">{tx.desc}</td>
                      <td className="p-3 text-center">
                        {tx.splitFlag ? (
                          <Badge variant="outline" className="border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[11px] font-bold">
                            ⚠️ شبهة تجزئة (تحت 50k)
                          </Badge>
                        ) : tx.dupFlag ? (
                          <Badge variant="destructive" className="text-[11px] font-bold">
                            ⛔ تكرار مدفوعات
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[11px]">
                            ✓ طبيعي
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-xs leading-relaxed space-y-1">
              <span className="font-bold text-primary block">تفسير الخوارزمية الرقابية:</span>
              <p className="text-foreground/90">
                أظهر الفحص قيام "شركة الأفق التقنية" بتقديم 3 فواتير بقيم (49,500 و 49,200 و 48,900 ريال) خلال أسبوع واحد، بمجموع 147,600 ريال. تم تفتيت المناقصة عمداً إلى 3 أوامر لتفادي موافقة مجلس الإدارة المطلوبة لما فوق 50,000 ريال!
                كما رصدت الخوارزمية سداد الفاتورة رقم 8821 لشركة الصيانة مرتين متتاليتين في غضون 48 ساعة.
              </p>
            </div>
          </div>
        )}

        {/* MODE 3: KRI RISK THRESHOLDS SIMULATOR */}
        {labMode === "kri_simulator" && (
          <div className="space-y-6 animate-in fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Slider 1 */}
              <div className="rounded-xl border border-border/80 bg-background/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>قيود اليومية في عطلة نهاية الأسبوع</span>
                  <span className="text-primary font-mono text-sm">{kriWeekendEntries}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.2"
                  value={kriWeekendEntries}
                  onChange={(e) => setKriWeekendEntries(parseFloat(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>طبيعي (&lt; 2%)</span>
                  <span>متوسط (2-5%)</span>
                  <span className="text-red-500 font-bold">حرج (&gt; 5%)</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div className="rounded-xl border border-border/80 bg-background/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>مدة تسوية العهد النقدية المعلقة</span>
                  <span className="text-primary font-mono text-sm">{kriPettyCashDays} يوماً</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="90"
                  step="1"
                  value={kriPettyCashDays}
                  onChange={(e) => setKriPettyCashDays(parseInt(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>سليم (&lt; 15 يوم)</span>
                  <span>تحذيري (15-30)</span>
                  <span className="text-red-500 font-bold">خرق (&gt; 30 يوم)</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div className="rounded-xl border border-border/80 bg-background/50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>فواتير بدون مطابقة أمر شراء (3-Way)</span>
                  <span className="text-primary font-mono text-sm">{kriNoPoMatch}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="0.5"
                  value={kriNoPoMatch}
                  onChange={(e) => setKriNoPoMatch(parseFloat(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>مقبول (&lt; 3%)</span>
                  <span>متوسط (3-8%)</span>
                  <span className="text-red-500 font-bold">حرج (&gt; 8%)</span>
                </div>
              </div>
            </div>

            {/* Composite Risk Gauge Output */}
            <div className={cn("p-5 rounded-2xl border transition-all space-y-3", riskTier.color)}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 shrink-0" />
                    <span className="text-base font-black">حالة رادار المخاطر المجمعة: {riskTier.label}</span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    النتيجة المركبة لمؤشرات KRI الحالية: <strong>{compositeRiskScore} من 100</strong>
                  </p>
                </div>
                <div className="w-full md:w-48 bg-background/40 h-4 rounded-full overflow-hidden border border-current/20">
                  <div
                    style={{ width: `${compositeRiskScore}%` }}
                    className={cn(
                      "h-full transition-all duration-300",
                      compositeRiskScore >= 65 ? "bg-red-500" : compositeRiskScore >= 35 ? "bg-amber-500" : "bg-emerald-500"
                    )}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-current/20 text-xs leading-relaxed">
                <strong>الإجراء الرقابي الموصى به: </strong> {riskTier.action}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 4. THE 9 CORE FOUNDATIONAL TOPICS (الموضوعات الأساسية التسعة) */}
      {/* ========================================================================= */}
      <div id="stage8-topics-navigation" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/20 text-primary border-primary/30 font-bold text-xs">
                المحاور التسعة الحتمية
              </Badge>
              <h2 className="text-xl md:text-2xl font-black text-foreground">
                الموضوعات الأساسية: تحليل البيانات والمؤشرات
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              منهجية متكاملة مبنية على أحدث المعايير لتأهيلك لاحتراف لغة البيانات والذكاء الاصطناعي في بيئات العمل الحقيقية.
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
              variant={activeTopicTab === "analysis" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("analysis")}
              className="text-xs"
            >
              التحليل والتنظيف (1-4)
            </Button>
            <Button
              variant={activeTopicTab === "anomalies_kri" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("anomalies_kri")}
              className="text-xs"
            >
              الشذوذ والمؤشرات (5-7)
            </Button>
            <Button
              variant={activeTopicTab === "continuous_ai" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTopicTab("continuous_ai")}
              className="text-xs"
            >
              التدقيق المستمر والذكاء الاصطناعي (8-9)
            </Button>
          </div>
        </div>

        {/* The 9 Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreTopics
            .filter(t => {
              if (activeTopicTab === "analysis") return t.number <= 4;
              if (activeTopicTab === "anomalies_kri") return t.number >= 5 && t.number <= 7;
              if (activeTopicTab === "continuous_ai") return t.number >= 8;
              return true;
            })
            .map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.id}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline" className="border-primary/30 text-primary text-[11px] font-semibold">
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
                      <span className="text-[11px] font-bold text-foreground block">خطوات التنفيذ المنهجي:</span>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        {topic.methodology.map((m, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-primary font-bold shrink-0">•</span>
                            <span className="leading-relaxed">{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-muted bg-muted/30 p-3 text-xs space-y-1">
                      <span className="font-bold text-foreground flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        حالة تطبيقية واقعية:
                      </span>
                      <p className="text-muted-foreground leading-relaxed">{topic.practicalExample}</p>
                    </div>

                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs space-y-1">
                      <span className="font-bold text-primary flex items-center gap-1">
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
      {/* 6. REAL-WORLD CASE STUDY (دراسة الحالة العملية الشاملة) */}
      {/* ========================================================================= */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 md:p-8 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-black text-foreground">
            دراسة حالة تطبيقية: كشف شبكة موردين وهميين واختلاس وقود في شركة "المتحدة للوجستيات"
          </h2>
          <Badge className="mr-auto bg-primary/20 text-primary border-primary/30 text-xs">
            سيناريو ميداني حقيقي
          </Badge>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          تم تكليف فريق المراجعة الداخلية بفحص دورة المشتريات والمدفوعات لأسطول نقل مكون من 450 شاحنة في شركة "المتحدة للوجستيات والتوزيع". أظهرت ميزانية الوقود والصيانة عجزاً مالياً متراكماً بقيمة 6.8 مليون ريال دون أسباب واضحة.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <Database className="w-4 h-4 text-primary" />
              1. استخراج وتنظيف 320,000 حركة:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              سحب الفريق بيانات الفواتير وأوامر الشراء وبيانات GPS للشاحنات لـ 24 شهراً ودمجها عبر Power Query مع ميزان المراجعة وتوحيد هويات السجلات الضريبية للموردين.
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-amber-600" />
              2. التحليل المالي والتشغيلي المتقاطع:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              أظهرت مطابقة لترات الوقود المفوترة مع مسافات السير الفعلية المسجلة بنظام GPS أن 42 شاحنة تم تسجيل فواتير تعبئة وقود لها في محطات تبعد 300 كم عن مسارها الفعلي!
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-muted/30 p-4 space-y-2 text-xs">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              3. النتيجة واسترداد الأموال:
            </span>
            <p className="text-muted-foreground leading-relaxed">
              كشف استعلام SQL تطابق رقم الحساب البنكي لمحطة الوقود مع الحساب الشخصي لأحد مشرفي الحركة، مما أدى لإحالة المتورطين للتحقيق واسترداد 4.2 مليون ريال وتعديل الضوابط الرقابية.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}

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
        <div className="p-6 sm:p-8 rounded-3xl border border-primary/25 bg-secondary/[0.12] space-y-6 animate-in fade-in duration-300">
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




        </div>
      )}

      {/* المحتوى المتوسع للاختبار */}
      {isQuizExpanded && (
        <StageOptionalQuizSwitch
          stageNumber={8}
          stageTitle="المرحلة 8: تحليل البيانات والمؤشرات الذكية"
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
