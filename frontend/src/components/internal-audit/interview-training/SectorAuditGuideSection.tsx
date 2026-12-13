// src/components/internal-audit/interview-training/SectorAuditGuideSection.tsx
import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  Cpu,
  Database,
  Eye,
  EyeOff,
  Factory,
  FileCheck2,
  FileText,
  FlaskConical,
  GitBranch,
  GraduationCap,
  HandHeart,
  HardHat,
  HeartPulse,
  HelpCircle,
  Landmark,
  Layers,
  MessageSquareText,
  Network,
  Printer,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  MODERN_AUDIT_TECH_QA,
  RISK_RATING_SCALE_5X5,
  SECTOR_QUESTION_THEMES,
  SectorAuditGuide,
  SectorDepartmentGuide,
  SectorQuestionThemeId,
  WEAK_VS_STRONG_COMPARISONS,
  WalkthroughSampleFields,
  getSectorDepartmentsProfile,
  getSmartCommitteeQuestions,
  resolveEffectiveAchievements,
  resolveEffectiveManualExtended,
  resolveEffectivePlaybook,
} from "@/data/interviewTraining";
import AchievementsBuilderSection from "./AchievementsBuilderSection";
import SectorRiskCategoryCards from "./SectorRiskCategoryCards";
import { printSectorThemeQuestions } from "./sectorPrintExporter";

interface SectorAuditGuideSectionProps {
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
  practiceMode?: boolean;
  masteredIds: Record<string, boolean>;
  onToggleMastered: (id: string) => void;
  bookmarkedIds?: Record<string, boolean>;
  onToggleBookmark?: (id: string) => void;
  onOpenCaseInLab?: (caseId: string) => void;
  onNavigateToBehavioral?: () => void;
  onAchievementsCustomizationChange?: (count: number) => void;
  cleanMode?: boolean;
  forcedModule?: SectorModuleKey;
  questionsOnlyInFindingsQa?: boolean;
}

export type SectorModuleKey =
  | "overview_cycle"
  | "departments"
  | "analytics_kpis"
  | "scenarios_walkthrough"
  | "glossary_plan"
  | "risks_fraud_controls"
  | "evidence_tests_kpis"
  | "findings_qa"
  | "sector_case"
  | "sector_achievements";

