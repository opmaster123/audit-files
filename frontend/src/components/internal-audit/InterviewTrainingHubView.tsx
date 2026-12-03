// src/components/internal-audit/InterviewTrainingHubView.tsx
import React, { Suspense, lazy, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Building2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Loader2,
  Maximize2,
  Mic2,
  Printer,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  ALL_QA_BY_SECTION,
  ALL_SECTORS_GUIDES,
  ALL_SUB_SECTORS,
  SectorId,
  getSubSectorById,
  getSubSectorsForSector,
  resolveEffectiveFamousRisks,
  resolveEffectivePlaybook,
  resolveEffectiveSectorGuide,
} from "@/data/interviewTraining";
import InterviewWorkstationLightbox, {
  WorkstationLightboxItem,
} from "./interview-training/InterviewWorkstationLightbox";
import SectorGroupedSelector from "./interview-training/SectorGroupedSelector";
import FullSectorPackPrintModal from "./interview-training/FullSectorPackPrintModal";
import { printSectorOperatingGuide } from "./interview-training/sectorPrintExporter";

const SectorAuditGuideSection = lazy(() => import("./interview-training/SectorAuditGuideSection"));
const OperationalCyclesSection = lazy(() => import("./interview-training/OperationalCyclesSection"));
const InterviewQAExplorer = lazy(() => import("./interview-training/InterviewQAExplorer"));
const CaseStudiesLabSection = lazy(() => import("./interview-training/CaseStudiesLabSection"));
const SectorRisksControlsSection = lazy(
  () => import("./interview-training/SectorRisksControlsSection")
);
const SectorFraudCasesSection = lazy(() => import("./interview-training/SectorFraudCasesSection"));
const AchievementsBuilderSection = lazy(
  () => import("./interview-training/AchievementsBuilderSection")
);
const ElevatorPitchBuilderSection = lazy(
  () => import("./interview-training/ElevatorPitchBuilderSection")
);
const FullPanelExamSection = lazy(() => import("./interview-training/FullPanelExamSection"));

function PillarLoadingFallback() {
  return (
    <Card className="p-8 rounded-3xl border border-border bg-card flex items-center justify-center gap-3 text-sm font-bold text-muted-foreground">
      <Loader2 className="w-5 h-5 animate-spin text-primary" />
      <span>جاري تجهيز محتوى القسم...</span>
    </Card>
  );
}

export interface InterviewTrainingHubViewProps {
  onReturnToOverview?: () => void;
  onFocusedModeChange?: (isFocused: boolean) => void;
}

type MainHubKey =
  | "sector_ops"
  | "sector_qa"
  | "sector_risks"
  | "sector_fraud"
  | "sector_achievements";

type SectorOpsTab = "overview" | "departments" | "cycles";
type QaTopicFilter =
  | "sector_qa"
  | "core_exec"
  | "financial_fraud_reports"
  | "behavioral"
  | "cases"
  | "panel_exam";
type AchievementsTab = "achievements" | "pitch";

const LEGACY_MASTERED_KEY = "khutta_interview_mastered_items_v1";
const MASTERED_V2_STORAGE_KEY = "khutta_interview_mastered_v2";
const ACTIVE_SECTOR_STORAGE_KEY = "khutta_interview_active_sector_v1";
const ACTIVE_SUB_SECTOR_STORAGE_KEY = "khutta_interview_active_subsector_v1";

function loadInitialMasteredBySector(): Record<string, boolean> {
  try {
    const savedV2 = localStorage.getItem(MASTERED_V2_STORAGE_KEY);
    if (savedV2) {
      return JSON.parse(savedV2);
    }
    const legacyRaw = localStorage.getItem(LEGACY_MASTERED_KEY);
    if (!legacyRaw) return {};

    const legacyMap = JSON.parse(legacyRaw) as Record<string, boolean>;
    const migrated: Record<string, boolean> = {};
    const sectorByCaseId = new Map<string, SectorId>(
      ALL_SECTORS_GUIDES.map((s) => [s.integratedCaseStudy.id, s.id])
    );

    Object.entries(legacyMap).forEach(([id, val]) => {
      if (!val) return;
      if (id.startsWith("sector-")) {
        const secId = id.replace("sector-", "") as SectorId;
        migrated[`${secId}::${id}`] = true;
      } else if (sectorByCaseId.has(id)) {
        const secId = sectorByCaseId.get(id)!;
        migrated[`${secId}::${id}`] = true;
      } else {
        migrated[`retail_commerce::${id}`] = true;
      }
    });
    return migrated;
  } catch {
    return {};
  }
}

