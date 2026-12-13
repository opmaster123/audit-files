// src/pages/InternalAuditMapPage.tsx
// Comprehensive Guided Map & Step-by-Step Level Journey for Internal Audit (/map)
// Built exclusively from the reference page content (src/pages/InternalAuditMastery.tsx)
// Features gradual revelation, level progression, explicit guided buttons, and semi-gamified milestone tracking.

import React, { Suspense, lazy, useState, useMemo } from "react";
import { useSearchParams, useOutletContext, useLocation, Link } from "react-router-dom";
import { trackPageView } from "@/lib/analytics";
import { ENABLE_CERTIFICATE_FEATURE } from "@/config/featureFlags";
import {
  Compass,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Award,
  Building2,
  BrainCircuit,
  Scale,
  ShieldCheck,
  ShieldAlert,
  FileText,
  Lightbulb,
  Printer,
  Layers,
  Copy,
  ZoomIn,
  Star,
  MessageCircle,
  Clock,
  Target,
  Rocket,
  ChevronRight,
  ChevronLeft,
  Loader2,
  Sparkles,
  Play,
} from "lucide-react";
import UnifiedHeader from "@/components/layout/UnifiedHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import {
  TRAINEE_STEPS_ROADMAP,
  TraineeRoadmapStep
} from "@/data/internalAuditMapContent";

import StageErrorBoundary from "@/components/common/StageErrorBoundary";
import { AuditToolkitFloatingWidget } from "@/components/marketing";
import { getStageColorTheme } from "@/data/stageThemeMastery";

const AboutUsModal = lazy(() => import("@/components/internal-audit/AboutUsModal"));
const InteractiveRcmBuilder = lazy(() => import("@/components/internal-audit/InteractiveRcmBuilder"));
const AuditSampleSizeCalculator = lazy(() => import("@/components/internal-audit/AuditSampleSizeCalculator"));
const WalkthroughInterviewSimulator = lazy(() => import("@/components/internal-audit/WalkthroughInterviewSimulator"));
const FraudForensicsCaseLab = lazy(() => import("@/components/internal-audit/FraudForensicsCaseLab"));
const AuditorToolkitSheet = lazy(() => import("@/components/internal-audit/AuditorToolkitSheet"));
const InternalAuditQualityAssuranceGuide = lazy(() => import("@/components/internal-audit/InternalAuditQualityAssuranceGuide"));
const DedicatedStageLearningView = lazy(() => import("@/components/internal-audit/DedicatedStageLearningView"));
const CustomerRatingModal = lazy(() => import("@/components/reviews/CustomerRatingModal"));
const VirtualEnterpriseAuditSandbox = lazy(() => import("@/components/internal-audit/VirtualEnterpriseAuditSandbox"));
const AuditToolkitModal = lazy(() =>
  import("@/components/marketing/AuditToolkitModal").then((m) => ({
    default: m.AuditToolkitModal,
  }))
);
const ConsultationBookingModal = lazy(() => import("@/components/internal-audit/ConsultationBookingModal"));
const AuditProfessionPillars3D = lazy(() => import("@/components/internal-audit/AuditProfessionPillars3D"));
const KhuttaServicesAccordion = lazy(() => import("@/components/internal-audit/KhuttaServicesAccordion"));
import type { ServicesTrackFilter } from "@/components/internal-audit/KhuttaServicesAccordion";
import LandingConsultingCube3D from "@/components/internal-audit/LandingConsultingCube3D";
import HalakHunaCollageBackdrop from "@/components/internal-audit/HalakHunaCollageBackdrop";
const TraineeCertificateModal = lazy(() => import("@/components/internal-audit/TraineeCertificateModal"));
const InterviewTrainingHubView = lazy(() => import("@/components/internal-audit/InterviewTrainingHubView"));

import { useAuth } from "@/contexts/AuthContext";
import { getUserReview } from "@/services/customerReviewsService";
import {
  STAGE_SHORT_TITLES,
  getCachedStagePedagogicalData,
  loadStagePedagogicalData,
  StagePedagogicalContent,
  loadStoredStageProgress,
  saveStoredStageProgress,
  saveStoredLastSession,
  calculateStageProgressPercent,
  calculateOverallJourneyProgress,
  StageProgressRecord,
  STAGE_ESTIMATED_DURATIONS
} from "@/data/stagePedagogicalData";

function escapePrintHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function printSimpleHtmlSheet(title: string, badge: string, bodyHtml: string): void {
  if (typeof document === "undefined") return;
  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>${escapePrintHtml(title)}</title>
  <style>
    @page { size: A4; margin: 15mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Tahoma, Arial, sans-serif; color: #0f172a; background: #fff; margin: 0; padding: 0; direction: rtl; text-align: right; line-height: 1.7; font-size: 13px; }
    .hdr { background: #064e3b; color: #fff; padding: 16px 20px; border-radius: 12px; margin-bottom: 16px; }
    .badge { display: inline-block; background: rgba(255,255,255,0.16); color: #d1fae5; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; margin-bottom: 6px; }
    .title { font-size: 19px; font-weight: 900; margin: 0 0 4px 0; }
    .sub { font-size: 11px; color: #ecfdf5; margin: 0; }
    .box { border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; background: #f8fafc; }
    p { margin: 6px 0; }
  </style>
</head>
<body>
  <div class="hdr">
    <div class="badge">${escapePrintHtml(badge)}</div>
    <h1 class="title">${escapePrintHtml(title)}</h1>
    <p class="sub">منصة خُطى للمراجعة الداخلية والحوكمة • ${new Date().toISOString().slice(0, 10)}</p>
  </div>
  ${bodyHtml}
</body>
</html>`;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "-9999px";
  iframe.style.bottom = "-9999px";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const cleanup = () => {
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
  };
  const doc = iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    cleanup();
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  const win = iframe.contentWindow;
  win.onafterprint = cleanup;
  setTimeout(() => {
    try {
      win.focus();
      win.print();
    } finally {
      setTimeout(cleanup, 60000);
    }
  }, 150);
}

function JourneySectionLoader() {
  return (
    <Card className="p-10 rounded-3xl border border-border bg-card flex items-center justify-center gap-3 text-sm font-bold text-muted-foreground">
      <Loader2 className="w-5 h-5 animate-spin text-primary" />
      <span>جاري تحميل المحتوى...</span>
    </Card>
  );
}

interface InternalAuditMapPageProps {
  defaultSection?: "landing" | "services" | "journey" | "interviews";
  defaultTrack?: ServicesTrackFilter;
}

export default function InternalAuditMapPage({
  defaultSection,
  defaultTrack
}: InternalAuditMapPageProps = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // URL Query State
  const levelParam = Number(searchParams.get("level")) || Number(searchParams.get("stage")) || 1;
  const subParam = searchParams.get("sub") || "axes";

  // Level State (1 to 15)
  const [activeLevel, setActiveLevel] = useState<number>(() => {
    return levelParam >= 1 && levelParam <= 15 ? levelParam : 1;
  });

  // Sync activeLevel if query param changes externally
  React.useEffect(() => {
    const qLevel = Number(searchParams.get("level")) || Number(searchParams.get("stage"));
    if (qLevel && qLevel >= 1 && qLevel <= 15 && qLevel !== activeLevel) {
      setActiveLevel(qLevel);
    }
  }, [searchParams, activeLevel]);

  // Dynamically load active stage pedagogical content on demand
  const [activeStageContent, setActiveStageContent] = useState<StagePedagogicalContent | null>(() => {
    return getCachedStagePedagogicalData(activeLevel) || null;
  });

  React.useEffect(() => {
    let cancelled = false;
    const cached = getCachedStagePedagogicalData(activeLevel);
    if (cached) {
      setActiveStageContent(cached);
      if (activeLevel < 15 && !getCachedStagePedagogicalData(activeLevel + 1)) {
        loadStagePedagogicalData(activeLevel + 1).catch(() => {});
      }
    } else {
      setActiveStageContent(null);
      loadStagePedagogicalData(activeLevel).then((data) => {
        if (!cancelled) {
          setActiveStageContent(data);
          if (activeLevel < 15 && !getCachedStagePedagogicalData(activeLevel + 1)) {
            loadStagePedagogicalData(activeLevel + 1).catch(() => {});
          }
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [activeLevel]);

  // Active Sub-Node inside the level (Gradual revelation)
  const [activeSubNode, setActiveSubNode] = useState<string>(subParam);

  // Modals & Drawers
  const [isToolkitOpen, setIsToolkitOpen] = useState<boolean>(false);
  const [isPlatformRatingModalOpen, setIsPlatformRatingModalOpen] = useState<boolean>(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState<boolean>(false);
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [isToolkitModalOpen, setIsToolkitModalOpen] = useState<boolean>(false);
  const [selectedConsultationTopic, setSelectedConsultationTopic] = useState<string | undefined>(undefined);
  const [isAboutUsModalOpen, setIsAboutUsModalOpen] = useState<boolean>(false);
  const _outletContext = useOutletContext<{
    onToggleMobileSidebar?: () => void;
    onOpenUniversalSearch?: () => void;
    onOpenUXAuditModal?: () => void;
  }>() || {};

  const handleOpenContact = () => {
    setIsBookingModalOpen(true);
  };

  // Active Main Section View: "landing" | "services" | "journey" | "interviews"
  const sectionParam = searchParams.get("section");
  const hasLevelParam = searchParams.has("level") || searchParams.has("stage");
  const resolveSection = (): "landing" | "services" | "journey" | "interviews" => {
    if (sectionParam === "interviews" || (sectionParam === "journey" && searchParams.get("view") === "interviews" && !hasLevelParam)) {
      return "interviews";
    }
    if (sectionParam === "services" || sectionParam === "journey") {
      return sectionParam;
    }
    if (hasLevelParam) {
      return "journey";
    }
    return defaultSection || "landing";
  };
  const [activeMainSection, setActiveMainSection] = useState<"landing" | "services" | "journey" | "interviews">(resolveSection);

  const handleSelectMainSection = (sec: "landing" | "services" | "journey" | "interviews", autoScroll = true) => {
    setActiveMainSection(sec);
    if (sec !== "interviews") {
      setIsInterviewSectionFocused(false);
    }
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (sec === "landing") {
        next.delete("section");
        next.delete("view");
        next.delete("level");
        next.delete("stage");
        next.delete("sub");
        next.delete("track");
      } else {
        next.set("section", sec);
        if (sec === "services" || sec === "interviews") {
          next.delete("view");
          next.delete("level");
          next.delete("stage");
          next.delete("sub");
          if (sec !== "services") {
            next.delete("track");
          }
        }
      }
      return next;
    }, { replace: true });

    if (autoScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleOpenServicesSection = () => {
    setActiveMainSection("services");
    setIsInterviewSectionFocused(false);
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("section", "services");
      next.delete("service");
      next.delete("track");
      next.delete("view");
      next.delete("level");
      next.delete("stage");
      next.delete("sub");
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenProblemSolverSection = () => {
    setActiveMainSection("services");
    setIsInterviewSectionFocused(false);
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("section", "services");
      next.set("track", "problem_solver");
      next.delete("service");
      next.delete("view");
      next.delete("level");
      next.delete("stage");
      next.delete("sub");
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenJourneySection = () => {
    setActiveMainSection("journey");
    setJourneyViewMode("overview");
    setIsInterviewSectionFocused(false);
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("section", "journey");
      next.delete("view");
      next.delete("level");
      next.delete("stage");
      next.delete("sub");
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReturnToLanding = () => {
    handleSelectMainSection("landing", true);
  };

  const [overallReviewVersion, setOverallReviewVersion] = useState<number>(0);
  const { user } = useAuth();
  const existingPlatformReview = useMemo(() => {
    return getUserReview(user?.email || "", "platform_overall", overallReviewVersion);
  }, [user?.email, overallReviewVersion]);

  // Journey View Mode: "overview" (الصفحة الرئيسية لجميع صور المراحل) | "stage" (الصفحة المخصصة للمحور فقط)
  // للمرة الأولى عند الدخول: يظهر وضع overview لجميع صور المراحل
  const [journeyViewMode, setJourneyViewMode] = useState<"overview" | "stage">(() => {
    const hasExplicitLevel = searchParams.has("level") || searchParams.has("stage");
    if (hasExplicitLevel) return "stage";
    return "overview";
  });
  const [isInterviewSectionFocused, setIsInterviewSectionFocused] = useState<boolean>(false);

  // مزامنة القسم الرئيسي مع محددات الرابط URL أو المسار النظيف
  React.useEffect(() => {
    const sec = searchParams.get("section");
    const hasLevel = searchParams.has("level") || searchParams.has("stage");
    const viewParam = searchParams.get("view");
    if (sec === "interviews" || (sec === "journey" && !hasLevel && viewParam === "interviews")) {
      if (activeMainSection !== "interviews") setActiveMainSection("interviews");
    } else if (sec === "services") {
      if (activeMainSection !== "services") setActiveMainSection("services");
    } else if (sec === "journey" || hasLevel) {
      if (activeMainSection !== "journey") setActiveMainSection("journey");
      if (hasLevel && journeyViewMode !== "stage") {
        setJourneyViewMode("stage");
      } else if (!hasLevel && journeyViewMode !== "overview") {
        setJourneyViewMode("overview");
      }
    } else if (!sec && !hasLevel) {
      const target = defaultSection || "landing";
      if (activeMainSection !== target) setActiveMainSection(target);
    }
  }, [searchParams, defaultSection, location.pathname, activeMainSection, journeyViewMode]);

  // Dynamic SEO title, meta description & analytics page_view per section/track
  React.useEffect(() => {
    const track = searchParams.get("track") || defaultTrack || "";
    let pageTitle = "خُطى للاستشارات والتدريب | حلول الأعمال والحوكمة والمراجعة الداخلية وتقنية المعلومات";
    let pageDesc =
      "خُطى للاستشارات والتدريب: حلول عملية للشركات والمنشآت في الحوكمة والمراجعة الداخلية وإدارة المخاطر والامتثال وتقنية المعلومات، إلى جانب رحلة التعلم التطبيقية المجانية.";

    if (activeMainSection === "services") {
      if (track === "problem_solver") {
        pageTitle = "ابدأ من مشكلتك | تشخيص وحلول عملية للمنشآت | خُطى للاستشارات";
        pageDesc = "اختر التحدي الأقرب لواقع منشأتك من بين 21 مساراً تشخيصياً لتحصل على خطة حل عملية ومخرجات ملموسة.";
      } else if (track === "intake") {
        pageTitle = "أخبرنا باحتياج منشأتك | طلب استشارة مخصصة | خُطى للاستشارات";
        pageDesc = "صف احتياج منشأتك أو اختر الخدمات المناسبة وسيتواصل معك فريق خُطى لمناقشة الحل المقترح.";
      } else if (track === "it") {
        pageTitle = "المسار التقني والذكاء الاصطناعي | 11 وحدة تقنية متخصصة للمنشآت";
        pageDesc = "خدمات تطوير الأنظمة والأتمتة وحماية الشبكات والاستضافة السحابية وتجربة العملاء الرقمية للشركات.";
      } else if (track === "savings") {
        pageTitle = "مستكشف تكلفة الحلول المهنية | قارن تكلفة التوظيف والمكاتب التقليدية ونموذج خُطى";
        pageDesc = "قارن بين تكلفة التوظيف الداخلي الكامل والمكاتب الاستشارية التقليدية ونموذج خُطى المرن حسب حجم منشأتك وعدد الفروع.";
      } else if (track === "packages" || track === "bundles") {
        pageTitle = "باقات خُطى الاستشارية | إدارات استشارية متكاملة بنموذج اشتراك مرن";
        pageDesc = "اختر الباقة الاستشارية المناسبة لنضج منشأتك: الرقابة والتأسيس، التميز والرقابة المتكاملة، أو الشريك الاستراتيجي، بمخرجات ملموسة وآلية عمل واضحة.";
      } else if (track === "proposal") {
        pageTitle = "بوابة الإدارة والعروض ومتابعة العملاء | خُطى للاستشارات";
        pageDesc = "لوحة الإدارة التنفيذية المحمية لإدارة العملاء المحتملين وإعداد العروض الفنية والمالية.";
      } else {
        pageTitle = "الخدمات الاستشارية والتقنية للمؤسسات | خُطى للاستشارات والتدريب";
        pageDesc = "استعرض 16 خدمة استشارية مؤسسية متكاملة و11 وحدة تقنية وذكاء اصطناعي لبناء الحوكمة والرقابة ورفع الأرباح.";
      }
    } else if (activeMainSection === "journey") {
      pageTitle = "رحلة تعلم واحتراف المراجعة الداخلية (15 محطة مجانية) | خُطى";
      pageDesc = "تأهيل مهني عملي مجاني عبر 15 محطة تفاعلية لإتقان المراجعة الداخلية والحوكمة وإدارة المخاطر.";
    } else if (activeMainSection === "interviews") {
      pageTitle = "تأهيل المراجع الداخلي للمقابلات الوظيفية (31 قطاعاً) | خُطى";
      pageDesc = "أسئلة مقابلات متخصصة ومخاطر مصنفة وحالات احتيال عملية عبر 31 قطاعاً لإعدادك للجنة التوظيف.";
    }

    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", pageDesc);
    }
    trackPageView(`${location.pathname}${location.search}`, pageTitle);
  }, [activeMainSection, searchParams, defaultTrack, location.pathname, location.search]);

  const handleOpenInterviewHub = () => {
    setActiveMainSection("interviews");
    setIsInterviewSectionFocused(false);
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("section", "interviews");
      next.delete("view");
      next.delete("level");
      next.delete("stage");
      next.delete("sub");
      next.delete("service");
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectStageFromOverview = (stageNum: number) => {
    setActiveLevel(stageNum);
    setJourneyViewMode("stage");
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("section", "journey");
      next.delete("view");
      next.set("level", String(stageNum));
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReturnToOverview = () => {
    setActiveMainSection("journey");
    setJourneyViewMode("overview");
    setIsInterviewSectionFocused(false);
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("section", "journey");
      next.delete("view");
      next.delete("level");
      next.delete("stage");
      next.delete("sub");
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Simulator Lab SubTab for Stage 14
  const [selectedSimTab, setSelectedSimTab] = useState<string>("rcm_builder");

  // Fixed Platform Typography Scale: A++ (122% / data-font-size="extra-large")
  React.useEffect(() => {
    document.documentElement.setAttribute("data-font-size", "extra-large");
    document.documentElement.style.setProperty("--font-scale", "1.22");
    try {
      localStorage.setItem("audit_map_font_scale", "extra-large");
      localStorage.setItem("khutta_audit_map_font_scale", "extra-large");
    } catch {
      // ignore
    }
  }, []);

  // Persistent Completed Axes & XP Tracking
  const STORAGE_KEY_MAP = "ia_guided_map_progress_v1";
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_MAP);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Persistent Pedagogical Stage Progress (5 Requirements per stage)
  const [stageProgress, setStageProgress] = useState<Record<number, StageProgressRecord>>(loadStoredStageProgress);

  // Overall journey stats calculated from the 15 stages
  const overallJourneyStats = useMemo(() => {
    return calculateOverallJourneyProgress(stageProgress);
  }, [stageProgress]);

  const nextUnfinishedStage = useMemo(() => {
    for (const step of TRAINEE_STEPS_ROADMAP) {
      const prog = stageProgress[step.stepNumber];
      const pct = calculateStageProgressPercent(prog);
      if (!prog?.isCompleted && pct < 100) {
        return step.stepNumber;
      }
    }
    return 15;
  }, [stageProgress]);

  // Update stage progress record
  const handleUpdateStageProgress = (updated: StageProgressRecord) => {
    const normalized: StageProgressRecord = updated.quizPassed && !updated.isCompleted
      ? {
          ...updated,
          explanationRead: true,
          stepsReviewed: true,
        }
      : updated;

    setStageProgress(prev => {
      const next = { ...prev, [normalized.stageNumber]: normalized };
      saveStoredStageProgress(next);
      return next;
    });
  };

  // Save to localStorage & Reset helper
  const markItemCompleted = (key: string, label: string) => {
    setCompletedItems(prev => {
      const isAlready = !!prev[key];
      const updated = { ...prev, [key]: !isAlready };
      try {
        localStorage.setItem(STORAGE_KEY_MAP, JSON.stringify(updated));
      } catch {
        // ignore storage error
      }
      return updated;
    });

    if (!completedItems[key]) {
      toast.success(`تم إتقان واجتياز "${label}" بنجاح! (+50 XP) ✓`);
    } else {
      toast.info(`تم إلغاء تأشير "${label}"`);
    }
  };

  // Gamification stats
  const totalCompletedCount = useMemo(() => {
    return Object.values(completedItems).filter(Boolean).length;
  }, [completedItems]);

  const totalPossibleItems = 60; // 15 levels * 4 axes each
  const completionPercentage = Math.max(overallJourneyStats.percentage, Math.min(100, Math.round((totalCompletedCount / totalPossibleItems) * 100)));

  // Selected level metadata from TRAINEE_STEPS_ROADMAP
  const currentLevelData = useMemo(() => {
    return TRAINEE_STEPS_ROADMAP.find(s => s.stepNumber === activeLevel) || TRAINEE_STEPS_ROADMAP[0];
  }, [activeLevel]);

  const activeStageTheme = useMemo(() => {
    return getStageColorTheme(activeLevel);
  }, [activeLevel]);

  // Navigate to Level with Free Unlocked Navigation & Session Tracking
  const navigateToLevel = (levelNum: number, defaultSub = "axes") => {
    if (levelNum === 0) {
      handleReturnToOverview();
      return;
    }
    setActiveLevel(levelNum);
    setActiveSubNode(defaultSub);
    setJourneyViewMode("stage");
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set("level", String(levelNum));
      next.set("sub", defaultSub);
      return next;
    }, { replace: true });

    const newSession = {
      lastStageNumber: levelNum,
      lastSubTab: defaultSub,
      updatedAt: new Date().toISOString()
    };
    saveStoredLastSession(newSession);

    const el = document.getElementById("active-level-cockpit");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 320, behavior: "smooth" });
    }
  };

  const handleNextLevel = () => {
    if (activeLevel < TRAINEE_STEPS_ROADMAP.length) {
      navigateToLevel(activeLevel + 1);
    } else {
      toast.success("تهانينا! لقد وصلت إلى نهاية خريطة المسار الموجهة بنجاح 🎓");
    }
  };

  const handlePrevLevel = () => {
    if (activeLevel > 1) {
      navigateToLevel(activeLevel - 1);
    }
  };

  // Helper copy text
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`تم نسخ ${label} إلى الحافظة بنجاح ✓`);
  };

  // 5 C's Findings Formatter State in Level 10
  const [fndTitle, setFndTitle] = useState("تجاوز السقوف الائتمانية دون موافقة لجنة الائتمان");
  const [fndDept, setFndDept] = useState("المبيعات والتسويق");
  const [fndSeverity, setFndSeverity] = useState<"حرج" | "مرتفع" | "متوسط" | "منخفض">("مرتفع");
  const [fndOwner, setFndOwner] = useState("مدير عام المبيعات والمدير المالي");
  const [fndDueDate, setFndDueDate] = useState("2026-06-30");
  const [fndCondition, setFndCondition] = useState("شحن بضائع لعملاء تجاوزوا السقف الائتماني المعتمد بـ 2.1 مليون ريال دون إيقاف آلي بالنظام.");
  const [fndCriteria, setFndCriteria] = useState("المادة 14 من لائحة الائتمان تلزم بإيقاف الشحن التلقائي لأي عميل يتجاوز سقفه أو يتأخر 45 يوماً.");
  const [fndCause, setFndCause] = useState("تعطيل ميزة الوقف الآلي في نظام ERP وصلاحية التجاوز اليدوي غير المراقبة لمدير المبيعات.");
  const [fndConsequence, setFndConsequence] = useState("تعثر تحصيل 1.4 مليون ريال وزيادة مخصص الديون المشكوك فيها بموجب معيار IFRS 9.");
  const [fndAction, setFndAction] = useState("تفعيل خاصية القفل التلقائي في النظام فوراً وحظر التجاوز اليدوي إلا بموافقة لجنة الائتمان والمدير المالي.");

  // Overall Audit Opinion Calculator State
  const [opinionCritCount, setOpinionCritCount] = useState<number>(0);
  const [opinionHighCount, setOpinionHighCount] = useState<number>(1);
  const [opinionMedCount, setOpinionMedCount] = useState<number>(2);
  const [opinionLowCount, setOpinionLowCount] = useState<number>(3);

  // Overall Audit Opinion calculation based on IIA GIAS 2024 guidance
  const auditOpinionResult = useMemo(() => {
    const total = opinionCritCount + opinionHighCount + opinionMedCount + opinionLowCount;
    let rating = "مرضٍ (Satisfactory)";
    let badgeClass = "bg-success text-success-foreground border-success/40";
    let explanation = "منظومة الرقابة الداخلية وتصميم الضوابط تعمل بكفاءة وفاعلية بوجه عام، وتوفر تأكيداً معقولاً على تحقيق الأهداف، والملاحظات المرصودة محدودة النطاق.";

    if (opinionCritCount >= 1 || opinionHighCount >= 3) {
      rating = "غير مرضٍ (Unsatisfactory)";
      badgeClass = "bg-destructive text-destructive-foreground border-destructive/40";
      explanation = "توجد ثغرات جوهرية في تصميم أو تشغيل الضوابط الرقابية تعرض المنشأة لمخاطر مالية وتشغيلية ونظامية حرجة تتطلب تدخلاً علاجياً عاجلاً من الإدارة العليا ولجنة المراجعة.";
    } else if (opinionHighCount >= 1 || opinionMedCount >= 3) {
      rating = "يحتاج إلى تحسين جزئي (Partially Satisfactory)";
      badgeClass = "bg-warning text-warning-foreground border-warning/40";
      explanation = "بيئة الرقابة الداخلية تعمل بفاعلية مقبولة في معظم العمليات، إلا أن هناك أوجه قصور تستوجب معالجة هيكلية منتظمة لتفادي تراجع فاعلية الضوابط.";
    }

    const executiveSummary = `الرأي الرقابي العام لنشاط المراجعة الداخلية:\r\nبناءً على نتائج الفحص الميداني واختبارات فاعلية الضوابط، وتقييم الملاحظات المرصودة (حرجة: ${opinionCritCount}، عالية: ${opinionHighCount}، متوسطة: ${opinionMedCount}، منخفضة: ${opinionLowCount})، خلصت إدارة المراجعة الداخلية إلى أن الرأي الرقابي العام هو: [${rating}].\r\nالخلاصة المهنية: ${explanation}`;

    return { rating, badgeClass, explanation, executiveSummary, total };
  }, [opinionCritCount, opinionHighCount, opinionMedCount, opinionLowCount]);

  // Save & Print 5 C's Finding directly as PDF
  const handleExportToFindings = () => {
    const newFindingItem = {
      id: `F-MAP-${Math.floor(Math.random() * 900) + 100}`,
      title: fndTitle || "ملاحظة رقابية صادرة من رحلة التعلم المهني",
      department: fndDept,
      severity: fndSeverity,
      currentState: fndCondition,
      criteria: fndCriteria,
      rootCause: fndCause,
      impact: fndConsequence,
      recommendation: fndAction,
      dueDate: fndDueDate,
      owner: fndOwner,
      createdDate: new Date().toISOString().split("T")[0],
    };

    try {
      const existing = JSON.parse(localStorage.getItem("audit_findings_imported") || "[]");
      localStorage.setItem("audit_findings_imported", JSON.stringify([newFindingItem, ...existing]));
    } catch {
      // ignore
    }

    printSimpleHtmlSheet(
      `ورقة عمل ملاحظة رقابية (${newFindingItem.id})`,
      `ملاحظة 5 C's • ${fndDept} • ${fndSeverity}`,
      `
        <div class="box">
          <p><strong>العنوان:</strong> ${escapePrintHtml(newFindingItem.title)}</p>
          <p><strong>الإدارة المعنية:</strong> ${escapePrintHtml(fndDept)} &nbsp;|&nbsp; <strong>مستوى الخطورة:</strong> ${escapePrintHtml(fndSeverity)}</p>
          <p><strong>المسؤول عن التنفيذ:</strong> ${escapePrintHtml(fndOwner)} &nbsp;|&nbsp; <strong>تاريخ الاستحقاق:</strong> ${escapePrintHtml(fndDueDate)}</p>
        </div>
        <div class="box">
          <p><strong>1. الحالة والواقع المرصود (Condition):</strong><br/>${escapePrintHtml(fndCondition)}</p>
          <p><strong>2. المعيار واللائحة الواجبة (Criteria):</strong><br/>${escapePrintHtml(fndCriteria)}</p>
          <p><strong>3. السبب الجذري للخلل (Cause):</strong><br/>${escapePrintHtml(fndCause)}</p>
          <p><strong>4. الأثر المالي والتشغيلي (Consequence):</strong><br/>${escapePrintHtml(fndConsequence)}</p>
          <p><strong>5. التوصية التصحيحية (Corrective Action):</strong><br/>${escapePrintHtml(fndAction)}</p>
        </div>
      `
    );
    toast.success(`تم حفظ الملاحظة [${newFindingItem.id}] وتجهيزها للطباعة بصيغة PDF ✓`);
  };

  // Save & Copy CAP Follow-up Matrix cleanly (zero broken route redirect)
  const handleExportToFollowUp = async () => {
    const followUpItem = {
      id: `FLW-${Date.now()}`,
      findingTitle: fndTitle || "ملاحظة رقابية صادرة من رحلة التعلم المهني",
      department: fndDept,
      severity: fndSeverity,
      condition: fndCondition,
      action: fndAction,
      responsibleOwner: fndOwner,
      targetDate: fndDueDate,
      status: "بانتظار التحقق الميداني",
      exportedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem("audit_followup_imported") || "[]");
      localStorage.setItem("audit_followup_imported", JSON.stringify([followUpItem, ...existing]));
    } catch {
      // ignore
    }

    const capSummary = `خطة المتابعة التصحيحية (CAP):\nالملاحظة: ${followUpItem.findingTitle}\nالإدارة: ${fndDept} | الخطورة: ${fndSeverity}\nالتوصية: ${fndAction}\nالمسؤول: ${fndOwner} | الاستحقاق: ${fndDueDate}\nالحالة: ${followUpItem.status}`;
    try {
      await navigator.clipboard.writeText(capSummary);
      toast.success("تم حفظ ونسخ مصفوفة المتابعة التصحيحية (CAP) إلى الحافظة ✓");
    } catch {
      toast.success("تم حفظ سجل المتابعة التصحيحية (CAP) بنجاح ✓");
    }
  };

  // Residual risk simulator state
  const [calcImpact, setCalcImpact] = useState<number>(4);
  const [calcLikelihood, setCalcLikelihood] = useState<number>(4);
  const [calcControlStrength, setCalcControlStrength] = useState<number>(60);
  const calcInherentRisk = calcImpact * calcLikelihood;
  const calcResidualRisk = Math.round(calcInherentRisk * (1 - calcControlStrength / 100) * 10) / 10;

  // Active step visual preview lightbox state
  const [previewImageStep, setPreviewImageStep] = useState<TraineeRoadmapStep | null>(null);
  const [isHeroZoomed, setIsHeroZoomed] = useState<boolean>(false);

  return (
    <div
      id="audit-map-page-wrapper"
      data-font-size="extra-large"
      className={cn(
        "font-sans text-right animate-in fade-in duration-300 transition-colors duration-500",
        activeMainSection === "landing"
          ? "px-3 sm:px-5 lg:px-6 pt-3 sm:pt-4 lg:pt-5 pb-3 sm:pb-4 lg:pb-5 bg-gradient-to-l from-sky-50/90 via-slate-50 to-amber-50/90 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 min-h-screen flex flex-col text-slate-900 dark:text-white"
          : "space-y-1 pb-2 leading-[1.65]"
      )}
      dir="rtl"
    >

      {/* ========================================================================= */}
      {/* 0. UNIFIED NON-STICKY HEADER ACROSS ALL SECTIONS & PAGES                  */}
      {/* ========================================================================= */}
      <UnifiedHeader
        activeSection={activeMainSection}
        withOuterPadding={activeMainSection !== "landing"}
        onSelectLanding={handleReturnToLanding}
        onSelectServices={handleOpenServicesSection}
        onSelectJourney={handleOpenJourneySection}
        onSelectInterviews={handleOpenInterviewHub}
        onOpenAboutUs={() => setIsAboutUsModalOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* ========================================================================= */}
      {/* 1. CINEMATIC SPLIT-SCREEN PORTAL: تصميم البوابة الثنائية المتطابق مع المرفق */}
      {/* ========================================================================= */}
      {activeMainSection === "landing" && (
        <div className="flex-1 min-h-0 relative rounded-2xl lg:rounded-3xl overflow-hidden border-2 border-slate-200/90 shadow-xl text-white flex flex-col bg-slate-100/80 dark:bg-slate-900/80">

          {/* Central Luminous Wave Glow aligned with 75% / 25% split */}
          <div className="absolute inset-y-0 left-1/4 -translate-x-1/2 w-72 sm:w-96 bg-gradient-to-r from-sky-400/20 via-amber-300/25 to-sky-400/20 blur-3xl pointer-events-none z-10" />

          {/* 75% / 25% Asymmetric Split Portal Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3 p-2.5 sm:p-3 flex-1 min-h-0">

            {/* =================================================================== */}
            {/* RIGHT PORTAL (75% - lg:col-span-9): الخدمات الاستشارية              */}
            {/* هوية رسمية مشرقة ومريحة للعين بتدرجات الأزرق الملكي والسيان السماوي   */}
            {/* =================================================================== */}
            <div
              id="landing-services-portal"
              role="button"
              tabIndex={0}
              onClick={handleOpenServicesSection}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenServicesSection();
                }
              }}
              className="lg:col-span-9 rounded-2xl relative bg-gradient-to-br from-sky-800 via-sky-600 to-sky-700 p-5 sm:p-6 lg:p-6 xl:p-7 flex flex-col justify-between overflow-hidden group cursor-pointer border border-sky-300/40 transition-all duration-500 hover:from-sky-700 hover:via-sky-500 shadow-lg"
            >
              {/* Luminous Light Blue & Azure Ambient Glows */}
              <div className="absolute -top-16 -left-16 w-[480px] h-[480px] bg-gradient-to-br from-sky-300/50 via-cyan-300/35 to-blue-400/20 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-all duration-700" />
              <div className="absolute -bottom-16 left-10 w-[420px] h-[420px] bg-gradient-to-tr from-sky-300/40 via-cyan-200/30 to-transparent rounded-full blur-3xl pointer-events-none" />

              {/* Architectural Mesh Grid Accent (White Shimmer) */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

              {/* Top Header Information + Interactive 3D Consulting Cube */}
              <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-4 items-center">
                <div className="xl:col-span-6 space-y-3 text-right">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-white/50 shadow-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src="/logo-pic-nobg.webp"
                        alt="خُطى للاستشارات"
                        className="w-full h-full object-contain" loading="lazy" decoding="async" />
                    </div>
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/60 text-white text-xs font-semibold tracking-wider font-mono shadow-[0_0_20px_rgba(255,255,255,0.3)] backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse shadow-sm" />
                        <span>خُطى للاستشارات والتدريب • Khuta Advisory</span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl lg:text-3xl xl:text-[32px] font-black !text-white tracking-tight leading-snug pt-1 drop-shadow-[0_3px_16px_rgba(0,0,0,0.4)]">
                        خُطى للخدمات الاستشارية للمؤسسات
                      </h1>
                    </div>
                  </div>

                  <p className="text-white text-xs sm:text-sm leading-relaxed max-w-xl font-medium drop-shadow-sm">
                    المنظومة الاستشارية الرائدة للشركات العائلية، المنشآت والأنشطة التشغيلية، وحلول الحوكمة وإدارة المخاطر وهندسة الرقابة الداخلية وفق أعلى المعايير المهنية.
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenServicesSection();
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-white via-sky-100 to-sky-200 hover:from-sky-100 hover:to-white text-slate-950 font-black text-xs sm:text-sm shadow-[0_10px_28px_rgba(2,132,199,0.5)] border border-white transition-all group-hover:scale-105 cursor-pointer"
                    >
                      <span>اطلب استشارة مؤسسية</span>
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
                    </button>

                    <button
                      type="button"
                      id="landing-problem-solver-cta"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenProblemSolverSection();
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs sm:text-sm shadow-[0_10px_28px_rgba(16,185,129,0.45)] border-2 border-emerald-200 transition-all hover:scale-105 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-slate-950 shrink-0" />
                      <span>لديك مشكلة في منشأتك؟ ابدأ من مشكلتك الآن</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Interactive 3D Executive Consulting Cube */}
                <div className="xl:col-span-6">
                  <LandingConsultingCube3D
                    onExploreServices={handleOpenServicesSection}
                    onStartFromProblem={handleOpenProblemSolverSection}
                  />
                </div>
              </div>

              {/* Lower Visual Area: Unified Executive Bento Card (استغلال كامل المساحة لكافة الخدمات) */}
              <div className="relative z-10 pt-3 pb-1">
                <div className="w-full space-y-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-sky-700/75 via-sky-800/70 to-sky-900/75 border-2 border-sky-200/60 backdrop-blur-2xl shadow-[0_15px_35px_rgba(2,132,199,0.35),0_0_25px_rgba(56,189,248,0.2)] text-right">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-sky-200 font-mono">
                          Enterprise & SME Advisory
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold border border-white/50">
                          نطاق الحلول الاستشارية الشاملة
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold border border-white/50">
                          16 خدمة استشارية + 11 وحدة IT
                        </span>
                        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/25 border border-emerald-200/60 text-white text-[10px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse shadow-emerald-300/50" />
                          <span>جاهز للتنفيذ والتعاقد</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-sm sm:text-base font-black text-white block drop-shadow-sm">
                      منظومة استشارية وتنفيذية شاملة: الحوكمة، التشغيل، المخاطر، والرقابة المؤسسية
                    </span>
                  </div>

                  {/* Dashboard Metric Pillars - Covering All 14 Services in 4 Comprehensive Domains */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center text-xs">
                    <div className="p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      تنظيم التشغيل وضبط التكاليف
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      حوكمة الشركات وميثاق العائلة
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      إدارة المخاطر واستمرارية الأعمال
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      المراجعة الداخلية والامتثال والرقابة
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-white/90 pt-2 border-t border-sky-300/40">
                    <span className="text-white font-black drop-shadow-sm">+150 مخرجاً وحقيبة تنفيذية معتمدة ✓</span>
                    <div className="flex items-center gap-1.5 text-[11px] text-white/90 font-mono">
                      <span className="px-2 py-0.5 rounded bg-sky-900/80 border border-sky-300/60 text-white font-bold">16 خدمة استشارية + 11 وحدة IT</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-sky-900/80 border border-sky-300/60 text-white font-bold">IIA / ISO / COSO</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-sky-900/80 border border-sky-300/60 text-white font-bold">NCA / GIAS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================================== */}
            {/* LEFT PORTAL (25% - lg:col-span-3): رحلة التعلم المجانية             */}
            {/* هوية أكاديمية دافئة ومريحة للعين وممتعة بصرياً بعيداً عن درجات البني   */}
            {/* =================================================================== */}
            <div
              id="landing-journey-portal"
              role="button"
              tabIndex={0}
              onClick={handleOpenJourneySection}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenJourneySection();
                }
              }}
              className="lg:col-span-3 rounded-2xl relative bg-gradient-to-bl from-amber-900 via-yellow-700 to-yellow-600 p-4 sm:p-4 lg:p-3.5 xl:p-5 flex flex-col justify-between overflow-hidden group cursor-pointer border border-amber-300/40 transition-all duration-500 hover:from-amber-800 hover:via-yellow-600 hover:to-yellow-500 shadow-lg"
            >
              {/* Luminous Warm Honey & Sunny Gold Ambient Glows */}
              <div className="absolute -top-16 -right-16 w-[360px] h-[360px] bg-gradient-to-bl from-yellow-300/55 via-amber-300/40 to-yellow-500/25 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-all duration-700" />
              <div className="absolute -bottom-16 right-10 w-[320px] h-[320px] bg-gradient-to-tl from-yellow-200/50 via-amber-300/35 to-transparent rounded-full blur-3xl pointer-events-none" />

              {/* Architectural Mesh Grid Accent (White Shimmer) */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

              {/* Top Header Information */}
              <div className="relative z-10 space-y-1.5 text-right">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 xl:py-1 rounded-full bg-gradient-to-l from-emerald-500 via-emerald-600 to-teal-600 text-white text-[11px] xl:text-xs font-black tracking-wide border border-emerald-200/90 shadow-[0_6px_18px_rgba(16,185,129,0.45)] ring-2 ring-white/25 shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                      <span>مجاناً</span>
                    </span>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 border border-white/60 text-white text-[9.5px] xl:text-[10.5px] font-semibold tracking-normal font-mono shadow-[0_0_20px_rgba(255,255,255,0.3)] backdrop-blur-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-sm shrink-0" />
                      <span className="leading-tight">المسار التعليمي والمهني • Professional Learning Journey</span>
                    </div>
                  </div>
                  <h2 className="text-xl sm:text-2xl lg:text-[19px] xl:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-50 to-yellow-100 tracking-tight leading-tight drop-shadow-[0_3px_16px_rgba(0,0,0,0.4)]">
                    رحلة احتراف مهنة المراجعة الداخلية
                  </h2>
                </div>

                <p className="text-white text-[11px] xl:text-xs leading-relaxed font-medium drop-shadow-sm">
                  المسار التأهيلي التطبيقي المعتمد لتمكين المراجعين والمهنيين من التأسيس إلى القيادة الرقابية وفق معايير GIAS 2024 وأطر COSO مع 5 مختبرات محاكاة تفاعلية وبيئة ساندبوكس متكاملة.
                </p>

                <div className="pt-0.5 flex items-center justify-start">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenJourneySection();
                    }}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 xl:py-2 rounded-full bg-gradient-to-r from-white via-amber-100 to-yellow-300 hover:from-amber-100 hover:to-white text-slate-950 font-black text-[11px] xl:text-xs shadow-[0_10px_28px_rgba(245,158,11,0.5)] border border-white transition-all group-hover:scale-105 cursor-pointer"
                  >
                    <span>ابدأ رحلة احتراف المهنة</span>
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Lower Visual Area: Unified Academic Bento Card (مضغوط عمودياً ليناسب عمود الـ 25%) */}
              <div className="relative z-10 pt-1.5">
                <div className="w-full space-y-1.5 p-2.5 sm:p-3 xl:p-3.5 rounded-2xl bg-gradient-to-b from-amber-900/75 via-amber-800/70 to-amber-700/75 border-2 border-amber-200/60 backdrop-blur-2xl shadow-[0_15px_35px_rgba(245,158,11,0.35),0_0_25px_rgba(251,191,36,0.2)] text-right">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[9.5px] font-bold text-amber-200 font-mono">
                          Academic Learning Path
                        </span>
                        <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-white text-[9px] font-bold border border-white/50">
                          15 محطة تدريبية
                        </span>
                      </div>
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-white text-[9px] font-bold border border-white/50">
                          معايير GIAS 2024
                        </span>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-400/25 border border-amber-200/60 text-white text-[9px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse shadow-amber-400/50" />
                          <span>مسار تأهيلي معتمد</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] xl:text-xs font-black text-white block drop-shadow-sm leading-snug">
                      تأهيل رقابي شامل وممنهج من التأسيس حتى القيادة المهنية
                    </span>
                  </div>

                  {/* Educational Roadmap Pills (متراصة عمودياً داخل الـ 25%) */}
                  <div className={ENABLE_CERTIFICATE_FEATURE ? "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1 text-center text-[10.5px] xl:text-[11px]" : "grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-1 text-center text-[10.5px] xl:text-[11px]"}>
                    <div className="py-1 xl:py-1.5 px-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      15 محطة تعليمية
                    </div>
                    <div className="py-1 xl:py-1.5 px-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      معايير GIAS 2024
                    </div>
                    <div className="py-1 xl:py-1.5 px-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                      5 مختبرات محاكاة
                    </div>
                    {ENABLE_CERTIFICATE_FEATURE && (
                      <div className="py-1 xl:py-1.5 px-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/50 text-white font-bold transition-all shadow-xs backdrop-blur-md">
                        شهادة إتمام معتمدة
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between flex-wrap gap-1 text-[10px] xl:text-[11px] text-white/90 pt-1 border-t border-amber-300/40">
                    <span className="text-white font-black drop-shadow-sm">مسار تطبيقي معتمد ✓</span>
                    <div className="flex items-center gap-1 flex-wrap text-[9.5px] text-white/90 font-mono">
                      <span className="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-300/60 text-white font-bold">15 محطة</span>
                      <span>•</span>
                      <span className="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-300/60 text-white font-bold">5 مختبرات</span>
                      <span>•</span>
                      <span className="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-300/60 text-white font-bold">100+ أداة</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION A: DEDICATED SERVICES PAGE (الصفحة المخصصة لقسم الخدمات)          */}
      {/* ========================================================================= */}
      {activeMainSection === "services" && (() => {
        const rawTrack = searchParams.get("track");
        const allowedTracks: ServicesTrackFilter[] = ["all", "sme", "compliance", "board", "it", "bundles", "packages", "proposal", "problem_solver", "intake", "savings"];
        const activeServicesTrack: ServicesTrackFilter | undefined =
          rawTrack && allowedTracks.includes(rawTrack as ServicesTrackFilter)
            ? (rawTrack as ServicesTrackFilter)
            : defaultTrack;
        const isPackagesView = activeServicesTrack === "packages" || activeServicesTrack === "bundles";
        const showHalakCollageBackdrop =
          activeServicesTrack !== "savings" && activeServicesTrack !== "proposal" && !isPackagesView;

        return (
          <div
            id="services-collage-wrapper"
            className={cn(
              "relative w-full overflow-x-clip",
              showHalakCollageBackdrop && "min-h-[calc(100vh-64px)] bg-[#eef4f8]"
            )}
          >
            {showHalakCollageBackdrop && <HalakHunaCollageBackdrop />}
            <section
              id="khutta-services-section"
              aria-label="قسم الخدمات الاستشارية والتنظيمية"
              className={cn(
                "relative z-10 space-y-2.5 animate-in fade-in duration-300 scroll-mt-4 mx-auto px-3 sm:px-6 lg:px-8 pb-6",
                isPackagesView ? "max-w-[1600px]" : "max-w-7xl",
                showHalakCollageBackdrop ? "pt-4 sm:pt-5" : "pt-2"
              )}
            >
              <Suspense fallback={<JourneySectionLoader />}>
                <KhuttaServicesAccordion
                  onBookService={(serviceTitle) => {
                    setSelectedConsultationTopic(serviceTitle);
                    setIsBookingModalOpen(true);
                  }}
                  onNavigateToStage={(stageNum) => {
                    handleSelectMainSection("journey");
                    navigateToLevel(stageNum);
                    setTimeout(() => {
                      const el = document.getElementById("khutta-learning-journey-section");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 120);
                  }}
                  initialLevel={levelParam}
                  initialSub={subParam}
                  initialServiceId={searchParams.get("service") || undefined}
                  initialTrack={activeServicesTrack}
                  onTrackChange={(track) => {
                    setSearchParams(prev => {
                      const next = new URLSearchParams(prev);
                      if (track === "all") {
                        next.delete("track");
                      } else {
                        next.set("track", track);
                      }
                      return next;
                    }, { replace: true });
                  }}
                  onServiceChange={(serviceId) => {
                    setSearchParams(prev => {
                      const next = new URLSearchParams(prev);
                      next.set("service", serviceId);
                      next.delete("pillar");
                      return next;
                    }, { replace: true });
                  }}
                  onReturnToOverview={() => {
                    setSearchParams(prev => {
                      const next = new URLSearchParams(prev);
                      next.delete("service");
                      return next;
                    }, { replace: true });
                  }}
                />
              </Suspense>
            </section>
          </div>
        );
      })()}

      {/* ========================================================================= */}
      {/* SECTION B: LEARNING JOURNEY (قسم رحلة تعلم مهنة المراجعة الداخلية)        */}
      {/* ========================================================================= */}
      {activeMainSection === "journey" && (
        <section id="khutta-learning-journey-section" aria-label="قسم رحلة تعلم مهنة المراجعة الداخلية" className="space-y-1 animate-in fade-in duration-300 scroll-mt-4">
        {journeyViewMode === "overview" && (
          <div className="space-y-2.5 animate-in fade-in duration-300">
            {/* Dual Visual Hub: مكعب أركان المراجعة الداخلية 3D + صورة مسار الرحلة */}
          <div className="bg-card border border-border/80 p-3 sm:p-4 md:p-5 rounded-2xl shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Right Column: مكعب وأركان مهنة المراجعة الداخلية (Audit Profession Pillars 3D Cube) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between gap-1.5 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleReturnToLanding}
                    className="text-xs font-black gap-1.5 h-7 px-2.5 rounded-lg border-border/80 hover:bg-secondary cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>العودة للرئيسية</span>
                  </Button>
                  <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <h1 className="text-sm sm:text-base font-black text-slate-950 dark:text-white">
                    مكعب وأركان مهنة المراجعة الداخلية (3D Interactive Pillars)
                  </h1>
                </div>
                <Badge variant="outline" className="border-2 border-primary/40 bg-primary/10 text-primary text-xs font-black px-2.5 py-0.5">
                  GIAS 2024 • أركان المهنة في الأوجه
                </Badge>
              </div>
              
              <Suspense fallback={<JourneySectionLoader />}>
                <AuditProfessionPillars3D compact={true} className="border-2 border-primary/30 bg-card/60 backdrop-blur-md shadow-xs rounded-xl overflow-hidden" />
              </Suspense>
            </div>

            {/* Left Column: صورة الصفحة الرئيسية لرحلة تعلم المراجعة الداخلية */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3 h-full">
              <div
                onClick={() => setIsHeroZoomed(true)}
                className="relative flex-1 w-full min-h-[320px] sm:min-h-[380px] lg:min-h-0 rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-slate-700 bg-card shadow-md group hover:border-primary transition-all duration-500 cursor-pointer"
                title="رحلة تعلم مهنة المراجعة الداخلية"
              >
                <img
                  src="/images/audit-map/learning-journey-hero.webp"
                  alt="رحلة تعلم مهنة المراجعة الداخلية"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" decoding="async" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-2.5 right-2.5 left-2.5 text-right p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-white space-y-1">
                  <p className="text-white text-xs sm:text-sm font-black drop-shadow-xs">
                    رحلة تعلم مهنة المراجعة الداخلية
                  </p>
                  <p className="text-xs text-white/90 font-medium">
                    تأهيل مهني متكامل عبر {TRAINEE_STEPS_ROADMAP.length} محطة تفاعلية
                  </p>
                </div>
              </div>

              {/* Quick WhatsApp Support Bar */}
              <div className="px-2.5 py-1.5 rounded-lg bg-secondary/40 border border-border/80 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-foreground">للحصول على كامل ملفات الرحلة (+1000 ملف):</span>
                <a
                  href="https://wa.me/201287816094?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%AD%D8%AC%D8%B2%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D9%88%D8%A7%D9%84%D8%AD%D8%B5%D9%88%D9%84%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D8%AD%D9%82%D9%8A%D8%A8%D8%A9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-black text-success hover:underline flex items-center gap-1"
                  dir="ltr"
                >
                  <MessageCircle className="w-3 h-3" />
                  00201287816094
                </a>
              </div>
            </div>
          </div>

          {/* لوحة التقدم والبدء السريع للمتدرب (توضح مجانية المحطات + الاستكمال الفوري) */}
          <Card className="p-4 sm:p-5 rounded-2xl border border-primary/25 bg-gradient-to-l from-primary/[0.06] via-card to-card shadow-xs space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                    تقدمك في رحلة التعلم
                  </Badge>
                  <span className="text-xs sm:text-sm font-black text-foreground">
                    أتممت {overallJourneyStats.completedStagesCount} من {TRAINEE_STEPS_ROADMAP.length} محطة ({overallJourneyStats.percentage}%)
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success/10 border border-success/30 text-success text-[11px] font-bold">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>جميع المحطات الـ 15 متاحة مجاناً بالكامل • والحقيبة التطبيقية إضافة اختيارية</span>
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  ابدأ بالترتيب من المحطة 1 أو انتقل مباشرة لأي محطة تحتاجها في عملك اليومي.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSelectStageFromOverview(nextUnfinishedStage)}
                  className="h-9 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-black gap-1.5 shadow-xs cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {overallJourneyStats.completedStagesCount === 0
                      ? "ابدأ رحلتك الآن (المحطة 1)"
                      : overallJourneyStats.completedStagesCount >= TRAINEE_STEPS_ROADMAP.length
                      ? "مراجعة المسار (المحطة 15)"
                      : `واصل من حيث توقفت (المحطة ${nextUnfinishedStage})`}
                  </span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Button>

                {ENABLE_CERTIFICATE_FEATURE && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (overallJourneyStats.completedStagesCount >= TRAINEE_STEPS_ROADMAP.length) {
                        setIsCertificateModalOpen(true);
                      } else {
                        handleSelectStageFromOverview(TRAINEE_STEPS_ROADMAP.length);
                      }
                    }}
                    className="h-9 px-3.5 rounded-xl border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-foreground text-xs font-black gap-1.5 cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>
                      {overallJourneyStats.completedStagesCount >= TRAINEE_STEPS_ROADMAP.length
                        ? "اختبار الشهادة الختامي (20 سؤالاً)"
                        : "الشهادة في نهاية الرحلة (المحطة 15)"}
                    </span>
                  </Button>
                )}
              </div>
            </div>
            <Progress value={overallJourneyStats.percentage} className="h-2 bg-secondary" />
          </Card>

          {/* ========================================================================= */}
        {/* THE VISUAL GUIDED MAP: ALL 15 CONNECTED STATIONS (شبكة جميع صور المراحل) */}
        {/* ========================================================================= */}
        <div id="all-stages-grid-section" className="bg-card border border-border/80 p-2.5 sm:p-3.5 rounded-2xl shadow-xs space-y-2.5">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border/60 pb-2">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              <div>
                <h2 className="text-sm sm:text-base font-black text-slate-950 dark:text-white">
                  محطات مسار التأهيل المهني الـ {TRAINEE_STEPS_ROADMAP.length} | Qualification Milestones ({TRAINEE_STEPS_ROADMAP.length} Stations)
                </h2>
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-bold">
                  اضغط على أي مرحلة للدخول لصفحتها المستقلة المخصصة مع أدواتها ونماذجها
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-primary/40 animate-pulse" />
                المحطة النشطة حالياً
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-success ring-2 ring-success/40" />
                مكتملة المتطلبات (100%)
              </span>
              <span className="flex items-center gap-1.5 text-slate-950 dark:text-white font-black">
                <Compass className="w-4 h-4 text-primary" />
                المسار التفاعلي ({TRAINEE_STEPS_ROADMAP.length} محطة)
              </span>
            </div>
          </div>

          {/* 15 Interactive Milestone Nodes with full photos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-5 gap-2.5 pt-1">
            {TRAINEE_STEPS_ROADMAP.map((step) => {
              const Icon = step.icon;
              const isCurrent = step.stepNumber === activeLevel;
              const stepTheme = getStageColorTheme(step.stepNumber);
              const stepProg = stageProgress[step.stepNumber];
              const stepPercent = calculateStageProgressPercent(stepProg);
              const isStepDone = stepProg?.isCompleted || stepPercent === 100;

              return (
                <div
                  key={step.stepNumber}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectStageFromOverview(step.stepNumber)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleSelectStageFromOverview(step.stepNumber);
                    }
                  }}
                  className={cn(
                    "p-2.5 rounded-2xl border text-right transition-all duration-300 flex flex-col justify-between gap-2 cursor-pointer relative group text-xs hover:-translate-y-0.5 hover:shadow-md",
                    isCurrent
                      ? cn(stepTheme.cockpitGradient, stepTheme.cockpitBorder, "border-2 shadow-sm ring-2 ring-primary font-black")
                      : isStepDone
                      ? "bg-success/15 border-success/50 text-slate-950 dark:text-white hover:bg-success/20 hover:border-success/70 shadow-2xs"
                      : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-950 dark:text-white hover:border-primary/70 hover:shadow-sm"
                  )}
                >
                  {/* Clean Visual Image Thumbnail */}
                  <div className="w-full h-28 sm:h-32 lg:h-36 rounded-xl overflow-hidden relative border border-border/50 shrink-0 bg-muted">
                    <img
                      src={step.imageUrl}
                      alt={step.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewImageStep(step);
                      }}
                      className="w-6 h-6 rounded-md bg-black/70 hover:bg-primary text-white backdrop-blur-xs flex items-center justify-center absolute bottom-1.5 left-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-2xs z-10 cursor-pointer"
                      title="معاينة بيئة العمل والأهداف التعليمية"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>

                    <span
                      className={cn(
                        "w-6 h-6 rounded-md text-xs font-black font-mono flex items-center justify-center absolute top-1.5 right-1.5 shadow-2xs backdrop-blur-sm",
                        isCurrent
                          ? cn(stepTheme.badgePrimary, "ring-1 ring-white/50")
                          : isStepDone
                          ? "bg-success text-success-foreground ring-1 ring-white/40"
                          : "bg-black/70 text-white border border-white/20"
                      )}
                    >
                      {isStepDone ? "✓" : step.stepNumber}
                    </span>

                    <Icon
                      className={cn(
                        "w-4 h-4 absolute top-1.5 left-1.5 drop-shadow-sm",
                        isCurrent ? "text-primary-foreground" : isStepDone ? "text-success" : "text-white drop-shadow-md"
                      )}
                    />
                  </div>

                  {/* Level Title & Duration */}
                  <div className="w-full space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className={cn(
                        "text-xs sm:text-sm font-black block leading-tight truncate",
                        isCurrent ? "text-slate-950 font-black" : "text-slate-950 dark:text-white group-hover:text-primary transition-colors font-black"
                      )}>
                        {step.shortTitle}
                      </span>
                    </div>
                    <div className={cn(
                      "flex items-center justify-between text-[11px] sm:text-xs font-bold",
                      isCurrent ? "text-slate-900 font-black" : "text-slate-700 dark:text-slate-300"
                    )}>
                      <span>⏱️ {STAGE_ESTIMATED_DURATIONS[step.stepNumber]?.label || "40 د"}</span>
                      <span className="truncate max-w-[95px]">{step.badge}</span>
                    </div>
                  </div>

                  {/* Mini Requirements Progress Bar */}
                  <div className="w-full bg-muted/60 h-1 rounded-full overflow-hidden border border-border/50">
                    <div
                      className={cn(
                        "h-full transition-all duration-500 rounded-full",
                        isCurrent ? stepTheme.badgePrimary : isStepDone ? "bg-success" : "bg-primary"
                      )}
                      style={{ width: `${stepPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
          </div>
        )}

        {journeyViewMode === "stage" && (
          <div className="space-y-2 animate-in fade-in duration-300">
            {/* ======================================================================= */}
            {/* VIEW B: DEDICATED STAGE PAGE ONLY (الصفحة المخصصة للمحور فقط)             */}
            {/* هنا تختفي صور المراحل الأخرى تماماً                                      */}
            {/* ويوجد سهم ومفتاح للانتقال إلى الصفحة الرئيسية التي تحتوي على صور جميع المراحل */}
            {/* ======================================================================= */}
          {/* شريط وسهم العودة للصفحة الرئيسية لجميع المراحل */}
          <div className="bg-card/95 backdrop-blur-md border border-border/80 p-2 sm:p-2.5 rounded-xl shadow-xs flex items-center justify-between flex-wrap gap-2 sticky top-2 z-30">
            {/* سهم ومفتاح العودة إلى صفحة جميع المراحل */}
            <button
              type="button"
              onClick={handleReturnToOverview}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-black text-xs sm:text-sm shadow-xs transition-all cursor-pointer group"
              title="الرجوع إلى الصفحة الرئيسية التي تحتوي على صور جميع المراحل"
            >
              <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>العودة لصفحة جميع المراحل (15 محطة) 🗺️</span>
            </button>

            {/* تفاصيل المحطة المعروضة حالياً */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={cn("font-black text-xs px-2.5 py-0.5 shadow-2xs shrink-0", activeStageTheme.badgePrimary)}>
                المحطة {activeLevel} من {TRAINEE_STEPS_ROADMAP.length}
              </Badge>
              <span className="font-black text-xs sm:text-sm text-foreground truncate max-w-[200px] sm:max-w-[320px]">
                {currentLevelData.shortTitle}
              </span>
              <Badge variant="outline" className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0 border-border/80 bg-muted/40 text-muted-foreground">
                <Clock className="w-3 h-3 text-muted-foreground" />
                {STAGE_ESTIMATED_DURATIONS[activeLevel]?.label || "45 دقيقة"}
              </Badge>
            </div>

            {/* أزرار التنقل السريع بين المحطات */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <select
                id="stage-view-quick-select"
                value={activeLevel}
                aria-label="الانتقال السريع بين المحطات"
                onChange={(e) => navigateToLevel(Number(e.target.value))}
                className="bg-card border border-border text-foreground text-xs font-bold rounded-lg px-2.5 py-1 shadow-2xs focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer max-w-[170px] sm:max-w-[210px]"
                dir="rtl"
              >
                {TRAINEE_STEPS_ROADMAP.map((st) => {
                  const prog = stageProgress[st.stepNumber];
                  const done = prog?.isCompleted || calculateStageProgressPercent(prog) === 100;
                  return (
                    <option key={st.stepNumber} value={st.stepNumber}>
                      {done ? "✓ " : ""}{st.stepNumber}. {st.shortTitle}
                    </option>
                  );
                })}
              </select>

              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevLevel}
                disabled={activeLevel <= 1}
                className="h-8 text-xs px-2.5 gap-1 font-bold border-border"
                title="المحطة السابقة"
              >
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">السابقة</span>
              </Button>

              <Button
                variant="default"
                size="sm"
                onClick={handleNextLevel}
                disabled={activeLevel >= TRAINEE_STEPS_ROADMAP.length}
                className="h-8 text-xs px-3 gap-1 font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                title="المحطة التالية"
              >
                <span className="hidden sm:inline">التالية</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {/* ========================================================================= */}
      {/* 3. ACTIVE LEVEL TUTORIAL COCKPIT: EXPLICIT GUIDANCE BANNER */}
      {/* ========================================================================= */}
      <div
        id="active-level-cockpit"
            className={cn(
              "p-2.5 md:p-3 rounded-xl shadow-2xs space-y-2 relative overflow-hidden transition-all duration-300",
              "before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r",
              activeStageTheme.cockpitGradient,
              activeStageTheme.cockpitBorder,
              "border shadow-xs ring-1",
              activeStageTheme.cockpitRing,
              activeStageTheme.topAccentBar
            )}
          >
            <div className={cn("absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl pointer-events-none", activeStageTheme.glow1)} />
            <div className={cn("absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none", activeStageTheme.glow2)} />
            {activeStageTheme.glow3 && (
              <div className={cn("absolute top-1/3 left-1/3 w-64 h-64 rounded-full blur-2xl pointer-events-none", activeStageTheme.glow3)} />
            )}

        {/* Split Grid: Details on Left, Visual Hero Image on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center relative z-10">
          {/* Level Details & Guidance */}
          <div className="lg:col-span-7 space-y-1.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              {activeLevel === 1 && (
                <Badge className="bg-gradient-to-r from-sky-500 to-blue-600 text-white font-black text-[11px] px-2.5 py-0.5 shadow-2xs border-0 flex items-center gap-1 animate-pulse">
                  <Rocket className="w-3 h-3 text-amber-300" />
                  <span>بوابة الانطلاق الرسمية • استهلال الرحلة للمبتدئين</span>
                </Badge>
              )}
              <Badge className={cn("font-black text-[11px] sm:text-xs px-2.5 py-0.5 shadow-2xs", activeStageTheme.badgePrimary)}>
                المستوى {currentLevelData.stepNumber} من {TRAINEE_STEPS_ROADMAP.length} | Milestone {currentLevelData.stepNumber} of {TRAINEE_STEPS_ROADMAP.length}
              </Badge>

              
              <Badge variant="outline" className={cn("text-[11px] sm:text-xs font-bold px-2 py-0.5 shadow-2xs", activeStageTheme.badgeSecondary)}>
                {activeLevel === 1 ? "تأسيس عقلية المراجع • صناعة القيمة • التأكيد والاستشارات • ثلاثية GRC" : currentLevelData.badge}
              </Badge>
              <Badge variant="outline" className="border-border/80 bg-card/90 text-slate-800 font-mono font-bold text-[11px] px-2 py-0.5 flex items-center gap-1 shadow-2xs">
                <Clock className={cn("w-3 h-3", activeStageTheme.contextIconColor)} />
                <span>الوقت المقدر: {activeLevel === 1 ? "15 دقيقة مبسطة" : (STAGE_ESTIMATED_DURATIONS[activeLevel]?.label || "45 دقيقة")}</span>
              </Badge>
            </div>

            <h2 className="text-base sm:text-xl font-black text-slate-900 flex items-center gap-2">
              <div className={cn(
                "p-1.5 rounded-lg border shrink-0 shadow-2xs transition-colors",
                activeStageTheme.contextIconBg,
                activeStageTheme.contextIconColor,
                activeStageTheme.contextBoxBorder
              )}>
                {React.createElement(currentLevelData.icon, { className: cn("w-5 h-5", activeStageTheme.contextIconColor) })}
              </div>
              <span>
                {activeLevel === 1
                  ? "المحطة 1: التأسيس وبناء العقلية المهنية | Foundation & Professional Mindset"
                  : currentLevelData.title}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
              {activeLevel === 1
                ? "تأسيس عقلية المراجع.. رحلتك الاستكشافية لفهم حقيقة المراجعة وتطورها، الفرق بين الرقابة والتفتيش، دور المراجع في حماية الأصول، وكيف تضيف المراجعة قيمة حقيقية للمنشأة."
                : currentLevelData.tagline}
            </p>

            {/* Real-World Workplace Context Box (WCAG 2.2 Comfortable Padding & AAA Contrast) */}
            <div className={cn(
              "p-2.5 md:p-3 rounded-lg border backdrop-blur-xs flex items-start gap-2.5 transition-all shadow-2xs",
              activeStageTheme.contextBoxGradient,
              activeStageTheme.contextBoxBorder
            )}>
              <div className={cn(
                "p-1.5 rounded-lg border shrink-0 mt-0.5 shadow-2xs",
                activeStageTheme.contextIconBg,
                activeStageTheme.contextIconColor,
                activeStageTheme.contextBoxBorder
              )}>
                <Lightbulb className={cn("w-4 h-4", activeStageTheme.contextIconColor)} />
              </div>
              <div className="space-y-1">
                <strong className="text-slate-900 text-sm sm:text-base block font-bold">
                  {activeLevel === 1 ? "لماذا تبدأ بهذه المحطة تحديداً؟ (فلسفة البداية السليمة):" : "بيئة العمل والممارسة الواقعية لهذه المرحلة:"}
                </strong>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {activeLevel === 1
                    ? "تبدأ رحلتك المهنية ببناء العقلية الرقابية الصحيحة: فهم الفارق الجوهري بين المراجعة الداخلية والتفتيش التقليدي، وكيف يحمي المراجع الأصول ويصنع قيمة مضافة حقيقية للمنشأة عبر خدمات التأكيد والاستشارات ومنظومة GRC."
                    : currentLevelData.imageDetails}
                </p>
              </div>
            </div>


          </div>

          {/* Hero Visual Image Card */}
          <div className="lg:col-span-5 space-y-1">
            <div
              onClick={() => setPreviewImageStep(currentLevelData)}
              className={cn(
                "group relative rounded-lg overflow-hidden border bg-card shadow-2xs hover:shadow-md transition-all duration-500 cursor-pointer aspect-video sm:aspect-[16/10] w-full",
                activeStageTheme.imageBorder,
                activeStageTheme.imageRing
              )}
              title="اضغط لتكبير الصورة وقراءة الشرح المهني"
            >
              <img
                src={currentLevelData.imageUrl}
                alt={currentLevelData.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" decoding="async" />
              {/* Subtle hover zoom button */}
              <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded-lg text-[11px] font-bold flex items-center gap-1 shadow-2xs pointer-events-none">
                <ZoomIn className="w-3 h-3" />
                <span>تكبير الصورة</span>
              </div>
            </div>

            {/* Clean caption displayed below image */}
            <div className="px-1 text-center flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-foreground/90 leading-tight truncate">
                {activeLevel === 1 ? "بناء عقلية المراجع الداخلي: نقطة الانطلاق نحو الفهم العميق للمهنة وصناعة القيمة" : currentLevelData.imageCaption}
              </p>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono shrink-0">
                <span>محطة {currentLevelData.stepNumber}/{TRAINEE_STEPS_ROADMAP.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. DEDICATED STAGE PEDAGOGICAL LEARNING VIEW (5 PILLARS + COMPASS + GATING) */}
        {/* ========================================================================= */}
        <Suspense fallback={<JourneySectionLoader />}>
          {!activeStageContent ? (
            <JourneySectionLoader />
          ) : (
          <DedicatedStageLearningView
            onOpenToolkit={() => setIsToolkitOpen(true)}
            onOpenCertificate={ENABLE_CERTIFICATE_FEATURE ? () => setIsCertificateModalOpen(true) : undefined}
            stageContent={activeStageContent}
            progressRecord={stageProgress[activeLevel] || {
              stageNumber: activeLevel,
              explanationRead: false,
              stepsReviewed: false,
              templatesViewed: false,
              caseStudyCompleted: false,
              quizScore: null,
              quizPassed: false,
              isCompleted: false
            }}
            initialSubTab={
              activeSubNode === "deep_dive" ? "deep_dive" :
              activeSubNode === "templates" ? "templates" :
              activeSubNode === "steps" ? "steps" :
              activeSubNode === "case_study" ? "case_study" :
              activeSubNode === "tools" || activeSubNode === "live_tools" ? "live_tools" :
              "explanation"
            }
            onUpdateProgress={handleUpdateStageProgress}
            nextStageTitle={STAGE_SHORT_TITLES[activeLevel + 1]}
            isLocked={false}
            onNavigateStage={navigateToLevel}
            completedItems={completedItems}
            onMarkCompleted={markItemCompleted}
            renderDeepDiveContent={
              [14, 15].includes(activeLevel) ? (
                <div className="space-y-3">
                  {/* LEVEL 14: مختبر المحاكاة التفاعلية والأدوات الميدانية */}
                  {activeLevel === 14 && (
                    <div className="space-y-5 animate-in fade-in duration-200">
                      {/* Pedagogical Bridge Banner for Stage 14 */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-600/10 via-card to-card border border-blue-600/30 flex items-start gap-3.5 shadow-2xs">
                        <div className="p-2.5 rounded-xl bg-blue-600/15 text-blue-600 border border-blue-600/25 shrink-0 mt-0.5">
                          <BrainCircuit className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="space-y-1.5 text-right">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge className="bg-blue-600 text-white font-black text-xs px-2.5 py-0.5">
                              مختبر المحاكاة التفاعلية والأدوات الميدانية 🧪
                            </Badge>
                            <span className="text-xs font-bold text-blue-600">
                              أدوات الفحص الميداني الحية الملحقة بالمشروع التطبيقي المتكامل
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                            استخدم الأدوات والمحاكيات التفاعلية أدناه لإنجاز متطلبات المشروع التطبيقي الـ 14 ميدانياً: مولد RCM، حاسبة حجم العينات الإحصائية، محاكي المقابلات، مختبر التحقيق الجنائي، صائغ الملاحظات الخماسية، ومحاكاة شركة الأمل الافتراضية.
                          </p>
                        </div>
                      </div>

                      {/* Guided Simulators Switcher Dock */}
                      <div className="p-2 rounded-2xl bg-secondary/40 border border-border/80 flex items-center gap-2 overflow-x-auto scrollbar-none shadow-2xs">
                        <Button
                          type="button"
                          onClick={() => setSelectedSimTab("rcm_builder")}
                          variant={selectedSimTab === "rcm_builder" ? "default" : "ghost"}
                          size="default"
                          className={cn(
                            "rounded-xl text-sm font-bold gap-2 h-11 px-4 cursor-pointer shrink-0 transition-all",
                            selectedSimTab === "rcm_builder" ? "shadow-xs" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                          )}
                        >
                          <Layers className="w-4 h-4" />
                          <span>1. مولد مصفوفة RCM (المرحلة 5)</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setSelectedSimTab("sample_calc")}
                          variant={selectedSimTab === "sample_calc" ? "default" : "ghost"}
                          size="default"
                          className={cn(
                            "rounded-xl text-sm font-bold gap-2 h-11 px-4 cursor-pointer shrink-0 transition-all",
                            selectedSimTab === "sample_calc" ? "shadow-xs" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                          )}
                        >
                          <Scale className="w-4 h-4" />
                          <span>2. حاسبة العينات (المرحلة 7)</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setSelectedSimTab("walkthrough")}
                          variant={selectedSimTab === "walkthrough" ? "default" : "ghost"}
                          size="default"
                          className={cn(
                            "rounded-xl text-sm font-bold gap-2 h-11 px-4 cursor-pointer shrink-0 transition-all",
                            selectedSimTab === "walkthrough" ? "shadow-xs" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                          )}
                        >
                          <BrainCircuit className="w-4 h-4" />
                          <span>3. محاكي المقابلة الاستكشافية الميدانية (المرحلة 12)</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setSelectedSimTab("forensics")}
                          variant={selectedSimTab === "forensics" ? "default" : "ghost"}
                          size="default"
                          className={cn(
                            "rounded-xl text-sm font-bold gap-2 h-11 px-4 cursor-pointer shrink-0 transition-all",
                            selectedSimTab === "forensics" ? "shadow-xs" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                          )}
                        >
                          <ShieldAlert className="w-4 h-4 text-destructive" />
                          <span>4. مختبر الاحتيال (المرحلة 9)</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setSelectedSimTab("findings")}
                          variant={selectedSimTab === "findings" ? "default" : "ghost"}
                          size="default"
                          className={cn(
                            "rounded-xl text-sm font-bold gap-2 h-11 px-4 cursor-pointer shrink-0 transition-all",
                            selectedSimTab === "findings" ? "shadow-xs" : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                          )}
                        >
                          <FileText className="w-4 h-4" />
                          <span>5. حاسبة الخطر وصائغ الملاحظات (5 C's)</span>
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setIsSandboxOpen(true)}
                          variant="outline"
                          size="default"
                          className="rounded-xl text-sm font-black gap-2 h-11 px-4 cursor-pointer shrink-0 transition-all border-primary/40 bg-primary/10 text-primary hover:bg-primary/20"
                          title="افتح بيئة تدريب شركة الأمل الافتراضية التوأمية الرقمية ونظام ERP الميداني"
                        >
                          <Building2 className="w-4 h-4 text-primary" />
                          <span>🏢 محاكاة شركة الأمل الافتراضية (Digital Twin)</span>
                        </Button>
                      </div>

                      {selectedSimTab === "rcm_builder" && (
                        <Suspense fallback={<JourneySectionLoader />}>
                          <InteractiveRcmBuilder initialDeptId="procurement" />
                        </Suspense>
                      )}

                      {selectedSimTab === "sample_calc" && (
                        <Suspense fallback={<JourneySectionLoader />}>
                          <AuditSampleSizeCalculator />
                        </Suspense>
                      )}

                      {selectedSimTab === "walkthrough" && (
                        <Suspense fallback={<JourneySectionLoader />}>
                          <WalkthroughInterviewSimulator />
                        </Suspense>
                      )}

                      {selectedSimTab === "forensics" && (
                        <Suspense fallback={<JourneySectionLoader />}>
                          <FraudForensicsCaseLab
                            onSendFindingToFormatter={(f) => {
                              setFndTitle("قضية احتيال: تلاعب في سجل الموردين وفواتير وهمية");
                              setFndDept("المشتريات والتعاقدات");
                              setFndSeverity("حرج");
                              setFndCondition(f.condition);
                              setFndCriteria(f.criteria);
                              setFndCause(f.cause);
                              setFndConsequence(f.consequence);
                              setFndAction(f.action);
                              setSelectedSimTab("findings");
                              toast.success("تم نقل وقائع قضية الاحتيال بنجاح إلى صائغ الملاحظات (5 C's)");
                            }}
                          />
                        </Suspense>
                      )}

            {/* Sim 5: Findings & Risk Calculator */}
            {selectedSimTab === "findings" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Inherent vs Residual Risk Calculator */}
                <Card className="border-border/80 bg-gradient-to-br from-card via-card to-secondary/20 p-6 space-y-4 rounded-2xl shadow-sm">
                  <div className="border-b border-border/80 pb-3">
                    <CardTitle className="text-base font-black text-foreground">حاسبة الخطر المتأصل والمتبقي</CardTitle>
                    <CardDescription className="text-xs sm:text-sm text-foreground/80 mt-0.5">معادلة معايير IIA و COSO ERM 2017</CardDescription>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between font-bold text-sm mb-1.5">
                        <span>الأثر المالي والتشغيلي (Impact 1-5):</span>
                        <span className="font-mono text-primary font-black">{calcImpact} من 5</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={calcImpact}
                        onChange={(e) => setCalcImpact(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer h-2"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-sm mb-1.5">
                        <span>الاحتمالية والتكرار (Likelihood 1-5):</span>
                        <span className="font-mono text-primary font-black">{calcLikelihood} من 5</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={calcLikelihood}
                        onChange={(e) => setCalcLikelihood(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer h-2"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-sm mb-1.5">
                        <span>كفاءة الضوابط الرقابية (%):</span>
                        <span className="font-mono text-success font-black">{calcControlStrength}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={calcControlStrength}
                        onChange={(e) => setCalcControlStrength(Number(e.target.value))}
                        className="w-full accent-success cursor-pointer h-2"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 pt-3 border-t border-border/80 text-center">
                    <div className="p-4 rounded-xl bg-secondary/50 border border-border/80 shadow-2xs">
                      <span className="text-xs sm:text-sm text-muted-foreground block font-bold mb-0.5">الخطر المتأصل:</span>
                      <span className="text-2xl font-black font-mono text-foreground">{calcInherentRisk} / 25</span>
                    </div>
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 shadow-2xs">
                      <span className="text-xs sm:text-sm text-primary block font-bold mb-0.5">الخطر المتبقي:</span>
                      <span className="text-2xl font-black font-mono text-primary">{calcResidualRisk} / 25</span>
                    </div>
                  </div>
                </Card>

                {/* 5 C's Findings Formatter */}
                <Card className="border-border/80 bg-gradient-to-br from-card via-card to-secondary/20 p-6 space-y-4 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between border-b border-border/80 pb-3 flex-wrap gap-2">
                    <div>
                      <CardTitle className="text-base font-black text-foreground">
                        صائغ الملاحظات الرقابية الميدانية (The 5 C's Findings Formatter)
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm text-foreground/80 mt-0.5">
                        هيكلة الملاحظة الميدانية بأركانها الخمسة مع ربطها المباشر بسجل الملاحظات ومصفوفة المتابعة
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="border-primary/40 text-primary bg-primary/5 text-xs font-bold px-3 py-1">
                      معايير IIA 2024
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">عنوان الملاحظة الرقابية:</label>
                      <Input
                        value={fndTitle}
                        onChange={(e) => setFndTitle(e.target.value)}
                        className="text-sm h-10 bg-secondary/40 rounded-xl"
                        placeholder="عنوان دقيق وموجز يعبر عن جوهر الخلل"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">الإدارة المعنية:</label>
                        <select
                          value={fndDept}
                          onChange={(e) => setFndDept(e.target.value)}
                          className="w-full text-sm h-10 bg-secondary/40 border border-border rounded-xl px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                        >
                          <option value="المبيعات والتسويق">المبيعات والتسويق</option>
                          <option value="المشتريات والعقود">المشتريات والعقود</option>
                          <option value="تقنية المعلومات والأمن السيبراني">تقنية المعلومات والأمن السيبراني</option>
                          <option value="المالية والخزينة">المالية والخزينة</option>
                          <option value="الموارد البشرية">الموارد البشرية</option>
                          <option value="إدارة المخاطر والالتزام">إدارة المخاطر والالتزام</option>
                          <option value="العمليات وسلاسل الإمداد">العمليات وسلاسل الإمداد</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">مستوى الخطورة والتصنيف:</label>
                        <select
                          value={fndSeverity}
                          onChange={(e) => setFndSeverity(e.target.value as any)}
                          className="w-full text-sm h-10 bg-secondary/40 border border-border rounded-xl px-3 text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-bold"
                        >
                          <option value="حرج">حرج (Critical)</option>
                          <option value="مرتفع">مرتفع (High)</option>
                          <option value="متوسط">متوسط (Medium)</option>
                          <option value="منخفض">منخفض (Low)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">1. الحالة والواقع المرصود (Condition):</label>
                      <Input value={fndCondition} onChange={(e) => setFndCondition(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">2. المعيار واللائحة الواجبة (Criteria):</label>
                      <Input value={fndCriteria} onChange={(e) => setFndCriteria(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">3. السبب الجذري للخلل (Cause):</label>
                      <Input value={fndCause} onChange={(e) => setFndCause(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">4. الأثر المالي والتشغيلي (Consequence):</label>
                      <Input value={fndConsequence} onChange={(e) => setFndConsequence(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">5. التوصية العلاجية (Corrective Action):</label>
                      <Input value={fndAction} onChange={(e) => setFndAction(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">المسؤول عن التنفيذ:</label>
                        <Input value={fndOwner} onChange={(e) => setFndOwner(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                      </div>
                      <div>
                        <label className="text-xs sm:text-sm font-bold text-foreground block mb-1">تاريخ الاستحقاق المستهدف:</label>
                        <Input type="date" value={fndDueDate} onChange={(e) => setFndDueDate(e.target.value)} className="text-sm h-10 bg-secondary/40 rounded-xl" />
                      </div>
                    </div>
                  </div>

                  {/* Interconnectivity Action Buttons */}
                  <div className="pt-3.5 flex items-center justify-between flex-wrap gap-2 border-t border-border/80">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Button
                        type="button"
                        onClick={handleExportToFindings}
                        size="default"
                        className="bg-primary text-primary-foreground text-xs sm:text-sm font-bold gap-2 h-10 px-4 rounded-xl cursor-pointer shadow-xs hover:bg-primary/90 transition-all hover:-translate-y-0.5"
                      >
                        <Printer className="w-4 h-4" />
                        <span>حفظ وطباعة الملاحظة (5 C's) PDF</span>
                      </Button>
                      <Button
                        type="button"
                        onClick={handleExportToFollowUp}
                        size="default"
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary/10 text-xs sm:text-sm font-bold gap-2 h-10 px-4 rounded-xl cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                        <span>حفظ ونسخ خطة المتابعة (CAP)</span>
                      </Button>
                    </div>

                    <Button
                      type="button"
                      onClick={() => {
                        const txt = `الملاحظة الرقابية (The 5 C's):\r\nالعنوان: ${fndTitle}\r\nالإدارة: ${fndDept} | مستوى الخطورة: ${fndSeverity}\r\n\r\n1. الحالة (Condition):\r\n${fndCondition}\r\n\r\n2. المعيار (Criteria):\r\n${fndCriteria}\r\n\r\n3. السبب الجذري (Cause):\r\n${fndCause}\r\n\r\n4. الأثر المالي/التشغيلي (Consequence):\r\n${fndConsequence}\r\n\r\n5. التوصية التصحيحية (Corrective Action):\r\n${fndAction}\r\n\r\nالمسؤول: ${fndOwner} | تاريخ الاستحقاق: ${fndDueDate}`;
                        copyToClipboard(txt, "الملاحظة المصاغة");
                      }}
                      size="default"
                      variant="secondary"
                      className="text-xs sm:text-sm font-bold gap-2 h-10 px-4 rounded-xl cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                      <span>نسخ نص الـ 5 C's</span>
                    </Button>
                  </div>
                </Card>

                {/* Overall Audit Opinion Calculator (IIA GIAS Standard 14.5 & 15.1) */}
                <div className="lg:col-span-2">
                  <Card className="border-border/80 bg-gradient-to-br from-card via-card to-primary/[0.03] p-6 md:p-7 space-y-5 rounded-2xl shadow-sm">
                    <div className="flex items-center justify-between border-b border-border/80 pb-4 flex-wrap gap-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                          <Scale className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base md:text-lg font-black text-foreground">
                            حاسبة الرأي الرقابي العام لنشاط المراجعة (Overall Audit Opinion Calculator)
                          </CardTitle>
                          <CardDescription className="text-xs sm:text-sm text-foreground/80 mt-0.5">
                            اشتقاق الرأي الرقابي العام للمهمة بناءً على خطورة الملاحظات وأوزانها وفق معايير GIAS 14.5 و 15.1
                          </CardDescription>
                        </div>
                      </div>

                      <Badge className={cn("text-sm font-bold px-3.5 py-1.5 border shadow-xs", auditOpinionResult.badgeClass)}>
                        {auditOpinionResult.rating}
                      </Badge>
                    </div>

                    {/* Inputs for Finding Counts by Severity */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/30 space-y-1.5 text-center">
                        <span className="text-xs sm:text-sm font-bold text-destructive block">ملاحظات حرجة (Critical):</span>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setOpinionCritCount(Math.max(0, opinionCritCount - 1))}
                            className="w-8 h-8 rounded-xl bg-card border border-destructive/30 text-destructive font-black flex items-center justify-center hover:bg-destructive/20 cursor-pointer text-sm"
                          >
                            -
                          </button>
                          <span className="text-xl font-black font-mono text-destructive">{opinionCritCount}</span>
                          <button
                            type="button"
                            onClick={() => setOpinionCritCount(opinionCritCount + 1)}
                            className="w-8 h-8 rounded-xl bg-card border border-destructive/30 text-destructive font-black flex items-center justify-center hover:bg-destructive/20 cursor-pointer text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-warning/10 border border-warning/30 space-y-1.5 text-center">
                        <span className="text-xs sm:text-sm font-bold text-warning block">ملاحظات عالية (High):</span>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setOpinionHighCount(Math.max(0, opinionHighCount - 1))}
                            className="w-8 h-8 rounded-xl bg-card border border-warning/30 text-warning font-black flex items-center justify-center hover:bg-warning/20 cursor-pointer text-sm"
                          >
                            -
                          </button>
                          <span className="text-xl font-black font-mono text-warning">{opinionHighCount}</span>
                          <button
                            type="button"
                            onClick={() => setOpinionHighCount(opinionHighCount + 1)}
                            className="w-8 h-8 rounded-xl bg-card border border-warning/30 text-warning font-black flex items-center justify-center hover:bg-warning/20 cursor-pointer text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-info/10 border border-info/30 space-y-1.5 text-center">
                        <span className="text-xs sm:text-sm font-bold text-info block">ملاحظات متوسطة (Medium):</span>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setOpinionMedCount(Math.max(0, opinionMedCount - 1))}
                            className="w-8 h-8 rounded-xl bg-card border border-info/30 text-info font-black flex items-center justify-center hover:bg-info/20 cursor-pointer text-sm"
                          >
                            -
                          </button>
                          <span className="text-xl font-black font-mono text-info">{opinionMedCount}</span>
                          <button
                            type="button"
                            onClick={() => setOpinionMedCount(opinionMedCount + 1)}
                            className="w-8 h-8 rounded-xl bg-card border border-info/30 text-info font-black flex items-center justify-center hover:bg-info/20 cursor-pointer text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-success/10 border border-success/30 space-y-1.5 text-center">
                        <span className="text-xs sm:text-sm font-bold text-success block">ملاحظات منخفضة (Low):</span>
                        <div className="flex items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setOpinionLowCount(Math.max(0, opinionLowCount - 1))}
                            className="w-8 h-8 rounded-xl bg-card border border-success/30 text-success font-black flex items-center justify-center hover:bg-success/20 cursor-pointer text-sm"
                          >
                            -
                          </button>
                          <span className="text-xl font-black font-mono text-success">{opinionLowCount}</span>
                          <button
                            type="button"
                            onClick={() => setOpinionLowCount(opinionLowCount + 1)}
                            className="w-8 h-8 rounded-xl bg-card border border-success/30 text-success font-black flex items-center justify-center hover:bg-success/20 cursor-pointer text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Opinion Professional Statement & Rule Breakdown */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-border/80 space-y-2.5">
                      <div className="flex items-center justify-between text-sm">
                        <strong className="text-foreground font-black text-sm sm:text-base">الرأي الرقابي العام المشتق:</strong>
                        <span className="text-foreground/80 font-mono font-bold">
                          إجمالي الملاحظات المرصودة: {auditOpinionResult.total} ملاحظة
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                        {auditOpinionResult.explanation}
                      </p>
                    </div>

                    {/* Actions: Copy & Link to Reporting */}
                    <div className="pt-3 flex items-center justify-between flex-wrap gap-3 border-t border-border/80">
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          onClick={() => copyToClipboard(auditOpinionResult.executiveSummary, "صيغة الرأي الرقابي للتقرير")}
                          size="default"
                          className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-bold gap-2 h-11 px-5 rounded-xl cursor-pointer shadow-xs"
                        >
                          <Copy className="w-4 h-4" />
                          <span>نسخ الخلاصة التنفيذية لتقرير المراجعة</span>
                        </Button>
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() =>
                            printSimpleHtmlSheet(
                              "ملخص الرأي الرقابي العام لنشاط المراجعة",
                              `معايير GIAS 14.5 و 15.1 • ${auditOpinionResult.rating}`,
                              `<div class="box"><p><strong>الرأي الرقابي المشتق:</strong> ${escapePrintHtml(auditOpinionResult.rating)}</p><p><strong>الملاحظات:</strong> حرجة (${opinionCritCount}) • عالية (${opinionHighCount}) • متوسطة (${opinionMedCount}) • منخفضة (${opinionLowCount})</p><p><strong>الخلاصة المهنية:</strong><br/>${escapePrintHtml(auditOpinionResult.explanation)}</p></div>`
                            )
                          }
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold transition-all h-11 cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          <span>طباعة ملخص الرأي الرقابي PDF</span>
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => navigateToLevel(11)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-sm font-bold transition-all h-11 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>الانتقال لمحطة التقارير (المحطة 11)</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 15: تقييم الجودة والاعتماد المهني */}
        {activeLevel === 15 && (
          <Suspense fallback={<JourneySectionLoader />}>
            <InternalAuditQualityAssuranceGuide
              completedItems={completedItems}
              onMarkCompleted={markItemCompleted}
              activeSubNode={activeSubNode}
              setActiveSubNode={(sub) => {
                setActiveSubNode(sub);
                setSearchParams(prev => {
                  const next = new URLSearchParams(prev);
                  next.set("sub", sub);
                  return next;
                }, { replace: true });
              }}
              onNavigateLevel={navigateToLevel}
            />
          </Suspense>
        )}</div>
            ) : undefined
    }
  />
          )}
        </Suspense>