interface SectorModuleMeta {
  key: SectorModuleKey;
  group: "manual" | "audit";
  number: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

const SECTOR_MODULES: SectorModuleMeta[] = [
  {
    key: "overview_cycle",
    group: "manual",
    number: 1,
    title: "النظرة العامة وخريطة الدورة",
    description: "كيف يعمل القطاع، خريطة الدورة، سلسلة القيمة، الإيرادات والتكاليف والأنظمة.",
    icon: Layers,
  },
  {
    key: "departments",
    group: "manual",
    number: 2,
    title: "الإدارات والترابط البيني",
    description: "كيف تعمل الإدارات الست، ما تسلمه لبعضها، الضوابط التعويضية ومسارات التسليم.",
    icon: Network,
  },
  {
    key: "analytics_kpis",
    group: "manual",
    number: 3,
    title: "التحليلات والمؤشرات والاستثناءات",
    description: "التركيز التشغيلي الخاص، مصفوفة الاستثناءات الحرجة، تحليلات البيانات وKPIs.",
    icon: Database,
  },
  {
    key: "scenarios_walkthrough",
    group: "manual",
    number: 4,
    title: "سيناريوهات ميدانية وWalkthrough",
    description: "6 سيناريوهات تطبيقية سريعة، نموذج جولة الفهم التفاعلي، وقائمة مستندات البدء PBC.",
    icon: Zap,
  },
  {
    key: "glossary_plan",
    group: "manual",
    number: 5,
    title: "القاموس التشغيلي وخطة 30 يوماً",
    description: "أهم المصطلحات التشغيلية للقطاع، خطة التعلّم الميدانية، وبوصلة المراجع.",
    icon: BookMarked,
  },
  {
    key: "risks_fraud_controls",
    group: "audit",
    number: 6,
    title: "المخاطر والاحتيال والضوابط",
    description: "المخاطر الاستراتيجية والتشغيلية والمالية، مصفوفة الاحتيال، والضوابط الحرجة.",
    icon: ShieldAlert,
  },
  {
    key: "evidence_tests_kpis",
    group: "audit",
    number: 7,
    title: "الأدلة والاختبارات والمؤشرات",
    description: "المستندات والسجلات، اختبارات المراجعة، مؤشرات الأداء والمخاطر، والأخطاء الشائعة.",
    icon: ClipboardCheck,
  },
  {
    key: "findings_qa",
    group: "audit",
    number: 8,
    title: "الملاحظات وأسئلة المقابلة",
    description: "أمثلة ملاحظات واقعية بالهيكل الخماسي + أسئلة المقابلة التخصصية للقطاع.",
    icon: HelpCircle,
  },
  {
    key: "sector_case",
    group: "audit",
    number: 9,
    title: "الحالة العملية المتكاملة",
    description: "ملخص الحالة القطاعية والربط المباشر بالحل الكامل في مختبر الحالات العملية.",
    icon: FlaskConical,
  },
  {
    key: "sector_achievements",
    group: "audit",
    number: 10,
    title: "الإنجازات المهنية للقطاع",
    description:
      "10 إنجازات مراجعة داخلية منفّذة وموزّعة على 5 محاور احترافية لهذا القطاع مع السياق الكامل والأدلة الداعمة.",
    icon: Award,
  },
];

const SECTOR_ICON_MAP: Record<string, React.ElementType> = {
  ShoppingBag,
  HeartPulse,
  Factory,
  HardHat,
  TrendingUp,
  Landmark,
  Briefcase,
  Building2,
  HandHeart,
  GraduationCap,
};

const SEC7_WALKTHROUGH_KEY = "khutta_interview_sec7_walkthrough_v1";

function normalizeArabicSearchText(text: string): string {
  return String(text || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}

const EMPTY_WALKTHROUGH: WalkthroughSampleFields = {
  processName: "",
  dateTime: "",
  parties: "",
  systems: "",
  transactionIds: "",
  documents: "",
  approvalPoints: "",
  controls: "",
  exceptions: "",
  followUp: "",
};

export default function SectorAuditGuideSection({
  activeSector,
  activeSubSectorId,
  practiceMode: _practiceMode,
  masteredIds,
  onToggleMastered: _onToggleMastered,
  bookmarkedIds: _bookmarkedIds,
  onToggleBookmark: _onToggleBookmark,
  onOpenCaseInLab,
  onNavigateToBehavioral,
  onAchievementsCustomizationChange,
  cleanMode = false,
  forcedModule,
  questionsOnlyInFindingsQa = false,
}: SectorAuditGuideSectionProps) {
  const [activeModule, setActiveModule] = useState<SectorModuleKey | null>(() =>
    forcedModule || (cleanMode ? "overview_cycle" : null)
  );
  const [showDeepReference, setShowDeepReference] = useState<boolean>(false);
  const [revealedSectorQa, setRevealedSectorQa] = useState<Record<string, boolean>>({});
  const [findingsQaSubView, setFindingsQaSubView] = useState<
    "questions" | "risk_universe" | "findings" | "pro_edge"
  >("questions");
  const [selectedTheme, setSelectedTheme] = useState<
    "all" | SectorQuestionThemeId
  >("all");
  const [sectorQaSearchQuery, setSectorQaSearchQuery] = useState<string>("");
  const [showRiskScale, setShowRiskScale] = useState<boolean>(false);

  const departmentsProfile = getSectorDepartmentsProfile(activeSector.id);
  const manualExt = resolveEffectiveManualExtended(activeSector.id, activeSubSectorId);
  const playbook = resolveEffectivePlaybook(activeSector.id, activeSubSectorId);
  const sectorAchievements = resolveEffectiveAchievements(activeSector.id, activeSubSectorId);
  const smartCommitteeQuestions = getSmartCommitteeQuestions(activeSector.id);
  const [selectedDeptId, setSelectedDeptId] = useState<string>(
    () => departmentsProfile.departments[0]?.id || ""
  );
  const [showAllDepartments, setShowAllDepartments] = useState<boolean>(false);

  const [walkthroughDraftsBySector, setWalkthroughDraftsBySector] = useState<
    Record<string, WalkthroughSampleFields>
  >(() => {
    try {
      const saved = localStorage.getItem(SEC7_WALKTHROUGH_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    setSelectedDeptId(departmentsProfile.departments[0]?.id || "");
    setSelectedTheme("all");
    setSectorQaSearchQuery("");
  }, [activeSector.id, activeSubSectorId, departmentsProfile.departments]);

  const themeFilteredPlaybookQuestions =
    selectedTheme === "all"
      ? playbook.questions
      : playbook.questions.filter((q) => q.theme === selectedTheme);

  const normalizedQaQuery = normalizeArabicSearchText(sectorQaSearchQuery);
  const filteredPlaybookQuestions = normalizedQaQuery
    ? themeFilteredPlaybookQuestions.filter(
        (q) =>
          normalizeArabicSearchText(q.question).includes(normalizedQaQuery) ||
          normalizeArabicSearchText(q.modelAnswer).includes(normalizedQaQuery) ||
          normalizeArabicSearchText(q.auditorEdgeTip).includes(normalizedQaQuery)
      )
    : themeFilteredPlaybookQuestions;

  const handleCopyText = async (text: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(successMessage);
    } catch {
      toast.error("تعذر النسخ التلقائي — يمكنك التحديد والنسخ يدوياً");
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(
        SEC7_WALKTHROUGH_KEY,
        JSON.stringify(walkthroughDraftsBySector)
      );
    } catch {
      // ignore storage errors
    }
  }, [walkthroughDraftsBySector]);

  const activeDepartment =
    departmentsProfile.departments.find((d) => d.id === selectedDeptId) ||
    departmentsProfile.departments[0];

  const activeWalkthroughDraft =
    walkthroughDraftsBySector[activeSector.id] || EMPTY_WALKTHROUGH;

  const updateWalkthroughField = (
    field: keyof WalkthroughSampleFields,
    value: string
  ) => {
    setWalkthroughDraftsBySector((prev) => ({
      ...prev,
      [activeSector.id]: {
        ...(prev[activeSector.id] || EMPTY_WALKTHROUGH),
        [field]: value,
      },
    }));
  };

  const handleCopyWalkthrough = async () => {
    const d = activeWalkthroughDraft;
    const text = [
      `نموذج توثيق جولة الفهم (Walkthrough) — ${activeSector.title}`,
      `1. اسم العملية: ${d.processName || "—"}`,
      `2. التاريخ والوقت: ${d.dateTime || "—"}`,
      `3. الأطراف المشاركة: ${d.parties || "—"}`,
      `4. الأنظمة المستخدمة: ${d.systems || "—"}`,
      `5. أرقام المعاملات المتتبعة: ${d.transactionIds || "—"}`,
      `6. المستندات المراجعة: ${d.documents || "—"}`,
      `7. نقاط الاعتماد: ${d.approvalPoints || "—"}`,
      `8. الضوابط والتنبيهات: ${d.controls || "—"}`,
      `9. الاستثناءات والفجوات المرصودة: ${d.exceptions || "—"}`,
      `10. خطوات المتابعة والاختبار الإضافي: ${d.followUp || "—"}`,
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      toast.success("تم نسخ نموذج توثيق جولة الفهم (Walkthrough) بنجاح");
    } catch {
      toast.error("تعذر النسخ التلقائي — يمكنك التحديد والنسخ يدوياً");
    }
  };

  const handleOpenModule = (modKey: SectorModuleKey) => {
    setActiveModule(modKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToMenu = () => {
    setActiveModule(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const SectorIcon = SECTOR_ICON_MAP[activeSector.iconName] || Building2;
  const isSectorCaseDone = Boolean(masteredIds[activeSector.integratedCaseStudy.id]);

  const renderDepartmentDetailCard = (dept: SectorDepartmentGuide, idx: number) => (
    <div
      key={dept.id}
      className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-card via-card to-primary/[0.04] border border-primary/25 space-y-4 shadow-sm"
    >
      <div className="flex items-start justify-between flex-wrap gap-2 border-b border-border pb-3.5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-primary/10 text-primary border border-primary/25 font-black text-sm hover:bg-primary/15">
              إدارة #{idx + 1}
            </Badge>
            <Badge variant="outline" className="text-sm font-bold border-info/30 bg-info/10 text-foreground">
              {dept.roleTag}
            </Badge>
          </div>
          <h6 className="text-base sm:text-lg font-black text-foreground">{dept.name}</h6>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-card border border-border space-y-1.5">
        <span className="text-sm font-black text-primary block">كيف تعمل الإدارة يومياً:</span>
        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{dept.howItOperates}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="p-4 rounded-xl bg-info/10 border border-info/25 space-y-2.5">
          <span className="text-sm sm:text-base font-black text-foreground block">
            تستلم من (المدخلات من الإدارات الأخرى):
          </span>
          <div className="space-y-2">
            {dept.receivesFrom.map((rec, rIdx) => (
              <div key={rIdx} className="p-3 rounded-lg bg-card border border-info/25 space-y-1">
                <span className="text-sm font-black text-info block">من: {rec.department}</span>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{rec.inputItem}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-success/10 border border-success/25 space-y-2.5">
          <span className="text-sm sm:text-base font-black text-foreground block">
            تسلّم إلى (المخرجات للإدارات التالية):
          </span>
          <div className="space-y-2">
            {dept.deliversTo.map((del, dIdx) => (
              <div key={dIdx} className="p-3 rounded-lg bg-card border border-success/25 space-y-1">
                <span className="text-sm font-black text-primary block">إلى: {del.department}</span>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{del.outputItem}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-black text-foreground block">
          أهم المستندات والأنظمة المستخدمة في هذه الإدارة:
        </span>
        <div className="flex flex-wrap gap-2">
          {dept.keyDocumentsAndSystems.map((doc, docIdx) => (
            <span
              key={docIdx}
              className="px-3 py-1.5 rounded-lg bg-secondary/50 border border-border text-sm font-bold text-foreground shadow-2xs"
            >
              {doc}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-1.5">
        <span className="text-sm sm:text-base font-black text-foreground flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-warning shrink-0" />
          عدسة المراجع عند التقاطع (نقطة الفحص والفصل بين المهام):
        </span>
        <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">{dept.auditHandoverCheckpoint}</p>
      </div>
    </div>
  );

  // =========================================================================
  // الوضع 1: فهرس محاور القطاع (بطاقة تعريف واحدة + 9 محاور مرقمة)
  // =========================================================================
  const effectiveModule: SectorModuleKey | null = forcedModule ?? activeModule;
  if (!effectiveModule && !cleanMode) {
    const manualModules = SECTOR_MODULES.filter((m) => m.group === "manual");
    const auditModules = SECTOR_MODULES.filter((m) => m.group === "audit");

    return (
      <div className="space-y-5" dir="rtl">
        {/* بطاقة هوية القطاع المختصر */}
        <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] space-y-3.5 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div className="space-y-2.5 flex-1 min-w-[240px]">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <SectorIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-black text-primary block">
                    القطاع {activeSector.number} من 10 • دليل التشغيل والمراجعة المتخصصة
                  </span>
                  <h4 className="text-lg sm:text-xl font-black text-foreground">
                    {activeSector.title}
                  </h4>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-black text-muted-foreground">الأنشطة المشمولة:</span>
                {activeSector.subSectors.map((sub, i) => (
                  <Badge key={i} variant="secondary" className="text-sm font-bold">
                    {sub}
                  </Badge>
                ))}
              </div>
              <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] font-medium">
                ابدأ بالملخص التنفيذي للقطاع أدناه، أو افتح المرجع التفصيلي عند الحاجة للتعمق:
              </p>
            </div>
          </div>
        </Card>

        {/* بطاقة الزبدة التنفيذية للقطاع قبل الدخول للتفاصيل */}
        <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-card space-y-5 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border pb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <h5 className="text-lg sm:text-xl font-black text-foreground">
                الملخص التنفيذي للقطاع للمقابلة
              </h5>
            </div>
            <Badge className="bg-warning/15 text-foreground border border-warning/30 font-black text-sm hover:bg-warning/20">
              الخلاصة العملية قبل الأسئلة
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
            {/* 1. كيف تشرح القطاع في 30 ثانية */}
            <div className="p-4 rounded-xl bg-success/10 border border-success/25 space-y-2.5">
              <span className="text-base font-black text-foreground flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-primary shrink-0" />
                <span>1. التقديم التنفيذي لنموذج عمل القطاع:</span>
              </span>
              <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{activeSector.businessModelSummary}</p>
              {activeSector.operatingManual?.valueChainStages?.length > 0 && (
                <div className="pt-1.5 space-y-1.5">
                  <span className="text-sm font-black text-primary block">مسار القيمة الأساسي:</span>
                  <div className="flex items-center flex-wrap gap-1.5">
                    {activeSector.operatingManual.valueChainStages.slice(0, 3).map((st, idx, arr) => (
                      <React.Fragment key={idx}>
                        <span className="px-2.5 py-1 rounded-md bg-card border border-primary/25 font-bold text-sm text-foreground">
                          {st.stage}
                        </span>
                        {idx < arr.length - 1 && (
                          <ArrowLeft className="w-3.5 h-3.5 text-primary shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 2. أهم المخاطر والثغرات التي يسأل عنها المحاور */}
            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/25 space-y-2.5">
              <span className="text-base font-black text-destructive flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-destructive shrink-0" />
                <span>2. أهم المخاطر والثغرات أمام المحاور:</span>
              </span>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                {activeSector.keyRisks?.operational?.slice(0, 2).map((risk, idx) => (
                  <li key={idx}>{risk}</li>
                ))}
                {activeSector.fraudRisksMatrix?.[0]?.risk && (
                  <li>
                    <strong className="text-destructive">ثغرة احتيال حرجة: </strong>
                    {activeSector.fraudRisksMatrix[0].risk}
                  </li>
                )}
              </ul>
              {activeSector.keyControls?.[0] && (
                <div className="p-3 rounded-lg bg-card border border-success/25 text-sm text-foreground/85 leading-[1.8]">
                  <strong className="text-primary">أهم ضابط رقابي: </strong>
                  {activeSector.keyControls[0]}
                </div>
              )}
            </div>

            {/* 3. أنظمة ومؤشرات ترفع تقييمك أمام اللجنة */}
            <div className="p-4 rounded-xl bg-info/10 border border-info/25 space-y-2.5">
              <span className="text-base font-black text-foreground flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-info shrink-0" />
                <span>3. أنظمة ومؤشرات ترفع تقييمك:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeSector.operatingManual?.coreSystemsAndTools?.slice(0, 4).map((sys, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="bg-card text-foreground border-info/30 font-bold text-sm"
                  >
                    {sys}
                  </Badge>
                ))}
              </div>
              {manualExt.kpiFormulasMatrix?.length > 0 && (
                <div className="pt-1.5 space-y-1.5">
                  <span className="text-sm font-black text-info block">أبرز مؤشرين يتابعهما المراجع:</span>
                  <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                    {manualExt.kpiFormulasMatrix.slice(0, 2).map((k, idx) => (
                      <li key={idx} className="font-semibold">{k.kpi}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* صيغة التعريف المهني بنفسك في بداية مقابلة القطاع */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/[0.06] via-card to-info/10 border border-primary/25 space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-base font-black text-foreground flex items-center gap-1.5">
                <MessageSquareText className="w-4 h-4 text-primary shrink-0" />
                <span>صيغة مقترحة للتعريف المهني بنفسك في بداية مقابلة {activeSector.title}:</span>
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  handleCopyText(
                    playbook.openingIntroPitch,
                    `تم نسخ صيغة التعريف المهني لقطاع ${activeSector.title}`
                  )
                }
                className="h-8 text-sm font-bold gap-1.5 bg-card hover:bg-accent border-primary/30 text-foreground"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ الصيغة</span>
              </Button>
            </div>
            <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] font-medium italic">
              «{playbook.openingIntroPitch}»
            </p>
          </div>

          {/* أزرار الانتقال الفوري للممارسة أو المرجع التفصيلي */}
          <div className="pt-3 border-t border-border flex items-center justify-between flex-wrap gap-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                type="button"
                size="sm"
                onClick={() => handleOpenModule("findings_qa")}
                className="h-10 text-sm font-black gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>
                  بنك أسئلة المقابلة التخصصي ({playbook.questions.length} سؤالاً + سجل المخاطر)
                </span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleOpenModule("sector_case")}
                className="h-10 text-sm font-black gap-1.5 bg-warning/10 hover:bg-warning/20 text-foreground border-warning/30 rounded-xl cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-warning" />
                <span>افتح الحالة العملية للقطاع</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleOpenModule("sector_achievements")}
                className="h-10 text-sm font-black gap-1.5 bg-info/10 hover:bg-info/20 text-foreground border-info/30 rounded-xl cursor-pointer"
              >
                <Award className="w-4 h-4 text-info" />
                <span>الإنجازات المهنية للقطاع ({sectorAchievements.length})</span>
              </Button>
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setShowDeepReference((v) => !v)}
              className={cn(
                "h-10 text-sm font-black gap-1.5 rounded-xl cursor-pointer",
                showDeepReference
                  ? "bg-info/15 hover:bg-info/20 text-foreground border-info/40"
                  : "bg-secondary/50 hover:bg-accent text-foreground border-border"
              )}
            >
              <BookOpen className="w-4 h-4 text-primary" />
              <span>المرجع التفصيلي الكامل للقطاع ({SECTOR_MODULES.length} محاور)</span>
              <Badge variant="secondary" className="font-mono font-black text-xs px-2 py-0.5">
                {SECTOR_MODULES.length} محاور
              </Badge>
              {showDeepReference ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          </div>
        </Card>

        {showDeepReference && (
          <div className="space-y-4 animate-in fade-in duration-150">
        {/* المجموعة 1: دليل التشغيل (كيف يعمل القطاع) */}
        <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-card space-y-3.5 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <h5 className="text-lg sm:text-xl font-black text-foreground">
              أولاً — دليل التشغيل (كيف يعمل القطاع)
            </h5>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {manualModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.key}
                  type="button"
                  onClick={() => handleOpenModule(mod.key)}
                  className="p-4 rounded-xl border border-border bg-secondary/40 hover:bg-accent/50 hover:border-primary/40 text-right transition-all cursor-pointer flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="w-9 h-9 rounded-lg bg-card border border-primary/20 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <Badge variant="secondary" className="font-mono font-black text-sm">
                      #{mod.number}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <span className="text-base font-black text-foreground block">
                      {mod.number}. {mod.title}
                    </span>
                    <p className="text-sm text-muted-foreground leading-[1.8]">{mod.description}</p>
                  </div>
                  <span className="text-sm font-black text-primary flex items-center justify-end gap-1">
                    <span>فتح المحور</span>
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* المجموعة 2: المراجعة والمقابلة للقطاع */}
        <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-card space-y-3.5 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h5 className="text-lg sm:text-xl font-black text-foreground">
              ثانياً — المراجعة المتخصصة وأسئلة المقابلة للقطاع
            </h5>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {auditModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.key}
                  type="button"
                  onClick={() => handleOpenModule(mod.key)}
                  className="p-4 rounded-xl border border-border bg-info/10 hover:bg-info/15 hover:border-info/40 text-right transition-all cursor-pointer flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="w-9 h-9 rounded-lg bg-card border border-info/25 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-info" />
                    </div>
                    <Badge variant="secondary" className="font-mono font-black text-sm">
                      #{mod.number}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <span className="text-base font-black text-foreground block">
                      {mod.number}. {mod.title}
                    </span>
                    <p className="text-sm text-muted-foreground leading-[1.8]">{mod.description}</p>
                  </div>
                  <span className="text-sm font-black text-primary flex items-center justify-end gap-1">
                    <span>فتح المحور</span>
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  </span>
                </button>
              );
            })}
          </div>
        </Card>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // الوضع 2: صفحة المحور المخصص فقط (إخفاء كل باقي المحاور والبطاقات)
  // =========================================================================
  const resolvedModule: SectorModuleKey = effectiveModule || "overview_cycle";
  const activeModIdx = SECTOR_MODULES.findIndex((m) => m.key === resolvedModule);
  const activeModMeta = SECTOR_MODULES[activeModIdx] || SECTOR_MODULES[0];
  const prevMod = activeModIdx > 0 ? SECTOR_MODULES[activeModIdx - 1] : null;
  const nextMod =
    activeModIdx >= 0 && activeModIdx < SECTOR_MODULES.length - 1
      ? SECTOR_MODULES[activeModIdx + 1]
      : null;

  const cleanModeTabs: { key: SectorModuleKey; label: string }[] = [
    { key: "overview_cycle", label: "1. فهم القطاع والعملية" },
    { key: "departments", label: "2. الإدارات وترابطها" },
    { key: "risks_fraud_controls", label: "3. المخاطر والضوابط والاحتيال" },
    { key: "findings_qa", label: `4. بنك أسئلة ${activeSector.title}` },
  ];

  return (
    <div className="space-y-5" dir="rtl">
      {forcedModule ? null : cleanMode ? (
        <Card className="p-3.5 rounded-2xl shadow-sm border border-border bg-card flex items-center justify-between flex-wrap gap-2.5 print:hidden">
          <div className="flex items-center gap-2 flex-wrap">
            {cleanModeTabs.map((tab) => {
              const isSelected = resolvedModule === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveModule(tab.key)}
                  className={cn(
                    "px-3.5 py-2 rounded-xl text-sm font-black transition-all cursor-pointer",
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-secondary/60 text-foreground/85 hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Card>
      ) : (
      <Card className="p-3.5 rounded-2xl shadow-sm border border-primary/25 bg-gradient-to-br from-card via-card to-primary/[0.04] flex items-center justify-between flex-wrap gap-2.5 print:hidden">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handleBackToMenu}
          className="h-9 text-sm font-black gap-1.5 bg-card hover:bg-accent border-primary/30 text-foreground cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 text-primary" />
          <span>العودة لمحاور دليل {activeSector.title}</span>
        </Button>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Badge className="bg-primary/10 text-primary border border-primary/25 font-black text-sm hover:bg-primary/15 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
            <span>المحور {activeModIdx + 1} من {SECTOR_MODULES.length}</span>
          </Badge>
          <span className="text-base font-black text-foreground">
            {activeModMeta.title}
          </span>
        </div>

        {nextMod && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => handleOpenModule(nextMod.key)}
            className="h-9 text-sm font-black gap-1.5 bg-accent/60 hover:bg-accent border-primary/30 text-accent-foreground cursor-pointer"
          >
            <span>المحور التالي</span>
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
      </Card>
      )}

      {/* محتوى المحور المختار فقط */}
      {resolvedModule === "sector_achievements" ? (
        <div className="animate-in fade-in duration-150">
          <AchievementsBuilderSection
            activeSector={activeSector}
            activeSubSectorId={activeSubSectorId}
            onNavigateToBehavioral={onNavigateToBehavioral}
            onCustomizationChange={onAchievementsCustomizationChange}
            compactEmbedded
          />
        </div>
      ) : (
      <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-card space-y-6 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        {resolvedModule === "overview_cycle" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* الصورة الكلية للقطاع وكيفية استخدام الدليل */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-card via-card to-primary/[0.04] border border-primary/25 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <h5 className="text-lg sm:text-xl font-black text-foreground">
                      {manualExt.manualTitle}
                    </h5>
                  </div>
                  <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                    {manualExt.manualIntro}
                  </p>
                  <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                    {activeSector.operatingManual.howSectorOperates}
                  </p>
                </div>

                <div className="lg:col-span-5 p-4 rounded-xl bg-card border border-primary/20 space-y-2 flex flex-col justify-center">
                  <span className="text-base font-black text-primary flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-primary shrink-0" />
                    <span>نبذة عن نموذج عمل القطاع</span>
                  </span>
                  <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                    {activeSector.businessModelSummary}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-2">
                <span className="text-base font-black text-foreground block">
                  كيفية استخدام دليل التشغيل بفاعلية:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {manualExt.howToUseSteps.map((st, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-black text-primary">{idx + 1}.</span>
                      <span>{st}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-info/10 border border-info/25 flex items-start gap-2.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                <Scale className="w-5 h-5 text-info shrink-0 mt-1" />
                <div>
                  <span className="font-black text-foreground">الإطار التنظيمي للقطاع: </span>
                  <span>{activeSector.operatingManual.regulatoryContextNote}</span>
                </div>
              </div>
            </div>

            {/* خريطة دورة تشغيل القطاع الشاملة */}
            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <h6 className="text-lg sm:text-xl font-black text-foreground">
                    خريطة دورة تشغيل {activeSector.title}
                  </h6>
                </div>
                <Badge variant="outline" className="text-sm font-bold bg-info/10 text-foreground border-info/30">
                  المرحلة ← المدخلات ← المخرجات
                </Badge>
              </div>

              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm sm:text-base text-right leading-[1.8]">
                  <thead className="bg-primary/10 border-b border-primary/20 text-foreground">
                    <tr>
                      <th className="p-3 sm:p-3.5 font-black">المرحلة</th>
                      <th className="p-3 sm:p-3.5 font-black">المدخلات</th>
                      <th className="p-3 sm:p-3.5 font-black">المخرجات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {manualExt.cycleMapStages.map((row, idx) => (
                      <tr key={idx} className="hover:bg-secondary/40">
                        <td className="p-3 sm:p-3.5 font-black text-foreground whitespace-nowrap">
                          {idx + 1}. {row.stage}
                        </td>
                        <td className="p-3 sm:p-3.5 text-foreground/85">{row.inputs}</td>
                        <td className="p-3 sm:p-3.5 font-semibold text-primary">{row.outputs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3.5 rounded-xl bg-warning/10 border border-warning/30 text-sm sm:text-base text-foreground leading-[1.8]">
                <span className="font-black text-foreground">التدفق المختصر: </span>
                <span className="font-semibold text-foreground/90">{manualExt.condensedFlowLine}</span>
              </div>
            </div>

            {/* مسار سلسلة القيمة المتدفق */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h6 className="text-lg sm:text-xl font-black text-foreground">
                    سلسلة القيمة ومراحل التشغيل الأساسية
                  </h6>
                </div>
                <Badge variant="outline" className="text-sm font-bold bg-success/10 text-foreground border-success/30">
                  مسار تدفق العمل من البداية للنهاية
                </Badge>
              </div>

              <div
                className={cn(
                  "grid gap-3.5",
                  activeSector.operatingManual.valueChainStages.length === 2
                    ? "grid-cols-1 md:grid-cols-2"
                    : activeSector.operatingManual.valueChainStages.length === 3
                    ? "grid-cols-1 md:grid-cols-3"
                    : activeSector.operatingManual.valueChainStages.length === 4
                    ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
                    : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                )}
              >
                {activeSector.operatingManual.valueChainStages.map((stg, idx) => (
                  <div
                    key={idx}
                    className="relative p-4 rounded-2xl bg-gradient-to-b from-card to-secondary/40 border border-border hover:border-primary/40 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <Badge className="bg-primary/10 text-primary border border-primary/25 font-black text-sm hover:bg-primary/15">
                        المرحلة {idx + 1}
                      </Badge>
                      <h6 className="text-base sm:text-lg font-black text-foreground leading-snug">
                        {stg.stage}
                      </h6>
                      <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] flex-1">
                        {stg.description}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-success/10 border border-success/25 space-y-1">
                      <span className="text-sm font-black text-primary block">
                        المخرجات والمستندات:
                      </span>
                      <p className="text-sm font-bold text-foreground/90 leading-[1.8]">
                        {stg.keyOutputs}
                      </p>
                    </div>

                    {idx < activeSector.operatingManual.valueChainStages.length - 1 && (
                      <div
                        aria-hidden="true"
                        className={cn(
                          "items-center justify-center absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-card border border-primary/30 text-primary shadow-2xs",
                          activeSector.operatingManual.valueChainStages.length === 3
                            ? "hidden md:flex"
                            : "hidden xl:flex"
                        )}
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* المعادلة التشغيلية والأنظمة التقنية */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl bg-success/10 border border-success/25 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-base sm:text-lg font-black text-foreground">مصادر الإيراد / التمويل</span>
                </div>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeSector.operatingManual.revenueAndCostDrivers.revenueStreams.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/25 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-destructive/15 border border-destructive/30 flex items-center justify-center shrink-0">
                    <Wallet className="w-4 h-4 text-destructive" />
                  </div>
                  <span className="text-base sm:text-lg font-black text-destructive">محركات التكلفة والإنفاق الرئيسية</span>
                </div>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                  {activeSector.operatingManual.revenueAndCostDrivers.majorCostDrivers.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-info/10 border border-info/25 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-info/15 border border-info/30 flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4 text-info" />
                  </div>
                  <span className="text-base sm:text-lg font-black text-foreground">الأنظمة التقنية الأساسية في القطاع</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeSector.operatingManual.coreSystemsAndTools.map((sys, i) => (
                    <span
                      key={i}
                      className="px-3 py-2 rounded-xl bg-card border border-info/25 text-sm font-bold text-foreground shadow-2xs leading-[1.8]"
                    >
                      {sys}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* خريطة العمليات محل المراجعة */}
            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Workflow className="w-5 h-5" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  أهم العمليات التشغيلية محل المراجعة في {activeSector.title}
                </h6>
              </div>

              <div
                className={
                  activeSector.coreOperationalProcesses.length === 4
                    ? "grid grid-cols-1 md:grid-cols-2 gap-3.5"
                    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5"
                }
              >
                {activeSector.coreOperationalProcesses.map((proc, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-secondary/50 border border-border flex items-start gap-3"
                  >
                    <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/25 text-primary font-mono font-black text-sm flex items-center justify-center shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-foreground/85 leading-[1.8]">
                      {proc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {resolvedModule === "departments" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 flex items-start gap-2.5 text-sm sm:text-base text-foreground leading-[1.8]">
              <ShieldCheck className="w-5 h-5 text-warning shrink-0 mt-1" />
              <div>
                <span className="font-black block text-foreground">ضوابط تعويضية عند تعذر فصل الواجبات في وحدة صغيرة:</span>
                <p className="text-foreground/85 leading-[1.8] mt-1">
                  {manualExt.compensatingControlsNote}
                </p>
              </div>
            </div>

            {/* هيكل إدارات القطاع */}
            <div className="space-y-4">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-[240px]">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
                    <Network className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h6 className="text-lg sm:text-xl font-black text-foreground">
                      هيكل إدارات {activeSector.title}: كيف تعمل كل إدارة؟
                    </h6>
                    <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                      اختر أي إدارة لمعرفة دورها اليومي، وما تستلمه وتسلّمه للإدارات الأخرى، وما نقطة الرقابة التي يفحصها المراجع عند التقاطع.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setShowAllDepartments((prev) => !prev)}
                  className="h-9 text-sm font-bold bg-card hover:bg-accent border-primary/30 text-foreground print:hidden"
                >
                  {showAllDepartments
                    ? "عرض إدارة واحدة"
                    : `عرض جميع الإدارات (${departmentsProfile.departments.length})`}
                </Button>
              </div>

              {!showAllDepartments && (
                <div
                  className={cn(
                    "grid gap-2.5 print:hidden",
                    departmentsProfile.departments.length === 2 ||
                      departmentsProfile.departments.length === 4
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                  )}
                >
                  {departmentsProfile.departments.map((dept, idx) => {
                    const isSelected = activeDepartment?.id === dept.id;
                    return (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => setSelectedDeptId(dept.id)}
                        className={cn(
                          "p-3.5 rounded-xl border text-right transition-all cursor-pointer space-y-1",
                          isSelected
                            ? "bg-gradient-to-br from-primary/10 via-card to-accent/60 border-2 border-primary text-foreground shadow-sm"
                            : "bg-card border-border text-foreground hover:border-primary/40 hover:bg-accent/40"
                        )}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={cn(
                              "text-xs font-black flex items-center gap-1.5",
                              isSelected ? "text-primary" : "text-muted-foreground"
                            )}
                          >
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                            )}
                            <span>
                              إدارة {idx + 1} • {dept.roleTag}
                            </span>
                          </span>
                        </div>
                        <span className="text-sm font-black block leading-snug text-foreground">{dept.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {showAllDepartments ? (
                <div className="space-y-4">
                  {departmentsProfile.departments.map((dept, idx) =>
                    renderDepartmentDetailCard(dept, idx)
                  )}
                </div>
              ) : activeDepartment ? (
                renderDepartmentDetailCard(
                  activeDepartment,
                  Math.max(
                    0,
                    departmentsProfile.departments.findIndex((d) => d.id === activeDepartment.id)
                  )
                )
              ) : null}
            </div>

            {/* خريطة ترابط الإدارات سوياً */}
            <div className="pt-5 border-t border-border space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
                  <GitBranch className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h6 className="text-lg sm:text-xl font-black text-foreground">
                    كيف ترتبط الإدارات سوياً في {activeSector.title}؟ (مسارات التسليم الحرجة)
                  </h6>
                  <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                    خريطة تدفق نقاط التسليم بين الإدارات لتكوين رؤية متكاملة لكيفية مرور المعاملة وما يختبره المراجع في كل نقطة التقاء.
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                {departmentsProfile.linkagePaths.map((path, pIdx) => (
                  <div
                    key={path.id}
                    className="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-border space-y-3.5"
                  >
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <Badge className="bg-warning/15 text-foreground border border-warning/30 font-black text-sm hover:bg-warning/20">
                        مسار ترابط #{pIdx + 1}
                      </Badge>
                      <span className="text-base sm:text-lg font-black text-foreground">
                        {path.title}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "grid gap-3",
                        path.steps.length === 2 || path.steps.length === 4
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      )}
                    >
                      {path.steps.map((st, sIdx) => (
                        <div
                          key={sIdx}
                          className="relative p-3.5 rounded-xl bg-card border border-border space-y-1.5"
                        >
                          <span className="text-sm font-black text-primary block">
                            {sIdx + 1}. {st.department}
                          </span>
                          <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                            {st.handoverAction}
                          </p>
                          {sIdx < path.steps.length - 1 && (
                            <div
                              aria-hidden="true"
                              className={cn(
                                "items-center justify-center absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-card border border-primary/30 text-primary shadow-2xs",
                                path.steps.length === 2 || path.steps.length === 4
                                  ? "hidden"
                                  : "hidden lg:flex"
                              )}
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="p-3.5 rounded-xl bg-success/10 border border-success/25 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                      <span className="font-black text-primary">
                        ماذا يختبر المراجع في نقطة الترابط هذه؟{" "}
                      </span>
                      <span>{path.auditorFocusPoint}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {resolvedModule === "analytics_kpis" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {manualExt.specialOperationalFocus && (
              <div className="p-4 sm:p-5 rounded-2xl bg-warning/10 border border-warning/30 space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-warning/15 text-warning flex items-center justify-center border border-warning/30 shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h6 className="text-lg sm:text-xl font-black text-foreground">
                    {manualExt.specialOperationalFocus.title}
                  </h6>
                </div>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {manualExt.specialOperationalFocus.summary}
                </p>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {manualExt.specialOperationalFocus.bulletPoints.map((bp, i) => (
                    <li key={i}>{bp}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <ShieldAlert className="w-5 h-5 text-destructive" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  {manualExt.exceptionsMatrixTitle}
                </h6>
              </div>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm sm:text-base text-right leading-[1.8]">
                  <thead className="bg-destructive/10 border-b border-destructive/25 text-destructive">
                    <tr>
                      <th className="p-3 sm:p-3.5 font-black">الحالة</th>
                      <th className="p-3 sm:p-3.5 font-black">المعالجة التشغيلية</th>
                      <th className="p-3 sm:p-3.5 font-black">الاختبار الرقابي</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {manualExt.criticalExceptionsMatrix.map((ex, idx) => (
                      <tr key={idx} className="hover:bg-secondary/40">
                        <td className="p-3 sm:p-3.5 font-black text-foreground">{ex.caseType}</td>
                        <td className="p-3 sm:p-3.5 text-foreground/85">{ex.handling}</td>
                        <td className="p-3 sm:p-3.5 font-semibold text-primary">{ex.controlTest}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Database className="w-5 h-5 text-info" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  تحليلات البيانات وإشارات الخطر في {activeSector.title}
                </h6>
              </div>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm sm:text-base text-right leading-[1.8]">
                  <thead className="bg-info/10 border-b border-info/25 text-foreground">
                    <tr>
                      <th className="p-3 sm:p-3.5 font-black">تحليل البيانات</th>
                      <th className="p-3 sm:p-3.5 font-black">إشارة الخطر المحتملة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {manualExt.dataAnalyticsRedFlags.map((da, idx) => (
                      <tr key={idx} className="hover:bg-secondary/40">
                        <td className="p-3 sm:p-3.5 font-bold text-foreground">{da.analysis}</td>
                        <td className="p-3 sm:p-3.5 text-destructive font-semibold">{da.riskSignal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  مؤشرات الأداء وطريقة قراءتها وما يستدعي الفحص
                </h6>
              </div>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm sm:text-base text-right leading-[1.8]">
                  <thead className="bg-primary/10 border-b border-primary/20 text-foreground">
                    <tr>
                      <th className="p-3 sm:p-3.5 font-black">المؤشر</th>
                      <th className="p-3 sm:p-3.5 font-black">طريقة القراءة / المعادلة</th>
                      <th className="p-3 sm:p-3.5 font-black">ما يستدعي الفحص</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {manualExt.kpiFormulasMatrix.map((km, idx) => (
                      <tr key={idx} className="hover:bg-secondary/40">
                        <td className="p-3 sm:p-3.5 font-black text-foreground">{km.kpi}</td>
                        <td className="p-3 sm:p-3.5 font-mono text-sm text-info">{km.formulaOrReading}</td>
                        <td className="p-3 sm:p-3.5 text-foreground/85">{km.whatTriggersAudit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm font-bold text-muted-foreground bg-secondary/50 p-3.5 rounded-xl border border-border leading-[1.8]">
                {manualExt.kpiDisclaimerNote}
              </p>
            </div>
          </div>
        )}

        {resolvedModule === "scenarios_walkthrough" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Zap className="w-5 h-5 text-warning" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  سيناريوهات تطبيقية سريعة من الميدان في {activeSector.title}
                </h6>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {manualExt.rapidFieldScenarios.map((sc, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-gradient-to-br from-card via-card to-primary/[0.04] border border-border space-y-2"
                  >
                    <span className="text-base font-black text-foreground flex items-center gap-2">
                      <Badge className="bg-warning/15 text-foreground border border-warning/30 text-sm font-mono hover:bg-warning/20">
                        #{idx + 1}
                      </Badge>
                      <span>{sc.title}</span>
                    </span>
                    <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                      <strong className="text-primary">خطوة المراجع: </strong>
                      {sc.auditorAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-info/10 border border-info/25 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                    <FileCheck2 className="w-5 h-5 text-info" />
                  </div>
                  <h6 className="text-lg sm:text-xl font-black text-foreground">
                    نموذج توثيق جولة الفهم التطبيقي (Walkthrough Template)
                  </h6>
                </div>
                <div className="flex items-center gap-2 flex-wrap print:hidden">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setWalkthroughDraftsBySector((prev) => ({
                        ...prev,
                        [activeSector.id]: manualExt.walkthroughSample,
                      }))
                    }
                    className="h-9 text-sm font-bold gap-1.5 bg-card border-warning/40 text-foreground hover:bg-warning/10"
                  >
                    <Sparkles className="w-4 h-4 text-warning" />
                    <span>تعبئة مثال واقعي من {activeSector.title}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setWalkthroughDraftsBySector((prev) => ({
                        ...prev,
                        [activeSector.id]: EMPTY_WALKTHROUGH,
                      }))
                    }
                    className="h-9 text-sm font-bold gap-1.5 bg-card"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>مسح</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleCopyWalkthrough}
                    className="h-9 text-sm font-bold gap-1.5 bg-card border-primary/30 text-foreground hover:bg-accent"
                  >
                    <Copy className="w-4 h-4" />
                    <span>نسخ النموذج</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(
                  [
                    { key: "processName", label: "1. اسم العملية", ph: "مثال: شراء صنف وإضافته للمخزون..." },
                    { key: "dateTime", label: "2. التاريخ والوقت", ph: "تاريخ ووقت تتبع المعاملة..." },
                    { key: "parties", label: "3. الأطراف المشاركة", ph: "المنفذون والمراجعون والمعتمدون..." },
                    { key: "systems", label: "4. الأنظمة المستخدمة", ph: "ERP / WMS / POS / بوابة..." },
                    { key: "transactionIds", label: "5. أرقام المعاملات", ph: "طلب الشراء، أمر الشراء، الاستلام، الفاتورة..." },
                    { key: "documents", label: "6. المستندات المراجعة", ph: "المستندات وأرقامها التي تمت مراجعتها..." },
                    { key: "approvalPoints", label: "7. نقاط الاعتماد", ph: "من اعتمد وعلى أي أساس..." },
                    { key: "controls", label: "8. الضوابط والتنبيهات", ph: "الفصل والمطابقة والتنبيهات..." },
                    { key: "exceptions", label: "9. الاستثناءات والفجوات", ph: "الفجوات والأدلة الأولية..." },
                    { key: "followUp", label: "10. خطوات المتابعة", ph: "مستندات أو اختبارات أو مقابلات إضافية..." },
                  ] as const
                ).map((fld) => (
                  <div key={fld.key} className="space-y-1.5">
                    <label className="text-sm font-black text-foreground block">{fld.label}</label>
                    <Input
                      value={activeWalkthroughDraft[fld.key]}
                      onChange={(e) => updateWalkthroughField(fld.key, e.target.value)}
                      placeholder={fld.ph}
                      className="bg-card text-sm sm:text-base leading-[1.8]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  قائمة المستندات المطلوبة عند بدء المهمة (PBC Checklist)
                </h6>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {manualExt.kickoffDocumentsPBC.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-success/10 border border-success/25 flex items-start gap-2.5 text-sm sm:text-base text-foreground/85 leading-[1.8]"
                  >
                    <span className="font-mono font-black text-primary shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {resolvedModule === "glossary_plan" && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <BookMarked className="w-5 h-5" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  قاموس المصطلحات التشغيلية في {activeSector.title}
                </h6>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {manualExt.operationalGlossary.map((g, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-secondary/50 border border-border flex items-start justify-between gap-3"
                  >
                    <span className="font-mono font-black text-sm sm:text-base text-primary shrink-0">
                      {g.term}
                    </span>
                    <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] flex-1">{g.meaning}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <CalendarDays className="w-5 h-5 text-info" />
                </div>
                <h6 className="text-lg sm:text-xl font-black text-foreground">
                  خطة تعلّم وتأهيل المراجع في القطاع خلال 30 يوماً
                </h6>
              </div>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm sm:text-base text-right leading-[1.8]">
                  <thead className="bg-info/10 border-b border-info/25 text-foreground">
                    <tr>
                      <th className="p-3 sm:p-3.5 font-black">الفترة</th>
                      <th className="p-3 sm:p-3.5 font-black">التركيز</th>
                      <th className="p-3 sm:p-3.5 font-black">المخرج المطلوب</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    {manualExt.thirtyDayPlan.map((p, idx) => (
                      <tr key={idx} className="hover:bg-secondary/40">
                        <td className="p-3 sm:p-3.5 font-black text-primary whitespace-nowrap">{p.period}</td>
                        <td className="p-3 sm:p-3.5 font-bold text-foreground">{p.focus}</td>
                        <td className="p-3 sm:p-3.5 text-foreground/85">{p.deliverable}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-success/10 via-card to-warning/10 border border-primary/25 space-y-2">
              <span className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-warning shrink-0" />
                خلاصة مهنية — بوصلة المراجع الداخلي في {activeSector.title}:
              </span>
              <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] font-semibold">
                {manualExt.executiveClosingCompass}
              </p>
            </div>
          </div>
        )}

        {resolvedModule === "risks_fraud_controls" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <SectorRiskCategoryCards
              activeSector={activeSector}
              activeSubSectorId={activeSubSectorId}
              titlePrefixStyle="subnumeric"
            />

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center border border-destructive/25 shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h5 className="text-lg sm:text-xl font-black text-destructive">
                  4. المخاطر المتعلقة بالاحتيال: كيف يكتشفها المراجع وما الدليل والاختبار؟
                </h5>
              </div>
              <div className="space-y-3">
                {activeSector.fraudRisksMatrix.map((fr, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-destructive/10 border border-destructive/25 space-y-2.5"
                  >
                    <span className="font-black text-destructive block text-base sm:text-lg">
                      خطر الاحتيال: {fr.risk}
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 rounded-lg bg-card border border-destructive/20 space-y-1">
                        <span className="text-sm font-black text-foreground block">كيف يكتشفه المراجع:</span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{fr.howToDetect}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-card border border-destructive/20 space-y-1">
                        <span className="text-sm font-black text-foreground block">الأدلة التي يطلبها:</span>
                        <ul className="list-disc pr-5 space-y-1 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                          {fr.evidenceRequired.map((e, i) => (
                            <li key={i}>{e}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-3 rounded-lg bg-card border border-destructive/20 space-y-1">
                        <span className="text-sm font-black text-foreground block">الاختبار الذي ينفذه:</span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{fr.auditTest}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-success/10 border border-success/25 space-y-2.5">
              <h5 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                <span>5. أهم الضوابط الرقابية الأساسية للقطاع</span>
              </h5>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {activeSector.keyControls.map((ctrl, i) => (
                  <li key={i}>{ctrl}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {resolvedModule === "evidence_tests_kpis" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div className="p-4 rounded-xl bg-info/10 border border-info/25 space-y-2.5">
              <h5 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
                <FileText className="w-5 h-5 text-info shrink-0" />
                <span>6. أهم المستندات والسجلات التي يفحصها المراجع في هذا القطاع</span>
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {activeSector.documentsAndRecords.map((doc, i) => (
                  <div key={i} className="p-3 rounded-lg bg-card border border-info/25 font-medium">
                    • {doc}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <h5 className="text-lg sm:text-xl font-black text-foreground">
                  7. اختبارات المراجعة التي يجب تنفيذها
                </h5>
              </div>
              <div
                className={cn(
                  "grid gap-3",
                  activeSector.auditTestsToPerform.length === 2 ||
                    activeSector.auditTestsToPerform.length === 4
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-3"
                )}
              >
                {activeSector.auditTestsToPerform.map((tst, i) => (
                  <div key={i} className="p-4 rounded-xl bg-secondary/50 border border-border space-y-2">
                    <span className="text-base font-black text-primary block">{tst.testName}</span>
                    <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                      <span className="font-bold text-foreground">الهدف: </span>
                      {tst.objective}
                    </p>
                    <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                      <span className="font-bold text-foreground">الدليل: </span>
                      {tst.evidence}
                    </p>
                    <p className="text-sm text-destructive bg-destructive/10 px-2.5 py-1.5 rounded-lg border border-destructive/25 leading-[1.8]">
                      <span className="font-bold">الخطر المرتبط: </span>
                      {tst.linkedRisk}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-success/10 border border-success/25 space-y-2">
                <span className="text-base sm:text-lg font-black text-foreground flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-primary shrink-0" />
                  8أ. مؤشرات الأداء الرئيسية (KPIs)
                </span>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeSector.kpisAndKris.kpis.map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-2">
                <span className="text-base sm:text-lg font-black text-foreground flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
                  8ب. مؤشرات المخاطر الرئيسية (KRIs)
                </span>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeSector.kpisAndKris.kris.map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/25 space-y-2">
              <span className="text-base sm:text-lg font-black text-destructive block">
                12. أخطاء شائعة يجب على المراجع اكتشافها (أو تجنب الوقوع فيها):
              </span>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                {activeSector.commonMistakesToDetect.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {resolvedModule === "findings_qa" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {/* شريط التبديل الفرعي داخل محور الأسئلة وسجل المخاطر والملاحظات */}
            {!questionsOnlyInFindingsQa && (
            <div className="flex items-center gap-2 flex-wrap p-2 rounded-2xl bg-secondary/50 border border-border print:hidden">
              <button
                type="button"
                onClick={() => setFindingsQaSubView("questions")}
                className={cn(
                  "flex-1 min-w-[200px] px-4 py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2",
                  findingsQaSubView === "questions"
                    ? "bg-primary/15 text-primary border border-primary/30 shadow-2xs"
                    : "text-foreground/80 hover:bg-card"
                )}
              >
                <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                <span>بنك الأسئلة التخصصي ({playbook.questions.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setFindingsQaSubView("risk_universe")}
                className={cn(
                  "flex-1 min-w-[200px] px-4 py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2",
                  findingsQaSubView === "risk_universe"
                    ? "bg-info/15 text-foreground border border-info/30 shadow-2xs"
                    : "text-foreground/80 hover:bg-card"
                )}
              >
                <ShieldAlert className="w-4 h-4 text-info shrink-0" />
                <span>سجل المخاطر التطبيقي ومجتمع المراجعة</span>
              </button>
              <button
                type="button"
                onClick={() => setFindingsQaSubView("findings")}
                className={cn(
                  "flex-1 min-w-[170px] px-4 py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2",
                  findingsQaSubView === "findings"
                    ? "bg-warning/15 text-foreground border border-warning/30 shadow-2xs"
                    : "text-foreground/80 hover:bg-card"
                )}
              >
                <ClipboardCheck className="w-4 h-4 text-warning shrink-0" />
                <span>ملاحظات المراجعة ({activeSector.realisticFindings.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setFindingsQaSubView("pro_edge")}
                className={cn(
                  "flex-1 min-w-[190px] px-4 py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2",
                  findingsQaSubView === "pro_edge"
                    ? "bg-accent text-accent-foreground border border-primary/30 shadow-2xs"
                    : "text-foreground/80 hover:bg-card"
                )}
              >
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                <span>مزايا التميز (للجنة • مقارنات • حديثة)</span>
              </button>
            </div>
            )}

            {/* التبويب الفرعي 1: بنك الأسئلة التخصصي عبر 8 محاور */}
            {(questionsOnlyInFindingsQa || findingsQaSubView === "questions") && (
              <div className="space-y-4">
                {/* شريط تصفية المحاور الثمانية */}
                <div className="p-4 rounded-xl bg-card border border-border space-y-3 print:hidden">
                  <div className="flex items-center justify-between flex-wrap gap-2.5">
                    <span className="text-sm sm:text-base font-black text-foreground">
                      تصفية حسب محور المقابلة ({filteredPlaybookQuestions.length} من {playbook.questions.length}):
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        printSectorThemeQuestions(
                          activeSector,
                          selectedTheme === "all"
                            ? "جميع المحاور"
                            : SECTOR_QUESTION_THEMES.find((t) => t.id === selectedTheme)?.label ||
                              "المحور المختار",
                          filteredPlaybookQuestions
                        )
                      }
                      className="h-9 text-sm font-black gap-2 rounded-xl bg-card hover:bg-accent/50 border-primary/30 text-foreground cursor-pointer print:hidden"
                    >
                      <Printer className="w-4 h-4 text-primary" />
                      <span>
                        {selectedTheme === "all"
                          ? `طباعة / PDF جميع الأسئلة (${filteredPlaybookQuestions.length})`
                          : `طباعة / PDF أسئلة المحور (${filteredPlaybookQuestions.length})`}
                      </span>
                    </Button>
                  </div>

                  <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
                    <Input
                      type="text"
                      value={sectorQaSearchQuery}
                      onChange={(e) => setSectorQaSearchQuery(e.target.value)}
                      placeholder="ابحث داخل أسئلة القطاع وإجاباتها الاحترافية..."
                      className="pr-9 pl-9 h-10 text-sm bg-secondary/40 border-border rounded-xl"
                    />
                    {sectorQaSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setSectorQaSearchQuery("")}
                        aria-label="مسح البحث"
                        className="absolute left-3 text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSelectedTheme("all")}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-sm font-black border transition-all cursor-pointer",
                        selectedTheme === "all"
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/60 text-foreground border-border hover:bg-accent"
                      )}
                    >
                      الكل ({playbook.questions.length})
                    </button>
                    {SECTOR_QUESTION_THEMES.map((th) => {
                      const count = playbook.questions.filter((q) => q.theme === th.id).length;
                      if (count === 0) return null;
                      const isActiveTheme = selectedTheme === th.id;
                      return (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => setSelectedTheme(th.id)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-sm font-bold border transition-all cursor-pointer",
                            isActiveTheme
                              ? "bg-primary text-primary-foreground border-primary font-black"
                              : "bg-secondary/60 text-foreground border-border hover:bg-info/10"
                          )}
                        >
                          {th.shortLabel} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* بطاقات الأسئلة المعروضة */}
                <div className="space-y-3.5">
                  {filteredPlaybookQuestions.length === 0 ? (
                    <div className="p-8 rounded-2xl border border-dashed border-border bg-card text-center space-y-3">
                      <p className="text-base font-black text-foreground">
                        لا توجد أسئلة مطابقة لعبارة البحث في هذا المحور
                      </p>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSectorQaSearchQuery("");
                          setSelectedTheme("all");
                        }}
                        className="rounded-xl text-sm font-black cursor-pointer"
                      >
                        عرض جميع الأسئلة ({playbook.questions.length})
                      </Button>
                    </div>
                  ) : null}
                  {filteredPlaybookQuestions.map((pq) => {
                    const themeMeta = SECTOR_QUESTION_THEMES.find((t) => t.id === pq.theme);
                    const isAnswerVisible = Boolean(revealedSectorQa[pq.id]);

                    return (
                      <div
                        key={pq.id}
                        className="p-4 sm:p-5 rounded-2xl border-2 border-primary/20 bg-card space-y-3.5 shadow-sm transition-all"
                      >
                        <div className="space-y-2">
                          <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
                    <Input
                      type="text"
                      value={sectorQaSearchQuery}
                      onChange={(e) => setSectorQaSearchQuery(e.target.value)}
                      placeholder="ابحث داخل أسئلة القطاع وإجاباتها الاحترافية..."
                      className="pr-9 pl-9 h-10 text-sm bg-secondary/40 border-border rounded-xl"
                    />
                    {sectorQaSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setSectorQaSearchQuery("")}
                        aria-label="مسح البحث"
                        className="absolute left-3 text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                            {themeMeta && (
                              <Badge
                                variant="outline"
                                className="text-sm font-black border-info/30 bg-info/10 text-foreground"
                              >
                                {themeMeta.label}
                              </Badge>
                            )}
                          </div>
                          <h6 className="text-base sm:text-lg font-black text-foreground leading-[1.6]">
                            {pq.question}
                          </h6>
                        </div>

                        <div className="pt-1 print:hidden">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setRevealedSectorQa((p) => ({ ...p, [pq.id]: !p[pq.id] }))
                            }
                            className={cn(
                              "h-8 px-3 rounded-lg text-xs sm:text-sm font-black gap-1.5",
                              isAnswerVisible
                                ? "bg-secondary hover:bg-secondary/80 text-foreground border-border"
                                : "bg-primary hover:bg-primary/90 text-primary-foreground border-primary"
                            )}
                          >
                            {isAnswerVisible ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                            <span>{isAnswerVisible ? "إخفاء الإجابة" : "عرض الإجابة"}</span>
                          </Button>
                        </div>

                        <div
                          className={cn(
                            "space-y-3 text-sm sm:text-base animate-in fade-in duration-150",
                            !isAnswerVisible && "hidden print:block"
                          )}
                        >
                          <div className="p-4 rounded-xl bg-gradient-to-br from-success/10 via-card to-info/10 border border-primary/25 space-y-2">
                            <span className="font-black text-primary flex items-center gap-1.5 text-base sm:text-lg">
                              <BookOpen className="w-4 h-4 text-primary shrink-0" />
                              الإجابة النموذجية (وفق المعايير المهنية):
                            </span>
                            <p className="text-foreground/85 leading-[1.8]">{pq.modelAnswer}</p>
                          </div>

                          <div className="p-3.5 rounded-xl bg-warning/10 border border-warning/30 space-y-1.5">
                            <span className="text-sm sm:text-base font-black text-foreground flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-warning shrink-0" />
                              زاوية التميز أمام لجنة المقابلة:
                            </span>
                            <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] font-medium">
                              {pq.auditorEdgeTip}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* التبويب الفرعي 2: سجل المخاطر التطبيقي ومجتمع المراجعة */}
            {!questionsOnlyInFindingsQa && findingsQaSubView === "risk_universe" && (
              <div className="space-y-5 animate-in fade-in duration-150">
                {/* مجتمع المراجعة وأولويات السنة الأولى */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-xl bg-info/10 border border-info/25 space-y-2.5">
                    <span className="font-black text-foreground flex items-center gap-1.5 text-base sm:text-lg">
                      <Layers className="w-4 h-4 text-info shrink-0" />
                      <span>مجتمع المراجعة (Audit Universe) لقطاع {activeSector.title}:</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {playbook.auditUniverseUnits.map((unit, uIdx) => (
                        <Badge
                          key={uIdx}
                          variant="outline"
                          className="bg-card text-foreground border-info/30 font-bold text-sm"
                        >
                          {uIdx + 1}. {unit}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-success/10 border border-success/25 space-y-2.5">
                    <span className="font-black text-foreground flex items-center gap-1.5 text-base sm:text-lg">
                      <Target className="w-4 h-4 text-primary shrink-0" />
                      <span>أولويات خطة السنة الأولى في القطاع ولماذا:</span>
                    </span>
                    <ol className="list-decimal pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                      {playbook.yearOnePriorities.map((pr, pIdx) => (
                        <li key={pIdx}>{pr}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* سجل المخاطر التطبيقي للقطاع (6 مخاطر نموذجية) */}
                <div className="p-4 sm:p-5 rounded-xl bg-card border border-border space-y-3.5">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="space-y-1">
                      <h5 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-destructive shrink-0" />
                        <span>نموذج سجل المخاطر التطبيقي لقطاع {activeSector.title} (المتأصل ← الضابط ← المتبقي)</span>
                      </h5>
                      <p className="text-sm text-muted-foreground leading-[1.8]">
                        نماذج تدريبية توضيحية لربط الخطر بالضابط الحقيقي وتقييم الأثر المتبقي (الدرجة = الاحتمالية × الأثر).
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setShowRiskScale((v) => !v)}
                      className="h-9 text-sm font-black gap-1.5 bg-secondary/50 hover:bg-info/10 border-border text-foreground"
                    >
                      {showRiskScale ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      <span>{showRiskScale ? "إخفاء مقياس 5×5" : "عرض نموذج مقياس تقييم المخاطر (5×5)"}</span>
                    </Button>
                  </div>

                  {showRiskScale && (
                    <div className="p-4 rounded-xl bg-info/10 border border-info/25 space-y-3 animate-in fade-in duration-150">
                      <span className="text-base font-black text-foreground block">
                        مقياس تقييم المخاطر الاسترشادي (1–5) — قابل للمعايرة حسب المنشأة:
                      </span>
                      <div className="overflow-x-auto rounded-lg border border-info/25">
                        <table className="w-full text-sm sm:text-base text-right border-collapse leading-[1.8]">
                          <thead>
                            <tr className="bg-info/15 text-foreground">
                              <th className="p-2.5 border border-info/25 font-black">الدرجة</th>
                              <th className="p-2.5 border border-info/25 font-black">الاحتمالية — وصف إرشادي</th>
                              <th className="p-2.5 border border-info/25 font-black">الأثر — وصف إرشادي</th>
                            </tr>
                          </thead>
                          <tbody>
                            {RISK_RATING_SCALE_5X5.map((row) => (
                              <tr key={row.score} className="bg-card">
                                <td className="p-2.5 border border-info/25 font-mono font-black text-center text-foreground">
                                  {row.score}
                                </td>
                                <td className="p-2.5 border border-info/25 text-foreground/85">{row.likelihoodDesc}</td>
                                <td className="p-2.5 border border-info/25 text-foreground/85">{row.impactDesc}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-sm font-bold text-foreground/85 leading-[1.8]">
                        تصنيف النتيجة (الاحتمالية × الأثر): <span className="text-primary">1–5 منخفض</span> •{" "}
                        <span className="text-warning">6–9 متوسط</span> •{" "}
                        <span className="text-destructive/85">10–15 مرتفع</span> •{" "}
                        <span className="text-destructive">16–25 مرتفع جداً</span> (مع قواعد تصعيد نوعية للمخاطر الحرجة).
                      </p>
                    </div>
                  )}

                  <div className="overflow-x-auto rounded-xl border border-border">
                    <table className="w-full text-right border-collapse text-sm sm:text-base leading-[1.8]">
                      <thead>
                        <tr className="bg-primary text-primary-foreground">
                          <th className="p-3 border border-primary/40 font-black">الخطر التشغيلي / الرقابي</th>
                          <th className="p-3 border border-primary/40 font-black">الفئة</th>
                          <th className="p-3 border border-primary/40 font-black text-center">المتأصل</th>
                          <th className="p-3 border border-primary/40 font-black">الضابط الرئيسي</th>
                          <th className="p-3 border border-primary/40 font-black text-center">المتبقي</th>
                        </tr>
                      </thead>
                      <tbody>
                        {playbook.riskRegisterSample.map((rr, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-card" : "bg-secondary/40"}>
                            <td className="p-3 border border-border font-bold text-foreground">
                              {rr.risk}
                            </td>
                            <td className="p-3 border border-border text-muted-foreground whitespace-nowrap">
                              {rr.category}
                            </td>
                            <td className="p-3 border border-border text-center">
                              <span className="px-2.5 py-1 rounded bg-destructive/10 text-destructive font-mono font-black text-sm whitespace-nowrap">
                                {rr.inherentScore}
                              </span>
                            </td>
                            <td className="p-3 border border-border text-foreground/85">
                              {rr.keyControl}
                            </td>
                            <td className="p-3 border border-border text-center">
                              <span className="px-2.5 py-1 rounded bg-success/10 text-primary font-mono font-black text-sm whitespace-nowrap">
                                {rr.residualScore}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* صيغة التعريف + أخطاء يجب تجنبها في القطاع */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-success/10 via-card to-info/10 border border-primary/25 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-foreground text-base sm:text-lg">
                        صيغة مقترحة للتعريف المهني بنفسك في بداية المقابلة:
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleCopyText(
                            playbook.openingIntroPitch,
                            "تم نسخ صيغة التعريف المهني بنجاح"
                          )
                        }
                        className="h-8 text-sm font-bold gap-1.5 bg-card"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>نسخ</span>
                      </Button>
                    </div>
                    <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] font-medium">
                      «{playbook.openingIntroPitch}»
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/25 space-y-2.5">
                    <span className="font-black text-destructive flex items-center gap-1.5 text-base sm:text-lg">
                      <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />
                      <span>أخطاء ينبغي تجنبها أثناء المقابلة في {activeSector.title}:</span>
                    </span>
                    <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                      {playbook.interviewPitfalls.map((pit, pIdx) => (
                        <li key={pIdx}>{pit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* التبويب الفرعي 3: ملاحظات المراجعة الواقعية */}
            {!questionsOnlyInFindingsQa && findingsQaSubView === "findings" && (
              <div className="space-y-3.5 animate-in fade-in duration-150">
                <h5 className="text-lg sm:text-xl font-black text-foreground">
                  9. أمثلة على ملاحظات مراجعة واقعية في {activeSector.title} (وفق الهيكل الخماسي):
                </h5>
                {activeSector.realisticFindings.map((f, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-xl bg-secondary/40 border border-border space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-base sm:text-lg font-black text-foreground">{f.title}</span>
                      <Badge
                        className={cn(
                          "text-sm font-black border",
                          f.severity === "حرج"
                            ? "bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/20"
                            : f.severity === "مرتفع"
                            ? "bg-warning/15 text-foreground border-warning/30 hover:bg-warning/20"
                            : "bg-info/15 text-foreground border-info/30 hover:bg-info/20"
                        )}
                      >
                        درجة الأهمية: {f.severity}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-sm font-black text-foreground block">1. الحالة (Condition):</span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{f.condition}</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-sm font-black text-foreground block">2. المعيار (Criteria):</span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{f.criteria}</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-sm font-black text-foreground block">3. السبب الجذري (Root Cause):</span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{f.rootCause}</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-sm font-black text-foreground block">4. الأثر والمخاطر (Impact):</span>
                        <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">{f.impact}</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-success/10 border border-success/25 md:col-span-2 space-y-1">
                        <span className="text-sm font-black text-primary block">5. التوصية (Recommendation):</span>
                        <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">{f.recommendation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* التبويب الفرعي 4: مزايا التميز (أسئلة تطرحها على اللجنة • مقارنات • مراجعة حديثة) */}
            {!questionsOnlyInFindingsQa && findingsQaSubView === "pro_edge" && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {/* أ) 5 أسئلة ذكية تطرحها على لجنة المقابلة */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-success/10 via-card to-info/10 border border-primary/25 space-y-3.5">
                  <div className="space-y-1">
                    <h5 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                      <span>1. أسئلة ذكية تطرحها على لجنة المقابلة في قطاع {activeSector.title}</span>
                    </h5>
                    <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                      عندما تسألك اللجنة في نهاية المقابلة «هل لديك أسئلة لنا؟»، اختر سؤالين مما يلي لإبراز عمقك المهني ووعيك الاستراتيجي بالقطاع:
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {smartCommitteeQuestions.map((sq, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-4 rounded-xl bg-card border border-primary/20 flex items-start justify-between gap-3 flex-wrap"
                      >
                        <div className="space-y-1.5 flex-1 min-w-[230px]">
                          <p className="text-base font-black text-foreground leading-[1.6]">
                            {sIdx + 1}. {sq.question}
                          </p>
                          <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                            <strong className="text-primary">لماذا يترك انطباعاً قوياً: </strong>
                            {sq.whyItImpressing}
                          </p>
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleCopyText(sq.question, "تم نسخ السؤال الموجه للجنة")}
                          className="h-8 text-sm font-bold gap-1.5 bg-secondary/50 shrink-0 print:hidden"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ</span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ب) نماذج الإجابة الاحترافية التي تُقنع اللجنة */}
                <div className="space-y-3">
                  <h5 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
                    <Target className="w-5 h-5 text-info shrink-0" />
                    <span>2. نماذج الإجابة الاحترافية التي تُقنع لجنة التوظيف</span>
                  </h5>
                  <div className="space-y-3">
                    {WEAK_VS_STRONG_COMPARISONS.map((cmp, cIdx) => (
                      <div
                        key={cmp.id}
                        className="p-4 rounded-xl bg-card border border-border space-y-3 shadow-2xs"
                      >
                        <span className="font-black text-foreground text-base sm:text-lg block">
                          {cIdx + 1}. {cmp.topic}
                        </span>
                        <div className="p-3.5 rounded-lg bg-success/10 border border-success/25 space-y-1.5">
                          <span className="text-sm font-black text-primary block">
                            الإجابة الاحترافية النموذجية (تُقنع اللجنة):
                          </span>
                          <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                            {cmp.strongAnswer}
                          </p>
                        </div>
                        <p className="text-sm font-bold text-foreground bg-info/10 px-3.5 py-2 rounded-lg border border-info/25 leading-[1.8]">
                          لماذا تنجح هذه الإجابة: {cmp.whyStrongWins}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ج) أسئلة المراجعة الحديثة: الذكاء الاصطناعي، التحليلات، والأمن السيبراني */}
                <div className="space-y-3">
                  <h5 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-primary shrink-0" />
                    <span>3. أسئلة المراجعة الحديثة (AI • تحليلات البيانات • الأمن السيبراني • المراجعة المستمرة)</span>
                  </h5>
                  <div className="space-y-3">
                    {MODERN_AUDIT_TECH_QA.map((mq) => {
                      const isOpen = Boolean(revealedSectorQa[mq.id]);
                      return (
                        <div
                          key={mq.id}
                          className="p-4 sm:p-5 rounded-xl bg-card border border-primary/25 space-y-3"
                        >
                          <div className="space-y-1.5">
                            <Badge variant="outline" className="text-sm font-black bg-accent/60 text-accent-foreground border-primary/30">
                              {mq.topic}
                            </Badge>
                            <h6 className="text-base sm:text-lg font-black text-foreground leading-[1.6]">{mq.question}</h6>
                          </div>

                          <div className="pt-1 print:hidden">
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setRevealedSectorQa((p) => ({ ...p, [mq.id]: !p[mq.id] }))
                              }
                              className={cn(
                                "h-8 px-3 rounded-lg text-xs sm:text-sm font-black gap-1.5",
                                isOpen
                                  ? "bg-secondary hover:bg-secondary/80 text-foreground border-border"
                                  : "bg-primary hover:bg-primary/90 text-primary-foreground border-primary"
                              )}
                            >
                              {isOpen ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                              <span>{isOpen ? "إخفاء الإجابة" : "عرض الإجابة"}</span>
                            </Button>
                          </div>

                          <div className={cn("space-y-2.5", !isOpen && "hidden print:block")}>
                            <p className="p-3.5 rounded-lg bg-success/10 border border-success/25 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                              {mq.modelAnswer}
                            </p>
                            <p className="p-3 rounded-lg bg-warning/10 border border-warning/30 text-sm sm:text-base text-foreground/90 font-medium leading-[1.8]">
                              <strong className="text-foreground">زاوية التميز: </strong>
                              {mq.auditorEdgeTip}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {resolvedModule === "sector_case" && (
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-card via-card to-primary/[0.04] border border-primary/25 space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <h5 className="text-lg sm:text-xl font-black text-foreground">
                  11. {activeSector.integratedCaseStudy.title}
                </h5>
              </div>
              {isSectorCaseDone && (
                <Badge className="bg-success/15 text-primary border border-primary/30 font-bold text-sm hover:bg-success/20">
                  مكتملة في مختبر الحالات ✓
                </Badge>
              )}
            </div>

            <p className="text-sm sm:text-base text-foreground/85 leading-[1.8] bg-card p-4 rounded-xl border border-border">
              <span className="font-black text-foreground">وصف الحالة: </span>
              {activeSector.integratedCaseStudy.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-card border border-border space-y-1.5">
                <span className="text-base font-black text-foreground block">المعلومات المتاحة:</span>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeSector.integratedCaseStudy.availableInfo.map((inf, i) => (
                    <li key={i}>{inf}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/25 space-y-1.5">
                <span className="text-base font-black text-destructive block">المخاطر المحتملة:</span>
                <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                  {activeSector.integratedCaseStudy.potentialRisks.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-2">
              <span className="text-base font-black text-foreground flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-warning shrink-0" />
                أسئلة المقابلة على الحالة:
              </span>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 font-semibold leading-[1.8]">
                {activeSector.integratedCaseStudy.interviewQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            {onOpenCaseInLab && (
              <div className="p-4 rounded-xl bg-card border-2 border-primary/30 flex items-center justify-between flex-wrap gap-3">
                <div className="space-y-1">
                  <span className="font-black text-foreground text-base block">
                    الحل النموذجي الكامل وصياغة الملاحظة والتدريب الذاتي موجودة في مختبر الحالات العملية
                  </span>
                  <span className="text-sm text-muted-foreground block leading-[1.8]">
                    يتضمن إجراءات المراجعة، الأدلة المطلوبة، النتيجة المتوقعة، الملاحظة الخماسية، والتوصية الاستراتيجية دون تكرار.
                  </span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onOpenCaseInLab(activeSector.integratedCaseStudy.id)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground border border-primary font-black text-sm gap-1.5 h-10 px-4"
                >
                  <span>افتح الحل الكامل في الحالات العملية للقطاع</span>
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>
      )}

      {/* شريط التنقل السفلي بين محاور القطاع */}
      {!cleanMode && !forcedModule && (
      <div className="flex items-center justify-between flex-wrap gap-2.5 text-sm print:hidden">
        <div>
          {prevMod ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => handleOpenModule(prevMod.key)}
              className="h-9 text-sm font-bold gap-1.5 bg-card hover:bg-accent border-primary/25 text-foreground"
            >
              <ArrowRight className="w-4 h-4 text-primary" />
              <span>السابق: {prevMod.title}</span>
            </Button>
          ) : (
            <span className="text-muted-foreground font-bold">بداية محاور القطاع</span>
          )}
        </div>

        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={handleBackToMenu}
          className="h-9 text-sm font-black text-primary hover:bg-accent"
        >
          جميع محاور {activeSector.title} ({activeModIdx + 1} / {SECTOR_MODULES.length})
        </Button>

            <div>
              {nextMod && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleOpenModule(nextMod.key)}
                  className="h-9 text-sm font-black gap-1.5 bg-accent/60 hover:bg-accent text-accent-foreground border-primary/30"
                >
                  <span>التالي: {nextMod.title}</span>
                  <ArrowLeft className="w-4 h-4 text-primary" />
                </Button>
              )}
            </div>
          </div>
      )}
    </div>
  );
}