export default function InterviewTrainingHubView({
  onReturnToOverview: _onReturnToOverview,
  onFocusedModeChange,
}: InterviewTrainingHubViewProps) {
  const [activeKey, setActiveKey] = useState<MainHubKey | null>(null);
  const [sectorOpsTab, setSectorOpsTab] = useState<SectorOpsTab>("overview");
  const [qaFilter, setQaFilter] = useState<QaTopicFilter>("sector_qa");
  const [achievementsTab, setAchievementsTab] = useState<AchievementsTab>("achievements");

  const [selectedSubSectorId, setSelectedSubSectorId] = useState<string>(() => {
    try {
      const savedSub = localStorage.getItem(ACTIVE_SUB_SECTOR_STORAGE_KEY);
      if (savedSub && getSubSectorById(savedSub)) {
        return savedSub;
      }
      const savedLegacySector = localStorage.getItem(
        ACTIVE_SECTOR_STORAGE_KEY
      ) as SectorId | null;
      if (savedLegacySector) {
        const firstSub = getSubSectorsForSector(savedLegacySector)[0];
        if (firstSub) return firstSub.id;
      }
    } catch {
      // ignore
    }
    return ALL_SUB_SECTORS[0].id;
  });

  const [selectedLabCaseId, setSelectedLabCaseId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<WorkstationLightboxItem | null>(null);
  const [isFullPackModalOpen, setIsFullPackModalOpen] = useState<boolean>(false);

  const [masteredBySector, setMasteredBySector] = useState<Record<string, boolean>>(
    loadInitialMasteredBySector
  );

  useEffect(() => {
    onFocusedModeChange?.(activeKey !== null);
    return () => {
      onFocusedModeChange?.(false);
    };
  }, [activeKey, onFocusedModeChange]);

  const activeSubSector = useMemo(
    () => getSubSectorById(selectedSubSectorId) || ALL_SUB_SECTORS[0],
    [selectedSubSectorId]
  );

  const selectedSectorId: SectorId = activeSubSector.parentSectorId;

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_SECTOR_STORAGE_KEY, selectedSectorId);
      localStorage.setItem(ACTIVE_SUB_SECTOR_STORAGE_KEY, activeSubSector.id);
    } catch {
      // ignore
    }
  }, [selectedSectorId, activeSubSector.id]);

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_V2_STORAGE_KEY, JSON.stringify(masteredBySector));
    } catch {
      // ignore
    }
  }, [masteredBySector]);

  const baseSector = useMemo(() => {
    return (
      ALL_SECTORS_GUIDES.find((s) => s.id === selectedSectorId) ||
      ALL_SECTORS_GUIDES[0]
    );
  }, [selectedSectorId]);

  const resolvedSubSectorId = activeSubSector.id;

  const activeSector = useMemo(() => {
    return resolveEffectiveSectorGuide(baseSector, resolvedSubSectorId);
  }, [baseSector, resolvedSubSectorId]);

  const handleSelectSubSector = (newSubSectorId: string) => {
    setSelectedSubSectorId(newSubSectorId);
    setSelectedLabCaseId(null);
  };

  const handleSelectSector = (newSectorId: SectorId) => {
    const targetSubId =
      getSubSectorsForSector(newSectorId)[0]?.id || ALL_SUB_SECTORS[0].id;
    handleSelectSubSector(targetSubId);
  };

  const activeSectorMasteredMap = useMemo(() => {
    const prefix = `${resolvedSubSectorId}::`;
    const map: Record<string, boolean> = {};
    Object.entries(masteredBySector).forEach(([compositeKey, val]) => {
      if (val && compositeKey.startsWith(prefix)) {
        map[compositeKey.slice(prefix.length)] = true;
      }
    });
    return map;
  }, [masteredBySector, resolvedSubSectorId]);

  const toggleMastered = (id: string) => {
    const compositeKey = `${resolvedSubSectorId}::${id}`;
    setMasteredBySector((prev) => ({ ...prev, [compositeKey]: !prev[compositeKey] }));
  };

  const sectorQuestionsCount = useMemo(
    () => resolveEffectivePlaybook(activeSector.id, resolvedSubSectorId).questions.length,
    [activeSector.id, resolvedSubSectorId]
  );

  const sectorFamousRisksCount = useMemo(() => {
    const risks = resolveEffectiveFamousRisks(activeSector.id, resolvedSubSectorId);
    return risks.strategic.length + risks.operational.length + risks.financial.length;
  }, [activeSector.id, resolvedSubSectorId]);

  const coreAndExecItems = useMemo(
    () => [
      ...ALL_QA_BY_SECTION[1],
      ...ALL_QA_BY_SECTION[2],
      ...ALL_QA_BY_SECTION[3],
      ...ALL_QA_BY_SECTION[4],
    ],
    []
  );

  const financialFraudReportItems = useMemo(
    () => [
      ...ALL_QA_BY_SECTION[5],
      ...ALL_QA_BY_SECTION[8],
      ...ALL_QA_BY_SECTION[9],
    ],
    []
  );

  // موجّه موحّد يدعم كافة الروابط الداخلية والموروثة بدون تشتيت
  const handleNavigateTarget = (target: string) => {
    if (target === "train:sector" || target === "sec6") {
      setActiveKey("sector_ops");
      setSectorOpsTab(target === "sec6" ? "cycles" : "overview");
    } else if (target === "sec7" || target === "train:practice:sector_qa") {
      setActiveKey("sector_qa");
      setQaFilter("sector_qa");
    } else if (
      target === "train:practice" ||
      target === "train:practice:foundations" ||
      target === "train:practice:execution" ||
      target === "sec1" ||
      target === "sec2" ||
      target === "sec3" ||
      target === "sec4"
    ) {
      setActiveKey("sector_qa");
      setQaFilter("core_exec");
    } else if (
      target === "train:practice:financial" ||
      target === "train:practice:fraud_reports" ||
      target === "sec5" ||
      target === "sec9"
    ) {
      setActiveKey("sector_qa");
      setQaFilter("financial_fraud_reports");
    } else if (target === "sec8") {
      setActiveKey("sector_fraud");
    } else if (target === "train:practice:behavioral" || target === "sec10") {
      setActiveKey("sector_qa");
      setQaFilter("behavioral");
    } else if (target === "train:practice:cases" || target === "sec11") {
      setActiveKey("sector_qa");
      setQaFilter("cases");
    } else if (target === "interview_kit:achievements" || target === "achievements") {
      setActiveKey("sector_achievements");
      setAchievementsTab("achievements");
    } else if (
      target === "interview_kit:pitch" ||
      target === "elevator_pitch" ||
      target === "interview_kit:war_sheet" ||
      target === "cheat_sheet" ||
      target === "quality"
    ) {
      setActiveKey("sector_achievements");
      setAchievementsTab("pitch");
    } else if (
      target === "interview_room:panel_exam" ||
      target === "full_panel_exam" ||
      target === "interview_room" ||
      target === "mock_interview" ||
      target === "interview_room:sector_drill"
    ) {
      setActiveKey("sector_qa");
      setQaFilter("panel_exam");
    } else {
      setActiveKey("sector_ops");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const mainNavKeys: {
    key: MainHubKey;
    label: string;
    description: string;
    icon: React.ElementType;
    thumbnailSrc: string;
    thumbnailAlt: string;
    workstationContext: string;
    learningObjectives: string[];
    practicalOutputs: string[];
  }[] = [
    {
      key: "sector_ops",
      label: "1. كيف يعمل القطاع",
      description: "نموذج العمل، سلسلة القيمة، الإدارات وترابطها، والدورات التشغيلية + طباعة PDF.",
      icon: Workflow,
      thumbnailSrc: "/images/audit-map/step-4-processes.webp",
      thumbnailAlt: "خريطة كيف يعمل القطاع وسلسلة القيمة التشغيلية",
      workstationContext: `تفكيك كامل لكيفية تشغيل ${activeSector.title} من البداية للنهاية وربط كل إدارة بمخرجاتها الرقابية.`,
      learningObjectives: [
        "استيعاب مراحل سلسلة القيمة ومدخلات ومخرجات كل مرحلة تشغيلية.",
        "فهم مصادر الإيراد ومحركات التكلفة والأنظمة التقنية الحاكمة للقطاع.",
        "إتقان خريطة الإدارات وتداخل المهام والدورات التشغيلية أمام لجنة التوظيف.",
      ],
      practicalOutputs: [
        "دليل تشغيل تفصيلي قابل للطباعة أو الحفظ بصيغة PDF.",
        "ملخص عملي لنقاط الربط الحرجة بين العمليات والمالية والأنظمة.",
      ],
    },
    {
      key: "sector_qa",
      label: "2. أسئلة القطاع",
      description: `8 محاور تخصصية × 10 أسئلة (${sectorQuestionsCount} سؤالاً)، الحالات العملية، الأساسيات، واختبار اللجنة (6 جولات).`,
      icon: BrainCircuit,
      thumbnailSrc: "/images/audit-map/step-10-simulators.webp",
      thumbnailAlt: "محاكاة أسئلة المقابلة التخصصية واختبار اللجنة",
      workstationContext: `محطة التدريب على أسئلة لجنة التوظيف وإجاباتها الاحترافية والحالات الميدانية داخل ${activeSector.title}.`,
      learningObjectives: [
        "استعراض السؤال ثم إظهار الإجابة الاحترافية النموذجية وزاوية التميز لكل سؤال.",
        "ربط كل سؤال بأدلة الإثبات والاختبارات الميدانية الفعلية للقطاع.",
        "خوض محاكاة اختبار اللجنة من 6 جولات متدرجة واستعراض الإجابات الاحترافية النموذجية.",
      ],
      practicalOutputs: [
        "إجابات احترافية متزنة تثبت عمق فهمك التخصصي في القطاع.",
        "جاهزية متكاملة للجولات الست الأساسية في مقابلة اللجنة الوظيفية.",
      ],
    },
    {
      key: "sector_risks",
      label: "3. المخاطر والضوابط",
      description: "المخاطر الاستراتيجية والتشغيلية والمالية، الضوابط، سجل المخاطر، وملاحظات 5Cs + PDF.",
      icon: ShieldCheck,
      thumbnailSrc: "/images/audit-map/step-5-controls.webp",
      thumbnailAlt: "خريطة المخاطر والضوابط وسجل المخاطر 5 في 5",
      workstationContext: `تحليل المخاطر الجوهرية في ${activeSector.title} وربط كل خطر بالضابط الوقائي واختبار المراجعة الميداني.`,
      learningObjectives: [
        "التمييز الدقيق بين المخاطر الاستراتيجية والتشغيلية والمالية في القطاع.",
        "ربط كل خطر بضابطه الرقابي والأدلة المطلوبة للتحقق من فاعليته.",
        "استعراض سجل المخاطر الكامن والمتبقي ونماذج ملاحظات 5Cs الجاهزة.",
      ],
      practicalOutputs: [
        "مصفوفة المخاطر والضوابط واختبارات الفحص قابلة للطباعة/PDF.",
        "قدرة فورية على صياغة الملاحظة بالهيكل الخماسي أثناء المقابلة.",
      ],
    },
    {
      key: "sector_fraud",
      label: "4. حالات الاحتيال",
      description: "أشهر سيناريوهات الاحتيال في القطاع، مؤشرات الاشتباه، الأدلة، والاختبارات + PDF.",
      icon: Scale,
      thumbnailSrc: "/images/audit-map/step-9-fraud.webp",
      thumbnailAlt: "محطة كشف حالات الاحتيال وجمع الأدلة الجنائية",
      workstationContext: `تشخيص أنماط التلاعب والاحتيال الخاصة بـ${activeSector.title} وحدود دور المراجع بين الاشتباه والإثبات.`,
      learningObjectives: [
        "التعرف على مؤشرات الخطر الحمراء (Red Flags) الخاصة بكل نشاط في القطاع.",
        "تحديد السجلات الرقمية والمستندات القاطعة اللازمة لإثبات الثغرة.",
        "ضبط الإجابة المهنية حول حدود المراجع الداخلي وفق معايير الحوكمة.",
      ],
      practicalOutputs: [
        "ملف سيناريوهات الاحتيال وطرق الاكتشاف والأدلة جاهز للطباعة/PDF.",
        "ثقة كاملة عند مناقشة اللجنة في ملفات التلاعب والاختلاس.",
      ],
    },
    {
      key: "sector_achievements",
      label: "5. الإنجازات المهنية",
      description: "5 محاور مهنية × إنجازان حقيقيان لكل محور (10 حالات كاملة) + التعريف الشخصي في 60 ثانية.",
      icon: Award,
      thumbnailSrc: "/images/audit-map/step-14-capstone.webp",
      thumbnailAlt: "منصة صياغة الإنجازات المهنية والتعريف الشخصي في 60 ثانية",
      workstationContext: `تجهيز 10 إنجازات مهنية قطاعية موزعة على 5 محاور احترافية وتعريف شخصي خلال 60 ثانية لـ${activeSector.title}.`,
      learningObjectives: [
        "بناء قصة الإنجاز وفق التحدي والإجراء والدور الشخصي والنتيجة والقيمة المؤسسية.",
        "الاستعداد الذهني لأسئلة المتابعة والتشكيك المتوقعة من مدير المراجعة واللجنة.",
        "إتقان إلقاء التعريف المهني (Elevator Pitch) ضمن الإطار الزمني (45–65 ثانية).",
      ],
      practicalOutputs: [
        "10 حالات إنجاز كاملة ومخصصة للقطاع عبر 5 محاور جاهزة للطباعة PDF.",
        "نص تعريفي محفوظ لكل قطاع يعزز حضورك في الدقائق الثلاث الأولى.",
      ],
    },
  ];

  const activeNavMeta = mainNavKeys.find((k) => k.key === activeKey) || null;

  const handleOpenPillar = (key: MainHubKey) => {
    setActiveKey(key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReturnToHubMenu = () => {
    setActiveKey(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openHeroLightbox = () => {
    setLightboxItem({
      id: "hero-workstation",
      title: `محاكاة لجنة التوظيف — ${activeSector.title}`,
      subtitle: activeSector.businessModelSummary,
      imageSrc: "/images/audit-map/interview-panel-hero.webp",
      imageAlt: "بيئة مقابلة المراجع الداخلي أمام لجنة التوظيف",
      sectorTitle: activeSector.title,
      workstationContext: `تغطية شاملة لمحاور التقييم الخمسة التي تختبرها لجان التوظيف في ${activeSector.title}.`,
      learningObjectives: [
        "توحيد فهمك لنموذج تشغيل القطاع واللوائح والأنظمة الحاكمة له قبل المقابلة.",
        "ربط كل سؤال مقابلة أو خطر تشغيلي باختبار مراجعة ميداني ودليل إثبات محدد.",
        "تقديم إنجازاتك المهنية السابقة بلغة الأثر المؤسسي والقيمة المضافة.",
      ],
      practicalOutputs: [
        `${activeSector.auditTestsToPerform.length} اختبارات مراجعة ميدانية و${activeSector.fraudRisksMatrix.length} سيناريوهات احتيال متخصصة.`,
        `${sectorQuestionsCount} سؤالاً قطاعياً عبر 8 محاور + ${sectorFamousRisksCount} خطراً مصنّفاً + 10 إنجازات مهنية + حقيبة PDF شاملة.`,
      ],
      actionLabel: "الدخول إلى 1. كيف يعمل القطاع",
      onAction: () => handleOpenPillar("sector_ops"),
    });
  };

  return (
    <div className="interview-hub-modern space-y-5 pb-10" dir="rtl">
      {activeKey === null ? (
        <>
          {/* =========================================================================
              الوضع 1: الشاشة الرئيسية الفاخرة للأركان الخمسة
             ========================================================================= */}
          <Card className="relative overflow-visible p-5 sm:p-6 lg:p-7 rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-md">
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />
              <div
                aria-hidden="true"
                className="absolute -top-24 -left-24 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
              />
            </div>

            <div className="relative space-y-5">
              {/* شريط الحالة وطباعة الحقيبة الكاملة */}
              <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-border/70">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-black">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary animate-pulse" />
                  </span>
                  <span>منصة التأهيل التفاعلي للمقابلات • {ALL_SUB_SECTORS.length} قطاعاً متخصصاً</span>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setIsFullPackModalOpen(true)}
                    className="h-9 px-3.5 rounded-xl text-xs sm:text-sm font-black gap-1.5 bg-card hover:bg-accent border-primary/30 text-foreground cursor-pointer print:hidden"
                  >
                    <Printer className="w-4 h-4 text-primary" />
                    <span>طباعة حقيبة القطاع PDF</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                <div className="lg:col-span-8 flex flex-col justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5">
                      <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-foreground leading-snug">
                        تأهيل المراجع الداخلي لاجتياز المقابلة الوظيفية
                      </h1>
                      <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                        اختر القطاع المستهدف، ثم افتح أي ركن من الأركان الخمسة أدناه للدخول إلى مساحته المخصصة واستعراض المحتوى والأدلة بوضوح كامل.
                      </p>
                    </div>
                  </div>

                  {/* منتقي القطاع المصنّف والقابل للبحث */}
                  <SectorGroupedSelector
                    activeSubSectorId={activeSubSector.id}
                    onSelectSubSector={handleSelectSubSector}
                  />

                  {/* شريط مؤشرات القطاع الدقيقة */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      {
                        label: "أسئلة متخصصة",
                        value: `${sectorQuestionsCount}`,
                        icon: BrainCircuit,
                      },
                      {
                        label: "مخاطر مصنّفة",
                        value: `${sectorFamousRisksCount}`,
                        icon: ShieldCheck,
                      },
                      {
                        label: "حالات احتيال",
                        value: `${activeSector.fraudRisksMatrix.length}`,
                        icon: Scale,
                      },
                      {
                        label: "إنجازات مهنية",
                        value: "10",
                        icon: Award,
                      },
                    ].map((stat) => {
                      const StatIcon = stat.icon;
                      return (
                        <div
                          key={stat.label}
                          className="p-3 rounded-2xl bg-secondary/50 border border-border/80 flex items-center gap-2.5"
                        >
                          <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                            <StatIcon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-base sm:text-lg font-black text-foreground font-data block leading-none">
                              {stat.value}
                            </span>
                            <span className="text-xs font-bold text-muted-foreground block mt-1 truncate">
                              {stat.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* بطاقة الصورة التفاعلية على يسار الشاشة بحجم متناسب */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                  <button
                    type="button"
                    onClick={openHeroLightbox}
                    className="group relative h-[185px] sm:h-[210px] lg:h-[220px] w-full rounded-2xl overflow-hidden border border-primary/20 bg-secondary shadow-sm cursor-pointer text-right focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <img
                      src="/images/audit-map/interview-panel-hero.webp"
                      alt="تأهيل المراجع الداخلي لاجتياز المقابلات الوظيفية"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm border border-border/80 text-foreground text-xs font-black shadow-xs group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>معاينة</span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-3.5 space-y-0.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary-foreground/90">
                        <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
                        <span>{activeSector.title}</span>
                      </span>
                      <p className="text-sm font-black text-primary-foreground leading-snug truncate">
                        محاكاة عملية لواقع لجنة التوظيف
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </Card>

          {/* شبكة البينتو المتوازنة للأركان الخمسة مع صور معاينة مصغرة متناسبة */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4">
            {mainNavKeys.map((item, idx) => {
              const Icon = item.icon;
              const bentoSpan =
                idx < 3
                  ? "xl:col-span-2"
                  : idx === 3
                  ? "xl:col-span-3"
                  : "md:col-span-2 xl:col-span-3";

              return (
                <div
                  key={item.key}
                  onClick={() => handleOpenPillar(item.key)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenPillar(item.key);
                    }
                  }}
                  className={cn(
                    "relative group rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/[0.04] hover:border-primary/40 hover:shadow-md transition-all shadow-sm overflow-hidden flex flex-col justify-between cursor-pointer text-right focus:outline-none focus:ring-2 focus:ring-primary",
                    bentoSpan
                  )}
                >
                  <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      {/* اليمين: الأيقونة والعنوان والوصف بخط واضح مريح */}
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <h3 className="text-lg sm:text-xl font-black text-foreground group-hover:text-primary transition-colors leading-snug">
                            {item.label}
                          </h3>
                          <p className="text-base text-foreground/85 leading-[1.8]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* اليسار: صورة مصغرة متناسبة مع زر تكبير المعاينة */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxItem({
                            id: item.key,
                            title: item.label,
                            subtitle: item.description,
                            imageSrc: item.thumbnailSrc,
                            imageAlt: item.thumbnailAlt,
                            sectorTitle: activeSector.title,
                            workstationContext: item.workstationContext,
                            learningObjectives: item.learningObjectives,
                            practicalOutputs: item.practicalOutputs,
                            actionLabel: `فتح ${item.label}`,
                            onAction: () => handleOpenPillar(item.key),
                          });
                        }}
                        className="group/thumb relative w-24 h-20 sm:w-28 sm:h-24 shrink-0 rounded-xl overflow-hidden border border-border/80 bg-secondary cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary shadow-2xs"
                        aria-label={`معاينة تفاصيل ${item.label}`}
                      >
                        <img
                          src={item.thumbnailSrc}
                          alt={item.thumbnailAlt}
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/thumb:scale-105" loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                        <span className="absolute bottom-1.5 inset-x-1.5 inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-md bg-card/90 backdrop-blur-sm text-foreground text-xs font-black group-hover/thumb:bg-primary group-hover/thumb:text-primary-foreground transition-colors">
                          <Maximize2 className="w-3 h-3 shrink-0" />
                          <span>معاينة</span>
                        </span>
                      </button>
                    </div>

                    <div className="pt-3 border-t border-border/70 flex items-center justify-between text-sm font-black text-primary w-full gap-2">
                      <span className="text-xs font-bold text-muted-foreground truncate max-w-[65%]">
                        {activeSector.title}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        <span>فتح القسم</span>
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          {/* =========================================================================
              الوضع 2: الصفحة المخصصة للقسم المختار فقط (مع سهم العودة ومبدل الخط)
             ========================================================================= */}
          <div className="sticky top-2 z-30 p-3 sm:p-3.5 rounded-2xl border border-primary/30 bg-card/95 backdrop-blur-md shadow-sm flex items-center justify-between flex-wrap gap-3 print:hidden">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Button
                type="button"
                size="sm"
                onClick={handleReturnToHubMenu}
                className="min-h-10 py-1.5 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-sm gap-2 shadow-xs cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span>العودة إلى أركان المقابلات</span>
              </Button>

              {activeNavMeta && (
                <span className="inline-flex items-center gap-2 text-sm font-black text-foreground px-3 py-1.5 rounded-xl bg-accent border border-primary/20">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                  <span>{activeNavMeta.label}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <SectorGroupedSelector
                activeSubSectorId={activeSubSector.id}
                onSelectSubSector={handleSelectSubSector}
                compact
              />

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setIsFullPackModalOpen(true)}
                className="min-h-10 px-3 rounded-xl text-xs sm:text-sm font-black gap-1.5 bg-card hover:bg-accent border-primary/30 text-foreground cursor-pointer"
              >
                <Printer className="w-4 h-4 text-primary" />
                <span className="hidden md:inline">حقيبة القطاع PDF</span>
              </Button>
            </div>
          </div>

          {/* ترويسة الطباعة النظيفة */}
          <div className="hidden print:block border-b-2 border-emerald-800 pb-3 mb-4">
            <div className="flex items-center justify-between gap-3 pb-2 mb-2 border-b border-emerald-200">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo-pic-nobg.png"
                  alt="خُطى للاستشارات والتدريب"
                  className="w-9 h-9 object-contain shrink-0"
                />
                <span className="text-base font-black text-emerald-950">
                  خُطى للاستشارات والتدريب
                </span>
              </div>
              <span
                dir="ltr"
                className="text-xs font-bold text-emerald-900 tracking-wide whitespace-nowrap"
              >
                Khuta Consulting &amp; Training
              </span>
            </div>
            <p className="text-xs font-bold text-slate-600">
              تأهيل المراجع الداخلي لاجتياز المقابلات الوظيفية
            </p>
            <h1 className="text-xl font-black text-slate-900">
              {activeSector.title}
            </h1>
          </div>

          {/* 1. كيف يعمل القطاع بشكل تفصيلي */}
          {activeKey === "sector_ops" && (
            <div className="space-y-4">
              <Card className="p-3 sm:p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between flex-wrap gap-2.5 print:hidden shadow-2xs">
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { key: "overview" as SectorOpsTab, label: "1. دليل التشغيل التفصيلي", icon: Building2 },
                    { key: "departments" as SectorOpsTab, label: "2. الإدارات وترابطها", icon: Compass },
                    { key: "cycles" as SectorOpsTab, label: "3. الدورات التشغيلية من البداية للنهاية", icon: Workflow },
                  ].map((st) => {
                    const Icon = st.icon;
                    const active = sectorOpsTab === st.key;
                    return (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => setSectorOpsTab(st.key)}
                        className={cn(
                          "px-3.5 py-2 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center gap-2",
                          active
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "bg-secondary/75 text-foreground/80 hover:bg-accent hover:text-primary"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{st.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => printSectorOperatingGuide(activeSector, resolvedSubSectorId)}
                    className="h-9 text-sm font-black gap-1.5 rounded-xl bg-card hover:bg-accent border-primary/30 text-foreground cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-primary" />
                    <span>طباعة / PDF الدليل</span>
                  </Button>
                </div>
              </Card>

              <Suspense fallback={<PillarLoadingFallback />}>
                {sectorOpsTab === "cycles" ? (
                  <OperationalCyclesSection
                    activeSector={activeSector}
                    masteredIds={activeSectorMasteredMap}
                    onToggleMastered={toggleMastered}
                    onJumpToSectorGuide={(secId) => {
                      handleSelectSector(secId);
                      setSectorOpsTab("overview");
                    }}
                  />
                ) : (
                  <SectorAuditGuideSection
                    activeSector={activeSector}
                    activeSubSectorId={resolvedSubSectorId}
                    masteredIds={activeSectorMasteredMap}
                    onToggleMastered={toggleMastered}
                    onOpenCaseInLab={(caseId) => {
                      setSelectedLabCaseId(caseId);
                      setQaFilter("cases");
                      setActiveKey("sector_qa");
                    }}
                    onNavigateToBehavioral={() => {
                      setQaFilter("behavioral");
                      setActiveKey("sector_qa");
                    }}
                    cleanMode
                    forcedModule={sectorOpsTab === "overview" ? "overview_cycle" : "departments"}
                  />
                )}
              </Suspense>
            </div>
          )}

          {/* 2. كيفية الإجابة على الأسئلة المخصصة للقطاع (+ الأساسيات والحالات) */}
          {activeKey === "sector_qa" && (
            <div className="space-y-4">
              <Card className="p-3 sm:p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between flex-wrap gap-2.5 print:hidden shadow-2xs">
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { key: "sector_qa" as QaTopicFilter, label: `أسئلة ${activeSector.title}`, icon: BrainCircuit },
                    { key: "core_exec" as QaTopicFilter, label: "الأساسيات والتخطيط والتنفيذ", icon: ClipboardCheck },
                    { key: "financial_fraud_reports" as QaTopicFilter, label: "المالية وتقارير 5C", icon: BookOpen },
                    { key: "behavioral" as QaTopicFilter, label: "الأسئلة السلوكية", icon: Target },
                    { key: "cases" as QaTopicFilter, label: "الحالات العملية للقطاع", icon: FlaskConical },
                    { key: "panel_exam" as QaTopicFilter, label: "اختبار اللجنة (6 جولات)", icon: Award },
                  ].map((pill) => {
                    const Icon = pill.icon;
                    const active = qaFilter === pill.key;
                    return (
                      <button
                        key={pill.key}
                        type="button"
                        onClick={() => setQaFilter(pill.key)}
                        className={cn(
                          "px-3.5 py-2 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center gap-2",
                          active
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "bg-secondary/75 text-foreground/80 hover:bg-accent hover:text-primary"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{pill.label}</span>
                      </button>
                    );
                  })}
                </div>
              </Card>

              <Suspense fallback={<PillarLoadingFallback />}>
                {qaFilter === "sector_qa" && (
                  <SectorAuditGuideSection
                    activeSector={activeSector}
                    activeSubSectorId={resolvedSubSectorId}
                    masteredIds={activeSectorMasteredMap}
                    onToggleMastered={toggleMastered}
                    onOpenCaseInLab={(caseId) => {
                      setSelectedLabCaseId(caseId);
                      setQaFilter("cases");
                    }}
                    onNavigateToBehavioral={() => setQaFilter("behavioral")}
                    cleanMode
                    forcedModule="findings_qa"
                    questionsOnlyInFindingsQa
                  />
                )}

                {qaFilter === "core_exec" && (
                  <InterviewQAExplorer
                    sectionNumber={1}
                    sectionTitle="المفاهيم الأساسية والتخطيط والتنفيذ والرقابة"
                    sectionSubtitle="المفاهيم المهنية، التخطيط بالمخاطر، جمع أدلة الإثبات، وتقييم الضوابط."
                    items={coreAndExecItems}
                    activeSector={activeSector}
                  />
                )}

                {qaFilter === "financial_fraud_reports" && (
                  <InterviewQAExplorer
                    sectionNumber={9}
                    sectionTitle="المراجعة المالية وتقارير المراجعة (5Cs)"
                    sectionSubtitle="مراجعة الدورات المالية، صياغة الملاحظة الخماسية، وإدارة الاجتماع الختامي."
                    items={financialFraudReportItems}
                    activeSector={activeSector}
                  />
                )}

                {qaFilter === "behavioral" && (
                  <InterviewQAExplorer
                    sectionNumber={10}
                    sectionTitle="الأسئلة السلوكية والشخصية أمام اللجنة"
                    sectionSubtitle="إجابات احترافية لأهم الأسئلة الشخصية والسلوكية بثقة ومصداقية."
                    items={ALL_QA_BY_SECTION[10]}
                    activeSector={activeSector}
                    onNavigateToAchievements={() => setActiveKey("sector_achievements")}
                  />
                )}

                {qaFilter === "cases" && (
                  <CaseStudiesLabSection
                    activeSector={activeSector}
                    masteredIds={activeSectorMasteredMap}
                    onToggleMastered={toggleMastered}
                    externalSelectedCaseId={selectedLabCaseId}
                    onOpenSectorGuide={(secId) => {
                      handleSelectSector(secId);
                      setSectorOpsTab("overview");
                      setActiveKey("sector_ops");
                    }}
                  />
                )}

                {qaFilter === "panel_exam" && (
                  <FullPanelExamSection
                    activeSector={activeSector}
                    activeSubSectorId={resolvedSubSectorId}
                    onNavigateSection={handleNavigateTarget}
                  />
                )}
              </Suspense>
            </div>
          )}

          {/* 3. أشهر حالات المخاطر داخل القطاع وكيفية التحكم فيها */}
          {activeKey === "sector_risks" && (
            <Suspense fallback={<PillarLoadingFallback />}>
              <SectorRisksControlsSection
                activeSector={activeSector}
                activeSubSectorId={resolvedSubSectorId}
              />
            </Suspense>
          )}

          {/* 4. أشهر حالات الاحتيال داخل القطاع */}
          {activeKey === "sector_fraud" && (
            <Suspense fallback={<PillarLoadingFallback />}>
              <SectorFraudCasesSection activeSector={activeSector} />
            </Suspense>
          )}

          {/* 5. الإنجازات المهنية والتعريف الشخصي (60 ثانية) */}
          {activeKey === "sector_achievements" && (
            <div className="space-y-4">
              <Card className="p-3 rounded-2xl border border-border bg-card flex items-center gap-2 flex-wrap print:hidden shadow-2xs">
                {[
                  { key: "achievements" as AchievementsTab, label: "1. الإنجازات المهنية للقطاع (5 محاور • 10 إنجازات)", icon: Award },
                  { key: "pitch" as AchievementsTab, label: "2. عرّف عن نفسك في 60 ثانية", icon: Mic2 },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = achievementsTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setAchievementsTab(tab.key)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-black transition-all cursor-pointer flex items-center gap-2",
                        active
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "bg-secondary/75 text-foreground/80 hover:bg-accent hover:text-primary"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </Card>

              <Suspense fallback={<PillarLoadingFallback />}>
                {achievementsTab === "achievements" ? (
                  <AchievementsBuilderSection
                    activeSector={activeSector}
                    activeSubSectorId={resolvedSubSectorId}
                    onNavigateToBehavioral={() => {
                      setQaFilter("behavioral");
                      setActiveKey("sector_qa");
                    }}
                  />
                ) : (
                  <ElevatorPitchBuilderSection
                    activeSector={activeSector}
                    activeSubSectorId={resolvedSubSectorId}
                    onNavigateSection={handleNavigateTarget}
                  />
                )}
              </Suspense>
            </div>
          )}

          {/* شريط التنقل المتسلسل الهادئ بين الأركان الخمسة */}
          {(() => {
            const currentIdx = mainNavKeys.findIndex((k) => k.key === activeKey);
            const prevKey = currentIdx > 0 ? mainNavKeys[currentIdx - 1] : null;
            const nextKey =
              currentIdx >= 0 && currentIdx < mainNavKeys.length - 1
                ? mainNavKeys[currentIdx + 1]
                : null;
            return (
              <Card className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between flex-wrap gap-2.5 text-sm print:hidden shadow-2xs">
                <div>
                  {prevKey ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setActiveKey(prevKey.key);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="h-9 text-sm font-bold gap-1.5 bg-card hover:bg-accent border-border"
                    >
                      <ArrowRight className="w-4 h-4 text-primary" />
                      <span>السابق: {prevKey.label}</span>
                    </Button>
                  ) : (
                    <span className="text-muted-foreground font-bold">الخطوة الأولى في التحضير</span>
                  )}
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={handleReturnToHubMenu}
                  className="h-9 text-sm font-black text-primary hover:bg-accent"
                >
                  الأركان الخمسة ({currentIdx + 1} / {mainNavKeys.length})
                </Button>

                <div>
                  {nextKey ? (
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setActiveKey(nextKey.key);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="h-9 text-sm font-black gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <span>التالي: {nextKey.label}</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setQaFilter("panel_exam");
                        setActiveKey("sector_qa");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="h-9 text-sm font-black gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <span>خض اختبار اللجنة (6 جولات)</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </Card>
            );
          })()}
        </>
      )}

      <InterviewWorkstationLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />

      <FullSectorPackPrintModal
        open={isFullPackModalOpen}
        onClose={() => setIsFullPackModalOpen(false)}
        activeSector={activeSector}
        activeSubSectorId={resolvedSubSectorId}
      />
    </div>
  );
}