{/* ========================================================================= */}
        

        {/* ========================================================================= */}
        {/* 4.9. UNIFIED STAGE COMPLETION & SERVICES DOCK (دوك ختام المرحلة الموحد)   */}
        {/* ========================================================================= */}
        <div className="p-2.5 md:p-3 rounded-xl bg-card border border-primary/30 shadow-2xs space-y-2 relative z-10">
          {/* Row 1: Stage Completion & Next Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Button
                type="button"
                onClick={handleReturnToOverview}
                variant="outline"
                className="text-xs font-black gap-1.5 h-8 px-3 rounded-lg border-primary/40 bg-primary/5 hover:bg-primary/15 text-primary transition-all shadow-2xs cursor-pointer group"
                title="الرجوع إلى الصفحة الرئيسية التي تحتوي على صور جميع المراحل"
              >
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                <span>خريطة جميع المراحل 🗺️</span>
              </Button>

              {activeLevel > 1 && (
                <Button
                  type="button"
                  onClick={handlePrevLevel}
                  variant="outline"
                  className="text-xs font-bold gap-1.5 h-8 px-3 rounded-lg border-border/80 hover:bg-secondary hover:border-primary/40 transition-all shadow-2xs cursor-pointer group"
                >
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  <span>المستوى السابق</span>
                </Button>
              )}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap justify-end">


              {activeLevel < TRAINEE_STEPS_ROADMAP.length && (
                <Button
                  type="button"
                  onClick={handleNextLevel}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-black gap-1.5 h-8 px-3.5 rounded-lg cursor-pointer shadow-2xs transition-all group"
                >
                  <span>الانتقال للمستوى التالي</span>
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                </Button>
              )}
            </div>
          </div>

          {/* Row 2: WhatsApp Toolkit + Rating Action (No text repetition) */}
          <div className="border-t border-border/70 pt-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap text-right">
              <span className="text-xs font-bold text-foreground">
                للحصول على الحقيبة كاملة التواصل على رقم الواتس:
              </span>
              <a
                href="https://wa.me/201287816094?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AD%D8%B5%D9%88%D9%84%20%D8%B9%D9%84%D9%89%20%D8%AD%D9%82%D9%8A%D8%A8%D8%A9%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9%20%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9%20(%2B1000%20%D9%85%D9%84%D9%81)"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-success text-success-foreground hover:bg-success/90 font-mono font-bold text-xs transition-all shadow-2xs cursor-pointer"
                dir="ltr"
              >
                <MessageCircle className="w-3 h-3 shrink-0" />
                <span>00201287816094</span>
              </a>
              <span className="text-[10px] text-muted-foreground hidden lg:inline">
                (تشمل كافة النماذج التشغيلية ومصفوفات RCM وبرامج الفحص +1000 ملف)
              </span>
            </div>


          </div>

          {/* Row 3: Dedicated Full Row for 5-Minutes Inspection Action Button */}
          <div className="border-t border-border/70 pt-2 flex items-center justify-start">
            <button
              type="button"
              onClick={() => setIsToolkitModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-600 text-white font-black text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] cursor-pointer group w-full sm:w-auto justify-center"
              title="عرض وتصفح الملفات والنماذج خلال 5 دقائق"
            >
              <Clock className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span>الاطلاع على الملفات خلال 5 دقائق (+1000 نموذج)</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4.5. FINAL CERTIFICATE EXAM GATE & PLATFORM EVALUATION (نهاية الرحلة) */}
      {/* ========================================================================= */}
      {activeLevel === TRAINEE_STEPS_ROADMAP.length && (
        <div className="space-y-4">
          {ENABLE_CERTIFICATE_FEATURE && (
            <div className="rounded-3xl border-2 border-amber-500/40 bg-gradient-to-l from-amber-500/10 via-card to-emerald-500/10 p-6 md:p-7 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div className="space-y-2 text-right">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className="bg-amber-600 text-white text-xs font-black px-3 py-1 gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>بوابة الحصول على الشهادة (نهاية الرحلة)</span>
                  </Badge>
                  <Badge variant="outline" className="text-xs font-bold border-primary/30 bg-primary/5 text-primary px-2.5 py-0.5">
                    مدة الرحلة: شهر واحد
                  </Badge>
                  <Badge variant="outline" className="text-xs font-bold border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 px-2.5 py-0.5">
                    ساعات معتمدة: 6 ساعات
                  </Badge>
                </div>
                <h3 className="text-lg md:text-xl font-black text-foreground">
                  الاختبار الختامي للحصول على شهادة رحلة التعلم (20 سؤالاً)
                </h3>
                <p className="text-sm text-foreground/80 max-w-3xl leading-[1.8]">
                  في ختام الرحلة التدريبية، أجب عن أسئلة الاختبار الختامي المكون من 20 سؤال اختيار من متعدد لإظهار مفتاح <strong>«تم النجاح»</strong> وطباعة شهادتك المعتمدة.
                </p>
              </div>

              <Button
                type="button"
                onClick={() => setIsCertificateModalOpen(true)}
                size="default"
                className="bg-amber-600 hover:bg-amber-700 text-white font-black text-sm rounded-xl px-6 h-11 gap-2 shadow-sm cursor-pointer shrink-0"
              >
                <Award className="w-4 h-4" />
                <span>بدء اختبار الشهادة (20 سؤالاً)</span>
              </Button>
            </div>
          )}

          <div className="rounded-3xl border border-primary/30 bg-gradient-to-r from-card via-card to-primary/10 p-6 md:p-8 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 text-right">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1.5 px-3 py-1">
                    <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                    <span>التقييم النهائي الشامل لمنظومة المراجعة الداخلية</span>
                  </Badge>
                  {existingPlatformReview && (
                    <Badge variant="secondary" className="bg-success/10 text-success border border-success/20 text-xs font-bold gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>تم اعتماد تقييمك الشامل ({existingPlatformReview.rating}⭐)</span>
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg md:text-xl font-black text-foreground">
                  ما تقييمك الشامل لرحلة تعلم المراجعة الداخلية والمنصة ككل؟
                </h3>
                <p className="text-sm sm:text-base text-foreground/80 max-w-3xl leading-[1.8]">
                  {existingPlatformReview ? (
                    <span>
                      تقييمك النهائي المعتمد: <strong className="text-foreground">«{existingPlatformReview.generated_text}»</strong>
                      {existingPlatformReview.optional_comment && (
                        <span className="block mt-1 text-primary">
                          💡 مقترحاتك العامة: "{existingPlatformReview.optional_comment}"
                        </span>
                      )}
                    </span>
                  ) : (
                    "قيم المنصة بضغطة زر واحدة لتحويل النجوم تلقائياً إلى شهادة تقييم مهنية موثقة باسمك ولقبك المعتمد، وشاركنا مقترحاتك العامة لتطوير المنصة في الإصدارات القادمة."
                  )}
                </p>
              </div>

              <div className="flex items-center gap-3 flex-wrap shrink-0">
                <Button
                  type="button"
                  onClick={() => setIsPlatformRatingModalOpen(true)}
                  size="default"
                  variant="outline"
                  className="border-primary/40 bg-card hover:bg-accent font-black text-sm rounded-xl px-6 h-11 gap-2 shadow-sm cursor-pointer"
                >
                  <Star className="w-4 h-4 fill-warning text-warning" />
                  <span>{existingPlatformReview ? "تعديل التقييم الشامل" : "تسجيل التقييم النهائي الشامل"}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
        </div>
        )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION C: DEDICATED JOB INTERVIEWS SECTION (قسم المقابلات الوظيفية المنفصل) */}
      {/* ========================================================================= */}
      {activeMainSection === "interviews" && (
        <section id="khutta-interviews-section" aria-label="قسم التدريب المتخصص على المقابلات الوظيفية" className="space-y-3 animate-in fade-in duration-300 scroll-mt-4">
          {!isInterviewSectionFocused && (
            <div className="bg-card/95 backdrop-blur-md border border-border/80 p-2 sm:p-2.5 rounded-xl shadow-xs flex items-center justify-between flex-wrap gap-2 sticky top-2 z-30 print:hidden">
              <button
                type="button"
                onClick={handleReturnToLanding}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-black text-xs sm:text-sm shadow-xs transition-all cursor-pointer group"
                title="الرجوع إلى الصفحة الرئيسية"
              >
                <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>العودة للرئيسية</span>
              </button>
              <Badge variant="outline" className="text-xs font-black border-primary/40 text-primary">
                قسم التدريب المتخصص على المقابلات الوظيفية
              </Badge>
            </div>
          )}

          <StageErrorBoundary>
            <React.Suspense
              fallback={
                <div className="p-12 text-center text-sm font-bold text-muted-foreground">
                  جاري تحميل قسم التدريب المتخصص على المقابلات الوظيفية...
                </div>
              }
            >
              <InterviewTrainingHubView
                onReturnToOverview={handleReturnToLanding}
                onFocusedModeChange={setIsInterviewSectionFocused}
              />
            </React.Suspense>
          </StageErrorBoundary>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 5. MODALS & DRAWERS (Preserving 1:1 functionality) */}
      {/* ========================================================================= */}


      {/* Platform Overall Customer Rating Modal */}
      {isPlatformRatingModalOpen && (
        <Suspense fallback={null}>
          <CustomerRatingModal
            isOpen={isPlatformRatingModalOpen}
            onClose={() => setIsPlatformRatingModalOpen(false)}
            initialScope="platform_overall"
            onReviewSubmitted={() => {
              setOverallReviewVersion(v => v + 1);
            }}
          />
        </Suspense>
      )}

      {/* Trainee Certificate PDF Modal */}
      {ENABLE_CERTIFICATE_FEATURE && isCertificateModalOpen && (
        <Suspense fallback={null}>
          <TraineeCertificateModal
            isOpen={isCertificateModalOpen}
            onClose={() => setIsCertificateModalOpen(false)}
            completedStagesCount={overallJourneyStats.completedStagesCount}
            totalStages={TRAINEE_STEPS_ROADMAP.length}
            overallPercent={overallJourneyStats.percentage}
          />
        </Suspense>
      )}

      {/* Auditor Toolkit Sheet (44 Templates) */}
      {isToolkitOpen && (
        <Suspense fallback={null}>
          <AuditorToolkitSheet
            isOpen={isToolkitOpen}
            onClose={() => setIsToolkitOpen(false)}
          />
        </Suspense>
      )}

      {/* Virtual Enterprise Audit Sandbox Modal */}
      {isSandboxOpen && (
        <Suspense fallback={null}>
          <VirtualEnterpriseAuditSandbox
            isOpen={isSandboxOpen}
            onClose={() => setIsSandboxOpen(false)}
            initialDepartmentId="procurement"
            onEngagementCompleted={() => {
              toast.success("تم اعتماد تقرير مهمة التدقيق الميدانية الشاملة لشركة الأمل وتحديث سجلك المهني!");
            }}
          />
        </Suspense>
      )}

      {/* Step Visual Preview & Pedagogical Explanation Lightbox Modal */}
      <Dialog open={!!previewImageStep} onOpenChange={(open) => !open && setPreviewImageStep(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl">
          {previewImageStep && (
            <div className="space-y-0 text-right font-sans" dir="rtl">
              <DialogHeader className="sr-only">
                <DialogTitle>
                  المستوى {previewImageStep.stepNumber}: {previewImageStep.shortTitle}
                </DialogTitle>
                <DialogDescription>
                  {previewImageStep.imageDetails}
                </DialogDescription>
              </DialogHeader>

              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img
                  src={previewImageStep.imageUrl}
                  alt={previewImageStep.imageAlt}
                  className="w-full h-full object-cover" loading="lazy" decoding="async" />
                {/* Dark gradient overlay for bottom text safety */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 right-4 left-4 flex items-center justify-between text-white text-xs font-bold">
                  <span>بيئة العمل والممارسة المهنية الواقعية</span>
                  <Badge className="bg-primary/90 text-primary-foreground text-[10px] font-mono">
                    IIA GIAS 2024 • COSO
                  </Badge>
                </div>
              </div>

              {/* Clean Image Caption & Stage Header below the image */}
              <div className="px-6 pt-5 pb-3 text-right border-b border-border/60 bg-muted/20">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5 shadow-xs">
                    المستوى {previewImageStep.stepNumber}: {previewImageStep.shortTitle}
                  </Badge>
                  <Badge variant="outline" className="text-xs font-mono">
                    {previewImageStep.badge}
                  </Badge>
                </div>
                <h3 className="text-base md:text-lg font-black text-foreground leading-tight">
                  {previewImageStep.imageCaption}
                </h3>
              </div>

              <div className="p-6 md:p-8 space-y-4 text-xs sm:text-sm">
                <div className="space-y-2">
                  <span className="font-black text-foreground text-lg md:text-xl block">
                    {previewImageStep.title}
                  </span>
                  <p className="text-foreground/80 text-sm leading-[1.8]">
                    {previewImageStep.imageDetails}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3 border-t border-border/80">
                  <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border/80 space-y-1 shadow-2xs">
                    <span className="text-xs font-bold text-muted-foreground block">الشعار المعياري للمحطة:</span>
                    <strong className="text-foreground text-sm font-mono block">{previewImageStep.badge}</strong>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border/80 space-y-1 shadow-2xs">
                    <span className="text-xs font-bold text-muted-foreground block">المخرج العملي المستهدف:</span>
                    <strong className="text-foreground text-sm block">{previewImageStep.targetOutcome}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/80 flex-wrap gap-3">
                  <Button
                    type="button"
                    onClick={() => {
                      navigateToLevel(previewImageStep.stepNumber);
                      setPreviewImageStep(null);
                    }}
                    size="default"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-bold gap-2 h-11 px-5 rounded-xl cursor-pointer shadow-xs transition-all hover:-translate-y-0.5"
                  >
                    <span>الدخول لمحتوى هذا المستوى</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setPreviewImageStep(null)}
                    size="sm"
                    className="text-xs font-bold h-9 px-4 rounded-xl border-border/80 hover:bg-secondary cursor-pointer"
                  >
                    إغلاق
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Hero Image Zoom Lightbox */}
      <Dialog open={isHeroZoomed} onOpenChange={setIsHeroZoomed}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 overflow-hidden bg-card border-border/80 shadow-2xl rounded-3xl">
          <div className="relative aspect-video w-full bg-black">
            <img
              src="/images/audit-map/learning-journey-hero.webp"
              alt="رحلة تعلم مهنة المراجعة الداخلية"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="p-5 text-right space-y-1.5 border-t border-border/60 bg-muted/20">
            <h3 className="text-base font-black flex items-center gap-2 text-foreground">
              <Compass className="w-5 h-5 text-primary" />
              <span>رحلة تعلم مهنة المراجعة الداخلية</span>
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              مركز القيادة الرقابي ومنظومة التأهيل المتكاملة: مصفوفات المخاطر والرقابة، خرائط المخاطر المؤسسية، معايير الحوكمة الشاملة، والتحليلات الرقابية المتقدمة.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Audit Toolkit Widget & Modal (Shown across Learning Journey & Interviews; hidden on Landing & Consulting) */}
      {(activeMainSection === "journey" || activeMainSection === "interviews") && (
        <AuditToolkitFloatingWidget onOpenDetails={() => setIsToolkitModalOpen(true)} />
      )}
      {isToolkitModalOpen && (
        <Suspense fallback={null}>
          <AuditToolkitModal
            isOpen={isToolkitModalOpen}
            onClose={() => setIsToolkitModalOpen(false)}
          />
        </Suspense>
      )}

      {/* من نحن: الرؤية • الرسالة • الهدف وصانع الأثر */}
      {isAboutUsModalOpen && (
        <Suspense fallback={null}>
          <AboutUsModal
            isOpen={isAboutUsModalOpen}
            onClose={() => setIsAboutUsModalOpen(false)}
            onOpenBooking={() => setIsBookingModalOpen(true)}
            onOpenServices={handleOpenServicesSection}
          />
        </Suspense>
      )}

      {/* Consultation Booking Modal (حجز موعد: الشهر، اليوم، الساعة) */}
      {isBookingModalOpen && (
        <Suspense fallback={null}>
          <ConsultationBookingModal
            isOpen={isBookingModalOpen}
            onClose={() => setIsBookingModalOpen(false)}
            initialTopic={selectedConsultationTopic}
          />
        </Suspense>
      )}

      {/* Compact Legal & PDPL Compliance Footer */}
      <footer
        dir="rtl"
        className="w-full border-t border-slate-200/80 bg-white/80 dark:bg-slate-950/80 px-4 py-2 text-[11px] font-semibold text-slate-500 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            © 2026 خُطى للاستشارات والتدريب
          </span>
          <span className="text-slate-300">|</span>
          <Link to="/privacy" className="hover:text-sky-800 hover:underline transition-colors">
            سياسة الخصوصية وحماية البيانات
          </Link>
          <span className="text-slate-300">|</span>
          <Link to="/terms" className="hover:text-sky-800 hover:underline transition-colors">
            الشروط والأحكام
          </Link>
          <span className="text-slate-300">|</span>
          <Link to="/verify" className="hover:text-sky-800 hover:underline transition-colors">
            التحقق من الشهادات
          </Link>
        </div>
        <a
          href="mailto:advisory@khuta.sa"
          className="font-mono text-slate-600 hover:text-sky-800 transition-colors"
          dir="ltr"
        >
          advisory@khuta.sa
        </a>
      </footer>

    </div>
  );
}
